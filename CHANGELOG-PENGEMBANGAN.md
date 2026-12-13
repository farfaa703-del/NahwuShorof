# Catatan Pengembangan — Nahwu Sharaf Academy

## Rilis pengembangan 1: Hybrid Learning Experience

Arah visual: kombinasi pengalaman belajar bergamifikasi seperti Duolingo dan tampilan modern-premium yang lebih tenang.

### Pembaruan antarmuka
- Hero beranda diperbarui dengan hierarki judul, CTA, highlight, dan ringkasan fitur.
- Peta perjalanan belajar dengan tab interaktif Nahwu dan Sharaf.
- Kartu materi, panel statistik, dan CTA penutup diperbarui.
- Dashboard siswa diperbarui dengan kartu XP, streak, aktivitas mingguan, pencapaian, jalur materi, dan riwayat latihan.
- Navigasi mobile ditambahkan.
- Animasi transisi, hover, dan progress bar ditambahkan dengan dukungan `prefers-reduced-motion`.

### Pembaruan gamifikasi
- Kolom XP, streak aktif, streak terpanjang, dan tanggal aktivitas terakhir ditambahkan melalui migrasi.
- Tabel `daily_activity` menyimpan XP dan aktivitas per hari.
- RPC `submit_quiz_attempt` tetap melakukan pemeriksaan jawaban di database.
- XP hanya diberikan ketika skor terbaik siswa pada kuis yang sama meningkat: 10 XP per jawaban benar tambahan dan bonus 5 XP saat pertama kali memperoleh nilai sempurna.
- Pengulangan kuis dengan skor sama atau lebih rendah tetap tercatat sebagai aktivitas, tetapi tidak menghasilkan XP tambahan.
- Streak dihitung berdasarkan tanggal WIB (Asia/Jakarta).

### File migrasi
Jalankan `supabase/gamification.sql` satu kali melalui Supabase Dashboard → SQL Editor setelah skema MVP tersedia.

### Catatan pengujian
- Pemeriksaan sintaks TypeScript/TSX dilakukan pada seluruh file sumber.
- Build Next.js dan pemeriksaan tipe penuh belum dapat dijalankan di lingkungan penyusunan ini karena instalasi dependensi npm tidak berhasil tersambung ke registry. Jalankan `npm install`, `npm run typecheck`, dan `npm run build` di komputer lokal sebelum deployment.


## Multimedia & Aksesibilitas — 3 Desember 2026

- Memperkuat tombol pelafalan Arab dengan pemuatan voice asynchronous, status screen reader, dan pengendalian satu pemutaran aktif.
- Memperjelas kontrol mute/unmute efek suara serta aktivasi AudioContext melalui interaksi pengguna.
- Menambahkan skip link, landmark navigasi, dan indikator fokus keyboard.
- Menambahkan kartu pola Tashrif dengan efek 3D CSS yang ringan dan dukungan reduced motion.
- Menambahkan tombol pelafalan per baris pada tabel Tashrif serta struktur tabel yang lebih semantik.
- Tidak menambahkan dependency baru dan tidak mengubah database Supabase.


## Pengembangan Kurikulum Interaktif

- Penambahan katalog 20 bab Nahwu dan 15 bab Sharaf.
- Penambahan 10 soal pada setiap materi (350 soal total) dengan enam tipe kuis.
- Penambahan halaman Pusat Kuis di `/kuis`.
- Penambahan mode Susun Kata, Menjodohkan, Benar/Salah, Pilihan Ganda, Tebak Harakat, dan Tebak Pola.
- Penambahan Tashrif Istilahi enam bab pada halaman `/tashrif`, berdampingan dengan Tashrif Lughawi.
- Pembaruan palet warna menjadi teal, royal blue, amber, sand beige, dan navy.
- Penambahan kurikulum lokal sebagai fallback pratinjau sebelum Supabase dikonfigurasi.
- Migrasi database tersedia pada `supabase/expanded-curriculum.sql`.

## Perbaikan interaksi kuis (13 Desember 2026)
- Enam kartu jenis kuis di Pusat Kuis sekarang berupa tautan aktif yang membuka latihan khusus sesuai jenisnya.
- Halaman mode kuis menggabungkan soal sejenis dari 35 bab (20 Nahwu dan 15 Sharaf), sehingga kartu tidak lagi hanya menjadi informasi visual.
- Kuis lengkap 10 soal campuran tetap tersedia untuk setiap bab melalui daftar bab di Pusat Kuis.
- Kartu materi Nahwu dan Sharaf sekarang memiliki tombol langsung **Kuis bab**.
- Rute kuis mendukung pencarian berdasarkan ID kuis maupun slug bab, lalu mengambil kuis database agar hasil kuis per bab tetap dapat disimpan untuk pengguna yang login.
