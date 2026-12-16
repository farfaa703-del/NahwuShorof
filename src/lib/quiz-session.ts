import type { QuizQuestion } from "@/lib/types";

export const MAX_MODE_QUESTIONS = 20;

// Identical prompts and choices can occur in more than one chapter.
export function uniqueModeQuestions(questions: QuizQuestion[]): QuizQuestion[] {
  const seen = new Set<string>();
  return questions.filter((question) => {
    const key = JSON.stringify([
      question.type ?? "multiple_choice",
      question.question,
      question.prompt ?? "",
      [...(question.options ?? [])].sort(),
      [...(question.tokens ?? [])].sort(),
    ]);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function selectModeQuestions(bank: QuizQuestion[]): QuizQuestion[] {
  const questions = uniqueModeQuestions(bank);
  // Fisher–Yates: sample without replacement, leaving the original bank intact.
  for (let i = questions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [questions[i], questions[j]] = [questions[j], questions[i]];
  }
  return questions.slice(0, MAX_MODE_QUESTIONS);
}
