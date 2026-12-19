// Matematică, clasa a IV-a (varianta Completă): Unghiuri drepte, ascuțite și obtuze, pe larg – unghiul care se deschide
// (o latură se rotește: ascuțit → drept → obtuz → linie dreaptă, care nu mai este obtuz), definițiile, compararea prin
// suprapunere, jumătatea de unghi drept din hârtie îndoită, unghiuri pe caroiajul caietului; elementele unei figuri
// plane (vârfuri, laturi, unghiuri) la un patrulater, cu sortarea unghiurilor; capcanele (unghiul aproape drept, linia
// dreaptă, lungimea și poziția laturilor, triunghiul cu cel mult un unghi drept sau obtuz); aplicații: orele fixe,
// rama împinsă într-o parte, colțurile mobilei. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-tipuri-unghiuri-complet', baza: 'cl4-tipuri-unghiuri', titlu: 'Unghiuri drepte, ascuțite și obtuze', icon: '📐', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-tipuri-unghiuri'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const n1 = (v) => +v.toFixed(1);
const txt = (x, y, s, c = '#fde68a', m = 24) => `<text x="${n1(x)}" y="${n1(y + 8)}" font-size="${m}" font-family="Arial" font-weight="700" fill="${c}" text-anchor="middle">${s}</text>`;
const linie = (x1, y1, x2, y2, c = '#fff8dc', w = 6, extra = '') => `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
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
const unghi = (tip, g, { rot = 0, L = 120, culoare = '#fff8dc', echer = false } = {}) => {
  const R = Math.PI / 180, pt = (a, r) => [150 + r * Math.cos(a * R), 150 - r * Math.sin(a * R)];
  const B = pt(rot, L), A = pt(rot + g, L);
  let s = '';
  if (echer) { const e = pt(rot, 95), f = pt(rot + 90, 95); s += `<path class="echer" d="M150 150 L${n1(e[0])} ${n1(e[1])} L${n1(f[0])} ${n1(f[1])} Z" fill="#60a5fa" fill-opacity="0.35" stroke="#93c5fd" stroke-width="3"/>`; }
  s += `<g class="unghi-${tip}">${linie(150, 150, B[0], B[1], culoare)}${linie(150, 150, A[0], A[1], culoare)}</g>`;
  s += semn([150, 150], B, A, { r: 30 }) + '<circle cx="150" cy="150" r="7" fill="#f472b6"/>';
  return svg(s, 300, 300);
};
const U = (k, tip, g, { x = 312, y = 230, m = 300, ...opt } = {}) => ({ k, img: unghi(tip, g, opt), x, y, m, h: m });
// două unghiuri suprapuse: vârf peste vârf, prima latură comună; roșu = 35 de grade, albastru = 60 de grade
const SUPRA = (() => {
  const R = Math.PI / 180, O = [40, 220], p = (a, L) => [O[0] + L * Math.cos(a * R), O[1] - L * Math.sin(a * R)];
  const r = p(35, 230), b = p(60, 200);
  return svg(`<g class="unghi-ascutit">${linie(40, 220, 290, 220)}${linie(40, 220, r[0], r[1], '#fca5a5')}</g><g class="unghi-ascutit">${linie(40, 220, 290, 220)}${linie(40, 220, b[0], b[1], '#93c5fd')}</g>${semn(O, [290, 220], r, { r: 50, c: '#fca5a5' })}${semn(O, [290, 220], b, { r: 34, c: '#93c5fd' })}<circle cx="40" cy="220" r="7" fill="#f472b6"/>`, 300, 240);
})();
// foaia îndoită: colțul drept și, punctat, a treia îndoitură, care taie unghiul drept în două jumătăți ascuțite
const FOAIE = svg(`<path d="M40 230 L270 230 C255 170 285 130 225 100 C175 72 150 35 40 30 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/><g class="unghi-drept">${linie(40, 230, 270, 230, '#60a5fa', 7)}${linie(40, 230, 40, 30, '#60a5fa', 7)}</g><g class="unghi-ascutit">${linie(40, 230, 270, 230, '#60a5fa', 7)}${linie(40, 230, 200, 70, '#f472b6', 5, ' stroke-dasharray="12 9"')}</g>${semn([40, 230], [270, 230], [200, 70], { r: 60, c: '#86efac', w: 6 })}`, 300, 260);
// caroiajul caietului de matematică (pătrățele de 30): un unghi drept pe linii, unul ascuțit și unul obtuz pe diagonale
const CAROIAJ = (() => {
  let s = '<rect x="0" y="0" width="360" height="240" fill="#f8fafc"/>';
  for (let i = 0; i <= 12; i++) s += `<path d="M${i * 30} 0 V240" stroke="#93c5fd" stroke-width="1.5"/>`;
  for (let i = 0; i <= 8; i++) s += `<path d="M0 ${i * 30} H360" stroke="#93c5fd" stroke-width="1.5"/>`;
  const u = (tip, O, A, B) => `<g class="unghi-${tip}">${linie(O[0], O[1], A[0], A[1], '#1e293b', 5)}${linie(O[0], O[1], B[0], B[1], '#1e293b', 5)}</g>${semn(O, A, B, { r: 22, c: '#db2777' })}<circle cx="${O[0]}" cy="${O[1]}" r="5" fill="#db2777"/>`;
  return svg(s + u('drept', [30, 210], [120, 210], [30, 120]) + u('ascutit', [150, 210], [240, 210], [210, 150]) + u('obtuz', [300, 210], [330, 210], [240, 150]), 360, 240);
})();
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
// patrulaterul ABCD: A și D drepte, B ascuțit, C obtuz
const ABCD = [[40, 250], [290, 250], [210, 90], [40, 90]];
const patr = (k, opt = {}, x = 200, m = 330) => ({ k, img: poligon('patrulater', ABCD, { litere: 'ABCD', fill: '#a855f7', w: 330, h: 290, ...opt }), x, y: 200, m, h: Math.round((m * 290) / 330) });
// trei triunghiuri: cu toate unghiurile ascuțite, cu un unghi drept, cu un unghi obtuz (clasa = felul celui mai mare unghi)
const tri = (cls, pts) => poligon(cls, pts, { fill: '#22c55e', w: 200, h: 170 });
const T_ASC = tri('triunghi-ascutit', [[20, 150], [170, 150], [80, 20]]);
const T_DR = tri('triunghi-drept', [[30, 150], [170, 150], [30, 20]]);
const T_OB = tri('triunghi-obtuz', [[10, 150], [190, 150], [60, 95]]);
// rama din bețe: dreptunghiul, apoi împinsă într-o parte (laturile își păstrează lungimea: 200 și 120)
const rama = (impinsa) => {
  const sus = impinsa ? [[300, 96.08], [100, 96.08]] : [[240, 80], [40, 80]];
  return poligon(impinsa ? 'paralelogram' : 'dreptunghi', [[40, 200], [240, 200], ...sus], { fill: '#b45309', w: 340, h: 240 });
};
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

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi cercetăm pe larg unghiurile drepte, ascuțite și obtuze: cum se deschide un unghi, cum comparăm două unghiuri și cum găsim felul fiecărui unghi dintr-o figură.' },
  { c: 'C', poza: 'gandeste', t: 'Unghiul drept îl recunosc ușor, e ca un colț de foaie. Dar cum compar două unghiuri care nu sunt drepte?' },
  { c: 'B', poza: 'arata', t: 'Vom vedea imediat. Mai întâi, ce știi deja: un unghi are un vârf și două laturi care pleacă din el. După cât de deschise sunt laturile, unghiurile sunt de trei feluri.', s: { obiecte: [U('u1', 'ascutit', 40, { x: 110, y: 210, m: 200 }), U('u2', 'drept', 90, { x: 312, y: 210, m: 200 }), U('u3', 'obtuz', 140, { x: 514, y: 210, m: 200 }), et('e1', 'ascuțit', 110, 330, '#bbf7d0'), et('e2', 'drept', 312, 330, '#fbcfe8'), et('e3', 'obtuz', 514, 330, '#fde68a')] } },
  { c: 'B', q: { text: 'Ce fel de unghi este acesta?', var: ['ascuțit', 'drept', 'obtuz'], corect: 'obtuz', bine: 'Bravo! Laturile sunt foarte depărtate, mult mai mult decât la un colț de foaie, dar nu stau în linie dreaptă. Unghiul este obtuz.', rau: 'Laturile sunt mult mai deschise decât la colțul unei foi. Un unghi mai mare decât cel drept este obtuz.' }, s: { obiecte: [U('u', 'obtuz', 150, { rot: 15 })] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Imaginează-ți că o latură stă pe loc, iar cealaltă se rotește în jurul vârfului, ca limba unui ceas. La început, laturile sunt apropiate: unghiul este ascuțit.', s: { obiecte: [U('u', 'ascutit', 30, { x: 260 }), et('e1', 'ascuțit', 520, 160, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Latura urcă mai departe. Când ajunge să stea ca marginea unei foi, unghiul este drept. Unghiul drept este granița: tot ce e mai strâns decât el este ascuțit.', s: { obiecte: [U('u', 'drept', 90, { x: 260 }), et('e1', 'drept', 520, 160, '#fbcfe8')] } },
  { c: 'B', poza: 'arata', t: 'Dacă latura trece de unghiul drept, unghiul devine obtuz și se deschide tot mai mult. Tot ce e mai deschis decât unghiul drept este obtuz.', s: { obiecte: [U('u', 'obtuz', 145, { x: 260 }), et('e1', 'obtuz', 520, 160, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Dar când laturile ajung în linie dreaptă, una în prelungirea celeilalte, unghiul nu mai este obtuz. El este cât două unghiuri drepte puse unul lângă altul.', s: { obiecte: [U('u', 'alungit', 180, { x: 260 }), et('e1', 'linie dreaptă:', 520, 140, '#e5e7eb'), et('e2', 'nu mai e obtuz', 520, 190, '#e5e7eb')] } },
  { c: 'B', poza: 'arata', t: 'Acum spunem exact. Unghiul ascuțit este mai mic decât unghiul drept. Unghiul obtuz este mai mare decât unghiul drept, dar laturile lui nu sunt în linie dreaptă.', s: { obiecte: [et('d1', 'ascuțit: mai mic decât unghiul drept', 312, 110, '#bbf7d0'), et('d2', 'drept: ca un colț de foaie', 312, 190, '#fbcfe8'), et('d3', 'obtuz: mai mare decât unghiul drept,', 312, 270, '#fde68a'), et('d4', 'fără să fie linie dreaptă', 312, 320, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Cum comparăm două unghiuri ascuțite? Le suprapunem: vârf peste vârf și o latură peste cealaltă. Unghiul a cărui a doua latură rămâne mai sus, mai în afară, este mai mare. Un unghi îl putem copia pe hârtie de calc ca să-l mutăm.', s: { obiecte: [{ k: 'supra', img: SUPRA, x: 230, y: 210, m: 340, h: 272 }, et('e1', 'roșu: mai strâns', 500, 150, '#fecaca'), et('e2', 'albastru: mai deschis', 500, 220)] } },
  { c: 'B', q: { text: 'Care dintre cele două unghiuri suprapuse este mai mare?', var: ['cel albastru', 'cel roșu', 'sunt egale'], corect: 'cel albastru', bine: 'Corect! Au vârful și o latură comune, iar latura albastră rămâne mai departe de latura comună. Unghiul albastru este mai deschis, deci mai mare.', rau: 'Latura roșie e mai lungă, dar lungimea nu contează. Latura albastră e mai departe de latura comună, deci unghiul albastru este mai mare.' } },
  { c: 'B', poza: 'arata', t: 'Ține minte echerul din hârtie: îndoim o foaie de două ori, îndoitură peste îndoitură, și colțul este drept. Dacă îndoim colțul încă o dată, cu marginile una peste alta, îl tăiem în două jumătăți egale. Jumătatea de unghi drept este un unghi ascuțit.', s: { obiecte: [{ k: 'hartie', img: FOAIE, x: 220, y: 200, m: 320, h: 277 }, et('e1', 'unghiul drept', 500, 140, '#bfdbfe'), et('e2', 'jumătatea lui:', 500, 210, '#bbf7d0'), et('e3', 'unghi ascuțit', 500, 255, '#bbf7d0')] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Caietul de matematică ne ajută și el. Liniile pătrățelelor se întâlnesc în unghiuri drepte, deci un unghi drept îl desenăm pe linii. Diagonala unui pătrățel face cu linia jumătate de unghi drept, adică un unghi ascuțit.', s: { obiecte: [{ k: 'caiet', img: CAROIAJ, x: 312, y: 175, m: 480, h: 320 }, et('e1', 'drept', 112, 365, '#fbcfe8'), et('e2', 'ascuțit', 272, 365, '#bbf7d0'), et('e3', 'obtuz', 472, 365, '#fde68a')] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci desenez și un unghi obtuz pe caroiaj: o latură pe linie, spre dreapta, și cealaltă spre stânga și în sus, pe diagonala pătrățelelor. E mai deschisă decât colțul unui pătrățel!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Acum cercetăm elementele unei figuri. Patrulaterul A B C D are patru vârfuri, patru laturi și patru unghiuri. Unghiurile le numim după vârfuri: unghiul A, unghiul B, unghiul C și unghiul D.', s: { obiecte: [patr('fig'), et('e1', 'vârfuri: A, B, C, D', 490, 110), et('e2', 'laturi: AB, BC, CD, DA', 490, 190), et('e3', 'unghiuri: A, B, C, D', 490, 270, '#fde68a')] } },
  { c: 'B', q: { text: 'Câte unghiuri drepte are patrulaterul ABCD?', rostit: 'Câte unghiuri drepte are patrulaterul A B C D?', var: [2, 1, 4], corect: 2, bine: 'Bravo! Unghiurile A și D sunt drepte: au pătrățelul și se potrivesc cu colțul echerului.', rau: 'Caută pătrățelele: sunt în vârfurile A și D. Patrulaterul are două unghiuri drepte.' }, s: { obiecte: [patr('fig', {}, 312)] } },
  { c: 'B', poza: 'arata', t: 'Acum sortăm toate unghiurile. A și D sunt drepte. Unghiul B este mai strâns decât colțul echerului, deci ascuțit. Unghiul C este mai deschis, deci obtuz.', s: { obiecte: [patr('fig'), et('e1', 'drepte: A și D', 490, 130, '#fbcfe8'), et('e2', 'ascuțit: B', 490, 200, '#bbf7d0'), et('e3', 'obtuz: C', 490, 270, '#fde68a')] } },
  { c: 'B', q: { text: 'Ce laturi formează unghiul D?', rostit: 'Ce laturi ale patrulaterului formează unghiul D?', var: ['D A și D C', 'D A și B C', 'A B și C D'], corect: 'D A și D C', bine: 'Corect! Laturile unghiului pleacă din vârful lui. Din D pleacă laturile D A și D C.', rau: 'Un unghi al figurii este format de cele două laturi care pleacă din vârful lui. Din D pleacă D A și D C.' }, s: { obiecte: [patr('fig', { semne: false, lum: 3 }, 312)] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: unghiul aproape drept. Ochiul ne poate păcăli. Stânga pare drept, dar a doua latură rămâne puțin sub echer: e ascuțit. Dreapta pare și el drept, dar latura iese puțin în afară: e obtuz.', s: { obiecte: [U('u1', 'ascutit', 82, { x: 160, y: 230, m: 270, echer: true }), U('u3', 'obtuz', 98, { x: 464, y: 230, m: 270, echer: true }), et('e1', 'puțin sub echer', 160, 360, '#bbf7d0'), et('e3', 'puțin în afară', 464, 360, '#fde68a')] } },
  { c: 'B', q: { text: 'Ce arată echerul despre acest unghi?', var: ['este ascuțit', 'este drept', 'este obtuz'], corect: 'este obtuz', bine: 'Bravo! A doua latură trece puțin dincolo de marginea echerului. Unghiul este mai mare decât cel drept: obtuz.', rau: 'Privește marginea echerului: a doua latură iese puțin în afara lui. Unghiul este mai mare decât cel drept, deci obtuz.' }, s: { obiecte: [U('u', 'obtuz', 95, { rot: 10, echer: true })] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: linia dreaptă. La ora șase fix, limbile ceasului stau în linie dreaptă. Unghiul dintre ele este cât două unghiuri drepte, deci nu îl numim obtuz.', s: { obiecte: [C('c1', 6, 230), et('e1', 'ora 6:', 490, 140, '#e5e7eb'), et('e2', 'linie dreaptă', 490, 190, '#e5e7eb')] } },
  { c: 'B', q: { text: 'La ora 6 fix, unghiul dintre limbile ceasului este obtuz?', rostit: 'La ora șase fix, unghiul dintre limbile ceasului este obtuz?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Limbile stau în linie dreaptă. Unghiul obtuz este mai mare decât cel drept, dar mai mic decât linia dreaptă.', rau: 'Atenție: limbile sunt în linie dreaptă. Un unghi obtuz trebuie să fie mai mic decât linia dreaptă, deci acesta nu este obtuz.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: lungimea și poziția laturilor. Unghiul roșu are laturi lungi și stă cu vârful în sus, dar este ascuțit. Unghiul albastru are laturi scurte, dar este obtuz. Ne uităm doar la deschidere.', s: { obiecte: [U('u1', 'ascutit', 35, { x: 170, y: 160, m: 300, rot: 252, L: 135, culoare: '#fca5a5' }), U('u3', 'obtuz', 105, { x: 460, y: 250, m: 300, rot: 20, L: 60, culoare: '#93c5fd' }), et('e1', 'ascuțit', 170, 360, '#fecaca'), et('e3', 'obtuz', 460, 360)] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană e la triunghi. Un triunghi are cel mult un unghi drept sau un unghi obtuz. Celelalte două unghiuri ale lui sunt mereu ascuțite.', s: { obiecte: [{ k: 't1', img: T_ASC, x: 110, y: 170, m: 190, h: 162 }, { k: 't2', img: T_DR, x: 312, y: 170, m: 190, h: 162 }, { k: 't3', img: T_OB, x: 514, y: 170, m: 190, h: 162 }, et('e1', 'toate ascuțite', 110, 290, '#bbf7d0', 20), et('e2', 'unul drept', 312, 290, '#fbcfe8', 20), et('e3', 'unul obtuz', 514, 290, '#fde68a', 20)] } },
  { c: 'B', q: { text: 'Poate avea un triunghi două unghiuri drepte?', var: ['nu', 'da'], corect: 'nu', bine: 'Bravo! Dacă două unghiuri ar fi drepte, cele două laturi ar urca drept în sus, una lângă alta, și nu s-ar mai întâlni niciodată. Triunghiul nu s-ar putea închide.', rau: 'Încearcă în gând: desenezi baza și două laturi drepte în sus, la capetele ei. Ele urcă una lângă alta și nu se mai întâlnesc, deci triunghiul nu se închide.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Să cercetăm orele fixe. Limbile formează un unghi drept la ora trei și la ora nouă. La ora unsprezece, unghiul este ascuțit, iar la ora șapte este obtuz.', s: { obiecte: [C('c1', 9, 110, 170, 190), C('c2', 11, 312, 170, 190), C('c3', 7, 514, 170, 190), et('e1', 'ora 9: drept', 110, 300, '#fbcfe8', 20), et('e2', 'ora 11: ascuțit', 312, 300, '#bbf7d0', 20), et('e3', 'ora 7: obtuz', 514, 300, '#fde68a', 20)] } },
  { c: 'B', q: { text: 'De la ora 1 la ora 12, la câte ore fixe limbile fac un unghi obtuz?', rostit: 'De la ora unu la ora douăsprezece, la câte ore fixe limbile ceasului fac un unghi obtuz?', var: [4, 3, 6], corect: 4, bine: 'Corect! La orele patru, cinci, șapte și opt. La ora șase limbile sunt în linie dreaptă, iar la ora douăsprezece stau una peste alta.', rau: 'Sunt patru ore: patru, cinci, șapte și opt. Ora șase nu se pune, pentru că atunci limbile sunt în linie dreaptă.' } },
  { c: 'B', poza: 'arata', t: 'Un tâmplar a prins patru bețe în cuie, ca o ramă dreptunghiulară. Toate unghiurile ei sunt drepte. Dacă împingem rama într-o parte, bețele rămân la fel de lungi, dar unghiurile se schimbă.', s: { obiecte: [{ k: 'rama', img: rama(false), x: 312, y: 190, m: 400, h: 282 }] } },
  { c: 'B', poza: 'arata', t: 'Acum două unghiuri ale ramei au devenit ascuțite, iar celelalte două, obtuze. De aceea tâmplarul verifică dulapurile și ramele cu echerul: un colț strâmb nu mai este drept.', s: { obiecte: [{ k: 'rama', img: rama(true), x: 312, y: 190, m: 400, h: 282 }] } },
  { c: 'B', q: { text: 'Rama împinsă: unghiul din stânga jos a devenit ascuțit. Ce fel este unghiul vecin, din stânga sus?', rostit: 'Rama a fost împinsă, iar unghiul din stânga jos a devenit ascuțit. Ce fel de unghi este vecinul lui, din stânga sus?', var: ['obtuz', 'ascuțit', 'drept'], corect: 'obtuz', bine: 'Bravo! Când un colț al ramei se strânge, colțul vecin se deschide. Unul este ascuțit, celălalt obtuz.', rau: 'Privește rama: colțul din stânga sus s-a deschis mai mult decât un colț de foaie. Unghiul lui este obtuz.' } },
  { c: 'C', poza: 'bucuros', t: 'Am găsit și eu unghiuri acasă! Scara sprijinită de perete face cu podeaua un unghi ascuțit. Colțul camerei este drept, iar spătarul scaunului lăsat pe spate face cu șezutul un unghi obtuz.', s: { obiecte: [{ k: 'scara', e: '🪜', m: 100, x: 200, y: 170 }, { k: 'scaun', e: '🪑', m: 100, x: 424, y: 170 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre unghiuri.', s: { obiecte: [], card: { titlu: '⭐ Unghiuri drepte, ascuțite și obtuze', randuri: ['Unghiul drept este ca un colț de foaie. Îl verificăm cu echerul.', 'Ascuțit: mai mic decât unghiul drept.', 'Obtuz: mai mare decât unghiul drept, dar nu linie dreaptă.', 'Comparăm două unghiuri suprapunându-le: vârf peste vârf, latură peste latură.', 'Un triunghi are cel mult un unghi drept sau obtuz.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Compară unghiul cu un colț de foaie: mai strâns înseamnă ascuțit, mai deschis înseamnă obtuz, iar linia dreaptă nu mai este obtuz.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Unghiul drept este ca…', 'Cu ce seamănă un unghi drept?', 'un colț de foaie', ['o linie dreaptă', 'vârful creionului']),
    b('Un poligon are 5 vârfuri. Câte unghiuri are?', 'Un poligon are cinci vârfuri. Câte unghiuri are?', 5, [4, 10], 'În fiecare vârf este câte un unghi.'),
    b('La ora 3 fix, limbile ceasului formează un unghi…', 'La ora trei fix, ce fel de unghi formează limbile ceasului?', 'drept', ['ascuțit', 'obtuz']),
    // mediu
    e('Îndoi un colț drept de hârtie, cu marginile una peste alta. Ce unghi obții?', 'Îndoi un colț drept de hârtie, cu marginile una peste alta. Ce fel de unghi obții?', 'ascuțit', ['drept', 'obtuz'], 'Îndoitura taie unghiul drept în două jumătăți. Fiecare este mai mică decât unghiul drept.'),
    e('La ce oră fixă limbile ceasului sunt în linie dreaptă?', null, 'ora 6', ['ora 3', 'ora 9'], 'La ora trei și la ora nouă unghiul este drept. Caută ora la care limba mică arată exact în jos.'),
    e('Un triunghi are un unghi obtuz. Cum sunt celelalte două?', 'Un triunghi are un unghi obtuz. Ce fel de unghiuri sunt celelalte două?', 'ascuțite', ['drepte', 'obtuze'], 'Un triunghi are cel mult un unghi drept sau obtuz.'),
    // de gândire
    e('Patrulaterul ABCD: A și B sunt drepte, C este ascuțit. Unghiul D este…', 'În patrulaterul A B C D, unghiurile A și B sunt drepte, iar unghiul C este ascuțit. Ce fel de unghi este D?', 'obtuz', ['ascuțit', 'drept'], 'Gândește-te la rama împinsă: când un colț se strânge, colțul vecin se deschide.'),
    e('Câte unghiuri drepte poate avea cel mult un triunghi?', null, 1, [2, 3], 'Cu două unghiuri drepte, laturile ar urca una lângă alta și nu s-ar mai întâlni.'),
  ];
}
