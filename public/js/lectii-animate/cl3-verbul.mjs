// Limba română, clasa a III-a: Verbul. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-verbul', titlu: 'Verbul: cuvântul care face ceva', icon: '🏃', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: '3-romana-verbul', joc: '/games/academia-cuvintelor/' };
export const CAPITOLE = ['Pornim', 'Ce arată', 'Timpul', 'Regula'];

const actiune = (lista, y = 110) => lista.flatMap(([k, e, w], i, a) => {
  const x = Math.round((624 * (i + 1)) / (a.length + 1));
  return [{ k: `${k}e`, e, x, y, m: 90 }, { k: `${k}w`, w, box: true, bg: '#bbf7d0', m: 26, x, y: y + 100 }];
});
const timp = (lumina) => [['trecut', 'ieri'], ['prezent', 'azi'], ['viitor', 'mâine']].map(([k, w], i) => ({ k: `t${k}`, w: `${w}: ${k}`, box: true, bg: lumina === k ? '#fde68a' : '#fff', m: 24, x: 130 + i * 182, y: 60, lumina: lumina === k }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cunoaștem verbul, cuvântul care pune totul în mișcare.' },
  { c: 'C', poza: 'gandeste', t: 'Un cuvânt care se mișcă?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Aproape! Verbul arată ce face cineva: copilul aleargă, pasărea zboară, peștele înoată. Aceste cuvinte sunt acțiuni.', s: { obiecte: actiune([['a', '🏃', 'aleargă'], ['z', '🕊️', 'zboară'], ['i', '🐟', 'înoată']]) } },
  { c: 'B', poza: 'arata', t: 'Verbul mai arată și o stare: bebelușul doarme, florile stau în vază, copacul există de o sută de ani.', s: { obiecte: actiune([['d', '😴', 'doarme'], ['s', '💐', 'stau'], ['e', '🌳', 'există']]) } },
  { c: 'B', poza: 'arata', t: 'Ca să găsești verbul, întreabă: ce face? Mama gătește. Ce face mama? Gătește. Gătește este verb.' },
  { c: 'B', q: { text: 'Care cuvânt este verb?', var: ['citește', 'carte', 'interesantă'], corect: 'citește', bine: 'Bravo! Citește arată o acțiune.', rau: 'Întrebăm: ce face? Citește. Acesta este verbul.' }, s: { obiecte: [{ k: 'cit', e: '📖', x: 312, y: 140, m: 120 }] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar ieri am mers la bunici. Și mâine voi merge iar. E tot verb?', s: { obiecte: timp() } },
  { c: 'B', poza: 'arata', t: 'Da! Verbul își schimbă forma după timp. Ieri am mers: trecut. Azi merg: prezent. Mâine voi merge: viitor.', s: { obiecte: [...timp('prezent'), { k: 'f1', w: 'am mers', box: true, m: 28, x: 130, y: 180 }, { k: 'f2', w: 'merg', box: true, m: 28, x: 312, y: 180 }, { k: 'f3', w: 'voi merge', box: true, m: 28, x: 494, y: 180 }] } },
  { c: 'B', q: { text: 'În ce timp este „am desenat”?', rostit: 'În ce timp este verbul: am desenat?', var: ['trecut', 'prezent', 'viitor'], corect: 'trecut', bine: 'Corect! Am desenat s-a întâmplat deja: trecut.', rau: 'Am desenat s-a întâmplat deja, deci este la trecut.' }, s: { obiecte: [...timp(), { k: 'q', w: 'am desenat', box: true, m: 34, x: 312, y: 200 }] } },
  { c: 'B', q: { text: 'În ce timp este „vom pleca”?', rostit: 'În ce timp este verbul: vom pleca?', var: ['trecut', 'prezent', 'viitor'], corect: 'viitor', bine: 'Perfect! Vom pleca se va întâmpla: viitor.', rau: 'Vom pleca încă nu s-a întâmplat, deci este la viitor.' }, s: { obiecte: [...timp(), { k: 'q', w: 'vom pleca', box: true, m: 34, x: 312, y: 200 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte ce este verbul.', s: { obiecte: [], card: { titlu: '⭐ Verbul', randuri: ['Arată acțiunea sau starea: aleargă, doarme.', 'Răspunde la întrebarea: ce face?', 'Are timpuri: trecut, prezent, viitor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Verbul răspunde la întrebarea: ce face?') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care e verb?', 'Care cuvânt este verb?', 'scrie', ['caiet', 'albastru']),
    e('Care e verb?', 'Care cuvânt este verb?', 'sare', ['broască', 'verde']),
    e('„voi citi” este la…', 'În ce timp este verbul voi citi?', 'viitor', ['trecut', 'prezent']),
    e('„mănânc” este la…', 'În ce timp este verbul mănânc?', 'prezent', ['trecut', 'viitor']),
    e('„a plouat” este la…', 'În ce timp este verbul a plouat?', 'trecut', ['prezent', 'viitor']),
    e('Verbul din „Câinele latră.”', 'Care este verbul din propoziția: Câinele latră?', 'latră', ['câinele']),
  ];
}
