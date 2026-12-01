# Panduan memasang perbaikan Nahwu Shorof

File ZIP ini berisi pembaruan kode website. Supabase adalah database terpisah, jadi perubahan materi perlu dijalankan satu kali melalui SQL Editor.

## A. Perbarui kode website

1. Unduh dan ekstrak ZIP pembaruan.
2. Buka folder `NahwuShorof-updated`.
3. Unggah/perbarui isi folder proyek tersebut ke repository GitHub `NahwuShorof` pada branch `main` (jangan membuat repository baru).
4. Setelah commit berhasil, Vercel biasanya menjalankan deployment otomatis.
5. Jika deployment gagal, buka Vercel → Deployments → pilih deployment terbaru → Build Logs.

## B. Perbarui materi dan kuis di Supabase

1. Buka dashboard Supabase untuk project yang dipakai website.
2. Pilih **SQL Editor** (bukan Logs).
3. Klik **New query**.
4. Buka file `supabase/seed-content.sql` dari ZIP ini, salin seluruh isinya, lalu tempel ke SQL Editor.
5. Klik **Run** dan tunggu pesan berhasil.

File SQL tersebut memperbaiki materi Wazan dan Mauzun serta Fi'il Madhi/Mudhari'/Amr, lalu menambahkan lima materi baru: Tanda-Tanda Isim, Jumlah Fi'liyah, I'rab Dasar, Tashrif Fi'il Tsulatsi Mujarrad, dan Isim Fa'il/Maf'ul. File ini dapat dijalankan ulang tanpa menggandakan materi. Kuis contoh hanya ditambahkan jika materi tersebut belum memiliki kuis.

## C. Atur agar konfirmasi email dan login berjalan

Di Vercel → Project → Settings → Environment Variables, pastikan ada tiga variabel berikut:

- `NEXT_PUBLIC_SUPABASE_URL` — URL project Supabase.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — anon/public key Supabase (bukan service_role).
- `NEXT_PUBLIC_SITE_URL` — isi tepat `https://nahwu-shorof.vercel.app`.

Simpan perubahan lalu lakukan **Redeploy**.

Kemudian di Supabase → Authentication → URL Configuration:

- Site URL: `https://nahwu-shorof.vercel.app`
- Redirect URLs: `https://nahwu-shorof.vercel.app/auth/callback`
- Untuk tes lokal (opsional), tambahkan `http://localhost:3000/auth/callback`.

Jika opsi **Confirm email** aktif, setelah daftar pengguna harus membuka email dan menekan tautan konfirmasi terlebih dahulu. Periksa juga folder Spam. Setelah itu baru login. Jika konfirmasi email dimatikan, pengguna dapat login langsung setelah pendaftaran, sesuai pengaturan keamanan project.

## D. Cara mengecek

1. Buka `https://nahwu-shorof.vercel.app`.
2. Buka materi Sharaf dan periksa tampilan huruf Arab serta harakat.
3. Coba kuis: pilih jawaban, pindah soal, lalu selesaikan untuk melihat skor, bintang, XP sesi, dan pembahasan.
4. Coba daftar menggunakan email baru. Jika konfirmasi email aktif, konfirmasi melalui email. Setelah itu login.
5. Jika akun lama masih gagal login, pastikan email sudah dikonfirmasi dan kata sandi yang dimasukkan sama dengan saat daftar.

## Catatan

- Saya tidak dapat masuk ke akun Supabase atau Vercel milikmu, sehingga pengaturan URL, environment variables, dan eksekusi SQL tetap perlu kamu lakukan.
- Build belum dapat diuji penuh di lingkungan ini karena instalasi dependensi npm mengalami timeout. Kode sudah diperiksa untuk kesalahan sintaks TypeScript, tetapi deployment Vercel tetap perlu dipantau.
