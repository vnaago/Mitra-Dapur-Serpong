# Mitra-Dapur-Serpong

Prototipe dashboard mitra restoran untuk mengelola pesanan, melihat ringkasan keuangan, dan mengatur profil restoran. Aplikasi dibuat dengan HTML, CSS, dan JavaScript murni, tanpa framework atau backend.

## Persyaratan

- Browser modern (misalnya Chrome, Firefox, atau Edge).
- Python 3 untuk menjalankan server lokal (opsional; alternatifnya buka `index.html` langsung di browser).
- Node.js hanya diperlukan untuk menjalankan pemeriksaan sintaks JavaScript.

Tidak diperlukan instalasi package atau dependency.

## Instalasi dan menjalankan aplikasi

1. Clone repository, lalu masuk ke folder proyek:

   ```bash
   git clone <URL-REPOSITORY>
   cd "Mitra-Dapur-Serpong"
   ```

   Jika folder proyek sudah tersedia secara lokal, lewati langkah clone.

2. Jalankan server web lokal:

   ```bash
   python3 -m http.server 8000
   ```

3. Buka [http://localhost:8000](http://localhost:8000) di browser.

Untuk berhenti, tekan `Ctrl+C` di terminal yang menjalankan server. Alternatifnya, buka berkas `index.html` langsung di browser.

> Google Fonts dimuat dari internet. Jika koneksi tidak tersedia, browser akan menggunakan font fallback.

## Struktur folder

```text
Mitra Dapur Serpong/
├── assets/
│   └── merchant-hero.png   # Gambar hero yang digunakan di halaman
├── app.js                  # Tampilan, data contoh, state, dan interaksi aplikasi
├── index.html              # Halaman HTML utama dan pemuatan aset
├── styles.css              # Gaya dan layout responsif
└── README.md               # Dokumentasi proyek
```

## Menjalankan pemeriksaan dan test

Saat ini repository belum memiliki test otomatis atau test runner. Perintah berikut hanya memeriksa sintaks JavaScript (bukan pengujian fungsional):

```bash
node --check app.js
```

Untuk pemeriksaan fungsional, jalankan aplikasi di browser dan cek alur berikut:

1. Halaman masuk tampil dengan akun demo yang sudah terisi; tekan **Masuk ke Dashboard**.
2. Navigasikan tab **Beranda**, **Pesanan**, **Keuangan**, dan **Profil**.
3. Di halaman Pesanan, pilih beberapa filter layanan dan pastikan daftar berubah.
4. Di Beranda, ubah status restoran menggunakan tombol sakelar.
5. Di Keuangan, pilih periode yang berbeda dan pastikan notifikasi periode tampil.
6. Di Profil, tekan **Keluar dari akun** dan pastikan kembali ke halaman masuk.

Fitur autentikasi dan aksi dashboard pada prototipe ini hanya simulasi di sisi frontend; belum ada penyimpanan akun maupun integrasi backend.
