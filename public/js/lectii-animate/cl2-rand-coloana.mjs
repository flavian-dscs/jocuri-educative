// Matematică și explorarea mediului, clasa a II-a: Localizăm obiecte într-un tabel: rânduri și coloane („rândul 2, coloana 3”); repere și deplasări. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-rand-coloana', titlu: 'Unde se află? Rânduri și coloane', icon: '🗺️', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-localizare-rand-coloana'] };
export const CAPITOLE = ['Pornim', 'Rânduri și coloane', 'Găsim locul', 'Repere', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// tabelul 4 × 4: numerele coloanelor sus, ale rândurilor în stânga; rândul `r` și coloana `c` pot fi colorate
const CEL = 70, M = 40;
const grila = ({ r = 0, c = 0 } = {}) => {
  let s = '';
  if (r) s += `<rect x="${M}" y="${M + (r - 1) * CEL}" width="${4 * CEL}" height="${CEL}" fill="#fde68a" fill-opacity="0.35"/>`;
  if (c) s += `<rect x="${M + (c - 1) * CEL}" y="${M}" width="${CEL}" height="${4 * CEL}" fill="#93c5fd" fill-opacity="0.35"/>`;
  for (let i = 0; i <= 4; i++) {
    s += `<line x1="${M}" y1="${M + i * CEL}" x2="${M + 4 * CEL}" y2="${M + i * CEL}" stroke="#e2e8f0" stroke-width="3"/>`;
    s += `<line x1="${M + i * CEL}" y1="${M}" x2="${M + i * CEL}" y2="${M + 4 * CEL}" stroke="#e2e8f0" stroke-width="3"/>`;
  }
  for (let i = 1; i <= 4; i++) {
    s += `<text x="${M + (i - 0.5) * CEL}" y="30" font-size="24" font-family="Arial" font-weight="700" text-anchor="middle" fill="#93c5fd">${i}</text>`;
    s += `<text x="20" y="${M + (i - 0.5) * CEL + 8}" font-size="24" font-family="Arial" font-weight="700" text-anchor="middle" fill="#fde68a">${i}</text>`;
  }
  return svg(s, 330, 330);
};
// tabelul e așezat cu centrul în (190, 195); centrul căsuței de pe rândul r, coloana c:
const loc = (r, c) => ({ x: 30 + CEL * c, y: 35 + CEL * r });
const tabel = (sel) => ({ k: 'grila', img: grila(sel), x: 190, y: 195, m: 330, h: 330 });
const LUCRURI = [['pisica', '🐱', 1, 2], ['balon', '🎈', 1, 4], ['minge', '⚽', 2, 3], ['mar', '🍎', 3, 1], ['caine', '🐶', 3, 3], ['floare', '🌸', 4, 2], ['masina', '🚗', 4, 4]];
const lucruri = (lum = []) => LUCRURI.map(([k, e, r, c]) => ({ k, e, m: 46, ...loc(r, c), lumina: lum.includes(k) }));
const eticheta = (w, y = 120, bg = '#fde68a') => ({ k: 'et', w, box: true, bg, m: 26, x: 490, y });
const eticheta2 = (w, y = 200, bg = '#bfdbfe') => ({ k: 'et2', w, box: true, bg, m: 26, x: 490, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm să spunem exact unde se află un lucru, folosind rânduri și coloane.' },
  { c: 'C', poza: 'gandeste', t: 'La teatru, pe bilet scrie rândul și locul. Seamănă cu asta?', s: { obiecte: [{ k: 'bilet', e: '🎟️', m: 110, x: 312, y: 150 }] } },
  { cap: 1, c: 'B', poza: 'bucuros', t: 'Exact! Uite un tabel. Rândurile stau culcate, orizontal, ca rândurile din caiet. Le numărăm de sus în jos.', s: { obiecte: [tabel({ r: 1 }), eticheta('rândul 1 ↔')] } },
  { c: 'B', poza: 'arata', t: 'Coloanele stau în picioare, vertical, ca niște stâlpi. Le numărăm de la stânga la dreapta.', s: { obiecte: [tabel({ c: 1 }), eticheta2('coloana 1 ↕')] } },
  { c: 'B', poza: 'arata', t: 'Ca să spunem unde e un lucru, spunem întâi rândul, apoi coloana. Pisica stă pe rândul unu, coloana doi.', s: { obiecte: [tabel({ r: 1, c: 2 }), ...lucruri(['pisica']), eticheta('rândul 1'), eticheta2('coloana 2')] } },
  { c: 'B', q: { text: 'Unde este mingea?', rostit: 'Pe ce rând și pe ce coloană este mingea?', var: ['rândul doi, coloana trei', 'rândul trei, coloana doi', 'rândul doi, coloana doi'], corect: 'rândul doi, coloana trei', bine: 'Bravo! Mingea este pe rândul doi, coloana trei.', rau: 'Numărăm rândurile de sus: mingea e pe rândul doi. Apoi coloanele de la stânga: e pe coloana trei.' }, s: { obiecte: [tabel(), ...lucruri(['minge'])] } },
  { cap: 2, c: 'B', q: { text: 'Ce se află pe rândul 3, coloana 1?', rostit: 'Ce se află pe rândul trei, coloana unu?', var: ['mărul', 'floarea', 'câinele'], corect: 'mărul', bine: 'Corect! Pe rândul trei, coloana unu, este mărul.', rau: 'Coborâm pe rândul trei, apoi mergem la prima coloană: acolo este mărul.' }, s: { obiecte: [tabel({ r: 3, c: 1 }), ...lucruri(), eticheta('rândul 3'), eticheta2('coloana 1')] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă încurc ordinea și spun întâi coloana?', s: { obiecte: [tabel(), ...lucruri()] } },
  { c: 'B', poza: 'arata', t: 'Atunci ajungi în alt loc! Pe rândul patru, coloana doi, este floarea. Dar pe rândul doi, coloana patru, este o căsuță goală.', s: { obiecte: [tabel({ r: 4, c: 2 }), ...lucruri(['floare']), eticheta('rândul 4'), eticheta2('coloana 2')] } },
  { c: 'B', q: { text: 'Unde este mașina?', rostit: 'Pe ce rând și pe ce coloană este mașina?', var: ['rândul patru, coloana patru', 'rândul unu, coloana patru', 'rândul patru, coloana unu'], corect: 'rândul patru, coloana patru', bine: 'Perfect! Mașina este pe ultimul rând și pe ultima coloană: rândul patru, coloana patru.', rau: 'Mașina este jos, pe rândul patru, și în dreapta, pe coloana patru.' }, s: { obiecte: [tabel(), ...lucruri(['masina'])] } },
  { c: 'B', q: { text: 'Ce se află pe rândul 1, coloana 4?', rostit: 'Ce se află pe rândul unu, coloana patru?', var: ['balonul', 'pisica', 'mingea'], corect: 'balonul', bine: 'Bravo! Pe primul rând, în ultima coloană, este balonul.', rau: 'Rândul unu este cel de sus. Pe el, în coloana patru, este balonul.' }, s: { obiecte: [tabel(), ...lucruri()] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Putem spune unde e un lucru și față de altul, numit reper. Câinele este sub minge. Mingea este deasupra câinelui.', s: { obiecte: [tabel(), ...lucruri(['minge', 'caine']), eticheta('reper: mingea'), eticheta2('câinele: sub')] } },
  { c: 'B', q: { text: 'Pornim de la măr și mergem 2 căsuțe la dreapta. Unde ajungem?', rostit: 'Pornim de la măr și mergem două căsuțe la dreapta. La ce ajungem?', var: ['la câine', 'la minge', 'la floare'], corect: 'la câine', bine: 'Corect! De la măr, o căsuță, două căsuțe la dreapta: acolo este câinele.', rau: 'Mărul e pe rândul trei, coloana unu. Două căsuțe la dreapta ajungem pe coloana trei, unde stă câinele.' }, s: { obiecte: [tabel({ r: 3 }), ...lucruri(['mar'])] } },
  { c: 'B', q: { text: 'Pornim de la pisică și coborâm 3 căsuțe. Unde ajungem?', rostit: 'Pornim de la pisică și coborâm trei căsuțe în jos. La ce ajungem?', var: ['la floare', 'la măr', 'la mașină'], corect: 'la floare', bine: 'Bravo! Pisica e pe coloana doi. Coborâm pe aceeași coloană trei căsuțe și ajungem la floare.', rau: 'Rămânem pe coloana doi, a pisicii, și coborâm trei căsuțe: ajungem pe rândul patru, la floare.' }, s: { obiecte: [tabel({ c: 2 }), ...lucruri(['pisica'])] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi rândul, apoi coloana. Și pot folosi repere: sus, jos, la stânga, la dreapta.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum găsim un loc într-un tabel.', s: { obiecte: [], card: { titlu: '⭐ Unde se află?', randuri: ['Rândurile sunt orizontale, numărate de sus în jos.', 'Coloanele sunt verticale, numărate de la stânga la dreapta.', 'Spunem întâi rândul, apoi coloana.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Rândurile sunt orizontale, coloanele sunt verticale. Spunem întâi rândul, apoi coloana.' });
  return [
    e('Rândurile unui tabel sunt…', null, 'orizontale', ['verticale', 'oblice']),
    e('Coloanele unui tabel sunt…', null, 'verticale', ['orizontale', 'rotunde']),
    e('Ce spunem întâi: rândul sau coloana?', null, 'rândul', ['coloana']),
    e('🎟️ Pe bilet: rândul 5, locul 8. Pe ce rând stai?', 'Pe bilet scrie: rândul cinci, locul opt. Pe ce rând stai?', 5, [8, 13]),
    e('Ești pe rândul 2, coloana 3. Mergi o căsuță la dreapta. Unde ajungi?', 'Ești pe rândul doi, coloana trei. Mergi o căsuță la dreapta. Unde ajungi?', 'rândul doi, coloana patru', ['rândul trei, coloana trei', 'rândul doi, coloana doi']),
    e('Ești pe rândul 1, coloana 2. Cobori 2 căsuțe. Unde ajungi?', 'Ești pe rândul unu, coloana doi. Cobori două căsuțe. Unde ajungi?', 'rândul trei, coloana doi', ['rândul unu, coloana patru', 'rândul doi, coloana trei']),
  ];
}
