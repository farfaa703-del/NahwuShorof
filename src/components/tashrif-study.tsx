"use client";

import { useState } from "react";
import { BookOpenCheck } from "lucide-react";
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
    note: "Contoh fi’il muta’addi: menolong. Bentuk isim maf’ul مَنْصُورٌ berarti yang ditolong.",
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
    note: "Contoh pola bab kedua. Perhatikan kasrah pada ‘ain fi’il dalam mudhari’.",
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
    note: "Contoh: mengetahui. عَالِمٌ berarti orang yang mengetahui, مَعْلُومٌ berarti yang diketahui.",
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
  const [activeTab, setActiveTab] = useState<"lughawi" | "istilahi">("lughawi");

  return (
    <div className="mt-8">
      <div className="surface flex flex-wrap gap-2 p-2" role="tablist" aria-label="Jenis tashrif">
        <button type="button" role="tab" aria-selected={activeTab === "lughawi"} onClick={() => setActiveTab("lughawi")} className={`rounded-2xl px-4 py-3 text-sm font-extrabold transition ${activeTab === "lughawi" ? "bg-[#0D9488] text-white shadow-md" : "text-[#66768B] hover:bg-[#E6F5F3]"}`}>
          Tashrif Lughawi · 14 Dhamir
        </button>
        <button type="button" role="tab" aria-selected={activeTab === "istilahi"} onClick={() => setActiveTab("istilahi")} className={`rounded-2xl px-4 py-3 text-sm font-extrabold transition ${activeTab === "istilahi" ? "bg-[#2563EB] text-white shadow-md" : "text-[#66768B] hover:bg-[#EEF3FF]"}`}>
          Tashrif Istilahi · 6 Bab
        </button>
      </div>

      {activeTab === "lughawi" ? (
        <section role="tabpanel" className="mt-5 space-y-5">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 className="text-2xl font-black text-[#0B1F3A]">Tashrif Lughawi</h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-[#68766e]">Perubahan fi’il كَتَبَ mengikuti 14 dhamir. Tabel ini menampilkan bentuk madhi, mudhari’, dan amr untuk dhamir mukhathab yang dapat menerima bentuk perintah.</p>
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
      ) : (
        <section role="tabpanel" className="mt-5 space-y-5">
          <div className="rounded-[24px] border border-[#C9D8F5] bg-gradient-to-br from-[#F4F7FF] to-white p-5 sm:p-7">
            <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#2563EB] text-white"><BookOpenCheck size={21} /></span><div><p className="text-xs font-extrabold uppercase tracking-[.16em] text-[#2563EB]">Bab tsulatsi mujarrad</p><h2 className="mt-1 text-2xl font-black text-[#0B1F3A]">Tashrif Istilahi · Enam Bab</h2></div></div>
            <p className="mt-4 max-w-4xl text-sm leading-7 text-[#5F6F86]">Tashrif istilahi menampilkan perubahan dari satu akar kata menjadi bentuk-bentuk yang berbeda fungsi, seperti madhi, mudhari’, masdar, isim fa’il, isim maf’ul, amr, dan nahi. Enam bab berikut merupakan pola umum fi’il tsulatsi mujarrad.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-white px-3 py-2 text-xs font-bold text-[#3156A6]">فَعَلَ يَفْعُلُ</span>
              <span className="rounded-full bg-white px-3 py-2 text-xs font-bold text-[#3156A6]">فَعَلَ يَفْعِلُ</span>
              <span className="rounded-full bg-white px-3 py-2 text-xs font-bold text-[#3156A6]">فَعَلَ يَفْعَلُ</span>
              <span className="rounded-full bg-white px-3 py-2 text-xs font-bold text-[#3156A6]">فَعِلَ يَفْعَلُ</span>
              <span className="rounded-full bg-white px-3 py-2 text-xs font-bold text-[#3156A6]">فَعُلَ يَفْعُلُ</span>
              <span className="rounded-full bg-white px-3 py-2 text-xs font-bold text-[#3156A6]">فَعِلَ يَفْعِلُ</span>
            </div>
          </div>

          <div className="space-y-4">
            {abwab.map((bab) => (
              <article key={bab.number} className="surface overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF0F4] bg-[#FAFBFE] px-5 py-4">
                  <div><p className="text-[11px] font-extrabold uppercase tracking-[.16em] text-[#2563EB]">Bab {bab.number}</p><h3 className="arabic mt-1 text-2xl font-bold text-[#0B1F3A]">{bab.name}</h3></div>
                  <span className="arabic rounded-xl bg-[#EEF3FF] px-3 py-2 text-lg font-bold text-[#2563EB]">{bab.wazan}</span>
                </div>
                <div className="overflow-x-auto p-3 sm:p-5">
                  <table className="w-full min-w-[840px] border-collapse text-center">
                    <thead><tr className="text-xs font-extrabold text-[#65748A]">{istilahiColumns.map(([label]) => <th key={label} className="border-b border-[#EDF0F4] px-3 py-3">{label}</th>)}</tr></thead>
                    <tbody><tr>{istilahiColumns.map(([label, key]) => {
                      const value = bab[key as keyof typeof bab] as string;
                      return <td key={label} className="px-3 py-4"><span className={`arabic text-lg font-bold ${value === "—" ? "text-[#A5AFBA]" : "text-[#0B1F3A]"}`}>{value}</span></td>;
                    })}</tr></tbody>
                  </table>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-5">
                  <p className="max-w-3xl text-xs leading-5 text-[#718096]">{bab.note}</p>
                  <SpeakArabicButton text={[bab.madhi,bab.mudhari,bab.masdar,bab.fail,bab.maful,bab.amr,bab.nahi].filter((value) => value !== "—").join("، ")} label={`Dengarkan ${bab.name}`} />
                </div>
              </article>
            ))}
          </div>
          <div className="rounded-2xl border border-[#F1DDAE] bg-[#FFFAEC] p-4 text-xs leading-6 text-[#8B641A]">
            <strong>Catatan akademik:</strong> keenam bab adalah pola dasar yang umum diajarkan. Masdar dan beberapa bentuk turunan dapat berbeda menurut pemakaian. Untuk fi’il lazim seperti حَسُنَ, isim maf’ul langsung tidak lazim digunakan. Cocokkan tabel dengan kitab Sharaf yang dipakai di kelas sebelum menjadikannya bahan evaluasi formal.
          </div>
        </section>
      )}
    </div>
  );
}
