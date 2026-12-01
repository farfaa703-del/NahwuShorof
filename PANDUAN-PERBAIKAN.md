# Panduan pembaruan Nahwu Sharaf Academy

Pembaruan ini berisi penyegaran tampilan, animasi kuis, perbaikan deteksi teks Arab, serta materi dan kuis tambahan.

## 1. Perbarui source code
1. Ekstrak ZIP ini.
2. Unggah isi folder proyek ke repository GitHub yang saat ini terhubung dengan Vercel (branch yang digunakan untuk deployment).
3. Commit perubahan. Vercel akan menjalankan deployment otomatis.
4. Pantau Build Logs jika deployment gagal.

## 2. Perbarui database Supabase
1. Buka Supabase Dashboard project yang dipakai website.
2. Masuk ke SQL Editor → New query.
3. Buka `supabase/seed-content.sql` dari folder ini.
4. Salin seluruh isi file dan jalankan di SQL Editor.
5. Periksa tabel `lessons` dan `quizzes`.

Seed SQL menambahkan materi dan kuis secara idempotent berdasarkan slug. Jalankan setelah skema awal `supabase/schema.sql` tersedia. Materi baru mencakup pembagian kalimah, mubtada-khabar, huruf jar, dhamir munfashil, fi'il lazim-muta'addi, dan pola wazan tsulatsi mujarrad. File seed sebelumnya tetap disertakan.

## 3. Catatan teks Arab
Komponen Arab dan CSS sekarang menggunakan rentang Unicode Arab yang lebih luas, arah RTL, isolasi teks campuran, serta fallback font Noto Naskh Arabic/Amiri. Untuk tampilan terbaik, pastikan perangkat pengguna memiliki font Arab yang memadai atau aktifkan akses internet agar font web dapat dimuat jika kelak ditambahkan.

## 4. Pengujian setelah deploy
- Buka halaman utama di desktop dan ponsel.
- Periksa contoh Arab berharakat pada materi dan pilihan jawaban kuis.
- Coba navigasi maju/mundur dan navigasi nomor soal.
- Pastikan animasi berjalan dan tetap nyaman saat preferensi reduced motion aktif.
- Selesaikan kuis untuk memeriksa skor, XP, dan pembahasan.
- Periksa jumlah materi dan kuis baru di halaman Nahwu/Sharaf.

## 5. Batasan akses
Pembaruan kode dan SQL disiapkan, tetapi deployment ke Vercel serta eksekusi SQL di Supabase membutuhkan akses akun pemilik project. File ini tidak berisi credential atau secret Supabase.
