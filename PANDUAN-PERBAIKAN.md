# Tutorial Langkah demi Langkah Memasang Pembaruan Nahwu Sharaf Academy

Panduan ini dibuat untuk pemasangan pada proyek yang sudah berjalan dengan **Next.js (fullstack), Supabase, GitHub, dan Vercel**.

> **Penting:** lakukan backup terlebih dahulu. Jangan menghapus project Supabase, repository GitHub, atau project Vercel yang sekarang. Jangan membagikan password, `service_role key`, atau secret lain kepada siapa pun.

## Gambaran alur pemasangan

1. Simpan salinan source code lama.
2. Perbarui source code di komputer.
3. Uji aplikasi secara lokal.
4. Jalankan SQL penambahan materi dan kuis di Supabase.
5. Kirim perubahan ke GitHub.
6. Periksa deployment otomatis di Vercel.
7. Uji website yang sudah online.

---

## BAGIAN A — Persiapan dan backup

### Langkah 1. Siapkan aplikasi yang dibutuhkan

Pastikan komputer sudah memiliki:

- **Node.js 20.9 atau lebih baru**.
- **Git**.
- **Visual Studio Code** (disarankan untuk mengedit dan memeriksa source code).
- Akses login ke akun GitHub, Supabase, dan Vercel yang digunakan oleh website.

Unduh aplikasi dari situs resminya jika belum tersedia:

- Node.js: https://nodejs.org/
- Git: https://git-scm.com/
- Visual Studio Code: https://code.visualstudio.com/

### Langkah 2. Backup repository GitHub

1. Buka repository GitHub yang saat ini terhubung ke Vercel.
2. Pastikan Anda mengetahui nama repository dan branch produksi yang digunakan. Biasanya bernama `main`, tetapi periksa dahulu di GitHub/Vercel.
3. Jika menggunakan GitHub Desktop, buka repository tersebut lalu pilih **Current branch → New branch**.
4. Beri nama branch backup, misalnya `backup-sebelum-pembaruan-nahwu`.
5. Pastikan perubahan terakhir pada branch utama sudah tersimpan/ter-push.

Jika belum menggunakan GitHub Desktop, Anda juga dapat mengunduh salinan repository melalui **Code → Download ZIP** di GitHub. Simpan ZIP tersebut sebagai backup.

### Langkah 3. Catat konfigurasi Supabase dan Vercel

1. Buka Supabase project yang dipakai website.
2. Masuk ke **Project Settings → API** (pada beberapa tampilan, bagian URL dan key berada di **Project Settings → API Keys**).
3. Catat **Project URL** dan **anon/public key** untuk digunakan sebagai environment variable. Jangan menaruh secret/service role key di source code atau di variabel yang diawali `NEXT_PUBLIC_`.
4. Buka Vercel → project website → **Settings → Environment Variables**. Catat nama variabel yang sudah terpasang. Jangan mengirim nilainya ke chat atau memasukkannya ke GitHub.

Source code ini menggunakan nama variabel berikut:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SITE_URL`

Jangan menghapus variabel yang sudah ada. Pastikan nilainya sesuai project Supabase dan domain website yang benar.

---

## BAGIAN B — Memperbarui source code

### Langkah 4. Unduh dan ekstrak ZIP pembaruan

1. Unduh file `NahwuShorof-Pembaruan.zip` yang diberikan bersama panduan ini.
2. Klik kanan file ZIP → **Extract All / Ekstrak Semua**.
3. Buka folder hasil ekstraksi. Di dalamnya terdapat folder proyek `NahwuShorof-updated`.

### Langkah 5. Buka repository lama di komputer

Jika repository belum ada di komputer:

1. Buka GitHub repository.
2. Klik **Code → HTTPS**, lalu salin alamat repository.
3. Buka GitHub Desktop → **File → Clone Repository**, tempel alamat repository, lalu pilih lokasi penyimpanan.
4. Setelah proses selesai, pilih **Show in Explorer** untuk membuka folder repository.

Jika repository sudah ada di komputer, cukup buka folder repository tersebut.

### Langkah 6. Salin file pembaruan ke repository lama

1. Buka folder `NahwuShorof-updated` hasil ekstraksi ZIP.
2. Pilih seluruh isi folder proyek tersebut.
3. Salin ke folder repository lama yang sudah di-clone.
4. Jika Windows bertanya apakah file dengan nama sama akan diganti, pilih **Replace/Timpa** untuk file yang memang berasal dari paket pembaruan.
5. **Jangan menimpa atau menghapus folder `.git`** milik repository lama. Folder itu biasanya tersembunyi. Jangan menghapus file konfigurasi khusus milik proyek Anda yang tidak ada di ZIP.
6. Pastikan file/folder seperti `src`, `supabase`, `package.json`, `next.config.ts`, dan `tailwind.config.ts` berada langsung di folder utama repository, bukan tersarang dalam folder `NahwuShorof-updated`.

> Jika website Anda sudah memiliki perubahan sendiri yang belum masuk ke ZIP, jangan langsung menimpanya. Bandingkan perubahan terlebih dahulu agar pekerjaan lama tidak hilang.

### Langkah 7. Pasang dependency dan uji aplikasi di komputer

1. Buka folder repository di Visual Studio Code.
2. Pilih menu **Terminal → New Terminal**.
3. Pastikan terminal berada di folder utama proyek, yaitu folder yang berisi `package.json`.
4. Jalankan perintah:

```bash
npm install
```

5. Buat file bernama `.env.local` di folder utama proyek. Isi dengan konfigurasi milik project Anda:

```env
NEXT_PUBLIC_SUPABASE_URL=https://PROJECT_ID_ANDA.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=ANON_PUBLIC_KEY_ANDA
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Ganti contoh di atas dengan Project URL dan anon/public key dari Supabase. Jangan memakai tanda kutip. File `.env.local` tidak boleh diunggah ke GitHub.

6. Jalankan aplikasi:

```bash
npm run dev
```

7. Buka browser ke `http://localhost:3000`.
8. Periksa halaman utama, halaman Nahwu, Sharaf, detail materi, login, dashboard, dan kuis.
9. Hentikan server lokal dengan menekan `Ctrl + C` pada terminal.
10. Jalankan pemeriksaan berikut satu per satu:

```bash
npm run lint
npm run typecheck
npm run build
```

Jika salah satu perintah menghasilkan error, selesaikan error tersebut sebelum melanjutkan ke deployment. Jangan menganggap aplikasi sudah lolos pengujian sebelum ketiga perintah selesai tanpa error.

---

## BAGIAN C — Memperbarui database Supabase

### Langkah 8. Pastikan Anda membuka project Supabase yang benar

1. Buka https://supabase.com/dashboard.
2. Pilih project yang memang dipakai oleh website online.
3. Cocokkan Project URL di **Project Settings → API** dengan nilai `NEXT_PUBLIC_SUPABASE_URL` yang digunakan aplikasi.
4. Pastikan project tersebut berisi tabel `lessons` dan `quizzes`.

### Langkah 9. Backup data sebelum menjalankan SQL

1. Di Supabase, buka **Table Editor**.
2. Periksa tabel `lessons` dan `quizzes`.
3. Jika tersedia, ekspor data penting sebagai CSV melalui menu ekspor tabel. Simpan file hasil ekspor di komputer.
4. Untuk backup database menyeluruh, gunakan fasilitas backup yang tersedia pada paket Supabase Anda atau lakukan backup PostgreSQL sesuai prosedur tim/pengelola database.

Jangan menghapus tabel atau data lama. SQL pembaruan ini dimaksudkan untuk menambah/memperbarui konten materi tertentu.

### Langkah 10. Jalankan file SQL pembaruan konten

Untuk website yang **sudah berjalan dan sudah memiliki tabel Supabase**, jalankan file `supabase/seed-content.sql` saja:

1. Kembali ke folder source code di komputer.
2. Buka `supabase/seed-content.sql` menggunakan Visual Studio Code atau editor teks.
3. Tekan `Ctrl + A`, lalu `Ctrl + C` untuk menyalin seluruh isi file.
4. Buka Supabase Dashboard project yang benar.
5. Pilih **SQL Editor → New query**.
6. Tempel seluruh isi file SQL ke editor.
7. Periksa sekali lagi bahwa project Supabase yang dipilih benar.
8. Klik **Run**.
9. Tunggu sampai Supabase menampilkan hasil eksekusi. Jika muncul pesan error, berhenti dan simpan teks error tersebut untuk diperiksa. Jangan menjalankan potongan SQL secara acak.

File `seed-content.sql` memperbarui beberapa konten materi contoh dan menambahkan enam materi serta kuis terkait. Materi baru meliputi pembagian kalimah, mubtada-khabar, huruf jar, dhamir munfashil, fi'il lazim-muta'addi, dan pola wazan tsulatsi mujarrad. Kuis tambahannya berisi 24 soal.

### PENTING: Jangan jalankan schema.sql pada database yang sudah aktif tanpa alasan

- `supabase/schema.sql` adalah file untuk membuat struktur awal database, tabel, trigger, fungsi, dan kebijakan RLS.
- Jika website Anda sudah berjalan dan tabel `profiles`, `lessons`, `quizzes`, serta `quiz_attempts` sudah ada, **jangan menjalankan `schema.sql` hanya untuk memasang materi baru**. Untuk pembaruan konten ini, gunakan `seed-content.sql`.
- Jalankan `schema.sql` hanya jika menyiapkan database baru/kosong atau setelah dipastikan memang diperlukan. Jika ragu, minta pemeriksaan terlebih dahulu.

### Langkah 11. Periksa hasil di Supabase

1. Buka **Table Editor → lessons**.
2. Cari enam slug materi baru berikut:
   - `isim-fiil-huruf`
   - `mubtada-khabar`
   - `huruf-jar`
   - `dhamir-munfashil`
   - `fiil-lazim-mutaaddi`
   - `wazan-tsulatsi-mujarrad`
3. Pastikan materi tersebut memiliki `published = true`.
4. Buka tabel `quizzes` dan pastikan kuis terhubung ke materi yang sesuai melalui `lesson_id`.
5. Jangan mengubah UUID atau relasi secara manual.

---

## BAGIAN D — Mengirim pembaruan ke GitHub

### Langkah 12. Periksa perubahan file

Jika memakai GitHub Desktop:

1. Buka GitHub Desktop.
2. Pilih repository website Anda.
3. Buka tab **Changes**.
4. Periksa daftar file yang berubah. Pastikan `.env.local`, file password, dan credential tidak muncul.
5. Jika `.env.local` muncul di daftar perubahan, jangan commit file tersebut. Hapus dari daftar staging dan pastikan file itu diabaikan oleh Git.

Jika memakai terminal Git:

```bash
git status
```

Periksa bahwa file rahasia seperti `.env.local` tidak masuk daftar file yang akan dikirim.

### Langkah 13. Commit dan push ke GitHub

Dengan GitHub Desktop:

1. Isi ringkasan commit, misalnya `Perbarui tampilan dan fitur Nahwu Sharaf`.
2. Klik **Commit to [nama branch]**.
3. Klik **Push origin**.

Atau melalui terminal, setelah memastikan branch tujuan benar:

```bash
git add .
git commit -m "Perbarui tampilan dan fitur Nahwu Sharaf"
git push
```

Pastikan perubahan dikirim ke branch yang terhubung dengan deployment produksi Vercel. Jika repository memakai pull request, buat pull request dan gabungkan sesuai alur kerja repository tersebut.

---

## BAGIAN E — Deployment melalui Vercel

### Langkah 14. Periksa project Vercel

1. Buka https://vercel.com/dashboard.
2. Pilih project website Nahwu Sharaf.
3. Buka **Settings → Git**.
4. Pastikan repository GitHub yang terhubung benar.
5. Periksa **Production Branch**. Pastikan branch yang Anda push sesuai dengan branch produksi tersebut.

### Langkah 15. Periksa Environment Variables

1. Buka **Settings → Environment Variables**.
2. Pastikan tiga variabel berikut tersedia:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL`
3. Pastikan variabel diterapkan pada environment yang diperlukan, terutama **Production**. Tambahkan juga ke Preview/Development bila memang diperlukan.
4. Isi `NEXT_PUBLIC_SITE_URL` dengan domain utama website yang stabil, bukan alamat preview deployment yang berubah-ubah. Jika sudah memiliki custom domain, gunakan domain tersebut.
5. Simpan perubahan bila ada.

### Langkah 16. Jalankan atau ulangi deployment

1. Buka tab **Deployments** di Vercel.
2. Setelah push GitHub, cari deployment terbaru.
3. Buka detail deployment dan periksa **Build Logs**.
4. Tunggu sampai status deployment berhasil/Ready.
5. Jika environment variable baru saja diubah, lakukan **Redeploy** agar variabel baru digunakan oleh build.
6. Jika deployment gagal, buka Build Logs, salin pesan error yang relevan, lalu perbaiki penyebabnya. Jangan menghapus project Vercel.

---

## BAGIAN F — Pengaturan autentikasi Supabase

### Langkah 17. Periksa URL autentikasi

1. Buka Supabase Dashboard.
2. Masuk ke **Authentication → URL Configuration**.
3. Isi **Site URL** dengan domain utama website yang stabil.
4. Tambahkan URL callback berikut ke **Redirect URLs**:

```text
https://DOMAIN-WEBSITE-ANDA/auth/callback
http://localhost:3000/auth/callback
```

5. Ganti `DOMAIN-WEBSITE-ANDA` dengan domain produksi website Anda. Jangan menyalin teks contoh secara mentah.
6. Simpan pengaturan.

Jika website menggunakan custom domain, gunakan custom domain tersebut sebagai URL utama. Periksa juga pengaturan konfirmasi email pada Authentication sesuai kebijakan login yang diinginkan.

---

## BAGIAN G — Pengujian akhir

### Langkah 18. Uji website online

Buka domain website produksi, lalu periksa satu per satu:

- [ ] Halaman utama dapat dibuka.
- [ ] Halaman Nahwu dan Sharaf dapat dibuka.
- [ ] Enam materi baru muncul.
- [ ] Teks Arab dan harakat tampil dengan benar.
- [ ] Arah tulisan Arab dari kanan ke kiri (RTL).
- [ ] Teks campuran Arab dan Indonesia tidak saling bertukar posisi.
- [ ] Kuis dapat dimulai dan pilihan jawaban dapat dipilih.
- [ ] Animasi soal, pilihan, dan progres tampil dengan baik.
- [ ] Kuis dapat diselesaikan dan pembahasan muncul.
- [ ] Skor/riwayat pengerjaan tersimpan sesuai mekanisme aplikasi.
- [ ] Login, logout, dashboard siswa, dan panel admin tetap berfungsi.
- [ ] Tampilan tetap nyaman di ponsel.

### Langkah 19. Jika terjadi masalah

**Materi baru tidak muncul**
- Pastikan SQL `seed-content.sql` berhasil dijalankan pada project Supabase yang benar.
- Pastikan `published` bernilai `true`.
- Periksa apakah deployment menggunakan URL Supabase yang sama.

**Login atau callback gagal**
- Periksa `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` di Vercel.
- Periksa Site URL dan Redirect URLs di Supabase Authentication.
- Setelah mengubah Environment Variables, lakukan Redeploy.

**Build Vercel gagal**
- Buka Build Logs dan baca error pertama yang muncul.
- Jalankan `npm run lint`, `npm run typecheck`, dan `npm run build` di komputer untuk membantu menemukan masalah.

**Teks Arab belum terbaca benar**
- Coba browser modern dan pastikan font Arab tersedia di perangkat.
- Periksa apakah teks sumber di database benar-benar tersimpan sebagai UTF-8 dan bukan karakter rusak.
- Catat halaman dan kalimat yang bermasalah agar dapat diperbaiki secara spesifik.

---

## Ringkasan urutan yang paling aman

1. Backup repository dan data Supabase.
2. Salin source code pembaruan ke repository lokal tanpa menghapus `.git`.
3. Isi `.env.local` di komputer (jangan commit file ini).
4. Jalankan `npm install`, kemudian `npm run lint`, `npm run typecheck`, dan `npm run build`.
5. Jalankan **hanya** `supabase/seed-content.sql` pada Supabase yang sudah aktif.
6. Periksa hasil materi dan kuis di Supabase.
7. Commit dan push source code ke branch GitHub yang benar.
8. Periksa deployment di Vercel sampai berstatus Ready.
9. Periksa URL autentikasi Supabase.
10. Uji semua fitur pada website produksi.

## Catatan keamanan dan batas tanggung jawab

- Jangan pernah memasukkan Supabase `service_role` key ke source code frontend, GitHub, atau variabel `NEXT_PUBLIC_*`.
- Jangan mengirim password atau isi `.env.local` kepada pihak lain.
- Jangan menjalankan `schema.sql` pada database aktif hanya karena ingin menambah materi.
- Panduan ini menjelaskan langkah pemasangan. Eksekusi pada akun GitHub, Supabase, dan Vercel tetap dilakukan oleh pemilik akun atau pengelola yang diberi akses.
- Materi Nahwu dan Sharaf tambahan merupakan konten pengantar dan sebaiknya ditinjau kembali oleh pengajar Bahasa Arab sebelum dijadikan bahan ajar resmi.


## Perbaikan massal teks Arab yang salah encoding

Pembaruan ini tidak mengharuskan admin mencari kata yang rusak satu per satu.

### A. Perbaikan otomatis saat website menampilkan data
Source code menggunakan `src/lib/text.ts` untuk mendeteksi dan memulihkan pola umum teks UTF-8 yang salah terbaca sebagai Latin-1/Windows-1252. Perbaikan diterapkan secara rekursif pada data materi dan kuis dari Supabase, termasuk judul, ringkasan, isi materi, pertanyaan, opsi, serta pembahasan. Perbaikan ini juga dipakai ketika admin membuka form edit dan ketika menyimpan materi/kuis baru.

### B. Perbaikan permanen di database Supabase (satu kali)
1. Sebelum menjalankan perubahan database, buat backup melalui Supabase Dashboard atau pastikan tersedia backup/PITR sesuai paket project.
2. Buka Supabase Dashboard → SQL Editor → New query.
3. Buka file `supabase/fix-arabic-encoding.sql` dari paket pembaruan.
4. Salin seluruh isi file dan jalankan satu kali.
5. Script akan memproses semua baris yang cocok di tabel `profiles`, `lessons`, dan `quizzes`; tidak perlu memilih baris atau kata satu per satu.
6. Lihat pesan `Perbaikan selesai` dan tabel ringkasan jumlah baris yang masih mengandung karakter `�`.

Script hanya mengubah kolom teks yang disebutkan: `profiles.full_name`, `lessons.title/level/summary/content`, dan `quizzes.title/questions`. Script tidak menghapus data, akun, percobaan kuis, skor, atau relasi.

### C. Batas pemulihan
Pola mojibake umum dapat dipulihkan jika byte UTF-8 aslinya masih terwakili dalam teks. Jika data sudah mengandung karakter pengganti `�` (U+FFFD), byte aslinya sudah hilang dan tidak bisa ditebak secara aman. Script menampilkan jumlah baris yang masih memiliki karakter tersebut agar dapat ditangani berdasarkan sumber aslinya, bukan dengan menebak kata Arab.

### D. Setelah perubahan
1. Commit source code ke GitHub.
2. Tunggu deployment Vercel selesai.
3. Jalankan SQL perbaikan massal di Supabase satu kali.
4. Buka beberapa halaman materi dan kuis untuk memastikan tulisan Arab, harakat, serta arah RTL tampil benar.


## Fitur interaktif visual, audio, dan 3D

Paket ini juga menambahkan pengalaman interaktif untuk Nahwu Sharaf Academy tanpa menambah library 3D eksternal.

### Yang ditambahkan
- Ilustrasi SVG original untuk halaman utama, Nahwu, Sharaf, kosakata, dan pencapaian kuis di `public/illustrations/`.
- Visual buku 3D di hero homepage dengan efek tilt mengikuti pointer mouse.
- Kartu materi dengan ilustrasi berbeda dan hover 3D ringan.
- Tombol pengaturan efek suara di header. Efek suara default nonaktif dan pilihan pengguna disimpan di browser.
- Efek suara pilihan jawaban dan penyelesaian kuis dibuat secara lokal dengan Web Audio API.
- Tombol "Dengarkan" pada contoh Arab dan pertanyaan Arab menggunakan suara text-to-speech yang tersedia di perangkat/browser.
- Animasi menghormati pengaturan `prefers-reduced-motion`.

### Catatan audio pelafalan
Tombol "Dengarkan" menggunakan fitur speech synthesis perangkat dengan locale `ar-SA`. Kualitas dan ketersediaan suara Arab bergantung pada browser, sistem operasi, dan voice pack yang terpasang. Untuk pelafalan pembelajaran yang harus akurat, gunakan rekaman audio native yang sudah ditinjau pengajar; text-to-speech perangkat tidak dijadikan satu-satunya sumber penilaian pelafalan.

### Cara memasang
1. Ekstrak ZIP.
2. Salin isi folder proyek ke repository lokal yang sudah digunakan untuk website.
3. Replace file dengan nama sama, tambahkan file baru, dan jangan menimpa `.env.local` atau `.git`.
4. Commit dan push ke branch `main` di GitHub.
5. Periksa deployment otomatis di Vercel.
6. Uji tombol suara, tombol Dengarkan, hero 3D, kartu materi, dan hasil kuis di desktop serta ponsel.

Tidak ada dependency baru yang perlu ditambahkan ke `package.json`. Efek 3D menggunakan CSS perspective/transform, sedangkan audio UI menggunakan Web Audio API bawaan browser.
