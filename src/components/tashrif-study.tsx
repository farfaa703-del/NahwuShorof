"use client";

import { BookOpenCheck, ArrowDown } from "lucide-react";
import Link from "next/link";
import { SpeakArabicButton } from "@/components/speak-arabic-button";
import { WazanLearningCards } from "@/components/wazan-learning-cards";

const lughawiForms = [
  ["هُوَ", "كَتَبَ", "يَكْتُبُ", "—"],
  ["هُمَا", "كَتَبَا", "يَكْتُبَانِ", "—"],
  ["هُمْ", "كَتَبُوا", "يَكْتُبُونَ", "—"],
  ["هِيَ", "كَتَبَتْ", "تَكْتُبُ", "—"],
  ["هُمَا", "كَتَبَتَا", "تَكْتُبَانِ", "—"],
  ["هُنَّ", "كَتَبْنَ", "يَكْتُبْنَ", "—"],
  ["أَنْتَ", "كَتَبْتَ", "تَكْتُبُ", "اُكْتُبْ"],
  ["أَنْتُمَا", "كَتَبْتُمَا", "تَكْتُبَانِ", "اُكْتُبَا"],
  ["أَنْتُمْ", "كَتَبْتُمْ", "تَكْتُبُونَ", "اُكْتُبُوا"],
  ["أَنْتِ", "كَتَبْتِ", "تَكْتُبِينَ", "اُكْتُبِي"],
  ["أَنْتُمَا", "كَتَبْتُمَا", "تَكْتُبَانِ", "اُكْتُبَا"],
  ["أَنْتُنَّ", "كَتَبْتُنَّ", "تَكْتُبْنَ", "اُكْتُبْنَ"],
  ["أَنَا", "كَتَبْتُ", "أَكْتُبُ", "—"],
  ["نَحْنُ", "كَتَبْنَا", "نَكْتُبُ", "—"],
];

const abwab = [
  {
    number: 1,
    name: "باب نَصَرَ يَنْصُرُ",
    wazan: "فَعَلَ يَفْعُلُ",
    madhi: "نَصَرَ",
    mudhari: "يَنْصُرُ",
    masdar: "نَصْرًا",
    fail: "نَاصِرٌ",
    maful: "مَنْصُورٌ",
    amr: "اُنْصُرْ",
    nahi: "لَا تَنْصُرْ",
    note: "Contoh fi’il muta’addi: menolong. Bentuk isim maf’ul مَنْصُورٌ berarti orang yang ditolong.",
  },
  {
    number: 2,
    name: "باب ضَرَبَ يَضْرِبُ",
    wazan: "فَعَلَ يَفْعِلُ",
    madhi: "ضَرَبَ",
    mudhari: "يَضْرِبُ",
    masdar: "ضَرْبًا",
    fail: "ضَارِبٌ",
    maful: "مَضْرُوبٌ",
    amr: "اِضْرِبْ",
    nahi: "لَا تَضْرِبْ",
    note: "Contoh pola bab kedua. Perhatikan kasrah pada ‘ain fi’il dalam bentuk mudhari’.",
  },
  {
    number: 3,
    name: "باب فَتَحَ يَفْتَحُ",
    wazan: "فَعَلَ يَفْعَلُ",
    madhi: "فَتَحَ",
    mudhari: "يَفْتَحُ",
    masdar: "فَتْحًا",
    fail: "فَاتِحٌ",
    maful: "مَفْتُوحٌ",
    amr: "اِفْتَحْ",
    nahi: "لَا تَفْتَحْ",
    note: "Contoh fi’il muta’addi: membuka. مَفْتُوحٌ berarti sesuatu yang dibuka.",
  },
  {
    number: 4,
    name: "باب عَلِمَ يَعْلَمُ",
    wazan: "فَعِلَ يَفْعَلُ",
    madhi: "عَلِمَ",
    mudhari: "يَعْلَمُ",
    masdar: "عِلْمًا",
    fail: "عَالِمٌ",
    maful: "مَعْلُومٌ",
    amr: "اِعْلَمْ",
    nahi: "لَا تَعْلَمْ",
    note: "Contoh: mengetahui. عَالِمٌ berarti orang yang mengetahui, sedangkan مَعْلُومٌ berarti sesuatu yang diketahui.",
  },
  {
    number: 5,
    name: "باب حَسُنَ يَحْسُنُ",
    wazan: "فَعُلَ يَفْعُلُ",
    madhi: "حَسُنَ",
    mudhari: "يَحْسُنُ",
    masdar: "حُسْنًا",
    fail: "حَسَنٌ",
    maful: "—",
    amr: "اُحْسُنْ",
    nahi: "لَا تَحْسُنْ",
    note: "Fi’il lazim yang bermakna menjadi baik/indah. حَسَنٌ lazim dijelaskan sebagai sifat musyabbahah; isim maf’ul langsung tidak lazim digunakan.",
  },
  {
    number: 6,
    name: "باب حَسِبَ يَحْسِبُ",
    wazan: "فَعِلَ يَفْعِلُ",
    madhi: "حَسِبَ",
    mudhari: "يَحْسِبُ",
    masdar: "حِسَابًا",
    fail: "حَاسِبٌ",
    maful: "مَحْسُوبٌ",
    amr: "اِحْسِبْ",
    nahi: "لَا تَحْسِبْ",
    note: "Contoh kata حَسِبَ dalam makna menghitung atau mengira. Masdar dan penggunaan dapat berbeda sesuai makna/konteks.",
  },
];

const istilahiColumns = [
  ["Fi’il Madhi", "madhi"],
  ["Fi’il Mudhari’", "mudhari"],
  ["Masdar", "masdar"],
  ["Isim Fa’il", "fail"],
  ["Isim Maf’ul", "maful"],
  ["Fi’il Amr", "amr"],
  ["Fi’il Nahi", "nahi"],
] as const;

export function TashrifStudy() {
  return (
    <div className="mt-8 space-y-10">
      <nav aria-label="Navigasi jenis tashrif" className="surface flex flex-wrap gap-3 p-4">
        <Link href="#tashrif-lughawi" className="inline-flex items-center gap-2 rounded-2xl bg-[#E6F5F3] px-4 py-3 text-sm font-extrabold text-[#0D766E] transition hover:bg-[#D4F0EA]">
          Tashrif Lughawi · 14 Dhamir <ArrowDown size={15} />
        </Link>
        <Link href="#tashrif-istilahi" className="inline-flex items-center gap-2 rounded-2xl bg-[#EEF3FF] px-4 py-3 text-sm font-extrabold text-[#2563EB] transition hover:bg-[#DFE9FF]">
          Tashrif Istilahi · 6 Bab <ArrowDown size={15} />
        </Link>
      </nav>

      <section id="tashrif-lughawi" className="scroll-mt-24 space-y-5">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.16em] text-[#0D9488]">Bagian pertama · perubahan menurut dhamir</p>
            <h2 className="mt-2 text-2xl font-black text-[#0B1F3A]">Tashrif Lughawi</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-[#68766e]">Perubahan fi’il كَتَبَ mengikuti 14 dhamir. Tabel menampilkan bentuk madhi, mudhari’, dan amr untuk dhamir mukhathab yang dapat menerima bentuk perintah.</p>
          </div>
          <span className="rounded-full bg-[#E6F5F3] px-3 py-2 text-xs font-bold text-[#0D9488]">Contoh: كَتَبَ يَكْتُبُ</span>
        </div>
        <WazanLearningCards />
        <p className="text-xs leading-5 text-[#829087]">Pada layar kecil, geser tabel ke samping. Tombol audio menggunakan suara Arab yang tersedia pada perangkat.</p>
        <div className="surface overflow-x-auto p-3 sm:p-5" role="region" aria-label="Tabel Tashrif Lughawi 14 dhamir" tabIndex={0}>
          <table className="w-full min-w-[760px] border-collapse text-center">
            <caption className="sr-only">Tabel tashrif lughawi kata kataba menurut empat belas dhamir.</caption>
            <thead><tr className="bg-[#E6F5F3] text-sm text-[#0B1F3A]">
              <th scope="col" className="p-3">Dhamir</th><th scope="col" className="p-3">Fi’il Madhi</th><th scope="col" className="p-3">Fi’il Mudhari’</th><th scope="col" className="p-3">Fi’il Amr</th><th scope="col" className="p-3">Audio</th>
            </tr></thead>
            <tbody>{lughawiForms.map((row, index) => (
              <tr key={index} className="border-b border-[#EDF0F4] last:border-0">
                <th scope="row" className="p-3 text-sm font-bold text-[#66768B]">{row[0]}</th>
                {row.slice(1, 4).map((form, formIndex) => <td key={formIndex} className="p-3"><span className="arabic text-xl text-[#0B1F3A]">{form}</span></td>)}
                <td className="p-3"><SpeakArabicButton text={row.filter((value) => value !== "—").join("، ")} label={`Dengarkan baris tashrif ${index + 1}`} /></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <p className="text-xs leading-6 text-[#829087]">Catatan: tabel menggunakan fi’il sahih كَتَبَ sebagai model. Bentuk aktual dapat berbeda pada fi’il mu’tal, mahmuz, mudha’af, dan pola lainnya.</p>
      </section>

      <section id="tashrif-istilahi" className="scroll-mt-24 space-y-5">
        <div className="rounded-[24px] border border-[#C9D8F5] bg-gradient-to-br from-[#F4F7FF] to-white p-5 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#2563EB] text-white"><BookOpenCheck size={21} /></span>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.16em] text-[#2563EB]">Bagian kedua · enam pola tsulatsi mujarrad</p>
              <h2 className="mt-1 text-2xl font-black text-[#0B1F3A]">Tashrif Istilahi · 6 Bab</h2>
            </div>
          </div>
          <p className="mt-4 max-w-4xl text-sm leading-7 text-[#5F6F86]">Tashrif istilahi menampilkan perubahan satu akar kata ke bentuk-bentuk yang berbeda fungsi. Enam bab berikut disusun menurut harakat ‘ain fi’il pada madhi dan mudhari’.</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {abwab.map((bab) => (
              <a key={bab.number} href={`#bab-istilahi-${bab.number}`} className="rounded-xl border border-[#DCE6FA] bg-white px-3 py-3 transition hover:border-[#2563EB] hover:bg-[#F8FAFF]">
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#6E83B8]">Bab {bab.number}</span>
                <span className="arabic mt-1 block text-lg font-bold text-[#173D83]">{bab.wazan}</span>
                <span className="arabic mt-1 block text-sm text-[#536987]">{bab.madhi} – {bab.mudhari}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {abwab.map((bab) => (
            <article id={`bab-istilahi-${bab.number}`} key={bab.number} className="surface scroll-mt-24 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF0F4] bg-[#FAFBFE] px-5 py-4">
                <div><p className="text-[11px] font-extrabold uppercase tracking-[.16em] text-[#2563EB]">Bab {bab.number} dari 6</p><h3 className="arabic mt-1 text-2xl font-bold text-[#0B1F3A]">{bab.name}</h3></div>
                <span className="arabic rounded-xl bg-[#EEF3FF] px-3 py-2 text-lg font-bold text-[#2563EB]">{bab.wazan}</span>
              </div>
              <div className="overflow-x-auto p-3 sm:p-5">
                <table className="w-full min-w-[840px] border-collapse text-center">
                  <thead><tr className="text-xs font-extrabold text-[#65748A]">{istilahiColumns.map(([label]) => <th key={label} scope="col" className="border-b border-[#EDF0F4] px-3 py-3">{label}</th>)}</tr></thead>
                  <tbody><tr>{istilahiColumns.map(([label, key]) => {
                    const value = bab[key as keyof typeof bab] as string;
                    return <td key={label} className="px-3 py-4"><span className={`arabic text-lg font-bold ${value === "—" ? "text-[#A5AFBA]" : "text-[#0B1F3A]"}`}>{value}</span></td>;
                  })}</tr></tbody>
                </table>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-5">
                <p className="max-w-3xl text-xs leading-5 text-[#718096]">{bab.note}</p>
                <SpeakArabicButton text={[bab.madhi, bab.mudhari, bab.masdar, bab.fail, bab.maful, bab.amr, bab.nahi].filter((value) => value !== "—").join("، ")} label={`Dengarkan ${bab.name}`} />
              </div>
            </article>
          ))}
        </div>
        <div className="rounded-2xl border border-[#F1DDAE] bg-[#FFFAEC] p-4 text-xs leading-6 text-[#8B641A]">
          <strong>Catatan akademik:</strong> masdar dan beberapa bentuk turunan dapat bervariasi menurut pemakaian. Untuk fi’il lazim seperti حَسُنَ, isim maf’ul langsung tidak lazim digunakan. Cocokkan tabel dengan kitab Sharaf yang dipakai sebelum menjadikannya bahan evaluasi formal.
        </div>
      </section>
    </div>
  );
}
