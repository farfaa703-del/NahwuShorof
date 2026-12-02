# Pembaruan fitur interaktif Nahwu Sharaf Academy

## Pengalaman visual
- Beranda dengan gaya hybrid: gamifikasi yang ceria dipadukan dengan tata letak modern-premium.
- Jalur belajar Nahwu dan Sharaf dengan tab interaktif.
- Maskot SVG original pada area hero.
- Kartu materi, ringkasan fitur, dan CTA dengan hover/transisi ringan.
- Dashboard siswa dengan kartu XP, streak, target XP harian, grafik aktivitas mingguan, pencapaian, dan riwayat latihan.
- Navigasi khusus perangkat mobile.
- Animasi menghormati `prefers-reduced-motion`.

## Gamifikasi
- XP diberikan ketika skor terbaik pada suatu kuis meningkat: 10 XP untuk setiap jawaban benar tambahan.
- Bonus 5 XP diberikan ketika siswa pertama kali mencapai nilai sempurna pada kuis tersebut.
- Pengulangan dengan skor sama atau lebih rendah tidak menghasilkan XP tambahan.
- Aktivitas kuis tetap tercatat untuk perhitungan streak.
- Streak memakai tanggal WIB (Asia/Jakarta).
- Riwayat kuis lama di-backfill ke `daily_activity` saat migrasi dijalankan.

## Audio dan pembelajaran Arab
- Tombol pengaturan efek suara di header.
- Efek suara UI untuk memilih jawaban, kesalahan pengiriman, dan penyelesaian kuis.
- Audio UI default nonaktif; preferensi disimpan di browser.
- Tombol Dengarkan pada contoh dan pertanyaan Arab menggunakan speech synthesis perangkat (locale ar-SA).

## Teknologi dan aksesibilitas
- Tidak menambahkan dependency eksternal baru.
- 3D dibuat dengan CSS transform/perspective, bukan WebGL.
- Efek suara UI menggunakan Web Audio API.
- Pelafalan memakai SpeechSynthesis API dan bergantung pada voice Arab yang tersedia di browser/perangkat.
- Ilustrasi SVG ringan disimpan lokal di `public/illustrations`.

## File utama
- `src/app/page.tsx`
- `src/app/dashboard/page.tsx`
- `src/app/globals.css`
- `src/components/learning-path.tsx`
- `src/components/dashboard-week.tsx`
- `src/components/mobile-nav.tsx`
- `src/components/hero-3d-visual.tsx`
- `src/components/quiz-form.tsx`
- `src/app/kuis/actions.ts`
- `supabase/gamification.sql`
- `public/illustrations/mascot.svg`

## Pemasangan
1. Ekstrak ZIP dan salin file proyek ke repository lokal.
2. Jangan menimpa `.env.local`, `.git`, atau konfigurasi rahasia.
3. Jalankan migrasi `supabase/gamification.sql` melalui Supabase Dashboard → SQL Editor.
4. Jalankan `npm install`, `npm run typecheck`, dan `npm run build`.
5. Setelah pemeriksaan lokal berhasil, commit dan push ke GitHub agar Vercel menjalankan deployment.

Migrasi gamifikasi bersifat aditif dan mempertahankan tabel serta riwayat kuis yang sudah ada.
