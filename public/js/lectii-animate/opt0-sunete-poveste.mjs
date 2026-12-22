// Aventuri în lumea sunetelor (opțional), clasa pregătitoare: Inventăm o poveste cu sunete. Profesor: Noti.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-sunete-poveste', titlu: 'Inventăm o poveste cu sunete', icon: '📖', clasa: 0, materie: 'aventuri-lumea-sunetelor', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-aventuri-lumea-sunetelor-povestea-sonora'] };
export const CAPITOLE = ['Pornim', 'Povestea sonoră', 'Melodia mea', 'Terminăm cântecul', 'Regula'];

const POVESTE = rand([['pasi', '👣', 'pași: genunchi'], ['vant', '🌬️', 'vânt: fâșșș'], ['ploaie', '🌧️', 'ploaie: degete'], ['pasare', '🐦', 'pasăre: cip-cip']], 150, { m: 80 });
const trepte = (lum) => [150, 230, 310, 390, 470].map((x, i) => ({ k: 's' + i, box: true, w: '🎵', bg: '#e3f2fd', x, y: 270 - i * 45, m: 30, lumina: lum.includes(i) }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi inventăm împreună o poveste cu sunete.', s: { obiecte: [{ k: 'carte', e: '📖', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'O poveste cu sunete? Fără cuvinte?' },
  { c: 'B', poza: 'bucuros', t: 'Cu foarte puține cuvinte! Sunetele spun ce se întâmplă. Ascultă povestea plimbării prin pădure.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Un copil pornește prin pădure. Pașii lui îi facem cu palmele pe genunchi: pac, pac, pac.', s: { obiecte: cu(POVESTE, 'pasi', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Începe să bată vântul: fâșșș. Apoi vine ploaia: batem ușor cu degetele pe bancă, tot mai des.', s: { obiecte: cu(POVESTE, ['vant', 'ploaie'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ploaia se oprește. O păsărică cântă: cip-cip. Copilul se întoarce acasă, cu pași liniștiți.', s: { obiecte: cu(POVESTE, 'pasare', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum facem ploaia în povestea noastră?', var: ['cu degetele pe bancă', 'strigând', 'sărind pe scaun'], corect: 'cu degetele pe bancă', bine: 'Corect! Degetele fac pic-pic, ca ploaia.', rau: 'Ploaia o facem bătând ușor cu degetele pe bancă.' }, s: { obiecte: cu(POVESTE, 'ploaie', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu adaug un tunet: bat de două ori din picioare, ușor, bum, bum!' },
  { c: 'B', q: { text: 'Într-o poveste sonoră, cine spune ce se întâmplă?', var: ['sunetele', 'pozele', 'culorile'], corect: 'sunetele', bine: 'Bravo! Sunetele povestesc.', rau: 'Într-o poveste sonoră, sunetele spun ce se întâmplă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum inventăm o melodie mică, din trei sunete. Cântă cu mine: la, la, la, urcând puțin câte puțin.', s: { obiecte: trepte([0, 1, 2]) } },
  { c: 'B', poza: 'arata', t: 'Poți folosi chiar cinci sunete. Urci, cobori, sari: tu alegi! Melodia ta e unică.', s: { obiecte: trepte([0, 1, 2, 3, 4]) } },
  { c: 'B', q: { text: 'Când inventăm o melodie, cine alege sunetele?', var: ['eu', 'nimeni', 'doar vecinul'], corect: 'eu', bine: 'Corect! Tu ești compozitorul.', rau: 'Când inventezi, tu alegi sunetele. Melodia e a ta.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ultimul joc: eu cânt începutul unei melodii, iar tu o termini cum vrei. Ascultă: la, la, li, la...', s: { obiecte: [{ k: 'inceput', e: '🎵', l: 'Noti: la, la, li, la...', x: 200, y: 150, m: 100 }, { k: 'final', e: '❓', l: 'tu termini', x: 424, y: 150, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Lo, lo, la! Am terminat-o eu!' },
  { c: 'B', q: { text: 'În jocurile de inventat, un răspuns greșit...', var: ['nu există, fiecare idee e bună', 'înseamnă că ai pierdut', 'te scoate din joc'], corect: 'nu există, fiecare idee e bună', bine: 'Bravo! Când inventăm, fiecare idee e bună.', rau: 'Când inventăm muzică, fiecare idee e bună. Nu există greșit.' } },
  { c: 'B', poza: 'bucuros', t: 'Acasă, inventează o poveste cu sunete despre o zi de vară. Familia ta va fi publicul!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: sunetele pot spune o poveste. Și tu poți inventa melodii noi.', s: { obiecte: [], card: { titlu: '⭐ Inventez cu sunete', randuri: ['Sunetele spun povestea', 'Inventez o melodie mică', 'Fiecare idee e bună'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Într-o poveste sonoră, sunetele spun ce se întâmplă. Când inventăm, fiecare idee e bună.' });
  return [
    e('👣 Pașii îi facem cu...', 'Pașii îi facem cu...', 'palmele pe genunchi', ['un strigăt', 'o șoaptă']),
    e('🌬️ Vântul face...', 'Vântul face...', 'fâșșș', ['ham-ham', 'cling']),
    e('🐦 Păsărica face...', 'Păsărica face...', 'cip-cip', ['bum-bum', 'muuu']),
    e('🌧️ Ploaia o facem cu...', 'Ploaia o facem cu...', 'degetele pe bancă', ['picioarele pe scaun', 'cartea']),
    e('O poveste sonoră o spun...', null, 'sunetele', ['culorile', 'pozele']),
    e('O melodie inventată de mine este...', null, 'a mea', ['greșită', 'a nimănui']),
    e('Când inventăm muzică, o idee nouă este...', null, 'bună', ['interzisă', 'greșită']),
    e('Noti cântă începutul. Eu...', null, 'termin melodia', ['plec', 'tac mereu']),
  ];
}
