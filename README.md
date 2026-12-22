# BelajarPas

Aplikasi kuis sederhana untuk membantu siswa SMA dan mahasiswa mengenali kecenderungan kebiasaan belajar melalui delapan pertanyaan.

## Teknologi

- React
- Vite
- Tailwind CSS
- Plus Jakarta Sans, bundled locally with Fontsource
- JavaScript
- React local state, tanpa backend atau penyimpanan eksternal

## Menjalankan aplikasi

```bash
npm install
npm run dev
```

Untuk membuat build production:

```bash
npm run build
npm run preview
```

Untuk menguji fungsi perhitungan skor:

```bash
npm test
```

## Aturan penilaian

Setiap jawaban memberikan satu poin pada satu kategori: Visual, Auditori, atau Kinestetik. Setelah delapan jawaban lengkap:

- Jika satu kategori memiliki skor tertinggi tunggal, pengguna langsung masuk ke formulir nama dan email.
- Jika tepat dua kategori berbagi skor tertinggi, aplikasi menampilkan pertanyaan pemecah seri yang hanya berisi dua kategori tersebut.
- Jawaban pemecah seri menentukan kategori akhir, tetapi tidak menambah atau mengubah skor delapan pertanyaan.
- Formulir memvalidasi nama dan email sebelum hasil ditampilkan.

Nama, email, jawaban, dan hasil hanya berada di React state selama halaman aktif. Tidak ada request ke layanan eksternal dan tidak ada penyimpanan ke localStorage atau database.

## Arah desain

Editorial Study Notebook dengan ENERGY 2 / RHYTHM 2 / MOTION 1. Palet kertas hangat, tinta gelap, sage, dan terracotta dipakai untuk membedakan hierarki, pilihan aktif, dan progres. Komposisi bergeser sesuai kebutuhan setiap layar. Gerakan dibatasi pada umpan balik interaksi singkat dan menghormati `prefers-reduced-motion`.

Hasil kuis ditampilkan sebagai kecenderungan berdasarkan jawaban, bukan label tetap atau ukuran kemampuan belajar.
