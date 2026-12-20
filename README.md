# Chika Cake and Bakery

Website multi-halaman untuk **Chika Cake and Bakery**, pusat oleh-oleh dan bakery di Tapanuli Utara. Dibuat sebagai proyek UAS Pemrograman Web memakai HTML, CSS, dan JavaScript murni (tanpa framework).

## Info Proyek

- **Kelompok:** Kelompok 1
- **Tema Proyek:** No. 1 - Kuliner dan UMKM makanan
- **Objek Nyata:** Chika Cake and Bakery (Pusat Oleh-Oleh & Bakery, Tapanuli Utara)

## Tim dan Pembagian Tugas

| Nama | NIM | Tugas |
|------|-----|-------|
| Rebekha Manalu | 250305052 | Mengatur tampilan dan warna website (CSS), memastikan tampilan rapi di HP maupun laptop, serta membuat halaman Beranda dan Tentang. |
| Michael Simanjuntak | 250305050 | Membuat kode JavaScript supaya daftar produk dan fitur website bisa berjalan otomatis, menyimpan data di browser (`localStorage`), dan mengecek isian formulir kontak. |
| Felicia Simanjuntak | 250305029 | Mengumpulkan data harga dan memotret kue/roti langsung di toko, membuat halaman Galeri beserta tampilan perbesar foto (*lightbox*), halaman Kontak, dan mengecek semua fitur agar tidak ada yang error. |

## Isi Website

| Halaman | File | Keterangan |
|---------|------|------------|
| Beranda | `index.html` | Pengenalan toko dan produk unggulan |
| Tentang | `tentang.html` | Profil dan cerita Chika Cake and Bakery |
| Katalog | `katalog.html` | Daftar produk, bisa dicari dan difilter per kategori |
| Detail Produk | `detail.html` | Info lengkap satu produk |
| Galeri | `galeri.html` | Foto produk dan outlet dengan lightbox |
| Keranjang | `fitur.html` | Keranjang, estimasi pesanan, dan riwayat pesanan |
| Kontak | `kontak.html` | Formulir kontak dan profil tim |

## Fitur Utama

- Tampilan responsif (nyaman di HP maupun laptop) dengan menu hamburger.
- Katalog dinamis dengan pencarian dan filter kategori.
- Keranjang dan riwayat pesanan yang disimpan di `localStorage`.
- Validasi formulir kontak dan pesan terkirim yang disimpan di `localStorage`.
- **Mode Gelap / Terang** lewat tombol di navbar. Pilihan tema disimpan di `localStorage` (kunci `chika_tema`), jadi tetap aktif saat pindah halaman atau di-refresh.
- Favicon dan judul halaman yang berbeda di setiap halaman.

## Struktur Folder

```
.
├── index.html
├── tentang.html
├── katalog.html
├── detail.html
├── galeri.html
├── fitur.html
├── kontak.html
├── README.md
├── assets/
│   ├── css/style.css
│   ├── js/
│   │   ├── main.js
│   │   ├── katalog.js
│   │   └── interaktif.js
│   └── img/            (semua foto, nama huruf kecil tanpa spasi)
└── data/data.js        (data produk, galeri, tim, dan konfigurasi)
```

## Cara Menjalankan

### Lewat localhost

1. Ekstrak folder proyek.
2. **VS Code + Live Server:** buka folder di VS Code, klik kanan `index.html`, lalu pilih *Open with Live Server*.
3. **XAMPP:** salin folder ke `htdocs`, jalankan Apache, lalu buka `http://localhost/nama-folder/`.

Website ini bisa juga dibuka langsung dengan klik dua kali `index.html`, tapi lewat server lokal lebih disarankan.

### Lewat GitHub Pages

1. Unggah semua isi folder ke repositori GitHub (file `index.html` harus ada di root).
2. Buka **Settings > Pages**, pilih branch `main` dan folder `/ (root)`, lalu simpan.
3. Tunggu sebentar sampai website aktif di:

   `https://USERNAME.github.io/NAMA-REPO/`

   (ganti `USERNAME` dan `NAMA-REPO` sesuai akun dan repositori kelompok). Semua path memakai alamat relatif tanpa `/` di awal, jadi aman dipakai di GitHub Pages.

## Teknologi

HTML5, CSS3 (variabel CSS), JavaScript ES6, Google Fonts (Nunito dan Playfair Display).
