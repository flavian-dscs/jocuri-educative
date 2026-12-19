// Arte vizuale și abilități practice, clasa a III-a: trei feluri de modelaj: în volum (privit din toate părțile,
// Brâncuși), în plan sau relief (placa întinsă între rigle, barbotina) și din linii (suluri subțiri, sârmă moale). Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-modelaj', titlu: 'Modelaj: în volum, în relief și din linii', icon: '🏺', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-modelaj-volum-plan'] };
export const CAPITOLE = ['Pornim', 'Volumul', 'Relieful', 'Linia', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Până acum am modelat figurine din plastilină, lut și cocă. Azi descoperim trei feluri de a modela: în volum, în plan, adică în relief, și din linii.' },
  { c: 'B', poza: 'arata', t: 'Pregătim locul: o planșetă, un șervet umed pentru lut și câteva bețișoare. Lutul pe care nu-l folosim îl păstrăm într-o pungă închisă, ca să nu se usuce.', s: { obiecte: rand([['lut', '🟫', 'lut'], ['betisor', '🥢', 'bețișoare'], ['punga', '🛍️', 'pungă închisă']], 150, { m: 90 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'O lucrare în volum are înălțime, lățime și adâncime. O putem privi din toate părțile, de jur împrejur, ca pe o statuie dintr-un parc.', s: { obiecte: [{ k: 'statuie', e: '🗿', l: 'în volum', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Sculptorul român Constantin Brâncuși a făcut lucrări în volum cu forme foarte simple: o pasăre subțire și lucioasă, un ou culcat, o coloană din piese care se repetă. Coloana fără sfârșit se află la Târgu Jiu.', s: { obiecte: coloanaCuv([['b1', 'Pasărea în văzduh'], ['b2', 'Începutul lumii'], ['b3', 'Coloana fără sfârșit']], 100, { bg: '#fde68a' }, 75) } },
  { c: 'B', q: { text: 'Cum privim o lucrare în volum?', var: ['din toate părțile', 'doar din față', 'doar de sus'], corect: 'din toate părțile', bine: 'Corect! Volumul are și adâncime, așa că îl privim de jur împrejur.', rau: 'O lucrare în volum o privim din toate părțile, de jur împrejur.' } },
  { c: 'B', poza: 'arata', t: 'Când modelăm în volum, începem cu formele mari: corpul, capul. Abia la sfârșit adăugăm detaliile mici: ochii, urechile, ghearele. Și rotim des lucrarea pe planșetă.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Relieful este modelajul în plan. Formele ies doar puțin dintr-o placă plată, ca desenul de pe o monedă sau ca florile sculptate pe o ușă veche. Relieful îl privim din față.', s: { obiecte: rand([['moneda', '🪙', 'monedă'], ['placa', '🟫', 'placă de lut']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Întâi facem placa. Așezăm lutul între două rigle la fel de groase și trecem sucitorul peste ele. Placa iese peste tot la fel de groasă.', s: { obiecte: coloanaCuv([['p1', '1. Întind placa între două rigle'], ['p2', '2. Desenez ușor conturul'], ['p3', '3. Lipesc formele ridicate'], ['p4', '4. Adaug texturi cu bețișorul']], 90) } },
  { c: 'B', poza: 'arata', t: 'Desenăm ușor conturul pe placă. Formele care ies în față le modelăm separat. Zgâriem puțin ambele fețe, punem un strop de barbotină, adică lut amestecat cu apă, și le lipim.' },
  { c: 'C', poza: 'gandeste', t: 'Și dacă vreau ca o parte să fie adâncită, nu ridicată?' },
  { c: 'B', poza: 'bucuros', t: 'Atunci scobim în placă, cu o linguriță sau cu un bețișor. Ridicăturile și adânciturile fac umbre, iar umbrele dau viață reliefului.' },
  { c: 'B', q: { text: 'De ce întindem lutul între două rigle?', var: ['placă la fel de groasă', 'ca să se rupă', 'ca să se lipească'], corect: 'placă la fel de groasă', bine: 'Bravo! Sucitorul alunecă pe rigle, iar placa iese peste tot la fel de groasă.', rau: 'Riglele țin sucitorul la aceeași înălțime, așa că placa iese la fel de groasă peste tot.' } },
  { c: 'B', q: { text: 'Cu ce lipim două bucăți de lut?', var: ['cu barbotină', 'cu apă rece', 'cu bandă adezivă'], corect: 'cu barbotină', bine: 'Corect! Zgâriem fețele, punem barbotină și apăsăm.', rau: 'Bucățile de lut se lipesc cu barbotină, după ce zgâriem puțin fețele.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Al treilea fel este modelajul din linii. Rulăm suluri lungi și subțiri, ca niște fire, și le așezăm pe un carton. Cu ele desenăm conturul unui pește sau al unei flori.', s: { obiecte: [{ k: 'peste', e: '🐟', l: 'contur din suluri', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Linia se poate ridica și în spațiu. Îndoim o sârmă moale, îmbrăcată în plastic, și facem din ea un omuleț care aleargă. Capetele sârmei le îndoim spre interior, ca să nu ne înțepe.' },
  { c: 'C', poza: 'bucuros', t: 'Am făcut din suluri o cană: le-am pus unul peste altul, în cerc, și le-am netezit pe dinăuntru!', s: { obiecte: [{ k: 'cana', e: '🏺', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Așa lucrau olarii de demult, înainte de roata olarului. Din linii ai ajuns la volum.' },
  { c: 'B', q: { text: 'Facem un pește din suluri subțiri, lipite pe carton. Ce fel de modelaj este?', var: ['din linii', 'în volum', 'frotaj'], corect: 'din linii', bine: 'Bravo! Sulurile subțiri sunt ca liniile unui desen.', rau: 'Sulurile subțiri, așezate pe carton, formează un modelaj din linii.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: volumul îl privim din toate părțile, relieful iese dintr-o placă și îl privim din față, iar cu suluri subțiri sau cu sârmă desenăm linii.', s: { obiecte: [], card: { titlu: '⭐ Trei feluri de modelaj', randuri: ['Volum: se vede din toate părțile', 'Relief: forme ridicate pe o placă plată', 'Linie: suluri subțiri sau sârmă moale', 'Lutul se lipește cu barbotină, pe fețe zgâriate'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Volumul se vede din toate părțile, relieful iese dintr-o placă, linia o facem din suluri subțiri sau sârmă. Lutul se lipește cu barbotină.' });
  return [
    e('O statuie pe care o ocolim de jur împrejur este o lucrare în...', null, 'volum', ['relief', 'frotaj']),
    e('🪙 Desenul ridicat de pe o monedă este un...', 'Ce este desenul ridicat de pe o monedă?', 'relief', ['volum', 'colaj']),
    e('Lutul amestecat cu apă, folosit ca lipici, se numește...', null, 'barbotină', ['plastilină', 'acuarelă']),
    e('Ca placa să iasă la fel de groasă, întindem lutul între două...', null, 'rigle', ['pensule', 'farfurii']),
    e('Coloana fără sfârșit a fost făcută de...', null, 'Constantin Brâncuși', ['Nicolae Grigorescu', 'Ion Creangă']),
    e('Capetele sârmei moi le îndoim spre interior, ca să...', null, 'nu ne înțepe', ['se rupă', 'strălucească']),
  ];
}
