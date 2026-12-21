// Muzică și mișcare, clasa a IV-a (varianta Integrală): lecția întreagă despre alterații – ce știm deja (notele pe
// portativ cu cheia sol, clapele albe ale pianului, grupele de clape negre); tonul și semitonul (două semitonuri fac un
// ton; între mi și fa, între si și do este doar un semiton); diezul (urcă nota cu un semiton) și bemolul (o coboară cu un
// semiton); aceeași clapă neagră cu două nume (fa diez = sol bemol, do diez = re bemol); becarul (anulează alterația,
// nota redevine naturală); cum scriem (înaintea notei, pe linia sau în spațiul ei) și cum citim (după nume: fa diez);
// alterațiile accidentale (țin până la bara de măsură) și alterațiile de la cheie (țin tot cântecul; becarul le anulează
// până la bară); capcane: alterația schimbă înălțimea, nu tăria sau durata; stă exact pe locul notei; ordinea la citire;
// aplicăm: sol – fa diez – sol, jocul alterațiilor, clapele negre pe pian. Programa: alterații (diez, bemol, becar);
// exersarea notației înălțimilor cu alterații. Variantele De bază și Completă: cl4-muzica-alteratii(-complet).
// Portativul și pianul sunt desenate (SVG). Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-alteratii-integral', baza: 'cl4-muzica-alteratii', titlu: 'Alterațiile: diezul, bemolul, becarul', icon: '♯', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['4-muzica-alteratii'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Tonul și semitonul', 'Diezul și bemolul', 'Becarul', 'Scriem și citim alterațiile', 'La cheie sau lângă notă', 'Capcane', 'Aplicăm', 'Fișa lecției'];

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
// Fa diez lângă notă: ține până la bara de măsură.
const ACCIDENT = (aratat) => [PORT([N(3, 160, 'p', { a: '#' }), N(3, 260, 'p', { l: aratat === 1 }), N(3, 440, 'p', { l: aratat === 2 })], { bare: [340] }), eti('e0', 'fa diez', 160), eti('e1', aratat >= 2 ? 'fa diez' : '?', 260, 285, aratat === 1 ? GALBEN : undefined), eti('e2', aratat >= 3 ? 'fa' : '?', 440, 285, aratat === 2 ? GALBEN : undefined), et('m1', 'măsura întâi', 120, 330, '#fffbea', 16), et('m2', 'măsura a doua', 460, 330, '#fffbea', 16)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi parcurgem toată lecția despre alterații: trei semne mici care schimbă înălțimea notelor. Se numesc diezul, bemolul și becarul.', s: { obiecte: SEMNE } },
  { c: 'C', poza: 'gandeste', t: 'Clapele albe ale pianului le știu: do, re, mi, fa, sol, la, si. Dar clapele negre cum se numesc?' },
  { c: 'B', poza: 'bucuros', t: 'Chiar asta aflăm azi. Numele clapelor negre le dăm cu ajutorul alterațiilor. Întâi, ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Pe portativ, cu cheia sol, fiecare notă are locul ei. Pe linii stau mi, sol, si, re, fa. În spații stau fa, la, do, mi. Cu cât nota stă mai sus, cu atât sună mai înalt.', s: { obiecte: [PORT([0, 1, 2, 3, 4, 5, 6, 7].map((p, i) => N(p, 130 + i * 62))), ...['do1', 're1', 'mi1', 'fa1', 'sol1', 'la1', 'si1', 'do2'].map((w, i) => eti(`n${i}`, w, 130 + i * 62))] } },
  { c: 'B', poza: 'arata', t: 'Pe pian, clapele albe poartă numele celor șapte note. Clapele negre stau în grupe de câte două și de câte trei. Do stă chiar în stânga grupei de două clape negre.', s: { obiecte: [PIAN(['do']), et('g2', 'grupa de două', 192, 60, '#bfdbfe', 18), et('g3', 'grupa de trei', 402, 60, '#bfdbfe', 18)] } },
  { c: 'B', q: { text: 'Unde găsești nota do pe pian?', var: ['în stânga grupei de două clape negre', 'în dreapta grupei de trei clape negre', 'în mijlocul grupei de trei'], corect: 'în stânga grupei de două clape negre', bine: 'Corect! Do stă chiar înaintea celor două clape negre.', rau: 'Caută grupa de două clape negre. Clapa albă din stânga ei este do.' } },
  { c: 'B', q: { text: 'Câte clape negre sunt de la do până la si?', var: ['cinci', 'șapte', 'două'], corect: 'cinci', bine: 'Bravo! O grupă de două și una de trei: cinci clape negre.', rau: 'Clapele albe sunt șapte. Negre sunt două și încă trei, adică cinci.' } },

  // Tonul și semitonul
  { cap: 2, c: 'B', poza: 'arata', t: 'Semitonul este cea mai mică distanță dintre două sunete pe care o folosim. Pe pian, este drumul de la o clapă la vecina ei cea mai apropiată, albă sau neagră. Semiton înseamnă jumătate de ton.', s: { obiecte: [PIAN(['do', 'do#']), et('t1', 'do → clapa neagră: un semiton', 312, 60, GALBEN, 18)] } },
  { c: 'B', poza: 'arata', t: 'Două semitonuri fac un ton. De la do la re este un ton: un semiton până la clapa neagră și încă unul până la re.', s: { obiecte: [PIAN(['do', 'do#', 're']), et('t1', 'do → re: un ton', 312, 60)] } },
  { c: 'B', poza: 'arata', t: 'Dar privește: între mi și fa nu există clapă neagră. Nici între si și do. Acolo, de la o clapă albă la cealaltă este doar un semiton.', s: { obiecte: [PIAN(['mi', 'fa', 'si']), et('t1', 'mi → fa: un semiton', 250, 60, '#bfdbfe', 18), et('t2', 'si → do', 500, 60, '#bfdbfe', 18)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci de la mi la fa e mai aproape decât de la fa la sol?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Mi și fa sunt la un semiton, iar fa și sol, la un ton. Când cântăm de la do la do, între note vecine este câte un ton, în afară de mi și fa, si și do.', s: { obiecte: [], creta: ['do-re-mi: tonuri', 'mi-fa: semiton', 'fa-sol-la-si: tonuri', 'si-do: semiton'], cretaY: 90 } },
  { c: 'B', q: { text: 'Câte semitonuri fac un ton?', var: ['două', 'unul', 'patru'], corect: 'două', bine: 'Corect! Semitonul este jumătate de ton, deci două semitonuri fac un ton.', rau: 'Semiton înseamnă jumătate de ton. Două jumătăți fac un întreg: două semitonuri fac un ton.' } },
  { c: 'B', q: { text: 'Între ce clape albe vecine nu există clapă neagră?', var: ['si și do', 'do și re', 'la și si'], corect: 'si și do', bine: 'Bravo! Între si și do, ca și între mi și fa, este doar un semiton.', rau: 'Privește pianul: între si și do nu e nicio clapă neagră. La fel între mi și fa.' }, s: { obiecte: [PIAN([])], creta: [] } },

  // Diezul și bemolul
  { cap: 3, c: 'B', poza: 'arata', t: 'Alterațiile sunt semne care schimbă înălțimea unei note. Diezul seamănă cu un mic gard: două linii drepte și două oblice. El urcă nota cu un semiton. Fa cu diez se citește fa diez: clapa neagră din dreapta lui fa.', s: { obiecte: [PORT([N(3, 220), N(3, 400, 'p', { a: '#', l: true })]), eti('e0', 'fa', 220), eti('e1', 'fa diez', 400, 285, GALBEN)] } },
  { c: 'B', poza: 'arata', t: 'Bemolul seamănă cu un b mic. El coboară nota cu un semiton. Si cu bemol se citește si bemol: clapa neagră din stânga lui si.', s: { obiecte: [PORT([N(6, 220), N(6, 400, 'p', { a: 'b', l: true })]), eti('e0', 'si', 220), eti('e1', 'si bemol', 400, 285, GALBEN)] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci clapa neagră dintre fa și sol e fa diez sau sol bemol?' },
  { c: 'B', poza: 'bucuros', t: 'Amândouă! Urcând de la fa, o numim fa diez. Coborând de la sol, o numim sol bemol. Este aceeași clapă, cu două nume. La fel, clapa dintre do și re este do diez sau re bemol.', s: { obiecte: [PIAN(['fa', 'sol', 'fa#']), et('n1', 'fa diez', 250, 60), et('n2', 'sol bemol', 430, 60, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Ce face diezul pus în fața unei note?', var: ['o urcă cu un semiton', 'o coboară cu un semiton', 'o anulează'], corect: 'o urcă cu un semiton', bine: 'Corect! Diezul urcă nota cu o jumătate de ton.', rau: 'Bemolul coboară, becarul anulează, iar diezul urcă nota cu un semiton.' } },
  { c: 'B', q: { text: 'Clapa neagră din stânga lui si se numește...', var: ['si bemol', 'si diez', 'sol bemol'], corect: 'si bemol', bine: 'Bravo! Coborâm de la si cu un semiton: si bemol.', rau: 'Bemolul coboară. Clapa neagră aflată imediat sub si, în stânga lui, este si bemol.' }, s: { obiecte: [PIAN(['si'])] } },

  // Becarul
  { cap: 4, c: 'B', poza: 'arata', t: 'Becarul seamănă cu un pătrățel cu două codițe, una în sus și una în jos. El anulează diezul sau bemolul. Nota revine la sunetul ei natural, pe clapa albă.', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Iată: întâi fa diez. Apoi, fa cu becar. A doua notă este din nou fa natural, clapa albă.', s: { obiecte: [PORT([N(3, 200, 'p', { a: '#' }), N(3, 400, 'p', { a: 'n', l: true })]), eti('e0', 'fa diez', 200), eti('e1', 'fa natural', 400, 285, GALBEN)] } },
  { c: 'B', q: { text: 'Ce semn anulează un diez?', var: ['becarul', 'bemolul', 'încă un diez'], corect: 'becarul', bine: 'Corect! Becarul aduce nota înapoi la sunetul natural.', rau: 'Bemolul ar coborî nota. Becarul anulează diezul și aduce nota la sunetul natural.' } },
  { c: 'B', q: { text: 'Avem si bemol, apoi si cu becar. Ce cântăm a doua oară?', var: ['si natural', 'si bemol', 'do'], corect: 'si natural', bine: 'Bravo! Becarul a anulat bemolul.', rau: 'Becarul anulează bemolul. A doua oară cântăm si natural, pe clapa albă.' }, s: { obiecte: [PORT([N(6, 200, 'p', { a: 'b' }), N(6, 400, 'p', { a: 'n', l: true })]), eti('e0', 'si bemol', 200), eti('e1', '?', 400, 285, GALBEN)] } },

  // Scriem și citim alterațiile
  { cap: 5, c: 'B', poza: 'arata', t: 'Alterația se scrie în fața notei, pe aceeași linie sau în același spațiu cu capul notei. Dar se citește după numele notei. Nu spunem diez fa, ci fa diez.', s: { obiecte: [PORT([N(3, 300, 'p', { a: '#', l: true })]), et('c1', 'se citește: fa diez', 312, 300)] } },
  { c: 'B', poza: 'arata', t: 'Citim împreună patru note cu alterații. Întâi numele notei, apoi alterația. Prima: do unu, cu diez. Este do diez.', s: { obiecte: citire(1, 0) } },
  { c: 'B', q: { text: 'A doua notă stă pe linia întâi și are un bemol în față. Ce notă este?', var: ['mi bemol', 'mi diez', 'fa bemol'], corect: 'mi bemol', bine: 'Bravo! Pe linia întâi stă mi, iar bemolul îl coboară: mi bemol.', rau: 'Pe linia întâi stă mi. Semnul ca un b mic este bemolul, deci citim mi bemol.' }, s: { obiecte: citire(1, 1) } },
  { c: 'B', q: { text: 'A treia notă stă pe linia a doua, cu un diez. Ce notă este?', var: ['sol diez', 'sol bemol', 'la diez'], corect: 'sol diez', bine: 'Corect! Sol, urcat cu un semiton: sol diez.', rau: 'Pe linia a doua stă sol. Semnul ca un gard este diezul: sol diez.' }, s: { obiecte: citire(2, 2) } },
  { c: 'B', poza: 'arata', t: 'Ultima stă pe linia a treia, cu bemol: si bemol. Am citit toate patru! Acum scriem sol diez: întâi diezul pe linia a doua, apoi, imediat după el, capul notei pe aceeași linie.', s: { obiecte: citire(4, 3) } },

  // La cheie sau lângă notă
  { cap: 6, c: 'B', poza: 'arata', t: 'Alterația scrisă chiar lângă o notă se numește alterație accidentală. Ea ține până la bara de măsură, pentru toate notele cu același nume, de pe același loc.', s: { obiecte: ACCIDENT(0) } },
  { c: 'B', q: { text: 'În prima măsură avem fa diez, apoi încă un fa, fără semn. Ce cântăm la al doilea?', var: ['fa diez', 'fa natural', 'fa bemol'], corect: 'fa diez', bine: 'Corect! Diezul ține până la bara de măsură, deci și al doilea fa este fa diez.', rau: 'Alterația de lângă notă ține până la bara de măsură. Al doilea fa e în aceeași măsură, deci e tot fa diez.' }, s: { obiecte: ACCIDENT(1) } },
  { c: 'B', q: { text: 'După bara de măsură apare fa, fără niciun semn. Ce cântăm acolo?', var: ['fa natural', 'fa diez', 'fa bemol'], corect: 'fa natural', bine: 'Bravo! Bara de măsură a încheiat puterea diezului.', rau: 'Alterația ține doar până la bara de măsură. În măsura a doua, fa fără semn este fa natural.' }, s: { obiecte: ACCIDENT(2) } },
  { c: 'B', poza: 'arata', t: 'Alterațiile pot fi scrise și la cheie, la începutul fiecărui rând. Acestea țin pentru tot cântecul. Un diez la cheie pe linia a cincea, locul lui fa doi, face ca toate notele fa să fie fa diez, oriunde ar sta.', s: { obiecte: [PORT([N(3, 300), N(10, 420)], { extra: LA_CHEIE, liniiLumina: [5] }), eti('e0', 'fa diez', 300), eti('e1', 'fa diez', 420), et('ac', 'diez la cheie', 96, 300, GALBEN, 18)] } },
  { c: 'B', q: { text: 'La cheie este un diez pe linia lui fa. În cântec apare fa unu, fără semn. Cum îl cântăm?', var: ['fa diez', 'fa natural', 'fa bemol'], corect: 'fa diez', bine: 'Corect! Diezul de la cheie ține pentru toate notele fa, din tot cântecul.', rau: 'Alterația de la cheie ține pentru tot cântecul, pentru toate notele fa. Deci cântăm fa diez.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă vreau totuși un fa natural, într-un cântec cu diez la cheie?' },
  { c: 'B', poza: 'bucuros', t: 'Pui un becar în fața notei. Becarul anulează diezul de la cheie, dar numai până la bara de măsură. În măsura următoare, diezul de la cheie ține din nou.', s: { obiecte: [PORT([N(3, 300, 'p', { a: 'n', l: true })], { extra: LA_CHEIE }), eti('e0', 'fa natural', 300, 285, GALBEN)] } },

  // Capcane
  { cap: 7, c: 'C', poza: 'gandeste', t: 'Eu credeam că diezul face nota mai tare, ca un semn de exclamare!' },
  { c: 'B', poza: 'arata', t: 'Asta e prima capcană! Alterațiile schimbă doar înălțimea notei, nu tăria și nici durata ei. Pentru tare și încet avem nuanțele, piano și forte.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'Diezul face nota...', var: ['mai înaltă cu un semiton', 'mai tare', 'mai lungă'], corect: 'mai înaltă cu un semiton', bine: 'Bravo! Diezul schimbă înălțimea, nu tăria sau durata.', rau: 'Diezul nu schimbă nici tăria, nici durata. El urcă nota cu un semiton.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: alterația trebuie să stea exact pe linia sau în spațiul notei. Un diez mutat cu o treaptă mai sus sau mai jos ar privi altă notă.', s: { obiecte: [PORT([N(3, 320, 'p', { a: '#', l: true })]), eti('e0', 'fa diez', 320, 285, GALBEN)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: ordinea. Semnul stă în fața notei, dar la citire îl spunem după nume: mi bemol, sol diez.' },
  { c: 'B', q: { text: 'Cum citim nota mi cu un bemol în față?', var: ['mi bemol', 'bemol mi', 'mi becar'], corect: 'mi bemol', bine: 'Corect! Întâi numele notei, apoi alterația.', rau: 'Alterația se scrie înainte, dar se citește după numele notei: mi bemol.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum cântă cu mine: sol, fa diez, sol. Ascultă cât de aproape de sol este fa diez: doar un semiton. Parcă vrea să urce înapoi.', s: { obiecte: [PORT([N(4, 200), N(3, 320, 'p', { a: '#', l: true }), N(4, 440, 'd')], { finala: 540 }), eti('e0', 'sol', 200), eti('e1', 'fa diez', 320, 285, GALBEN), eti('e2', 'sol', 440)] } },
  { c: 'B', q: { text: 'Pe pian, clapa neagră dintre do și re se numește do diez sau...', var: ['re bemol', 'mi bemol', 'si bemol'], corect: 're bemol', bine: 'Bravo! Coborând de la re, aceeași clapă se numește re bemol.', rau: 'Clapa dintre do și re: urcând de la do este do diez, coborând de la re este re bemol.' }, s: { obiecte: [PIAN(['do', 're', 'do#'])] } },
  { c: 'B', poza: 'arata', t: 'Jocul alterațiilor! Stai cu brațele întinse în față. Când spun diez, ridică-le puțin. Când spun bemol, coboară-le puțin. Când spun becar, adu-le înapoi la mijloc.', s: { obiecte: SEMNE } },
  { c: 'C', poza: 'bucuros', t: 'Diez, sus! Bemol, jos! Becar, la mijloc! E ca un lift cu un singur etaj.' },
  { c: 'B', q: { text: 'Brațele sunt ridicate după diez. Ce semn le aduce înapoi la mijloc?', var: ['becarul', 'bemolul', 'încă un diez'], corect: 'becarul', bine: 'Bravo! Becarul anulează diezul.', rau: 'Bemolul ar coborî brațele sub mijloc. Becarul anulează diezul și ne aduce înapoi.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Semitonul: de la o clapă la vecina ei. Două semitonuri fac un ton.', 'Între mi și fa, între si și do: doar un semiton.', 'Diezul urcă nota cu un semiton. Bemolul o coboară cu un semiton.', 'Becarul anulează alterația: nota redevine naturală.', 'Se scrie în fața notei, se citește după: fa diez.', 'Lângă notă: ține până la bara de măsură. La cheie: tot cântecul.', 'O clapă neagră are două nume: fa diez sau sol bemol.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📚 Cuvinte noi', randuri: ['alterație: semn care schimbă înălțimea notei', 'semiton: jumătate de ton, cea mai mică distanță', 'diez: urcă nota; bemol: o coboară', 'becar: anulează alterația', 'natural: nota fără alterație, pe clapa albă'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Semitonul este distanța de la o clapă a pianului la vecina ei cea mai apropiată. Două semitonuri fac un ton.',
    'Între mi și fa și între si și do este doar un semiton (nu există clapă neagră).',
    'Diezul (♯) urcă nota cu un semiton. Bemolul (♭) o coboară cu un semiton.',
    'Becarul (♮) anulează diezul sau bemolul: nota redevine naturală.',
    'Alterația se scrie în fața notei, pe linia sau în spațiul ei, dar se citește după nume: fa diez, si bemol.',
    'Alterația de lângă notă (accidentală) ține până la bara de măsură. Alterația de la cheie ține tot cântecul.',
    'Aceeași clapă neagră are două nume: fa diez = sol bemol, do diez = re bemol.',
    'Alterațiile schimbă înălțimea notei, nu tăria și nici durata ei.',
  ],
  cuvinte: [
    { cuvant: 'alterație', sens: 'semn care schimbă înălțimea unei note' },
    { cuvant: 'semiton', sens: 'jumătate de ton; cea mai mică distanță dintre două clape vecine' },
    { cuvant: 'diez', sens: 'semnul care urcă nota cu un semiton' },
    { cuvant: 'bemol', sens: 'semnul care coboară nota cu un semiton' },
    { cuvant: 'becar', sens: 'semnul care anulează diezul sau bemolul' },
  ],
  intrebari: [
    { q: 'Ce face bemolul?', r: 'coboară nota cu un semiton' },
    { q: 'Cât ține un diez scris lângă o notă?', r: 'până la bara de măsură' },
    { q: 'Cum se mai numește clapa neagră fa diez?', r: 'sol bemol' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Diezul urcă nota cu un semiton, bemolul o coboară, becarul anulează alterația. Lângă notă, alterația ține până la bara de măsură.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Semnul ca un mic gard, care urcă nota, este...', null, 'diezul', ['bemolul', 'becarul']),
    e('Bemolul coboară nota cu...', null, 'un semiton', ['un ton', 'o octavă']),
    e('Ce semn anulează un bemol?', null, 'becarul', ['diezul', 'bara de măsură']),
    e('Două semitonuri fac...', null, 'un ton', ['o octavă', 'o măsură']),
    // mediu
    e('Între ce clape albe vecine nu există clapă neagră?', null, 'mi și fa', ['la și si', 'fa și sol']),
    e('Nota si cu bemol în față se citește...', null, 'si bemol', ['bemol si', 'si becar']),
    e('Clapa neagră dintre fa și sol se numește fa diez sau...', null, 'sol bemol', ['la bemol', 'mi diez']),
    e('Fa diez este clapa neagră din...', null, 'dreapta lui fa', ['stânga lui fa', 'stânga lui mi'], 'Diezul urcă, iar pe pian urcăm spre dreapta.'),
    e('Alterația se scrie...', null, 'în fața notei, pe locul ei', ['după notă', 'deasupra portativului'], 'Diezul sau bemolul stă înaintea notei, pe aceeași linie sau în același spațiu.'),
    // de gândire
    e('Un diez scris la cheie ține...', null, 'tot cântecul', ['o singură măsură', 'o singură notă'], 'Alterațiile de la cheie, de la începutul rândului, țin pentru tot cântecul.'),
    e('În aceeași măsură: fa diez, apoi fa fără semn. Al doilea este...', null, 'tot fa diez', ['fa natural', 'fa bemol'], 'Alterația de lângă notă ține până la bara de măsură.'),
    e('Alterațiile schimbă...', null, 'înălțimea notei', ['tăria notei', 'durata notei'], 'Diezul și bemolul mută nota mai sus sau mai jos cu un semiton.'),
    e('De la mi la fa este...', null, 'un semiton', ['un ton', 'două tonuri'], 'Între mi și fa nu e nicio clapă neagră.'),
    e('Diez la cheie pe linia lui fa. Vrei fa natural într-o măsură. Ce scrii?', null, 'un becar în fața notei', ['un alt diez', 'nimic'], 'Becarul anulează alterația de la cheie, până la bara de măsură.'),
  ];
}
