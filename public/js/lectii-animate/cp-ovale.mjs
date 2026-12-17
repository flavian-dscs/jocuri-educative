// Comunicare în limba română, clasa pregătitoare: Elemente grafice – semiovale (deschise la dreapta, ca c,
// și la stânga), ovale (scrise invers acelor de ceasornic, ca o) și nodulețe. Profesor: Bipo.
import { FINAL } from './comun.mjs';
import * as G from './grafice.mjs';

export const LECTIE = { id: 'cp-ovale', titlu: 'Elemente grafice: semiovale, ovale, nodulețe', icon: '⭕', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-semiovale-ovale-nodulete'] };
export const CAPITOLE = ['Pornim', 'Semiovalele', 'Ovalele', 'Nodulețele', 'Încearcă tu', 'Regula'];

const scris = (k, trasee, eticheta, y = 170, alt = {}) => [G.pe(k, G.desen(trasee, { liniatura: true, ...alt }), 312, y, 420, eticheta)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi desenăm semne rotunde, ca un ou: ovale, jumătăți de oval și nodulețe.' },
  { c: 'C', poza: 'bucuros', t: 'Îmi plac semnele rotunde!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Semiovalul este o jumătate de oval. Cel deschis spre dreapta seamănă cu litera c. Pornim de sus, ne rotunjim spre stânga și coborâm.', s: { obiecte: scris('ss', G.semiovaleStanga(), 'semiovale deschise la dreapta') } },
  { c: 'B', poza: 'arata', t: 'Semiovalul deschis spre stânga se rotunjește în partea cealaltă, ca o lună în creștere.', s: { obiecte: scris('sd', G.semiovaleDreapta(), 'semiovale deschise la stânga') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ovalul este rotund și puțin lunguieț, ca un ou. Pornim de sus, ne rotunjim spre stânga, coborâm, urcăm prin dreapta și ne întoarcem de unde am plecat.', s: { obiecte: scris('ov', G.ovale(), 'ovale') } },
  { c: 'B', poza: 'arata', t: 'Ovalul se închide: capătul se întâlnește cu începutul. Îl găsim în litera o și în litera a de mână.', s: { obiecte: scris('ov', G.ovale(), 'ovale') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Nodulețul este un mic ochi, ca un nod la șiret, sus, după oval. Îl găsim în literele o, v și b de mână.', s: { obiecte: scris('no', G.nodulete(), 'nodulețe', 170, { durata: 3.4 }) } },
  { c: 'C', poza: 'gandeste', t: 'Ca un nod mic la ața pentru zmeu?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Un nod mic, sus, care leagă semnele între ele.' },
  { cap: 4, c: 'B', q: { text: 'Ce semne vezi pe tablă?', rostit: 'Ce semne vezi pe tablă?', var: ['ovale', 'linii frânte', 'bastonașe'], corect: 'ovale', bine: 'Bravo! Sunt ovale, rotunde ca un ou.', rau: 'Sunt ovale: rotunde și închise, ca un ou.' }, s: { obiecte: scris('ov', G.ovale(), null) } },
  { c: 'B', q: { text: 'Semiovalul este…', rostit: 'Semiovalul este…', var: ['o jumătate de oval', 'un oval dublu', 'o linie dreaptă'], corect: 'o jumătate de oval', bine: 'Corect! Semi înseamnă jumătate.', rau: 'Semiovalul este o jumătate de oval.' }, s: { obiecte: scris('ss', G.semiovaleStanga(), null) } },
  { c: 'B', q: { text: 'Ce literă seamănă cu semiovalul deschis la dreapta?', rostit: 'Ce literă seamănă cu semiovalul deschis la dreapta?', var: ['c', 'l', 'i'], corect: 'c', bine: 'Perfect! Seamănă cu litera c.', rau: 'Semiovalul deschis la dreapta seamănă cu litera c.' }, s: { obiecte: scris('ss', G.semiovaleStanga(), null, 170, { anim: false }) } },
  { c: 'B', poza: 'arata', t: 'Acum ia o foaie și desenează: un rând de semiovale, un rând de ovale și un rând de nodulețe. Rotund și rar!', s: { obiecte: [G.pe('t1', G.desen(G.semiovaleStanga(), { liniatura: true }), 312, 90, 260), G.pe('t2', G.desen(G.ovale(), { liniatura: true }), 312, 200, 260), G.pe('t3', G.desen(G.nodulete(), { liniatura: true, durata: 3 }), 312, 310, 260)] } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: semiovalul e o jumătate de oval. Ovalul e rotund și închis, ca un ou. Nodulețul e un ochi mic, sus, ca un nod.', s: { obiecte: [], card: { titlu: '⭐ Semne rotunde', randuri: ['Semiovalul: jumătate de oval (c)', 'Ovalul: rotund și închis (o, a)', 'Nodulețul: un nod mic, sus (o, v, b)'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Gândește-te la un ou și la jumătatea lui.' });
  return [
    e('Ovalul seamănă cu…', 'Ovalul seamănă cu…', 'un ou', ['o scară', 'un băț']),
    e('Ce înseamnă „semi” în semioval?', 'Ce înseamnă semi, în cuvântul semioval?', 'jumătate', ['dublu', 'mic']),
    e('În ce literă găsim ovalul?', 'În ce literă de mână găsim ovalul?', 'o', ['l', 't']),
    e('Nodulețul seamănă cu…', 'Nodulețul seamănă cu…', 'un nod mic', ['o linie lungă', 'un punct']),
    e('Ovalul este…', 'Ovalul este un semn…', 'închis', ['deschis', 'drept']),
    e('Litera c seamănă cu…', 'Litera c seamănă cu…', 'un semioval', ['un bastonaș', 'o zală']),
  ];
}
