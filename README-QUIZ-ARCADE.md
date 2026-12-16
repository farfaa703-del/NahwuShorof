# Pusat Kuis – Arcade (revisi tanpa runner)

Versi ini berbasis ZIP Maksimal-20-Soal, bukan versi Mode-Petualangan. Tidak ada runner, timer, atau objek yang harus dikejar.

- Game Show: pilihan jawaban tetap, umpan balik langsung, konfeti dan bonus streak.
- Swipe Card: geser kartu pertanyaan (kanan = benar, kiri = salah), atau ketuk tombol biasa; periksa jawaban secara eksplisit.
- Memory Match: buka kartu definisi satu per satu dan pilih pasangan untuk istilah yang ditampilkan. Ini mempertahankan struktur satu istilah per soal dari bank asli.
- Word Puzzle: klik atau drag-and-drop balok dari bank kata ke papan RTL. Ketuk balok yang sudah disusun untuk mengembalikannya; urungkan/reset tersedia.
- Bubble Pop: pilihan berbentuk gelembung diam, efek pecah setelah jawaban benar diperiksa.
- Treasure Box: peti membuka dengan animasi ketika pola yang dipilih benar.

Setiap sesi maksimal 20 soal unik dari bank yang sama, dan tombol Main lagi memilih sampel baru. Nilai berdasarkan jumlah jawaban benar; poin permainan 10 per jawaban benar dan bonus 5 setiap tiga jawaban benar beruntun. Hasil jenis kuis masih lokal; kuis per bab, Supabase, materi, dan fitur akun tidak berubah.

## File yang diubah dari versi Maksimal-20-Soal
- `src/components/quiz-arcade.tsx` (baru)
- `src/app/globals.css`
- `src/app/kuis/page.tsx`
- `src/app/kuis/jenis/[type]/page.tsx`

Untuk mengganti versi Mode-Petualangan, unggah seluruh source terbaru. Halaman mode tidak lagi merujuk komponen runner. Jika masih ada file runner lama di repository, boleh dihapus setelah memastikan tidak dipakai di tempat lain.

## Pengujian
Transpilasi TypeScript/JSX serta simulasi logika keenam mode memakai bank lokal: 20 soal, jawaban benar/salah, penguncian jawaban, hasil 95% pada 19 benar, dan pengulangan. Simulasi bukan pengujian browser/React aktual. Build Next.js, visual di browser, gesture touch, dan deployment Vercel belum diverifikasi karena dependensi project tidak tersedia dalam lingkungan pengujian. Jalankan `npm install`, `npm run typecheck`, dan `npm run build` pada lingkungan pengembangan sebelum publikasi.
