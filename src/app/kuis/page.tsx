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
import { MAX_MODE_QUESTIONS, uniqueModeQuestions } from "@/lib/quiz-session";
import { repairDatabaseText } from "@/lib/text";
import type { QuizQuestion, QuizQuestionType } from "@/lib/types";

export const metadata: Metadata = {
  title: "Pusat Kuis Interaktif",
  description: "Latihan Nahwu dan Sharaf dengan enam jenis kuis interaktif.",
};

const quizModes: Array<{ type: QuizQuestionType; title: string; description: string; icon: typeof CircleHelp; tone: string }> = [
  { type: "multiple_choice", title: "Pilihan Ganda", description: "Game Show · Pilih jawaban, raih bonus streak.", icon: CircleHelp, tone: "bg-[#EEF3FF] text-[#2563EB]" },
  { type: "true_false", title: "Benar atau Salah", description: "Swipe Card · Geser kartu atau ketuk jawaban.", icon: CheckCircle2, tone: "bg-[#E6F5F3] text-[#0D9488]" },
  { type: "matching", title: "Menjodohkan", description: "Memory Match · Buka kartu dan pilih pasangan.", icon: Link2, tone: "bg-[#FFF3D6] text-[#B77908]" },
  { type: "word_order", title: "Susun Kata", description: "Word Puzzle · Ketuk atau seret balok kata.", icon: Grip, tone: "bg-[#F2EDFF] text-[#7855C7]" },
  { type: "harakat", title: "Tebak Harakat", description: "Bubble Pop · Pecahkan gelembung jawaban benar.", icon: Sparkles, tone: "bg-[#E8F4FF] text-[#2876B9]" },
  { type: "pattern", title: "Tebak Pola", description: "Treasure Box · Buka peti dengan pola yang tepat.", icon: Type, tone: "bg-[#FDECEC] text-[#C65D5D]" },
];

type QuizRecord = { id: string; lesson_id: string; title: string; questions: QuizQuestion[] };

export default async function QuizHubPage() {
  const lessons = await getPublishedLessons();
  let quizRecords: QuizRecord[] = [];
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("quizzes").select("id,lesson_id,title,questions").eq("published", true).order("created_at", { ascending: true });
    quizRecords = repairDatabaseText(data ?? []) as QuizRecord[];
  } catch {
    // The bundled curriculum below keeps the public learning experience usable before Supabase is connected.
  }

  const firstQuizByLesson = new Map<string, QuizRecord>();
  for (const quiz of quizRecords) {
    const current = firstQuizByLesson.get(quiz.lesson_id);
    if (!current || (current.questions?.length ?? 0) < 10 && (quiz.questions?.length ?? 0) >= 10) {
      firstQuizByLesson.set(quiz.lesson_id, quiz);
    }
  }

  const entries = lessons.map((lesson) => {
    const databaseQuiz = firstQuizByLesson.get(lesson.id);
    const localQuiz = getLocalQuizBySlug(lesson.slug);
    const quiz = databaseQuiz && databaseQuiz.questions?.length >= 10
      ? databaseQuiz
      : (localQuiz ? { ...localQuiz, questions: localQuiz.questions } : databaseQuiz ?? null);
    return { lesson, quiz };
  });
  const nahwu = entries.filter((item) => item.lesson.subject === "nahwu");
  const sharaf = entries.filter((item) => item.lesson.subject === "sharaf");
  const modeQuestionBanks = new Map<QuizQuestionType, QuizQuestion[]>(quizModes.map((mode) => [mode.type, []]));
  for (const { quiz } of entries) {
    for (const question of quiz?.questions ?? []) {
      const type = question.type ?? "multiple_choice";
      modeQuestionBanks.get(type)?.push(question);
    }
  }

  const modeQuestionCounts = new Map(quizModes.map((mode) => [
    mode.type,
    Math.min(MAX_MODE_QUESTIONS, uniqueModeQuestions(modeQuestionBanks.get(mode.type) ?? []).length),
  ] as const));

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
                    {quiz ? "Mulai kuis bab" : "Pelajari materi"} <ArrowRight size={15} />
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
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">Pilih jenis permainan untuk latihan acak maksimal 20 soal per sesi, atau pilih bab tertentu untuk mengerjakan kuis lengkap berisi 10 soal campuran.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="rounded-full bg-white/10 px-3 py-2 text-xs font-bold">20 bab Nahwu</span>
            <span className="rounded-full bg-white/10 px-3 py-2 text-xs font-bold">15 bab Sharaf</span>
            <span className="rounded-full bg-[#F59E0B] px-3 py-2 text-xs font-extrabold text-[#172B4D]">Maks. {MAX_MODE_QUESTIONS} soal per jenis</span>
          </div>
        </div>
        <div className="quiz-hub-orbit" aria-hidden="true"><span>نَ</span><span>صَ</span><span>؟</span></div>
      </div>

      <div className="mt-8 mb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[.16em] text-[#0D9488]">Pilih permainan</p>
          <h2 className="mt-1 text-xl font-black text-[#0B1F3A]">Enam jenis kuis interaktif</h2>
        </div>
        <span className="text-xs font-semibold text-[#829087]">Klik salah satu kartu untuk mulai</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {quizModes.map((mode) => {
          const Icon = mode.icon;
          return (
            <Link
              key={mode.type}
              href={`/kuis/jenis/${mode.type}`}
              prefetch={false}
              aria-label={`Mulai kuis ${mode.title}`}
              className="surface group flex items-center gap-3 rounded-3xl p-4 transition duration-200 hover:-translate-y-1 hover:border-[#0D9488]/40 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2"
            >
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${mode.tone}`}><Icon size={20} /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-extrabold text-[#0B1F3A]">{mode.title}</span>
                <span className="mt-1 block text-xs leading-5 text-[#778494]">{mode.description}</span>
                <span className="mt-2 block text-[11px] font-extrabold text-[#0D9488]">{modeQuestionCounts.get(mode.type) ?? 0} soal · klik untuk mulai</span>
              </span>
              <ArrowRight size={18} className="shrink-0 text-[#9AA4AD] transition group-hover:translate-x-1 group-hover:text-[#0D9488]" />
            </Link>
          );
        })}
      </div>

      <div id="kuis-per-bab" className="mt-14 rounded-2xl border border-[#DCEBE8] bg-[#F4FBF9] p-5 sm:p-6">
        <p className="text-xs font-extrabold uppercase tracking-[.16em] text-[#0D9488]">Jalur latihan kedua</p>
        <h2 className="mt-1 text-xl font-black text-[#0B1F3A]">Kuis lengkap berdasarkan bab</h2>
        <p className="mt-2 text-sm leading-6 text-[#68766e]">Pilih bab yang sudah dipelajari. Setiap kuis bab berisi 10 soal campuran dari keenam jenis permainan dan dapat digunakan untuk mencatat XP serta progres akun setelah login.</p>
      </div>
      <LessonQuizList title="Latihan Ilmu Nahwu" subtitle="Tata bahasa Arab" items={nahwu} accent="teal" />
      <LessonQuizList title="Latihan Ilmu Sharaf" subtitle="Perubahan bentuk kata" items={sharaf} accent="blue" />
      <div className="mt-10 rounded-2xl border border-[#F1DDAE] bg-[#FFFAEC] p-4 text-sm leading-6 text-[#8B641A]">
        <strong>Catatan belajar:</strong> setiap materi menyediakan 10 soal dengan variasi format. Untuk menyimpan nilai, XP, dan streak ke akun, masuk terlebih dahulu. Pratinjau tanpa akun tetap dapat digunakan untuk berlatih.
      </div>
    </section>
  );
}
