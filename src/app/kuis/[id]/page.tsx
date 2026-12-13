import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { QuizForm } from "@/components/quiz-form";
import type { QuizQuestion } from "@/lib/types";
import { repairDatabaseText, repairMojibake } from "@/lib/text";
import { getLocalQuizBySlug } from "@/lib/curriculum";

export default async function QuizPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  type QuizPayload = { id: string; title: string; questions: QuizQuestion[] };
  let quiz: QuizPayload | null = null;
  let persist = false;
  let fallbackSlug = id;

  try {
    const supabase = await createClient();
    const [{ data: quizData }, { data: authData }] = await Promise.all([
      supabase.from("quizzes").select("id,title,questions").eq("id", id).eq("published", true).maybeSingle(),
      supabase.auth.getUser(),
    ]);

    if (quizData) {
      quiz = repairDatabaseText(quizData) as QuizPayload;
      persist = Boolean(authData.user);
    } else {
      // Lesson cards may link with the lesson ID. Resolve its quiz before falling back to local content.
      const { data: lessonBySlug } = await supabase
        .from("lessons")
        .select("id,slug")
        .eq("slug", id)
        .eq("published", true)
        .maybeSingle();
      let lessonData = lessonBySlug;
      if (!lessonData) {
        const { data: lessonById } = await supabase
          .from("lessons")
          .select("id,slug")
          .eq("id", id)
          .eq("published", true)
          .maybeSingle();
        lessonData = lessonById;
      }

      if (lessonData) {
        fallbackSlug = lessonData.slug;
        const { data: lessonQuiz } = await supabase
          .from("quizzes")
          .select("id,title,questions")
          .eq("lesson_id", lessonData.id)
          .eq("published", true)
          .order("created_at", { ascending: true })
          .limit(1)
          .maybeSingle();

        if (lessonQuiz && Array.isArray(lessonQuiz.questions) && lessonQuiz.questions.length >= 10) {
          quiz = repairDatabaseText(lessonQuiz) as QuizPayload;
          persist = Boolean(authData.user);
        }
      }
    }
  } catch {
    // Continue with the bundled public curriculum when Supabase is not configured.
  }

  if (!quiz) {
    const localQuiz = getLocalQuizBySlug(fallbackSlug);
    if (localQuiz) quiz = { id: localQuiz.id, title: localQuiz.title, questions: localQuiz.questions };
  }
  if (!quiz) return notFound();
  const activeQuiz = quiz as QuizPayload;

  return (
    <section className="container-page max-w-3xl py-10">
      <Link href="/kuis" className="inline-flex items-center gap-2 text-sm font-bold text-[#0D9488]"><ArrowLeft size={16} /> Kembali ke pusat kuis</Link>
      <div className="mt-7 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.18em] text-[#2563EB]"><Sparkles size={14} /> Latihan interaktif</div>
      <h1 className="mt-2 text-3xl font-black text-[#0B1F3A]">{repairMojibake(activeQuiz.title)}</h1>
      <p className="mt-3 text-sm leading-6 text-[#68766e]">Kuis bab ini berisi 10 soal dengan format bervariasi: pilihan ganda, benar atau salah, menjodohkan, susun kata, tebak harakat, dan tebak pola.</p>
      <div className="mt-8">
        <QuizForm quizId={activeQuiz.id} questions={activeQuiz.questions} persist={persist} />
      </div>
    </section>
  );
}
