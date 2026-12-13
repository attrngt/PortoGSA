# Panduan mengisi portofolio

Semua isi situs diatur di `src/data.js`. Kamu tidak perlu mengubah komponen apa pun.

- [Bagian A: Proyek](#bagian-a-proyek)
- [Bagian B: Sertifikat](#bagian-b-sertifikat)

---

# Bagian A: Proyek

Di bagian Projects, tiap kategori tampil sebagai satu folder arsip. Maksimal 3 gambar proyek pertama mengintip dari atas folder. Kalau folder diklik, pengunjung pindah ke halaman `/projects/<id kategori>` yang menampilkan semua proyek di kategori itu.

## A1. Menambah proyek

Tambahkan satu objek ke daftar `projects` di `src/data.js`:

```js
{
  category: "web",                      // wajib: id kategori (lihat A3)
  type: "Web",                          // wajib: label singkat jenis proyek
  title: "Nama Proyek",                 // wajib
  desc: "Satu atau dua kalimat tentang proyek ini.", // wajib
  stack: ["React", "Tailwind CSS"],     // wajib: tech stack atau tools
  image: gambarProyek,                  // wajib: screenshot proyek 16:10 (lihat A2), tampil di halaman kategori
  thumb: thumbProyek,                   // opsional: thumbnail 4:5 (lihat A4), tampil di folder; kalau kosong, folder memakai image
  link: "https://...",                  // wajib: link ke proyek, Drive, Figma, atau Instagram
},
```

Urutan proyek di halaman kategori mengikuti urutan di daftar ini, dan 3 proyek pertama dari tiap kategori yang mengintip di folder. Jadi taruh proyek terbaik di atas.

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

## A4. Membuat thumbnail proyek

Thumbnail adalah kartu arsip 4:5 yang mengintip dari folder. Isinya screenshot asli proyek, bukan gambar karangan, supaya perekrut melihat karya yang sebenarnya.

### Spesifikasi

| Bagian | Aturan |
|---|---|
| Ukuran | 800 x 1000 px (4:5), simpan sebagai WebP kualitas sekitar 85 |
| Latar | Kertas `#F1EFE9`, polos, tanpa gradasi atau tekstur |
| Margin | 44 px di semua sisi |
| Screenshot | Lebar penuh di dalam margin (712 x 500 px), dipotong dari bagian atas halaman, sudut membulat 18 px, garis tepi 2 px warna tinta 12% |
| Baris info | 40 px di bawah screenshot: kiri "No. 01" (urutan di kategorinya), kanan jenis proyek (misalnya "Web"). Hanken Grotesk semibold 26 px, warna `#5C5A54` |
| Judul | Bricolage Grotesque semibold, 66 px (54 px kalau judul lebih dari 26 karakter), warna `#141414`, rata kiri |
| Kaki | Di dasar kartu: garis tinta 2 px, lalu 2 sampai 3 tools utama, Hanken Grotesk 24 px, warna `#5C5A54` |
| Dilarang | Em dash, huruf kapital semua dengan spasi lebar, gradasi, glow, mockup perangkat, ikon dekoratif, angka atau klaim yang tidak nyata |

Thumbnail yang sudah ada di `src/assets/thumbs/` bisa dipakai sebagai contoh. Paling mudah: buka salah satunya di Figma atau Canva, ganti screenshot, nomor, jenis, judul, dan tools-nya, lalu export.

### Master prompt

Salin prompt di bawah ke asisten AI yang bisa membuat gambar dari foto yang kamu unggah (misalnya Claude, ChatGPT, atau Gemini). Unggah juga screenshot proyekmu dan satu thumbnail lama dari `src/assets/thumbs/` sebagai contoh gaya, lalu isi bagian dalam kurung siku.

```text
Buat thumbnail portofolio berukuran 800 x 1000 px (rasio 4:5) dengan gaya kartu arsip,
persis mengikuti contoh thumbnail yang saya lampirkan. Pakai screenshot proyek yang saya
lampirkan apa adanya: jangan digambar ulang, jangan ditambah elemen, dan jangan ubah isinya.

Tata letak dari atas ke bawah:
1. Latar polos warna kertas #F1EFE9, margin 44 px di semua sisi.
2. Screenshot selebar area dalam (712 x 500 px), dipotong dari bagian atas halaman,
   sudut membulat 18 px, garis tepi tipis 2 px warna #141414 dengan opasitas 12%.
3. Satu baris 40 px di bawah screenshot: kiri "No. [nomor urut, misalnya 01]",
   kanan "[jenis proyek, misalnya Web]". Font Hanken Grotesk semibold 26 px, warna #5C5A54.
4. Judul "[judul proyek]" dengan font Bricolage Grotesque semibold 66 px
   (54 px kalau judul lebih dari 26 karakter), warna #141414, rata kiri, maksimal 3 baris.
5. Di dasar kartu: garis horizontal 2 px warna #141414, lalu teks
   "[2 sampai 3 tools utama, dipisah koma]" dengan Hanken Grotesk 24 px warna #5C5A54.

Jangan pakai gradasi, glow, bayangan besar, mockup laptop atau HP, ikon, stiker, em dash,
atau teks kapital semua. Jangan menambah teks, angka, atau logo selain yang saya sebut.
Hasilkan satu gambar PNG.
```

Setelah dapat gambarnya:

1. Cek ulang: teks harus persis sama dengan yang kamu tulis dan screenshot tidak berubah. AI kadang salah mengeja, jadi perbaiki di Figma atau Canva kalau perlu.
2. Ubah ke WebP 800 x 1000 px, lalu simpan di `src/assets/thumbs/`, misalnya `src/assets/thumbs/proyek-baru.webp`.
3. Import di `src/data.js` (`import thumbProyekBaru from "./assets/thumbs/proyek-baru.webp";`) dan isi `thumb: thumbProyekBaru` di entri proyeknya.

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
