"use client";

import Link from "next/link";
import { useState } from "react";
import { BookOpen, Menu, X } from "lucide-react";

const links = [
  { href: "/nahwu", label: "Belajar Nahwu" },
  { href: "/sharaf", label: "Belajar Sharaf" },
  { href: "/tashrif", label: "Tabel Tashrif" },
  { href: "/kuis", label: "Pusat Kuis Interaktif" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative md:hidden">
      <button
        type="button"
        className="mobile-menu-trigger"
        aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
        aria-expanded={open}
        aria-controls="mobile-site-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
      </button>
      <nav
        id="mobile-site-menu"
        className="mobile-site-menu"
        aria-label="Navigasi seluler"
        hidden={!open}
      >
        <div className="mb-2 flex items-center gap-2 border-b border-[#edf0e9] px-3 pb-3 text-xs font-extrabold uppercase tracking-[.14em] text-[#89958c]">
          <BookOpen size={14} aria-hidden="true" /> Menu pembelajaran
        </div>
        {links.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="mobile-site-link">
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
