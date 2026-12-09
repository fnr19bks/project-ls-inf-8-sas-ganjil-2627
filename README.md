# Latihan Soal SAS Ganjil — Informatika Kelas VIII

Aplikasi kuis web **statis** (HTML + CSS + JavaScript murni, tanpa backend)
bergaya asesmen digital **TKA Kemendikdasmen**. Siap diunggah ke **GitHub Pages**.

## Fitur

- Form identitas peserta (Nama, Kelas, No. Absen) — dapat dikonfigurasi.
- Seluruh soal dan opsi jawaban **diacak** setiap sesi (Fisher-Yates), kunci jawaban tetap akurat.
- Panel navigasi nomor soal: *belum dijawab*, *sudah dijawab*, *ragu-ragu*, *sedang dikerjakan*.
- Indikator progres pengerjaan, **tanpa batas waktu**.
- Struktur soal terpisah jelas: Header/Identitas → Stimulus → Pertanyaan → Pilihan Jawaban → Navigasi.
- Responsif penuh (HP portrait & desktop), tanpa overflow horizontal.
- Proteksi anti copy-paste sisi klien.
- Hasil akhir **ringkas saja**: identitas, jumlah terjawab, jumlah benar, skor 0–100, kategori.
  **Tidak** menampilkan kunci jawaban / pembahasan per nomor.
- Tombol **Mulai Ulang** untuk mengacak ulang dan mengerjakan kembali.

## Struktur Folder
.
├── index.html
├── css/
│ └── style.css
├── js/
│ ├── questions.js ← konfigurasi + bank soal + kunci jawaban
│ └── app.js ← logika aplikasi
└── README.md

text

Semua path aset bersifat **relatif** (`css/style.css`, `js/questions.js`, `js/app.js`),
sehingga langsung berjalan di GitHub Pages tanpa konfigurasi tambahan.

## Menjalankan Secara Lokal

1. Unduh/kloning folder proyek.
2. Buka `index.html` langsung di browser, **atau** jalankan server lokal:
   ```bash
   python -m http.server 8000
lalu akses http://localhost:8000.

Menambah / Mengubah Soal
Buka js/questions.js. Setiap butir soal adalah satu objek:

js
{
  id: 52,
  stimulus: 'teks wacana / data pendukung (opsional)',
  question: 'Pokok soal ....',
  options: ['opsi A', 'opsi B', 'opsi C', 'opsi D'],
  answer: 'B'          // kunci jawaban: 'A' | 'B' | 'C' | 'D'
}
Tambahkan objek baru di akhir array window.QUESTIONS (pisahkan dengan koma).

Jumlah soal, navigasi, progres, dan skor otomatis menyesuaikan.

answer diisi huruf opsi pada urutan asli (sebelum diacak).
Aplikasi menyimpan pemetaan opsi, sehingga pengacakan tidak merusak kunci.

Mengubah Identitas Peserta
Sunting window.QUIZ_CONFIG.fields pada js/questions.js:

js
fields: [
  { id: 'nama',    label: 'Nama Lengkap', type: 'text', required: true,  placeholder: 'Tulis nama lengkap' },
  { id: 'kelas',   label: 'Kelas',        type: 'text', required: true,  placeholder: 'Contoh: VIII A' },
  { id: 'absen',   label: 'No. Absen',    type: 'text', required: true,  placeholder: 'Contoh: 12' },
  { id: 'sekolah', label: 'Asal Sekolah', type: 'text', required: false, placeholder: 'Opsional' }
]
Mengubah Skala Nilai & Kategori
js
scaleMin: 0,
scaleMax: 100,
categories: [
  { min: 90, label: 'Sangat Baik',     desc: '...' },
  { min: 80, label: 'Baik',            desc: '...' },
  { min: 70, label: 'Cukup',           desc: '...' },
  { min: 0,  label: 'Perlu Bimbingan', desc: '...' }
]
Mengaktifkan / Menonaktifkan Pengacakan
js
shuffleQuestions: true,   // acak urutan soal
shuffleOptions: true      // acak urutan opsi A–D
Catatan Teknis Proteksi Anti Copy-Paste
Proteksi (CSS user-select: none, blokir copy/cut/contextmenu/dragstart,
serta pintasan Ctrl/Cmd + C, A, U, S, X) bersifat pencegahan pada antarmuka browser
— bukan keamanan kriptografi. Karena seluruh data soal dikirim ke sisi klien,
pengguna yang terampil tetap dapat membaca sumber halaman melalui DevTools.
Untuk keamanan sungguhan diperlukan backend/otentikasi (di luar cakupan proyek statis ini).

Deploy ke GitHub Pages
Buat repositori baru di GitHub, misalnya kuis-sas-informatika.

Unggah index.html, folder css/, folder js/, dan README.md
(jaga struktur folder tetap sama).

Masuk Settings → Pages.

Pada Source, pilih Deploy from a branch.

Pilih Branch: main dan folder / (root), lalu Save.

Tunggu 1–2 menit; situs tersedia di
https://<username>.github.io/kuis-sas-informatika/.

Lisensi
Bebas digunakan untuk keperluan pembelajaran di sekolah.

text

---

## 7. Panduan Singkat Unggah ke GitHub & Aktifkan GitHub Pages

1. **Buat repositori baru** di GitHub (mis. `kuis-sas-informatika`), set **Public**.
2. **Unggah berkas** dengan salah satu cara:
   - **Via web:** tombol *Add file → Upload files*, lalu tarik `index.html`, folder `css`, folder `js`, dan `README.md`. Commit.
   - **Via terminal:**
     ```bash
     git init
     git add .
     git commit -m "Aplikasi kuis SAS Informatika VIII"
     git branch -M main
     git remote add origin https://github.com/USERNAME/kuis-sas-informatika.git
     git push -u origin main
Buka Settings → Pages.

Bagian Build and deployment → Source: pilih Deploy from a branch.

Branch: main, Folder: / (root) → Save.

Tunggu ±1–2 menit, lalu buka https://USERNAME.github.io/kuis-sas-informatika/.

Selesai — aplikasi langsung berjalan karena semua path bersifat relatif.

Ringkasan Catatan Teknis
Aspek	Implementasi
Pengacakan soal	Fisher-Yates pada array indeks (state.order)
Pengacakan opsi	state.maps[pos] menyimpan urutan indeks opsi asli → kunci tetap akurat
Skor	round(benar/total × (max−min)) + min, default 0–100
Hasil	Hanya ringkasan: identitas, terjawab, benar, skor, kategori — tanpa kunci/pembahasan
Proteksi	user-select:none + blokir copy/cut/contextmenu/dragstart + pintasan Ctrl/Cmd+C/A/U/S/X, Shift+Ctrl+I/J/C/K, F12
Responsif	Mobile-first; panel navigasi menjadi drawer + FAB di layar < 960 px
Dependensi	Nol (tanpa CDN, tanpa framework, tanpa aset eksternal)
Dua koreksi salah-ketik OCR pada dokumen sumber yang saya rapikan: opsi B soal 20 (Ganiil → Ganjil) dan opsi D soal 32 (skingatan → singkatan).
