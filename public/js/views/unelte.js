// Unelte pentru tabla interactivă: roata cu nume, cronometru, semaforul zgomotului, grupe.
// Totul rulează în browser; nimic nu se trimite la server (nici sunetul de la microfon).
import { api } from '../api.js';
import { h, pageHead, toast } from '../ui.js';
import { avatar } from '../avatar.js';

const UNELTE = [
  ['roata', '🎡', 'Roata cu nume'],
  ['ceas', '⏱️', 'Cronometru'],
  ['semafor', '🚦', 'Semaforul zgomotului'],
  ['grupe', '👥', 'Grupe'],
];
const CULORI = ['#e5484d', '#f59e0b', '#1fa463', '#2563eb', '#8b5cf6', '#ec4899', '#0ea5e9', '#84cc16', '#f97316', '#14b8a6'];
const NUME_GRUPE = ['Albinele', 'Bufnițele', 'Delfinii', 'Ursuleții', 'Vulpițele', 'Iepurașii', 'Pinguinii', 'Fluturii', 'Leuții', 'Broscuțele'];
const ICON_GRUPE = ['🐝', '🦉', '🐬', '🐻', '🦊', '🐰', '🐧', '🦋', '🦁', '🐸'];

const numeScurt = (s) => `${s.first_name} ${s.last_name ? `${s.last_name[0]}.` : ''}`.trim();
const amesteca = (a) => {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
};

// ---------- sunete scurte, fără fișiere ----------
let audio;
function ton(frecventa, durata = 0.15, cand = 0, volum = 0.2, tip = 'sine') {
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator();
    const g = audio.createGain();
    o.type = tip;
    o.frequency.value = frecventa;
    const t = audio.currentTime + cand;
    g.gain.setValueAtTime(volum, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + durata);
    o.connect(g).connect(audio.destination);
    o.start(t);
    o.stop(t + durata);
  } catch {
    /* fără sunet */
  }
}
const fanfara = () => [523, 659, 784, 1047].forEach((f, i) => ton(f, 0.25, i * 0.12, 0.25, 'triangle'));

export async function unelte({ params }) {
  const d = await api.get(`/classes/${params.id}`);
  const c = d.class;
  const cheieAbsenti = `unelte:absenti:${c.id}:${new Date().toISOString().slice(0, 10)}`;
  const absenti = new Set(JSON.parse(sessionStorage.getItem(cheieAbsenti) || '[]'));
  const prezenti = () => d.students.filter((s) => !absenti.has(s.id));
  let unealta = localStorage.getItem('unelte:ultima') || 'roata';
  let oprire = () => {};

  const scena = h('div', { class: 'unelte-scena' });
  const file = h('div', { class: 'unelte-file' });
  const absentiBox = h('details', { class: 'unelte-absenti' });

  function deseneazaAbsenti() {
    absentiBox.replaceChildren(
      h('summary', {}, `🙋 Prezenți azi: ${prezenti().length} din ${d.students.length}`, absenti.size ? h('span', { class: 'muted' }, ` · lipsesc ${absenti.size}`) : null),
      h('p', { class: 'muted small' }, 'Apasă pe elevii care lipsesc azi: nu mai apar la roată și la grupe.'),
      h('div', { class: 'chips' }, d.students.map((s) =>
        h('button', { class: `chip ${absenti.has(s.id) ? 'off' : ''}`, onclick: () => {
          absenti.has(s.id) ? absenti.delete(s.id) : absenti.add(s.id);
          sessionStorage.setItem(cheieAbsenti, JSON.stringify([...absenti]));
          deseneazaAbsenti();
          arata(unealta);
        } }, numeScurt(s)))),
    );
  }

  function arata(id) {
    oprire();
    oprire = () => {};
    unealta = id;
    localStorage.setItem('unelte:ultima', id);
    file.replaceChildren(...UNELTE.map(([k, ic, t]) => h('button', { class: `unelte-fila ${k === id ? 'aleasa' : ''}`, onclick: () => arata(k) }, h('span', { class: 'ic' }, ic), t)));
    const fn = { roata, ceas, semafor, grupe }[id];
    const r = fn(scena);
    if (typeof r === 'function') oprire = r;
  }

  // ================= roata =================
  function roata(el) {
    let lista = prezenti();
    const scoase = new Set();
    const canvas = h('canvas', { class: 'roata-canvas', width: 900, height: 900 });
    const rezultat = h('div', { class: 'roata-rezultat' });
    const scoateBifa = h('input', { type: 'checkbox', checked: localStorage.getItem('unelte:roata-scoate') !== '0', onchange: (e) => localStorage.setItem('unelte:roata-scoate', e.target.checked ? '1' : '0') });
    let unghi = 0;
    let seInvarte = false;
    const activi = () => lista.filter((s) => !scoase.has(s.id));

    function deseneaza() {
      const ctx = canvas.getContext('2d');
      const n = activi().length;
      const R = 405;
      ctx.clearRect(0, 0, 900, 900);
      ctx.save();
      ctx.translate(450, 450);
      if (!n) {
        ctx.fillStyle = '#e8eaef';
        ctx.beginPath();
        ctx.arc(0, 0, R, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5b6474';
        ctx.font = 'bold 44px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(lista.length ? 'Au răspuns toți! 🎉' : 'Nu sunt elevi', 0, 14);
        ctx.restore();
        return;
      }
      const felie = (Math.PI * 2) / n;
      activi().forEach((s, i) => {
        const a = unghi + i * felie;
        ctx.fillStyle = CULORI[i % CULORI.length];
        if (n > 1 && i === n - 1 && n % CULORI.length === 1) ctx.fillStyle = CULORI[3];
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, R, a, a + felie);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.save();
        ctx.rotate(a + felie / 2);
        ctx.fillStyle = '#fff';
        const marime = Math.max(18, Math.min(46, 900 / Math.max(n, 8) * 1.1));
        ctx.font = `800 ${marime}px system-ui, sans-serif`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = '#0006';
        ctx.shadowBlur = 4;
        ctx.fillText(numeScurt(s), R - 24, 0, R - 110);
        ctx.restore();
      });
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(0, 0, 62, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '60px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🎲', 0, 4);
      ctx.restore();
      // săgeata, în dreapta
      ctx.fillStyle = '#1d2433';
      ctx.beginPath();
      ctx.moveTo(900, 418);
      ctx.lineTo(838, 450);
      ctx.lineTo(900, 482);
      ctx.fill();
    }

    function invarte() {
      if (seInvarte || !activi().length) return;
      if (scoateBifa.checked && rezultat.dataset.ales) scoase.add(Number(rezultat.dataset.ales));
      const n = activi().length;
      if (!n) return deseneaza();
      seInvarte = true;
      rezultat.replaceChildren(h('div', { class: 'muted' }, 'Se învârte…'));
      delete rezultat.dataset.ales;
      const castig = Math.floor(Math.random() * n);
      const felie = (Math.PI * 2) / n;
      // săgeata e la unghiul 0: felia câștigătoare trebuie să ajungă acolo
      const tinta = -(castig * felie + felie * (0.2 + Math.random() * 0.6));
      const ture = 5 + Math.floor(Math.random() * 3);
      const start = unghi;
      let final = tinta - ture * Math.PI * 2;
      while (final > start - ture * Math.PI * 2) final -= Math.PI * 2;
      const durata = 4200;
      const t0 = performance.now();
      let ultimaFelie = -1;
      const pas = (t) => {
        const p = Math.min(1, (t - t0) / durata);
        const e = 1 - Math.pow(1 - p, 4);
        unghi = start + (final - start) * e;
        const f = Math.floor(((-unghi % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) / felie);
        if (f !== ultimaFelie) {
          ultimaFelie = f;
          ton(900, 0.03, 0, 0.08, 'square');
        }
        deseneaza();
        if (p < 1) raf = requestAnimationFrame(pas);
        else {
          seInvarte = false;
          const s = activi()[castig];
          rezultat.dataset.ales = s.id;
          fanfara();
          rezultat.replaceChildren(h('div', { class: 'roata-ales' }, avatar(s, 110), h('div', {}, h('div', { class: 'muted' }, 'Răspunde:'), h('b', {}, `${s.first_name} ${s.last_name}`))));
        }
      };
      let raf = requestAnimationFrame(pas);
      oprireRoata = () => cancelAnimationFrame(raf);
    }
    let oprireRoata = () => {};

    canvas.onclick = invarte;
    deseneaza();
    el.replaceChildren(
      h('div', { class: 'roata' },
        h('div', { class: 'roata-stanga' }, canvas),
        h('div', { class: 'roata-dreapta' },
          rezultat,
          h('button', { class: 'btn btn-accent btn-lg unelte-mare', onclick: invarte }, '🎡 Învârte roata'),
          h('label', { class: 'acord' }, scoateBifa, h('span', {}, 'Cine a fost ales iese de pe roată (așa răspund toți pe rând)')),
          h('button', { class: 'btn', onclick: () => { scoase.clear(); delete rezultat.dataset.ales; rezultat.replaceChildren(); lista = prezenti(); deseneaza(); } }, '🔄 Pune-i pe toți înapoi'),
        )),
    );
    return () => oprireRoata();
  }

  // ================= cronometru =================
  function ceas(el) {
    let total = Number(localStorage.getItem('unelte:ceas') || 300);
    let ramas = total;
    let porneste = null; // momentul pornirii (ms), null = oprit
    let timer = null;
    const cifre = h('div', { class: 'ceas-cifre' });
    const inel = h('div', { class: 'ceas-inel' }, cifre);
    const btnStart = h('button', { class: 'btn btn-accent btn-lg unelte-mare' });
    const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    function arataTimp() {
      const sec = Math.max(0, Math.ceil(ramas));
      cifre.textContent = fmt(sec);
      const p = total ? ramas / total : 0;
      const culoare = p > 0.5 ? '#1fa463' : p > 0.2 ? '#f59e0b' : '#e5484d';
      inel.style.background = `conic-gradient(${culoare} ${p * 360}deg, #e8eaef 0)`;
      inel.classList.toggle('gata', sec === 0);
      btnStart.textContent = porneste ? '⏸ Pauză' : ramas <= 0 ? '🔄 Din nou' : ramas < total ? '▶ Continuă' : '▶ Pornește';
    }
    function tic() {
      const acum = performance.now();
      ramas -= (acum - porneste) / 1000;
      porneste = acum;
      const sec = Math.ceil(ramas);
      if (sec <= 3 && sec > 0 && sec !== tic.ultim) ton(660, 0.12);
      tic.ultim = sec;
      if (ramas <= 0) {
        ramas = 0;
        opreste();
        [0, 0.35, 0.7].forEach((t) => ton(880, 0.3, t, 0.3, 'triangle'));
      }
      arataTimp();
    }
    function opreste() {
      clearInterval(timer);
      timer = null;
      porneste = null;
    }
    btnStart.onclick = () => {
      if (porneste) return opreste(), arataTimp();
      if (ramas <= 0) ramas = total;
      porneste = performance.now();
      timer = setInterval(tic, 200);
      arataTimp();
    };
    const seteaza = (sec) => {
      opreste();
      total = ramas = sec;
      localStorage.setItem('unelte:ceas', String(sec));
      arataTimp();
    };
    const minute = h('input', { type: 'number', min: 1, max: 90, value: '', placeholder: 'min', class: 'ceas-alt' });
    el.replaceChildren(
      h('div', { class: 'ceas' },
        inel,
        h('div', { class: 'ceas-butoane' },
          btnStart,
          h('button', { class: 'btn btn-lg', onclick: () => seteaza(total) }, '⏹ De la capăt'),
          h('button', { class: 'btn btn-lg', onclick: () => { ramas += 60; total = Math.max(total, ramas); arataTimp(); } }, '+1 minut'),
        ),
        h('div', { class: 'ceas-presetari' },
          [[30, '30 sec'], [60, '1 min'], [120, '2 min'], [180, '3 min'], [300, '5 min'], [600, '10 min'], [900, '15 min']].map(([s, t]) => h('button', { class: `btn ${s === total ? 'btn-primary' : ''}`, onclick: (e) => { seteaza(s); e.target.parentNode.querySelectorAll('.btn').forEach((b) => b.classList.remove('btn-primary')); e.target.classList.add('btn-primary'); } }, t)),
          h('form', { class: 'ceas-form', onsubmit: (e) => { e.preventDefault(); const m = Number(minute.value); if (m > 0) seteaza(Math.round(m * 60)); } }, minute, h('button', { class: 'btn', type: 'submit' }, 'Pune'))),
      ),
    );
    arataTimp();
    return () => opreste();
  }

  // ================= semaforul zgomotului =================
  function semafor(el) {
    let sensibilitate = Number(localStorage.getItem('unelte:sensibilitate') || 50);
    let flux = null;
    let raf = null;
    let rosuDe = 0;
    let eraRosu = false;
    let nivelNetezit = 0;
    const lumini = { verde: h('div', { class: 'lumina verde' }), galben: h('div', { class: 'lumina galben' }), rosu: h('div', { class: 'lumina rosu' }) };
    const mesaj = h('div', { class: 'semafor-mesaj' }, 'Apasă „Pornește” și permite folosirea microfonului.');
    const bara = h('div', { class: 'semafor-bara-plin' });
    const contor = h('div', { class: 'muted' });
    const btn = h('button', { class: 'btn btn-accent btn-lg unelte-mare' }, '🎤 Pornește');
    const slider = h('input', { type: 'range', min: 10, max: 95, value: sensibilitate, oninput: (e) => { sensibilitate = Number(e.target.value); localStorage.setItem('unelte:sensibilitate', String(sensibilitate)); } });

    function aprinde(culoare) {
      for (const [k, l] of Object.entries(lumini)) l.classList.toggle('aprinsa', k === culoare);
      mesaj.textContent = { verde: '🤫 Liniște. Bravo!', galben: '🙂 Puțin mai încet…', rosu: '✋ Prea tare! Facem liniște.' }[culoare];
      mesaj.className = `semafor-mesaj ${culoare}`;
    }
    async function porneste() {
      try {
        flux = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      } catch {
        mesaj.textContent = 'Nu am primit acces la microfon. Verifică dacă tabla are microfon și apasă pe 🔒 din bara adresei ca să-l permiți.';
        return;
      }
      audio ||= new (window.AudioContext || window.webkitAudioContext)();
      await audio.resume();
      const sursa = audio.createMediaStreamSource(flux);
      const analiza = audio.createAnalyser();
      analiza.fftSize = 1024;
      sursa.connect(analiza);
      const date = new Float32Array(analiza.fftSize);
      btn.textContent = '⏹ Oprește';
      const bucla = () => {
        analiza.getFloatTimeDomainData(date);
        let s = 0;
        for (const v of date) s += v * v;
        const rms = Math.sqrt(s / date.length);
        // 0–100, pe scară logaritmică (decibeli relativi)
        const nivel = Math.max(0, Math.min(100, (20 * Math.log10(rms + 1e-6) + 60) * 1.8));
        nivelNetezit = nivelNetezit * 0.85 + nivel * 0.15;
        bara.style.width = `${nivelNetezit}%`;
        const prag = 100 - sensibilitate; // sensibilitate mare = prag mic
        const culoare = nivelNetezit > prag ? 'rosu' : nivelNetezit > prag * 0.75 ? 'galben' : 'verde';
        aprinde(culoare);
        if (culoare === 'rosu' && !eraRosu) {
          rosuDe++;
          contor.textContent = `S-a făcut roșu de ${rosuDe} ${rosuDe === 1 ? 'dată' : 'ori'}.`;
          ton(220, 0.4, 0, 0.15, 'sawtooth');
        }
        eraRosu = culoare === 'rosu';
        raf = requestAnimationFrame(bucla);
      };
      bucla();
    }
    function opreste() {
      cancelAnimationFrame(raf);
      flux?.getTracks().forEach((t) => t.stop());
      flux = null;
      btn.textContent = '🎤 Pornește';
    }
    btn.onclick = () => (flux ? opreste() : porneste());
    el.replaceChildren(
      h('div', { class: 'semafor' },
        h('div', { class: 'semafor-cutie' }, lumini.rosu, lumini.galben, lumini.verde),
        h('div', { class: 'semafor-dreapta' },
          mesaj,
          h('div', { class: 'semafor-bara' }, bara),
          btn,
          h('label', { class: 'semafor-sens' }, 'Cât de sensibil: ', h('span', { class: 'muted' }, 'puțin'), slider, h('span', { class: 'muted' }, 'foarte')),
          contor,
          h('p', { class: 'muted small' }, 'Sunetul rămâne pe tablă: nu se înregistrează și nu se trimite nicăieri.'),
        )),
    );
    return opreste;
  }

  // ================= grupe =================
  function grupe(el) {
    let mod = localStorage.getItem('unelte:grupe-mod') || 'numar';
    let valoare = Number(localStorage.getItem('unelte:grupe-val') || 4);
    const rezultat = h('div', { class: 'grupe-lista' });
    const control = h('div', { class: 'grupe-control' });
    function imparte() {
      const elevi = amesteca(prezenti());
      if (!elevi.length) return rezultat.replaceChildren(h('p', { class: 'muted' }, 'Nu sunt elevi prezenți.'));
      const n = Math.max(1, Math.min(elevi.length, mod === 'numar' ? valoare : Math.ceil(elevi.length / valoare)));
      const g = Array.from({ length: n }, () => []);
      elevi.forEach((s, i) => g[i % n].push(s));
      const nume = amesteca(NUME_GRUPE.map((x, i) => [x, ICON_GRUPE[i], CULORI[i]])).slice(0, n);
      rezultat.replaceChildren(...g.map((membri, i) =>
        h('div', { class: 'grupa', style: { borderColor: nume[i % nume.length][2], animationDelay: `${i * 0.08}s` } },
          h('div', { class: 'grupa-titlu', style: { background: nume[i % nume.length][2] } }, `${nume[i % nume.length][1]} ${nume[i % nume.length][0]}`, h('small', {}, ` · ${membri.length}`)),
          h('div', { class: 'grupa-membri' }, membri.map((s) => h('div', { class: 'grupa-elev' }, avatar(s, 36), numeScurt(s)))))));
      ton(523, 0.1);
      ton(784, 0.15, 0.1);
    }
    function deseneazaControl() {
      const opt = mod === 'numar' ? [2, 3, 4, 5, 6] : [2, 3, 4, 5];
      control.replaceChildren(
        h('div', { class: 'f-tab grupe-tab' },
          h('button', { class: mod === 'numar' ? 'ales' : '', onclick: () => { mod = 'numar'; valoare = 4; salveaza(); } }, 'Câte grupe'),
          h('button', { class: mod === 'marime' ? 'ales' : '', onclick: () => { mod = 'marime'; valoare = 2; salveaza(); } }, 'Câți elevi în grupă')),
        h('div', { class: 'actions' }, opt.map((v) => h('button', { class: `btn ${v === valoare ? 'btn-primary' : ''}`, onclick: () => { valoare = v; salveaza(); } }, mod === 'numar' ? `${v} grupe` : v === 2 ? 'perechi' : `câte ${v}`))),
        h('button', { class: 'btn btn-accent btn-lg', onclick: imparte }, '🔀 Amestecă'),
      );
    }
    function salveaza() {
      localStorage.setItem('unelte:grupe-mod', mod);
      localStorage.setItem('unelte:grupe-val', String(valoare));
      deseneazaControl();
      imparte();
    }
    el.replaceChildren(h('div', { class: 'grupe' }, control, rezultat));
    deseneazaControl();
    imparte();
  }

  const ecranMare = () => {
    const pag = document.querySelector('.unelte-pagina');
    if (document.fullscreenElement) document.exitFullscreen();
    else pag?.requestFullscreen?.().catch(() => toast('Ecranul întreg nu e permis aici.', 'error'));
  };
  deseneazaAbsenti();
  arata(unealta);
  // la plecarea din pagină: oprim microfonul și cronometrul
  const paraseste = () => {
    if (!document.body.contains(scena)) {
      oprire();
      window.removeEventListener('popstate', paraseste);
      clearInterval(veghe);
    }
  };
  window.addEventListener('popstate', paraseste);
  const veghe = setInterval(paraseste, 1000);

  return h('div', { class: 'unelte-pagina' },
    pageHead('🧰 Unelte pentru tablă', {
      crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Unelte' }],
      actions: [h('button', { class: 'btn', onclick: ecranMare }, '⛶ Ecran întreg')],
    }),
    file,
    absentiBox,
    scena,
  );
}
