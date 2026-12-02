"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

type SaveQuizAttemptResult =
  | {
      ok: true;
      score: number;
      total: number;
      xpEarned: number;
      totalXp: number;
      currentStreak: number;
    }
  | { ok: false; error: string };

export async function saveQuizAttempt(
  quizId: string,
  answers: number[]
): Promise<SaveQuizAttemptResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { ok: false, error: "Silakan masuk terlebih dahulu untuk menyimpan nilai latihan." };

  const { data, error } = await supabase.rpc("submit_quiz_attempt", {
    p_quiz_id: quizId,
    p_answers: answers
  });

  if (error) {
    const missingGamification = error.message.toLowerCase().includes("does not exist")
      || error.message.toLowerCase().includes("could not find the function")
      || error.message.toLowerCase().includes("schema cache");

    return {
      ok: false,
      error: missingGamification
        ? "Sistem XP belum diaktifkan. Admin perlu menjalankan file supabase/gamification.sql di SQL Editor Supabase."
        : error.message.includes("not found")
          ? "Latihan tidak ditemukan atau belum dipublikasikan."
          : "Nilai belum berhasil disimpan. Periksa konfigurasi database dan coba lagi."
    };
  }

  const result = Array.isArray(data) ? data[0] : data;
  if (!result) return { ok: false, error: "Server tidak mengembalikan hasil penilaian." };

  revalidatePath("/dashboard");
  return {
    ok: true,
    score: Number(result.score),
    total: Number(result.total),
    xpEarned: Number(result.xp_earned ?? Number(result.score) * 10),
    totalXp: Number(result.total_xp ?? 0),
    currentStreak: Number(result.current_streak ?? 0),
  };
}
