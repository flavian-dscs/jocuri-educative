// Educație fizică, clasa a III-a: Îndemânarea: coordonarea (mișcări diferite deodată), ambidextria (ambele mâini
// și picioare) și echilibrul static și dinamic, cu exerciții pentru acasă. Profesor: Iepu.
import { FINAL, rand, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-indemanarea-echilibrul', titlu: 'Îndemânarea: coordonare, ambidextrie, echilibru', icon: '🤹', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-indemanarea-echilibrul'] };
export const CAPITOLE = ['Pornim', 'Coordonarea', 'Ambidextria', 'Echilibrul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const TREI = randCuv([['t1', 'coordonarea'], ['t2', 'ambidextria'], ['t3', 'echilibrul']], 70, { m: 26, bg: '#fde68a' });
const AMBI = rand([['a1', '🎯', 'aruncăm cu ambele mâini'], ['a2', '🏀', 'driblăm cu ambele'], ['a3', '⚽', 'lovim cu ambele picioare']], 210, { m: 76 });
const ECH = [et('e1', 'STATIC: nemișcat, fără să cad', 170, 200, '#bfdbfe', 20), et('e2', 'DINAMIC: în mișcare, fără să cad', 454, 200, '#bbf7d0', 20), { k: 'e1i', e: '🦩', m: 70, x: 170, y: 290 }, { k: 'e2i', e: '🚶', m: 70, x: 454, y: 290 }];
const SECRETE = rand([['s1', '👀', 'un punct fix'], ['s2', '💪', 'burta strânsă'], ['s3', '✈️', 'brațele lateral']], 160, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Îndemânarea înseamnă să faci mișcările precis, ușor și la momentul potrivit. Azi o împărțim în trei: coordonarea, ambidextria și echilibrul.', s: { obiecte: TREI } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Coordonarea înseamnă că părțile corpului lucrează împreună, ca instrumentele unei orchestre. La mers, de exemplu, brațul stâng vine înainte odată cu piciorul drept.', s: { obiecte: [...cu(TREI, 't1', { lumina: true }), { k: 'orch', e: '🎻', m: 90, x: 200, y: 210 }, { k: 'mers', e: '🚶', m: 90, x: 424, y: 210 }] } },
  { c: 'B', poza: 'arata', t: 'Încearcă pe loc: bate din palme la fiecare pas. Apoi bate din palme doar la fiecare al doilea pas. Și mai greu: o mână bate ușor pe creștet, iar cealaltă face cercuri pe burtă.', s: { obiecte: [...TREI, et('c1', 'o palmă la fiecare pas', 312, 170, '#ffffff'), et('c2', 'o palmă la fiecare al doilea pas', 312, 240, '#ffffff'), et('c3', 'bate pe creștet, cercuri pe burtă', 312, 310, '#fecdd3')] } },
  { c: 'C', poza: 'gandeste', t: 'Ha! Mâinile mele vor să facă amândouă același lucru!' },
  { c: 'B', poza: 'bucuros', t: 'Așa e la început. Creierul învață repede dacă exersezi puțin în fiecare zi. Și jonglerii au început tot așa, cu o singură minge.' },
  { c: 'B', q: { text: 'Ce înseamnă coordonarea?', var: ['părțile corpului lucrează împreună', 'alergăm foarte repede', 'stăm nemișcați'], corect: 'părțile corpului lucrează împreună', bine: 'Corect! Brațele, picioarele și ochii lucrează împreună, ca o orchestră.', rau: 'Coordonarea înseamnă că părțile corpului lucrează împreună, la momentul potrivit.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ambidextria înseamnă să folosești bine ambele mâini și ambele picioare. Cei mai mulți copii au o mână mai îndemânatică, cea cu care scriu. Cealaltă poate învăța și ea.', s: { obiecte: [...cu(TREI, 't2', { lumina: true }), { k: 'maini', e: '🙌', m: 100, x: 312, y: 210 }] } },
  { c: 'B', poza: 'arata', t: 'Cum o antrenăm: aruncăm o minge mică la țintă, o dată cu dreapta, o dată cu stânga. Driblăm mingea cu ambele mâini, pe rând, și lovim mingea cu ambele picioare.', s: { obiecte: [...TREI, ...AMBI] } },
  { c: 'B', poza: 'arata', t: 'Acasă, fă o minge din șosete făcute ghem. Arunc-o ușor dintr-o mână în cealaltă, apoi prinde-o doar cu mâna pe care o folosești mai rar.', s: { obiecte: [{ k: 'ghem', e: '🧦', l: 'minge din șosete', m: 100, x: 312, y: 170 }] } },
  { c: 'B', q: { text: 'Ai aruncat de zece ori cu dreapta. Ce faci ca să antrenezi ambidextria?', var: ['arunc și cu stânga', 'mai arunc cu dreapta', 'mă opresc'], corect: 'arunc și cu stânga', bine: 'Bravo! Și mâna cealaltă are nevoie de antrenament.', rau: 'Ambidextria se antrenează cu ambele mâini. Acum e rândul stângii.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Echilibrul este de două feluri. Echilibrul static înseamnă să stai nemișcat fără să cazi, de exemplu într-un picior. Echilibrul dinamic înseamnă să nu cazi în mișcare, de exemplu pe bancă sau pe o linie.', s: { obiecte: [...cu(TREI, 't3', { lumina: true }), ...ECH] } },
  { c: 'B', poza: 'arata', t: 'Trei secrete ale echilibrului: privești un punct fix, strângi ușor mușchii burții și ții brațele lateral. Cu cât sprijinul e mai mic, cu atât echilibrul e mai greu.', s: { obiecte: SECRETE } },
  { c: 'B', q: { text: 'Mersul pe o linie trasă pe jos antrenează echilibrul...', var: ['dinamic', 'static'], corect: 'dinamic', bine: 'Corect! Ne mișcăm și nu cădem: echilibru dinamic.', rau: 'Când ne mișcăm și păstrăm echilibrul, e echilibru dinamic.' }, s: { obiecte: ECH } },
  { c: 'B', poza: 'arata', t: 'Antrenament pas cu pas: stai într-un picior cât numeri până la douăzeci. Apoi încearcă ridicat pe vârf. Apoi cu ochii închiși, dar numai lângă un perete sau lângă un adult, pe un covor care nu alunecă.', s: { obiecte: [et('p1', 'într-un picior: 20', 312, 100, '#bbf7d0', 24), et('p2', 'pe vârf', 312, 190, '#fde68a', 24), et('p3', 'cu ochii închiși, lângă perete', 312, 280, '#fecdd3', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Cu ochii închiși e mult mai greu! De ce?' },
  { c: 'B', poza: 'arata', t: 'Pentru că ochii ne ajută mult la echilibru. Când îi închizi, lucrează doar urechea internă și mușchii. Așa îi antrenezi și pe ei.' },
  { c: 'B', q: { text: 'Ce te ajută să stai în echilibru?', var: ['privești un punct fix', 'privești la picioare', 'ții brațele lipite'], corect: 'privești un punct fix', bine: 'Bravo! Un punct fix în față ține corpul stabil.', rau: 'Ne ajută să privim un punct fix în față, cu brațele lateral.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: îndemânarea se antrenează puțin câte puțin, în fiecare zi, cu ambele mâini și ambele picioare.', s: { obiecte: [], card: { titlu: '⭐ Îndemânarea', randuri: ['Coordonarea: părțile corpului lucrează împreună', 'Ambidextria: exersăm cu ambele mâini și cu ambele picioare', 'Echilibrul static: nemișcat. Echilibrul dinamic: în mișcare', 'Secretele: un punct fix, burta strânsă, brațele lateral'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Coordonarea înseamnă că părțile corpului lucrează împreună. Ambidextria înseamnă să folosim bine ambele mâini și picioare. Echilibrul static e pe loc, cel dinamic e în mișcare; privim un punct fix.' });
  return [
    e('🦩 Stai într-un picior, nemișcat. Ce echilibru antrenezi?', 'Stai într-un picior, nemișcat. Ce echilibru antrenezi?', 'static', ['dinamic', 'niciunul']),
    e('Driblezi mingea cu stânga, apoi cu dreapta. Ce antrenezi?', null, 'ambidextria', ['viteza de deplasare', 'forța']),
    e('Bați din palme la fiecare pas. Ce antrenezi?', null, 'coordonarea', ['rezistența', 'mobilitatea']),
    e('Pentru echilibru, brațele le ținem...', null, 'lateral', ['la spate', 'în buzunare']),
    e('Exercițiul cu ochii închiși îl facem...', null, 'lângă un perete', ['pe o bancă înaltă', 'pe scări']),
    e('Cu ce minge exersăm aruncarea în casă?', null, 'din șosete', ['de fotbal', 'de baschet']),
  ];
}
