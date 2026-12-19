// Matematică, clasa a III-a: Compararea și ordonarea fracțiilor cu același numitor (benzi la fel de lungi, comparăm numărătorii; ordonare crescătoare; fracția egală cu întregul). Fracțiile de bază sunt în cl3-fractii. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-comparare-fractii', titlu: 'Comparăm și ordonăm fracții cu același numitor', icon: '🍫', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-comparare-fractii-acelasi-numitor'] };
export const CAPITOLE = ['Pornim', 'Comparăm', 'Ordonăm', 'Întregul', 'Regula'];

// o bandă (ciocolată) împărțită în `n` părți egale, din care `k` sunt colorate
const banda = (n, k, f = '#f97316') => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 40">${Array.from({ length: n }, (_, i) => `<rect x="${(i * 300) / n + 1}" y="2" width="${300 / n - 2}" height="36" rx="3" fill="${i < k ? f : '#78350f'}" stroke="#fef3c7" stroke-width="2"/>`).join('')}</svg>`)}`;
// o bandă cu numele (stânga) și fracția scrisă (dreapta)
const fr = (k, n, num, y, nume = '', f, lum = false) => [
  ...(nume ? [{ k: `nm${k}`, w: nume, m: 24, x: 80, y, c: '#fde68a' }] : []),
  { k: `b${k}`, img: banda(n, num, f), m: 300, h: 40, x: 300, y },
  { k: `f${k}`, w: `${num}/${n}`, box: true, bg: '#fde68a', m: 28, x: 515, y, lumina: lum },
];
const SESIMI = [5, 1, 4, 2];
const sesimi = (ordonat) => SESIMI.flatMap((num, i) => fr(`s${num}`, 6, num, 60 + (ordonat ? [...SESIMI].sort((a, b) => a - b).indexOf(num) : i) * 70, '', '#60a5fa'));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi comparăm fracții care au același numitor și le punem în ordine.' },
  { c: 'C', poza: 'gandeste', t: 'Știu deja ce sunt numitorul și numărătorul. Dar cum aflu care fracție este mai mare?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Avem două ciocolate la fel, fiecare cu opt pătrățele egale. Dana mănâncă trei optimi, iar Radu cinci optimi. Le desenăm ca două benzi la fel de lungi.', s: { obiecte: [...fr('d', 8, 3, 110, 'Dana'), ...fr('r', 8, 5, 200, 'Radu')] } },
  { c: 'B', poza: 'arata', t: 'Ambele benzi sunt împărțite în opt părți egale, deci toate părțile sunt la fel de mari. Câștigă cine are mai multe părți: cinci optimi este mai mult decât trei optimi.', s: { obiecte: [...fr('d', 8, 3, 110, 'Dana'), ...fr('r', 8, 5, 200, 'Radu', undefined, true)], creta: ['5/8 > 3/8'], cretaY: 290 } },
  { c: 'B', poza: 'bucuros', t: 'Iată regula: când numitorii sunt egali, este mai mare fracția care are numărătorul mai mare.', s: { obiecte: [], creta: ['același numitor:', '!numărătorul mai mare → fracția mai mare'], cretaY: 130 } },
  { c: 'B', q: { text: 'Care e mai mare: 4/9 sau 7/9?', rostit: 'Care fracție este mai mare: patru noimi sau șapte noimi?', var: ['7/9', '4/9'], corect: '7/9', bine: 'Bravo! Același numitor, nouă, iar șapte este mai mare decât patru.', rau: 'Numitorii sunt egali, deci comparăm numărătorii: șapte este mai mare decât patru. Șapte noimi este mai mare.' }, s: { obiecte: [...fr('a', 9, 4, 120), ...fr('b', 9, 7, 210)], creta: [] } },
  { c: 'B', q: { text: '6/10 … 2/10. Ce semn punem?', rostit: 'Compară șase zecimi cu două zecimi. Ce semn punem între ele?', var: ['>', '<', '='], corect: '>', bine: 'Corect! Șase zecimi este mai mare decât două zecimi.', rau: 'Același numitor, zece. Șase este mai mare decât doi, deci punem semnul mai mare.' }, s: { obiecte: [...fr('a', 10, 6, 120), ...fr('b', 10, 2, 210)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum ordonăm mai multe fracții. Avem cinci șesimi, o șesime, patru șesimi și două șesimi. Le așezăm de la cea mai mică la cea mai mare.', s: { obiecte: sesimi(false) } },
  { c: 'B', poza: 'arata', t: 'Ne uităm doar la numărători și îi punem în ordine: unu, doi, patru, cinci. Ordinea crescătoare este: o șesime, două șesimi, patru șesimi, cinci șesimi.', s: { obiecte: sesimi(true) } },
  { c: 'B', q: { text: 'Care e cea mai mică: 3/7, 6/7, 1/7 sau 5/7?', rostit: 'Care este cea mai mică fracție: trei șeptimi, șase șeptimi, o șeptime sau cinci șeptimi?', var: ['1/7', '3/7', '5/7', '6/7'], corect: '1/7', bine: 'Perfect! O șeptime are cel mai mic numărător.', rau: 'Toate au numitorul șapte. Cel mai mic numărător este unu, deci o șeptime este cea mai mică.' }, s: { obiecte: [], creta: ['3/7   6/7   1/7   5/7'], cretaY: 150 } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și dacă numărătorul este egal cu numitorul? De exemplu, patru pătrimi?', s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'Atunci am luat toate părțile: patru pătrimi înseamnă un întreg. O fracție cu numărătorul mai mic decât numitorul este mai mică decât un întreg.', s: { obiecte: [...fr('t', 4, 3, 110, '', '#22c55e'), ...fr('i', 4, 4, 200, '', '#22c55e', true), { k: 'unu', w: '= 1 întreg', m: 28, x: 300, y: 270, c: '#86efac' }] } },
  { c: 'B', q: { text: 'Care fracție este egală cu un întreg?', var: ['5/5', '4/5', '1/5'], corect: '5/5', bine: 'Bravo! Cinci cincimi: am luat toate cele cinci părți.', rau: 'Un întreg înseamnă toate părțile: cinci cincimi.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: '🍕 Mihai a mâncat 2/6 din pizza, Ioana 3/6. Cine a mâncat mai mult?', rostit: 'Mihai a mâncat două șesimi dintr-o pizza, iar Ioana trei șesimi din aceeași pizza. Cine a mâncat mai mult?', var: ['Ioana', 'Mihai'], corect: 'Ioana', bine: 'Corect! Trei șesimi este mai mult decât două șesimi.', rau: 'Același numitor, șase. Trei este mai mare decât doi, deci Ioana a mâncat mai mult.' }, s: { obiecte: [...fr('m', 6, 2, 120, 'Mihai'), ...fr('o', 6, 3, 210, 'Ioana')] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! La același numitor, compar numărătorii. Iar când numărătorul este egal cu numitorul, am un întreg.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum comparăm fracțiile cu același numitor.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Fracții cu același numitor', randuri: ['Același numitor: toate părțile sunt la fel de mari.', 'Mai mare este fracția cu numărătorul mai mare.', 'Ordonăm fracțiile după numărători.', 'Când numărătorul este egal cu numitorul, avem un întreg.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Când numitorii sunt egali, compară numărătorii. Numărătorul egal cu numitorul înseamnă un întreg.' });
  return [
    e('Mai mare: 5/12 sau 7/12?', 'Care este mai mare: cinci doisprezecimi sau șapte doisprezecimi?', '7/12', ['5/12']),
    e('3/8 … 7/8. Ce semn?', 'Compară trei optimi cu șapte optimi. Ce semn punem între ele?', '<', ['>', '=']),
    e('Cea mai mare: 2/9, 8/9 sau 5/9?', 'Care este cea mai mare: două noimi, opt noimi sau cinci noimi?', '8/9', ['2/9', '5/9']),
    e('6/6 înseamnă…', 'Ce înseamnă șase șesimi?', 'un întreg', ['o jumătate', 'o șesime']),
    e('Câte zecimi îi lipsesc lui 7/10 până la un întreg?', 'Câte zecimi îi lipsesc fracției șapte zecimi ca să ajungă un întreg?', 3, [7, 10]),
    e('Care fracție este mai mică decât un întreg?', null, '3/4', ['4/4', '5/5']),
  ];
}
