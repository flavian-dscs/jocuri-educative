// Muzică și mișcare, clasa a III-a: Cântăm cu acompaniament: a acompania = a însoți vocea; cele patru sunete ale
// percuției corporale (pocnit, palme, genunchi, tropăit); ostinato (un ritm scurt repetat tot cântecul, și din cuvinte);
// orchestra de jucării cu roluri (tobița pe primul timp, maracasul pe timpi, triangulul la sfârșit de vers);
// dirijorul; acompaniamentul mai încet decât vocea; siguranța. Profesor: Noti.
import { FINAL, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-muzica-cantam-cu-acompaniament', titlu: 'Cântăm cu acompaniament: corpul și orchestra', icon: '🥁', clasa: 3, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['3-muzica-cantam-cu-acompaniament'] };
export const CAPITOLE = ['Pornim', 'Percuția corporală', 'Ostinato', 'Orchestra de jucării', 'Regula'];

// Cele patru „etaje” ale percuției corporale, de sus în jos.
const ETAJE = [
  ['pocnit', '✨', 'pocnit din degete', '#e9d5ff'],
  ['palme', '👏', 'palme', '#fde68a'],
  ['genunchi', '🦵', 'bătăi pe genunchi', '#bfdbfe'],
  ['tropait', '👣', 'tropăit', '#fecaca'],
];
const etaje = (lum) => ETAJE.flatMap(([k, e, w, bg], i) => [{ k: `${k}e`, e, m: 50, x: 200, y: 70 + i * 80, ...(lum === k ? { lumina: true } : {}) }, { k: `${k}w`, w, box: true, bg, m: 24, x: 380, y: 70 + i * 80 }]);
// Ostinato pe patru timpi: genunchi, palme, genunchi, palme.
const OSTINATO = ['🦵', '👏', '🦵', '👏'].map((e, i) => ({ k: `o${i}`, e, m: 60, l: String(i + 1), x: Math.round((624 * (i + 1)) / 5), y: 170 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi îmbrăcăm un cântec în ritm: îl acompaniem cu sunetele corpului și cu jucăriile muzicale.', s: { obiecte: rand([['v', '🎤', 'vocea'], ['a', '🥁', 'acompaniamentul']], 160, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă să acompaniem un cântec?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'A acompania înseamnă a însoți. Vocea cântă melodia, iar acompaniamentul merge alături de ea, ca un prieten care îți ține pasul.' },
  { c: 'B', poza: 'arata', t: 'Corpul nostru are patru sunete, ca patru etaje. Sus pocnim din degete. Mai jos batem din palme. Apoi batem ușor pe genunchi. Jos de tot, tropăim cu picioarele.', s: { obiecte: etaje() } },
  { c: 'B', poza: 'arata', t: 'Fiecare sună altfel: pocnitul e subțire și ușor, tropăitul e gros și puternic. Le alegem după cântec: la un cântec liniștit pocnim din degete, la un marș tropăim.', s: { obiecte: etaje('tropait') } },
  { c: 'B', q: { text: 'Care sunet al corpului este cel mai gros?', var: ['tropăitul', 'pocnitul din degete', 'palmele'], corect: 'tropăitul', bine: 'Corect! Tropăitul e jos de tot, ca o tobă mare.', rau: 'Cel mai gros sună tropăitul. Pocnitul din degete e cel mai subțire.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Un acompaniament simplu este un ritm scurt, repetat la fel tot cântecul. Muzicienii îi spun ostinato, un cuvânt italian care înseamnă încăpățânat.', s: { obiecte: [{ k: 'cuv', w: 'ostinato', box: true, bg: '#fde68a', m: 40, x: 312, y: 170 }] } },
  { c: 'C', poza: 'bucuros', t: 'Încăpățânat! Pentru că nu se lasă și se repetă mereu!' },
  { c: 'B', poza: 'arata', t: 'Exact! Uite un ostinato de patru timpi: genunchi, palme, genunchi, palme. Îl repetăm de la începutul până la sfârșitul cântecului, fără să ne grăbim.', s: { obiecte: [...OSTINATO, { k: 'rep', w: 'și iar, și iar...', m: 28, c: '#fde68a', x: 312, y: 300 }] } },
  { c: 'B', q: { text: 'Ce face un ostinato?', var: ['se repetă la fel', 'se schimbă mereu', 'tace tot timpul'], corect: 'se repetă la fel', bine: 'Corect! Ostinato e încăpățânat: se repetă la fel, tot cântecul.', rau: 'Ostinato este un ritm scurt care se repetă la fel, de la început până la sfârșit.' } },
  { c: 'B', poza: 'arata', t: 'Putem face un ostinato și din cuvinte. La un cântec de iarnă, o grupă repetă mereu: Ninge, ninge, fulgi de nea! Și bate din palme fiecare silabă.', s: { obiecte: randCuv([['w0', 'Nin-ge,'], ['w1', 'nin-ge,'], ['w2', 'fulgi de'], ['w3', 'nea!']], 170, { m: 28, l: '👏' }) } },
  { c: 'B', q: { text: 'O grupă cântă cântecul, iar alta bate ostinato. Cine trebuie să se audă mai tare?', var: ['vocile', 'palmele', 'genunchii'], corect: 'vocile', bine: 'Corect! Acompaniamentul însoțește vocea, nu o acoperă.', rau: 'Vocile se aud cel mai bine. Acompaniamentul e mai încet, ca să se înțeleagă cuvintele.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum adăugăm jucăriile muzicale. Tobița bate primul timp din fiecare grup de patru, cel mai important. Maracasul foșnește pe toți timpii. Triangulul sună o singură dată, la sfârșitul fiecărui vers.', s: { obiecte: rand([['toba', '🥁', 'tobița: timpul unu'], ['mar', '🎶', 'maracasul: toți timpii'], ['tri', '🔺', 'triangulul: final de vers']], 170, { m: 80 }).map((o, i) => ({ ...o, y: 110 + i * 90, x: 160 + i * 150 })) } },
  { c: 'B', poza: 'arata', t: 'Fiecare grupă are rolul ei: unii cântă, alții bat ostinato, alții cântă la jucării. Împreună suntem o orchestră care acompaniază cântecul.' },
  { c: 'C', poza: 'gandeste', t: 'Și cum știm toți când să începem?' },
  { c: 'B', poza: 'arata', t: 'Ne uităm la dirijor. El numără cu voce tare, unu, doi, trei, patru, și pornim toți deodată. La semnul lui de închidere, ne oprim împreună.', s: { obiecte: [{ k: 'dir', e: '🙌', m: 110, x: 312, y: 150 }, { k: 'nr', w: '1, 2, 3, 4!', m: 36, c: '#fde68a', x: 312, y: 290 }] } },
  { c: 'B', q: { text: 'Când sună triangulul, în orchestra noastră?', var: ['la sfârșit de vers', 'pe fiecare timp', 'niciodată'], corect: 'la sfârșit de vers', bine: 'Bravo! Triangulul sună o dată, la sfârșitul fiecărui vers.', rau: 'În orchestra noastră, triangulul sună o singură dată, la sfârșitul fiecărui vers.' } },
  { c: 'B', poza: 'arata', t: 'Câteva reguli: batem ușor din palme și pe genunchi, ca să nu ne doară. Când tropăim, avem loc liber în jur. Jucăriile le ținem în mână doar când e rândul nostru.', s: { obiecte: rand([['r1', '🤲', 'ușor'], ['r2', '↔️', 'loc liber'], ['r3', '✋', 'pe rând']], 170, { m: 80 }) } },
  { c: 'B', q: { text: 'Cum batem pe genunchi la acompaniament?', var: ['ușor', 'cât mai tare', 'cu jucăria'], corect: 'ușor', bine: 'Corect! Ușor, ca să nu ne doară și să se audă vocile.', rau: 'Batem ușor: nu ne doare și nu acoperim vocile.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: acompaniamentul însoțește vocea, cu sunetele corpului sau cu jucăriile, iar ostinato se repetă la fel tot cântecul.', s: { obiecte: [], card: { titlu: '⭐ Cântăm cu acompaniament', randuri: ['A acompania înseamnă a însoți vocea', 'Corpul: pocnit, palme, genunchi, tropăit', 'Ostinato: un ritm scurt, repetat la fel', 'Acompaniamentul e mai încet decât vocea'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Acompaniamentul însoțește vocea, mai încet decât ea. Ostinato este un ritm scurt, repetat la fel tot cântecul.' });
  return [
    e('A acompania un cântec înseamnă a-l...', null, 'însoți', ['opri', 'grăbi']),
    e('Un ritm scurt, repetat la fel tot cântecul, se numește...', null, 'ostinato', ['refren', 'solfegiu']),
    e('Care sunet al corpului este cel mai subțire?', null, 'pocnitul din degete', ['tropăitul', 'bătaia pe genunchi']),
    e('Acompaniamentul trebuie să fie...', null, 'mai încet decât vocea', ['mai tare decât vocea', 'fără ritm']),
    e('Cine ne arată când începem și când ne oprim?', null, 'dirijorul', ['solistul', 'tobița']),
    e('Ostinato este un cuvânt italian care înseamnă...', null, 'încăpățânat', ['grăbit', 'liniștit']),
  ];
}
