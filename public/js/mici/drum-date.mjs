// ▶ Drumul zilei (Acasă 3–6 ani): 6 trasee care se rotesc, câte unul pe zi (M4, docs/analiza-piata/continut-jocuri-2027.md).
// Fiecare traseu are 4 pași: o poveste, cel puțin un joc din 🎪 Joacă și o construcție din 🧱 Construim, plus încă un pas
// (pictura, animalele, un joc de gândit sau de numărat, încă un joc din 🎪).
// Traseul se alege după zi, la fel pentru toți copiii și pe toate dispozitivele (frații și telefoanele văd același drum),
// fără nimic aleatoriu. Dacă părintele a legat copilul de grupa lui de la grădiniță (🌉 Azi la grădiniță), activitățile
// temei săptămânii (azi-gradinita.mjs, PE_TEMA) iau locul pașilor de același fel, ca drumul să fie pe tema grupei.
// Fără serii de zile: o zi lipsă nu schimbă nimic, iar drumul de azi se poate lua oricând de la capăt.
import { ACTIVITATI, PE_TEMA } from './azi-gradinita.mjs';

/**
 * Pașii posibili, cu aceleași chei ca activitățile din „Azi la grădiniță”.
 * fel: 'carte' (povestea), 'joaca' (un joc din 🎪), 'atelier' (🧱), 'altul' (gândesc, numărăm, animalele, pictura).
 * La 'animale', în drum se joacă „Ce animal este?” (3 întrebări), ca până acum.
 */
export const PASI = {
  povesti: { fel: 'carte', ic: '📖', eticheta: 'O poveste' },
  gandesc: { fel: 'altul', ic: '🧩', eticheta: 'Gândesc' },
  numaram: { fel: 'altul', ic: '🔢', eticheta: 'Numărăm' },
  animale: { fel: 'altul', ic: '🐾', eticheta: 'Ce animal este?' },
  colorez: { fel: 'altul', ic: '🎨', eticheta: 'O pictură' },
  construiesc: { fel: 'atelier', ic: '🧱', eticheta: 'Construiesc liber' },
  faCaMine: { fel: 'atelier', ic: '👀', eticheta: 'Fă ca mine' },
  puzzle: { fel: 'joaca', ic: '🧩', eticheta: 'Puzzle-ul care sună' },
  umbra: { fel: 'joaca', ic: '🌑', eticheta: 'Umbra cui e?' },
  perechi: { fel: 'joaca', ic: '🃏', eticheta: 'Perechi cu sunet' },
  orchestra: { fel: 'joaca', ic: '🥁', eticheta: 'Orchestra: un cântec de urmat' },
  miscare: { fel: 'joaca', ic: '🐸', eticheta: 'Mișcă-te ca…' },
  statui: { fel: 'joaca', ic: '🗿', eticheta: 'Statuile' },
  misiuni: { fel: 'joaca', ic: '🔍', eticheta: 'Misiuni prin casă' },
};

/** Cele 6 trasee, în ordinea rotației. Primul pas e mereu povestea. */
export const TRASEE = [
  ['povesti', 'puzzle', 'miscare', 'faCaMine'],
  ['povesti', 'perechi', 'construiesc', 'colorez'],
  ['povesti', 'umbra', 'animale', 'faCaMine'],
  ['povesti', 'orchestra', 'statui', 'construiesc'],
  ['povesti', 'misiuni', 'gandesc', 'faCaMine'],
  ['povesti', 'construiesc', 'puzzle', 'numaram'],
];

const ZI = /^(\d{4})-(\d{2})-(\d{2})$/;
/** Al câtelea traseu e în ziua dată (AAAA-LL-ZZ, ora României): zilele trecute de la 1 ianuarie 2026, modulo 6. */
export function indexTraseu(zi) {
  const m = ZI.exec(String(zi || ''));
  if (!m) return 0;
  const zile = Math.round((Date.UTC(+m[1], +m[2] - 1, +m[3]) - Date.UTC(2026, 0, 1)) / 86400000);
  return ((zile % TRASEE.length) + TRASEE.length) % TRASEE.length;
}

/** Ziua de azi în România (AAAA-LL-ZZ), din ceasul dispozitivului: aceeași pe toate dispozitivele, oriunde ar fi. */
export const ziRo = (d = new Date()) => d.toLocaleDateString('sv-SE', { timeZone: 'Europe/Bucharest' });

const pas = (id, tema = false) => ({ id, ...PASI[id], ...(ACTIVITATI[id]?.deschide ? { deschide: ACTIVITATI[id].deschide } : {}), tema });

/**
 * Drumul zilei: { index, pasi: [{ id, fel, ic, eticheta, deschide?, tema }], tema: { id, emoji, titlu } | null }.
 * tema: tema săptămânii de la grupă ({ id, emoji, titlu }), dacă e legat copilul. Activitățile ei (PE_TEMA) iau, pe rând,
 * locul unui pas de același fel (un joc din 🎪 în locul altui joc din 🎪, o construcție în locul altei construcții, un pas
 * „altul” în locul altuia; dacă nu are loc, în locul celui de-al doilea joc din 🎪); povestea rămâne prima.
 * Dacă activitatea e deja pe drum, pasul ei doar se marchează „pe temă”.
 * Drumul păstrează mereu povestea, un joc din 🎪 și o construcție din 🧱, fără pași repetați.
 */
export function drumulZilei(zi, tema = null) {
  const index = indexTraseu(zi);
  const pasi = TRASEE[index].map((id) => pas(id));
  const activitati = tema?.id ? PE_TEMA[tema.id] || [] : [];
  for (const k of activitati) {
    if (!PASI[k]) continue;
    const deja = pasi.find((p) => p.id === k);
    if (deja) { deja.tema = true; continue; }
    const fel = PASI[k].fel;
    if (fel === 'carte') { pasi[0].tema = true; continue; }
    let j = pasi.findIndex((p, i) => i > 0 && !p.tema && p.fel === fel);
    // un pas „altul” al temei (pictura, numărăm…) pe un drum fără loc pentru el: ia locul celui de-al doilea joc din 🎪
    if (j < 0 && fel === 'altul' && pasi.filter((p) => p.fel === 'joaca').length >= 2) {
      for (let i = pasi.length - 1; i > 0 && j < 0; i--) if (pasi[i].fel === 'joaca' && !pasi[i].tema) j = i;
    }
    if (j > 0) pasi[j] = pas(k, true);
  }
  return { index, pasi, tema: tema?.id && activitati.length ? { id: tema.id, emoji: tema.emoji || '', titlu: tema.titlu || '' } : null };
}

/** Pentru părinte (setări): drumul de azi, în cuvinte. */
export const descrieDrum = (d) => d.pasi.map((p) => `${p.ic} ${p.eticheta}`).join(', ') + (d.tema ? `, pe tema grupei: ${d.tema.emoji} ${d.tema.titlu}`.replace(/\s+/g, ' ') : '');
