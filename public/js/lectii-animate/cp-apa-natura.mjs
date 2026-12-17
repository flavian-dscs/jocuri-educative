// Matematică și explorarea mediului, clasa pregătitoare: Pământul; prezența apei în natură (precipitații, pâraie, râuri, lacuri, mare). Profesor: Labo.
// Sunetul ploii este în /audio/sunete/natura/.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cp-apa-natura', titlu: 'Apa în natură: ploaie, râuri, lacuri, mare', icon: '💧', clasa: 0, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-matematica-apa-in-natura'] };
export const CAPITOLE = ['Pornim', 'Din cer', 'Pe pământ', 'Avem grijă', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi pornim într-o călătorie prin natură, să vedem unde găsim apă.' },
  { c: 'C', poza: 'gandeste', t: 'Eu găsesc apă la robinet!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Și în natură e multă apă! Apa cade din nori: ca ploaie, ca zăpadă iarna, iar uneori ca grindină, bucățele mici de gheață. Ascultă ploaia!', sunet: 'natura/ploaie.mp3', s: { obiecte: rand([['p1', '🌧️', 'ploaie'], ['p2', '❄️', 'zăpadă'], ['p3', '🧊', 'grindină']], 150, { m: 84 }) } },
  { c: 'B', q: { text: 'Iarna, din nori cade:', rostit: 'Iarna, ce cade din nori?', var: ['zăpada', 'nisipul', 'frunzele'], corect: 'zăpada', bine: 'Bravo! Iarna apa cade din nori ca zăpadă.', rau: 'Când e frig, apa cade din nori ca zăpadă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe pământ, apa de ploaie curge în pâraie. Pâraiele se unesc și formează râuri. Apa stă și în lacuri, iar multe râuri ajung în mare.', s: { obiecte: rand([['r1', '🏞️', 'râul'], ['r2', '🚣', 'lacul'], ['r3', '🌊', 'marea']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Unde ajung multe râuri?', var: ['în mare', 'în nori', 'în pădure'], corect: 'în mare', bine: 'Corect! Multe râuri se varsă în mare.', rau: 'Râurile curg la vale și multe ajung în mare.' } },
  { c: 'B', poza: 'arata', t: 'Apa din râuri și din lacuri este dulce. Apa mării este sărată: dacă te scalzi în mare, simți gustul de sare.', s: { obiecte: [{ k: 'r1', e: '🏞️', l: 'apă dulce', x: 200, y: 150, m: 90 }, { k: 'r3', e: '🌊', l: 'apă sărată', x: 424, y: 150, m: 90 }] } },
  { c: 'B', q: { text: 'Cum este apa mării?', var: ['sărată', 'dulce'], corect: 'sărată', bine: 'Bravo! Apa mării este sărată.', rau: 'Apa mării are sare în ea: este sărată.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Apa este prețioasă: o bem, ne spălăm cu ea, iar plantele și animalele au nevoie de ea. Închidem robinetul și nu aruncăm gunoaie în râuri.', s: { obiecte: rand([['g1', '🚰', 'închidem robinetul'], ['g2', '🐟', 'apă curată']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu închid robinetul cât mă spăl pe dinți!' },
  { c: 'B', q: { text: 'Cum păstrăm apa curată?', var: ['nu aruncăm gunoaie în râu', 'aruncăm sticle în lac', 'lăsăm robinetul deschis'], corect: 'nu aruncăm gunoaie în râu', bine: 'Bravo! Râurile curate sunt casa peștilor.', rau: 'Gunoaiele murdăresc apa: nu le aruncăm în râuri și lacuri.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: apa cade din cer și curge pe pământ în pâraie, râuri, lacuri și mări. O păstrăm curată!', s: { obiecte: [], card: { titlu: '⭐ Apa în natură', randuri: ['Din cer: ploaie, zăpadă, grindină', 'Pe pământ: pârâu, râu, lac, mare', 'Păstrăm apa curată!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Apa cade din nori, curge în pâraie și râuri, stă în lacuri și ajunge în mare.' });
  return [
    e('Vara, din nori cade:', 'ploaia', ['zăpada', 'nisipul']),
    e('Unde este cea mai multă apă?', 'în mare', ['într-o baltă', 'într-un pahar']),
    e('Apa mării este:', 'sărată', ['dulce']),
    e('Pâraiele se unesc și formează:', 'un râu', ['un nor', 'un munte']),
    e('Bucățelele de gheață care cad din nori se numesc:', 'grindină', ['ploaie', 'ceață']),
    e('Cât ne spălăm pe dinți, robinetul:', 'îl închidem', ['îl lăsăm deschis']),
  ];
}
