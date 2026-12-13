# Nahwu Sharaf Academy

Aplikasi full-stack pembelajaran Nahwu dan Sharaf dasar berbasis Next.js dan Supabase.

## Fitur MVP

- Halaman publik untuk materi Nahwu dan Sharaf.
- Detail materi dengan dukungan teks Arab RTL.
- Tabel Tashrif Lughawi 14 dhamir dan Tashrif Istilahi enam bab.
- Registrasi, login, dan logout menggunakan Supabase Auth.
- Dashboard siswa dengan ringkasan XP, streak, target harian, aktivitas 7 hari, pencapaian, dan riwayat latihan.
- Peta jalur belajar Nahwu dan Sharaf dengan pemilih jalur interaktif.
- Pusat kuis dengan enam tipe latihan dan pemeriksaan jawaban melalui database untuk pengguna yang login.
- Dashboard admin untuk membuat, mengedit, menghapus, dan menerbitkan materi serta kuis dengan enam tipe pertanyaan.
- PostgreSQL dan Row Level Security (RLS) melalui Supabase.
- Animasi CSS yang menghormati pengaturan reduced motion dan navigasi khusus perangkat mobile.

## Kurikulum Interaktif (35 Bab)

Project ini juga menyediakan kurikulum tambahan yang berisi:
- 20 bab Nahwu dan 15 bab Sharaf.
- 10 soal per materi (total 350 soal).
- Palet visual: Teal `#0D9488`, Royal Blue `#2563EB`, Amber `#F59E0B`, Sand Beige `#FDFBF7`, dan Deep Navy `#0B1F3A`.
- Enam format latihan: pilihan ganda, benar/salah, menjodohkan, susun kata, tebak harakat, dan tebak pola.
- Pusat kuis di halaman `/kuis`.
- Tashrif Lughawi 14 dhamir dan Tashrif Istilahi dengan enam bab tsulatsi mujarrad.

Untuk mengisi database Supabase, jalankan file `supabase/expanded-curriculum.sql` setelah `schema.sql`, `seed-content.sql`, dan `gamification.sql`. Migrasi ini memperbarui kuis pertama pada setiap materi yang sudah ada dan mempertahankan riwayat pengerjaan kuis.

Jika Supabase belum dikonfigurasi, halaman materi dan kuis tetap dapat dipratinjau dari data lokal. Nilai dapat dihitung di browser, tetapi XP, streak, dan riwayat akun belum disimpan sampai Supabase dihubungkan.

## Pengembangan Multimedia & Aksesibilitas

Versi ZIP ini juga menyertakan peningkatan multimedia dan aksesibilitas. Baca [`MULAI-DI-SINI-MULTIMEDIA.md`](./MULAI-DI-SINI-MULTIMEDIA.md) untuk panduan pemasangan dan deployment yang lebih sederhana.

Peningkatan meliputi pelafalan Arab melalui Web Speech API, kontrol efek suara yang mengikuti user gesture, navigasi keyboard, skip link, kartu Tashrif dengan efek 3D CSS, dan tombol pelafalan per baris tabel. Tidak ada dependency tambahan atau perubahan skema database Supabase.

Catatan: suara pelafalan menggunakan voice yang tersedia pada perangkat/browser. Untuk ketepatan pengucapan materi resmi, gunakan rekaman pengajar jika tersedia. Tidak ada audio autoplay dan file rekaman MP3 belum disertakan.

## Teknologi

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS
- Supabase Auth dan PostgreSQL
- GitHub dan Vercel

## 1. Persiapan

Pastikan Node.js 20.9 atau lebih baru sudah terpasang.

Buat project baru di [Supabase](https://supabase.com/), lalu buka **Project Settings → API**. Salin Project URL dan anon/public key.

## 2. Instalasi lokal

```bash
npm install
```

Salin `.env.example` menjadi `.env.local`, lalu isi dengan kredensial project Supabase milikmu:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_OR_PUBLISHABLE_KEY
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Jangan memasukkan `service_role` key ke variabel `NEXT_PUBLIC_*` atau ke source code frontend.

## 3. Siapkan database

1. Buka Supabase Dashboard.
2. Masuk ke SQL Editor.
3. Buka file `supabase/schema.sql`.
4. Jalankan seluruh SQL.
5. Periksa tabel `profiles`, `lessons`, `quizzes`, dan `quiz_attempts`.
6. Jalankan `supabase/seed-content.sql` untuk menambahkan materi dan kuis contoh.
7. Jalankan `supabase/gamification.sql` untuk mengaktifkan XP, streak, dan aktivitas harian. Migrasi ini bersifat aditif dan aman dijalankan satu kali pada project yang sudah memiliki skema MVP.
8. Jalankan `supabase/expanded-curriculum.sql` untuk memasukkan 20 bab Nahwu, 15 bab Sharaf, dan 350 soal. Migrasi ini memperbarui kuis pertama tiap materi dan mempertahankan catatan pengerjaan lama.

`schema.sql` membuat tabel inti, trigger profil otomatis, policy RLS, empat materi contoh, dan dua kuis contoh. `gamification.sql` menambahkan tabel aktivitas serta fungsi XP dan streak.


Aturan reward saat ini:
- Setiap jawaban benar yang meningkatkan skor terbaik pada kuis yang sama memberikan 10 XP.
- Pertama kali mencapai nilai sempurna pada kuis tersebut mendapatkan bonus 5 XP.
- Mengulang kuis dengan skor yang sama atau lebih rendah tidak menambah XP, tetapi aktivitas latihan tetap tercatat.
- Streak dihitung berdasarkan hari kalender WIB (Asia/Jakarta) ketika siswa menyelesaikan kuis.
- Target harian pada dashboard adalah 20 XP; target ini merupakan indikator motivasi, bukan batas perolehan XP.

Tabel `daily_activity` hanya dapat dibaca oleh pemilik akun (atau admin). Penulisan aktivitas dan perubahan XP/streak dilakukan melalui RPC `submit_quiz_attempt` yang berjalan di database. Jangan menulis XP langsung dari browser.

## 4. Jalankan aplikasi

```bash
npm run dev
```

Buka http://localhost:3000.

Periksa tipe TypeScript dan build produksi:

```bash
npm run typecheck
npm run build
```

## 5. Membuat akun admin

1. Jalankan aplikasi.
2. Daftar akun melalui halaman `/register`.
3. Jika Supabase meminta konfirmasi email, buka email dan konfirmasi akun.
4. Buka Supabase → SQL Editor.
5. Jalankan SQL berikut dengan email akun yang ingin dijadikan admin:

```sql
update public.profiles
set role = 'admin'
where id = (
  select id from auth.users
  where email = 'admin@email.com'
);
```

6. Masuk kembali ke aplikasi. Tombol Panel Admin akan muncul di dashboard.

Registrasi publik selalu membuat role `student`. Jangan memberi akses admin melalui form registrasi publik.

## 6. Deploy ke Vercel

1. Push project ini ke repository GitHub.
2. Buka https://vercel.com dan import repository.
3. Tambahkan environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` = `https://nahwu-shorof.vercel.app`
4. Deploy.
5. Di Supabase Authentication → URL Configuration:
   - Site URL: `https://nahwu-shorof.vercel.app`
   - Redirect URLs: tambahkan `https://nahwu-shorof.vercel.app/auth/callback` dan `http://localhost:3000/auth/callback` untuk pengujian lokal.
6. Pastikan variabel `NEXT_PUBLIC_SITE_URL` di Vercel berisi `https://nahwu-shorof.vercel.app`, lalu lakukan Redeploy.
7. Jika Confirm email diaktifkan pada Supabase Authentication → Providers → Email, pengguna harus membuka email konfirmasi sebelum login. Jika ingin login langsung tanpa konfirmasi email, pengaturan Confirm email dapat dimatikan di Supabase (sesuaikan kebijakan keamanan aplikasi).

## Struktur penting

```text
src/
  app/
    admin/            # panel admin, pengelolaan materi, dan kuis
    auth/             # server actions autentikasi
    dashboard/        # dashboard siswa
    kuis/             # kuis dan penyimpanan hasil
    materi/           # detail materi
    nahwu/            # daftar materi Nahwu
    sharaf/            # daftar materi Sharaf
    tashrif/          # tabel tashrif
  components/         # komponen UI
  lib/
    data.ts           # query materi
    supabase/         # Supabase client
supabase/
  schema.sql          # skema database dan RLS
  seed-content.sql    # data contoh awal
  gamification.sql    # XP, streak, dan aktivitas harian
  expanded-curriculum.sql # 35 materi dan 350 soal
```

## Catatan pengembangan

- Konten contoh merupakan materi pengantar dan perlu ditinjau oleh pengajar Bahasa Arab sebelum digunakan sebagai bahan ajar resmi.
- Tabel tashrif yang disediakan adalah ilustrasi pola pengantar. Validasi bentuk kata, terutama fi'il mu'tal dan variasi wazan, sebelum digunakan untuk penilaian.
- Panel admin mendukung pilihan ganda, benar/salah, menjodohkan, susun kata, tebak harakat, dan tebak pola. Kunci jawaban untuk kuis tersimpan dinilai melalui fungsi database.
- Fitur pembayaran, kelas berbayar, sertifikat, dan forum belum termasuk dalam versi awal.
- RLS wajib tetap aktif. Jangan menaruh Supabase service role key di browser.
