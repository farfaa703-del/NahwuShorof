"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleHelp,
  Grip,
  Link2,
  RotateCcw,
  Sparkles,
  Type,
  XCircle,
} from "lucide-react";

import type { QuizQuestion, QuizQuestionType } from "@/lib/types";
import { selectModeQuestions } from "@/lib/quiz-session";
import { containsArabic, repairMojibake } from "@/lib/text";
import { saveQuizAttempt } from "@/app/kuis/actions";
import { useInteractions } from "@/components/interaction-provider";
import { QuizAdventure } from "@/components/quiz-adventure";
import { SpeakArabicButton } from "@/components/speak-arabic-button";

type Props = {
  quizId: string;
  questions: QuizQuestion[];
  persist?: boolean;
  retryQuestionBank?: QuizQuestion[];
};

type Result = { score: number; total: number; xpEarned: number };

const TYPE_LABELS: Record<QuizQuestionType, string> = {
  multiple_choice: "Pilihan ganda",
  true_false: "Benar atau salah",
  matching: "Menjodohkan",
  word_order: "Susun kata",
  harakat: "Tebak harakat",
  pattern: "Tebak pola",
};

const TYPE_ICONS: Record<QuizQuestionType, typeof CircleHelp> = {
  multiple_choice: CircleHelp,
  true_false: CheckCircle2,
  matching: Link2,
  word_order: Grip,
  harakat: Sparkles,
  pattern: Type,
};

function normalizeArabicPhrase(value: string) {
  return value.normalize("NFC").replace(/[\u0640]/g, "").replace(/\s+/g, " ").trim();
}

function questionType(question: QuizQuestion): QuizQuestionType {
  return question.type ?? "multiple_choice";
}

function answerText(question: QuizQuestion, answer: number | undefined, orderedTokens: number[]) {
  const type = questionType(question);
  if (type === "word_order") {
    return orderedTokens.length
      ? orderedTokens.map((index) => question.tokens?.[index] ?? "").join(" ")
      : "Belum disusun";
  }
  if (answer === undefined) return "Belum dijawab";
  return question.options[answer] ?? "Jawaban belum sesuai";
}

export function QuizForm({ quizId, questions: initialQuestions, persist = true, retryQuestionBank }: Props) {
  const [retryQuestions, setRetryQuestions] = useState<QuizQuestion[] | null>(null);
  const questions = retryQuestions ?? initialQuestions;
  const [answers, setAnswers] = useState<number[]>([]);
  const [wordSelections, setWordSelections] = useState<number[][]>([]);
  const [current, setCurrent] = useState(0);
  const [adventure, setAdventure] = useState(!persist);
  const [checks, setChecks] = useState<Record<number, { signature: string; correct: boolean }>>({});
  const [gameEvent, setGameEvent] = useState(0);
  const [animateCheck, setAnimateCheck] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  const { playSound } = useInteractions();

  const question = questions[current];
  const total = questions.length;
  const progress = total > 0 ? ((current + 1) / total) * 100 : 0;
  const currentType = question ? questionType(question) : "multiple_choice";
  const TypeIcon = TYPE_ICONS[currentType];
  const currentWordSelection = wordSelections[current] ?? [];
  const answeredCount = useMemo(
    () => Array.from({ length: total }, (_, index) => answers[index]).filter((answer) => answer !== undefined).length,
    [answers, total]
  );

  // A check is valid only for the current answer (including the exact word order).
  function signature(index: number) {
    if (answers[index] === undefined) return undefined;
    return questionType(questions[index]) === "word_order"
      ? JSON.stringify(wordSelections[index] ?? []) : String(answers[index]);
  }
  const validChecks = Object.entries(checks).filter(([index, check]) => signature(Number(index)) === check.signature);
  const gameCoins = validChecks.filter(([, check]) => check.correct).length;
  const currentSignature = signature(current);
  const feedback = currentSignature !== undefined && checks[current]?.signature === currentSignature ? checks[current].correct : undefined;

  function checkAnswer() {
    if (currentSignature === undefined || feedback !== undefined || !question) return;
    const correct = currentType === "word_order"
      ? normalizeArabicPhrase(currentWordSelection.map((index) => question.tokens?.[index] ?? "").join(" ")) === normalizeArabicPhrase(question.correctText ?? "")
      : answers[current] === question.answer;
    setChecks((previous) => ({ ...previous, [current]: { signature: currentSignature, correct } }));
    setGameEvent((previous) => previous + 1);
    setAnimateCheck(true);
    playSound(correct ? "select" : "error");
  }

  function goTo(index: number) {
    setAnimateCheck(false);
    setCurrent(index);
    setError("");
  }

  function invalidateCheck() {
    setAnimateCheck(false);
    setChecks((previous) => {
      if (!previous[current]) return previous;
      const next = { ...previous };
      delete next[current];
      return next;
    });
  }

  function choose(optionIndex: number) {
    if (answers[current] !== optionIndex) invalidateCheck();
    playSound("select");
    setAnswers((previous) => {
      const next = [...previous];
      next[current] = optionIndex;
      return next;
    });
    setError("");
  }

  function addWordToken(tokenIndex: number) {
    if (currentWordSelection.includes(tokenIndex)) return;
    invalidateCheck();
    const nextSelection = [...currentWordSelection, tokenIndex];
    setWordSelections((previous) => {
      const next = [...previous];
      next[current] = nextSelection;
      return next;
    });
    const composed = nextSelection.map((index) => question.tokens?.[index] ?? "").join(" ");
    if (nextSelection.length === (question.tokens?.length ?? 0)) {
      const isCorrect = normalizeArabicPhrase(composed) === normalizeArabicPhrase(question.correctText ?? "");
      setAnswers((previous) => {
        const next = [...previous];
        next[current] = isCorrect ? question.answer : (question.answer + 1) % Math.max(question.options.length, 1);
        return next;
      });
    } else {
      setAnswers((previous) => {
        const next = [...previous];
        delete next[current];
        return next;
      });
    }
    setError("");
    playSound("select");
  }

  function undoWordToken() {
    invalidateCheck();
    const nextSelection = currentWordSelection.slice(0, -1);
    setWordSelections((previous) => {
      const next = [...previous];
      next[current] = nextSelection;
      return next;
    });
    setAnswers((previous) => {
      const next = [...previous];
      delete next[current];
      return next;
    });
    setError("");
  }

  function resetWordTokens() {
    invalidateCheck();
    setWordSelections((previous) => {
      const next = [...previous];
      next[current] = [];
      return next;
    });
    setAnswers((previous) => {
      const next = [...previous];
      delete next[current];
      return next;
    });
    setError("");
  }

  function submit() {
    setError("");
    if (Array.from({ length: total }, (_, index) => answers[index]).some((answer) => answer === undefined)) {
      playSound("error");
      setError("Masih ada soal yang belum dijawab atau susunan katanya belum selesai. Periksa kembali, ya!");
      return;
    }

    if (!persist && adventure && validChecks.length < total) {
      const checkedIndexes = new Set(validChecks.map(([index]) => Number(index)));
      const firstUnchecked = questions.findIndex((_, index) => !checkedIndexes.has(index));
      goTo(firstUnchecked);
      setError("Periksa jawaban ini terlebih dahulu untuk menyelesaikan petualangan.");
      return;
    }

    startTransition(async () => {
      try {
        if (!persist) {
          const score = questions.reduce((sum, item, index) => {
            const isWordOrder = questionType(item) === "word_order";
            if (isWordOrder) {
              const phrase = (wordSelections[index] ?? []).map((tokenIndex) => item.tokens?.[tokenIndex] ?? "").join(" ");
              return sum + (normalizeArabicPhrase(phrase) === normalizeArabicPhrase(item.correctText ?? "") ? 1 : 0);
            }
            return sum + (answers[index] === item.answer ? 1 : 0);
          }, 0);
          playSound(score === total ? "perfect" : "complete");
          setResult({ score, total, xpEarned: 0 });
          return;
        }

        const response = await saveQuizAttempt(quizId, answers);
        if (!response.ok) {
          setError(response.error);
        } else {
          playSound(response.score === response.total ? "perfect" : "complete");
          setResult({ score: response.score, total: response.total, xpEarned: response.xpEarned });
        }
      } catch {
        playSound("error");
        setError("Terjadi kesalahan saat mengirim jawaban. Silakan coba lagi.");
      }
    });
  }

  function retry() {
    // Only the six practice modes are randomized; chapter scoring stays unchanged.
    if (!persist && retryQuestionBank) {
      setRetryQuestions(selectModeQuestions(retryQuestionBank));
    }
    setAnswers([]);
    setChecks({});
    setGameEvent(0);
    setAnimateCheck(false);
    setWordSelections([]);
    setCurrent(0);
    setResult(null);
    setError("");
  }

  if (!total) {
    return <div className="surface p-6 text-center text-[#68766e]">Soal untuk kuis ini belum tersedia.</div>;
  }

  if (result) {
    const percentage = Math.round((result.score / result.total) * 100);
    return (
      <div className="space-y-5">
        <section className="surface quiz-result-pop relative overflow-hidden p-7 text-center sm:p-9">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#0D9488] via-[#2563EB] to-[#F59E0B]" />
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#FFF3D6] px-4 py-2 text-sm font-extrabold text-[#94620A]">
            ⭐ {percentage >= 80 ? "Bintang 3 — Hebat!" : percentage >= 60 ? "Bintang 2 — Bagus!" : "Bintang 1 — Terus berlatih!"}
          </div>
          <Image src="/illustrations/achievement.svg" alt="Ilustrasi piala pencapaian kuis" width={320} height={180} unoptimized className="mx-auto w-full max-w-[240px]" />
          <p className="mt-4 text-sm font-bold uppercase tracking-widest text-[#0D9488]">Latihan selesai!</p>
          <p className="mt-2 text-5xl font-black text-[#0B1F3A]">{percentage}<span className="text-2xl">%</span></p>
          <p className="mt-2 text-[#68766e]">Jawaban benar {result.score} dari {result.total} soal.</p>
          {!persist && adventure && <p className="mx-auto mt-3 inline-flex rounded-full bg-[#FFF3D6] px-4 py-2 text-sm font-extrabold text-[#80530A]">🪙 {gameCoins} koin petualangan · {validChecks.length}/{total} diperiksa</p>}
          {persist ? (
            <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-2xl bg-[#E6F5F3] px-5 py-3 text-[#0D9488]">
              <span className="text-xl">⚡</span>
              <span className="text-left"><strong className="block text-xl">+{result.xpEarned} XP</strong><span className="text-xs">{result.xpEarned > 0 ? "Poin baru berhasil dikumpulkan" : "Tingkatkan skor untuk memperoleh XP"}</span></span>
            </div>
          ) : (
            <p className="mx-auto mt-5 max-w-sm rounded-2xl bg-[#EEF3FF] px-4 py-3 text-xs leading-5 text-[#3156A6]">Mode pratinjau lokal: hasil dihitung di perangkat dan belum disimpan ke akun. Hubungkan Supabase untuk menyimpan progres dan XP.</p>
          )}
          <p className="mt-3 text-sm font-semibold text-[#0D9488]">{percentage >= 80 ? "Luar biasa! Pertahankan!" : percentage >= 60 ? "Bagus! Terus tingkatkan latihanmu." : "Jangan menyerah. Pelajari pembahasan dan coba lagi!"}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" className="btn-secondary" onClick={retry}><RotateCcw size={16} /> Ulangi latihan</button>
            <Link href="/kuis" className="btn-primary">Pilih kuis lain <ArrowRight size={16} /></Link>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-bold text-[#0B1F3A]">Pembahasan jawaban</h2>
          {questions.map((item, index) => {
            const itemType = questionType(item);
            const userAnswer = answerText(item, answers[index], wordSelections[index] ?? []);
            const correct = itemType === "word_order"
              ? normalizeArabicPhrase(userAnswer) === normalizeArabicPhrase(item.correctText ?? "")
              : answers[index] === item.answer;
            const correctAnswer = itemType === "word_order" ? item.correctText : item.options[item.answer];
            return (
              <article key={index} className="surface p-5">
                <div className="flex items-start gap-3">
                  {correct ? <CheckCircle2 className="mt-0.5 shrink-0 text-[#0D9488]" size={20} /> : <XCircle className="mt-0.5 shrink-0 text-red-600" size={20} />}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-xs font-bold uppercase tracking-wide text-[#829087]">Soal {index + 1}</p>
                      <span className="rounded-full bg-[#EEF3FF] px-2.5 py-1 text-[10px] font-bold text-[#3156A6]">{TYPE_LABELS[itemType]}</span>
                    </div>
                    <p dir="auto" className="mt-2 font-semibold text-[#0B1F3A]">{repairMojibake(item.question)}</p>
                    {item.prompt && <p className="arabic mt-2 text-lg text-[#0D9488]">{repairMojibake(item.prompt)}</p>}
                    <p dir="auto" className="mt-2 text-sm text-[#68766e]">Jawabanmu: {repairMojibake(userAnswer)}</p>
                    <p dir="auto" className="mt-1 text-sm font-semibold text-[#0D9488]">Jawaban benar: {repairMojibake(correctAnswer ?? "—")}</p>
                    {item.explanation && <p className="mt-2 rounded-xl bg-[#F1F7F6] p-3 text-sm leading-6 text-[#52645a]">{repairMojibake(item.explanation)}</p>}
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {!persist && <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#D9E4E2] bg-white p-3">
        <span className="text-sm font-bold text-[#0B1F3A]">Mode bermain</span>
        <div className="flex gap-1" role="group" aria-label="Pilih mode bermain">
          <button type="button" aria-pressed={adventure} onClick={() => { setAnimateCheck(false); setAdventure(true); }} className={`rounded-xl px-3 py-2 text-xs font-bold ${adventure ? "bg-[#0D766E] text-white" : "bg-[#F0F2F5] text-[#52645a]"}`}>🎮 Petualangan</button>
          <button type="button" aria-pressed={!adventure} onClick={() => { setAnimateCheck(false); setAdventure(false); }} className={`rounded-xl px-3 py-2 text-xs font-bold ${!adventure ? "bg-[#0D766E] text-white" : "bg-[#F0F2F5] text-[#52645a]"}`}>Kuis biasa</button>
        </div>
      </div>}
      <section className="surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-[#0B1F3A]">🎮 Tantangan belajar</p>
            <p className="text-xs text-[#68766e]">Soal {current + 1} dari {total}</p>
          </div>
          <div className="rounded-full bg-[#E6F5F3] px-3 py-2 text-xs font-bold text-[#0D9488]">{answeredCount}/{total} terjawab</div>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#E9EEF5]">
          <div className="quiz-progress-fill h-full rounded-full bg-gradient-to-r from-[#0D9488] to-[#2563EB]" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {questions.map((item, index) => (
            <button key={index} type="button" onClick={() => goTo(index)} aria-label={`Ke soal ${index + 1}`} aria-current={current === index ? "step" : undefined}
              className={`quiz-number grid h-8 w-8 place-items-center rounded-full text-xs font-extrabold ${current === index ? "bg-[#0B1F3A] text-white" : answers[index] !== undefined ? "bg-[#DDF3EF] text-[#0D9488]" : "bg-[#F0F2F5] text-[#758397]"}`}>
              {index + 1}
            </button>
          ))}
        </div>
      </section>

      <section key={current} className="surface quiz-question-enter p-5 sm:p-7">
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#EEF3FF] text-[#2563EB]"><TypeIcon size={20} /></span>
          <div>
            <span className="block text-xs font-bold uppercase tracking-widest text-[#2563EB]">{TYPE_LABELS[currentType]}</span>
            <span className="text-xs text-[#829087]">Pertanyaan {current + 1}</span>
          </div>
        </div>

        <div className="flex items-start justify-between gap-3">
          <h2 dir="auto" className="text-lg font-bold leading-8 text-[#0B1F3A] sm:text-xl">{repairMojibake(question.question)}</h2>
          {containsArabic(question.question) && <SpeakArabicButton text={repairMojibake(question.question)} />}
        </div>

        {currentType === "word_order" ? (
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-dashed border-[#A9C8E6] bg-[#F4F7FF] p-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#5370A8]">Susunan jawabanmu</p>
              <div dir="rtl" className="flex min-h-16 flex-wrap items-center justify-start gap-2 rounded-xl bg-white p-3">
                {currentWordSelection.length ? currentWordSelection.map((tokenIndex, index) => (
                  <span key={`${tokenIndex}-${index}`} className="arabic rounded-xl bg-[#E6F5F3] px-3 py-2 text-xl font-bold text-[#0B1F3A]">{question.tokens?.[tokenIndex]}</span>
                )) : <span className="text-sm text-[#8A97A8]">Ketuk potongan kata di bawah untuk menyusun kalimat.</span>}
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#68766e]">Pilih urutan kata</p>
              <div dir="rtl" className="flex flex-wrap justify-start gap-2">
                {(question.tokens ?? []).map((token, index) => {
                  const used = currentWordSelection.includes(index);
                  return <button key={`${token}-${index}`} type="button" disabled={used} onClick={() => addWordToken(index)} className={`arabic rounded-xl border px-4 py-2.5 text-lg font-bold transition ${used ? "border-[#D9E4E2] bg-[#F1F4F3] text-[#A0AAA8] opacity-50" : "border-[#C8D9F5] bg-white text-[#174B9B] hover:border-[#2563EB] hover:bg-[#EEF3FF]"}`}>{token}</button>;
                })}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn-secondary !px-3 !py-2 text-xs" onClick={undoWordToken} disabled={!currentWordSelection.length}><ArrowLeft size={14} /> Urungkan</button>
              <button type="button" className="btn-secondary !px-3 !py-2 text-xs" onClick={resetWordTokens} disabled={!currentWordSelection.length}><RotateCcw size={14} /> Ulangi susunan</button>
            </div>
            {answers[current] !== undefined && <p className="rounded-xl bg-[#E6F5F3] px-3 py-2 text-xs font-bold text-[#0D9488]">Susunan selesai. Kamu bisa lanjut ke soal berikutnya.</p>}
          </div>
        ) : (
          <div className="mt-6 space-y-3">
            {currentType === "matching" && (
              <div className="mb-4 rounded-2xl border border-[#F2D69A] bg-[#FFFAEC] p-4">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#A66D08]">Pasangkan istilah</p>
                <p dir="auto" className="arabic mt-1 text-xl font-bold text-[#0B1F3A]">{repairMojibake(question.prompt ?? "")}</p>
              </div>
            )}
            {question.options.map((option, index) => {
              const safeOption = repairMojibake(option);
              const selected = answers[current] === index;
              const arabic = containsArabic(safeOption);
              return (
                <button key={index} type="button" aria-pressed={selected} onClick={() => choose(index)}
                  className={`quiz-option flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition ${selected ? "border-[#0D9488] bg-[#E6F5F3] text-[#0D766E] shadow-sm" : "border-[#E5EAF1] bg-white text-[#0B1F3A] hover:border-[#9DBBEA] hover:bg-[#F8FAFF]"}`}>
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${selected ? "bg-[#0D9488] text-white" : "bg-[#EEF3FF] text-[#4568A8]"}`}>{currentType === "true_false" ? (index === 0 ? "✓" : "✕") : String.fromCharCode(65 + index)}</span>
                  <span dir="auto" lang={arabic ? "ar" : "id"} className={`flex-1 text-sm font-medium leading-6 ${arabic ? "arabic text-right text-xl" : "text-left"}`}>{safeOption}</span>
                  {selected && <CheckCircle2 size={20} className="shrink-0 text-[#0D9488]" />}
                </button>
              );
            })}
          </div>
        )}

        {!persist && adventure && <div className="mt-5"><QuizAdventure type={currentType} total={total} checked={validChecks.length} coins={gameCoins} feedback={feedback} event={gameEvent} animate={animateCheck} canCheck={currentSignature !== undefined} onCheck={checkAnswer}/></div>}

        {error && <p role="alert" className="mt-5 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">{error}</p>}

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#EDF0F4] pt-5">
          <button type="button" className="btn-secondary" onClick={() => goTo(Math.max(0, current - 1))} disabled={current === 0}><ArrowLeft size={16} /> Sebelumnya</button>
          {current < total - 1 ? (
            <button type="button" className="btn-primary" onClick={() => goTo(Math.min(total - 1, current + 1))} disabled={!persist && adventure && feedback === undefined}>Berikutnya <ArrowRight size={16} /></button>
          ) : (
            <button type="button" className="btn-primary" onClick={submit} disabled={pending || (!persist && adventure && feedback === undefined)}>{pending ? "Memeriksa..." : "Kirim jawaban"} <CheckCircle2 size={16} /></button>
          )}
        </div>
      </section>
    </div>
  );
}
