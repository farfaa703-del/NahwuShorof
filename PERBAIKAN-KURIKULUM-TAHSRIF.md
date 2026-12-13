# Perbaikan Kurikulum dan Tashrif

Paket ini memuat kurikulum lokal yang sudah diverifikasi:

- 20 bab Nahwu.
- 15 bab Sharaf.
- 10 soal pada setiap bab (total 350 soal).
- Enam format soal: pilihan ganda, benar/salah, menjodohkan, susun kata, tebak harakat, dan tebak pola.
- Halaman `/tashrif` menampilkan Tashrif Lughawi (14 dhamir) dan Tashrif Istilahi (enam bab tsulatsi mujarrad) pada satu halaman. Keduanya terlihat langsung; navigasi di bagian atas hanya untuk melompat ke bagian terkait.

## Sinkronisasi Supabase

Kurikulum lokal dibundel di `src/data/expanded-curriculum.json` sehingga halaman materi tetap memiliki sumber data cadangan. Untuk memperbarui isi tabel `lessons` dan `quizzes` di Supabase, jalankan `supabase/expanded-curriculum.sql` melalui Supabase Dashboard > SQL Editor satu kali. Jangan menjalankan ulang schema awal dan jangan menghapus tabel lama.

## Deployment

Setelah mengganti source di repository GitHub, push ke branch yang terhubung dengan Vercel. Jika deployment gagal, buka Build Logs dan salin bagian error pertama (baris `Error:` atau `Failed to compile`) untuk diagnosis. Status `Ready` hanya membuktikan build dan deploy selesai; tetap uji halaman materi, login, dan penyimpanan progres.
