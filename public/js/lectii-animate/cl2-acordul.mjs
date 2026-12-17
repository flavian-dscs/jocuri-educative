// Comunicare în limba română, clasa a II-a: vorbim corect (fără terminologie gramaticală): unul sau mai mulți
// (copil – copii, carte – cărți, măr – mere; doi sau două), cuvântul care spune ce face se potrivește
// (doarme – dorm), el sau ea (vesel – veselă). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-acordul', titlu: 'Vorbim corect: unul sau mai mulți, el sau ea', icon: '👫', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-acordul'] };
export const CAPITOLE = ['Pornim', 'Unul sau mai mulți', 'Doi sau două', 'El sau ea', 'Regula'];

// perechi pe două coloane: stânga „unul”, dreapta „mai mulți”
const perechi = (lista, titluri = ['unul', 'mai mulți']) => [
  { k: 'h1', w: titluri[0], m: 24, c: '#fde68a', x: 170, y: 50 },
  { k: 'h2', w: titluri[1], m: 24, c: '#fde68a', x: 454, y: 50 },
  ...lista.flatMap(([a, b], i) => [
    { k: `a${i}`, w: a, box: true, m: 28, x: 170, y: 120 + i * 80 },
    { k: `s${i}`, w: '→', m: 30, c: '#fff', x: 312, y: 120 + i * 80 },
    { k: `b${i}`, w: b, box: true, bg: '#bfdbfe', m: 28, x: 454, y: 120 + i * 80 },
  ]),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm să vorbim corect: când e vorba de unul și când sunt mai mulți, când spunem el și când spunem ea.' },
  { c: 'C', poza: 'gandeste', t: 'Cum adică? Cuvintele se schimbă?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Uite: un copil, doi copii. O carte, două cărți. Când sunt mai mulți, cuvântul își schimbă puțin forma.', s: { obiecte: perechi([['un copil', 'doi copii'], ['o carte', 'două cărți']]) } },
  { c: 'B', poza: 'arata', t: 'Uneori se schimbă mai mult: o floare, două flori. Un măr, două mere. Un băiat, doi băieți.', s: { obiecte: perechi([['o floare', 'două flori'], ['un măr', 'două mere'], ['un băiat', 'doi băieți']]) } },
  { c: 'B', q: { text: 'O pisică, două …?', rostit: 'O pisică. Cum spunem când sunt două?', var: ['pisici', 'pisică', 'pisice'], corect: 'pisici', bine: 'Bravo! O pisică, două pisici.', rau: 'Spunem: o pisică, două pisici.' }, s: { obiecte: [{ k: 'pis', e: '🐈 🐈', x: 312, y: 160, m: 100 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Atenție la doi și două! Spunem: doi copii, doi câini. Dar spunem: două fete, două mere, două creioane.', s: { obiecte: perechi([['doi copii', 'două fete'], ['doi câini', 'două mere'], ['doi pomi', 'două creioane']], ['doi', 'două']) } },
  { c: 'B', q: { text: 'Care este corect?', var: ['două mere', 'doi mere'], corect: 'două mere', bine: 'Corect! Un măr, două mere.', rau: 'Spunem: un măr, două mere.' }, s: { obiecte: [{ k: 'mer', e: '🍎🍎', x: 312, y: 160, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Se potrivește și cuvântul care spune ce face. Pisica doarme, dar pisicile dorm. Copilul citește, dar doi copii citesc.', s: { obiecte: perechi([['Pisica doarme.', 'Pisicile dorm.'], ['Copilul citește.', 'Doi copii citesc.']]) } },
  { c: 'B', q: { text: 'Care propoziție este corectă?', var: ['Florile sunt frumoase.', 'Florile este frumoase.'], corect: 'Florile sunt frumoase.', bine: 'Bravo! Floarea este frumoasă, florile sunt frumoase.', rau: 'Spunem: floarea este, dar florile sunt.' }, s: { obiecte: [{ k: 'flo', e: '🌷🌼🌸', x: 312, y: 160, m: 90 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Despre un băiat spunem el, despre o fată spunem ea. Se potrivesc și cuvintele care arată cum este: El este vesel. Ea este veselă.', s: { obiecte: [{ k: 'bb', e: '👦', x: 170, y: 120, m: 100 }, { k: 'ff', e: '👧', x: 454, y: 120, m: 100 }, { k: 'pb', w: 'El este vesel.', box: true, m: 28, x: 170, y: 260 }, { k: 'pf', w: 'Ea este veselă.', box: true, bg: '#fbcfe8', m: 28, x: 454, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'La fel la lucruri și animale: un pom înalt, o casă înaltă. Un cățel mic, o pisică mică.', s: { obiecte: perechi([['un pom înalt', 'o casă înaltă'], ['un cățel mic', 'o pisică mică']], ['el', 'ea']) } },
  { c: 'C', poza: 'bucuros', t: 'Deci și cuvântul care spune cum este se schimbă!' },
  { c: 'B', q: { text: 'Maria este foarte …', rostit: 'Ce cuvânt se potrivește cu Maria?', var: ['harnică', 'harnic'], corect: 'harnică', bine: 'Corect! Maria este harnică.', rau: 'Maria este o fată, deci spunem: Maria este harnică.' }, s: { obiecte: [{ k: 'mar', e: '👧', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Bunica a venit. ___ ne-a adus prăjituri.', rostit: 'Bunica a venit și ne-a adus prăjituri. Cum spunem despre bunica, el sau ea?', var: ['Ea', 'El'], corect: 'Ea', bine: 'Bravo! Despre bunica spunem ea.', rau: 'Bunica este o femeie, deci spunem ea.' }, s: { obiecte: [{ k: 'bun', e: '👵🍰', x: 312, y: 150, m: 110 }] } },
  { c: 'B', poza: 'bucuros', t: 'Când toate cuvintele se potrivesc între ele, vorbim corect. Ascultă: Doi copii veseli se joacă în parc.', s: { obiecte: [{ k: 'cop', e: '👦👧', x: 312, y: 130, m: 100 }, { k: 'fr', w: 'Doi copii veseli se joacă în parc.', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 280 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum vorbim corect.', s: { obiecte: [], card: { titlu: '⭐ Vorbim corect', randuri: ['Unul: un copil, o carte, un măr.', 'Mai mulți: doi copii, două cărți, două mere.', 'El este vesel. Ea este veselă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ascultă cum sună: cuvintele trebuie să se potrivească între ele.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('O carte, două …?', 'O carte. Cum spunem când sunt două?', 'cărți', ['carte', 'cărțile']),
    e('Un băiat, doi …?', 'Un băiat. Cum spunem când sunt doi?', 'băieți', ['băiat', 'băiați']),
    e('Care este corect?', null, 'doi câini', ['două câini']),
    e('Care propoziție este corectă?', null, 'Pisicile dorm.', ['Pisicile doarme.']),
    e('Ana este foarte …', 'Ce cuvânt se potrivește cu Ana?', 'fericită', ['fericit']),
    e('Andrei a câștigat. ___ este bucuros.', 'Andrei a câștigat. Cum spunem despre Andrei, el sau ea?', 'El', ['Ea']),
  ];
}
