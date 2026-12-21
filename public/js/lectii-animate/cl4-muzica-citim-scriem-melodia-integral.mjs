// Muzică și mișcare, clasa a IV-a (varianta Integrală): Citim și scriem o melodie cunoscută — toată lecția de la școală,
// spusă concis. Ce știm deja: portativul (linii și spații, numărate de jos în sus), cheia sol, notele de la sol din octava
// mică la do2, duratele (întreaga, doimea, pătrimea, optimea), pauzele de pătrime și de optime, măsura, barele, bara dublă.
// Citim în trei pași pe cântecul tradițional „Frate Ioane” (măsura de patru timpi): înălțimile (urmărim cu degetul; pas și
// salt; nota repetată stă în același loc), duratele (silabele ritmice, socotim timpii în măsură), amândouă (solfegiul;
// versurile la urmă). Scriem: ordinea semnelor, capul notei și codița, „chemarea cucului” (melodie scurtă inventată pentru
// lecție, măsura de doi timpi, cu optimi și pauză de pătrime). Exersăm: nota schimbată, răspunsul cucului. Capcane.
// Portativul e desenat (SVG). Varianta De bază: cl4-muzica-citim-scriem-melodia. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-citim-scriem-melodia-integral', baza: 'cl4-muzica-citim-scriem-melodia', titlu: 'Citim și scriem o melodie cunoscută', icon: '📝', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['4-muzica-citim-scriem-melodia'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Citim înălțimile', 'Citim duratele', 'Solfegiem', 'Scriem o melodie', 'Exersăm împreună', 'Capcane', 'Fișa lecției'];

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

const sub = (k, w, x, y = 322) => ({ k, w, m: 20, c: GALBEN, x: 12 + x, y });
// „Frate Ioane”, pe rânduri (fiecare măsură se cântă de două ori)
const R1 = { el: [N(0, 140), N(1, 190), N(2, 240), N(0, 290), N(0, 360), N(1, 410), N(2, 460), N(0, 510)], x: [140, 190, 240, 290, 360, 410, 460, 510], nume: ['do', 're', 'mi', 'do', 'do', 're', 'mi', 'do'], ritm: ['ta', 'ta', 'ta', 'ta', 'ta', 'ta', 'ta', 'ta'], opt: { masura: ['4', '4'], bare: [325, 545] } };
const R2 = { el: [N(2, 140), N(3, 200), N(4, 270, 'd'), N(2, 370), N(3, 430), N(4, 500, 'd')], x: [140, 200, 270, 370, 430, 500], nume: ['mi', 'fa', 'sol', 'mi', 'fa', 'sol'], ritm: ['ta', 'ta', 'ta-a', 'ta', 'ta', 'ta-a'], opt: { masura: ['4', '4'], bare: [335, 565] } };
const R3 = { el: [O2(4, 150, 5, 195), O2(4, 245, 3, 290), N(2, 350), N(0, 420)], x: [150, 195, 245, 290, 350, 420], nume: ['sol', 'la', 'sol', 'fa', 'mi', 'do'], ritm: ['ti', 'ti', 'ti', 'ti', 'ta', 'ta'], opt: { masura: ['4', '4'], bare: [470] } };
const R4 = { el: [N(0, 140), N(-3, 200), N(0, 270, 'd'), N(0, 370), N(-3, 430), N(0, 500, 'd')], x: [140, 200, 270, 370, 430, 500], nume: ['do', 'sol', 'do', 'do', 'sol', 'do'], ritm: ['ta', 'ta', 'ta-a', 'ta', 'ta', 'ta-a'], opt: { masura: ['4', '4'], bare: [335], finala: 570 } };
// R1 cu o notă schimbată (a treia: fa în loc de mi), pentru jocul „găsește nota schimbată”
const R1X = { ...R1, el: R1.el.map((o, i) => (i === 2 ? N(3, 240) : o)) };
const rand = (R, { nume = false, ritm = false, lum = [], ascunse = [] } = {}) => {
  let j = 0;
  const el = R.el.map((o) => { const ii = o.t === 'o2' ? [j++, j++] : [j++]; return { ...o, l: ii.some((i) => lum.includes(i)) }; });
  return [
    PORT(el, R.opt),
    ...(nume ? R.nume.map((w, i) => eti(`n${i}`, ascunse.includes(i) ? '?' : w, R.x[i], 285, lum.includes(i) ? GALBEN : undefined)) : []),
    ...(ritm ? R.ritm.map((w, i) => sub(`r${i}`, w, R.x[i])) : []),
  ];
};
const DEGET = { k: 'deget', e: '👉', m: 44, x: 110, y: 300 };
// Ce știm deja: cheia sol, notele de la do1 la do2, notele de sub do1, duratele, pauzele
const CHEIA = [PORT([N(4, 300, 'p', { l: true })], { liniiLumina: [2] }), eti('s', 'sol: linia a doua', 300), sub('l1', 'linia întâi: jos', 300, 330)];
const SX = [140, 195, 250, 305, 360, 415, 470, 525];
const SNUME = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si', 'do'];
const scara = (lum = [], ascunse = []) => [PORT(SX.map((x, i) => N(i, x, 'p', { l: lum.includes(i) }))), ...SNUME.map((w, i) => eti(`s${i}`, ascunse.includes(i) ? '?' : w, SX[i], 285, lum.includes(i) ? GALBEN : undefined))];
const JOS = [PORT([N(0, 200), N(-1, 290), N(-2, 380), N(-3, 470, 'p', { l: true })]), eti('a', 'do', 200), eti('b', 'si', 290), eti('c', 'la', 380), eti('d', 'sol', 470, 285, GALBEN), sub('e', 'octava mică', 425, 330)];
const DURATE = (lum = -1) => [
  PORT([N(4, 170, 'i', { l: lum === 0 }), N(4, 290, 'd', { l: lum === 1 }), N(4, 400, 'p', { l: lum === 2 }), O2(4, 480, 4, 530, lum === 3)]),
  eti('a', 'întreaga: 4', 170), eti('b', 'doimea: 2', 290), eti('c', 'pătrimea: 1', 400), eti('d', '2 optimi: 1', 505),
  sub('e', 'ta-a-a-a', 170), sub('f', 'ta-a', 290), sub('g', 'ta', 400), sub('h', 'ti-ti', 505),
];
const PAUZE = [PORT([N(4, 170), R(230, 'p', true), O2(4, 300, 4, 345), R(410, 'o', true), N(2, 465, 'o')], { masura: ['2', '4'], bare: [265, 510], finala: 580 }), eti('a', 'pauza de pătrime', 230, 285, GALBEN), eti('b', 'pauza de optime', 410, 285, GALBEN), sub('c', 'măsura', 92, 330), sub('d', 'bara dublă', 560, 330)];
// Chemarea cucului (melodie scurtă, inventată pentru lecție), doi timpi: sol mi | sol mi | sol-sol mi-mi | sol, pauză
const CUC = [N(4, 135), N(2, 190), N(4, 255), N(2, 310), O2(4, 375, 4, 405), O2(2, 445, 2, 475), N(4, 535), R(570, 'p')];
const cuc = (cate, lum = -1) => PORT(CUC.slice(0, cate).map((o, i) => ({ ...o, l: i === lum })), { masura: ['2', '4'], bare: [cate >= 2 && 225, cate >= 4 && 345, cate >= 6 && 505].filter(Boolean), finala: cate >= 8 ? 595 : undefined, x2: 600 });
const ETCUC = [eti('a', 'sol', 135), eti('b', 'mi', 190), eti('c', 'sol', 255), eti('d', 'mi', 310), eti('e', 'sol sol', 390), eti('f', 'mi mi', 460), eti('g', 'sol', 535), eti('h', 'pauză', 570, 320)];
// Răspunsul cucului: mi sol | mi sol | mi-mi sol-sol | do (doime)
const RASPUNS = [PORT([N(2, 135), N(4, 190), N(2, 255), N(4, 310), O2(2, 375, 2, 405), O2(4, 445, 4, 475), N(0, 540, 'd', { l: true })], { masura: ['2', '4'], bare: [225, 345, 505], finala: 595, x2: 600 }), eti('a', 'mi', 135), eti('b', 'sol', 190), eti('c', 'mi', 255), eti('d', 'sol', 310), eti('e', 'mi mi', 390), eti('f', 'sol sol', 460), eti('g', 'do', 540, 285, GALBEN)];
const CODITE = [PORT([N(2, 220, 'p', { l: true }), N(9, 400, 'p', { l: true })]), eti('a', 'în sus, în dreapta', 220), eti('b', 'în jos, în stânga', 400)];
const ORDINE = ['1. cheia sol', '2. cifrele măsurii', '3. notele, de la stânga la dreapta', '4. barele de măsură, pauzele', '5. bara dublă, la sfârșit'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi parcurgem toată lecția despre citirea și scrierea unei melodii. Citim de pe portativ un cântec tradițional pe care îl știi, Frate Ioane, apoi scriem noi o melodie.', s: { obiecte: rand(R1) } },
  { c: 'C', poza: 'gandeste', t: 'Pe dinafară îl știu. Dar cum îl citesc de pe note?' },
  { c: 'B', poza: 'arata', t: 'Ca pe un text: semn cu semn, de la stânga la dreapta. Întâi ne amintim semnele pe care le cunoaștem deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Portativul are cinci linii și patru spații, numărate de jos în sus. Cheia sol pornește de pe linia a doua, iar acolo stă nota sol.', s: { obiecte: CHEIA } },
  { c: 'B', poza: 'arata', t: 'De la do de jos, notele urcă pe rând: do pe o linie suplimentară, re sub linia întâi, mi pe linia întâi, fa în spațiul întâi, sol pe linia a doua, la în spațiul al doilea, si pe linia a treia și do de sus, în spațiul al treilea.', s: { obiecte: scara() } },
  { c: 'B', q: { text: 'Ce notă stă în spațiul al doilea?', var: ['la', 'fa', 'si'], corect: 'la', bine: 'Corect! După sol, de pe linia a doua, urcăm în spațiul al doilea: la.', rau: 'Fa stă în spațiul întâi, si pe linia a treia. În spațiul al doilea stă la.' }, s: { obiecte: scara([5], [5]) } },
  { c: 'B', poza: 'arata', t: 'Sub do de jos coborâm pe linii suplimentare: si, la și sol. Sol de jos stă sub a doua linie suplimentară. Este sol din octava mică.', s: { obiecte: JOS } },
  { c: 'B', poza: 'arata', t: 'Duratele. Nota întreagă ține patru timpi, doimea doi timpi, pătrimea un timp. Optimea ține jumătate de timp, așa că două optimi unite printr-o bară fac un timp. În ritm le spunem ta-a-a-a, ta-a, ta și ti-ti.', s: { obiecte: DURATE() } },
  { c: 'B', q: { text: 'Nota cu capul gol și codiță este o doime. Câți timpi ține?', var: ['doi', 'unul', 'patru'], corect: 'doi', bine: 'Bravo! Doimea ține doi timpi: ta-a.', rau: 'Patru timpi ține nota întreagă, care nu are codiță. Doimea are codiță și ține doi timpi.' }, s: { obiecte: DURATE(1) } },
  { c: 'B', poza: 'arata', t: 'Tăcerile se scriu cu pauze: pauza de pătrime ține un timp, pauza de optime jumătate de timp. Cifrele de la început arată câți timpi are o măsură. Barele de măsură despart măsurile, iar bara dublă arată sfârșitul.', s: { obiecte: PAUZE } },
  { c: 'B', q: { text: 'La începutul cântecului scrie patru pe patru. Câți timpi are fiecare măsură?', var: ['patru', 'doi', 'trei'], corect: 'patru', bine: 'Corect! Cifra de sus ne spune câți timpi are măsura.', rau: 'Cifra de sus arată câți timpi are măsura. Aici e patru, deci patru timpi.' } },

  // Citim înălțimile
  { cap: 2, c: 'B', poza: 'arata', t: 'Citim o melodie nouă în trei pași. Pasul întâi: doar numele notelor, adică înălțimile, fără ritm. Urmărim notele cu degetul, de la stânga la dreapta.', s: { obiecte: [...rand(R1), DEGET] } },
  { c: 'B', poza: 'arata', t: 'Primul rând: do, re, mi, do. Rândul are două măsuri la fel, deci citim de două ori: do, re, mi, do.', s: { obiecte: rand(R1, { nume: true }) } },
  { c: 'B', poza: 'arata', t: 'De la do la re, melodia trece la nota vecină: face un pas. De la mi înapoi la do, sare peste re: face un salt.', s: { obiecte: rand(R1, { nume: true, lum: [2, 3] }) } },
  { c: 'B', q: { text: 'De la mi la do, sărind peste re, melodia face...', var: ['un salt', 'un pas', 'o pauză'], corect: 'un salt', bine: 'Bravo! A sărit peste o notă, deci este un salt.', rau: 'Un pas duce la nota vecină. De la mi la do sărim peste re: este un salt.' } },
  { c: 'B', poza: 'arata', t: 'Al doilea rând: mi pe linia întâi, fa în spațiul întâi, sol pe linia a doua. Urcă numai pas cu pas.', s: { obiecte: rand(R2, { nume: true }) } },
  { c: 'B', q: { text: 'Al treilea rând începe pe linia a doua, urcă o treaptă și revine. Ce note sunt?', var: ['sol, la, sol', 'mi, fa, mi', 'la, si, la'], corect: 'sol, la, sol', bine: 'Bravo! Sol pe linia a doua, la în spațiul al doilea, iar sol.', rau: 'Pe linia a doua stă sol. O treaptă mai sus, în spațiul al doilea, stă la. Deci: sol, la, sol.' }, s: { obiecte: rand(R3, { nume: true, ascunse: [0, 1, 2], lum: [0, 1, 2] }) } },
  { c: 'B', poza: 'arata', t: 'Rândul al treilea continuă cu fa, mi, do. Ultimul rând este do, sol, do, cu sol din octava mică. Aici melodia face salturi mari: coboară și urcă înapoi.', s: { obiecte: rand(R4, { nume: true, lum: [1, 4] }) } },
  { c: 'C', poza: 'gandeste', t: 'Do apare de patru ori în ultimul rând. Stă mereu în același loc?' },
  { c: 'B', poza: 'bucuros', t: 'Da! O notă repetată se scrie mereu în același loc. De aceea o recunoști dintr-o privire.', s: { obiecte: rand(R4, { nume: true, lum: [0, 2, 3, 5] }) } },
  { c: 'B', q: { text: 'În rândul do, sol, do, nota sol este...', var: ['sub do, cu două linii suplimentare', 'pe linia a doua', 'deasupra portativului'], corect: 'sub do, cu două linii suplimentare', bine: 'Corect! Melodia coboară la sol din octava mică.', rau: 'Privește: sol stă sub do, sub cele două linii suplimentare. Este sol de jos.' }, s: { obiecte: rand(R4, { nume: true, lum: [1, 4] }) } },

  // Citim duratele
  { cap: 3, c: 'B', poza: 'arata', t: 'Pasul al doilea: doar ritmul. Batem din palme și spunem silabele ritmice. Primul rând are numai pătrimi: ta, ta, ta, ta.', s: { obiecte: rand(R1, { ritm: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea rând: ta, ta, ta-a. Nota sol are capul gol și codiță, deci este o doime și o ținem doi timpi.', s: { obiecte: rand(R2, { ritm: true, lum: [2, 5] }) } },
  { c: 'B', q: { text: 'Măsura mi, fa, sol are două pătrimi și o doime. Câți timpi are?', var: ['patru', 'trei', 'doi'], corect: 'patru', bine: 'Bravo! Un timp, încă un timp și doi timpi: patru, cât cere măsura.', rau: 'Pătrimile țin câte un timp, doimea doi timpi. Unu, plus unu, plus doi fac patru.' } },
  { c: 'B', poza: 'arata', t: 'Al treilea rând are optimi unite două câte două: ti-ti, ti-ti. Apoi două pătrimi: ta, ta. Ultimul rând: ta, ta, ta-a.', s: { obiecte: rand(R3, { ritm: true }) } },
  { c: 'B', q: { text: 'Cum batem ritmul: două perechi de optimi, apoi două pătrimi?', var: ['ti-ti, ti-ti, ta, ta', 'ta, ta, ti-ti, ti-ti', 'ta-a, ta-a'], corect: 'ti-ti, ti-ti, ta, ta', bine: 'Corect! Întâi optimile repezi, apoi pătrimile.', rau: 'Citim de la stânga: întâi două perechi de optimi, ti-ti, ti-ti, apoi două pătrimi, ta, ta.' }, s: { obiecte: rand(R3, { ritm: true, lum: [0, 1, 2, 3] }) } },
  { c: 'B', q: { text: 'În rândul do, sol, do, ultima notă are capul gol. Cât o ținem?', var: ['doi timpi', 'un timp', 'jumătate de timp'], corect: 'doi timpi', bine: 'Corect! Este o doime: ta-a.', rau: 'Capul gol cu codiță arată doimea. O ținem doi timpi.' }, s: { obiecte: rand(R4, { ritm: true, lum: [2, 5] }) } },

  // Solfegiem
  { cap: 4, c: 'B', poza: 'arata', t: 'Pasul al treilea: punem înălțimile și duratele împreună. Cântăm cu numele notelor, în ritmul lor. Asta se numește solfegiu.', s: { obiecte: rand(R2, { nume: true, ritm: true }) } },
  { c: 'B', poza: 'arata', t: 'Primul rând: do, re, mi, do. Al doilea: mi, fa, sooool. Al treilea, mai repede: sol-la-sol-fa, mi, do. Al patrulea: do, sol, dooo. Abia la urmă punem versurile.', s: { obiecte: rand(R3, { nume: true, ritm: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Cu notele e ca și cum aș auzi cântecul din nou!' },
  { c: 'B', q: { text: 'Cum se numește cântatul cu numele notelor?', var: ['solfegiu', 'refren', 'acompaniament'], corect: 'solfegiu', bine: 'Bravo! Solfegiem: do, re, mi, do.', rau: 'Refrenul e o parte a cântecului. Cântatul cu numele notelor se numește solfegiu.' } },
  { c: 'B', q: { text: 'În ce ordine citim o melodie nouă?', var: ['înălțimile, duratele, apoi amândouă', 'versurile, apoi notele', 'duratele, apoi versurile'], corect: 'înălțimile, duratele, apoi amândouă', bine: 'Corect! Trei pași, iar versurile vin la urmă.', rau: 'Pornim încet: întâi numele notelor, apoi ritmul, apoi amândouă. Versurile vin la urmă.' } },

  // Scriem o melodie
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum scriem noi. Ordinea este: cheia sol, cifrele măsurii, notele una după alta, barele de măsură și pauzele, iar la sfârșit bara dublă.', s: { obiecte: [], creta: ORDINE, cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Scriem chemarea cucului. Cucul cântă de sus în jos: cu-cu, adică sol, mi. Desenăm cheia sol și măsura de doi timpi: doi sus, patru jos.', s: { creta: [], obiecte: [cuc(0), { k: 'cuc', e: '🐦', m: 60, x: 560, y: 300 }] } },
  { c: 'B', poza: 'arata', t: 'Sol pe linia a doua, mi pe linia întâi, amândouă pătrimi. Doi timpi umplu măsura, deci punem bara. Repetăm: sol, mi, și încă o bară.', s: { obiecte: [cuc(4, 1), ...ETCUC.slice(0, 4)] } },
  { c: 'B', q: { text: 'Unde scriem nota mi?', var: ['pe linia întâi', 'pe linia a doua', 'în spațiul întâi'], corect: 'pe linia întâi', bine: 'Corect! Mi stă pe linia întâi, cea de jos.', rau: 'Pe linia a doua stă sol, în spațiul întâi stă fa. Mi stă pe linia întâi.' } },
  { c: 'B', poza: 'arata', t: 'Capul notei se desenează exact: tăiat de linie sau așezat între două linii. Codița merge în sus, în dreapta capului, la notele de jos. De la si în sus, merge în jos, în stânga capului.', s: { obiecte: CODITE } },
  { c: 'B', q: { text: 'Scrii nota do de sus, în spațiul al treilea. Încotro merge codița?', var: ['în jos, în stânga capului', 'în sus, în dreapta capului'], corect: 'în jos, în stânga capului', bine: 'Bravo! Do de sus e peste si, deci codița coboară, în stânga.', rau: 'De la si în sus, codița merge în jos, în stânga capului. Do de sus e mai sus de si.' }, s: { obiecte: [PORT([N(7, 300, 'p', { l: true })]), eti('a', 'do de sus', 300)] } },
  { c: 'B', poza: 'arata', t: 'Cucul se grăbește: sol-sol, mi-mi, în optimi unite cu o bară. La sfârșit, sol și o pauză de pătrime. Tăcerea nu rămâne loc gol: se scrie. Încheiem cu bara dublă.', s: { obiecte: [cuc(8, 7), ...ETCUC] } },
  { c: 'B', q: { text: 'Măsura sol-sol, mi-mi are patru optimi. Câți timpi are?', var: ['doi', 'patru', 'unul'], corect: 'doi', bine: 'Bravo! Două optimi fac un timp, deci patru optimi fac doi timpi.', rau: 'Două optimi țin un timp. Patru optimi țin doi timpi, cât cere măsura.' } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Jocul detectivului! Am copiat primul rând din Frate Ioane, dar am greșit o notă. Compară cu ce știi: do, re, mi, do.', s: { obiecte: rand(R1X) } },
  { c: 'B', q: { text: 'Care notă e schimbată în primul rând?', var: ['a treia', 'prima', 'a patra'], corect: 'a treia', bine: 'Bravo, detectivule! A treia notă stă în spațiul întâi, deci e fa. Trebuia mi, pe linia întâi.', rau: 'Privește a treia notă: stă în spațiul întâi, deci e fa. În cântec, acolo e mi, pe linia întâi.' }, s: { obiecte: rand(R1X, { lum: [2] }) } },
  { c: 'B', poza: 'arata', t: 'Acum îi scriem cucului un răspuns: întoarcem melodia, de jos în sus. Mi, sol, mi, sol, apoi mi-mi, sol-sol, iar la sfârșit coborâm acasă, pe do, cu o doime.', s: { obiecte: RASPUNS } },
  { c: 'C', poza: 'bucuros', t: 'Cucul întreabă, iar melodia mea îi răspunde. Am scris o melodie!' },
  { c: 'B', q: { text: 'Răspunsul se încheie pe do, cu o doime. Unde stă do?', var: ['pe linia suplimentară de jos', 'pe linia întâi', 'în spațiul al doilea'], corect: 'pe linia suplimentară de jos', bine: 'Corect! Do de jos are linia lui mică, sub portativ.', rau: 'Do de jos nu încape pe portativ: stă pe o linie suplimentară, sub el.' } },
  { c: 'B', q: { text: 'Frate Ioane are patru rânduri, fiecare cu două măsuri. Câte măsuri are cântecul?', var: ['opt', 'patru', 'șase'], corect: 'opt', bine: 'Bravo! Patru rânduri, câte două măsuri: opt măsuri.', rau: 'Sunt patru rânduri, iar fiecare are două măsuri. Patru ori doi fac opt.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: să cânți direct cu versurile. Așa repeți doar ce știi pe dinafară. Ca să înveți să citești, ia mereu pașii la rând.' },
  { c: 'B', poza: 'arata', t: 'A doua: o notă desenată pe jumătate între linie și spațiu nu se poate citi. A treia: socotim timpii înainte de fiecare bară. Măsura nu are voie să aibă nici mai mulți, nici mai puțini timpi decât arată cifra.', s: { obiecte: [cuc(8, 6), ...ETCUC] } },
  { c: 'B', q: { text: 'Într-o măsură de doi timpi cineva a scris trei pătrimi. Ce s-a întâmplat?', var: ['are un timp în plus', 'măsura e corectă', 'îi lipsește un timp'], corect: 'are un timp în plus', bine: 'Corect! Trei pătrimi fac trei timpi, iar măsura cere doar doi.', rau: 'Fiecare pătrime ține un timp. Trei pătrimi fac trei timpi, cu unul mai mult decât cere măsura.' } },
  { c: 'B', q: { text: 'Cum scriem o tăcere de un timp într-o melodie?', var: ['cu o pauză de pătrime', 'lăsăm un loc gol', 'cu o bară de măsură'], corect: 'cu o pauză de pătrime', bine: 'Corect! Tăcerea are și ea semnul ei.', rau: 'Locul gol nu spune cât tăcem. O tăcere de un timp se scrie cu o pauză de pătrime.' } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Portativul: cinci linii și patru spații, numărate de jos în sus.', 'Cheia sol: nota sol stă pe linia a doua.', 'Citim în trei pași: înălțimile, duratele, apoi amândouă.', 'Solfegiul: cântăm cu numele notelor, în ritmul lor.', 'Pasul duce la nota vecină. Saltul sare peste note.', 'Scriem: cheia, măsura, notele, barele, pauzele, bara dublă.', 'Înainte de fiecare bară, socotim timpii.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['solfegiu: cântatul cu numele notelor', 'pas: melodia trece la nota vecină', 'salt: melodia sare peste una sau mai multe note', 'linie suplimentară: linie scurtă, sub sau peste portativ', 'bara dublă: arată sfârșitul melodiei'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Portativul are cinci linii și patru spații, numărate de jos în sus. Cheia sol arată că nota sol stă pe linia a doua.',
    'O melodie nouă o citim în trei pași: întâi înălțimile (numele notelor), apoi duratele (ritmul), apoi amândouă.',
    'Urmărim notele cu degetul, de la stânga la dreapta. O notă repetată stă mereu în același loc.',
    'Solfegiul înseamnă să cântăm cu numele notelor, în ritmul lor. Versurile le punem la urmă.',
    'Duratele: întreaga – 4 timpi, doimea – 2, pătrimea – 1, optimea – jumătate de timp. Pauza de pătrime – 1 timp.',
    'Scriem în ordine: cheia sol, măsura, notele, barele de măsură și pauzele, bara dublă la sfârșit.',
    'Codița: în sus, în dreapta capului, la notele de jos; în jos, în stânga capului, de la si în sus.',
  ],
  cuvinte: [
    { cuvant: 'solfegiu', sens: 'cântatul cu numele notelor, în ritmul lor' },
    { cuvant: 'pas', sens: 'melodia trece la nota vecină' },
    { cuvant: 'salt', sens: 'melodia sare peste una sau mai multe note' },
    { cuvant: 'linie suplimentară', sens: 'linie scurtă, sub sau peste portativ' },
    { cuvant: 'bara dublă', sens: 'arată sfârșitul melodiei' },
  ],
  intrebari: [
    { q: 'Care sunt cei trei pași ai citirii unei melodii?', r: 'Citim înălțimile, apoi duratele, apoi le cântăm împreună (solfegiem).' },
    { q: 'Câți timpi are măsura „pătrime, pătrime, doime”?', r: 'Patru timpi: 1 + 1 + 2.' },
    { q: 'Cum scriem o tăcere de un timp?', r: 'Cu o pauză de pătrime.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Citim de la stânga la dreapta: întâi numele notelor, apoi ritmul, apoi amândouă. Înainte de bară, socotim timpii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Notele le citim...', null, 'de la stânga la dreapta', ['de la dreapta la stânga', 'de jos în sus'], 'Ca la un text: de la stânga la dreapta, urmărind cu degetul.'),
    e('Ce notă stă pe linia a doua, unde pornește cheia sol?', null, 'sol', ['mi', 'la'], 'Cheia sol pornește de pe linia a doua și îi dă numele notei de acolo: sol.'),
    e('Cântatul cu numele notelor se numește...', null, 'solfegiu', ['refren', 'dirijat'], 'Solfegiem: cântăm do, re, mi, în ritmul notelor.'),
    e('Frate Ioane începe cu notele...', null, 'do, re, mi, do', ['mi, fa, sol', 'do, sol, do'], 'Primul rând urcă de la do la mi și se întoarce la do.'),
    // mediu
    e('Primul pas când citim o melodie nouă este...', null, 'citim numele notelor', ['cântăm cu versuri', 'batem doar pauzele'], 'Întâi înălțimile, apoi duratele, apoi amândouă. Versurile vin la urmă.'),
    e('O pătrime ține...', null, 'un timp', ['doi timpi', 'jumătate de timp'], 'Pătrimea: un timp, ta. Doimea: doi timpi. Optimea: jumătate de timp.'),
    e('În rândul „mi, fa, sol”, melodia urcă...', null, 'pas cu pas', ['printr-un salt mare', 'și coboară imediat'], 'Mi, fa, sol sunt note vecine: linie, spațiu, linie.'),
    e('Nota sol din „do, sol, do” este...', null, 'sol din octava mică', ['sol de pe linia a doua', 'sol de deasupra portativului'], 'Sol coboară sub do, sub două linii suplimentare.'),
    e('O notă repetată se scrie...', null, 'în același loc pe portativ', ['mai sus de fiecare dată', 'cu alt cap'], 'Aceeași notă, același loc: pe aceeași linie sau în același spațiu.'),
    // de gândire
    e('La notele de jos, codița merge...', null, 'în sus, în dreapta capului', ['în jos, în dreapta capului', 'orizontal'], 'Sub si, codița urcă, în dreapta capului. De la si în sus, coboară, în stânga.'),
    e('Într-o măsură de doi timpi intră...', null, 'o pătrime și două optimi', ['două doimi', 'trei pătrimi'], 'O pătrime: un timp. Două optimi: încă un timp. Împreună: doi timpi.'),
    e('O tăcere de jumătate de timp se scrie cu...', null, 'o pauză de optime', ['o pauză de pătrime', 'un loc gol'], 'Pauza de optime ține cât o optime: jumătate de timp.'),
    e('În ce ordine scriem o melodie?', null, 'cheia, măsura, notele, barele', ['notele, cheia, barele, măsura', 'barele, notele, cheia'], 'Întâi cheia sol și cifrele măsurii, apoi notele și barele, la sfârșit bara dublă.'),
    e('La sfârșitul melodiei scriem...', null, 'bara dublă', ['cheia sol', 'cifrele măsurii'], 'Bara dublă arată că melodia s-a terminat.'),
  ];
}
