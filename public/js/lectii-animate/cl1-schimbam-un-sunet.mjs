// Comunicare în limba română, clasa I: Schimbăm un sunet (primul, ultimul sau din mijloc) și se schimbă
// cuvântul: rac – lac – mac, cal – cap, sac – suc. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-schimbam-un-sunet', titlu: 'Schimbăm un sunet, se schimbă cuvântul', icon: '🔄', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-schimbam-un-sunet'] };
export const CAPITOLE = ['Pornim', 'Primul sunet', 'Ultimul sunet', 'Sunetul din mijloc', 'Regula'];

// un cuvânt pe litere, cu desenul în stânga; sunetul schimbat (poz) e pe galben
const cuvant = (k, e, eticheta, litere, y, poz = -1) => [
  { k: `${k}e`, e, l: eticheta, x: 150, y, m: 70 },
  ...litere.map((L, i) => ({ k: `${k}${i}`, w: L, box: true, m: 38, x: 270 + i * 70, y, ...(i === poz ? { bg: '#fde68a', lumina: true } : {}) })),
];
const doua = (a, b) => [...cuvant(...a, 120), ...cuvant(...b, 280)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi facem magie cu sunetele: schimbăm un singur sunet și apare alt cuvânt!' },
  { c: 'C', poza: 'gandeste', t: 'Un singur sunet poate schimba tot cuvântul?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Uite cuvântul rac. Punem sunetul l în locul sunetului r. Ce obținem? Lac!', s: { obiecte: doua(['a', '🦞', 'rac', ['R', 'A', 'C'], 0], ['b', '🏞️', 'lac', ['L', 'A', 'C'], 0]) } },
  { c: 'B', poza: 'arata', t: 'Acum punem sunetul m în locul sunetului l. Mac! Floarea roșie de pe câmp. Rac, lac, mac: același sfârșit, alt început.', s: { obiecte: doua(['b', '🏞️', 'lac', ['L', 'A', 'C'], 0], ['c', '🌺', 'mac', ['M', 'A', 'C'], 0]) } },
  { c: 'B', q: { text: '🏠 Pune sunetul m în locul sunetului c din „casă”. Ce obții?', rostit: 'Pune sunetul m în locul sunetului c, din cuvântul casă. Ce obții?', var: ['masă', 'mamă', 'lasă'], corect: 'masă', bine: 'Bravo! Casă devine masă.', rau: 'Casă, fără sunetul c și cu sunetul m la început, devine masă.' }, s: { obiecte: cuvant('casa', '🏠', 'casă', ['C', 'A', 'S', 'Ă'], 170, 0) } },
  { c: 'B', q: { text: '👃 Pune sunetul v în locul sunetului n din „nas”. Ce obții?', rostit: 'Pune sunetul v în locul sunetului n, din cuvântul nas. Ce obții?', var: ['vas', 'vis', 'nas'], corect: 'vas', bine: 'Corect! Nas devine vas.', rau: 'Nas, cu sunetul v la început, devine vas.' }, s: { obiecte: cuvant('nas', '👃', 'nas', ['N', 'A', 'S'], 170, 0) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Putem schimba și ultimul sunet. Cal devine cap, dacă punem sunetul p în locul sunetului l.', s: { obiecte: doua(['cal', '🐴', 'cal', ['C', 'A', 'L'], 2], ['cap', '🙂', 'cap', ['C', 'A', 'P'], 2]) } },
  { c: 'C', poza: 'bucuros', t: 'Și cap devine car, dacă pun sunetul r la sfârșit!', s: { obiecte: doua(['cap', '🙂', 'cap', ['C', 'A', 'P'], 2], ['car', '🛒', 'car', ['C', 'A', 'R'], 2]) } },
  { c: 'B', q: { text: '🌳 Pune sunetul d în locul sunetului m din „pom”. Ce obții?', rostit: 'Pune sunetul d în locul sunetului m, din cuvântul pom. Ce obții?', var: ['pod', 'pot', 'dop'], corect: 'pod', bine: 'Perfect! Pom devine pod, ca podul peste râu.', rau: 'Pom, cu sunetul d la sfârșit, devine pod.' }, s: { obiecte: cuvant('pom', '🌳', 'pom', ['P', 'O', 'M'], 170, 2) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum schimbăm sunetul din mijloc. Lună devine lână: am pus sunetul â în locul sunetului u.', s: { obiecte: doua(['luna', '🌙', 'lună', ['L', 'U', 'N', 'Ă'], 1], ['lana', '🧶', 'lână', ['L', 'Â', 'N', 'Ă'], 1]) } },
  { c: 'B', q: { text: '💰 Pune sunetul u în locul sunetului a din „sac”. Ce obții?', rostit: 'Pune sunetul u în locul sunetului a, din cuvântul sac. Ce obții?', var: ['suc', 'sec', 'sac'], corect: 'suc', bine: 'Bravo! Sac devine suc. Poftă bună!', rau: 'Sac, cu sunetul u la mijloc, devine suc.' }, s: { obiecte: cuvant('sac', '💰', 'sac', ['S', 'A', 'C'], 170, 1) } },
  { c: 'C', poza: 'bucuros', t: 'E ca un joc de magie cu sunete!', s: { obiecte: doua(['sac', '💰', 'sac', ['S', 'A', 'C'], 1], ['suc', '🧃', 'suc', ['S', 'U', 'C'], 1]) } },
  { c: 'B', poza: 'arata', t: 'Exact! De aceea, fii {atent} la fiecare sunet când vorbești și când citești. Un singur sunet greșit schimbă tot înțelesul: mere sau pere?', s: { obiecte: doua(['mere', '🍎', 'mere', ['M', 'E', 'R', 'E'], 0], ['pere', '🍐', 'pere', ['P', 'E', 'R', 'E'], 0]) } },
  { c: 'B', q: { text: 'Care pereche diferă doar prin primul sunet?', rostit: 'Care pereche de cuvinte diferă doar prin primul sunet?', var: ['mere, pere', 'cal, cap', 'lună, lână'], corect: 'mere, pere', bine: 'Corect! Mere și pere diferă doar prin primul sunet.', rau: 'Cal și cap diferă la sfârșit, lună și lână la mijloc. Mere și pere diferă prin primul sunet.' }, s: { obiecte: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: dacă schimbăm un singur sunet, se schimbă tot cuvântul.', s: { obiecte: [], card: { titlu: '⭐ Schimbăm un sunet', randuri: ['Primul sunet: rac, lac, mac.', 'Ultimul sunet: cal, cap, car.', 'Sunetul din mijloc: sac, suc; lună, lână.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Spune cuvântul rar și pune noul sunet în locul celui vechi.' });
  return [
    e('🍎 Pune sunetul p în locul sunetului m din „mere”.', 'Pune sunetul p în locul sunetului m, din cuvântul mere. Ce obții?', 'pere', ['pare', 'mare']),
    e('🏞️ Pune sunetul s în locul sunetului l din „lac”.', 'Pune sunetul s în locul sunetului l, din cuvântul lac. Ce obții?', 'sac', ['suc', 'lac']),
    e('🌺 Pune sunetul r în locul sunetului m din „mac”.', 'Pune sunetul r în locul sunetului m, din cuvântul mac. Ce obții?', 'rac', ['ras', 'car']),
    e('☁️ Pune sunetul d în locul sunetului n din „nor”.', 'Pune sunetul d în locul sunetului n, din cuvântul nor. Ce obții?', 'dor', ['nod', 'dar']),
    e('🌙 Pune sunetul â în locul sunetului u din „lună”.', 'Pune sunetul â în locul sunetului u, din cuvântul lună. Ce obții?', 'lână', ['lună', 'lumină']),
    e('Din „cal” am făcut „cap”. Ce sunet s-a schimbat?', 'Din cal am făcut cap. Ce sunet s-a schimbat?', 'ultimul', ['primul', 'al doilea']),
  ];
}
