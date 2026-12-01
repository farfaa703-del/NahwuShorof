# Pembaruan fitur interaktif Nahwu Sharaf Academy

## Visual
- Ilustrasi SVG original: hero-book, Nahwu, Sharaf, kosakata, dan pencapaian.
- Hero buku dengan efek tilt 3D berbasis CSS perspective.
- Kartu materi dengan ilustrasi variatif dan hover 3D ringan.
- Ilustrasi piala pada layar hasil kuis.

## Audio
- Tombol pengaturan efek suara di header.
- Efek suara UI untuk memilih jawaban, kesalahan pengiriman, dan penyelesaian kuis.
- Audio UI default nonaktif; preferensi disimpan di browser.
- Tombol Dengarkan pada contoh dan pertanyaan Arab menggunakan speech synthesis perangkat (locale ar-SA).

## Teknologi dan aksesibilitas
- Tidak menambahkan dependency eksternal.
- 3D dibuat dengan CSS transform/perspective, bukan WebGL.
- Efek suara UI menggunakan Web Audio API.
- Pelafalan memakai SpeechSynthesis API dan bergantung pada voice Arab yang tersedia di browser/perangkat.
- Animasi menghormati prefers-reduced-motion.
- Ilustrasi SVG ringan dan disimpan lokal di public/illustrations.

## File utama
- src/components/interaction-provider.tsx
- src/components/sound-toggle.tsx
- src/components/speak-arabic-button.tsx
- src/components/hero-3d-visual.tsx
- public/illustrations/*.svg
- src/app/globals.css
- src/app/layout.tsx
- src/components/header.tsx
- src/components/lesson-card.tsx
- src/components/quiz-form.tsx
- src/app/page.tsx
- src/app/materi/[slug]/page.tsx

## Pemasangan
Ekstrak ZIP, lalu salin isi folder proyek ke repository lokal. Replace file dengan nama sama dan tambahkan file baru. Jangan menimpa `.env.local`, `.git`, atau konfigurasi rahasia. Commit dan push ke GitHub agar Vercel menjalankan deployment.

Tidak ada perubahan skema atau data Supabase untuk fitur ini.
