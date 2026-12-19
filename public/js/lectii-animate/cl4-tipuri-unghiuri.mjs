// Matematică, clasa a IV-a: Unghiuri drepte, ascuțite și obtuze – mărimea unghiului (cât de deschise sunt laturile),
// unghiul drept ca un colț de foaie (echerul, echerul din hârtie îndoită), ascuțit și obtuz comparate cu echerul,
// compararea a trei unghiuri; elementele unei figuri plane (vârf, latură, unghi): unghiurile triunghiului și ale unei
// căsuțe cu cinci vârfuri; unghiurile limbilor ceasului și ale obiectelor din jur. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-tipuri-unghiuri', titlu: 'Unghiuri drepte, ascuțite și obtuze', icon: '📐', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-tipuri-unghiuri'] };
export const CAPITOLE = ['Pornim', 'Trei feluri de unghiuri', 'Unghiurile figurilor', 'Unghiuri în jur', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const n1 = (v) => +v.toFixed(1);
const txt = (x, y, s, c = '#fde68a', m = 24) => `<text x="${n1(x)}" y="${n1(y + 8)}" font-size="${m}" font-family="Arial" font-weight="700" fill="${c}" text-anchor="middle">${s}</text>`;
const linie = (x1, y1, x2, y2, c = '#fff8dc', w = 6) => `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
// semnul unghiului din vârful P, între direcțiile spre A și spre B: pătrățel la unghiul drept, arc la celelalte
const semn = (P, A, B, { r = 26, c = '#f472b6', w = 4 } = {}) => {
  const u = (Q) => { const dx = Q[0] - P[0], dy = Q[1] - P[1], d = Math.hypot(dx, dy); return [dx / d, dy / d]; };
  const a = u(A), b = u(B), cos = a[0] * b[0] + a[1] * b[1];
  if (Math.abs(cos) < 1e-6) {
    const k = r * 0.7;
    return `<path d="M${n1(P[0] + a[0] * k)} ${n1(P[1] + a[1] * k)} L${n1(P[0] + (a[0] + b[0]) * k)} ${n1(P[1] + (a[1] + b[1]) * k)} L${n1(P[0] + b[0] * k)} ${n1(P[1] + b[1] * k)}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  }
  const cr = a[0] * b[1] - a[1] * b[0];
  return `<path d="M${n1(P[0] + a[0] * r)} ${n1(P[1] + a[1] * r)} A${r} ${r} 0 0 ${cr > 0 ? 1 : 0} ${n1(P[0] + b[0] * r)} ${n1(P[1] + b[1] * r)}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
};
// un unghi de `g` grade, într-un pătrat de 300 × 300, cu vârful în centru; prima latură sub unghiul `rot`
// (0 = spre dreapta, măsurat în sus), a doua sub `rot + g`. `tip` = felul unghiului, scris în desen (îl verifică un script).
// echer = echerul așezat cu colțul drept în vârf și cu o margine pe prima latură; litere = [a doua latură, vârful, prima]
const unghi = (tip, g, { rot = 0, L = 120, culoare = '#fff8dc', echer = false, litere = null, nr = '' } = {}) => {
  const R = Math.PI / 180, pt = (a, r) => [150 + r * Math.cos(a * R), 150 - r * Math.sin(a * R)];
  const O = [150, 150], B = pt(rot, L), A = pt(rot + g, L);
  let s = '';
  if (echer) { const e = pt(rot, 95), f = pt(rot + 90, 95); s += `<path class="echer" d="M150 150 L${n1(e[0])} ${n1(e[1])} L${n1(f[0])} ${n1(f[1])} Z" fill="#60a5fa" fill-opacity="0.35" stroke="#93c5fd" stroke-width="3"/>`; }
  s += `<g class="unghi-${tip}">${linie(150, 150, B[0], B[1], culoare)}${linie(150, 150, A[0], A[1], culoare)}</g>`;
  s += semn(O, B, A, { r: 30 }) + '<circle cx="150" cy="150" r="7" fill="#f472b6"/>';
  if (litere) { const [la, lo, lb] = litere, o = pt(rot + g / 2 + 180, 26), b = pt(rot, L + 20), a = pt(rot + g, L + 20); s += txt(...o, lo) + txt(...b, lb) + txt(...a, la); }
  if (nr) { const p = pt(rot + g / 2, 62); s += txt(p[0], p[1], nr, '#86efac', 30); }
  return svg(s, 300, 300);
};
const U = (k, tip, g, { x = 312, y = 230, m = 300, ...opt } = {}) => ({ k, img: unghi(tip, g, opt), x, y, m, h: m });
// foaia îndoită de două ori: cele două margini drepte sunt îndoiturile și formează un unghi drept
const FOAIE = svg(`<path d="M40 230 L270 230 C255 170 285 130 225 100 C175 72 150 35 40 30 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/><g class="unghi-drept">${linie(40, 230, 270, 230, '#60a5fa', 7)}${linie(40, 230, 40, 30, '#60a5fa', 7)}</g>${semn([40, 230], [270, 230], [40, 30], { r: 34 })}`, 300, 260);
// un poligon cu semnele unghiurilor; litere = numele vârfurilor, în ordine; lum = indicele unghiului luminat
const poligon = (cls, pts, { litere = '', fill = '#3b82f6', lum = -1, semne = true, w = 300, h = 300 } = {}) => {
  const n = pts.length, cx = pts.reduce((s, p) => s + p[0], 0) / n, cy = pts.reduce((s, p) => s + p[1], 0) / n;
  let s = `<polygon class="${cls}" points="${pts.map((p) => p.map(n1).join(',')).join(' ')}" fill="${fill}" fill-opacity=".35" stroke="#fff8dc" stroke-width="5" stroke-linejoin="round"/>`;
  pts.forEach((P, i) => {
    if (semne || i === lum) s += semn(P, pts[(i + n - 1) % n], pts[(i + 1) % n], i === lum ? { r: 34, c: '#fde68a', w: 7 } : {});
    if (litere[i]) { const d = Math.hypot(P[0] - cx, P[1] - cy); s += txt(P[0] + ((P[0] - cx) / d) * 22, P[1] + ((P[1] - cy) / d) * 22, litere[i]); }
  });
  return svg(s, w, h);
};
const TRI = [[40, 240], [280, 240], [120, 52]]; // triunghiul ABC, cu toate unghiurile ascuțite
// căsuța: pereți de 180 × 140 și acoperiș urcat cu 107,26 (pantă de 50 de grade): 2 drepte, 2 obtuze, 1 ascuțit
const CASA = [[60, 275], [240, 275], [240, 135], [150, 27.74], [60, 135]];
// un ceas simplu, la ora fixă `ora`: limba mare spre 12, limba mică spre `ora`
const ceas = (ora) => {
  const R = Math.PI / 180, P = (r, u) => [120 + r * Math.sin(u * R), 120 - r * Math.cos(u * R)];
  let s = '<circle cx="120" cy="120" r="98" fill="#fff" stroke="#f59e0b" stroke-width="8"/>';
  for (let i = 1; i <= 12; i++) { const [x, y] = P(78, i * 30); s += `<text x="${n1(x)}" y="${n1(y + 7)}" font-size="20" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">${i}</text>`; }
  const [hx, hy] = P(46, (ora % 12) * 30);
  s += `<g class="ceas-${ora}"><line x1="120" y1="120" x2="120" y2="52" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/><line x1="120" y1="120" x2="${n1(hx)}" y2="${n1(hy)}" stroke="#dc2626" stroke-width="9" stroke-linecap="round"/></g><circle cx="120" cy="120" r="7" fill="#1e293b"/>`;
  return svg(s, 240, 240);
};
const C = (k, ora, x = 312, y = 180, m = 250) => ({ k, img: ceas(ora), x, y, m, h: m });
const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });
// cele trei familii, una lângă alta
const TREI = (etichete) => [U('u1', 'ascutit', 40, { x: 110, y: 210, m: 200 }), U('u2', 'drept', 90, { x: 312, y: 210, m: 200 }), U('u3', 'obtuz', 140, { x: 514, y: 210, m: 200 }),
  ...(etichete ? [et('e1', 'ascuțit', 110, 330, '#bbf7d0'), et('e2', 'drept', 312, 330, '#fbcfe8'), et('e3', 'obtuz', 514, 330, '#fde68a')] : [])];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. În clasa a treia ai cunoscut unghiul și echerul. Azi împărțim unghiurile în trei familii și le căutăm în colțurile figurilor geometrice.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că un unghi are un vârf și două laturi. Dar unghiurile nu arată toate la fel: unele sunt strânse, altele sunt larg deschise.', s: { obiecte: TREI(false) } },
  { c: 'B', poza: 'arata', t: 'Ai observat bine. Mărimea unui unghi ne spune cât de mult s-au depărtat laturile una de alta, ca lamele unei foarfece care se deschide. Lungimea laturilor nu contează.', s: { obiecte: [...TREI(false), { k: 'foarfeca', e: '✂️', m: 70, x: 312, y: 60 }] } },

  // Trei feluri de unghiuri
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul fel este unghiul drept. El este ca un colț de foaie. Echerul are și el un colț drept, iar pe desen marcăm unghiul drept cu un pătrățel.', s: { obiecte: [U('u2', 'drept', 90, { x: 240, y: 240, m: 300 }), { k: 'foaie', e: '📄', m: 90, x: 500, y: 120 }, { k: 'echer', e: '📐', m: 90, x: 500, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'Nu ai echer? Ți-l faci din hârtie! Îndoi o foaie, chiar și una ruptă strâmb. Apoi o mai îndoi o dată, așa încât prima îndoitură să cadă exact peste ea însăși. Colțul care se formează este un unghi drept.', s: { obiecte: [{ k: 'hartie', img: FOAIE, x: 200, y: 200, m: 300, h: 260 }, et('p1', '1. îndoim foaia', 490, 130, '#fef3c7', 20), et('p2', '2. o îndoim din nou,', 490, 200, '#fef3c7', 20), et('p3', 'îndoitură peste îndoitură', 490, 245, '#fef3c7', 20), et('p4', 'colțul este drept!', 490, 310, '#fbcfe8', 20)] } },
  { c: 'B', poza: 'arata', t: 'Acum comparăm cu echerul. Punem colțul lui în vârful unghiului și o margine pe o latură. Dacă a doua latură rămâne sub echer, unghiul este ascuțit, adică mai mic decât unghiul drept. Dacă iese în afara echerului, unghiul este obtuz, adică mai mare decât cel drept.', s: { obiecte: [U('u1', 'ascutit', 45, { x: 160, y: 230, m: 270, echer: true }), U('u3', 'obtuz', 130, { x: 464, y: 230, m: 270, echer: true }), et('e1', 'ascuțit: sub echer', 160, 360, '#bbf7d0'), et('e3', 'obtuz: iese afară', 464, 360, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Atenție la unghiul obtuz: laturile lui sunt mai deschise decât la unghiul drept, dar nu ajung în linie dreaptă. Pe tablă vezi cele trei feluri, de la cel mai strâns la cel mai deschis.', s: { obiecte: TREI(true) } },
  { c: 'B', q: { text: 'Ce fel de unghi este acesta?', var: ['ascuțit', 'drept', 'obtuz'], corect: 'obtuz', bine: 'Corect! Laturile sunt mai deschise decât la colțul unei foi, dar nu ajung în linie dreaptă: unghiul este obtuz.', rau: 'Compară-l cu un colț de foaie: laturile lui sunt mai deschise. Un unghi mai mare decât cel drept este obtuz.' }, s: { obiecte: [U('u', 'obtuz', 120, { rot: 20 })] } },
  { c: 'B', q: { text: 'Unghiul pare aproape drept. Ce arată echerul?', var: ['este ascuțit', 'este drept', 'este obtuz'], corect: 'este ascuțit', bine: 'Bravo! A doua latură rămâne puțin sub echer, deci unghiul este mai mic decât cel drept: ascuțit. Când ochiul nu e sigur, echerul hotărăște.', rau: 'Uită-te atent: a doua latură nu ajunge la marginea echerului, rămâne sub el. Unghiul este mai mic decât cel drept, deci ascuțit.' }, s: { obiecte: [U('u', 'ascutit', 76, { echer: true })] } },
  { c: 'B', q: { text: 'Care unghi este cel mai mare?', var: ['unghiul 1', 'unghiul 2', 'unghiul 3'], corect: 'unghiul 2', bine: 'Corect! Unghiul doi este obtuz, iar laturile lui sunt cele mai depărtate. Unghiul trei este drept, iar unghiul unu este ascuțit.', rau: 'Nu te uita la poziție, ci la deschidere. Unghiul trei este drept, unghiul unu este mai strâns, iar unghiul doi este cel mai deschis: el este cel mai mare.' }, s: { obiecte: [U('u1', 'ascutit', 70, { x: 110, y: 210, m: 210, rot: 10, nr: '1' }), U('u2', 'obtuz', 115, { x: 312, y: 210, m: 210, rot: 330, nr: '2' }), U('u3', 'drept', 90, { x: 514, y: 230, m: 210, rot: 45, nr: '3' })] } },

  // Unghiurile figurilor
  { cap: 2, c: 'B', poza: 'arata', t: 'Unghiurile se ascund și în figurile geometrice. În triunghiul A B C, vârfurile sunt punctele A, B și C. Laturile sunt segmentele A B, B C și C A. În fiecare vârf, două laturi se întâlnesc și formează un unghi.', s: { obiecte: [{ k: 'fig', img: poligon('triunghi', TRI, { litere: 'ABC', fill: '#22c55e', w: 320, h: 280 }), x: 200, y: 200, m: 320, h: 280 }, et('e1', 'vârfuri: A, B, C', 490, 110), et('e2', 'laturi: AB, BC, CA', 490, 190), et('e3', 'unghiuri: 3', 490, 270, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Unghiul din vârful B este format de laturile B A și B C. Pe scurt, îl numim unghiul B. Fiecare unghi al unei figuri poate fi ascuțit, drept sau obtuz. Aici, unghiul B este ascuțit.', s: { obiecte: [{ k: 'fig', img: poligon('triunghi', TRI, { litere: 'ABC', fill: '#22c55e', semne: false, lum: 1, w: 320, h: 280 }), x: 200, y: 200, m: 320, h: 280 }, et('e1', 'unghiul B', 490, 150, '#fde68a'), et('e2', 'laturile BA și BC', 490, 230)] } },
  { c: 'B', q: { text: 'Ce laturi formează unghiul din vârful C?', rostit: 'Ce laturi ale triunghiului formează unghiul din vârful C?', var: ['C A și C B', 'A B și B C', 'A B și C A'], corect: 'C A și C B', bine: 'Bravo! Unghiul C are vârful în C, deci laturile lui pleacă din C: C A și C B.', rau: 'Laturile unghiului pleacă din vârful lui. Din C pleacă laturile C A și C B. Latura A B nici nu atinge vârful C.' }, s: { obiecte: [{ k: 'fig', img: poligon('triunghi', TRI, { litere: 'ABC', fill: '#22c55e', semne: false, lum: 2, w: 320, h: 280 }), x: 312, y: 200, m: 320, h: 280 }] } },
  { c: 'B', poza: 'arata', t: 'Acum cercetăm o figură cu cinci vârfuri: o căsuță. Unghiurile de jos, dintre pereți și podea, sunt drepte. Le vezi după pătrățele. Ce fel sunt celelalte trei unghiuri?', s: { obiecte: [{ k: 'fig', img: poligon('casa', CASA, { fill: '#f59e0b' }), x: 312, y: 200, m: 320, h: 320 }] } },
  { c: 'B', q: { text: 'Câte unghiuri obtuze are căsuța?', var: [2, 1, 3], corect: 2, bine: 'Corect! Cele două unghiuri de la streașină, unde acoperișul se sprijină pe pereți, sunt mai deschise decât un colț de foaie: sunt obtuze.', rau: 'Caută unghiurile mai deschise decât colțul echerului. Sunt cele două de la streașină, unde acoperișul întâlnește pereții: două unghiuri obtuze.' } },
  { c: 'B', poza: 'arata', t: 'Iar unghiul din vârful acoperișului este ascuțit, mai strâns decât colțul echerului. Căsuța are deci cinci unghiuri: două drepte, două obtuze și unul ascuțit. Cinci vârfuri, cinci unghiuri.', s: { obiecte: [{ k: 'fig', img: poligon('casa', CASA, { fill: '#f59e0b' }), x: 220, y: 200, m: 320, h: 320 }, et('e1', 'drepte: 2', 500, 130, '#fbcfe8'), et('e2', 'obtuze: 2', 500, 200, '#fde68a'), et('e3', 'ascuțit: 1', 500, 270, '#bbf7d0')] } },
  { c: 'C', poza: 'gandeste', t: 'Am înțeles! O figură are tot atâtea unghiuri câte vârfuri are. Deci un dreptunghi are patru unghiuri, și toate sunt drepte.' },

  // Unghiuri în jur
  { cap: 3, c: 'B', poza: 'arata', t: 'Unghiurile sunt peste tot în jurul nostru. Limbile ceasului formează la ora două un unghi ascuțit, la ora trei un unghi drept, iar la ora patru un unghi obtuz.', s: { obiecte: [C('c1', 2, 110, 170, 190), C('c2', 3, 312, 170, 190), C('c3', 4, 514, 170, 190), et('e1', 'ora 2: ascuțit', 110, 300, '#bbf7d0', 20), et('e2', 'ora 3: drept', 312, 300, '#fbcfe8', 20), et('e3', 'ora 4: obtuz', 514, 300, '#fde68a', 20)] } },
  { c: 'B', q: { text: 'La ora 8 fix, ce unghi formează limbile ceasului?', rostit: 'La ora opt fix, ce fel de unghi formează limbile ceasului?', var: ['ascuțit', 'drept', 'obtuz'], corect: 'obtuz', bine: 'Bravo! Limba mică arată spre opt, departe de doisprezece. Unghiul dintre limbi este mai mare decât cel drept, deci obtuz.', rau: 'La ora nouă unghiul ar fi drept. La ora opt, limba mică este și mai departe de doisprezece, deci unghiul este mai deschis: obtuz.' }, s: { obiecte: [C('c1', 8)] } },
  { c: 'C', poza: 'bucuros', t: 'Și laptopul are unghiuri! Când îl deschid larg, capacul și tastatura fac un unghi obtuz. Când aproape îl închid, unghiul devine ascuțit.', s: { obiecte: [{ k: 'laptop', e: '💻', m: 120, x: 312, y: 170 }] } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Și foarfeca, și ușa care se deschide, și cartea fac unghiuri care se strâng sau se deschid. Colțurile caietului și ale tablei, în schimb, rămân mereu drepte.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele trei feluri de unghiuri.', s: { obiecte: [], card: { titlu: '⭐ Unghiuri drepte, ascuțite și obtuze', randuri: ['Unghiul drept este ca un colț de foaie, ca la echer.', 'Unghiul ascuțit este mai mic decât unghiul drept.', 'Unghiul obtuz este mai mare decât cel drept, dar nu e linie dreaptă.', 'Verificăm cu echerul pus în vârful unghiului.', 'O figură are tot atâtea unghiuri câte vârfuri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Compară unghiul cu un colț de foaie: mai strâns înseamnă ascuțit, mai deschis înseamnă obtuz.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Un unghi mai mic decât unghiul drept se numește…', 'Cum se numește un unghi mai mic decât unghiul drept?', 'ascuțit', ['obtuz', 'drept']),
    e('Echerul pus în vârf: a doua latură iese în afara lui. Unghiul este…', 'Pui echerul în vârful unghiului, iar a doua latură iese în afara lui. Ce fel de unghi este?', 'obtuz', ['ascuțit', 'drept']),
    e('Îndoi o foaie de două ori, îndoitură peste îndoitură. Ce unghi are colțul?', 'Îndoi o foaie de două ori, cu îndoitura peste îndoitură. Ce fel de unghi are colțul format?', 'drept', ['ascuțit', 'obtuz'], 'Colțul obținut așa este un echer de hârtie.'),
    e('La ora 10 fix, limbile ceasului formează un unghi…', 'La ora zece fix, ce fel de unghi formează limbile ceasului?', 'ascuțit', ['drept', 'obtuz'], 'La ora nouă unghiul este drept. La ora zece, limba mică se apropie de doisprezece.'),
    e('Un poligon are 6 vârfuri. Câte unghiuri are?', 'Un poligon are șase vârfuri. Câte unghiuri are?', 6, [5, 12], 'În fiecare vârf este câte un unghi.'),
    e('În triunghiul MNP, unghiul N este format de laturile…', 'În triunghiul M N P, ce laturi formează unghiul N?', 'N M și N P', ['M P și N P', 'M N și M P'], 'Laturile unghiului pleacă din vârful lui, N.'),
  ];
}
