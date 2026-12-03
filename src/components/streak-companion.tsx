import Image from "next/image";
import { Check, Flame, Zap } from "lucide-react";
import type { ActivityDay } from "@/components/dashboard-week";

type StreakCompanionProps = {
  currentStreak: number;
  longestStreak: number;
  todayXp: number;
  days: ActivityDay[];
};

export function StreakCompanion({ currentStreak, longestStreak, todayXp, days }: StreakCompanionProps) {
  const message = currentStreak >= 7
    ? "MasyaAllah! Kamu luar biasa!"
    : currentStreak >= 3
      ? "Jangan biarkan apimu padam!"
      : todayXp > 0
        ? "Bagus! Teruskan langkahmu!"
        : "Yuk, mulai belajar hari ini!";

  return (
    <section className={`streak-showcase mt-5 ${currentStreak > 0 ? "streak-showcase-active" : ""}`} aria-label="Perjalanan streak belajar">
      <div className="streak-showcase-content">
        <div className="streak-showcase-kicker"><span className="streak-live-dot" /> KONSISTENSI BELAJAR</div>
        <div className="streak-showcase-main">
          <div className="streak-showcase-number">{currentStreak}</div>
          <div className="streak-showcase-label">
            <strong>hari beruntun</strong>
            <span>{currentStreak > 0 ? "Api belajarmu masih menyala!" : "Mulai bangun kebiasaan hebat."}</span>
          </div>
          <span className="streak-showcase-flame" aria-hidden="true"><Flame className="streak-flame-motion" size={29} fill="currentColor" /></span>
        </div>
        <p className="streak-showcase-description">
          {currentStreak > 0
            ? "Satu sesi belajar setiap hari akan membuat kemampuanmu terus berkembang."
            : "Selesaikan satu latihan hari ini untuk menyalakan streak pertamamu."}
        </p>

        <div className="streak-week-track" aria-label="Aktivitas belajar tujuh hari terakhir">
          {days.map((day, index) => {
            const completed = day.xp > 0;
            return (
              <div className={`streak-day ${completed ? "streak-day-complete" : ""} ${index === days.length - 1 ? "streak-day-today" : ""}`} key={day.key} title={`${day.label}: ${day.xp} XP`}>
                <span className="streak-day-circle">
                  {completed ? <Check size={14} strokeWidth={3} /> : index === days.length - 1 ? <Flame size={14} /> : <span className="streak-day-empty" />}
                </span>
                <span className="streak-day-label">{day.label.slice(0, 3)}</span>
              </div>
            );
          })}
        </div>
        <div className="streak-showcase-footer">
          <span><Zap size={13} /> {todayXp} XP hari ini</span>
          <span>Rekor terbaik: <strong>{longestStreak} hari</strong></span>
        </div>
      </div>

      <div className="streak-showcase-visual" aria-hidden="true">
        <span className="streak-orbit streak-orbit-one" />
        <span className="streak-orbit streak-orbit-two" />
        <span className="streak-spark streak-spark-one">✦</span>
        <span className="streak-spark streak-spark-two">✧</span>
        <span className="streak-visual-flame"><Flame size={54} fill="currentColor" /></span>
        <div className="streak-mascot-bubble">{message}</div>
        <Image
          src="/illustrations/mascot.svg"
          alt="Maskot burung hantu Nahwu Sharaf Academy"
          width={190}
          height={190}
          className="streak-mascot-image"
          unoptimized
        />
        <span className="streak-mascot-shadow" />
      </div>
    </section>
  );
}
