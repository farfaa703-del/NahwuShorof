"use client";

import { CheckCircle2, Coins, Flag, Gamepad2, XCircle } from "lucide-react";
import type { QuizQuestionType } from "@/lib/types";

const worlds: Record<QuizQuestionType, { name: string; sky: string; hill: string; ground: string; symbol: string; action: string }> = {
  multiple_choice: { name: "Lari di Kota Ilmu", sky: "#D9EEFF", hill: "#8DB7DE", ground: "#496B92", symbol: "أ", action: "Pilih jalur jawaban yang tepat." },
  true_false: { name: "Jembatan Kebenaran", sky: "#D9F6F0", hill: "#83C8B4", ground: "#287B70", symbol: "✓", action: "Tentukan benar atau salah untuk menyeberang." },
  matching: { name: "Lembah Pasangan", sky: "#FFF0CB", hill: "#E5BB73", ground: "#956A36", symbol: "↔", action: "Cocokkan istilah dengan pasangannya." },
  word_order: { name: "Jejak Kata", sky: "#EEE4FF", hill: "#B8A5E2", ground: "#7563A8", symbol: "ك", action: "Susun kata sampai menjadi kalimat." },
  harakat: { name: "Langit Harakat", sky: "#DCEEFF", hill: "#9CBCE6", ground: "#527CAB", symbol: "بَ", action: "Temukan harakat yang benar." },
  pattern: { name: "Gurun Wazan", sky: "#FFE8D7", hill: "#DBAA85", ground: "#A16D49", symbol: "فَعَلَ", action: "Temukan pola yang sesuai." },
};

type Props = { type: QuizQuestionType; total: number; checked: number; coins: number; feedback: boolean | undefined; event: number; animate: boolean; canCheck: boolean; onCheck: () => void };

export function QuizAdventure({ type, total, checked, coins, feedback, event, animate, canCheck, onCheck }: Props) {
  const world = worlds[type];
  const position = 9 + 82 * (checked / Math.max(total, 1));
  return (
    <section className="surface overflow-hidden p-3 sm:p-5" aria-label="Petualangan kuis">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#E6F5F3] text-[#0D9488]"><Gamepad2 size={20}/></span><div><h2 className="text-sm font-extrabold text-[#0B1F3A]">{world.name}</h2><p className="text-xs text-[#52645a]">{world.action}</p></div></div>
        <div className="flex items-center gap-2 rounded-full bg-[#FFF3D6] px-3 py-2 text-xs font-extrabold text-[#80530A]"><Coins size={17}/> {coins} / {total} koin</div>
      </div>
      <div className="qa-world" style={{ background: world.sky }} aria-hidden="true">
        <svg className="qa-landscape" viewBox="0 0 640 170" preserveAspectRatio="none">
          <circle cx="540" cy="35" r="23" fill="#FFF8D8"/>
          <path className="qa-cloud" d="M35 42h82a10 10 0 0 0-6-18 17 17 0 0 0-32-2 14 14 0 0 0-27 6 10 10 0 0 0-17 14Z" fill="white" opacity=".85"/>
          <path d="M0 115L75 62l62 44 82-69 108 82 101-65 98 50 114-70v136H0Z" fill={world.hill} opacity=".46"/>
          <path d="M0 137V92h35v45h17V80h40v57h24v-28h31v28h26V73h36v64h30V98h38v39h31V81h42v56h31v-28h39v28h23V76h48v61h23V99h39v38h27V90h34v80H0Z" fill={world.hill} opacity=".64"/>
          <path d="M0 134h640v36H0z" fill={world.ground}/><path d="M0 136h640" stroke="white" strokeWidth="3" opacity=".65"/>
          <path className="qa-track" d="M0 158h640" stroke="white" strokeWidth="3" strokeDasharray="22 20" opacity=".65"/>
        </svg>
        <div className="qa-world-symbol" dir="auto">{world.symbol}</div>
        <div className="qa-finish"><Flag size={22} fill="#FBBF24" color="#172B4D"/></div>
        <div className="qa-player-position" style={{left: `${position}%`}}>
          <div key={event} className={animate && feedback === true ? "qa-player qa-jump" : animate && feedback === false ? "qa-player qa-stumble" : "qa-player"}>
            {animate && feedback === true && <span className="qa-coin-pop">+1</span>}
            <svg viewBox="0 0 66 78" className="qa-character">
              <ellipse cx="33" cy="72" rx="24" ry="4" fill="#172B4D" opacity=".15"/>
              <path d="M23 54l-7 13h-7M39 54l9 12h9" stroke="#153451" strokeWidth="7" strokeLinecap="round" fill="none"/>
              <rect x="15" y="31" width="12" height="25" rx="5" fill="#F59E0B" transform="rotate(12 21 43)"/>
              <path d="M25 30h17l6 24H20z" fill="#0D9488" stroke="#075F58" strokeWidth="2"/>
              <path d="M24 37l-11 9M43 37l13-10" stroke="#B77953" strokeWidth="6" strokeLinecap="round"/>
              <circle cx="34" cy="20" r="14" fill="#F3C69C" stroke="#9D6A4B" strokeWidth="1.5"/>
              <path d="M20 19v-6a14 14 0 0 1 27 0v6z" fill="#FFFFFF" stroke="#D7E7E5" strokeWidth="1.5"/><path d="M20 15h27" stroke="#0D9488" strokeWidth="3"/>
              <circle cx="38" cy="22" r="1.7" fill="#172B4D"/><path d="M39 27q4 1 6-2" stroke="#9D6A4B" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
              <rect x="8" y="66" width="50" height="5" rx="2.5" fill="#FBBF24" stroke="#A56A10"/><circle cx="18" cy="72" r="3" fill="#172B4D"/><circle cx="49" cy="72" r="3" fill="#172B4D"/>
            </svg>
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 text-xs font-semibold text-[#52645a]"><span>Start</span><span>{checked} dari {total} tantangan diperiksa</span><span>Finish</span></div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p aria-live="polite" className="flex min-h-8 flex-1 items-center gap-2 text-sm font-bold text-[#0B1F3A]">
          {feedback === true ? <><CheckCircle2 size={19} className="shrink-0 text-[#0D9488]"/> Benar! Kamu mendapat 1 koin.</> : feedback === false ? <><XCircle size={19} className="shrink-0 text-[#B45309]"/> Belum tepat. Perbaiki jawaban atau lanjut.</> : "Jawab soal, lalu periksa untuk bergerak."}
        </p>
        <button type="button" onClick={onCheck} disabled={!canCheck || feedback !== undefined} className="btn-primary !px-4 !py-2 text-sm">{feedback === undefined ? "Cek & bergerak" : "Sudah diperiksa"}</button>
      </div>
    </section>
  );
}
