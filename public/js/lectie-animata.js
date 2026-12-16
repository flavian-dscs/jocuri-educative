// Lecția animată (de probă): Doamna Bufnița îl învață pe copil adunarea cu trecere peste 10.
// Copilul apare în lecție cu personajul lui (avatarul din aplicație), pune întrebări și răspunde.
// Totul se desenează în pagină (nu e un fișier video): se poate opri, relua, sări la un capitol,
// iar textul se poate corecta oricând. După lecție: 5 exerciții de recapitulare, apoi un joc.
import { avatarSVG } from './avatar.js';
import { voci, voceBuna } from './voce.js';
import { sunet, confetti } from './sunete.js';
import { CAPITOLE, PASI, ID, perechiExercitii, rostire, pronunta } from './lectii-animate/peste-10.mjs';

const $ = (tag, props = {}, ...copii) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'style') Object.assign(e.style, v);
    else e.setAttribute(k, v);
  }
  for (const c of copii.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c));
  return e;
};
const somn = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- personajele ----------
const BUFNITA = `<svg viewBox="0 0 220 300" width="100%" height="100%" overflow="visible">
  <g stroke="#e08a00" stroke-width="7" stroke-linecap="round"><path d="M86 278v16M76 280l-8 12M96 280l8 12"/><path d="M134 278v16M124 280l-8 12M144 280l8 12"/></g>
  <g class="bf-aripa st"><path d="M44 152Q6 214 42 266Q64 226 62 160Z" fill="#6d4c41"/></g>
  <ellipse cx="110" cy="192" rx="76" ry="94" fill="#8d6e63"/>
  <ellipse cx="110" cy="212" rx="52" ry="68" fill="#e7dcd4"/>
  <g fill="none" stroke="#c9b6a9" stroke-width="3"><path d="M84 190q8 8 16 0M108 190q8 8 16 0M96 212q8 8 16 0M120 212q8 8 16 0M84 234q8 8 16 0M108 234q8 8 16 0"/></g>
  <g class="bf-aripa dr"><path d="M176 152Q214 214 178 266Q156 226 158 160Z" fill="#6d4c41"/></g>
  <path d="M44 66L58 18L86 56Z" fill="#6d4c41"/><path d="M176 66L162 18L134 56Z" fill="#6d4c41"/>
  <ellipse cx="110" cy="86" rx="74" ry="60" fill="#8d6e63"/>
  <ellipse cx="82" cy="88" rx="32" ry="31" fill="#f3ece6"/><ellipse cx="138" cy="88" rx="32" ry="31" fill="#f3ece6"/>
  <g class="bf-ochi"><circle cx="82" cy="88" r="17" fill="#fff"/><circle cx="138" cy="88" r="17" fill="#fff"/>
    <circle cx="86" cy="90" r="9.5" fill="#3e2723"/><circle cx="142" cy="90" r="9.5" fill="#3e2723"/>
    <circle cx="89" cy="86" r="3.2" fill="#fff"/><circle cx="145" cy="86" r="3.2" fill="#fff"/></g>
  <g fill="none" stroke="#37474f" stroke-width="4"><circle cx="82" cy="88" r="23"/><circle cx="138" cy="88" r="23"/><path d="M105 86q5 -5 10 0"/></g>
  <path class="bf-jos" d="M101 110L119 110L110 128Z" fill="#ef8f00"/>
  <path d="M98 100L122 100L110 118Z" fill="#ffb300"/>
  <ellipse cx="62" cy="116" rx="10" ry="6" fill="#f4a3a3" opacity=".6"/><ellipse cx="158" cy="116" rx="10" ry="6" fill="#f4a3a3" opacity=".6"/>
  <path d="M56 36L110 16L164 36L110 56Z" fill="#263238"/><rect x="86" y="40" width="48" height="16" rx="3" fill="#263238"/>
  <path d="M110 36L160 44V70" stroke="#ffc61a" stroke-width="3" fill="none"/><circle cx="160" cy="74" r="6" fill="#ffc61a"/>
</svg>`;
const MAR = (c) => `<svg viewBox="0 0 40 40" width="100%" height="100%"><path d="M20 11c-4-4-15-3-15 8 0 10 7 18 15 16 8 2 15-6 15-16 0-11-11-12-15-8z" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="1"/><path d="M20 11q1-6 5-8" stroke="#5d4037" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M21 8q6-5 11 0q-6 3-11 0z" fill="#4caf50"/><ellipse cx="12" cy="18" rx="3" ry="5" fill="#fff" opacity=".4"/></svg>`;

const FUNDAL = `<svg viewBox="0 0 1600 900" width="100%" height="100%" preserveAspectRatio="none">
  <defs><linearGradient id="cer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6ff"/><stop offset="1" stop-color="#eaf7ff"/></linearGradient></defs>
  <rect width="1600" height="900" fill="url(#cer)"/>
  <circle cx="1450" cy="110" r="60" fill="#ffe37a"/><circle cx="1450" cy="110" r="84" fill="#ffe37a" opacity=".25"/>
  <g fill="#fff" opacity=".9"><ellipse cx="240" cy="120" rx="80" ry="30"/><ellipse cx="290" cy="100" rx="60" ry="34"/><ellipse cx="1250" cy="200" rx="70" ry="24"/><ellipse cx="1290" cy="186" rx="50" ry="26"/></g>
  <path d="M0 560Q300 470 620 540T1250 520T1600 540V900H0Z" fill="#9bd77a"/>
  <path d="M0 640Q400 590 800 630T1600 620V900H0Z" fill="#7cc35e"/>
  <g><rect x="1320" y="380" width="26" height="170" fill="#8b5a2b"/><circle cx="1333" cy="350" r="80" fill="#5fb85a"/><circle cx="1290" cy="390" r="50" fill="#54ad50"/><circle cx="1380" cy="385" r="52" fill="#54ad50"/>
    <circle cx="1300" cy="340" r="9" fill="#e63946"/><circle cx="1360" cy="330" r="9" fill="#e63946"/><circle cx="1340" cy="392" r="9" fill="#e63946"/></g>
  <g><rect x="150" y="360" width="24" height="170" fill="#8b5a2b"/><circle cx="162" cy="330" r="74" fill="#5fb85a"/><circle cx="120" cy="368" r="46" fill="#54ad50"/></g>
  <g fill="#ff8fc0"><circle cx="420" cy="760" r="9"/><circle cx="1110" cy="800" r="9"/><circle cx="760" cy="820" r="9"/></g>
  <g fill="#ffd23f"><circle cx="420" cy="760" r="4"/><circle cx="1110" cy="800" r="4"/><circle cx="760" cy="820" r="4"/></g>
</svg>`;

// ---------- vocea ----------
// 1) vocile înregistrate ale personajelor (fișiere audio, dacă au fost generate) – sună la fel pe orice dispozitiv;
// 2) altfel, vocea în română a dispozitivului; 3) altfel, doar textul din balon.
let VOCE = null;
let cuVoce = true;
let INREG = {}; // „cine|text” → fișier
const DOSAR = `/audio/lectii/${ID}/`;
const player = typeof Audio === 'function' ? new Audio() : null;
const VOCI = { B: { pitch: 0.95, rate: 0.92 }, C: { pitch: 1.45, rate: 1.0 } };
function spune(text, cine, laInceput, gen = 'M') {
  return new Promise((gata) => {
    const durata = 1200 + text.length * 62; // dacă nu e voce: cât ar dura citit
    let terminat = false;
    const fin = () => !terminat && ((terminat = true), gata());
    laInceput?.();
    if (!cuVoce) return void setTimeout(fin, durata);
    const rostit = pronunta(text);
    const fisier = INREG[`${cine === 'C' ? 'C' + gen : cine}|${rostit}`];
    if (fisier && player) {
      player.onended = fin;
      player.onerror = () => vorbireDispozitiv();
      player.src = DOSAR + fisier;
      player.play().catch(() => vorbireDispozitiv());
      setTimeout(fin, durata * 2.5 + 6000);
      return;
    }
    vorbireDispozitiv();
    function vorbireDispozitiv() {
      if (terminat) return;
      if (!VOCE) return void setTimeout(fin, durata);
      const u = new SpeechSynthesisUtterance(rostit);
      u.voice = VOCE;
      u.lang = VOCE.lang;
      Object.assign(u, VOCI[cine] || {});
      u.onend = fin;
      u.onerror = fin;
      speechSynthesis.speak(u);
      setTimeout(fin, durata * 2.5 + 4000); // siguranță, dacă vocea se blochează
    }
  });
}
const tacere = () => {
  if (player) (player.onended = null), player.pause();
  if ('speechSynthesis' in window) speechSynthesis.cancel();
};

// ---------- pagina ----------
export async function porneste() {
  const cadru = document.getElementById('cadru');
  const scena = $('div', { class: 'scena' });
  cadru.append(scena);
  const potriveste = () => (scena.style.transform = `scale(${Math.min(innerWidth / 1600, innerHeight / 900)})`);
  addEventListener('resize', potriveste);
  potriveste();
  [VOCE, INREG] = await Promise.all([
    voci().then(voceBuna),
    fetch(DOSAR + 'voci.json').then((r) => (r.ok ? r.json() : {})).catch(() => ({})),
  ]);
  const areInregistrari = Object.keys(INREG).length > 0;

  const q = new URLSearchParams(location.search);
  const copil = { nume: q.get('nume') || '', gen: q.get('gen') === 'F' ? 'F' : 'M', nivel: Number(q.get('nivel')) || 8 };
  const text = (t) => t.replaceAll('{nume}', copil.nume || 'prietene').replaceAll('{singur}', copil.gen === 'F' ? 'singură' : 'singur');

  // fundal, tablă, personaje
  scena.append($('div', { class: 'fundal', html: FUNDAL }));
  const tabla = $('div', { class: 'tabla' });
  const cadru10 = $('div', { class: 'cadru-10' }, $('b', {}, 'cutia cu 10'));
  tabla.append(cadru10);
  const CEL = [];
  for (let i = 0; i < 10; i++) {
    const x = 34 + 6 + (i % 5) * 85, y = 30 + 6 + Math.floor(i / 5) * 86;
    const c = $('div', { class: 'celula', style: { left: x + 'px', top: y + 'px', opacity: 0 } });
    CEL.push({ x, y, el: c });
    tabla.append(c);
  }
  const mere = { r: [], g: [] };
  for (let i = 0; i < 10; i++) {
    for (const k of ['r', 'g']) {
      const m = $('div', { class: 'mar', html: MAR(k === 'r' ? '#e53935' : '#7cb342'), style: { left: '300px', top: '-120px' } });
      mere[k].push(m);
      tabla.append(m);
    }
  }
  const creta = $('div', { class: 'creta' });
  const regula = $('div', { class: 'regula' }, $('h3', {}, '⭐ Regula pentru „peste 10”'), $('p', {}, $('i', {}, '1'), 'Completez până la 10.'), $('p', {}, $('i', {}, '2'), 'Adaug ce a rămas.'), $('p', { style: { fontSize: '30px', color: '#2c5a40' } }, '8 + 5 → 8 + 2 = 10 → 10 + 3 = 13'));
  tabla.append(creta, regula);
  scena.append(tabla);

  const bufnita = $('div', { class: 'personaj bufnita', html: BUFNITA });
  bufnita.prepend($('div', { class: 'umbra' }));
  const pers = $('div', { class: 'personaj copil' }, $('div', { class: 'umbra' }), $('div', { class: 'gand' }, '🤔'), $('div', { class: 'mana' }, '👋'));
  const avatarEl = $('div', { class: 'avatar-svg', style: { width: '100%', height: '100%' } });
  pers.append(avatarEl);
  scena.append(bufnita, pers);
  const PERS = { B: bufnita, C: pers };

  const balon = { B: $('div', { class: 'balon b-bufnita' }), C: $('div', { class: 'balon b-copil' }) };
  scena.append(balon.B, balon.C);
  const intrebare = $('div', { class: 'intrebare' });
  scena.append(intrebare);

  // comenzile
  const btnPauza = $('button', { title: 'Pauză' }, '⏸');
  const btnVoce = $('button', { title: 'Vocea pornită / oprită' }, '🔊');
  const capitole = CAPITOLE.map((n, k) => $('button', { class: 'capitol', title: `Sari la: ${n}` }, $('i'), $('span', {}, `${k + 1}. ${n}`)));
  scena.append($('div', { class: 'comenzi' },
    btnPauza,
    $('button', { title: 'Repetă', onclick: () => sari(Math.max(0, i - 1)) }, '⏮'),
    btnVoce,
    $('div', { class: 'capitole' }, capitole),
    $('span', { class: 'titlu-lectie' }, '➕ Adunarea peste 10 · Clasa a II-a'),
    $('button', { title: 'Ecran întreg', onclick: () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.()).catch?.(() => {}) }, '⛶')));

  // ---------- starea tablei ----------
  const stareLa = (k) => {
    const s = { cadru: false, rosii: 0, verzi: 0, mutate: 0, lumina: null, creta: [], regula: false };
    for (let j = 0; j <= k; j++) Object.assign(s, PASI[j].s || {});
    return s;
  };
  let cretaAcum = [];
  function deseneazaTabla(s) {
    cadru10.classList.toggle('vizibil', s.cadru);
    CEL.forEach((c, k) => {
      c.el.style.opacity = s.cadru ? 1 : 0;
      c.el.classList.toggle('pulseaza', s.lumina === 'goale' && k >= s.rosii + s.mutate);
    });
    mere.r.forEach((m, k) => {
      const viz = k < s.rosii;
      if (viz) Object.assign(m.style, { left: CEL[k].x + 3 + 'px', top: CEL[k].y + 3 + 'px', transitionDelay: `${k * 0.12}s` });
      else Object.assign(m.style, { left: '200px', top: '-120px', transitionDelay: '0s' });
      m.classList.toggle('vizibil', viz);
      m.classList.remove('pulseaza');
    });
    mere.g.forEach((m, k) => {
      const viz = k < s.verzi;
      let poz;
      if (k < s.mutate) poz = CEL[s.rosii + k];
      else {
        const j = k - s.mutate;
        poz = { x: 482 + (j % 2) * 68, y: 36 + Math.floor(j / 2) * 72 };
      }
      if (viz) Object.assign(m.style, { left: poz.x + 3 + 'px', top: poz.y + 3 + 'px', transitionDelay: `${0.4 + k * 0.1}s` });
      else Object.assign(m.style, { left: '560px', top: '-120px', transitionDelay: '0s' });
      m.classList.toggle('vizibil', viz);
      m.classList.toggle('pulseaza', viz && s.lumina === 'ramase' && k >= s.mutate);
    });
    if (s.creta.join('|') !== cretaAcum.join('|')) {
      creta.replaceChildren(...s.creta.map((r) => $('div', { class: `${r.startsWith('!') ? 'mare' : ''} ${cretaAcum.includes(r) ? '' : 'nou'}` }, r.replace(/^!/, ''))));
      cretaAcum = s.creta;
    }
    regula.classList.toggle('vizibil', s.regula);
    tabla.classList.toggle('cu-regula', s.regula);
  }

  // ---------- rularea ----------
  let i = 0;
  let rulare = 0;
  let pauza = false;
  let reia = null;
  let gataLectia = null;
  const asteaptaRularea = () => (pauza ? new Promise((r) => (reia = r)) : Promise.resolve());
  function arataCapitolul() {
    const cap = PASI.map((p, k) => [p.cap, k]).filter(([c]) => c != null);
    capitole.forEach((b, k) => {
      const start = cap[k][1], sf = cap[k + 1]?.[1] ?? PASI.length;
      const p = Math.max(0, Math.min(1, (i - start) / (sf - start)));
      b.querySelector('i').style.width = `${p * 100}%`;
    });
  }
  function ascundeTot() {
    for (const b of Object.values(balon)) b.classList.remove('vizibil');
    intrebare.classList.remove('vizibil');
    for (const p of Object.values(PERS)) p.classList.remove('vorbeste', 'arata', 'saluta', 'gandeste', 'bucuros');
  }
  async function vorbeste(cine, sablon, poza, tok) {
    const nume = cine === 'B' ? 'Doamna Bufnița' : copil.nume || 'Eu';
    balon[cine].replaceChildren($('b', { class: 'cine' }, nume), text(sablon));
    balon[cine === 'B' ? 'C' : 'B'].classList.remove('vizibil');
    balon[cine].classList.add('vizibil');
    PERS[cine].classList.remove('arata', 'saluta', 'gandeste', 'bucuros');
    void PERS[cine].offsetWidth;
    if (poza) PERS[cine].classList.add(poza);
    await spune(rostire(sablon, copil.gen), cine, () => PERS[cine].classList.add('vorbeste'), copil.gen);
    PERS[cine].classList.remove('vorbeste');
    if (tok === rulare) await somn(450);
  }
  async function intreaba(pas, tok) {
    const { text: tq, var: variante, corect, bine, rau } = pas.q;
    balon.B.classList.remove('vizibil');
    balon.C.classList.remove('vizibil');
    pers.classList.add('gandeste');
    const ales = await new Promise((alege) => {
      intrebare.replaceChildren($('h2', {}, tq), $('div', { class: 'var' }, variante.map((v) => $('button', { onclick: (e) => alege({ v, b: e.currentTarget }) }, String(v)))));
      intrebare.classList.add('vizibil');
      spune(tq, 'B');
      const veghe = setInterval(() => tok !== rulare && (clearInterval(veghe), alege(null)), 200);
    });
    tacere();
    if (!ales || tok !== rulare) return;
    const ok = ales.v === corect;
    ales.b.classList.add(ok ? 'bine' : 'rau');
    if (!ok) [...intrebare.querySelectorAll('button')].find((b) => b.textContent === String(corect))?.classList.add('bine');
    sunet(ok ? 'corect' : 'gresit');
    if (ok) scor.lectie++;
    pers.classList.remove('gandeste');
    pers.classList.add(ok ? 'bucuros' : 'gandeste');
    await somn(900);
    intrebare.classList.remove('vizibil');
    await vorbeste('B', ok ? bine : rau, ok ? 'bucuros' : 'arata', tok);
  }
  async function executa(k, tok) {
    const pas = PASI[k];
    deseneazaTabla(stareLa(k));
    arataCapitolul();
    if (pas.q) return intreaba(pas, tok);
    await vorbeste(pas.c, pas.t, pas.poza, tok);
  }
  async function ruleaza() {
    while (i < PASI.length) {
      await asteaptaRularea();
      const tok = ++rulare;
      ascundeTot();
      await executa(i, tok);
      if (tok !== rulare) continue; // pauză sau salt: pasul se reia de unde trebuie
      i++;
    }
    arataCapitolul();
    gataLectia?.();
  }
  function sari(k) {
    i = k;
    rulare++;
    tacere();
    if (pauza) comutaPauza();
  }
  function comutaPauza() {
    pauza = !pauza;
    btnPauza.textContent = pauza ? '▶' : '⏸';
    if (pauza) (rulare++, tacere());
    else reia?.();
  }
  btnPauza.onclick = comutaPauza;
  btnVoce.onclick = () => ((cuVoce = !cuVoce), (btnVoce.textContent = cuVoce ? '🔊' : '🔇'), cuVoce || tacere());
  capitole.forEach((b, k) => (b.onclick = () => sari(PASI.findIndex((p) => p.cap === k))));
  const scor = { lectie: 0, exercitii: 0 };

  // ---------- ecranul de start: copilul își vede personajul ----------
  function ecranStart() {
    const intrare = $('input', { value: copil.nume, placeholder: 'Prenumele tău', maxlength: '20' });
    const prev = $('div', { class: 'av' });
    const deseneaza = () => {
      prev.innerHTML = avatarSVG({ gender: copil.gen, level: copil.nivel });
      avatarEl.innerHTML = avatarSVG({ gender: copil.gen, level: copil.nivel });
    };
    const gen = $('div', { class: 'alegeri' }, [['M', '👦 Băiat'], ['F', '👧 Fată']].map(([g, n]) => $('button', { class: g === copil.gen ? 'ales' : '', onclick: (e) => ((copil.gen = g), e.currentTarget.parentNode.querySelectorAll('button').forEach((b) => b.classList.toggle('ales', b === e.currentTarget)), deseneaza()) }, n)));
    const niv = $('div', { class: 'alegeri' }, [[1, 'Începător'], [8, 'Cavaler'], [16, 'Erou'], [20, 'Legendă']].map(([l, n]) => $('button', { class: l === copil.nivel ? 'ales' : '', onclick: (e) => ((copil.nivel = l), e.currentTarget.parentNode.querySelectorAll('button').forEach((b) => b.classList.toggle('ales', b === e.currentTarget)), deseneaza()) }, n)));
    deseneaza();
    const ecran = $('div', { class: 'ecran' }, $('div', { class: 'card' },
      $('h1', {}, '➕ Adunarea cu trecere peste 10'),
      $('div', { class: 'sub' }, 'Clasa a II-a · Matematică · lecție animată de probă (~4 minute)'),
      $('div', { class: 'previzualizare' }, prev, $('div', {}, $('label', {}, 'Cum te cheamă?'), $('div', {}, intrare), gen, $('label', {}, 'Personajul tău (crește cu nivelul):'), niv)),
      $('button', { class: 'btn-mare', onclick: () => {
        copil.nume = intrare.value.trim().replace(/^\p{Ll}/u, (c) => c.toUpperCase());
        ecran.remove();
        // pe telefoane, vocea pornește doar după o atingere: o „trezim” acum
        if (VOCE && cuVoce) speechSynthesis.speak(Object.assign(new SpeechSynthesisUtterance(' '), { volume: 0 }));
        if (player && areInregistrari) (player.src = DOSAR + Object.values(INREG)[0]), (player.muted = true), player.play().then(() => (player.pause(), (player.muted = false))).catch(() => (player.muted = false));
        ruleaza();
      } }, '▶ Pornește lecția'),
      $('div', { class: 'nota' }, areInregistrari ? '🎙️ Cu vocile personajelor' : VOCE ? `Vocea: ${VOCE.name}` : 'Pe acest dispozitiv nu e voce în română: textul apare în baloane, de citit.')));
    scena.append(ecran);
  }

  // ---------- exercițiile de după lecție ----------
  function exercitii() {
    const lista = perechiExercitii().sort(() => Math.random() - 0.5).slice(0, 5);
    let k = 0;
    const rezultate = [];
    const card = $('div', { class: 'card' });
    const ecran = $('div', { class: 'ecran' }, card);
    scena.append(ecran);
    const urmatorul = () => {
      if (k >= lista.length) return ecran.remove(), final();
      const { a, b } = lista[k];
      const corect = a + b;
      const variante = [...new Set([corect, corect - 1, corect + 1, corect + 10 - 2 * (corect % 10) || corect + 2])].slice(0, 3).sort(() => Math.random() - 0.5);
      const ajutor = $('div', { class: 'ajutor', style: { display: 'none' } }, `💡 ${a} + ${10 - a} = 10, mai rămân ${b - (10 - a)}. Deci 10 + ${b - (10 - a)} = ?`);
      card.replaceChildren(
        $('h1', {}, '✏️ Exerciții de recapitulare'),
        $('div', { class: 'ex-progres' }, lista.map((_, j) => $('i', { class: rezultate[j] == null ? '' : rezultate[j] ? 'bine' : 'rau' }))),
        $('div', { class: 'ex-q' }, `${a} + ${b} = ?`),
        $('div', { class: 'intrebare vizibil', style: { position: 'static', transform: 'none', boxShadow: 'none', minWidth: 0 } }, $('div', { class: 'var' }, variante.map((v) => $('button', { onclick: (e) => {
          const ok = v === corect;
          if (card.dataset.gata) return;
          card.dataset.gata = '1';
          e.currentTarget.classList.add(ok ? 'bine' : 'rau');
          sunet(ok ? 'corect' : 'gresit');
          rezultate[k] = ok;
          if (ok) scor.exercitii++;
          else ajutor.style.display = 'block', (ajutor.textContent = `💡 ${a} + ${10 - a} = 10, mai rămân ${b - (10 - a)}. 10 + ${b - (10 - a)} = ${corect}`);
          setTimeout(() => (delete card.dataset.gata, k++, urmatorul()), ok ? 900 : 2600);
        } }, String(v))))),
        $('button', { class: 'btn-alb', style: { marginTop: '16px' }, onclick: () => (ajutor.style.display = 'block') }, '💡 Ajutor (regula)'),
        ajutor);
      spune(`${a} + ${b}`, 'B');
    };
    urmatorul();
  }

  function final() {
    const total = scor.lectie + scor.exercitii; // din 4 + 5
    const stele = total >= 8 ? 3 : total >= 6 ? 2 : 1;
    sunet('fanfara');
    confetti(120);
    scena.append($('div', { class: 'ecran' }, $('div', { class: 'card' },
      $('h1', {}, `Bravo, ${copil.nume || 'campionule'}! 🎉`),
      $('div', { class: 'stele' }, [0, 1, 2].map((k) => $('span', { class: k < stele ? '' : 'gol' }, '⭐'))),
      $('div', { class: 'sub' }, `În lecție: ${scor.lectie} din 4 · La exerciții: ${scor.exercitii} din 5`),
      $('p', { style: { fontSize: '24px', color: '#334155' } }, 'În aplicație, steluțele se adună la obiectivul pus de părinte, iar părintele primește un mesaj cu ce ai învățat.'),
      $('div', { style: { display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '10px' } },
        $('a', { class: 'btn-mare', href: '/games/pictorii-isteti/', style: { textDecoration: 'none' } }, '🎮 Acum un joc!'),
        $('button', { class: 'btn-alb', onclick: () => location.reload() }, '🔁 Lecția din nou')))));
  }

  gataLectia = () => setTimeout(exercitii, 600);
  ecranStart();
}

porneste();
