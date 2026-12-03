import type { Metadata } from "next";
import { ArabicText } from "@/components/arabic-text";
import { SpeakArabicButton } from "@/components/speak-arabic-button";
import { WazanLearningCards } from "@/components/wazan-learning-cards";

export const metadata: Metadata = { title: "Tabel Tashrif" };

const forms = [
  ["هُوَ", "فَعَلَ", "يَفْعَلُ", "—"],
  ["هُمَا", "فَعَلَا", "يَفْعَلَانِ", "—"],
  ["هُمْ", "فَعَلُوا", "يَفْعَلُونَ", "—"],
  ["هِيَ", "فَعَلَتْ", "تَفْعَلُ", "—"],
  ["هُمَا", "فَعَلَتَا", "تَفْعَلَانِ", "—"],
  ["هُنَّ", "فَعَلْنَ", "يَفْعَلْنَ", "—"],
  ["أَنْتَ", "فَعَلْتَ", "تَفْعَلُ", "اِفْعَلْ"],
  ["أَنْتُمَا", "فَعَلْتُمَا", "تَفْعَلَانِ", "اِفْعَلَا"],
  ["أَنْتُمْ", "فَعَلْتُمْ", "تَفْعَلُونَ", "اِفْعَلُوا"],
  ["أَنْتِ", "فَعَلْتِ", "تَفْعَلِينَ", "اِفْعَلِي"],
  ["أَنْتُمَا", "فَعَلْتُمَا", "تَفْعَلَانِ", "اِفْعَلَا"],
  ["أَنْتُنَّ", "فَعَلْتُنَّ", "تَفْعَلْنَ", "اِفْعَلْنَ"],
  ["أَنَا", "فَعَلْتُ", "أَفْعَلُ", "—"],
  ["نَحْنُ", "فَعَلْنَا", "نَفْعَلُ", "—"]
];

export default function TashrifPage() {
  return (
    <section className="container-page py-12">
      <p className="text-xs font-extrabold uppercase tracking-[.18em] text-forest">Alat bantu belajar</p>
      <h1 className="mt-2 text-4xl font-black text-ink">Tabel Tashrif Lughawi</h1>
      <p className="mt-4 max-w-3xl leading-7 text-[#68766e]">Contoh pola dasar perubahan fi&apos;il berdasarkan dhamir. Tabel ini menggunakan pola فَعَلَ sebagai model pembelajaran. Bentuk aktual dapat berubah mengikuti jenis fi&apos;il dan wazan.</p>
      <WazanLearningCards />
      <p id="tashrif-table-help" className="mt-7 text-xs text-[#829087]">
        Pada layar kecil, geser tabel ke samping untuk melihat seluruh kolom. Gunakan tombol Dengarkan pada setiap baris untuk memutar pelafalan.
      </p>
      <div className="surface mt-3 overflow-x-auto p-3 sm:p-5" role="region" aria-label="Tabel Tashrif Lughawi" aria-describedby="tashrif-table-help" tabIndex={0}>
        <table className="w-full min-w-[760px] border-collapse text-center">
          <caption className="sr-only">Tabel Tashrif Lughawi pola فَعَلَ berdasarkan 14 dhamir, berisi fi&apos;il madhi, fi&apos;il mudhari&apos;, fi&apos;il amr, dan tombol pelafalan.</caption>
          <thead>
            <tr className="bg-[#edf4ed] text-sm text-ink">
              <th scope="col" className="p-3">Dhamir</th>
              <th scope="col" className="p-3">Fi&apos;il Madhi</th>
              <th scope="col" className="p-3">Fi&apos;il Mudhari&apos;</th>
              <th scope="col" className="p-3">Fi&apos;il Amr</th>
              <th scope="col" className="p-3">Audio</th>
            </tr>
          </thead>
          <tbody>
            {forms.map((row, index) => (
              <tr key={index} className="border-b border-[#efede6] last:border-0">
                <th scope="row" className="p-3 text-sm font-bold text-[#66766d]">{row[0]}</th>
                <td className="p-3"><ArabicText className="text-xl">{row[1]}</ArabicText></td>
                <td className="p-3"><ArabicText className="text-xl">{row[2]}</ArabicText></td>
                <td className="p-3"><ArabicText className="text-xl">{row[3]}</ArabicText></td>
                <td className="p-3">
                  <SpeakArabicButton
                    text={row.filter((value) => value !== "—").join("، ")}
                    label={`Dengarkan baris tashrif ${index + 1}`}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs leading-6 text-[#829087]">Catatan akademik: tabel ini merupakan pola pengantar. Sebelum dipakai sebagai bahan evaluasi formal, validasi seluruh bentuk tashrif berdasarkan kitab atau referensi sharaf yang digunakan lembaga.</p>
    </section>
  );
}
