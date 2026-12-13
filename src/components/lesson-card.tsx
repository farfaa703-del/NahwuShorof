import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, BookOpen, ClipboardList } from "lucide-react";
import type { Lesson } from "@/lib/types";

export function LessonCard({ lesson }: { lesson: Lesson }) {
  const isNahwu = lesson.subject === "nahwu";
  const illustration = lesson.slug.includes("dhamir") || lesson.slug.includes("kalimah")
    ? "/illustrations/vocabulary.svg"
    : lesson.slug.includes("wazan") || lesson.slug.includes("tashrif")
    ? "/illustrations/sharaf.svg"
    : isNahwu
    ? "/illustrations/nahwu.svg"
    : "/illustrations/sharaf.svg";

  return (
    <article className="surface lesson-card group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-soft">
      <div className="lesson-card-art">
        <Image
          src={illustration}
          alt=""
          width={640}
          height={360}
          unoptimized
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${isNahwu ? "bg-[#e8f1e8] text-forest" : "bg-[#f5eddd] text-[#A66D08]"}`}>
          {isNahwu ? "NAHWU" : "SHARAF"}
        </span>
        <BookOpen size={18} className="text-[#8b9b90]" />
      </div>
      <h3 className="text-lg font-extrabold text-ink">{lesson.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-[#65736b]">{lesson.summary}</p>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#efede6] pt-4">
        <span className="text-xs font-semibold text-[#8a958e]">Tingkat {lesson.level}</span>
        <div className="flex flex-wrap items-center gap-3">
          <Link href={`/materi/${lesson.slug}`} className="inline-flex items-center gap-1 text-sm font-bold text-forest group-hover:gap-2">
            Pelajari <ArrowUpRight size={16} />
          </Link>
          <Link href={`/kuis/${lesson.slug}`} className="inline-flex items-center gap-1 rounded-full bg-[#E6F5F3] px-3 py-2 text-xs font-extrabold text-[#0D766E] transition hover:bg-[#D4F0EA]">
            <ClipboardList size={14} /> Kuis bab
          </Link>
        </div>
      </div>
      </div>
    </article>
  );
}
