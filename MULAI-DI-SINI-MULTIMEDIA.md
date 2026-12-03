# Mulai di Sini — Nahwu Sharaf Academy (Multimedia & Aksesibilitas)

Versi ini adalah pengembangan dari source code yang Anda kirim. Framework Next.js, React, TypeScript, Supabase, dan alur deploy Vercel tetap dipertahankan.

## Yang sudah ditambahkan

1. Tombol pelafalan Arab yang lebih aksesibel, dengan status yang dapat dibaca screen reader.
2. Daftar voice bahasa Arab dimuat ketika tersedia; kualitas suara bergantung pada browser dan perangkat.
3. Satu audio pelafalan aktif pada satu waktu agar beberapa tombol tidak berbicara bersamaan.
4. Tombol efek suara antarmuka menginisialisasi/melanjutkan AudioContext setelah klik pengguna dan dapat menyimpan preferensi mute.
5. Skip link untuk melompat langsung ke konten utama dan nama landmark navigasi.
6. Kartu pola dasar Tashrif dengan efek tilt 3D berbasis CSS.
7. Tombol audio di setiap baris tabel Tashrif, caption tabel, dan header tabel yang lebih semantik.
8. Penghormatan terhadap pengaturan `prefers-reduced-motion` dan perangkat layar sentuh.

## Yang tidak diubah

- Tidak ada migrasi atau perubahan skema database Supabase.
- Tidak ada perubahan autentikasi, kuis, dashboard, XP, atau data materi.
- Tidak menambahkan Three.js/WebGL atau dependency eksternal baru.
- Ilustrasi SVG yang sudah ada tetap digunakan.

## Catatan audio

Tombol "Dengarkan" menggunakan Web Speech API dari browser/perangkat. Browser harus menyediakan dukungan suara Arab agar hasilnya baik. Jika perangkat tidak memiliki voice Arab, pelafalan dapat tidak tersedia atau terdengar kurang tepat. Untuk materi resmi, rekaman pengajar (MP3) tetap lebih disarankan. Tidak ada audio yang autoplay.

## Cara menjalankan di komputer

1. Ekstrak ZIP ini.
2. Buka folder `NahwuShorof-main` di VS Code.
3. Pastikan Node.js versi 20.9 atau lebih baru terpasang.
4. Salin `.env.example` menjadi `.env.local`.
5. Isi URL dan anon/publishable key Supabase milik proyek Anda.
6. Buka Terminal di folder proyek, lalu jalankan:

   ```bash
   npm install
   npm run dev
   ```

7. Buka `http://localhost:3000`.

Untuk pemeriksaan sebelum deploy:

```bash
npm run lint
npm run typecheck
npm run build
```

## Cara memperbarui website Vercel

1. Unggah isi folder proyek ini ke repository GitHub yang terhubung ke Vercel (atau buat branch baru terlebih dahulu).
2. Pastikan Environment Variables Supabase di Vercel tetap sama seperti proyek yang sekarang.
3. Push perubahan ke branch produksi atau buat Pull Request untuk diperiksa.
4. Vercel akan menjalankan deployment otomatis sesuai pengaturan repository.
5. Setelah deploy, uji halaman beranda, login, materi, kuis, dashboard, dan halaman Tashrif.

## Penting

ZIP ini adalah source code proyek, bukan situs yang sudah di-host. File ini tidak menyertakan kredensial Supabase, file `.env.local`, `node_modules`, atau hasil build. Jangan membagikan file `.env.local` atau Supabase service-role key.
