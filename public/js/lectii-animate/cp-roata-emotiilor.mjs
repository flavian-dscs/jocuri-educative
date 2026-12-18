// Dezvoltare personală, clasa pregătitoare: Roata emoțiilor – cum m-am simțit? Profesor: Inimi.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-roata-emotiilor', titlu: 'Roata emoțiilor: cum m-am simțit?', icon: '🎡', clasa: 0, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['0-dezvoltare-roata-emotiilor'] };
export const CAPITOLE = ['Pornim', 'Învârtim roata', 'Fiecare simte altfel', 'Regula'];

const ROATA = rand([['bucurie', '😊', 'bucurie'], ['tristete', '😢', 'tristețe'], ['frica', '😨', 'frică'], ['furie', '😠', 'furie']], 130, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi ne jucăm cu roata emoțiilor. Pe ea sunt bucuria, tristețea, frica și furia.', s: { obiecte: ROATA } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Eu spun o întâmplare, iar tu alegi pe roată cum s-ar simți copilul. Prima: e ziua lui de naștere!', s: { obiecte: [...ROATA, { k: 'tort', e: '🎂', x: 312, y: 280, m: 90 }] } },
  { c: 'B', q: { text: 'E ziua lui de naștere. Cum se simte?', var: ['bucurie', 'tristețe', 'frică'], corect: 'bucurie', bine: 'Bravo! De ziua noastră simțim bucurie.', rau: 'De ziua lui, copilul simte bucurie.' }, s: { obiecte: ROATA } },
  { c: 'B', q: { text: 'E prima zi de școală și nu cunoaște pe nimeni. Cum se poate simți?', var: ['frică', 'furie', 'nimic'], corect: 'frică', bine: 'Corect! E normal să ne fie puțin teamă de ceva nou.', rau: 'Ceva nou ne poate face să simțim puțină frică.' }, s: { obiecte: ROATA } },
  { c: 'B', q: { text: 'Mama îl laudă pentru că a strâns jucăriile. Cum se simte?', var: ['bucurie', 'furie', 'tristețe'], corect: 'bucurie', bine: 'Da! Lauda ne bucură.', rau: 'Când suntem lăudați, simțim bucurie.' }, s: { obiecte: ROATA } },
  { c: 'B', q: { text: 'A fost certat pentru că a stricat ceva. Cum se simte?', var: ['tristețe', 'bucurie', 'veselie'], corect: 'tristețe', bine: 'Corect! Când suntem certați, ne simțim triști.', rau: 'Când suntem certați, simțim tristețe.' }, s: { obiecte: ROATA } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Când a venit frățiorul meu acasă, m-am bucurat, dar m-am și supărat puțin.' },
  { c: 'B', poza: 'bucuros', t: 'Se întâmplă! Putem simți două emoții deodată. Și copii diferiți pot simți altfel în aceeași situație.', s: { obiecte: [{ k: 'b', e: '👶', x: 312, y: 150, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: e bine să știm cum ne simțim și să spunem cu voce tare. Așa ne înțeleg ceilalți.', s: { obiecte: [], card: { titlu: '⭐ Roata emoțiilor', randuri: ['Ce mi s-a întâmplat?', 'Cum m-am simțit?', 'Spun cu voce tare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Gândește-te la întâmplare: ceva frumos aduce bucurie, ceva pierdut aduce tristețe, ceva nou poate aduce frică.' });
  return [
    e('🎁 Primești un cadou. Simți...', 'Primești un cadou. Ce simți?', 'bucurie', ['tristețe', 'furie']),
    e('🐶 Cățelul tău e bolnav. Simți...', 'Cățelul tău e bolnav. Ce simți?', 'tristețe', ['bucurie', 'furie']),
    e('Un câine mare latră la tine. Simți...', null, 'frică', ['bucurie', 'veselie']),
    e('Cineva îți strică jocul cu bună știință. Simți...', null, 'furie', ['bucurie', 'liniște']),
    e('Putem simți două emoții deodată?', null, 'da', ['nu', 'niciodată']),
  ];
}
