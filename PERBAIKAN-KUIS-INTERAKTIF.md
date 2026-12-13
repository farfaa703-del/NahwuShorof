# Perbaikan Interaksi Kuis NahwuShorof

## Perilaku yang diperbaiki

1. Enam kartu jenis kuis di `/kuis` sekarang dapat diklik.
2. Setiap kartu membuka latihan gabungan khusus jenis tersebut dari seluruh bab Nahwu dan Sharaf.
3. Halaman pusat kuis tetap menyediakan daftar kuis lengkap berdasarkan bab.
4. Kartu materi pada halaman Nahwu dan Sharaf kini memiliki tombol **Kuis bab** selain tombol **Pelajari**.
5. Halaman detail setiap bab menampilkan ajakan mengerjakan kuis 10 soal.
6. Daftar materi menggabungkan materi lokal dan materi yang tersedia di Supabase agar bab yang belum tersinkron tetap bisa dipelajari.

## Jenis dan jumlah soal lokal

- Pilihan Ganda: 70 soal
- Benar atau Salah: 70 soal
- Menjodohkan: 70 soal
- Susun Kata: 35 soal
- Tebak Harakat: 70 soal
- Tebak Pola: 35 soal

Total: 350 soal dari 20 bab Nahwu dan 15 bab Sharaf. Setiap bab memiliki 10 soal campuran.

## Catatan penyimpanan nilai

- Latihan berdasarkan jenis kuis di pusat kuis dihitung langsung di perangkat dan tidak menambah XP.
- Kuis lengkap per bab dapat menyimpan nilai dan XP apabila kuis 10 soal untuk bab tersebut sudah tersinkron di Supabase dan pengguna sudah login.
- Jika database masih berisi kuis lama yang kurang dari 10 soal, aplikasi menggunakan kuis lokal 10 soal. Untuk menyinkronkan isi database, jalankan `supabase/expanded-curriculum.sql` melalui Supabase SQL Editor. Jalankan hanya jika migrasi kurikulum lengkap belum pernah dilakukan.
