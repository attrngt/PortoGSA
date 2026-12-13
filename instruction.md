# Panduan mengisi portofolio

Semua isi situs diatur di `src/data.js`. Kamu tidak perlu mengubah komponen apa pun.

- [Bagian A: Proyek](#bagian-a-proyek)
- [Bagian B: Sertifikat](#bagian-b-sertifikat)

---

# Bagian A: Proyek

Bagian Projects punya tiga lapis. Di atas ada **Featured projects**: proyek pilihan dalam kartu kecil dengan screenshot (lihat A4). Lalu tulisan berjalan melengkung "code ✦ solve ✦ build". Di bawahnya, setelah tulisan "More", tiap kategori tampil sebagai satu folder kaca (React Bits Folder, komponen yang sama dengan sertifikat). Kalau folder dibuka, keluar kertas berisi judul dan 2 tech stack pertama dari maksimal 6 proyek pertama. Mengklik kertas atau link di bawah folder membuka halaman `/projects/<id kategori>`, yang menampilkan semua proyek di kategori itu sebagai kartu, dipisah tulisan "code ✦ solve ✦ build".

## A1. Menambah proyek

Tambahkan satu objek ke daftar `projects` di `src/data.js`:

```js
{
  category: "web",                      // wajib: id kategori (lihat A3)
  type: "Web",                          // wajib: label singkat jenis proyek
  title: "Nama Proyek",                 // wajib
  desc: "Satu atau dua kalimat tentang proyek ini.", // wajib
  stack: ["React", "Tailwind CSS"],     // wajib: tech stack atau tools; 2 yang pertama tampil di kertas folder (logo: lihat A5)
  image: gambarProyek,                  // wajib: screenshot proyek 16:10 (lihat A2), tampil di featured dan halaman kategori
  featured: true,                       // opsional: tampilkan di Featured projects (lihat A4)
  link: "https://...",                  // wajib: link ke proyek, Drive, Figma, atau Instagram
},
```

Urutan proyek di halaman kategori mengikuti urutan di daftar ini, dan 6 proyek pertama dari tiap kategori yang masuk ke folder. Jadi taruh proyek terbaik di atas. Karena kertas di folder hanya memuat 2 tech stack pertama, taruh yang paling penting di depan.

## A2. Gambar proyek

Gambar yang sama dipakai di kartu featured (dipotong 4:3) dan di kartu halaman kategori (16:10). Keduanya memotong dari **atas**, jadi bagian paling penting harus ada di atas.

### Ukuran

| | |
|---|---|
| Rasio | 16:10 |
| Ukuran | 1600 x 1000 px (minimal 1280 x 800) |
| Format | WebP, kualitas sekitar 80 |
| Berat | di bawah 250 KB |
| Area aman | taruh judul dan elemen utama di 75% bagian atas gambar, karena kartu featured memotong bagian bawah |

### Apa yang dijadikan gambar

- **Website**: screenshot hero atau landing page di layar desktop, tepat setelah halaman selesai dimuat. Ambil di jendela browser 1440 x 900, lalu potong ke 16:10. Sembunyikan bar alamat dan bookmark (pakai screenshot penuh halaman di DevTools: Ctrl+Shift+P lalu "Capture screenshot", atau ekstensi seperti GoFullPage, lalu crop bagian atasnya).
- **Sistem otomasi atau form** (seperti sistem konfirmasi dan absensi): screenshot form atau halaman utamanya dengan contoh isian, bukan halaman kosong. Kalau ada data pribadi orang lain, ganti dengan data contoh atau blur dulu.
- **Desain UI/UX** (Figma): frame layar utama yang paling mewakili, export dari Figma 2x, lalu taruh di tengah kanvas 1600 x 1000 dengan latar polos (`#E6E3DA` cocok dengan situs).
- **Desain produk atau feed** (misalnya Promates): susun 2 sampai 3 hasil terbaik berdampingan di kanvas 1600 x 1000, atau satu foto produk yang paling jelas.

### Yang sebaiknya dihindari

- Mockup laptop atau HP yang membuat layarnya jadi kecil.
- Pop-up cookie, notifikasi, atau loading yang ikut terfoto.
- Teks tambahan di atas gambar (judul proyek sudah tampil di kartu).
- Gambar buram hasil zoom dari screenshot kecil.

### Cara memasang

1. Simpan di `src/assets/`, misalnya `src/assets/proyek-baru.webp`.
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

Tambahkan `featured: true` ke proyek yang mau ditampilkan di Featured projects, di atas folder. Saat ini isinya Produksi Media UI Website (promedui.com) dan COOLYEAH UI 2026 Website.

- Untuk mengganti, hapus `featured: true` dari proyek lama dan tambahkan ke proyek baru.
- Urutannya mengikuti urutan di daftar `projects`.
- Paling pas 2 proyek (satu baris di layar lebar). Kalau lebih, kartunya turun ke baris berikutnya.
- Proyek featured tetap ada di folder kategorinya, jadi tidak ada yang hilang dari arsip.
- Kalau tidak ada proyek yang punya `featured: true`, bagian Featured tidak tampil.

## A5. Logo tech stack

Logo di samping nama tech stack diambil dari [Simple Icons](https://simpleicons.org) dan diatur di `src/components/TechStack.jsx`. Nama di `stack` harus sama persis dengan nama di daftar `logos`. Tech stack yang belum punya logo tetap tampil, hanya namanya saja (contohnya SQL dan Adobe Illustrator, yang memang tidak ada di Simple Icons).

Untuk menambah logo, misalnya Next.js:

1. Cari namanya di simpleicons.org. Nama import-nya `si` + nama tanpa spasi dan titik, huruf depan besar: `siNextdotjs`.
2. Di `TechStack.jsx`, tambahkan ke import: `siNextdotjs,`
3. Tambahkan ke `logos`: `"Next.js": siNextdotjs,`
4. Tulis `"Next.js"` di `stack` proyeknya.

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
