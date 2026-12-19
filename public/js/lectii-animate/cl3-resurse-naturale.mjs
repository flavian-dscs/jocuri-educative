// Științe ale naturii, clasa a III-a: Resursele naturale – ce ne dă natura (apă, aer, sol, lemn, roci și sare, metale, cărbune, petrol, gaze, soare, vânt), resurse care se refac și resurse care se termină, folosirea lor responsabilă (economisim, refolosim, reciclăm, plantăm). Profesor: Labo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-resurse-naturale', titlu: 'Resursele naturale și cum le folosim', icon: '🌲', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-resurse-naturale'] };
export const CAPITOLE = ['Pornim', 'Ce ne dă natura', 'Se refac sau se termină', 'Le folosim cu grijă', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const RESURSE = [
  ...rand([['r1', '🌲', 'lemnul'], ['r2', '🧂', 'sarea'], ['r3', '⛏️', 'metalele'], ['r4', '🪨', 'cărbunele']], 110, { m: 70 }),
  ...rand([['r5', '🛢️', 'petrolul'], ['r6', '🔥', 'gazele'], ['r7', '☀️', 'soarele'], ['r8', '🌬️', 'vântul']], 270, { m: 70 }),
];
const DOUA = [
  et('d0', 'SE REFAC', 170, 50, '#bbf7d0', 26), et('d9', 'SE POT TERMINA', 454, 50, '#fecdd3', 26),
  ...coloanaCuv([['d1', 'soarele'], ['d2', 'vântul'], ['d3', 'apa curgătoare'], ['d4', 'lemnul, dacă plantăm']], 120, { m: 22, bg: '#dcfce7' }, 66, 170),
  ...coloanaCuv([['d5', 'cărbunele'], ['d6', 'petrolul'], ['d7', 'gazele naturale'], ['d8', 'metalele din roci']], 120, { m: 22, bg: '#ffe4e6' }, 66, 454),
];
const GRIJA = coloanaCuv([['g1', '🚿 închid robinetul'], ['g2', '💡 sting lumina'], ['g3', '♻️ reciclez hârtia, plasticul, sticla'], ['g4', '🔁 refolosesc caiete, pungi, haine'], ['g5', '🌳 plantez copaci']], 60, { m: 22, bg: '#bbf7d0' }, 68);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Uită-te la banca ta, la caiet și la lumina din clasă. Toate vin, de fapt, din natură. Azi vorbim despre resursele naturale.' },
  { c: 'C', poza: 'gandeste', t: 'Resurse naturale? Ce înseamnă asta?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Resursele naturale sunt bogățiile pe care le luăm din natură și le folosim. Apa, aerul și solul sunt resurse. La fel lemnul din păduri, sarea, metalele, cărbunele, petrolul, gazele, dar și lumina soarelui și vântul.', s: { obiecte: RESURSE } },
  { c: 'B', poza: 'arata', t: 'Din lemn facem mobilă și hârtie. Din roci scoatem metale, ca fierul și cuprul, din care se fac unelte și fire electrice. Sarea o scoatem din saline, iar România are saline vechi și mari, ca cele de la Praid și Slănic.', s: { obiecte: rand([['l1', '🪑', 'mobilă'], ['l2', '📄', 'hârtie'], ['l3', '🔌', 'fire de cupru'], ['l4', '🧂', 'sare']], 150, { m: 72 }) } },
  { c: 'B', poza: 'arata', t: 'Cărbunele, petrolul și gazele naturale le ardem ca să avem căldură și curent electric. Din petrol se fac benzina și materialele plastice. Gazele ard în aragazul din bucătărie.', s: { obiecte: rand([['e1', '🪨', 'cărbunele'], ['e2', '⛽', 'benzina'], ['e3', '🔥', 'aragazul']], 150, { m: 84 }) } },
  { c: 'B', q: { text: 'Din ce resursă naturală se face hârtia?', var: ['din lemn', 'din sare', 'din petrol'], corect: 'din lemn', bine: 'Bravo! Hârtia se face din lemnul copacilor.', rau: 'Hârtia se face din lemn. De aceea, când reciclăm hârtia, salvăm copaci.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Unele resurse se refac. Soarele strălucește în fiecare zi, vântul bate mereu, râurile curg. Lemnul crește la loc, dacă plantăm copaci noi. Altele se pot termina: cărbunele, petrolul și gazele s-au format sub pământ în milioane de ani.', s: { obiecte: DOUA } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă le folosim pe toate, nu mai rămâne nimic pentru copiii de peste o sută de ani?' },
  { c: 'B', poza: 'arata', t: 'Exact asta trebuie să evităm. De aceea oamenii folosesc tot mai mult resursele care se refac. Panourile solare fac curent din lumina soarelui, iar turbinele eoliene, din vânt.', s: { obiecte: rand([['v1', '☀️', 'panouri solare'], ['v2', '🌬️', 'turbine eoliene'], ['v3', '💧', 'hidrocentrale']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Care resursă se poate termina?', var: ['petrolul', 'lumina soarelui', 'vântul'], corect: 'petrolul', bine: 'Corect! Petrolul s-a format în milioane de ani și nu se reface repede.', rau: 'Soarele și vântul nu se termină. Petrolul se poate termina.' }, s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Ce trebuie să facem ca lemnul să fie o resursă care se reface?', var: ['să plantăm copaci', 'să tăiem mai mult', 'să ardem frunzele'], corect: 'să plantăm copaci', bine: 'Bravo! Pentru fiecare copac tăiat, trebuie plantați alții noi.', rau: 'Pădurea se reface doar dacă plantăm copaci noi în locul celor tăiați.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și noi, copiii, putem avea grijă de resurse în fiecare zi. Închidem robinetul când ne spălăm pe dinți. Stingem lumina când ieșim din cameră. Reciclăm și refolosim.', s: { obiecte: GRIJA } },
  { c: 'B', poza: 'arata', t: 'Când reciclăm, din lucrurile vechi se fac lucruri noi. Din hârtie veche se face hârtie nouă, iar din sticle vechi, sticle noi. Așa luăm mai puțin din natură.', s: { obiecte: cu(GRIJA, ['g3', 'g4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce facem ca să economisim apa?', var: ['închidem robinetul', 'lăsăm apa să curgă', 'spălăm mașina zilnic'], corect: 'închidem robinetul', bine: 'Perfect! Când ne spălăm pe dinți, închidem robinetul.', rau: 'Apa care curge degeaba se pierde. Închidem robinetul când nu o folosim.' }, s: { obiecte: GRIJA } },
  { c: 'C', poza: 'bucuros', t: 'De azi sting lumina în camera goală și folosesc caietul până la ultima pagină!' },
  { c: 'B', q: { text: 'Ana scrie doar pe o față a foii, apoi o aruncă. Ce o sfătuiești?', rostit: 'Ana scrie doar pe o față a foii, apoi o aruncă. Ce o sfătuiești?', var: ['să folosească ambele fețe', 'să ia foi noi', 'să ardă foile'], corect: 'să folosească ambele fețe', bine: 'Bravo! Așa folosește jumătate din hârtie și salvează copaci.', rau: 'Foaia are două fețe. Scriind pe amândouă, Ana risipește mai puțină hârtie.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: natura ne dă tot ce avem, iar noi îi folosim bogățiile cu grijă, ca să rămână și pentru cei de după noi.', s: { obiecte: [], card: { titlu: '⭐ Resursele naturale', randuri: ['Bogății din natură: apă, sol, lemn, sare, metale, cărbune, petrol.', 'Se refac: soarele, vântul, apa, lemnul. Se pot termina: cărbunele, petrolul, gazele.', 'Le folosim cu grijă: economisim, refolosim, reciclăm, plantăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Resursele naturale sunt bogățiile naturii. Unele se refac, altele se pot termina, așa că le folosim cu grijă.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care este o resursă naturală?', 'lemnul', ['caietul', 'telefonul'], 'Caietul și telefonul sunt făcute de om, din resurse naturale.'),
    e('Care resursă se reface?', 'vântul', ['cărbunele', 'gazele naturale']),
    e('Ce fac panourile solare?', 'curent din lumină', ['apă din aer', 'sare din mare'], 'Panourile solare fac curent electric din lumina soarelui.'),
    e('Din ce se scoate sarea?', 'din saline', ['din păduri', 'din vânt'], 'Sarea se scoate din saline, ca la Praid și Slănic.'),
    e('Cum economisim curentul?', 'stingem lumina', ['lăsăm becul aprins', 'deschidem frigiderul des'], 'Stingem lumina când ieșim din cameră.'),
    e('Ce înseamnă să reciclăm?', 'din vechi facem nou', ['aruncăm la gunoi', 'ardem tot'], 'Când reciclăm, din lucrurile vechi se fac lucruri noi.'),
  ];
}
