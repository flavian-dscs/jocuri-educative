// Comunicare în limba română, clasa a II-a: recapitulăm grupurile ce, ci, ge, gi, che, chi, ghe, ghi;
// sunet moale sau tare, rostul literei h și cuvintele care își schimbă grupul (pisică, pisici). Profesor: Bipo.
import { FINAL, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-grupurile-de-litere', titlu: 'Grupurile de litere: moale sau tare?', icon: '🔤', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-grupurile-de-litere'] };
export const CAPITOLE = ['Pornim', 'Moale sau tare', 'Litera h', 'Cuvinte care se schimbă', 'Regula'];

// cele opt grupuri: sus cele moi (galben), jos cele tari (verde)
const MOI = randCuv([['ce', 'ce'], ['ci', 'ci'], ['ge', 'ge'], ['gi', 'gi']], 90, { bg: '#fde68a', m: 40 });
const TARI = randCuv([['che', 'che'], ['chi', 'chi'], ['ghe', 'ghe'], ['ghi', 'ghi']], 190, { bg: '#bbf7d0', m: 40 });
const TABEL = [...MOI, ...TARI, { k: 'eM', w: 'moale', m: 20, c: '#fde68a', x: 312, y: 40 }, { k: 'eT', w: 'tare, cu h', m: 20, c: '#bbf7d0', x: 312, y: 245 }];
// o pereche de cuvinte, cu săgeată între ele
const pereche = (k, a, b, y, alt = {}) => [
  { k: `${k}a`, w: a, box: true, m: 30, x: 170, y, ...alt },
  { k: `${k}s`, w: '➜', m: 34, x: 312, y },
  { k: `${k}b`, w: b, box: true, m: 30, x: 454, y, ...alt },
];
const cuvant = (e, w) => [{ k: 'qe', e, x: 312, y: 110, m: 110 }, { k: 'qw', w, box: true, m: 36, x: 312, y: 260 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Anul trecut ai cunoscut opt grupuri de litere. Azi le recapitulăm și învățăm să le scriem fără greșeală.' },
  { c: 'C', poza: 'gandeste', t: 'Opt grupuri? Eu îmi amintesc de ce și de che!', s: { obiecte: TABEL } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Le așezăm pe două rânduri. Sus sunt grupurile cu sunet moale: ce, ci, ge, gi. Jos sunt cele cu sunet tare: che, chi, ghe, ghi.', s: { obiecte: cu(TABEL, ['ce', 'ci', 'ge', 'gi'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ascultă perechile: cer și cheie, cireașă și chitară. Aceeași literă c, dar alt sunet.', s: { obiecte: [...pereche('p1', 'cer', 'cheie', 120), ...pereche('p2', 'cireașă', 'chitară', 230)] } },
  { c: 'B', q: { text: 'În care cuvânt auzi sunetul tare?', var: ['ghem', 'gem'], corect: 'ghem', bine: 'Bravo! Ghem se scrie cu ghe, iar sunetul rămâne tare.', rau: 'Ascultă: ghem are sunetul tare, scris cu ghe. Gem are sunetul moale.' }, s: { obiecte: [{ k: 'g1', e: '🧶', x: 200, y: 110, m: 90 }, { k: 'g1w', w: 'ghem', box: true, m: 30, x: 200, y: 230 }, { k: 'g2', e: '🍓', x: 424, y: 110, m: 90 }, { k: 'g2w', w: 'gem', box: true, m: 30, x: 424, y: 230 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Litera h are o treabă importantă: ține sunetul tare. Dacă o uităm, în loc de ureche am citi urece.', s: { obiecte: [{ k: 'u', e: '👂', x: 312, y: 90, m: 90 }, { k: 'ub', w: 'ureche', box: true, bg: '#bbf7d0', m: 32, x: 200, y: 230 }, { k: 'ur', w: 'urece', box: true, m: 32, x: 424, y: 230, tai: true }] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci, dacă uit h în ghiozdan, citesc giozdan?', s: { obiecte: [{ k: 'u', e: '🎒', x: 312, y: 90, m: 90 }, { k: 'ub', w: 'ghiozdan', box: true, bg: '#bbf7d0', m: 32, x: 200, y: 230 }, { k: 'ur', w: 'giozdan', box: true, m: 32, x: 424, y: 230, tai: true }] } },
  { c: 'B', poza: 'bucuros', t: 'Exact! De aceea scriem cu grijă: ghiozdan, ghindă, unghie, chibrit.' },
  { c: 'B', q: { text: '💅 Ce grup lipsește? un__e', rostit: 'Ce grup de litere lipsește din cuvântul unghie?', var: ['ghi', 'gi', 'ge'], corect: 'ghi', bine: 'Bravo! Un-ghi-e se scrie cu ghi.', rau: 'Ascultă: unghie. Sunetul e tare, deci scriem ghi, cu h.' }, s: { obiecte: cuvant('💅', 'un__e') } },
  { c: 'B', q: { text: 'Care cuvânt este scris corect?', var: ['ceie', 'cheie', 'chie'], corect: 'cheie', bine: 'Corect! Cheie se scrie cu che, ca sunetul să fie tare.', rau: 'Se scrie cheie, cu che. Fără h am citi un sunet moale.' }, s: { obiecte: [{ k: 'qe', e: '🔑', x: 312, y: 150, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori sunetul se schimbă chiar în același cuvânt. O pisică, dar două pisici. Un covrig, dar doi covrigi.', s: { obiecte: [{ k: 'pe', e: '🐱🥨', x: 312, y: 60, m: 60 }, ...pereche('p1', 'pisică', 'pisici', 160), ...pereche('p2', 'covrig', 'covrigi', 260)] } },
  { c: 'B', poza: 'arata', t: 'Altădată sunetul rămâne tare: o ureche, două urechi. O unghie, două unghii. Aici h rămâne la locul lui.', s: { obiecte: [{ k: 'pe', e: '👂💅', x: 312, y: 60, m: 60 }, ...pereche('p1', 'ureche', 'urechi', 160, { bg: '#bbf7d0' }), ...pereche('p2', 'unghie', 'unghii', 260, { bg: '#bbf7d0' })] } },
  { c: 'B', q: { text: 'O pisică, două …', rostit: 'O pisică, două, cum? Alege cuvântul scris corect.', var: ['pischi', 'pisici', 'pisice'], corect: 'pisici', bine: 'Bravo! Pisici, cu ci: sunetul e moale.', rau: 'Ascultă: pisici. Sunetul e moale, deci scriem ci, fără h.' }, s: { obiecte: [{ k: 'qe', e: '🐱🐱', x: 312, y: 110, m: 90 }, { k: 'qw', w: 'O pisică, două …', box: true, m: 32, x: 312, y: 260 }] } },
  { c: 'B', q: { text: 'Un covrig, doi …', rostit: 'Un covrig, doi, cum? Alege cuvântul scris corect.', var: ['covrigi', 'covrighi'], corect: 'covrigi', bine: 'Corect! Covrigi, cu gi: sunetul e moale.', rau: 'Ascultă: covrigi. Sunetul e moale, deci scriem gi, fără h.' }, s: { obiecte: [{ k: 'qe', e: '🥨🥨', x: 312, y: 110, m: 90 }, { k: 'qw', w: 'Un covrig, doi …', box: true, m: 32, x: 312, y: 260 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Ascult sunetul: fără h e moale, cu h e tare!', s: { obiecte: TABEL } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele opt grupuri și litera h, care ține sunetul tare.', s: { obiecte: [], card: { titlu: '⭐ Grupurile de litere', randuri: ['Moale: ce, ci, ge, gi. Cer, cireașă, ger, girafă.', 'Tare, cu h: che, chi, ghe, ghi. Cheie, ochi, ghem, ghiozdan.', 'Pisică, pisici. Ureche, urechi.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Spune cuvântul rar. Sunet moale: ce, ci, ge, gi. Sunet tare: che, chi, ghe, ghi.' });
  return [
    e('🎸 Ce grup lipsește? __tară', 'Ce grup de litere lipsește din cuvântul chitară?', 'chi', ['ci', 'che']),
    e('🦒 Ce grup lipsește? __rafă', 'Ce grup de litere lipsește din cuvântul girafă?', 'gi', ['ghi', 'ge']),
    e('👂 Ce grup lipsește? ure__', 'Ce grup de litere lipsește din cuvântul ureche?', 'che', ['ce', 'chi']),
    e('🥶 Ce grup lipsește? __r', 'Ce grup de litere lipsește din cuvântul ger?', 'ge', ['ghe', 'gi']),
    e('Care cuvânt este scris corect?', null, 'ghiocel', ['giocel', 'gheocel']),
    e('Un colac, doi …', 'Un colac, doi, cum? Alege cuvântul scris corect.', 'colaci', ['colachi', 'colace']),
  ];
}
