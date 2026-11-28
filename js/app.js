
'use strict';

/* =========================================
   ELECTRO QUEST — APLIKASI UTAMA
========================================= */

/* UTILITAS */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const esc = s => String(s).replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[c]));

const shuf = a => a
  .map(x => [Math.random(), x])
  .sort((p, q) => p[0] - q[0])
  .map(x => x[1]);

const pick = a => a[Math.random() * a.length | 0];

const ymd = d =>
  d.getFullYear() + '-' +
  String(d.getMonth() + 1).padStart(2, '0') + '-' +
  String(d.getDate()).padStart(2, '0');

const today = () => ymd(new Date());

/* PENGATURAN AKUN */
const KEY = 'eq2';

const AV = ['🧑‍🎓', '👩‍🔬', '🦸', '🤖', '🦊', '🐼'];

const RANKS = [
  'Pemula',
  'Penjelajah',
  'Teknisi',
  'Insinyur',
  'Master',
  'Legenda'
];

const TG = {
  read: 1,
  game: 1,
  right: 5
};

const GM = [
  { g: 'kilat', m: [0] },
  { g: 'ohm' },
  { g: 'rakit' },
  { g: 'kilat', m: [3] },
  { g: 'kilat', m: [4] },
  { g: 'kilat', m: [5] }
];

const GN = {
  kilat: ['Kuis Kilat', '⚡'],
  ohm: ['Tantangan Hukum Ohm', '🎛️'],
  rakit: ['Tantangan Rangkaian', '🧩']
};

/* DATABASE LOKAL */
let DB = (() => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ||
      { users: {}, cur: null };
  } catch (e) {
    return { users: {}, cur: null };
  }
})();

let U = null;
let tab = 'home';
let sub = 'peta';
let avPick = 0;

let LAB = {
  mode: 'single',
  V: 12,
  R1: 6,
  R2: 6
};

const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(DB));
  } catch (e) {
    /* Penyimpanan penuh atau dinonaktifkan */
  }
};

const lvl = u => Math.floor(u.xp / 100) + 1;

const rank = u =>
  RANKS[Math.min(lvl(u) - 1, RANKS.length - 1)];

const newUser = (name, kelas, av) => ({
  name,
  kelas,
  av,
  xp: 0,
  streak: 0,
  last: '',
  read: [],
  best: {},
  stats: {
    games: 0,
    right: 0,
    ans: 0
  },
  badges: [],
  daily: {},
  evalBest: 0
});

const board = () =>
  Object.values(DB.users).sort((a, b) => b.xp - a.xp);

/* =========================================
   SISTEM GAMIFIKASI
========================================= */

function toast(t) {
  const d = document.createElement('div');
  d.className = 'toast';
  d.textContent = t;

  $('#toast').append(d);

  setTimeout(() => d.remove(), 3000);
}

function confetti() {
  for (let i = 0; i < 26; i++) {
    const s = document.createElement('span');

    s.className = 'conf';
    s.textContent = pick([
      '⚡', '⭐', '✨', '🎉', '🔋'
    ]);

    s.style.left = Math.random() * 100 + 'vw';

    s.style.animationDuration =
      1.6 + Math.random() * 1.6 + 's';

    document.body.append(s);

    setTimeout(() => s.remove(), 3500);
  }
}

function refreshTop() {
  if (!U) return;

  $('#tS').textContent = U.streak;
  $('#tX').textContent = U.xp;
}

function award(xp, msg) {
  const before = lvl(U);

  U.xp += xp;

  if (msg) toast(msg);

  if (lvl(U) > before) {
    toast(
      '🚀 Naik ke Level ' + lvl(U) +
      ' · ' + rank(U) + '!'
    );

    confetti();
  }

  checkBadges();
  save();
  refreshTop();
}

function checkBadges() {
  BADGES.forEach(b => {
    if (!U.badges.includes(b.id) && b.t(U)) {
      U.badges.push(b.id);

      toast('🏅 Lencana baru: ' + b.n);
      confetti();
    }
  });
}

function daily(k, n = 1) {
  if (U.daily.d !== today()) {
    U.daily = {
      d: today(),
      read: 0,
      game: 0,
      right: 0,
      paid: 0
    };
  }

  U.daily[k] += n;

  if (
    !U.daily.paid &&
    Object.keys(TG).every(x => U.daily[x] >= TG[x])
  ) {
    U.daily.paid = 1;

    award(30, '✅ Misi harian selesai! +30 XP');
    confetti();

  } else {
    checkBadges();
    save();
  }
}

function gameDone(id, score) {
  U.stats.games++;

  U.best[id] = Math.max(
    U.best[id] || 0,
    score
  );

  daily('game');
}

/* =========================================
   LOGIN DAN PROFIL PENGGUNA
========================================= */

function renderLogin() {
  U = null;
  DB.cur = null;
  save();

  $('#app').hidden = true;
  $('#ov').hidden = true;

  const L = $('#login');
  const ids = Object.keys(DB.users);

  L.hidden = false;

  L.innerHTML = `
    <div class="hero">
      <span class="bolt">⚡</span>

      <div class="eyebrow">
        MOBILE LEARNING · FISIKA XII
      </div>

      <h1>ELECTRO QUEST</h1>

      <p>
        Pelajari konsep listrik dinamis,
        kerjakan kuis, dan kumpulkan poin
        dari setiap tantangan.
      </p>
    </div>

    <div class="card stack" style="margin-top:16px">

      ${
        ids.length
        ? `
          <div>
            <div class="b" style="margin-bottom:8px">
              Lanjutkan belajar
            </div>

            ${ids.map(id => {
              const u = DB.users[id];

              return `
                <button class="who"
                  data-act="enter"
                  data-id="${esc(id)}">

                  <span style="font-size:26px">
                    ${u.av}
                  </span>

                  <span style="flex:1">
                    ${esc(u.name)}
                    <br>

                    <small class="muted">
                      ${esc(u.kelas || '-')}
                      · Level ${lvl(u)}
                      · ${u.xp} XP
                    </small>
                  </span>

                  ➜
                </button>
              `;
            }).join('')}
          </div>

          <div class="center muted tiny">
            atau buat akun baru
          </div>
        `
        : ''
      }

      <div>
        <label class="b tiny" for="nm">
          Nama
        </label>

        <input id="nm"
          class="field"
          maxlength="24"
          placeholder="Nama kamu"
          autocomplete="off">

        <label class="b tiny" for="kl">
          Kelas
        </label>

        <input id="kl"
          class="field"
          maxlength="12"
          placeholder="Contoh: XII IPA 1"
          autocomplete="off">

        <div class="b tiny">
          Pilih avatar
        </div>

        <div class="avs">
          ${AV.map((a, i) => `
            <button
              data-act="av"
              data-i="${i}"
              class="${i === avPick ? 'on' : ''}">
              ${a}
            </button>
          `).join('')}
        </div>

        <button class="btn block"
          data-act="login">
          Mulai petualangan ➜
        </button>
      </div>
    </div>
  `;
}

function enter(id) {
  U = DB.users[id];

  if (!U) return;

  DB.cur = id;

  if (U.last !== today()) {
    const y = ymd(new Date(Date.now() - 864e5));

    U.streak = U.last === y
      ? U.streak + 1
      : 1;

    U.last = today();
  }

  if (U.daily.d !== today()) {
    U.daily = {
      d: today(),
      read: 0,
      game: 0,
      right: 0,
      paid: 0
    };
  }

  checkBadges();
  save();

  $('#login').hidden = true;
  $('#app').hidden = false;

  refreshTop();
  go('home');
}

/* =========================================
   NAVIGASI
========================================= */

function go(t) {
  tab = t;

  $$('.nav button').forEach(b => {
    b.classList.toggle('on', b.dataset.go === t);
  });

  const v = {
    home: vHome,
    belajar: vBelajar,
    arena: vArena,
    hadiah: vHadiah,
    profil: vProfil
  }[t];

  $('#view').innerHTML = v();

  window.scrollTo(0, 0);

  if (t === 'belajar' && sub === 'lab') {
    updateLab();
  }
}

const ovTop = (title, right = '') => `
  <div class="ov-top">
    <button class="x" data-act="close"
      aria-label="Tutup">✕</button>

    <b style="flex:1;line-height:1.2">
      ${title}
    </b>

    ${right}
  </div>
`;

function openOv(html) {
  const o = $('#ov');

  o.innerHTML = `<div class="ov-in">${html}</div>`;
  o.hidden = false;
  o.scrollTop = 0;
}

function closeOv() {
  if (typeof Games !== 'undefined' && Games.stop) {
    Games.stop();
  }

  $('#ov').hidden = true;
  go(tab);
}

/* =========================================
   BERANDA
========================================= */

function vHome() {
  const nx = MODULES.findIndex(
    (_, i) => !U.read.includes(i)
  );

  const within = U.xp % 100;
  const d = U.daily;

  const tasks = [
    ['read', '📖 Selesaikan 1 modul'],
    ['game', '🎮 Mainkan 1 game di Arena'],
    ['right', '🎯 Jawab benar 5 soal']
  ];

  const feat = [
    'kilat',
    'ohm',
    'rakit'
  ][new Date().getDate() % 3];

  return `
    <div class="hero stack">

      <div>
        <div class="eyebrow">
          HALO, ${esc(U.name.toUpperCase())}!
        </div>

        <h1>
          ${U.av} ${rank(U)} · Level ${lvl(U)}
        </h1>
      </div>

      <div>
        <div class="bar">
          <i style="width:${within}%"></i>
        </div>

        <div class="row between tiny"
          style="margin-top:5px">

          <span>${within} / 100 XP</span>
          <span>🔥 Streak ${U.streak} hari</span>

        </div>
      </div>
    </div>

    <div class="sh">
      <h2>Misi Harian</h2>
      <span class="tag">+30 XP bonus</span>
    </div>

    <div class="card">

      ${tasks.map(([k, t]) => `
        <div class="task ${d[k] >= TG[k] ? 'done' : ''}">

          <div class="ck">
            ${d[k] >= TG[k] ? '✓' : ''}
          </div>

          <span style="flex:1">${t}</span>

          <small class="muted">
            ${Math.min(d[k], TG[k])}/${TG[k]}
          </small>

        </div>
      `).join('')}

    </div>

    <div class="sh">
      <h2>Game Hari Ini</h2>
      <span class="tag">Arena</span>
    </div>

    <button class="game ${
      { kilat: 'g1', ohm: 'g2', rakit: 'g3' }[feat]
    }"
      data-act="play"
      data-g="${feat}">

      <span class="ic">${GN[feat][1]}</span>

      <span>
        <b>${GN[feat][0]}</b>
        <small>
          Skor terbaikmu: ${U.best[feat] || 0}
          · Ketuk untuk main!
        </small>
      </span>

    </button>

    <div class="sh">
      <h2>Lanjutkan Belajar</h2>
    </div>

    <div class="card row">

      ${
        nx < 0
        ? `
          <span class="big" style="font-size:36px">
            🏆
          </span>

          <div style="flex:1">
            <b>Semua modul selesai!</b>
            <div class="tiny muted">
              Tantang Boss Evaluasi Akhir di Peta.
            </div>
          </div>

          <button class="btn sec"
            data-act="sub"
            data-s="peta">
            Peta
          </button>
        `
        : `
          <span style="font-size:36px">
            ${MODULES[nx].ic}
          </span>

          <div style="flex:1">
            <b>
              Modul ${nx + 1}: ${MODULES[nx].t}
            </b>

            <div class="tiny muted">
              ${MODULES[nx].desc}
            </div>
          </div>

          <button class="btn pri"
            data-act="mod"
            data-i="${nx}">
            Buka
          </button>
        `
      }

    </div>

    <div class="sh">
      <h2>Papan Peringkat</h2>
      <span class="tag">di perangkat ini</span>
    </div>

    <div class="card">
      ${lbHtml(5)}
    </div>
  `;
}

function lbHtml(n) {
  return board().slice(0, n).map((u, i) => `
    <div class="lb">

      <span class="n">
        ${['🥇', '🥈', '🥉'][i] || i + 1}
      </span>

      <span style="font-size:22px">
        ${u.av}
      </span>

      <span style="flex:1">
        ${esc(u.name)}
        <br>

        <small class="muted">
          ${esc(u.kelas || '-')}
        </small>
      </span>

      <b>${u.xp} XP</b>

    </div>
  `).join('');
}

/* =========================================
   MENU BELAJAR
========================================= */

function vBelajar() {
  const seg = `
    <div class="seg">

      ${
        [
          ['peta', '🗺️ Peta'],
          ['konsep', '🧠 Konsep'],
          ['lab', '🔬 Lab'],
          ['pustaka', '📚 Pustaka']
        ].map(([k, t]) => `
          <button
            class="${sub === k ? 'on' : ''}"
            data-act="sub"
            data-s="${k}">
            ${t}
          </button>
        `).join('')
      }

    </div>
  `;

  return `
    <div class="sh" style="margin-top:6px">
      <h2>Belajar</h2>
      <span class="tag">KELAS XII</span>
    </div>

    ${seg}

    ${
      {
        peta: vPeta,
        konsep: vKonsep,
        lab: vLab,
        pustaka: vPustaka
      }[sub]()
    }
  `;
}

/* =========================================
   PETA MODUL
========================================= */

function vPeta() {
  const cur = MODULES.findIndex(
    (_, i) => !U.read.includes(i)
  );

  const all = U.read.length === MODULES.length;

  const steps = MODULES.map((m, i) => {
    const done = U.read.includes(i);
    const open = i === 0 || U.read.includes(i - 1);
    const g = GM[i];

    return `
      <div class="step
        ${done ? 'done' : ''}
        ${i === cur ? 'cur' : ''}
        ${open ? '' : 'lock'}">

        <div class="dot">
          ${done ? '✓' : open ? m.ic : '🔒'}
        </div>

        <div class="card stack">

          <div>
            <h3>${i + 1}. ${m.t}</h3>
            <div class="tiny muted">${m.desc}</div>
          </div>

          <div class="row wrap">

            <button class="mini"
              data-act="mod"
              data-i="${i}"
              ${open ? '' : 'disabled'}>
              📖 Materi
            </button>

            <button class="mini g"
              data-act="play"
              data-g="${g.g}"
              data-m="${i}"
              ${done ? '' : 'disabled'}>
              ${GN[g.g][1]} ${GN[g.g][0]}
            </button>

          </div>

          ${
            done
            ? ''
            : `
              <div class="tiny muted">
                Game terbuka setelah modul selesai.
              </div>
            `
          }

        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="path">

      ${steps}

      <div class="step
        ${U.evalBest >= 7 ? 'done' : ''}
        ${all ? 'cur' : 'lock'}">

        <div class="dot">👑</div>

        <div class="card stack">

          <div>
            <h3>Boss: Evaluasi Akhir</h3>

            <div class="tiny muted">
              10 soal campuran. Lulus bila ≥ 7 benar.
              Rekor: ${U.evalBest}/10
            </div>
          </div>

          <button class="btn pri"
            data-act="boss"
            ${all ? '' : 'disabled'}>
            Tantang Boss
          </button>

          ${
            all
            ? ''
            : `
              <div class="tiny muted">
                Selesaikan semua modul dulu.
              </div>
            `
          }

        </div>
      </div>

    </div>
  `;
}

/* =========================================
   LABORATORIUM VIRTUAL
========================================= */

const PHET =
  'https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc';

function vLab() {
  return `
    <div class="card stack">

      <div class="tiny muted">
        Eksperimen virtual tegangan rendah.
        Ubah nilai dan amati arus serta hambatan total.
        Rangkaian nyata perlu pengawasan guru.
      </div>

      <div class="seg">

        ${
          [
            ['single', 'Tunggal'],
            ['seri', 'Seri'],
            ['paralel', 'Paralel']
          ].map(([k, t]) => `
            <button
              class="${LAB.mode === k ? 'on' : ''}"
              data-act="labmode"
              data-k="${k}">
              ${t}
            </button>
          `).join('')
        }

      </div>

      <svg viewBox="0 0 320 130"
        width="100%"
        role="img"
        aria-label="Ilustrasi rangkaian">

        <rect class="wire"
          x="30" y="25"
          width="260" height="80"
          rx="6"/>

        <rect id="flow"
          class="flow"
          x="30" y="25"
          width="260" height="80"
          rx="6"
          style="animation-duration:1s"/>

        <rect x="18" y="52"
          width="24" height="26"
          rx="4"
          fill="#fff"
          stroke="#5b4bff"
          stroke-width="3"/>

        <text x="30" y="70"
          text-anchor="middle"
          font-size="13"
          font-weight="800"
          fill="#5b4bff">V</text>

        <rect x="125" y="14"
          width="70" height="22"
          rx="5"
          fill="#fff"
          stroke="#00b8a9"
          stroke-width="3"/>

        <text x="160" y="30"
          text-anchor="middle"
          font-size="12"
          font-weight="800"
          fill="#008a7e">R₁</text>

        <g id="r2g">
          <rect x="125" y="94"
            width="70" height="22"
            rx="5"
            fill="#fff"
            stroke="#ff5d8f"
            stroke-width="3"/>

          <text x="160" y="110"
            text-anchor="middle"
            font-size="12"
            font-weight="800"
            fill="#ff5d8f">R₂</text>
        </g>

        <circle id="bulb"
          cx="290" cy="65"
          r="15"
          fill="#ffd34e"
          stroke="#d98c00"
          stroke-width="3"/>

      </svg>

      <div>
        <label class="tiny b">
          Tegangan V =
          <span id="lv">${LAB.V}</span> V
        </label>

        <input class="range"
          type="range"
          min="1" max="24"
          step="1"
          value="${LAB.V}"
          data-lab="V">
      </div>

      <div>
        <label class="tiny b">
          Hambatan R₁ =
          <span id="l1">${LAB.R1}</span> Ω
        </label>

        <input class="range"
          type="range"
          min="1" max="24"
          step="1"
          value="${LAB.R1}"
          data-lab="R1">
      </div>

      <div id="r2c">
        <label class="tiny b">
          Hambatan R₂ =
          <span id="l2">${LAB.R2}</span> Ω
        </label>

        <input class="range"
          type="range"
          min="1" max="24"
          step="1"
          value="${LAB.R2}"
          data-lab="R2">
      </div>

      <div class="lcd" id="lcd"></div>

      <a class="btn ghost block"
        href="${PHET}"
        target="_blank"
        rel="noopener">
        🔗 Buka simulasi PhET: Circuit Construction Kit DC
      </a>

    </div>
  `;
}

function updateLab() {
  const { mode, V, R1, R2 } = LAB;

  if (!$('#lcd')) return;

  const Rt =
    mode === 'single'
      ? R1
      : mode === 'seri'
        ? R1 + R2
        : R1 * R2 / (R1 + R2);

  const I = V / Rt;
  const P = V * I;

  $('#lv').textContent = V;
  $('#l1').textContent = R1;
  $('#l2').textContent = R2;

  $('#r2g').style.display =
    $('#r2c').style.display =
      mode === 'single' ? 'none' : '';

  $('#lcd').innerHTML = `
    R<sub>total</sub> = ${Rt.toFixed(2)} Ω
    <br>
    I = ${I.toFixed(2)} A
    · P = ${P.toFixed(1)} W
  `;

  $('#flow').style.animationDuration =
    Math.max(.2, 2.2 / Math.max(I, .3)) + 's';

  $('#bulb').style.opacity =
    Math.min(1, .25 + P / 120);
}

/* =========================================
   PUSTAKA
========================================= */

function vPustaka() {
  const ks = Object.keys(REFS);

  const li = r => (
    r.u
      ? `<a class="ref" href="${r.u}" target="_blank" rel="noopener">${r.f}</a>`
      : `<div class="ref">${r.f}</div>`
  );

  return `
    <div class="card">

      <h3 style="margin-bottom:6px">
        Daftar Pustaka
      </h3>

      <p class="tiny muted">
        Rujukan utama aplikasi ini. Sitasi dalam materi
        mengikuti daftar referensi yang disediakan.
      </p>

      <h4 style="margin:12px 0 2px;color:var(--pri)">
        📚 Buku
      </h4>

      ${ks.filter(k => REFS[k].t === 'b')
        .map(k => li(REFS[k])).join('')}

      <h4 style="margin:12px 0 2px;color:var(--pri)">
        📄 Jurnal
      </h4>

      ${ks.filter(k => REFS[k].t === 'j')
        .map(k => li(REFS[k])).join('')}

      <h4 style="margin:12px 0 2px;color:var(--pri)">
        🧪 Simulasi
      </h4>

      <a class="ref"
        href="${PHET}"
        target="_blank"
        rel="noopener">
        PhET Interactive Simulations.
        Circuit Construction Kit: DC.
        University of Colorado Boulder.
      </a>

    </div>
  `;
}

/* =========================================
   PETA KONSEP
========================================= */

function conceptMap(i) {
  const m = MAPS[i];

  return `
    <div class="cm">

      <div class="cm-root">
        ${m.root}
      </div>

      <div class="cm-tree">

        ${m.br.map((b, k) => `
          <div class="cm-b cm-${k % 4}">

            <div class="cm-lk">
              ${b.l}
            </div>

            <span class="cm-n">
              ${b.n}
            </span>

            <div class="cm-ch">
              ${b.c.map(c => `
                <span>${c}</span>
              `).join('')}
            </div>

          </div>
        `).join('')}

      </div>
    </div>
  `;
}

function vKonsep() {
  const cols = [
    '#5b4bff',
    '#00a89a',
    '#ef4f86',
    '#e59a00',
    '#7b5cff',
    '#ff7a45'
  ];

  return `
    <div class="card stack">

      <div>
        <h3 style="color:var(--pri)">
          🧠 Peta Konsep Listrik Arus Searah
        </h3>

        <p class="tiny muted">
          Alur besar enam modul. Ketuk sebuah konsep
          untuk membuka materinya.
        </p>
      </div>

      <div class="cm-root">
        Listrik Arus Searah
      </div>

      <div class="cm-chain">

        ${MODULES.map((m, i) => `
          ${
            i
              ? `
                <div class="cm-arrow">
                  <b>↓</b>
                  ${MASTER[i - 1]}
                </div>
              `
              : `
                <div class="cm-arrow">
                  <b>↓</b>
                  dimulai dari
                </div>
              `
          }

          <button class="cm-mod"
            style="--c:${cols[i]}"
            data-act="mod"
            data-i="${i}">

            <span class="e">
              ${m.ic}
            </span>

            <span>
              ${i + 1}. ${m.t}

              <small>
                ${MAPS[i].br.map(b => b.n).join(' · ')}
              </small>
            </span>

          </button>
        `).join('')}

      </div>
    </div>
  `;
}

/* =========================================
   PEMBACA MATERI
========================================= */

function openMod(i) {
  const m = MODULES[i];

  const rfs = m.rf
    .map(r => REFS[r[0]])
    .filter(Boolean);

  openOv(`
    ${ovTop(`${m.ic} ${m.t}`)}

    <div class="bar" style="margin:-4px 0 14px">
      <i id="rp" style="width:0"></i>
    </div>

    <div class="stack">

      <!-- TUJUAN PEMBELAJARAN -->
      <div class="card">

        <h3 style="color:var(--pri);margin-bottom:6px">
          🎯 Tujuan belajar
        </h3>

        ${m.goals.map(g => `
          <p>• ${g}</p>
        `).join('')}

      </div>

      <!-- PETA KONSEP -->
      <div class="card">

        <h3 style="color:var(--pri);margin-bottom:10px">
          🧠 Peta konsep
        </h3>

        ${conceptMap(i)}

      </div>

      <!-- MATERI -->
      ${m.secs.map(s => `
        <div class="card sec">

          <h3>${s[0]}</h3>

          <p>${s[1]}</p>

        </div>
      `).join('')}

      <!-- RUMUS -->
      <div class="card">

        <h3 style="color:var(--pri)">
          📐 Rumus penting
        </h3>

        ${m.eq.map(e => `
          <div class="eq">

            <b>${e[1]}</b>

            <small>
              ${e[0]}
              ${e[2] ? ' · ' + e[2] : ''}
            </small>

          </div>
        `).join('')}

      </div>

      <!-- CONTOH SOAL -->
      <div class="card">

        <h3 style="color:var(--pri);margin-bottom:6px">
          ✏️ Contoh soal
        </h3>

        <p>${m.ex[0]}</p>

        <button class="btn ghost block"
          style="margin-top:10px"
          data-act="reveal">
          Lihat pembahasan
        </button>

        <div class="note ok"
          style="margin-top:10px"
          hidden>
          ${m.ex[1]}
        </div>

      </div>

      <!-- SALAH KAPRAH DAN PENERAPAN -->
      <div class="card">

        <h3 style="color:var(--bad);margin-bottom:6px">
          ⚠️ Salah kaprah
        </h3>

        ${m.mk.map(x => `
          <div class="note bad" style="margin-bottom:8px">
            ${x}
          </div>
        `).join('')}

        <h3 style="color:var(--sec);margin:10px 0 6px">
          🔧 Di kehidupan sehari-hari
        </h3>

        ${m.ap.map(x => `
          <p>• ${x}</p>
        `).join('')}

      </div>

      <!-- RINGKASAN -->
      <div class="note">
        <b>Ringkasan:</b>
        ${m.sum}
      </div>

      <!-- SUMBER -->
      <div class="card">

        <h3 style="color:var(--pri);margin-bottom:4px">
          📚 Sumber
        </h3>

        ${rfs.map(r => (
          r.u
            ? `
              <a class="ref"
                href="${r.u}"
                target="_blank"
                rel="noopener">
                ${r.f}
              </a>
            `
            : `
              <div class="ref">
                ${r.f}
              </div>
            `
        )).join('')}

      </div>

      <!-- CEK PEMAHAMAN -->
      <button class="btn block"
        data-act="cek"
        data-i="${i}">

        ${
          U.read.includes(i)
            ? '🔄 Ulangi cek pemahaman'
            : '✅ Cek pemahaman (3 soal) & selesaikan modul'
        }

      </button>

    </div>
  `);
}
/* =========================================
   ARENA PERMAINAN
========================================= */

function vArena() {
  const card = (c, g, desc) => `
    <button class="game ${c}"
      data-act="play"
      data-g="${g}">

      <span class="ic">
        ${GN[g][1]}
      </span>

      <span>
        <b>${GN[g][0]}</b>

        <small>
          ${desc}
          <br>
          🏅 Skor terbaik: ${U.best[g] || 0}
        </small>
      </span>

    </button>
  `;

  return `
    <div class="hero">

      <div class="eyebrow">
        ARENA LISTRIK
      </div>

      <h1>
        Main, menang,
        <br>
        dapat XP! 🎮
      </h1>

      <p>
        Pilih latihan sesuai materi, dapatkan
        umpan balik langsung, dan kumpulkan XP
        dari jawabanmu.
      </p>

    </div>

    <div class="sh">
      <h2>Pilih Game</h2>
    </div>

    ${card(
      'g1',
      'kilat',
      '60 detik, 3 nyawa, kombo sampai ×5'
    )}

    ${card(
      'g2',
      'ohm',
      'Atur V atau R agar arus tepat sasaran'
    )}

    ${card(
      'g3',
      'rakit',
      'Susun seri/paralel hingga R total tepat'
    )}

    <button class="game g4"
      data-act="boss">

      <span class="ic">👑</span>

      <span>
        <b>Boss: Evaluasi Akhir</b>

        <small>
          10 soal campuran · rekor ${U.evalBest}/10

          ${
            U.read.length < MODULES.length
              ? '<br>🔒 Selesaikan semua modul dulu'
              : ''
          }
        </small>
      </span>

    </button>

    <div class="sh">
      <h2>Papan Peringkat</h2>
    </div>

    <div class="card">
      ${lbHtml(5)}
    </div>
  `;
}

/* =========================================
   HADIAH DAN LENCANA
========================================= */

function vHadiah() {
  return `
    <div class="hero center">

      <div class="big">🏆</div>

      <h1>Koleksi Pencapaian</h1>

      <p style="margin:auto">
        ${U.badges.length} dari ${BADGES.length}
        lencana terkumpul
      </p>

    </div>

    <div class="grid2" style="margin-top:12px">

      <div class="card stat">
        <b>${U.xp}</b>
        <span>Total XP</span>
      </div>

      <div class="card stat">
        <b>🔥 ${U.streak}</b>
        <span>Hari beruntun</span>
      </div>

      <div class="card stat">
        <b>${U.read.length}/${MODULES.length}</b>
        <span>Modul selesai</span>
      </div>

      <div class="card stat">
        <b>${U.stats.right}</b>
        <span>Jawaban benar</span>
      </div>

    </div>

    <div class="sh">
      <h2>Lencana</h2>
    </div>

    <div class="stack">

      ${BADGES.map(b => {
        const g = U.badges.includes(b.id);

        return `
          <div class="card badge ${g ? '' : 'lk'}">

            <div class="bi">
              ${b.ic}
            </div>

            <div style="flex:1">
              <b>${b.n}</b>

              <div class="tiny muted">
                ${b.d}
              </div>
            </div>

            <span>
              ${g ? '✅' : '🔒'}
            </span>

          </div>
        `;
      }).join('')}

    </div>

    <div class="sh">
      <h2>Papan Peringkat</h2>
    </div>

    <div class="card">
      ${lbHtml(10)}
    </div>
  `;
}

/* =========================================
   PROFIL
========================================= */

function vProfil() {
  const acc = U.stats.ans
    ? Math.round(U.stats.right / U.stats.ans * 100)
    : 0;

  return `
    <div class="card row">

      <span style="font-size:48px">
        ${U.av}
      </span>

      <div style="flex:1">

        <h2>${esc(U.name)}</h2>

        <div class="muted tiny">
          ${esc(U.kelas || '-')}
          · ${rank(U)}
          · Level ${lvl(U)}
        </div>

      </div>

    </div>

    <div class="grid2" style="margin-top:12px">

      <div class="card stat">
        <b>${U.stats.games}</b>
        <span>Game dimainkan</span>
      </div>

      <div class="card stat">
        <b>${acc}%</b>
        <span>Akurasi jawaban</span>
      </div>

      <div class="card stat">
        <b>${U.evalBest}/10</b>
        <span>Rekor evaluasi</span>
      </div>

      <div class="card stat">
        <b>${U.badges.length}</b>
        <span>Lencana</span>
      </div>

    </div>

    <div class="card stack" style="margin-top:12px">

      <p class="tiny muted">
        Progres disimpan di browser perangkat ini.
        Bila data browser dihapus atau berganti
        perangkat, progres tidak ikut berpindah.
      </p>

      <button class="btn pri block"
        data-act="logout">
        🔄 Ganti pengguna
      </button>

      <button class="btn ghost block"
        data-act="reset">
        Reset progres akun ini
      </button>

    </div>
  `;
}

/* =========================================
   PENGENDALI TOMBOL
========================================= */

const A = {

  av: d => {
    avPick = +d.i;

    $$('.avs button').forEach((b, k) => {
      b.classList.toggle('on', k === avPick);
    });
  },

  login: () => {
    const name = $('#nm').value.trim();
    const kelas = $('#kl').value.trim();

    if (!name) {
      toast('Isi nama dulu ya');
      $('#nm').focus();
      return;
    }

    const id = (name + '|' + kelas).toLowerCase();

    if (!DB.users[id]) {
      DB.users[id] = newUser(
        name,
        kelas,
        AV[avPick]
      );
    }

    enter(id);
  },

  enter: d => enter(d.id),

  logout: renderLogin,

  reset: () => {
    if (confirm('Hapus seluruh progres akun ini?')) {
      const { name, kelas, av } = U;

      DB.users[DB.cur] = U =
        newUser(name, kelas, av);

      save();
      refreshTop();
      go('profil');
    }
  },

  sub: d => {
    sub = d.s;

    if (tab !== 'belajar') {
      tab = 'belajar';
    }

    go('belajar');
  },

  labmode: d => {
    LAB.mode = d.k;
    go('belajar');
  },

  mod: d => openMod(+d.i),

  close: closeOv,

  reveal: (d, el) => {
    el.nextElementSibling.hidden =
      !el.nextElementSibling.hidden;
  },

  cek: d => Games.quiz({
    title: 'Cek: ' + MODULES[+d.i].t,
    mods: [+d.i],
    n: 3,
    mode: 'cek',
    manual: 1,
    mi: +d.i
  }),

  play: d => Games.play(
    d.g,
    d.m === undefined ? undefined : +d.m
  ),

  boss: () => {
    if (U.read.length < MODULES.length) {
      toast('🔒 Selesaikan semua modul dulu');
      return;
    }

    Games.quiz({
      title: 'Boss: Evaluasi Akhir',
      n: 10,
      mode: 'eval',
      manual: 1
    });
  },

  platformer: () => openPlatformer(),

  ans: d => Games.ans(+d.i),

  nextq: () => Games.next(),

  again: () => Games.last && Games.last(),

  lock: () => toast(
    '🔒 Selesaikan modul sebelumnya dulu'
  )

};

/* =========================================
   INTEGRASI PLATFORMER
========================================= */

function openPlatformer() {
  const overlay =
    document.getElementById('platformerOverlay');

  if (!overlay) return;

  overlay.hidden = false;

  document.body.classList.add('platformer-open');
}

function closePlatformer() {
  const overlay =
    document.getElementById('platformerOverlay');

  if (!overlay) return;

  overlay.hidden = true;

  document.body.classList.remove('platformer-open');
}

document.getElementById('closePlatformer')
  ?.addEventListener('click', closePlatformer);

window.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closePlatformer();
  }
});

window.addEventListener('message', e => {

  if (
    e.origin !== window.location.origin ||
    !e.data ||
    e.data.type !== 'electro-platformer-finish'
  ) {
    return;
  }

  if (!U) return;

  const score = Math.max(
    0,
    Number(e.data.score) || 0
  );

  const reward = Math.max(
    10,
    Math.min(
      50,
      Math.round(score / 1000) * 10
    )
  );

  U.xp += reward;
  U.stats.games++;

  daily('game');
  checkBadges();

  save();
  refreshTop();

  toast(
    `Platformer selesai! +${reward} XP masuk ke akun ELECTRO QUEST.`
  );

});

/* =========================================
   EVENT LISTENER
========================================= */

document.addEventListener('click', e => {

  const t = e.target.closest('[data-act]');

  if (t && A[t.dataset.act]) {
    A[t.dataset.act](t.dataset, t);
  }

  const n = e.target.closest('.nav button');

  if (n) {
    go(n.dataset.go);
  }

});

document.addEventListener('input', e => {

  const k = e.target.dataset.lab;

  if (k) {
    LAB[k] = +e.target.value;
    updateLab();
  }

});

$('#ov').addEventListener('scroll', e => {

  const b = $('#rp');
  const o = e.target;

  if (b) {
    b.style.width =
      Math.min(
        100,
        o.scrollTop /
        Math.max(1, o.scrollHeight - o.clientHeight) * 100
      ) + '%';
  }

});

/* =========================================
   MEMULAI APLIKASI
========================================= */

if (DB.cur && DB.users[DB.cur]) {
  enter(DB.cur);
} else {
  renderLogin();
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .catch(() => {});
  });
}
