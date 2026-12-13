import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  CircleHelp,
  Grip,
  Link2,
  Sparkles,
  Type,
} from "lucide-react";
import { getPublishedLessons } from "@/lib/data";
import { getLocalQuizBySlug } from "@/lib/curriculum";
import { createClient } from "@/lib/supabase/server";
import type { QuizQuestion, QuizQuestionType } from "@/lib/types";

export const metadata: Metadata = {
  title: "Pusat Kuis Interaktif",
  description: "Latihan Nahwu dan Sharaf dengan enam jenis kuis interaktif.",
};

const quizModes: Array<{ type: QuizQuestionType; title: string; description: string; icon: typeof CircleHelp; tone: string }> = [
  { type: "multiple_choice", title: "Pilihan Ganda", description: "Pilih jawaban yang paling tepat.", icon: CircleHelp, tone: "bg-[#EEF3FF] text-[#2563EB]" },
  { type: "true_false", title: "Benar atau Salah", description: "Uji pemahaman melalui pernyataan singkat.", icon: CheckCircle2, tone: "bg-[#E6F5F3] text-[#0D9488]" },
  { type: "matching", title: "Menjodohkan", description: "Cocokkan istilah dengan definisinya.", icon: Link2, tone: "bg-[#FFF3D6] text-[#B77908]" },
  { type: "word_order", title: "Susun Kata", description: "Rangkai potongan kata menjadi susunan Arab.", icon: Grip, tone: "bg-[#F2EDFF] text-[#7855C7]" },
  { type: "harakat", title: "Tebak Harakat", description: "Pilih bentuk kata Arab yang tepat.", icon: Sparkles, tone: "bg-[#E8F4FF] text-[#2876B9]" },
  { type: "pattern", title: "Tebak Pola", description: "Kenali wazan dan pola kaidah.", icon: Type, tone: "bg-[#FDECEC] text-[#C65D5D]" },
];

type QuizRecord = { id: string; lesson_id: string; title: string; questions: QuizQuestion[] };

export default async function QuizHubPage() {
  const lessons = await getPublishedLessons();
  let quizRecords: QuizRecord[] = [];
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("quizzes").select("id,lesson_id,title,questions").eq("published", true).order("created_at", { ascending: true });
    quizRecords = (data ?? []) as QuizRecord[];
  } catch {
    // The bundled curriculum below keeps the public learning experience usable before Supabase is connected.
  }

  const firstQuizByLesson = new Map<string, QuizRecord>();
  for (const quiz of quizRecords) {
    if (!firstQuizByLesson.has(quiz.lesson_id)) firstQuizByLesson.set(quiz.lesson_id, quiz);
  }

  const entries = lessons.map((lesson) => {
    const databaseQuiz = firstQuizByLesson.get(lesson.id);
    const localQuiz = getLocalQuizBySlug(lesson.slug);
    const quiz = databaseQuiz ?? (localQuiz ? { ...localQuiz, questions: localQuiz.questions } : null);
    return { lesson, quiz };
  });
  const nahwu = entries.filter((item) => item.lesson.subject === "nahwu");
  const sharaf = entries.filter((item) => item.lesson.subject === "sharaf");

  function LessonQuizList({ title, subtitle, items, accent }: { title: string; subtitle: string; items: typeof entries; accent: "teal" | "blue" }) {
    return (
      <section className="mt-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className={`text-xs font-extrabold uppercase tracking-[.18em] ${accent === "teal" ? "text-[#0D9488]" : "text-[#2563EB]"}`}>{subtitle}</p>
            <h2 className="mt-2 text-2xl font-black text-[#0B1F3A]">{title}</h2>
          </div>
          <span className="rounded-full bg-white px-3 py-2 text-xs font-bold text-[#68766e] shadow-sm">{items.length} materi</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map(({ lesson, quiz }, index) => {
            const questions = quiz?.questions ?? [];
            const types = [...new Set(questions.map((question) => question.type ?? "multiple_choice"))];
            return (
              <article key={lesson.id} className="surface flex h-full flex-col p-5 transition hover:-translate-y-1 hover:shadow-soft">
                <div className="flex items-center justify-between gap-3">
                  <span className={`grid h-10 w-10 place-items-center rounded-2xl ${accent === "teal" ? "bg-[#E6F5F3] text-[#0D9488]" : "bg-[#EEF3FF] text-[#2563EB]"}`}><BookOpenCheck size={19} /></span>
                  <span className="text-xs font-bold text-[#9AA4AD]">BAB {String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-4 text-base font-extrabold leading-6 text-[#0B1F3A]">{lesson.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#68766e]">{lesson.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {quizModes.filter((mode) => types.includes(mode.type)).map((mode) => <span key={mode.type} className="rounded-full bg-[#F1F4F8] px-2.5 py-1 text-[10px] font-bold text-[#65748A]">{mode.title}</span>)}
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#EDF0F4] pt-4">
                  <span className="text-xs font-semibold text-[#8793A0]">{questions.length || 10} soal · {lesson.level}</span>
                  <Link href={quiz ? `/kuis/${quiz.id}` : `/materi/${lesson.slug}`} className="inline-flex items-center gap-1 text-sm font-extrabold text-[#0D9488] hover:gap-2">
                    Mulai kuis <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <section className="container-page py-10 sm:py-14">
      <div className="quiz-hub-hero relative overflow-hidden rounded-[30px] p-7 text-white sm:p-10">
        <div className="relative z-10 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[.16em] text-[#DDF7F2]"><Sparkles size={14} /> Ruang latihan interaktif</span>
          <h1 className="mt-5 text-3xl font-black leading-tight sm:text-4xl">Pusat Kuis Nahwu & Sharaf</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">Belajar tidak berhenti setelah membaca. Uji pemahaman melalui berbagai tantangan, dari mengenali harakat sampai menyusun kalimat Arab.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="rounded-full bg-white/10 px-3 py-2 text-xs font-bold">20 bab Nahwu</span>
            <span className="rounded-full bg-white/10 px-3 py-2 text-xs font-bold">15 bab Sharaf</span>
            <span className="rounded-full bg-[#F59E0B] px-3 py-2 text-xs font-extrabold text-[#172B4D]">350 soal total</span>
          </div>
        </div>
        <div className="quiz-hub-orbit" aria-hidden="true"><span>نَ</span><span>صَ</span><span>؟</span></div>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {quizModes.map((mode) => {
          const Icon = mode.icon;
          return <div key={mode.type} className="surface flex items-center gap-3 p-4"><span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${mode.tone}`}><Icon size={20} /></span><div><h2 className="text-sm font-extrabold text-[#0B1F3A]">{mode.title}</h2><p className="mt-1 text-xs leading-5 text-[#778494]">{mode.description}</p></div></div>;
        })}
      </div>

      <LessonQuizList title="Latihan Ilmu Nahwu" subtitle="Tata bahasa Arab" items={nahwu} accent="teal" />
      <LessonQuizList title="Latihan Ilmu Sharaf" subtitle="Perubahan bentuk kata" items={sharaf} accent="blue" />
      <div className="mt-10 rounded-2xl border border-[#F1DDAE] bg-[#FFFAEC] p-4 text-sm leading-6 text-[#8B641A]">
        <strong>Catatan belajar:</strong> setiap materi menyediakan 10 soal dengan variasi format. Untuk menyimpan nilai, XP, dan streak ke akun, masuk terlebih dahulu. Pratinjau tanpa akun tetap dapat digunakan untuk berlatih.
      </div>
    </section>
  );
}
