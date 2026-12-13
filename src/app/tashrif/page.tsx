import type { Metadata } from "next";
import { TashrifStudy } from "@/components/tashrif-study";

export const metadata: Metadata = { title: "Tabel Tashrif Lughawi dan Istilahi" };

export default function TashrifPage() {
  return (
    <section className="container-page py-12">
      <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#2563EB]">Alat bantu belajar</p>
      <h1 className="mt-2 text-4xl font-black text-[#0B1F3A]">Laboratorium Tashrif</h1>
      <p className="mt-4 max-w-3xl leading-7 text-[#68766e]">Pelajari perubahan bentuk kata melalui tashrif lughawi berdasarkan 14 dhamir dan tashrif istilahi berdasarkan enam bab fi’il tsulatsi mujarrad.</p>
      <TashrifStudy />
    </section>
  );
}
