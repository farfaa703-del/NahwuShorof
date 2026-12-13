"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { QuizQuestion, QuizQuestionType } from "@/lib/types";
import { repairDatabaseText, repairMojibake } from "@/lib/text";

type LessonOption = { id: string; title: string; subject: string };
type Props = {
  action: (formData: FormData) => void | Promise<void>;
  lessons: LessonOption[];
  initialTitle?: string;
  initialLessonId?: string;
  initialPublished?: boolean;
  initialQuestions?: QuizQuestion[];
  error?: string;
};

const blankQuestion = (): QuizQuestion => ({
  type: "multiple_choice",
  question: "",
  options: ["", "", "", ""],
  answer: 0,
  explanation: ""
});

const questionTypes: Array<{ value: QuizQuestionType; label: string }> = [
  { value: "multiple_choice", label: "Pilihan ganda" },
  { value: "true_false", label: "Benar atau salah" },
  { value: "matching", label: "Menjodohkan" },
  { value: "word_order", label: "Susun kata" },
  { value: "harakat", label: "Tebak harakat" },
  { value: "pattern", label: "Tebak pola" },
];

export function QuizEditor({
  action, lessons, initialTitle = "", initialLessonId = "", initialPublished = true,
  initialQuestions = [], error
}: Props) {
  const [questions, setQuestions] = useState<QuizQuestion[]>(
    initialQuestions.length ? repairDatabaseText(initialQuestions) : [blankQuestion()]
  );

  function updateQuestion(index: number, patch: Partial<QuizQuestion>) {
    setQuestions((current) => current.map((question, i) => i === index ? { ...question, ...patch } : question));
  }

  function updateOption(questionIndex: number, optionIndex: number, value: string) {
    setQuestions((current) => current.map((question, i) => {
      if (i !== questionIndex) return question;
      const options = [...question.options];
      options[optionIndex] = value;
      return { ...question, options };
    }));
  }

  function updateType(questionIndex: number, type: QuizQuestionType) {
    setQuestions((current) => current.map((question, i) => {
      if (i !== questionIndex) return question;
      const optionCount = type === "true_false" ? 2 : 4;
      const options = Array.from({ length: optionCount }, (_, optionIndex) => question.options[optionIndex] ?? "");
      if (type === "true_false") {
        options[0] = "Benar";
        options[1] = "Salah";
      }
      return { ...question, type, options, answer: 0, ...(type === "word_order" ? { tokens: question.tokens ?? [], correctText: question.correctText ?? "" } : {}), ...(type === "matching" ? { prompt: question.prompt ?? "" } : {}) };
    }));
  }

  return (
    <form action={action} className="space-y-6">
      {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <div className="surface grid gap-5 p-6 md:grid-cols-2">
        <label className="block text-sm font-bold text-ink md:col-span-2">Judul kuis
          <input name="title" className="field mt-2" required defaultValue={repairMojibake(initialTitle)} placeholder="Contoh: Kuis Isim, Fi'il, dan Huruf" />
        </label>
        <label className="block text-sm font-bold text-ink">Materi terkait
          <select name="lesson_id" className="field mt-2" required defaultValue={initialLessonId}>
            <option value="" disabled>Pilih materi</option>
            {lessons.map((lesson) => <option key={lesson.id} value={lesson.id}>[{lesson.subject}] {repairMojibake(lesson.title)}</option>)}
          </select>
        </label>
        <label className="flex items-center gap-3 self-end pb-3 text-sm font-bold text-ink">
          <input type="checkbox" name="published" defaultChecked={initialPublished} className="h-4 w-4 accent-[#0D9488]" />
          Publikasikan kuis
        </label>
      </div>

      <input type="hidden" name="questions" value={JSON.stringify(questions)} readOnly />

      {questions.map((question, index) => (
        <section key={index} className="surface space-y-4 p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-extrabold text-ink">Pertanyaan {index + 1}</h2>
            {questions.length > 1 && <button type="button" onClick={() => setQuestions((current) => current.filter((_, i) => i !== index))} className="inline-flex items-center gap-1 text-xs font-bold text-red-600"><Trash2 size={14} /> Hapus</button>}
          </div>
          <label className="block text-sm font-bold text-ink">Jenis kuis
            <select className="field mt-2" value={question.type ?? "multiple_choice"} onChange={(event) => updateType(index, event.target.value as QuizQuestionType)}>
              {questionTypes.map((type) => <option key={type.value} value={type.value}>{type.label}</option>)}
            </select>
          </label>
          <label className="block text-sm font-bold text-ink">Teks pertanyaan
            <textarea className="field mt-2 min-h-20" required value={question.question} onChange={(event) => updateQuestion(index, { question: event.target.value })} placeholder="Tulis pertanyaan..." />
          </label>
          {question.type === "matching" && <label className="block text-sm font-bold text-ink">Istilah yang harus dijodohkan
            <input className="field mt-2" required value={question.prompt ?? ""} onChange={(event) => updateQuestion(index, { prompt: event.target.value })} placeholder="Contoh: Mubtada" />
          </label>}
          {question.type === "word_order" && <div className="grid gap-3 md:grid-cols-2">
            <label className="block text-sm font-bold text-ink">Token kata (pisahkan dengan spasi)
              <input className="field mt-2" required value={(question.tokens ?? []).join(" ")} onChange={(event) => updateQuestion(index, { tokens: event.target.value.split(/\s+/).filter(Boolean) })} placeholder="الطَّالِبُ يَقْرَأُ الْكِتَابَ" />
            </label>
            <label className="block text-sm font-bold text-ink">Susunan jawaban benar
              <input className="field mt-2" required value={question.correctText ?? ""} onChange={(event) => updateQuestion(index, { correctText: event.target.value })} placeholder="Susunan kata yang benar" />
            </label>
          </div>}
          <div className="grid gap-3 md:grid-cols-2">
            {question.options.map((option, optionIndex) => (
              <label key={optionIndex} className="block text-sm font-semibold text-ink">
                {question.type === "true_false" ? `Pilihan ${optionIndex + 1}` : `Opsi ${String.fromCharCode(65 + optionIndex)}`}
                <input className="field mt-2" required value={option} onChange={(event) => updateOption(index, optionIndex, event.target.value)} placeholder={`Jawaban ${String.fromCharCode(65 + optionIndex)}`} />
              </label>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-sm font-bold text-ink">Jawaban benar
              <select className="field mt-2" value={question.answer} onChange={(event) => updateQuestion(index, { answer: Number(event.target.value) })}>
                {question.options.map((option, optionIndex) => <option key={optionIndex} value={optionIndex}>{question.type === "true_false" ? option : `Opsi ${String.fromCharCode(65 + optionIndex)}`}</option>)}
              </select>
            </label>
            <label className="block text-sm font-bold text-ink">Pembahasan (opsional)
              <input className="field mt-2" value={question.explanation ?? ""} onChange={(event) => updateQuestion(index, { explanation: event.target.value })} placeholder="Penjelasan jawaban..." />
            </label>
          </div>
        </section>
      ))}

      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn-secondary" onClick={() => setQuestions((current) => [...current, blankQuestion()])}><Plus size={16} /> Tambah pertanyaan</button>
        <button type="submit" className="btn-primary">Simpan kuis</button>
      </div>
    </form>
  );
}
