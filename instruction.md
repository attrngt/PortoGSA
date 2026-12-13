# Panduan mengisi portofolio

Semua isi situs diatur di `src/data.js`. Kamu tidak perlu mengubah komponen apa pun.

- [Bagian A: Proyek](#bagian-a-proyek)
- [Bagian B: Sertifikat](#bagian-b-sertifikat)

---

# Bagian A: Proyek

Bagian Projects punya dua lapis. Di atas ada **Featured projects**: proyek pilihan yang tampil besar dengan screenshot (lihat A4). Di bawahnya, setelah tulisan "More", tiap kategori tampil sebagai satu folder arsip. Maksimal 3 proyek pertama mengintip dari atas folder sebagai kertas file berisi judul dan 1-2 tech stack pertama. Kalau folder diklik, pengunjung pindah ke halaman `/projects/<id kategori>` yang menampilkan semua proyek di kategori itu.

## A1. Menambah proyek

Tambahkan satu objek ke daftar `projects` di `src/data.js`:

```js
{
  category: "web",                      // wajib: id kategori (lihat A3)
  type: "Web",                          // wajib: label singkat jenis proyek
  title: "Nama Proyek",                 // wajib
  desc: "Satu atau dua kalimat tentang proyek ini.", // wajib
  stack: ["React", "Tailwind CSS"],     // wajib: tech stack atau tools; 2 yang pertama tampil di kertas folder
  image: gambarProyek,                  // wajib: screenshot proyek 16:10 (lihat A2), tampil di featured dan halaman kategori
  featured: true,                       // opsional: tampilkan di Featured projects (lihat A4)
  link: "https://...",                  // wajib: link ke proyek, Drive, Figma, atau Instagram
},
```

Urutan proyek di halaman kategori mengikuti urutan di daftar ini, dan 3 proyek pertama dari tiap kategori yang mengintip di folder. Jadi taruh proyek terbaik di atas. Karena kertas di folder hanya memuat 2 tech stack pertama, taruh yang paling penting di depan.

## A2. Menambah gambar proyek

1. Simpan gambar di `src/assets/`, misalnya `src/assets/proyek-baru.webp`.
   Pakai rasio 16:10 (misalnya 1600 x 1000 px) dan format WebP supaya ringan.
2. Import di bagian atas `src/data.js`:
   ```js
   import proyekBaru from "./assets/proyek-baru.webp";
   ```
3. Pakai di entri proyek: `image: proyekBaru`.

## A3. Menambah kategori proyek (folder baru)

Tambahkan satu objek ke `projectCategories` di `src/data.js`:

```js
{ id: "mobile", label: "Mobile Apps", color: "#3F3E3A", ink: "#F1EFE9" },
```

- `id`: kode pendek tanpa spasi, huruf kecil. Ini juga jadi alamat halamannya: `/projects/mobile`. Isian `category` di proyek harus sama persis.
- `label`: nama yang tampil di folder dan judul halaman.
- `color`: warna folder. Pakai warna dari palet situs: `#E8471C` (oranye, sebaiknya hanya satu folder), `#D3CFC3`, `#5C5A54`, atau `#3F3E3A`.
- `ink`: warna teks di atas folder. Pakai `#141414` untuk folder terang dan `#F1EFE9` untuk folder gelap, supaya tetap terbaca.

Urutan folder mengikuti urutan di daftar ini. Kategori tanpa proyek tidak ditampilkan. Kalau sebuah id kategori dihapus atau diganti, link lama ke halamannya akan menampilkan pesan "This folder is empty".

## A4. Memilih Featured projects

Tambahkan `featured: true` ke proyek yang mau ditampilkan besar di atas folder. Saat ini isinya Produksi Media UI Website (promedui.com) dan COOLYEAH UI 2026 Website.

- Untuk mengganti, hapus `featured: true` dari proyek lama dan tambahkan ke proyek baru.
- Urutannya mengikuti urutan di daftar `projects`.
- Paling pas 2 proyek (satu baris di layar lebar). Kalau lebih, kartunya turun ke baris berikutnya.
- Proyek featured tetap ada di folder kategorinya, jadi tidak ada yang hilang dari arsip.
- Kalau tidak ada proyek yang punya `featured: true`, bagian Featured dan tulisan "More" disembunyikan dan hanya folder yang tampil.

---

# Bagian B: Sertifikat
Setiap kategori tampil sebagai satu folder di bagian Experience. Kalau sebuah sertifikat diklik, sertifikat itu terbuka di lightbox (tampilan penuh dengan latar gelap).

## B1. Menambah sertifikat

Tambahkan satu objek ke daftar `certificates` di `src/data.js`:

```js
{
  category: "bootcamp",            // wajib: id kategori (lihat B3)
  title: "Data Science Mini Bootcamp", // wajib: judul sertifikat
  issuer: "BCC FILKOM UB",         // wajib: penyelenggara
  date: "2024",                    // wajib: tanggal atau tahun, ditulis bebas
  image: DSMBC,                    // opsional: gambar sertifikat
  link: "https://...",             // opsional: link ke penyelenggara atau halaman verifikasi
  linkLabel: "Verify",             // opsional: teks tombol link (bawaan: "Verify")
  description: "...",              // opsional: detail tambahan di lightbox
},
```

Isian opsional boleh dipakai sebagian saja:

| Yang kamu punya | Yang tampil |
|---|---|
| `image` saja | Gambar sertifikat di folder dan lightbox |
| `link` saja | Kartu kertas berisi judul, penerbit, tanggal, plus tombol link di lightbox |
| `image` dan `link` | Gambar sertifikat, plus tombol link di lightbox |
| `description` | Teks detail di bawah judul pada lightbox |

## B2. Menambah gambar sertifikat

1. Simpan file gambar di `src/assets/`, misalnya `src/assets/SertifBaru.webp`.
   Format WebP atau JPG dengan lebar sekitar 1600px sudah cukup tajam dan tetap ringan.
2. Import di bagian paling atas `src/data.js`:
   ```js
   import SertifBaru from "./assets/SertifBaru.webp";
   ```
3. Pakai nama itu di entri sertifikat: `image: SertifBaru`.

## B3. Menambah kategori sertifikat (folder baru)

Tambahkan satu objek ke `certificateCategories` di `src/data.js`:

```js
{ id: "lomba", label: "Competition", color: "#3F3E3A" },
```

- `id`: kode pendek tanpa spasi. Isian `category` di setiap sertifikat harus sama persis dengan id ini.
- `label`: nama yang tampil di tab folder.
- `color`: warna folder. Supaya tetap serasi dengan situs, pakai warna netral dari palet: `#2A2A28`, `#5C5A54`, `#D3CFC3`, atau `#3F3E3A`. Oranye `#E8471C` sengaja hanya dipakai di bagian penting.

Urutan folder mengikuti urutan di daftar ini. Kategori tanpa sertifikat tidak ditampilkan.

## B4. Batas per folder

Satu folder memuat maksimal 6 sertifikat, dan sertifikat ke-7 dan seterusnya tidak tampil. Kalau satu kategori sudah penuh, buat kategori kedua, misalnya `{ id: "dqlab-2", label: "DQLab 2", ... }`.

# Mengecek hasilnya

```bash
npm run dev
```

Buka alamat yang muncul di terminal, scroll ke Experience, buka foldernya, lalu klik sertifikat baru untuk memastikan lightbox-nya benar. Sebelum push, jalankan `npm run build` dan pastikan tidak ada error.
