"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, BookOpen, BookOpenCheck, Sparkles } from "lucide-react";
import type { Lesson, Subject } from "@/lib/types";

export function LearningPath({ lessons }: { lessons: Lesson[] }) {
  const [subject, setSubject] = useState<Subject>("nahwu");
  const currentLessons = useMemo(
    () => lessons.filter((lesson) => lesson.subject === subject).sort((a, b) => a.order_no - b.order_no),
    [lessons, subject]
  );
  const isNahwu = subject === "nahwu";

  return (
    <section className="path-panel surface overflow-hidden p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="section-kicker"><Sparkles size={14} /> Peta perjalanan belajar</p>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-ink sm:text-3xl">Belajar satu langkah setiap hari.</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#718078]">Pilih jalur, buka materi, lalu lanjutkan ke pelajaran berikutnya sesuai ritmemu.</p>
        </div>
        <span className="hidden rounded-2xl bg-[#fff5d9] px-4 py-3 text-sm font-extrabold text-[#926b24] sm:inline-flex sm:items-center sm:gap-2">
          <span className="text-lg">✦</span> Belajar jadi petualangan
        </span>
      </div>

      <div className="mt-6 inline-flex rounded-full border border-[#e6e9df] bg-[#f7f8f3] p-1" role="tablist" aria-label="Pilih jalur pembelajaran">
        <button
          type="button"
          role="tab"
          aria-selected={isNahwu}
          onClick={() => setSubject("nahwu")}
          className={`path-tab ${isNahwu ? "path-tab-active" : ""}`}
        >
          <BookOpenCheck size={16} /> Nahwu
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={!isNahwu}
          onClick={() => setSubject("sharaf")}
          className={`path-tab ${!isNahwu ? "path-tab-active path-tab-gold" : ""}`}
        >
          <BookOpen size={16} /> Sharaf
        </button>
      </div>

      {currentLessons.length ? (
        <div className="mt-7 space-y-3" key={subject}>
          {currentLessons.map((lesson, index) => (
            <div className="path-step" key={lesson.id}>
              <div className="path-step-rail" aria-hidden="true">
                <span className={`path-step-number ${isNahwu ? "" : "path-step-number-gold"}`}>{index + 1}</span>
                {index < currentLessons.length - 1 && <span className="path-step-line" />}
              </div>
              <Link href={`/materi/${lesson.slug}`} className="path-step-card group">
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <span className={`path-step-icon ${isNahwu ? "" : "path-step-icon-gold"}`}><BookOpen size={19} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-[.15em] text-[#849087]">Tahap {index + 1}</span>
                      <span className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold ${isNahwu ? "bg-[#eaf3e9] text-forest" : "bg-[#f8f0df] text-[#946f32]"}`}>{lesson.level}</span>
                    </span>
                    <span className="mt-1 block text-base font-extrabold leading-snug text-ink transition group-hover:text-forest">{lesson.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-[#718078]">{lesson.summary}</span>
                  </span>
                </div>
                <span className="path-step-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-[#dce5da] bg-[#fbfcf9] p-7 text-center">
          <p className="font-bold text-ink">Materi sedang disiapkan</p>
          <p className="mt-1 text-sm text-[#718078]">Materi jalur ini akan muncul setelah diterbitkan oleh pengajar.</p>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#edf0e9] pt-5">
        <p className="text-xs font-medium text-[#859188]">Semua materi yang tampil sudah dapat dipelajari.</p>
        <Link href={isNahwu ? "/nahwu" : "/sharaf"} className="inline-flex items-center gap-2 text-sm font-extrabold text-forest transition hover:gap-3">
          Lihat seluruh materi <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
