// Matematică, clasa a III-a: Axa de simetrie (testul îndoirii; axe verticale și orizontale la litere; completăm desenul simetric pe rețea; figuri cu mai multe axe). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-simetrie', titlu: 'Axa de simetrie: oglinda din figuri', icon: '🦋', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-axa-simetrie'] };
export const CAPITOLE = ['Pornim', 'Axa la litere', 'Completăm desenul', 'Câte axe?', 'Regula'];

const svg = (corp, w = 100, h = 100) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const axa = (x1, y1, x2, y2, c = '#f472b6') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="3" stroke-dasharray="7 5"/>`;
// o literă mare, cu axele cerute: v = verticală, o = orizontală
const LITERA = (l, axe = '') => svg(`<text x="50" y="84" font-size="92" font-family="Arial" font-weight="700" text-anchor="middle" fill="#fde68a">${l}</text>${axe.includes('v') ? axa(50, 4, 50, 96) : ''}${axe.includes('o') ? axa(4, 51, 96, 51) : ''}`);
const FRUNZA = svg(`<path d="M50,6 C82,26 88,64 50,94 C12,64 18,26 50,6 Z" fill="#22c55e" stroke="#fff" stroke-width="3"/><path d="M50,14 V90 M50,40 L34,30 M50,40 L66,30 M50,60 L32,48 M50,60 L68,48" stroke="#bbf7d0" stroke-width="2" fill="none"/>${axa(50, 0, 50, 100)}`);
// bradul pe o rețea de 8 × 6 pătrățele (latura 30): jumătatea din stânga; cu `tot`, și oglinda ei din dreapta
const STANGA = [[0, 3], [1, 2], [1, 3], [2, 1], [2, 2], [2, 3], [3, 2], [3, 3], [4, 0], [4, 1], [4, 2], [4, 3], [5, 3]];
const BRAD = (tot) => {
  let s = '';
  const cel = (r, c, f) => (s += `<rect x="${c * 30}" y="${r * 30}" width="30" height="30" fill="${f}"/>`);
  STANGA.forEach(([r, c]) => { cel(r, c, r === 5 ? '#b45309' : '#22c55e'); if (tot) cel(r, 7 - c, r === 5 ? '#b45309' : '#16a34a'); });
  for (let i = 0; i <= 8; i++) s += `<line x1="${i * 30}" y1="0" x2="${i * 30}" y2="180" stroke="#e2e8f0" stroke-opacity=".5" stroke-width="1.5"/>`;
  for (let i = 0; i <= 6; i++) s += `<line x1="0" y1="${i * 30}" x2="240" y2="${i * 30}" stroke="#e2e8f0" stroke-opacity=".5" stroke-width="1.5"/>`;
  return svg(s + axa(120, 0, 120, 180), 240, 180);
};
const TRI3 = svg(`<polygon points="100,15 180,153.6 20,153.6" fill="#3b82f6" fill-opacity=".5" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>${axa(100, 5, 100, 165)}${axa(190, 159, 50, 78.5)}${axa(10, 159, 150, 78.5)}`, 200, 170);
const PATRAT4 = svg(`<rect x="14" y="14" width="72" height="72" fill="#a855f7" fill-opacity=".5" stroke="#fff" stroke-width="4"/>${axa(50, 2, 50, 98)}${axa(2, 50, 98, 50)}${axa(6, 6, 94, 94)}${axa(94, 6, 6, 94)}`);
const CERC = svg(`<circle cx="50" cy="50" r="40" fill="#ef4444" fill-opacity=".5" stroke="#fff" stroke-width="4"/>${[0, 30, 60, 90, 120, 150].map((g) => { const a = (g * Math.PI) / 180, dx = 48 * Math.cos(a), dy = 48 * Math.sin(a); return axa((50 - dx).toFixed(1), (50 - dy).toFixed(1), (50 + dx).toFixed(1), (50 + dy).toFixed(1)); }).join('')}`);

const fig = (k, img, x, y, m, h) => ({ k, img, x, y, m, h: h || m });
const et = (k, w, x, y, bg = '#bfdbfe') => ({ k, w, box: true, bg, m: 22, x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Anul trecut ai descoperit axa de simetrie la fluture și la inimă. Azi o căutăm la litere, desenăm jumătatea care lipsește și numărăm câte axe are o figură.' },
  { c: 'C', poza: 'gandeste', t: 'Axa de simetrie e linia care împarte figura în două jumătăți la fel, ca o oglindă!', s: { obiecte: [{ k: 'flut', e: '🦋', m: 130, x: 312, y: 160 }] } },
  { c: 'B', poza: 'bucuros', t: 'Corect! Ca să verificăm, îndoim figura pe acea linie. Dacă cele două jumătăți se suprapun exact, linia este axă de simetrie. Simetria o găsim și în natură, la o frunză.', s: { obiecte: [fig('frunza', FRUNZA, 312, 170, 220)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Axa poate fi verticală, în picioare, sau orizontală, culcată. Litera A are o axă verticală. Litera B are o axă orizontală: jumătatea de sus se oglindește în cea de jos.', s: { obiecte: [fig('l1', LITERA('A', 'v'), 190, 160, 170), fig('l2', LITERA('B', 'o'), 434, 160, 170), et('e1', 'verticală', 190, 290), et('e2', 'orizontală', 434, 290, '#fde68a')] } },
  { c: 'B', q: { text: 'Care literă are o axă orizontală?', var: ['E', 'A', 'V'], corect: 'E', bine: 'Bravo! Dacă îndoi litera E pe linia din mijloc, culcată, partea de sus cade exact peste cea de jos.', rau: 'La litera E, partea de sus se oglindește în cea de jos. Axa ei este orizontală. A și V au axa verticală.' }, s: { obiecte: [fig('l1', LITERA('E'), 130, 160, 150), fig('l2', LITERA('A'), 312, 160, 150), fig('l3', LITERA('V'), 494, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Unele litere au două axe, una verticală și una orizontală, ca H, O și X. Altele nu au niciuna, de exemplu F, G sau R. Oricum le-am îndoi, jumătățile nu se potrivesc.', s: { obiecte: [fig('l1', LITERA('H', 'vo'), 190, 160, 170), fig('l2', LITERA('F'), 434, 160, 170), et('e1', 'două axe', 190, 290, '#bbf7d0'), et('e2', 'nicio axă', 434, 290, '#fecdd3')] } },
  { c: 'B', q: { text: 'Câte axe de simetrie are litera H?', var: [2, 1, 0], corect: 2, bine: 'Corect! Litera H are o axă verticală și una orizontală.', rau: 'Litera H se poate îndoi în picioare și culcat, iar jumătățile se potrivesc de fiecare dată: are două axe.' }, s: { obiecte: [fig('l1', LITERA('H'), 312, 165, 200)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe o rețea de pătrățele putem desena jumătatea care lipsește. Uite jumătatea unui brăduț. Axa este linia punctată din mijloc.', s: { obiecte: [fig('brad', BRAD(false), 312, 175, 360, 270)] } },
  { c: 'B', poza: 'arata', t: 'Oglindim fiecare pătrățel, la aceeași distanță de axă, de partea cealaltă. Cel lipit de axă rămâne lipit de ea. Cel aflat la trei pătrățele de axă ajunge tot la trei pătrățele.', s: { obiecte: [fig('brad', BRAD(true), 312, 175, 360, 270)] } },
  { c: 'C', poza: 'bucuros', t: 'E ca atunci când pun o pată de vopsea pe foaie și o îndoi în două!' },
  { c: 'B', q: { text: 'Jumătatea bradului are 13 pătrățele colorate. Câte are bradul întreg?', rostit: 'Jumătatea bradului are treisprezece pătrățele colorate. Câte pătrățele are bradul întreg?', var: [26, 13, 24], corect: 26, bine: 'Bravo! Cele două jumătăți sunt la fel: treisprezece plus treisprezece fac douăzeci și șase.', rau: 'Fiecare jumătate are treisprezece pătrățele. Treisprezece plus treisprezece fac douăzeci și șase.' }, s: { creta: ['13 + 13 = ?'], cretaY: 345 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Unele figuri au mai multe axe. Triunghiul cu toate laturile egale are trei. Pătratul are patru. Iar cercul are nenumărate: orice linie dreaptă care trece prin centrul lui este axă.', s: { obiecte: [fig('f1', TRI3, 110, 160, 180, 153), fig('f2', PATRAT4, 312, 160, 160), fig('f3', CERC, 514, 160, 160), et('e1', '3 axe', 110, 290, '#bfdbfe'), et('e2', '4 axe', 312, 290, '#e9d5ff'), et('e3', 'nenumărate', 514, 290, '#fecdd3')], creta: [] } },
  { c: 'B', q: { text: 'Care figură are cele mai multe axe de simetrie?', var: ['cercul', 'pătratul', 'triunghiul'], corect: 'cercul', bine: 'Corect! Cercul are nenumărate axe: oricât le-am număra, tot mai găsim una.', rau: 'Pătratul are patru axe, triunghiul trei, dar cercul are nenumărate: orice linie prin centru.' } },
  { c: 'B', q: { text: 'Care literă nu are nicio axă de simetrie?', var: ['L', 'T', 'O'], corect: 'L', bine: 'Bravo! Litera L nu se potrivește, oricum ar fi îndoită.', rau: 'T are o axă verticală, O are două. Litera L nu are niciuna.' }, s: { obiecte: [fig('l1', LITERA('L'), 130, 160, 150), fig('l2', LITERA('T'), 312, 160, 150), fig('l3', LITERA('O'), 494, 160, 150)] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Îndoi pe axă, iar jumătățile se potrivesc. Și o figură poate avea mai multe axe.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum recunoaștem axa de simetrie.', s: { obiecte: [], card: { titlu: '⭐ Axa de simetrie', randuri: ['Îndoim pe axă: jumătățile se suprapun exact.', 'Axa poate fi verticală sau orizontală.', 'Pătratul are 4 axe. Cercul are nenumărate.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Îndoaie figura în gând pe linie: dacă jumătățile se suprapun exact, linia este axă de simetrie.' });
  return [
    e('Când îndoim figura pe axa de simetrie…', 'Ce se întâmplă când îndoim figura pe axa de simetrie?', 'jumătățile se potrivesc', ['figura se rupe', 'nu se potrivesc']),
    e('Care literă are o axă verticală?', null, 'M', ['F', 'G']),
    e('Câte axe de simetrie are pătratul?', null, 4, [2, 1]),
    e('Care literă are o axă orizontală?', null, 'D', ['L', 'F']),
    e('Jumătatea unui desen simetric are 9 pătrățele. Câte are desenul întreg?', 'Jumătatea unui desen simetric are nouă pătrățele. Câte pătrățele are desenul întreg?', 18, [9, 10]),
    e('Câte axe de simetrie are cercul?', null, 'nenumărate', ['una', 'două']),
  ];
}
