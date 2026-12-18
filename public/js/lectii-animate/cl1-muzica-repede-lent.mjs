// Muzică și mișcare, clasa I: Repede sau lent? Tempoul muzicii; același cântec în tempo diferit; ne mișcăm după tempo. Profesor: Noti.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-muzica-repede-lent', titlu: 'Repede sau lent? Tempoul', icon: '🐇', clasa: 1, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['1-muzica-repede-lent'] };
export const CAPITOLE = ['Pornim', 'Repede și lent', 'Același cântec', 'Ne mișcăm', 'Regula'];

const VERS = { k: 'vers', w: 'Melc, melc, codobelc', box: true, m: 30, x: 312, y: 300 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Unele cântece aleargă, altele merg agale. Cât de repede merge muzica se numește tempo.', s: { obiecte: [{ k: 'tempo', w: 'TEMPO', box: true, bg: '#fde68a', m: 44, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Tempo? Ce cuvânt ciudat!' },
  { c: 'B', poza: 'bucuros', t: 'E un cuvânt pe care îl folosesc muzicienii din toată lumea. Înseamnă viteza muzicii.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Iepurașul aleargă repede, ca o muzică săltăreață. Melcul merge lent, ca un cântec de leagăn.', s: { obiecte: rand([['iepure', '🐇', 'repede'], ['melc', '🐌', 'lent']], 160, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Muzica repede ne cheamă la joacă și la dans. Muzica lentă ne liniștește și ne face să visăm.' },
  { c: 'B', q: { text: 'Cântecul de leagăn are un tempo...', var: ['lent', 'repede'], corect: 'lent', bine: 'Corect! Lent, ca să adoarmă bebelușul.', rau: 'Cântecul de leagăn are un tempo lent.' } },
  { c: 'B', q: { text: 'Ce animal se potrivește cu o muzică repede?', var: ['iepurașul', 'melcul', 'țestoasa'], corect: 'iepurașul', bine: 'Bravo! Iepurașul e iute ca muzica repede.', rau: 'Iepurașul aleargă repede, ca muzica repede.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Același cântec poate fi cântat repede sau lent. Cântăm Melc, melc, codobelc! Întâi rar, ca un melc care abia se mișcă.', s: { obiecte: [{ k: 'melc', e: '🐌', x: 312, y: 140, m: 120 }, VERS] } },
  { c: 'B', poza: 'arata', t: 'Acum repede, ca un iepuraș grăbit! Cuvintele sunt aceleași, dar cântecul pare altul.', s: { obiecte: [{ k: 'iepure', e: '🐇', x: 312, y: 140, m: 120 }, VERS] } },
  { c: 'C', poza: 'bucuros', t: 'Repede e amuzant, dar rar se înțeleg mai bine cuvintele!' },
  { c: 'B', poza: 'arata', t: 'Așa e! Și atenție: repede nu înseamnă tare, iar lent nu înseamnă încet. Tempoul e viteza, nu puterea sunetului.' },
  { c: 'B', q: { text: 'Ce ne arată tempoul?', var: ['viteza muzicii', 'cât de tare e', 'cine cântă'], corect: 'viteza muzicii', bine: 'Corect! Tempoul e viteza muzicii.', rau: 'Tempoul ne arată cât de repede sau de lent merge muzica.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum ne mișcăm după tempo! Pe muzica repede facem pași mărunți și grăbiți. Pe muzica lentă facem pași mari și rari, ca un urs. Când muzica se oprește, statuia!', s: { obiecte: rand([['iepure', '🐇', 'pași mărunți'], ['urs', '🐻', 'pași rari'], ['statuie', '🗿', 'stop']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Muzica e foarte lentă. Cum mergem?', var: ['cu pași rari', 'alergând', 'sărind repede'], corect: 'cu pași rari', bine: 'Bravo! Pașii noștri merg odată cu muzica.', rau: 'Pe muzica lentă mergem cu pași mari și rari.' } },
  { c: 'B', q: { text: 'Muzica se oprește brusc. Ce facem?', var: ['înghețăm', 'alergăm mai tare', 'strigăm'], corect: 'înghețăm', bine: 'Corect! Ca niște statui.', rau: 'Când muzica se oprește, înghețăm ca statuile.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: tempoul e viteza muzicii. Ascultăm dacă e repede sau lentă și ne mișcăm la fel.', s: { obiecte: [], card: { titlu: '⭐ Tempoul', randuri: ['Tempoul = viteza muzicii', 'Repede: ca iepurașul', 'Lent: ca melcul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Tempoul e viteza muzicii: repede ca iepurașul sau lent ca melcul. Nu e același lucru cu tare sau încet.' });
  return [
    e('🐌 Melcul se potrivește cu o muzică...', 'Melcul se potrivește cu o muzică repede sau lentă?', 'lentă', ['repede']),
    e('Viteza muzicii se numește...', null, 'tempo', ['nuanță', 'solist']),
    e('Un cântec de joacă, săltăreț, are de obicei un tempo...', null, 'repede', ['lent']),
    e('O muzică repede este neapărat și tare?', null, 'nu', ['da']),
    e('Pe o muzică repede facem pași...', null, 'mărunți și grăbiți', ['mari și rari', 'înapoi']),
    e('Același cântec îl putem cânta...', null, 'și repede, și lent', ['doar repede', 'doar lent']),
  ];
}
