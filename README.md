# TripNusa — Open Trip & Travel (MVP)

Website layanan informasi dan pemesanan perjalanan wisata (open trip) Indonesia berbasis **Vue.js 3**, **Tailwind CSS**, dan **PocketBase**.

## Fitur Utama MVP
- **Beranda**: Hero banner, floating search bar (destinasi, tanggal, jumlah peserta), paket favorit, keunggulan TripNusa, galeri perjalanan, testimoni carousel, dan newsletter.
- **Pencarian & Daftar Paket (`/paket`)**: Filter dan cari paket open trip berdasarkan nama paket atau destinasi.
- **Detail Paket Wisata (`/paket/:id`)**: Foto destinasi, lokasi, durasi, deskripsi lengkap, titik kumpul, harga per peserta, dan tombol booking.
- **Formulir Pemesanan (Booking Modal)**: Validasi nama & nomor WhatsApp, simpan data ke PocketBase (jika tersedia) atau mode lokal, serta konfirmasi langsung ke WhatsApp Admin.
- **Galeri & Testimoni (`/galeri`, `/testimoni`, `/tentang`)**: Halaman khusus dokumentasi perjalanan, ulasan peserta, dan profil TripNusa.
- **Dashboard Admin (`/admin`)**:
  - Login Administrator (mendukung akun PocketBase Superuser/Admin atau kredensial demo lokal: `admin@tripnusa.id` / `tripnusa123`).
  - Tambah & hapus paket wisata.
  - Tambah & hapus foto galeri.
  - Tambah & hapus testimoni.
  - Kelola data booking & ubah status (`Baru`, `Dikonfirmasi`, `Selesai`, `Dibatalkan`).

## Menjalankan Secara Lokal

1. Install dependensi:
   ```bash
   npm install
   ```
2. Salin `.env.example` menjadi `.env` (opsional jika menggunakan PocketBase):
   ```bash
   cp .env.example .env
   ```
3. Jalankan server development:
   ```bash
   npm run dev
   ```
4. Build produksi:
   ```bash
   npm run build
   ```

## Integrasi PocketBase & Deployment (Ubuntu VPS + Caddy + Cloudflare)

1. Jalankan PocketBase (`./pocketbase serve`) dan buka Admin UI (`http://127.0.0.1:8090/_/`).
2. Import skema koleksi dari file `pocketbase/pb_schema.json` melalui menu **Settings -> Import collections** (mencakup `trips`, `galleries`, `testimonials`, dan `bookings`).
3. Upload hasil `npm run build` (`dist/`) ke Ubuntu VPS (misalnya `/var/www/tripnusa/dist`).
4. Gunakan konfigurasi `Caddyfile` yang tersedia untuk menyajikan file statis Vue.js serta reverse proxy `/api/*` dan `/_/*` ke PocketBase dengan HTTPS otomatis.
5. Arahkan DNS domain melalui Cloudflare ke IP VPS Anda.
