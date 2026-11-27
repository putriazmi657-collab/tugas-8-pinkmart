# PinkMart – Aplikasi E-Commerce

PinkMart adalah aplikasi web e-commerce sederhana yang dibuat menggunakan React dan Vite. Aplikasi ini memungkinkan pengguna menjelajahi produk, mencari produk, memfilter kategori, melihat detail produk, menyimpan favorit, dan mengelola keranjang belanja.

## Fitur Aplikasi

- Menampilkan daftar produk dari DummyJSON API.
- Pencarian produk.
- Filter produk berdasarkan kategori.
- Pengurutan produk.
- Pagination untuk daftar produk.
- Melihat detail produk.
- Menambahkan dan menghapus produk dari favorit.
- Menambahkan produk ke keranjang belanja.
- Mengubah jumlah produk dalam keranjang.
- Checkout dengan formulir dan validasi.
- Penyimpanan data keranjang menggunakan Local Storage.
- Navigasi halaman menggunakan React Router.
- Menampilkan loading, error, dan empty state.

## Teknologi yang Digunakan

- React
- Vite
- JavaScript
- React Router DOM
- Context API
- DummyJSON API
- CSS
- Local Storage

## Struktur Folder

```text
tugas-8-pinkmart/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── .htaccess
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Cara Menjalankan Aplikasi

1. Clone repository:

   ```bash
   git clone URL_REPOSITORY
   ```

2. Masuk ke folder proyek:

   ```bash
   cd tugas-8-pinkmart
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Jalankan aplikasi:

   ```bash
   npm run dev
   ```

5. Buka alamat lokal yang ditampilkan oleh Vite di browser.

## API

Data produk diperoleh dari [DummyJSON](https://dummyjson.com/products).

## Build Production

Untuk membuat versi production, jalankan:

```bash
npm run build
```

Hasil build akan tersimpan di folder `dist`.

## Deployment

Aplikasi di-deploy pada website pribadi dan dapat diakses melalui:

https://azmiputrikuswandi.rf.gd/tugas%208/

---

**Tugas 8 – React Routing, State Management, Data Fetching, dan Application Architecture**
