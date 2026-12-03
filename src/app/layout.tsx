import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { InteractionProvider } from "@/components/interaction-provider";

export const metadata: Metadata = {
  title: {
    default: "Nahwu Sharaf Academy",
    template: "%s | Nahwu Sharaf Academy"
  },
  description: "Platform pembelajaran Nahwu dan Sharaf dengan jalur belajar bertahap, latihan interaktif, XP, dan progres harian."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <a href="#main-content" className="skip-link">
          Lewati ke konten utama
        </a>
        <InteractionProvider>
          <Header />
          <main id="main-content" tabIndex={-1} className="min-h-[72vh]">
            {children}
          </main>
          <Footer />
        </InteractionProvider>
      </body>
    </html>
  );
}
