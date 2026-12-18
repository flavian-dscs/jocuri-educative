// Muzică și mișcare, clasa I: Solist și cor; cântăm pe grupe care alternează (întrebare și răspuns). Profesor: Noti.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-muzica-solist-cor', titlu: 'Solist și cor', icon: '🎙️', clasa: 1, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['1-muzica-solist-cor'] };
export const CAPITOLE = ['Pornim', 'Solistul', 'Corul', 'Pe rând', 'Regula'];

const GRUPE = [{ k: 'g1', w: 'Grupa 1', box: true, bg: '#bfdbfe', m: 28, x: 170, y: 90 }, { k: 'g2', w: 'Grupa 2', box: true, bg: '#fde68a', m: 28, x: 454, y: 90 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi aflăm cine este solistul, ce este corul și cum cântăm pe rând, în grupe.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Solistul este cel care cântă singur, în fața celorlalți. Toți îl ascultă în liniște.', s: { obiecte: [{ k: 'solist', e: '🧑‍🎤', x: 312, y: 160, m: 130, l: 'solistul' }] } },
  { c: 'B', poza: 'arata', t: 'Solistul cântă clar și destul de tare, ca să-l audă toată sala. Fiecare copil poate fi, pe rând, solist.' },
  { c: 'C', poza: 'gandeste', t: 'Și dacă îmi tremură vocea în fața clasei?' },
  { c: 'B', poza: 'bucuros', t: 'Emoția e firească, o au și marii cântăreți. Respiri adânc, te uiți la un prieten și începi. La final, colegii te aplaudă.' },
  { c: 'B', q: { text: 'Cine este solistul?', var: ['cel care cântă singur', 'toată clasa', 'cel care ascultă'], corect: 'cel care cântă singur', bine: 'Corect! Solistul cântă singur, iar ceilalți ascultă.', rau: 'Solistul este copilul care cântă singur.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Corul este un grup de copii care cântă împreună același cântec. Clasa noastră poate fi un cor!', s: { obiecte: rand([['c1', '👧'], ['c2', '👦'], ['c3', '🧒'], ['c4', '👧'], ['c5', '👦']], 160, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'În cor, vocile se unesc ca firele unei funii. Fiecare voce contează, dar nimeni nu strigă peste ceilalți.' },
  { c: 'B', q: { text: 'Ce este corul?', var: ['un grup care cântă', 'un singur copil', 'un instrument'], corect: 'un grup care cântă', bine: 'Bravo! Corul cântă împreună același cântec.', rau: 'Corul este un grup de copii care cântă împreună.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Putem cânta și pe rând. Ne împărțim în două grupe. Grupa întâi cântă un vers, iar grupa a doua îi răspunde.', s: { obiecte: GRUPE } },
  { c: 'B', poza: 'arata', t: 'Uite un cântec de întrebare și răspuns. Grupa întâi: Cine bate la fereastră? Grupa a doua: Vântul serii, vântul serii!', s: { obiecte: [...GRUPE, ...coloanaCuv([['v1', 'Cine bate la fereastră?'], ['v2', 'Vântul serii, vântul serii!']], 210, {}, 80)] } },
  { c: 'C', poza: 'bucuros', t: 'E ca o discuție, dar cântată!' },
  { c: 'B', poza: 'arata', t: 'Exact! La fel cântă solistul cu corul. Solistul întreabă: Cine cântă dimineața? Corul răspunde: Cocoșul din curte!', s: { obiecte: [{ k: 'solist', e: '🧑‍🎤', x: 150, y: 130, m: 100, l: 'solistul' }, { k: 'cor', e: '👧👦🧒', x: 450, y: 130, m: 70, l: 'corul' }, { k: 'cocos', e: '🐓', x: 312, y: 300, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Grupa care nu cântă ascultă cu atenție și intră la timp, fără să piardă rândul.' },
  { c: 'B', q: { text: 'Ce face grupa care nu cântă?', var: ['ascultă și așteaptă', 'vorbește', 'cântă alt cântec'], corect: 'ascultă și așteaptă', bine: 'Corect! Așa intră la timp, când îi vine rândul.', rau: 'Grupa care nu cântă ascultă și își așteaptă rândul.' } },
  { c: 'B', q: { text: 'Grupa întâi a cântat întrebarea. Cine răspunde?', var: ['grupa a doua', 'tot grupa întâi', 'nimeni'], corect: 'grupa a doua', bine: 'Bravo! Grupele cântă pe rând.', rau: 'Răspunde grupa a doua: grupele cântă pe rând.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: solistul cântă singur, corul cântă împreună, iar grupele cântă pe rând și se ascultă.', s: { obiecte: [], card: { titlu: '⭐ Solist și cor', randuri: ['Solistul cântă singur', 'Corul cântă împreună', 'Grupele cântă pe rând'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Solistul cântă singur, corul cântă împreună, iar grupele cântă pe rând: una întreabă, cealaltă răspunde.' });
  return [
    e('Copilul care cântă singur se numește...', null, 'solist', ['cor', 'spectator']),
    e('Un grup care cântă împreună același cântec este...', null, 'corul', ['solistul', 'toba']),
    e('Când cântă solistul, ceilalți...', null, 'ascultă în liniște', ['vorbesc', 'cântă peste el']),
    e('Când cântăm în două grupe, grupele cântă...', null, 'pe rând', ['fără să asculte', 'niciodată']),
    e('În cor, vocea mea...', null, 'se unește cu celelalte', ['le acoperă pe celelalte', 'tace mereu']),
    e('Solistul întreabă, iar corul...', null, 'răspunde', ['pleacă', 'adoarme']),
  ];
}
