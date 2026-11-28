
'use strict';

/* ELECTRO QUEST — MESIN KUIS DAN MINI-GAME */

const Games = (() => {

  const G = {
    stop: null,
    last: null
  };

  const stars = (n, max) =>
    '★'.repeat(n) + '☆'.repeat(max - n);

  function result({
    title,
    icon,
    line,
    xp,
    st,
    extra = '',
    again
  }) {
    G.last = again || null;

    openOv(`
      ${ovTop(title)}

      <div class="card center stack">

        <div class="big">${icon}</div>

        <h2>${line}</h2>

        <div style="font-size:32px;color:var(--amb)">
          ${stars(st, 3)}
        </div>

        <div>
          <span class="chip">⭐ +${xp} XP</span>
        </div>

        ${extra}

        ${
          again
            ? '<button class="btn block" data-act="again">🔁 Main lagi</button>'
            : ''
        }

        <button class="btn ghost block" data-act="close">
          Selesai
        </button>

      </div>
    `);

    confetti();
  }


  /* =====================================
     MESIN KUIS
  ===================================== */

  function quiz(o) {

    const pool = shuf(
      QB.filter(q => !o.mods || o.mods.includes(q.m))
    );

    const list = o.time
      ? pool.concat(shuf(pool))
      : pool.slice(0, o.n);

    let i = 0;
    let sc = 0;
    let ok = 0;
    let ans = 0;
    let hp = o.hearts || 0;
    let combo = 0;
    let left = o.time || 0;
    let tm = null;
    let lock = 0;
    let done = 0;
    let cur = null;

    const hud = () => {

      if (!$('#qs')) return;

      $('#qs').textContent = '⭐ ' + sc;

      if (o.time) {
        $('#qt').textContent = '⏱ ' + left;
      }

      if (o.hearts) {
        $('#qh').textContent =
          '❤️'.repeat(Math.max(hp, 0)) +
          '🖤'.repeat(Math.max(o.hearts - hp, 0));
      }

    };


    const end = () => {

      if (done) return;

      done = 1;

      clearInterval(tm);

      U.stats.ans += ans;
      U.stats.right += ok;

      daily('right', ok);

      let xp;
      let st;
      let line;
      let icon = '🎉';
      let extra = '';

      if (o.mode === 'kilat') {

        xp = Math.min(40, Math.round(sc / 10));

        st =
          ok >= 12 ? 3 :
          ok >= 7 ? 2 : 1;

        line = `${ok} jawaban benar`;

        gameDone('kilat', sc);

      } else if (o.mode === 'eval') {

        xp = ok * 6 + (ok >= 7 ? 20 : 0);

        st =
          ok >= 9 ? 3 :
          ok >= 7 ? 2 : 1;

        U.evalBest = Math.max(U.evalBest, ok);

        gameDone('eval', ok);

        line = ok >= 7
          ? `Boss dikalahkan! ${ok}/10`
          : `Skor ${ok}/10`;

        icon = ok >= 7 ? '👑' : '💪';

        extra = `
          <div class="note ${ok >= 7 ? 'ok' : ''}">
            ${
              ok >= 7
                ? 'Lulus! Pemahamanmu sangat baik.'
                : 'Perlu minimal 7 benar. Baca ulang modul yang masih sulit lalu coba lagi.'
            }
          </div>
        `;

      } else {

        const pass = ok >= 2;

        xp = ok * 5;

        st =
          ok === 3 ? 3 :
          pass ? 2 : 1;

        line = `${ok}/3 benar`;

        icon = pass ? '✅' : '📖';

        if (pass && !U.read.includes(o.mi)) {

          U.read.push(o.mi);

          xp += 30;

          daily('read');

          extra = `
            <div class="note ok">
              Modul selesai! +30 XP bonus.
              Game modul ini sudah terbuka di Peta.
            </div>
          `;

        } else if (!pass) {

          extra = `
            <div class="note">
              Perlu minimal 2 benar.
              Baca ulang bagian yang belum jelas lalu coba lagi.
            </div>
          `;

        }

      }

      award(xp);

      result({
        title: o.title,
        icon,
        line,
        xp,
        st,
        extra,
        again: () => quiz(o)
      });

    };


    const draw = () => {

      if (done) return;

      if (!$('#qb')) {
        done = 1;
        clearInterval(tm);
        return;
      }

      if (
        i >= list.length ||
        (o.hearts && hp <= 0)
      ) {
        return end();
      }

      const q = list[i];

      const opts = shuf(
        q.a.map((x, k) => ({
          x,
          ok: k === q.c
        }))
      );

      cur = { q, opts };

      lock = 0;

      $('#qb').innerHTML = `

        <div class="tiny muted">
          ${
            o.time
              ? 'Kombo ×' + Math.min(combo + 1, 5)
              : 'Soal ' + (i + 1) + ' dari ' + list.length
          }
        </div>

        <div class="q">
          ${q.q}
        </div>

        ${
          opts.map((p, k) => `
            <button class="opt"
              data-act="ans"
              data-i="${k}">

              ${String.fromCharCode(65 + k)}. ${p.x}

            </button>
          `).join('')
        }

        <div id="fb"></div>
      `;

      hud();

    };


    G.ans = k => {

      if (lock || done || !cur || !cur.opts[k]) return;

      lock = 1;

      ans++;

      const good = cur.opts[k].ok;

      $$('#qb .opt').forEach((b, j) => {

        b.disabled = true;

        if (cur.opts[j].ok) {
          b.classList.add('ok');
        } else if (j === k) {
          b.classList.add('bad');
        }

      });

      if (good) {

        ok++;
        combo++;

        sc += 10 * Math.min(combo, 5);

      } else {

        combo = 0;

        if (o.hearts) hp--;

      }

      hud();

      const fb = $('#fb');

      fb.innerHTML = `

        <div class="note ${good ? 'ok' : 'bad'}"
          style="margin-top:8px">

          <b>${good ? 'Benar!' : 'Belum tepat.'}</b>

          ${cur.q.why}

        </div>

        ${
          o.manual
            ? `
              <button class="btn pri block"
                style="margin-top:12px"
                data-act="nextq">

                ${i + 1 >= list.length
                  ? 'Lihat hasil'
                  : 'Lanjut ➜'}

              </button>
            `
            : ''
        }

      `;

      if (!o.manual) {

        setTimeout(
          () => G.next && G.next(),
          good ? 600 : 1700
        );

      }

    };


    G.next = () => {

      if (done) return;

      i++;

      draw();

    };


    if (G.stop) G.stop();

    G.stop = () => clearInterval(tm);

    G.last = () => quiz(o);

    openOv(
      ovTop(
        o.title,
        `
          <span class="chip" id="qs"></span>

          ${
            o.time
              ? '<span class="chip" id="qt"></span>'
              : ''
          }

          ${
            o.hearts
              ? '<span class="chip" id="qh"></span>'
              : ''
          }
        `
      ) +
      '<div id="qb"></div>'
    );

    if (o.time) {

      tm = setInterval(() => {

        if (!$('#qs')) {
          clearInterval(tm);
          return;
        }

        left--;

        hud();

        if (left <= 0) end();

      }, 1000);

    }

    draw();

  }


  /* =====================================
     MINI-GAME 1: PAS-KAN ARUS
  ===================================== */

  function ohm() {

    let r = 0;
    let pts = 0;
    let att = 0;

    let mode, R, V, I, x;
    let busy = 0;

    const gen = () => {

      att = 0;
      busy = 0;

      for (;;) {

        mode = Math.random() < .5 ? 'V' : 'R';

        if (mode === 'V') {

          R = pick([2, 3, 4, 5, 6, 8, 10, 12]);

          I = pick([.5, 1, 1.5, 2, 2.5, 3]);

          V = I * R;

          if (
            V >= 1 &&
            V <= 24 &&
            (V * 2) % 1 === 0
          ) break;

        } else {

          V = pick([6, 9, 12, 18, 24]);

          I = pick([.5, 1, 1.5, 2, 3, 4]);

          R = V / I;

          if (
            R >= 1 &&
            R <= 24 &&
            (R * 2) % 1 === 0
          ) break;

        }

      }

      x = 12;

    };


    const cur = () =>
      mode === 'V' ? x / R : V / x;


    const live = () => {

      const i = cur();

      $('#ol').innerHTML =
        mode === 'V'
          ? `I = V/R = ${x}/${R} = ${i.toFixed(2)} A`
          : `I = V/R = ${V}/${x} = ${i.toFixed(2)} A`;

      $('#ox').textContent = x;

      $('#ob').style.opacity =
        Math.min(1, .2 + i / 4);

    };


    const draw = () => {

      $('#ob2').innerHTML = `

        <div class="tiny muted">
          Putaran ${r + 1} dari 5 · Poin ${pts}
        </div>

        <div class="q">
          Atur ${mode === 'V' ? 'tegangan V' : 'hambatan R'}
          agar arus tepat
          <span style="color:var(--pri)">${I} A</span>
        </div>

        <div class="card stack">

          <div class="row between">

            <b>
              ${
                mode === 'V'
                  ? 'R tetap = ' + R + ' Ω'
                  : 'V tetap = ' + V + ' V'
              }
            </b>

            <span id="ob" style="font-size:38px">
              💡
            </span>

          </div>

          <div>

            <label class="tiny b">

              ${mode === 'V' ? 'Tegangan V' : 'Hambatan R'}
              = <span id="ox"></span>
              ${mode === 'V' ? 'V' : 'Ω'}

            </label>

            <input id="os"
              class="range"
              type="range"
              min="1"
              max="24"
              step="0.5"
              value="${x}">

          </div>

          <div class="lcd" id="ol"></div>

          <button class="btn block"
            data-act="okey">
            🔒 Kunci jawaban
          </button>

          <div id="fb"></div>

        </div>

      `;

      $('#os').oninput = e => {

        x = +e.target.value;

        live();

      };

      live();

    };


    const fin = () => {

      const xp = Math.round(pts / 150 * 40);

      const st =
        pts >= 120 ? 3 :
        pts >= 70 ? 2 : 1;

      award(xp);

      gameDone('ohm', pts);

      result({
        title: 'Pas-kan Arus',
        icon: '🎛️',
        line: `${pts} poin`,
        xp,
        st,
        again: ohm
      });

    };


    A.okey = () => {

      if (busy) return;

      const hit = Math.abs(cur() - I) < .005;

      const fb = $('#fb');

      if (hit) {

        busy = 1;

        const p = Math.max(10, 30 - 10 * att);

        pts += p;

        fb.innerHTML = `
          <div class="note ok" style="margin-top:8px">
            Tepat! +${p} poin
          </div>
        `;

      } else {

        att++;

        if (att < 3) {

          fb.innerHTML = `
            <div class="note bad" style="margin-top:8px">

              Arus kamu ${cur().toFixed(2)} A,
              target ${I} A.

              Ingat <i>I</i> = <i>V</i>/<i>R</i>.

              Coba lagi (${3 - att} kesempatan).

            </div>
          `;

          return;

        }

        busy = 1;

        fb.innerHTML = `
          <div class="note bad" style="margin-top:8px">
            Jawaban:
            ${
              mode === 'V'
                ? 'V = I·R = ' + V
                : 'R = V/I = ' + R
            }.
          </div>
        `;

      }

      setTimeout(() => {

        if (!$('#ob2')) return;

        r++;

        if (r >= 5) {
          fin();
        } else {
          gen();
          draw();
        }

      }, 1100);

    };


    G.stop = () => {};

    G.last = ohm;

    openOv(
      ovTop('🎛️ Pas-kan Arus') +
      '<div id="ob2"></div>'
    );

    gen();
    draw();

  }


  /* =====================================
     MINI-GAME 2: RAKIT HAMBATAN
  ===================================== */

  function rakit() {

    const VAL = [2, 3, 4, 6, 12];

    const calc = (v, m) =>
      m === 'seri'
        ? v.reduce((a, b) => a + b, 0)
        : 1 / v.reduce((a, b) => a + 1 / b, 0);

    let r = 0;
    let pts = 0;
    let att = 0;

    let target, sol, smode;
    let sel = new Set();
    let md = 'seri';
    let busy = 0;


    const gen = () => {

      att = 0;
      busy = 0;

      sel = new Set();

      md = 'seri';

      sol = shuf(VAL).slice(
        0,
        2 + (Math.random() * 2 | 0)
      );

      smode = pick(['seri', 'paralel']);

      target = +calc(sol, smode).toFixed(2);

    };


    const cur = () =>
      sel.size ? calc([...sel], md) : 0;


    const draw = () => {

      $('#rb').innerHTML = `

        <div class="tiny muted">
          Putaran ${r + 1} dari 5 · Poin ${pts}
        </div>

        <div class="q">
          Susun resistor agar R total =
          <span style="color:var(--pri)">
            ${target} Ω
          </span>
        </div>

        <div class="card stack">

          <div class="tiny muted">
            Pilih 2 atau lebih resistor,
            lalu tentukan susunannya.
          </div>

          <div>

            ${
              VAL.map(v => `
                <button class="chipsel
                  ${sel.has(v) ? 'on' : ''}"
                  data-act="rtog"
                  data-v="${v}">

                  ${v} Ω

                </button>
              `).join('')
            }

          </div>

          <div class="seg">

            <button
              class="${md === 'seri' ? 'on' : ''}"
              data-act="rmode"
              data-k="seri">

              Seri

            </button>

            <button
              class="${md === 'paralel' ? 'on' : ''}"
              data-act="rmode"
              data-k="paralel">

              Paralel

            </button>

          </div>

          <div class="lcd">

            R<sub>total</sub> =
            ${sel.size ? cur().toFixed(2) : '–'} Ω

          </div>

          <button class="btn block"
            data-act="rkey"
            ${sel.size >= 2 ? '' : 'disabled'}>

            🔒 Kunci jawaban

          </button>

          <div id="fb"></div>

        </div>

      `;

    };


    const fin = () => {

      const xp = Math.round(pts / 150 * 40);

      const st =
        pts >= 120 ? 3 :
        pts >= 70 ? 2 : 1;

      award(xp);

      gameDone('rakit', pts);

      result({
        title: 'Rakit Hambatan',
        icon: '🧩',
        line: `${pts} poin`,
        xp,
        st,
        again: rakit
      });

    };


    A.rtog = d => {

      if (busy) return;

      const v = +d.v;

      if (sel.has(v)) {
        sel.delete(v);
      } else {
        sel.add(v);
      }

      draw();

    };


    A.rmode = d => {

      if (busy) return;

      md = d.k;

      draw();

    };


    A.rkey = () => {

      if (busy) return;

      const fb = $('#fb');

      if (Math.abs(cur() - target) < .015) {

        busy = 1;

        const p = Math.max(10, 30 - 10 * att);

        pts += p;

        fb.innerHTML = `
          <div class="note ok" style="margin-top:8px">
            Tepat! +${p} poin
          </div>
        `;

      } else {

        att++;

        if (att < 3) {

          fb.innerHTML = `
            <div class="note bad" style="margin-top:8px">

              R total kamu ${cur().toFixed(2)} Ω.

              Seri menjumlahkan, paralel
              selalu lebih kecil dari yang terkecil.

              Coba lagi (${3 - att} kesempatan).

            </div>
          `;

          return;

        }

        busy = 1;

        fb.innerHTML = `
          <div class="note bad" style="margin-top:8px">

            Salah satu jawaban:
            ${sol.join(' Ω, ')} Ω disusun ${smode}.

          </div>
        `;

      }

      setTimeout(() => {

        if (!$('#rb')) return;

        r++;

        if (r >= 5) {
          fin();
        } else {
          gen();
          draw();
        }

      }, 1200);

    };


    G.stop = () => {};

    G.last = rakit;

    openOv(
      ovTop('🧩 Rakit Hambatan') +
      '<div id="rb"></div>'
    );

    gen();
    draw();

  }


  /* =====================================
     MEMILIH PERMAINAN
  ===================================== */

  function play(g, m) {

    if (g === 'kilat') {

      quiz({
        title: '⚡ Kilat Kuis',
        mode: 'kilat',
        time: 60,
        hearts: 3,
        mods: m === undefined ? null : GM[m].m
      });

    } else if (g === 'ohm') {

      ohm();

    } else {

      rakit();

    }

  }


  return Object.assign(G, {
    quiz,
    play
  });

})();
