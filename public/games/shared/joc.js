/* Motorul comun al jocurilor copilăriei (Șotron, Elasticul, Fazan, Rațele și vânătorii, X și 0).
 *
 * Se încarcă după materii.js și intrebari.js. Un joc se declară așa:
 *
 *   Joc.porneste({
 *     id: 'sotron', titlu: 'Șotron', icon: '👣',
 *     descriere: 'o propoziție', reguli: ['...', '...'],
 *     ecran: 'impartit' | 'comun',      // fiecare pe jumătatea lui sau pe rând, pe același ecran
 *     meci(ctx) { ...; return () => curatenie }
 *   });
 *
 * ctx = { zona, stanga, dreapta, intrebare(side), raspunsuri(ex, opts), sfarsit({winner, scores, mesaj}), el, sunet, dupa, interval }
 * La finalul fiecărui duel, motorul trimite platformei {type:'jocuri:duel', players, winner, scores}.
 */
(function () {
  'use strict';
  // 📱 telefon pliabil închis: mesajul „Deschideți telefonul” (doar când jocul e deschis direct, nu în tablă)
  if (window.top === window && !document.querySelector('script[src$="/js/pliabil.js"]')) {
    const sp = document.createElement('script');
    sp.src = '/js/pliabil.js';
    sp.defer = true;
    document.head.append(sp);
  }
  // scrisul ușor de citit și contrastul mare, alese în portal (bara de sus), se aplică și în joc
  try {
    const rad = document.documentElement;
    const disl = localStorage.getItem('je:dislexie') === '1';
    const contr = localStorage.getItem('je:contrast') === '1';
    rad.classList.toggle('scris-dislexie', disl);
    rad.classList.toggle('contrast-mare', contr);
    if ((disl || contr) && !document.querySelector('link[href="/css/accesibil.css"]')) document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: '/css/accesibil.css' }));
  } catch {
    /* fără localStorage: jocul rămâne cu scrisul obișnuit */
  }
  const Q = window.JOCURI_INTREBARI;
  const MAT = window.JOCURI_MATERII || {};
  // formatele noi de întrebări (Ș1): modulul se aduce doar când pornește jocul, ca să nu îngreuneze prima încărcare
  const adresa = (f) => {
    try {
      return new URL(f, document.currentScript?.src || location.href).href;
    } catch {
      return `/games/shared/${f}`;
    }
  };
  const ADRESA_FORMATE = adresa('formate.js');
  // propozițiile din cele 372 de cărți, pentru „🔢 Ordonează” (scripts/propozitii-carti.mjs); fără ele, lista mică
  const ADRESA_CARTI = adresa('propozitii-carti.js');
  const script = (src) => new Promise((ok) => {
    const sc = document.createElement('script');
    sc.src = src;
    sc.onload = () => ok(true);
    sc.onerror = () => ok(false);
    document.head.append(sc);
  });
  let formateP = null;
  function incarcaFormate() {
    if (window.JOCURI_FORMATE && window.JOCURI_PROPOZITII_CARTI) return Promise.resolve(window.JOCURI_FORMATE);
    return (formateP ||= Promise.all([window.JOCURI_FORMATE || script(ADRESA_FORMATE), window.JOCURI_PROPOZITII_CARTI || script(ADRESA_CARTI)]).then(() => {
      if (!window.JOCURI_FORMATE || !window.JOCURI_PROPOZITII_CARTI) formateP = null; // altă dată mai încercăm
      return window.JOCURI_FORMATE || null;
    }));
  }
  /** Profesorul alege în setările jocului: „Doar clasice” sau „Amestecate (recomandat)”, pentru toate jocurile clasei. */
  const formateAmestecate = () => {
    try {
      return localStorage.getItem('jocuri:formate') !== 'clasice';
    } catch {
      return true;
    }
  };
  const KEY = 'jocuri:setari';
  const CLASE = { 0: 'Clasa pregătitoare', 1: 'Clasa I', 2: 'Clasa a II-a', 3: 'Clasa a III-a', 4: 'Clasa a IV-a' };
  const SIDES = ['left', 'right'];

  // ---------- jucat ACASĂ, din aplicația familiei (#acasa): singur, cu Kooli, cu familia sau online ----------
  // /games/x-si-0/index.html?mod=kooli&clasa=2&eu=Ana&cu=Kooli&lent=1&kooli=calm#acasa
  // online: &online=<id>&copil=<id>&parte=left|right&seed=<n> (cel care invită e „left”)
  const ACASA = location.hash === '#acasa'
    ? (() => {
        const p = new URLSearchParams(location.search);
        const mod = ['singur', 'kooli', 'familie', 'online'].includes(p.get('mod')) ? p.get('mod') : 'familie';
        return {
          mod,
          clasa: [0, 1, 2, 3, 4].includes(Number(p.get('clasa'))) ? Number(p.get('clasa')) : 2,
          materie: p.get('materie') || null,
          eu: (p.get('eu') || 'Eu').slice(0, 20),
          cu: (p.get('cu') || (mod === 'kooli' ? 'Kooli' : '')).slice(0, 20),
          lent: p.get('lent') === '1',
          // 🧩 profilul de sprijin al copilului (aplicația familiei): ⏳ timp prelungit și 🔢 mai puține variante
          timp: [1.5, 2].includes(Number(p.get('timp'))) ? Number(p.get('timp')) : 1,
          putine: p.get('putine') === '1',
          citeste: p.get('citeste') === '1', // 🔊 întrebări citite de Kooli (doar cu vocea înregistrată)
          kooli: p.get('kooli') === 'cursa' ? 'cursa' : 'calm',
          online: Number(p.get('online')) || null,
          copil: Number(p.get('copil')) || null,
          parte: p.get('parte') === 'right' ? 'right' : 'left',
          seed: Number(p.get('seed')) || 1,
        };
      })()
    : null;
  /** Numere „la întâmplare” care ies la fel pe două telefoane cu aceeași sămânță (jocul online). */
  function mulberry32(a) {
    a >>>= 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const shuffleCu = (rng) => (a) => {
    const r = [...a];
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [r[i], r[j]] = [r[j], r[i]];
    }
    return r;
  };

  /**
   * Legătura cu celălalt telefon (jocul online). Mesajele trec prin server, în ordine; fiecare are runda (r),
   * tipul (t), jucătorul (s) și datele (d). Răspunsurile și mutările celuilalt așteaptă la coadă până le cere jocul.
   */
  function retea(A) {
    const baza = `/api/familie/copii/${A.copil}/joc-online/${A.online}`;
    const cere = (url, body) => fetch(url, { method: body ? 'POST' : 'GET', credentials: 'same-origin', headers: body ? { 'content-type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
    const somn = (ms) => new Promise((ok) => setTimeout(ok, ms));
    let dupa = 0;
    let oprit = false;
    let runda = 0;
    const cozi = new Map(); // „r|s|t” → mesaje sosite, încă necerute
    const astept = new Map(); // „r|s|t” → funcții care le așteaptă
    const ascult = new Map(); // tip → funcție (pentru runda curentă)
    const neascultate = new Map(); // „r|t” → mesaje sosite înainte să le asculte jocul
    const R = { runda: 0, laStare: null, laMesaj: null, ultimaStare: null };
    function livreaza(m) {
      if (localStorage.getItem("jocuri:debug")) console.log("primit", JSON.stringify(m));
      if (!m || typeof m !== 'object') return;
      R.laMesaj?.(m);
      if (m.t === 'raspuns' || m.t === 'mutare') {
        const k = `${m.r}|${m.s}|${m.t}`;
        const f = astept.get(k)?.shift();
        if (f) return f(m.d);
        if (!cozi.has(k)) cozi.set(k, []);
        cozi.get(k).push(m.d);
        return;
      }
      if (m.r !== runda) {
        if (m.r > runda) (neascultate.get(`${m.r}|${m.t}`) || neascultate.set(`${m.r}|${m.t}`, []).get(`${m.r}|${m.t}`)).push(m);
        return;
      }
      const f = ascult.get(m.t);
      if (f) f(m.d, m.s);
      else (neascultate.get(`${m.r}|${m.t}`) || neascultate.set(`${m.r}|${m.t}`, []).get(`${m.r}|${m.t}`)).push(m);
    }
    (async function bucla() {
      while (!oprit) {
        try {
          const r = await cere(`${baza}/ev?dupa=${dupa}`);
          if (r.status === 404 || r.status === 403) {
            R.laStare?.({ stare: 'abandonat' });
            break;
          }
          if (!r.ok) {
            await somn(2500);
            continue;
          }
          const d = await r.json();
          for (const e of d.ev) {
            dupa = Math.max(dupa, e.n);
            if (e.cine !== A.parte) livreaza(e.date);
          }
          R.ultimaStare = d.stare;
          R.laStare?.(d.stare);
          if (['abandonat', 'refuzat', 'anulat', 'expirat'].includes(d.stare?.stare)) break;
        } catch {
          await somn(2500);
        }
      }
    })();
    // trimiterea: pe rând, cu reîncercare (o mutare pierdută ar strica jocul pe celălalt telefon)
    const deTrimis = [];
    let trimit = false;
    async function golește() {
      if (trimit) return;
      trimit = true;
      while (deTrimis.length && !oprit) {
        try {
          const r = await cere(`${baza}/ev`, { date: deTrimis[0] });
          if (r.ok || r.status === 409 || r.status === 413) deTrimis.shift();
          else await somn(1500);
        } catch {
          await somn(1500);
        }
      }
      trimit = false;
    }
    Object.assign(R, {
      trimite(t, d, s = A.parte) {
        deTrimis.push({ r: runda, t, s, d });
        golește();
      },
      asteapta(k, f) {
        const key = `${runda}|${k}`;
        const m = cozi.get(key);
        if (m?.length) return f(m.shift());
        if (!astept.has(key)) astept.set(key, []);
        astept.get(key).push(f);
      },
      asculta(t, f) {
        ascult.set(t, f);
        const l = neascultate.get(`${runda}|${t}`);
        if (l) (neascultate.delete(`${runda}|${t}`), l.forEach((m) => f(m.d, m.s)));
      },
      rundaNoua(n) {
        runda = n;
        R.runda = n;
        ascult.clear();
        astept.clear();
      },
      rezultat: (castigator, scor) => cere(`${baza}/rezultat`, { castigator, scor }).catch(() => {}),
      revansa: () => cere(`${baza}/revansa`, {}).catch(() => {}),
      iese() {
        oprit = true;
        // keepalive: cererea pleacă și dacă pagina se închide imediat după
        return fetch(`${baza}/iesire`, { method: 'POST', keepalive: true, credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: '{}' }).catch(() => {});
      },
    });
    return R;
  }
  if (ACASA) document.documentElement.classList.add('acasa');
  // 🧩 regulile profilului de sprijin (mai puține variante): aduse doar când trebuie
  let SPRIJIN = null;
  if (ACASA?.putine) import('/js/sprijin-reguli.mjs').then((m) => (SPRIJIN = m), () => {});
  const RETEA = ACASA?.mod === 'online' && ACASA.online && ACASA.copil ? retea(ACASA) : null;

  // ---------- utilitare DOM ----------
  function el(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
      else if (k === 'html') e.innerHTML = v;
      else if (k === 'value') e.value = v;
      else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
      else if (k in e && typeof v !== 'string') e[k] = v;
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const k of kids.flat(Infinity)) if (k != null && k !== false) e.append(k instanceof Node ? k : document.createTextNode(String(k)));
    return e;
  }
  const shuffle = (a) => {
    const r = [...a];
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [r[i], r[j]] = [r[j], r[i]];
    }
    return r;
  };

  // ---------- sunet ----------
  let ac = null;
  let sunetPornit = localStorage.getItem('jocuri:sunet') !== '0';
  // toate sunetele trec printr-un volum general (mai tare) și un compresor, ca să nu „pârâie”
  let iesire = null;
  const CASTIG = 2.6;
  // volumul (0–1), același ca în lecții: glisorul din bara de sus, ținut minte pe dispozitiv
  const citesteVolum = () => {
    const v = parseFloat(localStorage.getItem('je:volum'));
    return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 1;
  };
  let volum = citesteVolum();
  function puneVolum(v) {
    volum = Math.min(1, Math.max(0, v));
    localStorage.setItem('je:volum', String(volum));
    if (iesire) iesire.gain.value = CASTIG * volum;
  }
  function audio() {
    ac ??= new AudioContext();
    if (ac.state === 'suspended') ac.resume();
    if (!iesire) {
      const comp = ac.createDynamicsCompressor();
      comp.threshold.value = -8;
      comp.knee.value = 0;
      comp.ratio.value = 20;
      comp.attack.value = 0.001;
      iesire = ac.createGain();
      iesire.gain.value = CASTIG * volum;
      iesire.connect(comp).connect(ac.destination);
    }
    return ac;
  }
  // zgomot filtrat (bubuituri, explozii, apă)
  function zgomot(start, len, vol, f1, f2, tip = 'lowpass') {
    if (!sunetPornit) return;
    try {
      const ac = audio();
      const t = ac.currentTime + start;
      const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * len), ac.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const src = ac.createBufferSource();
      src.buffer = buf;
      const flt = ac.createBiquadFilter();
      flt.type = tip;
      flt.frequency.setValueAtTime(f1, t);
      flt.frequency.exponentialRampToValueAtTime(f2, t + len);
      const g = ac.createGain();
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + len);
      src.connect(flt).connect(g).connect(iesire);
      src.start(t);
      src.stop(t + len + 0.02);
    } catch {}
  }
  // ton care alunecă de la o frecvență la alta (tunul „bum”, vaporul care se scufundă)
  // opțional: filtru (Hz, pentru sunete mai „moi”, ca o voce sau o trompetă) și vibrato [viteză Hz, adâncime Hz] (fluier, rață)
  function alunecare(f1, f2, start, len, type = 'sine', vol = 0.3, filtru = 0, vibrato = null) {
    if (!sunetPornit) return;
    try {
      const ac = audio();
      const t = ac.currentTime + start;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f1, t);
      if (f2 !== f1) o.frequency.exponentialRampToValueAtTime(f2, t + len);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + Math.min(0.012, len / 4));
      g.gain.exponentialRampToValueAtTime(0.001, t + len);
      if (vibrato) {
        const lfo = ac.createOscillator();
        const lg = ac.createGain();
        lfo.frequency.value = vibrato[0];
        lg.gain.value = vibrato[1];
        lfo.connect(lg).connect(o.frequency);
        lfo.start(t);
        lfo.stop(t + len + 0.02);
      }
      let nod = o;
      if (filtru) {
        const f = ac.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.value = filtru;
        nod = o.connect(f);
      }
      nod.connect(g).connect(iesire);
      o.start(t);
      o.stop(t + len + 0.02);
    } catch {}
  }
  function ton(f, start = 0, len = 0.15, type = 'sine', vol = 0.15) {
    if (!sunetPornit) return;
    try {
      const ac = audio();
      const t = ac.currentTime + start;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + len);
      o.connect(g).connect(iesire);
      o.start(t);
      o.stop(t + len + 0.02);
    } catch {}
  }
  const sunet = {
    // corect: „ding-ding” cu o sclipire
    ok: () => (ton(660, 0, 0.12, 'triangle', 0.2), ton(880, 0.1, 0.22, 'triangle', 0.2), ton(1760, 0.16, 0.12, 'sine', 0.06), ton(2637, 0.22, 0.15, 'sine', 0.05)),
    // greșit: „bonk-uaa” de desen animat (scurt, nu sperie)
    gresit: () => (alunecare(330, 300, 0, 0.2, 'sawtooth', 0.16, 1400), alunecare(280, 190, 0.2, 0.42, 'sawtooth', 0.16, 1100, [6, 6])),
    pas: () => alunecare(520, 520, 0, 0.1, 'triangle', 0.3),
    pac: () => (ton(120, 0, 0.12, 'sawtooth', 0.12), ton(80, 0.05, 0.15, 'square', 0.06)),
    start: () => ton(990, 0, 0.35, 'triangle'),
    victorie: () => (sunet.fanfara(), sunet.aplauze(0.7)),
    // ---- sunete tematice pentru jocuri ----
    fanfara: () => [[523, 0, 0.14], [659, 0.14, 0.14], [784, 0.28, 0.14], [1047, 0.42, 0.3], [784, 0.74, 0.14], [1047, 0.88, 0.6]].forEach(([f, t, l]) => (alunecare(f, f, t, l, 'sawtooth', 0.12, 2400, [5, 4]), ton(f / 2, t, l, 'triangle', 0.14))),
    aplauze: (start = 0, cat = 1.8) => { for (let i = 0; i < 70 * cat / 1.8; i++) zgomot(start + Math.random() * cat, 0.03 + Math.random() * 0.04, 0.25 + Math.random() * 0.25, 2600 + Math.random() * 1500, 1200, 'bandpass'); },
    // pierdere: trombonul trist „uaa-uaa-uaa-uaaa”
    trist: () => [[311, 0, 0.35], [294, 0.4, 0.35], [277, 0.8, 0.35], [262, 1.2, 0.9]].forEach(([f, t, l], i) => alunecare(f, i === 3 ? f * 0.94 : f, t, l, 'sawtooth', 0.17, 1000, i === 3 ? [5, 7] : null)),
    pop: () => alunecare(380, 950, 0, 0.1, 'sine', 0.8),
    boing: () => (alunecare(140, 520, 0, 0.32, 'sine', 0.4, 0, [18, 30]), alunecare(280, 1040, 0, 0.32, 'triangle', 0.08)),
    salt: () => alunecare(260, 880, 0, 0.2, 'triangle', 0.6),
    aterizare: () => (zgomot(0, 0.12, 0.5, 900, 150), alunecare(120, 60, 0, 0.12, 'sine', 0.4)),
    zar: () => { for (let i = 0; i < 9; i++) zgomot(i * 0.055 + Math.random() * 0.02, 0.04, 0.45, 3500, 1800, 'bandpass'); ton(220, 0.52, 0.08, 'square', 0.1); },
    clopotel: (f = 1320) => [[1, 0.25, 1.4], [2.76, 0.1, 0.9], [5.4, 0.05, 0.5]].forEach(([k, v, l]) => ton(f * k, 0, l, 'sine', v)),
    moneda: () => (ton(988, 0, 0.1, 'square', 0.18), ton(1319, 0.1, 0.45, 'square', 0.18)),
    comoara: () => [988, 1319, 1568, 1976, 2637].forEach((f, i) => (ton(f, i * 0.07, 0.3, 'square', 0.06), ton(f * 2, i * 0.07 + 0.03, 0.2, 'sine', 0.04))),
    magie: () => { [1047, 1319, 1568, 2093, 2637, 3136].forEach((f, i) => ton(f, i * 0.05, 0.35, 'sine', 0.12)); for (let i = 0; i < 6; i++) ton(3000 + Math.random() * 2000, 0.25 + i * 0.06, 0.08, 'sine', 0.05); },
    lacat: () => (zgomot(0, 0.05, 0.6, 5000, 2500, 'bandpass'), ton(1400, 0, 0.04, 'square', 0.1), zgomot(0.12, 0.06, 0.6, 4000, 2000, 'bandpass'), ton(900, 0.12, 0.05, 'square', 0.1)),
    deschis: () => (sunet.lacat(), sunet.clopotel(1568), ton(2093, 0.25, 0.6, 'sine', 0.12)),
    fluier: (len = 0.6) => (alunecare(2900, 2900, 0, len, 'sine', 0.22, 0, [28, 220]), zgomot(0, len, 0.08, 6000, 4000, 'bandpass')),
    ciripit: () => [0, 0.12, 0.24].forEach((t) => alunecare(2200, 3800, t, 0.07, 'sine', 0.18)),
    quac: (start = 0) => [0, 0.17].forEach((t) => alunecare(620, 470, start + t, 0.14, 'sawtooth', 0.3, 1300, [30, 25])),
    pusca: () => (zgomot(0, 0.3, 0.9, 7000, 250), alunecare(220, 55, 0, 0.22, 'sine', 0.6)),
    nom: () => [0, 0.11].forEach((t) => alunecare(520, 180, t, 0.08, 'square', 0.12, 1500)),
    swoosh: () => zgomot(0, 0.32, 1, 600, 4500, 'bandpass'),
    creion: () => { for (let i = 0; i < 5; i++) zgomot(i * 0.06, 0.05, 0.35, 4500, 2500, 'bandpass'); },
    buzzer: () => (alunecare(150, 150, 0, 0.6, 'square', 0.25), alunecare(157, 157, 0, 0.6, 'sawtooth', 0.2)),
    zgarietura: () => (alunecare(900, 90, 0, 0.4, 'sawtooth', 0.35, 1800), zgomot(0, 0.35, 0.5, 3000, 300, 'bandpass')),
    melodie: () => [523, 587, 659, 784, 659, 587, 523, 659].forEach((f, i) => (ton(f, i * 0.16, 0.15, 'triangle', 0.14), i % 2 || ton(f / 2, i * 0.16, 0.15, 'sine', 0.1))),
    tobe: () => { for (let i = 0; i < 10; i++) (alunecare(140, 70, i * 0.07, 0.07, 'sine', 0.35), zgomot(i * 0.07, 0.04, 0.12, 3000, 1500, 'bandpass')); alunecare(120, 50, 0.72, 0.35, 'sine', 0.6); zgomot(0.72, 0.6, 0.4, 7000, 3000, 'highpass'); },
    tic: () => alunecare(1000, 1000, 0, 0.06, 'sine', 0.15),
    fanfaraMica: () => [[784, 0, 0.12], [988, 0.12, 0.12], [1175, 0.24, 0.35]].forEach(([f, t, l]) => (alunecare(f, f, t, l, 'sawtooth', 0.1, 2400), ton(f / 2, t, l, 'triangle', 0.12))),
    pasi: () => [0, 0.13].forEach((t) => (zgomot(t, 0.06, 0.5, 1200, 300), ton(110, t, 0.06, 'sine', 0.3))),
    aterizareMica: () => (zgomot(0, 0.1, 0.7, 900, 200), alunecare(130, 70, 0, 0.1, 'sine', 0.5)),
    buf: () => (zgomot(0, 0.18, 0.7, 1500, 120), alunecare(180, 60, 0, 0.18, 'sine', 0.6)),
    cadere: () => (alunecare(1200, 150, 0, 0.6, 'sine', 0.2), zgomot(0.6, 0.2, 0.6, 1000, 100), alunecare(180, 60, 0.6, 0.18, 'sine', 0.6)),
    surub: () => { for (let i = 0; i < 4; i++) (zgomot(i * 0.07, 0.04, 0.4, 6000, 3000, 'bandpass'), ton(2200 + i * 150, i * 0.07, 0.03, 'square', 0.05)); ton(1800, 0.32, 0.25, 'triangle', 0.12); },
    robot: () => [880, 1320, 660, 1760, 990, 1480].forEach((f, i) => ton(f, 0.3 + i * 0.09, 0.08, 'square', 0.09)),
    tastatura: () => (alunecare(1200, 1200, 0, 0.07, 'square', 0.15), zgomot(0, 0.05, 0.6, 5000, 3000, 'bandpass')),
    usa: () => (alunecare(180, 260, 0, 0.7, 'sawtooth', 0.1, 900, [9, 30]), zgomot(0.7, 0.15, 0.5, 800, 150), sunet.fanfara(), sunet.aplauze(1.2)),
    mormait: () => (alunecare(110, 80, 0, 0.6, 'sawtooth', 0.22, 500, [11, 12]), zgomot(0, 0.6, 0.25, 500, 200)),
    gong: () => [[1, 0.3, 2], [1.48, 0.12, 1.5], [2.1, 0.08, 1]].forEach(([k, v, l]) => alunecare(196 * k, 196 * k * 0.99, 0, l, 'sine', v)),
    quacTrist: () => alunecare(560, 330, 0.1, 0.4, 'sawtooth', 0.28, 1200, [25, 30]),
    toba: () => (alunecare(150, 50, 0, 0.12, 'sine', 0.55), zgomot(0, 0.03, 0.2, 2000, 800)),
    // „au!” de desen animat (când se lovește ceva)
    au: () => alunecare(700, 350, 0.05, 0.3, 'sawtooth', 0.3, 1600, [14, 40]),
    cinel: () => zgomot(0, 0.08, 0.35, 9000, 7000, 'highpass'),
    // bubuitură de tun: pocnetul, „bum”-ul adânc și ecoul
    tun: () => (zgomot(0, 0.12, 0.9, 4000, 300), alunecare(160, 38, 0, 0.7, 'sine', 0.9), zgomot(0.02, 1.1, 0.55, 900, 60), alunecare(90, 30, 0.05, 0.9, 'triangle', 0.4)),
    // lovitură în vapor: tunul, apoi explozia cu trosnet
    // ghiuleaua care șuieră prin aer
    suier: () => alunecare(1500, 450, 0, 0.45, 'sine', 0.3),
    // lovitură în vapor: șuieratul, apoi explozia (bubuitură adâncă + trosnet)
    explozie: () => (sunet.suier(), alunecare(150, 35, 0.42, 0.9, 'sine', 0.6), zgomot(0.42, 0.9, 0.5, 2500, 100), zgomot(0.5, 0.3, 0.4, 5000, 1500, 'bandpass'), alunecare(120, 45, 0.45, 0.6, 'sawtooth', 0.25)),
    // ghiulea în apă: plescăit
    plescait: () => (sunet.suier(), zgomot(0.42, 0.7, 0.6, 3000, 400, 'bandpass'), alunecare(900, 250, 0.42, 0.25, 'sine', 0.15), zgomot(0.6, 0.5, 0.25, 1200, 200)),
    // vaporul se scufundă: sirena care coboară, apa care îl înghite și bulele
    scufundat: () => {
      alunecare(520, 70, 0, 2.2, 'sawtooth', 0.32);
      alunecare(530, 75, 0, 2.2, 'square', 0.08);
      zgomot(0.3, 2.4, 0.75, 1500, 120);
      for (let i = 0; i < 12; i++) {
        const f = 300 + Math.random() * 500;
        alunecare(f, f * 2.2, 1.2 + i * 0.13 + Math.random() * 0.06, 0.09, 'sine', 0.35);
      }
    },
  };

  // ---------- tastatură (opțional, pentru cine nu are tablă interactivă) ----------
  const taste = new Map();
  window.addEventListener('keydown', (e) => {
    if (e.target.matches?.('input, textarea')) return;
    const f = taste.get(e.key);
    if (f) (e.preventDefault(), f());
  });

  // ---------- citire cu voce tare (pentru cei mici, care încă silabisesc) ----------
  /** Textul de rostit: fără emoji, cu semnele de calcul spuse în cuvinte. */
  // un semn singur, ca variantă de răspuns, îl spunem pe nume
  const SEMN_SINGUR = { __proto__: null, '<': 'Semnul mai mic', '>': 'Semnul mai mare', '=': 'Semnul: egal', '+': 'Semnul plus', '-': 'Semnul minus', '−': 'Semnul minus', '×': 'Semnul ori', ':': 'Semnul împărțit', '≤': 'Semnul mai mic sau egal', '≥': 'Semnul mai mare sau egal' };
  // „Ce literă lipsește? p_ine”: cuvântul cu o literă lipsă îl spunem pe litere, iar locul gol e „liniuță”
  // („pe, liniuță, i, en, e”). Citit întreg, vocea lipea literele („pine”) sau inventa un cuvânt („sw_ng” → „switching”).
  const NUME_LITERE = { __proto__: null, a: 'a', b: 'be', c: 'ce', d: 'de', e: 'e', f: 'ef', g: 'ge', h: 'haș', i: 'i', j: 'je', k: 'ca', l: 'el', m: 'em', n: 'en', o: 'o', p: 'pe', q: 'chiu', r: 'er', s: 'es', t: 'te', u: 'u', v: 've', w: 'dublu ve', x: 'ics', y: 'i grec', z: 'ze', ă: 'ă', â: 'â', î: 'î', ș: 'șe', ş: 'șe', ț: 'țe', ţ: 'țe' };
  const peLitere = (t) => String(t).replace(/[„“"«]?(\p{L}*)_(\p{L}*)[”"»]?/gu, (tot, a, b) => {
    if (!a && !b) return tot;
    const litere = (x) => [...x.toLowerCase()].map((l) => NUME_LITERE[l] || l);
    return ` ${[...litere(a), 'liniuță', ...litere(b)].join(', ')}. `;
  });
  // Cifrele romane și unitățile de măsură, spuse în română (vocea le citea englezește: „53 meters”,
  // „persoana I” → „inițiativă”). Același cod e și în server/kooli.js și în public/games/shared/joc.js.
  const rostireRo = (() => {
    const U = ['zero', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă'];
    const S = ['zece', 'unsprezece', 'doisprezece', 'treisprezece', 'paisprezece', 'cincisprezece', 'șaisprezece', 'șaptesprezece', 'optsprezece', 'nouăsprezece'];
    const Z = ['', '', 'douăzeci', 'treizeci', 'patruzeci', 'cincizeci', 'șaizeci', 'șaptezeci', 'optzeci', 'nouăzeci'];
    const cuv = (n, f = false) => {
      if (n < 10) return f && n === 2 ? 'două' : f && n === 1 ? 'o' : U[n];
      if (n < 20) return f && n === 12 ? 'douăsprezece' : S[n - 10];
      if (n < 100) return Z[Math.floor(n / 10)] + (n % 10 ? ` și ${f && n % 10 === 2 ? 'două' : f && n % 10 === 1 ? 'una' : U[n % 10]}` : '');
      if (n < 1000) return (Math.floor(n / 100) === 1 ? 'o sută' : `${cuv(Math.floor(n / 100), true)} sute`) + (n % 100 ? ` ${cuv(n % 100, f)}` : '');
      const m = Math.floor(n / 1000), r = n % 1000, d = m % 100;
      return (m === 1 ? 'o mie' : `${cuv(m, true)} ${m >= 20 && (d === 0 || d >= 20) ? 'de ' : ''}mii`) + (r ? ` ${cuv(r, f)}` : '');
    };
    const de = (n) => (n >= 20 && (n % 100 === 0 || n % 100 >= 20) ? 'de ' : '');
    // [singular, plural, neutru (două grame), feminin (o sută)]
    const MAS = { mm: ['milimetru', 'milimetri'], cm: ['centimetru', 'centimetri'], dm: ['decimetru', 'decimetri'], m: ['metru', 'metri'], km: ['kilometru', 'kilometri'], g: ['gram', 'grame', 1], kg: ['kilogram', 'kilograme', 1], mg: ['miligram', 'miligrame', 1], l: ['litru', 'litri'], dl: ['decilitru', 'decilitri'], cl: ['centilitru', 'centilitri'], ml: ['mililitru', 'mililitri'], h: ['oră', 'ore', 1, 1], min: ['minut', 'minute', 1] };
    const cuUnitate = (n, z, [unu, multe, neutru, fem]) => {
      if (z) return `${cuv(n)} virgulă ${z.length > 2 ? [...z].map((c) => U[c]).join(' ') : cuv(Number(z))} ${multe}`;
      if (n === 1) return `${fem ? 'o' : 'un'} ${unu}`;
      if (!(n <= 999999)) return `${n} ${multe}`;
      return `${cuv(n, !!neutru)} ${de(n)}${multe}`;
    };
    const ROM = /^(?=[IVXLC])C{0,3}(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/;
    const VAL = { I: 1, V: 5, X: 10, L: 50, C: 100 };
    const dinRoman = (r) => [...r].reduce((a, c, i, t) => (VAL[c] < (VAL[t[i + 1]] || 0) ? a - VAL[c] : a + VAL[c]), 0);
    const ORD_F = ['', 'întâi', 'doua', 'treia', 'patra', 'cincea', 'șasea', 'șaptea', 'opta', 'noua', 'zecea', 'unsprezecea', 'douăsprezecea'];
    const ordF = (n) => ORD_F[n] || `${cuv(n)}a`;
    const ordM = (n) => (n === 1 ? 'întâi' : cuv(n).replace(/opt$/, 'optu') + 'lea');
    const LITERA = { I: 'i', V: 've', X: 'ics', L: 'el', C: 'ce' };
    return (t) => {
      let s = String(t)
        // „5 s, 2 z, 3 u” (sute, zeci, unități)
        .replace(/(\d+)\s*s\s*,\s*(\d+)\s*z\s*,\s*(\d+)\s*u\b/g, (_, a, b, c) => [[a, 'sută', 'sute'], [b, 'zece', 'zeci'], [c, 'unitate', 'unități']].map(([n, u1, um]) => (Number(n) === 1 ? `o ${u1}` : `${cuv(Number(n), true)} ${de(Number(n))}${um}`)).join(', '))
        // „= ? kg” → „= câte kilograme”
        .replace(/(?<!\p{L})\?\s*(mm|cm|dm|km|kg|mg|ml|dl|cl|min|m|g|l|h)(?![\p{L}\d²³’'])/gu, (_, u) => `${MAS[u][2] ? 'câte' : 'câți'} ${MAS[u][1]}`)
        // unități de măsură: „53 m” → „cincizeci și trei de metri”, „6 m²” → „șase metri pătrați”
        .replace(/(\d+)(?:,(\d+))?\s*(mm|cm|dm|km|m)²/g, (_, n, z, u) => `${cuUnitate(Number(n), z, MAS[u])} ${Number(n) === 1 && !z ? 'pătrat' : 'pătrați'}`)
        .replace(/(\d+)(?:,(\d+))?\s*(mm|cm|dm|km|kg|mg|ml|dl|cl|min|m|g|l|h)(?![\p{L}\d²³])/gu, (_, n, z, u) => cuUnitate(Number(n), z, MAS[u]))
        // cifrele romane: „al XV-lea”, „a III-a”, „persoana I”, „secolul XV”
        .replace(/\bal ([IVXLC]+)-lea\b/g, (x, r) => (ROM.test(r) ? `al ${ordM(dinRoman(r))}` : x))
        .replace(/\ba ([IVXLC]+)-a\b/g, (x, r) => (ROM.test(r) ? `a ${ordF(dinRoman(r))}` : x))
        .replace(/\b([Pp]ersoana|[Cc]lasa|[Ss]ecolul|[Pp]artea|[Cc]apitolul|[Ll]ecția|[Ee]tapa|[Gg]rupa|[Vv]olumul|[Aa]ctul) I(?![\p{L}-])/gu, '$1 întâi')
        .replace(/\b([Ss]ecolul|[Ss]ecolele) ([IVXLC]+)(?![\p{L}-])/gu, (x, w, r) => (ROM.test(r) ? `${w} al ${ordM(dinRoman(r))}` : x));
      // celelalte cifre romane („XXIV”, „I sau VI”): pe litere, ca să nu dea răspunsul („ics, ics, i, ve”)
      const romanesc = /[ăâîșțşţ]/i.test(s) || ROM.test(s.trim().replace(/[.?!]$/, ''));
      s = s.replace(/(^|[^\p{L}\d-])([IVXLC]+)(?![\p{L}\d-])/gu, (x, a, r) => (ROM.test(r) && (r.length > 1 || romanesc) ? `${a}${[...r].map((c) => LITERA[c]).join(', ')}` : x));
      return s;
    };
  })();
  function vorbit(t) {
    const singur = SEMN_SINGUR[String(t ?? '').trim()];
    if (singur) return singur;
    return rostireRo(peLitere(String(t ?? '').replace(/_{2,}/g, ' ... ')))
      .replace(/<\/?[a-z][^<>]*>/gi, ' ')
      .replace(/\p{Extended_Pictographic}|\uFE0F|\u200D|[\u{1F1E6}-\u{1F1FF}]/gu, ' ')
      .replace(/(\d)\s*\/\s*(?=\d)/g, '$1 supra ') // fracțiile: „7/10” → „7 supra 10”
      .replace(/(\d)\s*[x×·]\s*(?=\d)/g, '$1 ori ')
      .replace(/(\d)(?:\s+:\s+|\s*÷\s*)(?=\d)/g, '$1 împărțit la ') // „7:30” e o oră
      .replace(/\+/g, ' plus ')
      .replace(/([\d?])(?:\s+[-−–]\s+|\s*−\s*)(?=[\d?])/g, '$1 minus ') // „101–102” (ani) rămâne
      .replace(/<=|≤/g, ' mai mic sau egal cu ')
      .replace(/>=|≥/g, ' mai mare sau egal cu ')
      .replace(/(\d)\s*<\s*(?=\d)/g, '$1 este mai mic decât ')
      .replace(/(\d)\s*>\s*(?=\d)/g, '$1 este mai mare decât ')
      .replace(/</g, ' mai mic decât ')
      .replace(/>/g, ' mai mare decât ')
      .replace(/[☐□▢⬜]/g, ' ... ')
      .replace(/=\s*\?(?=[\s)]|$)/g, ' egal cât ')
      .replace(/=/g, ' egal ')
      .replace(/(^|[\s(])\?(?=[\s)]|$)/g, '$1 ce număr ')
      .replace(/_{2,}|…|\.{3}/g, ' ... ')
      .replace(/[«»„”"]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }
  const DIACRITICE = { test: (x) => eRomanesc(String(x)) };
  const eRomanesc = (x) => /[ășțşţ]/i.test(x) || (/[âî]/i.test(x) && !/[éèêëçàùûôœ’']|(^|\s)(le|la|les|un|une|des|du)(\s|$)/i.test(x)); // â/î sunt și în franceză (gâteau, s’il te plaît): acolo nu înseamnă română
  // Vocea: doar vocea înregistrată a lui Kooli (public/js/voce-inregistrata.mjs), propoziție cu propoziție.
  // Vocea dispozitivului NU se folosește niciodată: o propoziție fără fișier înregistrat se sare.
  let modulVoce = null;
  const voceInregistrata = () => (modulVoce ||= import('/js/voce-inregistrata.mjs'));
  const lipsaFisier = new Set();
  const playerVoce = typeof Audio === 'function' ? new Audio() : null;
  let citireVoce = 0;
  function redaFisier(url, id) {
    if (!playerVoce || lipsaFisier.has(url) || id !== citireVoce) return Promise.resolve();
    return new Promise((ok) => {
      const gata = () => (clearTimeout(t), ok());
      const t = setTimeout(gata, 20000);
      playerVoce.onended = gata;
      playerVoce.onerror = () => (lipsaFisier.add(url), gata());
      playerVoce.src = url;
      playerVoce.volume = volum;
      playerVoce.play().catch(gata);
    });
  }
  const lipsaVoce = () => false;
  // Un cititor cu voce înregistrată (Kooli, în aplicația familiei) poate lua locul cititorului de aici:
  // window.JocCititor = { citeste(ex, nod), opreste() }. nod = întrebarea afișată, ca să lumineze variantele.
  const opresteVocea = () => {
    window.JocCititor?.opreste?.();
    citireVoce++;
    playerVoce?.pause();
  };
  /** Citește întrebarea și variantele. La limbile străine, variantele se citesc cu vocea înregistrată în limba lor. */
  async function citesteCuVoce(ex, nod = null) {
    if (window.JocCititor && ex) return window.JocCititor.citeste(ex, nod);
    if (!ex) return;
    opresteVocea();
    const id = citireVoce;
    const parti = [];
    const spune = (t, lang = 'ro-RO') => {
      const v = vorbit(t);
      if (v) parti.push([v, lang]);
    };
    const strain = { engleza: 'en-GB', franceza: 'fr-FR', germana: 'de-DE', spaniola: 'es-ES', italiana: 'it-IT' }[ex.subject];
    const limba = (lista) => (strain && !lista.some((c) => DIACRITICE.test(c)) ? strain : 'ro-RO');
    const P = ex.potrivire;
    if (Array.isArray(ex.vorbire)) {
      // formatele noi: doar textele exacte (întrebarea din bancă, răspunsul propus, cuvintele butoanelor)
      const lang = limba(ex.vorbire);
      ex.vorbire.forEach((t) => spune(t, lang));
    } else if (P) {
      spune(P.enunt);
      P.perechi.forEach((p) => spune(p[0], limba(P.perechi.map((x) => x[0]))));
    } else {
      if (ex.visual) spune(ex.visual);
      spune(ex.prompt);
      const lang = limba(ex.choices || []);
      (ex.choices || []).forEach((c) => spune(c, lang));
    }
    let M;
    try {
      M = await voceInregistrata();
    } catch {
      return;
    }
    // indexul vocii (dacă s-a încărcat) spune ce propoziții au fișier: nu cerem mp3-uri care nu există
    const V = window.JOCURI_VOCE;
    for (const [t, lang] of parti)
      for (const p of M.propozitii(t)) {
        if (V?.gata?.() && !V.are(lang, p)) continue;
        if (id !== citireVoce || (nod && (!nod.isConnected || nod.classList.contains('raspuns-dat')))) return;
        await redaFisier(await M.cale(lang, p), id);
      }
  }
  const butonCitire = (ex) => {
    // o întrebare fără nicio propoziție înregistrată: butonul rămâne, dar spune de ce tace
    const fara = window.JocCititor ? false : window.JOCURI_VOCE?.acoperire?.(ex) === 0;
    return el('button', { class: `citeste${fara ? ' fara-voce' : ''}`, type: 'button', title: fara ? 'Întrebarea aceasta nu are încă voce înregistrată' : 'Citește cu voce tare', 'aria-label': 'Citește cu voce tare', style: fara ? { opacity: '.45' } : undefined, onpointerdown: (e) => (e.preventDefault(), e.stopPropagation(), citesteCuVoce(ex, e.currentTarget.closest('.intrebare'))) }, '🔊');
  };

  // ---------- 🚩 raportează o întrebare greșită (fereastra e în raport.js) ----------
  function deschideRaport(ex) {
    opresteVocea();
    window.JocRaport?.deschide(ex);
  }
  const butonRaport = (ex) =>
    window.JocRaport ? el('button', { class: 'raporteaza', type: 'button', title: 'Raportează o greșeală la această întrebare', 'aria-label': 'Raportează o greșeală la această întrebare', onpointerdown: (e) => (e.preventDefault(), e.stopPropagation(), deschideRaport(ex.baza || ex)) }, '🚩') : null;

  // „ecran mare”: textul întrebărilor mai mare, pentru tabla interactivă văzută din fundul clasei
  const ecranMare = () => localStorage.getItem('jocuri:ecran-mare') === '1';
  document.documentElement.classList.toggle('mare', ecranMare());
  function butonEcranMare() {
    const b = el('button', { class: `btn-mic btn-litere ${ecranMare() ? 'activ' : ''}`, title: 'Litere mari: întrebările și răspunsurile mai mari, pentru toată clasa' }, 'A+');
    b.onclick = () => {
      localStorage.setItem('jocuri:ecran-mare', ecranMare() ? '0' : '1');
      document.documentElement.classList.toggle('mare', ecranMare());
      b.classList.toggle('activ', ecranMare());
    };
    return b;
  }

  // ---------- setări ----------
  function citeste() {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '{}') || {};
    } catch {
      return {};
    }
  }
  function normalizeaza(s) {
    const grade = [0, 1, 2, 3, 4].includes(Number(s.grade)) ? Number(s.grade) : 2;
    const disp = Q.disponibile(grade);
    let subjects = (Array.isArray(s.subjects) ? s.subjects : []).filter((x) => disp.includes(x));
    if (!subjects.length) subjects = disp.slice(0, 2);
    const team = (t, nume) => ({
      name: String(t?.name || nume).slice(0, 24),
      players: (Array.isArray(t?.players) ? t.players : []).map((p) => String(p).trim()).filter(Boolean).slice(0, 40),
    });
    return { ...s, grade, subjects, teams: { left: team(s.teams?.left, 'Echipa Roșie'), right: team(s.teams?.right, 'Echipa Albastră') } };
  }

  // ---------- întrebări și răspunsuri ----------
  const clsMarime = (t) => MAT.answerClass?.(t) ?? '';
  const promptLung = (p) => (p.length > 70 ? 'lung' : p.length > 40 ? 'mediu' : '');

  /**
   * „Unește coloana A cu coloana B”: ex.potrivire = {enunt, coloane:[A, B], perechi:[[a, b], …]}.
   * Termenul evidențiat din stânga se leagă de definiția apăsată în dreapta (sau tasta ei).
   * Răspunsul e corect dacă toate perechile au fost legate fără nicio greșeală.
   */
  function potrivire(ex, opts = {}) {
    const P = ex.potrivire;
    const n = P.perechi.length;
    let ordine = shuffle([...Array(n).keys()]);
    if (n > 1 && ordine.every((x, i) => x === i)) ordine = [...ordine.slice(1), ordine[0]];
    const legat = Array(n).fill(false);
    let activ = 0;
    let greseli = 0;
    let gata = false;
    let culoare = 0;
    const butA = P.perechi.map(([a], i) => el('button', { class: 'pot-a', onpointerdown: (e) => (e.preventDefault(), alegeA(i)) }, a));
    const butB = ordine.map((i, j) =>
      el('button', { class: `pot-b ${clsMarime(P.perechi[i][1])}`, onpointerdown: (e) => (e.preventDefault(), alegeB(j)) }, opts.taste?.[j] ? el('span', { class: 'tasta' }, opts.taste[j]) : null, P.perechi[i][1]),
    );
    const tasteFolosite = [];
    (opts.taste || []).forEach((k, j) => {
      if (j < n) {
        taste.set(k, () => alegeB(j));
        tasteFolosite.push(k);
      }
    });
    const elibereaza = () => tasteFolosite.forEach((k) => taste.delete(k));
    const evidentiaza = () => butA.forEach((b, i) => b.classList.toggle('activ', i === activ && !gata));
    function alegeA(i) {
      if (gata || legat[i] || nod.classList.contains('blocat')) return;
      activ = i;
      evidentiaza();
    }
    function leaga(i, j) {
      legat[i] = true;
      const c = `p${culoare++ % 6}`;
      butA[i].classList.add('legat', c);
      butB[j].classList.add('legat', c);
      const nr = el('span', { class: 'pot-nr' }, String(culoare));
      butA[i].prepend(nr);
      butB[j].prepend(nr.cloneNode(true));
    }
    function alegeB(j) {
      if (gata || nod.classList.contains('blocat') || butB[j].classList.contains('legat')) return;
      if (ordine[j] === activ) {
        leaga(activ, j);
        ton(740, 0, 0.09, 'triangle');
      } else {
        greseli++;
        butB[j].classList.remove('gresit');
        void butB[j].offsetWidth;
        butB[j].classList.add('gresit');
        setTimeout(() => butB[j].classList.remove('gresit'), 600);
        ton(220, 0, 0.12, 'square', 0.06);
      }
      const ramase = legat.map((x, i) => (x ? -1 : i)).filter((i) => i >= 0);
      // ultima pereche se leagă singură
      if (ramase.length === 1) leaga(ramase[0], ordine.indexOf(ramase[0]));
      if (legat.every(Boolean)) return termina(greseli === 0);
      activ = ramase[0];
      evidentiaza();
    }
    function termina(corect) {
      if (gata) return;
      gata = true;
      elibereaza();
      opresteVocea();
      evidentiaza();
      nod.classList.add('raspuns-dat');
      const expl = [!corect && greseli ? `Ai avut ${greseli === 1 ? 'o greșeală' : `${greseli} greșeli`}. Uită-te la perechile corecte!` : null, ex.explicatie].filter(Boolean).join(' ') || null;
      if (expl && !opts.faraExplicatie) nod.append(el('div', { class: 'explicatie' }, '💡 ', expl));
      opts.onRaspuns?.(corect, corect ? ex.correctIndex : -1);
    }
    const nod = el(
      'div',
      { class: 'intrebare potrivire' },
      ...antet(ex),
      el('div', { class: `enunt ${promptLung(P.enunt)}` }, '🔗 ', P.enunt),
      el(
        'div',
        { class: 'pot-coloane' },
        el('div', { class: 'pot-col' }, el('div', { class: 'pot-titlu' }, P.coloane?.[0] || 'A'), butA),
        el('div', { class: 'pot-col' }, el('div', { class: 'pot-titlu' }, P.coloane?.[1] || 'B'), butB),
      ),
    );
    nod.ex = ex;
    nod.expira = () => {
      if (gata) return;
      for (let i = 0; i < n; i++) if (!legat[i]) leaga(i, ordine.indexOf(i));
      termina(false);
    };
    // răspunsul lui Kooli sau al prietenului de pe celălalt telefon: perechile se leagă singure
    nod.automat = (bine) => {
      if (gata) return;
      for (let i = 0; i < n; i++) if (!legat[i]) leaga(i, ordine.indexOf(i));
      termina(!!bine);
    };
    nod.aplica = (d) => nod.automat(!!d?.corect);
    nod.elibereaza = elibereaza;
    evidentiaza();
    return nod;
  }

  /** Antetul unei întrebări: materia și tema, 🔊, 🚩, „revine”, eticheta formatului nou. */
  const antet = (ex) => [
    el('div', { class: 'materie' }, [Q.nume[ex.subject], ex.topic].filter((x, i, a) => x && a.indexOf(x) === i).join(' · ')),
    butonCitire(ex),
    butonRaport(ex),
    ex.revine ? el('div', { class: 'revine' }, '🔁 Revine o întrebare greșită') : null,
    ex.formatNume ? el('div', { class: 'f-eticheta' }, ex.formatNume) : null,
  ];
  // uneltele motorului pentru formatele noi (formate.js)
  const UNELTE = { el, ton, taste, antet, opresteVocea, explicatie: (nod, t) => nod.append(el('div', { class: 'explicatie' }, '💡 ', t)) };

  /** Afișează o întrebare cu variante. opts: {onRaspuns(corect, index), taste:['1','2','3','4'], blocat, simplu} */
  function raspunsuri(ex, opts = {}) {
    // formatele noi (ordonează, coșuri, dreapta numerelor, scrie); cu „simplu”, ca alegere între variante
    if (ex.format && !opts.simplu && window.JOCURI_FORMATE) {
      const nod = window.JOCURI_FORMATE.randeaza(ex, opts, UNELTE);
      if (nod) return nod;
    }
    if (ex.potrivire && !opts.simplu) return potrivire(ex, opts);
    let gata = false;
    const semn = ex.format === 'adevarat' ? ['✅ ', '❌ '] : [];
    const butoane = ex.choices.map((c, i) =>
      el('button', { class: `varianta ${clsMarime(c)}`, onpointerdown: (e) => (e.preventDefault(), alege(i)) }, opts.taste ? el('span', { class: 'tasta' }, opts.taste[i]) : null, semn[i] || null, c),
    );
    const tasteFolosite = [];
    (opts.taste || []).forEach((k, i) => {
      if (i < butoane.length) {
        taste.set(k, () => alege(i));
        tasteFolosite.push(k);
      }
    });
    function elibereaza() {
      for (const k of tasteFolosite) taste.delete(k);
    }
    function alege(i) {
      if (gata || nod.classList.contains('blocat')) return;
      gata = true;
      elibereaza();
      opresteVocea();
      const corect = i === ex.correctIndex;
      butoane[ex.correctIndex].classList.add('corect');
      if (!corect && i >= 0) butoane[i].classList.add('gresit');
      nod.classList.add('raspuns-dat');
      // explicația profesorului; la recapitulare, și răspunsul corect când elevul greșește
      const recap = MAT.config?.().nivel === 'recapitulare';
      const expl = ex.explicatie || (recap && !corect ? `Răspunsul corect: ${ex.choices[ex.correctIndex]}` : null);
      if (expl && !opts.faraExplicatie) nod.append(el('div', { class: 'explicatie' }, '💡 ', expl));
      opts.onRaspuns?.(corect, i);
    }
    const A = ex.format === 'adevarat' && !opts.simplu ? ex.adevarat : null;
    const nod = el(
      'div',
      { class: `intrebare${A ? ' f-adevarat' : ''}` },
      ...antet(ex),
      ex.visual ? el('div', { class: 'vizual' }, ex.visual) : null,
      // ✅ Adevărat sau nu?: întrebarea din bancă și, sub ea, răspunsul propus (sau întrebarea completată: „3 + 4 = 8”)
      A ? el('div', { class: `enunt ${promptLung(A.enunt)}` }, A.enunt) : el('div', { class: `enunt ${promptLung(ex.prompt)}` }, ex.prompt),
      A && !A.umplut ? el('div', { class: 'f-propus' }, el('small', {}, 'Răspunsul propus'), A.propus) : null,
      el('div', { class: `variante n${butoane.length}` }, butoane),
    );
    nod.ex = ex;
    nod.expira = () => alege(-1); // timpul a expirat: arată răspunsul corect
    // răspunsul lui Kooli (corect sau o variantă greșită) sau al prietenului de pe celălalt telefon
    nod.automat = (bine) => {
      const gresite = ex.choices.map((_, i) => i).filter((i) => i !== ex.correctIndex);
      alege(bine || !gresite.length ? ex.correctIndex : gresite[Math.floor(Math.random() * gresite.length)]);
    };
    nod.aplica = (d) => alege(Number.isInteger(d?.i) && d.i < ex.choices.length ? d.i : d?.corect ? ex.correctIndex : -1);
    nod.elibereaza = elibereaza;
    return nod;
  }

  // ---------- jurnalul răspunsurilor și repetarea întrebărilor greșite ----------
  /** Exercițiul, doar cu ce trebuie ca să poată reveni într-un joc viitor. */
  function compact(ex) {
    const o = { subject: ex.subject, topic: ex.topic, prompt: ex.prompt, choices: ex.choices, correctIndex: ex.correctIndex };
    for (const k of ['visual', 'explicatie', 'lectie', 'potrivire']) if (ex[k]) o[k] = ex[k];
    return o;
  }
  function inregistrare(ex, corect) {
    const P = ex.potrivire;
    const R = ex.format && !P ? window.JOCURI_FORMATE?.rezumat?.(ex) : null;
    const prompt = R ? R.prompt : P ? `${P.enunt} ${P.perechi.map((p) => p[0]).join(', ')}` : ex.visual ? `${ex.visual} · ${ex.prompt}` : ex.prompt;
    const answer = R ? R.answer : P ? P.perechi.map((p) => `${p[0]} = ${p[1]}`).join('; ') : ex.choices[ex.correctIndex];
    return { subject: ex.subject, topic: ex.topic, lesson: ex.lectie, prompt, answer, correct: !!corect, ...(corect ? {} : { ex: compact(ex.baza || ex) }) };
  }
  /** O copie a întrebării greșite, cu variantele amestecate altfel. */
  function reia(ex, amesteca = shuffle) {
    const c = { ...ex, revine: (ex.revine || 0) + 1 };
    if (Array.isArray(ex.choices) && ex.format !== 'adevarat') {
      const ord = amesteca(ex.choices.map((_, i) => i));
      c.choices = ord.map((i) => ex.choices[i]);
      c.correctIndex = ord.indexOf(ex.correctIndex);
    }
    return c;
  }
  /**
   * Întrebările greșite de elev în jocurile trecute (scrise de platformă în „jocuri:reluari”, după numele afișat):
   * revin la începutul duelului, cel mult 3, doar din lecțiile sau materiile alese acum.
   */
  const reluateDeja = new Set();
  function reluariPentru(numeElev, subjects) {
    let toate;
    try {
      toate = JSON.parse(localStorage.getItem('jocuri:reluari') || '{}') || {};
    } catch {
      return [];
    }
    const lista = Array.isArray(toate[numeElev]) ? toate[numeElev] : [];
    const c = MAT.config?.() || {};
    const cheie = (ex) => `${numeElev}|${ex.prompt}|${ex.choices[ex.correctIndex]}`;
    const bune = lista.filter(
      (ex) =>
        ex &&
        Array.isArray(ex.choices) &&
        ex.choices.length > 1 &&
        !reluateDeja.has(cheie(ex)) &&
        (c.lectii?.length ? c.lectii.includes(ex.lectie) : subjects.includes(ex.subject)),
    );
    return shuffle(bune)
      .slice(0, 3)
      .map((ex, i) => (reluateDeja.add(cheie(ex)), { ex: reia({ ...ex, revine: 0 }), la: 2 + i * 3 }));
  }

  // ---------- aplicația ----------
  // ---------- ieșirea din joc: mereu la îndemână, pe orice ecran ----------
  // în platformă (iframe), platforma închide jocul și arată recompensele; altfel ne întoarcem acasă
  // (în aplicația familiei, dacă de acolo am venit; altfel pe pagina principală a platformei)
  function acasaUrl() {
    try {
      const r = document.referrer && new URL(document.referrer);
      if (r && r.origin === location.origin && (r.pathname.startsWith('/familie') || r.searchParams.has('copil'))) return '/familie';
    } catch {}
    return '/';
  }
  let inMeci = false;
  function butonAcasa() {
    return el('button', {
      class: 'btn-mic btn-acasa',
      title: 'Ieși din joc',
      'aria-label': 'Ieși din joc și mergi acasă',
      onclick: () => {
        if (inMeci && !confirm('Ieși din joc? Runda începută nu se mai termină.')) return;
        opresteVocea();
        RETEA?.iese();
        if (window.parent !== window) {
          try {
            window.parent.postMessage({ type: 'jocuri:iesire' }, location.origin);
            return;
          } catch {}
        }
        location.href = acasaUrl();
      },
    }, '🏠 Acasă');
  }

  // ---------- elevii clasei (profesorul e în cont): clasele lui, apoi elevii, repartizați pe echipe ----------
  const CLASA_ALEASA = 'jocuri:clasa-aleasa';
  async function apiGet(url) {
    const r = await fetch(`/api${url}`, { credentials: 'same-origin' });
    if (!r.ok) throw Object.assign(new Error('api'), { status: r.status });
    return r.json();
  }
  // „Ana P.”: prenumele și inițiala, cu mai multe litere doar când doi elevi s-ar numi la fel (ca în platformă)
  function numeScurte(lista) {
    const rez = new Map();
    for (let n = 1; n <= 30; n++) {
      const rest = lista.filter((x) => !rez.has(x.id));
      if (!rest.length) break;
      const et = (x) => `${x.first_name} ${(x.last_name || '').slice(0, n)}${(x.last_name || '').length > n ? '.' : ''}`.trim();
      const cate = new Map();
      for (const x of rest) cate.set(et(x), (cate.get(et(x)) || 0) + 1);
      for (const x of rest) if (cate.get(et(x)) === 1 && ![...rez.values()].includes(et(x))) rez.set(x.id, et(x));
        else if (n === 30) rez.set(x.id, `${x.first_name} ${x.last_name} (${x.id})`);
    }
    return lista.map((x) => rez.get(x.id));
  }
  function eleviClasei(S, actualizeaza, alegeClasa) {
    const cutie = el('div', { class: 'elevi-clasa' });
    let clase = null;
    let aleasa = null;
    let nume = [];
    const echipaLui = (n) => SIDES.find((x) => S().teams[x].players.includes(n)) || null;
    const muta = (n, spre) => {
      for (const x of SIDES) S().teams[x].players = S().teams[x].players.filter((p) => p !== n);
      if (spre) S().teams[spre].players.push(n);
    };
    function deseneaza() {
      if (!clase) return;
      if (!clase.length) return cutie.replaceChildren(el('p', { class: 'muted' }, 'Nu ești încă la nicio clasă. Scrie numele jucătorilor mai jos.'));
      const butoaneClase = el('div', { class: 'pastile' }, clase.map((c) => el('button', { class: `pastila ${aleasa?.id === c.id ? 'activ' : ''}`, onclick: () => incarca(c) }, `👥 ${c.name}`)));
      const parti = [el('div', { class: 'elevi-sus' }, el('b', {}, 'Elevii clasei mele:'), butoaneClase)];
      if (aleasa && nume.length) {
        parti.push(
          el('p', { class: 'muted mic' }, 'Atinge un elev: întâi intră la roșii, a doua oară la albaștri, a treia oară iese din echipe.'),
          el('div', { class: 'elevi-lista' }, nume.map((n) => {
            const e = echipaLui(n);
            return el('button', { class: `elev ${e || ''}`, onclick: () => (muta(n, e === null ? 'left' : e === 'left' ? 'right' : null), actualizeaza(), deseneaza()) }, e === 'left' ? '🔴 ' : e === 'right' ? '🔵 ' : '', n);
          })),
          el('div', { class: 'pastile' },
            el('button', { class: 'pastila', onclick: () => { nume.forEach((n) => muta(n, null)); shuffle(nume).forEach((n, i) => muta(n, i % 2 ? 'right' : 'left')); actualizeaza(); deseneaza(); } }, '🔀 Împarte toată clasa'),
            el('button', { class: 'pastila', onclick: () => { SIDES.forEach((x) => (S().teams[x].players = [])); actualizeaza(); deseneaza(); } }, '🧹 Golește echipele')),
        );
      } else if (aleasa) parti.push(el('p', { class: 'muted' }, 'Clasa nu are încă elevi.'));
      cutie.replaceChildren(...parti);
    }
    async function incarca(c) {
      aleasa = c;
      nume = [];
      localStorage.setItem(CLASA_ALEASA, String(c.id));
      cutie.replaceChildren(el('p', { class: 'muted' }, `Se încarcă elevii din ${c.name}…`));
      try {
        const d = await apiGet(`/classes/${c.id}`);
        nume = numeScurte((d.students || []).filter((x) => x.active !== 0));
        alegeClasa?.(Number(c.grade));
      } catch {
        cutie.replaceChildren(el('p', { class: 'muted' }, 'Nu am putut încărca elevii (verifică internetul). Poți scrie numele mai jos.'));
        return;
      }
      deseneaza();
    }
    (async () => {
      try {
        const me = await apiGet('/auth/me');
        if (!me.user) return;
        const liste = await Promise.all((me.orgs || []).map((o) => apiGet(`/orgs/${o.id}/classes?mine=1`).then((r) => r.classes || []).catch(() => [])));
        clase = liste.flat();
        const ultima = clase.find((c) => String(c.id) === localStorage.getItem(CLASA_ALEASA)) || (clase.length === 1 ? clase[0] : null);
        if (ultima) incarca(ultima);
        else deseneaza();
      } catch {}
    })();
    return { el: cutie, deseneaza };
  }

  function porneste(joc) {
    document.title = `${joc.titlu} – sKOOLplay`;
    const root = document.getElementById('app');
    // joc.materii: jocul folosește doar aceste materii (ex. doar matematică); alegerea profesorului pentru celelalte jocuri rămâne
    // la clasele I–II, „Științe” din programă se numește Explorarea mediului
    const numeMat = (m, g) => (m === 'stiinte' && g <= 2 ? 'Explorarea mediului' : Q.nume[m]);
    const disponibile = (g) => Q.disponibile(g).filter((m) => !joc.materii || joc.materii.includes(m));
    const restrange = (s) => {
      if (!joc.materii) return s;
      const sub = s.subjects.filter((m) => joc.materii.includes(m));
      return { ...s, subjects: sub.length ? sub : disponibile(s.grade).length ? disponibile(s.grade) : joc.materii.slice(0, 1) };
    };
    let setari = restrange(normalizeaza(citeste()));
    // venit din lecție (?clasa=0&materie=romana): pornim la clasa și materia lecției
    const dinUrl = new URLSearchParams(location.search);
    const clasaUrl = dinUrl.has('clasa') && [0, 1, 2, 3, 4].includes(Number(dinUrl.get('clasa'))) && disponibile(Number(dinUrl.get('clasa'))).length ? Number(dinUrl.get('clasa')) : null;
    if (clasaUrl !== null) {
      const m = dinUrl.get('materie');
      setari = restrange(normalizeaza({ ...setari, grade: clasaUrl, subjects: m && disponibile(clasaUrl).includes(m) ? [m] : setari.subjects }));
    }
    // acasă: clasa copilului, toate materiile ei (sau doar cea aleasă), cei doi jucători din aplicația familiei
    if (ACASA) {
      const g = disponibile(ACASA.clasa).length ? ACASA.clasa : [2, 1, 3, 4, 0].find((x) => disponibile(x).length) ?? 2;
      // fără limbile opționale (franceză, germană, spaniolă, italiană) în amestec: copilul nu le învață pe toate (testarea v139);
      // rămân dacă le alege el anume. Limba modernă a clasei (engleza) rămâne.
      const OPTIONALE = new Set(['franceza', 'germana', 'spaniola', 'italiana']);
      const toate = disponibile(g).filter((m) => !OPTIONALE.has(m));
      const subjects = ACASA.materie && disponibile(g).includes(ACASA.materie) ? [ACASA.materie] : toate.length ? toate : disponibile(g);
      const altul = ACASA.mod === 'singur' ? '' : ACASA.cu || 'Prietenul';
      const [st, dr] = RETEA && ACASA.parte === 'right' ? [altul, ACASA.eu] : [ACASA.eu, altul];
      setari = { ...setari, grade: g, subjects: subjects.length ? subjects : setari.subjects, teams: { left: { name: st, players: [st] }, right: { name: dr, players: [dr] } } };
    }
    // formatele noi: online (două telefoane cu aceleași întrebări) rămân doar cele clasice
    // online (fiecare pe telefonul lui): formatele noi doar dacă le au încărcate amândouă telefoanele (vezi
    // asteaptaCelalalt); atunci se aleg cu un șir de numere comun, deci la fel pe ambele telefoane
    let formateOnline = false;
    const cuFormate = () => joc.formate !== false && (RETEA ? formateOnline : formateAmestecate());
    if (cuFormate()) incarcaFormate();
    const salveaza = () => !ACASA && localStorage.setItem(KEY, JSON.stringify(joc.materii ? { ...setari, subjects: normalizeaza(citeste()).subjects } : setari));
    const ordine = { left: 0, right: 0 };
    const victorii = { left: 0, right: 0 };
    const istoric = [];
    let curata = null;
    let timere = [];

    function opresteTot() {
      try {
        curata?.();
      } catch {}
      curata = null;
      timere.forEach((t) => (clearTimeout(t), clearInterval(t)));
      timere = [];
      taste.clear();
      opresteVocea();
    }

    // ❓ prezentarea jocului (public/js/tutorial.mjs, textele în public/js/tutoriale-date.mjs): ce ai de făcut, cum joci,
    // ce înveți și povestea. Acasă apare singură la prima deschidere (ținută minte pe dispozitiv); la școală, doar din buton.
    const tutorial = () => (tutorial.p ||= import('/js/tutorial.mjs'));
    const butonTutorial = () => el('button', { class: 'btn-mic btn-tutorial', type: 'button', title: 'Cum se joacă: pe scurt, cu Kooli', onclick: () => tutorial().then((T) => T.intro(joc.id, { forta: true })).catch(() => {}) }, '❓ Cum se joacă');
    const cardReguli = (lista) => el('section', { class: 'card reguli' }, el('h2', { class: 'cu-tutorial' }, 'Cum se joacă', butonTutorial()), el('ul', {}, lista.map((r) => el('li', {}, r))));
    function bara(extra, cuPauza) {
      const btnSunet = el('button', { class: 'btn-mic', title: 'Sunet', onclick: () => ((sunetPornit = !sunetPornit), localStorage.setItem('jocuri:sunet', sunetPornit ? '1' : '0'), (btnSunet.textContent = sunetPornit ? '🔊' : '🔇')) }, sunetPornit ? '🔊' : '🔇');
      const glisor = el('input', { type: 'range', class: 'volum', min: 0, max: 100, step: 5, value: String(Math.round(volum * 100)), title: 'Volumul', 'aria-label': 'Volumul' });
      glisor.addEventListener('input', () => {
        puneVolum(glisor.value / 100);
        if (!sunetPornit && volum > 0) btnSunet.click(); // ridici volumul: sunetul pornește
      });
      glisor.addEventListener('change', () => (glisor.blur(), sunetPornit && sunet.ok?.())); // un sunet scurt, ca să auzi cât de tare e
      const btnEcran = el('button', { class: 'btn-mic btn-ecran', title: 'Ecran complet', onclick: () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.()) }, '⛶');
      // citirea automată: doar când întrebarea e una singură pe ecran (nu pe ecranul împărțit)
      const btnCitire =
        joc.ecran === 'comun' || joc.mod === 'clasa'
          ? el('button', {
              class: `btn-mic ${citireAuto() ? 'activ' : ''}`,
              title: 'Citește automat fiecare întrebare cu voce tare',
              'aria-label': 'Citește automat fiecare întrebare cu voce tare',
              onclick: (e) => {
                localStorage.setItem('jocuri:citire', citireAuto() ? '0' : '1');
                e.currentTarget.classList.toggle('activ', citireAuto());
                if (!citireAuto()) opresteVocea();
              },
            }, '📢')
          : null;
      return el('header', { class: 'bara' }, el('div', { class: 'bara-stanga' }, butonAcasa(), el('div', { class: 'titlu' }, `${joc.icon} ${joc.titlu}`)), el('div', { class: 'bara-dreapta' }, cuPauza && window.JocPauza ? window.JocPauza.buton() : null, extra, btnCitire, butonEcranMare(), el('span', { class: 'volum-cutie' }, btnSunet, glisor), btnEcran));
    }

    function arata(...noduri) {
      opresteTot();
      inMeci = noduri.some((n) => n?.classList?.contains('meci'));
      root.replaceChildren(...noduri);
    }

    // citirea automată e pornită implicit la clasa I
    const citireAuto = () => {
      if (ACASA?.citeste) return true;
      const v = localStorage.getItem('jocuri:citire');
      return v ? v === '1' : setari.grade <= 1;
    };

    const jucatori = (side) => {
      const t = setari.teams[side];
      return t.players.length ? t.players : [side === 'left' ? 'Jucătorul 1' : 'Jucătorul 2'];
    };
    const urmatorul = (side) => jucatori(side)[ordine[side] % jucatori(side).length];

    // ---- cât durează jocul: până la capăt sau un anumit număr de minute (alege profesorul) ----
    const DURATE = [0, 5, 10, 15];
    // 🔁 pornit din „Amestecul săptămânii” (platforma pune faraGraba în jocuri:mod-intrebari, o singură dată):
    // jocul începe „Fără grabă” (până la capăt, fără ceas). O durată aleasă aici e doar pentru jocul acesta:
    // alegerea obișnuită a profesorului (jocuri:durata), pentru celelalte jocuri, rămâne neatinsă.
    const faraGraba = !ACASA && location.hash === '#platforma' && (() => {
      try {
        return JSON.parse(localStorage.getItem('jocuri:mod-intrebari') || '{}')?.faraGraba === true;
      } catch {
        return false;
      }
    })();
    let durataAmestec = 0;
    // 🐢 „Fără grabă” (Ș-Î1): fără cronometru la întrebări, iar punctele vin doar din răspunsurile corecte (nu din viteză).
    // Pornit de la platformă (jocuri:fara-graba-joc, scris la fiecare pornire: implicit la pregătitoare și clasa I și
    // când joacă un elev cu „Fără grabă” în profilul de sprijin), din amestec sau, acasă, din setările copilului.
    // Profesorul îl poate schimba pe ecranul de pornire; alegerea e doar pentru jocul acesta.
    const dinPlatformaFG = !ACASA && location.hash === '#platforma' ? (() => {
      try {
        const x = JSON.parse(localStorage.getItem('jocuri:fara-graba-joc') || 'null');
        return x && typeof x.pornit === 'boolean' ? { pornit: x.pornit, timp: [1.5, 2].includes(x.timp) ? x.timp : 1, motiv: String(x.motiv || '').slice(0, 160) } : null;
      } catch {
        return null;
      }
    })() : null;
    let faraGrabaAles = null; // null = implicit
    const faraGrabaJoc = () => faraGrabaAles ?? (ACASA ? ACASA.lent : dinPlatformaFG ? dinPlatformaFG.pornit : faraGraba || setari.grade <= 1);
    // ⏳ timp prelungit (profilul de sprijin): unde rămâne cronometrul, de 1,5 sau de 2 ori mai mult timp
    const timpPrelungit = () => (ACASA ? ACASA.timp : dinPlatformaFG?.timp || 1);
    const durataAleasa = () => {
      if (ACASA) return 0;
      if (faraGraba) return durataAmestec;
      const v = Number(localStorage.getItem('jocuri:durata') || 0);
      return DURATE.includes(v) ? v : 0;
    };
    // timpul de gândire la fiecare întrebare (alege profesorul; implicit „Mai mult”, pentru că la primar se citește încet)
    // 0 = fără limită: timpul devine practic nelimitat (de 30 de ori), iar bara de timp se ascunde
    const GANDIRE = [[1, '⚡ Normal'], [2, '🙂 Mai mult (de 2 ori)'], [3, '🐢 Foarte mult (de 3 ori)'], [0, '🔁 Fără limită']];
    // dacă învățătorul n-a ales încă: la pregătitoare și clasa I, implicit „Fără limită” (fără cronometru, A3);
    // alegerea lui explicită rămâne
    const gandireAleasa = () => {
      if (ACASA) return ACASA.lent ? 0 : 2;
      const scris = localStorage.getItem('jocuri:gandire');
      if (scris == null) return setari.grade <= 1 ? 0 : 2;
      const v = Number(scris);
      return [0, 1, 2, 3].includes(v) ? v : 2;
    };
    let reimprospateazaGandire = () => {};
    function alegereDurata() {
      const butoane = DURATE.map((m) =>
        el('button', {
          class: `pastila ${durataAleasa() === m ? 'activ' : ''}`,
          onclick: () => {
            if (faraGraba) durataAmestec = m;
            else localStorage.setItem('jocuri:durata', String(m));
            butoane.forEach((b, i) => b.classList.toggle('activ', DURATE[i] === m));
          },
        }, m ? `⏱ ${m} minute` : '🔁 Până la capăt'),
      );
      const gand = GANDIRE.map(([f, txt]) =>
        el('button', {
          class: `pastila ${gandireAleasa() === f ? 'activ' : ''}`,
          onclick: () => {
            localStorage.setItem('jocuri:gandire', String(f));
            gand.forEach((b, i) => b.classList.toggle('activ', GANDIRE[i][0] === f));
          },
        }, txt),
      );
      // 🐢 Fără grabă: comutatorul de pe ecranul de pornire (ascunde alegerea timpului de gândire)
      const cutieFG = el('input', { type: 'checkbox', class: 'fara-graba-bifa' });
      const hGand = el('h2', { class: 'h-gandire' }, '🐢 Cât timp au copiii la fiecare întrebare?');
      const pastileGand = el('div', { class: 'pastile' }, gand);
      const notaGand = el('p', { class: 'muted' }, 'Recomandat fără limită la pregătitoare și clasa I.');
      const arataFG = () => {
        cutieFG.checked = faraGrabaJoc();
        [hGand, pastileGand, notaGand].forEach((x) => (x.style.display = cutieFG.checked ? 'none' : '')); // .pastile are display: flex (hidden nu ajunge)
      };
      cutieFG.addEventListener('change', () => ((faraGrabaAles = cutieFG.checked), arataFG()));
      const comutatorFG = el('label', { class: 'fara-graba-joc' }, cutieFG,
        el('span', {}, el('b', {}, '🐢 Fără grabă'), el('small', { class: 'muted' }, 'Fără cronometru la întrebări; punctele vin doar din răspunsurile corecte, nu din viteză.'),
          dinPlatformaFG?.motiv ? el('small', { class: 'muted fara-graba-motiv' }, dinPlatformaFG.motiv) : null));
      arataFG();
      // la schimbarea clasei, implicitul se poate schimba (pregătitoare și clasa I: fără limită, fără grabă)
      reimprospateazaGandire = () => (gand.forEach((b, i) => b.classList.toggle('activ', GANDIRE[i][0] === gandireAleasa())), arataFG());
      return el('section', { class: 'card durata' }, comutatorFG, el('h2', {}, '⏱ Cât durează jocul?'),
        faraGraba ? el('p', { class: 'muted amestec-fara-graba' }, '🔁 Amestecul săptămânii: jocul pornește fără grabă, fără ceas. Dacă alegeți o durată, ea rămâne doar pentru jocul acesta.') : null,
        el('div', { class: 'pastile' }, butoane),
        // la jocurile cu toată clasa nu e nicio țintă și niciun câștigător pe puncte
        el('p', { class: 'muted' }, joc.mod === 'clasa' ? 'Până la capăt: se joacă tot jocul. Pe timp: jocul se oprește când se termină timpul.' : 'Până la capăt: jocul se termină când cineva atinge ținta. Pe timp: la final câștigă cine are mai multe puncte.'),
        hGand, pastileGand, notaGand);
    }

    // ---- formatele întrebărilor: doar clasice („alege din 3”) sau amestecate cu cele noi (implicit) ----
    function alegereFormate() {
      if (joc.formate === false || ACASA) return null;
      const OPT = [['amestecate', 'Amestecate (recomandat)'], ['clasice', 'Doar clasice']]; // aceeași ordine ca pe pagina jocului (A-14)
      const ales = () => (formateAmestecate() ? 'amestecate' : 'clasice');
      const butoane = OPT.map(([v, txt]) =>
        el('button', {
          class: `pastila ${ales() === v ? 'activ' : ''}`,
          onclick: () => {
            localStorage.setItem('jocuri:formate', v);
            butoane.forEach((b, i) => b.classList.toggle('activ', OPT[i][0] === v));
            if (v === 'amestecate') incarcaFormate();
          },
        }, txt),
      );
      return el('section', { class: 'card formate' }, el('h2', {}, '🧩 Formate'), el('div', { class: 'pastile' }, butoane),
        el('p', { class: 'muted' }, 'Amestecate: printre întrebările cu variante apar și ✅ Adevărat sau nu?, 🔗 Unește perechile, 🔢 Ordonează, 🧺 Sortează în coșuri, 📏 Dreapta numerelor și 🔤 Scrie răspunsul. Fără cronometru la pregătitoare și clasa I.'));
    }

    // ---- ecranul de setări ----
    function ecranSetari() {
      const pastile = el('div', { class: 'pastile' });
      const clase = el('div', { class: 'pastile' });
      const desenClase = () =>
        (reimprospateazaGandire(), clase.replaceChildren(
          ...[0, 1, 2, 3, 4].filter((g) => disponibile(g).length).map((g) =>
            el('button', { class: `pastila ${setari.grade === g ? 'activ' : ''}`, onclick: () => ((setari = restrange(normalizeaza({ ...setari, grade: g }))), desenClase(), desenMaterii()) }, CLASE[g]),
          ),
        ));
      const desenMaterii = () =>
        pastile.replaceChildren(
          ...disponibile(setari.grade).map((m) =>
            el(
              'button',
              {
                class: `pastila ${setari.subjects.includes(m) ? 'activ' : ''}`,
                onclick: () => {
                  const s = setari.subjects.includes(m) ? setari.subjects.filter((x) => x !== m) : [...setari.subjects, m];
                  if (s.length) setari.subjects = s;
                  desenMaterii();
                },
              },
              numeMat(m, setari.grade),
            ),
          ),
        );
      desenClase();
      desenMaterii();
      const zone = {};
      const echipa = (side) => {
        const t = () => setari.teams[side]; // setari se înlocuiește când se schimbă clasa
        zone[side] = el('textarea', {
          rows: 6,
          placeholder: 'Câte un jucător pe rând\n(scrie nume noi sau alege-i mai sus din clasă)',
          value: t().players.join('\n'),
          oninput: (e) => ((t().players = e.target.value.split('\n').map((x) => x.trim()).filter(Boolean)), elevi.deseneaza()),
        });
        return el(
          'div',
          { class: `echipa ${side}` },
          el('input', { value: t().name, maxlength: 24, oninput: (e) => (t().name = e.target.value) }),
          zone[side],
        );
      };
      // elevii claselor mele: îi pun în echipe dintr-o atingere (numele noi se pot scrie oricând mai jos)
      const elevi = eleviClasei(() => setari, () => SIDES.forEach((x) => zone[x] && (zone[x].value = setari.teams[x].players.join('\n'))), (g) => {
        // clasa venită din lecție are întâietate față de clasa elevilor aleși
        if (clasaUrl === null && [0, 1, 2, 3, 4].includes(g) && g !== setari.grade && disponibile(g).length) ((setari = restrange(normalizeaza({ ...setari, grade: g }))), desenClase(), desenMaterii());
      });
      arata(
        bara(),
        el(
          'main',
          { class: 'setari' },
          el('div', { class: 'erou' }, el('div', { class: 'icon-mare' }, joc.icon), el('h1', {}, joc.titlu), el('p', {}, joc.descriere)),
          cardReguli(joc.reguli),
          el('section', { class: 'card' }, el('h2', {}, 'Clasa'), clase, el('h2', {}, 'Materii'), pastile),
          alegereDurata(),
          alegereFormate(),
          joc.mod === 'clasa' ? null : el('section', { class: 'card' }, el('h2', {}, 'Echipele'), elevi.el, el('div', { class: 'echipe' }, echipa('left'), echipa('right'))),
          el('button', { class: 'btn-mare', onclick: () => (salveaza(), joc.mod === 'clasa' ? ecranMeci() : ecranLobby()) }, '▶ Începe jocul'),
        ),
      );
    }

    // ---- pornit din platformă: clasa, materiile / lecția și nivelul sunt deja alese acolo ----
    const dinPlatforma = location.hash === '#platforma';
    const NIVEL = { recapitulare: 'Ușor (cu explicații)', normal: 'Normal', avansat: 'Avansat' };
    function descriereAlegere() {
      const c = MAT.config?.() || {};
      const LC = window.JOCURI_LECTII;
      const lectii = (c.lectii || []).map((id) => LC?.gaseste?.(id)?.titlu).filter(Boolean);
      const ce = lectii.length ? `${lectii.length === 1 ? 'Lecția' : 'Lecțiile'}: ${lectii.join(', ')}` : setari.subjects.map((s) => numeMat(s, setari.grade)).join(', ');
      return `${CLASE[setari.grade]} · ${ce} · Nivel: ${NIVEL[c.nivel] || 'Normal'}`;
    }
    const reguliPliate = () => el('details', { class: 'card reguli pliat' }, el('summary', {}, '📖 Cum se joacă'), el('ul', {}, joc.reguli.map((r) => el('li', {}, r))), butonTutorial());
    function ecranGata() {
      arata(
        bara(el('button', { class: 'btn-mic', onclick: ecranSetari }, '⚙ Setări')),
        el(
          'main',
          { class: 'setari' },
          el('div', { class: 'erou' }, el('div', { class: 'icon-mare' }, joc.icon), el('h1', {}, joc.titlu), el('p', {}, descriereAlegere())),
          cardReguli(joc.reguli),
          alegereDurata(),
          alegereFormate(),
          el('button', { class: 'btn-mare', onclick: ecranMeci }, '▶ Începe jocul'),
        ),
      );
    }

    // ---- cine urmează ----
    function ecranLobby() {
      const alegere = (side) => {
        const lista = jucatori(side);
        return el(
          'div',
          { class: `lobby-jucator ${side}` },
          el('div', { class: 'echipa-nume' }, setari.teams[side].name),
          el('div', { class: 'victorii' }, String(victorii[side])),
          el('div', { class: 'cine' }, urmatorul(side)),
          lista.length > 1
            ? el(
                'select',
                { onchange: (e) => ((ordine[side] = Number(e.target.value)), ecranLobby()) },
                lista.map((p, i) => el('option', { value: i, selected: i === ordine[side] % lista.length }, p)),
              )
            : null,
        );
      };
      arata(
        bara(el('button', { class: 'btn-mic', onclick: ecranSetari }, '⚙ Setări')),
        el(
          'main',
          { class: 'lobby' },
          el('p', { class: 'muted' }, descriereAlegere()),
          dinPlatforma ? reguliPliate() : null,
          el('div', { class: 'fata-in-fata' }, alegere('left'), el('div', { class: 'vs' }, '🆚'), alegere('right')),
          alegereDurata(),
          alegereFormate(),
          el('button', { class: 'btn-mare', onclick: ecranMeci }, '▶ Pornește duelul'),
          istoric.length
            ? el(
                'section',
                { class: 'card istoric' },
                el('h2', {}, 'Dueluri jucate'),
                el('ol', {}, istoric.map((r) => el('li', {}, r))),
              )
            : null,
        ),
      );
    }

    // ---- meciul ----
    function ecranMeci() {
      const nume = { left: urmatorul('left'), right: urmatorul('right') };
      // online: aceeași sămânță pe ambele telefoane → aceleași întrebări, aceleași zaruri (câte un șir pentru fiecare jucător)
      const seed = RETEA ? (ACASA.seed + RETEA.runda * 7919) >>> 0 : 0;
      const rng = (k) => (RETEA ? mulberry32(seed ^ k) : Math.random);
      const rngQ = { left: rng(0x1111), right: rng(0x2222), comun: rng(0x3333) };
      const rngLogica = { comun: rng(0x4444), left: rng(0x5555), right: rng(0x6666) };
      const generatoare = { left: Q.pentru(setari.grade, setari.subjects, RETEA ? rngQ.left : undefined), right: Q.pentru(setari.grade, setari.subjects, RETEA ? rngQ.right : undefined) };
      const comun = Q.pentru(setari.grade, setari.subjects, RETEA ? rngQ.comun : undefined);
      const MOD = ACASA?.mod || null;
      const EU = RETEA ? ACASA.parte : 'left';
      const BOT = MOD === 'kooli' ? (ACASA.kooli === 'cursa' ? { min: 2500, max: 5000, p: 0.8 } : { min: 5000, max: 9000, p: 0.65 }) : null;
      const esteBot = (side) => !!BOT && side === 'right';
      const laDistanta = (side) => !!RETEA && side !== EU;
      const zona = el('main', { class: `meci ${joc.ecran === 'comun' ? 'comun' : 'impartit'}` });
      // la recapitulare, elevii au mai mult timp de gândire și de citit explicațiile
      // la avansat, puțin mai puțin timp
      const factorNivel = { recapitulare: 1.5, avansat: 0.8 }[MAT.config?.().nivel] || 1;
      // timpul de răspuns la întrebări: nivelul × cât a ales profesorul (pauzele dintre ture rămân la fel)
      // 🐢 Fără grabă: practic fără limită (de 30 de ori), bara de timp ascunsă; ⏳ timpul prelungit doar când rămâne ceasul
      const faraGrabaAcum = faraGrabaJoc();
      const factor = factorNivel * (faraGrabaAcum ? 30 : (gandireAleasa() || 30) * timpPrelungit());
      document.documentElement.classList.toggle('fara-limita', faraGrabaAcum || gandireAleasa() === 0);
      let terminat = false;
      // jurnalul răspunsurilor (pentru raportul învățătorului) și întrebările greșite care revin
      const jurnal = { left: [], right: [], clasa: [] };
      const latura = new WeakMap();
      const numar = { left: 0, right: 0, comun: 0 };
      const coada = joc.mod === 'clasa' || ACASA ? { left: [], right: [], comun: [] } : { left: reluariPentru(nume.left, setari.subjects), right: reluariPentru(nume.right, setari.subjects), comun: [] };
      // 🔁 Amestecul săptămânii (pornit de acolo, „Fără grabă”): exact câte o întrebare din fiecare lecție a amestecului,
      // într-o ordine amestecată, fără întrebările greșite care revin; după ultima, jocul se încheie (ca la „timpul s-a
      // terminat”, dar cu mesajul amestecului). La ecranul împărțit, fiecare echipă are lecțiile ei, în altă ordine.
      const pachet = (() => {
        if (!faraGraba || !MAT.filtreaza) return null;
        let lectii = [];
        try {
          lectii = MAT.filtreaza(Q.generatoare, setari.grade, setari.subjects).filter((g) => g.lectie);
        } catch {}
        if (!lectii.length) return null;
        return { total: lectii.length, gata: false, ramase: { left: shuffle(lectii), right: shuffle(lectii), comun: shuffle(lectii) } };
      })();
      /** Următoarea întrebare de bază: din pachetul amestecului (câte una pe lecție) sau din generatorul obișnuit. */
      function urmatoareaDeBaza(side) {
        const k = side || 'comun';
        if (!pachet) return (side ? generatoare[side] : comun).next();
        const g = pachet.ramase[k].shift();
        if (!g) {
          gataAmestec();
          return (side ? generatoare[side] : comun).next(); // până apare rezultatul (nu se mai pune)
        }
        let ex = null;
        for (let t = 0; t < 6 && !ex; t++) {
          try {
            ex = g.generate(MAT.clasaPentru ? MAT.clasaPentru(g, setari.grade) : setari.grade, Math.random);
          } catch {}
          if (ex && MAT.ascuns?.(ex) && t < 5) ex = null;
        }
        if (!ex) return (side ? generatoare[side] : comun).next();
        if (!ex.gen) ex.gen = g.id;
        window.JOCURI_VIZUAL?.(ex);
        return ex;
      }
      function gataAmestec() {
        if (!pachet || pachet.gata || terminat) return;
        pachet.gata = true;
        // după răspunsul de acum (jocul cere întrebarea următoare abia după ce l-a arătat)
        setTimeout(() => {
          if (terminat) return;
          if (ctx.laTimp) ctx.laTimp();
          else ctx.sfarsit(joc.mod === 'clasa' ? { runde: ctx.rundeJucate || pachet.total } : { winner: 'egal', scores: {} });
        }, 0);
      }
      const mesajAmestec = () => `🔁 Gata amestecul: ${pachet.total === 1 ? 'o întrebare' : `${pachet.total} întrebări`}, câte una din fiecare lecție.`;
      // ---- formatele noi (Ș1): din întrebarea din bancă se face uneori „adevărat sau nu”, perechi, ordonare, coșuri… ----
      const amestec = cuFormate();
      let genMeci = null;
      const generatorul = (id) => {
        try {
          genMeci ||= MAT.filtreaza ? MAT.filtreaza(Q.generatoare, setari.grade, setari.subjects) : Q.generatoare;
        } catch {
          genMeci = [];
        }
        return genMeci.find((g) => g.id === id) || null;
      };
      // „altă întrebare din aceeași lecție”, pentru perechi și coșuri
      const altePentru = (ex, r = Math.random) => {
        const BL = window.JOCURI_BANCA_LECTII;
        const nivel = { recapitulare: 'usor', avansat: 'greu' }[MAT.config?.().nivel] || 'normal';
        const g = !(ex.banca && BL?.dinBanca) && ex.gen && generatorul(ex.gen);
        const fn = ex.banca && BL?.dinBanca ? () => BL.dinBanca(ex.banca, nivel, r, ex.subject, ex.topic) : g ? () => g.generate(MAT.clasaPentru ? MAT.clasaPentru(g, setari.grade) : setari.grade, r) : null;
        // 🕯️ fără sărbătorile religioase, dacă școala le-a oprit (MAT.ascuns)
        return fn && MAT.ascuns ? () => { for (let t = 0; t < 8; t++) { const x = fn(); if (!MAT.ascuns(x)) return x; } return fn(); } : fn;
      };
      // ultimul format ales (ca să nu vină același de două ori la rând); online, pe fiecare jucător, cu numere comune
      // ambelor telefoane (fiecare telefon cere întrebările celor doi în altă ordine)
      const ultimFormat = { left: null, right: null, comun: null };
      const rngF = { left: rng(0x7171), right: rng(0x7272), comun: rng(0x7373) };
      /** Uneori (sau mereu, cu o.mereu) o întrebare în format nou; o = {permise, acceptate, mereu}; k = al cui e rândul. */
      function formeaza(ex, o = {}, k = 'comun') {
        const F = window.JOCURI_FORMATE;
        if (!amestec || !F || !ex || ex.format || ex.revine) return ex;
        const uk = RETEA && rngF[k] ? k : 'comun';
        const r = RETEA ? rngF[uk] : Math.random;
        // pentru verificare: jocuri:debug-format = numele unui format → mereu acela, unde se poate
        const forta = RETEA ? null : localStorage.getItem('jocuri:debug-format');
        if (!o.mereu && !forta && r() >= F.PONDERE) return ex;
        let permise = (o.permise || joc.formate || F.TOATE).filter((f) => !Array.isArray(joc.formate) || joc.formate.includes(f));
        if (forta && permise.includes(forta)) permise = [forta];
        const d = F.deriva(ex, { grade: setari.grade, rng: r, permise, alte: altePentru(ex, r), ultim: ultimFormat[uk], acceptate: o.acceptate, doarLectie: (MAT.config?.().lectii || []).length > 0 });
        if (!d) return o.mereu ? null : ex;
        ultimFormat[uk] = d.format;
        return d;
      }
      // pregătitoare și clasa I: formatele noi n-au cronometru (indiferent de timpul ales)
      const faraCeas = (ex) => !!ex?.format && setari.grade <= 1;
      const multTimp = (ex) => (ex?.potrivire || (ex?.format && ex.format !== 'adevarat') ? 2 : 1);
      function noteaza(ex, corect, side) {
        if (terminat || !ex) return;
        const lista = side ? jurnal[side] : jurnal.clasa;
        if (lista.length < 120) lista.push(inregistrare(ex, corect));
        // acasă: 🎯 nivelul potrivit (aplicația familiei) primește fiecare răspuns al copilului, pe materie
        if (ACASA && window.parent !== window && side === (RETEA ? ACASA.parte : 'left') && ex.subject && !ex.prof) window.parent.postMessage({ type: 'jocuri:raspuns', materie: ex.subject, corect: !!corect }, location.origin);
        // o întrebare greșită revine după alte 3 (de cel mult două ori)
        const k = side || 'comun';
        if (!pachet && !corect && (ex.revine || 0) < 2 && ex.choices?.length > 1) coada[k].push({ ex: reia(ex, RETEA ? shuffleCu(rngQ[k]) : shuffle), la: numar[k] + 3 });
      }
      const durata = durataAleasa() * 60; // secunde; 0 = până la capăt
      const ceasJoc = durata && !joc.cuCeas ? el('span', { class: 'ceas-joc' }) : null;
      arata(
        bara([ceasJoc, ACASA ? null : joc.mod === 'clasa' ? el('button', { class: 'btn-mic', onclick: () => ctx.sfarsit({ runde: ctx.rundeJucate || 0 }) }, '🏁 Încheie jocul') : el('button', { class: 'btn-mic', onclick: () => confirm('Oprești duelul? Rezultatul nu se va salva.') && ecranLobby() }, '✖ Oprește duelul')], !ACASA),
        zona,
      );
      const ctx = {
        zona,
        setari,
        el,
        sunet,
        // online: amestecul și „zarul” ies la fel pe ambele telefoane (doar pentru ce ține de joc, nu pentru decor)
        shuffle: RETEA ? shuffleCu(rngLogica.comun) : shuffle,
        rand: rngLogica.comun,
        /** Șirul „la întâmplare” al unui singur jucător (când fiecare are jocul lui, ex. pe ecranul împărțit). */
        randPentru: (side) => rngLogica[side] || rngLogica.comun,
        // ---- cum se joacă: mod = null (la clasă) | 'singur' | 'kooli' | 'familie' | 'online' ----
        mod: MOD,
        acasa: !!ACASA,
        solo: MOD === 'singur',
        online: !!RETEA,
        /** Jucătorul de pe acest telefon (online); altfel 'left'. */
        eu: EU,
        /** Jucătorul e Kooli (calculatorul): răspunde și mută singur. */
        esteBot,
        /** Jucătorul e prietenul de pe celălalt telefon. */
        laDistanta,
        /** Jucătorul atinge ecranul ACESTUI telefon (nu e Kooli și nici prietenul de departe). */
        esteLocal: (side) => !esteBot(side) && !laDistanta(side),
        /** Cât „se gândește” Kooli (ms) și cât de des răspunde corect. */
        botTimp: () => (BOT ? BOT.min + Math.random() * (BOT.max - BOT.min) : 0),
        botPrecizie: BOT?.p ?? 0,
        /**
         * O mutare care nu e un răspuns (alege căsuța, aruncă zarul, alege litera…), oricine ar face-o:
         *   ctx.mutare(side, {
         *     local(gata) { …activează butoanele; la alegere: gata(date) },
         *     bot() { return date },              // ce alege Kooli (după ce „se gândește”)
         *     asteapta() { …„X se gândește…” },   // opțional: prietenul de departe nu a ales încă
         *     aplica(date) { …face mutarea },     // pe ambele telefoane, cu aceleași date
         *   })
         */
        mutare(side, o) {
          let gata = false;
          const fa = (d) => {
            if (gata || terminat) return;
            gata = true;
            o.aplica(d);
          };
          if (esteBot(side)) return void ctx.dupa(o.botMs ?? ctx.botTimp() * 0.6, () => fa(o.bot()));
          if (laDistanta(side)) {
            o.asteapta?.();
            return void RETEA.asteapta(`${side}|mutare`, fa);
          }
          o.local((d) => {
            if (gata || terminat) return;
            RETEA?.trimite('mutare', d, side);
            fa(d);
          });
        },
        /** Online: trimite celuilalt telefon o stare a jocului tău (ex. cât ai înaintat) / ascultă-le pe ale lui. */
        trimite: (tip, date) => RETEA?.trimite(tip, date),
        asculta: (tip, f) => RETEA?.asculta(tip, f),
        stanga: { side: 'left', nume: nume.left, echipa: setari.teams.left.name, bot: esteBot('left'), departe: laDistanta('left') },
        dreapta: { side: 'right', nume: nume.right, echipa: setari.teams.right.name, bot: esteBot('right'), departe: laDistanta('right'), absent: MOD === 'singur' },
        jucator: (side) => (side === 'left' ? ctx.stanga : ctx.dreapta),
        /** O întrebare pentru jucător (sau pentru toți); o.clasic: fără formatele noi (ex. indiciul de la Ghicește cuvântul). */
        intrebare(side, o = {}) {
          const k = side || 'comun';
          numar[k]++;
          const i = coada[k].findIndex((r) => r.la <= numar[k]);
          let ex = i >= 0 ? coada[k].splice(i, 1)[0].ex : urmatoareaDeBaza(side);
          if (i < 0 && !o.clasic) ex = formeaza(ex, o, k);
          if (side) latura.set(ex, side);
          return ex;
        },
        /** Jocurile cu întrebări proprii (Atelierul logicii, Țări și orașe): uneori le joacă într-un format nou. */
        // (online rămân clasice: nu știm al cui e rândul, deci n-am putea alege la fel pe ambele telefoane)
        formeaza: (ex, o) => (RETEA ? ex : formeaza(ex, o)),
        /** O întrebare sigur într-un format nou (sau null, dacă formatele sunt oprite). */
        intrebareFormat(side, o = {}) {
          for (let t = 0; t < 6; t++) {
            const ex = formeaza(urmatoareaDeBaza(side), { ...o, mereu: true }, side || 'comun');
            if (ex) {
              if (side) latura.set(ex, side);
              return ex;
            }
          }
          return null;
        },
        /** Afișează întrebarea și notează răspunsul (al cui e: după jumătatea de ecran sau tastele ei). */
        raspunsuri(ex, opts = {}) {
          const baza = opts.sursa || ex;
          let side = opts.side || latura.get(baza);
          if (!side && joc.ecran !== 'comun' && opts.taste) side = opts.taste[0] === '7' ? 'right' : opts.taste[0] === '1' ? 'left' : undefined;
          // întrebarea lui Kooli sau a prietenului de departe: se vede, dar nu se atinge
          const bot = side && esteBot(side);
          const departe = side && laDistanta(side);
          if (localStorage.getItem('jocuri:debug')) console.log('intrebare', side, departe ? 'departe' : 'local', ex.prompt, ex.choices?.join('|'));
          // 🔢 acasă, cu „Mai puține variante” în profilul de sprijin: cel mult 3, printre ele mereu cea corectă
          // (doar pentru copilul de pe ecran; online, ambele telefoane trebuie să vadă aceleași variante)
          if (ACASA?.putine && !RETEA && !bot && SPRIJIN) ex = SPRIJIN.maiPutine(ex);
          const nod = raspunsuri(ex, {
            ...opts,
            taste: bot || departe ? undefined : opts.taste,
            onRaspuns(corect, i) {
              if (!opts.nuNota) noteaza(baza, corect, side);
              if (RETEA && side && !departe) RETEA.trimite('raspuns', { i, corect }, side);
              return opts.onRaspuns?.(corect, i);
            },
          });
          if (bot || departe) {
            nod.classList.add(bot ? 'la-kooli' : 'la-distanta');
            nod.prepend(el('div', { class: 'cine-raspunde' }, bot ? [kooli(), ' Kooli se gândește…'] : `⏳ Răspunde ${ctx.jucator(side).nume}…`));
          }
          if (bot) {
            const ms = ctx.botTimp() * (ex.potrivire ? 1.5 : 1);
            timere.push(setTimeout(() => !terminat && nod.isConnected && !nod.classList.contains('raspuns-dat') && nod.automat(Math.random() < BOT.p), ms));
            return nod;
          }
          if (departe) {
            nod.expira = () => {}; // timpul lui îl măsoară telefonul lui
            RETEA.asteapta(`${side}|raspuns`, (d) => nod.aplica(d));
            return nod;
          }
          // pregătitoare și clasa I: la formatele noi, bara de timp a jumătății se ascunde (nu e cronometru)
          requestAnimationFrame(() => {
            const cutie = nod.closest('.jumatate') || zona;
            cutie.querySelectorAll('.cronometru').forEach((c) => (c.style.visibility = faraCeas(ex) ? 'hidden' : ''));
          });
          if (!(joc.ecran !== 'comun' && joc.mod !== 'clasa') && !bot && !departe) setTimeout(() => nod.isConnected && nod.focusCamp?.(), 60);
          if (citireAuto() && (joc.ecran === 'comun' || joc.mod === 'clasa')) {
            timere.push(setTimeout(() => nod.isConnected && !nod.classList.contains('raspuns-dat') && !nod.classList.contains('blocat') && citesteCuVoce(ex, nod), 350));
          }
          return nod;
        },
        /** Pentru jocurile care nu folosesc ctx.raspunsuri (ex. Șarpele): notează un răspuns. */
        noteaza: (ex, corect, side) => noteaza(ex, corect, side || latura.get(ex)),
        citeste: citesteCuVoce,
        tasteFor: (side) => (side === 'right' ? ['7', '8', '9', '0'] : ['1', '2', '3', '4']),
        factor,
        // exercițiile de potrivire și formatele noi (în afară de „adevărat sau nu”) primesc de două ori mai mult timp;
        // la pregătitoare și clasa I, formatele noi n-au limită de timp
        timp: (sec, ex) => (faraCeas(ex) ? 86400 : sec * factor * multTimp(ex)),
        // cu ex (sau true): e timpul unei întrebări, deci primește și timpul de gândire ales; fără: o pauză obișnuită
        dupa: (ms, f, ex) => (faraCeas(ex) ? undefined : (timere.push(setTimeout(() => !terminat && f(), ms * (ex ? factor * multTimp(ex) : factorNivel))), timere.at(-1))),
        interval: (ms, f) => (timere.push(setInterval(() => !terminat && f(), ms)), timere.at(-1)),
        /** Durata aleasă de profesor, în secunde (0 = până la capăt). */
        durata,
        /** 🐢 Fără grabă: fără cronometru; jocurile cu puncte pe viteză dau puncte doar pentru răspunsul corect. */
        faraGraba: faraGrabaAcum,
        /** Textul ceasului: „⏱ 4:59” sau „🔁 până la capăt”. */
        ceas: (sec) => (sec > 0 || durata ? `⏱ ${Math.floor(Math.max(0, sec) / 60)}:${String(Math.max(0, sec) % 60).padStart(2, '0')}` : '🔁 Până la capăt'),
        /** Jocul își pune aici ce se întâmplă când expiră timpul (cine câștigă, cu ce scor). */
        laTimp: null,
        /** 🔁 Amestecul săptămânii: { total } = câte întrebări are (câte una pe lecție), ca jocul să-și potrivească lungimea; altfel null. */
        amestec: pachet ? { total: pachet.total } : null,
        sfarsit(r) {
          if (terminat) return;
          terminat = true;
          // amestecul s-a terminat: în locul lui „⏰ S-a terminat timpul!”, mesajul amestecului
          if (pachet?.gata) r = { ...r, mesaj: [mesajAmestec(), String(r.mesaj || '').replace(/^⏰ (S-a terminat timpul!|Timpul a expirat\.)\s*/, '')].filter(Boolean).join(' ') };
          ACASA ? rezultatAcasa(nume, r, jurnal) : joc.mod === 'clasa' ? rezultatClasa(r, jurnal.clasa) : rezultat(nume, r, jurnal);
        },
      };
      curata = joc.meci(ctx) || null;
      // ceasul comun, pentru jocurile care nu au ceasul lor
      if (ceasJoc) {
        let ramas = durata;
        ceasJoc.textContent = ctx.ceas(ramas);
        ctx.interval(1000, () => {
          ramas--;
          ceasJoc.textContent = ctx.ceas(ramas);
          ceasJoc.classList.toggle('putin', ramas <= 30);
          if (ramas <= 0) {
            if (ctx.laTimp) ctx.laTimp();
            else ctx.sfarsit(joc.mod === 'clasa' ? { runde: ctx.rundeJucate || 0, mesaj: '⏰ S-a terminat timpul!' } : { winner: 'egal', scores: {}, mesaj: '⏰ S-a terminat timpul!' });
          }
        });
      }
    }

    // joc cu toată clasa: nu există câștigători, toți elevii prezenți primesc recompensa de participare
    function rezultatClasa({ runde = 0, mesaj }, answers = []) {
      try {
        if (window.parent !== window && runde > 0) window.parent.postMessage({ type: 'jocuri:clasa', game: joc.id, rounds: runde, answers }, location.origin);
      } catch {}
      if (runde > 0) sunet.victorie();
      const overlay = el(
        'div',
        { class: 'rezultat' },
        el(
          'div',
          { class: 'rezultat-card' },
          el('div', { class: 'icon-mare' }, '🎉'),
          el('h1', {}, runde > 0 ? 'Bravo, clasă!' : 'Joc oprit'),
          el('p', {}, mesaj || (runde === 1 ? 'Ați jucat o rundă.' : `Ați jucat ${runde} runde.`)),
          el('div', { style: { display: 'flex', gap: '10px' } }, el('button', { class: 'btn-mare', onclick: ecranMeci }, 'Încă o dată ▶'), el('button', { class: 'btn-mic', onclick: ecranSetari }, '⚙ Setări'), butonAcasa()),
        ),
      );
      opresteTot();
      inMeci = false;
      root.append(overlay);
      if (runde > 0) confetti(overlay);
    }

    function rezultat(nume, { winner, scores, mesaj, viu, extra }, jurnal = { left: [], right: [] }) {
      const w = SIDES.includes(winner) ? winner : 'egal';
      const sc = { left: Math.max(0, Math.round(scores?.left || 0)), right: Math.max(0, Math.round(scores?.right || 0)) };
      if (w !== 'egal') victorii[w]++;
      for (const s of SIDES) ordine[s]++;
      istoric.unshift(`${nume.left} (${sc.left}) – ${nume.right} (${sc.right}) · ${w === 'egal' ? 'egalitate' : `a câștigat ${nume[w]}`}`);
      try {
        if (window.parent !== window) window.parent.postMessage({ type: 'jocuri:duel', game: joc.id, players: nume, winner: w, scores: sc, answers: { left: jurnal.left, right: jurnal.right } }, location.origin);
      } catch {}
      w === 'egal' ? sunet.pas() : sunet.victorie();
      const overlay = el(
        'div',
        { class: 'rezultat' },
        el(
          'div',
          { class: `rezultat-card ${w}` },
          el('div', { class: 'icon-mare' }, w === 'egal' ? '🤝' : '🏆'),
          el('h1', {}, w === 'egal' ? 'Egalitate!' : `A câștigat ${nume[w]}!`),
          mesaj ? el('p', {}, mesaj) : null,
          extra || null,
          el('div', { class: 'scoruri' }, SIDES.map((s) => el('div', { class: `scor ${s}` }, el('b', {}, nume[s]), el('span', {}, sc[s] === 1 ? '1 corect' : `${sc[s]} corecte`)))),
          el('div', { style: { display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' } }, el('button', { class: 'btn-mare', onclick: ecranLobby }, 'Următorul duel ▶'), butonAcasa()),
        ),
      );
      opresteTot();
      inMeci = false;
      root.append(overlay);
      if (w !== 'egal') confetti(overlay);
      if (w !== 'egal' && viu) scenaViu(overlay, { ...viu, nume: nume[w], side: w, mesaj });
    }

    // =================== acasă (aplicația familiei) ===================
    const MODURI_ACASA = {
      singur: ['🎯', 'Joci singur'],
      kooli: [null, 'Joci cu Kooli'],
      familie: ['👪', `Joci cu ${ACASA?.cu || 'familia'}`],
      online: ['⚔️', `Joci online cu ${ACASA?.cu || 'prietenul tău'}`],
    };
    const reguliAcasa = () => joc.reguliAcasa?.[ACASA.mod] || joc.reguli;
    let runda = 0;
    /** Online: amândoi trebuie să fie în joc; runda pornește când a intrat și celălalt. */
    async function asteaptaCelalalt(cutie, nr) {
      runda = nr;
      RETEA.rundaNoua(nr);
      // formatele noi: fiecare telefon spune dacă le are încărcate; se joacă cu ele doar dacă le au amândouă
      // (un telefon cu versiunea veche nu trimite nimic, deci rămân clasice)
      const am = joc.formate !== false && !!(await incarcaFormate().catch(() => null)) && !!window.JOCURI_PROPOZITII_CARTI;
      let pornit = false;
      RETEA.asculta('sunt', (d) => {
        if (pornit) return;
        pornit = true;
        formateOnline = am && d?.f === true;
        cutie?.replaceChildren(`✅ A intrat și ${ACASA.cu}! Începem…`);
        sunet.pop?.();
        setTimeout(ecranMeci, 900);
      });
      RETEA.trimite('sunt', { f: am });
    }
    function ecranAcasa() {
      const [ic, ce] = MODURI_ACASA[ACASA.mod];
      const cutie = RETEA ? el('div', { class: 'asteptare-online' }, el('span', { class: 'rotita' }), `Așteptăm să intre și ${ACASA.cu}…`) : null;
      arata(
        bara(),
        el(
          'main',
          { class: 'setari acasa' },
          el('div', { class: 'erou' }, el('div', { class: 'icon-mare' }, joc.icon), el('h1', {}, joc.titlu), el('div', { class: 'mod-acasa' }, ic ?? kooli(), ` ${ce}`), el('p', {}, joc.descriereAcasa?.[ACASA.mod] || joc.descriere)),
          cardReguli(reguliAcasa()),
          cutie || el('button', { class: 'btn-mare', onclick: ecranMeci }, '▶ Începe jocul'),
        ),
      );
      if (RETEA) asteaptaCelalalt(cutie, 1);
      tutorial().then((T) => T.intro(joc.id)).catch(() => {}); // prima dată acasă: prezentarea, singură
    }
    function plecat(st) {
      if (document.querySelector('.rezultat.plecat')) return;
      const txt = { refuzat: `${ACASA.cu} nu poate acum. Încearcă mai târziu!`, expirat: `${ACASA.cu} nu a acceptat la timp.`, anulat: 'Invitația a fost anulată.' }[st] || `${ACASA.cu} a ieșit din joc.`;
      opresteTot();
      inMeci = false;
      root.append(el('div', { class: 'rezultat plecat' }, el('div', { class: 'rezultat-card' }, el('div', { class: 'icon-mare' }, '👋'), el('h1', {}, txt), el('p', {}, 'Poți juca oricând cu Kooli sau cu familia.'), el('div', { style: { display: 'flex', justifyContent: 'center' } }, butonAcasa()))));
    }
    if (RETEA) {
      let deconectat = null;
      RETEA.laStare = (st) => {
        if (!st) return;
        if (['abandonat', 'refuzat', 'anulat', 'expirat'].includes(st.stare)) return plecat(st.stare);
        // nu mai întreabă nimic de la telefonul lui: poate a închis aplicația
        if (!st.el_conectat && st.stare === 'joc') {
          if (!deconectat) {
            deconectat = el('div', { class: 'aviz-online' }, `📶 ${ACASA.cu} pare deconectat. Îl mai așteptăm puțin…`, butonAcasa());
            document.body.append(deconectat);
          }
        } else if (deconectat) (deconectat.remove(), (deconectat = null));
      };
    }

    function rezultatAcasa(nume, { winner, scores, mesaj, extra, viu, titlu, scorText, impreuna, scorEticheta }, jurnal) {
      // impreuna: joc în echipă (cu Kooli, familia sau prietenul) — nu are câștigător, au reușit amândoi
      const w = impreuna ? 'egal' : SIDES.includes(winner) ? winner : 'egal';
      const EU = RETEA ? ACASA.parte : 'left';
      const solo = ACASA.mod === 'singur';
      const sc = { left: Math.max(0, Math.round(scores?.left || 0)), right: Math.max(0, Math.round(scores?.right || 0)) };
      const castigat = impreuna ? true : solo || w === 'egal' ? null : w === EU;
      const raspunsuriEu = jurnal[EU] || [];
      try {
        if (window.parent !== window)
          window.parent.postMessage({ type: 'jocuri:acasa', game: joc.id, mod: ACASA.mod, castigat, corecte: raspunsuriEu.filter((x) => x.correct).length, total: raspunsuriEu.length, answers: raspunsuriEu.slice(0, 60) }, location.origin);
      } catch {}
      if (RETEA && EU === 'left') RETEA.rezultat(w, sc);
      castigat === false ? sunet.pas() : sunet.victorie();
      const altul = nume[EU === 'left' ? 'right' : 'left'];
      const familie = ACASA.mod === 'familie'; // un singur telefon: fără „Ai câștigat”, ci pe nume
      const [icon, h1, sub] = solo
        ? ['⭐', titlu || `Bravo, ${nume.left}!`, null]
        : impreuna
          ? ['🎉', titlu || 'Ați reușit împreună!', ACASA.mod === 'kooli' ? ['Kooli a fost un coechipier grozav! ', kooli()] : 'Bravo amândurora!']
        : w === 'egal'
          ? ['🤝', 'Egalitate!', 'Bravo amândurora!']
          : familie
            ? ['🏆', titlu || `A câștigat ${nume[w]}!`, 'Bravo! Mai jucați o dată?']
          : castigat
            ? ['🏆', `Ai câștigat, ${nume[EU]}!`, ACASA.mod === 'kooli' ? ['Kooli te felicită! ', kooli()] : 'Bravo!']
            : ['💪', `A câștigat ${altul}!`, ACASA.mod === 'kooli' ? 'Kooli a avut noroc de data asta. Mai încerci?' : 'Cere revanșa!'];
      const nota = el('p', { class: 'nota-revansa' });
      const inca = el('button', { class: 'btn-mare' }, RETEA ? '🔁 Revanșa!' : '🔁 Încă o dată');
      inca.onclick = () => {
        if (!RETEA) return ecranMeci();
        inca.disabled = true;
        inca.textContent = `⏳ Așteptăm ca ${ACASA.cu} să vrea revanșa…`;
        RETEA.revansa();
        asteaptaCelalalt(null, runda + 1);
      };
      if (RETEA) RETEA.laMesaj = (m) => m?.t === 'sunt' && m.r > runda && overlay.isConnected && (nota.textContent = `🔁 ${ACASA.cu} vrea revanșa!`);
      const overlay = el(
        'div',
        { class: 'rezultat acasa' },
        el(
          'div',
          { class: `rezultat-card ${solo ? 'left' : w}` },
          el('div', { class: 'icon-mare' }, icon),
          el('h1', {}, h1),
          sub ? el('p', {}, sub) : null,
          mesaj ? el('p', {}, mesaj) : null,
          extra || null,
          solo
            ? el('div', { class: 'scoruri' }, el('div', { class: 'scor left' }, el('b', {}, nume.left), el('span', {}, scorText || (sc.left === 1 ? '1 răspuns corect' : `${sc.left} răspunsuri corecte`))))
            : el('div', { class: 'scoruri' }, SIDES.map((x) => el('div', { class: `scor ${x}` }, el('b', {}, nume[x]), el('span', {}, scorEticheta ? `${sc[x]} ${scorEticheta}` : sc[x] === 1 ? '1 corect' : `${sc[x]} corecte`)))),
          nota,
          el('div', { style: { display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' } }, inca, butonAcasa()),
        ),
      );
      opresteTot();
      inMeci = false;
      root.append(overlay);
      if (castigat !== false) confetti(overlay);
      if (castigat !== false && viu) scenaViu(overlay, { ...viu, nume: solo ? nume.left : w === 'egal' ? nume[EU] : nume[w], side: solo ? 'left' : w === 'egal' ? EU : w, mesaj, titlu: solo || impreuna ? titlu || h1 : undefined });
    }

    if (ACASA) ecranAcasa();
    else if (!dinPlatforma) ecranSetari();
    else if (joc.mod === 'clasa') ecranGata();
    else ecranLobby();
  }

  // ---------- „A prins viață!”: creația câștigătorului se plimbă pe ecran ----------
  function robotSVG(culoare) {
    return `<svg viewBox="0 0 120 170" width="100%" height="100%" overflow="visible" aria-hidden="true">
      <g class="rb-antena"><line x1="60" y1="8" x2="60" y2="28" stroke="#555" stroke-width="4"/><circle class="rb-bec" cx="60" cy="8" r="7" fill="#ffd23f"/></g>
      <rect x="28" y="26" width="64" height="48" rx="14" fill="${culoare}" stroke="#333" stroke-width="3"/>
      <g class="rb-ochi"><circle cx="46" cy="48" r="9" fill="#fff"/><circle cx="74" cy="48" r="9" fill="#fff"/><circle cx="47" cy="49" r="4.5" fill="#222"/><circle cx="75" cy="49" r="4.5" fill="#222"/></g>
      <path d="M46 63 Q60 72 74 63" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <circle cx="34" cy="60" r="4" fill="#ff8fa3" opacity=".8"/><circle cx="86" cy="60" r="4" fill="#ff8fa3" opacity=".8"/>
      <g class="rb-brat st"><rect x="10" y="84" width="12" height="40" rx="6" fill="#9aa5b8" stroke="#333" stroke-width="2.5"/><circle cx="16" cy="128" r="8" fill="#ffd23f" stroke="#333" stroke-width="2.5"/></g>
      <g class="rb-brat dr"><rect x="98" y="84" width="12" height="40" rx="6" fill="#9aa5b8" stroke="#333" stroke-width="2.5"/><circle cx="104" cy="128" r="8" fill="#ffd23f" stroke="#333" stroke-width="2.5"/></g>
      <g class="rb-picior st"><rect x="38" y="128" width="14" height="30" rx="5" fill="#9aa5b8" stroke="#333" stroke-width="2.5"/><rect x="32" y="152" width="24" height="12" rx="5" fill="#444"/></g>
      <g class="rb-picior dr"><rect x="68" y="128" width="14" height="30" rx="5" fill="#9aa5b8" stroke="#333" stroke-width="2.5"/><rect x="64" y="152" width="24" height="12" rx="5" fill="#444"/></g>
      <rect x="24" y="78" width="72" height="56" rx="12" fill="${culoare}" stroke="#333" stroke-width="3"/>
      <rect x="36" y="88" width="48" height="30" rx="7" fill="#e9f3ff" stroke="#333" stroke-width="2"/>
      <g class="rb-inima"><path d="M60 112 l-10 -10 a6 6 0 0 1 10 -7 a6 6 0 0 1 10 7 z" fill="#ff4d6d"/></g>
    </svg>`;
  }

  /** viu = { tip: 'robot' } sau { emoji: '🐍' }; text = ce „spune” creația. */
  function scenaViu(overlay, { tip, emoji, text, nume, side, titlu }) {
    const card = overlay.querySelector('.rezultat-card');
    card.classList.add('dupa-scena');
    const culoare = side === 'left' ? '#ff8a8f' : '#7fb2ff';
    const corp = tip === 'robot' ? el('div', { class: 'viu-robot' }) : el('div', { class: 'viu-emoji' }, emoji || '⭐');
    if (tip === 'robot') corp.innerHTML = robotSVG(culoare);
    const bula = el('div', { class: 'viu-bula' }, text || (tip === 'robot' ? `Bip-bup! Mulțumesc, ${nume}! 🤖` : `Ura, ${nume}! 🎉`));
    const stele = Array.from({ length: 26 }, (_, i) =>
      el('i', { class: 'viu-stea', style: { left: `${Math.random() * 96}%`, top: `${Math.random() * 70}%`, animationDelay: `${(Math.random() * 2.4).toFixed(2)}s`, fontSize: `${1 + Math.random() * 1.8}rem` } }, ['⭐', '✨', '🌟', '💫'][i % 4]),
    );
    const scena = el(
      'div',
      { class: `scena-viu ${side}` },
      ...stele,
      el('div', { class: 'viu-titlu' }, el('div', { class: 'viu-castig' }, titlu ? `🏆 ${titlu}` : `🏆 A câștigat ${nume}!`), el('div', { class: 'viu-sub' }, tip === 'robot' ? 'Robotul a prins viață! 🤖⚡' : 'Bravo! 🎉')),
      el('div', { class: 'viu-pista' }, el('div', { class: 'viu-merge' }, el('div', { class: 'viu-salt' }, bula, corp))),
      el('button', { class: 'btn-mare viu-gata' }, 'Mai departe ▶'),
    );
    // după scenă apare rezultatul, iar creația rămâne să se plimbe pe jos, în spatele lui
    const termina = () => {
      if (!scena.isConnected || scena.classList.contains('mic')) return;
      scena.classList.add('mic');
      card.classList.remove('dupa-scena');
    };
    scena.querySelector('.viu-gata').onclick = termina;
    overlay.prepend(scena);
    try {
      sunet.robot && tip === 'robot' && setTimeout(() => sunet.robot(), 600);
    } catch {}
    setTimeout(termina, 9000);
  }

  function confetti(parinte) {
    const culori = ['#ef4444', '#3b82f6', '#f59e0b', '#10b981', '#a855f7'];
    for (let i = 0; i < 60; i++) {
      parinte.append(
        el('i', {
          class: 'confetti',
          style: {
            left: `${Math.random() * 100}%`,
            background: culori[i % culori.length],
            animationDelay: `${Math.random() * 0.8}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
          },
        }),
      );
    }
  }

  // ---------- întrebarea încape mereu pe ecran ----------
  // Pe table/display-uri, o întrebare lungă (ex. „Unește…” cu definiții) putea ieși sub marginea de jos.
  // Dacă nu încape, o micșorăm treptat până se vede toată.
  function limitaJos(nod) {
    let b = innerHeight;
    for (let p = nod.parentElement; p && p !== document.documentElement; p = p.parentElement) {
      if (/hidden|auto|scroll|clip/.test(getComputedStyle(p).overflowY)) b = Math.min(b, p.getBoundingClientRect().bottom);
    }
    return b;
  }
  function josContinut(nod) {
    let b = nod.getBoundingClientRect().bottom;
    for (const c of nod.querySelectorAll('*')) {
      const r = c.getBoundingClientRect();
      if (r.height) b = Math.max(b, r.bottom);
    }
    return b;
  }
  function potriveste(nod) {
    if (!nod.isConnected || nod.closest('.ascuns')) return;
    nod.style.zoom = '';
    let z = 1;
    for (let i = 0; i < 10 && josContinut(nod) > limitaJos(nod) - 4 && z > 0.55; i++) {
      z = Math.round((z - 0.06) * 100) / 100;
      nod.style.zoom = z;
    }
  }
  let deVerificat = false;
  function verificaIntrebari() {
    if (deVerificat) return;
    deVerificat = true;
    requestAnimationFrame(() => {
      deVerificat = false;
      document.querySelectorAll('.intrebare').forEach(potriveste);
    });
  }
  const pornesteVerificarea = () => {
    new MutationObserver((lista) => {
      if (lista.some((m) => m.target.closest?.('.intrebare') || [...m.addedNodes].some((n) => n.nodeType === 1 && (n.matches('.intrebare') || n.querySelector('.intrebare'))))) verificaIntrebari();
    }).observe(document.body, { childList: true, subtree: true });
    addEventListener('resize', verificaIntrebari);
    new MutationObserver(verificaIntrebari).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  };
  if (document.body) pornesteVerificarea();
  else document.addEventListener('DOMContentLoaded', pornesteVerificarea);

  /** „al cui”: Jucătorul 1 → Jucătorului 1, altfel „lui Andrei”. */
  const BAIETI_IN_A = new Set(['luca', 'toma', 'mihnea', 'mircea', 'horea', 'costea', 'sava', 'nicola']);
  const lui = (nume, gen) => {
    nume = String(nume || '').trim();
    if (/^Jucătorul \d+$/.test(nume)) return nume.replace('Jucătorul', 'Jucătorului');
    const parti = nume.split(/(\s+|-)/);
    const ult = parti[parti.length - 1];
    const fata = gen ? gen === 'F' : /a$/i.test(ult) && !BAIETI_IN_A.has(ult.toLowerCase());
    if (!fata || !/a$/i.test(ult)) return `lui ${nume}`;
    parti[parti.length - 1] = /[cg]a$/i.test(ult) ? ult.slice(0, -1) + 'ăi' : /ea$/i.test(ult) ? ult.slice(0, -1) + 'i' : ult.slice(0, -1) + 'ei';
    return parti.join('');
  };
  // Kooli (adversarul de acasă) apare mereu cu poza lui, niciodată ca emoji de robot.
  const KOOLI_POZA = '/img/mascote/kooli-192.webp';
  const kooli = (cls = '') => el('img', { class: `kooli-poza ${cls}`.trim(), src: KOOLI_POZA, alt: '', draggable: false, decoding: 'async' });
  /** Eticheta unui jucător: la Kooli, cu poza lui în față. */
  const numeCuPoza = (j) => (j?.bot ? [kooli(), ' ', j.nume] : j?.nume);

  window.Joc = { porneste, el, kooli, numeCuPoza, sunet, raspunsuri, butonRaport, deschideRaport, shuffle, ton, citeste: citesteCuVoce, opresteVocea, butonEcranMare, inregistrare, reia, lui, vorbit, lipsaVoce };
})();
