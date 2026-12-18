// Comunicare în limba română, clasa a II-a: Cartea, ziarul sau revista clasei – numele revistei, rubricile,
// cine scrie (fiecare copil la o rubrică, în echipe), cum o facem împreună: scriem, corectăm, ilustrăm, adunăm
// paginile, facem cuprinsul și coperta. Fără date personale. Profesor: Bipo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-revista-clasei', titlu: 'Revista clasei', icon: '📰', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-revista-clasei'] };
export const CAPITOLE = ['Pornim', 'Rubricile', 'Cine scrie', 'Cum o facem', 'Regula'];

// coperta revistei, cu numele ei
const COPERTA = [
  { k: 'cop', e: '📰', x: 312, y: 170, m: 150 },
  { k: 'nume', w: 'Ghiozdanul vesel', box: true, bg: '#fde68a', m: 34, x: 312, y: 310 },
];
// cuprinsul revistei: rubricile, fiecare cu pagina ei
const RUBRICI = [['r0', 'Știri din clasă ........ pag. 2'], ['r1', 'Poezia lunii ........ pag. 3'], ['r2', 'Desenele noastre ........ pag. 4'], ['r3', 'Ghicitori ........ pag. 5'], ['r4', 'Sfaturi de la colegi ........ pag. 6']];
const rubrici = (lumina = []) => [
  { k: 'cup', w: 'CUPRINS', box: true, bg: '#fde68a', m: 26, x: 312, y: 45 },
  ...coloanaCuv(RUBRICI, 110, { m: 22, bg: '#e0f2fe' }, 62).map((o, i) => ({ ...o, lumina: lumina.includes(i) })),
];
// pașii lucrului împreună
const PASI_LUCRU = [['l0', 'Alegem numele revistei'], ['l1', 'Împărțim rubricile'], ['l2', 'Scriem și desenăm'], ['l3', 'Corectăm și recitim'], ['l4', 'Adunăm paginile, cuprinsul, coperta']];
const lucru = (lumina = []) => coloanaCuv(PASI_LUCRU, 60, { m: 22, bg: '#bbf7d0' }, 70).map((o, i) => ({ ...o, lumina: lumina.includes(i) }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi facem ceva împreună cu toată clasa: o revistă! O scriem noi, o desenăm noi și o citesc părinții și colegii.', s: { obiecte: COPERTA } },
  { c: 'C', poza: 'bucuros', t: 'O revistă adevărată, ca la chioșc? Ce scriem în ea?' },
  { c: 'B', poza: 'bucuros', t: 'Întâi îi alegem un nume. Noi am votat: Ghiozdanul vesel. Numele stă mare pe copertă.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'O revistă are mai multe rubrici. O rubrică este o parte a revistei care se ocupă de un singur lucru. Uite-le în cuprins.', s: { obiecte: rubrici() } },
  { c: 'B', poza: 'arata', t: 'La știri din clasă scriem ce s-a întâmplat la noi. La poezia lunii punem o poezie scrisă de un coleg. Iar la ghicitori, ghicitori, cu răspunsul ascuns pe ultima pagină.', s: { obiecte: rubrici([0, 1, 3]) } },
  { c: 'B', q: { text: 'Albă, rece, din cer cade, pune haine noi pe case. În ce rubrică o punem?', rostit: 'Albă, rece, din cer cade, pune haine noi pe case. În ce rubrică punem această ghicitoare?', var: ['Ghicitori', 'Știri din clasă', 'Desenele noastre'], corect: 'Ghicitori', bine: 'Bravo! E o ghicitoare, iar răspunsul este zăpada.', rau: 'Este o ghicitoare, deci o punem la rubrica Ghicitori. Răspunsul e zăpada.' }, s: { obiecte: rubrici([3]) } },
  { c: 'B', q: { text: 'Clasa a câștigat concursul de șah. Unde scriem?', rostit: null, var: ['Știri din clasă', 'Poezia lunii', 'Ghicitori'], corect: 'Știri din clasă', bine: 'Corect! E o veste despre clasa noastră.', rau: 'Ce s-a întâmplat în clasă scriem la Știri din clasă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cine scrie revista? Toți copiii! Ne împărțim în echipe, iar fiecare echipă are rubrica ei. Doamna învățătoare ne ajută și ne sfătuiește.', s: { obiecte: rand([['e1', '✍️', 'scriitorii'], ['e2', '🎨', 'desenatorii'], ['e3', '🔍', 'corectorii']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Unii scriu texte, alții fac desene, alții recitesc și caută greșeli. Fiecare text are sub el numele autorului, ca să știm cine l-a scris.' },
  { c: 'C', poza: 'gandeste', t: 'Pot să scriu ceva despre cățelul vecinilor? Cu adresa lor, ca să știe toți unde stă?' },
  { c: 'B', poza: 'arata', t: 'Despre cățel, da! Dar adresa, numărul de telefon sau alte date ale cuiva nu le punem niciodată în revistă. Sunt doar ale lor.' },
  { c: 'B', q: { text: 'Ce nu scriem niciodată în revista clasei?', rostit: null, var: ['adresa cuiva', 'o poezie', 'o ghicitoare'], corect: 'adresa cuiva', bine: 'Bravo! Adresele și telefoanele oamenilor rămân private.', rau: 'Nu scriem adresa sau telefonul nimănui. Acestea sunt date private.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cum facem revista împreună? Pas cu pas: alegem numele, împărțim rubricile, scriem și desenăm.', s: { obiecte: lucru([0, 1, 2]) } },
  { c: 'B', poza: 'arata', t: 'Apoi corectăm: recitim fiecare text și reparăm greșelile. La sfârșit adunăm paginile, scriem cuprinsul și facem coperta.', s: { obiecte: lucru([3, 4]) } },
  { c: 'B', q: { text: 'Ce facem înainte să adunăm paginile?', rostit: null, var: ['corectăm textele', 'aruncăm desenele', 'nimic'], corect: 'corectăm textele', bine: 'Perfect! Recitim și corectăm, ca revista să fie fără greșeli.', rau: 'Înainte să adunăm paginile, recitim și corectăm textele.' } },
  { c: 'B', poza: 'bucuros', t: 'La fel facem și cartea clasei, în care fiecare copil scrie o pagină despre aceeași temă, sau ziarul de perete, lipit pe un panou mare.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum facem revista clasei.', s: { obiecte: [], card: { titlu: '⭐ Revista clasei', randuri: ['Are un nume, o copertă și un cuprins.', 'Rubricile: știri, poezii, desene, ghicitori.', 'Toți scriem, desenăm și corectăm, împreună.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Revista are nume, copertă, cuprins și rubrici. O facem toți împreună.' });
  return [
    e('Cum se numește o parte a revistei, despre un singur lucru?', null, 'rubrică', ['copertă', 'semnătură']),
    e('Unde aflăm la ce pagină e fiecare rubrică?', null, 'în cuprins', ['pe ultima pagină', 'în titlu']),
    e('Cine scrie revista clasei?', null, 'toți copiii', ['un singur copil', 'nimeni']),
    e('Ce scriem sub fiecare text?', null, 'numele autorului', ['adresa', 'telefonul']),
    e('O poezie scrisă de un coleg merge la rubrica…', 'O poezie scrisă de un coleg merge la ce rubrică?', 'Poezia lunii', ['Ghicitori', 'Știri din clasă']),
    e('Ce stă mare pe coperta revistei?', null, 'numele revistei', ['cuprinsul', 'greșelile']),
  ];
}
