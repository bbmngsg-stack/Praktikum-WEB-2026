# The Player File

Aplikasi web profil dan portofolio pribadi mahasiswa yang dikembangkan menggunakan **Next.js 16 (App Router)**, **TypeScript**, dan **Tailwind CSS**, dengan desain antarmuka yang terinspirasi dari Persona 5 sebagai luaran Praktikum Pemrograman Web (IFRWP5151).

## 1. Fitur Utama Aplikasi

- Dashboard dan About Me untuk menampilkan biodata dan profil pribadi.
- Operasi CRUD data kemampuan (Skill), proyek (Project), dan nilai mata kuliah (Stats).
- Halaman profil game Valorant, Mobile Legends, Honor of Kings, dan Wild Rift.
- Pengaturan nama, bio, foto profil, dan data akademik melalui halaman Settings.
- Pemutar soundtrack dengan fitur Play/Pause, Next, Previous, Shuffle, dan pengaturan volume.
- REST API untuk memuat playlist soundtrack melalui `/api/soundtrack`.
- Penyimpanan data secara otomatis menggunakan localStorage.
- Antarmuka responsif dengan tema Persona 5.

## 2. Teknologi yang Digunakan (Tech Stack)

- **Framework:** Next.js 16 (React 19, TypeScript)
- **Styling & UI:** Tailwind CSS 4, shadcn/ui, Lucide React
- **Animation:** Motion
- **Data Storage:** localStorage dan IndexedDB
- **Audio Metadata:** music-metadata
- **API:** Next.js Route Handler
- **Deployment:** Vercel Cloud Platform

## 3. Panduan Instalasi Lokal

1. Pastikan Node.js 20.9 atau versi lebih baru dan npm telah terinstal.

2. Clone repositori ini ke komputer lokal:
   `git clone -b modul-9 https://github.com/bbmngsg-stack/Praktikum-WEB-2026.git`

3. Masuk ke direktori proyek:
   `cd Praktikum-WEB-2026`

4. Instal seluruh dependensi:
   `npm ci`

5. Jalankan server pengembangan:
   `npm run dev`

6. Buka aplikasi melalui browser:
   `http://localhost:3000`

7. Untuk menjalankan aplikasi dalam mode produksi:
   `npm run build`
   `npm start`

Aplikasi tidak memerlukan konfigurasi database eksternal maupun file .env karena data disimpan secara lokal pada browser.

## 4. Batasan Sistem (System Limitations)

- Aplikasi belum mendukung sistem registrasi, login, dan autentikasi pengguna.
- Data hanya tersimpan pada browser yang digunakan dan belum mendukung sinkronisasi antarperangkat.
- Data dapat hilang apabila penyimpanan browser dihapus.
- Data rank dan karakter favorit game masih diatur melalui file `src/data/games.ts`.
- Foto profil yang diunggah memiliki ukuran maksimal 2 MiB.
- Pemutaran soundtrack secara otomatis bergantung pada kebijakan autoplay browser.
- Penambahan file soundtrack dilakukan melalui direktori `public/media/music`.

## 5. Live Deployment

- **Vercel:** https://praktikum-web-2026-inky.vercel.app
- **GitHub:** https://github.com/bbmngsg-stack/Praktikum-WEB-2026/tree/modul-9
