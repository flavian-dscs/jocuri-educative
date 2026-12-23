// Ora de fotbal (opțional), clasa pregătitoare: Igiena înainte, în timpul și după ora de fotbal: unghii tăiate, părul
// prins, toaleta, apa din sticla proprie, spălatul pe mâini și pe față, schimbatul tricoului; verificarea înainte de oră.
// Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt0-fotbal-igiena', titlu: 'Igiena la ora de fotbal', icon: '🧼', clasa: 0, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['0-ora-de-fotbal-igiena'] };
export const CAPITOLE = ['Pornim', 'Înainte de oră', 'În timpul orei', 'După oră', 'Regula'];

const INAINTE = rand([['unghii', '💅', 'unghii scurte'], ['par', '🎀', 'părul prins'], ['wc', '🚻', 'la toaletă']], 160, { m: 80 });
const APA = [{ k: 'sticla', e: '🧴', l: 'sticla mea', x: 200, y: 150, m: 100 }, { k: 'apa', e: '💧', l: 'înghițituri mici', x: 424, y: 150, m: 100 }];
const DUPA = rand([['sapun', '🧼', 'mâini și față'], ['tricou', '👕', 'tricou uscat'], ['punga', '🛍️', 'haine în pungă']], 160, { m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. La fotbal ne mișcăm și transpirăm. Azi învățăm să fim curați.', s: { obiecte: rand([['minge', '⚽'], ['sapun', '🧼']], 150, { m: 110 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și la fotbal trebuie să fiu curat?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Corpul curat e un corp sănătos. Ne pregătim înainte, în timpul și după oră.' },

  // Înainte de oră
  { cap: 1, c: 'B', poza: 'arata', t: 'Înainte de oră, unghiile sunt scurte și curate. Așa nu zgâriem pe nimeni.', s: { obiecte: cu(INAINTE, 'unghii', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Părul lung îl prindem cu o bentiță moale sau cu un elastic. Nu ne intră în ochi.', s: { obiecte: cu(INAINTE, 'par', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mergem la toaletă înainte de oră. Apoi ne spălăm pe mâini.', s: { obiecte: cu(INAINTE, 'wc', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ne schimbăm în echipamentul curat. Profesorul se uită dacă suntem gata: unghii, păr, haine.', s: { obiecte: coloanaCuv([['u', '✔ unghii scurte'], ['p', '✔ părul prins'], ['h', '✔ echipament curat']], 110, {}, 70) } },
  { c: 'B', q: { text: 'Cum sunt unghiile la fotbal?', var: ['scurte și curate', 'lungi și ascuțite', 'pictate cu noroi'], corect: 'scurte și curate', bine: 'Corect! Așa nu zgâriem pe nimeni.', rau: 'Unghiile sunt scurte și curate, ca să nu zgâriem.' }, s: { obiecte: cu(INAINTE, 'unghii', { lumina: true }) } },

  // În timpul orei
  { cap: 2, c: 'B', poza: 'arata', t: 'Când alergăm, transpirăm. Corpul pierde apă. În pauze bem apă.', s: { obiecte: APA } },
  { c: 'B', poza: 'arata', t: 'Bem din sticla noastră. Nu împărțim sticla cu alții. Așa nu dăm microbi mai departe.', s: { obiecte: cu(APA, 'sticla', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Bem cu înghițituri mici, nu dintr-odată.', s: { obiecte: cu(APA, 'apa', { lumina: true }) } },
  { c: 'B', q: { text: 'Din ce sticlă bei apă la fotbal?', var: ['din sticla mea', 'din sticla colegului', 'din găleata cu mingi'], corect: 'din sticla mea', bine: 'Bravo! Fiecare bea din sticla lui.', rau: 'Bem doar din sticla noastră, ca să nu dăm microbi mai departe.' }, s: { obiecte: cu(APA, 'sticla', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Nu ne ștergem la ochi cu mâinile murdare. Dacă ne simțim rău, anunțăm profesorul.' },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mă doare burtica în timpul jocului?' },
  { c: 'B', poza: 'arata', t: 'Te oprești și îi spui profesorului. El te ajută.' },

  // După oră
  { cap: 3, c: 'B', poza: 'arata', t: 'După oră, ne spălăm pe mâini și pe față cu apă și săpun.', s: { obiecte: cu(DUPA, 'sapun', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Schimbăm tricoul transpirat cu unul uscat. Așa nu răcim.', s: { obiecte: cu(DUPA, 'tricou', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Hainele de sport le punem în pungă. Acasă, la spălat.', s: { obiecte: cu(DUPA, 'punga', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce facem cu tricoul transpirat după oră?', var: ['îl schimbăm cu unul uscat', 'îl ținem pe noi toată ziua', 'îl udăm cu apă'], corect: 'îl schimbăm cu unul uscat', bine: 'Corect! Cu tricoul uscat nu răcim.', rau: 'După oră schimbăm tricoul transpirat cu unul uscat.' }, s: { obiecte: cu(DUPA, 'tricou', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Sunt curat și gata pentru ora următoare!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: curat înainte, în timpul și după ora de fotbal!', s: { obiecte: [], card: { titlu: '⭐ Igiena la fotbal', randuri: ['Înainte: unghii scurte, părul prins, toaleta', 'În timpul orei: apă din sticla mea', 'Mă simt rău? Anunț profesorul', 'După: mâini și față spălate', 'Tricou uscat, hainele la spălat'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Înainte: unghii scurte, părul prins, toaleta. În timpul orei: bem apă din sticla noastră. După: ne spălăm și schimbăm tricoul.' });
  return [
    e('💅 Unghiile la fotbal sunt...', 'scurte', ['lungi', 'ascuțite']),
    e('🎀 Părul lung îl...', 'prindem', ['lăsăm în ochi', 'udăm']),
    e('🧴 Apa o bem din sticla...', 'mea', ['colegului', 'găsită pe jos']),
    e('🧼 După oră ne spălăm pe mâini și pe...', 'față', ['minge', 'pantofi']),
    e('👕 Tricoul transpirat îl schimbăm cu unul...', 'uscat', ['ud', 'rupt']),
    e('Dacă mă simt rău, anunț...', 'profesorul', ['mingea', 'poarta']),
  ];
}
