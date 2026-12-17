// Dezvoltare personală, clasa pregătitoare: Corpul meu – părțile corpului și rolul lor. Profesor: Inimi.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-corpul-meu', titlu: 'Corpul meu: la ce ne folosesc mâinile, picioarele, ochii', icon: '🧍', clasa: 0, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['0-dezvoltare-corpul-meu'] };
export const CAPITOLE = ['Pornim', 'Părțile corpului', 'La ce folosesc', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi ne jucăm cu corpul nostru. Ridică mâinile sus! Acum atinge-ți nasul!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Corpul are cap, trunchi, două mâini și două picioare.', s: { obiecte: rand([['cap', '🙂', 'cap'], ['mana', '✋', 'mâini'], ['picior', '🦵', 'picioare']], 150, { m: 96 }) } },
  { c: 'B', poza: 'arata', t: 'Pe cap avem ochi, urechi, nas și gură.', s: { obiecte: rand([['ochi', '👀', 'ochi'], ['ureche', '👂', 'urechi'], ['nas', '👃', 'nas'], ['gura', '👄', 'gură']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Câte mâini avem?', var: ['două', 'una', 'trei'], corect: 'două', bine: 'Bravo! Avem două mâini.', rau: 'Avem două mâini și două picioare.' }, s: { obiecte: [{ k: 'd', e: '🙌', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare parte are treaba ei. Cu ochii vedem, cu urechile auzim, cu picioarele mergem și alergăm.' },
  { c: 'C', poza: 'gandeste', t: 'Și cu mâinile? Desenez, mănânc și îmi îmbrățișez mama!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Mâinile ne ajută la multe lucruri.' },
  { c: 'B', q: { text: 'Cu ce auzim muzica?', var: ['cu urechile', 'cu nasul', 'cu genunchii'], corect: 'cu urechile', bine: 'Corect! Auzim cu urechile.', rau: 'Muzica o auzim cu urechile.' }, s: { obiecte: [{ k: 'd', e: '🎶', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Cu ce alergăm?', var: ['cu picioarele', 'cu ochii', 'cu urechile'], corect: 'cu picioarele', bine: 'Da! Alergăm cu picioarele.', rau: 'Alergăm cu picioarele.' }, s: { obiecte: [{ k: 'd', e: '🏃', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: corpul nostru e prețios. Avem grijă de el, îl mișcăm și îl hrănim sănătos.', s: { obiecte: [], card: { titlu: '⭐ Corpul meu', randuri: ['Ochii văd', 'Urechile aud', 'Picioarele merg'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Vedem cu ochii, auzim cu urechile, mirosim cu nasul, mergem cu picioarele, apucăm cu mâinile.' });
  return [
    e('👀 Cu ochii...', 'Ce facem cu ochii?', 'vedem', ['auzim', 'mergem']),
    e('👃 Cu nasul...', 'Ce facem cu nasul?', 'mirosim', ['vedem', 'scriem']),
    e('Cu ce ținem creionul?', null, 'cu mâna', ['cu piciorul', 'cu urechea']),
    e('Câte picioare avem?', null, 'două', ['patru', 'unul']),
    e('Unde sunt ochii?', null, 'pe cap', ['pe mână', 'pe picior']),
  ];
}
