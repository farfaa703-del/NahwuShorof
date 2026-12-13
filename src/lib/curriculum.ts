import curriculumJson from "@/data/expanded-curriculum.json";
import type { Lesson, QuizQuestion, Subject } from "@/lib/types";

type CurriculumEntry = Lesson & {
  quiz_title: string;
  questions: QuizQuestion[];
};

export const expandedCurriculum = curriculumJson as unknown as CurriculumEntry[];

export function getLocalLessons(subject?: Subject): Lesson[] {
  return expandedCurriculum
    .filter((lesson) => !subject || lesson.subject === subject)
    .map(({ quiz_title: _quizTitle, questions: _questions, ...lesson }) => ({
      ...lesson,
      id: lesson.slug,
      published: true,
      created_at: "",
    }));
}

export function getLocalLessonBySlug(slug: string): Lesson | null {
  const lesson = expandedCurriculum.find((item) => item.slug === slug);
  if (!lesson) return null;
  const { quiz_title: _quizTitle, questions: _questions, ...record } = lesson;
  return { ...record, id: record.slug, published: true, created_at: "" };
}

export function getLocalQuizBySlug(slug: string) {
  const lesson = expandedCurriculum.find((item) => item.slug === slug);
  if (!lesson) return null;
  return {
    id: lesson.slug,
    lesson_id: lesson.slug,
    title: lesson.quiz_title,
    questions: lesson.questions,
    published: true,
  };
}
