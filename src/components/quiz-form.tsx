
"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleHelp,
  LoaderCircle,
  RotateCcw,
  XCircle,
} from "lucide-react";

import type { QuizQuestion } from "@/lib/types";
import { containsArabic, repairMojibake } from "@/lib/text";
import { saveQuizAttempt } from "@/app/kuis/actions";
import { useInteractions } from "@/components/interaction-provider";
import { SpeakArabicButton } from "@/components/speak-arabic-button";

export function QuizForm({
  quizId,
  questions,
}: {
  quizId: string;
  questions: QuizQuestion[];
}) {
  const [answers, setAnswers] = useState<number[]>([]);
  const [current, setCurrent] = useState(0);
  const [result, setResult] = useState<{
    score: number;
    total: number;
    xpEarned: number;
  } | null>(null);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  const { playSound } = useInteractions();

  const question = questions[current];
  const total = questions.length;
  const progress = total > 0 ? ((current + 1) / total) * 100 : 0;
  const answeredCount = answers.filter(
    (answer) => answer !== undefined
  ).length;

  function choose(optionIndex: number) {
    playSound("select");
    setAnswers((previous) => {
      const next = [...previous];
      next[current] = optionIndex;
      return next;
    });

    setError("");
  }

  function submit() {
    setError("");

    if (Array.from({ length: total }, (_, index) => answers[index]).some((answer) => answer === undefined)) {
      playSound("error");
      setError(
        "Masih ada soal yang belum dijawab. Periksa kembali jawabanmu, ya!"
      );
      return;
    }

    startTransition(async () => {
      try {
        const response = await saveQuizAttempt(quizId, answers);

        if (!response.ok) {
          setError(response.error);
        } else {
          playSound(response.score === response.total ? "perfect" : "complete");
          setResult({
            score: response.score,
            total: response.total,
            xpEarned: response.xpEarned,
          });
        }
      } catch {
        playSound("error");
        setError(
          "Terjadi kesalahan saat mengirim jawaban. Silakan coba lagi."
        );
      }
    });
  }

  function retry() {
    setAnswers([]);
    setCurrent(0);
    setResult(null);
    setError("");
  }

  if (!total) {
    return (
      <div className="surface p-6 text-center text-[#68766e]">
        Soal untuk kuis ini belum tersedia.
      </div>
    );
  }

  if (result) {
    const percentage = Math.round(
      (result.score / result.total) * 100
    );

    return (
      <div className="space-y-5">
        <section className="surface quiz-result-pop relative overflow-hidden p-7 text-center">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-amber-300 via-emerald-400 to-sky-400" />
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#fff5d9] px-4 py-2 text-sm font-extrabold text-[#956b13]">
            ⭐ {percentage >= 80 ? "Bintang 3 — Hebat!" : percentage >= 60 ? "Bintang 2 — Bagus!" : "Bintang 1 — Terus berlatih!"}
          </div>
          <Image
            src="/illustrations/achievement.svg"
            alt="Ilustrasi piala pencapaian kuis"
            width={320}
            height={180}
            unoptimized
            className="mx-auto w-full max-w-[260px]"
          />

          <p className="mt-4 text-sm font-bold uppercase tracking-widest text-forest">
            Latihan selesai!
          </p>

          <p className="mt-2 text-5xl font-black text-ink">
            {percentage}
            <span className="text-2xl">%</span>
          </p>

          <p className="mt-2 text-[#68766e]">
            Jawaban benar {result.score} dari {result.total} soal.
          </p>
          <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-2xl bg-[#edf4ec] px-5 py-3 text-forest">
            <span className="text-xl">⚡</span>
            <span className="text-left"><strong className="block text-xl">+{result.xpEarned} XP</strong><span className="text-xs">{result.xpEarned > 0 ? "Poin baru berhasil dikumpulkan" : "Tingkatkan skor untuk memperoleh XP"}</span></span>
          </div>

          <p className="mt-3 text-sm font-semibold text-forest">
            {percentage >= 80
              ? "Luar biasa! Pertahankan!"
              : percentage >= 60
              ? "Bagus! Terus tingkatkan latihanmu."
              : "Jangan menyerah. Pelajari pembahasan dan coba lagi!"}
          </p>

          <button
            type="button"
            className="btn-secondary mt-6"
            onClick={retry}
          >
            <RotateCcw size={16} />
            Ulangi latihan
          </button>
        </section>

        <section className="space-y-3">
          <h2 className="font-bold text-ink">
            Pembahasan jawaban
          </h2>

          {questions.map((item, index) => {
            const correct = answers[index] === item.answer;

            return (
              <article key={index} className="surface p-5">
                <div className="flex items-start gap-3">
                  {correct ? (
                    <CheckCircle2
                      className="mt-0.5 shrink-0 text-forest"
                      size={20}
                    />
                  ) : (
                    <XCircle
                      className="mt-0.5 shrink-0 text-red-600"
                      size={20}
                    />
                  )}

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#829087]">
                      Soal {index + 1}
                    </p>

                    <p dir="auto" className="mt-1 font-semibold text-ink">
                      {repairMojibake(item.question)}
                    </p>

                    <p dir="auto" className="mt-2 text-sm text-[#68766e]">
                      Jawabanmu:{" "}
                      {repairMojibake(item.options[answers[index]] ?? "Belum dijawab")}
                    </p>

                    <p dir="auto" className="mt-1 text-sm font-semibold text-forest">
                      Jawaban benar: {repairMojibake(item.options[item.answer])}
                    </p>

                    {item.explanation && (
                      <p className="mt-2 rounded-xl bg-[#f4f7f1] p-3 text-sm leading-6 text-[#52645a]">
                        {repairMojibake(item.explanation)}
                      </p>
                    )}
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
      <section className="surface quiz-panel p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-ink">
              🎮 Misi belajar
            </p>
            <p className="text-xs text-[#68766e]">
              Soal {current + 1} dari {total}
            </p>
          </div>

          <div className="rounded-full bg-[#edf4ec] px-3 py-2 text-xs font-bold text-forest">
            ⚡ XP untuk peningkatan skor · {answeredCount}/{total} terjawab
          </div>
        </div>

        <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#e8eee8]">
          <div
            className="quiz-progress-fill h-full rounded-full bg-forest"
            style={{ width: `${progress}%` }}
          />
        </div>
      </section>

      <section key={current} className="surface quiz-question-enter p-5 sm:p-7">
        <div className="mb-5 flex items-center gap-2">
          <CircleHelp className="text-forest" size={21} />
          <span className="text-xs font-bold uppercase tracking-widest text-forest">
            Pertanyaan {current + 1}
          </span>
        </div>

        <div className="flex items-start justify-between gap-3">
          <h2 dir="auto" className="text-lg font-bold leading-8 text-ink sm:text-xl">
            {repairMojibake(question.question)}
          </h2>
          {containsArabic(question.question) && (
            <SpeakArabicButton text={repairMojibake(question.question)} />
          )}
        </div>

        <div className="mt-6 space-y-3">
          {question.options.map((option, index) => {
            const safeOption = repairMojibake(option);
            const selected = answers[current] === index;

            return (
              <button
                key={index}
                type="button"
                aria-pressed={selected}
                onClick={() => choose(index)}
                className={`quiz-option flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition ${
                  selected
                    ? "quiz-answer-selected border-[#527d59] bg-[#edf4ec] text-forest"
                    : "border-[#e5eae5] bg-white text-ink hover:border-[#9db49e] hover:-translate-y-0.5"
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                    selected
                      ? "bg-forest text-white"
                      : "bg-[#f0f3ef] text-[#68766e]"
                  }`}
                >
                  {String.fromCharCode(65 + index)}
                </span>

                <span
                  dir="auto"
                  lang={containsArabic(safeOption) ? "ar" : "id"}
                  className={`flex-1 text-sm font-medium leading-6 ${containsArabic(safeOption) ? "arabic text-right text-lg" : "text-left"}`}
                >
                  {safeOption}
                </span>

                {selected && (
                  <CheckCircle2
                    size={20}
                    className="shrink-0 text-forest"
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          className="btn-secondary"
          disabled={current === 0 || pending}
          onClick={() => {
            setCurrent((value) => value - 1);
            setError("");
          }}
        >
          <ArrowLeft size={16} />
          Sebelumnya
        </button>

        {current < total - 1 ? (
          <button
            type="button"
            className="btn-primary"
            disabled={pending}
            onClick={() => {
              setCurrent((value) => value + 1);
              setError("");
            }}
          >
            Selanjutnya
            <ArrowRight size={16} />
          </button>
        ) : (
          <button
            type="button"
            className="btn-primary"
            disabled={pending}
            onClick={submit}
          >
            {pending ? (
              <>
                <LoaderCircle size={16} className="animate-spin" />
                Memeriksa...
              </>
            ) : (
              <>
                Selesaikan latihan
                <CheckCircle2 size={16} />
              </>
            )}
          </button>
        )}
      </div>

      <section className="surface p-4">
        <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[#68766e]">
          Navigasi soal
        </p>

        <div className="flex flex-wrap gap-2">
          {questions.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => {
                setCurrent(index);
                setError("");
              }}
              className={`quiz-number h-9 w-9 rounded-xl text-sm font-bold transition ${
                current === index
                  ? "bg-forest text-white"
                  : answers[index] !== undefined
                  ? "bg-[#e5f0e4] text-forest"
                  : "bg-[#f0f3ef] text-[#68766e]"
              }`}
              aria-label={`Buka soal ${index + 1}`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
