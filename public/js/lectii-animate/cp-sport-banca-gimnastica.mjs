// Educație fizică, clasa pregătitoare: Pe banca de gimnastică: echilibru, tracțiune, târâre. Profesor: Iepu.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sport-banca-gimnastica', titlu: 'Pe banca de gimnastică', icon: '🤸', clasa: 0, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['0-educatie-fizica-banca-de-gimnastica'] };
export const CAPITOLE = ['Pornim', 'Echilibrul', 'Tracțiunea și târârea', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Banca de gimnastică e lungă și îngustă. Pe ea facem exerciții ca la circ!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mergem pe bancă în echilibru, cu brațele întinse lateral, ca un echilibrist pe sârmă. Privim înainte, nu în jos.', s: { obiecte: [{ k: 'd', e: '🤹', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce facem cu brațele ca să ne ținem echilibrul?', var: ['le întindem lateral', 'le ținem în buzunare', 'le ducem la spate'], corect: 'le întindem lateral', bine: 'Corect! Ca un echilibrist.', rau: 'Întindem brațele lateral, ca să ne ținem echilibrul.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mă clatin?' },
  { c: 'B', poza: 'bucuros', t: 'Te oprești, îți găsești echilibrul și continui încet. Sau cobori de pe bancă și urci din nou. Nu e nicio grabă!' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Tracțiunea: ne culcăm pe burtă pe bancă și ne tragem înainte cu brațele, ca o focă.', s: { obiecte: [{ k: 'd', e: '🦭', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Târârea: pe sol, ne târâm pe sub un obstacol jos, ca o șopârlă care trece pe sub o creangă.', s: { obiecte: [{ k: 'd', e: '🦎', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Cum ne tragem pe bancă la tracțiune?', var: ['cu brațele, ca o focă', 'cu dinții', 'sărind în picioare'], corect: 'cu brațele, ca o focă', bine: 'Bravo!', rau: 'La tracțiune ne tragem cu brațele, culcați pe burtă.' } },
  { c: 'B', q: { text: 'Câți copii sunt deodată pe bancă?', var: ['câte unul', 'toată clasa', 'câți încap'], corect: 'câte unul', bine: 'Corect! Așa nu ne împingem.', rau: 'Pe bancă trecem câte unul.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: pe bancă trecem câte unul, încet, cu privirea înainte și brațele întinse.', s: { obiecte: [], card: { titlu: '⭐ Banca de gimnastică', randuri: ['Echilibru: brațele lateral', 'Tracțiune: ca o focă', 'Câte unul, încet'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Mergem în echilibru cu brațele lateral, ne tragem cu brațele ca o focă și trecem câte unul.' });
  return [
    e('🦎 Pe sub un obstacol jos ne...', 'Pe sub un obstacol jos ce facem?', 'târâm', ['zburăm', 'rostogolim mingea']),
    e('Pe bancă privim...', null, 'înainte', ['în jos, la picioare', 'înapoi']),
    e('🤹 Cine merge pe sârmă la circ?', 'Cine merge pe sârmă la circ?', 'echilibristul', ['clovnul', 'leul']),
    e('Dacă mă clatin pe bancă, eu...', null, 'mă opresc și continui încet', ['alerg mai repede', 'împing colegul']),
    e('La tracțiune stăm culcați pe...', null, 'burtă', ['spate', 'o parte, dormind']),
  ];
}
