// Muzică și mișcare, clasa a IV-a: Duratele notelor și ale pauzelor – timpul (bătaia egală); nota întreagă (patru timpi,
// cap gol, fără codiță), doimea (doi timpi, cap gol și codiță), pătrimea (un timp, cap plin și codiță), optimea (jumătate
// de timp, cu steguleț; două optimi unite printr-o bară = un timp); pauza de pătrime și pauza de optime; joc cu mișcare
// pe „Melc, melc, codobelc” (folclorul copiilor): pătrimea = un pas mare, două optimi = doi pași mici. Portativul e desenat
// (SVG). Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-durate-note-pauze', titlu: 'Duratele notelor și ale pauzelor', icon: '🎵', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['4-muzica-durate-note-pauze'] };
export const CAPITOLE = ['Pornim', 'Note lungi și scurte', 'Optimile', 'Pauzele', 'Regula'];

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

const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
// Cele patru durate, toate pe nota sol1; lum = indicele duratei luminate.
const DURATE = [['întreaga', '4 timpi'], ['doimea', '2 timpi'], ['pătrimea', '1 timp'], ['optimea', '½ timp']];
const durate = (cate = 4, lum = -1) => [
  PORT([N(4, 130, 'i'), N(4, 260, 'd'), N(4, 390, 'p'), N(4, 520, 'o')].slice(0, cate).map((o, i) => ({ ...o, l: i === lum }))),
  ...DURATE.slice(0, cate).flatMap(([a, b], i) => [eti(`d${i}`, a, 130 + i * 130, 285, i === lum ? GALBEN : undefined), { k: `t${i}`, w: b, m: 20, c: GALBEN, x: 142 + i * 130, y: 322 }]),
];
// „Melc, melc, codobelc”: ta, ta | ti-ti, ta
const MELC = [PORT([N(4, 140), N(4, 220), O2(4, 330, 4, 390, true), N(4, 470)], { masura: ['2', '4'], bare: [270], finala: 540 }), ...['Melc,', 'melc,', 'co-', 'do-', 'belc'].map((w, i) => ({ k: `m${i}`, w, m: 22, c: GALBEN, x: 12 + [140, 220, 330, 390, 470][i], y: 285 })), ...['ta', 'ta', 'ti', 'ti', 'ta'].map((w, i) => eti(`r${i}`, w, [140, 220, 330, 390, 470][i], 325))];
const PAUZE = [PORT([R(200, 'p', true), R(400, 'o', true)]), eti('p0', 'pauza de pătrime', 200), eti('p1', 'pauza de optime', 400), { k: 'p2', w: '1 timp', m: 20, c: GALBEN, x: 212, y: 322 }, { k: 'p3', w: '½ timp', m: 20, c: GALBEN, x: 412, y: 322 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Unele sunete țin mult, altele puțin. Cât ține un sunet se numește durată. Azi învățăm cum se scrie durata notelor și a tăcerilor din muzică.', s: { obiecte: durate() } },
  { c: 'C', poza: 'gandeste', t: 'Și cu ce măsurăm cât ține un sunet? Cu ceasul?' },
  { c: 'B', poza: 'arata', t: 'Cu timpi! Timpii sunt bătăi egale, ca tic-tacul unui ceas sau ca pașii la mers. Bate ușor cu palma pe bancă, rar și egal: unu, doi, trei, patru. Fiecare bătaie este un timp.', s: { obiecte: [{ k: 'ceas', e: '⏱️', m: 110, x: 312, y: 140 }, et('b', '👏 unu, doi, trei, patru', 312, 270)] } },

  // Note lungi și scurte
  { cap: 1, c: 'B', poza: 'arata', t: 'Pătrimea are capul plin și o codiță. Ea ține un timp. O spunem ta.', s: { obiecte: durate(3, 2) } },
  { c: 'B', poza: 'arata', t: 'Doimea are capul gol, doar conturat, și o codiță. Ține doi timpi: ta-a. Nota întreagă are capul gol și nu are codiță. Ține patru timpi: ta-a-a-a.', s: { obiecte: durate(3, 1) } },
  { c: 'C', poza: 'gandeste', t: 'Deci nota întreagă ține cât două doimi, iar o doime ține cât două pătrimi?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! O notă întreagă face cât două doimi sau cât patru pătrimi.', s: { obiecte: durate(3, 0) } },
  { c: 'B', q: { text: 'Nota cu capul gol și cu codiță este...', var: ['doimea', 'pătrimea', 'nota întreagă'], corect: 'doimea', bine: 'Corect! Doimea are capul gol și codiță și ține doi timpi.', rau: 'Capul gol cu codiță arată doimea. Nota întreagă nu are codiță, iar pătrimea are capul plin.' } },

  // Optimile
  { cap: 2, c: 'B', poza: 'arata', t: 'Optimea are capul plin, o codiță și un steguleț. Ea ține doar jumătate de timp. O spunem ti.', s: { obiecte: durate(4, 3) } },
  { c: 'B', poza: 'arata', t: 'Optimile vin adesea câte două, unite sus printr-o bară groasă în locul stegulețelor. Două optimi țin împreună un timp, cât o pătrime: ti-ti.', s: { obiecte: [PORT([N(4, 200), O2(4, 340, 4, 400, true)]), eti('a', 'ta', 200), eti('b', 'ti', 340, 285, GALBEN), eti('c', 'ti', 400, 285, GALBEN), { k: 'eg', w: '1 timp = 1 timp', m: 20, c: GALBEN, x: 312, y: 325 }] } },
  { c: 'B', poza: 'arata', t: 'Hai să mergem pe ritmul unei numărători populare pentru copii: Melc, melc, codobelc. La fiecare pătrime facem un pas mare. La cele două optimi facem doi pași mici și repezi.', s: { obiecte: MELC } },
  { c: 'C', poza: 'bucuros', t: 'Melc, melc: doi pași mari. Co-do: doi pași mici. Belc: încă un pas mare!' },
  { c: 'B', q: { text: 'Cât țin împreună două optimi?', var: ['un timp', 'doi timpi', 'patru timpi'], corect: 'un timp', bine: 'Bravo! Două optimi țin cât o pătrime: un timp.', rau: 'O optime ține jumătate de timp. Două jumătăți fac un timp întreg.' } },

  // Pauzele
  { cap: 3, c: 'B', poza: 'arata', t: 'Și tăcerea din muzică are durată. O tăcere măsurată se numește pauză. Pauza de pătrime arată ca un fulger mic și ține un timp. Pauza de optime arată ca un șapte cu un punct și ține jumătate de timp.', s: { obiecte: PAUZE } },
  { c: 'B', poza: 'arata', t: 'În timpul pauzei nu cântăm, dar continuăm să numărăm timpii în gând. Ascultă: ta, ta, ta, apoi taci un timp, ca la o respirație.', s: { obiecte: [PORT([N(4, 160), N(4, 260), N(4, 360), R(460, 'p', true)], { finala: 540 }), eti('a', 'ta', 160), eti('b', 'ta', 260), eti('c', 'ta', 360), eti('d', 'pauză', 460, 285, GALBEN)] } },
  { c: 'B', q: { text: 'Cât ține pauza de pătrime?', var: ['un timp', 'jumătate de timp', 'doi timpi'], corect: 'un timp', bine: 'Corect! Pauza de pătrime ține cât o pătrime: un timp.', rau: 'Pauza de pătrime ține la fel de mult ca pătrimea: un timp. Jumătate de timp ține pauza de optime.' }, s: { obiecte: PAUZE } },
  { c: 'B', q: { text: 'Care notă ține cel mai mult?', var: ['nota întreagă', 'doimea', 'optimea'], corect: 'nota întreagă', bine: 'Bravo! Nota întreagă ține patru timpi.', rau: 'Nota întreagă ține patru timpi, doimea doi, iar optimea doar jumătate de timp.' }, s: { obiecte: durate() } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte duratele.', s: { obiecte: [], card: { titlu: '⭐ Duratele', randuri: ['Nota întreagă: patru timpi. Doimea: doi timpi.', 'Pătrimea: un timp, ta. Două optimi: un timp, ti-ti.', 'Pauza de pătrime: un timp. Pauza de optime: jumătate de timp.', 'În pauză tăcem, dar numărăm timpii în gând.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Întreaga: patru timpi. Doimea: doi. Pătrimea: unul. Optimea: jumătate de timp. Pauzele țin la fel ca notele cu același nume.' });
  return [
    e('Câți timpi ține doimea?', null, 'doi', ['unul', 'patru']),
    e('Nota cu capul plin, codiță și steguleț este...', null, 'optimea', ['pătrimea', 'doimea']),
    e('Nota întreagă ține cât...', null, 'patru pătrimi', ['două pătrimi', 'o doime']),
    e('Pătrimea o spunem...', null, 'ta', ['ti', 'ta-a']),
    e('Pauza de optime ține...', null, 'jumătate de timp', ['un timp', 'doi timpi']),
    e('Nota cu capul gol și fără codiță este...', null, 'nota întreagă', ['doimea', 'pătrimea']),
    e('În timpul unei pauze...', null, 'tăcem, dar numărăm timpii', ['cântăm mai încet', 'ne oprim din numărat']),
  ];
}
