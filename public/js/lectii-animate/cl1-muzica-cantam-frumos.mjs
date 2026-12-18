// Muzică și mișcare, clasa I: Cântăm frumos: poziția, respirația, tonul, dicția și sincronizarea în cor. Profesor: Noti.
import { FINAL, randCuv, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-muzica-cantam-frumos', titlu: 'Cântăm frumos, toți ca unul', icon: '🎶', clasa: 1, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['1-muzica-cantam-frumos'] };
export const CAPITOLE = ['Pornim', 'Poziția și respirația', 'Tonul și dicția', 'Împreună', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti, profesoara de muzică. Știi deja să stai drept și să începi la semnal. Azi mergem mai departe: cântăm clar și toți ca unul.' },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă toți ca unul?' },
  { c: 'B', poza: 'bucuros', t: 'Înseamnă că pornim împreună, respirăm împreună și ne oprim împreună. Ca și cum ar cânta o singură voce mare!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai întâi, poziția. Stăm drept, cu tălpile pe podea și umerii lăsați jos, relaxați. Bărbia nu o ridicăm prea sus.', s: { obiecte: [{ k: 'd', e: '🧍', x: 150, y: 190, m: 130 }, ...coloanaCuv([['p1', 'Tălpile pe podea'], ['p2', 'Umerii relaxați'], ['p3', 'Bărbia dreaptă']], 110, {}, 80, 410)] } },
  { c: 'B', poza: 'arata', t: 'Apoi respirația. Tragem aer pe nas, liniștit, fără să ridicăm umerii. Burtica se umflă puțin, ca un balon.', s: { obiecte: [{ k: 'd', e: '🎈', x: 312, y: 170, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Și un secret nou: luăm aer la capătul versului, nu la mijlocul unui cuvânt. Așa fiecare cuvânt rămâne întreg.' },
  { c: 'B', q: { text: 'Când luăm aer în timp ce cântăm?', var: ['la capătul versului', 'în mijlocul cuvântului', 'deloc'], corect: 'la capătul versului', bine: 'Corect! Așa cuvintele nu se rup în bucăți.', rau: 'Luăm aer la capătul versului, ca să nu rupem cuvintele.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Doamna învățătoare ne dă tonul. Noi îl ascultăm și îl fredonăm încet, cu gura închisă. Așa pornim toți de la același sunet.', s: { obiecte: [{ k: 'd', e: '🎵', x: 312, y: 170, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Dicția înseamnă să rostim clar fiecare cuvânt, ca să se înțeleagă ce cântăm. Deschidem bine gura la vocale.' },
  { c: 'B', poza: 'arata', t: 'Încercăm cu un cântec vechi al copiilor: Melc, melc, codobelc! Spunem rar și clar fiecare silabă: co-do-belc.', s: { obiecte: [{ k: 'melc', e: '🐌', x: 312, y: 100, m: 100 }, ...randCuv([['v1', 'Melc,'], ['v2', 'melc,'], ['v3', 'co-do-belc!']], 260)] } },
  { c: 'C', poza: 'bucuros', t: 'Melc, melc, co-do-belc! Acum se înțelege fiecare cuvânt!' },
  { c: 'B', q: { text: 'Ce înseamnă o dicție bună?', var: ['cuvinte rostite clar', 'cântat cât mai tare', 'cântat cu gura închisă'], corect: 'cuvinte rostite clar', bine: 'Bravo! Cine ascultă înțelege fiecare cuvânt.', rau: 'Dicția bună înseamnă să rostim clar cuvintele.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ultimul pas: cântăm sincron, adică toți deodată. Pornim la semnal, ne ascultăm colegii și ne oprim tot la semnal.', s: { obiecte: coloanaCuv([['s1', '1. Pornim la semnal'], ['s2', '2. Ne ascultăm colegii'], ['s3', '3. Ne oprim împreună']], 110, {}, 80) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă termin înaintea colegilor?' },
  { c: 'B', poza: 'bucuros', t: 'Atunci te uiți la mâna doamnei învățătoare și asculți corul. Cântatul nu e o întrecere: nu câștigă cine termină primul!' },
  { c: 'B', q: { text: 'Când ne oprim din cântat, în cor?', var: ['toți, la semnal', 'fiecare când vrea', 'cine e mai rapid'], corect: 'toți, la semnal', bine: 'Corect! Așa ultimul sunet e frumos și curat.', rau: 'În cor ne oprim toți odată, la semnal.' } },
  { c: 'B', q: { text: 'Ce facem ca să cântăm toți la fel?', var: ['ne ascultăm colegii', 'cântăm peste ei', 'ne acoperim urechile'], corect: 'ne ascultăm colegii', bine: 'Bravo! Cine ascultă cântă împreună cu ceilalți.', rau: 'Ne ascultăm colegii, ca să cântăm toți la fel.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: stăm drept, luăm aer la capăt de vers, rostim clar și cântăm toți ca unul.', s: { obiecte: [], card: { titlu: '⭐ Cântăm frumos', randuri: ['Stau drept, iau aer la capăt de vers', 'Rostesc clar fiecare cuvânt', 'Pornim și ne oprim împreună'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Stăm drept, luăm aer la capăt de vers, rostim clar cuvintele și pornim și ne oprim la semnal.' });
  return [
    e('A rosti clar cuvintele când cântăm se numește...', null, 'dicție', ['nuanță', 'tempo']),
    e('Luăm aer, când cântăm...', null, 'la capăt de vers', ['în mijlocul cuvântului', 'niciodată']),
    e('Când tragem aer, umerii...', null, 'rămân jos', ['se ridică sus', 'tremură']),
    e('Înainte să cântăm, ascultăm...', null, 'tonul', ['claxonul', 'televizorul']),
    e('În cor, cântecul îl terminăm...', null, 'toți odată', ['cine e mai rapid', 'fiecare când vrea']),
    e('🐌 Câte silabe are cuvântul „codobelc”?', 'Câte silabe are cuvântul codobelc?', 'trei', ['două', 'patru']),
  ];
}
