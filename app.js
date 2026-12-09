/* ============================================================
   LOGIKA APLIKASI KUIS — app.js
   Tanpa backend. Data soal dimuat dari js/questions.js
   ============================================================ */
(function () {
  'use strict';

  var LETTERS = ['A', 'B', 'C', 'D', 'E'];

  /* ---------- Konfigurasi (dengan nilai bawaan) ---------- */
  var DEFAULTS = {
    title: 'Sumatif Akhir Semester Ganjil',
    subject: 'Informatika',
    grade: 'Kelas VIII',
    year: '2026/2027',
    scaleMin: 0,
    scaleMax: 100,
    shuffleQuestions: true,
    shuffleOptions: true,
    fields: [
      { id: 'nama', label: 'Nama Lengkap', type: 'text', required: true, placeholder: '' },
      { id: 'kelas', label: 'Kelas', type: 'text', required: true, placeholder: '' },
      { id: 'absen', label: 'No. Absen', type: 'text', required: true, placeholder: '' }
    ],
    categories: [
      { min: 90, label: 'Sangat Baik', desc: '' },
      { min: 80, label: 'Baik', desc: '' },
      { min: 70, label: 'Cukup', desc: '' },
      { min: 0, label: 'Perlu Bimbingan', desc: '' }
    ]
  };

  var cfg = Object.assign({}, DEFAULTS, window.QUIZ_CONFIG || {});
  var QUESTIONS = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : [];

  /* ---------- State ---------- */
  var state = {
    participant: {},
    order: [],     // urutan indeks soal setelah diacak
    maps: [],      // maps[pos] = urutan indeks opsi asli
    answers: [],   // answers[pos] = indeks opsi asli yang dipilih | null
    flagged: [],   // flagged[pos] = boolean
    current: 0,
    started: false,
    finished: false
  };

  var protectedMode = false;
  var lastFocus = null;

  /* ---------- Util ---------- */
  function $(sel) { return document.querySelector(sel); }

  function shuffleArray(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function showScreen(name) {
    var screens = document.querySelectorAll('.screen');
    for (var i = 0; i < screens.length; i++) screens[i].classList.remove('active');
    var el = document.getElementById('screen-' + name);
    if (el) el.classList.add('active');
    window.scrollTo(0, 0);
  }

  /* ============================================================
     LAYAR 1 — FORM IDENTITAS
     ============================================================ */
  function buildIdentityForm() {
    var wrap = $('#identity-fields');
    wrap.innerHTML = '';

    cfg.fields.forEach(function (f) {
      var inputId = 'field-' + f.id;

      var group = document.createElement('div');
      group.className = 'form-group';

      var label = document.createElement('label');
      label.setAttribute('for', inputId);
      label.textContent = f.label + (f.required ? ' *' : '');

      var input = document.createElement('input');
      input.id = inputId;
      input.name = f.id;
      input.type = f.type || 'text';
      input.placeholder = f.placeholder || '';
      input.autocomplete = 'off';
      if (f.required) input.required = true;
      if (f.maxLength) input.maxLength = f.maxLength;

      var err = document.createElement('small');
      err.className = 'form-error';
      err.id = inputId + '-error';

      group.appendChild(label);
      group.appendChild(input);
      group.appendChild(err);
      wrap.appendChild(group);
    });
  }

  function validateIdentity() {
    var ok = true;
    cfg.fields.forEach(function (f) {
      var input = document.getElementById('field-' + f.id);
      var err = document.getElementById('field-' + f.id + '-error');
      var val = (input.value || '').trim();

      if (f.required && !val) {
        err.textContent = 'Wajib diisi.';
        input.classList.add('invalid');
        ok = false;
      } else {
        err.textContent = '';
        input.classList.remove('invalid');
      }
    });
    return ok;
  }

  /* ============================================================
     MULAI KUIS
     ============================================================ */
  function startQuiz() {
    if (!QUESTIONS.length) {
      window.alert('Bank soal belum tersedia. Periksa js/questions.js');
      return;
    }
    if (!validateIdentity()) return;

    /* Simpan identitas */
    state.participant = {};
    cfg.fields.forEach(function (f) {
      var input = document.getElementById('field-' + f.id);
      state.participant[f.id] = (input.value || '').trim();
    });

    /* Acak urutan soal (Fisher-Yates) */
    var base = [];
    for (var i = 0; i < QUESTIONS.length; i++) base.push(i);
    state.order = cfg.shuffleQuestions ? shuffleArray(base) : base;

    /* Acak opsi & simpan pemetaan agar kunci tetap akurat */
    state.maps = state.order.map(function (qIdx) {
      var n = QUESTIONS[qIdx].options.length;
      var idxs = [];
      for (var k = 0; k < n; k++) idxs.push(k);
      return cfg.shuffleOptions ? shuffleArray(idxs) : idxs;
    });

    state.answers = new Array(state.order.length).fill(null);
    state.flagged = new Array(state.order.length).fill(false);
    state.current = 0;
    state.started = true;
    state.finished = false;

    /* Header identitas */
    $('#chip-name').textContent = state.participant.nama || 'Peserta';
    $('#chip-kelas').textContent = state.participant.kelas || '—';
    $('#chip-absen').textContent = state.participant.absen ? ('No. ' + state.participant.absen) : '—';

    buildNavGrid();
    renderQuestion();
    refreshProgress();

    protectedMode = true;
    showScreen('quiz');
  }

  /* ============================================================
     RENDER SOAL
     ============================================================ */
  function renderQuestion() {
    var pos = state.current;
    var qIdx = state.order[pos];
    var q = QUESTIONS[qIdx];
    var map = state.maps[pos];

    /* Counter */
    $('#q-counter').textContent = 'Soal ' + (pos + 1) + ' dari ' + state.order.length;

    /* Status */
    var statusEl = $('#q-status');
    statusEl.className = 'q-status';
    if (state.flagged[pos]) {
      statusEl.textContent = 'Ragu-ragu';
      statusEl.classList.add('is-flagged');
    } else if (state.answers[pos] !== null) {
      statusEl.textContent = 'Sudah dijawab';
      statusEl.classList.add('is-answered');
    } else {
      statusEl.textContent = 'Belum dijawab';
    }

    /* Stimulus */
    var stimWrap = $('#q-stimulus');
    if (q.stimulus) {
      $('#stimulus-text').textContent = q.stimulus;
      stimWrap.hidden = false;
    } else {
      $('#stimulus-text').textContent = '';
      stimWrap.hidden = true;
    }

    /* Pokok soal */
    $('#q-text').textContent = q.question;

    /* Opsi jawaban (sudah diacak, label A-D mengikuti urutan tampil) */
    var optWrap = $('#q-options');
    optWrap.innerHTML = '';
    map.forEach(function (origIdx, displayIdx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option';
      if (state.answers[pos] === origIdx) btn.classList.add('selected');
      btn.setAttribute('aria-pressed', state.answers[pos] === origIdx ? 'true' : 'false');

      var letter = document.createElement('span');
      letter.className = 'option-letter';
      letter.textContent = LETTERS[displayIdx] || '?';

      var text = document.createElement('span');
      text.className = 'option-text';
      text.textContent = q.options[origIdx];

      btn.appendChild(letter);
      btn.appendChild(text);

      btn.addEventListener('click', function () { selectOption(pos, origIdx); });
      optWrap.appendChild(btn);
    });

    /* Tombol */
    $('#btn-prev').disabled = pos === 0;
    $('#btn-next').disabled = pos === state.order.length - 1;

    var flagBtn = $('#btn-flag');
    if (state.flagged[pos]) {
      flagBtn.classList.add('is-active');
      flagBtn.textContent = 'Hapus Tanda Ragu-ragu';
    } else {
      flagBtn.classList.remove('is-active');
      flagBtn.textContent = 'Tandai Ragu-ragu';
    }

    refreshNav();
  }

  function selectOption(pos, origIdx) {
    if (pos !== state.current) return;
    /* Klik ulang pada opsi yang sama = batalkan pilihan */
    state.answers[pos] = (state.answers[pos] === origIdx) ? null : origIdx;

    var opts = $('#q-options').children;
    var map = state.maps[pos];
    for (var i = 0; i < opts.length; i++) {
      var isSel = state.answers[pos] === map[i];
      opts[i].classList.toggle('selected', isSel);
      opts[i].setAttribute('aria-pressed', isSel ? 'true' : 'false');
    }

    /* Perbarui status */
    var statusEl = $('#q-status');
    statusEl.className = 'q-status';
    if (state.flagged[pos]) {
      statusEl.textContent = 'Ragu-ragu';
      statusEl.classList.add('is-flagged');
    } else if (state.answers[pos] !== null) {
      statusEl.textContent = 'Sudah dijawab';
      statusEl.classList.add('is-answered');
    } else {
      statusEl.textContent = 'Belum dijawab';
    }

    refreshProgress();
    refreshNav();
  }

  function toggleFlag() {
    var pos = state.current;
    state.flagged[pos] = !state.flagged[pos];
    renderQuestion();
    refreshNav();
  }

  function goTo(pos) {
    if (pos < 0 || pos >= state.order.length) return;
    state.current = pos;
    renderQuestion();
    refreshProgress();
    closeNav();
    window.scrollTo(0, 0);
  }

  /* ============================================================
     PANEL NAVIGASI & PROGRES
     ============================================================ */
  function buildNavGrid() {
    var grid = $('#nav-grid');
    grid.innerHTML = '';
    for (var i = 0; i < state.order.length; i++) {
      (function (pos) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'nav-btn';
        b.textContent = String(pos + 1);
        b.setAttribute('aria-label', 'Ke soal nomor ' + (pos + 1));
        b.addEventListener('click', function () { goTo(pos); });
        grid.appendChild(b);
      })(i);
    }
  }

  function refreshNav() {
    var nodes = $('#nav-grid').children;
    for (var i = 0; i < state.order.length; i++) {
      var b = nodes[i];
      if (!b) continue;
      b.className = 'nav-btn';
      if (state.answers[i] !== null) b.classList.add('answered');
      if (state.flagged[i]) b.classList.add('flagged');
      if (i === state.current) b.classList.add('current');
    }

    var answered = 0, flagged = 0;
    for (var k = 0; k < state.order.length; k++) {
      if (state.answers[k] !== null) answered++;
      if (state.flagged[k]) flagged++;
    }
    $('#nav-stats').textContent =
      answered + ' terjawab \u2022 ' + flagged + ' ragu-ragu \u2022 ' +
      (state.order.length - answered) + ' belum';
  }

  function refreshProgress() {
    var total = state.order.length || 1;
    var answered = 0;
    for (var i = 0; i < state.order.length; i++) {
      if (state.answers[i] !== null) answered++;
    }
    var pct = Math.round((answered / total) * 100);
    $('#progress-bar').style.width = pct + '%';
    $('#progress-text').textContent = answered + ' / ' + state.order.length + ' terjawab';
  }

  function openNav() {
    $('#nav-panel').classList.add('open');
    $('#nav-overlay').classList.add('open');
    lastFocus = document.activeElement;
    $('#nav-close').focus();
  }
  function closeNav() {
    $('#nav-panel').classList.remove('open');
    $('#nav-overlay').classList.remove('open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ============================================================
     HASIL AKHIR (TANPA RINCIAN PER NOMOR)
     ============================================================ */
  function getCategory(score) {
    var list = cfg.categories.slice().sort(function (a, b) { return b.min - a.min; });
    for (var i = 0; i < list.length; i++) {
      if (score >= list[i].min) return list[i];
    }
    return list[list.length - 1];
  }

  function finishQuiz() {
    var total = state.order.length;
    var answered = 0, correct = 0;

    for (var i = 0; i < total; i++) {
      var ans = state.answers[i];
      if (ans !== null) {
        answered++;
        var q = QUESTIONS[state.order[i]];
        var keyIdx = LETTERS.indexOf(String(q.answer).toUpperCase());
        if (ans === keyIdx) correct++;
      }
    }

    var min = Number(cfg.scaleMin) || 0;
    var max = Number(cfg.scaleMax) || 100;
    var score = total ? Math.round((correct / total) * (max - min)) + min : min;

    /* Isi layar hasil */
    $('#res-title').textContent = cfg.title;
    $('#res-sub').textContent = cfg.subject + ' \u2022 ' + cfg.grade + ' \u2022 ' + cfg.year;
    $('#res-score').textContent = score;
    $('#res-scale').textContent = 'dari ' + max;

    var cat = getCategory(score);
    $('#res-category').textContent = cat.label;
    $('#res-desc').textContent = cat.desc || '';

    $('#res-answered').textContent = answered;
    $('#res-correct').textContent = correct;
    $('#res-total').textContent = total;

    /* Identitas peserta */
    var dl = $('#res-identity');
    dl.innerHTML = '';
    cfg.fields.forEach(function (f) {
      var row = document.createElement('div');
      var dt = document.createElement('dt');
      dt.textContent = f.label;
      var dd = document.createElement('dd');
      dd.textContent = state.participant[f.id] || '—';
      row.appendChild(dt);
      row.appendChild(dd);
      dl.appendChild(row);
    });
    /* Tanggal pengerjaan */
    var rowDate = document.createElement('div');
    var dtDate = document.createElement('dt');
    dtDate.textContent = 'Tanggal Selesai';
    var ddDate = document.createElement('dd');
    try {
      ddDate.textContent = new Date().toLocaleString('id-ID', {
        day: '2-digit', month: 'long', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });
    } catch (e) {
      ddDate.textContent = new Date().toLocaleString();
    }
    rowDate.appendChild(dtDate);
    rowDate.appendChild(ddDate);
    dl.appendChild(rowDate);

    state.finished = true;
    protectedMode = false;
    closeNav();
    showScreen('result');
  }

  function restartQuiz() {
    /* Acak ulang dari awal; identitas tetap terisi */
    state.started = false;
    state.finished = false;
    state.answers = [];
    state.flagged = [];
    state.order = [];
    state.maps = [];
    state.current = 0;
    protectedMode = false;

    /* Isi ulang form identitas dengan data sebelumnya */
    cfg.fields.forEach(function (f) {
      var input = document.getElementById('field-' + f.id);
      if (input) {
        input.value = state.participant[f.id] || '';
        input.classList.remove('invalid');
      }
      var err = document.getElementById('field-' + f.id + '-error');
      if (err) err.textContent = '';
    });

    showScreen('start');
  }

  /* ============================================================
     PROTEKSI ANTI COPY-PASTE (SISI KLIEN / ANTARMUKA)
     Catatan: ini pencegahan antarmuka browser, bukan keamanan
     kriptografi. Teks tetap dapat diambil melalui DevTools.
     ============================================================ */
  function isFormField(el) {
    if (!el || !el.tagName) return false;
    var t = el.tagName;
    return t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT';
  }

  function initProtection() {
    ['copy', 'cut', 'contextmenu', 'dragstart', 'selectstart'].forEach(function (evt) {
      document.addEventListener(evt, function (e) {
        if (!protectedMode) return;
        if (isFormField(e.target)) return;
        e.preventDefault();
      }, false);
    });

    document.addEventListener('keydown', function (e) {
      if (!protectedMode) return;
      if (isFormField(e.target)) return;

      var key = (e.key || '').toLowerCase();
      var mod = e.ctrlKey || e.metaKey;

      /* Blokir Ctrl/Cmd + C, A, U, S, X */
      if (mod && ['c', 'a', 'u', 's', 'x'].indexOf(key) !== -1) {
        e.preventDefault();
        return;
      }
      /* Blokir inspeksi ringan */
      if (mod && e.shiftKey && ['i', 'j', 'c', 'k'].indexOf(key) !== -1) {
        e.preventDefault();
        return;
      }
      if (key === 'f12') e.preventDefault();
    }, false);
  }

  /* ============================================================
     INISIALISASI
     ============================================================ */
  function init() {
    /* Judul dari konfigurasi */
    $('#hero-title').textContent = cfg.title;
    $('#hero-sub').textContent = cfg.subject + ' \u2022 ' + cfg.grade + ' \u2022 Tahun Ajaran ' + cfg.year;
    $('#exam-title').textContent = cfg.title;
    $('#exam-sub').textContent = cfg.subject + ' \u2022 ' + cfg.grade + ' \u2022 ' + cfg.year;
    $('#stat-total').textContent = QUESTIONS.length;

    document.title = cfg.title + ' \u2014 ' + cfg.subject + ' ' + cfg.grade;

    buildIdentityForm();
    initProtection();

    /* Event listener */
    $('#identity-form').addEventListener('submit', function (e) {
      e.preventDefault();
      startQuiz();
    });

    $('#btn-prev').addEventListener('click', function () { goTo(state.current - 1); });
    $('#btn-next').addEventListener('click', function () { goTo(state.current + 1); });
    $('#btn-flag').addEventListener('click', toggleFlag);

    $('#fab-nav').addEventListener('click', openNav);
    $('#nav-close').addEventListener('click', closeNav);
    $('#nav-overlay').addEventListener('click', closeNav);

    $('#btn-finish').addEventListener('click', function () {
      var answered = 0;
      for (var i = 0; i < state.order.length; i++) {
        if (state.answers[i] !== null) answered++;
      }
      var sisa = state.order.length - answered;
      var msg = 'Selesaikan asesmen sekarang?\n\nTerjawab: ' + answered +
                ' dari ' + state.order.length +
                (sisa > 0 ? '\nBelum dijawab: ' + sisa : '') +
                '\n\nJawaban tidak dapat diubah setelah dikumpulkan.';
      if (window.confirm(msg)) finishQuiz();
    });

    $('#btn-restart').addEventListener('click', function () {
      if (window.confirm('Mulai ulang asesmen? Soal dan opsi akan diacak kembali.')) restartQuiz();
    });

    /* Pintasan papan tik navigasi */
    document.addEventListener('keydown', function (e) {
      if (!protectedMode) return;
      if (isFormField(e.target)) return;
      if (e.key === 'ArrowRight') { goTo(state.current + 1); }
      else if (e.key === 'ArrowLeft') { goTo(state.current - 1); }
      else if (e.key === 'Escape') { closeNav(); }
    });

    /* Tangani perubahan ukuran layar: tutup drawer */
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 960) closeNav();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
