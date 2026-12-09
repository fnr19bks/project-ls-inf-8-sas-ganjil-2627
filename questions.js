/* ============================================================
   BANK SOAL + KONFIGURASI
   ------------------------------------------------------------
   Format satu butir soal:
   {
     id      : nomor asli soal (number, untuk pelacakan),
     stimulus: "teks wacana/data pendukung" (opsional),
     question: "pokok soal ...",
     options : ["opsi A", "opsi B", "opsi C", "opsi D"],
     answer  : "A" | "B" | "C" | "D"   <-- kunci jawaban
   }
   Menambah soal baru: cukup tambahkan objek baru di akhir array.
   ============================================================ */

window.QUIZ_CONFIG = {
  title: 'Sumatif Akhir Semester Ganjil',
  subject: 'Informatika',
  grade: 'Kelas VIII',
  year: '2026/2027',

  /* Skala nilai akhir */
  scaleMin: 0,
  scaleMax: 100,

  /* Pengacakan */
  shuffleQuestions: true,   // acak urutan soal (Fisher-Yates)
  shuffleOptions: true,     // acak urutan opsi A-D

  /* [GANTI: FIELD_IDENTITAS_PESERTA] — tambah/hapus field di sini */
  fields: [
    { id: 'nama',   label: 'Nama Lengkap', type: 'text', required: true, placeholder: 'Tulis nama lengkap' },
    { id: 'kelas',  label: 'Kelas',        type: 'text', required: true, placeholder: 'Contoh: VIII A' },
    { id: 'absen',  label: 'No. Absen',    type: 'text', required: true, placeholder: 'Contoh: 12' }
  ],

  /* Kategori hasil akhir (urut dari ambang tertinggi) */
  categories: [
    { min: 90, label: 'Sangat Baik',      desc: 'Penguasaan materi sangat baik. Pertahankan dan perdalam topik lanjutan.' },
    { min: 80, label: 'Baik',             desc: 'Penguasaan materi baik. Tinjau kembali bagian yang masih keliru.' },
    { min: 70, label: 'Cukup',            desc: 'Penguasaan materi cukup. Perlu penguatan pada beberapa topik.' },
    { min: 0,  label: 'Perlu Bimbingan',  desc: 'Perlu pendampingan guru dan latihan ulang secara bertahap.' }
  ]
};

window.QUESTIONS = [
  {
    id: 1,
    question: 'Dalam LKPD, dekomposisi dijelaskan sebagai salah satu keterampilan berpikir komputasional. Istilah dekomposisi paling tepat merujuk pada kegiatan ....',
    options: [
      'menyusun instruksi tanpa urutan tertentu',
      'memecah masalah besar menjadi bagian-bagian kecil yang lebih mudah ditangani',
      'mencari kesamaan pada beberapa masalah',
      'mengabaikan semua informasi yang dianggap tidak penting'
    ],
    answer: 'B'
  },
  {
    id: 2,
    question: 'Empat hari jadwal pelajaran memuat beberapa mata pelajaran yang muncul berulang pada hari berbeda. Keterampilan untuk menemukan kesamaan atau kejadian yang berulang pada data disebut ....',
    options: [
      'pengenalan pola (pattern recognition)',
      'dekomposisi',
      'debugging',
      'abstraksi'
    ],
    answer: 'A'
  },
  {
    id: 3,
    question: 'Saat menentukan rute tercepat, seseorang cukup memperhatikan waktu tempuh dan tidak perlu mencatat nama penumpang. Tindakan tersebut merupakan contoh ....',
    options: ['dekomposisi', 'pengenalan pola', 'sequence', 'abstraksi'],
    answer: 'D'
  },
  {
    id: 4,
    question: 'Pada LKPD, algoritma dikaitkan dengan penyusunan langkah-langkah penyelesaian secara berurutan. Algoritma adalah ....',
    options: [
      'urutan langkah yang logis dan terstruktur untuk menyelesaikan masalah',
      'gambar yang hanya berisi simbol tanpa hubungan',
      'kumpulan data yang belum diolah',
      'daftar istilah komputer yang harus dihafalkan'
    ],
    answer: 'A'
  },
  {
    id: 5,
    question: 'LKPD membedakan data terstruktur yang tersusun dalam baris dan kolom dari data tidak terstruktur seperti foto atau rekaman suara. Contoh data terstruktur adalah ....',
    options: [
      'video kegiatan perpisahan',
      'foto kegiatan kelas',
      'daftar kehadiran siswa dalam tabel berisi kode siswa, hari, dan status',
      'rekaman suara wawancara'
    ],
    answer: 'C'
  },
  {
    id: 6,
    question: 'Dalam rancangan peminjaman buku, program perlu menguji kondisi "Apakah buku tersedia?" sebelum menentukan langkah berikutnya. Simbol flowchart yang tepat untuk menyatakan pertanyaan atau percabangan kondisi tersebut adalah ....',
    options: [
      'jajar genjang (input/output)',
      'belah ketupat (decision)',
      'persegi panjang (process)',
      'oval (terminator)'
    ],
    answer: 'B'
  },
  {
    id: 7,
    question: 'Program peminjaman buku menerima kartu anggota sebagai input, memeriksa status kartu sebagai process, lalu menampilkan hasil peminjaman. Dalam urutan tersebut, bagian output berfungsi untuk ....',
    options: [
      'menerima data awal dari pengguna',
      'menyampaikan hasil yang diperoleh setelah data diproses',
      'menentukan bentuk simbol diagram alir',
      'menghitung atau memeriksa data'
    ],
    answer: 'B'
  },
  {
    id: 8,
    question: 'Sebuah pseudocode dapat ditulis dengan aturan penulisan yang benar, tetapi menghasilkan keputusan yang keliru karena kondisi IF terbalik. Kesalahan seperti itu disebut ....',
    options: [
      'kesalahan perangkat keras',
      'syntax error',
      'logical error',
      'kesalahan input pengguna'
    ],
    answer: 'C'
  },
  {
    id: 9,
    question: 'Pada spreadsheet, huruf A, B, C, dan D menandai kolom, sedangkan angka 1, 2, 3, dan seterusnya menandai baris. Yang dimaksud dengan sel (cell) adalah ....',
    options: [
      'satu lembar kerja yang memuat banyak tabel',
      'seluruh bagian mendatar pada lembar kerja',
      'seluruh bagian tegak pada lembar kerja',
      'pertemuan antara satu baris dan satu kolom'
    ],
    answer: 'D'
  },
  {
    id: 10,
    question: 'Dalam satu kolom status kehadiran ditemukan penulisan "Hadir", "hadir", dan "H" untuk makna yang sama. Perbaikan yang paling sesuai dengan prinsip konsistensi adalah ....',
    options: [
      'mengganti seluruh status menjadi angka acak',
      'membiarkan semua variasi agar terlihat beragam',
      'menggunakan satu penulisan baku yang sama, misalnya "Hadir", pada seluruh data sejenis',
      'menghapus semua baris yang berisi status'
    ],
    answer: 'C'
  },
  {
    id: 11,
    question: 'Ruang tidur seorang siswa berantakan. Ada buku, pakaian, mainan, sampah, serta lantai dan meja yang perlu dibersihkan. Tindakan yang paling menunjukkan penerapan dekomposisi adalah ....',
    options: [
      'memisahkan pekerjaan menjadi mengelompokkan barang, merapikan tiap kategori, membuang sampah, dan membersihkan permukaan',
      'mengganti warna lampu kamar sebelum merapikan',
      'langsung membersihkan semua bagian tanpa menentukan pekerjaan',
      'memilih satu barang yang paling disukai lalu berhenti'
    ],
    answer: 'A'
  },
  {
    id: 12,
    question: 'Kelompok VIII akan membuat presentasi. Tugasnya meliputi mencari informasi, menyusun slide, membuat ilustrasi, dan menyampaikan presentasi. Langkah awal yang paling tepat untuk menerapkan dekomposisi adalah ....',
    options: [
      'menggabungkan semua hasil sebelum ada anggota yang bekerja',
      'menghapus tugas ilustrasi agar pekerjaan tampak selesai',
      'membagi proyek menjadi tugas-tugas tersebut dan menetapkan tanggung jawab setiap anggota',
      'meminta satu siswa mengerjakan seluruh bagian'
    ],
    answer: 'C'
  },
  {
    id: 13,
    stimulus: 'Jadwal pelajaran:\nSenin = Matematika, Matematika, IPAS\nSelasa = Bahasa Indonesia, IPA, IPA\nRabu = Matematika, Matematika, Bahasa Inggris\nKamis = Bahasa Indonesia, IPA, IPA',
    question: 'Pola yang tampak pada hari Senin dan Rabu adalah ....',
    options: [
      'IPAS selalu menjadi pelajaran pertama',
      'IPA selalu menjadi pelajaran terakhir pada semua hari',
      'Matematika muncul dua kali berturut-turut pada jam pertama dan kedua',
      'Bahasa Indonesia selalu diikuti Matematika'
    ],
    answer: 'C'
  },
  {
    id: 14,
    stimulus: 'Empat rute sekolah memiliki waktu tempuh: A = 15 menit, B = 20 menit, C = 18 menit, dan D = 22 menit.',
    question: 'Jika tujuan perjalanan adalah tiba paling cepat, rute yang dipilih adalah ....',
    options: ['Rute B', 'Rute A', 'Rute D', 'Rute C'],
    answer: 'B'
  },
  {
    id: 15,
    stimulus: 'Catatan pembelian: Andi membeli Bakso dan Es Teh; Budi membeli Bakso dan Es Teh; Citra membeli Somay dan Jus; Dinda membeli Bakso dan Es Teh.',
    question: 'Kombinasi makanan dan minuman yang paling sering muncul adalah ....',
    options: ['Bakso dan Es Teh', 'Bakso dan Jus', 'Somay dan Es Teh', 'Somay dan Jus'],
    answer: 'A'
  },
  {
    id: 16,
    question: 'Tabel rute memuat nama rute, titik berhenti, waktu tempuh, nama penumpang, dan jumlah penumpang. Tujuan analisis adalah memilih rute tercepat. Informasi utama yang harus digunakan untuk menentukan rute tercepat adalah ....',
    options: [
      'warna kendaraan yang digunakan',
      'nama penumpang pada setiap rute',
      'waktu tempuh setiap rute',
      'jumlah penumpang tanpa melihat waktu'
    ],
    answer: 'C'
  },
  {
    id: 17,
    question: 'Tabel spreadsheet memiliki judul kolom A = Kode Siswa, B = Hari, C = Status Hadir, D = Jam Belajar Mandiri. Siswa 03 pada hari Senin berada pada baris 4 dan nilai menit ada di kolom D. Alamat sel untuk nilai Jam Belajar Mandiri milik Siswa 03 pada hari Senin adalah ....',
    options: ['D4', 'D3', 'B4', 'C4'],
    answer: 'A'
  },
  {
    id: 18,
    question: 'Pada tabel kehadiran, kolom C adalah Status Hadir. Baris 6 merupakan data Siswa 02 pada hari Selasa. Isi sel C6 tertulis "Hadir". Informasi yang tersimpan pada sel C6 adalah ....',
    options: ['Hadir', 'Selasa', 'Tidak Hadir', '20 menit'],
    answer: 'A'
  },
  {
    id: 19,
    question: 'Rumus IMT pada LKPD adalah berat badan (kg) dibagi kuadrat tinggi badan (m). Seorang siswa memiliki berat 50 kg dan tinggi 1,60 m. Nilai IMT siswa tersebut, dibulatkan dua angka di belakang koma, adalah ....',
    options: ['18,50', '31,25', '19,53', '20,00'],
    answer: 'C'
  },
  {
    id: 20,
    question: 'Sebuah pseudocode memeriksa sisa pembagian bilangan dengan 2. Jika sisa 0, program menampilkan "Genap"; jika tidak, menampilkan "Ganjil". Nilai input adalah 27. Keluaran program adalah ....',
    options: [
      'Program berhenti tanpa keluaran',
      'Ganjil',
      'Genap',
      'Tidak dapat ditentukan'
    ],
    answer: 'B'
  },
  {
    id: 21,
    question: 'Guru menetapkan bobot UTS 40% dan UAS 60%. Pseudocode menghitung nilai akhir = UTS × 0,4 + UAS × 0,6. Nilai UTS = 80 dan UAS = 90. Nilai akhir yang dihasilkan adalah ....',
    options: ['68', '84', '90', '86'],
    answer: 'D'
  },
  {
    id: 22,
    question: 'Dalam flowchart, langkah "Murid memasukkan kartu anggota" merupakan kegiatan memasukkan data ke sistem. Simbol yang tepat untuk langkah tersebut adalah ....',
    options: ['belah ketupat', 'persegi panjang', 'jajar genjang', 'oval'],
    answer: 'C'
  },
  {
    id: 23,
    question: 'Dalam dataset, nilai jam belajar ditulis "30 menit" pada satu sel, sedangkan satuan menit sudah tercantum pada judul kolom. Baris lain menggunakan angka saja. Perbaikan paling konsisten untuk sel tersebut adalah ....',
    options: [
      'menambahkan kata "menit" pada semua judul kolom dan isi sel',
      'mengubah isi sel menjadi angka 30 saja',
      'mengubah semua angka menjadi teks panjang',
      'menghapus satu baris data'
    ],
    answer: 'B'
  },
  {
    id: 24,
    question: 'Sebuah algoritma yang baik harus memiliki langkah terbatas dan berhenti setelah tujuan tercapai. Contoh penerapan sifat finite adalah ....',
    options: [
      'instruksi mengulang langkah yang sama selamanya tanpa kondisi berhenti',
      'prosedur memeriksa kelengkapan berkas lalu mengakhiri proses setelah keputusan diberikan',
      'mengulang proses tanpa memperbarui atau memeriksa hasil',
      'perintah menunggu tanpa batas meskipun data sudah tersedia'
    ],
    answer: 'B'
  },
  {
    id: 25,
    stimulus: 'Data BOSS: Rute A = 12 murid, Rute B = 8 murid, Rute C = 10 murid, dan Rute D = 5 murid.',
    question: 'Rute yang paling banyak diminati murid adalah ....',
    options: ['Rute D', 'Rute A', 'Rute C', 'Rute B'],
    answer: 'B'
  },
  {
    id: 26,
    stimulus: 'Rute A: Rumah–Pasar–Sekolah.\nRute B: Rumah–Masjid–Pasar–Sekolah.\nRute C: Rumah–Taman–Pasar–Sekolah.\nRute D: Rumah–Pasar–Taman–Sekolah.',
    question: 'Simpulan pola umum yang paling kuat dari keempat rute tersebut adalah ....',
    options: [
      'Semua rute memiliki waktu tempuh yang sama',
      'Masjid merupakan titik yang dilalui seluruh rute',
      'Taman merupakan titik yang dilalui seluruh rute',
      'Pasar merupakan titik yang dilalui seluruh rute'
    ],
    answer: 'D'
  },
  {
    id: 27,
    question: 'Dataset 1 menunjukkan bahwa pada hari Senin Siswa 02 berstatus Tidak Hadir. Dataset 2 mencatat mata pelajaran yang dipelajari Siswa 02 adalah IPA. Kedua tabel dihubungkan melalui Kode Siswa. Informasi yang benar berdasarkan penggabungan kedua dataset tersebut adalah ....',
    options: [
      'Siswa 01 tidak hadir pada Senin dan mempelajari Matematika',
      'Siswa 02 tidak hadir pada Senin dan mata pelajaran yang tercatat dipelajarinya adalah IPA',
      'Siswa 02 tidak hadir pada Selasa dan mempelajari IPA',
      'Siswa 03 tidak hadir pada Senin dan mempelajari Bahasa Inggris'
    ],
    answer: 'B'
  },
  {
    id: 28,
    question: 'Proyek kelompok memerlukan pembagian tugas, penetapan tenggat, pengerjaan bagian secara paralel, penggabungan hasil, dan peninjauan bersama. Dua kegiatan yang perlu diselesaikan sebelum anggota mulai mengerjakan bagiannya secara paralel adalah ....',
    options: [
      'membagi tanggung jawab setiap anggota dan menentukan tenggat tiap bagian',
      'menggabungkan semua hasil dan melakukan peninjauan akhir',
      'meninjau hasil akhir lalu menentukan tugas',
      'mengumpulkan hasil akhir sebelum pembagian tugas'
    ],
    answer: 'A'
  },
  {
    id: 29,
    question: 'Pseudocode: JIKA buku tersedia MAKA tampilkan "Buku sedang dipinjam, coba judul lain"; JIKA TIDAK catat data peminjaman. Kesalahan logika utama pada pseudocode tersebut adalah ....',
    options: [
      'baris MULAI harus dihapus',
      'variabel judul buku harus diganti menjadi angka',
      'simbol output harus berbentuk belah ketupat',
      'aksi untuk kondisi buku tersedia dan tidak tersedia tertukar'
    ],
    answer: 'D'
  },
  {
    id: 30,
    question: 'Seorang siswa membuat legenda flowchart: (1) oval = Mulai/Selesai; (2) persegi panjang = proses; (3) jajar genjang = input/output; (4) belah ketupat = keputusan; (5) panah = alur. Pasangan yang tidak sesuai dengan fungsi simbol flowchart adalah ....',
    options: [
      'jajar genjang digunakan untuk menerima masukan',
      'oval digunakan untuk menandai awal dan akhir',
      'belah ketupat digunakan untuk menampilkan hasil keluaran',
      'persegi panjang digunakan untuk tindakan pemrosesan'
    ],
    answer: 'C'
  },
  {
    id: 31,
    question: 'Pseudocode menghitung nilai_akhir = nilai_uts × 0,4 + nilai_uas × 0,4. Guru menyatakan bahwa seluruh komponen nilai harus mewakili 100% nilai akhir. Masalah logika pada formula tersebut adalah ....',
    options: [
      'bobot UTS lebih besar daripada bobot UAS',
      'formula menghasilkan nilai yang selalu lebih dari 100',
      'nilai akhir tidak boleh dihitung dengan perkalian',
      'jumlah bobot hanya 0,8 atau 80%, sehingga masih ada 20% yang belum terwakili'
    ],
    answer: 'D'
  },
  {
    id: 32,
    question: 'Dalam dataset kehadiran ditemukan: "Senin" dan "senin"; status "Hadir", "hadir", dan "H"; jam belajar "30 menit" sedangkan judul kolom sudah mencantumkan satuan menit; serta satu status kosong. Analisis yang paling tepat terhadap dataset tersebut adalah ....',
    options: [
      'seluruh data tidak terstruktur sehingga harus dibuang',
      'hanya ada kesalahan pada nama kolom',
      'data sudah konsisten karena semua nilai masih dapat dibaca manusia',
      'terdapat inkonsistensi kapitalisasi, singkatan status, format angka, dan data kosong yang perlu ditangani'
    ],
    answer: 'D'
  },
  {
    id: 33,
    question: 'Program menerima kartu anggota, memeriksa status kartu, lalu menampilkan apakah peminjaman dapat dilakukan. Dalam rancangan, langkah menampilkan hasil ditempatkan sebelum pemeriksaan status kartu. Mengapa urutan tersebut tidak tepat?',
    options: [
      'hasil ditampilkan sebelum informasi diproses sehingga keluaran belum didasarkan pada pemeriksaan',
      'program tidak membutuhkan langkah akhir',
      'input harus selalu dilakukan setelah output',
      'pemeriksaan status kartu merupakan simbol terminator'
    ],
    answer: 'A'
  },
  {
    id: 34,
    question: 'Tabel rute berisi titik berhenti, waktu tempuh, jumlah penumpang, dan nama penumpang. Tujuan pertama adalah mencari rute tercepat; tujuan kedua adalah mencari rute yang paling diminati. Pasangan atribut yang tepat untuk kedua tujuan tersebut secara berurutan adalah ....',
    options: [
      'nama penumpang; titik berhenti',
      'titik berhenti; nama penumpang',
      'jumlah penumpang; waktu tempuh',
      'waktu tempuh; jumlah penumpang'
    ],
    answer: 'D'
  },
  {
    id: 35,
    question: 'Petugas perpustakaan harus memeriksa ketersediaan buku. Jika tersedia, data peminjaman dicatat dan buku diserahkan. Jika tidak tersedia, siswa diminta memilih judul lain. Urutan logika yang tepat adalah ....',
    options: [
      'Mulai → masukan permintaan buku → keputusan ketersediaan → proses sesuai cabang → keluaran → selesai',
      'Mulai → keluaran buku dipinjam → keputusan ketersediaan → input → selesai',
      'Keputusan → mulai → proses → input → selesai',
      'Mulai → proses mencatat → selesai → keputusan → keluaran'
    ],
    answer: 'A'
  },
  {
    id: 36,
    question: 'Seorang siswa memiliki pelajaran tetap, kegiatan ekstrakurikuler, dan dua mata pelajaran yang dirasa sulit. Ia ingin membuat jadwal belajar mingguan yang realistis. Strategi yang paling tepat untuk menyusun jadwal tersebut adalah ....',
    options: [
      'menentukan jam belajar secara acak tanpa melihat kegiatan tetap',
      'mencatat waktu kosong dan kegiatan tetap, memprioritaskan pelajaran sulit, membagi sesi belajar, lalu meninjau jadwal',
      'menunda semua penjadwalan sampai seluruh tugas selesai',
      'mengisi seluruh waktu kosong dengan satu mata pelajaran saja'
    ],
    answer: 'B'
  },
  {
    id: 37,
    question: 'Panitia ingin membuat checklist barang yang wajib dibawa siswa untuk piknik. Data awal berisi nama siswa, warna tas, barang yang dibawa, dan waktu keberangkatan. Untuk tujuan checklist barang bawaan, informasi yang paling relevan adalah ....',
    options: [
      'nama guru dan nomor kendaraan tanpa daftar barang',
      'warna tas dan nama siswa saja',
      'waktu keberangkatan dan warna tas',
      'jenis barang yang wajib dibawa dan status apakah barang sudah dimasukkan ke tas'
    ],
    answer: 'D'
  },
  {
    id: 38,
    question: 'Rute A membutuhkan 15 menit dan membawa 12 murid; Rute B 20 menit dan 8 murid; Rute C 18 menit dan 10 murid; Rute D 22 menit dan 5 murid. Jika sekolah memprioritaskan waktu tercepat, tetapi juga ingin mengetahui rute yang paling diminati untuk perencanaan armada, evaluasi yang tepat adalah ....',
    options: [
      'Rute D terbaik karena waktu tempuhnya paling lama',
      'Rute C paling cepat karena membawa 10 murid',
      'Rute B paling diminati karena melalui lebih banyak titik',
      'Rute A paling cepat dan juga memiliki jumlah penumpang tertinggi pada data tersebut'
    ],
    answer: 'D'
  },
  {
    id: 39,
    question: 'Dalam catatan empat pembeli, tiga membeli Bakso dan Es Teh, sedangkan satu membeli Somay dan Jus. Penjaga kantin harus menentukan menu yang perlu disiapkan lebih banyak berdasarkan data tersebut. Keputusan yang paling didukung oleh data adalah ....',
    options: [
      'menyiapkan semua menu dalam jumlah sama tanpa mempertimbangkan data',
      'menyiapkan Bakso dan Es Teh lebih banyak, sambil tetap memantau pola pembelian berikutnya',
      'menambah stok menu yang belum pernah dibeli',
      'menghapus menu Somay dan Jus secara permanen'
    ],
    answer: 'B'
  },
  {
    id: 40,
    question: 'Flowchart peminjaman buku harus menerima kartu anggota, memeriksa status kartu, memeriksa ketersediaan buku, mencatat peminjaman, dan menampilkan hasil. Rancangan yang paling tepat adalah ....',
    options: [
      'menghilangkan panah karena posisi simbol sudah berurutan',
      'menggunakan oval untuk semua langkah agar diagram seragam',
      'menggunakan belah ketupat untuk setiap proses mencatat data',
      'menggunakan jajar genjang untuk input/output, persegi panjang untuk proses, belah ketupat untuk keputusan, dan panah untuk menunjukkan alur'
    ],
    answer: 'D'
  },
  {
    id: 41,
    question: 'Pseudocode menampilkan pesan "Buku tidak tersedia" ketika kondisi buku tersedia bernilai benar. Ketika kondisi salah, pseudocode justru mencatat peminjaman. Perbaikan yang paling tepat adalah ....',
    options: [
      'mengganti semua kata tersedia menjadi tidak tersedia tanpa memeriksa aksi',
      'memindahkan SELESAI ke awal program',
      'menempatkan pencatatan peminjaman pada cabang kondisi tersedia dan pesan alternatif pada cabang tidak tersedia',
      'menghapus seluruh percabangan IF'
    ],
    answer: 'C'
  },
  {
    id: 42,
    question: 'Sebuah sel status kehadiran kosong. Data itu akan dipakai untuk membuat laporan resmi, tetapi tidak ada keterangan lain pada tabel yang memastikan status siswa. Tindakan paling bertanggung jawab sebelum mengolah data adalah ....',
    options: [
      'menghapus seluruh data siswa tersebut tanpa pemeriksaan',
      'langsung mengisi "Hadir" karena sebagian besar siswa hadir',
      'memeriksa sumber atau catatan kehadiran asli, lalu mengisi nilai berdasarkan bukti yang terverifikasi',
      'mengisi "Tidak Hadir" agar semua sel terisi'
    ],
    answer: 'C'
  },
  {
    id: 43,
    question: 'Guru ingin merekap data kehadiran dan menit belajar mandiri. Setiap baris mewakili satu siswa pada satu hari; kolom memuat Kode Siswa, Hari, Status Hadir, dan Jam Belajar Mandiri (menit). Rancangan yang paling sesuai dengan prinsip data terstruktur adalah ....',
    options: [
      'satu nilai per sel, nama hari dan status ditulis konsisten, menit disimpan sebagai angka, dan nilai kosong ditelusuri',
      'menggabungkan nama, hari, status, dan menit ke dalam satu sel',
      'mengisi sel kosong dengan angka nol tanpa memastikan maknanya',
      'menulis status dengan singkatan berbeda pada setiap baris'
    ],
    answer: 'A'
  },
  {
    id: 44,
    question: 'Aturan pada LKPD: IMT kurang dari 18,5 = Kurus; IMT 18,5 sampai 25 = Normal; IMT lebih dari 25 = Gemuk. Urutan pemeriksaan kondisi yang paling tepat agar nilai batas 18,5 dan 25 tidak salah kategori adalah ....',
    options: [
      'jika IMT < 18,5 maka Kurus; jika tidak dan IMT <= 25 maka Normal; selain itu Gemuk',
      'jika IMT <= 18,5 maka Kurus; jika IMT >= 25 maka Normal',
      'jika IMT > 25 maka Kurus; selain itu Gemuk',
      'jika IMT < 25 maka Gemuk; selain itu Normal'
    ],
    answer: 'A'
  },
  {
    id: 45,
    question: 'Peminjaman buku memerlukan pemeriksaan status kartu dan ketersediaan buku. Jika kartu tidak aktif, siswa diminta memperpanjang kartu. Jika buku tidak tersedia, siswa memilih judul lain. Algoritma paling lengkap adalah ....',
    options: [
      'mencatat peminjaman untuk semua kondisi',
      'terima kartu dan judul buku, periksa status kartu, jika aktif periksa ketersediaan buku, catat dan serahkan jika tersedia, atau minta pilih judul lain jika tidak tersedia',
      'langsung menyerahkan buku sebelum memeriksa kartu',
      'meminta siswa memilih judul lain meskipun buku tersedia'
    ],
    answer: 'B'
  },
  {
    id: 46,
    question: 'Perpustakaan akan membuat prosedur peminjaman: siswa memasukkan kartu anggota dan judul buku; kartu harus aktif; buku harus tersedia; peminjaman dicatat sebelum buku diserahkan. Rancangan algoritma yang paling tepat adalah ....',
    options: [
      'Mulai → input kartu dan judul → periksa kartu aktif? → jika tidak, minta perpanjang → jika aktif, periksa buku tersedia? → jika tersedia, catat peminjaman lalu serahkan buku → jika tidak, minta pilih judul lain → selesai',
      'Mulai → input judul → catat semua peminjaman → periksa kartu → selesai',
      'Mulai → periksa ketersediaan buku → serahkan buku → input kartu → selesai',
      'Mulai → serahkan buku → input data → periksa kartu → selesai'
    ],
    answer: 'A'
  },
  {
    id: 47,
    question: 'Kelompok membuat presentasi kelas. Pekerjaan mencakup pencarian materi, penyusunan poin penting, pembuatan slide, latihan presentasi, dan penyajian di depan kelas. Rancangan kerja yang paling baik adalah ....',
    options: [
      'membuat slide final sebelum anggota mengumpulkan materi',
      'membagi pencarian materi kepada anggota, menggabungkan dan menyaring materi, menyusun slide, berlatih, lalu mempresentasikan',
      'mempresentasikan dahulu, kemudian mencari materi dan membuat slide',
      'setiap anggota membuat presentasi berbeda tanpa menyatukan hasil'
    ],
    answer: 'B'
  },
  {
    id: 48,
    question: 'Program harus menerima satu bilangan bulat. Program menampilkan "Genap" apabila sisa pembagian dengan 2 adalah 0 dan menampilkan "Ganjil" untuk kondisi lainnya. Rancangan pseudocode yang paling tepat adalah ....',
    options: [
      'MULAI: INPUT n; JIKA n mod 2 = 0 MAKA TAMPILKAN "Genap"; JIKA TIDAK TAMPILKAN "Ganjil"; SELESAI',
      'MULAI: INPUT n; TAMPILKAN "Genap"; SELESAI',
      'MULAI: INPUT n; JIKA n / 2 = 0 MAKA TAMPILKAN "Genap"; SELESAI',
      'MULAI: INPUT n; JIKA n mod 2 = 1 MAKA TAMPILKAN "Genap"; SELESAI'
    ],
    answer: 'A'
  },
  {
    id: 49,
    question: 'Dataset kehadiran memiliki penulisan hari yang berbeda kapitalisasi, status yang disingkat, angka menit yang bercampur teks satuan, serta satu status kosong. Prosedur pembersihan data yang paling dapat dipertanggungjawabkan adalah ....',
    options: [
      'mengganti semua status kosong menjadi Hadir, menghapus baris yang berbeda, dan membiarkan format lainnya',
      'menghapus kolom status dan menit supaya tidak ada nilai yang berbeda',
      'menyeragamkan kapitalisasi dan istilah status, menyimpan menit sebagai angka sesuai satuan pada judul kolom, memeriksa sumber untuk status kosong, lalu mengecek ulang seluruh baris',
      'mengubah seluruh nilai menjadi satu teks panjang agar mudah dibaca'
    ],
    answer: 'C'
  },
  {
    id: 50,
    question: 'Guru ingin membandingkan menit belajar mandiri siswa pada hari Senin dan Selasa serta menghubungkannya dengan status kehadiran. Dataset memiliki Kode Siswa, Hari, Status Hadir, dan Jam Belajar Mandiri (menit). Rancangan ringkasan yang paling sesuai adalah ....',
    options: [
      'mengurutkan hanya berdasarkan nama siswa dan menghapus kolom Hari',
      'menggabungkan semua siswa dan hari dalam satu sel tanpa kolom terpisah',
      'menghitung jumlah nama siswa saja dan mengabaikan status serta menit belajar',
      'mempertahankan satu baris per siswa per hari, menyaring atau mengelompokkan berdasarkan Hari dan Kode Siswa, lalu membandingkan nilai menit bersama Status Hadir'
    ],
    answer: 'D'
  },
  {
    id: 51,
    question: 'OSIS akan menyelenggarakan pameran karya digital. Pekerjaan meliputi menentukan tema, mengumpulkan karya, menyiapkan perangkat, menyusun jadwal, dan mengatur publikasi. Tindakan yang menunjukkan penerapan dekomposisi adalah ....',
    options: [
      'langsung membuka pameran tanpa membagi pekerjaan',
      'memilih satu pekerjaan yang paling mudah lalu mengabaikan pekerjaan lain',
      'memecah kegiatan menjadi tugas-tugas kecil dan membagi tanggung jawabnya',
      'meminta satu orang menyelesaikan seluruh pekerjaan tanpa perencanaan'
    ],
    answer: 'C'
  }

  /* ------------------------------------------------------------
     TAMBAHKAN SOAL 52–100 DI SINI dengan format yang sama, contoh:

     ,{
       id: 52,
       stimulus: 'teks data pendukung (opsional)',
       question: 'Pokok soal ....',
       options: ['opsi A', 'opsi B', 'opsi C', 'opsi D'],
       answer: 'A'
     }
     ------------------------------------------------------------ */
];
