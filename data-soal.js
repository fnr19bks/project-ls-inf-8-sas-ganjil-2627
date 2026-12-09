/* ==========================================================================
   BANK SOAL — LATIHAN SAS INFORMATIKA KELAS VIII
   SMPN 19 KOTA BEKASI — TAHUN AJARAN 2026/2027
   --------------------------------------------------------------------------
   SUMBER DATA: LATIHAN_SOAL_SAS_INF_8_GANJIL_2627.docx
   Dokumen sumber memuat 50 butir soal (Bagian I, nomor 1-50) beserta teks
   lengkapnya. Bagian II (nomor 51-100) pada dokumen hanya berisi pengantar
   tanpa butir soal, sehingga tidak dapat dimasukkan tanpa mengarang soal.

   STRUKTUR TIAP OBJEK SOAL
   --------------------------------------------------------------------------
   n          : nomor asli soal pada dokumen (WAJIB, jangan diubah)
   tipe       : "single" | "complex" | "truefalse"
   stimulus   : (opsional) teks wacana/konteks, string
   tabel      : (opsional) { judul, head:[...], rows:[[...],[...]] }
   gambar     : (opsional) { src:"./assets/NAMA.png", alt:"deskripsi" }
   pertanyaan : teks pokok soal
   opsi       : khusus "single"/"complex" -> [{ k:"A", t:"teks" }, ...]
   pernyataan : khusus "truefalse" -> ["pernyataan 1", "pernyataan 2", ...]
   kunci      : "single"   -> "B"
                "complex"  -> ["A","C"]
                "truefalse"-> ["B","S","B","S"]  (urutan pernyataan dijaga)

   MENAMBAH SOAL 51-100
   --------------------------------------------------------------------------
   Cukup tambahkan objek baru ke dalam array SOAL_DATA di bawah. Tidak ada
   perubahan kode lain yang diperlukan. Untuk soal bergambar, letakkan berkas
   di folder ./assets/ dan isi properti gambar.src dengan path relatif.
   ========================================================================== */

window.QUIZ_CONFIG = {
  judul: "Latihan Soal SAS Informatika Kelas VIII",
  subjudul: "SMPN 19 Kota Bekasi — Tahun Ajaran 2026/2027",

  /* Batas waktu dalam menit. null = tanpa batas waktu. */
  batasWaktuMenit: null,

  /* KKM untuk menentukan status Tuntas / Belum Tuntas. Sesuaikan kebijakan. */
  kkm: 75,

  /* [KUSTOMISASI] Keterangan hasil akhir berdasarkan perolehan nilai. */
  pesanHasil: [
    {
      min: 90,
      judul: "Sangat Baik",
      pesan: "Penguasaan materi Informatika kamu sangat baik. Pertahankan konsistensi belajar dan terus asah kemampuan berpikir komputasionalmu."
    },
    {
      min: 75,
      judul: "Baik",
      pesan: "Kamu sudah menguasai sebagian besar materi. Tinjau kembali bagian yang masih dirasa sulit agar hasilnya semakin optimal."
    },
    {
      min: 60,
      judul: "Cukup",
      pesan: "Pemahamanmu sudah cukup, namun masih perlu latihan tambahan pada materi dekomposisi, algoritma, dan pengolahan data."
    },
    {
      min: 0,
      judul: "Perlu Belajar Lagi",
      pesan: "Jangan berkecil hati. Pelajari kembali ringkasan materi berpikir komputasional, flowchart, dan spreadsheet, lalu ulangi latihan ini."
    }
  ],

  pesanStatusTuntas: "Tuntas",
  pesanStatusBelumTuntas: "Belum Tuntas"
};

window.SOAL_DATA = [

  /* ===================== NOMOR 1 ===================== */
  {
    n: 1,
    tipe: "single",
    pertanyaan: "Dalam LKPD, dekomposisi dijelaskan sebagai salah satu keterampilan berpikir komputasional. Istilah dekomposisi paling tepat merujuk pada kegiatan ....",
    opsi: [
      { k: "A", t: "menyusun instruksi tanpa urutan tertentu" },
      { k: "B", t: "memecah masalah besar menjadi bagian-bagian kecil yang lebih mudah ditangani" },
      { k: "C", t: "mencari kesamaan pada beberapa masalah" },
      { k: "D", t: "mengabaikan semua informasi yang dianggap tidak penting" }
    ],
    kunci: "B"
  },

  /* ===================== NOMOR 2 ===================== */
  {
    n: 2,
    tipe: "single",
    pertanyaan: "Empat hari jadwal pelajaran memuat beberapa mata pelajaran yang muncul berulang pada hari berbeda. Keterampilan untuk menemukan kesamaan atau kejadian yang berulang pada data disebut ....",
    opsi: [
      { k: "A", t: "pengenalan pola (pattern recognition)" },
      { k: "B", t: "dekomposisi" },
      { k: "C", t: "debugging" },
      { k: "D", t: "abstraksi" }
    ],
    kunci: "A"
  },

  /* ===================== NOMOR 3 ===================== */
  {
    n: 3,
    tipe: "single",
    pertanyaan: "Saat menentukan rute tercepat, seseorang cukup memperhatikan waktu tempuh dan tidak perlu mencatat nama penumpang. Tindakan tersebut merupakan contoh ....",
    opsi: [
      { k: "A", t: "dekomposisi" },
      { k: "B", t: "pengenalan pola" },
      { k: "C", t: "sequence" },
      { k: "D", t: "abstraksi" }
    ],
    kunci: "D"
  },

  /* ===================== NOMOR 4 ===================== */
  {
    n: 4,
    tipe: "single",
    pertanyaan: "Pada LKPD, algoritma dikaitkan dengan penyusunan langkah-langkah penyelesaian secara berurutan. Algoritma adalah ....",
    opsi: [
      { k: "A", t: "urutan langkah yang logis dan terstruktur untuk menyelesaikan masalah" },
      { k: "B", t: "gambar yang hanya berisi simbol tanpa hubungan" },
      { k: "C", t: "kumpulan data yang belum diolah" },
      { k: "D", t: "daftar istilah komputer yang harus dihafalkan" }
    ],
    kunci: "A"
  },

  /* ===================== NOMOR 5 ===================== */
  {
    n: 5,
    tipe: "single",
    pertanyaan: "LKPD membedakan data terstruktur yang tersusun dalam baris dan kolom dari data tidak terstruktur seperti foto atau rekaman suara. Contoh data terstruktur adalah ....",
    opsi: [
      { k: "A", t: "video kegiatan perpisahan" },
      { k: "B", t: "foto kegiatan kelas" },
      { k: "C", t: "daftar kehadiran siswa dalam tabel berisi kode siswa, hari, dan status" },
      { k: "D", t: "rekaman suara wawancara" }
    ],
    kunci: "C"
  },

  /* ===================== NOMOR 6 ===================== */
  {
    n: 6,
    tipe: "single",
    pertanyaan: "Dalam rancangan peminjaman buku, program perlu menguji kondisi \u201cApakah buku tersedia?\u201d sebelum menentukan langkah berikutnya. Simbol flowchart yang tepat untuk menyatakan pertanyaan atau percabangan kondisi tersebut adalah ....",
    opsi: [
      { k: "A", t: "jajar genjang (input/output)" },
      { k: "B", t: "belah ketupat (decision)" },
      { k: "C", t: "persegi panjang (process)" },
      { k: "D", t: "oval (terminator)" }
    ],
    kunci: "B"
  },

  /* ===================== NOMOR 7 ===================== */
  {
    n: 7,
    tipe: "single",
    pertanyaan: "Program peminjaman buku menerima kartu anggota sebagai input, memeriksa status kartu sebagai process, lalu menampilkan hasil peminjaman. Dalam urutan tersebut, bagian output berfungsi untuk ....",
    opsi: [
      { k: "A", t: "menerima data awal dari pengguna" },
      { k: "B", t: "menyampaikan hasil yang diperoleh setelah data diproses" },
      { k: "C", t: "menentukan bentuk simbol diagram alir" },
      { k: "D", t: "menghitung atau memeriksa data" }
    ],
    kunci: "B"
  },

  /* ===================== NOMOR 8 ===================== */
  {
    n: 8,
    tipe: "single",
    pertanyaan: "Sebuah pseudocode dapat ditulis dengan aturan penulisan yang benar, tetapi menghasilkan keputusan yang keliru karena kondisi IF terbalik. Kesalahan seperti itu disebut ....",
    opsi: [
      { k: "A", t: "kesalahan perangkat keras" },
      { k: "B", t: "syntax error" },
      { k: "C", t: "logical error" },
      { k: "D", t: "kesalahan input pengguna" }
    ],
    kunci: "C"
  },

  /* ===================== NOMOR 9 ===================== */
  {
    n: 9,
    tipe: "single",
    pertanyaan: "Pada spreadsheet, huruf A, B, C, dan D menandai kolom, sedangkan angka 1, 2, 3, dan seterusnya menandai baris. Yang dimaksud dengan sel (cell) adalah ....",
    opsi: [
      { k: "A", t: "satu lembar kerja yang memuat banyak tabel" },
      { k: "B", t: "seluruh bagian mendatar pada lembar kerja" },
      { k: "C", t: "seluruh bagian tegak pada lembar kerja" },
      { k: "D", t: "pertemuan antara satu baris dan satu kolom" }
    ],
    kunci: "D"
  },

  /* ===================== NOMOR 10 ===================== */
  {
    n: 10,
    tipe: "single",
    pertanyaan: "Dalam satu kolom status kehadiran ditemukan penulisan \u201cHadir\u201d, \u201chadir\u201d, dan \u201cH\u201d untuk makna yang sama. Perbaikan yang paling sesuai dengan prinsip konsistensi adalah ....",
    opsi: [
      { k: "A", t: "mengganti seluruh status menjadi angka acak" },
      { k: "B", t: "membiarkan semua variasi agar terlihat beragam" },
      { k: "C", t: "menggunakan satu penulisan baku yang sama, misalnya \u201cHadir\u201d, pada seluruh data sejenis" },
      { k: "D", t: "menghapus semua baris yang berisi status" }
    ],
    kunci: "C"
  },

  /* ===================== NOMOR 11 ===================== */
  {
    n: 11,
    tipe: "single",
    pertanyaan: "Ruang tidur seorang siswa berantakan. Ada buku, pakaian, mainan, sampah, serta lantai dan meja yang perlu dibersihkan. Tindakan yang paling menunjukkan penerapan dekomposisi adalah ....",
    opsi: [
      { k: "A", t: "memisahkan pekerjaan menjadi mengelompokkan barang, merapikan tiap kategori, membuang sampah, dan membersihkan permukaan" },
      { k: "B", t: "mengganti warna lampu kamar sebelum merapikan" },
      { k: "C", t: "langsung membersihkan semua bagian tanpa menentukan pekerjaan" },
      { k: "D", t: "memilih satu barang yang paling disukai lalu berhenti" }
    ],
    kunci: "A"
  },

  /* ===================== NOMOR 12 ===================== */
  {
    n: 12,
    tipe: "single",
    pertanyaan: "Kelompok VIII akan membuat presentasi. Tugasnya meliputi mencari informasi, menyusun slide, membuat ilustrasi, dan menyampaikan presentasi. Langkah awal yang paling tepat untuk menerapkan dekomposisi adalah ....",
    opsi: [
      { k: "A", t: "menggabungkan semua hasil sebelum ada anggota yang bekerja" },
      { k: "B", t: "menghapus tugas ilustrasi agar pekerjaan tampak selesai" },
      { k: "C", t: "membagi proyek menjadi tugas-tugas tersebut dan menetapkan tanggung jawab setiap anggota" },
      { k: "D", t: "meminta satu siswa mengerjakan seluruh bagian" }
    ],
    kunci: "C"
  },

  /* ===================== NOMOR 13 ===================== */
  {
    n: 13,
    tipe: "single",
    stimulus: "Perhatikan jadwal pelajaran empat hari berikut.",
    tabel: {
      judul: "Jadwal Pelajaran",
      head: ["Hari", "Jam ke-1", "Jam ke-2", "Jam ke-3"],
      rows: [
        ["Senin", "Matematika", "Matematika", "IPAS"],
        ["Selasa", "Bahasa Indonesia", "IPA", "IPA"],
        ["Rabu", "Matematika", "Matematika", "Bahasa Inggris"],
        ["Kamis", "Bahasa Indonesia", "IPA", "IPA"]
      ]
    },
    pertanyaan: "Pola yang tampak pada hari Senin dan Rabu adalah ....",
    opsi: [
      { k: "A", t: "IPAS selalu menjadi pelajaran pertama" },
      { k: "B", t: "IPA selalu menjadi pelajaran terakhir pada semua hari" },
      { k: "C", t: "Matematika muncul dua kali berturut-turut pada jam pertama dan kedua" },
      { k: "D", t: "Bahasa Indonesia selalu diikuti Matematika" }
    ],
    kunci: "C"
  },

  /* ===================== NOMOR 14 ===================== */
  {
    n: 14,
    tipe: "single",
    pertanyaan: "Empat rute sekolah memiliki waktu tempuh: A = 15 menit, B = 20 menit, C = 18 menit, dan D = 22 menit. Jika tujuan perjalanan adalah tiba paling cepat, rute yang dipilih adalah ....",
    opsi: [
      { k: "A", t: "Rute B" },
      { k: "B", t: "Rute A" },
      { k: "C", t: "Rute D" },
      { k: "D", t: "Rute C" }
    ],
    kunci: "B"
  },

  /* ===================== NOMOR 15 ===================== */
  {
    n: 15,
    tipe: "single",
    pertanyaan: "Catatan pembelian: Andi membeli Bakso dan Es Teh; Budi membeli Bakso dan Es Teh; Citra membeli Somay dan Jus; Dinda membeli Bakso dan Es Teh. Kombinasi makanan dan minuman yang paling sering muncul adalah ....",
    opsi: [
      { k: "A", t: "Bakso dan Es Teh" },
      { k: "B", t: "Bakso dan Jus" },
      { k: "C", t: "Somay dan Es Teh" },
      { k: "D", t: "Somay dan Jus" }
    ],
    kunci: "A"
  },

  /* ===================== NOMOR 16 ===================== */
  {
    n: 16,
    tipe: "single",
    pertanyaan: "Tabel rute memuat nama rute, titik berhenti, waktu tempuh, nama penumpang, dan jumlah penumpang. Tujuan analisis adalah memilih rute tercepat. Informasi utama yang harus digunakan untuk menentukan rute tercepat adalah ....",
    opsi: [
      { k: "A", t: "warna kendaraan yang digunakan" },
      { k: "B", t: "nama penumpang pada setiap rute" },
      { k: "C", t: "waktu tempuh setiap rute" },
      { k: "D", t: "jumlah penumpang tanpa melihat waktu" }
    ],
    kunci: "C"
  },

  /* ===================== NOMOR 17 ===================== */
  {
    n: 17,
    tipe: "single",
    pertanyaan: "Tabel spreadsheet memiliki judul kolom A = Kode Siswa, B = Hari, C = Status Hadir, D = Jam Belajar Mandiri. Siswa 03 pada hari Senin berada pada baris 4 dan nilai menit ada di kolom D. Alamat sel untuk nilai Jam Belajar Mandiri milik Siswa 03 pada hari Senin adalah ....",
    opsi: [
      { k: "A", t: "D4" },
      { k: "B", t: "D3" },
      { k: "C", t: "B4" },
      { k: "D", t: "C4" }
    ],
    kunci: "A"
  },

  /* ===================== NOMOR 18 ===================== */
  {
    n: 18,
    tipe: "single",
    pertanyaan: "Pada tabel kehadiran, kolom C adalah Status Hadir. Baris 6 merupakan data Siswa 02 pada hari Selasa. Isi sel C6 tertulis \u201cHadir\u201d. Informasi yang tersimpan pada sel C6 adalah ....",
    opsi: [
      { k: "A", t: "Hadir" },
      { k: "B", t: "Selasa" },
      { k: "C", t: "Tidak Hadir" },
      { k: "D", t: "20 menit" }
    ],
    kunci: "A"
  },

  /* ===================== NOMOR 19 ===================== */
  {
    n: 19,
    tipe: "single",
    pertanyaan: "Rumus IMT pada LKPD adalah berat badan (kg) dibagi kuadrat tinggi badan (m). Seorang siswa memiliki berat 50 kg dan tinggi 1,60 m. Nilai IMT siswa tersebut, dibulatkan dua angka di belakang koma adalah ....",
    opsi: [
      { k: "A", t: "18,50" },
      { k: "B", t: "31,25" },
      { k: "C", t: "19,53" },
      { k: "D", t: "20,00" }
    ],
    kunci: "C"
  },

  /* ===================== NOMOR 20 ===================== */
  {
    n: 20,
    tipe: "single",
    pertanyaan: "Sebuah pseudocode memeriksa sisa pembagian bilangan dengan 2. Jika sisa 0, program menampilkan \u201cGenap\u201d; jika tidak, menampilkan \u201cGanjil\u201d. Nilai input adalah 27. Keluaran program adalah ....",
    opsi: [
      { k: "A", t: "Program berhenti tanpa keluaran" },
      { k: "B", t: "Ganjil" },
      { k: "C", t: "Genap" },
      { k: "D", t: "Tidak dapat ditentukan" }
    ],
    kunci: "B"
  },

  /* ===================== NOMOR 21 ===================== */
  {
    n: 21,
    tipe: "single",
    pertanyaan: "Guru menetapkan bobot UTS 40% dan UAS 60%. Pseudocode menghitung nilai akhir = UTS \u00d7 0,4 + UAS \u00d7 0,6. Nilai UTS = 80 dan UAS = 90. Nilai akhir yang dihasilkan adalah ....",
    opsi: [
      { k: "A", t: "68" },
      { k: "B", t: "84" },
      { k: "C", t: "90" },
      { k: "D", t: "86" }
    ],
    kunci: "D"
  },

  /* ===================== NOMOR 22 ===================== */
  {
    n: 22,
    tipe: "single",
    pertanyaan: "Dalam flowchart, langkah \u201cMurid memasukkan kartu anggota\u201d merupakan kegiatan memasukkan data ke sistem. Simbol yang tepat untuk langkah tersebut adalah ....",
    opsi: [
      { k: "A", t: "belah ketupat" },
      { k: "B", t: "persegi panjang" },
      { k: "C", t: "jajar genjang" },
      { k: "D", t: "oval" }
    ],
    kunci: "C"
  },

  /* ===================== NOMOR 23 ===================== */
  {
    n: 23,
    tipe: "single",
    pertanyaan: "Dalam dataset, nilai jam belajar ditulis \u201c30 menit\u201d pada satu sel, sedangkan satuan menit sudah tercantum pada judul kolom. Baris lain menggunakan angka saja. Perbaikan paling konsisten untuk sel tersebut adalah ....",
    opsi: [
      { k: "A", t: "menambahkan kata \u201cmenit\u201d pada semua judul kolom dan isi sel" },
      { k: "B", t: "mengubah isi sel menjadi angka 30 saja" },
      { k: "C", t: "mengubah semua angka menjadi teks panjang" },
      { k: "D", t: "menghapus satu baris data" }
    ],
    kunci: "B"
  },

  /* ===================== NOMOR 24 ===================== */
  {
    n: 24,
    tipe: "single",
    pertanyaan: "Sebuah algoritma yang baik harus memiliki langkah terbatas dan berhenti setelah tujuan tercapai. Contoh penerapan sifat finite adalah ....",
    opsi: [
      { k: "A", t: "instruksi mengulang langkah yang sama selamanya tanpa kondisi berhenti" },
      { k: "B", t: "prosedur memeriksa kelengkapan berkas lalu mengakhiri proses setelah keputusan diberikan" },
      { k: "C", t: "mengulang proses tanpa memperbarui atau memeriksa hasil" },
      { k: "D", t: "perintah menunggu tanpa batas meskipun data sudah tersedia" }
    ],
    kunci: "B"
  },

  /* ===================== NOMOR 25 ===================== */
  {
    n: 25,
    tipe: "single",
    pertanyaan: "Data BOSS: Rute A = 12 murid, Rute B = 8 murid, Rute C = 10 murid, dan Rute D = 5 murid. Rute yang paling banyak diminati murid adalah ....",
    opsi: [
      { k: "A", t: "Rute D" },
      { k: "B", t: "Rute A" },
      { k: "C", t: "Rute C" },
      { k: "D", t: "Rute B" }
    ],
    kunci: "B"
  },

  /* ===================== NOMOR 26 ===================== */
  {
    n: 26,
    tipe: "single",
    pertanyaan: "Rute A: Rumah\u2013Pasar\u2013Sekolah. Rute B: Rumah\u2013Masjid\u2013Pasar\u2013Sekolah. Rute C: Rumah\u2013Taman\u2013Pasar\u2013Sekolah. Rute D: Rumah\u2013Pasar\u2013Taman\u2013Sekolah. Simpulan pola umum yang paling kuat dari keempat rute tersebut adalah ....",
    opsi: [
      { k: "A", t: "Semua rute memiliki waktu tempuh yang sama" },
      { k: "B", t: "Masjid merupakan titik yang dilalui seluruh rute" },
      { k: "C", t: "Taman merupakan titik yang dilalui seluruh rute" },
      { k: "D", t: "Pasar merupakan titik yang dilalui seluruh rute" }
    ],
    kunci: "D"
  },

  /* ===================== NOMOR 27 ===================== */
  {
    n: 27,
    tipe: "single",
    pertanyaan: "Dataset 1 menunjukkan bahwa pada hari Senin Siswa 02 berstatus Tidak Hadir. Dataset 2 mencatat mata pelajaran yang dipelajari Siswa 02 adalah IPA. Kedua tabel dihubungkan melalui Kode Siswa. Informasi yang benar berdasarkan penggabungan kedua dataset tersebut adalah ....",
    opsi: [
      { k: "A", t: "Siswa 01 tidak hadir pada Senin dan mempelajari Matematika" },
      { k: "B", t: "Siswa 02 tidak hadir pada Senin dan mata pelajaran yang tercatat dipelajarinya adalah IPA" },
      { k: "C", t: "Siswa 02 tidak hadir pada Selasa dan mempelajari IPA" },
      { k: "D", t: "Siswa 03 tidak hadir pada Senin dan mempelajari Bahasa Inggris" }
    ],
    kunci: "B"
  },

  /* ===================== NOMOR 28 ===================== */
  {
    n: 28,
    tipe: "single",
    pertanyaan: "Proyek kelompok memerlukan pembagian tugas, penetapan tenggat, pengerjaan bagian secara paralel, penggabungan hasil, dan peninjauan bersama. Dua kegiatan yang perlu diselesaikan sebelum anggota mulai mengerjakan bagiannya secara paralel adalah ....",
    opsi: [
      { k: "A", t: "membagi tanggung jawab setiap anggota dan menentukan tenggat tiap bagian" },
      { k: "B", t: "menggabungkan semua hasil dan melakukan peninjauan akhir" },
      { k: "C", t: "meninjau hasil akhir lalu menentukan tugas" },
      { k: "D", t: "mengumpulkan hasil akhir sebelum pembagian tugas" }
    ],
    kunci: "A"
  },

  /* ===================== NOMOR 29 ===================== */
  {
    n: 29,
    tipe: "single",
    stimulus: "Perhatikan pseudocode berikut.\n\nJIKA buku tersedia MAKA\n    tampilkan \u201cBuku sedang dipinjam, coba judul lain\u201d\nJIKA TIDAK\n    catat data peminjaman",
    pertanyaan: "Kesalahan logika utama pada pseudocode tersebut adalah ....",
    opsi: [
      { k: "A", t: "baris MULAI harus dihapus" },
      { k: "B", t: "variabel judul buku harus diganti menjadi angka" },
      { k: "C", t: "simbol output harus berbentuk belah ketupat" },
      { k: "D", t: "aksi untuk kondisi buku tersedia dan tidak tersedia tertukar" }
    ],
    kunci: "D"
  },

  /* ===================== NOMOR 30 ===================== */
  {
    n: 30,
    tipe: "single",
    pertanyaan: "Seorang siswa membuat legenda flowchart: (1) oval = Mulai/Selesai; (2) persegi panjang = proses; (3) jajar genjang = input/output; (4) belah ketupat = keputusan; (5) panah = alur. Pasangan yang tidak sesuai dengan fungsi simbol flowchart adalah ....",
    opsi: [
      { k: "A", t: "jajar genjang digunakan untuk menerima masukan" },
      { k: "B", t: "oval digunakan untuk menandai awal dan akhir" },
      { k: "C", t: "belah ketupat digunakan untuk menampilkan hasil keluaran" },
      { k: "D", t: "persegi panjang digunakan untuk tindakan pemrosesan" }
    ],
    kunci: "C"
  },

  /* ===================== NOMOR 31 ===================== */
  {
    n: 31,
    tipe: "single",
    stimulus: "Perhatikan potongan pseudocode berikut.\n\nnilai_akhir = nilai_uts \u00d7 0,4 + nilai_uas \u00d7 0,4",
    pertanyaan: "Guru menyatakan bahwa seluruh komponen nilai harus mewakili 100% nilai akhir. Masalah logika pada formula tersebut adalah ....",
    opsi: [
      { k: "A", t: "bobot UTS lebih besar daripada bobot UAS" },
      { k: "B", t: "formula menghasilkan nilai yang selalu lebih dari 100" },
      { k: "C", t: "nilai akhir tidak boleh dihitung dengan perkalian" },
      { k: "D", t: "jumlah bobot hanya 0,8 atau 80%, sehingga masih ada 20% yang belum terwakili" }
    ],
    kunci: "D"
  },

  /* ===================== NOMOR 32 ===================== */
  {
    n: 32,
    tipe: "single",
    pertanyaan: "Dalam dataset kehadiran ditemukan: \u201cSenin\u201d dan \u201csenin\u201d; status \u201cHadir\u201d, \u201chadir\u201d, dan \u201cH\u201d; jam belajar \u201c30 menit\u201d sedangkan judul kolom sudah mencantumkan satuan menit; serta satu status kosong. Analisis yang paling tepat terhadap dataset tersebut adalah ....",
    opsi: [
      { k: "A", t: "seluruh data tidak terstruktur sehingga harus dibuang" },
      { k: "B", t: "hanya ada kesalahan pada nama kolom" },
      { k: "C", t: "data sudah konsisten karena semua nilai masih dapat dibaca manusia" },
      { k: "D", t: "terdapat inkonsistensi kapitalisasi, singkatan status, format angka, dan data kosong yang perlu ditangani" }
    ],
    kunci: "D"
  },

  /* ===================== NOMOR 33 ===================== */
  {
    n: 33,
    tipe: "single",
    pertanyaan: "Program menerima kartu anggota, memeriksa status kartu, lalu menampilkan apakah peminjaman dapat dilakukan. Dalam rancangan, langkah menampilkan hasil ditempatkan sebelum pemeriksaan status kartu. Mengapa urutan tersebut tidak tepat?",
    opsi: [
      { k: "A", t: "hasil ditampilkan sebelum informasi diproses sehingga keluaran belum didasarkan pada pemeriksaan" },
      { k: "B", t: "program tidak membutuhkan langkah akhir" },
      { k: "C", t: "input harus selalu dilakukan setelah output" },
      { k: "D", t: "pemeriksaan status kartu merupakan simbol terminator" }
    ],
    kunci: "A"
  },

  /* ===================== NOMOR 34 ===================== */
  {
    n: 34,
    tipe: "single",
    pertanyaan: "Tabel rute berisi titik berhenti, waktu tempuh, jumlah penumpang, dan nama penumpang. Tujuan pertama adalah mencari rute tercepat; tujuan kedua adalah mencari rute yang paling diminati. Pasangan atribut yang tepat untuk kedua tujuan tersebut secara berurutan adalah ....",
    opsi: [
      { k: "A", t: "nama penumpang : titik berhenti" },
      { k: "B", t: "titik berhenti : nama penumpang" },
      { k: "C", t: "jumlah penumpang : waktu tempuh" },
      { k: "D", t: "waktu tempuh : jumlah penumpang" }
    ],
    kunci: "D"
  },

  /* ===================== NOMOR 35 ===================== */
  {
    n: 35,
    tipe: "single",
    pertanyaan: "Petugas perpustakaan harus memeriksa ketersediaan buku. Jika tersedia, data peminjaman dicatat dan buku diserahkan. Jika tidak tersedia, siswa diminta memilih judul lain. Urutan logika yang tepat adalah ....",
    opsi: [
      { k: "A", t: "Mulai \u2192 masukan permintaan buku \u2192 keputusan ketersediaan \u2192 proses sesuai cabang \u2192 keluaran \u2192 selesai" },
      { k: "B", t: "Mulai \u2192 keluaran buku dipinjam \u2192 keputusan ketersediaan \u2192 input \u2192 selesai" },
      { k: "C", t: "Keputusan \u2192 mulai \u2192 proses \u2192 input \u2192 selesai" },
      { k: "D", t: "Mulai \u2192 proses mencatat \u2192 selesai \u2192 keputusan \u2192 keluaran" }
    ],
    kunci: "A"
  },

  /* ===================== NOMOR 36 ===================== */
  {
    n: 36,
    tipe: "single",
    pertanyaan: "Seorang siswa memiliki pelajaran tetap, kegiatan ekstrakurikuler, dan dua mata pelajaran yang dirasa sulit. Ia ingin membuat jadwal belajar mingguan yang realistis. Strategi yang paling tepat untuk menyusun jadwal tersebut adalah ....",
    opsi: [
      { k: "A", t: "menentukan jam belajar secara acak tanpa melihat kegiatan tetap" },
      { k: "B", t: "mencatat waktu kosong dan kegiatan tetap, memprioritaskan pelajaran sulit, membagi sesi belajar, lalu meninjau jadwal" },
      { k: "C", t: "menunda semua penjadwalan sampai seluruh tugas selesai" },
      { k: "D", t: "mengisi seluruh waktu kosong dengan satu mata pelajaran saja" }
    ],
    kunci: "B"
  },

  /* ===================== NOMOR 37 ===================== */
  {
    n: 37,
    tipe: "single",
    pertanyaan: "Panitia ingin membuat checklist barang yang wajib dibawa siswa untuk piknik. Data awal berisi nama siswa, warna tas, barang yang dibawa, dan waktu keberangkatan. Untuk tujuan checklist barang bawaan, informasi yang paling relevan adalah ....",
    opsi: [
      { k: "A", t: "nama guru dan nomor kendaraan tanpa daftar barang" },
      { k: "B", t: "warna tas dan nama siswa saja" },
      { k: "C", t: "waktu keberangkatan dan warna tas" },
      { k: "D", t: "jenis barang yang wajib dibawa dan status apakah barang sudah dimasukkan ke tas" }
    ],
    kunci: "D"
  },

  /* ===================== NOMOR 38 ===================== */
  {
    n: 38,
    tipe: "single",
    pertanyaan: "Rute A membutuhkan 15 menit dan membawa 12 murid; Rute B 20 menit dan 8 murid; Rute C 18 menit dan 10 murid; Rute D 22 menit dan 5 murid. Jika sekolah memprioritaskan waktu tercepat, tetapi juga ingin mengetahui rute yang paling diminati untuk perencanaan armada, evaluasi yang tepat adalah ....",
    opsi: [
      { k: "A", t: "Rute D terbaik karena waktu tempuhnya paling lama" },
      { k: "B", t: "Rute C paling cepat karena membawa 10 murid" },
      { k: "C", t: "Rute B paling diminati karena melalui lebih banyak titik" },
      { k: "D", t: "Rute A paling cepat dan juga memiliki jumlah penumpang tertinggi pada data tersebut" }
    ],
    kunci: "D"
  },

  /* ===================== NOMOR 39 ===================== */
  {
    n: 39,
    tipe: "single",
    pertanyaan: "Dalam catatan empat pembeli, tiga membeli Bakso dan Es Teh, sedangkan satu membeli Somay dan Jus. Penjaga kantin harus menentukan menu yang perlu disiapkan lebih banyak berdasarkan data tersebut. Keputusan yang paling didukung oleh data adalah ....",
    opsi: [
      { k: "A", t: "menyiapkan semua menu dalam jumlah sama tanpa mempertimbangkan data" },
      { k: "B", t: "menyiapkan Bakso dan Es Teh lebih banyak, sambil tetap memantau pola pembelian berikutnya" },
      { k: "C", t: "menambah stok menu yang belum pernah dibeli" },
      { k: "D", t: "menghapus menu Somay dan Jus secara permanen" }
    ],
    kunci: "B"
  },

  /* ===================== NOMOR 40 ===================== */
  {
    n: 40,
    tipe: "single",
    pertanyaan: "Flowchart peminjaman buku harus menerima kartu anggota, memeriksa status kartu, memeriksa ketersediaan buku, mencatat peminjaman, dan menampilkan hasil. Rancangan yang paling tepat adalah ....",
    opsi: [
      { k: "A", t: "menghilangkan panah karena posisi simbol sudah berurutan" },
      { k: "B", t: "menggunakan oval untuk semua langkah agar diagram seragam" },
      { k: "C", t: "menggunakan belah ketupat untuk setiap proses mencatat data" },
      { k: "D", t: "menggunakan jajar genjang untuk input/output, persegi panjang untuk proses, belah ketupat untuk keputusan, dan panah untuk menunjukkan alur" }
    ],
    kunci: "D"
  },

  /* ===================== NOMOR 41 ===================== */
  {
    n: 41,
    tipe: "single",
    pertanyaan: "Pseudocode menampilkan pesan \u201cBuku tidak tersedia\u201d ketika kondisi buku tersedia bernilai benar. Ketika kondisi salah, pseudocode justru mencatat peminjaman. Perbaikan yang paling tepat adalah ....",
    opsi: [
      { k: "A", t: "mengganti semua kata tersedia menjadi tidak tersedia tanpa memeriksa aksi" },
      { k: "B", t: "memindahkan SELESAI ke awal program" },
      { k: "C", t: "menempatkan pencatatan peminjaman pada cabang kondisi tersedia dan pesan alternatif pada cabang tidak tersedia" },
      { k: "D", t: "menghapus seluruh percabangan IF" }
    ],
    kunci: "C"
  },

  /* ===================== NOMOR 42 ===================== */
  {
    n: 42,
    tipe: "single",
    pertanyaan: "Sebuah sel status kehadiran kosong. Data itu akan dipakai untuk membuat laporan resmi, tetapi tidak ada keterangan lain pada tabel yang memastikan status siswa. Tindakan paling bertanggung jawab sebelum mengolah data adalah ....",
    opsi: [
      { k: "A", t: "menghapus seluruh data siswa tersebut tanpa pemeriksaan" },
      { k: "B", t: "langsung mengisi \u201cHadir\u201d karena sebagian besar siswa hadir" },
      { k: "C", t: "memeriksa sumber atau catatan kehadiran asli, lalu mengisi nilai berdasarkan bukti yang terverifikasi" },
      { k: "D", t: "mengisi \u201cTidak Hadir\u201d agar semua sel terisi" }
    ],
    kunci: "C"
  },

  /* ===================== NOMOR 43 ===================== */
  {
    n: 43,
    tipe: "single",
    pertanyaan: "Guru ingin merekap data kehadiran dan menit belajar mandiri. Setiap baris mewakili satu siswa pada satu hari; kolom memuat Kode Siswa, Hari, Status Hadir, dan Jam Belajar Mandiri (menit). Rancangan yang paling sesuai dengan prinsip data terstruktur adalah ....",
    opsi: [
      { k: "A", t: "satu nilai per sel, nama hari dan status ditulis konsisten, menit disimpan sebagai angka, dan nilai kosong ditelusuri" },
      { k: "B", t: "menggabungkan nama, hari, status, dan menit ke dalam satu sel" },
      { k: "C", t: "mengisi sel kosong dengan angka nol tanpa memastikan maknanya" },
      { k: "D", t: "menulis status dengan singkatan berbeda pada setiap baris" }
    ],
    kunci: "A"
  },

  /* ===================== NOMOR 44 ===================== */
  {
    n: 44,
    tipe: "single",
    pertanyaan: "Aturan pada LKPD: IMT kurang dari 18,5 = Kurus; IMT 18,5 sampai 25 = Normal; IMT lebih dari 25 = Gemuk. Urutan pemeriksaan kondisi yang paling tepat agar nilai batas 18,5 dan 25 tidak salah kategori adalah ....",
    opsi: [
      { k: "A", t: "jika IMT < 18,5 maka Kurus; jika tidak dan IMT \u2264 25 maka Normal; selain itu Gemuk" },
      { k: "B", t: "jika IMT \u2264 18,5 maka Kurus; jika IMT \u2265 25 maka Normal" },
      { k: "C", t: "jika IMT > 25 maka Kurus; selain itu Gemuk" },
      { k: "D", t: "jika IMT < 25 maka Gemuk; selain itu Normal" }
    ],
    kunci: "A"
  },

  /* ===================== NOMOR 45 ===================== */
  {
    n: 45,
    tipe: "single",
    pertanyaan: "Peminjaman buku memerlukan pemeriksaan status kartu dan ketersediaan buku. Jika kartu tidak aktif, siswa diminta memperpanjang kartu. Jika buku tidak tersedia, siswa memilih judul lain. Algoritma paling lengkap adalah ....",
    opsi: [
      { k: "A", t: "mencatat peminjaman untuk semua kondisi" },
      { k: "B", t: "terima kartu dan judul buku, periksa status kartu, jika aktif periksa ketersediaan buku, catat dan serahkan jika tersedia, atau minta pilih judul lain jika tidak tersedia" },
      { k: "C", t: "langsung menyerahkan buku sebelum memeriksa kartu" },
      { k: "D", t: "meminta siswa memilih judul lain meskipun buku tersedia" }
    ],
    kunci: "B"
  },

  /* ===================== NOMOR 46 ===================== */
  {
    n: 46,
    tipe: "single",
    pertanyaan: "Perpustakaan akan membuat prosedur peminjaman: siswa memasukkan kartu anggota dan judul buku; kartu harus aktif; buku harus tersedia; peminjaman dicatat sebelum buku diserahkan. Rancangan algoritma yang paling tepat adalah ....",
    opsi: [
      { k: "A", t: "Mulai \u2192 input kartu dan judul \u2192 periksa kartu aktif? \u2192 jika tidak, minta perpanjang \u2192 jika aktif, periksa buku tersedia? \u2192 jika tersedia, catat peminjaman lalu serahkan buku \u2192 jika tidak, minta pilih judul lain \u2192 selesai" },
      { k: "B", t: "Mulai \u2192 input judul \u2192 catat semua peminjaman \u2192 periksa kartu \u2192 selesai" },
      { k: "C", t: "Mulai \u2192 periksa ketersediaan buku \u2192 serahkan buku \u2192 input kartu \u2192 selesai" },
      { k: "D", t: "Mulai \u2192 serahkan buku \u2192 input data \u2192 periksa kartu \u2192 selesai" }
    ],
    kunci: "A"
  },

  /* ===================== NOMOR 47 ===================== */
  {
    n: 47,
    tipe: "single",
    pertanyaan: "Kelompok membuat presentasi kelas. Pekerjaan mencakup pencarian materi, penyusunan poin penting, pembuatan slide, latihan presentasi, dan penyajian di depan kelas. Rancangan kerja yang paling baik adalah ....",
    opsi: [
      { k: "A", t: "membuat slide final sebelum anggota mengumpulkan materi" },
      { k: "B", t: "membagi pencarian materi kepada anggota, menggabungkan dan menyaring materi, menyusun slide, berlatih, lalu mempresentasikan" },
      { k: "C", t: "mempresentasikan dahulu, kemudian mencari materi dan membuat slide" },
      { k: "D", t: "setiap anggota membuat presentasi berbeda tanpa menyatukan hasil" }
    ],
    kunci: "B"
  },

  /* ===================== NOMOR 48 ===================== */
  {
    n: 48,
    tipe: "single",
    pertanyaan: "Program harus menerima satu bilangan bulat. Program menampilkan \u201cGenap\u201d apabila sisa pembagian dengan 2 adalah 0 dan menampilkan \u201cGanjil\u201d untuk kondisi lainnya. Rancangan pseudocode yang paling tepat adalah ....",
    opsi: [
      { k: "A", t: "MULAI: INPUT n: JIKA n mod 2 = 0 MAKA TAMPILKAN \u201cGenap\u201d: JIKA TIDAK TAMPILKAN \u201cGanjil\u201d: SELESAI" },
      { k: "B", t: "MULAI: INPUT n: TAMPILKAN \u201cGenap\u201d: SELESAI" },
      { k: "C", t: "MULAI: INPUT n: JIKA n / 2 = 0 MAKA TAMPILKAN \u201cGenap\u201d: SELESAI" },
      { k: "D", t: "MULAI: INPUT n: JIKA n mod 2 = 1 MAKA TAMPILKAN \u201cGenap\u201d: SELESAI" }
    ],
    kunci: "A"
  },

  /* ===================== NOMOR 49 ===================== */
  {
    n: 49,
    tipe: "single",
    pertanyaan: "Dataset kehadiran memiliki penulisan hari yang berbeda kapitalisasi, status yang disingkat, angka menit yang bercampur teks satuan, serta satu status kosong. Prosedur pembersihan data yang paling dapat dipertanggungjawabkan adalah ....",
    opsi: [
      { k: "A", t: "mengganti semua status kosong menjadi Hadir, menghapus baris yang berbeda, dan membiarkan format lainnya" },
      { k: "B", t: "menghapus kolom status dan menit supaya tidak ada nilai yang berbeda" },
      { k: "C", t: "menyeragamkan kapitalisasi dan istilah status, menyimpan menit sebagai angka sesuai satuan pada judul kolom, memeriksa sumber untuk status kosong, lalu mengecek ulang seluruh baris" },
      { k: "D", t: "mengubah seluruh nilai menjadi satu teks panjang agar mudah dibaca" }
    ],
    kunci: "C"
  },

  /* ===================== NOMOR 50 ===================== */
  {
    n: 50,
    tipe: "single",
    pertanyaan: "Guru ingin membandingkan menit belajar mandiri siswa pada hari Senin dan Selasa serta menghubungkannya dengan status kehadiran. Dataset memiliki Kode Siswa, Hari, Status Hadir, dan Jam Belajar Mandiri (menit). Rancangan ringkasan yang paling sesuai adalah ....",
    opsi: [
      { k: "A", t: "mengurutkan hanya berdasarkan nama siswa dan menghapus kolom Hari" },
      { k: "B", t: "menggabungkan semua siswa dan hari dalam satu sel tanpa kolom terpisah" },
      { k: "C", t: "menghitung jumlah nama siswa saja dan mengabaikan status serta menit belajar" },
      { k: "D", t: "mempertahankan satu baris per siswa per hari, menyaring atau mengelompokkan berdasarkan Hari dan Kode Siswa, lalu membandingkan nilai menit bersama Status Hadir" }
    ],
    kunci: "D"
  }

  /* ======================================================================
     SLOT SOAL 51-100
     ----------------------------------------------------------------------
     Dokumen sumber yang terbaca belum memuat butir soal 51-100. Tambahkan
     objek soal pada area ini dengan struktur yang sama seperti di atas.

     Contoh format Pilihan Ganda Kompleks:
     {
       n: 51, tipe: "complex",
       pertanyaan: "Pilih semua pernyataan yang benar.",
       opsi: [
         { k: "A", t: "..." }, { k: "B", t: "..." },
         { k: "C", t: "..." }, { k: "D", t: "..." }
       ],
       kunci: ["A", "C"]
     },

     Contoh format Benar/Salah:
     {
       n: 52, tipe: "truefalse",
       pertanyaan: "Tentukan Benar atau Salah untuk setiap pernyataan.",
       pernyataan: [
         "Pernyataan pertama.",
         "Pernyataan kedua.",
         "Pernyataan ketiga.",
         "Pernyataan keempat."
       ],
       kunci: ["B", "S", "B", "S"]
     }
     ====================================================================== */

];