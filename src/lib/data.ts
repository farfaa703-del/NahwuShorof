import { createClient } from "@/lib/supabase/server";
import type { Lesson, Subject } from "@/lib/types";
import { repairDatabaseText } from "@/lib/text";
import { getLocalLessonBySlug, getLocalLessons } from "@/lib/curriculum";

export async function getPublishedLessons(subject?: Subject): Promise<Lesson[]> {
  try {
    const supabase = await createClient();
    let query = supabase
      .from("lessons")
      .select("*")
      .eq("published", true)
      .order("order_no", { ascending: true });

    if (subject) query = query.eq("subject", subject);

    const { data, error } = await query;
    if (error) {
      console.error("Gagal mengambil materi:", error.message);
      return getLocalLessons(subject);
    }
    if (!data?.length) return getLocalLessons(subject);
    return repairDatabaseText(data as Lesson[]);
  } catch (error) {
    console.warn("Supabase belum tersedia; menggunakan kurikulum lokal.", error);
    return getLocalLessons(subject);
  }
}

export async function getLessonBySlug(slug: string): Promise<Lesson | null> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("lessons")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle();

    if (error || !data) return getLocalLessonBySlug(slug);
    return repairDatabaseText(data as Lesson);
  } catch {
    return getLocalLessonBySlug(slug);
  }
}
