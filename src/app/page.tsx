import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  Brain,
  GraduationCap,
  Languages,
  Sparkles,
  Star,
  Trophy,
  Zap,
} from "lucide-react";
import { getPublishedLessons } from "@/lib/data";
import { LessonCard } from "@/components/lesson-card";
import { Hero3DVisual } from "@/components/hero-3d-visual";
import { LearningPath } from "@/components/learning-path";

export default async function HomePage() {
  const lessons = await getPublishedLessons();
  const nahwuCount = lessons.filter((item) => item.subject === "nahwu").length;
  const sharafCount = lessons.filter((item) => item.subject === "sharaf").length;
  const featured = lessons.slice(0, 3);

  return (
    <>
      <section className="home-hero relative isolate overflow-hidden">
        <div className="home-hero-glow home-hero-glow-one" aria-hidden="true" />
        <div className="home-hero-glow home-hero-glow-two" aria-hidden="true" />
        <div className="container-page grid gap-8 py-12 md:grid-cols-[1.02fr_.98fr] md:items-center md:gap-5 md:py-20">
          <div className="home-hero-copy reveal-up">
            <span className="hero-eyebrow"><Sparkles size={14} /> Ruang belajar Nahwu & Sharaf</span>
            <h1 className="mt-6 max-w-2xl text-[2.55rem] font-black leading-[1.08] tracking-[-.045em] text-ink sm:text-5xl lg:text-[3.8rem]">
              Belajar Bahasa Arab jadi <span className="hero-title-highlight">lebih seru.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#66766d] sm:text-lg">
              Mulai dari dasar, pahami pola, selesaikan tantangan, dan lihat kemampuanmu berkembang. Perjalanan Nahwu dan Sharaf dimulai dari satu langkah kecil.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/nahwu" className="btn-primary hero-cta">Mulai perjalanan <ArrowRight size={17} /></Link>
              <Link href="/register" className="btn-secondary hero-secondary"><GraduationCap size={17} /> Buat akun gratis</Link>
              <Link href="/kuis" className="btn-secondary hero-secondary"><Brain size={17} /> Coba pusat kuis</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-[#718078]">
              <span className="inline-flex items-center gap-2"><BookOpenCheck size={16} className="text-forest" /> Materi bertahap</span>
              <span className="inline-flex items-center gap-2"><Brain size={16} className="text-forest" /> 6 tipe kuis interaktif</span>
              <span className="inline-flex items-center gap-2"><Languages size={16} className="text-forest" /> Contoh berharakat</span>
            </div>
          </div>
          <div className="reveal-up reveal-delay-1">
            <Hero3DVisual />
          </div>
        </div>
        <div className="container-page relative z-10 pb-7">
          <div className="hero-trust-strip">
            <div className="flex items-center gap-3">
              <span className="hero-trust-icon"><Zap size={18} /></span>
              <span><strong className="block text-sm text-ink">Belajar aktif</strong><span className="text-xs text-[#7c8981]">Bukan hanya membaca</span></span>
            </div>
            <span className="hero-trust-divider" />
            <div className="flex items-center gap-3">
              <span className="hero-trust-icon hero-trust-icon-gold"><Trophy size={18} /></span>
              <span><strong className="block text-sm text-ink">Progres terukur</strong><span className="text-xs text-[#7c8981]">Pantau hasil latihanmu</span></span>
            </div>
            <span className="hero-trust-divider" />
            <div className="flex items-center gap-3">
              <span className="hero-trust-icon hero-trust-icon-lilac"><Star size={18} /></span>
              <span><strong className="block text-sm text-ink">Belajar konsisten</strong><span className="text-xs text-[#7c8981]">Selangkah setiap hari</span></span>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page -mt-1 pb-7 pt-7">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="overview-card">
            <span className="overview-icon overview-icon-green"><BookOpenCheck size={20} /></span>
            <div><p className="text-2xl font-black tracking-tight text-ink">{lessons.length}</p><p className="text-xs font-semibold text-[#78857d]">Materi tersedia</p></div>
          </div>
          <div className="overview-card">
            <span className="overview-icon overview-icon-gold"><BookOpenCheck size={20} /></span>
            <div><p className="text-2xl font-black tracking-tight text-ink">{nahwuCount}</p><p className="text-xs font-semibold text-[#78857d]">Materi Nahwu</p></div>
          </div>
          <div className="overview-card">
            <span className="overview-icon overview-icon-blue"><Languages size={20} /></span>
            <div><p className="text-2xl font-black tracking-tight text-ink">{sharafCount}</p><p className="text-xs font-semibold text-[#78857d]">Materi Sharaf</p></div>
          </div>
        </div>
      </section>

      <section className="container-page py-10 sm:py-14">
        <LearningPath lessons={lessons} />
      </section>

      <section className="container-page py-9 sm:py-12">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="section-kicker"><Sparkles size={14} /> Materi pilihan</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-ink sm:text-3xl">Mulai dari pelajaran dasar.</h2>
            <p className="mt-2 text-sm text-[#718078]">Pilih materi yang ingin kamu pelajari hari ini.</p>
          </div>
          <Link href="/nahwu" className="inline-flex items-center gap-2 text-sm font-extrabold text-forest transition hover:gap-3">Semua materi <ArrowUpRight size={16} /></Link>
        </div>
        {featured.length ? (
          <div className="grid gap-5 md:grid-cols-3">{featured.map((lesson) => <LessonCard key={lesson.id} lesson={lesson} />)}</div>
        ) : (
          <div className="surface p-8 text-center text-[#68766e]">Materi belum tersedia. Admin dapat menambahkan materi melalui dashboard.</div>
        )}
      </section>

      <section className="container-page pb-14 pt-5 sm:pb-20">
        <div className="home-bottom-cta">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[.15em] text-[#e9f5eb]"><Sparkles size={13} /> Perjalananmu dimulai di sini</span>
            <h2 className="mt-4 text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl">Sedikit demi sedikit, Bahasa Arab semakin dekat.</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/75">Buat akun agar hasil latihan dan perkembangan belajarmu tersimpan dalam satu tempat.</p>
            <Link href="/register" className="cta-light-button mt-6">Mulai belajar gratis <ArrowRight size={16} /></Link>
          </div>
          <div className="cta-decoration" aria-hidden="true"><span>نَ</span><span>صَ</span><span>✦</span></div>
        </div>
      </section>
    </>
  );
}
