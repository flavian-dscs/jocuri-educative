// Ora de fotbal (opțional), clasa pregătitoare: Jocul de fotbal pe teren redus, cu reguli simplificate: terenul
// (40 × 20 m, cu linii de margine, mijlocul terenului și două porți), porțile (3 m lățime, 2 m înălțime), mingea nr. 4,
// echipele (5 jucători de câmp și un portar, culori diferite), golul; jocul bilateral: fiecare echipă își apără poarta
// și atacă poarta celeilalte; mâna doar la portar, în suprafața lui. Profesor: Iepu.
import { FINAL, cu, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'opt0-fotbal-jocul-bilateral', titlu: 'Jocul de fotbal: terenul, porțile, echipele și golul', icon: '🏟️', clasa: 0, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['0-ora-de-fotbal-jocul-bilateral'] };
export const CAPITOLE = ['Pornim', 'Terenul și porțile', 'Mingea și echipele', 'Golul și regulile', 'Regula'];

const TEREN = [
  { k: 'cadru', w: '▭', c: '#ffffff', m: 330, x: 312, y: 190 },
  { k: 'mijloc', w: '┃', c: '#ffffff', m: 200, x: 312, y: 190 },
  { k: 'p1', e: '🥅', m: 60, x: 70, y: 190 },
  { k: 'p2', e: '🥅', m: 60, x: 554, y: 190 },
  { k: 'lung', w: '40 de metri lungime', box: true, bg: '#fde68a', m: 20, x: 312, y: 50 },
  { k: 'lat', w: '20 de metri lățime', box: true, bg: '#bfdbfe', m: 20, x: 312, y: 340 },
];
const POARTA = [
  { k: 'poarta', e: '🥅', m: 180, x: 312, y: 150 },
  { k: 'lat', w: 'lată de 3 metri', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 290 },
  { k: 'inalt', w: 'înaltă de 2 metri', box: true, bg: '#fde68a', m: 22, x: 312, y: 345 },
];
const ECHIPE = [
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `a${i}`, e: '🔵', m: 34, x: 150 + (i % 2) * 70, y: 90 + i * 50 })),
  { k: 'pa', e: '🧤', l: 'portar', m: 40, x: 60, y: 190 },
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `r${i}`, e: '🔴', m: 34, x: 474 - (i % 2) * 70, y: 90 + i * 50 })),
  { k: 'pr', e: '🧤', l: 'portar', m: 40, x: 564, y: 190 },
  { k: 'minge', e: '⚽', m: 36, x: 312, y: 190 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi vedem cum se joacă fotbalul: două echipe, o minge, două porți.', s: { obiecte: rand([['a', '🔵', 'o echipă'], ['minge', '⚽'], ['r', '🔴', 'altă echipă']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Când două echipe joacă una împotriva celeilalte, spunem că e un joc bilateral.' },

  // Terenul și porțile
  { cap: 1, c: 'B', poza: 'arata', t: 'Copiii joacă pe un teren mai mic decât cei mari. Are 40 de metri lungime și 20 de metri lățime.', s: { obiecte: cu(TEREN, ['lung', 'lat'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Terenul are linii pe margine. O linie îl împarte în două, la mijloc.', s: { obiecte: cu(TEREN, ['cadru', 'mijloc'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La fiecare capăt al terenului este o poartă.', s: { obiecte: cu(TEREN, ['p1', 'p2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Câte porți are terenul de fotbal?', var: ['două', 'una', 'cinci'], corect: 'două', bine: 'Corect! Câte o poartă la fiecare capăt.', rau: 'Terenul are două porți, câte una la fiecare capăt.' }, s: { obiecte: cu(TEREN, ['p1', 'p2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Poarta copiilor e lată de 3 metri și înaltă de 2 metri. Are două bare și o bară deasupra.', s: { obiecte: POARTA } },

  // Mingea și echipele
  { cap: 2, c: 'B', poza: 'arata', t: 'Copiii joacă cu o minge numărul 4. E mai mică și mai ușoară decât mingea celor mari.', s: { obiecte: [{ k: 'minge', e: '⚽', l: 'mingea numărul 4', x: 312, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'O echipă are 5 jucători pe teren și un portar.', s: { obiecte: cu(ECHIPE, ['a0', 'a1', 'a2', 'a3', 'a4', 'pa'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cele două echipe poartă culori diferite. Portarul are altă culoare decât toți.', s: { obiecte: ECHIPE } },
  { c: 'B', q: { text: 'O echipă are 5 jucători pe teren și...', var: ['un portar', 'doi profesori', 'trei mingi'], corect: 'un portar', bine: 'Bravo! 5 jucători și un portar.', rau: 'Echipa are 5 jucători pe teren și un portar.' }, s: { obiecte: cu(ECHIPE, ['pa', 'pr'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare echipă își apără poarta ei și încearcă să marcheze în poarta celeilalte echipe.', s: { obiecte: cu(ECHIPE, 'minge', { lumina: true }) } },

  // Golul și regulile
  { cap: 3, c: 'B', poza: 'arata', t: 'Gol este când mingea trece toată linia porții, între bare și pe sub bara de sus.', s: { obiecte: randCuv([['l', 'trece linia'], ['b', 'între bare'], ['s', 'sub bara de sus']], 160, { m: 22 }) } },
  { c: 'B', poza: 'arata', t: 'Echipa care marchează mai multe goluri câștigă jocul.' },
  { c: 'C', poza: 'gandeste', t: 'Pot să iau mingea în mână, dacă mă grăbesc?' },
  { c: 'B', poza: 'arata', t: 'Nu. Mingea în mână o ia doar portarul, în suprafața lui, lângă poartă. Ceilalți joacă doar cu piciorul.' },
  { c: 'B', q: { text: 'Cine poate lua mingea în mână?', var: ['doar portarul', 'oricine', 'cel mai rapid'], corect: 'doar portarul', bine: 'Corect! Doar portarul, lângă poarta lui.', rau: 'Doar portarul poate lua mingea în mână, în suprafața lui.' } },
  { c: 'B', poza: 'arata', t: 'La ora noastră jucăm cu reguli simple. Profesorul ne spune când începem și când ne oprim.' },
  { c: 'B', q: { text: 'Mingea a trecut linia porții, între bare. Ce e?', var: ['gol', 'pauză', 'nimic'], corect: 'gol', bine: 'Bravo! E gol!', rau: 'Când mingea trece linia porții, între bare și sub bară, e gol.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile jocului de fotbal al copiilor!', s: { obiecte: [], card: { titlu: '⭐ Jocul de fotbal', randuri: ['Teren: 40 × 20 de metri, două porți', 'Poarta: 3 metri lată, 2 metri înaltă', 'Mingea numărul 4', '5 jucători și un portar', 'Gol: mingea trece linia porții'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Terenul are două porți. O echipă are 5 jucători și un portar. Gol e când mingea trece linia porții. Doar portarul ia mingea în mână.' });
  return [
    e('🥅 Pe teren sunt...', 'două porți', ['zece porți', 'nicio poartă']),
    e('🔵 O echipă are 5 jucători pe teren și un...', 'portar', ['bucătar', 'șofer']),
    e('⚽ Copiii joacă cu mingea numărul...', 'patru', ['zece', 'o sută']),
    e('🧤 Mingea în mână o ia doar...', 'portarul', ['oricine', 'cel mai înalt']),
    e('Câștigă echipa cu mai multe...', 'goluri', ['jaloane', 'tricouri']),
    e('Cele două echipe poartă culori...', 'diferite', ['la fel', 'transparente']),
  ];
}
