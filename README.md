# Latihan Soal SAS Informatika Kelas VIII — SMPN 19 Kota Bekasi

Aplikasi kuis web statis (HTML + CSS + JavaScript murni, tanpa dependensi berbayar).

## Struktur Berkas
/
├── index.html
├── styles.css
├── data-soal.js ← bank soal + konfigurasi (judul, KKM, pesan hasil)
├── app.js ← mesin kuis (shuffle, navigasi, penilaian, anti-salin)
├── assets/ ← (opsional) gambar soal, mis. GAMBAR-SOAL-NOMOR-51.png
└── README.md

text

## Kustomisasi Cepat

Semua pengaturan ada di bagian atas `data-soal.js` pada objek `QUIZ_CONFIG`:

- `judul` / `subjudul` — identitas ujian.
- `batasWaktuMenit` — `null` berarti tanpa batas waktu.
- `kkm` — ambang status Tuntas / Belum Tuntas.
- `pesanHasil` — teks keterangan hasil akhir per rentang nilai.

Untuk menambah soal 51–100, tambahkan objek baru ke array `SOAL_DATA`
(mengikuti format yang didokumentasikan di dalam berkas).

## Menjalankan Secara Lokal

Buka `index.html` langsung di peramban, atau jalankan server statis:

```bash
python -m http.server 8000
# lalu buka http://localhost:8000
Unggah ke GitHub dan Aktifkan GitHub Pages
Buat repository baru

Masuk ke https://github.com → tombol + → New repository.

Nama misalnya latihan-sas-informatika-8.

Pilih Public → Create repository.

Unggah berkas

Cara GUI: pada halaman repository klik Add file → Upload files,
seret index.html, styles.css, data-soal.js, app.js, folder assets/,
dan README.md. Klik Commit changes.

Cara Git (terminal):

bash
git init
git add .
git commit -m "Aplikasi latihan soal SAS Informatika Kelas VIII"
git branch -M main
git remote add origin https://github.com/USERNAME/latihan-sas-informatika-8.git
git push -u origin main
Aktifkan GitHub Pages

Buka Settings repository → menu Pages (kiri).

Pada Source, pilih Deploy from a branch.

Branch: main — Folder: / (root) → Save.

Tunggu 1–2 menit, lalu buka:
https://USERNAME.github.io/latihan-sas-informatika-8/

Memperbarui konten

Setiap perubahan yang di-commit ke branch main akan otomatis
diperbarui di GitHub Pages (biasanya < 1 menit).

Catatan Teknis
Seluruh path bersifat relatif (./styles.css, ./assets/...), sehingga
langsung berjalan di GitHub Pages tanpa konfigurasi tambahan.

Gambar soal: letakkan berkas di folder assets/ lalu isi gambar.src
pada objek soal. Bila berkas belum ada, aplikasi menampilkan kotak fallback
yang rapi tanpa memicu galat konsol.

Proteksi anti-salin (user-select: none, blokir klik kanan, copy, cut,
dragstart, serta Ctrl/Cmd + C, +X, +S, +U) bersifat preventif di
sisi peramban untuk penggunaan normal dan tidak menggantikan keamanan
sisi server.

Layar hasil hanya menampilkan nilai akhir, jumlah soal terjawab, dan
status. Rincian benar/salah per butir serta kunci jawaban tidak ditampilkan.

text

---

### Ringkasan yang perlu Anda ketahui

| Aspek | Status |
|---|---|
| Soal terpasang | **50 butir** (nomor asli 1–50, metadata `n` dipertahankan) |
| Kunci jawaban | Diturunkan dari isi stimulus tiap soal (dokumen sumber tidak memuat tabel kunci eksplisit) |
| Soal 51–100 | **Belum ada di dokumen sumber** — slot sudah disiapkan di `data-soal.js` beserta contoh format `complex` dan `truefalse` |
| Pengacakan | Fisher-Yates pada seluruh bank soal; stimulus, opsi, dan kunci tetap terikat pada `n` |
| Tipe soal didukung | `single`, `complex`, `truefalse` (renderer & penilai sudah siap) |
| Hasil akhir | Hanya nilai, jumlah terjawab, status — tanpa rincian benar/salah dan tanpa kunci |