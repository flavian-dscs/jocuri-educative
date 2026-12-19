// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Jumătatea de oră și sfertul de oră, pe larg: cadranul împărțit
// în două jumătăți și în patru sferturi, 1 oră = 2 jumătăți = 4 sferturi, „și un sfert”, „și jumătate”, „fără un sfert”,
// marcarea minutarului pe cadran, capcanele („fără un sfert” spune ora următoare, 3 încurcat cu 9, sfertul nu înseamnă 4 minute),
// aplicații: o oră și jumătate, o oră și un sfert, ora la care se termină o activitate. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-jumatate-sfert-ora-complet', baza: 'cl2-jumatate-sfert-ora', titlu: 'Jumătatea și sferturile de oră, pe cadran', icon: '🕞', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-jumatate-sfert-ora'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// culorile celor patru sferturi ale cadranului
const C1 = '#bfdbfe', C2 = '#fde68a', C3 = '#bbf7d0', C4 = '#fecaca';
// un ceas desenat (SVG), ca la varianta De bază, cu cele 60 de liniuțe; sect = bucăți colorate din cadran, în minute: [de la, până la, culoare];
// ace: false = cadranul fără limbi (pentru „unde punem minutarul?”); minute: scrie cu albastru minutele din 5 în 5
const cadran = (ora, min = 0, { sect = [], ace = true, minute = false } = {}) => {
  const R = Math.PI / 180, P = (r, u) => [(120 + r * Math.sin(u)).toFixed(1), (120 - r * Math.cos(u)).toFixed(1)];
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><circle cx="120" cy="120" r="98" fill="#fff" stroke="#f59e0b" stroke-width="8"/>';
  for (const [a, b, cul] of sect) {
    if (b - a >= 60) { s += `<circle cx="120" cy="120" r="90" fill="${cul}"/>`; continue; }
    const [x1, y1] = P(90, a * 6 * R), [x2, y2] = P(90, b * 6 * R);
    s += `<path d="M120 120 L${x1} ${y1} A90 90 0 ${b - a > 30 ? 1 : 0} 1 ${x2} ${y2} Z" fill="${cul}"/>`;
  }
  if (sect.length > 1) for (const m of [0, 15, 30, 45]) { const [x, y] = P(90, m * 6 * R); s += `<line x1="120" y1="120" x2="${x}" y2="${y}" stroke="#64748b" stroke-width="2" stroke-dasharray="5 4"/>`; }
  for (let i = 0; i < 60; i++) { const [x1, y1] = P(i % 5 ? 87 : 81, i * 6 * R), [x2, y2] = P(93, i * 6 * R); s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${i % 5 ? '#94a3b8' : '#334155'}" stroke-width="${i % 5 ? 1.5 : 3}"/>`; }
  for (let i = 1; i <= 12; i++) { const [x, y] = P(66, i * 30 * R); s += `<text x="${x}" y="${(+y + 7).toFixed(1)}" font-size="20" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">${i}</text>`; }
  if (minute) for (let i = 1; i <= 12; i++) { const [x, y] = P(112, i * 30 * R); s += `<text x="${x}" y="${(+y + 5).toFixed(1)}" font-size="13" font-family="Arial" font-weight="700" text-anchor="middle" fill="#2563eb">${i * 5}</text>`; }
  if (ace) {
    const a = ((ora % 12) + min / 60) * 30 * R, b = min * 6 * R, [mx, my] = P(80, b), [hx, hy] = P(50, a);
    s += `<line x1="120" y1="120" x2="${mx}" y2="${my}" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/><line x1="120" y1="120" x2="${hx}" y2="${hy}" stroke="#dc2626" stroke-width="9" stroke-linecap="round"/>`;
  }
  return `data:image/svg+xml,${encodeURIComponent(`${s}<circle cx="120" cy="120" r="7" fill="#1e293b"/></svg>`)}`;
};
const JUMATATI = [[0, 30, C1], [30, 60, C2]];
const SFERTURI = [[0, 15, C1], [15, 30, C2], [30, 45, C3], [45, 60, C4]];
// ceasul pe tablă: MARE = în mijloc; SUS = mai mic, sus (creta dedesubt, cretaY 262)
const MARE = (ora, min, opt) => ({ k: 'ceas', img: cadran(ora, min, opt), x: 312, y: 170, m: 270, h: 270 });
const SUS = (ora, min, opt) => ({ k: 'ceas', img: cadran(ora, min, opt), x: 312, y: 135, m: 220, h: 220 });
// cadranul în patru sferturi, în stânga, cu cartonașele sferturilor în dreapta
const NUMARAM = [
  { k: 'ceas', img: cadran(0, 0, { sect: SFERTURI, ace: false, minute: true }), x: 175, y: 190, m: 290, h: 290 },
  ...['un sfert = 15 minute', '2 sferturi = 30 de minute', '3 sferturi = 45 de minute', '4 sferturi = 60 de minute'].map((w, i) => ({ k: `sf${i}`, w, box: true, bg: [C1, C2, C3, C4][i], m: 22, x: 470, y: 70 + i * 82 })),
];
// trei ceasuri alăturate: și un sfert, și jumătate, fără un sfert
const TREI = [
  { k: 'ceas', img: cadran(4, 15, { sect: [[0, 15, C1]] }), l: '4 și un sfert', x: 112, y: 160, m: 180, h: 180 },
  { k: 'ceas2', img: cadran(4, 30, { sect: [[0, 30, C2]] }), l: '4 și jumătate', x: 312, y: 160, m: 180, h: 180 },
  { k: 'ceas3', img: cadran(4, 45, { sect: [[45, 60, C4]] }), l: '5 fără un sfert', x: 512, y: 160, m: 180, h: 180 },
];
// două ceasuri alăturate
const DOUA = (a, b) => [{ k: 'ceas', x: 170, y: 160, m: 230, h: 230, ...a }, { k: 'ceas2', x: 454, y: 160, m: 230, h: 230, ...b }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg jumătatea de oră și sfertul de oră. Le auzi des: mai ai un sfert de oră, ne vedem la și jumătate.' },
  { c: 'C', poza: 'gandeste', t: 'Mama zice: plecăm la opt fără un sfert. Ce înseamnă fără un sfert?', s: { obiecte: [{ k: 'ob', e: '🎒', x: 312, y: 150, m: 130 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Aflăm azi! Întâi ne amintim: o oră are șaizeci de minute. În acest timp, minutarul face un tur întreg al cadranului.', s: { obiecte: [SUS(8, 0, { sect: [[0, 60, C1]] })], creta: ['o oră = 60 de minute'], cretaY: 262 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Împărțim cadranul în două părți egale, cu o linie de la doisprezece la șase. Fiecare parte este o jumătate de oră: treizeci de minute.', s: { obiecte: [SUS(0, 0, { sect: JUMATATI, ace: false })], creta: ['o jumătate de oră = 30 de minute'], cretaY: 262 } },
  { c: 'B', poza: 'arata', t: 'Acum împărțim cadranul în patru părți egale, cu linii la doisprezece, trei, șase și nouă. Fiecare parte este un sfert de oră. Un sfert are cincisprezece minute.', s: { obiecte: [SUS(0, 0, { sect: SFERTURI, ace: false })], creta: ['un sfert de oră = 15 minute'], cretaY: 262 } },
  { c: 'B', q: { text: 'Câte sferturi de oră are o oră?', var: [4, 2, 15], corect: 4, bine: 'Bravo! Cadranul are patru părți egale, deci o oră are patru sferturi.', rau: 'Am împărțit cadranul în patru părți egale. Fiecare parte este un sfert, deci o oră are patru sferturi.' } },
  { c: 'B', poza: 'arata', t: 'Numărăm sferturile. Un sfert are cincisprezece minute. Două sferturi au treizeci, adică o jumătate de oră. Trei sferturi au patruzeci și cinci, iar patru sferturi au șaizeci: o oră întreagă.', s: { obiecte: NUMARAM, creta: [] } },
  { c: 'B', q: { text: 'Câte sferturi de oră sunt într-o jumătate de oră?', var: [2, 4, 3], corect: 2, bine: 'Corect! Cincisprezece plus cincisprezece egal treizeci: două sferturi fac o jumătate de oră.', rau: 'O jumătate de oră are treizeci de minute. Cincisprezece plus cincisprezece egal treizeci, deci sunt două sferturi.' } },
  { c: 'B', poza: 'arata', t: 'Acum citim ceasul. Când minutarul arată spre trei, a trecut un sfert de oră. Spunem: și un sfert. Ceasul arată ora două și un sfert, adică două și cincisprezece minute.', s: { obiecte: [SUS(2, 15, { sect: [[0, 15, C1]] })], creta: ['ora 2 și un sfert = ora 2 și 15 minute'], cretaY: 262 } },
  { c: 'B', poza: 'arata', t: 'Când minutarul arată spre șase, a trecut o jumătate de oră. Spunem: și jumătate. Atunci orarul stă la mijloc, între două cifre.', s: { obiecte: [SUS(2, 30, { sect: [[0, 15, C1], [15, 30, C2]] })], creta: ['ora 2 și jumătate = ora 2 și 30 de minute'], cretaY: 262 } },
  { c: 'B', poza: 'arata', t: 'Când minutarul arată spre nouă, mai lipsește un sfert până la ora următoare. Spunem: fără un sfert. Ceasul arată trei fără un sfert, adică două și patruzeci și cinci de minute.', s: { obiecte: [SUS(2, 45, { sect: [[45, 60, C4]] })], creta: ['ora 3 fără un sfert = ora 2 și 45 de minute'], cretaY: 262 } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu ce înseamnă opt fără un sfert! Este ora șapte și patruzeci și cinci de minute.', s: { obiecte: [SUS(7, 45, { sect: [[45, 60, C4]] })], creta: ['ora 8 fără un sfert = ora 7 și 45 de minute'], cretaY: 262 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Ține minte trei cifre ale minutarului: la trei spunem și un sfert, la șase și jumătate, iar la nouă fără un sfert.', s: { obiecte: TREI, creta: [] } },
  { c: 'B', q: { text: 'Ceasul trebuie să arate ora 6 și jumătate. Spre ce cifră punem minutarul?', rostit: 'Ceasul trebuie să arate ora șase și jumătate. Spre ce cifră punem minutarul?', var: [6, 3, 9], corect: 6, bine: 'Bravo! Și jumătate înseamnă treizeci de minute: minutarul arată spre șase.', rau: 'Și jumătate înseamnă că minutarul a făcut o jumătate de tur: de la doisprezece până la șase.' }, s: { obiecte: [SUS(0, 0, { ace: false })], creta: ['ora 6 și jumătate'], cretaY: 262 } },
  { c: 'B', poza: 'arata', t: 'Uite ceasul: minutarul arată spre șase, iar orarul stă la jumătatea drumului dintre șase și șapte.', s: { obiecte: [SUS(6, 30, { sect: [[0, 30, C2]] })], creta: ['ora 6 și jumătate'], cretaY: 262 } },
  { c: 'B', q: { text: 'Cât arată ceasul?', var: ['unsprezece fără un sfert', 'zece fără un sfert', 'zece și un sfert'], corect: 'unsprezece fără un sfert', bine: 'Perfect! Minutarul e la nouă: mai e un sfert până la ora unsprezece. Orarul e aproape de unsprezece, dar n-a ajuns.', rau: 'Minutarul arată spre nouă, deci mai lipsește un sfert de oră până la ora unsprezece. Spunem: unsprezece fără un sfert.' }, s: { obiecte: [MARE(10, 45)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Pot să încerc una? Minutarul arată spre trei, iar orarul a trecut puțin de nouă. Este nouă și un sfert!', s: { obiecte: [SUS(9, 15)], creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Nouă și un sfert, adică nouă și cincisprezece minute. Ai citit întâi orarul, apoi minutarul.', s: { creta: ['ora 9 și un sfert = ora 9 și 15 minute'], cretaY: 262 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: la fără un sfert, spunem ora care urmează. Ceasul acesta arată cinci fără un sfert, deși orarul e încă între patru și cinci.', s: { obiecte: [SUS(4, 45, { sect: [[45, 60, C4]] })], creta: ['ora 5 fără un sfert = ora 4 și 45 de minute'], cretaY: 262 } },
  { c: 'B', q: { text: 'Ora 9 fără un sfert înseamnă…', rostit: 'Ora nouă fără un sfert înseamnă:', var: ['8 și 45', '9 și 45', '9 și 15'], corect: '8 și 45', bine: 'Corect! Până la ora nouă mai lipsesc cincisprezece minute, deci este opt și patruzeci și cinci.', rau: 'Fără un sfert înseamnă că ora nouă încă n-a venit. Mai lipsesc cincisprezece minute: este opt și patruzeci și cinci de minute.' }, s: { obiecte: [MARE(0, 0, { ace: false })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu încurca trei cu nouă. Minutarul spre trei: a trecut un sfert, spunem și un sfert. Minutarul spre nouă: mai lipsește un sfert, spunem fără un sfert.', s: { obiecte: DOUA({ img: cadran(4, 15, { sect: [[0, 15, C1]] }), l: '4 și un sfert' }, { img: cadran(4, 45, { sect: [[45, 60, C4]] }), l: '5 fără un sfert' }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: un sfert de oră nu înseamnă patru minute! Patru este numărul sferturilor dintr-o oră. Un sfert are cincisprezece minute, iar o jumătate de oră are treizeci, nu cincizeci.', s: { obiecte: [], creta: ['un sfert de oră = 15 minute', 'o jumătate de oră = 30 de minute', 'o oră = 4 sferturi'], cretaY: 100 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, timpul din viața ta. O oră și jumătate înseamnă șaizeci de minute și încă treizeci. Un film care ține o oră și jumătate ține nouăzeci de minute.', s: { obiecte: [{ k: 'ob', e: '🎬', x: 312, y: 110, m: 120 }], creta: ['o oră și jumătate = 60 + 30 = 90 de minute'], cretaY: 230 } },
  { c: 'B', q: { text: 'Antrenamentul ține o oră și un sfert. Câte minute ține?', var: [75, 65, 90], corect: 75, bine: 'Bravo! Șaizeci plus cincisprezece egal șaptezeci și cinci de minute.', rau: 'O oră are șaizeci de minute, iar un sfert are cincisprezece. Șaizeci plus cincisprezece egal șaptezeci și cinci.' }, s: { obiecte: [{ k: 'ob', e: '⚽', x: 312, y: 110, m: 120 }], creta: ['o oră și un sfert = 60 + 15 = ?'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Ana începe temele la cinci și un sfert și lucrează o jumătate de oră. Minutarul pleacă de la trei și face o jumătate de tur: ajunge la nouă.', s: { obiecte: DOUA({ img: cadran(5, 15), l: 'începe' }, { img: cadran(5, 45, { sect: [[15, 45, C2]] }), l: 'termină' }), creta: [] } },
  { c: 'B', q: { text: 'La ce oră termină Ana temele?', var: ['șase fără un sfert', 'cinci și jumătate', 'șase și un sfert'], corect: 'șase fără un sfert', bine: 'Corect! Cincisprezece minute plus treizeci fac patruzeci și cinci. Este cinci și patruzeci și cinci, adică șase fără un sfert.', rau: 'Minutarul pleacă de la trei și face o jumătate de tur, până la nouă. Ceasul arată cinci și patruzeci și cinci, adică șase fără un sfert.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu! Spre trei: și un sfert. Spre șase: și jumătate. Spre nouă: fără un sfert.', s: { obiecte: TREI, creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte jumătatea și sfertul de oră.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Jumătatea și sfertul de oră', randuri: ['Un sfert de oră = 15 minute.', 'O jumătate de oră = 30 de minute.', 'O oră = 4 sferturi = 60 de minute.', 'Minutarul spre 3: și un sfert. Spre 6: și jumătate.', 'Minutarul spre 9: fără un sfert.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Un sfert de oră are cincisprezece minute, o jumătate de oră are treizeci de minute.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte minute are o jumătate de oră?', null, 30, [15, 50]),
    b('Câte minute are un sfert de oră?', null, 15, [4, 25]),
    b('Minutarul arată spre 9. Ce spunem?', 'Minutarul arată spre nouă. Ce spunem?', 'fără un sfert', ['și un sfert', 'și jumătate'], 'Când minutarul arată spre nouă, mai lipsește un sfert până la ora următoare.'),
    // mediu
    e('Ora 7 și un sfert înseamnă…', 'Ora șapte și un sfert înseamnă:', '7 și 15', ['7 și 4', '6 și 45']),
    e('Ora 11 fără un sfert înseamnă…', 'Ora unsprezece fără un sfert înseamnă:', '10 și 45', ['11 și 45', '11 și 15'], 'Fără un sfert: ora următoare încă n-a venit, mai lipsesc cincisprezece minute.'),
    e('Spre ce cifră arată minutarul la ora 4 și un sfert?', 'Spre ce cifră arată minutarul la ora patru și un sfert?', 3, [4, 15], 'Un sfert de tur: de la doisprezece până la trei.'),
    // de gândire
    e('Câte minute au 2 ore și jumătate?', 'Câte minute au două ore și jumătate?', 150, [90, 120], 'Fiecare oră are șaizeci de minute, iar jumătatea de oră are treizeci.'),
    e('Pauza începe la 10 și jumătate și ține un sfert de oră. La ce oră se termină?', 'Pauza începe la zece și jumătate și ține un sfert de oră. La ce oră se termină?', 'unsprezece fără un sfert', ['zece și un sfert', 'unsprezece și jumătate'], 'Minutarul pleacă de la șase și mai merge un sfert de tur.'),
  ];
}
