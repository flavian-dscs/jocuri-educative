// Muzică și mișcare, clasa a IV-a: Alterațiile – clapele albe și negre ale pianului; semitonul (jumătate de ton);
// diezul urcă nota cu un semiton (fa diez: clapa neagră din dreapta lui fa); bemolul o coboară cu un semiton (si bemol:
// clapa neagră din stânga lui si); aceeași clapă neagră are două nume (fa diez = sol bemol); becarul anulează alterația;
// alterația se scrie în fața notei, pe linia sau în spațiul ei, și ține până la bara de măsură. Portativul și pianul sunt
// desenate (SVG). Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-alteratii', titlu: 'Alterațiile: diezul, bemolul, becarul', icon: '♯', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['4-muzica-alteratii'] };
export const CAPITOLE = ['Pornim', 'Diezul', 'Bemolul', 'Becarul', 'Regula'];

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
// Cele trei semne, mari, pe un portativ fără cheie.
const SEMNE = [PORT([N(5, 150, 'p', { a: '#' }), N(5, 330, 'p', { a: 'b' }), N(5, 510, 'p', { a: 'n' })], { cheie: false }), et('s1', 'diez', 132, 285), et('s2', 'bemol', 312, 285, '#bfdbfe'), et('s3', 'becar', 492, 285, '#bbf7d0')];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Privește pianul: are clape albe și clape negre. Clapele albe sunt notele pe care le știi: do, re, mi, fa, sol, la, si.', s: { obiecte: [PIAN()] } },
  { c: 'C', poza: 'gandeste', t: 'Și clapele negre? Ele nu au nume?' },
  { c: 'B', poza: 'arata', t: 'Clapele negre își iau numele de la vecinele lor albe, cu ajutorul a trei semne numite alterații: diezul, bemolul și becarul. Ele schimbă puțin înălțimea notei.', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Pe pian, distanța de la o clapă la vecina ei cea mai apropiată, albă sau neagră, se numește semiton, adică jumătate de ton. Este cel mai mic pas dintre două sunete pe pian.', s: { obiecte: [PIAN(['fa', 'fa#']), et('st', 'fa → fa diez: un semiton', 312, 60)] } },

  // Diezul
  { cap: 1, c: 'B', poza: 'arata', t: 'Diezul arată ca un mic gard, cu două linii în sus și două linii aplecate. Pus în fața unei note, o urcă cu un semiton. Fa cu diez în față se citește fa diez.', s: { obiecte: [PORT([N(3, 220), N(3, 400, 'p', { a: '#', l: true })]), eti('e0', 'fa', 220), eti('e1', 'fa diez', 400, 285, GALBEN)] } },
  { c: 'B', poza: 'arata', t: 'Pe pian, fa diez este clapa neagră din dreapta lui fa. Am urcat de pe fa pe clapa neagră de lângă el.', s: { obiecte: [PIAN(['fa', 'fa#']), et('fd', 'fa diez ↓', 342, 60)] } },
  { c: 'B', q: { text: 'Ce face diezul pus în fața unei note?', var: ['o urcă cu un semiton', 'o coboară cu un semiton', 'o face mai tare'], corect: 'o urcă cu un semiton', bine: 'Corect! Diezul urcă nota cu o jumătate de ton.', rau: 'Diezul schimbă înălțimea, nu tăria: el urcă nota cu un semiton.' } },

  // Bemolul
  { cap: 2, c: 'B', poza: 'arata', t: 'Bemolul seamănă cu un b mic. El face invers: coboară nota cu un semiton. Si cu bemol în față se citește si bemol.', s: { obiecte: [PORT([N(6, 220), N(6, 400, 'p', { a: 'b', l: true })]), eti('e0', 'si', 220), eti('e1', 'si bemol', 400, 285, GALBEN)] } },
  { c: 'B', poza: 'arata', t: 'Pe pian, si bemol este clapa neagră din stânga lui si. Am coborât de pe si pe clapa neagră de lângă el.', s: { obiecte: [PIAN(['si', 'la#']), et('sb', 'si bemol ↓', 462, 60, '#bfdbfe')] } },
  { c: 'C', poza: 'gandeste', t: 'Stai puțin! Clapa neagră dintre fa și sol poate fi fa diez, dar și sol bemol?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Dacă pornim de la fa și urcăm, o numim fa diez. Dacă pornim de la sol și coborâm, o numim sol bemol. Este aceeași clapă, cu două nume.', s: { obiecte: [PIAN(['fa', 'sol', 'fa#']), et('n1', 'fa diez', 250, 60), et('n2', 'sol bemol', 430, 60, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Cum citim nota si care are un bemol în față?', var: ['si bemol', 'bemol si', 'si diez'], corect: 'si bemol', bine: 'Bravo! Semnul se scrie în fața notei, dar îl spunem după nume: si bemol.', rau: 'Spunem întâi numele notei, apoi alterația: si bemol. Diezul ar fi urcat nota.' }, s: { obiecte: [PORT([N(6, 300, 'p', { a: 'b', l: true })]), eti('e0', '?', 300, 285, GALBEN)] } },

  // Becarul
  { cap: 3, c: 'B', poza: 'arata', t: 'Becarul arată ca un pătrățel cu două codițe. El anulează diezul sau bemolul: nota revine la sunetul ei natural, adică la clapa albă.', s: { obiecte: [PORT([N(3, 200, 'p', { a: '#' }), N(3, 400, 'p', { a: 'n', l: true })]), eti('e0', 'fa diez', 200), eti('e1', 'fa', 400, 285, GALBEN)] } },
  { c: 'B', poza: 'arata', t: 'Alterația se scrie în fața notei, pe aceeași linie sau în același spațiu cu ea. Ea ține până la bara de măsură: în măsura următoare, nota redevine naturală.', s: { obiecte: [PORT([N(3, 160, 'p', { a: '#', l: true }), N(3, 260, 'p', { l: true }), N(3, 440)], { bare: [340] }), eti('e0', 'fa diez', 160, 285, GALBEN), eti('e1', 'fa diez', 260, 285, GALBEN), eti('e2', 'fa', 440)] } },
  { c: 'B', q: { text: 'Ce semn anulează un diez sau un bemol?', var: ['becarul', 'bemolul', 'cheia sol'], corect: 'becarul', bine: 'Corect! Becarul întoarce nota la sunetul ei natural.', rau: 'Semnul care anulează alterația este becarul. Bemolul ar coborî nota.' }, s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'În aceeași măsură avem fa diez, apoi fa cu becar. Ce cântăm a doua oară?', var: ['fa', 'fa diez', 'sol'], corect: 'fa', bine: 'Bravo! Becarul a anulat diezul, așa că a doua notă este fa natural.', rau: 'Becarul anulează diezul. A doua notă se cântă fa, pe clapa albă.' }, s: { obiecte: [PORT([N(3, 200, 'p', { a: '#' }), N(3, 400, 'p', { a: 'n', l: true })]), eti('e0', 'fa diez', 200), eti('e1', '?', 400, 285, GALBEN)] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele trei alterații.', s: { obiecte: [], card: { titlu: '⭐ Alterațiile', randuri: ['Diezul urcă nota cu un semiton: fa diez.', 'Bemolul coboară nota cu un semiton: si bemol.', 'Becarul anulează alterația: nota redevine naturală.', 'Se scriu în fața notei și țin până la bara de măsură.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Diezul urcă nota cu un semiton, bemolul o coboară, iar becarul anulează alterația. Semnul se scrie în fața notei.' });
  return [
    e('Semnul care coboară nota cu un semiton este...', null, 'bemolul', ['diezul', 'becarul']),
    e('Semnul care urcă nota cu un semiton este...', null, 'diezul', ['bemolul', 'becarul']),
    e('Unde se scrie alterația?', null, 'în fața notei', ['după notă', 'deasupra portativului']),
    e('Pe pian, fa diez este clapa neagră...', null, 'din dreapta lui fa', ['din stânga lui fa', 'din dreapta lui si']),
    e('Un semiton înseamnă...', null, 'jumătate de ton', ['doi toni', 'o pauză scurtă']),
    e('Nota sol cu diez în față se citește...', null, 'sol diez', ['diez sol', 'sol bemol']),
    e('Alterația scrisă lângă o notă ține...', null, 'până la bara de măsură', ['tot cântecul', 'doar până la nota următoare']),
  ];
}
