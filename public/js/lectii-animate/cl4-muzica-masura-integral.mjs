// Muzică și mișcare, clasa a IV-a (varianta Integrală): lecția întreagă despre măsurile de 2, 3 și 4 timpi – ce știm
// deja (timpul, duratele: întreaga, doimea, pătrimea, optimea); timpii tari și timpii slabi (accentul revine regulat);
// bara de măsură, măsura, bara dublă de final; cifrele de la început (sus: câți timpi; jos, 4: un timp cât o pătrime;
// citim „doi pătrimi”); măsura binară (tare – slab; mâna: jos, sus) și ternară (tare – slab – slab; mâna: jos, dreapta,
// sus); ce durate încap într-o măsură de 2/4 și de 3/4; măsura de patru timpi (tare – slab – semitare – slab; mâna: jos,
// stânga, dreapta, sus; ce durate încap); exersăm: recunoaștem măsura după accente, percuție corporală; capcane: cifrele
// nu sunt o socoteală, timpul tare e primul după bară, o măsură nu are mereu același număr de note (verificăm suma
// timpilor), la trei timpi mâna merge întâi spre dreapta; aplicăm: marșul (binar) și valsul (ternar) în mișcare,
// „Melc, melc” și „Frate Ioane”, dirijorul clasei. Programa: măsurile de 2, 3 și 4 timpi; mișcări de tactare;
// diferențierea măsurii binare și ternare, în muzică și în dansuri. Variantele De bază și Completă:
// cl4-muzica-masura(-complet). Portativul și schemele de tactare sunt desenate (SVG). Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-masura-integral', baza: 'cl4-muzica-masura', titlu: 'Măsurile de 2, 3 și 4 timpi', icon: '🥁', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['4-muzica-masura'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Timpi tari și slabi', 'Bara și cifrele măsurii', 'Binară și ternară', 'Măsura de patru timpi', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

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

// ---------- schema de tactare (mâna dreaptă), 240 × 240 ----------
const DRUMURI = {
  2: [[110, 30, 110, 200, 88, 120], [132, 200, 132, 32, 156, 120]],
  3: [[120, 30, 120, 200, 98, 120], [124, 202, 214, 150, 182, 196], [212, 144, 128, 36, 190, 82]],
  4: [[120, 30, 120, 190, 98, 100], [116, 194, 32, 150, 62, 196], [36, 146, 212, 146, 178, 170], [214, 140, 126, 34, 198, 78]],
};
function tactare(n) {
  let c = `<defs><marker id="v" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="${GALBEN}"/></marker></defs>`;
  DRUMURI[n].forEach(([x1, y1, x2, y2, tx, ty], i) => {
    c += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${GALBEN}" stroke-width="6" stroke-linecap="round" marker-end="url(#v)"/>`;
    c += `<circle cx="${tx}" cy="${ty}" r="15" fill="${ALB}"/><text x="${tx}" y="${ty + 7}" font-size="20" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="middle">${i + 1}</text>`;
  });
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">${c}</svg>`)}`;
}
const TACT = (n, x = 470, m = 230) => ({ k: `tact${n}`, img: tactare(n), m, h: m, x, y: 175 });
const TIMPI = { 2: ['TA', 'ta'], 3: ['TA', 'ta', 'ta'], 4: ['TA', 'ta', 'Ta', 'ta'] };
const silabe = (n, x0 = 60, y = 175, pas = 62) => TIMPI[n].map((w, i) => ({ k: `s${i}`, w, box: true, bg: i === 0 ? GALBEN : i === 2 && n === 4 ? '#fef3c7' : '#ffffff', m: i === 0 ? 34 : i === 2 && n === 4 ? 28 : 22, x: x0 + i * pas, y }));
const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
const sub = (k, w, x, y = 322) => ({ k, w, m: 20, c: GALBEN, x: 12 + x, y });
const DURATE = [['întreaga', '4 timpi'], ['doimea', '2 timpi'], ['pătrimea', '1 timp'], ['optimea', '½ timp']];
const DUR = [PORT([N(4, 130, 'i'), N(4, 260, 'd'), N(4, 390, 'p'), N(4, 520, 'o')]), ...DURATE.flatMap(([a, b], i) => [eti(`d${i}`, a, 130 + i * 130), sub(`t${i}`, b, 130 + i * 130)])];
// două măsuri de n timpi, cu pătrimi; lum = luminăm timpul tare și cifrele
const masuri = (n, lum = false) => {
  const pas = n === 4 ? 52 : n === 3 ? 64 : 80, x0 = 150, bara = x0 + n * pas - pas / 2 + 10;
  const el = [];
  for (let m = 0; m < 2; m++) for (let i = 0; i < n; i++) el.push(N(4, x0 + m * (n * pas + 20) + i * pas, 'p', { l: lum && i === 0 }));
  return [PORT(el, { masura: [String(n), '4'], bare: [bara], finala: x0 + 2 * n * pas + 20 - pas / 2 + 20, masuraLumina: lum }),
    ...el.map((o, j) => eti(`t${j}`, j % n === 0 ? 'TA' : 'ta', o.x, 285, j % n === 0 ? GALBEN : undefined))];
};
const accente = (sir) => sir.map((w, i) => ({ k: `a${i}`, w, box: true, bg: w === 'TA' ? GALBEN : '#ffffff', m: w === 'TA' ? 32 : 22, x: 92 + i * 88, y: 175 }));
// Măsuri de doi timpi umplute diferit: două pătrimi | o doime | patru optimi
const DOI_PATRIMI = [PORT([N(4, 140), N(4, 200), N(4, 290, 'd'), O2(4, 400, 4, 440), O2(4, 480, 4, 520)], { masura: ['2', '4'], bare: [245, 355], finala: 570 }), et('u1', '2 pătrimi', 182, 285, '#fffbea', 16), et('u2', '1 doime', 302, 285, '#fffbea', 16), et('u3', '4 optimi', 472, 285, '#fffbea', 16)];
// Măsuri de patru timpi: o întreagă | două doimi | patru pătrimi
const PATRU_PATRIMI = [PORT([N(4, 160, 'i'), N(4, 250, 'd'), N(4, 320, 'd'), N(4, 400), N(4, 445), N(4, 490), N(4, 535)], { masura: ['4', '4'], bare: [205, 365], finala: 570 }), et('u1', '1 întreagă', 172, 285, '#fffbea', 16), et('u2', '2 doimi', 297, 285, '#fffbea', 16), et('u3', '4 pătrimi', 480, 285, '#fffbea', 16)];
// Măsuri de doi timpi cu durate diferite: o doime | două pătrimi | patru optimi | trei optimi (incompletă)
const DIFERITE = [PORT([N(4, 140, 'd'), N(4, 210), N(4, 260), O2(4, 325, 4, 355), O2(4, 385, 4, 415), O2(4, 470, 4, 500), N(4, 535, 'o')], { masura: ['2', '4'], bare: [180, 300, 445], x2: 590 }), et('d1', '1 notă', 152, 285, '#fffbea', 18), et('d2', '2 note', 247, 285, '#fffbea', 18), et('d3', '4 note', 382, 285, '#fffbea', 18), et('d4', '3 optimi…', 517, 285, '#fffbea', 18)];
const MELC = [PORT([N(4, 140), N(4, 220), O2(4, 330, 4, 390), N(4, 470)], { masura: ['2', '4'], bare: [270], finala: 540, masuraLumina: true }), ...['Melc,', 'melc,', 'co-', 'do-', 'belc'].map((w, i) => ({ k: `m${i}`, w, m: 22, c: GALBEN, x: 12 + [140, 220, 330, 390, 470][i], y: 285 }))];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi parcurgem toată lecția despre măsură: cum se grupează timpii în măsuri de doi, de trei și de patru timpi, cum le scriem și cum le dirijăm cu mâna.', s: { obiecte: [TACT(2, 112, 170), TACT(3, 312, 170), TACT(4, 512, 170)] } },
  { c: 'C', poza: 'gandeste', t: 'Când mergem în pas de marș, spunem stâng, drept, stâng, drept. Și pe stângul îl apăsăm mai tare!' },
  { c: 'B', poza: 'bucuros', t: 'Bine ai simțit! De la asta pornește toată lecția de azi. Întâi, ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Timpul este o bătaie egală, ca tic-tacul ceasului. Duratele le numărăm în timpi: nota întreagă ține patru timpi, doimea doi, pătrimea unul, iar optimea jumătate de timp.', s: { obiecte: DUR } },
  { c: 'B', q: { text: 'Câți timpi ține doimea?', var: ['doi', 'unul', 'patru'], corect: 'doi', bine: 'Corect! Doimea ține doi timpi: ta-a.', rau: 'Doimea, cu capul gol și codiță, ține doi timpi.' } },
  { c: 'B', q: { text: 'Câte optimi țin cât o pătrime?', var: ['două', 'una', 'patru'], corect: 'două', bine: 'Bravo! Ti-ti: două optimi într-un timp.', rau: 'Optimea ține jumătate de timp, deci două optimi țin un timp, cât o pătrime.' } },

  // Timpi tari și slabi
  { cap: 2, c: 'B', poza: 'arata', t: 'Timpii muzicii nu sunt toți la fel. Unii sunt tari, adică accentuați, apăsați. Alții sunt slabi. Tari și slabi se repetă mereu în aceeași ordine, ca la marș.', s: { obiecte: silabe(2, 220, 175, 180) } },
  { c: 'B', poza: 'arata', t: 'Ascultă: TA, ta, TA, ta. Accentul revine după fiecare doi timpi. Iar într-un vals, accentul revine după fiecare trei timpi.', s: { obiecte: accente(['TA', 'ta', 'TA', 'ta', 'TA', 'ta']) } },
  { c: 'B', q: { text: 'Cum se numește timpul pe care îl apăsăm mai mult?', var: ['timp tare', 'timp slab', 'pauză'], corect: 'timp tare', bine: 'Corect! Timpul accentuat este timpul tare.', rau: 'Timpul apăsat, accentuat, se numește timp tare. Ceilalți sunt timpi slabi.' } },
  { c: 'C', poza: 'gandeste', t: 'Dar pe o foaie cu note, cum știu care timp e tare? Acolo nu aud nimic!' },

  // Bara și cifrele măsurii
  { cap: 3, c: 'B', poza: 'arata', t: 'Te ajută barele de măsură: linii verticale care împart melodia în bucăți egale, numite măsuri. Primul timp de după fiecare bară este timpul tare.', s: { obiecte: masuri(2, true) } },
  { c: 'B', poza: 'arata', t: 'La sfârșitul cântecului punem bara dublă finală: o linie subțire și una groasă, una lângă alta.', s: { obiecte: [PORT([N(4, 200), N(4, 280), N(4, 380, 'd')], { masura: ['2', '4'], bare: [330], finala: 460 }), et('bf', 'bara dublă finală', 452, 300, GALBEN, 18)] } },
  { c: 'B', poza: 'arata', t: 'După cheie stau două cifre, una peste alta. Cifra de sus arată câți timpi are o măsură. Cifra de jos, patru, arată că un timp ține cât o pătrime. Măsura de doi timpi o citim doi pătrimi.', s: { obiecte: [...masuri(2), et('c1', 'sus: câți timpi', 160, 60), et('c2', 'jos: pătrimea', 160, 325, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Ce arată cifra de sus de la începutul portativului?', var: ['câți timpi are o măsură', 'câte rânduri are cântecul', 'cât de tare cântăm'], corect: 'câți timpi are o măsură', bine: 'Corect! Cifra de sus numără timpii din fiecare măsură.', rau: 'Cifra de sus arată câți timpi are o măsură. Cea de jos arată ce durată are un timp.' } },
  { c: 'B', q: { text: 'Care este timpul tare într-o măsură?', var: ['primul de după bara de măsură', 'ultimul din măsură', 'cel mai lung sunet'], corect: 'primul de după bara de măsură', bine: 'Bravo! Timpul tare e mereu primul din măsură.', rau: 'Timpul tare este mereu primul timp de după bara de măsură.' } },

  // Binară și ternară
  { cap: 4, c: 'B', poza: 'arata', t: 'Măsura de doi timpi, doi pătrimi, sună așa: tare, slab. Se numește măsură binară. Dirijorul coboară mâna dreaptă pe timpul tare și o urcă pe timpul slab: jos, sus.', s: { obiecte: [...silabe(2, 90, 175, 90), TACT(2)] } },
  { c: 'B', poza: 'arata', t: 'Măsura de trei timpi, trei pătrimi, sună așa: tare, slab, slab. Se numește măsură ternară. Mâna desenează un triunghi: jos, apoi spre dreapta, apoi sus.', s: { obiecte: [...silabe(3, 70, 175, 80), TACT(3)] } },
  { c: 'B', q: { text: 'Măsura cu timpii tare, slab, slab se numește...', var: ['ternară', 'binară', 'finală'], corect: 'ternară', bine: 'Bravo! Trei timpi: măsură ternară.', rau: 'Tare, slab, slab înseamnă trei timpi. Măsura de trei timpi este ternară. Binară e cea de doi.' } },
  { c: 'B', q: { text: 'Pentru măsura binară, mâna se mișcă...', var: ['jos, sus', 'jos, dreapta, sus', 'jos, stânga, dreapta, sus'], corect: 'jos, sus', bine: 'Corect! Doi timpi, două mișcări: jos, sus.', rau: 'Măsura binară are doi timpi, deci două mișcări: jos pe timpul tare, sus pe cel slab.' }, s: { obiecte: [TACT(2, 312)] } },
  { c: 'B', poza: 'arata', t: 'Într-o măsură încap note cu durate diferite, dar suma timpilor trebuie să fie aceeași. Într-o măsură de doi pătrimi intră două pătrimi, sau o doime, sau patru optimi. Într-o măsură de trei pătrimi intră trei pătrimi, sau o doime și o pătrime.', s: { obiecte: DOI_PATRIMI } },
  { c: 'B', q: { text: 'Într-o măsură de 3/4 avem o doime. Câți timpi mai lipsesc?', rostit: 'Într-o măsură de trei pătrimi avem o doime. Câți timpi mai lipsesc?', var: ['unul', 'doi', 'niciunul'], corect: 'unul', bine: 'Corect! Doimea ține doi timpi, iar măsura are trei.', rau: 'Măsura are trei timpi. Doimea ține doi. Mai lipsește un timp.' } },

  // Măsura de patru timpi
  { cap: 5, c: 'B', poza: 'arata', t: 'Măsura de patru timpi, patru pătrimi, sună așa: tare, slab, semitare, slab. Al treilea timp este puțin accentuat, dar mai slab decât primul.', s: { obiecte: [...silabe(4, 60, 175, 70), TACT(4)] } },
  { c: 'B', poza: 'arata', t: 'Pentru patru timpi, mâna desenează o cruce: jos, apoi spre stânga, apoi spre dreapta, apoi sus.', s: { obiecte: [TACT(4, 312)] } },
  { c: 'B', poza: 'arata', t: 'Într-o măsură de patru pătrimi încape o notă întreagă, sau două doimi, sau patru pătrimi, sau opt optimi. Toate fac patru timpi.', s: { obiecte: PATRU_PATRIMI } },
  { c: 'B', q: { text: 'Pentru patru timpi, ce desenează mâna?', var: ['o cruce: jos, stânga, dreapta, sus', 'un triunghi: jos, dreapta, sus', 'o linie: jos, sus'], corect: 'o cruce: jos, stânga, dreapta, sus', bine: 'Corect! Patru mișcări, ca o cruce.', rau: 'Patru timpi, patru mișcări: jos, stânga, dreapta, sus.' }, s: { obiecte: [TACT(4, 312)] } },
  { c: 'B', q: { text: 'În măsura de patru timpi, al treilea timp este...', var: ['semitare', 'cel mai tare', 'mereu o pauză'], corect: 'semitare', bine: 'Bravo! Puțin accentuat, dar mai slab decât primul.', rau: 'Primul timp este tare. Al treilea este semitare: puțin accentuat, dar mai slab decât primul.' } },
  { c: 'B', q: { text: 'Într-o măsură de 4/4 avem o doime. Ce mai încape?', rostit: 'Într-o măsură de patru pătrimi avem o doime. Ce mai încape?', var: ['încă o doime', 'o notă întreagă', 'o singură optime'], corect: 'încă o doime', bine: 'Corect! Doi timpi și încă doi fac patru.', rau: 'Doimea ține doi timpi. Măsura are patru, deci mai încap doi timpi: o doime.' } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Ascultă cum spun și ghicește măsura: TA, ta, ta, TA, ta, ta. Unde revine accentul?', s: { obiecte: accente(['TA', 'ta', 'ta', 'TA', 'ta', 'ta']) } },
  { c: 'B', q: { text: 'TA, ta, ta, TA, ta, ta. Ce măsură este?', var: ['de trei timpi', 'de doi timpi', 'de patru timpi'], corect: 'de trei timpi', bine: 'Corect! Accentul revine la fiecare trei timpi.', rau: 'Numără de la un TA la următorul: TA, ta, ta. Sunt trei timpi.' } },
  { c: 'B', poza: 'arata', t: 'Acum batem măsurile cu corpul. Pe timpul tare batem cu palmele pe genunchi, iar pe timpii slabi batem din palme. Doi timpi: genunchi, palme. Trei timpi: genunchi, palme, palme. Patru timpi: genunchi, palme, palme, palme.', s: { obiecte: [et('g2', '2: genunchi, palme', 312, 100), et('g3', '3: genunchi, palme, palme', 312, 175, '#fef3c7'), et('g4', '4: genunchi, palme, palme, palme', 312, 250, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Bați genunchi, palme, genunchi, palme. În ce măsură bați?', var: ['de doi timpi', 'de trei timpi', 'de patru timpi'], corect: 'de doi timpi', bine: 'Bravo! Genunchii, pe timpul tare, revin la fiecare doi timpi.', rau: 'Genunchii arată timpul tare. Ei revin după fiecare doi timpi: măsura de doi timpi.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: cifrele de la început nu sunt o socoteală de făcut. Nu împărțim nimic. Sus citim câți timpi are măsura, jos citim ce durată are un timp.', s: { obiecte: [...masuri(3), et('c1', 'sus: 3 timpi', 160, 60), et('c2', 'jos: timpul e o pătrime', 200, 325, '#bfdbfe')] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: timpul tare nu este sunetul cel mai lung sau cel mai înalt. Timpul tare este mereu primul timp de după bara de măsură.', s: { obiecte: masuri(3, true) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: o măsură nu are mereu același număr de note. Toate măsurile de aici sunt de doi timpi. Prima are o singură doime, a doua două pătrimi, a treia patru optimi, iar ultima trei optimi.', s: { obiecte: DIFERITE } },
  { c: 'C', poza: 'gandeste', t: 'Stai, ultima măsură are doar trei optimi. Asta face un timp și jumătate!' },
  { c: 'B', poza: 'bucuros', t: 'Ai prins capcana mea! Trei optimi țin doar un timp și jumătate, deci ultima măsură nu e completă. Mai lipsește o optime. Mereu verificăm suma timpilor.', s: { obiecte: [...DIFERITE.slice(0, 4), et('d4', 'lipsește o optime', 517, 285, '#fecaca', 18)] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: la trei timpi, după jos, mâna merge spre dreapta. La patru timpi, după jos, mâna merge întâi spre stânga. Nu le încurca!', s: { obiecte: [TACT(3, 160), TACT(4, 464)] } },
  { c: 'B', q: { text: 'Câte optimi încap într-o măsură de 2/4?', rostit: 'Câte optimi încap într-o măsură de doi pătrimi?', var: ['patru', 'două', 'opt'], corect: 'patru', bine: 'Corect! Doi timpi, iar în fiecare timp intră două optimi.', rau: 'Măsura are doi timpi. Într-un timp intră două optimi, deci în doi timpi intră patru.' } },
  { c: 'B', q: { text: 'La măsura de trei timpi, după jos, mâna merge...', var: ['spre dreapta', 'spre stânga', 'direct în sus'], corect: 'spre dreapta', bine: 'Bravo! Jos, dreapta, sus: triunghiul.', rau: 'Spre stânga merge mâna la patru timpi. La trei timpi: jos, dreapta, sus.' }, s: { obiecte: [TACT(3, 312)] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Mișcarea ne ajută să simțim măsura. Ridică-te și mergi în pas de marș, pe doi timpi: stâng, drept. Pasul cu stângul cade pe timpul tare. Marșul este în măsură binară.', s: { obiecte: [{ k: 'mars', e: '🥁', m: 100, x: 160, y: 160, l: 'marș: 2 timpi' }, { k: 'vals', e: '💃', m: 100, x: 464, y: 160, l: 'vals: 3 timpi' }] } },
  { c: 'B', poza: 'arata', t: 'Acum legănat, ca la vals, pe trei timpi: un pas mai mare pe timpul tare, apoi doi pași mici. Unu, doi, trei, unu, doi, trei. Valsul este în măsură ternară.' },
  { c: 'B', q: { text: 'Un dans legănat, cu un pas mare și doi pași mici, este în măsura...', var: ['ternară', 'binară', 'de patru timpi'], corect: 'ternară', bine: 'Corect! Unu, doi, trei: valsul e în măsura ternară.', rau: 'Un pas mare și doi mici fac trei timpi. Măsura de trei timpi se numește ternară.' } },
  { c: 'B', poza: 'arata', t: 'Și cântecele cunoscute au măsura lor. Numărătoarea Melc, melc, codobelc merge pe doi timpi. Frate Ioane se scrie de obicei în măsura de patru timpi.', s: { obiecte: MELC } },
  { c: 'B', poza: 'arata', t: 'Și acum, tu ești dirijorul! Alege o măsură și arat-o cu mâna. Colegii bat timpul tare pe genunchi și timpii slabi din palme. Apoi schimbă măsura și vezi dacă te urmăresc.', s: { obiecte: [TACT(2, 112, 170), TACT(3, 312, 170), TACT(4, 512, 170)] } },
  { c: 'C', poza: 'bucuros', t: 'Le-am arătat trei timpi și toată clasa a bătut genunchi, palme, palme!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Timpii sunt tari, accentuați, sau slabi.', 'Barele împart melodia în măsuri. Primul timp din măsură e tare.', 'Sus: câți timpi are măsura. Jos, patru: un timp e o pătrime.', 'Doi timpi, binară: tare, slab. Mâna: jos, sus.', 'Trei timpi, ternară: tare, slab, slab. Mâna: jos, dreapta, sus.', 'Patru timpi: tare, slab, semitare, slab. Mâna: jos, stânga, dreapta, sus.', 'În fiecare măsură, suma timpilor e aceeași. La final: bara dublă.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📚 Cuvinte noi', randuri: ['măsură: grup de timpi, între două bare', 'timp tare: timpul accentuat, primul din măsură', 'binară: de doi timpi; ternară: de trei timpi', 'a tacta: a arăta timpii cu mâna, ca dirijorul'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Timpii muzicii sunt tari (accentuați) sau slabi și se repetă în aceeași ordine.',
    'Barele de măsură împart melodia în măsuri. Primul timp de după bară este timpul tare. Cântecul se încheie cu bara dublă.',
    'Cifrele de la început: sus = câți timpi are măsura; jos, 4 = un timp ține cât o pătrime (2/4 se citește „doi pătrimi”).',
    'Măsura de 2 timpi (binară): tare – slab. Mâna: jos, sus.',
    'Măsura de 3 timpi (ternară): tare – slab – slab. Mâna: jos, dreapta, sus.',
    'Măsura de 4 timpi: tare – slab – semitare – slab. Mâna: jos, stânga, dreapta, sus.',
    'Într-o măsură pot fi note diferite, dar suma timpilor e mereu aceeași (2/4: două pătrimi, o doime sau patru optimi).',
    'Marșul este binar, valsul este ternar.',
  ],
  cuvinte: [
    { cuvant: 'măsură', sens: 'grupul de timpi dintre două bare de măsură' },
    { cuvant: 'bară de măsură', sens: 'linia verticală care desparte măsurile' },
    { cuvant: 'timp tare', sens: 'timpul accentuat, primul din fiecare măsură' },
    { cuvant: 'binară / ternară', sens: 'măsura de doi timpi / măsura de trei timpi' },
    { cuvant: 'a tacta', sens: 'a arăta timpii măsurii prin mișcări ale mâinii' },
  ],
  intrebari: [
    { q: 'Ce arată cifra de sus a măsurii 3/4?', r: 'că măsura are trei timpi' },
    { q: 'Cum se numește măsura de doi timpi?', r: 'măsură binară' },
    { q: 'Ce mișcări face mâna la măsura de trei timpi?', r: 'jos, dreapta, sus' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Primul timp din măsură e tare. Doi timpi: tare, slab. Trei timpi: tare, slab, slab. Patru timpi: tare, slab, semitare, slab.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce arată cifra de sus de la începutul portativului?', null, 'câți timpi are o măsură', ['câte rânduri are cântecul', 'cât de repede cântăm']),
    e('Măsura de doi timpi se numește...', null, 'binară', ['ternară', 'dublă']),
    e('Linia verticală care desparte măsurile se numește...', null, 'bară de măsură', ['portativ', 'cheie'], 'Barele împart melodia în măsuri.'),
    e('La sfârșitul cântecului se pune...', null, 'o bară dublă', ['o cheie sol', 'o pauză de optime'], 'Bara dublă, una subțire și una groasă, arată sfârșitul.'),
    // mediu
    e('Valsul este, de obicei, în măsura de...', null, 'trei timpi', ['doi timpi', 'cinci timpi']),
    e('În măsura de patru timpi, al treilea timp este...', null, 'semitare', ['cel mai tare', 'mereu o pauză']),
    e('Pentru doi timpi, mâna se mișcă...', null, 'jos, sus', ['jos, dreapta, sus', 'stânga, dreapta']),
    e('TA, ta, TA, ta. Ce măsură este?', null, 'de doi timpi', ['de trei timpi', 'de patru timpi']),
    e('Timpul tare este...', null, 'primul timp de după bară', ['sunetul cel mai înalt', 'ultimul timp din măsură']),
    // de gândire
    e('Într-o măsură de 4/4 avem o doime. Ce mai încape?', 'Într-o măsură de patru pătrimi avem o doime. Ce mai încape?', 'încă o doime', ['o notă întreagă', 'o singură optime'], 'Doimea ține doi timpi. Măsura are patru, deci mai încap doi timpi: o doime.'),
    e('Câte optimi încap într-o măsură de 2/4?', 'Câte optimi încap într-o măsură de doi pătrimi?', 'patru', ['două', 'opt'], 'Doi timpi, iar într-un timp intră două optimi.'),
    e('Ce încape exact într-o măsură de 3/4?', 'Ce încape exact într-o măsură de trei pătrimi?', 'o doime și o pătrime', ['o notă întreagă', 'două doimi'], 'Doi timpi și încă unul fac trei.'),
    e('O măsură de 2/4 are trei optimi. Ce îi lipsește?', 'O măsură de doi pătrimi are trei optimi. Ce îi lipsește?', 'o optime', ['o pătrime', 'nimic'], 'Trei optimi țin un timp și jumătate. Până la doi timpi lipsește jumătate de timp.'),
    e('La patru timpi, după jos, mâna merge întâi...', null, 'spre stânga', ['spre dreapta', 'în sus'], 'Patru timpi: jos, stânga, dreapta, sus.'),
  ];
}
