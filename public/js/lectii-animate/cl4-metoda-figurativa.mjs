// Matematică, clasa a IV-a: Probleme rezolvate prin metoda reprezentării grafice (metoda figurativă), cu numere mai mari:
// partea cea mai mică este segmentul unitate; sumă și diferență; sumă și „de câteva ori mai mult și încă”; o problemă cu
// trei numere; scoatem bucățile în plus, împărțim la segmentele egale, verificăm toate condițiile. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-metoda-figurativa', titlu: 'Probleme: metoda reprezentării grafice', icon: '📐', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-metoda-figurativa'] };
export const CAPITOLE = ['Pornim', 'Sumă și diferență', 'Ori mai mult și încă', 'Încearcă tu', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// un segment desenat din bucăți: [[lățime, etichetă, culoare], …]
const bara = (bucati) => {
  const W = bucati.reduce((s, [w]) => s + w, 0);
  let x = 0, c = '';
  for (const [w, t, f] of bucati) {
    c += `<rect x="${x + 1}" y="2" width="${w - 2}" height="36" rx="4" fill="${f}" stroke="#fff" stroke-width="2"/><text x="${x + w / 2}" y="27" font-size="19" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="middle">${t}</text>`;
    x += w;
  }
  return { img: svg(c, W, 40), m: W, h: 40, W };
};
const X0 = 190; // de aici începe fiecare segment
const rand = (k, nume, bucati, y) => {
  const b = bara(bucati);
  return [{ k: `${k}n`, w: nume, m: 20, x: 95, y, c: '#fde68a' }, { k: `${k}b`, img: b.img, m: b.m, h: b.h, x: X0 + b.W / 2, y }];
};
// acolada din dreapta, de la rândul de sus (y1) la cel de jos (y2), cu totalul lângă ea
const acolada = (k, x, y1, y2, total) => {
  const H = y2 - y1 + 40, M = H / 2;
  const d = `M4,4 Q18,4 18,18 L18,${M - 10} Q18,${M} 30,${M} Q18,${M} 18,${M + 10} L18,${H - 18} Q18,${H - 4} 4,${H - 4}`;
  return [{ k: `${k}a`, img: svg(`<path d="${d}" fill="none" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/>`, 34, H), m: 34, h: H, x, y: (y1 + y2) / 2 }, { k: `${k}t`, w: total, m: 30, x: x + 58, y: (y1 + y2) / 2, c: '#fde68a' }];
};
const titlu = (w) => ({ k: 'titlu', w, box: true, bg: '#fef3c7', m: 20, x: 312, y: 40 });
const enunt = (p, randuri) => randuri.map((w, i) => ({ k: `${p}${i}`, w, box: true, bg: '#fef3c7', m: 20, x: 312, y: 70 + i * 55 }));
const seg = (n, w, t, f) => Array.from({ length: n }, () => [w, t, f]);

const G = '#fde68a', A = '#93c5fd', R = '#fca5a5', V = '#86efac', GRI = '#4b5563';
// segmentul unitate și ce construim din el
const INTRO = [
  ...rand('e1', 'unitatea', [[70, '', A]], 80),
  ...rand('e2', 'cu 30 mai mult', [[70, '', A], [30, '30', R]], 150),
  ...rand('e3', 'de 3 ori', seg(3, 70, '', A), 220),
  ...rand('e4', 'de 3 ori + 10', [...seg(3, 70, '', A), [25, '10', R]], 290),
];
// 1 250 de cărți; prima are cu 150 mai multe decât a doua
const CARTI = (fara = false, v = '?') => [titlu('1 250 de cărți · prima: cu 150 mai multe'),
  ...rand('ca', 'a doua', [[160, v, A]], 150), ...rand('cp', 'prima', [[160, v, A], [45, fara ? '' : '150', fara ? GRI : R]], 215), ...acolada('c', 410, 150, 215, '1 250')];
// 230 de pomi; merii: de 3 ori mai mulți decât prunii și încă 10
const LIVADA = (v = '?') => [titlu('230 de pomi · merii: de 3 ori mai mulți și încă 10'),
  ...rand('lp', 'pruni', [[70, v, V]], 150), ...rand('lm', 'meri', [...seg(3, 70, v, V), [20, '10', R]], 215), ...acolada('l', 445, 150, 215, '230')];
// 640 de lei; al doilea: de 2 ori primul; al treilea: cu 40 mai mult decât al doilea
const FRATI = [titlu('trei frați · împreună 640 de lei'),
  ...rand('f1', 'primul', [[75, '?', G]], 130), ...rand('f2', 'al doilea', seg(2, 75, '?', G), 195), ...rand('f3', 'al treilea', [...seg(2, 75, '?', G), [25, '40', R]], 260), ...acolada('f', 410, 130, 260, '640')];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi rezolvăm probleme cu metoda reprezentării grafice, numită și metoda figurativă. Lucrăm cu numere mai mari și cu legături mai încâlcite, pe care desenul le face limpezi.' },
  { c: 'C', poza: 'gandeste', t: 'Îmi amintesc din clasa a treia: fiecare număr devine un segment, iar segmentele egale le desenez la fel de lungi.' },
  { c: 'B', poza: 'arata', t: 'Exact. Partea cea mai mică o desenăm ca un singur segment: el este unitatea noastră. Celelalte numere le construim din segmente egale cu el și din bucăți în plus.', s: { obiecte: INTRO } },
  { c: 'B', q: { text: 'Un număr este de 2 ori mai mare decât altul și încă 5. Ce desenăm pentru el?', rostit: 'Un număr este de două ori mai mare decât altul și încă cinci. Ce desenăm pentru el?', var: ['două segmente și o bucată', 'două segmente', 'cinci segmente'], corect: 'două segmente și o bucată', bine: 'Corect! De două ori înseamnă două segmente egale cu unitatea, iar încă cinci este o bucată mică, în plus.', rau: 'De două ori mai mare înseamnă două segmente egale cu unitatea. Și încă cinci înseamnă o bucată în plus, la capăt.' } },

  // Sumă și diferență
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima problemă. Două biblioteci au împreună o mie două sute cincizeci de cărți. Prima are cu o sută cincizeci de cărți mai multe decât a doua. Câte cărți are fiecare bibliotecă?', s: { obiecte: enunt('b', ['📚 Două biblioteci au împreună 1 250 de cărți.', 'Prima are cu 150 de cărți mai multe decât a doua.', 'Câte cărți are fiecare bibliotecă?']) } },
  { c: 'B', poza: 'arata', t: 'A doua bibliotecă are mai puține cărți, deci ea primește segmentul unitate. Prima are un segment la fel de lung și o bucată de o sută cincizeci. Acolada arată totalul.', s: { obiecte: CARTI() } },
  { c: 'B', poza: 'arata', t: 'Scoatem bucata în plus și rămân două segmente egale. O mie două sute cincizeci minus o sută cincizeci egal o mie o sută.', s: { obiecte: CARTI(true), creta: ['1 250 − 150 = 1 100'], cretaY: 290 } },
  { c: 'B', q: { text: 'Câte cărți are a doua bibliotecă? 1 100 : 2 = ?', rostit: 'Două segmente egale fac o mie o sută. Câte cărți are a doua bibliotecă?', var: [550, 700, 600], corect: 550, bine: 'Bravo! Un segment înseamnă cinci sute cincizeci de cărți. Prima are cinci sute cincizeci plus o sută cincizeci, adică șapte sute.', rau: 'O mie o sută împărțit la doi egal cinci sute cincizeci. Atât are a doua bibliotecă, iar prima are cu o sută cincizeci mai mult: șapte sute.' } },
  { c: 'B', poza: 'bucuros', t: 'Verificăm ambele condiții. Suma: cinci sute cincizeci plus șapte sute egal o mie două sute cincizeci. Diferența: șapte sute minus cinci sute cincizeci egal o sută cincizeci. Se potrivesc amândouă!', s: { obiecte: [], creta: ['a doua: 1 100 : 2 = 550', 'prima: 550 + 150 = 700', 'suma: 550 + 700 = 1 250 ✓', 'diferența: 700 − 550 = 150 ✓'], cretaY: 80 } },

  // Ori mai mult și încă
  { cap: 2, c: 'B', poza: 'arata', t: 'A doua problemă. Într-o livadă sunt două sute treizeci de pomi, meri și pruni. Merii sunt de trei ori mai mulți decât prunii și încă zece. Câți meri și câți pruni sunt?', s: { obiecte: enunt('v', ['🌳 Într-o livadă sunt 230 de pomi: meri și pruni.', 'Merii sunt de 3 ori mai mulți decât prunii și încă 10.', 'Câți meri și câți pruni sunt?']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Prunii sunt mai puțini, deci au segmentul unitate. Merii au trei segmente la fel de lungi și încă o bucată de zece. Ce facem întâi?', s: { obiecte: LIVADA() } },
  { c: 'C', poza: 'gandeste', t: 'Scot bucata în plus! Două sute treizeci minus zece egal două sute douăzeci.', s: { creta: ['230 − 10 = 220'], cretaY: 290 } },
  { c: 'B', q: { text: 'Câți pruni sunt?', rostit: 'Au rămas două sute douăzeci, numai în segmente egale. Câți pruni sunt?', var: [55, 44, 110], corect: 55, bine: 'Corect! Sunt patru segmente egale: unul la pruni și trei la meri. Două sute douăzeci împărțit la patru egal cincizeci și cinci.', rau: 'Numără toate segmentele egale: unul la pruni și trei la meri, adică patru. Două sute douăzeci împărțit la patru egal cincizeci și cinci.' } },
  { c: 'B', poza: 'arata', t: 'Merii: trei ori cincizeci și cinci egal o sută șaizeci și cinci, plus zece, o sută șaptezeci și cinci. Verificăm: cincizeci și cinci plus o sută șaptezeci și cinci egal două sute treizeci.', s: { obiecte: LIVADA('55'), creta: ['meri: 3 × 55 + 10 = 175', 'verificare: 55 + 175 = 230 ✓'], cretaY: 270 } },

  // Încearcă tu
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încerci {singur}. Trei frați au strâns împreună șase sute patruzeci de lei. Al doilea are de două ori mai mult decât primul. Al treilea are cu patruzeci de lei mai mult decât al doilea. Privește desenul.', s: { obiecte: FRATI, creta: [] } },
  { c: 'B', q: { text: 'Câte segmente egale rămân după ce scoți bucata de 40?', rostit: 'Câte segmente egale rămân, după ce scoți bucata de patruzeci?', var: [5, 4, 3], corect: 5, bine: 'Corect! Unul la primul, două la al doilea și două la al treilea: cinci segmente egale. Ele fac șase sute patruzeci minus patruzeci, adică șase sute.', rau: 'Numără pe fiecare rând: unul, două și încă două. În total, cinci segmente egale, care fac șase sute.' }, s: { creta: ['640 − 40 = 600'], cretaY: 320 } },
  { c: 'B', q: { text: 'Câți lei are primul frate? 600 : 5 = ?', rostit: 'Cinci segmente egale fac șase sute. Câți lei are primul frate?', var: [120, 128, 150], corect: 120, bine: 'Bravo! Primul are o sută douăzeci de lei, al doilea două sute patruzeci, iar al treilea două sute optzeci. Împreună: șase sute patruzeci.', rau: 'Șase sute împărțit la cinci egal o sută douăzeci. Atât are primul frate. O sută douăzeci și opt iese dacă uiți să scoți bucata de patruzeci.' } },
  { c: 'B', q: { text: 'Suma a două numere este 1 000. Unul este cu 200 mai mic decât celălalt. Cel mic = ?', rostit: 'Suma a două numere este o mie. Unul este cu două sute mai mic decât celălalt. Care este numărul mic?', var: [400, 600, 500], corect: 400, bine: 'Perfect! Numărul mic are segmentul unitate. O mie minus două sute egal opt sute, iar opt sute împărțit la doi egal patru sute. Celălalt este șase sute.', rau: 'Cu două sute mai mic înseamnă că celălalt are o bucată de două sute în plus. Scoatem bucata: opt sute. Împărțim la doi: patru sute.' }, s: { obiecte: [], creta: ['suma = 1 000', 'diferența = 200'], cretaY: 120 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Desenez, scot bucățile în plus, număr segmentele egale, împart și la final verific.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte pașii metodei reprezentării grafice.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Metoda reprezentării grafice', randuri: ['Partea cea mai mică este segmentul unitate.', 'Celelalte numere le facem din segmente egale și bucăți în plus.', 'Scoatem bucățile în plus din total.', 'Împărțim ce rămâne la numărul segmentelor egale.', 'Verificăm toate condițiile din enunț.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Desenează segmentele. Scoate bucățile în plus, numără segmentele egale și împarte la ele.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Suma a două numere este 900. Unul e cu 100 mai mare. Cel mare = ?', 'Suma a două numere este nouă sute. Unul este cu o sută mai mare decât celălalt. Care este numărul mare?', 500, [400, 450]),
    e('Suma a două numere este 480. Unul e de 5 ori mai mare. Cel mic = ?', 'Suma a două numere este patru sute optzeci. Unul este de cinci ori mai mare decât celălalt. Care este numărul mic?', 80, [96, 400], 'De cinci ori mai mare: cinci segmente plus segmentul celui mic.'),
    e('🐑 O turmă are 350 de oi albe și negre. Albe: de 4 ori mai multe decât negrele și încă 15. Câte oi negre?', 'O turmă are trei sute cincizeci de oi albe și negre. Oile albe sunt de patru ori mai multe decât cele negre și încă cincisprezece. Câte oi negre sunt?', 67, [70, 283]),
    e('Diferența a două numere este 240. Unul e de 4 ori mai mare. Cel mic = ?', 'Diferența a două numere este două sute patruzeci. Unul este de patru ori mai mare decât celălalt. Care este numărul mic?', 80, [60, 320], 'Diferența este făcută doar din segmentele în plus ale numărului mare.'),
    e('Trei numere au suma 700. Al doilea e de 2 ori primul, al treilea de 4 ori primul. Primul = ?', 'Trei numere au suma șapte sute. Al doilea este de două ori mai mare decât primul, iar al treilea de patru ori mai mare decât primul. Care este primul număr?', 100, [140, 175], 'Numără segmentele de pe toate cele trei rânduri.'),
    e('Pentru „de 3 ori mai mult și încă 20” desenăm…', 'Pentru un număr de trei ori mai mare și încă douăzeci, ce desenăm?', 'trei segmente și o bucată', ['trei segmente', 'douăzeci de segmente'], 'De trei ori înseamnă trei segmente egale, iar și încă douăzeci este o bucată în plus.'),
  ];
}
