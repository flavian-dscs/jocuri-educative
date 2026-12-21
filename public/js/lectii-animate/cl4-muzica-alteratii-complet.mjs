// Muzică și mișcare, clasa a IV-a (varianta Completă): Alterațiile, pe larg – clapele albe și negre; tonul și semitonul
// (între mi și fa, între si și do nu e clapă neagră); diezul (urcă un semiton), bemolul (coboară un semiton), becarul
// (anulează); aceeași clapă neagră cu două nume (fa diez = sol bemol, do diez = re bemol); exersăm: citim și scriem note
// cu alterații, le găsim pe pian; capcane: se scrie înainte, se citește după; alterația ține până la bara de măsură;
// alterația schimbă înălțimea, nu tăria; stă exact pe linia sau în spațiul notei; aplicăm: alterația de la cheie (fa diez
// pentru tot cântecul), sol – fa diez – sol cântat, jocul alterațiilor cu mișcare. Portativul și pianul sunt desenate (SVG).
// Varianta De bază: cl4-muzica-alteratii. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-alteratii-complet', baza: 'cl4-muzica-alteratii', titlu: 'Alterațiile: diezul, bemolul, becarul', icon: '♯', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['4-muzica-alteratii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// ---------- portativul desenat ----------
// Imaginea are 600 × 200; pe tablă stă cu colțul din stânga sus în (12, 50), deci x pe tablă = 12 + x din desen.
// Liniile: y = 140 (linia întâi), 120, 100, 80, 60 (linia a cincea). Poziția p: 0 = do1 (pe prima linie suplimentară de jos),
// −3 = sol din octava mică (sub a doua linie suplimentară), 4 = sol1 (linia a doua), 7 = do2, 11 = sol2 (deasupra liniei a cincea).
// Nota stă la y = 160 − 10p. Codița: în sus, în dreapta capului, sub si1 (p < 6); în jos, în stânga capului, de la si1 în sus.
const ALB = '#ffffff';
const GALBEN = '#fde68a';
const CHEIE = `<path d="M50 117 C44 113,38 120,42 127 C46 134,58 132,60 122 C62 108,46 100,36 110 C26 122,30 140,46 144 C66 146,74 124,62 106 C52 92,40 80,42 58 C44 40,58 34,60 46 C61 58,48 66,46 80 L52 158 C53 168,38 170,38 160" fill="none" stroke="${GALBEN}" stroke-width="4.5" stroke-linecap="round"/><circle cx="41" cy="159" r="5" fill="${GALBEN}"/>`;
const yP = (p) => 160 - p * 10;
const linie = (x1, x2, y1, y2, cul = ALB, g = 2.5) => `<line x1="${x1}" x2="${x2}" y1="${y1}" y2="${y2}" stroke="${cul}" stroke-width="${g}" stroke-linecap="round"/>`;
// liniile suplimentare de care are nevoie nota de pe poziția p
function suplim(p, x) {
  let c = '';
  for (let y = 160; y <= yP(p); y += 20) c += linie(x - 19, x + 19, y, y);
  for (let y = 40; y >= yP(p); y -= 20) c += linie(x - 19, x + 19, y, y);
  return c;
}
// alterațiile, desenate: # = diez, b = bemol, n = becar (centrul în x, y)
function alter(a, x, y, cul) {
  if (a === '#') return linie(x - 3, x - 3, y - 15, y + 17, cul) + linie(x + 4, x + 4, y - 17, y + 15, cul) + linie(x - 9, x + 10, y - 3, y - 8, cul, 4.5) + linie(x - 9, x + 10, y + 8, y + 3, cul, 4.5);
  if (a === 'b') return linie(x - 5, x - 5, y - 26, y + 7, cul) + `<path d="M${x - 5} ${y + 7} C${x + 13} ${y - 2},${x + 9} ${y - 13},${x - 5} ${y - 3}" fill="none" stroke="${cul}" stroke-width="3"/>`;
  return linie(x - 5, x - 5, y - 18, y + 7, cul) + linie(x + 5, x + 5, y - 7, y + 18, cul) + linie(x - 5, x + 5, y - 3, y - 7, cul, 4) + linie(x - 5, x + 5, y + 7, y + 3, cul, 4);
}
const capNota = (x, y, cul, gol) => (gol
  ? `<ellipse cx="${x}" cy="${y}" rx="10" ry="7" transform="rotate(-20 ${x} ${y})" fill="none" stroke="${cul}" stroke-width="3.5"/>`
  : `<ellipse cx="${x}" cy="${y}" rx="11" ry="8" transform="rotate(-20 ${x} ${y})" fill="${cul}"/>`);
// o notă: d = 'i' (întreagă), 'd' (doime), 'p' (pătrime), 'o' (optime cu steguleț); a = alterația din fața ei
function nota({ p, x, d = 'p', l, a }) {
  const cul = l ? GALBEN : ALB, y = yP(p), sus = p < 6;
  let c = suplim(p, x) + (a ? alter(a, x - 30, y, cul) : '');
  if (d === 'i') return c + `<ellipse cx="${x}" cy="${y}" rx="12" ry="8" fill="none" stroke="${cul}" stroke-width="4"/>`;
  c += capNota(x, y, cul, d === 'd');
  const sx = sus ? x + 10 : x - 10, y2 = sus ? y - 52 : y + 52;
  c += linie(sx, sx, sus ? y - 2 : y + 2, y2, cul);
  if (d === 'o') c += `<path d="M${sx} ${y2} C${sx + 2} ${y2 + (sus ? 14 : -14)},${sx + 16} ${y2 + (sus ? 18 : -18)},${sx + 12} ${y2 + (sus ? 36 : -36)}" fill="none" stroke="${cul}" stroke-width="3.5"/>`;
  return c;
}
// două optimi unite printr-o bară groasă
function pereche({ p, x, p2, x2, l }) {
  const cul = l ? GALBEN : ALB, sus = p + p2 < 12;
  let c = suplim(p, x) + suplim(p2, x2) + capNota(x, yP(p), cul) + capNota(x2, yP(p2), cul);
  if (sus) {
    const v = Math.min(yP(p), yP(p2)) - 50;
    return c + linie(x + 10, x + 10, yP(p) - 2, v, cul) + linie(x2 + 10, x2 + 10, yP(p2) - 2, v, cul) + `<line x1="${x + 9}" x2="${x2 + 11}" y1="${v + 3}" y2="${v + 3}" stroke="${cul}" stroke-width="7"/>`;
  }
  const v = Math.max(yP(p), yP(p2)) + 50;
  return c + linie(x - 10, x - 10, yP(p) + 2, v, cul) + linie(x2 - 10, x2 - 10, yP(p2) + 2, v, cul) + `<line x1="${x - 11}" x2="${x2 - 9}" y1="${v - 3}" y2="${v - 3}" stroke="${cul}" stroke-width="7"/>`;
}
// pauzele: d = 'p' (de pătrime) sau 'o' (de optime)
function pauza({ x, d = 'p', l }) {
  const cul = l ? GALBEN : ALB;
  if (d === 'p') return `<path d="M${x - 4} 75 L${x + 7} 89 L${x - 3} 101 L${x + 7} 114 C${x - 6} 107,${x - 8} 118,${x + 1} 127" fill="none" stroke="${cul}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  return `<circle cx="${x - 4}" cy="92" r="5" fill="${cul}"/><path d="M${x - 6} 95 C${x} 99,${x + 5} 96,${x + 9} 88 L${x} 121" fill="none" stroke="${cul}" stroke-width="3" stroke-linecap="round"/>`;
}
const N = (p, x, d = 'p', o = {}) => ({ t: 'n', p, x, d, ...o });
const O2 = (p, x, p2, x2, l) => ({ t: 'o2', p, x, p2, x2, l });
const R = (x, d = 'p', l) => ({ t: 'r', x, d, l });
// extra: alt desen SVG (de exemplu alterațiile de la cheie); masura: [sus, jos]; bare: barele de măsură; finala: bara dublă de la sfârșit; rep: [[x, 'start' | 'stop']] semnele de repetiție
function portativ(el = [], { bare = [], finala, masura, rep = [], cheie = true, x2 = 590, liniiLumina = [], masuraLumina, extra = '' } = {}) {
  let c = '';
  for (let i = 0; i < 5; i++) c += linie(10, x2, 140 - i * 20, 140 - i * 20, liniiLumina.includes(i + 1) ? GALBEN : ALB, liniiLumina.includes(i + 1) ? 4 : 2.5);
  if (cheie) c += CHEIE;
  if (masura) c += masura.map((n, i) => `<text x="92" y="${98 + i * 40}" font-size="44" font-family="Georgia, serif" font-weight="700" fill="${masuraLumina ? GALBEN : ALB}" text-anchor="middle">${n}</text>`).join('');
  for (const x of bare) c += linie(x, x, 60, 140);
  if (finala) c += linie(finala - 9, finala - 9, 60, 140) + `<line x1="${finala}" x2="${finala}" y1="60" y2="140" stroke="${ALB}" stroke-width="6"/>`;
  for (const [x, tip] of rep) {
    const s = tip === 'start' ? 1 : -1;
    c += `<line x1="${x}" x2="${x}" y1="60" y2="140" stroke="${GALBEN}" stroke-width="6"/>` + linie(x + 9 * s, x + 9 * s, 60, 140, GALBEN) + `<circle cx="${x + 18 * s}" cy="90" r="4.5" fill="${GALBEN}"/><circle cx="${x + 18 * s}" cy="110" r="4.5" fill="${GALBEN}"/>`;
  }
  c += extra;
  for (const o of el) c += o.t === 'n' ? nota(o) : o.t === 'o2' ? pereche(o) : pauza(o);
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 200">${c}</svg>`)}`;
}
const PORT = (el, opt) => ({ k: 'port', img: portativ(el, opt), m: 600, h: 200, x: 312, y: 150 });
// o etichetă sub o notă (x din desen), pe rândul y
const eti = (k, w, x, y = 285, bg) => ({ k, w, box: true, m: 18, x: 12 + x, y, ...(bg ? { bg } : {}) });

// ---------- pianul desenat: o octavă, de la do la si (424 × 180) ----------
// Pe tablă, la x = 312: clapa albă i are centrul la x = 131 + 60i, iar clapa neagră din stânga clapei albe i, la x = 102 + 60i.
const ALBE = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si'];
const NEGRE = [['do#', 1], ['re#', 2], ['fa#', 4], ['sol#', 5], ['la#', 6]];
function pian(lum = []) {
  let c = '';
  ALBE.forEach((n, i) => { c += `<rect x="${i * 60 + 2}" y="2" width="58" height="176" rx="6" fill="${lum.includes(n) ? GALBEN : '#fffdf5'}" stroke="#1f2937" stroke-width="3"/><text x="${i * 60 + 31}" y="164" font-size="20" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="middle">${n}</text>`; });
  for (const [n, i] of NEGRE) c += `<rect x="${i * 60 - 15}" y="2" width="34" height="108" rx="4" fill="${lum.includes(n) ? '#f59e0b' : '#1f2937'}" stroke="#111" stroke-width="2"/>`;
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 424 180">${c}</svg>`)}`;
}
const PIAN = (lum = []) => ({ k: 'pian', img: pian(lum), m: 424, h: 180, x: 312, y: 190 });
const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
const SEMNE = [PORT([N(5, 150, 'p', { a: '#' }), N(5, 330, 'p', { a: 'b' }), N(5, 510, 'p', { a: 'n' })], { cheie: false }), et('s1', 'diez', 132, 285), et('s2', 'bemol', 312, 285, '#bfdbfe'), et('s3', 'becar', 492, 285, '#bbf7d0')];
// Citim: do diez, mi bemol, sol diez, si bemol.
const CIT = [[0, '#', 'do diez'], [2, 'b', 'mi bemol'], [4, '#', 'sol diez'], [6, 'b', 'si bemol']];
const citire = (aratate, lum = -1) => [PORT(CIT.map(([p, a], i) => N(p, 150 + i * 120, 'p', { a, l: i === lum }))), ...CIT.map(([, , w], i) => eti(`c${i}`, i < aratate ? w : '?', 150 + i * 120, 285, i === lum ? GALBEN : undefined))];
// Diezul de la cheie: pe linia a cincea (fa2), chiar după cheie.
const LA_CHEIE = alter('#', 84, 60, GALBEN);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi aflăm cum se numesc clapele negre ale pianului și cum le scriem pe portativ. Ne ajută trei semne mici, dar foarte importante.', s: { obiecte: [PIAN()] } },
  { c: 'C', poza: 'gandeste', t: 'Clapele albe le știu: do, re, mi, fa, sol, la, si. Dar cele negre sunt mai puține și stau grupate!' },
  { c: 'B', poza: 'arata', t: 'Bine ai observat! Clapele negre stau în grupe de câte două și de câte trei. Do stă chiar în stânga grupului de două clape negre.', s: { obiecte: [PIAN(['do']), et('g2', 'grupa de 2', 192, 60, '#bfdbfe'), et('g3', 'grupa de 3', 402, 60, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Câte clape albe sunt de la do până la si?', var: ['șapte', 'cinci', 'opt'], corect: 'șapte', bine: 'Corect! Do, re, mi, fa, sol, la, si: șapte clape albe.', rau: 'Numără: do, re, mi, fa, sol, la, si. Sunt șapte. Clapele negre sunt cinci.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Distanța de la o clapă la vecina ei cea mai apropiată, albă sau neagră, se numește semiton, adică jumătate de ton. Două semitonuri fac un ton. De la do la re este un ton: do, clapa neagră, re.', s: { obiecte: [PIAN(['do', 're', 'do#']), et('t1', 'do → re: un ton', 312, 60)] } },
  { c: 'B', poza: 'arata', t: 'Dar privește: între mi și fa nu există clapă neagră. Nici între si și do. Acolo, de la o clapă albă la cealaltă este doar un semiton.', s: { obiecte: [PIAN(['mi', 'fa', 'si']), et('t2', 'mi → fa: un semiton', 260, 60, '#bfdbfe'), et('t3', 'si → do', 520, 60, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Între ce clape albe vecine nu există clapă neagră?', var: ['mi și fa', 'do și re', 'sol și la'], corect: 'mi și fa', bine: 'Bravo! Între mi și fa, ca și între si și do, este doar un semiton.', rau: 'Privește pianul: între mi și fa nu e nicio clapă neagră. La fel între si și do.' } },
  { c: 'B', poza: 'arata', t: 'Acum, cele trei semne, numite alterații. Diezul, ca un mic gard, urcă nota cu un semiton. Fa cu diez se citește fa diez și este clapa neagră din dreapta lui fa.', s: { obiecte: [PORT([N(3, 220), N(3, 400, 'p', { a: '#', l: true })]), eti('e0', 'fa', 220), eti('e1', 'fa diez', 400, 285, GALBEN)] } },
  { c: 'B', poza: 'arata', t: 'Bemolul, care seamănă cu un b mic, coboară nota cu un semiton. Si cu bemol se citește si bemol și este clapa neagră din stânga lui si.', s: { obiecte: [PORT([N(6, 220), N(6, 400, 'p', { a: 'b', l: true })]), eti('e0', 'si', 220), eti('e1', 'si bemol', 400, 285, GALBEN)] } },
  { c: 'B', poza: 'arata', t: 'Becarul, ca un pătrățel cu două codițe, anulează diezul sau bemolul. Nota revine la sunetul ei natural, pe clapa albă.', s: { obiecte: SEMNE } },
  { c: 'C', poza: 'gandeste', t: 'Atunci clapa neagră dintre fa și sol e fa diez sau sol bemol?' },
  { c: 'B', poza: 'bucuros', t: 'Amândouă! Urcând de la fa, o numim fa diez. Coborând de la sol, o numim sol bemol. Este aceeași clapă, cu două nume.', s: { obiecte: [PIAN(['fa', 'sol', 'fa#']), et('n1', 'fa diez', 250, 60), et('n2', 'sol bemol', 430, 60, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Ce face bemolul pus în fața unei note?', var: ['o coboară cu un semiton', 'o urcă cu un semiton', 'o anulează'], corect: 'o coboară cu un semiton', bine: 'Corect! Bemolul coboară nota cu o jumătate de ton.', rau: 'Diezul urcă, becarul anulează, iar bemolul coboară nota cu un semiton.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Citim împreună patru note cu alterații. Spunem întâi numele notei, apoi alterația. Prima: do unu, cu diez. Este do diez.', s: { obiecte: citire(1, 0) } },
  { c: 'B', q: { text: 'A doua notă stă pe linia întâi și are un bemol în față. Ce notă este?', var: ['mi bemol', 'mi diez', 'fa bemol'], corect: 'mi bemol', bine: 'Bravo! Pe linia întâi stă mi, iar bemolul îl coboară: mi bemol.', rau: 'Pe linia întâi stă mi. Semnul cu burtică este bemolul, deci citim mi bemol.' }, s: { obiecte: citire(1, 1) } },
  { c: 'B', q: { text: 'A treia notă stă pe linia a doua, cu un diez. Ce notă este?', var: ['sol diez', 'sol bemol', 'la diez'], corect: 'sol diez', bine: 'Corect! Sol, urcat cu un semiton: sol diez.', rau: 'Pe linia a doua stă sol. Semnul ca un gard este diezul: sol diez.' }, s: { obiecte: citire(2, 2) } },
  { c: 'B', poza: 'arata', t: 'Ultima stă pe linia a treia, cu bemol: si bemol. Am citit toate patru!', s: { obiecte: citire(4, 3) } },
  { c: 'B', poza: 'arata', t: 'Acum scriem. Ca să scriem sol diez, desenăm întâi diezul pe linia a doua, iar imediat după el, nota sol pe aceeași linie. Diezul și nota stau la aceeași înălțime.', s: { obiecte: [PORT([N(4, 320, 'p', { a: '#', l: true })], { liniiLumina: [2] }), eti('e0', 'sol diez', 320, 285, GALBEN)] } },
  { c: 'B', q: { text: 'Pe pian, clapa neagră dintre do și re se numește do diez sau...', var: ['re bemol', 'mi bemol', 'si bemol'], corect: 're bemol', bine: 'Bravo! Coborând de la re, aceeași clapă se numește re bemol.', rau: 'Clapa dintre do și re: urcând de la do este do diez, coborând de la re este re bemol.' }, s: { obiecte: [PIAN(['do', 're', 'do#'])] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: alterația se scrie înaintea notei, dar se citește după numele ei. Nu spunem diez fa, ci fa diez.', s: { obiecte: [PORT([N(3, 300, 'p', { a: '#', l: true })]), et('c1', 'se citește: fa diez', 312, 300)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: alterația scrisă lângă o notă ține doar până la bara de măsură. În măsura următoare, nota fără semn este iar naturală.', s: { obiecte: [PORT([N(3, 160, 'p', { a: '#' }), N(3, 260), N(3, 440, 'p', { l: true })], { bare: [340] }), eti('e0', 'fa diez', 160), eti('e1', 'fa diez', 260), eti('e2', 'fa', 440, 285, GALBEN)] } },
  { c: 'B', q: { text: 'În prima măsură avem fa diez. În măsura a doua, fa fără niciun semn. Ce cântăm acolo?', var: ['fa', 'fa diez', 'fa bemol'], corect: 'fa', bine: 'Corect! Bara de măsură a încheiat puterea diezului.', rau: 'Alterația ține doar până la bara de măsură. După ea, fa fără semn este fa natural.' } },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că diezul face nota mai tare, ca un semn de exclamare!' },
  { c: 'B', poza: 'arata', t: 'A treia capcană, chiar aceasta! Alterațiile schimbă doar înălțimea notei, nu și tăria ei. Pentru tare și încet avem nuanțele, piano și forte.' },
  { c: 'B', q: { text: 'Diezul face nota...', var: ['mai înaltă cu un semiton', 'mai tare', 'mai lungă'], corect: 'mai înaltă cu un semiton', bine: 'Bravo! Diezul schimbă înălțimea, nu tăria sau durata.', rau: 'Diezul nu schimbă nici tăria, nici durata. El urcă nota cu un semiton.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: alterația trebuie să stea exact pe linia sau în spațiul notei. Un diez mutat cu o treaptă mai sus ar privi altă notă.', s: { obiecte: [PORT([N(3, 320, 'p', { a: '#', l: true })], {}), eti('e0', 'fa diez', 320, 285, GALBEN)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'În multe cântece, alterația se scrie o singură dată, lângă cheie, la începutul fiecărui rând. Așa ține pentru tot cântecul. Un diez pe linia a cincea, unde stă fa doi, transformă toate notele fa în fa diez.', s: { obiecte: [PORT([N(3, 300), N(10, 420)], { extra: LA_CHEIE, liniiLumina: [5] }), eti('e0', 'fa diez', 300), eti('e1', 'fa diez', 420), et('ac', 'diez la cheie', 96, 300)] } },
  { c: 'B', q: { text: 'La cheie este un diez pe linia lui fa. În cântec apare fa unu, fără semn. Cum îl cântăm?', var: ['fa diez', 'fa', 'fa bemol'], corect: 'fa diez', bine: 'Corect! Diezul de la cheie ține pentru toate notele fa, din tot cântecul.', rau: 'Alterația de la cheie ține pentru tot cântecul, pentru toate notele fa. Deci cântăm fa diez.' } },
  { c: 'B', poza: 'arata', t: 'Acum cântă cu mine: sol, fa diez, sol. Ascultă cât de aproape de sol este fa diez: doar un semiton. Parcă vrea să urce înapoi.', s: { obiecte: [PORT([N(4, 200), N(3, 320, 'p', { a: '#', l: true }), N(4, 440, 'd')], { finala: 540 }), eti('e0', 'sol', 200), eti('e1', 'fa diez', 320, 285, GALBEN), eti('e2', 'sol', 440)] } },
  { c: 'B', poza: 'arata', t: 'Jocul alterațiilor! Stai cu brațele întinse în față. Când spun diez, ridică-le puțin. Când spun bemol, coboară-le puțin. Când spun becar, adu-le înapoi la mijloc.', s: { obiecte: SEMNE } },
  { c: 'C', poza: 'bucuros', t: 'Diez, sus! Bemol, jos! Becar, la mijloc! E ca un lift cu un singur etaj.' },
  { c: 'B', q: { text: 'Brațele sunt ridicate după diez. Ce semn le aduce înapoi la mijloc?', var: ['becarul', 'bemolul', 'încă un diez'], corect: 'becarul', bine: 'Bravo! Becarul anulează diezul.', rau: 'Bemolul ar coborî brațele sub mijloc. Becarul anulează diezul și ne aduce înapoi.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte alterațiile.', s: { obiecte: [], card: { titlu: '⭐ Alterațiile', randuri: ['Semitonul: de la o clapă la vecina ei. Două semitonuri fac un ton.', 'Diezul urcă nota cu un semiton. Bemolul o coboară cu un semiton.', 'Becarul anulează alterația: nota redevine naturală.', 'Se scrie în fața notei, se citește după: fa diez.', 'Lângă notă: ține până la bara de măsură. La cheie: tot cântecul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Diezul urcă nota cu un semiton, bemolul o coboară, becarul anulează alterația. Lângă notă, alterația ține până la bara de măsură.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Semnul ca un mic gard, care urcă nota, este...', null, 'diezul', ['bemolul', 'becarul']),
    e('Bemolul coboară nota cu...', null, 'un semiton', ['un ton', 'o octavă']),
    e('Două semitonuri fac...', null, 'un ton', ['o octavă', 'o măsură']),
    e('Între ce clape albe vecine nu există clapă neagră?', null, 'si și do', ['la și si', 'fa și sol']),
    e('Clapa neagră dintre fa și sol se numește fa diez sau...', null, 'sol bemol', ['la bemol', 'mi diez']),
    e('Nota si cu bemol în față se citește...', null, 'si bemol', ['bemol si', 'si becar']),
    e('Un diez scris la cheie ține...', null, 'tot cântecul', ['o singură măsură', 'o singură notă'], 'Alterațiile de la cheie, de la începutul rândului, țin pentru tot cântecul.'),
    e('Alterațiile schimbă...', null, 'înălțimea notei', ['tăria notei', 'durata notei'], 'Diezul și bemolul mută nota mai sus sau mai jos cu un semiton.'),
    e('Ce semn anulează un bemol?', null, 'becarul', ['diezul', 'bara de măsură']),
  ];
}
