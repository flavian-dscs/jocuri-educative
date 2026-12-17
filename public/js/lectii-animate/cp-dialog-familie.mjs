// Comunicare în limba română, clasa pregătitoare: Dialog despre familie, prieteni și animale (întrebăm și răspundem despre cei dragi). Profesor: Bipo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cp-dialog-familie', titlu: 'Dialog despre familie, prieteni și animale', icon: '👨‍👩‍👧', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-dialog-familie-prieteni-animale'] };
export const CAPITOLE = ['Pornim', 'Familia', 'Prietenii', 'Animalele', 'Regula'];

const FAMILIA = rand([['mama', '👩', 'mama'], ['tata', '👨', 'tata'], ['frate', '👦', 'fratele'], ['sora', '👧', 'sora']], 120, { m: 72 });
const BUNICI = rand([['bunica', '👵', 'bunica'], ['bunic', '👴', 'bunicul']], 260, { m: 66 });
const ANIMALE = rand([['pis', '🐱', 'pisica'], ['cat', '🐶', 'cățelul'], ['pes', '🐠', 'peștișorul'], ['ham', '🐹', 'hamsterul']], 140, { m: 76 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi stăm de vorbă despre cei dragi: familia, prietenii și animalele noastre.' },
  { c: 'C', poza: 'bucuros', t: 'Vreau să vă povestesc despre familia mea!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Familia este formată din mama, tata, frați și surori. Iar părinții mamei și ai tatălui sunt bunicii.', s: { obiecte: [...FAMILIA, ...BUNICI] } },
  { c: 'B', poza: 'arata', t: 'Eu întreb, tu răspunzi cu o propoziție întreagă. Cine este în familia ta?', s: { obiecte: [...FAMILIA, ...BUNICI] } },
  { c: 'C', poza: 'bucuros', t: 'În familia mea sunt mama, tata și frățiorul meu, Matei.', s: { obiecte: FAMILIA.filter((o) => o.k !== 'sora') } },
  { c: 'B', q: { text: 'Cine este mama mamei tale?', rostit: 'Cine este mama mamei tale?', var: ['bunica', 'sora', 'mătușa'], corect: 'bunica', bine: 'Bravo! Mama mamei este bunica.', rau: 'Mama mamei tale este bunica ta.' }, s: { obiecte: [...FAMILIA, ...BUNICI] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum despre prieteni. Ca să aflăm mai multe, punem întrebări: Cum îl cheamă? Ce vă place să faceți împreună?', s: { obiecte: [{ k: 'pr', e: '🧒', x: 230, y: 150, m: 100 }, { k: 'pr2', e: '👧', x: 394, y: 150, m: 100 }, { k: 'in', e: '💛', x: 312, y: 100, m: 50 }] } },
  { c: 'C', poza: 'bucuros', t: 'Prietena mea se numește Ioana. Ne place să desenăm împreună.', s: { obiecte: [{ k: 'pr', e: '🧒', x: 230, y: 150, m: 100 }, { k: 'pr2', e: '👧', x: 394, y: 150, m: 100 }, { k: 'in', e: '🖍️', x: 312, y: 100, m: 50 }] } },
  { c: 'B', q: { text: 'Ce întrebare pui ca să afli numele unui prieten?', rostit: 'Ce întrebare pui ca să afli numele unui prieten?', var: ['Cum te cheamă?', 'Cât e ceasul?', 'Ce mănânci?'], corect: 'Cum te cheamă?', bine: 'Corect! Cum te cheamă?', rau: 'Ca să aflăm numele, întrebăm: Cum te cheamă?' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Mulți copii au și un animal de companie. Tu ai? Cum se numește?', s: { obiecte: ANIMALE } },
  { c: 'C', poza: 'bucuros', t: 'Am o pisică. O cheamă Mițu și îi place laptele.', sunet: 'animale/pisica.mp3', s: { obiecte: ANIMALE.map((o) => (o.k === 'pis' ? { ...o, lumina: true } : o)) } },
  { c: 'B', q: { text: 'Ascultă! Ce animal se aude?', rostit: 'Ascultă! Ce animal se aude?', sunet: 'animale/caine.mp3', var: ['🐱', '🐶', '🐠'], corect: '🐶', bine: 'Bravo! Cățelul face ham-ham.', rau: 'Ham-ham face cățelul.' }, s: { obiecte: [{ k: 'u', e: '👂', x: 312, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Care propoziție spune ceva despre un animal?', rostit: 'Care propoziție spune ceva despre un animal?', var: ['Cățelul meu aleargă după minge.', 'Mama gătește.', 'Eu desenez.'], corect: 'Cățelul meu aleargă după minge.', bine: 'Corect! Este despre cățel.', rau: 'Cățelul este animalul: Cățelul meu aleargă după minge.' }, s: { obiecte: ANIMALE } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: când vorbim despre cei dragi, punem întrebări și răspundem cu propoziții întregi.', s: { obiecte: [], card: { titlu: '⭐ Vorbim despre cei dragi', randuri: ['Familia: mama, tata, frații, bunicii.', 'Întrebăm: Cum te cheamă? Ce îți place?', 'Răspundem cu propoziții întregi.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, extra = {}) => ({ q, var: [corect, ...alte], corect, ajutor: 'Gândește-te la familia ta și la întrebările pe care le punem.', ...extra });
  return [
    e('Cine este tatăl tatălui tău?', 'bunicul', ['fratele', 'unchiul']),
    e('Fiul mamei mele, în afară de mine, este:', 'fratele meu', ['bunicul meu', 'vecinul meu']),
    e('Ce întrebăm ca să aflăm ce îi place prietenului?', 'Ce îți place să faci?', ['Unde e strada?', 'Cât costă?']),
    e('Ascultă! Ce animal se aude?', '🐱', ['🐶', '🐮'], { sunet: 'animale/pisica.mp3', rostit: 'Ascultă! Ce animal se aude?' }),
    e('Care e un răspuns întreg?', 'Pisica mea se numește Mițu.', ['Mițu.', 'Da.']),
    e('Cum îi spunem unui prieten când pleacă?', 'La revedere!', ['Pleacă!', 'Gata!']),
  ];
}
