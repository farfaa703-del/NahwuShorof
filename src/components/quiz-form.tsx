"use client";

import { useState, useTransition } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleHelp,
  LoaderCircle,
  RotateCcw,
  Trophy,
  XCircle,
} from "lucide-react";
import type { QuizQuestion } from "@/lib/types";
import { saveQuizAttempt } from "@/app/kuis/actions";

export function QuizForm({ quizId, questions }: { quizId: string; questions: QuizQuestion[] }) {
  const [answers, setAnswers] = useState<number[]>([]);
  const [current, setCurrent] = useState(0);
  const [result, setResult] = useState<{ score: number; total: number } | null>(null);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  const question = questions[current];
  const progress = questions.length ? ((current + 1) / questions.length) * 100 : 0;

  function choose(optionIndex: number) {
    setAnswers((previous) => {
      const next = [...previous];
      next[current] = optionIndex;
      return next;
    });
    setError("");
  }

  function submit() {
    setError("");
    if (questions.some((_, index) => answers[index] === undefined)) {
      setError("Masih ada soal yang belum dijawab. Periksa kembali jawabanmu, ya!");
      return;
    }
    startTransition(async () => {
      const response = await saveQuizAttempt(quizId, answers);
      if (!response.ok) setError(response.error);
      else setResult({ score: response.score, total: response.total });
    });
  }

  function retry() {
    setAnswers([]);
    setCurrent(0);
    setResult(null);
    setError("");
  }

  if (!questions.length) {
    return <div className="surface p-6 text-center text-[#68766e]">Soal untuk kuis ini belum tersedia.</div>;
  }

  if (result) {
    const percentage = Math.round((result.score / result.total) * 100);
    return (
      <div className="space-y-5">
        <section className="surface p-7 text-center">
          <Trophy className="mx-auto text-forest" size={48} />
          <p className="mt-4 text-sm font-bold uppercase tracking-widest text-forest">Latihan selesai!</p>
          <p className="mt-2 text-5xl font-black text-ink">{percentage}<span className="text-2xl">%</span></p>
          <p className="mt-2 text-[#68766e]">Jawaban benar {result.score} dari {result.total} soal.</p>
          <p className="mt-3 text-sm font-semibold text-forest">{percentage >= 80 ? "Luar biasa! Pertahankan!" : percentage >= 60 ? "Bagus! Terus tingkatkan latihanmu." : "Jangan menyerah. Pelajari pembahasan dan coba lagi!"}</p>
          <button className="btn-secondary mt-6" onClick={retry}><RotateCcw size={16} /> Ulangi latihan</button>
        </section>
        <section className="space-y-3">
          <h2 className="font-bold text-ink">Pembahasan jawaban</h2>
          {questions.map((item, index) => {
            const correct = answers[index] === item.answer;
            return (
              <article key={index} className="surface p-5">
                <div className="flex items-start gap-3">
                  {correct ? <CheckCircle2 className="mt-0.5 shrink-0 text-forest" size={20} /> : <XCircle className="mt-0.5 shrink-0 text-red-600" size={20} />}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#829087]">Soal {index + 1}</p>
                    <p className="mt-1 font-semibold text-ink">{item.question}</p>
                    <p className="mt-2 text-sm text-[#68766e]">Jawabanmu: {item.options[answers[index]] ?? "Belum dijawab"}</p>
                    <p className="mt-1 text-sm font-semibold text-forest">Jawaban benar: {item.options[item.answer]}</p>
                    {item.explanation && <p className="mt-2 rounded-xl bg-[#f4f7f1] p-3 text-sm leading-6 text-[#52645a]">{item.explanation}</p>}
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
