# Mode petualangan Pusat Kuis

Mode petualangan aktif secara default pada enam jenis kuis di Pusat Kuis. Pilih Kuis biasa untuk kembali ke tampilan tanpa permainan. Pilih jawaban atau susun kata, tekan Cek & bergerak, lalu lanjut. Karakter maju setiap soal diperiksa, melompat dan memperoleh satu koin untuk jawaban benar; jawaban salah memicu animasi goyah. Koreksi jawaban membatalkan hasil pemeriksaan sebelumnya, sehingga satu soal tidak bisa memberi lebih dari satu koin. Periksa semua soal untuk menyelesaikan petualangan. Koin bersifat lokal dan bukan XP akun. Kuis per bab dan bank soal tetap dipertahankan. Tidak ada batas waktu, kehilangan nyawa, dependensi baru, atau perubahan skema database. Pengaturan reduced motion perangkat dihormati.

File perubahan: src/components/quiz-adventure.tsx (baru), src/components/quiz-form.tsx, src/app/globals.css, src/app/kuis/jenis/[type]/page.tsx.

Pengujian: transpile sintaks TypeScript berhasil. Build Next.js dan uji browser perlu dilakukan setelah dependensi diinstal (npm install, npm run typecheck, npm run build). Jalankan npm run dev untuk melihat hasil lokal.
