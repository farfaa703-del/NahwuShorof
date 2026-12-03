# Pembaruan Animasi Streak — Nahwu Sharaf Academy

Pembaruan ini membuat dashboard terasa lebih hidup dengan panel streak dan maskot burung hantu yang bergerak.

## Yang berubah
- Api streak bergoyang dan berdenyut.
- Maskot burung hantu mengepakkan sayap, berkedip, dan melayang.
- Balon percakapan berubah sesuai jumlah streak dan aktivitas hari ini.
- Jejak tujuh hari menandai hari ketika siswa memperoleh XP.
- Animasi dinonaktifkan atau dikurangi ketika perangkat mengaktifkan `prefers-reduced-motion`.

## Cara memasang
1. Ekstrak ZIP pembaruan.
2. Salin folder `src` dan `public` ke repository lokal, gabungkan dengan folder yang sudah ada, dan izinkan file yang sama diperbarui.
3. Jangan menimpa `.env.local`, `.git`, atau konfigurasi rahasia.
4. Jalankan `npm run typecheck` dan `npm run build`.
5. Jika berhasil, commit dan push perubahan ke GitHub. Vercel akan melakukan deployment otomatis jika repository sudah terhubung.

## Catatan
Pembaruan visual ini tidak memerlukan migrasi SQL dan tidak menambahkan dependency npm. Data streak tetap berasal dari Supabase seperti sebelumnya.
