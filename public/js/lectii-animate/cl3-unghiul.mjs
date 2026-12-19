// Matematică, clasa a III-a: Unghiul (vârf, laturi); unghiul drept verificat cu echerul; unghiuri ascuțite și obtuze; unghiurile limbilor ceasului. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-unghiul', titlu: 'Unghiul: drept, ascuțit sau obtuz', icon: '📐', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-unghiul'] };
export const CAPITOLE = ['Pornim', 'Ce este unghiul', 'Drept, ascuțit, obtuz', 'Unghiuri în jur', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, s, c = '#fde68a', m = 22) => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${c}" text-anchor="middle">${s}</text>`;
// un unghi de `g` grade, cu vârful în (130, 150): o latură orizontală spre dreapta, cealaltă rotită în sus;
// litere: A pe latura rotită, O în vârf, B pe latura orizontală; drept = pătrățelul unghiului drept
const unghi = (g, { litere = false, culoare = '#fff8dc' } = {}) => {
  const a = (g * Math.PI) / 180, L = 120, x2 = 130 + L * Math.cos(a), y2 = 150 - L * Math.sin(a);
  let s = `<line x1="130" y1="150" x2="250" y2="150" stroke="${culoare}" stroke-width="6" stroke-linecap="round"/><line x1="130" y1="150" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${culoare}" stroke-width="6" stroke-linecap="round"/>`;
  if (g === 90) s += '<path d="M152 150 V128 H130" fill="none" stroke="#f472b6" stroke-width="4"/>';
  else s += `<path d="M160 150 A30 30 0 0 0 ${(130 + 30 * Math.cos(a)).toFixed(1)} ${(150 - 30 * Math.sin(a)).toFixed(1)}" fill="none" stroke="#f472b6" stroke-width="4"/>`;
  s += '<circle cx="130" cy="150" r="7" fill="#f472b6"/>';
  if (litere) s += txt(130, 176, 'O') + txt(250, 176, 'B') + txt(x2 + (g > 90 ? -16 : 16), y2 + 4, 'A');
  return svg(s, 270, 185);
};
const U = (k, g, x = 312, y = 170, m = 330, opt) => ({ k, img: unghi(g, opt), x, y, m, h: Math.round((m * 185) / 270) });
// un ceas simplu, cu limbile la ora fixă `ora`
const ceas = (ora) => {
  const R = Math.PI / 180, P = (r, u) => [(120 + r * Math.sin(u)).toFixed(1), (120 - r * Math.cos(u)).toFixed(1)];
  let s = '<circle cx="120" cy="120" r="98" fill="#fff" stroke="#f59e0b" stroke-width="8"/>';
  for (let i = 1; i <= 12; i++) { const [x, y] = P(76, i * 30 * R); s += `<text x="${x}" y="${(+y + 7).toFixed(1)}" font-size="20" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">${i}</text>`; }
  const [hx, hy] = P(42, (ora % 12) * 30 * R);
  s += `<line x1="120" y1="120" x2="120" y2="60" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/><line x1="120" y1="120" x2="${hx}" y2="${hy}" stroke="#dc2626" stroke-width="9" stroke-linecap="round"/><circle cx="120" cy="120" r="7" fill="#1e293b"/>`;
  return svg(s, 240, 240);
};
const C = (ora, x = 312) => ({ k: 'ceas', img: ceas(ora), x, y: 170, m: 250, h: 250 });
const et = (k, w, x, y, bg = '#bfdbfe') => ({ k, w, box: true, bg, m: 22, x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi căutăm colțuri peste tot în jurul nostru. În geometrie, un colț se numește unghi.' },
  { c: 'C', poza: 'gandeste', t: 'Colțuri? Are colțuri cartea, masa, chiar și ușa!', s: { obiecte: [{ k: 'carte', e: '📕', m: 100, x: 200, y: 160 }, { k: 'usa', e: '🚪', m: 100, x: 420, y: 160 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Desenăm două semidrepte care pleacă din același punct. Ele formează un unghi. Punctul comun este vârful unghiului, iar cele două semidrepte sunt laturile lui.', s: { obiecte: [U('u', 50, 250, 180, 360, { litere: true }), et('e1', 'vârful: O', 510, 120, '#fbcfe8'), et('e2', 'laturile: OA și OB', 510, 200)] } },
  { c: 'B', poza: 'arata', t: 'Unghiul îl citim cu trei litere, cu vârful la mijloc: unghiul A O B. Litera din mijloc ne spune mereu unde este vârful.', s: { obiecte: [U('u', 50, 250, 180, 360, { litere: true }), et('e1', 'unghiul AOB', 510, 160, '#fde68a')] } },
  { c: 'B', q: { text: 'Câte laturi are un unghi?', var: [2, 3, 1], corect: 2, bine: 'Bravo! Un unghi are două laturi, care pleacă din același vârf.', rau: 'Unghiul este format din două semidrepte cu același început: are două laturi.' }, s: { obiecte: [U('u', 65, 312, 170, 330)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Colțul unei foi de caiet este un unghi drept. O latură stă culcată, iar cealaltă stă în picioare, ca podeaua și peretele. Îl marcăm cu un pătrățel.', s: { obiecte: [U('u', 90, 250, 170, 330), { k: 'foaie', e: '📄', m: 110, x: 500, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Ca să verificăm un unghi drept, folosim echerul. Îi punem colțul drept în vârful unghiului. Dacă laturile se potrivesc exact pe marginile echerului, unghiul este drept.', s: { obiecte: [U('u', 90, 250, 170, 330), { k: 'foaie', e: '📐', m: 110, x: 500, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Un unghi mai mic decât cel drept, mai strâns, se numește unghi ascuțit. Un unghi mai mare decât cel drept, mai deschis, se numește unghi obtuz.', s: { obiecte: [U('u1', 40, 110, 150, 200), U('u', 90, 312, 150, 200), U('u3', 140, 514, 150, 200), et('e1', 'ascuțit', 110, 290, '#bbf7d0'), et('e2', 'drept', 312, 290, '#fbcfe8'), et('e3', 'obtuz', 514, 290, '#fde68a')] } },
  { c: 'B', q: { text: 'Ce fel de unghi este acesta?', var: ['ascuțit', 'drept', 'obtuz'], corect: 'ascuțit', bine: 'Corect! E mai strâns decât colțul foii: un unghi ascuțit.', rau: 'Laturile sunt mai apropiate decât la colțul foii. E mai mic decât unghiul drept, deci este ascuțit.' }, s: { obiecte: [U('u', 35, 312, 170, 330)] } },
  { c: 'B', q: { text: 'Și acesta?', rostit: 'Ce fel de unghi este acesta?', var: ['obtuz', 'drept', 'ascuțit'], corect: 'obtuz', bine: 'Bravo! E mai deschis decât unghiul drept: un unghi obtuz.', rau: 'Laturile sunt mai depărtate decât la unghiul drept. E mai mare decât el, deci este obtuz.' }, s: { obiecte: [U('u', 130, 312, 170, 330)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă n-am echerul la mine? Cum îmi dau seama?' },
  { c: 'B', poza: 'bucuros', t: 'Poți folosi colțul unei foi sau al unei cărți: și el este un unghi drept. Dacă unghiul tău se ascunde sub colț, e ascuțit. Dacă iese în afara lui, e obtuz.', s: { obiecte: [U('u', 130, 250, 170, 330), { k: 'foaie', e: '📄', m: 110, x: 500, y: 170 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și limbile ceasului formează unghiuri. La ora trei fix, limba mare arată spre doisprezece, iar cea mică spre trei. Între ele este un unghi drept.', s: { obiecte: [C(3, 230), et('e1', 'ora 3: unghi drept', 490, 170, '#fbcfe8')] } },
  { c: 'B', q: { text: 'La ora 1 fix, ce fel de unghi formează limbile ceasului?', rostit: 'La ora unu fix, ce fel de unghi formează limbile ceasului?', var: ['ascuțit', 'drept', 'obtuz'], corect: 'ascuțit', bine: 'Corect! Limbile sunt foarte apropiate: unghiul e ascuțit.', rau: 'La ora unu, limbile stau foarte aproape una de alta. Unghiul e mai mic decât cel drept: ascuțit.' }, s: { obiecte: [C(1)] } },
  { c: 'B', q: { text: 'Câte unghiuri drepte are o foaie de caiet?', var: [4, 2, 0], corect: 4, bine: 'Perfect! Foaia are patru colțuri și toate sunt unghiuri drepte.', rau: 'Numără colțurile foii: sunt patru, și fiecare este un unghi drept.' }, s: { obiecte: [{ k: 'foaie', e: '📄', m: 160, x: 312, y: 170 }] } },
  { c: 'C', poza: 'bucuros', t: 'Acum văd unghiuri peste tot: la fereastră, la tablă, chiar și la ceas!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce este unghiul și cum îl recunoaștem.', s: { obiecte: [], card: { titlu: '⭐ Unghiul', randuri: ['Unghiul are un vârf și două laturi.', 'Unghiul drept: ca colțul foii. Îl verificăm cu echerul.', 'Ascuțit: mai mic decât dreptul. Obtuz: mai mare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Compară cu colțul foii (unghiul drept): mai strâns = ascuțit, mai deschis = obtuz.' });
  return [
    e('Punctul din care pleacă laturile unghiului se numește…', null, 'vârf', ['latură', 'centru']),
    e('Colțul unei cărți formează un unghi…', 'Colțul unei cărți formează un unghi. Ce fel de unghi?', 'drept', ['ascuțit', 'obtuz']),
    e('Un unghi mai mic decât unghiul drept este…', 'Cum se numește un unghi mai mic decât unghiul drept?', 'ascuțit', ['obtuz', 'drept']),
    e('Un unghi mai deschis decât unghiul drept este…', 'Cum se numește un unghi mai deschis decât unghiul drept?', 'obtuz', ['ascuțit', 'drept']),
    e('La ora 3 fix, ce fel de unghi formează limbile ceasului?', 'La ora trei fix, ce fel de unghi formează limbile ceasului?', 'drept', ['ascuțit', 'obtuz']),
    e('Cu ce verificăm un unghi drept?', null, 'cu echerul', ['cu cântarul', 'cu ceasul']),
  ];
}
