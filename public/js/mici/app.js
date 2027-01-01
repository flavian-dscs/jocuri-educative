// 🧸 Acasă 3–6 ani (/mici): nu încarcă nimic din aplicația de școală, doar ui.js, Kooli și public/js/mici/.
// Cum arată (docs/gradinita/C-acasa-3-6-ani.md):
// - pentru copil, imagini mari și vocea lui Kooli (doar propoziții înregistrate); 👂 repetă; 🔒 (3 s + PIN) → părintele;
// - ☀️ soarele coboară cât se folosesc minutele; la final, activitatea se termină și „Gata! La revedere!”;
// - ▶ drumul zilei (drum-date.mjs: 6 trasee de 4 pași, pe tema grupei dacă e legat) și cele 8 căsuțe de joacă
//   liberă (🎪 joaca.js, 7 jocuri; 🧱 atelier.js; 🧪 experimente/mici.mjs);
// - 🌉 „Azi la grădiniță” (azi-gradinita.mjs): de la grădiniță vin doar tema și ziua; 🌙 povestea de noapte (sunet);
// - 🌼 Poienița și 📒 Albumul (poienita.js): uneori, după o activitate, o surpriză; nimic nu se ofilește;
// - părintele: 📚 Împreună, 🧲 Fișa de frigider, 🎒 Gata pentru clasa pregătitoare (încărcate doar când se deschid).
// Fără bănuți, magazin, clasamente, chat sau reclame: oferta Premium o vede doar părintele, în setări.
import { h, alCui } from '../ui.js';
import * as Kooli from '../kooli.js';
import { arataEmotie } from '../emotii.js';
import { api } from './api.js';
import { SPUNE } from './date.mjs';
import { drumulZilei, ziRo, descrieDrum } from './drum-date.mjs';
import { spune, opreste, vorbitor, ton } from './voce.js';
import { joc } from './jocuri.js';
import { tineApasat } from './tine-apasat.mjs';
import { stat, carligPremium } from '../stat.js';
import { pazaProfil } from '../un-dispozitiv.mjs';

const app = document.getElementById('app');
let EU = null;
let COPIL = null;
let STARE = null;
let urechea = null; // ce repetă 👂 pe ecranul de acum
let laTimpGata = null; // ce face ecranul de acum când s-a terminat timpul zilei
let inActivitate = false;
let kooliMic = null;

const laFamilie = (ce = '') => location.assign(`/familie${ce}`);
const maiPoate = () => !STARE || STARE.ramas > 0;
// 🌙 povestea de noapte se arată doar seara (de la 18:00), ca o atingere dimineața să nu consume povestea săptămânii (testarea v139)
const deSeara = () => { const o = new Date().getHours(); return o >= 18 || o < 6; };
const salut = () => { const o = new Date().getHours(); return o < 11 ? SPUNE.dimineata : o < 18 ? SPUNE.ziua : SPUNE.seara; };

async function porneste() {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
  try {
    const devreme = window.EU_DEVREME ? await window.EU_DEVREME : null;
    window.EU_DEVREME = null;
    EU = devreme || (await api('/eu'));
  } catch {
    return faraInternet(porneste);
  }
  if (!EU?.parinte) return laFamilie();
  const q = new URLSearchParams(location.search);
  const mici = EU.copii.filter((c) => c.nivel === 'gradinita');
  // 🎒 a trecut la clasa pregătitoare (server/trecere-cp.js): intrarea lui de aici deschide aplicația școlarilor
  const mare = EU.copii.find((c) => String(c.id) === q.get('copil') && c.nivel !== 'gradinita');
  if (mare) return laFamilie(q.get('parinte') ? '?zona=1' : `?copil=${mare.id}`);
  COPIL = mici.find((c) => String(c.id) === q.get('copil')) || (mici.length === 1 ? mici[0] : null);
  if (!COPIL) return laFamilie();
  if (!EU.mici) return pagina(h('div', { class: 'm-card' }, h('div', { class: 'm-mare' }, '🧸'), h('p', {}, 'Varianta pentru cei mici nu este deschisă încă.'), h('button', { class: 'm-btn', type: 'button', onclick: () => laFamilie() }, '← Înapoi')));
  Kooli.configureaza({ api });
  Kooli.pentruCopil(COPIL);
  try {
    STARE = await api(`/copii/${COPIL.id}/mici`);
  } catch {
    return faraInternet(porneste);
  }
  if (q.get('parinte') === '1') return EU.zona ? setariParinte() : laFamilie('?zona=1');
  // 🔒 pe ecranul copilului, zona părintelui se închide: lacătul cere din nou PIN-ul (testarea v139: după „🧸 Deschideți
  // pentru …” sau în primele minute după intrare, copilul ajungea la setări și la abonamente fără PIN)
  if (EU.zona) { await api('/pin/inchide', {}).catch(() => {}); EU.zona = false; }
  setInterval(puls, 20000);
  pazesteProfilul();
  acasa(true);
}

// 📱 un profil de copil pe un singur dispozitiv o dată (../un-dispozitiv.mjs): cine deschide profilul îl ia; aici, dacă
// s-a deschis pe alt dispozitiv, apare un mesaj liniștit cu un buton care îl ia înapoi (nimeni nu rămâne blocat)
const paza = pazaProfil(api);
const pazesteProfilul = () => paza.porneste(COPIL.id, { laPreluat: profilPreluat });
function profilPreluat(prenume) {
  inActivitate = false;
  pagina(h('div', { class: 'm-card' },
    h('div', { class: 'm-mare' }, '📱'),
    h('p', {}, `Profilul ${alCui(prenume || COPIL.first_name, COPIL.gender)} s-a deschis pe alt dispozitiv.`),
    h('button', { class: 'm-btn mare', type: 'button', onclick: () => (pazesteProfilul(), acasa()) }, '▶ Continuă aici'),
    h('button', { class: 'm-link', type: 'button', onclick: () => laFamilie() }, '← Alt profil')));
}

function pagina(...copii) {
  opreste();
  urechea = null;
  laTimpGata = null;
  document.body.classList.remove('m-noapte', 'm-proiector');
  document.body.style.removeProperty('--m-intuneric');
  if (document.fullscreenElement) document.exitFullscreen?.()?.catch?.(() => {}); // 🖥️ „pe proiector” se termină cu ecranul
  app.replaceChildren(h('main', { class: 'm-pagina' }, ...copii));
}
const faraInternet = (reia) => pagina(h('div', { class: 'm-card' }, h('div', { class: 'm-mare' }, '📡'), h('button', { class: 'm-btn mare', type: 'button', 'aria-label': 'Încearcă din nou', onclick: reia }, '🔄')));

// ── timpul zilei (☀️)
async function puls() {
  if (!inActivitate || document.visibilityState !== 'visible' || !STARE) return;
  try {
    const r = await api(`/copii/${COPIL.id}/mici/timp`, { sec: 20 });
    const inainte = STARE.ramas;
    STARE.ramas = r.ramas;
    soare();
    if (inainte > 0 && r.ramas <= 0) timpGata();
  } catch { /* fără internet: încercăm la următorul puls */ }
}
let asteptare = null;
function timpGata() {
  // jocurile se opresc singure după întrebarea de acum (maiPoate); pictura și animalele mai au un pic, apoi apune soarele
  clearTimeout(asteptare);
  asteptare = setTimeout(() => (laTimpGata ? laTimpGata() : acasa()), 90000);
}
let soareEl = null;
function soare() {
  if (!soareEl?.isConnected || !STARE) return;
  const tot = STARE.minute * 60;
  const p = Math.max(0, Math.min(1, 1 - STARE.ramas / tot));
  soareEl.style.setProperty('--p', p.toFixed(3));
}
const cer = () => (soareEl = h('div', { class: 'm-cer', 'aria-hidden': 'true' }, h('span', { class: 'm-soare' }, '☀️')), soare(), soareEl);

// ── bara de sus și Kooli
function lacat() {
  const b = h('button', { class: 'm-lacat', type: 'button', 'aria-label': 'Pentru părinți: țineți apăsat' }, '🔒');
  tineApasat(b, 3000, () => (opreste(), laFamilie('?zona=1')));
  return b;
}
const btnUreche = () => h('button', { class: 'm-ureche', type: 'button', 'aria-label': 'Ascultă din nou', onclick: () => (ton('atinge'), urechea?.()) }, '👂');
function kooli(px) {
  const img = vorbitor(h('img', { class: 'm-kooli-img', src: Kooli.pozaKooli(COPIL), alt: 'Kooli', width: px, height: px, draggable: 'false' }));
  kooliMic = img;
  return img;
}
const bucurie = (mare = false) => kooliMic?.isConnected && arataEmotie(kooliMic, 'kooli', mare ? 'fericit' : 'bravo', { apoi: 1800, mare: false });

// ── acasă
const CASUTE = [
  ['povesti', '📖', 'Povești'],
  ['gandesc', '🧩', 'Gândesc'],
  ['numaram', '🔢', 'Numărăm'],
  ['animale', '🐾', 'Animale'],
  ['colorez', '🎨', 'Colorăm'],
  ['joaca', '🎪', 'Joacă'],
  ['atelier', '🧱', 'Construim'],
  ['cercetas', '🏕️', 'Cercetaș'], // 🏕️ siguranța în natură (cercetas/mici.mjs)
  ['experimente', '🧪', 'Experimente'], // 🧪 Experimentele lui Labo (experimente/mici.mjs)
  ['codare', '🚗', 'Codăm'], // de la 5 ani
];

function acasa(prima = false) {
  inActivitate = false;
  if (STARE.culcare) return seara();
  if (!maiPoate()) return gataPeAzi();
  // 🌼 s-a ivit ceva nou în poieniță (după activitatea de adineauri): copilul vede sosirea acum, ca o surpriză
  if (!prima && STARE.poienita?.noi > 0) return deschidePoienita();
  const drum = drumAzi();
  const noi = STARE.poienita?.noi > 0;
  pagina(
    h('header', { class: 'm-sus' }, lacat(), cer(), btnUreche()),
    h('div', { class: 'm-kooli m-kooli-rand' },
      h('button', { class: `m-poienita-btn ${noi ? 'nou' : ''}`, type: 'button', 'aria-label': 'Poienița lui Kooli', onclick: () => deschidePoienita() }, '🌼'),
      kooli(120), STARE.gata_cp ? h('button', { class: 'm-poienita-btn', type: 'button', 'aria-label': 'Gata de școală', onclick: () => gataCp('copil') }, '🎒') : h('span')),
    COPIL.ziua_azi ? ziuaMea() : null, // 🎂 de ziua lui (dacă părintele a pus-o): tort, baloane și „La mulți ani!”
    STARE.gradinita ? cardGradinita() : null,
    butonSezon(), // 🌸 sărbătoarea care vine (Mărțișorul, 1 Iunie…): sezon/mici.js, la nevoie
    h('button', { class: 'm-start', type: 'button', 'aria-label': 'Drumul zilei', onclick: () => pasDrum(drum.pas) },
      drum.tema ? h('span', { class: 'm-drum-tema', 'aria-hidden': 'true' }, drum.tema.emoji || '🌉') : null,
      h('span', { class: 'm-pietre' }, ...drum.pasi.map((d, i) => h('span', { class: `${i < drum.pas ? 'facut' : i === drum.pas ? 'acum' : ''} ${d.tema ? 'tema' : ''}` }, d.ic))),
      h('span', { class: 'm-play' }, drum.pas >= drum.pasi.length ? '🌟' : '▶')),
    casute(drum),
    STARE.noapte?.pornita && STARE.noapte.poate && deSeara() ? h('button', { class: 'm-luna', type: 'button', 'aria-label': 'Povestea de noapte', onclick: noapte }, '🌙') : null,
  );
  urechea = () => (COPIL.ziua_azi ? spune(SPUNE.laMultiAni, salut()) : spune(salut(), SPUNE.bineAiVenit));
  if (prima) {
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) {
      // browserul nu lasă sunetul înainte de prima atingere: Kooli salută la prima atingere
      document.addEventListener('pointerdown', () => setTimeout(() => !inActivitate && urechea?.(), 50), { once: true });
    } else urechea();
  }
}

/** 🎂 Ziua copilului: un tort mare (atins: „La mulți ani!”, vocea înregistrată) și baloane care urcă. Textul e pentru părinte. */
function ziuaMea() {
  const z = h('button', { class: 'm-ziua', type: 'button', 'aria-label': `La mulți ani, ${COPIL.first_name}!`, onclick: () => (ton('atinge'), spune(SPUNE.laMultiAni)) },
    h('span', { class: 'm-ziua-tort', 'aria-hidden': 'true' }, '🎂'),
    h('span', { class: 'm-ziua-text' }, `La mulți ani, ${COPIL.first_name}!`));
  for (let k = 0; k < 8; k++) z.append(h('span', { class: 'm-balon', 'aria-hidden': 'true', style: { left: `${5 + k * 12}%`, animationDelay: `${(k % 4) * 0.7}s` } }, '🎈'));
  return z;
}

// 🎈 joaca liberă (căsuțele), cum a ales părintele: oprită, mereu deschisă sau deschisă după ▶ drumul zilei.
// Încuiate, căsuțele se văd estompate, cu 🔒: o atingere arată (cu sunet și cu ▶ care sare) că întâi vine drumul zilei.
function casuteDeschise(drum = drumAzi()) {
  const mod = STARE.setari.joaca_mod || (STARE.setari.joaca_libera ? 'mereu' : 'oprita');
  return mod === 'mereu' || (mod === 'dupa_drum' && drum.pas >= drum.pasi.length);
}
function casute(drum) {
  const mod = STARE.setari.joaca_mod || (STARE.setari.joaca_libera ? 'mereu' : 'oprita');
  if (mod === 'oprita') return null;
  const deLa5 = (COPIL.varsta || STARE.varsta || 5) >= 5; // 🚗 codarea: de la 5 ani
  const lista = [...CASUTE.filter(([id]) => id !== 'codare' || deLa5), ...(EU?.desene ? [['desene', '📺', 'Desene cu Kooli']] : [])];
  if (casuteDeschise(drum)) return h('nav', { class: 'm-casute' }, ...lista.map(([id, ic, nume]) =>
    h('button', { class: `m-casuta c-${id}`, type: 'button', 'aria-label': nume, onclick: () => deschide(id) }, ic)));
  const arataDrumul = () => {
    ton('atinge');
    const start = document.querySelector('.m-start');
    start?.classList.remove('m-sari');
    void start?.offsetWidth; // ca animația să pornească din nou
    start?.classList.add('m-sari');
  };
  return h('nav', { class: 'm-casute m-casute-incuiate', 'aria-label': 'Căsuțele se deschid după drumul zilei' }, ...lista.map(([id, ic, nume]) =>
    h('button', { class: `m-casuta c-${id}`, type: 'button', 'aria-label': `${nume}: întâi drumul zilei`, onclick: arataDrumul }, ic, h('span', { class: 'm-lacat-mic', 'aria-hidden': 'true' }, '🔒'))));
}

/** 🌸 Locul butonului de sezon: rămâne gol în afara perioadei unui pachet (modulul se încarcă după ecran). */
function butonSezon() {
  const loc = h('div', { class: 'm-sezon-loc' });
  import('../sezon/mici.js').then((m) => m.butonSezon(loc, { activitate, ton, spune, maiPoate, gataPeAzi, acasa: () => acasa(), stat })).catch(() => {});
  return loc;
}

// ── 🌉 Azi la grădiniță
let aziGr = null; // { cheie, zi } ziua de azi, încărcată o dată
async function ziuaGradinitei() {
  const g = STARE.gradinita;
  const cheie = `${g.saptamana.id}:${g.zi}`;
  if (aziGr?.cheie === cheie) return aziGr.zi;
  const A = await import('./azi-gradinita.mjs');
  const sapt = await A.saptamanaDin(g.saptamana.id).catch(() => null);
  const zi = A.ziuaDeAzi(sapt || { id: g.saptamana.id, titlu: g.saptamana.titlu, emoji: g.saptamana.emoji, zile: [] }, g.zi);
  aziGr = { cheie, zi: { ...zi, titlu: g.saptamana.titlu, emoji: g.saptamana.emoji }, A };
  return aziGr.zi;
}
function cardGradinita() {
  const g = STARE.gradinita;
  const text = h('span', { class: 'm-azi-text' }, h('b', {}, 'Azi la grădiniță'), h('span', {}, `${g.saptamana.emoji} ${g.saptamana.titlu}`));
  const b = h('button', { class: 'm-azi-gr', type: 'button', 'aria-label': 'Azi la grădiniță', onclick: () => aziLaGradinita() },
    h('span', { class: 'm-azi-emo', 'aria-hidden': 'true' }, '🌉'), text);
  ziuaGradinitei().then((z) => { if (z.idee && b.isConnected) text.append(h('span', { class: 'm-mic' }, z.idee)); }).catch(() => {});
  return b;
}
async function aziLaGradinita() {
  ton('atinge');
  if (!maiPoate()) return gataPeAzi();
  stat('mici', 'azi_gradinita');
  const z = await ziuaGradinitei().catch(() => null);
  if (!z) return acasa();
  activitate((loc) => {
    const parti = [
      h('div', { class: 'm-azi-mare', 'aria-hidden': 'true' }, z.emoji, z.ziEmoji && !z.joc ? ` ${z.ziEmoji}` : ''), // desenul zilei ar spune răspunsul jocului
      h('p', { class: 'm-text-parinte' }, z.idee ? `Azi la grădiniță: ${z.titlu}. ${z.idee}` : `Săptămâna aceasta la grădiniță: ${z.titlu}.`),
    ];
    if (z.weekend) parti.push(h('p', { class: 'm-text-parinte' }, `Pentru weekend: ${z.weekend.titlu}. ${z.weekend.cum}`));
    if (z.joc) parti.push(...jocGradinita(z.joc, aziGr.A));
    if (casuteDeschise() && z.activitati.length) {
      parti.push(h('div', { class: 'm-azi-activitati' }, ...z.activitati.map((a) => h('button', {
        class: `m-joc-joaca c-${a.casuta}`, type: 'button', 'aria-label': a.eticheta,
        onclick: () => deschide(a.casuta, () => aziLaGradinita(), a.deschide ? { deschide: a.deschide } : {}),
      }, a.ic))));
    }
    loc.replaceChildren(h('div', { class: 'm-azi-ecran' }, ...parti));
    urechea = () => spune(aziGr.A.SPUNE_AZI.uite);
    urechea();
  });
}
/** Jocul zilei (același ca la „📚 Împreună”): părintele citește întrebarea, copilul atinge imaginea. */
function jocGradinita(q, A) {
  let incercari = 0;
  let gata = false;
  const butoane = q.variante.map((v, i) => h('button', { class: 'm-varianta', type: 'button', 'aria-label': v.nume, onclick: (e) => {
    if (gata) return;
    ton('atinge');
    if (i === q.corect) {
      gata = true;
      e.currentTarget.classList.add('bine');
      butoane.forEach((b, k) => k !== i && b.classList.add('stins'));
      ton('bine');
      bucurie(true);
      return spune(A.LAUDE_AZI[Math.floor(Math.random() * A.LAUDE_AZI.length)]);
    }
    incercari++;
    e.currentTarget.classList.add('nu');
    spune(A.SPUNE_AZI.maiIncearca);
    if (incercari >= 2) butoane[q.corect].classList.add('arata');
  } }, h('span', { class: 'm-emo' }, v.emoji)));
  return [h('p', { class: 'm-text-parinte' }, `Întrebați: ${q.intrebare}`), h('div', { class: `m-variante n${butoane.length}` }, ...butoane)];
}

/** Un ecran de activitate: bara (🏠, Kooli mic, 👂) și locul jocului. */
function activitate(construieste) {
  inActivitate = true;
  const loc = h('section', { class: 'm-loc' });
  pagina(
    h('header', { class: 'm-sus' },
      h('button', { class: 'm-acasa', type: 'button', 'aria-label': 'Acasă', onclick: () => acasa() }, '🏠'),
      cer(), kooli(64), btnUreche()),
    loc,
  );
  construieste(loc, {
    copil: COPIL.id, varsta: COPIL.varsta || STARE.varsta || 5, api, maiPoate, bucurie,
    urechea: (f) => (urechea = f), laTimpGata: (f) => (laTimpGata = f),
    // 🔍 Misiuni prin casă: cât timp copilul caută prin casă, minutele zilei nu curg (pulsul nu numără)
    pauzaMinute: (da) => (inActivitate = !da),
    facut,
  });
}

/** 🌼 O activitate terminată: intră în jurnalul zilei; uneori aduce ceva nou în poieniță (se vede la întoarcerea acasă). */
async function facut(fel, ce = '', titlu = '') {
  try {
    const r = await api(`/copii/${COPIL.id}/mici/facut`, { fel, ce: String(ce || ''), titlu: String(titlu || '') });
    if (r?.nou) STARE.poienita = { noi: (STARE.poienita?.noi || 0) + 1 };
  } catch { /* fără internet: activitatea nu se pierde pentru copil, doar nu intră în jurnal */ }
}

async function deschidePoienita() {
  ton('atinge');
  if (!maiPoate()) return gataPeAzi();
  stat('mici', 'poienita');
  STARE.poienita = { noi: 0 }; // sosirea se vede o dată (și fără internet nu se repetă la nesfârșit)
  const { poienitaEcran } = await import('./poienita.js');
  return activitate((loc, o) => poienitaEcran(loc, { ...o, poza: Kooli.pozaKooli(COPIL) }));
}

// ❓ prima dată într-un joc: prezentarea lui, cu poze mari (../tutorial.mjs, textele în ../tutoriale-date.mjs);
// Kooli o spune doar cu vocea înregistrată (dacă nu e încă înregistrată, se vede fără 🔊). O dată pe dispozitiv.
const introMic = (id) => import('../tutorial.mjs').then((T) => T.intro(`mici-${id}`)).catch(() => {});

async function deschide(id, laFinal = () => acasa(), extra = {}) {
  ton('atinge');
  if (!maiPoate()) return gataPeAzi();
  stat('mici', id); // 📊 ce căsuțe se folosesc (fără ce face copilul acolo)
  introMic(id);
  if (id === 'gandesc' || id === 'numaram') {
    return activitate((loc, o) => {
      const j = joc(loc, { ...o, fel: id, n: 5, laFinal });
      urechea = j.urechea;
    });
  }
  if (id === 'desene') {
    // 📺 Desene cu Kooli (🎭 Teatrul lui Kooli): pe tot ecranul, peste activitate (minutele zilei curg ca la orice activitate)
    const { deschideDesene } = await import('../teatru/ecran.js');
    return activitate((loc, o) => {
      const d = deschideDesene({ varsta: o.varsta, inapoi: () => acasa() });
      o.laTimpGata(() => { d.inchide(); acasa(); });
    });
  }
  if (id === 'animale') {
    const { animaleEcran } = await import('./animale.js');
    return activitate((loc, o) => animaleEcran(loc, { ...o, laFinal }));
  }
  if (id === 'povesti') {
    const { cartiEcran } = await import('./carti.js');
    return activitate((loc, o) => cartiEcran(loc, { ...o, laFinal }));
  }
  if (id === 'colorez') {
    const { colorezEcran } = await import('./colorez.js');
    return activitate((loc, o) => colorezEcran(loc, { ...o, laFinal }));
  }
  if (id === 'joaca') {
    const { joacaEcran } = await import('./joaca.js');
    return activitate((loc, o) => joacaEcran(loc, { ...o, ...extra, laFinal }));
  }
  if (id === 'atelier') {
    const { atelierEcran } = await import('./atelier.js');
    return activitate((loc, o) => atelierEcran(loc, { ...o, ...extra, laFinal }));
  }
  if (id === 'cercetas') {
    const { cercetasMici } = await import('../cercetas/mici.mjs');
    return activitate((loc, o) => cercetasMici(loc, { ...o, ton, laFinal }));
  }
  if (id === 'codare') {
    const { codareEcran } = await import('../codare/ecran.mjs');
    return activitate((loc) => codareEcran(loc, { copil: COPIL, api, mic: true, inapoi: () => acasa(), confetti: () => bucurie(true) }));
  }
  if (id === 'experimente') {
    const { experimenteMici } = await import('../experimente/mici.mjs');
    return activitate((loc, o) => experimenteMici(loc, { ...o, ton, laFinal }));
  }
}

// ── ▶ drumul zilei: 6 trasee, câte unul pe zi (drum-date.mjs)
// Traseul vine din ziua de azi (la fel pentru frați și pe orice dispozitiv) și, dacă e legat copilul, din tema grupei.
const drumulDeAzi = () => drumulZilei(ziRo(), STARE?.gradinita?.saptamana || null);
const cheieDrum = () => `mici:drum:${COPIL.id}:${ziRo()}`;
const drumAzi = () => {
  const d = drumulDeAzi();
  return { ...d, pas: Math.min(d.pasi.length, Number(localStorage.getItem(cheieDrum())) || 0) };
};
const gataPas = (pas) => { try { localStorage.setItem(cheieDrum(), String(pas + 1)); } catch { /* nimic */ } };

async function pasDrum(pas) {
  ton('atinge');
  if (!maiPoate()) return gataPeAzi();
  stat('mici', 'drum');
  const { pasi } = drumulDeAzi();
  if (pas >= pasi.length) pas = 0; // drumul de azi e gata: îl poate lua de la capăt
  const urm = () => (gataPas(pas), pas + 1 < pasi.length && maiPoate() ? pasDrum(pas + 1) : finalDrum(pasi.length));
  const p = pasi[pas];
  if (p.fel !== 'joaca') introMic(p.fel === 'atelier' ? 'atelier' : p.id); // jocurile din 🎪 își arată singure prezentarea
  if (p.id === 'povesti') {
    const { cartiEcran } = await import('./carti.js');
    return activitate((loc, o) => cartiEcran(loc, { ...o, una: true, laFinal: urm }));
  }
  if (p.id === 'gandesc' || p.id === 'numaram' || p.id === 'animale') {
    const fel = p.id === 'animale' ? 'animal' : p.id;
    return activitate((loc, o) => { urechea = joc(loc, { ...o, fel, n: 3, faraReluare: true, laFinal: urm }).urechea; });
  }
  if (p.fel === 'joaca') {
    const { joacaEcran } = await import('./joaca.js');
    return activitate((loc, o) => joacaEcran(loc, { ...o, deschide: p.deschide, inDrum: true, laFinal: urm }));
  }
  if (p.fel === 'atelier') {
    const { atelierEcran } = await import('./atelier.js');
    return activitate((loc, o) => atelierEcran(loc, { ...o, deschide: p.deschide, inDrum: true, laFinal: urm }));
  }
  const { colorezEcran } = await import('./colorez.js');
  return activitate((loc, o) => colorezEcran(loc, { ...o, laFinal: urm }));
}
function finalDrum(n) {
  gataPas(n - 1);
  inActivitate = false;
  pagina(h('div', { class: 'm-final' }, h('div', { class: 'm-mare stele' }, '🌟🌟🌟'), kooli(140),
    h('button', { class: 'm-btn mare verde', type: 'button', 'aria-label': 'Acasă', onclick: () => acasa() }, '🏠')));
  arataEmotie(kooliMic, 'kooli', 'fericit', { apoi: 2500, mare: true });
  spune(SPUNE.felicitari);
}

// ── finalul zilei și seara
function gataPeAzi() {
  inActivitate = false;
  clearTimeout(asteptare);
  const n = STARE.noapte;
  pagina(
    h('header', { class: 'm-sus' }, lacat(), h('span'), h('span')),
    h('div', { class: 'm-apus', 'aria-hidden': 'true' }, h('span', { class: 'm-soare apune' }, '☀️')),
    kooli(140),
    h('h1', { class: 'm-titlu-parinte' }, 'Gata pe azi!'),
    h('p', { class: 'm-nota-parinte' }, `Minutele de azi s-au terminat. Kooli ${COPIL.gender === 'F' ? 'o' : 'îl'} așteaptă mâine.`),
    n?.pornita && n.poate && deSeara() ? h('button', { class: 'm-luna', type: 'button', 'aria-label': 'Povestea de noapte', onclick: noapte }, '🌙') : null,
  );
  urechea = () => spune(SPUNE.gata, SPUNE.laRevedere);
  setTimeout(() => (kooliMic && arataEmotie(kooliMic, 'kooli', 'salut', { apoi: 2500, mare: true }), urechea()), 400);
}
/** 🌙 Ora de culcare (setată de părinte): rămâne doar povestea de noapte. */
function seara() {
  inActivitate = false;
  const n = STARE.noapte;
  pagina(
    h('header', { class: 'm-sus' }, lacat(), h('span'), h('span')),
    h('div', { class: 'm-luna-mare' }, '🌙'),
    kooli(120),
    n?.pornita && n.poate ? h('button', { class: 'm-luna mare', type: 'button', 'aria-label': 'Povestea de noapte', onclick: noapte }, '🌙▶') : null,
  );
  document.body.classList.add('m-noapte');
  urechea = () => spune(SPUNE.noapteBuna);
  setTimeout(urechea, 400);
}
async function noapte() {
  ton('atinge');
  stat('mici', 'noapte');
  inActivitate = false;
  const { noapteEcran } = await import('./noapte.js');
  pagina();
  const loc = app.querySelector('main');
  noapteEcran(loc, {
    copil: COPIL.id, varsta: COPIL.varsta || STARE.varsta || 5, ascultate: STARE.ascultate || [], api,
    // în planul gratuit, „se reia” înseamnă aceeași poveste în aceeași seară, nu una nouă (testarea v139)
    reia: !STARE.premium && STARE.noapte?.azi ? STARE.noapte.azi : null,
    laFinal: async () => {
      STARE = await api(`/copii/${COPIL.id}/mici`).catch(() => STARE);
      acasa();
    },
  });
}

// ── ⚙️ setările părintelui (după PIN, în zona părintelui)
// 📚 „Împreună”: conținutul de citit de părinte cu copilul (se încarcă doar când e deschis)
async function deschideImpreuna() {
  const { impreuna } = await import('./impreuna.js');
  impreuna({ copil: COPIL, inapoi: () => setariParinte(), arata: (el) => (pagina(el), document.body.classList.add('m-adult')) });
}

// 🧲 Fișa de frigider: rezumatul săptămânii, fișa de tipărit și întrebările de la masă
async function deschideFrigider() {
  const { frigider } = await import('./frigider.js');
  frigider({ copil: COPIL, api, inapoi: () => setariParinte(), arata: (el) => (pagina(el), document.body.classList.add('m-adult')) });
}
// 🎒 Gata pentru clasa pregătitoare (gata-cp.js): pagina părintelui și abțibildurile copilului
const gataCp = (f) => (f === 'copil' && !maiPoate() ? gataPeAzi()
  : import('./gata-cp.js').then((m) => m[f]({ COPIL, api, pagina, activitate, deschide, spune, ton, casuteDeschise, setariParinte })));

/**
 * 🌉 Azi la grădiniță: părintele lipește linkul paginii copilului de la grădiniță, vede al cui e și bifează acordul.
 * De la grădiniță vin doar tema săptămânii și ziua; legătura se desface oricând.
 */
function sectiuneGradinita(nume) {
  const loc = h('section', { class: 'm-set' }, h('h2', {}, '🌉 Azi la grădiniță'));
  const corp = h('div');
  loc.append(corp);
  const eroare = (e) => corp.append(h('div', { class: 'm-eroare' }, e.message));
  const u = `/copii/${COPIL.id}/mici/gradinita`;
  const explic = () => h('p', { class: 'm-mic' }, 'Spre acasă vine doar tema săptămânii de la grupă și ziua (luni–vineri). Nimic despre prezență, rapoarte, plăți sau alți copii, iar grădinița nu vede nimic din ce face copilul acasă.');
  const arata = async () => {
    let legat = null;
    try { legat = (await api(u)).legat; } catch (e) { return eroare(e); }
    if (legat) {
      corp.replaceChildren(
        h('p', {}, `Legat de ${legat.grupa || 'grupa'}, ${legat.gradinita} (${legat.prenume}). Pe ecranul copilului apare „Azi la grădiniță”: tema de azi a grupei, cu 1–2 jocuri pe aceeași temă.`),
        explic(),
        h('button', { class: 'm-btn', type: 'button', onclick: async () => {
          try { await api(u, null, 'DELETE'); STARE = await api(`/copii/${COPIL.id}/mici`); aziGr = null; arata(); } catch (e) { eroare(e); }
        } }, '✂️ Desfaceți legătura'));
      return;
    }
    const link = h('input', { type: 'url', placeholder: 'https://…/gradinita/p/…', 'aria-label': 'Linkul paginii de la grădiniță', class: 'm-camp' });
    const verifica = h('button', { class: 'm-btn', type: 'button' }, '🔎 Verificați linkul');
    const rezultat = h('div');
    verifica.onclick = async () => {
      rezultat.replaceChildren();
      try {
        const { copil } = await api(u, { link: link.value, doar_verifica: true });
        const acord = h('input', { type: 'checkbox' });
        const leaga = h('button', { class: 'm-btn verde', type: 'button', disabled: true }, '🌉 Legați');
        acord.onchange = () => { leaga.disabled = !acord.checked; };
        leaga.onclick = async () => {
          try {
            await api(u, { link: link.value, acord: acord.checked });
            STARE = await api(`/copii/${COPIL.id}/mici`);
            aziGr = null;
            arata();
          } catch (e) { rezultat.append(h('div', { class: 'm-eroare' }, e.message)); }
        };
        rezultat.replaceChildren(
          h('p', {}, `Am găsit: ${copil.prenume}, ${copil.grupa || 'fără grupă'}, ${copil.gradinita}.`),
          // ⚠️ prenume diferit: întâi o întrebare, ca la legarea de școală (testarea v139)
          String(copil.prenume || '').normalize('NFD').replace(/\p{M}/gu, '').trim().toLowerCase() !== String(COPIL.first_name || '').normalize('NFD').replace(/\p{M}/gu, '').trim().toLowerCase()
            ? h('p', { class: 'm-eroare' }, `⚠️ În aplicație copilul se numește ${COPIL.first_name}. E același copil? Dacă nu, nu legați.`) : null,
          h('label', { class: 'm-comutator' }, acord, h('span', {}, `Sunt de acord ca aplicația de acasă să primească de la grădiniță tema zilei, pentru ${nume}.`)),
          leaga);
      } catch (e) { rezultat.replaceChildren(h('div', { class: 'm-eroare' }, e.message)); }
    };
    corp.replaceChildren(
      h('p', {}, `Dacă ${nume} merge la o grădiniță care folosește sKOOLplay, puteți vedea acasă aceeași temă ca la grupă. Lipiți aici linkul paginii copilului de la grădiniță (cel primit de la educatoare).`),
      link, verifica, rezultat, explic());
  };
  arata();
  return loc;
}

const LUNI_AN = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const ziText = (ll) => (ll ? `${Number(ll.slice(3))} ${LUNI_AN[Number(ll.slice(0, 2)) - 1]}` : '');
const actualizeaza = (copil) => { Object.assign(COPIL, copil); const i = EU.copii.findIndex((c) => c.id === copil.id); if (i >= 0) EU.copii[i] = COPIL; };
/** 🌱 De la 1 septembrie, o dată pe an (până răspunde părintele): „A trecut … la grupa următoare? Are acum … ani?”.
 *  Doar cu „Da”, niciodată singur; „Nu acum” = nu mai întrebăm anul acesta (vârsta se schimbă oricând mai jos). */
function crestereMici() {
  const q = COPIL.crestere;
  if (!q || q.fel !== 'varsta') return null;
  const raspunde = async (raspuns) => {
    try {
      const r = await api(`/copii/${COPIL.id}/crestere`, { raspuns });
      actualizeaza(r.copil);
      STARE = await api(`/copii/${COPIL.id}/mici`);
      setariParinte(h('div', { class: 'm-ok' }, raspuns === 'da' ? `🎉 Gata: ${COPIL.first_name} are ${COPIL.varsta} ani; jocurile se potrivesc noii vârste.` : 'Bine, nu mai întrebăm anul acesta. Vârsta se poate schimba oricând, mai jos.'));
    } catch (e) {
      setariParinte(h('div', { class: 'm-eroare' }, e.message));
    }
  };
  return h('section', { class: 'm-set m-crestere' },
    h('h2', {}, `🧸 A trecut ${COPIL.first_name} la grupa următoare? Are acum ${q.nou} ani?`),
    h('p', {}, `A început un an nou de grădiniță. Cu „Da”, jocurile se potrivesc vârstei de ${q.nou} ani.${q.nou === 6 ? ' La 6 ani, pe 15 septembrie, trece la clasa pregătitoare, cu tot ce are.' : ''} Nu schimbăm nimic fără dumneavoastră; cu „Nu acum” nu mai întrebăm anul acesta.`),
    h('div', { class: 'm-alegeri' },
      h('button', { class: 'm-btn', type: 'button', onclick: () => raspunde('da') }, `✅ Da, are ${q.nou} ani`),
      h('button', { class: 'm-alege', type: 'button', onclick: () => raspunde('nu') }, 'Nu acum')));
}
// 🎒 la 6 ani: clasa pregătitoare acum / încă un an aici (../trecere-cp.mjs, încărcat doar atunci)
function cpMici() {
  if (!COPIL.cp) return null;
  const loc = h('div', {});
  import('../trecere-cp.mjs').then((T) => loc.replaceChildren(T.cardTrecere(COPIL, { api, stil: 'm', mereu: true, gata: (c, t) => (c.nivel ? (actualizeaza(c), setariParinte(h('div', { class: 'm-ok' }, t))) : laFamilie('?zona=1')) }) || '')).catch(() => {});
  return loc;
}
/** ✏️ Prenumele (corectat dacă a fost scris greșit), fată/băiat și 🎂 ziua de naștere, opțională, fără an. */
function profilMici() {
  const c = COPIL;
  if (!c.din_familie) return null;
  const [ll, zz] = c.zi_nastere ? c.zi_nastere.split('-').map(Number) : [0, 0];
  const mesaj = h('div', {});
  const zi = h('select', { name: 'zi', 'aria-label': 'Ziua' }, h('option', { value: '' }, 'ziua'), Array.from({ length: 31 }, (_, i) => h('option', { value: i + 1, selected: i + 1 === zz }, i + 1)));
  const luna = h('select', { name: 'luna', 'aria-label': 'Luna' }, h('option', { value: '' }, 'luna'), LUNI_AN.map((n, i) => h('option', { value: i + 1, selected: i + 1 === ll }, n)));
  const f = h('form', { class: 'm-profil' },
    h('label', {}, 'Prenumele', h('input', { name: 'first_name', required: true, maxLength: 40, autocomplete: 'off', value: c.first_name })),
    h('div', { class: 'm-alegeri' },
      h('label', { class: 'm-comutator' }, h('input', { type: 'radio', name: 'gender', value: 'F', checked: c.gender === 'F' }), h('span', {}, '👧 Fată')),
      h('label', { class: 'm-comutator' }, h('input', { type: 'radio', name: 'gender', value: 'M', checked: c.gender === 'M' }), h('span', {}, '👦 Băiat'))),
    h('p', {}, h('b', {}, '🎂 Ziua de naștere (opțional): '), `doar ziua și luna, fără an. O cerem ca să-i facem o bucurie de ziua ${c.gender === 'F' ? 'ei' : 'lui'}: în ziua aceea, ${c.first_name} vede un tort și baloane, iar Kooli îi spune „La mulți ani!”.`),
    h('div', { class: 'm-alegeri' }, zi, luna, h('button', { class: 'm-alege', type: 'button', onclick: () => ((zi.value = ''), (luna.value = '')) }, 'Fără zi de naștere')),
    mesaj,
    h('button', { class: 'm-btn', type: 'submit' }, '💾 Salvează'));
  f.onsubmit = async (ev) => {
    ev.preventDefault();
    if (!zi.value !== !luna.value) return mesaj.replaceChildren(h('div', { class: 'm-eroare' }, 'La ziua de naștere alegeți și ziua, și luna (sau „Fără zi de naștere”).'));
    const v = Object.fromEntries(new FormData(f));
    try {
      const r = await api(`/copii/${c.id}`, { first_name: v.first_name, gender: v.gender, zi_nastere: zi.value && luna.value ? `${luna.value}-${zi.value}` : '' }, 'PUT');
      actualizeaza(r.copil);
      setariParinte(h('div', { class: 'm-ok' }, `Salvat ✓ ${COPIL.first_name}${COPIL.zi_nastere ? ` · 🎂 ${ziText(COPIL.zi_nastere)}` : ''}`));
    } catch (e) {
      mesaj.replaceChildren(h('div', { class: 'm-eroare' }, e.message));
    }
  };
  return h('section', { class: 'm-set' }, h('h2', {}, `✏️ Prenumele și ziua de naștere`), f);
}

async function setariParinte(mesaj = null) {
  document.body.classList.add('m-adult');
  let culcare = null; // ora de culcare: aceeași setare ca la școlari (server/setari-copil.js)
  try {
    culcare = await api(`/copii/${COPIL.id}/setari`);
  } catch { /* fără ea, restul setărilor merg */ }
  const salveazaOra = async (b) => {
    try {
      await api(`/copii/${COPIL.id}/setari`, b, 'PUT');
      STARE = await api(`/copii/${COPIL.id}/mici`);
      setariParinte(h('div', { class: 'm-ok' }, 'Salvat ✓'));
    } catch (e) {
      setariParinte(h('div', { class: 'm-eroare' }, e.message));
    }
  };
  const ora = (t) => t.replace(/^0/, '');
  const s = STARE;
  const nume = COPIL.first_name;
  if (!s.premium && !mesaj) carligPremium('mici_setari'); // 📊 cardul Premium văzut de părinte
  const salveaza = async (b) => {
    try {
      STARE = await api(`/copii/${COPIL.id}/mici/setari`, b, 'PUT');
      if ('varsta' in b) COPIL.varsta = Number(b.varsta);
      setariParinte(h('div', { class: 'm-ok' }, 'Salvat ✓'));
    } catch (e) {
      setariParinte(h('div', { class: 'm-eroare' }, e.message));
    }
  };
  const alegere = (valori, actual, f, eticheta, blocat = () => false) => h('div', { class: 'm-alegeri' }, ...valori.map((v) =>
    h('button', { class: `m-alege ${v === actual ? 'ales' : ''} ${blocat(v) ? 'blocat' : ''}`, type: 'button', disabled: blocat(v), onclick: () => f(v) }, eticheta(v))));
  const comutator = (camp, val, text) => h('label', { class: 'm-comutator' },
    h('input', { type: 'checkbox', checked: val, onchange: (e) => salveaza({ [camp]: e.target.checked }) }), h('span', {}, text));
  const minUsate = Math.max(0, Math.round((s.minute * 60 - s.ramas) / 60));
  const n = s.noapte;
  const textNoapte = !n.pornita ? 'Povestea de noapte este oprită.'
    : s.premium ? `Cu Premium, ${nume} poate asculta o poveste de noapte în fiecare seară.`
      : n.poate ? `Povestea de noapte a acestei săptămâni este încă disponibilă (în planul gratuit: una pe săptămână).`
        : 'Povestea de noapte a acestei săptămâni a fost ascultată. Următoarea, de luni.';
  pagina(h('div', { class: 'm-setari' },
    h('div', { class: 'm-rand-sus' },
      h('button', { class: 'm-link', type: 'button', onclick: () => laFamilie('?zona=1') }, '← Înapoi la familie'),
      h('button', { class: 'm-btn', type: 'button', onclick: () => location.assign(`/mici?copil=${COPIL.id}`) }, `🧸 Deschideți pentru ${nume}`)),
    h('h1', {}, `Setările pentru ${nume}`),
    mesaj,
    crestereMici(),
    cpMici(),
    profilMici(),
    h('section', { class: 'm-set' },
      h('h2', {}, `📚 Împreună cu ${nume}`),
      h('p', {}, 'Ideea zilei pe săptămâni, povești de citit cu voce tare, rutinele, emoțiile și siguranța. Le citiți dumneavoastră, copilul ascultă și arată răspunsul.'),
      h('button', { class: 'm-btn', type: 'button', onclick: () => deschideImpreuna() }, '📚 Deschideți')),
    sectiuneGradinita(nume),
    h('section', { class: 'm-set' },
      h('h2', {}, '🧲 Fișa de frigider'),
      h('p', {}, `Din fiecare vineri: ce a făcut ${nume} în săptămâna aceasta, o fișă de tipărit legată de tema săptămânii și 3 întrebări de pus la masă.`),
      h('button', { class: 'm-btn', type: 'button', onclick: () => deschideFrigider() }, '🧲 Deschideți fișa')),
    (COPIL.varsta || s.varsta) >= 5 ? h('section', { class: 'm-set' },
      h('h2', {}, '🎒 Gata pentru clasa pregătitoare'),
      h('p', {}, `8 săptămâni, câte o activitate scurtă pe zi, și lista „Ce știe deja ${nume}”, fără note.`),
      h('button', { class: 'm-btn', type: 'button', onclick: () => gataCp('parinte') }, '🎒 Deschideți drumul')) : null,
    h('section', { class: 'm-set' },
      h('h2', {}, 'Vârsta'),
      h('p', {}, 'Jocurile se potrivesc vârstei: câte imagini sunt de ales, până la cât se numără, ce întrebări apar.'),
      alegere([3, 4, 5, 6], COPIL.varsta || s.varsta, (v) => salveaza({ varsta: v }), (v) => `${v} ani`)),
    h('section', { class: 'm-set' },
      h('h2', {}, 'Minute pe zi'),
      h('p', {}, `Astăzi: ${minUsate} din ${s.minute} minute folosite. La cei mici timpul este mereu limitat: o sesiune scurtă, care se încheie liniștit, îi face bine. Când se termină minutele, activitatea începută se încheie, apoi Kooli își ia la revedere.`),
      alegere([5, 10, 15, 20], s.minute, (v) => salveaza({ minute: v }), (v) => (s.minute_voie.includes(v) ? `${v} min` : `${v} min ⭐`), (v) => !s.minute_voie.includes(v)),
      s.premium ? null : h('p', { class: 'm-mic' }, '20 de minute pe zi sunt în Premium.')),
    h('section', { class: 'm-set' },
      h('h2', {}, 'Joaca liberă'),
      h('p', {}, `Căsuțele pe care ${nume} le alege singur${COPIL.gender === 'F' ? 'ă' : ''}: Povești, Gândesc, Numărăm, Animale, Colorăm, Joacă (puzzle, umbre, perechi, orchestra, jocuri de mișcare și misiuni prin casă), Construim (atelierul cu piese) și Experimente.`),
      alegere(['mereu', 'dupa_drum', 'oprita'], s.setari.joaca_mod || (s.setari.joaca_libera ? 'mereu' : 'oprita'), (v) => salveaza({ joaca_mod: v }),
        (v) => ({ mereu: 'Mereu deschise', dupa_drum: 'După drumul zilei', oprita: 'Oprite' })[v]),
      s.setari.joaca_mod === 'dupa_drum'
        ? h('p', { class: 'm-mic' }, `Căsuțele stau încuiate (🔒) până când ${nume} termină ▶ drumul zilei; apoi rămân deschise toată ziua. Minutele pe zi rămân aceleași.`)
        : null,
      h('p', { class: 'm-mic' }, 'Dacă le opriți, rămâne doar ▶ drumul zilei: 4 pași, alt traseu în fiecare zi (6 trasee care se rotesc), mereu cu o poveste, un joc din 🎪 Joacă și o construcție din 🧱 Construim. Dacă ați legat copilul de grădiniță, drumul ia jocurile temei săptămânii.'),
      h('p', { class: 'm-mic m-drum-azi' }, `Drumul de azi: ${descrieDrum(drumulDeAzi())}.`)),
    h('section', { class: 'm-set' },
      h('h2', {}, '🌙 Povestea de noapte'),
      comutator('noapte', s.setari.noapte, 'Povestea de noapte este pornită.'),
      h('p', {}, textNoapte),
      h('p', { class: 'm-mic' }, 'Povestea de noapte nu intră în minutele zilei: are doar sunet, iar ecranul se întunecă încet.')),
    culcare ? h('section', { class: 'm-set' },
      h('h2', {}, '🌙 Ora de culcare'),
      h('p', {}, `De la ora aleasă și până dimineață, jocurile ${alCui(nume, COPIL.gender)} se închid: rămâne doar povestea de noapte, apoi Kooli spune „Noapte bună!”.`),
      alegere([null, ...culcare.culcare_opt], culcare.alese.culcare ?? null, (v) => salveazaOra({ culcare: v }), (v) => (v ? `de la ${ora(v)}` : 'Oprită')),
      culcare.alese.culcare ? h('div', {}, h('p', {}, 'Se redeschide dimineața la:'),
        alegere(culcare.trezire_opt, culcare.alese.trezire, (v) => salveazaOra({ trezire: v }), ora)) : null) : null,
    s.premium ? h('section', { class: 'm-set premium' }, h('h2', {}, `⭐ Premium este activ pentru ${nume}`), h('p', {}, 'Mulțumim! Aveți până la 20 de minute pe zi și povestea de noapte în fiecare seară.'))
      : h('section', { class: 'm-set premium' },
        h('h2', {}, '⭐ Ce aduce Premium pentru cei mici'),
        h('ul', {},
          h('li', {}, '20 de minute pe zi (în loc de 15)'),
          h('li', {}, 'o poveste de noapte în fiecare seară (în loc de una pe săptămână)'),),
        h('p', { class: 'm-mic' }, `Premium se alege pe copil, în zona părintelui, la „⭐ Planul dumneavoastră”: bifați copiii pentru care îl vreți (și pe ${nume}).`),
        h('p', { class: 'm-mic' }, 'Copilul nu vede niciodată oferte: doar dumneavoastră, aici.'),
        h('button', { class: 'm-btn', type: 'button', onclick: () => (carligPremium('mici_setari', 'apasat'), laFamilie('?zona=1')) }, '⭐ Vedeți abonamentele')),
  ));
}

porneste();
