// Comunicare în limba română, clasa I: Copierea (scriem la fel, tipar în tipar sau de mână în de mână),
// transcrierea (din litere de tipar în litere de mână) și dictarea (scriem ce auzim). Profesor: Bipo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-copiem-transcriem', titlu: 'Copiem, transcriem, scriem după dictare', icon: '✍️', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-copiem-transcriem-dictare'] };
export const CAPITOLE = ['Pornim', 'Copiem', 'Transcriem', 'Dictarea', 'Regula'];

// de unde scriem → unde scriem: două cartonașe cu o săgeată între ele; ce e „de mână” se vede scris de mână
const scris = (w, l) => (l.startsWith('de mână') ? { w: w.replace(/^✍️\s*/u, ''), mana: true } : { w });
const drum = (k, [w1, l1], [w2, l2], bg2 = '#bbf7d0') => [
  { k: `${k}1`, ...scris(w1, l1), l: l1, box: true, m: 28, x: 150, y: 200 },
  { k: `${k}s`, e: '➡️', x: 312, y: 200, m: 50 },
  { k: `${k}2`, ...scris(w2, l2), l: l2, box: true, bg: bg2, m: 28, x: 474, y: 200 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Acum știi să scrii litere și cuvinte. Azi învățăm trei feluri de a scrie: copierea, transcrierea și dictarea.', s: { obiecte: rand([['cop', '📖', 'copiem'], ['tr', '✍️', 'transcriem'], ['dic', '👂', 'dictare']], 170, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Trei feluri? Eu credeam că scrisul e scris și gata!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima: copierea. Când copiem, scriem exact la fel cum vedem. Dacă e scris cu litere de tipar, scriem tot cu litere de tipar.', s: { obiecte: drum('c', ['Ana are mere.', 'tipar'], ['Ana are mere.', 'tipar']) } },
  { c: 'B', poza: 'arata', t: 'Dacă e scris cu litere de mână, copiem tot cu litere de mână. Citim cuvântul, îl scriem, apoi verificăm literă cu literă.', s: { obiecte: drum('c', ['✍️ Ana are mere.', 'de mână'], ['✍️ Ana are mere.', 'de mână']) } },
  { c: 'B', q: { text: 'Ce facem când copiem?', rostit: null, var: ['scriem la fel', 'scriem ce auzim', 'desenăm'], corect: 'scriem la fel', bine: 'Bravo! La copiere scriem exact la fel ca modelul.', rau: 'Când copiem, scriem exact la fel cum vedem în model.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'A doua: transcrierea. Citim un text scris cu litere de tipar, ca în carte, și îl scriem cu litere de mână, în caiet.', s: { obiecte: drum('t', ['Ana are mere.', 'tipar, din carte'], ['✍️ Ana are mere.', 'de mână, în caiet'], '#fde68a') } },
  { c: 'C', poza: 'bucuros', t: 'Adică schimb literele din carte în literele mele de mână!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Cuvintele rămân aceleași, doar literele se schimbă. Nu uităm litera mare de la început și punctul de la sfârșit.' },
  { c: 'B', q: { text: 'Când transcriem, scriem din litere de tipar în…', rostit: 'Când transcriem, scriem din litere de tipar în ce fel de litere?', var: ['litere de mână', 'litere de tipar', 'cifre'], corect: 'litere de mână', bine: 'Corect! Transcriem din litere de tipar în litere de mână.', rau: 'La transcriere scriem din litere de tipar în litere de mână.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'A treia: dictarea. Acum nu ne uităm în carte. Ascultăm ce spune cineva și scriem ce auzim.', s: { obiecte: rand([['dic', '👂', 'ascultăm'], ['gand', '💭', 'repetăm în gând'], ['tr', '✍️', 'scriem']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Ascultăm toată propoziția și o repetăm în gând. Scriem cuvânt cu cuvânt și lăsăm spațiu între cuvinte. La sfârșit, recitim tot.' },
  { c: 'B', q: { text: 'La dictare scriem…', rostit: 'La dictare, ce scriem?', var: ['ce auzim', 'ce vedem în carte', 'ce vrem noi'], corect: 'ce auzim', bine: 'Bravo! La dictare scriem ce auzim.', rau: 'La dictare ascultăm și scriem ce auzim.' } },
  { c: 'B', q: { text: 'Am auzit: Dan are un cal. Care e scris corect?', rostit: 'Am auzit propoziția: Dan are un cal. Care este scrisă corect?', var: ['Dan are un cal.', 'dan are un cal', 'Danareuncal.'], corect: 'Dan are un cal.', bine: 'Perfect! Literă mare la început și la nume, spațiu între cuvinte, punct la sfârșit.', rau: 'Corect este: Dan are un cal. Literă mare, spațiu între cuvinte și punct.' }, s: { obiecte: [{ k: 'cal', e: '🐴', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce facem când terminăm de scris?', rostit: null, var: ['recitim', 'rupem foaia', 'ne jucăm'], corect: 'recitim', bine: 'Corect! Recitim și corectăm ce am greșit.', rau: 'La sfârșit recitim tot ce am scris, ca să găsim greșelile.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele trei feluri de a scrie.', s: { obiecte: [], card: { titlu: '⭐ Cum scriem', randuri: ['Copiem: scriem la fel ca modelul.', 'Transcriem: din litere de tipar în litere de mână.', 'Dictarea: scriem ce auzim, apoi recitim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Copiem: la fel. Transcriem: din tipar în scris de mână. Dictare: ce auzim.' });
  return [
    e('Scriem exact la fel ca modelul. Cum se numește?', null, 'copiere', ['dictare', 'desen']),
    e('Scriem din litere de tipar în litere de mână. Cum se numește?', null, 'transcriere', ['copiere', 'dictare']),
    e('Scriem ce ne spune cineva. Cum se numește?', null, 'dictare', ['copiere', 'transcriere']),
    e('Ce lăsăm între cuvinte când scriem?', null, 'un spațiu', ['un punct', 'nimic']),
    e('Cum începe propoziția scrisă?', null, 'cu literă mare', ['cu literă mică', 'cu un punct']),
    e('Ce facem după ce am scris?', null, 'recitim', ['ștergem tot', 'ne grăbim']),
  ];
}
