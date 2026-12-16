"use client";

import Link from "next/link";
import { QuizModel } from "@/components/quiz-model";
import type { ModelKind, ModelState } from "@/lib/quiz-3d";
import { useRef, useState, type CSSProperties, type DragEvent, type PointerEvent } from "react";
import { ArrowRight, Check, X, RotateCcw, Undo2, Trophy, Sparkles, Flame, Gift, Layers, Puzzle, CircleHelp, Gem, Link2, ChevronRight } from "lucide-react";
import { useInteractions } from "@/components/interaction-provider";
import { SpeakArabicButton } from "@/components/speak-arabic-button";
import { containsArabic, repairMojibake } from "@/lib/text";
import { selectModeQuestions } from "@/lib/quiz-session";
import type { QuizQuestion, QuizQuestionType } from "@/lib/types";

export const ARCADE_NAMES: Record<QuizQuestionType, string> = {
  multiple_choice: "Portal Ilmu", true_false: "Perisai Kebenaran", matching: "Perpustakaan Misteri",
  word_order: "Bengkel Kata", harakat: "Kristal Harakat", pattern: "Peti Wazan",
};
const MODELS: Record<QuizQuestionType, ModelKind> = {multiple_choice:"portal",true_false:"shield",matching:"book",word_order:"block",harakat:"orb",pattern:"chest"};
const THEMES = {
  multiple_choice: { color: "#6247C6", pale: "#F2EDFF", deep: "#31205C", icon: CircleHelp, hint: "Pilih pintu jawaban. Pintu yang tepat akan terbuka." },
  true_false: { color: "#0A8176", pale: "#E4F6F1", deep: "#14544D", icon: Layers, hint: "Geser kartu ke kanan untuk benar, ke kiri untuk salah, atau ketuk tombol." },
  matching: { color: "#B16B21", pale: "#FFF3DE", deep: "#70451C", icon: Link2, hint: "Buka buku untuk membaca definisinya. Pilih pasangan yang tepat." },
  word_order: { color: "#3566B5", pale: "#EAF2FF", deep: "#234778", icon: Puzzle, hint: "Ketuk atau seret balok ke papan, dari kanan ke kiri. Ketuk balok di papan untuk mengembalikannya." },
  harakat: { color: "#087DA8", pale: "#E3F7FD", deep: "#20566C", icon: Sparkles, hint: "Pilih kristal harakat yang tepat. Kristal benar akan melepaskan permata." },
  pattern: { color: "#9C5928", pale: "#FFF1E3", deep: "#683B24", icon: Gift, hint: "Pilih peti berisi pola yang tepat, lalu periksa untuk membukanya." },
};
const normalize = (s: string) => repairMojibake(s).normalize("NFC").replace(/\u0640/g, "").replace(/\s+/g, " ").trim();
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
type Attempt = { correct: boolean; chosen: string };
function AnswerText({ text }: { text: string }) {
  const safe = repairMojibake(text);
  return <span dir="auto" lang={containsArabic(safe) ? "ar" : "id"} className={containsArabic(safe) ? "arc-arabic" : undefined}>{safe}</span>;
}
function Confetti() {
  return <div className="arc-confetti" aria-hidden="true">{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ "--i": i, "--dx": `${(i % 8 - 3.5) * 34}px`, "--dy": `${-60 - (i % 4) * 25}px`, background: ["#F4B946", "#6B54CA", "#25B49C", "#F08CA7"][i % 4] } as CSSProperties} />)}</div>;
}

export function QuizArcade({ type, questions: initialQuestions, bank }: { type: QuizQuestionType; questions: QuizQuestion[]; bank: QuizQuestion[] }) {
  const [questions, setQuestions] = useState(initialQuestions);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [tokens, setTokens] = useState<number[]>([]);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [finished, setFinished] = useState(false);
  const [streak, setStreak] = useState(0);
  const [bonus, setBonus] = useState(0);
  const [swipe, setSwipe] = useState(0);
  const swipeStart = useRef<number | null>(null);
  const { playSound } = useInteractions();
  const theme = THEMES[type];
  const Icon = theme.icon;
  const total = questions.length;
  const q = questions[current];
  const checked = attempts[current];
  const score = attempts.filter(a => a.correct).length;
  const phrase = tokens.map(i => q?.tokens?.[i] ?? "").join(" ");
  const canCheck = type === "word_order" ? tokens.length > 0 && tokens.length === q?.tokens?.length : selected !== null;
  const css = { "--arc-accent": theme.color, "--arc-pale": theme.pale, "--arc-deep": theme.deep } as CSSProperties;

  function choose(i: number) {
    if (checked || !q?.options[i]) return;
    setSelected(i);
    if (type === "matching") setRevealed(previous => previous.includes(i) ? previous : [...previous, i]);
    playSound("select");
  }
  function addToken(i: number) {
    if (checked || !q?.tokens?.[i] || tokens.includes(i)) return;
    setTokens(previous => previous.includes(i) ? previous : [...previous, i]);
    playSound("select");
  }
  function dropToken(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    const value = event.dataTransfer.getData("text/plain");
    if (/^\d+$/.test(value)) addToken(Number(value));
  }
  function endSwipe(event: PointerEvent<HTMLDivElement>) {
    if (swipeStart.current === null) return;
    const distance = event.clientX - swipeStart.current;
    swipeStart.current = null; setSwipe(0);
    if (checked || Math.abs(distance) < 55) return;
    const label = distance > 0 ? "benar" : "salah";
    const index = q.options.findIndex(option => option.trim().toLowerCase() === label);
    if (index >= 0) choose(index);
  }
  function check() {
    if (!canCheck || checked) return;
    const correct = type === "word_order" ? normalize(phrase) === normalize(q.correctText ?? "") : selected === q.answer;
    const chosen = type === "word_order" ? phrase : q.options[selected!];
    setAttempts(previous => previous.length === current ? [...previous, { correct, chosen }] : previous);
    setStreak(correct ? streak + 1 : 0);
    if (correct && (streak + 1) % 3 === 0) setBonus(b => b + 5);
    playSound(correct ? "complete" : "error");
  }
  function next() {
    if (!checked) return;
    if (current === total - 1) { setFinished(true); playSound(score === total ? "perfect" : "complete"); return; }
    setCurrent(current + 1); setSelected(null); setTokens([]); setRevealed([]); setSwipe(0);
  }
  function retry() {
    setQuestions(selectModeQuestions(bank)); setCurrent(0); setSelected(null); setTokens([]); setRevealed([]); setAttempts([]); setFinished(false); setStreak(0); setBonus(0); setSwipe(0);
  }
  if (!total) return <div className="surface p-6 text-center">Soal untuk kuis ini belum tersedia.</div>;
  if (finished) return <section className="arcade arc-result" style={css}>
    <div className="arc-result-medal"><Trophy size={48}/></div><p className="arc-kicker">Misi selesai</p><h2>{score === total ? "Luar biasa!" : "Bagus, terus berlatih!"}</h2><div className="arc-result-score">{Math.round(score / total * 100)}<small>%</small></div><p>{score} dari {total} jawaban benar · {score * 10 + bonus} poin latihan</p>
    <div className="arc-result-actions"><button type="button" className="arc-primary" onClick={retry}><RotateCcw size={18}/> Main lagi</button><Link className="arc-secondary" href="/kuis">Pusat kuis <ArrowRight size={16}/></Link></div>
    <div className="arc-review"><h3>Pembahasan jawaban</h3>{questions.map((item, i) => <details key={i}><summary>{attempts[i]?.correct ? <Check color="#0B805E" size={18}/> : <X color="#BC4651" size={18}/>}<span>{i + 1}. {repairMojibake(item.question)}</span><ChevronRight size={16}/></summary><div><p>Jawabanmu: <AnswerText text={attempts[i]?.chosen ?? "—"}/></p><p>Jawaban yang tepat: <strong><AnswerText text={type === "word_order" ? item.correctText ?? "" : item.options[item.answer] ?? ""}/></strong></p>{item.explanation && <p><AnswerText text={item.explanation}/></p>}</div></details>)}</div>
  </section>;
  return <section className={`arcade arc-${type}`} style={css}>
    <header className="arc-top"><div className="arc-brand"><span className="arc-mode-icon"><Icon size={22}/></span><div><p className="arc-kicker">Ruang permainan</p><h2>{ARCADE_NAMES[type]}</h2></div></div><div className="arc-stats"><span title="Jawaban benar berturut-turut"><Flame size={18}/> {streak}</span><span title="Poin latihan"><Gem size={17}/> {score * 10 + bonus}</span></div></header>
    <div className="arc-progress-label"><span>Soal {current + 1} / {total}</span><span>{attempts.length} selesai</span></div><div className="arc-progress" role="progressbar" aria-label="Progres kuis" aria-valuemin={0} aria-valuemax={total} aria-valuenow={attempts.length}><div style={{ width: `${attempts.length / total * 100}%` }}/></div>
    <div className="arc-stage" key={current}>
      <div className="arc-question" style={type === "true_false" ? { transform: `translateX(${swipe}px) rotate(${swipe / 18}deg)` } : undefined} onPointerDown={type === "true_false" && !checked ? event => { if ((event.target as HTMLElement).closest("button")) return; swipeStart.current = event.clientX; event.currentTarget.setPointerCapture(event.pointerId); } : undefined} onPointerMove={type === "true_false" ? event => { if (swipeStart.current !== null) setSwipe(Math.max(-85, Math.min(85, event.clientX - swipeStart.current))); } : undefined} onPointerUp={type === "true_false" ? endSwipe : undefined} onPointerCancel={() => { swipeStart.current = null; setSwipe(0); }}>
        <div className="arc-question-label"><span>PERTANYAAN {String(current + 1).padStart(2, "0")}</span>{containsArabic(q.question) && <SpeakArabicButton text={repairMojibake(q.question)}/>}</div><h3><AnswerText text={q.question}/></h3>
        {type === "matching" && <div className="arc-term"><Link2 size={19}/><AnswerText text={q.prompt ?? ""}/></div>}
      </div>

      <p className="arc-hint">{theme.hint}</p>
      {type === "word_order" ? <div className={`arc-word ${checked?.correct ? "arc-word-success" : ""}`}>
        <div className="arc-word-board" dir="rtl" onDragOver={event => { if (!checked) event.preventDefault(); }} onDrop={dropToken}>
          {tokens.length ? tokens.map((i, order) => <button className="arc-tile arc-placed" key={i} disabled={!!checked} onClick={() => setTokens(previous => previous.filter((_, k) => k !== order))}><QuizModel kind="block" index={i} state={checked?.correct ? "correct" : "selected"}/><AnswerText text={q.tokens?.[i] ?? ""}/></button>) : <span dir="ltr">Susun kata di sini</span>}
        </div><div className="arc-token-bank" dir="rtl">{(q.tokens ?? []).map((token, i) => <button key={i} className="arc-tile" type="button" draggable={!checked && !tokens.includes(i)} onDragStart={event => event.dataTransfer.setData("text/plain", String(i))} disabled={!!checked || tokens.includes(i)} onClick={() => addToken(i)}><QuizModel kind="block" index={i}/><AnswerText text={token}/></button>)}</div>
        <div className="arc-word-actions"><button className="arc-secondary" disabled={!!checked || !tokens.length} onClick={() => setTokens(previous => previous.slice(0, -1))}><Undo2 size={15}/> Urungkan</button><button className="arc-secondary" disabled={!!checked || !tokens.length} onClick={() => setTokens([])}><RotateCcw size={15}/> Reset</button></div>
      </div> : <div className="arc-options">{q.options.map((option, i) => {
        const isSelected = selected === i; const isRight = !!checked && i === q.answer; const isWrong = !!checked && isSelected && !checked.correct;
        const face = type !== "matching" || revealed.includes(i) || !!checked;
        const modelState: ModelState = isRight && checked?.correct ? "correct" : isWrong ? "wrong" : isSelected ? "selected" : type === "matching" && face ? "revealed" : "idle";
        return <button type="button" key={i} disabled={!!checked} aria-pressed={isSelected} aria-label={!face ? `Buka kartu ${letters[i]}` : undefined} className={`arc-option arc-option-${i % 4} ${isSelected ? "arc-selected" : ""} ${isRight ? "arc-right" : ""} ${isWrong ? "arc-wrong" : ""} ${type === "matching" && !face ? "arc-face-down" : ""}`} onClick={() => choose(i)}>
          <QuizModel kind={MODELS[type]} index={type === "true_false" ? (option.trim().toLowerCase() === "benar" ? 0 : 1) : i} state={modelState}/>
          <span className="arc-choice-label">
          <span className="arc-option-badge">{type === "true_false" ? (option.trim().toLowerCase() === "benar" ? <Check size={25}/> : <X size={25}/>) : type === "pattern" ? <Gem size={20}/> : type === "matching" && !face ? <Layers size={23}/> : letters[i]}</span>
          <span className={`arc-option-text ${type === "matching" && face ? "arc-face-up" : ""}`} key={type === "matching" ? String(face) : undefined}>{face ? <AnswerText text={option}/> : <>Buku {letters[i]}<small>Ketuk untuk membuka buku</small></>}</span>
          {isRight ? <Check className="arc-status" size={22}/> : isWrong ? <X className="arc-status" size={22}/> : isSelected ? <span className="arc-selected-dot"/> : null}
          </span>
        </button>;
      })}</div>}
      {checked && <div className={`arc-feedback ${checked.correct ? "arc-feedback-good" : "arc-feedback-wrong"}`} role="status">{checked.correct && <Confetti/>}<div className="arc-feedback-title">{checked.correct ? <Check size={21}/> : <X size={21}/>}<strong>{checked.correct ? "Tepat sekali! +10 poin" : "Belum tepat. Yuk, pelajari jawabannya."}</strong>{checked.correct && streak % 3 === 0 && <span>+5 bonus</span>}</div>{!checked.correct && <p>Jawaban benar: <strong><AnswerText text={type === "word_order" ? q.correctText ?? "" : q.options[q.answer] ?? ""}/></strong></p>}{q.explanation && <p><AnswerText text={q.explanation}/></p>}</div>}
    </div>
    <footer className="arc-footer"><span>Tanpa batas waktu · Main sesuai ritmemu</span>{checked ? <button type="button" className="arc-primary" onClick={next}>{current === total - 1 ? "Lihat hasil" : "Soal berikutnya"}<ArrowRight size={19}/></button> : <button type="button" className="arc-primary" disabled={!canCheck} onClick={check}>Periksa jawaban <Check size={19}/></button>}</footer>
  </section>;
}
