import { ArabicText } from "@/components/arabic-text";
import { SpeakArabicButton } from "@/components/speak-arabic-button";

const examples = [
  { number: "01", title: "Fi'il Madhi", arabic: "فَعَلَ" },
  { number: "02", title: "Fi'il Mudhari'", arabic: "يَفْعَلُ" },
  { number: "03", title: "Fi'il Amr", arabic: "اِفْعَلْ" },
];

export function WazanLearningCards() {
  return (
    <section className="mt-8" aria-labelledby="wazan-cards-title">
      <div className="mb-4">
        <p className="text-xs font-extrabold uppercase tracking-[.16em] text-forest">
          Visualisasi pembelajaran
        </p>
        <h2 id="wazan-cards-title" className="mt-2 text-2xl font-black text-ink">
          Kenali tiga bentuk dalam pola dasar
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-[#68766e]">
          Contoh berikut diambil dari pola فَعَلَ yang digunakan pada tabel Tashrif di halaman ini. Tekan tombol Dengarkan untuk mendengar pelafalan dari suara yang tersedia pada perangkat.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {examples.map((item) => (
          <article className="wazan-card" key={item.number}>
            <div className="flex items-center justify-between gap-3">
              <span className="wazan-card-number">{item.number}</span>
              <span className="wazan-card-label">Pola dasar</span>
            </div>
            <h3 className="mt-5 text-sm font-extrabold text-ink">{item.title}</h3>
            <ArabicText className="wazan-card-arabic mt-3 text-3xl text-forest">
              {item.arabic}
            </ArabicText>
            <div className="mt-4">
              <SpeakArabicButton text={item.arabic} label={`Dengarkan contoh ${item.title}`} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
