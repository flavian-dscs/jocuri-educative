// Muzică și mișcare, clasa a IV-a: Strofa, refrenul, repetiția și semnul de repetiție – legătura dintre text și melodie:
// strofele au aceeași melodie și versuri diferite, refrenul se repetă la fel (versuri și melodie); harta cântecului
// (S, R, S, R) și literele formei (A, B, A, B): repetiție și schimbare; semnul de repetiție (bara groasă, bara subțire și
// două puncte): ce e între semne se cântă de două ori; exemplu: „Frate Ioane” (tradițional) scris mai scurt.
// Cântec original pentru lecție: „Iarnă albă”, de Noti. Portativul e desenat (SVG). Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-strofa-refren-repetitie', titlu: 'Strofa, refrenul, repetiția și semnul de repetiție', icon: '🔁', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['4-muzica-strofa-refren-repetitie'] };
export const CAPITOLE = ['Pornim', 'Strofa și refrenul', 'Repetiție și schimbare', 'Semnul de repetiție', 'Regula'];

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

const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
const ALBT = (k, w, x, y, m = 22) => ({ k, w, m, c: ALB, x, y });
// Cântecul „Iarnă albă” (de Noti): două strofe și refrenul.
const S1 = ['Fulgii cad din cer ușor,', 'Fac pe jos un alb covor.'];
const S2 = ['Sania pornește-n zbor,', 'Râdem toți, cântăm în cor.'];
const RF = ['Iarnă albă, iarnă dragă,', 'Te-așteptăm o vară-ntreagă!'];
const text = (titlu, randuri, bg, y = 110) => [et('tt', titlu, 312, y - 50, bg, 24), ...randuri.map((r, i) => ALBT(`v${i}`, r, 312, y + i * 40))];
// Harta cântecului: S1 R S2 R, cu literele formei dedesubt (opțional).
const HARTA = [['h1', 'Strofa 1', GALBEN, 'A'], ['h2', 'Refren', ALBASTRU, 'B'], ['h3', 'Strofa 2', GALBEN, 'A'], ['h4', 'Refren', ALBASTRU, 'B']];
const harta = (litere = false, lum = []) => HARTA.flatMap(([k, w, bg, l], i) => [
  { ...et(k, w, 92 + i * 146, 150, bg, 22), lumina: lum.includes(i) },
  ...(i < 3 ? [{ k: `${k}s`, w: '➜', m: 26, c: ALB, x: 165 + i * 146, y: 150 }] : []),
  ...(litere ? [{ k: `${k}l`, w: l, m: 44, c: bg, x: 92 + i * 146, y: 235 }] : []),
]);
// „Frate Ioane”, primul rând, scris o dată, între semnele de repetiție.
const REPETAT = (lum = false) => [PORT([N(0, 190, 'p', { l: lum }), N(1, 250, 'p', { l: lum }), N(2, 310, 'p', { l: lum }), N(0, 370, 'p', { l: lum })], { masura: ['4', '4'], rep: [[125, 'start'], [430, 'stop']], x2: 470 }), eti('n0', 'do', 190), eti('n1', 're', 250), eti('n2', 'mi', 310), eti('n3', 'do', 370), et('x2', '× 2', 520, 150, GALBEN, 30)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi desenăm harta unui cântec. Aflăm care părți se repetă, care se schimbă și cum scriem o repetiție cu un singur semn.', s: { obiecte: harta() } },
  { c: 'C', poza: 'gandeste', t: 'Am observat că în multe cântece o parte revine iar și iar. Pe aceea o învăț cel mai repede!' },

  // Strofa și refrenul
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă cântecul meu, Iarnă albă. Prima parte se numește strofă: Fulgii cad din cer ușor, fac pe jos un alb covor.', s: { obiecte: text('Strofa 1', S1, GALBEN) } },
  { c: 'B', poza: 'arata', t: 'Urmează refrenul: Iarnă albă, iarnă dragă, te-așteptăm o vară-ntreagă! Refrenul vine după fiecare strofă, cu aceleași versuri și aceeași melodie.', s: { obiecte: text('Refren', RF, ALBASTRU) } },
  { c: 'B', poza: 'arata', t: 'A doua strofă are alte versuri: Sania pornește-n zbor, râdem toți, cântăm în cor. Dar melodia ei este aceeași ca la prima strofă. Apoi cântăm din nou refrenul.', s: { obiecte: text('Strofa 2', S2, GALBEN) } },
  { c: 'B', q: { text: 'Ce se schimbă de la o strofă la alta?', var: ['versurile', 'melodia', 'nimic'], corect: 'versurile', bine: 'Corect! Strofele au aceeași melodie, dar versuri noi.', rau: 'Melodia strofelor rămâne aceeași. Se schimbă doar versurile, ca povestea să meargă mai departe.' } },

  // Repetiție și schimbare
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum desenăm harta cântecului: strofa unu, refren, strofa doi, refren. Refrenul se repetă întocmai. Strofele se schimbă.', s: { obiecte: harta(false, [1, 3]) } },
  { c: 'B', poza: 'arata', t: 'Muzicienii notează părțile cu litere. Prima melodie o numesc A. O melodie nouă, diferită, o numesc B. Cântecul nostru are forma A, B, A, B. Repetiția ne ajută să ținem minte, iar schimbarea aduce ceva nou.', s: { obiecte: harta(true) } },
  { c: 'C', poza: 'gandeste', t: 'Strofele au versuri diferite, dar amândouă primesc litera A?' },
  { c: 'B', poza: 'bucuros', t: 'Da, pentru că literele arată melodia, nu versurile. Strofele au aceeași melodie, deci aceeași literă.' },
  { c: 'B', q: { text: 'Care parte a cântecului se repetă la fel, cu aceleași versuri?', var: ['refrenul', 'prima strofă', 'a doua strofă'], corect: 'refrenul', bine: 'Bravo! Refrenul se cântă la fel după fiecare strofă.', rau: 'Strofele își schimbă versurile. Refrenul revine întocmai, cu aceleași versuri și aceeași melodie.' }, s: { obiecte: harta(true) } },

  // Semnul de repetiție
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe portativ, o repetiție se poate scrie mai scurt, cu semnul de repetiție. Acesta e format dintr-o bară groasă, o bară subțire și două puncte, întoarse spre muzica de repetat.', s: { obiecte: REPETAT() } },
  { c: 'B', poza: 'arata', t: 'Ce stă între cele două semne se cântă de două ori. Uite primul rând din Frate Ioane: do, re, mi, do, scris o singură dată. Datorită semnului, îl cântăm de două ori.', s: { obiecte: REPETAT(true) } },
  { c: 'B', q: { text: 'De câte ori cântăm ce stă între semnele de repetiție?', var: ['de două ori', 'o dată', 'de patru ori'], corect: 'de două ori', bine: 'Corect! Semnul ne spune: încă o dată!', rau: 'Semnul de repetiție înseamnă: cântă încă o dată. Deci de două ori în total.' } },
  { c: 'C', poza: 'bucuros', t: 'Ce bine! Așa scriem mai puțin, dar cântăm la fel de mult.' },
  { c: 'B', q: { text: 'Cântecul are forma A, B, A, B. Câte melodii diferite are?', var: ['două', 'patru', 'una'], corect: 'două', bine: 'Bravo! Melodia A și melodia B, fiecare cântată de două ori.', rau: 'Literele la fel înseamnă aceeași melodie. Avem doar A și B, deci două melodii.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte forma cântecului.', s: { obiecte: [], card: { titlu: '⭐ Forma cântecului', randuri: ['Strofele: aceeași melodie, versuri diferite.', 'Refrenul: se repetă la fel după fiecare strofă.', 'Aceeași melodie: aceeași literă. Melodie nouă: altă literă.', 'Semnul de repetiție: ce e între semne se cântă de două ori.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Strofele au aceeași melodie și versuri diferite. Refrenul se repetă la fel. Ce e între semnele de repetiție se cântă de două ori.' });
  return [
    e('Partea care revine la fel după fiecare strofă este...', null, 'refrenul', ['strofa', 'introducerea']),
    e('Strofele unui cântec au...', null, 'aceeași melodie, versuri diferite', ['melodii diferite, aceleași versuri', 'totul diferit']),
    e('Semnul de repetiție are o bară groasă, o bară subțire și...', null, 'două puncte', ['o cheie sol', 'un diez']),
    e('Ce e între semnele de repetiție se cântă...', null, 'de două ori', ['o singură dată', 'de trei ori']),
    e('O melodie nouă, diferită de A, o notăm cu...', null, 'B', ['A', 'un număr']),
    e('Cântecul cu strofă, refren, strofă, refren are forma...', null, 'A, B, A, B', ['A, A, A, A', 'A, B, C, D']),
  ];
}
