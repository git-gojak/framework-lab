# Framework Lab — Next.js

Implementasi Next.js untuk Dashboard Framework Lab GoJak.

## Stack yang dikunci

- Next.js 16.5.1
- React 19.3.1
- TypeScript 5.9.3
- Tailwind CSS 4.3.5
- Tabler Icons Webfont 3.56.0
- Neon Serverless Driver 1.0.2

Ikon menggunakan class `ti ti-*`. Tidak menggunakan `window.TechOpsIcons`,
ikon JavaScript aplikasi lama, Bootstrap, Lucide, atau Material Icons.

## Menjalankan

Persyaratan Node.js minimal 20.9.

1. Masuk ke direktori `nextjs`.
2. Salin `.env.example` menjadi `.env.local`.
3. Isi `DATABASE_URL` dengan connection string branch Neon `inventory-lab`.
4. Jalankan `npm install`.
5. Jalankan `npm run dev`.
6. Buka `http://localhost:3000`.

Pemeriksaan sebelum deploy:

- `npm run typecheck`
- `npm run lint`
- `npm run build`

## Neon

- Project: `gojak`
- Branch: `inventory-lab`
- Database: `neondb`
- Query dijalankan di server Next.js, bukan di browser.
- Gunakan role PostgreSQL read-only untuk `DATABASE_URL`.
- Query data perangkat dan maintenance memakai public views.
- Query arsip hanya menghitung jumlah; tidak mengambil identitas perangkat.
- Tidak ada migration, seed, INSERT, UPDATE, DELETE, atau perubahan schema.

Jangan pernah memasukkan connection string asli ke GitHub. Isi `DATABASE_URL`
di `.env.local` untuk lokal dan Vercel Environment Variables untuk deployment.

## Vercel

Saat mengimpor repository `git-gojak/framework-lab`, atur **Root Directory** ke:

`nextjs`

Build command dan output directory gunakan nilai otomatis dari Vercel.
Tambahkan `DATABASE_URL` pada Environment Variables untuk environment yang
akan diuji. Pastikan URL menunjuk ke branch `inventory-lab`, bukan production.

## Catatan design system

File `design-system/design-tokens.css` yang dirujuk oleh beberapa dokumen
repository saat ini tidak tersedia. Implementasi ini tidak membuat ulang file
tersebut. Nilai warna Dashboard diambil dari `laravel/resources/css/app.css`
sebagai baseline visual yang sudah ada. Semua CSS Next.js berada dalam satu
file `app/globals.css`.
