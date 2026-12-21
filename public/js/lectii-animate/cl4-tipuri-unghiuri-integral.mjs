// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre unghiurile drepte, ascuțite și obtuze – ce știm deja
// (unghiul: două semidrepte cu aceeași origine; vârful, laturile, numele „unghiul AOB”; mărimea nu ține de lungimea laturilor);
// unghiul drept (colțul foii, echerul, echerul din hârtie, pătrățelul); ascuțit și obtuz (comparăm cu echerul, latura care se
// rotește, linia dreaptă care nu mai e unghi obtuz); compararea unghiurilor (suprapunere, jumătatea de unghi drept, caroiajul);
// elementele figurilor plane (vârfuri, laturi, unghiuri: triunghiul ABC, patrulaterul ABCD, căsuța cu cinci vârfuri); capcane;
// unghiuri în jur (ceasul, rama împinsă, obiecte). Programa: unghiuri drepte, ascuțite, obtuze; identificarea elementelor unei
// figuri plane: unghi, latură, vârf. Variantele De bază și Completă: cl4-tipuri-unghiuri(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-tipuri-unghiuri-integral', baza: 'cl4-tipuri-unghiuri', titlu: 'Unghiuri drepte, ascuțite și obtuze', icon: '📐', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-tipuri-unghiuri'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Unghiul drept', 'Ascuțit și obtuz', 'Comparăm unghiuri', 'Vârfuri, laturi, unghiuri', 'Capcane', 'Unghiuri în jurul nostru', 'Fișa lecției'];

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

// unghiul AOB: vârful O, laturile OA (în sus, oblic) și OB (spre dreapta), cu numele punctelor
const AOB = (() => {
  const O = [50, 210], A = [50 + 190 * Math.cos(Math.PI / 3), 210 - 190 * Math.sin(Math.PI / 3)], Bp = [280, 210];
  return svg(`<g class="unghi-ascutit">${linie(O[0], O[1], Bp[0], Bp[1])}${linie(O[0], O[1], A[0], A[1])}</g>${semn(O, Bp, A, { r: 40 })}<circle cx="${O[0]}" cy="${O[1]}" r="7" fill="#f472b6"/><circle cx="${n1(A[0])}" cy="${n1(A[1])}" r="6" fill="#fde68a"/><circle cx="${Bp[0]}" cy="${Bp[1]}" r="6" fill="#fde68a"/>`
    + txt(O[0] - 18, O[1] + 14, 'O', '#f472b6', 26) + txt(A[0] + 18, A[1] - 12, 'A', '#fde68a', 26) + txt(Bp[0] + 2, Bp[1] + 26, 'B', '#fde68a', 26), 310, 250);
})();
// triunghiul ABC, cu toate unghiurile ascuțite
const ABC = [[40, 250], [290, 250], [110, 70]];
const triABC = (k, opt = {}, x = 200, m = 330) => ({ k, img: poligon('triunghi', ABC, { litere: 'ABC', fill: '#22c55e', w: 330, h: 290, ...opt }), x, y: 200, m, h: Math.round((m * 290) / 330) });
// căsuța: două unghiuri drepte jos, două obtuze la streașină și unul ascuțit în vârful acoperișului
const CASA = [[60, 270], [240, 270], [240, 150], [150, 30], [60, 150]];
const casa = (k, x = 200, m = 300) => ({ k, img: poligon('pentagon', CASA, { fill: '#f59e0b', w: 300, h: 300 }), x, y: 190, m, h: m });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre unghiuri: ce este un unghi, cum îl numim, cum deosebim unghiurile drepte, ascuțite și obtuze și cum le găsim în figuri și în jurul nostru.', s: { obiecte: [{ k: 'ech', e: '📐', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Am observat că unghiurile nu arată toate la fel: unele sunt strânse, altele sunt larg deschise.' },
  { c: 'B', poza: 'arata', t: 'Ai observat bine. După cât de deschise sunt, unghiurile sunt de trei feluri: ascuțite, drepte și obtuze. Întâi, să ne amintim ce știi deja.', s: { obiecte: [U('u1', 'ascutit', 40, { x: 110, y: 210, m: 200 }), U('u2', 'drept', 90, { x: 312, y: 210, m: 200 }), U('u3', 'obtuz', 140, { x: 514, y: 210, m: 200 }), et('e1', 'ascuțit', 110, 330, '#bbf7d0'), et('e2', 'drept', 312, 330, '#fbcfe8'), et('e3', 'obtuz', 514, 330, '#fde68a')] } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Unghiul este figura formată din două semidrepte care pornesc din același punct. Punctul comun este vârful unghiului. Cele două semidrepte sunt laturile unghiului.', s: { obiecte: [{ k: 'aob', img: AOB, x: 210, y: 190, m: 310, h: 250 }, et('e1', 'vârful: O', 490, 120, '#fbcfe8'), et('e2', 'laturile: OA și OB', 490, 200)] } },
  { c: 'B', poza: 'arata', t: 'Unghiul îl numim după trei puncte: unul de pe o latură, vârful și unul de pe cealaltă latură. Acesta este unghiul A O B. Litera vârfului stă mereu la mijloc. Pe scurt, îl putem numi și unghiul O.', s: { obiecte: [{ k: 'aob', img: AOB, x: 210, y: 190, m: 310, h: 250 }, et('e1', 'unghiul AOB', 490, 120, '#fde68a', 26), et('e2', 'vârful la mijloc', 490, 200, '#fbcfe8')] } },
  { c: 'B', poza: 'arata', t: 'Mărimea unui unghi ne spune cât de mult s-au depărtat laturile una de alta, ca lamele unei foarfece care se deschide. Lungimea laturilor nu contează: le putem prelungi oricât.', s: { obiecte: [{ k: 'foarf', e: '✂️', m: 110, x: 312, y: 170 }] } },
  { c: 'B', q: { text: 'În unghiul MNP, ce literă arată vârful?', rostit: 'În unghiul M N P, ce literă arată vârful?', var: ['N', 'M', 'P'], corect: 'N', bine: 'Corect! Litera vârfului stă mereu la mijloc: N.', rau: 'Când numim un unghi cu trei litere, vârful este litera din mijloc: N.' }, s: { obiecte: [et('q', 'unghiul MNP', 312, 160, '#fde68a', 40)] } },
  { c: 'B', q: { text: 'Câte laturi are un unghi?', var: [2, 1, 3], corect: 2, bine: 'Bravo! Un unghi are două laturi, care pornesc din vârf.', rau: 'Unghiul este format din două semidrepte cu același punct de pornire. Ele sunt cele două laturi.' }, s: { obiecte: [{ k: 'aob', img: AOB, x: 312, y: 190, m: 310, h: 250 }] } },

  // Unghiul drept
  { cap: 2, c: 'B', poza: 'arata', t: 'Primul fel este unghiul drept. El este ca un colț de foaie. Echerul are și el un colț drept. Pe desen, unghiul drept îl marcăm cu un pătrățel în vârf.', s: { obiecte: [U('u', 'drept', 90, { x: 230, echer: true }), et('e1', 'unghi drept', 500, 130, '#fbcfe8'), et('e2', 'pătrățel în vârf', 500, 210)] } },
  { c: 'B', poza: 'arata', t: 'Nu ai echer? Ți-l faci din hârtie! Îndoi o foaie, chiar și una ruptă strâmb. Apoi o mai îndoi o dată, așa încât prima îndoitură să cadă exact peste ea însăși. Colțul care se formează este un unghi drept.', s: { obiecte: [{ k: 'foaie', e: '📄', m: 110, x: 312, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Unghiuri drepte găsim peste tot: colțurile caietului, ale tablei, ale ușii și ale ferestrei. Pe caietul de matematică, liniile pătrățelelor se întâlnesc tot în unghiuri drepte.', s: { obiecte: [{ k: 'caiet', e: '📓', m: 90, x: 200, y: 170 }, { k: 'usa', e: '🚪', m: 90, x: 424, y: 170 }] } },
  { c: 'B', q: { text: 'Cum marcăm pe desen un unghi drept?', var: ['cu un pătrățel', 'cu un arc', 'cu un punct'], corect: 'cu un pătrățel', bine: 'Corect! Pătrățelul din vârf arată că unghiul este drept. La celelalte unghiuri desenăm un arc.', rau: 'Unghiul drept îl marcăm cu un pătrățel în vârf, ca un colț mic de foaie.' } },

  // Ascuțit și obtuz
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum comparăm cu echerul. Punem colțul lui în vârful unghiului și o margine pe o latură. Dacă a doua latură rămâne sub echer, unghiul este ascuțit. Dacă iese în afara echerului, unghiul este obtuz.', s: { obiecte: [U('u1', 'ascutit', 55, { x: 160, y: 220, m: 270, echer: true }), U('u3', 'obtuz', 125, { x: 464, y: 220, m: 270, echer: true }), et('e1', 'sub echer: ascuțit', 160, 360, '#bbf7d0'), et('e3', 'în afară: obtuz', 464, 360, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Spunem exact. Unghiul ascuțit este mai mic decât unghiul drept. Unghiul obtuz este mai mare decât unghiul drept, dar laturile lui nu ajung în linie dreaptă.', s: { obiecte: [et('d1', 'ascuțit: mai mic decât unghiul drept', 312, 110, '#bbf7d0'), et('d2', 'drept: ca un colț de foaie', 312, 190, '#fbcfe8'), et('d3', 'obtuz: mai mare decât unghiul drept,', 312, 270, '#fde68a'), et('d4', 'fără să fie linie dreaptă', 312, 320, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Imaginează-ți că o latură stă pe loc, iar cealaltă se rotește ca limba unui ceas. Întâi unghiul e ascuțit, apoi drept, apoi obtuz. Când laturile ajung în linie dreaptă, unghiul nu mai este obtuz: e cât două unghiuri drepte.', s: { obiecte: [U('u', 'alungit', 180, { x: 260 }), et('e1', 'linie dreaptă:', 520, 140, '#e5e7eb'), et('e2', 'nu mai e obtuz', 520, 190, '#e5e7eb')] } },
  { c: 'C', poza: 'gandeste', t: 'Deci unghiul obtuz stă între unghiul drept și linia dreaptă, iar unghiul ascuțit e mai strâns decât unghiul drept.' },
  { c: 'B', q: { text: 'Ce fel de unghi este acesta?', var: ['ascuțit', 'drept', 'obtuz'], corect: 'obtuz', bine: 'Bravo! Laturile sunt mai deschise decât la un colț de foaie, dar nu stau în linie dreaptă. Unghiul este obtuz.', rau: 'Laturile sunt mult mai deschise decât la colțul unei foi. Un unghi mai mare decât cel drept este obtuz.' }, s: { obiecte: [U('u', 'obtuz', 150, { rot: 15 })] } },
  { c: 'B', q: { text: 'Unghiul pare aproape drept. Ce arată echerul?', var: ['este ascuțit', 'este drept', 'este obtuz'], corect: 'este ascuțit', bine: 'Bravo! A doua latură rămâne puțin sub echer, deci unghiul este mai mic decât cel drept: ascuțit.', rau: 'Uită-te atent: a doua latură nu ajunge la marginea echerului, rămâne sub el. Unghiul este ascuțit.' }, s: { obiecte: [U('u', 'ascutit', 82, { rot: 5, echer: true })] } },
  { c: 'B', q: { text: 'Care unghi este cel mai mare?', var: ['unghiul 1', 'unghiul 2', 'unghiul 3'], corect: 'unghiul 2', bine: 'Corect! Unghiul doi este obtuz, iar laturile lui sunt cele mai depărtate. Unghiul trei este drept, iar unghiul unu este ascuțit.', rau: 'Nu te uita la poziție, ci la deschidere. Unghiul trei este drept, unghiul unu este mai strâns, iar unghiul doi este cel mai deschis.' }, s: { obiecte: [U('u1', 'ascutit', 45, { x: 110, y: 190, m: 200, rot: 30 }), U('u2', 'obtuz', 130, { x: 312, y: 190, m: 200, rot: 200 }), U('u3', 'drept', 90, { x: 514, y: 190, m: 200, rot: 110 }), et('n1', '1', 110, 320, '#fef3c7', 26), et('n2', '2', 312, 320, '#fef3c7', 26), et('n3', '3', 514, 320, '#fef3c7', 26)] } },

  // Comparăm unghiuri
  { cap: 4, c: 'B', poza: 'arata', t: 'Cum comparăm două unghiuri ascuțite? Le suprapunem: vârf peste vârf și o latură peste cealaltă. Unghiul a cărui a doua latură rămâne mai în afară este mai mare. Un unghi îl putem copia pe hârtie de calc, ca să-l mutăm.', s: { obiecte: [{ k: 'supra', img: SUPRA, x: 230, y: 210, m: 340, h: 272 }, et('e1', 'roșu: mai strâns', 500, 150, '#fecaca'), et('e2', 'albastru: mai deschis', 500, 220)] } },
  { c: 'B', q: { text: 'Care dintre cele două unghiuri suprapuse este mai mare?', var: ['cel albastru', 'cel roșu', 'sunt egale'], corect: 'cel albastru', bine: 'Corect! Latura albastră rămâne mai departe de latura comună. Unghiul albastru este mai deschis, deci mai mare.', rau: 'Latura roșie e mai lungă, dar lungimea nu contează. Latura albastră e mai departe de latura comună, deci unghiul albastru este mai mare.' } },
  { c: 'B', poza: 'arata', t: 'Toate unghiurile drepte sunt la fel de mari. Oricât de lungi ar fi laturile, colțul unui caiet se potrivește exact peste colțul tablei sau al echerului.', s: { obiecte: [U('u1', 'drept', 90, { x: 160, y: 200, m: 240, L: 60 }), U('u2', 'drept', 90, { x: 464, y: 200, m: 240, L: 130 }), et('e1', 'la fel de mari', 312, 340, '#fbcfe8')] } },
  { c: 'B', poza: 'arata', t: 'Îndoim colțul drept al foii încă o dată, cu marginile una peste alta. Îndoitura îl taie în două jumătăți egale. Jumătatea de unghi drept este un unghi ascuțit.', s: { obiecte: [{ k: 'hartie', img: FOAIE, x: 220, y: 200, m: 320, h: 277 }, et('e1', 'unghiul drept', 500, 140, '#bfdbfe'), et('e2', 'jumătatea lui:', 500, 210, '#bbf7d0'), et('e3', 'unghi ascuțit', 500, 255, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Pe caiet desenăm ușor unghiuri. Unghiul drept îl desenăm pe liniile pătrățelelor. Diagonala unui pătrățel face cu linia jumătate de unghi drept: un unghi ascuțit.', s: { obiecte: [{ k: 'caiet', img: CAROIAJ, x: 312, y: 175, m: 480, h: 320 }, et('e1', 'drept', 112, 365, '#fbcfe8'), et('e2', 'ascuțit', 272, 365, '#bbf7d0'), et('e3', 'obtuz', 472, 365, '#fde68a')] } },
  { c: 'C', poza: 'gandeste', t: 'Și obtuzul: o latură pe linie, spre dreapta, iar cealaltă spre stânga și în sus, pe diagonala pătrățelelor. E mai deschis decât colțul unui pătrățel!' },
  { c: 'B', q: { text: 'Îndoi un colț drept de hârtie, cu marginile una peste alta. Ce unghi obții?', var: ['ascuțit', 'drept', 'obtuz'], corect: 'ascuțit', bine: 'Bravo! Îndoitura taie unghiul drept în două jumătăți. Fiecare este mai mică decât unghiul drept: ascuțită.', rau: 'Jumătatea unui unghi drept este mai mică decât el, deci este un unghi ascuțit.' }, s: { obiecte: [] } },

  // Vârfuri, laturi, unghiuri
  { cap: 5, c: 'B', poza: 'arata', t: 'Unghiurile se ascund în figurile geometrice. În triunghiul A B C, vârfurile sunt punctele A, B și C. Laturile sunt segmentele A B, B C și C A. În fiecare vârf, două laturi formează un unghi: unghiul A, unghiul B și unghiul C.', s: { obiecte: [triABC('fig'), et('e1', 'vârfuri: A, B, C', 490, 110), et('e2', 'laturi: AB, BC, CA', 490, 190), et('e3', 'unghiuri: A, B, C', 490, 270, '#fde68a')] } },
  { c: 'B', q: { text: 'Ce laturi formează unghiul din vârful C?', rostit: 'Ce laturi ale triunghiului formează unghiul din vârful C?', var: ['C A și C B', 'A B și B C', 'A B și C A'], corect: 'C A și C B', bine: 'Bravo! Unghiul C are vârful în C, deci laturile lui pleacă din C: C A și C B.', rau: 'Laturile unghiului pleacă din vârful lui. Din C pleacă laturile C A și C B.' }, s: { obiecte: [triABC('fig', { semne: false, lum: 2 }, 312)] } },
  { c: 'B', poza: 'arata', t: 'Patrulaterul A B C D are patru vârfuri, patru laturi și patru unghiuri. Unghiurile A și D sunt drepte. Unghiul B este mai strâns decât colțul echerului, deci ascuțit. Unghiul C este mai deschis, deci obtuz.', s: { obiecte: [patr('fig'), et('e1', 'drepte: A și D', 490, 130, '#fbcfe8'), et('e2', 'ascuțit: B', 490, 200, '#bbf7d0'), et('e3', 'obtuz: C', 490, 270, '#fde68a')] } },
  { c: 'B', q: { text: 'Câte unghiuri drepte are patrulaterul ABCD?', rostit: 'Câte unghiuri drepte are patrulaterul A B C D?', var: [2, 1, 4], corect: 2, bine: 'Bravo! Unghiurile A și D sunt drepte: au pătrățelul și se potrivesc cu colțul echerului.', rau: 'Caută pătrățelele: sunt în vârfurile A și D. Patrulaterul are două unghiuri drepte.' }, s: { obiecte: [patr('fig', {}, 312)] } },
  { c: 'B', poza: 'arata', t: 'Acum o căsuță cu cinci vârfuri. Unghiurile de jos, dintre pereți și podea, sunt drepte. Cele două de la streașină sunt obtuze, iar cel din vârful acoperișului este ascuțit.', s: { obiecte: [casa('fig'), et('e1', '2 drepte (jos)', 490, 120, '#fbcfe8'), et('e2', '2 obtuze', 490, 190, '#fde68a'), et('e3', '1 ascuțit (sus)', 490, 260, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Câte unghiuri are căsuța, cu totul?', var: [5, 4, 3], corect: 5, bine: 'Corect! Două drepte, două obtuze și unul ascuțit: cinci unghiuri, câte unul în fiecare vârf.', rau: 'Căsuța are cinci vârfuri, iar în fiecare vârf este un unghi: cinci unghiuri.' }, s: { obiecte: [casa('fig', 312)] } },
  { c: 'C', poza: 'gandeste', t: 'Am înțeles! Un poligon are tot atâtea unghiuri câte vârfuri are, și tot atâtea laturi.' },
  { c: 'B', q: { text: 'Un poligon are 6 laturi. Câte unghiuri are?', rostit: 'Un poligon are șase laturi. Câte unghiuri are?', var: [6, 3, 12], corect: 6, bine: 'Bravo! Șase laturi, șase vârfuri, șase unghiuri.', rau: 'Un poligon are tot atâtea unghiuri câte laturi și câte vârfuri: șase.' }, s: { obiecte: [] } },

  // Capcane
  { cap: 6, c: 'B', poza: 'arata', t: 'Prima capcană: unghiul aproape drept. Ochiul ne poate păcăli. Stânga pare drept, dar a doua latură rămâne puțin sub echer: e ascuțit. Dreapta pare și el drept, dar latura iese puțin în afară: e obtuz.', s: { obiecte: [U('u1', 'ascutit', 82, { x: 160, y: 230, m: 270, echer: true }), U('u3', 'obtuz', 98, { x: 464, y: 230, m: 270, echer: true }), et('e1', 'puțin sub echer', 160, 360, '#bbf7d0'), et('e3', 'puțin în afară', 464, 360, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: linia dreaptă. La ora șase fix, limbile ceasului stau în linie dreaptă. Unghiul dintre ele este cât două unghiuri drepte, deci nu îl numim obtuz.', s: { obiecte: [C('c1', 6, 230), et('e1', 'ora 6:', 490, 140, '#e5e7eb'), et('e2', 'linie dreaptă', 490, 190, '#e5e7eb')] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: lungimea și poziția laturilor. Unghiul roșu are laturi lungi și stă cu vârful în sus, dar este ascuțit. Unghiul albastru are laturi scurte, dar este obtuz. Ne uităm doar la deschidere.', s: { obiecte: [U('u1', 'ascutit', 35, { x: 170, y: 160, m: 300, rot: 252, L: 135, culoare: '#fca5a5' }), U('u3', 'obtuz', 105, { x: 460, y: 250, m: 300, rot: 20, L: 60, culoare: '#93c5fd' }), et('e1', 'ascuțit', 170, 360, '#fecaca'), et('e3', 'obtuz', 460, 360)] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană e la triunghi. Un triunghi are cel mult un unghi drept sau un unghi obtuz. Celelalte două unghiuri ale lui sunt mereu ascuțite.', s: { obiecte: [{ k: 't1', img: T_ASC, x: 110, y: 170, m: 190, h: 162 }, { k: 't2', img: T_DR, x: 312, y: 170, m: 190, h: 162 }, { k: 't3', img: T_OB, x: 514, y: 170, m: 190, h: 162 }, et('e1', 'toate ascuțite', 110, 290, '#bbf7d0', 20), et('e2', 'unul drept', 312, 290, '#fbcfe8', 20), et('e3', 'unul obtuz', 514, 290, '#fde68a', 20)] } },
  { c: 'B', q: { text: 'Poate avea un triunghi două unghiuri drepte?', var: ['nu', 'da'], corect: 'nu', bine: 'Bravo! Cu două unghiuri drepte, cele două laturi ar urca drept în sus, una lângă alta, și nu s-ar mai întâlni. Triunghiul nu s-ar închide.', rau: 'Încearcă în gând: desenezi baza și două laturi drepte în sus, la capetele ei. Ele nu se mai întâlnesc, deci triunghiul nu se închide.' } },

  // Unghiuri în jurul nostru
  { cap: 7, c: 'B', poza: 'arata', t: 'Limbile ceasului formează unghiuri. La ora trei și la ora nouă, unghiul este drept. La ora unsprezece este ascuțit, iar la ora șapte este obtuz.', s: { obiecte: [C('c1', 9, 110, 170, 190), C('c2', 11, 312, 170, 190), C('c3', 7, 514, 170, 190), et('e1', 'ora 9: drept', 110, 300, '#fbcfe8', 20), et('e2', 'ora 11: ascuțit', 312, 300, '#bbf7d0', 20), et('e3', 'ora 7: obtuz', 514, 300, '#fde68a', 20)] } },
  { c: 'B', q: { text: 'De la ora 1 la ora 12, la câte ore fixe limbile fac un unghi obtuz?', rostit: 'De la ora unu la ora douăsprezece, la câte ore fixe limbile ceasului fac un unghi obtuz?', var: [4, 3, 6], corect: 4, bine: 'Corect! La orele patru, cinci, șapte și opt. La ora șase limbile sunt în linie dreaptă.', rau: 'Sunt patru ore: patru, cinci, șapte și opt. Ora șase nu se pune, pentru că atunci limbile sunt în linie dreaptă.' } },
  { c: 'B', poza: 'arata', t: 'Un tâmplar a prins patru bețe în cuie, ca o ramă dreptunghiulară. Toate unghiurile ei sunt drepte. Dacă împingem rama într-o parte, bețele rămân la fel de lungi, dar unghiurile se schimbă.', s: { obiecte: [{ k: 'rama', img: rama(false), x: 312, y: 190, m: 400, h: 282 }] } },
  { c: 'B', poza: 'arata', t: 'Acum două unghiuri ale ramei au devenit ascuțite, iar celelalte două, obtuze. De aceea tâmplarul verifică dulapurile și ramele cu echerul.', s: { obiecte: [{ k: 'rama', img: rama(true), x: 312, y: 190, m: 400, h: 282 }] } },
  { c: 'B', q: { text: 'Rama împinsă: unghiul din stânga jos a devenit ascuțit. Ce fel este unghiul vecin, din stânga sus?', rostit: 'Rama a fost împinsă, iar unghiul din stânga jos a devenit ascuțit. Ce fel de unghi este vecinul lui, din stânga sus?', var: ['obtuz', 'ascuțit', 'drept'], corect: 'obtuz', bine: 'Bravo! Când un colț al ramei se strânge, colțul vecin se deschide. Unul este ascuțit, celălalt obtuz.', rau: 'Privește rama: colțul din stânga sus s-a deschis mai mult decât un colț de foaie. Unghiul lui este obtuz.' } },
  { c: 'C', poza: 'bucuros', t: 'Am găsit și eu unghiuri acasă! Scara sprijinită de perete face cu podeaua un unghi ascuțit. Colțul camerei este drept, iar laptopul deschis larg face un unghi obtuz.', s: { obiecte: [{ k: 'scara', e: '🪜', m: 100, x: 200, y: 170 }, { k: 'lap', e: '💻', m: 100, x: 424, y: 170 }] } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Unghiul are un vârf și două laturi; în numele AOB, vârful stă la mijloc.', 'Unghiul drept este ca un colț de foaie; îl marcăm cu un pătrățel.', 'Ascuțit: mai mic decât unghiul drept.', 'Obtuz: mai mare decât unghiul drept, dar nu linie dreaptă.', 'Verificăm cu echerul; lungimea laturilor nu contează.', 'Un poligon are tot atâtea unghiuri câte vârfuri și laturi.', 'Un triunghi are cel mult un unghi drept sau obtuz.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Unghiul este format din două semidrepte cu aceeași origine. Originea este vârful, semidreptele sunt laturile. În numele „unghiul AOB”, vârful O stă la mijloc.',
    'Unghiul drept este ca un colț de foaie sau al echerului; pe desen îl marcăm cu un pătrățel.',
    'Unghiul ascuțit este mai mic decât unghiul drept (rămâne sub echer).',
    'Unghiul obtuz este mai mare decât unghiul drept (iese în afara echerului), dar laturile nu sunt în linie dreaptă.',
    'Mărimea unghiului depinde de deschiderea laturilor, nu de lungimea lor. Comparăm două unghiuri prin suprapunere.',
    'Un poligon are tot atâtea vârfuri, laturi și unghiuri. Unghiul B al triunghiului ABC este format de laturile BA și BC.',
    'Un triunghi are cel mult un unghi drept sau un unghi obtuz.',
  ],
  cuvinte: [
    { cuvant: 'vârf', sens: 'punctul din care pornesc laturile unghiului' },
    { cuvant: 'latură', sens: 'una dintre cele două semidrepte ale unghiului' },
    { cuvant: 'unghi drept', sens: 'unghiul ca un colț de foaie' },
    { cuvant: 'unghi ascuțit', sens: 'unghi mai mic decât unghiul drept' },
    { cuvant: 'unghi obtuz', sens: 'unghi mai mare decât unghiul drept' },
    { cuvant: 'echer', sens: 'instrument cu un unghi drept' },
  ],
  intrebari: [
    { q: 'Ce fel de unghi formează limbile ceasului la ora 3 fix?', r: 'drept' },
    { q: 'În unghiul MNP, care este vârful?', r: 'N (litera din mijloc)' },
    { q: 'Câte unghiuri are un poligon cu 5 vârfuri?', r: '5' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Compară unghiul cu un colț de foaie: mai strâns înseamnă ascuțit, mai deschis înseamnă obtuz, iar linia dreaptă nu mai este obtuz.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Unghiul drept este ca…', 'Cu ce seamănă un unghi drept?', 'un colț de foaie', ['o linie dreaptă', 'vârful creionului']),
    e('Unghiul mai mic decât unghiul drept se numește…', 'Cum se numește unghiul mai mic decât unghiul drept?', 'ascuțit', ['obtuz', 'drept']),
    e('În unghiul DEF, vârful este…', 'În unghiul D E F, care literă este vârful?', 'E', ['D', 'F'], 'Vârful stă la mijlocul numelui.'),
    e('La ora 3 fix, limbile ceasului formează un unghi…', 'La ora trei fix, ce fel de unghi formează limbile ceasului?', 'drept', ['ascuțit', 'obtuz']),
    // mediu
    e('Un poligon are 5 vârfuri. Câte unghiuri are?', 'Un poligon are cinci vârfuri. Câte unghiuri are?', 5, [4, 10], 'În fiecare vârf este câte un unghi.'),
    e('Ce laturi formează unghiul B al triunghiului ABC?', 'Ce laturi formează unghiul B al triunghiului A B C?', 'B A și B C', ['A C și C B', 'A B și A C'], 'Laturile unghiului pleacă din vârful lui.'),
    e('Îndoi un colț drept de hârtie, cu marginile una peste alta. Ce unghi obții?', 'Îndoi un colț drept de hârtie, cu marginile una peste alta. Ce fel de unghi obții?', 'ascuțit', ['drept', 'obtuz'], 'Îndoitura taie unghiul drept în două jumătăți.'),
    e('La ce oră fixă limbile ceasului sunt în linie dreaptă?', null, 'ora 6', ['ora 3', 'ora 9'], 'Caută ora la care limba mică arată exact în jos.'),
    e('La ora 2 fix, limbile ceasului formează un unghi…', 'La ora două fix, ce fel de unghi formează limbile ceasului?', 'ascuțit', ['drept', 'obtuz'], 'La ora trei unghiul este drept. La ora două, limbile sunt mai apropiate.'),
    // de gândire
    e('Un triunghi are un unghi obtuz. Cum sunt celelalte două?', 'Un triunghi are un unghi obtuz. Ce fel de unghiuri sunt celelalte două?', 'ascuțite', ['drepte', 'obtuze'], 'Un triunghi are cel mult un unghi drept sau obtuz.'),
    e('Patrulaterul ABCD: A și B sunt drepte, C este ascuțit. Unghiul D este…', 'În patrulaterul A B C D, unghiurile A și B sunt drepte, iar unghiul C este ascuțit. Ce fel de unghi este D?', 'obtuz', ['ascuțit', 'drept'], 'Gândește-te la rama împinsă: când un colț se strânge, colțul vecin se deschide.'),
    e('Câte unghiuri drepte poate avea cel mult un triunghi?', null, 1, [2, 3], 'Cu două unghiuri drepte, laturile ar urca una lângă alta și nu s-ar mai întâlni.'),
    e('Prelungim laturile unui unghi ascuțit. Ce fel de unghi devine?', null, 'tot ascuțit', ['obtuz', 'drept'], 'Lungimea laturilor nu schimbă deschiderea unghiului.'),
  ];
}
