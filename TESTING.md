# Laporan Pengujian Black-Box Testing - The Player File

Laporan pelaksanaan **Langkah 2.1 Modul 11: Pengujian Black-Box Testing & Dokumentasi Sistem**, Praktikum Pemrograman Web (IFRWP5151). Pengujian dilakukan melalui antarmuka aplikasi yang berjalan, dengan hasil aktual dicatat sesuai pengamatan. Struktur tabel mengikuti panduan modul, dan berkas `TESTING.md` mengikuti ketentuan tugas terstruktur pada Bab 3.

## 1. Identitas dan Lingkungan Pengujian

| Komponen | Keterangan |
| --- | --- |
| Aplikasi | The Player File |
| Tanggal pengujian | 16 Desember 2026, WIB |
| Repositori | [bbmngsg-stack/Praktikum-WEB-2026](https://github.com/bbmngsg-stack/Praktikum-WEB-2026/tree/modul-9) |
| Branch | `modul-9` |
| Versi kode yang diuji | [`7e5c65686180908d1057e70d147ad6a2ae635000`](https://github.com/bbmngsg-stack/Praktikum-WEB-2026/commit/7e5c65686180908d1057e70d147ad6a2ae635000) |
| Sistem operasi | Windows |
| Runtime | Node.js 24.18.0, Next.js 16.4.6, React 19.3.0 |
| Server | `npm run dev`, `http://localhost:3000` |
| Browser | Chrome headless 159.0.0.0, dikendalikan melalui Playwright |
| Ukuran tampilan | Desktop 1440 x 900 dan simulasi ukuran ponsel 390 x 844 |
| Penyimpanan | Penyimpanan lokal browser; tanpa database eksternal |
| Data pengujian | Profil `Penguji Modul 11`, skill `TypeScript Modul 11`, proyek `Portofolio Modul 11`, mata kuliah `Praktikum Web Modul 11` |

## 2. Persiapan dan Kriteria Pengujian

1. Menggunakan salinan terpisah dari branch `modul-9` dengan dependensi lokal yang sudah tersedia, lalu menjalankan server melalui `npm run dev`.
2. Membuka aplikasi dalam sesi browser pengujian terpisah agar perubahan data uji tidak memakai data browser pribadi.
3. Menjalankan aksi melalui menu, formulir, unggahan berkas, dan tombol aplikasi. Respons endpoint soundtrack juga diperiksa melalui HTTP tanpa mock.
4. Menguji persistensi dengan memuat ulang halaman dan membuka kembali halaman yang menampilkan data. Pemeriksaan tidak bergantung pada pembacaan langsung isi localStorage.
5. Mencatat hasil positif dan negatif, lalu mengambil tangkapan layar setelah halaman selesai dimuat dan animasi antarmuka selesai.

**PASS** berarti hasil aktual sesuai kriteria uji. **FAIL** berarti hasil aktual berbeda dari kriteria uji. **N/A** berarti skenario tidak berlaku pada fitur yang tersedia dan tidak dihitung dalam persentase kelulusan.

Untuk TC-03 dan TC-10, nama profil dan nama skill yang tidak kosong ditetapkan sebagai kriteria kualitas agar identitas dan daftar kemampuan tetap terbaca. Aplikasi saat ini belum menyatakan kedua kolom sebagai kolom wajib; kegagalan pada dua skenario tersebut dicatat sebagai usulan perbaikan validasi.

## 3. Tabel Hasil Pengujian

| ID | Fitur Diuji | Skenario & Data Uji | Hasil Diharapkan | Hasil Aktual | Status |
| --- | --- | --- | --- | --- | --- |
| TC-01 | Dashboard dan About Me | Buka `/`, lalu klik **View Profile**. | Dashboard menampilkan identitas aktif; tombol membuka halaman About Me dengan identitas yang sama. | Dashboard tampil; tombol membuka `/about` dan menampilkan identitas `Penguji Modul 11`. | PASS |
| TC-02 | Ubah profil dan penyimpanan otomatis | Pada **Settings > Profile**, isi nama `Penguji Modul 11` dan bio `Pengujian black-box The Player File.`; reload; buka Dashboard dan About Me. | Perubahan tersimpan dan tetap tampil setelah reload maupun perpindahan halaman. | Nilai nama dan bio pulih setelah reload serta tampil di Dashboard dan About Me. | PASS |
| TC-03 | Validasi nama profil kosong | Kosongkan **Nama**, reload, buka kembali Profile dan Dashboard. | Nama kosong ditolak, diberi peringatan, atau diganti identitas yang tetap terbaca. | Nama kosong tetap tersimpan tanpa peringatan; judul nama di Dashboard hanya menjadi titik (`.`). Temuan dikonfirmasi ulang. | FAIL |
| TC-04 | Unggah foto valid | Unggah PNG `public/media/covers/last-surprise.png` melalui **Foto profil**, lalu buka Dashboard. | Gambar diterima dan ditampilkan sebagai foto profil. | Pesan `Foto diperbarui.` tampil dan gambar muncul pada Dashboard. | PASS |
| TC-05 | Batas ukuran foto | Unggah berkas uji dengan tipe PNG berukuran 2.097.153 byte, yaitu 2 MiB + 1 byte. | Foto yang melebihi 2 MiB ditolak dengan pesan yang menjelaskan batasnya. | Muncul pesan `Pilih JPG, PNG, WEBP atau GIF maksimal 2 MiB.` | PASS |
| TC-06 | Format foto tidak didukung | Unggah `bukan-gambar.txt` dengan tipe `text/plain`. | Berkas bukan gambar ditolak tanpa mengganti foto profil yang sudah ada. | Muncul pesan format JPG, PNG, WEBP atau GIF maksimal 2 MiB; berkas TXT tidak menjadi foto profil. | PASS |
| TC-07 | Hapus foto | Klik **Hapus foto**, lalu buka Dashboard. | Foto unggahan dihapus dan placeholder profil tampil kembali. | Gambar profil tidak lagi tampil dan placeholder profil kembali muncul. | PASS |
| TC-08 | Tambah, baca, dan ubah Skill | Tambah `TypeScript Modul 11`, pilih rank 10; buka `/study/skill`; ubah nama menjadi `TypeScript Revisi` dan rank menjadi 7. | Skill baru tampil dengan MAX; hasil perubahan nama dan rank tampil pada halaman Skill. | Skill tampil dengan MAX, lalu berubah menjadi `TypeScript Revisi` dengan rank 7. | PASS |
| TC-09 | Batas rank dan hapus Skill | Periksa pilihan **Rank**, kemudian klik **Hapus skill** dan buka halaman Skill. | Pilihan rank terbatas 1-10; skill terhapus dan keadaan kosong ditampilkan. | Tersedia tepat 10 pilihan, dari 1 sampai `10 / MAX`; setelah dihapus muncul pesan `Belum ada skill.` | PASS |
| TC-10 | Validasi nama skill kosong | Tambah skill, kosongkan namanya, reload, lalu buka halaman Skill. | Nama skill kosong ditolak atau diberi peringatan agar daftar tetap memiliki label yang terbaca. | Nama kosong tersimpan setelah reload dan menghasilkan satu baris rank tanpa nama pada halaman Skill. Temuan dikonfirmasi ulang. | FAIL |
| TC-11 | Tambah, baca, dan ubah Project | Tambah `Portofolio Modul 11` dengan deskripsi `Skenario CRUD proyek.`; buka halaman Project; ubah deskripsi menjadi `Deskripsi diperbarui.` | Proyek dan deskripsi tampil; perubahan deskripsi tersimpan dan terlihat. | Nama dan deskripsi proyek tampil; deskripsi baru tetap terlihat setelah perpindahan halaman. | PASS |
| TC-12 | Batas anggota dan hapus Project | Tambah pendamping `Anggota A`, `Anggota B`, dan `Anggota C`; periksa tombol tambah; hapus satu pendamping, lalu hapus proyek. | Total anggota maksimal empat termasuk pemilik; tombol tambah nonaktif saat penuh dan aktif kembali setelah satu pendamping dihapus; proyek dapat dihapus. | Tampil `4/4 anggota` dan tombol **+ Pendamping** nonaktif; keempat nama tampil pada halaman Project. Setelah satu pendamping dihapus tombol aktif kembali; hapus proyek menampilkan `Belum ada proyek.` | PASS |
| TC-13 | CRUD Stats / nilai mata kuliah | Tambah `Praktikum Web Modul 11`, pilih A, buka Stats; ubah menjadi B; hapus mata kuliah. | Data tampil dengan grade A, dapat diubah menjadi B, dan dapat dihapus. | Nama mata kuliah dan indikator A tampil, lalu indikator berubah menjadi B; setelah dihapus muncul `Belum ada mata kuliah.` | PASS |
| TC-14 | API playlist dan aset audio | Kirim GET ke `/api/soundtrack`; periksa playlist dan akses URL audio dengan permintaan byte range. | API mengembalikan playlist valid dan aset audio dapat dimuat. | API memberi HTTP 200 dengan satu lagu `Last Surprise` oleh `Lyn`; aset audio merespons HTTP 206 untuk permintaan byte range. | PASS |
| TC-15 | Play dan Pause soundtrack | Tunggu audio siap; klik **Play soundtrack** bila belum berjalan; klik **Pause soundtrack**, lalu Play kembali. | Waktu audio bertambah saat diputar; Pause menghentikan dan Play melanjutkan pemutaran. | Waktu audio bergerak, status audio menjadi paused saat Pause, lalu pemutaran berlanjut setelah Play tanpa MediaError. | PASS |
| TC-16 | Next dan Previous soundtrack | Pada playlist satu lagu yang sedang berjalan, klik **Next track** dan **Previous track**. | Karena hanya ada satu lagu, kedua tombol mengulang lagu yang sama dari awal. | Setiap tombol mengembalikan waktu pemutaran ke bawah satu detik dan audio tetap berjalan. | PASS |
| TC-17 | Shuffle dan volume | Pada **Settings > Soundtrack**, aktifkan **Putar acak**, atur volume ke 100, lalu reload. | Pengaturan shuffle dan volume tersimpan; volume pemutar mengikuti pengaturan. | Checkbox tetap aktif dan slider tetap 100 setelah reload; volume elemen audio mencapai 1,0. | PASS |
| TC-18 | Metadata dan muat ulang soundtrack | Ubah judul menjadi `Lagu Uji Modul 11` dan penyanyi menjadi `Penguji`; klik **Putar lagu**; reload; klik **Muat ulang playlist**. | Metadata baru tampil dan tetap tersimpan ketika halaman serta playlist dimuat ulang. | Judul dan penyanyi tampil pada pemutar dan tetap ada pada kolom pengaturan setelah reload serta muat ulang playlist. | PASS |
| TC-19 | Empat profil game | Dari `/games`, buka kartu Valorant, Mobile Legends, Honor of Kings, dan Wild Rift satu per satu. | Setiap kartu membuka profil game yang sesuai. | Keempat profil berhasil dibuka melalui kartu masing-masing dan menampilkan nama game yang sesuai. | PASS |
| TC-20 | Halaman tidak ditemukan | Buka `/halaman-uji-tidak-ada` dan `/games/game-uji-tidak-ada`. | URL dan slug game yang tidak dikenal menampilkan halaman 404 yang terbaca. | Keduanya memberikan HTTP 404 dan menampilkan halaman kesalahan berisi konten. | PASS |
| TC-21 | Responsivitas halaman | Buka 11 halaman pada ukuran 1440 x 900 dan 390 x 844; bandingkan lebar dokumen dengan viewport. Pada Settings, buka panel Profile. | Halaman menyesuaikan viewport tanpa gulir horizontal dokumen. | Seluruh 22 kombinasi halaman dan ukuran memiliki lebar dokumen yang sama dengan viewport: 1440 atau 390 piksel. | PASS |
| TC-22 | Navigasi ponsel | Pada ukuran 390 x 844, buka menu, buka **Study**, pilih **Skill**, lalu uji tombol tutup menu. | Menu dan submenu terbuka; link memuat halaman Skill dan menutup menu; tombol tutup berfungsi. | Halaman `/study/skill` terbuka, menu menutup setelah pemilihan link, dan tombol **Close menu** juga bekerja. | PASS |
| TC-23 | Keterbacaan pesan validasi foto | Pada ukuran 1440 x 900, unggah TXT melalui Settings > Profile; gulir ke pesan penolakan setelah animasi selesai. | Pengguna dapat membaca seluruh pesan validasi tanpa tertutup panel atau pemutar soundtrack. | Pesan penolakan tersedia, tetapi sebagian teksnya tertutup panel Settings dan kapsul pemutar. Pemeriksaan titik pada area pesan juga mengenai elemen yang menutupinya. | FAIL |

Halaman pada TC-21: `/`, `/about`, `/games`, `/games/valorant`, `/games/mobile-legends`, `/games/honor-of-kings`, `/games/wild-rift`, `/study/skill`, `/study/project`, `/study/stats`, dan `/settings`.

## 4. Penyesuaian Contoh Skenario Modul

Contoh pada Langkah 2.1 memakai aplikasi dengan autentikasi dan MySQL. The Player File merupakan aplikasi profil dengan penyimpanan lokal browser, sehingga contoh tersebut disesuaikan dengan fitur yang tersedia.

| Skenario contoh modul | Penerapan pada The Player File | Status |
| --- | --- | --- |
| Registrasi akun | Tidak tersedia formulir registrasi atau penyimpanan akun. | N/A |
| Login dan kredensial salah | Tidak tersedia fitur login, logout, atau sesi pengguna. | N/A |
| Proteksi halaman sebelum login | Halaman profil dan Settings dapat dibuka tanpa autentikasi sesuai cakupan aplikasi saat ini. | N/A |
| Kegagalan koneksi MySQL Laragon | Aplikasi tidak memakai koneksi MySQL; layanan Laragon tidak dibutuhkan untuk pengujian ini. | N/A |

Skenario N/A bukan hasil PASS dan tidak menunjukkan bahwa autentikasi atau database sudah diimplementasikan. Persistensi data yang tersedia diuji melalui TC-02, TC-08 sampai TC-13, TC-17, dan TC-18.

## 5. Rekapitulasi dan Temuan

| Ringkasan | Jumlah |
| --- | ---: |
| Test case yang dieksekusi | 23 |
| PASS | 20 |
| FAIL | 3 |
| Skenario contoh modul yang tidak berlaku | 4 |
| Persentase keberhasilan | **20 / 23 x 100% = 86,96%** |

### Temuan BBT-01: Nama profil kosong tetap tersimpan

- **Terkait:** TC-03.
- **Cara mengulang:** buka Settings > Profile, hapus isi Nama, reload, buka Profile kembali, lalu buka Dashboard.
- **Hasil aktual:** kolom Nama tetap kosong; judul identitas di Dashboard hanya menampilkan titik.
- **Dampak:** identitas profil tidak terbaca pada tampilan utama.
- **Usulan perbaikan:** lakukan trim dan validasi nama sebelum menyimpan; jika kosong, pertahankan nama terakhir yang valid atau tampilkan petunjuk validasi.
- **Status:** terbuka; belum dilakukan perubahan kode atau pengujian ulang setelah perbaikan.

### Temuan BBT-02: Skill tanpa nama tetap tersimpan

- **Terkait:** TC-10.
- **Cara mengulang:** buka Settings > Study > Skill, tambah skill, kosongkan Nama skill, reload, lalu buka halaman Skill.
- **Hasil aktual:** skill kosong tetap tersimpan dan tampil sebagai baris rank tanpa label nama.
- **Dampak:** daftar kemampuan dapat memuat data yang tidak informatif.
- **Usulan perbaikan:** validasi nama skill sebelum menyimpan dan berikan petunjuk ketika nama kosong atau hanya berisi spasi.
- **Status:** terbuka; belum dilakukan perubahan kode atau pengujian ulang setelah perbaikan.

### Temuan BBT-03: Pesan penolakan foto tertutup sebagian

- **Terkait:** TC-23; penolakan berkas pada TC-05 dan TC-06 tetap berfungsi.
- **Cara mengulang:** pada viewport 1440 x 900, buka Settings > Profile, unggah TXT, lalu gulir ke pesan `Pilih JPG, PNG, WEBP atau GIF maksimal 2 MiB.`
- **Hasil aktual:** pesan status tersedia, tetapi sebagian teks tertutup oleh panel Settings yang miring dan kapsul pemutar. Setelah animasi selesai, pemeriksaan elemen pada beberapa titik area pesan masih mengenai elemen penutup, bukan pesan.
- **Dampak:** pengguna dapat kesulitan membaca alasan penolakan unggahan walaupun berkas memang ditolak.
- **Usulan perbaikan:** sediakan ruang dan susunan lapisan yang memadai bagi pesan status, serta tempatkan pesan validasi dekat kolom unggahan tanpa tumpang tindih.
- **Status:** terbuka; belum dilakukan perubahan kode atau pengujian ulang setelah perbaikan.

Tidak ada perbaikan bug yang dilakukan dalam pekerjaan Langkah 2.1 ini. Laporan mempertahankan ketiga hasil FAIL agar kondisi aplikasi terdokumentasi sesuai pengamatan.

## 6. Bukti Pengujian

Tangkapan layar berasal dari sesi pengujian lokal. Identitas `Penguji Modul 11` dan gambar profil yang memakai cover soundtrack merupakan data uji.

| Bukti | Skenario terkait |
| --- | --- |
| [Dashboard desktop dengan foto profil](docs/testing/01-profile-desktop.jpg) | TC-02, TC-04 |
| [Peringatan format foto tidak didukung, sebagian tertutup](docs/testing/02-photo-validation.jpg) | TC-06, TC-23 / BBT-03 |
| [Batas empat anggota proyek](docs/testing/03-project-member-limit.jpg) | TC-12 |
| [Pengaturan soundtrack](docs/testing/04-soundtrack-settings.jpg) | TC-17, TC-18 |
| [Dashboard pada ukuran ponsel](docs/testing/05-dashboard-mobile.jpg) | TC-21 |
| [Menu dan submenu Study pada ponsel](docs/testing/06-mobile-navigation.jpg) | TC-22 |
| [Nama profil kosong setelah reload](docs/testing/07-empty-name.jpg) | TC-03 / BBT-01 |
| [Baris skill tanpa nama](docs/testing/08-empty-skill.jpg) | TC-10 / BBT-02 |

## 7. Batas Hasil Pengujian

- Hasil berlaku pada versi kode, server pengembangan lokal, browser, dan ukuran tampilan yang dicatat di atas. Deployment Vercel dan mode produksi belum diuji dalam laporan ini.
- Ukuran ponsel diuji pada browser desktop yang diubah viewport-nya; pengujian perangkat fisik, Safari, dan Firefox belum dilakukan.
- Pengujian responsivitas mencakup lebar dokumen dan interaksi menu. Hasil ini tidak membuktikan seluruh elemen visual atau aksesibilitas sudah sempurna pada semua ukuran layar.
- Playlist bawaan hanya berisi satu lagu. Next/Previous diuji sebagai pengulangan satu lagu; urutan perpindahan dan distribusi shuffle pada banyak lagu belum diuji.
- Pemutaran diverifikasi dari tombol, status, dan waktu elemen audio yang berjalan. Keluaran suara melalui speaker fisik tidak diperiksa. Kebijakan autoplay browser lain dapat berbeda.
- Uji batas foto mencakup PNG valid, ukuran 2 MiB + 1 byte, dan TXT. Berkas gambar rusak, seluruh format gambar, serta ukuran tepat 2 MiB belum diuji.
- Kegagalan penyimpanan karena kuota browser penuh, data penyimpanan rusak, serta migrasi audio lama melalui IndexedDB belum diuji.
- Instalasi dependensi dari keadaan kosong, pengujian beban, dan pengujian keamanan menyeluruh berada di luar pelaksanaan ini.

## 8. Kesimpulan

Dari 23 skenario yang dieksekusi, 20 sesuai kriteria. Dua temuan berkaitan dengan validasi nama dan satu temuan berkaitan dengan keterbacaan pesan penolakan foto. Fungsi profil, CRUD, playlist, kontrol audio dasar, navigasi game, dan navigasi ponsel berjalan pada lingkungan yang diuji. Ketiga temuan perlu ditangani dan diuji ulang sebelum dinyatakan selesai.

**Acuan:** Modul 11, Langkah 2.1 pada halaman 2 dan ketentuan `TESTING.md` pada Bab 3 halaman 4. Tabel contoh autentikasi/MySQL tidak disalin sebagai hasil aktual aplikasi ini.
