# The Player File

The Player File adalah website profil pribadi mahasiswa yang menggabungkan biodata, catatan perkuliahan, proyek, dan hobi bermain game. Tampilannya terinspirasi dari Persona 5 dengan warna merah, hitam, dan putih serta pemutar soundtrack berbentuk piringan di sidebar.

Proyek ini dibuat untuk tugas Pertemuan 9 Praktikum Web.

## Kegunaan

Website ini dapat digunakan sebagai profil atau portofolio pribadi: memperkenalkan diri, menampilkan kemampuan, mendokumentasikan proyek individu maupun kelompok, mencatat nilai mata kuliah, dan membagikan profil game dalam satu tempat.

## Fitur

- **Dashboard dan About Me:** menampilkan identitas, biodata, dan ringkasan profil.
- **Study - Skill:** mencatat kemampuan dengan rank 1 sampai 10 (MAX).
- **Study - Project:** menampilkan nama, deskripsi, ilustrasi kartu, dan anggota proyek, hingga empat orang termasuk pemilik profil.
- **Study - Stats:** menampilkan mata kuliah dan grade E sampai A melalui indikator visual.
- **Hobby dan Games:** halaman profil Valorant, Mobile Legends, Honor of Kings, dan Wild Rift, termasuk tempat untuk rank dan karakter favorit. Data game diatur melalui `src/data/games.ts`.
- **Settings:** mengubah nama, bio, foto profil, skill, proyek, nilai, serta pengaturan soundtrack.
- **Soundtrack:** play/pause, lagu sebelumnya/berikutnya, shuffle, volume, serta pengaturan judul, penyanyi, dan cover. Lagu bawaan adalah **Last Surprise - Lyn**, dengan cover Persona 5 Original Soundtrack.
- **Autoplay:** mencoba memutar musik saat web dibuka. Jika browser memblokirnya, musik dimulai pada klik atau penekanan tombol pertama. Musik tetap berjalan saat berpindah halaman.
- **Penyimpanan lokal:** perubahan melalui Settings tersimpan otomatis di browser pada alamat dan port yang sama. Data ini tidak disinkronkan antarpengguna atau antarperangkat, dan dapat hilang ketika penyimpanan situs dihapus.
- **Navigasi responsif:** sidebar untuk desktop dan menu untuk layar kecil.

## Teknologi

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Motion, Lucide React, dan music-metadata. Aplikasi tidak memerlukan database eksternal; profil yang diedit disimpan melalui localStorage. IndexedDB mendukung pemulihan musik lokal dari versi sebelumnya.

## Menjalankan secara lokal

Siapkan Node.js 20.9 atau lebih baru beserta npm, lalu jalankan dari folder proyek:

```bash
npm ci
npm run dev
```

Buka http://localhost:3000. Pastikan port 3000 tersedia.

Untuk menjalankan versi produksi:

```bash
npm run build
npm start
```

## Mengubah isi website

1. Buka **Settings** dari ikon di kanan atas.
2. Pilih **Profile**, **Study**, atau **Soundtrack** untuk mengubah data. Perubahan disimpan otomatis pada browser tersebut.
3. Ubah `src/data/profile.ts` untuk mengganti profil awal dan `src/data/games.ts` untuk mengganti data game bawaan.
4. Tambahkan file musik ke `public/media/music`, lalu klik **Muat ulang playlist** pada pengaturan Soundtrack. Untuk server produksi, sertakan aset sebelum build dan lakukan build ulang setelah menambah musik.
5. Simpan gambar cover di `public/media/covers` dan gunakan path seperti `/media/covers/nama-cover.png`.

## Struktur proyek

```text
src/
  app/          Halaman, layout, style, dan API playlist
  components/   Komponen profil, Study, Settings, dan pemutar musik
  data/         Profil awal dan data game
  lib/          Model data, tipe playlist, dan penyimpanan audio
public/
  media/        Musik, cover, latar, karakter, dan kartu tarot
```

## Pemeriksaan

```bash
npm run lint
npm run build
```

## Kredit aset

Last Surprise dibawakan oleh Lyn dan berasal dari soundtrack Persona 5. Cover soundtrack dan aset Persona 5 digunakan sebagai referensi visual dalam proyek pembelajaran ini. Hak atas musik dan gambar tetap dimiliki oleh pemiliknya masing-masing.
