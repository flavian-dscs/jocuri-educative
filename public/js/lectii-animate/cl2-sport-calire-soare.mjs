// Educație fizică, clasa a II-a: Călirea corpului cu aer, apă și soare; regulile călirii (treptat, zilnic, fără febră);
// protecția față de soare: pălărie, cremă cu protecție, apă, umbră la prânz, regula umbrei. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-calire-soare', titlu: 'Călirea corpului și protecția față de soare', icon: '☀️', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['2-educatie-fizica-calirea-protectia-solara'] };
export const CAPITOLE = ['Pornim', 'Aer, apă, soare', 'Regulile călirii', 'Scuturile de soare', 'Regula'];

const PRIETENI = rand([['aer', '🌬️', 'aerul'], ['apa', '💧', 'apa'], ['soare', '☀️', 'soarele']], 170, { m: 100 });
const REGULI = coloanaCuv([['r1', 'Treptat, puțin câte puțin'], ['r2', 'În fiecare zi'], ['r3', 'Doar fără febră sau răceală']], 110, { m: 26 }, 80);
const SCUTURI = rand([['palarie', '👒', 'pălărie'], ['crema', '🧴', 'cremă cu protecție'], ['apa', '💧', 'apă de băut'], ['umbra', '🌳', 'umbră la prânz']], 170, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut am aflat că aerul și apa ne călesc. Azi îl cunoaștem pe al treilea prieten al călirii, soarele, și aflăm cum ne ferim de el când e prea puternic.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Corpul se călește cu ajutorul a trei prieteni: aerul, apa și soarele. Un corp călit răcește mai rar.', s: { obiecte: PRIETENI } },
  { c: 'B', poza: 'arata', t: 'Cu aerul: ne jucăm afară în fiecare zi și dormim în camera aerisită. Cu apa: ne spălăm dimineața cu apă răcoroasă, apoi ne frecăm bine cu prosopul.', s: { obiecte: cu(PRIETENI, ['aer', 'apa'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu soarele: puțin soare dimineața ne face bine. Lumina lui ne dă voie bună și ajută corpul să facă vitamina D, de care oasele au nevoie.', s: { obiecte: cu(PRIETENI, 'soare', { lumina: true }) } },
  { c: 'B', q: { text: 'Care sunt cei trei prieteni ai călirii?', var: ['aerul, apa, soarele', 'dulciurile și sucul', 'tableta și televizorul'], corect: 'aerul, apa, soarele', bine: 'Corect! Aerul, apa și soarele ne călesc.', rau: 'Prietenii călirii sunt aerul, apa și soarele.' }, s: { obiecte: PRIETENI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Călirea are trei reguli. O facem treptat, puțin câte puțin. O facem în fiecare zi, nu doar o dată. Și o facem doar când nu avem febră sau răceală.', s: { obiecte: REGULI } },
  { c: 'C', poza: 'gandeste', t: 'Deci dacă am răcit, fac o pauză?' },
  { c: 'B', poza: 'bucuros', t: 'Da. Întâi te vindeci, apoi reiei călirea, din nou ușor, puțin câte puțin.', s: { obiecte: cu(REGULI, 'r3', { lumina: true }) } },
  { c: 'B', q: { text: 'Când facem o pauză de la călire?', var: ['când avem febră', 'când e soare', 'duminica'], corect: 'când avem febră', bine: 'Bravo! Întâi ne vindecăm, apoi reluăm ușor.', rau: 'Când avem febră sau răceală facem pauză. Ne vindecăm, apoi reluăm ușor.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Vara, la prânz, soarele e prea puternic. Poate arde pielea, care se face roșie ca o roșie, și ne poate face să ne doară capul.', s: { obiecte: [{ k: 'soare', e: '☀️', x: 312, y: 160, m: 140, lumina: true }] } },
  { c: 'B', poza: 'arata', t: 'Avem patru scuturi: pălăria, crema cu protecție solară, apa de băut și umbra, la prânz.', s: { obiecte: SCUTURI } },
  { c: 'B', q: { text: 'Ce purtăm pe cap, vara, la soare?', var: ['pălărie', 'căciulă de lână', 'nimic'], corect: 'pălărie', bine: 'Corect! Pălăria sau șapca ne apără capul.', rau: 'Vara, la soare, purtăm pălărie sau șapcă.' } },
  { c: 'B', poza: 'arata', t: 'Crema o punem înainte să ieșim, cu ajutorul unui adult. O mai punem și după ce ne bălăcim, pentru că apa o spală.', s: { obiecte: cu(SCUTURI, 'crema', { lumina: true }) } },
  { c: 'B', q: { text: 'Când punem crema cu protecție solară?', var: ['înainte să ieșim', 'după ce ne ardem', 'niciodată'], corect: 'înainte să ieșim', bine: 'Bravo! Și o mai punem după bălăceală.', rau: 'Crema o punem înainte să ieșim la soare și din nou după ce ne bălăcim.' } },
  { c: 'B', poza: 'arata', t: 'Un truc: privește-ți umbra. Dacă umbra e mai scurtă decât tine, soarele e foarte puternic. E timpul să mergi la umbră!', s: { obiecte: [{ k: 'om', e: '🧍', l: 'eu', x: 230, y: 150, m: 120 }, { k: 'umbra2', w: 'umbra mea', box: true, bg: '#94a3b8', m: 22, x: 400, y: 200 }], creta: ['Umbra mai scurtă decât mine: merg la umbră!'], cretaY: 320 } },
  { c: 'C', poza: 'bucuros', t: 'Și nu mă uit niciodată direct la soare, ca să nu îmi fac rău la ochi!' },
  { c: 'B', q: { text: 'Umbra ta e mai scurtă decât tine. Ce faci?', var: ['merg la umbră', 'alerg la soare', 'mă culc la soare'], corect: 'merg la umbră', bine: 'Corect! Soarele e prea puternic acum.', rau: 'Umbra scurtă arată că soarele e foarte puternic. Mergem la umbră.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ne călim treptat, cu aer, apă și soare, iar vara ne apărăm cu pălărie, cremă, apă și umbră la prânz.', s: { creta: [], obiecte: [], card: { titlu: '⭐ Călirea și soarele', randuri: ['Călirea: treptat, zilnic, fără febră', 'Vara: pălărie, cremă, apă', 'La prânz stau la umbră'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ne călim cu aer, apă și soare, treptat și zilnic, doar fără febră. Vara purtăm pălărie, punem cremă cu protecție, bem apă și stăm la umbră la prânz.' });
  return [
    e('Al treilea prieten al călirii, după aer și apă, este...', null, 'soarele', ['zahărul', 'vântul rece']),
    e('Călirea o facem...', null, 'treptat, zilnic', ['o dată pe an', 'dintr-odată']),
    e('🧴 Crema cu protecție solară o punem...', 'Când punem crema cu protecție solară?', 'înainte să ieșim', ['seara, în pat', 'după ce ne ardem']),
    e('☀️ Vara, la prânz, ne jucăm...', 'Vara, la prânz, unde ne jucăm?', 'la umbră', ['în plin soare', 'pe asfalt']),
    e('Soarele de dimineață ajută corpul să facă...', null, 'vitamina D', ['zahăr', 'febră']),
    e('Umbra mai scurtă decât noi arată că soarele e...', null, 'foarte puternic', ['slab', 'apus']),
  ];
}
