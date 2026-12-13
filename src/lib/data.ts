import { createClient } from "@/lib/supabase/server";
import type { Lesson, Subject } from "@/lib/types";
import { repairDatabaseText } from "@/lib/text";
import { getLocalLessonBySlug, getLocalLessons } from "@/lib/curriculum";

export async function getPublishedLessons(subject?: Subject): Promise<Lesson[]> {
  const localLessons = getLocalLessons(subject);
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
      return localLessons;
    }
    if (!data?.length) return localLessons;

    // Keep the full bundled 20 + 15 chapter curriculum visible even if Supabase
    // has only been seeded partially. Published database records override local
    // copies, while missing chapters are supplied by the bundled curriculum.
    const databaseLessons = repairDatabaseText(data as Lesson[]);
    const databaseBySlug = new Map(databaseLessons.map((lesson) => [lesson.slug, lesson]));
    const localSlugs = new Set(localLessons.map((lesson) => lesson.slug));
    const merged = [
      ...localLessons.map((lesson) => databaseBySlug.get(lesson.slug) ?? lesson),
      ...databaseLessons.filter((lesson) => !localSlugs.has(lesson.slug)),
    ];

    return merged.sort((a, b) => {
      if (a.subject !== b.subject) return a.subject === "nahwu" ? -1 : 1;
      return a.order_no - b.order_no;
    });
  } catch (error) {
    console.warn("Supabase belum tersedia; menggunakan kurikulum lokal.", error);
    return localLessons;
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
