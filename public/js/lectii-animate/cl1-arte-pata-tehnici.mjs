// Arte vizuale și abilități practice, clasa I: pata de culoare într-o compoziție: ștampilare (ritm),
// tamponare (fundalul), pulverizare cu periuța și sita, peste un șablon. Profesor: Penso.
import { FINAL, rand, randCuv, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-arte-pata-tehnici', titlu: 'Pata în compoziție: ștampilăm, tamponăm, pulverizăm', icon: '🧽', clasa: 1, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['1-arte-pata-tehnici-variate'] };
export const CAPITOLE = ['Pornim', 'Ștampilăm', 'Tamponăm', 'Pulverizăm', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Anul trecut am făcut pete cu pensula și cu degetul. Azi folosim petele ca să facem o compoziție întreagă.' },
  { c: 'C', poza: 'gandeste', t: 'Ce este o compoziție?' },
  { c: 'B', poza: 'arata', t: 'O compoziție este un tablou în care așezăm frumos pe foaie mai multe lucruri: fundalul, apoi copacii, casele, personajele. Fiecare are locul lui.', s: { obiecte: coloanaCuv([['c1', '1. Fundalul: cer, iarbă'], ['c2', '2. Obiectele: case, copaci'], ['c3', '3. Detaliile: flori, păsări']], 110) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ștampilarea: ungem cu culoare un obiect și îl apăsăm pe foaie. Putem folosi un dop, un capac sau un burete tăiat în formă de stea.', s: { obiecte: rand([['dop', '🔘', 'dop'], ['capac', '🫙', 'capac'], ['stea', '⭐', 'burete']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Dacă ștampilăm aceeași formă la distanțe egale, facem un ritm. Așa decorăm un chenar, o eșarfă sau o fustă.', s: { obiecte: [...randCuv([['r1', '⭐  ⭐  ⭐  ⭐  ⭐']], 110), ...randCuv([['r2', '🔵  🔴  🔵  🔴  🔵']], 220)] } },
  { c: 'B', q: { text: 'Ștampilăm aceeași formă la distanțe egale. Ce obținem?', var: ['un ritm', 'o mâzgăleală', 'o gaură'], corect: 'un ritm', bine: 'Corect! Repetarea la distanțe egale face un ritm.', rau: 'Aceeași formă, repetată la distanțe egale, face un ritm.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Tamponarea: atingem ușor foaia, de multe ori, cu un burete înmuiat în culoare. Așa facem repede fundalul: cerul, iarba, marea.', s: { obiecte: rand([['burete', '🧽'], ['mare', '🌊']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Pentru cer luăm albastru deschis, pentru iarbă verde. Lăsăm fundalul să se usuce și abia apoi pictăm deasupra.' },
  { c: 'C', poza: 'bucuros', t: 'Și pe iarba uscată ștampilez flori cu un dop!' },
  { c: 'B', q: { text: 'Ce facem după ce tamponăm fundalul?', var: ['îl lăsăm la uscat', 'îl ștergem', 'îl rupem'], corect: 'îl lăsăm la uscat', bine: 'Bravo! Pe fundalul uscat culorile nu se amestecă.', rau: 'Întâi lăsăm fundalul să se usuce, apoi pictăm deasupra.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pulverizarea: înmuiem o periuță de dinți veche în culoare și o frecăm ușor de o sită. Pe foaie cad picături foarte mici, ca o ceață colorată.', s: { obiecte: rand([['periuta', '🪥'], ['picaturi', '💧']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Secretul: punem întâi pe foaie o frunză. Pulverizăm peste ea, apoi o ridicăm. Sub frunză rămâne forma ei, albă și curată!', s: { obiecte: [{ k: 'frunza', e: '🍁', x: 312, y: 150, m: 130, lumina: true }] } },
  { c: 'B', q: { text: 'Am pulverizat peste o frunză. Ce rămâne sub ea?', var: ['forma frunzei', 'o pată mare', 'o gaură'], corect: 'forma frunzei', bine: 'Corect! Frunza a acoperit foaia, iar forma ei a rămas albă.', rau: 'Sub frunză nu ajunge culoarea, așa că rămâne forma frunzei.' } },
  { c: 'B', poza: 'arata', t: 'Lucrăm cu un șorț, pe o masă acoperită cu ziare. Ținem sita chiar deasupra foii, ca picăturile să cadă doar pe ea, nu pe colegi.' },
  { c: 'B', q: { text: 'Încotro zboară picăturile când pulverizăm?', var: ['spre foaie', 'spre colegi', 'spre fereastră'], corect: 'spre foaie', bine: 'Bravo! Culoarea merge doar pe foaie.', rau: 'Ținem sita deasupra foii, ca picăturile să cadă doar pe ea.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: în compoziție începem cu fundalul și fiecare lucru are locul lui. Pata se poate ștampila, tampona sau pulveriza.', s: { obiecte: [], card: { titlu: '⭐ Pata în compoziție', randuri: ['Ștampilare: dop, capac, burete', 'Tamponare: fundalul, cu buretele', 'Pulverizare: periuța și sita'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ștampilăm cu dopul sau capacul, tamponăm fundalul cu buretele, pulverizăm cu periuța frecată de sită.' });
  return [
    e('🪥 Pulverizăm culoarea cu o periuță și cu...', 'Pulverizăm culoarea cu o periuță și cu ce?', 'o sită', ['o lingură', 'un pai']),
    e('🧽 Cerul și iarba din fundal le facem repede prin...', 'Cerul și iarba din fundal le facem repede prin ce tehnică?', 'tamponare', ['decupare', 'cusut']),
    e('⭐ Aceeași formă, ștampilată la distanțe egale, face un...', 'Aceeași formă, ștampilată la distanțe egale, ce face?', 'ritm', ['nod', 'contur']),
    e('🍁 Am pulverizat peste o frunză. Sub ea rămâne...', 'Am pulverizat peste o frunză. Ce rămâne sub ea?', 'forma ei, albă', ['o gaură', 'o pată neagră']),
    e('Ce pictăm întâi într-o compoziție?', null, 'fundalul', ['detaliile mici', 'semnătura']),
    e('Când pulverizăm, masa o acoperim cu...', null, 'ziare', ['plastilină', 'lipici']),
  ];
}
