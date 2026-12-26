// 📚 Poveștile din aplicația familiei: cărți animate citite cu voce, apoi întrebări (steluțe și bănuți),
// și 🌙 poveștile de noapte bună, pornite de părinte: se citesc singure, pe întuneric, iar din ecran nu se
// iese decât cu PIN-ul părintelui.
// Cine citește: Povestitoarea (implicit, Anca), Povestitorul (Geo) sau Kooli (vocea aleasă de copil).
// Alegerea se ține minte pe copil (`je:pov-voce2:<id>`; cheia nouă, ca toți să pornească cu Povestitoarea).
// Vocile vin de pe server (ElevenLabs, păstrate după prima citire); vocea dispozitivului NU se folosește:
// fără voce pe server, povestea rămâne de citit cu ochii (și spunem asta).
import { h } from './ui.js';
import { cartiClasa, DIFICULTATI } from './carti/index.js';
import { scenaAdevarata } from './adevarate/scene.js';

// Povestitoarea (Anca) citește implicit; Povestitorul (Geo) și Kooli se aleg din butoane (Flavian, 24.12.2026).
const VOCI = {
  P: { ic: '👩', nume: 'Povestitoarea', desc: 'Voce caldă de femeie' },
  B: { ic: '👨', nume: 'Povestitorul', desc: 'Voce caldă de bărbat' },
  K: { ic: null, nume: 'Kooli', desc: 'Prietenul tău' }, // Kooli apare cu poza lui (pozaKooli), nu cu un emoji
};
const VOCE_IMPLICITA = 'P';
const CLASE = { 0: 'CP', 1: 'I', 2: 'a II-a', 3: 'a III-a', 4: 'a IV-a' };
const FUNDALURI = {
  noapte: ['#0d1b3d', '#233a6e'], padure: ['#0f2a22', '#24523f'], mare: ['#0b2440', '#1e4f7a'],
  nori: ['#1d2040', '#4b4f86'], iarna: ['#16223b', '#3d5a80'], gradina: ['#1b2a1f', '#3f5f3a'],
};
const ZI = [['#fff4d6', '#ffe0b8'], ['#e4f4ff', '#c9e6ff'], ['#eafbe7', '#cdf1c6'], ['#fde8f3', '#f8cfe5'], ['#efe9ff', '#dcd1ff'], ['#fff1e6', '#ffd9bf']];
const ANIM = ['pov-a-pluteste', 'pov-a-leagana', 'pov-a-sare', 'pov-a-respira'];
// sunetele dragonilor din poveștile de noapte bună: huruit blând (cum ar „vorbi” rudele lor reale, reptilele și păsările), fără răget
const SUNET_DRAGON = { 'n4-071': 'jarisor', 'n3-071': 'fumel', 'n3-075': 'zurela', 'n4-074': 'zamfir', 'n4-076': 'dragonita-de-mare', 'n4-079': 'nametel', 'n1-079': 'fumulet', 'n3-078': 'zmeu-dragon' };
const ESTE_DRAGON = /🐉|🐲/;
// aceleași 8 povești au și desenul dragonului (coperta și paginile unde apare, în locul emoji-ului)
const pozaDragon = (id) => (SUNET_DRAGON[id] ? `/img/povesti/dragoni/${SUNET_DRAGON[id]}.webp` : null);
/** Iconița unei cărți pe raft: desenul dragonului, dacă are, altfel emoji-ul. */
const iconCarte = (p, cls = 'ic') => {
  const poza = pozaDragon(p.id);
  return h('span', { class: cls }, poza ? h('img', { class: 'pov-ic-img', src: poza, alt: '', loading: 'lazy' }) : p.icon);
};
const CHEIE_NOAPTE = 'je:noapte';

const faraEmoji = (t) => String(t ?? '').replace(/\p{Extended_Pictographic}|\uFE0F|\u200D|[\u{1F1E6}-\u{1F1FF}]/gu, ' ').replace(/\s+/g, ' ').trim();
/** Propozițiile unei pagini (cele foarte lungi, tăiate la virgulă: serverul primește cel mult ~220 de semne). */
function propozitii(t) {
  // punctul dintre cifre („2.600 de ani”) nu încheie propoziția
  const p = String(t).match(/(?:[^.!?…]|(?<=\d)\.(?=\d))+[.!?…]+[”"]?|(?:[^.!?…]|(?<=\d)\.(?=\d))+$/g)?.map((x) => x.trim()).filter(Boolean) || [t];
  return p.flatMap((x) => {
    if (x.length <= 220) return [x];
    const bucati = [];
    let acum = '';
    for (const b of x.split(/(?<=,)\s+/)) {
      if (acum && (acum + ' ' + b).length > 220) bucati.push(acum), (acum = b);
      else acum = acum ? `${acum} ${b}` : b;
    }
    return acum ? [...bucati, acum] : bucati;
  });
}
const amesteca = (a) => {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
};
const hash = (s) => [...String(s)].reduce((a, ch) => (a * 31 + ch.codePointAt(0)) >>> 0, 7);
const asteapta = (ms) => new Promise((ok) => setTimeout(ok, ms));

// ------------------------------------------------------------------ vocea
const voceAleasa = (c) => {
  try {
    return VOCI[localStorage.getItem(`je:pov-voce2:${c.id}`)] ? localStorage.getItem(`je:pov-voce2:${c.id}`) : VOCE_IMPLICITA;
  } catch {
    return VOCE_IMPLICITA;
  }
};
const salveazaVocea = (c, v) => {
  try {
    localStorage.setItem(`je:pov-voce2:${c.id}`, v);
  } catch {}
};

/** Cititorul: un singur <audio>; mp3-urile se cer din timp (următoarele propoziții), ca să nu fie pauze. */
function cititor(c, ctx) {
  const audio = new Audio();
  audio.preload = 'auto';
  const gata = new Map(); // url → Promise<blobURL | null>
  let lipsa = false; // serverul nu are voce (fără cheie / limită): nu mai cerem degeaba
  let viteza = 1;
  let rand = 0;
  const url = (text, v) => `/api/familie/copii/${c.id}/voce.mp3?r=3&v=${v === 'K' ? ctx.voceKooli(c) : v}&t=${encodeURIComponent(faraEmoji(text))}`;
  const preia = (text, v) => {
    const u = url(text, v);
    if (!gata.has(u))
      gata.set(u, fetch(u, { credentials: 'same-origin' }).then(async (r) => {
        if (r.status === 503) lipsa = true;
        if (!r.ok) return null;
        return URL.createObjectURL(await r.blob());
      }).catch(() => null));
    return gata.get(u);
  };
  return {
    get lipsa() {
      return lipsa;
    },
    set viteza(v) {
      viteza = v;
    },
    pregateste(texte, v) {
      if (!lipsa) for (const t of texte.slice(0, 3)) preia(t, v);
    },
    /** Citește textul; true = s-a auzit până la capăt, false = fără voce, null = oprit între timp. */
    async spune(text, v) {
      const eu = ++rand;
      if (lipsa || !faraEmoji(text)) return false;
      const f = await preia(text, v);
      if (eu !== rand) return null;
      if (!f) return false;
      audio.src = f;
      audio.playbackRate = viteza;
      audio.preservesPitch = true;
      try {
        await audio.play();
      } catch {
        return false;
      }
      return new Promise((ok) => {
        const gataAici = (r) => {
          audio.onended = audio.onerror = audio.onpause = null;
          ok(eu === rand ? r : null);
        };
        audio.onended = () => gataAici(true);
        audio.onerror = () => gataAici(false);
        audio.onpause = () => !audio.ended && gataAici(null);
      });
    },
    opreste() {
      rand++;
      audio.pause();
    },
    elibereaza() {
      this.opreste();
      for (const p of gata.values()) p.then((u) => u && URL.revokeObjectURL(u));
      gata.clear();
    },
  };
}

// ------------------------------------------------------------------ raftul
/** Toate cărțile unei clase (CP = cărțile de ascultat). */
async function cartiPentru(clasa) {
  return cartiClasa(clasa).catch(() => []);
}
const clasaDe = (c) => Math.max(0, Math.min(4, c?.grade ?? 1));
/** Poveștile de la început (n01…): scurte, pentru cei mici. */
async function povestiVechi() {
  try {
    return (await import('./povesti-noapte.js')).POVESTI_NOAPTE || [];
  } catch {
    return [];
  }
}
/** Lista poveștilor de noapte bună pentru clasa copilului (fără pagini: se încarcă la deschidere, cu completeaza). */
async function povestiNoapte(clasa = 1) {
  const [index, vechi] = await Promise.all([import('./noapte/index.js').then((m) => m.NOAPTE).catch(() => []), clasa <= 1 ? povestiVechi() : []]);
  return [...index.filter((p) => p.id.startsWith(`n${clasa}-`)), ...vechi];
}
/** Povestea întreagă (cu paginile), din fișierul ei. */
async function completeaza(p) {
  if (!p || p.pagini) return p;
  const lista = (await import(`./noapte/${p.f}.js`)).default;
  return lista.find((x) => x.id === p.id) || null;
}
/** O poveste de noapte după id (n0-017 sau una de la început, n05). */
async function noapteDupaId(id) {
  const m = /^n(\d)-/.exec(id);
  const toate = m ? await povestiNoapte(Number(m[1])) : await povestiVechi();
  return completeaza(toate.find((p) => p.id === id));
}

let pozaKooli = '/img/mascote/kooli-192.webp'; // poza lui Kooli (băiat sau fată), din ctx.kooliPoza
function alegeVoce(c, laSchimbare, mic = false) {
  const rand = h('div', { class: `pov-voci ${mic ? 'mic' : ''}`, role: 'radiogroup', 'aria-label': 'Cine citește' });
  const deseneaza = () => {
    const v = voceAleasa(c);
    rand.replaceChildren(...Object.entries(VOCI).map(([k, x]) => h('button', {
      class: `pov-voce ${k === v ? 'aleasa' : ''}`, role: 'radio', 'aria-checked': String(k === v),
      onclick: () => (salveazaVocea(c, k), deseneaza(), laSchimbare?.(k)),
    }, h('span', { class: 'ic' }, k === 'K' ? h('img', { src: pozaKooli, alt: '', style: { width: '1.6em', height: '1.6em', objectFit: 'contain', verticalAlign: 'middle' } }) : x.ic), h('b', {}, x.nume), mic ? null : h('small', {}, x.desc))));
  };
  deseneaza();
  return rand;
}

/** Raftul cu povești al copilului. ctx: { pagina, card, api, inapoi, voceKooli, confetti, kooliPoza, laSfarsit } */
export async function raftPovesti(c, ctx, { tab = 'carti', clasa = null, tema = null, toate = false } = {}) {
  pozaKooli = ctx?.kooliPoza || pozaKooli;
  ctx.pagina(ctx.card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  const cl = clasa ?? Math.max(0, Math.min(4, c.grade ?? 1));
  const [carti, noapte, st] = await Promise.all([cartiPentru(cl), povestiNoapte(cl), ctx.api(`/copii/${c.id}/povesti`).catch(() => ({ carti: {}, noapte: {} }))]);
  const deschide = async (carte, fel) => citestePoveste(c, await completeaza(carte), ctx, { fel, inapoi: () => raftPovesti(c, ctx, { tab, clasa: cl, tema, toate }) });
  const tabBtn = (id, text) => h('button', { class: `pov-tab ${tab === id ? 'activ' : ''}`, onclick: () => raftPovesti(c, ctx, { tab: id, clasa: cl }) }, text);
  const stele = (n) => h('span', { class: 'pov-stele' }, '⭐'.repeat(n) + '☆'.repeat(3 - n));
  let continut;
  if (tab === 'adevarate') {
    // 🇷🇴🌍 poveștile adevărate: întâi temele (cartonașe), apoi poveștile temei, pe clasă sau toate; istoria în ordinea timpului
    const { MATERII, povestiMaterie } = await import('./adevarate/index.js');
    const m = MATERII.find((x) => x.id === tema);
    if (!m) {
      const liste = await Promise.all(MATERII.map((x) => povestiMaterie(x.id)));
      continut = ctx.card(
        h('p', { class: 'f-mic' }, '🇷🇴🌍 Povești adevărate: istoria românilor și a lumii, natura României, Biblia și credințele oamenilor, cum funcționează lucrurile din jur. Totul s-a întâmplat sau există cu adevărat. Alege o temă:'),
        h('div', { class: 'ad-teme' }, MATERII.map((x, i) => {
          const ascultate = liste[i].filter((p) => st.carti?.[p.id]).length;
          return h('button', { class: 'ad-tema', onclick: () => raftPovesti(c, ctx, { tab, clasa: cl, tema: x.id, toate: false }) },
            h('span', { class: 'ad-tema-ic' }, x.ic), h('b', {}, x.nume), h('small', {}, x.desc),
            h('small', { class: 'ad-tema-nr' }, ascultate ? `${ascultate} din ${liste[i].length} ascultate` : `${liste[i].length} povești`));
        })),
      );
    } else {
      const lista = await povestiMaterie(m.id);
      const l = toate ? lista : lista.filter((p) => p.clasa === cl);
      const numeClasa = (k) => (k === 0 ? 'CP' : `Clasa ${CLASE[k]}`);
      continut = ctx.card(
        h('div', { class: 'ad-cap' }, h('button', { class: 'f-btn alb mic', onclick: () => raftPovesti(c, ctx, { tab, clasa: cl }) }, '← Toate temele'), h('h3', { class: 'pov-grupa' }, `${m.ic} ${m.nume}`)),
        h('div', { class: 'pov-clase' },
          [0, 1, 2, 3, 4].map((k) => h('button', { class: `f-btn ${!toate && k === cl ? '' : 'alb'} mic`, onclick: () => raftPovesti(c, ctx, { tab, clasa: k, tema, toate: false }) }, numeClasa(k))),
          h('button', { class: `f-btn ${toate ? '' : 'alb'} mic`, onclick: () => raftPovesti(c, ctx, { tab, clasa: cl, tema, toate: true }) }, m.cronologic ? '🕰️ Toate, în ordinea timpului' : 'Toate')),
        l.length
          ? h('div', { class: 'pov-raft' }, l.map((p) => {
            const s = st.carti?.[p.id];
            return h('button', { class: `pov-carte adevarata ${s ? 'citita' : ''}`, onclick: () => deschide(p, 'carte') },
              m.cronologic && p.an ? h('small', { class: 'ad-an' }, `🕰️ ${p.an}`) : null,
              iconCarte(p), h('b', {}, p.titlu),
              toate ? h('small', { class: 'ad-clasa' }, numeClasa(p.clasa)) : null,
              s ? stele(s.stele) : h('small', { class: 'pov-noua' }, 'Nouă'));
          }))
          : h('p', { class: 'f-centru' }, 'La această clasă nu sunt încă povești din tema asta. Apasă „Toate”.'),
      );
    }
  } else if (tab === 'noapte') {
    continut = ctx.card(
      h('p', { class: 'f-mic' }, '🌙 Povești liniștite, de ascultat înainte de somn. Mama sau tata le pot porni din „Părinte”: se citesc singure, iar ecranul rămâne blocat până la PIN.'),
      noapte.length
        ? h('div', { class: 'pov-raft' }, noapte.map((p) => h('button', { class: 'pov-carte noapte', onclick: () => deschide(p, 'noapte') },
          iconCarte(p), h('b', {}, p.titlu), h('small', {}, `${p.minute} min`, st.noapte?.[p.id] ? ' · 💤 ascultată' : ''))))
        : h('p', { class: 'f-centru' }, 'Poveștile de noapte vin curând.'),
    );
  } else {
    const grupe = [1, 2, 3].map((d) => [d, carti.filter((x) => x.dificultate === d)]).filter(([, l]) => l.length);
    continut = ctx.card(
      h('div', { class: 'pov-clase' }, [0, 1, 2, 3, 4].map((k) => h('button', { class: `f-btn ${k === cl ? '' : 'alb'} mic`, onclick: () => raftPovesti(c, ctx, { tab, clasa: k }) }, k === 0 ? 'CP' : `Clasa ${CLASE[k]}`))),
      carti.length
        ? grupe.map(([d, l]) => h('div', {},
          cl === 0 ? h('h3', { class: 'pov-grupa' }, '👂 De ascultat') : h('h3', { class: `pov-grupa ${DIFICULTATI[d].culoare}` }, d === 1 ? '🟢 ' : d === 2 ? '🔵 ' : '🔴 ', DIFICULTATI[d].nume),
          h('div', { class: 'pov-raft' }, l.map((p) => {
            const s = st.carti?.[p.id];
            return h('button', { class: `pov-carte ${s ? 'citita' : ''}`, onclick: () => deschide(p, 'carte') },
              iconCarte(p), h('b', {}, p.titlu), s ? stele(s.stele) : h('small', { class: 'pov-noua' }, 'Nouă'));
          }))))
        : h('p', { class: 'f-centru' }, 'Cărțile pentru această clasă vin curând.'),
    );
  }
  ctx.pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: ctx.inapoi }, '←'), h('div', { class: 'nume' }, '📚 Povești', h('small', {}, 'Ascultă, citește și răspunde'))),
    ctx.card(h('p', { class: 'f-mic' }, 'Cine citește povestea?'), alegeVoce(c)),
    h('div', { class: 'pov-taburi' }, tabBtn('carti', '📚 Cu întrebări'), tabBtn('adevarate', '🇷🇴 Adevărate'), tabBtn('noapte', '🌙 De noapte bună')),
    continut,
  );
}

// ------------------------------------------------------------------ cartea deschisă
function scenaEl(scena, cheie, noapte, sunet = null, poza = null) {
  const em = String(scena || '').split(/\s+/).filter(Boolean);
  const mare = em.length <= 1 ? 'm1' : em.length === 2 ? 'm2' : em.length === 3 ? 'm3' : 'm4';
  return h('div', { class: `pov-scena ${mare} ${noapte ? 'lenta' : ''}` }, em.map((e, i) => h('span', {
    class: `pov-em ${ANIM[hash(e + cheie + i) % ANIM.length]} ${sunet && ESTE_DRAGON.test(e) ? 'cu-sunet' : ''}`,
    style: { '--i': String(i), '--d': `${2.6 + (hash(e + i) % 9) / 4}s` },
    // dragonul din imagine: la atingere își „spune” sunetul
    ...(sunet && ESTE_DRAGON.test(e) ? { onclick: sunet, title: 'Atinge dragonul' } : {}),
  }, poza && ESTE_DRAGON.test(e) ? h('img', { class: 'pov-em-img', src: poza, alt: 'dragonul' }) : e)));
}
/** Sunetul dragonului din poveste (încet, sub voce): o dată la prima pagină unde apare și la atingere. */
/** 8 sunete pentru fiecare dragon: primul la prima apariție, apoi la fiecare atingere altul, niciodată același de două ori la rând. */
const NR_SUNETE_DRAGON = 8;
function sunetDragon(carte) {
  const fisier = SUNET_DRAGON[carte.id];
  if (!fisier) return null;
  const surse = Array.from({ length: NR_SUNETE_DRAGON }, (_, i) => `/audio/sunete/dragoni/${fisier}${i ? `-${i + 1}` : ''}.mp3`);
  let a = null;
  let ultim = -1;
  let rand = [];
  const urmatorul = () => {
    if (ultim < 0) return 0;
    if (!rand.length) rand = surse.map((_, i) => i).filter((i) => i !== ultim).sort(() => Math.random() - 0.5);
    return rand.shift();
  };
  const prima = carte.pagini.findIndex((p) => ESTE_DRAGON.test(p.scena || ''));
  return {
    prima: prima < 0 ? 0 : prima,
    canta() {
      try { a?.pause(); } catch { /* nimic */ }
      ultim = urmatorul();
      a = new Audio(surse[ultim]);
      a.volume = 0.45;
      a.play().catch(() => {});
    },
    opreste: () => { try { a?.pause(); } catch { /* nimic */ } },
  };
}
function stele(nr = 26) {
  return h('div', { class: 'pov-cer', 'aria-hidden': 'true' },
    Array.from({ length: nr }, (_, i) => h('span', { class: 'pov-stea', style: { left: `${hash('x' + i) % 100}%`, top: `${hash('y' + i) % 60}%`, '--d': `${2 + (i % 5)}s`, '--i': String(i % 7) } }, i % 6 ? '·' : '✦')),
    h('span', { class: 'pov-luna' }, '🌙'));
}

/**
 * Deschide o poveste. fel: 'carte' (cu întrebări la final) | 'noapte' (fără întrebări).
 * opt.blocat: ecranul de noapte bună (fără ieșire, auto, voce mai lentă); opt.dupa(): ce urmează la final.
 */
export function citestePoveste(c, carte, ctx, opt = {}) {
  pozaKooli = ctx?.kooliPoza || pozaKooli;
  const { fel = 'carte', inapoi, blocat = false, dupa = null, startPagina = 0, laPagina = null } = opt;
  const noapte = fel === 'noapte';
  const pagini = carte.pagini;
  let v = blocat && opt.voce ? opt.voce : voceAleasa(c);
  const voce = cititor(c, ctx);
  voce.viteza = noapte ? 0.92 : 1;
  const dragon = sunetDragon(carte);
  let dragonAuzit = false;
  if (dragon) {
    const elibereaza = voce.elibereaza.bind(voce);
    voce.elibereaza = () => (dragon.opreste(), elibereaza());
  }
  let idx = Math.min(startPagina, pagini.length - 1);
  let auto = noapte || c.grade === 0 || localStorage.getItem(`je:pov-auto:${c.id}`) !== '0';
  let merge = false;
  let terminat = false;
  let rulare = 0;
  const [f1, f2] = noapte ? FUNDALURI[carte.fundal] || FUNDALURI.noapte : ZI[hash(carte.id) % ZI.length];
  const carteEl = h('div', { class: 'pov-pagina' });
  const textEl = h('div', { class: 'pov-text', 'aria-live': 'polite' });
  const nrEl = h('div', { class: 'pov-nr' });
  const fara = h('div', { class: 'pov-fara-voce', hidden: true }, '🔇 Vocea nu e disponibilă acum. Povestea se poate citi cu ochii.');
  const cineEl = h('div', { class: `pov-cine ${v === 'K' ? 'kooli' : ''}` });
  const butonPlay = h('button', { class: 'pov-ctrl mare', 'aria-label': 'Citește' }, '▶');
  const butonAuto = h('button', { class: `pov-ctrl auto ${auto ? 'pornit' : ''}`, title: 'Dă pagina singură' }, '🔁');
  const deseneazaCine = () => cineEl.replaceChildren(v === 'K' ? h('img', { src: ctx.kooliPoza || pozaKooli, alt: 'Kooli' }) : h('span', {}, VOCI[v].ic), h('small', {}, VOCI[v].nume));
  deseneazaCine();

  const propPagina = () => propozitii(pagini[idx].text);
  function arataPagina(directie = 0) {
    const p = pagini[idx];
    const prop = propPagina();
    textEl.replaceChildren(...prop.map((t, i) => h('span', { class: 'pov-prop', onclick: () => citeste(i) }, t, ' ')));
    nrEl.textContent = `${idx + 1} / ${pagini.length}`;
    const scena = carte.adevarata ? scenaAdevarata(h, p.scena, carte.id + idx) : scenaEl(p.scena, carte.id + idx, noapte, dragon && (() => dragon.canta()), pozaDragon(carte.id));
    carteEl.replaceChildren(scena);
    if (dragon && !dragonAuzit && idx === dragon.prima) {
      dragonAuzit = true;
      setTimeout(() => dragon.canta(), 350);
    }
    carteEl.classList.remove('din-dreapta', 'din-stanga');
    void carteEl.offsetWidth;
    if (directie) carteEl.classList.add(directie > 0 ? 'din-dreapta' : 'din-stanga');
    voce.pregateste(prop, v);
    laPagina?.(idx);
  }
  const marcheaza = (i) => textEl.querySelectorAll('.pov-prop').forEach((e, k) => (e.classList.toggle('acum', k === i), e.classList.toggle('citit', k < i)));
  async function citeste(dela = 0) {
    const eu = ++rulare;
    voce.opreste();
    merge = true;
    butonPlay.textContent = '⏸';
    const prop = propPagina();
    // următoarea pagină, din timp
    if (pagini[idx + 1]) voce.pregateste(propozitii(pagini[idx + 1].text), v);
    for (let i = dela; i < prop.length; i++) {
      marcheaza(i);
      cineEl.classList.add('vorbeste');
      const r = await voce.spune(prop[i], v);
      cineEl.classList.remove('vorbeste');
      if (eu !== rulare) return;
      if (r === false) {
        fara.hidden = false;
        // fără voce: lăsăm timp de citit cu ochii (doar dacă dă pagina singură)
        if (!auto) break;
        await asteapta(900 + prop[i].length * 55);
        if (eu !== rulare) return;
      } else if (noapte) await asteapta(450);
    }
    if (eu !== rulare) return;
    marcheaza(prop.length);
    merge = false;
    butonPlay.textContent = '▶';
    if (auto) {
      await asteapta(noapte ? 1600 : 900);
      if (eu !== rulare) return;
      if (idx < pagini.length - 1) return mergi(1, true);
      return final();
    }
    butonInainte.classList.add('pulseaza'); // gata pagina: „mai departe” clipește
  }
  function opreste() {
    rulare++;
    voce.opreste();
    merge = false;
    butonPlay.textContent = '▶';
    cineEl.classList.remove('vorbeste');
  }
  function mergi(d, cuVoce = merge || auto) {
    butonInainte.classList.remove('pulseaza');
    if (d > 0 && idx === pagini.length - 1) return final();
    const nou = Math.max(0, Math.min(pagini.length - 1, idx + d));
    if (nou === idx) return;
    opreste();
    idx = nou;
    arataPagina(d);
    if (cuVoce) citeste(0);
  }
  function final() {
    if (terminat) return;
    terminat = true;
    opreste();
    if (noapte) {
      ctx.api(`/copii/${c.id}/povesti`, { poveste: carte.id, fel: 'noapte' }).catch(() => {});
      if (dupa) return dupa(voce);
      voce.elibereaza();
      return inapoi?.();
    }
    voce.elibereaza();
    const dinNou = () => citestePoveste(c, carte, ctx, opt);
    if (carte.adevarata) return sfarsitAdevarata(c, carte, ctx, { v, inapoi, dinNou });
    intrebari(c, carte, ctx, { v, inapoi, dinNou });
  }
  butonPlay.onclick = () => (merge ? opreste() : citeste(0));
  butonAuto.onclick = () => {
    auto = !auto;
    butonAuto.classList.toggle('pornit', auto);
    try {
      localStorage.setItem(`je:pov-auto:${c.id}`, auto ? '1' : '0');
    } catch {}
  };
  const butonInapoi = h('button', { class: 'pov-ctrl', 'aria-label': 'Pagina de dinainte', onclick: () => mergi(-1) }, '◀');
  const butonInainte = h('button', { class: 'pov-ctrl', 'aria-label': 'Pagina următoare', onclick: () => mergi(1) }, '▶▶');
  // glisare stânga / dreapta pe pagină
  let x0 = null;
  carteEl.addEventListener('pointerdown', (e) => (x0 = e.clientX));
  carteEl.addEventListener('pointerup', (e) => {
    if (x0 != null && Math.abs(e.clientX - x0) > 60 && !blocat) mergi(e.clientX < x0 ? 1 : -1);
    x0 = null;
  });

  const ecran = h('div', { class: `pov-ecran ${noapte ? 'noapte' : 'zi'} ${blocat ? 'blocat' : ''}`, style: { '--f1': f1, '--f2': f2 } },
    noapte ? stele() : null,
    h('div', { class: 'pov-sus' },
      blocat ? h('span') : h('button', { class: 'btn-mic', title: 'Închide cartea', onclick: () => (opreste(), voce.elibereaza(), inapoi?.()) }, '✕'),
      h('div', { class: 'pov-titlu' }, h('span', {}, carte.icon), ' ', carte.titlu, nrEl),
      blocat ? h('span') : h('button', { class: 'btn-mic', title: 'Cine citește', onclick: () => schimbaVocea() }, '🗣️')),
    h('div', { class: 'pov-carte-mare' }, carteEl, cineEl),
    fara,
    textEl,
    h('div', { class: 'pov-jos' }, blocat ? null : butonInapoi, butonPlay, blocat ? null : butonInainte, blocat ? null : butonAuto),
  );
  function schimbaVocea() {
    const fereastra = h('div', { class: 'pov-fereastra', onclick: (e) => e.target === fereastra && fereastra.remove() },
      h('div', { class: 'pov-fereastra-in' }, h('b', {}, 'Cine citește?'), alegeVoce(c, (k) => {
        v = k;
        deseneazaCine();
        fereastra.remove();
        if (merge) citeste(0);
      })));
    ecran.append(fereastra);
  }
  ecran.opresteTot = () => (opreste(), voce.elibereaza());
  if (opt.inOverlay) opt.inOverlay.replaceChildren(ecran);
  else ctx.pagina(ecran);
  arataPagina();
  // pornim singuri doar dacă avem voie să redăm sunet (după o atingere); altfel copilul apasă ▶
  if (opt.porneste !== false) citeste(0);
  return ecran;
}

// ------------------------------------------------------------------ întrebările de după
/** La sfârșitul unei povești adevărate copilul alege: răspunde la întrebări (steluțe și bănuți) sau doar a ascultat. */
function sfarsitAdevarata(c, carte, ctx, { v, inapoi, dinNou }) {
  ctx.pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: inapoi }, '←'), h('div', { class: 'nume' }, `${carte.icon} ${carte.titlu}`)),
    ctx.card(h('div', { class: 'f-centru pov-rezultat' },
      h('div', { class: 'ad-gata' }, '🎉'),
      h('h2', {}, 'Ai ascultat povestea!'),
      carte.fapt ? h('p', { class: 'ad-fapt' }, h('b', {}, '💡 Știai că? '), carte.fapt) : null,
      carte.intrebari?.length ? h('button', { class: 'btn-mare', onclick: () => intrebari(c, carte, ctx, { v, inapoi, dinNou }) }, '❓ Răspund la întrebări', h('small', { class: 'ad-sub' }, 'și câștig steluțe și bănuți')) : null,
      h('button', { class: 'f-btn alb', onclick: inapoi }, '🎧 Doar am ascultat: altă poveste'),
      h('button', { class: 'f-btn alb', onclick: dinNou }, '🔁 Ascult din nou'),
    )),
  );
}
async function intrebari(c, carte, ctx, { v, inapoi, dinNou }) {
  const lista = carte.intrebari || [];
  const voce = cititor(c, ctx);
  let corecte = 0;
  const fin = async () => {
    voce.elibereaza();
    ctx.pagina(ctx.card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
    const r = await ctx.api(`/copii/${c.id}/povesti`, { poveste: carte.id, fel: 'carte', corecte, total: lista.length }).catch(() => null);
    const n = r?.stele ?? (lista.length ? (corecte >= lista.length ? 3 : corecte * 3 >= lista.length * 2 ? 2 : corecte ? 1 : 0) : 1);
    if (corecte === lista.length) ctx.confetti?.();
    const mesaj = corecte === lista.length ? 'Ai fost foarte atent(ă)! 🎉' : corecte ? 'Bravo! Data viitoare poți lua toate steluțele.' : 'Mai citește povestea o dată, sigur o să știi!';
    ctx.pagina(
      h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: inapoi }, '←'), h('div', { class: 'nume' }, `${carte.icon} ${carte.titlu}`)),
      ctx.card(h('div', { class: 'f-centru pov-rezultat' },
        h('div', { class: 'pov-stele-mari' }, [0, 1, 2].map((i) => h('span', { class: i < n ? 'da' : '', style: { '--i': String(i) } }, '⭐'))),
        h('h2', {}, lista.length ? `${corecte} din ${lista.length} răspunsuri corecte` : 'Ai terminat povestea!'),
        h('p', {}, mesaj),
        r?.banuti ? h('p', { class: 'f-ok' }, `+${r.banuti} bănuți 💰`, r.xp ? ` · +${r.xp} XP` : '') : r?.xp ? h('p', { class: 'f-ok' }, `+${r.xp} XP`) : null,
        r?.plafon ? h('p', { class: 'f-mic' }, 'Ai strâns azi toți bănuții de la povești. Steluțele rămân!') : null,
        h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: inapoi }, carte.adevarata ? '🇷🇴 Altă poveste' : '📚 Altă poveste'), h('button', { class: 'f-btn alb', onclick: dinNou }, '🔁 Citește din nou')))),
    );
  };
  if (!lista.length) return fin();
  for (let i = 0; i < lista.length; i++) {
    const [intrebare, corect, gresite] = lista[i];
    const variante = amesteca([corect, ...String(gresite).split('|')]);
    const r = await new Promise((ok) => {
      const butoane = variante.map((x) => h('button', { class: 'f-varianta', onclick: () => alege(x, butoane) }, x));
      const spune = async () => {
        await voce.spune(intrebare, v);
      };
      function alege(x, toate) {
        voce.opreste();
        toate.forEach((b) => (b.disabled = true));
        const bun = x === corect;
        toate.forEach((b) => b.textContent === corect && b.classList.add('corect'));
        if (!bun) toate.find((b) => b.textContent === x)?.classList.add('gresit');
        if (bun) corecte++;
        setTimeout(() => ok(bun), bun ? 900 : 1700);
      }
      ctx.pagina(
        h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: () => (voce.elibereaza(), inapoi()) }, '←'), h('div', { class: 'nume' }, `${carte.icon} Întrebarea ${i + 1} din ${lista.length}`)),
        ctx.card(h('div', { class: 'pov-intrebare' }, h('button', { class: 'btn-mic', title: 'Citește întrebarea', onclick: spune }, '🔊'), h('h2', {}, intrebare)),
          h('div', { class: 'f-variante' }, butoane)),
      );
      voce.pregateste([lista[i + 1]?.[0]].filter(Boolean), v);
      spune();
    });
    void r;
  }
  fin();
}

// ------------------------------------------------------------------ 🌙 noapte bună (pornită de părinte)
const stareNoapte = () => {
  try {
    return JSON.parse(localStorage.getItem(CHEIE_NOAPTE) || 'null');
  } catch {
    return null;
  }
};
const scrieNoapte = (s) => {
  try {
    s ? localStorage.setItem(CHEIE_NOAPTE, JSON.stringify(s)) : localStorage.removeItem(CHEIE_NOAPTE);
  } catch {}
};
export const noapteBlocata = () => stareNoapte()?.blocat ? stareNoapte() : null;

/**
 * Ecranul părintelui: alege copilul, poveștile (1–3), vocea și blocarea.
 * ctx: { pagina, card, api, inapoi, copii, arePin, setPin(pin), inchideZona(), voceKooli, kooliPoza, dupaIesire() }
 */
export async function noapteBunaParinte(ctx, { copilId = null } = {}) {
  pozaKooli = ctx?.kooliPoza || pozaKooli;
  const copii = ctx.copii;
  let c = copii.find((x) => x.id === copilId) || copii[0];
  if (!c) return ctx.inapoi();
  let toate = await povestiNoapte(clasaDe(c)); // poveștile potrivite vârstei copilului
  const alese = new Set();
  let v = voceAleasa(c);
  let blocheaza = true;
  const mesaj = h('div');
  const pinNou = h('input', { class: 'f-input', name: 'pin', inputmode: 'numeric', maxlength: 4, pattern: '[0-9]{4}', placeholder: 'PIN nou, 4 cifre', autocomplete: 'off' });
  const deseneaza = () => {
    const lista = h('div', { class: 'pov-raft' }, toate.map((p) => h('button', {
      class: `pov-carte noapte ${alese.has(p.id) ? 'aleasa' : ''}`,
      onclick: () => {
        if (alese.has(p.id)) alese.delete(p.id);
        else if (alese.size < 3) alese.add(p.id);
        deseneaza();
      },
    }, iconCarte(p), h('b', {}, p.titlu), h('small', {}, `${p.minute} min`, alese.has(p.id) ? ` · ✔ ${[...alese].indexOf(p.id) + 1}` : ''))));
    const minute = [...alese].reduce((s, id) => s + (toate.find((p) => p.id === id)?.minute || 0), 0);
    ctx.pagina(
      h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: ctx.inapoi }, '←'), h('div', { class: 'nume' }, '🌙 Poveste de noapte bună', h('small', {}, 'Se citește singură, pe întuneric'))),
      copii.length > 1 ? ctx.card(h('p', { class: 'f-mic' }, 'Pentru cine?'), h('div', { class: 'f-rand-btn' }, copii.map((x) => h('button', { class: `f-btn ${x.id === c.id ? '' : 'alb'}`, onclick: async () => { c = x; v = voceAleasa(x); toate = await povestiNoapte(clasaDe(x)); alese.clear(); deseneaza(); } }, x.first_name)))) : null,
      ctx.card(h('p', { class: 'f-mic' }, `Alege până la 3 povești (se citesc una după alta)${alese.size ? ` · cam ${minute} minute` : ''}:`),
        h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb mic', onclick: () => { alese.clear(); amesteca(toate).slice(0, 2).forEach((p) => alese.add(p.id)); deseneaza(); } }, '🎲 Alege Kooli două')),
        lista),
      ctx.card(h('p', { class: 'f-mic' }, 'Cine citește?'), alegeVoce(c, (k) => (v = k))),
      ctx.card(
        h('label', { class: 'f-bifa' }, h('input', { type: 'checkbox', checked: blocheaza, onchange: (e) => (blocheaza = e.target.checked) }), ' 🔒 Blochează ecranul: copilul nu poate ieși din poveste fără PIN-ul tău'),
        blocheaza && !ctx.arePin() ? h('div', {}, h('p', { class: 'f-mic' }, 'Ca să blochezi ecranul ai nevoie de un PIN de părinte:'), pinNou) : null,
        h('p', { class: 'f-mic' }, '💡 Pe telefon, pentru blocarea completă (fără butonul Acasă), poți porni și „Fixarea aplicației” (Android) sau „Acces ghidat” (iPhone).'),
        mesaj,
        h('button', { class: 'btn-mare', onclick: start }, '🌙 Pornește povestea')),
    );
  };
  async function start() {
    if (!alese.size) return mesaj.replaceChildren(h('p', { class: 'f-eroare' }, 'Alege cel puțin o poveste.'));
    if (blocheaza && !ctx.arePin()) {
      const pin = pinNou.value.trim();
      if (!/^\d{4}$/.test(pin)) return mesaj.replaceChildren(h('p', { class: 'f-eroare' }, 'Scrie un PIN de 4 cifre.'));
      try {
        await ctx.setPin(pin);
      } catch (e) {
        return mesaj.replaceChildren(h('p', { class: 'f-eroare' }, e.message));
      }
    }
    salveazaVocea(c, v);
    const s = { copil: c.id, povesti: [...alese], voce: v, blocat: blocheaza, i: 0, pagina: 0, la: Date.now() };
    scrieNoapte(s);
    if (blocheaza) await ctx.inchideZona();
    document.documentElement.requestFullscreen?.().catch(() => {});
    noapteEcran(ctx, s, true);
  }
  deseneaza();
}

/**
 * La ora de culcare, copilul își alege singur poveștile de noapte bună (cât îi mai rămân în seara asta, cel mult 3).
 * ctx: ca la noapteBunaParinte; ramase: câte mai poate asculta.
 */
export async function noapteBunaCopil(ctx, c, ramase) {
  pozaKooli = ctx?.kooliPoza || pozaKooli;
  const toate = await povestiNoapte(clasaDe(c));
  const max = Math.max(1, Math.min(3, ramase));
  const alese = new Set();
  let v = voceAleasa(c);
  const deseneaza = () => {
    const lista = h('div', { class: 'pov-raft' }, toate.map((p) => h('button', {
      class: `pov-carte noapte ${alese.has(p.id) ? 'aleasa' : ''}`,
      onclick: () => {
        if (alese.has(p.id)) alese.delete(p.id);
        else if (alese.size < max) alese.add(p.id);
        deseneaza();
      },
    }, iconCarte(p), h('b', {}, p.titlu), h('small', {}, `${p.minute} min`, alese.has(p.id) ? ` · ✔ ${[...alese].indexOf(p.id) + 1}` : ''))));
    ctx.pagina(
      h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: ctx.inapoi }, '←'), h('div', { class: 'nume' }, '🌙 Povești de noapte bună', h('small', {}, max === 1 ? 'Mai poți asculta o poveste în seara asta' : `Poți alege până la ${max} povești în seara asta`))),
      ctx.card(h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb mic', onclick: () => { alese.clear(); amesteca(toate).slice(0, max).forEach((p) => alese.add(p.id)); deseneaza(); } }, '🎲 Alege Kooli')), lista),
      ctx.card(h('p', { class: 'f-mic' }, 'Cine citește?'), alegeVoce(c, (k) => (v = k))),
      h('button', { class: 'btn-mare', disabled: !alese.size, onclick: () => {
        salveazaVocea(c, v);
        const st = { copil: c.id, povesti: [...alese], voce: v, blocat: false, i: 0, pagina: 0, la: Date.now() };
        noapteEcran(ctx, st, true);
      } }, alese.size ? '🌙 Pornește' : 'Alege o poveste'),
    );
  };
  deseneaza();
}

let blocajActiv = null;
/** Ecranul de noapte (peste tot, deasupra aplicației). porneste = avem o atingere a părintelui (sunetul poate porni). */
export async function noapteEcran(ctx, s, porneste = false) {
  pozaKooli = ctx?.kooliPoza || pozaKooli;
  const c = ctx.copii.find((x) => x.id === s.copil);
  const lista = (await Promise.all(s.povesti.map((id) => noapteDupaId(id).catch(() => null)))).filter(Boolean);
  if (!c || !lista.length) return scrieNoapte(null), ctx.inapoi();
  document.querySelector('.pov-noapte-strat')?.remove();
  const strat = h('div', { class: 'pov-noapte-strat' });
  const loc = h('div', { class: 'pov-noapte-loc' });
  const lacat = h('button', { class: 'pov-lacat', title: 'Ieșire (PIN părinte)', onclick: () => cerePinIesire() }, s.blocat ? '🔒' : '✕');
  strat.append(loc, lacat);
  document.body.append(strat);
  document.body.classList.add('pov-blocat');
  // butonul „Înapoi” al telefonului / browserului nu scoate copilul din poveste
  const prinde = () => history.pushState({ noapte: 1 }, '', location.href);
  const laInapoi = () => (stareNoapte()?.blocat ? prinde() : null);
  prinde();
  window.addEventListener('popstate', laInapoi);
  // ecranul rămâne aprins cât se citește
  let trezit = null;
  const tineAprins = async (da) => {
    try {
      if (da && !trezit) trezit = await navigator.wakeLock?.request('screen');
      if (!da && trezit) await trezit.release(), (trezit = null);
    } catch {}
  };
  let ecranCurent = null;
  blocajActiv = { iesi };
  function iesi() {
    ecranCurent?.opresteTot?.();
    tineAprins(false);
    window.removeEventListener('popstate', laInapoi);
    document.body.classList.remove('pov-blocat');
    strat.remove();
    scrieNoapte(null);
    blocajActiv = null;
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    ctx.dupaIesire?.();
  }
  function cerePinIesire() {
    if (!s.blocat) return iesi();
    let pin = '';
    const casute = h('div', { class: 'f-pin' });
    const eroare = h('div', { class: 'pov-pin-eroare' });
    const fereastra = h('div', { class: 'pov-fereastra' });
    const deseneaza = () => casute.replaceChildren(...[0, 1, 2, 3].map((i) => h('span', { class: i < pin.length ? 'plin' : '' }, i < pin.length ? '●' : '')));
    const apasa = async (k) => {
      if (k === '⌫') pin = pin.slice(0, -1);
      else if (pin.length < 4) pin += k;
      deseneaza();
      if (pin.length < 4) return;
      try {
        await ctx.api('/pin/verifica', { pin });
        ctx.zonaDeschisa?.();
        fereastra.remove();
        iesi();
      } catch (e) {
        pin = '';
        deseneaza();
        eroare.textContent = e.status === 429 ? e.message : 'PIN greșit.';
      }
    };
    deseneaza();
    fereastra.append(h('div', { class: 'pov-fereastra-in noapte' },
      h('b', {}, '🔒 PIN-ul părintelui'), casute, eroare,
      h('div', { class: 'f-taste' }, ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((k) => (k ? h('button', { type: 'button', onclick: () => apasa(k) }, k) : h('span')))),
      h('button', { class: 'f-btn alb', onclick: () => fereastra.remove() }, 'Rămâi în poveste')));
    strat.append(fereastra);
  }
  const salveaza = (i, pagina) => {
    s.i = i;
    s.pagina = pagina;
    scrieNoapte(s);
  };
  async function poveste(i, pagina = 0, cuSunet = true) {
    if (i >= lista.length) return noapteBuna();
    tineAprins(true);
    ecranCurent = citestePoveste(c, lista[i], ctx, {
      fel: 'noapte', blocat: true, voce: s.voce, startPagina: pagina, inOverlay: loc, porneste: cuSunet,
      laPagina: (p) => salveaza(i, p),
      dupa: async (voce) => {
        voce.elibereaza();
        salveaza(i + 1, 0);
        // o pauză liniștită între povești
        loc.replaceChildren(h('div', { class: 'pov-pauza' }, stele(), h('p', {}, '✨')));
        await asteapta(3500);
        if (blocajActiv) poveste(i + 1, 0, true);
      },
    });
  }
  async function noapteBuna() {
    salveaza(lista.length, 0);
    const voce = cititor(c, ctx);
    voce.viteza = 0.9;
    loc.replaceChildren(h('div', { class: 'pov-ecran noapte final', style: { '--f1': '#05091a', '--f2': '#0d1736' } }, stele(40),
      h('div', { class: 'pov-noapte-buna' }, h('div', { class: 'ic' }, '😴'), h('h2', {}, `Noapte bună, ${c.first_name}!`), h('p', {}, 'Închide ochii… stelele veghează.'))));
    await voce.spune(`Noapte bună, ${c.first_name}. Somn ușor.`, s.voce);
    voce.elibereaza();
    // ecranul se stinge încet; telefonul poate intra în repaus
    setTimeout(() => strat.classList.add('stins'), 6000);
    tineAprins(false);
  }
  if (s.i >= lista.length) return noapteBuna();
  if (porneste) return poveste(s.i, s.pagina, true);
  // reluare după o reîncărcare: sunetul pornește doar după o atingere
  loc.replaceChildren(h('div', { class: 'pov-ecran noapte', style: { '--f1': FUNDALURI.noapte[0], '--f2': FUNDALURI.noapte[1] } }, stele(),
    h('div', { class: 'pov-noapte-buna' }, h('div', { class: 'ic' }, pozaDragon(lista[s.i].id) ? h('img', { class: 'pov-ic-img mare', src: pozaDragon(lista[s.i].id), alt: '' }) : lista[s.i].icon), h('h2', {}, lista[s.i].titlu),
      h('button', { class: 'btn-mare', onclick: () => poveste(s.i, s.pagina, true) }, '▶ Continuă povestea'))));
}
