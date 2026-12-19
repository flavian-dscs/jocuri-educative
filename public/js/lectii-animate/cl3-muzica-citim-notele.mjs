// Muzică și mișcare, clasa a III-a: Citim notele unui cântec cunoscut: de la stânga la dreapta, cu reperele sol și do de jos;
// începutul cântecului popular francez „Frate Ioane” (do, re, mi, do / mi, fa, sol), solfegiul, bara de măsură,
// pătrimea (capul plin) și doimea (capul gol); începutul melodiei vechi „Ah, vous dirai-je, maman” (do, do, sol, sol, la, la, sol).
// Portativul e desenat (SVG). Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-muzica-citim-notele', titlu: 'Citim notele unui cântec cunoscut', icon: '📖', clasa: 3, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['3-muzica-citim-notele'] };
export const CAPITOLE = ['Pornim', 'Cum citim', 'Frate Ioane', 'Capul plin, capul gol', 'Regula'];

// ---------- portativul desenat ----------
// Imaginea are 600 × 200; pe tablă stă cu colțul din stânga sus în (12, 50).
// O notă pe poziția p (0 = do de jos ... 7 = do de sus) stă la y = 160 − 10p. Doimea are capul gol.
const ALB = '#ffffff';
const GALBEN = '#fde68a';
const CHEIE = `<path d="M50 117 C44 113,38 120,42 127 C46 134,58 132,60 122 C62 108,46 100,36 110 C26 122,30 140,46 144 C66 146,74 124,62 106 C52 92,40 80,42 58 C44 40,58 34,60 46 C61 58,48 66,46 80 L52 158 C53 168,38 170,38 160" fill="none" stroke="${GALBEN}" stroke-width="4.5" stroke-linecap="round"/><circle cx="41" cy="159" r="5" fill="${GALBEN}"/>`;
// note: [poziție, x, { d: doime, l: lumina }]; bare: x-urile barelor de măsură
function portativ(note = [], bare = []) {
  let c = '';
  for (let i = 0; i < 5; i++) c += `<line x1="10" x2="590" y1="${140 - i * 20}" y2="${140 - i * 20}" stroke="${ALB}" stroke-width="2.5"/>`;
  c += CHEIE;
  for (const x of bare) c += `<line x1="${x}" x2="${x}" y1="60" y2="140" stroke="${ALB}" stroke-width="2.5"/>`;
  for (const [p, x, o = {}] of note) {
    const y = 160 - p * 10;
    const cul = o.l ? GALBEN : ALB;
    if (p === 0) c += `<line x1="${x - 20}" x2="${x + 20}" y1="160" y2="160" stroke="${ALB}" stroke-width="2.5"/>`;
    c += o.d
      ? `<ellipse cx="${x}" cy="${y}" rx="10" ry="7" transform="rotate(-20 ${x} ${y})" fill="none" stroke="${cul}" stroke-width="3.5"/>`
      : `<ellipse cx="${x}" cy="${y}" rx="11" ry="8" transform="rotate(-20 ${x} ${y})" fill="${cul}"/>`;
    c += p < 6 ? `<line x1="${x + 10}" x2="${x + 10}" y1="${y - 2}" y2="${y - 52}" stroke="${cul}" stroke-width="2.5"/>` : `<line x1="${x - 10}" x2="${x - 10}" y1="${y + 2}" y2="${y + 52}" stroke="${cul}" stroke-width="2.5"/>`;
  }
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 200">${c}</svg>`)}`;
}
const PORT = (note, bare) => ({ k: 'port', img: portativ(note, bare), m: 600, h: 200, x: 312, y: 150 });
// O etichetă sub notă (x din desen), pe rândul y.
const eti = (k, w, x, y = 280, bg) => ({ k, w, box: true, m: 18, x: 12 + x, y, ...(bg ? { bg } : {}) });

// Frate Ioane: do re mi do | do re mi do, apoi mi fa sol(doime) | mi fa sol(doime).
const IOANE1 = [[0, 110], [1, 165], [2, 220], [0, 275], [0, 345], [1, 400], [2, 455], [0, 510]];
const NUME1 = ['do', 're', 'mi', 'do', 'do', 're', 'mi', 'do'];
const SILABE1 = ['Fra-', 'te', 'Ioa-', 'ne,', 'fra-', 'te', 'Ioa-', 'ne'];
const IOANE2 = [[2, 120], [3, 190], [4, 260, { d: true }], [2, 360], [3, 430], [4, 500, { d: true }]];
const NUME2 = ['mi', 'fa', 'sol', 'mi', 'fa', 'sol'];
// Melodia veche franceză: do do sol sol | la la sol(doime).
const STEA = [[0, 110], [0, 165], [4, 220], [4, 275], [5, 360], [5, 420], [4, 490, { d: true }]];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi numele notelor și unde stau pe portativ. Azi facem pasul cel mare: citim notele unui cântec cunoscut și îl cântăm!', s: { obiecte: [PORT(IOANE1, [310])] } },
  { c: 'C', poza: 'gandeste', t: 'Ca un muzician adevărat, care cântă după note?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Notele se citesc ca un text, de la stânga la dreapta. Pentru fiecare notă ne întrebăm: stă pe o linie sau într-un spațiu? Pe care?', s: { obiecte: [PORT(IOANE1, [310]), { k: 'sag', w: 'citim așa ➜', m: 24, c: GALBEN, x: 312, y: 330 }] } },
  { c: 'B', poza: 'arata', t: 'Ne ajutăm de două repere. Sol stă pe linia a doua, acolo unde pornește cheia. Do de jos are linia lui mică, sub portativ. De la ele numărăm treptele în sus sau în jos.', s: { obiecte: [PORT([[0, 160, { l: true }], [4, 400, { l: true }]]), eti('r1', 'do de jos', 160, 280, GALBEN), eti('r2', 'sol', 400, 280, GALBEN)] } },
  { c: 'B', q: { text: 'Prima notă stă pe o linie mică, sub portativ. Ce notă este?', var: ['do', 'mi', 'sol'], corect: 'do', bine: 'Corect! Pe linia suplimentară de jos stă do.', rau: 'Nota de pe linia mică de sub portativ este do de jos.' }, s: { obiecte: [PORT(IOANE1.map((n, i) => (i ? n : [...n, { l: true }])), [310]), eti('n0', '?', 110, 280, GALBEN)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Citim începutul unui cântec vechi, cunoscut în toată lumea: Frate Ioane. Notele sunt do, re, mi, do. Apoi încă o dată: do, re, mi, do.', s: { obiecte: [PORT(IOANE1, [310]), ...NUME1.map((w, i) => eti(`n${i}`, w, IOANE1[i][1]))] } },
  { c: 'B', poza: 'arata', t: 'Întâi cântăm cu numele notelor. Cântatul cu numele notelor se numește solfegiu. Apoi punem cuvintele: Fra-te Ioa-ne, fra-te Ioa-ne. Fiecare silabă are nota ei.', s: { obiecte: [PORT(IOANE1, [310]), ...NUME1.map((w, i) => eti(`n${i}`, w, IOANE1[i][1])), ...SILABE1.map((w, i) => ({ k: `si${i}`, w, m: 24, c: GALBEN, x: 12 + IOANE1[i][1], y: 330 }))] } },
  { c: 'C', poza: 'bucuros', t: 'Do, re, mi, do! Vocea a urcat două trepte și s-a întors acasă, la do.' },
  { c: 'B', q: { text: 'Care este cea mai înaltă notă din grupul do, re, mi, do?', var: ['mi', 're', 'do'], corect: 'mi', bine: 'Bravo! Mi stă cel mai sus, pe linia întâi.', rau: 'Do e jos, re puțin mai sus, iar mi cel mai sus, pe linia întâi.' } },
  { c: 'B', poza: 'arata', t: 'Între cele două grupuri vezi o linie verticală. Se numește bară de măsură. Ea împarte cântecul în bucăți egale, ca să-l citim mai ușor.', s: { obiecte: [PORT(IOANE1, [310]), { k: 'bara', w: 'bara de măsură', box: true, bg: GALBEN, m: 20, x: 322, y: 280 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Urmează: mi, fa, sol. Privește nota sol: are capul gol, doar conturat. Este o doime, ta-a, așa că o ținem două bătăi.', s: { obiecte: [PORT(IOANE2.map(([p, x, o]) => [p, x, p === 4 ? { d: true, l: true } : o]), [320]), ...NUME2.map((w, i) => eti(`m${i}`, w, IOANE2[i][1], 280, i % 3 === 2 ? GALBEN : undefined))] } },
  { c: 'C', poza: 'gandeste', t: 'Deci celelalte note, cu capul plin, țin câte o bătaie?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Nota cu capul plin și codiță este pătrimea, ta. Așa că solfegiem: mi, fa, sooool, mi, fa, sooool, ținând sol cât două bătăi.', s: { obiecte: [PORT(IOANE2, [320]), ...NUME2.map((w, i) => eti(`m${i}`, w, IOANE2[i][1])), ...['ta', 'ta', 'ta-a', 'ta', 'ta', 'ta-a'].map((w, i) => ({ k: `d${i}`, w, m: 24, c: GALBEN, x: 12 + IOANE2[i][1], y: 330 }))] } },
  { c: 'B', q: { text: 'Cât ținem nota sol, care are capul gol?', var: ['două bătăi', 'o bătaie', 'trei bătăi'], corect: 'două bătăi', bine: 'Corect! Capul gol arată doimea: ta-a, două bătăi.', rau: 'Nota cu capul gol este doimea. Ea ține două bătăi.' } },
  { c: 'B', poza: 'arata', t: 'Acum citește {singur} începutul unei melodii vechi franceze. Pe ea, compozitorul Mozart a scris variațiuni, iar tu o știi poate cu versuri despre o steluță.', s: { obiecte: [PORT(STEA, [320]), { k: 'stea', e: '⭐', m: 50, x: 560, y: 320 }] } },
  { c: 'B', q: { text: 'Primele patru note: două pe linia mică de sub portativ, apoi două pe linia a doua. Ce cântăm?', var: ['do, do, sol, sol', 'do, do, mi, mi', 'sol, sol, do, do'], corect: 'do, do, sol, sol', bine: 'Bravo! Do de jos de două ori, apoi sol de două ori.', rau: 'Pe linia mică stă do, iar pe linia a doua stă sol: do, do, sol, sol.' } },
  { c: 'B', q: { text: 'Urmează două note în spațiul al doilea, apoi o doime pe linia a doua. Ce notă este doimea?', var: ['sol', 'la', 'fa'], corect: 'sol', bine: 'Corect! La, la, apoi sol, ținut două bătăi.', rau: 'Pe linia a doua stă sol. Melodia face la, la, sooool.' }, s: { obiecte: [PORT(STEA.map(([p, x, o], i) => [p, x, i === 6 ? { d: true, l: true } : o]), [320]), ...['do', 'do', 'sol', 'sol', 'la', 'la', '?'].map((w, i) => eti(`t${i}`, w, STEA[i][1], 280, i === 6 ? GALBEN : undefined))] } },
  { c: 'B', poza: 'bucuros', t: 'Ai citit și ai cântat ca un muzician! Când întâlnești note noi, ia-o încet: întâi spui numele notelor, apoi solfegiezi, iar la urmă cânți cu versuri.', s: { obiecte: [PORT(STEA, [320]), ...['do', 'do', 'sol', 'sol', 'la', 'la', 'sol'].map((w, i) => eti(`t${i}`, w, STEA[i][1], 280, i === 6 ? GALBEN : undefined))] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum citim notele.', s: { obiecte: [], card: { titlu: '⭐ Citim notele', randuri: ['Citim de la stânga la dreapta', 'Repere: sol pe linia a doua, do de jos pe linia mică', 'Capul plin: pătrimea, ta. Capul gol: doimea, ta-a', 'Întâi solfegiem, apoi cântăm cu versuri'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Citim de la stânga la dreapta. Sol stă pe linia a doua, do de jos pe linia mică. Capul plin ține o bătaie, capul gol două.' });
  return [
    e('Notele le citim...', null, 'de la stânga la dreapta', ['de la dreapta la stânga', 'de jos în sus']),
    e('Cântatul cu numele notelor se numește...', null, 'solfegiu', ['refren', 'dirijat']),
    e('Nota cu capul gol, doar conturat, este...', null, 'doimea', ['pătrimea', 'cheia sol']),
    e('Linia verticală dintre grupurile de note se numește...', null, 'bară de măsură', ['portativ', 'cheie']),
    e('Frate Ioane începe cu notele...', null, 'do, re, mi, do', ['do, mi, sol, do', 'sol, la, sol, fa']),
    e('Nota de pe linia a doua este...', null, 'sol', ['mi', 'si']),
  ];
}
