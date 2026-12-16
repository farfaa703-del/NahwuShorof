import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { QuizArcade } from "@/components/quiz-arcade";
import { getPublishedLessons } from "@/lib/data";
import { getLocalQuizBySlug } from "@/lib/curriculum";
import { createClient } from "@/lib/supabase/server";
import { repairDatabaseText } from "@/lib/text";
import { selectModeQuestions } from "@/lib/quiz-session";
import type { QuizQuestion, QuizQuestionType } from "@/lib/types";

const quizModeInfo: Record<QuizQuestionType, { title: string; description: string }> = {
  multiple_choice: { title: "Pilihan Ganda", description: "Pilih jawaban yang paling tepat." },
  true_false: { title: "Benar atau Salah", description: "Tentukan apakah pernyataan yang diberikan benar atau salah." },
  matching: { title: "Menjodohkan", description: "Cocokkan istilah dengan definisi yang tepat." },
  word_order: { title: "Susun Kata", description: "Rangkai potongan kata menjadi susunan bahasa Arab yang benar." },
  harakat: { title: "Tebak Harakat", description: "Pilih bentuk kata Arab dengan harakat yang tepat." },
  pattern: { title: "Tebak Pola", description: "Kenali wazan dan pola kaidah Nahwu–Sharaf." },
};

const validTypes = Object.keys(quizModeInfo) as QuizQuestionType[];
type QuizRecord = { id: string; lesson_id: string; title: string; questions: QuizQuestion[] };

export default async function QuizModePage({ params }: { params: Promise<{ type: string }> }) {
  const { type: rawType } = await params;
  if (!validTypes.includes(rawType as QuizQuestionType)) notFound();
  const type = rawType as QuizQuestionType;
  const mode = quizModeInfo[type];

  const lessons = await getPublishedLessons();
  let quizRecords: QuizRecord[] = [];
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("quizzes")
      .select("id,lesson_id,title,questions")
      .eq("published", true)
      .order("created_at", { ascending: true });
    if (!error && data) quizRecords = repairDatabaseText(data) as QuizRecord[];
  } catch {
    // Local curriculum below keeps the six quiz modes available without a database connection.
  }

  const firstQuizByLesson = new Map<string, QuizRecord>();
  for (const quiz of quizRecords) {
    const current = firstQuizByLesson.get(quiz.lesson_id);
    if (!current || (current.questions?.length ?? 0) < 10 && (quiz.questions?.length ?? 0) >= 10) {
      firstQuizByLesson.set(quiz.lesson_id, quiz);
    }
  }

  const questionBank = lessons.flatMap((lesson) => {
    const databaseQuiz = firstQuizByLesson.get(lesson.id);
    const localQuiz = getLocalQuizBySlug(lesson.slug);
    const databaseQuestions = databaseQuiz?.questions ?? [];
    const sourceQuestions = databaseQuestions.length >= 10
      ? databaseQuestions
      : localQuiz?.questions ?? databaseQuestions;
    return sourceQuestions.filter((question) => (question.type ?? "multiple_choice") === type);
  });

  const questions = selectModeQuestions(questionBank);

  return (
    <section className="container-page max-w-3xl py-10 sm:py-14">
      <Link href="/kuis" className="inline-flex items-center gap-2 text-sm font-bold text-[#0D9488] hover:gap-3">
        <ArrowLeft size={16} /> Kembali ke pusat kuis
      </Link>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-2xl font-black text-[#0B1F3A] sm:text-3xl">{mode.title}</h1>
        <p className="mt-1 text-sm leading-6 text-[#68766e]">{mode.description}</p></div>
        <span className="rounded-full bg-[#E6F5F3] px-3 py-2 text-xs font-bold text-[#0D766E]">{questions.length} soal acak · Tanpa timer</span>
      </div>

      <div className="mt-7">
        <QuizArcade key={type} type={type} questions={questions} bank={questionBank} />
      </div>

      <div className="mt-7 rounded-2xl border border-[#F1DDAE] bg-[#FFFAEC] p-4 text-sm leading-6 text-[#8B641A]">
        <strong>Catatan:</strong> latihan berdasarkan jenis kuis ini menghitung nilai langsung di perangkat. Untuk menyimpan nilai, XP, dan progres ke akun, kerjakan kuis lengkap 10 soal dari masing-masing bab.
      </div>
    </section>
  );
}
