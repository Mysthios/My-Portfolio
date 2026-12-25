# Portfolio Athar

Jalankan `python3 -m http.server 8765 --bind 127.0.0.1` dari folder utama, lalu buka [halaman awal](http://127.0.0.1:8765/). Situs statis ini bisa dijalankan tanpa instalasi npm.

## Cara edit isi

- Buka [data/content.js](data/content.js). Ubah nama, About Me, foto, dan kontak di `profile`.
- Di `projects`, cari proyek berdasarkan `id`. Ubah `description` untuk kartu dan halaman detail. Ubah `sections` untuk cerita, gambar, dan contoh kode.
- Simpan foto profil di `assets/profile/`. Simpan gambar dan video proyek di `assets/<id>/`. Isi `src` dari folder utama, misalnya `assets/ticle/editor.webp`. Tambahkan deskripsi gambar di `alt`.
- Kalau mengganti gambar tanpa mengubah nama file, naikkan angka di akhir URL, misalnya dari `?v=2` ke `?v=3`.

## Lokasi kode

- `index.html` dan `project.html` memuat halaman awal dan detail proyek.
- `pages/` berisi kode tiap halaman. `shared/` berisi gaya dan fungsi yang dipakai keduanya.
- `previews/` berisi simulasi per proyek. Data contoh kontrak dan kamus ada di [previews/lawtionary/data.js](previews/lawtionary/data.js).
- `vendor/` menyimpan Anime.js dan lisensinya. Untuk memperbarui salinan dari versi di package-lock.json, jalankan `npm ci` lalu `npm run vendor:anime`.
