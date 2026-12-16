# Pusat Kuis Arcade 3D (V4)

Versi ini menggantikan tampilan Arcade V3 dengan objek 3D low-poly yang merupakan bagian dari tombol jawaban. Model dibuat dari geometri XYZ, proyeksi perspektif, pencahayaan, serta animasi engsel/rotasi menggunakan Canvas 2D. Tidak membutuhkan Three.js, WebGL, atau paket baru. Objek tidak bergerak terus-menerus, tidak ada timer dan tidak ada runner.

- Pilihan ganda: Portal Ilmu (pintu terbuka jika benar).
- Benar/salah: Perisai Kebenaran (pilih perisai atau geser kartu soal).
- Menjodohkan: Perpustakaan Misteri (buka buku dan pilih definisi).
- Susun kata: Bengkel Kata (ketuk/seret balok ke papan RTL).
- Tebak harakat: Kristal Harakat (kristal berubah menjadi permata setelah benar).
- Tebak pola: Peti Wazan (tutup peti terbuka dan permata muncul jika benar).

Bank soal, pemilihan acak maksimal 20 soal tiap jenis per sesi, sistem nilai, pembahasan, dan kuis per bab tetap memakai mekanisme versi sebelumnya. Tidak ada migrasi basis data baru. Kuis berdasarkan jenis tetap mencatat nilai latihan lokal, bukan XP akun.

File utama yang diubah: `src/lib/quiz-3d.ts`, `src/components/quiz-model.tsx`, `src/components/quiz-arcade.tsx`, `src/app/globals.css`, `src/app/kuis/page.tsx`.

Pengujian: pemeriksaan sintaks TypeScript/TSX file yang berubah dan typecheck modul renderer, serta uji klik dan jawaban benar pada enam mode demo HTML menggunakan Chromium. Demo terpisah menggunakan renderer dan satu soal asli per jenis. Build Next.js penuh, integrasi Supabase, dan deployment Vercel belum diuji karena dependensi proyek tidak tersedia di lingkungan pengujian. Uji `npm install`, `npm run typecheck`, `npm run build`, dan jalankan pada HP/laptop sebelum deployment produksi.
