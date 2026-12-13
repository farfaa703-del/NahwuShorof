# Perbaikan deployment Vercel

## Error yang diperbaiki

Vercel gagal pada `src/app/kuis/jenis/[type]/page.tsx` karena TypeScript menganggap `databaseQuiz?.questions?.length` dapat bernilai `undefined` ketika dibandingkan dengan angka, dan properti `questions` belum terjamin tersedia pada cabang true.

Kode diperbaiki dengan menormalkan daftar pertanyaan terlebih dahulu:

```tsx
const databaseQuestions = databaseQuiz?.questions ?? [];
const sourceQuestions = databaseQuestions.length >= 10
  ? databaseQuestions
  : localQuiz?.questions ?? databaseQuestions;
```

Dengan demikian, `sourceQuestions` selalu berupa array: memakai soal database jika jumlahnya minimal 10, atau fallback ke kurikulum lokal.

## Cara menerapkan

1. Ekstrak ZIP ini.
2. Ganti file project di GitHub dengan isi project ini, atau salin perubahan file `src/app/kuis/jenis/[type]/page.tsx` ke repository.
3. Commit dan push ke branch `main` agar Vercel melakukan deployment ulang.

Catatan: build penuh belum dapat diverifikasi di lingkungan penyusunan ZIP karena instalasi npm timeout. Error TypeScript spesifik pada log Vercel sudah diperbaiki pada source. Setelah push, periksa Build Logs deployment baru.
