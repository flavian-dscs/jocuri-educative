// ♟️ Generează problemele zilei pentru Școala de șah: public/js/sah-probleme.mjs
//
//     node scripts/sah-probleme.mjs
//
// Fiecare problemă e verificată cu regulile aplicației (public/js/sah-reguli.mjs) și are O SINGURĂ rezolvare:
//  1. Ia fără să pierzi   (sigur)  o piesă albă, fără regi; o singură luare sigură, cel puțin o capcană
//  2. Vânătoarea de piese (sigur)  cu regi și mai multe piese; o singură luare sigură, cel puțin o capcană
//  3. Șah!                (sah / scapa) singurul șah care nu e mat / singura mutare care scapă de șah
//  4. Mat într-o mutare   (mat)    regele alb + regina sau turnul (+ un pion); un singur mat
//  5. Matul ascuns        (mat)    mai multe piese, mai multe șahuri posibile, un singur mat
// Centurile 6–8 (public/js/sah-tactici.mjs verifică fiecare problemă: poziția e corectă, rezolvarea e unică):
//  6. Tactici             (furculita / tintuire / frigare / sigur) atacul dublu, țintuirea, frigarea, piesa neapărată
//  7. Mat în 2            (mat2)   o singură primă mutare bună, iar după orice apărare urmează mat
//  8. Finaluri            (mat2 / prinde / alearga) regele cu regina sau cu turnul contra regelui (mat în 2, toate
//                         cheile merg), regula pătratului: prinde pionul cu regele, fugi cu pionul
// Același „seed” dă mereu aceleași probleme (nivelurile noi vin după cele vechi, deci 1–5 rămân la fel).
import { writeFileSync } from 'node:fs';
import * as R from '../public/js/sah-reguli.mjs';
import * as T from '../public/js/sah-tactici.mjs';

const CATE = 90; // pe nivel: cu 3 pe zi, se repetă abia după o lună
const CATE_NOI = 250; // pe nivelurile 6–8: cu 3 pe zi, aproape 3 luni fără să se repete

// mulberry32: numere „la întâmplare”, dar mereu aceleași pentru același început
let seed = 20261220;
const rnd = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const alege = (xs) => xs[Math.floor(rnd() * xs.length)];
const gol = () => R.din('8/8/8/8/8/8/8/8');

/** Pune piesele pe căsuțe libere (pionii nu pe primul sau ultimul rând; `unde` filtrează căsuțele). */
function aseaza(poz, piese, unde = () => true) {
  for (const p of piese) {
    for (let k = 0; k < 200; k++) {
      const i = Math.floor(rnd() * 64);
      const y = Math.floor(i / 8);
      if (poz.b[i] || !unde(i, p)) continue;
      if (R.tip(p) === 'P' && (y === 0 || y === 7)) continue;
      if (p === 'P' && y === 6) continue; // fără transformări în probleme
      poz.b[i] = p;
      break;
    }
  }
  return piese.every((p) => poz.b.filter((x) => x === p).length >= piese.filter((x) => x === p).length);
}

/** Poziția e cuminte: regii nu se ating, negrul nu e în șah (mută albul), albul are mutări. */
function cuminte(poz, { albInSah = false } = {}) {
  const k = R.rege(poz, 'w');
  const kk = R.rege(poz, 'b');
  if (k >= 0 && kk >= 0 && Math.abs((k % 8) - (kk % 8)) <= 1 && Math.abs(Math.floor(k / 8) - Math.floor(kk / 8)) <= 1) return false;
  if (kk >= 0 && R.inSah(poz, 'b')) return false;
  if (k >= 0 && R.inSah(poz, 'w') !== albInSah) return false;
  return R.legale(poz).length > 0;
}

const luari = (poz) => R.legale(poz).filter((m) => m.ia);
const sigura = (poz, m) => !R.atacata(R.muta(poz, m), m.la, 'b');
const unic = (xs) => new Set(xs.map((m) => `${m.de}-${m.la}`)).size;

function sigur({ regi, albe, negre, capcane = 1, tip = 'sigur' }) {
  const poz = gol();
  if (regi && !aseaza(poz, ['K', 'k'])) return null;
  if (!aseaza(poz, albe)) return null;
  // două piese negre chiar unde poate ajunge albul (una e prada, alta capcana), restul oriunde
  const tinte = () => {
    const t = new Set(R.legale({ ...poz, tura: 'w' }).map((m) => m.la));
    return (i) => t.has(i);
  };
  if (!aseaza(poz, negre.slice(0, 1), tinte()) || !aseaza(poz, negre.slice(1, 2), tinte()) || !aseaza(poz, negre.slice(2))) return null;
  if (!cuminte(poz)) return null;
  const l = luari(poz);
  const bune = l.filter((m) => sigura(poz, m));
  if (unic(bune) !== 1 || l.length - bune.length < capcane) return null;
  return { fen: R.fen(poz), tip };
}

function sah() {
  const poz = gol();
  const albe = [alege(['Q', 'R', 'B', 'N']), alege(['R', 'B', 'N', 'P'])];
  if (!aseaza(poz, ['K', 'k', ...albe, alege(['p', 'n', 'b', 'r'])])) return null;
  if (!cuminte(poz)) return null;
  const sahuri = R.legale(poz).filter((m) => R.inSah(R.muta(poz, m), 'b'));
  if (unic(sahuri) !== 1 || R.stare(R.muta(poz, sahuri[0])) === 'mat') return null;
  return { fen: R.fen(poz), tip: 'sah' };
}

function scapa() {
  const poz = gol();
  if (!aseaza(poz, ['K', 'k', alege(['R', 'B', 'N', 'P']), alege(['q', 'r', 'b', 'n']), alege(['r', 'b', 'n', 'p'])])) return null;
  if (!cuminte(poz, { albInSah: true })) return null;
  const l = R.legale(poz);
  if (unic(l) !== 1) return null;
  return { fen: R.fen(poz), tip: 'scapa' };
}

const laMargine = (i) => [0, 7].includes(i % 8) || [0, 7].includes(Math.floor(i / 8));
function mat({ albe, negre, cuSahuri = 1 }) {
  const poz = gol();
  if (!aseaza(poz, ['k'], laMargine)) return null;
  const kk = R.rege(poz, 'b');
  // regele alb aproape de cel negru (altfel matul e foarte rar)
  const aproape = (i) => Math.abs((i % 8) - (kk % 8)) <= 3 && Math.abs(Math.floor(i / 8) - Math.floor(kk / 8)) <= 3;
  if (!aseaza(poz, ['K'], aproape) || !aseaza(poz, [...albe, ...negre])) return null;
  if (!cuminte(poz)) return null;
  const l = R.legale(poz);
  const maturi = l.filter((m) => R.stare(R.muta(poz, m)) === 'mat');
  if (unic(maturi) !== 1) return null;
  if (unic(l.filter((m) => R.inSah(R.muta(poz, m), 'b'))) < cuSahuri) return null;
  if (maturi[0].promo) return null;
  return { fen: R.fen(poz), tip: 'mat' };
}

// ---------------------------------------------------------------- centurile 6–8
const valid = (x, opt) => (x && T.valideaza(x, opt).ok ? x : null);
const piese = (n, din) => Array.from({ length: n }, () => alege(din));

/** Atacul dublu, țintuirea sau frigarea: o singură mutare care o face, iar piesa ta rămâne în siguranță. */
function tactica(tip) {
  const poz = gol();
  const lungi = tip === 'furculita' ? ['N', 'N', 'N', 'Q', 'B', 'R', 'P'] : ['B', 'R', 'Q', 'B', 'R'];
  const albe = ['K', alege(lungi), ...(rnd() < 0.6 ? [alege(['P', 'P', 'N', 'B', 'R'])] : [])];
  const negre = ['k', ...piese(2 + Math.floor(rnd() * 2), tip === 'tintuire' ? ['n', 'b', 'r', 'q', 'n', 'b'] : ['q', 'r', 'r', 'n', 'b']), ...piese(Math.floor(rnd() * 3), ['p'])];
  if (!aseaza(poz, albe) || !aseaza(poz, negre)) return null;
  if (!cuminte(poz)) return null;
  // poziția e „liniștită”: nicio piesă albă atacată și nicio piesă neagră (în afară de pioni) de luat pe gratis
  if (poz.b.some((p, i) => R.culoare(p) === 'w' && p !== 'K' && R.atacata(poz, i, 'b'))) return null;
  const l = R.legale(poz);
  if (l.some((m) => m.ia && R.tip(m.ia) !== 'P' && T.accepta('sigur', poz, m))) return null;
  const face = l.filter((m) => {
    const d = R.muta(poz, m);
    return tip === 'furculita' ? T.atacate(d, m.la).length >= 2 : tip === 'tintuire' ? T.tintuite(d, m.la).length : T.frigari(d, m.la).length;
  });
  if (unic(face) !== 1) return null; // o singură mutare face tactica (sigură sau nu): nicio confuzie
  const d = R.muta(poz, face[0]);
  if (T.inPriza(d, face[0].la) || face[0].promo) return null;
  if (tip === 'tintuire' && T.tintuite(d, face[0].la).every((j) => R.tip(d.b[j]) === 'P')) return null; // nu un pion
  return valid({ fen: R.fen(poz), tip });
}

/** Mat în 2 mutări: regele negru pe margine, regele alb aproape, 1–3 piese albe și câteva negre. */
function mat2({ albe, negre, max = 1 }) {
  const poz = gol();
  if (!aseaza(poz, ['k'], laMargine)) return null;
  const kk = R.rege(poz, 'b');
  const aproape = (i) => Math.abs((i % 8) - (kk % 8)) <= 3 && Math.abs(Math.floor(i / 8) - Math.floor(kk / 8)) <= 3;
  if (!aseaza(poz, ['K'], aproape) || !aseaza(poz, [...albe, ...negre])) return null;
  if (!cuminte(poz)) return null;
  // repede: regele negru are cel mult 3 căsuțe de fugă și nu e deja un mat dintr-o mutare
  if (R.legale({ ...poz, tura: 'b' }, kk).length > 3 || T.maturi(poz).length) return null;
  const x = valid({ fen: R.fen(poz), tip: 'mat2' }, { max });
  if (!x) return null;
  // nici cheia, nici matul de după apărarea aleasă nu sunt transformări
  const c = T.chei(poz);
  if (c.some((m) => m.promo)) return null;
  const d = R.muta(poz, c[0]);
  const a = T.aparare(d);
  if (T.maturi(R.muta(d, a)).every((m) => m.promo)) return null;
  return x;
}

/** Regula pătratului: regele alb prinde pionul negru (cel puțin o mutare bună, cel puțin două greșite). */
function prinde() {
  const poz = gol();
  if (!aseaza(poz, ['p'], (i) => Math.floor(i / 8) <= 5) || !aseaza(poz, ['K'])) return null;
  if (!cuminte(poz)) return null;
  const l = R.legale(poz);
  if (l.some((m) => m.ia)) return null; // nu-l poate lua chiar acum
  const x = valid({ fen: R.fen(poz), tip: 'prinde' }, { max: 3 });
  if (!x || l.length - T.valideaza(x, { max: 3 }).bune.length < 2) return null;
  return x;
}

/** Pionul care aleargă: 1–2 pioni albi contra regelui negru; o mutare (sau două) după care pionul ajunge regină. */
function alearga() {
  const poz = gol();
  if (!aseaza(poz, ['k']) || !aseaza(poz, piese(1 + (rnd() < 0.5 ? 1 : 0), ['P']), (i) => Math.floor(i / 8) <= 4)) return null;
  if (!cuminte(poz)) return null;
  return valid({ fen: R.fen(poz), tip: 'alearga' }, { max: 2 });
}

const NIVELURI = [
  { id: 1, titlu: 'Ia fără să pierzi', icon: '🍎', culoare: '#f8fafc', treapta: 'alba',
    text: 'Ia o piesă neagră fără ca piesa ta să poată fi luată. Atenție la capcane!',
    fa: () => sigur({ regi: false, albe: [alege(['R', 'B', 'Q', 'N'])], negre: Array.from({ length: 2 + Math.floor(rnd() * 2) }, () => alege(['p', 'n', 'b', 'r'])) }) },
  { id: 2, titlu: 'Vânătoarea de piese', icon: '🏹', culoare: '#facc15', treapta: 'galbena',
    text: 'Găsește singura piesă neagră pe care o poți lua fără să pierzi nimic.',
    fa: () => sigur({ regi: true, albe: [alege(['R', 'B', 'Q', 'N']), alege(['N', 'P', 'B', 'R'])], negre: Array.from({ length: 3 + Math.floor(rnd() * 2) }, () => alege(['p', 'p', 'n', 'b', 'r', 'q'])) }) },
  { id: 3, titlu: 'Șah!', icon: '⚠️', culoare: '#fb923c', treapta: 'portocalie',
    text: { sah: 'Găsește singura mutare care dă șah regelui negru.', scapa: 'Regele tău e în șah! Găsește singura mutare care îl scapă.' },
    fa: (k) => (k % 2 ? scapa() : sah()) },
  { id: 4, titlu: 'Mat într-o mutare', icon: '🏆', culoare: '#22c55e', treapta: 'portocalie',
    text: 'Dă mat într-o mutare.',
    fa: () => mat({ albe: [alege(['Q', 'R', 'Q'])], negre: rnd() < 0.5 ? [] : [alege(['p', 'p', 'n'])] }) },
  { id: 5, titlu: 'Matul ascuns', icon: '🔍', culoare: '#3b82f6', treapta: 'verde',
    text: 'Sunt mai multe șahuri, dar un singur mat. Găsește-l!',
    fa: () => mat({ albe: [alege(['Q', 'R', 'R', 'B', 'N']), alege(['R', 'B', 'N', 'Q'])], negre: Array.from({ length: 2 + Math.floor(rnd() * 2) }, () => alege(['p', 'p', 'n', 'b', 'r'])), cuSahuri: 2 }) },
  { id: 6, titlu: 'Tactici', icon: '⚔️', culoare: '#a855f7', treapta: 'mov', cate: CATE_NOI,
    text: {
      furculita: 'Atacul dublu: mută o piesă care atacă deodată două piese negre (sau regele și o piesă). Piesa ta să fie în siguranță!',
      tintuire: 'Țintuirea: atacă o piesă neagră care are în spate regele sau o piesă mai valoroasă. Piesa ta să fie în siguranță!',
      frigare: 'Frigarea: atacă regele sau o piesă mare, care are în spate altă piesă. Piesa ta să fie în siguranță!',
      sigur: 'Piesa neapărată: ia singura piesă neagră pe care nu o apără nimeni.',
    },
    fa: (k) => (k % 4 === 3
      ? sigur({ regi: true, albe: [alege(['R', 'B', 'Q', 'N']), alege(['N', 'B', 'R', 'P'])], negre: piese(4 + Math.floor(rnd() * 2), ['p', 'n', 'b', 'r', 'q']), capcane: 2 })
      : tactica(['furculita', 'tintuire', 'frigare'][k % 4])) },
  { id: 7, titlu: 'Mat în 2', icon: '🪜', culoare: '#92400e', treapta: 'maro', cate: CATE_NOI,
    text: 'Dă mat în 2 mutări: prima mutare pregătește matul, oricum s-ar apăra negrul.',
    fa: () => mat2({ albe: piese(1 + Math.floor(rnd() * 2), ['Q', 'R', 'R', 'B', 'N', 'P']), negre: piese(Math.floor(rnd() * 4), ['p', 'p', 'p', 'n', 'b', 'r']) }) },
  { id: 8, titlu: 'Finaluri', icon: '👑', culoare: '#1f2937', treapta: 'neagra', cate: CATE_NOI,
    text: {
      mat2: 'Regele și regina (sau turnul) contra regelui: dă mat în 2 mutări. Atenție să nu faci pat!',
      prinde: 'Pionul negru aleargă spre capăt. Mută regele în pătratul pionului, ca să-l prinzi!',
      alearga: 'Fugi cu pionul! Alege mutarea după care regele negru nu-l mai poate prinde.',
    },
    fa: (k) => (k % 3 === 0 ? mat2({ albe: [alege(['Q', 'R'])], negre: [], max: 6 }) : k % 3 === 1 ? prinde() : alearga()) },
];

const out = NIVELURI.map((n) => {
  const probleme = [];
  const vazute = new Set();
  let incercari = 0;
  while (probleme.length < (n.cate || CATE)) {
    if (++incercari > 3e6) throw new Error(`Nivelul ${n.id}: prea puține probleme (${probleme.length}).`);
    const p = n.fa(probleme.length);
    if (!p || vazute.has(p.fen)) continue;
    vazute.add(p.fen);
    probleme.push(p);
  }
  console.log(`nivelul ${n.id}: ${probleme.length} probleme (${incercari} încercări)`);
  const { fa, cate, ...rest } = n;
  return { ...rest, probleme };
});

const sursa = `// ♟️ Problemele zilei (generate de scripts/sah-probleme.mjs; nu le scrie de mână).
// Fiecare are o singură rezolvare, verificată cu regulile aplicației. Pe server și în aplicație.
export const NIVELURI = ${JSON.stringify(out.map(({ probleme, ...n }) => n))};
export const PROBLEME = ${JSON.stringify(out.map((n) => n.probleme.map((p) => [p.fen, p.tip])))};
`;
writeFileSync(new URL('../public/js/sah-probleme.mjs', import.meta.url), sursa);
console.log('scris public/js/sah-probleme.mjs', (sursa.length / 1024).toFixed(1), 'KB');
