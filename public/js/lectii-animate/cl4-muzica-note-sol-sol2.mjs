// Muzică și mișcare, clasa a IV-a: Notele de la sol (octava mică) la sol2 – portativul și cheia sol (sol1 pe linia a doua);
// coborâm sub do1: si (sub prima linie suplimentară), la (pe a doua linie suplimentară), sol (sub ea), octava mică;
// urcăm peste do2: re2 (linia a patra), mi2 (spațiul al patrulea), fa2 (linia a cincea), sol2 (deasupra portativului);
// octava (opt note de la sol la sol); joc de recunoaștere a notelor scrise. Portativul e desenat (SVG). Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-note-sol-sol2', titlu: 'Notele de la sol (octava mică) la sol2', icon: '🎼', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['4-muzica-note-sol-sol2'] };
export const CAPITOLE = ['Pornim', 'Cheia sol', 'Coborâm sub do1', 'Urcăm până la sol2', 'Regula'];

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

// Numele notelor după poziție (−3 = sol din octava mică … 11 = sol2).
const NUME = { '-3': 'sol', '-2': 'la', '-1': 'si', 0: 'do1', 1: 're1', 2: 'mi1', 3: 'fa1', 4: 'sol1', 5: 'la1', 6: 'si1', 7: 'do2', 8: 're2', 9: 'mi2', 10: 'fa2', 11: 'sol2' };
// Un șir de note (pătrimi), cu etichetele lor; lum = pozițiile luminate; nume: false = etichetele „?”
const sir = (pozitii, x0, pas, lum = [], nume = true) => [
  PORT(pozitii.map((p, i) => N(p, x0 + i * pas, 'p', { l: lum.includes(p) }))),
  ...pozitii.map((p, i) => eti(`e${i}`, nume === true || (nume === 'lum' && !lum.includes(p)) ? NUME[p] : '?', x0 + i * pas, 285, lum.includes(p) ? GALBEN : undefined)),
];
// Toate cele cincisprezece note, cu etichetele pe două rânduri (să nu se calce).
const TOATE = [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const toate = (lum = []) => [
  PORT(TOATE.map((p, i) => N(p, 100 + i * 33, 'p', { l: lum.includes(p) }))),
  ...TOATE.map((p, i) => eti(`t${i}`, NUME[p], 100 + i * 33, i % 2 ? 318 : 285, lum.includes(p) ? GALBEN : undefined)),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Anul trecut ai citit notele de la do unu la do doi. Azi lărgim casa notelor: coborâm până la sol din octava mică și urcăm până la sol doi.', s: { obiecte: toate() } },
  { c: 'C', poza: 'gandeste', t: 'Mai sunt note și sub do de jos, și peste do de sus?' },
  { c: 'B', poza: 'arata', t: 'Da! Notele se repetă mereu în aceeași ordine: do, re, mi, fa, sol, la, si, apoi iar do. Ca să le deosebim, le punem un număr. Do unu este do de jos, iar do doi este do de sus.', s: { obiecte: sir([0, 1, 2, 3, 4, 5, 6, 7], 120, 60, [0, 7]) } },

  // Cheia sol
  { cap: 1, c: 'B', poza: 'arata', t: 'Reperul nostru rămâne cheia sol. Ea pornește de pe linia a doua, iar acolo stă sol unu. De la el urcăm sau coborâm câte o treaptă: de pe linie în spațiu, din spațiu pe linie.', s: { obiecte: [PORT([N(4, 300, 'p', { l: true })], { liniiLumina: [2] }), eti('e0', 'sol1', 300, 285, GALBEN)] } },
  { c: 'B', q: { text: 'Ce notă stă pe linia a treia, cu o treaptă peste la?', var: ['si', 'do', 'fa'], corect: 'si', bine: 'Corect! Sol pe linia a doua, la în spațiul al doilea, si pe linia a treia.', rau: 'Urcăm câte o treaptă de la sol: la în spațiul al doilea, apoi si pe linia a treia.' }, s: { obiecte: sir([4, 5, 6], 200, 100, [6], 'lum') } },

  // Coborâm sub do1
  { cap: 2, c: 'B', poza: 'arata', t: 'Do unu stă pe o linie suplimentară, sub portativ. Dacă mai coborâm o treaptă, ajungem la si, care stă chiar sub această linie, lipit de ea.', s: { obiecte: sir([1, 0, -1], 200, 100, [-1]) } },
  { c: 'B', poza: 'arata', t: 'Încă o treaptă mai jos, la stă pe a doua linie suplimentară. Iar sol, cel mai de jos, stă sub cele două linii suplimentare. Aceste trei note, sol, la și si, fac parte din octava mică.', s: { obiecte: sir([0, -1, -2, -3], 160, 100, [-1, -2, -3]) } },
  { c: 'C', poza: 'gandeste', t: 'Liniile suplimentare sunt ca niște trepte de scară puse sub portativ!' },
  { c: 'B', poza: 'bucuros', t: 'Frumos spus! Le desenăm scurte, doar sub nota care are nevoie de ele, ca să nu încurce restul portativului.' },
  { c: 'B', q: { text: 'Nota stă pe a doua linie suplimentară de sub portativ. Ce notă este?', var: ['la', 'sol', 'si'], corect: 'la', bine: 'Bravo! Pe a doua linie suplimentară stă la.', rau: 'Coborâm de la do: si stă sub prima linie suplimentară, iar la stă pe a doua.' }, s: { obiecte: [PORT([N(0, 200), N(-2, 380, 'p', { l: true })]), eti('e0', 'do1', 200), eti('e1', '?', 380, 285, GALBEN)] } },

  // Urcăm până la sol2
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum urcăm. Do doi stă în spațiul al treilea. Pe linia a patra stă re doi, în spațiul al patrulea stă mi doi, iar pe linia a cincea, cea de sus, stă fa doi.', s: { obiecte: sir([7, 8, 9, 10], 160, 100, [8, 9, 10]) } },
  { c: 'B', poza: 'arata', t: 'Ultima notă de azi, sol doi, stă deasupra liniei a cincea, lipită de ea. Așa avem două note sol pe portativ: sol unu pe linia a doua și sol doi deasupra portativului.', s: { obiecte: sir([4, 10, 11], 200, 120, [4, 11]) } },
  { c: 'C', poza: 'gandeste', t: 'Sol unu și sol doi au același nume, dar sol doi sună mai sus?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Sol doi sună cu o octavă mai sus. Cuvântul octavă vine de la opt: de la sol la următorul sol numărăm opt note. Sol, la, si, do, re, mi, fa, sol.', s: { obiecte: sir([4, 5, 6, 7, 8, 9, 10, 11], 120, 60, [4, 11]) } },
  { c: 'B', q: { text: 'Unde stă nota fa doi?', var: ['pe linia a cincea', 'în spațiul al patrulea', 'deasupra portativului'], corect: 'pe linia a cincea', bine: 'Corect! Fa doi stă pe linia de sus, iar sol doi, deasupra ei.', rau: 'Mi doi stă în spațiul al patrulea, fa doi pe linia a cincea, iar sol doi deasupra portativului.' }, s: { obiecte: [PORT([N(10, 300, 'p', { l: true })], { liniiLumina: [5] }), eti('e0', '?', 300, 285, GALBEN)] } },
  { c: 'B', poza: 'arata', t: 'Acum jucăm jocul recunoașterii. Îți arăt note deja scrise, iar tu le spui numele, pornind de la repere: sol unu pe linia a doua, do unu pe linia suplimentară, do doi în spațiul al treilea.', s: { obiecte: sir([0, 4, 7], 160, 140, [0, 4, 7]) } },
  { c: 'B', q: { text: 'Nota stă în spațiul al patrulea, deasupra lui re doi. Ce notă este?', var: ['mi', 'fa', 'do'], corect: 'mi', bine: 'Bravo! Este mi doi, o treaptă peste re doi.', rau: 'Re doi stă pe linia a patra. O treaptă mai sus, în spațiul al patrulea, stă mi doi.' }, s: { obiecte: [PORT([N(8, 200), N(9, 380, 'p', { l: true })]), eti('e0', 're2', 200), eti('e1', '?', 380, 285, GALBEN)] } },
  { c: 'B', q: { text: 'Și nota aceasta, de sub cele două linii suplimentare?', var: ['sol', 'la', 'do'], corect: 'sol', bine: 'Corect! Este sol din octava mică, cea mai de jos notă de azi.', rau: 'Pe a doua linie suplimentară stă la. Sub ea, cu o treaptă mai jos, stă sol din octava mică.' }, s: { obiecte: [PORT([N(-3, 300, 'p', { l: true })]), eti('e0', '?', 300, 285, GALBEN)] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte unde stau notele noi.', s: { obiecte: [], card: { titlu: '⭐ Notele de la sol la sol doi', randuri: ['Cheia sol: sol unu stă pe linia a doua.', 'Sub portativ: do unu, si, la și sol, cu linii suplimentare.', 'Sus: do doi, re doi, mi doi, fa doi, apoi sol doi deasupra.', 'Ordinea se repetă: do, re, mi, fa, sol, la, si, do.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Sol unu stă pe linia a doua. Sub do unu coborâm la si, la, sol, pe linii suplimentare. Peste do doi urcăm la re, mi, fa și sol doi.' });
  return [
    e('După cheia sol, ce notă stă pe linia a doua?', null, 'sol', ['la', 'mi']),
    e('Ce notă stă pe a doua linie suplimentară de jos?', null, 'la', ['sol', 'si']),
    e('Nota do2 stă...', 'Nota do doi stă...', 'în spațiul al treilea', ['pe linia a cincea', 'sub portativ']),
    e('Ce notă stă chiar sub prima linie suplimentară de jos, lipită de ea?', null, 'si', ['la', 're']),
    e('Ce notă stă pe linia a cincea?', null, 'fa', ['sol', 'mi']),
    e('Cuvântul octavă vine de la numărul...', null, 'opt', ['cinci', 'doi']),
    e('Nota care stă deasupra liniei a cincea este...', null, 'sol', ['la', 'do']),
  ];
}
