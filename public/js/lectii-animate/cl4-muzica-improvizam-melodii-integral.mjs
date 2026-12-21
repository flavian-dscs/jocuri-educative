// Muzică și mișcare, clasa a IV-a (varianta Integrală): Inventăm mici melodii – toată lecția, spusă concis.
// Ce știm deja: portativul și cheia sol, notele de la do1 la do2, duratele (pătrimea „ta”, optimile „ti-ti”, doimea
// „ta-a”), măsura de doi pătrimi. Improvizația (inventăm muzica pe loc), pornind de la un grup de sunete dat (sol, mi,
// la, ca în numărătorile copiilor; apoi do, re, mi, sol, la, fără semitonuri, fără fa și si). Motivul muzical: îl
// repetăm ca să-l ținem minte și îl schimbăm ca să fie interesant; jocul ecoului cu o notă schimbată. Pornim de la un
// ritm dat (ta, ta | ti-ti, ta): ritmul rămâne, înălțimile le alegem noi. Întrebarea (se oprește pe sol) și răspunsul
// (se întoarce acasă, pe do). Melodia asociată cu mișcarea: mâna urcă și coboară, jocul corpul-portativ (do pe
// genunchi, mi pe talie, sol pe umeri, la pe cap), lanțul melodiilor. Compunem pe calculator, cu un program de scris
// note (scriem, ascultăm, schimbăm, salvăm). Capcane: salturile mari, finalul neterminat, ritmul dat schimbat,
// harababura. Melodiile de pe tablă sunt inventate pentru lecție. Portativul e desenat (SVG), cu aceleași unelte ca la
// varianta Completă. Programa: 4-muzica-improvizam-melodii (3.3). Variantele De bază și Completă:
// cl4-muzica-improvizam-melodii(-complet). Profesor: Noti.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-improvizam-melodii-integral', baza: 'cl4-muzica-improvizam-melodii', titlu: 'Inventăm mici melodii', icon: '✨', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['4-muzica-improvizam-melodii'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Pornim de la sunete date', 'Motivul: repetăm și schimbăm', 'Pornim de la un ritm dat', 'Întrebare și răspuns', 'Melodia și mișcarea', 'Compunem pe calculator', 'Capcane', 'Fișa lecției'];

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
const sub = (k, w, x, y = 322) => ({ k, w, m: 20, c: GALBEN, x: 12 + x, y });
const NUME = { 0: 'do', 1: 're', 2: 'mi', 3: 'fa', 4: 'sol', 5: 'la', 6: 'si', 7: 'do' };

// ---------- tablele acestei lecții ----------
const TREI = [PORT([N(4, 200, 'p', { l: true }), N(2, 312, 'p', { l: true }), N(5, 424, 'p', { l: true })]), eti('a', 'sol', 200, 285, GALBEN), eti('b', 'mi', 312, 285, GALBEN), eti('c', 'la', 424, 285, GALBEN)];
const CINCI = [PORT([0, 1, 2, 4, 5].map((p, i) => N(p, 150 + i * 80, 'p', { l: true }))), ...[0, 1, 2, 4, 5].map((p, i) => eti(`c${i}`, NUME[p], 150 + i * 80, 285, GALBEN)), sub('f', 'fără fa și si', 310)];
// gama de la do1 la do2, ca să ne amintim locul notelor
const GAMA = (lum = []) => [PORT([0, 1, 2, 3, 4, 5, 6, 7].map((p) => N(p, 130 + p * 62, 'p', { l: lum.includes(p) }))), ...[0, 1, 2, 3, 4, 5, 6, 7].map((p) => eti(`g${p}`, NUME[p], 130 + p * 62, 285, lum.includes(p) ? GALBEN : undefined))];
// duratele știute: ta, ta | ti-ti, ta | ta-a, în măsura de doi pătrimi
const DURATE = [PORT([N(4, 150), N(4, 210), O2(4, 300, 4, 345), N(4, 405), N(4, 510, 'd')], { masura: ['2', '4'], bare: [255, 450], finala: 585 }),
  ...[['ta', 150], ['ta', 210], ['ti', 300], ['ti', 345], ['ta', 405], ['ta-a', 510]].map(([w, x], i) => sub(`d${i}`, w, x, 285)),
  et('t1', 'pătrimea: 1 timp', 130, 340, '#bfdbfe', 18), et('t2', 'două optimi: 1 timp', 330, 340, '#bbf7d0', 18), et('t3', 'doimea: 2 timpi', 520, 340, '#fecaca', 18)];
const SML = [PORT([N(4, 135), N(2, 185), O2(4, 245, 4, 280), N(2, 340), O2(5, 405, 5, 440), N(4, 500), N(2, 565, 'd')], { masura: ['2', '4'], bare: [215, 375, 530], finala: 595, x2: 600 }),
  ...[['sol', 135], ['mi', 185], ['sol sol', 262], ['mi', 340], ['la la', 422], ['sol', 500], ['mi', 565]].map(([w, x], i) => eti(`n${i}`, w, x))];
// motivul do-re mi, repetat, apoi schimbat (mai sus), apoi încheiat pe do
const MOTIV = (lum = []) => [PORT([O2(0, 130, 1, 160, lum.includes(0)), N(2, 205, 'p', { l: lum.includes(0) }), O2(0, 260, 1, 290, lum.includes(1)), N(2, 335, 'p', { l: lum.includes(1) }), O2(2, 390, 4, 420, lum.includes(2)), N(5, 465, 'p', { l: lum.includes(2) }), N(0, 545, 'd', { l: lum.includes(3) })], { masura: ['2', '4'], bare: [235, 365, 495], finala: 595, x2: 600 }),
  ...[['do re', 145], ['mi', 205], ['do re', 275], ['mi', 335], ['mi sol', 405], ['la', 465], ['do', 545]].map(([w, x], i) => eti(`m${i}`, w, x)),
  sub('s0', 'motivul', 175), sub('s1', 'repetat', 300), sub('s2', 'schimbat', 430), sub('s3', 'acasă', 545)];
// O frază pe ritmul ta, ta | ti-ti, ta: [p1, p2, p3, p4, p5]; lum = indicele notei luminate; ascunsa = nota cu „?”
const fraza = (p, lum = -1, ascunsa = -1) => [PORT([N(p[0], 160, 'p', { l: lum === 0 }), N(p[1], 240, 'p', { l: lum === 1 }), O2(p[2], 360, p[3], 410, lum === 2), N(p[4], 480, 'p', { l: lum === 4 })], { masura: ['2', '4'], bare: [300], finala: 560 }),
  ...[160, 240, 360, 410, 480].map((x, i) => eti(`r${i}`, i === ascunsa ? '?' : NUME[p[i]], x, 285, i === lum || (lum === 2 && i === 3) ? GALBEN : undefined)), ...['ta', 'ta', 'ti', 'ti', 'ta'].map((w, i) => sub(`s${i}`, w, [160, 240, 360, 410, 480][i]))];
const RITM = [et('b1', '👏 ta', 140, 170, '#bfdbfe', 28), et('b2', '👏 ta', 250, 170, '#bfdbfe', 28), { k: 'bara', w: '┃', c: ALB, m: 70, x: 320, y: 170 }, et('b3', '👏👏 ti-ti', 410, 170, '#bbf7d0', 28), et('b4', '👏 ta', 530, 170, '#bfdbfe', 28), et('t', 'patru timpi, cinci note', 312, 290, GALBEN, 22)];
const IR = (lum = []) => [PORT([N(0, 130), N(1, 180), O2(2, 235, 2, 265), N(4, 320, 'p', { l: lum.includes(0) }), N(5, 380), N(4, 430), O2(2, 485, 1, 515), N(0, 570, 'p', { l: lum.includes(1) })], { masura: ['2', '4'], bare: [210, 350, 460], finala: 595, x2: 600 }),
  ...[['do', 130], ['re', 180], ['mi mi', 250], ['sol', 320], ['la', 380], ['sol', 430], ['mi re', 500], ['do', 570]].map(([w, x], i) => eti(`n${i}`, w, x, 285, (i === 3 && lum.includes(0)) || (i === 7 && lum.includes(1)) ? GALBEN : undefined)),
  sub('q', 'întrebarea', 220), sub('r', 'răspunsul', 470)];
const SALTURI = [PORT([N(0, 160), N(5, 240, 'p', { l: true }), O2(1, 360, 7, 410, true), N(0, 480)], { masura: ['2', '4'], bare: [300], finala: 560 }), ...[['do', 160], ['la', 240], ['re', 360], ['do', 410], ['do', 480]].map(([w, x], i) => eti(`r${i}`, w, x))];
const CORP = [et('k4', 'la: mâinile pe cap', 312, 70, '#fecaca'), et('k3', 'sol: mâinile pe umeri', 312, 140, GALBEN), et('k2', 'mi: mâinile pe talie', 312, 210, '#bbf7d0'), et('k1', 'do: mâinile pe genunchi', 312, 280, '#bfdbfe')];
const LANT = [et('l1', '👧 măsura 1', 100, 160, '#fffbea'), et('l2', '👦 măsura 2', 250, 160, '#fffbea'), et('l3', '👧 măsura 3', 400, 160, '#fffbea'), et('l4', '👦 … pe do!', 540, 160)];
const PC = coloanaCuv([['p1', '1. Aleg durata notei'], ['p2', '2. O așez pe portativ'], ['p3', '3. Ascult ce am scris'], ['p4', '4. Schimb ce nu-mi place'], ['p5', '5. Salvez melodia']], 70, { m: 23, bg: GALBEN }, 62, 380);
const GRESELI = coloanaCuv([['x1', '❌ numai salturi mari'], ['x2', '❌ răspunsul nu ajunge pe do'], ['x3', '❌ schimb ritmul dat'], ['x4', '❌ toți deodată, fără să ascultăm']], 80, { m: 22, bg: '#fee2e2' }, 66);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi devii compozitor! Învățăm toată lecția despre cum inventăm mici melodii: pe loc, cântate, mișcate și scrise pe calculator. A inventa muzica pe loc se numește improvizație.', s: { obiecte: [{ k: 'st', e: '✨', m: 120, x: 312, y: 160 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă nu-mi vine nicio idee? Sau dacă sună urât?' },
  { c: 'B', poza: 'arata', t: 'Ca să nu ne pierdem, pornim mereu de la ceva dat: câteva sunete sau un ritm. Apoi ne jucăm: repetăm, schimbăm puțin, ascultăm. Iar o melodie se poate îmbunătăți oricând.' },
  { c: 'B', q: { text: 'Ce înseamnă să improvizezi?', var: ['să inventezi muzica pe loc', 'să citești o melodie scrisă', 'să cânți doar refrenul'], corect: 'să inventezi muzica pe loc', bine: 'Corect! Improvizația e muzică inventată chiar atunci.', rau: 'A improviza înseamnă a inventa muzica pe loc, nu a citi una deja scrisă.' } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne amintim ce știm. Melodia se scrie pe portativ, care are cinci linii, iar la început stă cheia sol. Notele urcă pe linii și în spații: do, re, mi, fa, sol, la, si, do.', s: { obiecte: GAMA() } },
  { c: 'B', poza: 'arata', t: 'Do stă pe prima linie suplimentară, sub portativ. Mi stă pe linia întâi, sol pe linia a doua, iar la în spațiul al doilea, deasupra lui sol.', s: { obiecte: GAMA([0, 2, 4, 5]) } },
  { c: 'B', poza: 'arata', t: 'Știm și duratele. Pătrimea ține un timp și o spunem ta. Două optimi țin împreună un timp: ti-ti. Doimea ține doi timpi: ta-a. În măsura de doi pătrimi, fiecare măsură are doi timpi, iar măsurile sunt despărțite de bare.', s: { obiecte: DURATE } },
  { c: 'C', poza: 'gandeste', t: 'Deci ti-ti e tot un timp, doar că bat de două ori mai repede!' },
  { c: 'B', q: { text: 'Cât ține împreună perechea de optimi, ti-ti?', var: ['un timp', 'doi timpi', 'jumătate de timp'], corect: 'un timp', bine: 'Bravo! Două optimi fac cât o pătrime: un timp.', rau: 'Fiecare optime ține jumătate de timp, deci perechea ti-ti ține un timp întreg, cât o pătrime.' }, s: { obiecte: DURATE } },
  { c: 'B', q: { text: 'Unde stă nota sol pe portativ?', var: ['pe linia a doua', 'pe linia întâi', 'în spațiul al doilea'], corect: 'pe linia a doua', bine: 'Corect! Cheia sol se încolăcește chiar pe linia lui sol, linia a doua.', rau: 'Pe linia întâi stă mi, în spațiul al doilea stă la. Sol stă pe linia a doua.' }, s: { obiecte: GAMA([4]) } },

  // Pornim de la sunete date
  { cap: 2, c: 'B', poza: 'arata', t: 'Prima cale: pornim de la un grup de sunete dat. De exemplu sol, mi și la. Cu ele sunt făcute multe numărători și strigături ale copiilor.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Iată o melodie inventată cu ele: sol, mi, sol-sol, mi, la-la, sol, mi. Am folosit doar sunetele date, le-am așezat cum am vrut, iar ritmul l-am ales noi.', s: { obiecte: SML } },
  { c: 'B', q: { text: 'Avem voie să folosim sol, mi și la. Ce notă NU folosim?', rostit: 'Avem voie să folosim sol, mi și la. Ce notă nu folosim?', var: ['fa', 'sol', 'la'], corect: 'fa', bine: 'Corect! Fa nu face parte din grupul dat.', rau: 'Grupul dat este sol, mi, la. Nota fa nu este în grup.' }, s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Acum adăugăm do și re. Cele cinci sunete, do, re, mi, sol și la, sună bine împreună, oricum le-am așeza, pentru că între ele nu sunt semitonuri. Lăsăm deoparte fa și si.', s: { obiecte: CINCI } },
  { c: 'B', q: { text: 'Ce sunete lăsăm deoparte din grupul celor cinci sunete?', var: ['fa și si', 'do și re', 'sol și la'], corect: 'fa și si', bine: 'Bravo! Ne jucăm doar cu do, re, mi, sol, la.', rau: 'Grupul are do, re, mi, sol, la. Am lăsat deoparte fa și si.' }, s: { obiecte: CINCI } },

  // Motivul: repetăm și schimbăm
  { cap: 3, c: 'B', poza: 'arata', t: 'O melodie se construiește din bucățele mici, numite motive. Motivul nostru este do-re, mi. Îl cântăm o dată, apoi îl repetăm, ca să-l țină minte toată lumea.', s: { obiecte: MOTIV([0, 1]) } },
  { c: 'B', poza: 'arata', t: 'Apoi îl schimbăm puțin: același ritm, dar mai sus, mi-sol, la. La sfârșit ne întoarcem acasă, pe do. Repetăm ca să ținem minte, schimbăm ca să fie interesant.', s: { obiecte: MOTIV([2, 3]) } },
  { c: 'B', q: { text: 'De ce repetăm motivul?', var: ['ca să-l ținem minte', 'ca să fie plictisitor', 'ca să umplem timpul'], corect: 'ca să-l ținem minte', bine: 'Corect! Repetarea ne ajută să recunoaștem melodia.', rau: 'Repetarea ajută urechea să țină minte melodia. Apoi o schimbăm puțin, ca să fie interesantă.' }, s: { obiecte: MOTIV([0, 1]) } },
  { c: 'B', poza: 'arata', t: 'Jocul ecoului: eu cânt o frază, tu o repeți, dar schimbi o singură notă. De exemplu, eu cânt do, re, mi-mi, sol, iar tu cânți do, re, mi-mi, la.', s: { obiecte: fraza([0, 1, 2, 2, 5], 4) } },
  { c: 'B', q: { text: 'Fraza a fost do, re, mi-mi, sol. Care dintre acestea este un ecou cu o singură notă schimbată?', var: ['do, re, mi-mi, la', 'la, sol, fa, re', 'do, do, do, do'], corect: 'do, re, mi-mi, la', bine: 'Bravo! Am schimbat doar ultima notă, sol în la.', rau: 'Ecoul păstrează fraza aproape la fel. În do, re, mi-mi, la s-a schimbat doar ultima notă.' } },

  // Pornim de la un ritm dat
  { cap: 4, c: 'B', poza: 'arata', t: 'A doua cale: pornim de la un ritm dat. De exemplu ta, ta, ti-ti, ta. Întâi îl batem din palme, ca să-l simțim: patru timpi, cinci bătăi.', s: { obiecte: RITM } },
  { c: 'B', poza: 'arata', t: 'Acum punem pe fiecare bătaie câte o notă aleasă de noi: do, re, mi-mi, sol. Ritmul rămâne, melodia e a noastră.', s: { obiecte: fraza([0, 1, 2, 2, 4]) } },
  { c: 'B', poza: 'arata', t: 'Pe același ritm, colegul tău poate inventa altă melodie: sol, mi, sol-sol, la. Ritmul e același, înălțimile sunt altele. Așa, dintr-un singur ritm se nasc multe melodii.', s: { obiecte: fraza([4, 2, 4, 4, 5]) } },
  { c: 'B', q: { text: 'Ritmul dat este ta, ta, ti-ti, ta. Câte note scriem?', var: ['cinci', 'patru', 'trei'], corect: 'cinci', bine: 'Bravo! Ta, ta, ti, ti, ta: cinci note în patru timpi.', rau: 'Numărăm fiecare silabă: ta, ta, ti, ti, ta. Sunt cinci note.' }, s: { obiecte: RITM } },
  { c: 'B', q: { text: 'Când ritmul este dat, ce avem voie să schimbăm?', var: ['înălțimile notelor', 'numărul de timpi', 'duratele notelor'], corect: 'înălțimile notelor', bine: 'Corect! Ritmul rămâne, notele le alegem noi.', rau: 'Ritmul dat se păstrează: aceleași durate, aceiași timpi. Schimbăm doar înălțimile, adică notele.' } },

  // Întrebare și răspuns
  { cap: 5, c: 'B', poza: 'arata', t: 'Un truc al compozitorilor: întrebarea și răspunsul. Prima frază se oprește pe sol, parcă în aer. A doua, pe același ritm, se întoarce acasă, pe do.', s: { obiecte: IR([0, 1]) } },
  { c: 'C', poza: 'gandeste', t: 'Întrebarea parcă ridică din umeri și așteaptă. Răspunsul se așază liniștit pe scaun!' },
  { c: 'B', poza: 'bucuros', t: 'Exact așa se simte! Pe sol, melodia rămâne în aer. Pe do, se odihnește, ca o propoziție care se termină cu punct.', s: { obiecte: IR([1]) } },
  { c: 'B', poza: 'arata', t: 'Compunem împreună un răspuns. Întrebarea a fost do, re, mi-mi, sol. Răspunsul începe cu la, sol, mi-re. Ce notă alegem la sfârșit, ca să sune încheiat?', s: { obiecte: fraza([5, 4, 2, 1, 0], 4, 4) } },
  { c: 'B', q: { text: 'Ce notă punem la sfârșitul răspunsului?', var: ['do', 'sol', 're'], corect: 'do', bine: 'Corect! Pe do, melodia ajunge acasă.', rau: 'Ca răspunsul să sune încheiat, ne întoarcem pe do. Pe sol sau pe re, ar suna încă neterminat.' } },
  { c: 'B', q: { text: 'Pe ce notă se oprește, de obicei, întrebarea?', var: ['pe sol', 'pe do', 'pe fa'], corect: 'pe sol', bine: 'Bravo! Pe sol, melodia rămâne în aer și așteaptă răspunsul.', rau: 'Întrebarea se oprește pe sol, ca să aștepte un răspuns. Pe do se termină răspunsul.' }, s: { obiecte: IR([0]) } },

  // Melodia și mișcarea
  { cap: 6, c: 'B', poza: 'arata', t: 'Melodia o putem arăta și cu corpul. Când melodia urcă, ridicăm mâna. Când coboară, o coborâm. La sfârșitul răspunsului, pe do, punem mâna jos, ca pe un punct.', s: { obiecte: IR([0, 1]) } },
  { c: 'B', poza: 'arata', t: 'Jocul corpul-portativ: fiecare sunet are un loc pe corp. Do pe genunchi, mi pe talie, sol pe umeri, la pe cap. Cântă și arată cu mâinile: vezi cu ochii cum urcă și coboară melodia ta.', s: { obiecte: CORP } },
  { c: 'B', q: { text: 'În jocul corpul-portativ, unde punem mâinile la sol?', var: ['pe umeri', 'pe genunchi', 'pe cap'], corect: 'pe umeri', bine: 'Bravo! Sol e pe umeri, mai sus decât mi, dar mai jos decât la.', rau: 'Do pe genunchi, mi pe talie, sol pe umeri, la pe cap.' }, s: { obiecte: CORP } },
  { c: 'B', poza: 'arata', t: 'Jucăm și lanțul melodiilor. Primul copil improvizează o măsură, cu do, re, mi, sol, la, și o arată cu mâinile. Următorul continuă cu încă o măsură, și tot așa. Ultimul din lanț încheie pe do.', s: { obiecte: LANT } },
  { c: 'B', q: { text: 'Melodia coboară de la nota la până la do. Ce face mâna în jocul corpul-portativ?', var: ['coboară de pe cap pe genunchi', 'urcă de pe genunchi pe cap', 'stă pe loc'], corect: 'coboară de pe cap pe genunchi', bine: 'Corect! Mâna coboară odată cu melodia.', rau: 'La este pe cap, do pe genunchi. Când melodia coboară de la nota la până la do, mâna coboară de pe cap pe genunchi.' }, s: { obiecte: CORP } },

  // Compunem pe calculator
  { cap: 7, c: 'B', poza: 'arata', t: 'Melodiile le putem scrie și pe calculator sau pe tabletă, cu un program de scris note. Alegem durata notei, o așezăm pe portativ, ascultăm ce am scris, schimbăm ce nu ne place și salvăm melodia.', s: { obiecte: [{ k: 'pc', e: '💻', m: 110, x: 120, y: 190 }, ...PC] } },
  { c: 'B', poza: 'arata', t: 'Programul cântă exact ce am scris, așa că auzim imediat dacă o notă e greșită sau dacă melodia nu se termină pe do. Putem alege și instrumentul care cântă: un pian, un flaut, o vioară.', s: { obiecte: [{ k: 'pc', e: '💻', m: 110, x: 120, y: 190 }, ...cu(PC, ['p3', 'p4'], { lumina: true })] } },
  { c: 'B', q: { text: 'Pe calculator, după ce am așezat notele, ce facem?', var: ['le ascultăm și schimbăm ce nu ne place', 'le ștergem imediat', 'nu le mai ascultăm'], corect: 'le ascultăm și schimbăm ce nu ne place', bine: 'Corect! Scriem, ascultăm, îmbunătățim.', rau: 'Programul ne lasă să ascultăm ce am scris. Ascultăm și schimbăm ce nu ne place.' } },
  { c: 'C', poza: 'bucuros', t: 'Am scris întrebarea și răspunsul pe tabletă și le-am ascultat cu un flaut. Sună ca un cântec adevărat!' },

  // Capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: prea multe salturi mari. O melodie care sare mereu de jos până sus e greu de cântat și de ținut minte. Pașii mici, între note vecine, sunt mai cântabili. Un salt din când în când, da!', s: { obiecte: SALTURI } },
  { c: 'B', poza: 'arata', t: 'A doua: un răspuns care se oprește pe re sau pe sol sună neterminat. A treia: când ritmul e dat, îl păstrăm întocmai. Dacă adăugăm note, măsura ar avea prea mulți timpi.', s: { obiecte: cu(GRESELI, ['x2', 'x3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă toată clasa improvizează deodată, nu iese o harababură?' },
  { c: 'B', poza: 'bucuros', t: 'Aceasta e a patra capcană! Improvizația nu înseamnă harababură. Ne ascultăm unii pe alții, intrăm pe rând și păstrăm timpii. Așa iese muzică, nu gălăgie.', s: { obiecte: cu(GRESELI, ['x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care melodie e mai ușor de cântat?', var: ['una cu pași mici și un salt mic', 'una numai cu salturi mari', 'una fără nicio notă vecină'], corect: 'una cu pași mici și un salt mic', bine: 'Bravo! Pașii mici fac melodia cântabilă.', rau: 'Salturile mari, unul după altul, sunt greu de cântat. Pașii mici, cu un salt din când în când, sună bine.' } },
  { c: 'B', q: { text: 'Un răspuns se termină pe re. Cum sună?', var: ['neterminat', 'încheiat', 'mai tare'], corect: 'neterminat', bine: 'Corect! Ca să sune încheiat, îl ducem acasă, pe do.', rau: 'Pe re, melodia parcă mai are ceva de spus. Ca să sune încheiat, răspunsul se termină pe do.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Improvizația înseamnă să inventăm muzica pe loc.', 'Pornim de la sunete date, ca do, re, mi, sol, la, fără fa și si.', 'Sau pornim de la un ritm dat: ritmul rămâne, notele le alegem noi.', 'Motivul: îl repetăm ca să-l ținem minte, îl schimbăm ca să fie interesant.', 'Întrebarea se oprește pe sol, răspunsul se întoarce pe do.', 'Mâna urcă și coboară cu melodia: do pe genunchi, la pe cap.', 'Pe calculator: scriem, ascultăm, schimbăm, salvăm.'] } } },
  { c: 'B', poza: 'arata', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Improvizație: muzică inventată pe loc.', 'Motiv: o bucățică scurtă de melodie, care se repetă.', 'Frază muzicală: o parte de melodie, ca o propoziție.', 'Compozitor: cel care inventează și scrie muzică.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Improvizația înseamnă să inventăm muzica pe loc.',
    'Pornim de la un grup de sunete dat (sol, mi, la sau do, re, mi, sol, la – fără fa și si) sau de la un ritm dat.',
    'Ritmul dat îl păstrăm întocmai (aceiași timpi, aceleași durate); schimbăm doar înălțimile notelor.',
    'Motivul este o bucățică scurtă de melodie: îl repetăm ca să-l ținem minte și îl schimbăm puțin ca să fie interesant.',
    'Întrebarea muzicală se oprește pe sol; răspunsul se întoarce acasă, pe do.',
    'Asociem melodia cu mișcarea: mâna urcă și coboară; corpul-portativ: do – genunchi, mi – talie, sol – umeri, la – cap.',
    'Pe calculator, cu un program de scris note: scriem, ascultăm, schimbăm ce nu ne place, salvăm.',
    'Melodiile cântabile au mai ales pași mici; când improvizăm împreună, intrăm pe rând și ne ascultăm.',
  ],
  cuvinte: [
    { cuvant: 'improvizație', sens: 'muzică inventată pe loc' },
    { cuvant: 'motiv', sens: 'bucățică scurtă de melodie, care se repetă' },
    { cuvant: 'frază muzicală', sens: 'o parte de melodie, ca o propoziție' },
    { cuvant: 'compozitor', sens: 'cel care inventează și scrie muzică' },
  ],
  intrebari: [
    { q: 'Ce sunete lăsăm deoparte din grupul do, re, mi, fa, sol, la, si?', r: 'fa și si' },
    { q: 'Ritmul dat este ta, ta, ti-ti, ta. Câte note scriem și câți timpi are?', r: '5 note, 4 timpi' },
    { q: 'Pe ce notă se termină răspunsul, ca să sune încheiat?', r: 'pe do' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Improvizăm pornind de la sunete sau de la un ritm dat. Păstrăm ritmul dat, folosim mai ales pași mici, iar răspunsul îl încheiem pe do.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('A inventa muzica pe loc se numește...', null, 'improvizație', ['solfegiu', 'dictare']),
    e('Ca să nu ne pierdem când improvizăm, pornim de la...', null, 'sunete sau un ritm date', ['o pagină goală', 'cel mai tare sunet']),
    e('Când melodia urcă, mâna...', null, 'urcă și ea', ['coboară', 'stă pe loc']),
    e('Pătrimea ține...', null, 'un timp', ['doi timpi', 'patru timpi'], 'Pătrimea, ta, ține un timp. Doimea, ta-a, ține doi.'),
    // mediu
    e('Cele cinci sunete care sună bine împreună sunt do, re, mi, sol și...', null, 'la', ['fa', 'si'], 'Grupul este do, re, mi, sol, la; lăsăm deoparte fa și si.'),
    e('Un motiv muzical este...', null, 'o bucățică de melodie pe care o repetăm', ['o pauză lungă', 'numele unui instrument'], 'Melodia se construiește din motive mici, repetate și schimbate.'),
    e('Când ritmul este dat, schimbăm...', null, 'doar înălțimile', ['și timpii', 'și duratele']),
    e('Nota la, în cheia sol, stă...', null, 'în spațiul al doilea', ['pe linia întâi', 'pe linia a cincea'], 'Sol pe linia a doua, la imediat deasupra, în spațiul al doilea.'),
    e('În jocul corpul-portativ, la este...', null, 'pe cap', ['pe genunchi', 'pe talie'], 'Do pe genunchi, mi pe talie, sol pe umeri, la pe cap.'),
    e('Întrebarea muzicală se oprește, de obicei, pe...', null, 'sol', ['do', 'fa'], 'Pe sol, melodia rămâne în aer; pe do, se încheie.'),
    // de gândire
    e('Ritmul ta, ta, ti-ti, ta ține câți timpi?', null, 'patru', ['trei', 'cinci'], 'Ta: un timp. Ta: un timp. Ti-ti: un timp. Ta: un timp. În total, patru.'),
    e('Un răspuns care se oprește pe re sună...', null, 'neterminat', ['încheiat', 'mai tare'], 'Ca să sune încheiat, răspunsul se întoarce pe do.'),
    e('Melodiile ușor de cântat au mai ales...', null, 'pași mici', ['salturi mari', 'numai pauze'], 'Pașii între note vecine sunt cântabili; un salt din când în când e în regulă.'),
    e('Când improvizăm toată clasa, intrăm...', null, 'pe rând, ascultându-ne', ['toți deodată, cât mai tare', 'fără să păstrăm timpii'], 'Improvizația nu e harababură: ne ascultăm și păstrăm timpii.'),
  ];
}
