// Muzică și mișcare, clasa a III-a: Portativul (cinci linii, patru spații, numărate de jos în sus), cheia sol
// (sol pe linia a doua) și notele de la do de jos (do1, pe linie suplimentară) la do de sus (do2, în spațiul al treilea);
// trucul liniilor (mi, sol, si) și al spațiilor (fa, la, do). Portativul e desenat (SVG). Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-muzica-portativul', titlu: 'Portativul și cheia sol', icon: '🎼', clasa: 3, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['3-muzica-portativul'] };
export const CAPITOLE = ['Pornim', 'Portativul', 'Cheia sol', 'De la do la do', 'Regula'];

// ---------- portativul desenat ----------
// Imaginea are 600 × 200; pe tablă stă cu colțul din stânga sus în (12, 50).
// Liniile: y = 140 (linia întâi), 120, 100, 80, 60 (linia a cincea). O notă pe poziția p (0 = do de jos ... 7 = do de sus) stă la y = 160 − 10p.
const ALB = '#ffffff';
const GALBEN = '#fde68a';
const CHEIE = `<path d="M50 117 C44 113,38 120,42 127 C46 134,58 132,60 122 C62 108,46 100,36 110 C26 122,30 140,46 144 C66 146,74 124,62 106 C52 92,40 80,42 58 C44 40,58 34,60 46 C61 58,48 66,46 80 L52 158 C53 168,38 170,38 160" fill="none" stroke="${GALBEN}" stroke-width="4.5" stroke-linecap="round"/><circle cx="41" cy="159" r="5" fill="${GALBEN}"/>`;
// note: [poziție, x, lumina?]
function portativ(note = [], { cheie = true, liniiLumina = [] } = {}) {
  let c = '';
  for (let i = 0; i < 5; i++) c += `<line x1="10" x2="560" y1="${140 - i * 20}" y2="${140 - i * 20}" stroke="${liniiLumina.includes(i + 1) ? GALBEN : ALB}" stroke-width="${liniiLumina.includes(i + 1) ? 4 : 2.5}"/>`;
  if (cheie) c += CHEIE;
  for (const [p, x, lum] of note) {
    const y = 160 - p * 10;
    const cul = lum ? GALBEN : ALB;
    if (p === 0) c += `<line x1="${x - 20}" x2="${x + 20}" y1="160" y2="160" stroke="${ALB}" stroke-width="2.5"/>`;
    c += `<ellipse cx="${x}" cy="${y}" rx="11" ry="8" transform="rotate(-20 ${x} ${y})" fill="${cul}"/>`;
    c += p < 6 ? `<line x1="${x + 10}" x2="${x + 10}" y1="${y - 2}" y2="${y - 52}" stroke="${cul}" stroke-width="2.5"/>` : `<line x1="${x - 10}" x2="${x - 10}" y1="${y + 2}" y2="${y + 52}" stroke="${cul}" stroke-width="2.5"/>`;
  }
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 200">${c}</svg>`)}`;
}
const PORT = (note, opt) => ({ k: 'port', img: portativ(note, opt), m: 600, h: 200, x: 312, y: 150 });
// Numele unei note, sub portativ, aliniat cu nota (x din desen).
const eti = (k, w, x, lum) => ({ k, w, box: true, m: 20, x: 12 + x, y: 285, ...(lum ? { bg: GALBEN } : {}) });
// Numerele liniilor sau ale spațiilor, în dreapta portativului.
const numere = (spatii) => [1, 2, 3, 4, 5].slice(0, spatii ? 4 : 5).map((n) => ({ k: `nr${n}`, w: String(n), m: 16, c: GALBEN, x: 596, y: 50 + (spatii ? 130 : 140) - (n - 1) * 20 }));

const NUME = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si', 'do'];
const X = [100, 160, 220, 280, 340, 400, 460, 520];
const gama = (lum = []) => NUME.map((_, p) => [p, X[p], lum.includes(p)]);
const etGama = (lum = []) => NUME.map((w, p) => eti(`e${p}`, w, X[p], lum.includes(p)));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi deja numele notelor. Azi aflăm unde se scriu: pe portativ, casa notelor.', s: { obiecte: [PORT([], { cheie: false })] } },
  { c: 'C', poza: 'gandeste', t: 'Notele au și o casă?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Portativul are cinci linii orizontale și paralele, la distanțe egale. Le numărăm de jos în sus: linia întâi e cea de jos, linia a cincea e cea de sus.', s: { obiecte: [PORT([], { cheie: false }), ...numere(false)] } },
  { c: 'B', poza: 'arata', t: 'Între linii sunt patru spații. Și pe ele le numărăm de jos în sus. O notă stă fie pe o linie, tăiată de ea pe mijloc, fie într-un spațiu, între două linii.', s: { obiecte: [PORT([[2, 200], [3, 400]], { cheie: false }), ...numere(true), eti('ea', 'pe linie', 200), eti('eb', 'în spațiu', 400)] } },
  { c: 'B', q: { text: 'Câte linii are portativul?', var: ['cinci', 'patru', 'șapte'], corect: 'cinci', bine: 'Corect! Cinci linii și, între ele, patru spații.', rau: 'Numărăm de jos în sus: unu, doi, trei, patru, cinci linii.' }, s: { obiecte: [PORT([], { cheie: false })] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La începutul portativului se scrie un semn încolăcit: cheia sol. Ea pornește de pe linia a doua și se învârte în jurul ei.', s: { obiecte: [PORT([], { liniiLumina: [2] }), { k: 'ch', w: 'cheia sol', box: true, bg: GALBEN, m: 22, x: 85, y: 285 }] } },
  { c: 'B', poza: 'arata', t: 'Așa ne spune cheia: pe linia a doua stă nota sol. Pornind de la sol, găsim toate celelalte note, urcând sau coborând câte o treaptă.', s: { obiecte: [PORT([[4, 340, true]], { liniiLumina: [2] }), eti('e4', 'sol', 340, true)] } },
  { c: 'C', poza: 'gandeste', t: 'O treaptă înseamnă de pe o linie în spațiul de lângă ea?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! De pe linie urcăm în spațiul de deasupra, apoi pe linia următoare, și tot așa. Deasupra lui sol, în spațiul al doilea, stă la. Pe linia a treia stă si.', s: { obiecte: [PORT([[4, 340], [5, 400, true], [6, 460, true]]), eti('e4', 'sol', 340), eti('e5', 'la', 400, true), eti('e6', 'si', 460, true)] } },
  { c: 'B', q: { text: 'După cheia sol, pe ce linie stă nota sol?', var: ['pe linia a doua', 'pe linia întâi', 'pe linia a cincea'], corect: 'pe linia a doua', bine: 'Corect! Cheia sol se învârte în jurul liniei a doua, iar acolo stă sol.', rau: 'Cheia sol pornește de pe linia a doua. Acolo stă nota sol.' }, s: { obiecte: [PORT([[4, 340, true]]), eti('e4', '?', 340, true)] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum coborâm de la sol. Sub el, în spațiul întâi, stă fa. Pe linia întâi stă mi. Sub linia întâi, lipit de ea, stă re.', s: { obiecte: [PORT([[1, 160, true], [2, 220, true], [3, 280, true], [4, 340]]), eti('e1', 're', 160, true), eti('e2', 'mi', 220, true), eti('e3', 'fa', 280, true), eti('e4', 'sol', 340)] } },
  { c: 'C', poza: 'gandeste', t: 'Și do? Nu mai are loc pe portativ!' },
  { c: 'B', poza: 'arata', t: 'Do de jos primește o linie mică, doar a lui, sub portativ. Se numește linie suplimentară și o desenăm doar când avem nevoie de ea.', s: { obiecte: [PORT([[0, 100, true], [1, 160], [2, 220], [3, 280], [4, 340]]), eti('e0', 'do', 100, true), eti('e1', 're', 160), eti('e2', 'mi', 220), eti('e3', 'fa', 280), eti('e4', 'sol', 340)] } },
  { c: 'B', q: { text: 'Unde se scrie do de jos?', var: ['pe o linie suplimentară', 'pe linia întâi', 'în spațiul al treilea'], corect: 'pe o linie suplimentară', bine: 'Bravo! Do de jos are linia lui mică, sub portativ.', rau: 'Do de jos nu încape pe portativ, așa că primește o linie suplimentară, sub el.' } },
  { c: 'B', poza: 'arata', t: 'Iar do de sus stă în spațiul al treilea, deasupra lui si. Uite toată gama Do pe portativ: do, re, mi, fa, sol, la, si, do. Notele urcă pe portativ la fel cum urcă vocea.', s: { obiecte: [PORT(gama([7])), ...etGama([7])] } },
  { c: 'B', q: { text: 'Ce notă stă pe linia întâi?', var: ['mi', 'do', 'fa'], corect: 'mi', bine: 'Corect! Pe linia întâi stă mi, iar sub ea stă re.', rau: 'Pe linia întâi stă mi. Fa stă deasupra ei, în spațiul întâi.' }, s: { obiecte: [PORT([[2, 220, true]]), eti('e2', '?', 220, true)] } },
  { c: 'B', poza: 'arata', t: 'Un truc de ținut minte: pe primele trei linii stau mi, sol, si. În primele trei spații stau fa, la, do. Le poți spune ca pe o numărătoare.', s: { obiecte: [PORT([[2, 160, true], [4, 230, true], [6, 300, true], [3, 400], [5, 460], [7, 520]]), eti('e2', 'mi', 160, true), eti('e4', 'sol', 230, true), eti('e6', 'si', 300, true), eti('e3', 'fa', 400), eti('e5', 'la', 460), eti('e7', 'do', 520), { k: 'tl', w: 'pe linii', m: 22, c: GALBEN, x: 242, y: 335 }, { k: 'ts', w: 'în spații', m: 22, c: ALB, x: 472, y: 335 }] } },
  { c: 'B', q: { text: 'O notă stă în spațiul al doilea, chiar deasupra lui sol. Ce notă este?', var: ['la', 'fa', 'si'], corect: 'la', bine: 'Bravo! Sol, apoi o treaptă mai sus: la.', rau: 'Deasupra lui sol, în spațiul al doilea, stă la.' }, s: { obiecte: [PORT([[4, 280], [5, 400, true]]), eti('e4', 'sol', 280), eti('e5', '?', 400, true)] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: notele se scriu pe portativ, iar cheia sol ne arată unde stă sol. De acolo le găsim pe toate.', s: { obiecte: [], card: { titlu: '⭐ Portativul', randuri: ['Cinci linii și patru spații, numărate de jos în sus', 'Cheia sol: pe linia a doua stă sol', 'Pe linii: mi, sol, si. În spații: fa, la, do', 'Do de jos stă pe o linie suplimentară'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Portativul are cinci linii și patru spații, numărate de jos în sus. Cheia sol arată că sol stă pe linia a doua.' });
  return [
    e('Câte spații are portativul?', null, 'patru', ['cinci', 'trei']),
    e('Semnul de la începutul portativului se numește...', null, 'cheia sol', ['gama Do', 'bară']),
    e('Liniile portativului se numără...', null, 'de jos în sus', ['de sus în jos', 'de la dreapta']),
    e('Ce notă stă pe linia a treia?', null, 'si', ['la', 'do']),
    e('Do de sus stă...', null, 'în spațiul al treilea', ['pe linia a cincea', 'sub portativ']),
    e('Nota fa stă...', null, 'în spațiul întâi', ['pe linia a doua', 'pe linia a patra']),
  ];
}
