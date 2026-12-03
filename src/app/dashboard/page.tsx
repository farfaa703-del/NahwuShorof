import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  Flame,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Trophy,
  TrendingUp,
  Zap,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { repairMojibake } from "@/lib/text";
import { DashboardWeek, type ActivityDay } from "@/components/dashboard-week";
import { StreakCompanion } from "@/components/streak-companion";

function jakartaDateKey(date: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

function getLastSevenDays(activity: Array<{ activity_date: string; xp_earned: number; quizzes_completed: number }> | null): ActivityDay[] {
  const activityByDate = new Map((activity ?? []).map((item) => [item.activity_date, item]));
  const today = jakartaDateKey(new Date());
  const [year, month, day] = today.split("-").map(Number);

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(Date.UTC(year, month - 1, day - (6 - index)));
    const key = date.toISOString().slice(0, 10);
    const record = activityByDate.get(key);
    const label = new Intl.DateTimeFormat("id-ID", { weekday: "short", timeZone: "UTC" }).format(date);
    return { key, label, xp: record?.xp_earned ?? 0, quizzes: record?.quizzes_completed ?? 0 };
  });
}

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [
    { data: profile },
    { data: attempts },
    { count: lessonCount },
    { data: stats, error: statsError },
    { data: activity },
  ] = await Promise.all([
    supabase.from("profiles").select("full_name,role").eq("id", user.id).single(),
    supabase.from("quiz_attempts").select("id,score,total,created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(10),
    supabase.from("lessons").select("*", { count: "exact", head: true }).eq("published", true),
    supabase.from("profiles").select("total_xp,current_streak,longest_streak,last_activity_date").eq("id", user.id).maybeSingle(),
    supabase.from("daily_activity").select("activity_date,xp_earned,quizzes_completed").eq("user_id", user.id).order("activity_date", { ascending: false }).limit(7),
  ]);

  const attemptRows = (attempts ?? []) as Array<{ id: string; score: number; total: number; created_at: string }>;
  const totalAttempts = attemptRows.length;
  const average = totalAttempts
    ? Math.round(attemptRows.reduce((sum, item) => sum + (item.total ? item.score / item.total * 100 : 0), 0) / totalAttempts)
    : 0;
  const days = getLastSevenDays(activity ?? null);
  const todayKey = jakartaDateKey(new Date());
  const todayXp = days.find((item) => item.key === todayKey)?.xp ?? 0;
  const totalXp = stats?.total_xp ?? 0;
  const lastActivityDate = stats?.last_activity_date ?? null;
  const streakIsActive = lastActivityDate === todayKey || lastActivityDate === days[5]?.key;
  const currentStreak = streakIsActive ? (stats?.current_streak ?? 0) : 0;
  const longestStreak = stats?.longest_streak ?? 0;
  const statsReady = !statsError && Boolean(stats);

  return (
    <section className="dashboard-page container-page py-8 sm:py-11">
      <div className="dashboard-welcome">
        <div className="relative z-10">
          <p className="section-kicker section-kicker-light"><Sparkles size={14} /> Dashboard belajar</p>
          <h1 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">Assalamu&apos;alaikum, {repairMojibake(profile?.full_name || "Siswa")}!</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">Setiap latihan adalah langkah kecil menuju pemahaman Bahasa Arab yang lebih baik.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href="/nahwu" className="dashboard-welcome-button">Lanjutkan belajar <ArrowRight size={16} /></Link>
            {profile?.role === "admin" && <Link href="/admin" className="dashboard-admin-link"><ShieldCheck size={15} /> Panel admin</Link>}
          </div>
        </div>
        <div className="dashboard-welcome-art" aria-hidden="true"><span>نَ</span><span>صَ</span><span>✦</span></div>
      </div>

      {!statsReady && (
        <div className="mt-5 rounded-2xl border border-[#f0dfb7] bg-[#fff9e9] p-4 text-sm leading-6 text-[#80612a]">
          <strong>Aktifkan sistem XP dan streak.</strong> Jalankan file <code className="rounded bg-white/70 px-1.5 py-0.5">supabase/gamification.sql</code> di SQL Editor Supabase agar poin dan aktivitas harian tersimpan.
        </div>
      )}

      <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="dashboard-stat-card">
          <span className="dashboard-stat-icon dashboard-stat-icon-gold"><Zap size={20} /></span>
          <div><p className="text-2xl font-black tracking-tight text-ink">{totalXp.toLocaleString("id-ID")}</p><p className="text-xs font-semibold text-[#7b887f]">Total XP</p></div>
          <span className="dashboard-stat-caption">Poin belajar</span>
        </div>
        <div className="dashboard-stat-card">
          <span className="dashboard-stat-icon dashboard-stat-icon-orange streak-icon-shell"><Flame className="streak-flame-motion" size={20} fill="currentColor" /></span>
          <div><p className="text-2xl font-black tracking-tight text-ink">{currentStreak}</p><p className="text-xs font-semibold text-[#7b887f]">Streak saat ini</p></div>
          <span className="dashboard-stat-caption">Hari beruntun</span>
        </div>
        <div className="dashboard-stat-card">
          <span className="dashboard-stat-icon dashboard-stat-icon-green"><BookOpen size={20} /></span>
          <div><p className="text-2xl font-black tracking-tight text-ink">{lessonCount ?? 0}</p><p className="text-xs font-semibold text-[#7b887f]">Materi tersedia</p></div>
          <span className="dashboard-stat-caption">Siap dipelajari</span>
        </div>
        <div className="dashboard-stat-card">
          <span className="dashboard-stat-icon dashboard-stat-icon-blue"><TrendingUp size={20} /></span>
          <div><p className="text-2xl font-black tracking-tight text-ink">{average}%</p><p className="text-xs font-semibold text-[#7b887f]">Rata-rata nilai</p></div>
          <span className="dashboard-stat-caption">10 latihan terakhir</span>
        </div>
      </div>

      <StreakCompanion currentStreak={currentStreak} longestStreak={longestStreak} todayXp={todayXp} days={days} />

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
        <DashboardWeek days={days} todayXp={todayXp} />
        <section className="surface flex flex-col p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div><p className="section-kicker"><Trophy size={14} /> Pencapaian</p><h2 className="mt-2 text-xl font-black text-ink">Terus naik level!</h2></div>
            <span className="rounded-2xl bg-[#fff5d9] p-3 text-[#a77c2e]"><Trophy size={21} /></span>
          </div>
          <div className="mt-5 space-y-3">
            <div className="achievement-row">
              <span className={`achievement-icon ${totalXp >= 50 ? "achievement-unlocked" : ""}`}>🌱</span>
              <span className="min-w-0 flex-1"><strong className="block text-sm text-ink">Langkah Pertama</strong><span className="text-xs text-[#829087]">Kumpulkan 50 XP</span></span>
              {totalXp >= 50 ? <CheckCircle2 size={18} className="text-forest" /> : <span className="text-xs font-bold text-[#9aa49d]">{totalXp}/50</span>}
            </div>
            <div className="achievement-row">
              <span className={`achievement-icon ${currentStreak >= 3 ? "achievement-unlocked" : ""}`}>🔥</span>
              <span className="min-w-0 flex-1"><strong className="block text-sm text-ink">Konsisten Belajar</strong><span className="text-xs text-[#829087]">Capai streak 3 hari</span></span>
              {currentStreak >= 3 ? <CheckCircle2 size={18} className="text-forest" /> : <span className="text-xs font-bold text-[#9aa49d]">{currentStreak}/3</span>}
            </div>
            <div className="achievement-row">
              <span className={`achievement-icon ${longestStreak >= 7 ? "achievement-unlocked" : ""}`}>🏅</span>
              <span className="min-w-0 flex-1"><strong className="block text-sm text-ink">Pejuang Pekanan</strong><span className="text-xs text-[#829087]">Capai streak 7 hari</span></span>
              {longestStreak >= 7 ? <CheckCircle2 size={18} className="text-forest" /> : <span className="text-xs font-bold text-[#9aa49d]">{longestStreak}/7</span>}
            </div>
          </div>
          <p className="mt-auto pt-5 text-xs leading-5 text-[#89958d]">Pencapaian akan terbuka otomatis saat target tercapai.</p>
        </section>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_320px]">
        <section className="surface p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><p className="section-kicker"><BookOpenCheck size={14} /> Perjalanan belajarmu</p><h2 className="mt-2 text-xl font-black text-ink">Pilih materi berikutnya</h2></div>
            <span className="rounded-full bg-[#edf4ec] px-3 py-1.5 text-xs font-extrabold text-forest">Mulai dari dasar</span>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Link href="/nahwu" className="dashboard-path-card dashboard-path-card-green">
              <span className="dashboard-path-icon"><BookOpenCheck size={21} /></span>
              <span className="min-w-0 flex-1"><strong className="block text-base font-extrabold text-ink">Jalur Nahwu</strong><span className="mt-1 block text-xs leading-5 text-[#718078]">Pahami struktur dan kedudukan kata.</span></span>
              <ArrowRight size={17} className="shrink-0 text-forest" />
            </Link>
            <Link href="/sharaf" className="dashboard-path-card dashboard-path-card-gold">
              <span className="dashboard-path-icon"><GraduationCap size={21} /></span>
              <span className="min-w-0 flex-1"><strong className="block text-base font-extrabold text-ink">Jalur Sharaf</strong><span className="mt-1 block text-xs leading-5 text-[#718078]">Kenali pola dan perubahan bentuk kata.</span></span>
              <ArrowRight size={17} className="shrink-0 text-[#9b7737]" />
            </Link>
          </div>
          <Link href="/tashrif" className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-forest hover:gap-3">Buka tabel tashrif <ArrowRight size={16} /></Link>
        </section>

        <section className="surface p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div><p className="section-kicker"><Sparkles size={14} /> Aktivitas terbaru</p><h2 className="mt-2 text-xl font-black text-ink">Riwayat latihan</h2></div>
            <span className="rounded-xl bg-[#f5f7f1] p-2.5 text-forest"><BookOpen size={18} /></span>
          </div>
          {attemptRows.length ? (
            <div className="mt-4 divide-y divide-[#edf0e9]">
              {attemptRows.slice(0, 5).map((attempt) => (
                <div key={attempt.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0"><p className="truncate text-sm font-bold text-ink">Latihan #{attempt.id.slice(0, 8)}</p><p className="mt-1 text-[11px] text-[#89958d]">{new Date(attempt.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}</p></div>
                  <span className="shrink-0 rounded-full bg-[#edf4ec] px-3 py-1 text-xs font-extrabold text-forest">{attempt.score}/{attempt.total}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-2xl bg-[#f7f8f3] p-5 text-center">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-forest"><BookOpenCheck size={20} /></span>
              <p className="mt-3 text-sm font-bold text-ink">Belum ada latihan</p>
              <p className="mt-1 text-xs leading-5 text-[#7d8981]">Kerjakan kuis pertamamu untuk mulai mengumpulkan XP.</p>
              <Link href="/nahwu" className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold text-forest">Cari materi <ArrowRight size={14} /></Link>
            </div>
          )}
        </section>
      </div>
    </section>
  );
}
