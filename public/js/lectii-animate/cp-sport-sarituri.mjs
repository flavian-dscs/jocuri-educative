// Educație fizică, clasa pregătitoare: Săriturile: pe loc, în lungime, peste obstacole. Profesor: Iepu.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sport-sarituri', titlu: 'Săriturile', icon: '🐇', clasa: 0, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/sotron/', programa: ['0-educatie-fizica-sarituri'] };
export const CAPITOLE = ['Pornim', 'Pe loc', 'În lungime', 'Peste obstacole', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu, iepurașul, sunt campion la sărituri. Azi te învăț și pe tine!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Săritura pe loc: sărim ușor în sus, pe amândouă picioarele, și aterizăm pe vârfuri, cu genunchii puțin îndoiți.', s: { obiecte: [{ k: 'd', e: '🐇', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Cum aterizăm după săritură?', var: ['pe vârfuri, cu genunchii îndoiți', 'cu picioarele țepene', 'pe mâini'], corect: 'pe vârfuri, cu genunchii îndoiți', bine: 'Corect! Genunchii sunt arcurile noastre.', rau: 'Aterizăm pe vârfuri, cu genunchii puțin îndoiți.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Săritura în lungime: ne balansăm brațele, ne împingem cu amândouă picioarele și sărim cât mai departe, ca o broscuță.', s: { obiecte: [{ k: 'd', e: '🐸', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'bucuros', t: 'Broscuța sare departe și face oac!' },
  { c: 'B', q: { text: 'Ce ne ajută să sărim mai departe?', var: ['balansul brațelor', 'să stăm nemișcați', 'să închidem ochii'], corect: 'balansul brațelor', bine: 'Bravo! Brațele ne trag înainte.', rau: 'Balansul brațelor ne ajută să sărim mai departe.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Peste obstacole mici sărim: peste o coardă pe jos, peste un cerc sau peste un cubuleț moale.', s: { obiecte: rand([['coarda', '🪢'], ['cerc', '⭕'], ['cub', '🧊']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Sărim pe rând, numai după ce colegul din față a terminat și s-a dat la o parte.' },
  { c: 'B', q: { text: 'Când sărim peste obstacol?', var: ['după ce colegul s-a dat la o parte', 'deodată cu colegul', 'pe deasupra colegului'], corect: 'după ce colegul s-a dat la o parte', bine: 'Corect! Pe rând, în siguranță.', rau: 'Sărim pe rând, după ce colegul a terminat.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ne împingem cu picioarele, balansăm brațele și aterizăm ușor, ca un iepuraș.', s: { obiecte: [], card: { titlu: '⭐ Săriturile', randuri: ['Pe loc: în sus', 'În lungime: departe', 'Aterizez ușor, pe vârfuri'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ne împingem cu ambele picioare, balansăm brațele și aterizăm pe vârfuri, cu genunchii îndoiți.' });
  return [
    e('🐸 Ca broscuța sărim în...', 'Ca broscuța, cum sărim?', 'lungime', ['apă', 'pat']),
    e('Ne împingem cu...', null, 'amândouă picioarele', ['nasul', 'urechile']),
    e('⭕ Peste ce putem sări?', 'Peste ce putem sări în siguranță?', 'un cerc pe jos', ['o bancă înaltă', 'un coleg']),
    e('Genunchii îndoiți la aterizare sunt ca niște...', null, 'arcuri', ['pietre', 'bețe']),
    e('La obstacole sărim...', null, 'pe rând', ['toți deodată', 'pe întuneric']),
  ];
}
