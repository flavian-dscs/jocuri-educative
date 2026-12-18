// Matematică și explorarea mediului, clasa a II-a: medii de viață extreme – deșertul, Polul Nord (Arctica) și Polul Sud (Antarctica); plante și animale adaptate. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-desertul-polii', titlu: 'Deșertul, Polul Nord și Polul Sud', icon: '🏜️', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-desertul-polii'] };
export const CAPITOLE = ['Pornim', 'Deșertul', 'Polul Nord', 'Polul Sud', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a') => ({ k, w, box: true, m: 22, x, y, bg });

const GLOB = [
  { k: 'glob', e: '🌍', x: 312, y: 200, m: 150 },
  et('n', 'Polul Nord', 140, 70, '#bfdbfe'), { k: 'urs', e: '🐻‍❄️', x: 312, y: 60, m: 70 },
  et('s', 'Polul Sud', 140, 340, '#e0e7ff'), { k: 'ping', e: '🐧', x: 312, y: 345, m: 70 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi călătorim în locuri greu de locuit: deșertul fierbinte și ținuturile înghețate de la poli.' },
  { c: 'C', poza: 'gandeste', t: 'Pot trăi plante și animale în locuri așa de grele?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da, dar sunt bine adaptate. Deșertul este un loc foarte uscat, unde plouă foarte rar. Ziua e foarte cald, iar noaptea se poate răci mult.', s: { obiecte: [{ k: 'sol', e: '☀️', x: 470, y: 80, m: 80 }, { k: 'des', e: '🏜️', l: 'deșertul', x: 260, y: 170, m: 150 }], creta: ['deșertul: cald, uscat, plouă foarte rar'], cretaY: 330 } },
  { c: 'B', poza: 'arata', t: 'Cactusul își păstrează apa în tulpina lui groasă. În loc de frunze late are țepi, așa că pierde foarte puțină apă.', s: { obiecte: [{ k: 'cac', e: '🌵', l: 'cactusul', x: 312, y: 160, m: 150 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cămila poate merge multe zile fără să bea apă. În cocoașă își păstrează grăsime, ca rezervă de hrană.', s: { obiecte: [{ k: 'cam', e: '🐫', l: 'cămila', x: 312, y: 160, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Are picioare late, care nu se afundă în nisip, și gene lungi, care îi apără ochii de vânt și de nisip.', s: { obiecte: [{ k: 'cam', e: '🐫', x: 200, y: 160, m: 130 }, et('c1', 'picioare late', 450, 110), et('c2', 'gene lungi', 450, 210)] } },
  { c: 'B', q: { text: 'De ce poate trăi cactusul în deșert?', var: ['își păstrează apa', 'are frunze mari', 'îi place zăpada'], corect: 'își păstrează apa', bine: 'Bravo! Tulpina groasă a cactusului e ca un rezervor de apă.', rau: 'Cactusul își păstrează apa în tulpină și pierde puțină apă prin țepi.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum mergem departe, spre nord. La Polul Nord se află Arctica: un ocean acoperit cu un strat gros de gheață. E frig aproape tot anul.', s: { obiecte: rand([['gh', '🧊', 'gheață'], ['oc', '🌊', 'oceanul de dedesubt']], 160, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Aici trăiește ursul polar. Blana deasă și stratul gros de grăsime îl apără de frig. Înoată foarte bine și vânează foci.', s: { obiecte: rand([['urs', '🐻‍❄️', 'ursul polar'], ['foca', '🦭', 'foca']], 160, { m: 120 }) } },
  { c: 'B', q: { text: 'Ce animal trăiește la Polul Nord?', var: ['ursul polar', 'cămila', 'pinguinul'], corect: 'ursul polar', bine: 'Corect! Ursul polar trăiește în Arctica, la Polul Nord.', rau: 'La Polul Nord trăiește ursul polar. Pinguinii trăiesc în sud, iar cămila în deșert.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La celălalt capăt al Pământului este Polul Sud. Acolo se află Antarctica: un continent, adică uscat, acoperit cu un strat uriaș de gheață. Este cel mai rece loc de pe Pământ.', s: { obiecte: [{ k: 'ant', e: '🏔️', l: 'Antarctica', x: 312, y: 160, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Aici trăiesc pinguinii. Ei nu zboară, dar înoată foarte repede și prind pești. Se strâng unii lângă alții, ca să le fie mai cald.', s: { obiecte: rand([['p1', '🐧'], ['p2', '🐧'], ['p3', '🐧']], 160, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Atenție! Urșii polari și pinguinii nu trăiesc împreună. Ursul polar e la Polul Nord, iar pinguinul e la Polul Sud, la capătul celălalt al Pământului.', s: { obiecte: GLOB } },
  { c: 'B', q: { text: 'Unde trăiesc pinguinii?', var: ['la Polul Sud', 'la Polul Nord', 'în deșert'], corect: 'la Polul Sud', bine: 'Bravo! Pinguinii trăiesc în Antarctica, la Polul Sud.', rau: 'Pinguinii trăiesc la Polul Sud, în Antarctica. În nord trăiește ursul polar.' }, s: { obiecte: GLOB } },
  { c: 'B', q: { text: 'Ce se află sub gheața de la Polul Nord?', var: ['un ocean', 'un deșert', 'o pădure'], corect: 'un ocean', bine: 'Corect! La Polul Nord, gheața plutește pe ocean.', rau: 'Sub gheața de la Polul Nord este apa oceanului. La Polul Sud, gheața stă pe uscat.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Ursul polar e în nord, pinguinul e în sud, iar cămila e în deșert.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: plantele și animalele din deșert și de la poli sunt adaptate locului în care trăiesc.', s: { obiecte: [], card: { titlu: '⭐ Deșertul și polii', randuri: ['Deșertul: cald și uscat; cămila, cactusul.', 'Polul Nord: ocean înghețat; ursul polar.', 'Polul Sud: Antarctica, uscat înghețat; pinguinii.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Deșertul e cald și uscat. Ursul polar trăiește la Polul Nord, iar pinguinii la Polul Sud.' });
  return [
    e('Cum este deșertul?', 'cald și uscat', ['rece și ploios', 'plin de lacuri']),
    e('Unde își păstrează cactusul apa?', 'în tulpină', ['în flori', 'în nisip']),
    e('Ce animal trăiește la Polul Nord?', 'ursul polar', ['pinguinul', 'cămila']),
    e('Unde trăiesc pinguinii?', 'la Polul Sud', ['la Polul Nord', 'în deșert']),
    e('Ce este Antarctica?', 'un continent înghețat', ['un deșert fierbinte', 'o mare caldă']),
    e('Trăiesc împreună urșii polari și pinguinii?', 'nu', ['da']),
  ];
}
