import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Sparkles } from "lucide-react";
import { QuizForm } from "@/components/quiz-form";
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
      <div className="quiz-hub-hero relative mt-7 overflow-hidden rounded-[30px] p-7 text-white sm:p-9">
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[.16em] text-[#DDF7F2]">
            <Sparkles size={14} /> Mode kuis pilihan
          </span>
          <h1 className="mt-4 text-3xl font-black">{mode.title}</h1>
          <p className="mt-2 max-w-xl text-sm leading-7 text-white/80">{mode.description} Soal dipilih secara acak dari seluruh materi Nahwu dan Sharaf. Setiap sesi berisi maksimal 20 soal. Mainkan mode petualangan dengan karakter animasi dan koin, atau pilih kuis biasa.</p>
          <div className="mt-5 inline-flex rounded-full bg-[#F59E0B] px-4 py-2 text-sm font-extrabold text-[#172B4D]">
            {questions.length} soal per sesi
          </div>
        </div>
      </div>

      <div className="mt-7">
        <QuizForm key={type} quizId={`mode-${type}`} questions={questions} persist={false} retryQuestionBank={questionBank} />
      </div>

      <div className="mt-7 rounded-2xl border border-[#F1DDAE] bg-[#FFFAEC] p-4 text-sm leading-6 text-[#8B641A]">
        <strong>Catatan:</strong> latihan berdasarkan jenis kuis ini menghitung nilai langsung di perangkat. Untuk menyimpan nilai, XP, dan progres ke akun, kerjakan kuis lengkap 10 soal dari masing-masing bab.
      </div>
    </section>
  );
}
