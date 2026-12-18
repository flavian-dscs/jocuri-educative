// Muzică și mișcare, clasa pregătitoare: Sunetele din jurul nostru. Profesor: Noti.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-muzica-sunete-din-jur', titlu: 'Sunetele din jurul nostru', icon: '👂', clasa: 0, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-muzica-sunete-din-jur'] };
export const CAPITOLE = ['Pornim', 'Natura', 'Casa și strada', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Închide ochii și ascultă. Ce auzi? Peste tot în jurul nostru sunt sunete!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Natura are sunetele ei: ploaia ropotește, vântul șuieră, tunetul bubuie, păsările ciripesc.', s: { obiecte: rand([['ploaie', '🌧️'], ['vant', '🌬️'], ['tunet', '⛈️'], ['pasare', '🐦']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Cine ciripește în copac?', var: ['pasărea', 'mașina', 'ceasul'], corect: 'pasărea', bine: 'Corect! Păsările ciripesc.', rau: 'Păsările ciripesc.' }, s: { obiecte: [{ k: 'd', e: '🐦', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și acasă auzim sunete: ceasul ticăie, telefonul sună, apa curge la robinet.', s: { obiecte: rand([['ceas', '⏰'], ['telefon', '📱'], ['robinet', '🚰']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Pe stradă claxonează mașinile, iar ambulanța are o sirenă care ne spune să-i facem loc.', s: { obiecte: rand([['masina', '🚗'], ['ambulanta', '🚑']], 150, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Unele sunete sunt plăcute, altele mă sperie.' },
  { c: 'B', poza: 'bucuros', t: 'Așa e. Sunetele foarte puternice ne obosesc urechile. Atunci ne îndepărtăm sau ne acoperim urechile.' },
  { c: 'B', q: { text: 'Ce face ceasul?', var: ['ticăie', 'latră', 'ciripește'], corect: 'ticăie', bine: 'Bravo! Tic-tac face ceasul.', rau: 'Ceasul ticăie: tic-tac.' }, s: { obiecte: [{ k: 'd', e: '⏰', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce ne spune sirena ambulanței?', var: ['să-i facem loc', 'să dansăm', 'să dormim'], corect: 'să-i facem loc', bine: 'Corect! Ambulanța grăbește să ajute pe cineva.', rau: 'Sirena ne spune să facem loc ambulanței.' }, s: { obiecte: [{ k: 'd', e: '🚑', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: ascultăm cu atenție lumea din jur. Fiecare sunet ne spune ceva!', s: { obiecte: [], card: { titlu: '⭐ Sunetele din jur', randuri: ['Natura: ploaia, vântul, păsările', 'Casa: ceasul, telefonul', 'Strada: claxonul, sirena'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ascultăm și ne întrebăm ce face sunetul: păsările ciripesc, ceasul ticăie, tunetul bubuie.' });
  return [
    e('⛈️ Ce face tunetul?', 'Ce face tunetul?', 'bubuie', ['ciripește', 'ticăie']),
    e('🌧️ Ploaia pe acoperiș...', 'Ce face ploaia pe acoperiș?', 'ropotește', ['latră', 'cântă la vioară']),
    e('🚗 Mașina, ca să ne atenționeze...', 'Ce face mașina ca să ne atenționeze?', 'claxonează', ['miaună', 'ciripește']),
    e('Când un sunet e prea puternic, ne...', null, 'acoperim urechile', ['apropiem', 'culcăm']),
    e('🐦 Cine cântă dimineața în copac?', 'Cine cântă dimineața în copac?', 'păsările', ['peștii', 'pietrele']),
  ];
}
