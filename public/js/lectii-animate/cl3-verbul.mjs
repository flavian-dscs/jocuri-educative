// Limba română, clasa a III-a: Verbul. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-verbul', titlu: 'Verbul: cuvântul care face ceva', icon: '🏃', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: '3-romana-verbul', programa: ['3-romana-verbul'], joc: '/games/academia-cuvintelor/' };
export const CAPITOLE = ['Pornim', 'Ce arată', 'În propoziție', 'Regula'];

const actiune = (lista, y = 110) => lista.flatMap(([k, e, w], i, a) => {
  const x = Math.round((624 * (i + 1)) / (a.length + 1));
  return [{ k: `${k}e`, e, x, y, m: 90 }, { k: `${k}w`, w, box: true, bg: '#bbf7d0', m: 26, x, y: y + 100 }];
});

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cunoaștem verbul, cuvântul care pune totul în mișcare.' },
  { c: 'C', poza: 'gandeste', t: 'Un cuvânt care se mișcă?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Aproape! Verbul arată ce face cineva: copilul aleargă, pasărea zboară, peștele înoată. Aceste cuvinte sunt acțiuni.', s: { obiecte: actiune([['a', '🏃', 'aleargă'], ['z', '🕊️', 'zboară'], ['i', '🐟', 'înoată']]) } },
  { c: 'B', poza: 'arata', t: 'Verbul mai arată și o stare: bebelușul doarme, florile stau în vază, copacul există de o sută de ani.', s: { obiecte: actiune([['d', '😴', 'doarme'], ['s', '💐', 'stau'], ['e', '🌳', 'există']]) } },
  { c: 'B', poza: 'arata', t: 'Ca să găsești verbul, întreabă: ce face? Mama gătește. Ce face mama? Gătește. Gătește este verb.' },
  { c: 'B', q: { text: 'Care cuvânt este verb?', var: ['citește', 'carte', 'interesantă'], corect: 'citește', bine: 'Bravo! Citește arată o acțiune.', rau: 'Întrebăm: ce face? Citește. Acesta este verbul.' }, s: { obiecte: [{ k: 'cit', e: '📖', x: 312, y: 140, m: 120 }] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și dacă sunt mai mulți copii? Copiii aleargă. E tot verb?', s: { obiecte: [{ k: 'p', e: '🏃🏃', x: 312, y: 120, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Da! Atunci întrebăm: ce fac? Copiii aleargă. Ce fac copiii? Aleargă. Verbul se potrivește cu cine face acțiunea.', s: { obiecte: [{ k: 'a', w: 'Copilul aleargă.', box: true, m: 28, x: 170, y: 120 }, { k: 'b', w: 'Copiii aleargă.', box: true, m: 28, x: 454, y: 120 }, { k: 'c', w: 'ce face?', box: true, bg: '#bbf7d0', m: 24, x: 170, y: 230 }, { k: 'd', w: 'ce fac?', box: true, bg: '#bbf7d0', m: 24, x: 454, y: 230 }] } },
  { c: 'B', q: { text: 'Care e verbul? „Elevii scriu o compunere.”', rostit: 'Care este verbul din propoziția: Elevii scriu o compunere?', var: ['scriu', 'elevii', 'compunere'], corect: 'scriu', bine: 'Corect! Ce fac elevii? Scriu.', rau: 'Întrebăm: ce fac elevii? Scriu. Acesta este verbul.' }, s: { obiecte: [{ k: 'q', w: 'Elevii scriu o compunere.', box: true, m: 30, x: 312, y: 110 }, { k: 'e', e: '✍️', x: 312, y: 240, m: 100 }] } },
  { c: 'B', q: { text: 'Câte verbe? „Mihai cântă și dansează.”', rostit: 'Câte verbe sunt în propoziția: Mihai cântă și dansează?', var: [1, 2, 3], corect: 2, bine: 'Perfect! Cântă și dansează: două acțiuni, două verbe.', rau: 'Ce face Mihai? Cântă și dansează. Sunt două verbe.' }, s: { obiecte: [{ k: 'q', w: 'Mihai cântă și dansează.', box: true, m: 30, x: 312, y: 110 }, { k: 'e', e: '🎤💃', x: 312, y: 240, m: 100 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte ce este verbul.', s: { obiecte: [], card: { titlu: '⭐ Verbul', randuri: ['Arată acțiunea sau starea: aleargă, doarme.', 'Răspunde la întrebarea: ce face?', 'Pentru mai mulți întrebăm: ce fac?'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Verbul răspunde la întrebarea: ce face?') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care e verb?', 'Care cuvânt este verb?', 'scrie', ['caiet', 'albastru']),
    e('Care e verb?', 'Care cuvânt este verb?', 'sare', ['broască', 'verde']),
    e('Verbul din „Florile miros frumos.”', 'Care este verbul din propoziția: Florile miros frumos?', 'miros', ['florile', 'frumos']),
    e('Care e verb?', 'Care cuvânt este verb?', 'doarme', ['pat', 'moale']),
    e('Verbul din „Ploaia cade.”', 'Care este verbul din propoziția: Ploaia cade?', 'cade', ['ploaia']),
    e('Verbul din „Câinele latră.”', 'Care este verbul din propoziția: Câinele latră?', 'latră', ['câinele']),
  ];
}
