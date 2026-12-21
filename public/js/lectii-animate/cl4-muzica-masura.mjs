// Muzică și mișcare, clasa a IV-a: Măsurile de 2, 3 și 4 timpi – bara de măsură și măsura; timpul tare (accentuat) de la
// începutul fiecărei măsuri; cifrele de la început (sus: câți timpi, jos: 4 = fiecare timp e o pătrime); măsura de doi
// timpi (binară, tare – slab, ca la marș), de trei timpi (ternară, tare – slab – slab, ca la vals) și de patru timpi
// (tare – slab – semitare – slab); mișcările de tactare cu mâna dreaptă (jos-sus; jos-dreapta-sus; jos-stânga-dreapta-sus).
// Portativul și schemele de tactare sunt desenate (SVG). Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-masura', titlu: 'Măsurile de 2, 3 și 4 timpi', icon: '🥁', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['4-muzica-masura'] };
export const CAPITOLE = ['Pornim', 'Bara și timpul tare', 'Doi și trei timpi', 'Patru timpi', 'Regula'];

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
// Timpii unei măsuri, ca silabe: TARE mare, slab mic; în stânga tablei.
const TIMPI = { 2: ['TA', 'ta'], 3: ['TA', 'ta', 'ta'], 4: ['TA', 'ta', 'Ta', 'ta'] };
const silabe = (n, x0 = 60, y = 175, pas = 62) => TIMPI[n].map((w, i) => ({ k: `s${i}`, w, box: true, bg: i === 0 ? GALBEN : i === 2 && n === 4 ? '#fef3c7' : '#ffffff', m: i === 0 ? 34 : i === 2 && n === 4 ? 28 : 22, x: x0 + i * pas, y }));
const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
// Pe portativ: pătrimi pe sol1, câte n într-o măsură, două măsuri.
const masuri = (n, lum = false) => {
  const pas = n === 4 ? 52 : n === 3 ? 64 : 80, x0 = 150, bara = x0 + n * pas - pas / 2 + 10;
  const el = [];
  for (let m = 0; m < 2; m++) for (let i = 0; i < n; i++) el.push(N(4, x0 + m * (n * pas + 20) + i * pas, 'p', { l: lum && i === 0 }));
  return [PORT(el, { masura: [String(n), '4'], bare: [bara], finala: x0 + 2 * n * pas + 20 - pas / 2 + 20, masuraLumina: lum }),
    ...el.map((o, j) => eti(`t${j}`, j % n === 0 ? 'TA' : 'ta', o.x, 285, j % n === 0 ? GALBEN : undefined))];
};

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi bătem, pășim și dirijăm. Învățăm cum se grupează timpii muzicii în măsuri de doi, de trei și de patru timpi.', s: { obiecte: [TACT(2, 112, 170), TACT(3, 312, 170), TACT(4, 512, 170)] } },
  { c: 'C', poza: 'gandeste', t: 'Când mergem în pas de marș, spunem stâng, drept, stâng, drept. Și pasul cu stângul îl apăsăm mai tare!' },
  { c: 'B', poza: 'arata', t: 'Ai simțit singur un lucru important: timpii nu sunt toți la fel. Unii sunt tari, accentuați, alții sunt slabi. Timpii tari și slabi se repetă mereu în aceeași ordine.', s: { obiecte: silabe(2, 220, 175, 180) } },

  // Bara și timpul tare
  { cap: 1, c: 'B', poza: 'arata', t: 'Pe portativ, liniile verticale numite bare de măsură împart melodia în bucăți egale, numite măsuri. Primul timp din fiecare măsură este timpul tare.', s: { obiecte: masuri(2, true) } },
  { c: 'B', poza: 'arata', t: 'La începutul cântecului, după cheie, stau două cifre, una peste alta. Cifra de sus ne spune câți timpi are fiecare măsură. Cifra de jos, patru, ne spune că fiecare timp ține cât o pătrime.', s: { obiecte: [...masuri(2), et('c1', 'sus: câți timpi', 160, 60), et('c2', 'jos: pătrimea', 160, 325, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Ce ne arată cifra de sus de la începutul portativului?', var: ['câți timpi are o măsură', 'câte note are cântecul', 'cât de tare cântăm'], corect: 'câți timpi are o măsură', bine: 'Corect! Cifra de sus arată câți timpi are fiecare măsură.', rau: 'Cifra de sus ne spune câți timpi încap într-o măsură. Cea de jos arată ce durată are un timp.' } },

  // Doi și trei timpi
  { cap: 2, c: 'B', poza: 'arata', t: 'În măsura de doi timpi auzim: tare, slab, tare, slab. Se numește măsură binară. Așa merg marșurile: stâng, drept.', s: { obiecte: masuri(2, true) } },
  { c: 'B', poza: 'arata', t: 'Dirijorii arată timpii cu mâna. Pentru doi timpi, mâna dreaptă coboară pe timpul tare și urcă pe timpul slab: jos, sus. Încearcă și tu!', s: { obiecte: [...silabe(2, 90, 175, 90), TACT(2)] } },
  { c: 'B', poza: 'arata', t: 'În măsura de trei timpi auzim: tare, slab, slab. Se numește măsură ternară. Așa se leagănă valsul: unu, doi, trei, unu, doi, trei.', s: { obiecte: masuri(3, true) } },
  { c: 'B', poza: 'arata', t: 'Pentru trei timpi, mâna desenează un triunghi: jos pe timpul tare, apoi spre dreapta, apoi sus, de unde o luăm de la capăt.', s: { obiecte: [...silabe(3, 70, 175, 80), TACT(3)] } },
  { c: 'C', poza: 'bucuros', t: 'Jos, dreapta, sus! Parcă desenez în aer.' },
  { c: 'B', q: { text: 'Valsul are timpii tare, slab, slab. În ce măsură este?', var: ['de trei timpi', 'de doi timpi', 'de patru timpi'], corect: 'de trei timpi', bine: 'Bravo! Valsul este în măsura de trei timpi, ternară.', rau: 'Numără: tare, slab, slab. Sunt trei timpi, deci măsura de trei timpi.' }, s: { obiecte: silabe(3, 220, 175, 90) } },
  { c: 'B', q: { text: 'Cum mișcăm mâna în măsura de doi timpi?', var: ['jos, sus', 'jos, dreapta, sus', 'sus, sus'], corect: 'jos, sus', bine: 'Corect! Jos pe timpul tare, sus pe timpul slab.', rau: 'La doi timpi avem doar două mișcări: jos pe timpul tare, apoi sus.' } },

  // Patru timpi
  { cap: 3, c: 'B', poza: 'arata', t: 'În măsura de patru timpi auzim: tare, slab, mai puțin tare, slab. Al treilea timp se numește semitare: e puțin accentuat, dar mai slab decât primul.', s: { obiecte: masuri(4, true) } },
  { c: 'B', poza: 'arata', t: 'Pentru patru timpi, mâna desenează o cruce: jos, apoi spre stânga, apoi spre dreapta, apoi sus. Hai să dirijăm împreună: unu, doi, trei, patru!', s: { obiecte: [...silabe(4, 60, 175, 70), TACT(4)] } },
  { c: 'B', q: { text: 'În măsura de patru timpi, care timp este cel mai tare?', var: ['primul', 'al doilea', 'al patrulea'], corect: 'primul', bine: 'Corect! Primul timp e tare, iar al treilea e semitare.', rau: 'În orice măsură, primul timp este cel tare. În măsura de patru timpi, al treilea e semitare.' }, s: { obiecte: silabe(4, 170, 175, 95) } },
  { c: 'B', q: { text: 'Câte pătrimi încap într-o măsură de 3/4?', rostit: 'Câte pătrimi încap într-o măsură de trei pătrimi?', var: ['trei', 'patru', 'două'], corect: 'trei', bine: 'Bravo! Trei timpi, fiecare cât o pătrime.', rau: 'Cifra de sus, trei, spune câți timpi sunt. Cifra de jos, patru, spune că fiecare timp e o pătrime. Deci trei pătrimi.' }, s: { obiecte: masuri(3) } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte măsurile.', s: { obiecte: [], card: { titlu: '⭐ Măsura', randuri: ['Barele de măsură împart melodia în măsuri egale.', 'Primul timp din măsură este cel tare.', 'Doi timpi: tare, slab. Mâna: jos, sus.', 'Trei timpi: tare, slab, slab. Mâna: jos, dreapta, sus.', 'Patru timpi: tare, slab, semitare, slab. Mâna: jos, stânga, dreapta, sus.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Primul timp din măsură e tare. Doi timpi: tare, slab. Trei timpi: tare, slab, slab. Patru timpi: tare, slab, semitare, slab.' });
  return [
    e('Liniile verticale care împart melodia în măsuri se numesc...', null, 'bare de măsură', ['chei', 'portative']),
    e('Măsura de doi timpi se numește...', null, 'binară', ['ternară', 'finală']),
    e('Măsura de trei timpi se numește...', null, 'ternară', ['binară', 'dublă']),
    e('Un marș, cu pașii stâng, drept, are de obicei...', null, 'doi timpi', ['trei timpi', 'cinci timpi']),
    e('Pentru trei timpi, mâna se mișcă...', null, 'jos, dreapta, sus', ['jos, sus', 'jos, stânga, dreapta, sus']),
    e('În măsura de 4/4, al treilea timp este...', 'În măsura de patru pătrimi, al treilea timp este...', 'semitare', ['cel mai tare', 'o pauză']),
    e('Cifra de jos, 4, ne spune că un timp ține cât...', 'Cifra de jos, patru, ne spune că un timp ține cât...', 'o pătrime', ['o doime', 'o notă întreagă']),
  ];
}
