/* ==========================================================================
   MESIN KUIS — LATIHAN SAS INFORMATIKA KELAS VIII
   Fitur: pengacakan Fisher-Yates, navigasi soal, penilaian otomatis,
          hasil akhir ringkas (tanpa rincian benar/salah), proteksi anti-salin.
   ========================================================================== */

(function () {
  "use strict";

  const CONFIG = window.QUIZ_CONFIG || {};
  const BANK   = Array.isArray(window.SOAL_DATA) ? window.SOAL_DATA : [];

  const state = {
    order: [],       // array soal teracak
    answers: {},     // { originalNumber: jawaban }
    current: 0,
    submitted: false
  };

  /* ------------------------------------------------------------------
     UTILITAS
     ------------------------------------------------------------------ */
  const $ = (id) => document.getElementById(id);

  /* Fisher-Yates shuffle — mengacak urutan tanpa mengubah isi objek soal,
     sehingga stimulus, tabel, gambar, opsi, dan kunci tetap terikat. */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function sudahDijawab(q) {
    const a = state.answers[q.n];
    if (a === undefined || a === null) return false;
    if (q.tipe === "single") return typeof a === "string" && a.length > 0;
    if (q.tipe === "complex") return Array.isArray(a) && a.length > 0;
    if (q.tipe === "truefalse") {
      return Array.isArray(a) && a.length === q.kunci.length && a.every(v => v === "B" || v === "S");
    }
    return false;
  }

  function jawabanBenar(q) {
    const a = state.answers[q.n];
    if (!sudahDijawab(q)) return false;

    if (q.tipe === "single") {
      return a === q.kunci;
    }
    if (q.tipe === "complex") {
      const x = a.slice().sort().join("|");
      const y = q.kunci.slice().sort().join("|");
      return x === y;
    }
    if (q.tipe === "truefalse") {
      return q.kunci.every((v, i) => a[i] === v);
    }
    return false;
  }

  /* ------------------------------------------------------------------
     PERPINDAHAN LAYAR
     ------------------------------------------------------------------ */
  function showScreen(name) {
    ["start", "quiz", "result"].forEach(k => {
      const el = $("screen-" + k);
      if (el) el.classList.toggle("is-active", k === name);
    });
    window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------
     MEMULAI KUIS
     ------------------------------------------------------------------ */
  function startQuiz() {
    state.order = shuffle(BANK);
    state.answers = {};
    state.current = 0;
    state.submitted = false;

    $("totalNo").textContent = String(state.order.length);
    showScreen("quiz");
    renderQuestion();
    renderNav();
    updateProgress();
  }

  /* ------------------------------------------------------------------
     RENDER SOAL
     ------------------------------------------------------------------ */
  function renderQuestion() {
    const card = $("questionCard");
    const q = state.order[state.current];
    if (!q) return;

    card.innerHTML = "";

    /* --- Kepala soal --- */
    const head = document.createElement("div");
    head.className = "q-head";

    const num = document.createElement("span");
    num.className = "q-number";
    num.textContent = "Soal " + (state.current + 1);
    head.appendChild(num);

    const tag = document.createElement("span");
    tag.className = "q-tag";
    tag.textContent = labelTipe(q.tipe);
    head.appendChild(tag);

    card.appendChild(head);

    /* --- Stimulus teks --- */
    if (q.stimulus) {
      const st = document.createElement("div");
      st.className = "q-stimulus";
      st.textContent = q.stimulus;
      card.appendChild(st);
    }

    /* --- Tabel --- */
    if (q.tabel && Array.isArray(q.tabel.head) && Array.isArray(q.tabel.rows)) {
      card.appendChild(buildTable(q.tabel));
    }

    /* --- Gambar --- */
    if (q.gambar && q.gambar.src) {
      card.appendChild(buildFigure(q.gambar));
    }

    /* --- Pertanyaan --- */
    const p = document.createElement("p");
    p.className = "q-text";
    p.textContent = q.pertanyaan || "";
    card.appendChild(p);

    /* --- Area jawaban --- */
    card.appendChild(buildAnswerArea(q));
  }

  function labelTipe(tipe) {
    if (tipe === "complex") return "Pilih semua jawaban benar";
    if (tipe === "truefalse") return "Benar / Salah";
    return "Pilihan Ganda";
  }

  function buildTable(tb) {
    const wrap = document.createElement("div");
    wrap.className = "table-wrap";

    const table = document.createElement("table");

    if (tb.judul) {
      const cap = document.createElement("caption");
      cap.textContent = tb.judul;
      table.appendChild(cap);
    }

    const thead = document.createElement("thead");
    const trh = document.createElement("tr");
    tb.head.forEach(h => {
      const th = document.createElement("th");
      th.scope = "col";
      th.textContent = String(h);
      trh.appendChild(th);
    });
    thead.appendChild(trh);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");
    tb.rows.forEach(row => {
      const tr = document.createElement("tr");
      row.forEach(cell => {
        const td = document.createElement("td");
        td.textContent = String(cell);
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);

    wrap.appendChild(table);
    return wrap;
  }

  function buildFigure(g) {
    const fig = document.createElement("figure");
    fig.className = "q-figure";

    const img = document.createElement("img");
    img.src = g.src;
    img.alt = g.alt || "Gambar pendukung soal";
    img.loading = "lazy";

    const fallback = document.createElement("div");
    fallback.className = "img-fallback";
    const icon = document.createElement("span");
    icon.className = "img-fallback-icon";
    icon.textContent = "\uD83D\uDDBC\uFE0F";
    const desc = document.createElement("p");
    desc.textContent = "Gambar belum tersedia" + (g.alt ? ": " + g.alt : "") +
                       " (\u200b" + g.src + ")";
    fallback.appendChild(icon);
    fallback.appendChild(desc);

    img.addEventListener("error", function () {
      if (img.parentNode) img.parentNode.removeChild(img);
      fallback.classList.add("show");
    });

    fig.appendChild(img);
    fig.appendChild(fallback);
    return fig;
  }

  /* ------------------------------------------------------------------
     AREA JAWABAN
     ------------------------------------------------------------------ */
  function buildAnswerArea(q) {
    if (q.tipe === "truefalse") return buildTrueFalse(q);
    return buildOptions(q);
  }

  function buildOptions(q) {
    const wrap = document.createElement("div");
    wrap.className = "opsi-list";

    const multi = q.tipe === "complex";
    const current = state.answers[q.n];

    (q.opsi || []).forEach(o => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "opsi";
      btn.dataset.k = o.k;

      const terpilih = multi
        ? Array.isArray(current) && current.indexOf(o.k) !== -1
        : current === o.k;

      if (terpilih) btn.classList.add("is-selected");
      btn.setAttribute("aria-pressed", terpilih ? "true" : "false");

      const kode = document.createElement("span");
      kode.className = "opsi-kode";
      kode.textContent = o.k;

      const teks = document.createElement("span");
      teks.className = "opsi-teks";
      teks.textContent = o.t;

      btn.appendChild(kode);
      btn.appendChild(teks);

      btn.addEventListener("click", function () {
        if (multi) {
          const arr = Array.isArray(state.answers[q.n]) ? state.answers[q.n].slice() : [];
          const idx = arr.indexOf(o.k);
          if (idx === -1) arr.push(o.k); else arr.splice(idx, 1);
          state.answers[q.n] = arr;
        } else {
          state.answers[q.n] = o.k;
        }

        /* Perbarui tampilan tanpa render ulang penuh */
        const semua = wrap.querySelectorAll(".opsi");
        for (let i = 0; i < semua.length; i++) {
          const b = semua[i];
          const aktif = multi
            ? (state.answers[q.n] || []).indexOf(b.dataset.k) !== -1
            : state.answers[q.n] === b.dataset.k;
          b.classList.toggle("is-selected", aktif);
          b.setAttribute("aria-pressed", aktif ? "true" : "false");
        }

        renderNav();
        updateProgress();
      });

      wrap.appendChild(btn);
    });

    return wrap;
  }

  function buildTrueFalse(q) {
    const list = document.createElement("div");
    list.className = "tf-list";

    const current = Array.isArray(state.answers[q.n]) ? state.answers[q.n].slice() : [];
    while (current.length < q.kunci.length) current.push(null);

    (q.pernyataan || []).forEach((stmt, idx) => {
      const item = document.createElement("div");
      item.className = "tf-item";

      const p = document.createElement("p");
      p.className = "tf-statement";
      const nomor = document.createElement("span");
      nomor.className = "tf-num";
      nomor.textContent = (idx + 1) + ".";
      p.appendChild(nomor);
      p.appendChild(document.createTextNode(" " + stmt));
      item.appendChild(p);

      const actions = document.createElement("div");
      actions.className = "tf-actions";

      [["B", "Benar"], ["S", "Salah"]].forEach(pair => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "tf-btn";
        b.textContent = pair[1];
        b.dataset.val = pair[0];
        if (current[idx] === pair[0]) b.classList.add("is-selected");

        b.addEventListener("click", function () {
          const arr = Array.isArray(state.answers[q.n]) ? state.answers[q.n].slice() : [];
          while (arr.length < q.kunci.length) arr.push(null);
          arr[idx] = pair[0];
          state.answers[q.n] = arr;

          const semua = actions.querySelectorAll(".tf-btn");
          for (let i = 0; i < semua.length; i++) {
            semua[i].classList.toggle("is-selected", semua[i].dataset.val === pair[0]);
          }

          renderNav();
          updateProgress();
        });

        actions.appendChild(b);
      });

      item.appendChild(actions);
      list.appendChild(item);
    });

    return list;
  }

  /* ------------------------------------------------------------------
     NAVIGASI & PROGRES
     ------------------------------------------------------------------ */
  function renderNav() {
    const grid = $("navGrid");
    grid.innerHTML = "";

    state.order.forEach((q, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "nav-btn";
      b.textContent = String(i + 1);
      if (i === state.current) b.classList.add("is-current");
      if (sudahDijawab(q)) b.classList.add("is-answered");
      b.setAttribute("aria-label", "Menuju soal nomor " + (i + 1));
      b.addEventListener("click", function () { goTo(i); });
      grid.appendChild(b);
    });
  }

  function updateProgress() {
    const total = state.order.length || 1;
    const answered = state.order.filter(sudahDijawab).length;
    const posisi = state.current + 1;

    $("currentNo").textContent = String(posisi);
    $("answeredCount").textContent = answered + " / " + total + " terjawab";

    const persen = Math.round((answered / total) * 100);
    $("progressFill").style.width = persen + "%";

    const bar = $("progressBar");
    if (bar) bar.setAttribute("aria-valuenow", String(persen));

    $("btnPrev").disabled = state.current === 0;
    $("btnNext").disabled = state.current >= state.order.length - 1;
  }

  function goTo(index) {
    if (index < 0 || index >= state.order.length) return;
    state.current = index;
    renderQuestion();
    renderNav();
    updateProgress();
    const card = $("questionCard");
    const y = card.getBoundingClientRect().top + window.pageYOffset - 78;
    window.scrollTo({ top: y < 0 ? 0 : y, behavior: "smooth" });
  }

  /* ------------------------------------------------------------------
     PENILAIAN & HASIL AKHIR
     ------------------------------------------------------------------ */
  function submitQuiz() {
    const total = state.order.length;
    if (total === 0) return;

    const answered = state.order.filter(sudahDijawab).length;
    const sisa = total - answered;

    const pesan = sisa > 0
      ? "Masih ada " + sisa + " soal yang belum dijawab.\n\nKirim jawaban dan akhiri latihan sekarang?"
      : "Kirim seluruh jawaban dan akhiri latihan sekarang?";

    if (!window.confirm(pesan)) return;

    let benar = 0;
    state.order.forEach(q => { if (jawabanBenar(q)) benar++; });

    state.submitted = true;
    showResult(benar, answered, total);
  }

  function showResult(benar, answered, total) {
    const nilai = Math.round((benar / total) * 100);

    /* Lingkaran skor */
    const circle = $("scoreCircle");
    if (circle) circle.style.setProperty("--p", nilai + "%");
    $("scoreValue").textContent = String(nilai);

    /* Pesan berdasarkan KKM & ambang pesanHasil */
    const kkm = typeof CONFIG.kkm === "number" ? CONFIG.kkm : 75;
    const daftarPesan = Array.isArray(CONFIG.pesanHasil) ? CONFIG.pesanHasil : [];
    let terpilih = { judul: "Selesai", pesan: "Latihan telah selesai dikerjakan." };
    for (let i = 0; i < daftarPesan.length; i++) {
      if (nilai >= daftarPesan[i].min) { terpilih = daftarPesan[i]; break; }
    }

    $("resultTitle").textContent = terpilih.judul;
    $("resultMsg").textContent = terpilih.pesan;

    /* Statistik */
    $("statNilai").textContent = String(nilai);

    const ddTerjawab = $("statTerjawab");
    ddTerjawab.textContent = answered + " dari " + total + " soal";
    ddTerjawab.classList.remove("is-pass", "is-fail");

    const ddStatus = $("statStatus");
    const tuntas = nilai >= kkm;
    ddStatus.textContent = tuntas
      ? (CONFIG.pesanStatusTuntas || "Tuntas")
      : (CONFIG.pesanStatusBelumTuntas || "Belum Tuntas");
    ddStatus.classList.toggle("is-pass", tuntas);
    ddStatus.classList.toggle("is-fail", !tuntas);

    /* Catatan: tidak ada rincian benar/salah per butir & tidak ada kunci jawaban */
    showScreen("result");
  }

  /* ------------------------------------------------------------------
     PROTEKSI ANTI-SALIN (SISI KLIEN / PREVENTIF)
     ------------------------------------------------------------------ */
  function aktifkanProteksiSalin() {
    const blokir = (e) => { e.preventDefault(); return false; };

    ["contextmenu", "copy", "cut", "dragstart", "selectstart"].forEach(function (evt) {
      document.addEventListener(evt, blokir, false);
    });

    document.addEventListener("keydown", function (e) {
      const k = (e.key || "").toLowerCase();
      const ctrl = e.ctrlKey || e.metaKey;
      if (ctrl && (k === "c" || k === "x" || k === "s" || k === "u")) {
        e.preventDefault();
        return false;
      }
      return true;
    }, false);
  }

  /* ------------------------------------------------------------------
     INISIALISASI
     ------------------------------------------------------------------ */
  function init() {
    /* Info jumlah soal di layar mulai */
    $("infoTotal").textContent = BANK.length + " butir";

    /* Peringatan bila bank soal belum lengkap 100 butir */
    const warn = $("startWarning");
    if (warn && BANK.length < 100) {
      warn.hidden = false;
      warn.textContent = "Catatan: bank soal saat ini memuat " + BANK.length +
        " butir. Butir soal 51\u2013100 belum tersedia pada dokumen sumber sehingga belum dapat ditampilkan.";
    }

    $("btnStart").addEventListener("click", startQuiz);
    $("btnPrev").addEventListener("click", function () { goTo(state.current - 1); });
    $("btnNext").addEventListener("click", function () { goTo(state.current + 1); });
    $("btnSubmit").addEventListener("click", submitQuiz);
    $("btnRestart").addEventListener("click", startQuiz);

    /* Pintasan papan tombol: panah kiri/kanan untuk berpindah soal */
    document.addEventListener("keydown", function (e) {
      if (!$("screen-quiz").classList.contains("is-active")) return;
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(state.current - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(state.current + 1); }
    });

    aktifkanProteksiSalin();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();