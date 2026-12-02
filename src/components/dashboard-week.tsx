import { Flame, Zap } from "lucide-react";

export type ActivityDay = {
  key: string;
  label: string;
  xp: number;
  quizzes: number;
};

export function DashboardWeek({ days, todayXp }: { days: ActivityDay[]; todayXp: number }) {
  const dailyGoal = 20;
  const progress = Math.min(100, Math.round((todayXp / dailyGoal) * 100));
  const maxXp = Math.max(dailyGoal, ...days.map((day) => day.xp));

  return (
    <section className="surface p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="section-kicker"><Flame size={14} /> Konsistensi belajar</p>
          <h2 className="mt-2 text-xl font-black text-ink">Aktivitas 7 hari</h2>
        </div>
        <span className="rounded-full bg-[#fff5d9] px-3 py-1.5 text-xs font-extrabold text-[#946e2e]">Target {dailyGoal} XP / hari</span>
      </div>

      <div className="mt-5 rounded-2xl bg-[#f7f8f3] p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-extrabold text-ink"><Zap size={16} className="text-[#c28b29]" /> Target hari ini</div>
          <span className="text-xs font-bold tabular-nums text-[#718078]">{todayXp}/{dailyGoal} XP</span>
        </div>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#e7eae1]">
          <div className="daily-goal-fill h-full rounded-full bg-gradient-to-r from-[#e8b94f] to-[#efcf79]" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-2 text-xs text-[#7b887f]">{progress >= 100 ? "Target harian tercapai. Pertahankan semangatmu!" : `Butuh ${dailyGoal - todayXp} XP lagi untuk mencapai target hari ini.`}</p>
      </div>

      <div className="mt-6 grid grid-cols-7 gap-2">
        {days.map((day) => {
          const height = day.xp > 0 ? Math.max(12, Math.round((day.xp / maxXp) * 76)) : 5;
          return (
            <div key={day.key} className="flex min-w-0 flex-col items-center gap-2" title={`${day.label}: ${day.xp} XP, ${day.quizzes} latihan`}>
              <div className="flex h-20 w-full items-end justify-center rounded-xl bg-[#f7f8f3] px-1 pb-1.5">
                <span className={`weekly-activity-bar ${day.xp > 0 ? "weekly-activity-active" : ""}`} style={{ height: `${height}px` }} />
              </div>
              <span className="text-[10px] font-bold text-[#829087]">{day.label}</span>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-xs leading-5 text-[#87938a]">Aktivitas dihitung dari kuis yang berhasil diselesaikan dan tersimpan.</p>
    </section>
  );
}
