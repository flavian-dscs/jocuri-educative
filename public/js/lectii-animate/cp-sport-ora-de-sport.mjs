// Educație fizică, clasa pregătitoare: Ora de educație fizică: echipamentul și regulile. Profesor: Iepu.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sport-ora-de-sport', titlu: 'Ora de educație fizică', icon: '👟', clasa: 0, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['0-educatie-fizica-reguli-ora-de-sport'] };
export const CAPITOLE = ['Pornim', 'Echipamentul', 'Regulile', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, iepurașul sportiv. La ora de educație fizică ne mișcăm, ne jucăm și creștem sănătoși!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru sport ne schimbăm în echipament: tricou, pantaloni scurți sau trening și încălțăminte sport.', s: { obiecte: rand([['tricou', '👕'], ['pantaloni', '🩳'], ['adidasi', '👟']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Șireturile sunt bine legate, iar ceasurile, brățările și lănțișoarele le scoatem, ca să nu ne rănim.' },
  { c: 'B', q: { text: 'Ce încălțăm la ora de sport?', var: ['încălțăminte sport', 'papuci de casă', 'cizme de cauciuc'], corect: 'încălțăminte sport', bine: 'Corect! Adidașii ne țin bine piciorul.', rau: 'La sport purtăm încălțăminte sport.' }, s: { obiecte: [{ k: 'd', e: '👟', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În sală și pe terenul de sport ascultăm de domnul profesor și pornim doar la semnalul lui: la fluier sau la bătaia din palme.', s: { obiecte: [{ k: 'd', e: '📣', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă afară e soare tare?' },
  { c: 'B', poza: 'arata', t: 'Afară purtăm o șapcă, iar în pauze bem apă. Iarna ne îmbrăcăm mai gros, ca să nu răcim.', s: { obiecte: rand([['sapca', '🧢'], ['apa', '💧']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Când pornim un joc la sport?', var: ['la semnalul profesorului', 'când vrem noi', 'când pleacă profesorul'], corect: 'la semnalul profesorului', bine: 'Bravo! Semnalul ne ține în siguranță.', rau: 'Pornim doar la semnalul profesorului.' } },
  { c: 'B', q: { text: 'Ce scoatem înainte de sport?', var: ['ceasul și brățările', 'pantofii sport', 'tricoul'], corect: 'ceasul și brățările', bine: 'Corect! Așa nu ne rănim.', rau: 'Scoatem ceasul, brățările și lănțișoarele.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: echipament potrivit, șireturi legate, ascultăm semnalul și bem apă.', s: { obiecte: [], card: { titlu: '⭐ Ora de sport', randuri: ['Echipament și adidași', 'Pornesc la semnal', 'Afară: șapcă și apă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La sport purtăm echipament și adidași, scoatem bijuteriile, pornim la semnal și bem apă.' });
  return [
    e('👕 La sport purtăm...', 'La sport ce purtăm?', 'echipament sport', ['costum de baie', 'pijama']),
    e('Șireturile trebuie să fie...', null, 'bine legate', ['dezlegate', 'tăiate']),
    e('☀️ Afară, la soare, purtăm...', 'Afară, la soare, ce purtăm?', 'șapcă', ['fular', 'mănuși de schi']),
    e('În pauza de sport bem...', null, 'apă', ['suc acidulat', 'nimic']),
    e('📣 Jocul începe la...', 'Jocul începe la ce?', 'semnal', ['întâmplare', 'sfârșitul orei']),
  ];
}
