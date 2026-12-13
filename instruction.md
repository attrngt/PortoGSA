# Panduan menambah sertifikat

Semua sertifikat diatur di `src/data.js`. Kamu tidak perlu mengubah komponen apa pun.
Setiap kategori tampil sebagai satu folder di bagian Experience. Kalau sebuah sertifikat diklik, sertifikat itu terbuka di lightbox (tampilan penuh dengan latar gelap).

## 1. Menambah sertifikat

Tambahkan satu objek ke daftar `certificates` di `src/data.js`:

```js
{
  category: "bootcamp",            // wajib: id kategori (lihat bagian 3)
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

## 2. Menambah gambar sertifikat

1. Simpan file gambar di `src/assets/`, misalnya `src/assets/SertifBaru.webp`.
   Format WebP atau JPG dengan lebar sekitar 1600px sudah cukup tajam dan tetap ringan.
2. Import di bagian paling atas `src/data.js`:
   ```js
   import SertifBaru from "./assets/SertifBaru.webp";
   ```
3. Pakai nama itu di entri sertifikat: `image: SertifBaru`.

## 3. Menambah kategori (folder baru)

Tambahkan satu objek ke `certificateCategories` di `src/data.js`:

```js
{ id: "lomba", label: "Competition", color: "#3F3E3A" },
```

- `id`: kode pendek tanpa spasi. Isian `category` di setiap sertifikat harus sama persis dengan id ini.
- `label`: nama yang tampil di tab folder.
- `color`: warna folder. Supaya tetap serasi dengan situs, pakai warna netral dari palet: `#2A2A28`, `#5C5A54`, `#D3CFC3`, atau `#3F3E3A`. Oranye `#E8471C` sengaja hanya dipakai di bagian penting.

Urutan folder mengikuti urutan di daftar ini. Kategori tanpa sertifikat tidak ditampilkan.

## 4. Batas per folder

Satu folder memuat maksimal 6 sertifikat, dan sertifikat ke-7 dan seterusnya tidak tampil. Kalau satu kategori sudah penuh, buat kategori kedua, misalnya `{ id: "dqlab-2", label: "DQLab 2", ... }`.

## 5. Mengecek hasilnya

```bash
npm run dev
```

Buka alamat yang muncul di terminal, scroll ke Experience, buka foldernya, lalu klik sertifikat baru untuk memastikan lightbox-nya benar. Sebelum push, jalankan `npm run build` dan pastikan tidak ada error.
