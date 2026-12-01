import Link from "next/link";
import { ArrowRight, BookOpenCheck, Brain, Languages, Sparkles, GraduationCap, Layers3 } from "lucide-react";
import { getPublishedLessons } from "@/lib/data";
import { LessonCard } from "@/components/lesson-card";
import { Hero3DVisual } from "@/components/hero-3d-visual";

export default async function HomePage() {
  const lessons = await getPublishedLessons();
  const nahwuCount = lessons.filter((item) => item.subject === "nahwu").length;
  const sharafCount = lessons.filter((item) => item.subject === "sharaf").length;
  const featured = lessons.slice(0, 3);

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div className="hero-orb pointer-events-none absolute -right-28 -top-24 -z-10 h-[27rem] w-[27rem] rounded-full bg-[#dcebdc]/80 blur-3xl" />
        <div className="pointer-events-none absolute -left-28 top-40 -z-10 h-72 w-72 rounded-full bg-[#f3e9d4]/70 blur-3xl" />
        <div className="container-page grid gap-12 py-14 md:grid-cols-[1.05fr_.95fr] md:items-center md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#dce7dc] bg-white/85 px-4 py-2 text-xs font-extrabold uppercase tracking-[.14em] text-forest shadow-sm">
              <Sparkles size={14} /> Ruang belajar Nahwu & Sharaf
            </span>
            <h1 className="mt-6 max-w-2xl text-4xl font-black leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-[3.65rem]">
              Bahasa Arab terasa lebih mudah, <span className="text-forest">selangkah demi selangkah.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#66766d]">
              Pelajari struktur kalimat dan perubahan bentuk kata melalui materi terarah, contoh berharakat, tabel tashrif, serta kuis interaktif untuk menguji pemahaman.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/nahwu" className="btn-primary">Mulai belajar <ArrowRight size={17} /></Link>
              <Link href="/register" className="btn-secondary"><GraduationCap size={17} /> Buat akun gratis</Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[#718078]">
              <span className="flex items-center gap-2"><BookOpenCheck size={17} className="text-forest" /> Materi bertahap</span>
              <span className="flex items-center gap-2"><Brain size={17} className="text-forest" /> Kuis interaktif</span>
              <span className="flex items-center gap-2"><Languages size={17} className="text-forest" /> Contoh berharakat</span>
            </div>
          </div>

          <Hero3DVisual />
        </div>
      </section>

      <section className="container-page pb-8">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="surface flex items-center gap-4 p-5"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#edf4ec] text-forest"><BookOpenCheck size={21}/></span><div><p className="text-2xl font-black text-ink">{lessons.length}</p><p className="text-xs font-semibold text-[#78857d]">Materi tersedia</p></div></div>
          <div className="surface flex items-center gap-4 p-5"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f6f0e3] text-[#98733c]"><Layers3 size={21}/></span><div><p className="text-2xl font-black text-ink">{nahwuCount}</p><p className="text-xs font-semibold text-[#78857d]">Materi Nahwu</p></div></div>
          <div className="surface flex items-center gap-4 p-5"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#edf1f7] text-[#526c94]"><Languages size={21}/></span><div><p className="text-2xl font-black text-ink">{sharafCount}</p><p className="text-xs font-semibold text-[#78857d]">Materi Sharaf</p></div></div>
        </div>
      </section>

      <section className="container-page py-12">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div><p className="text-xs font-extrabold uppercase tracking-[.18em] text-forest">Jalur pembelajaran</p><h2 className="mt-2 text-3xl font-black text-ink">Pilih jalur belajarmu</h2><p className="mt-2 text-sm text-[#718078]">Dua cabang ilmu yang saling melengkapi.</p></div>
          <Link href="/tashrif" className="text-sm font-bold text-forest">Lihat tabel tashrif <ArrowRight className="inline" size={15} /></Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <Link href="/nahwu" className="surface group p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <span className="text-xs font-extrabold tracking-widest text-forest">01 / NAHWU</span>
            <h3 className="mt-3 text-2xl font-black text-ink">Menyusun kalimat dengan tepat</h3>
            <p className="mt-2 max-w-md text-sm leading-7 text-[#68766e]">Kenali jenis kata, i&apos;rab, kedudukan kata, dan pola kalimat Bahasa Arab.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-forest">Jelajahi Nahwu <ArrowRight size={16} /></span>
          </Link>
          <Link href="/sharaf" className="surface group p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <span className="text-xs font-extrabold tracking-widest text-[#a17b3e]">02 / SHARAF</span>
            <h3 className="mt-3 text-2xl font-black text-ink">Memahami perubahan bentuk kata</h3>
            <p className="mt-2 max-w-md text-sm leading-7 text-[#68766e]">Pelajari wazan, mauzun, tashrif, dan pembentukan kata dalam Bahasa Arab.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-forest">Jelajahi Sharaf <ArrowRight size={16} /></span>
          </Link>
        </div>
      </section>

      <section className="container-page py-10">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div><p className="text-xs font-extrabold uppercase tracking-[.18em] text-forest">Materi terbaru</p><h2 className="mt-2 text-3xl font-black text-ink">Lanjutkan rasa ingin tahumu</h2><p className="mt-2 text-sm text-[#718078]">Pilih materi dan pelajari sesuai ritmemu.</p></div>
          <Link href="/nahwu" className="text-sm font-bold text-forest">Semua materi <ArrowRight className="inline" size={15} /></Link>
        </div>
        {featured.length ? <div className="grid gap-5 md:grid-cols-3">{featured.map((lesson) => <LessonCard key={lesson.id} lesson={lesson} />)}</div> : <div className="surface p-8 text-center text-[#68766e]">Materi belum tersedia. Admin dapat menambahkan materi melalui dashboard.</div>}
      </section>
    </>
  );
}
