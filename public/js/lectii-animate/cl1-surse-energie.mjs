// Matematică și explorarea mediului, clasa I: Surse de energie: soarele, apa, vântul (nu se termină), cărbunii, petrolul (se termină); economisirea energiei. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-surse-energie', titlu: 'Surse de energie', icon: '🌬️', clasa: 1, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-matematica-surse-energie'] };
export const CAPITOLE = ['Pornim', 'Soare, vânt, apă', 'Cărbuni și petrol', 'Economisim', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a') => ({ k, w, box: true, m: 22, x, y, bg });
const lant = (a, b, c) => [{ k: 'l1', e: a[0], l: a[1], x: 110, y: 150, m: 90 }, { k: 'l2', w: '➜', x: 215, y: 150, m: 40 }, et('l3', b, 312, 150, '#bfdbfe'), { k: 'l4', w: '➜', x: 409, y: 150, m: 40 }, { k: 'l5', e: c[0], l: c[1], x: 514, y: 150, m: 90 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm de unde vine energia pe care o folosim. Locurile din care o luăm se numesc surse de energie.' },
  { c: 'C', poza: 'gandeste', t: 'Electricitatea din priză de unde vine?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ea este făcută în centrale, din mai multe surse. Prima sursă este Soarele. Panourile solare prind lumina și fac din ea electricitate.', s: { obiecte: lant(['☀️', 'Soarele'], 'panou solar', ['💡', 'electricitate']) } },
  { c: 'B', poza: 'arata', t: 'Vântul este și el o sursă. Pe vremuri, morile de vânt măcinau grâul. Azi, turbinele de vânt, cu elice mari, fac electricitate.', s: { obiecte: lant(['🌬️', 'vântul'], 'turbină de vânt', ['💡', 'electricitate']) } },
  { c: 'B', poza: 'arata', t: 'Și apa care curge are putere. Ea învârte roata morii de apă sau turbinele unei hidrocentrale, la un baraj.', s: { obiecte: lant(['🌊', 'apa'], 'hidrocentrală', ['💡', 'electricitate']) } },
  { c: 'B', q: { text: 'Ce învârte elicele unei turbine de vânt?', var: ['vântul', 'lumina Lunii', 'zăpada'], corect: 'vântul', bine: 'Bravo! Vântul învârte elicele, iar turbina face electricitate.', rau: 'Turbina de vânt este învârtită de vânt.' } },
  { c: 'B', poza: 'arata', t: 'Soarele, vântul și apa nu se termină. Ele se numesc surse regenerabile, adică se refac mereu. Și nu murdăresc aerul.', s: { obiecte: rand([['r1', '☀️', 'Soarele'], ['r2', '🌬️', 'vântul'], ['r3', '🌊', 'apa']], 130, { m: 90 }), creta: ['regenerabile = nu se termină'], cretaY: 290 } },
  { c: 'B', q: { text: 'Care sursă de energie nu se termină?', var: ['Soarele', 'cărbunele', 'petrolul'], corect: 'Soarele', bine: 'Corect! Soarele strălucește în fiecare zi.', rau: 'Cărbunele și petrolul se termină. Soarele, vântul și apa nu.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cărbunii și petrolul sunt scoși din adâncul pământului. Când îi ardem, dau multă căldură, iar din ea se face electricitate.', s: { obiecte: rand([['n1', '⛏️', 'cărbunii'], ['n2', '🛢️', 'petrolul'], ['n3', '🔥', 'căldură']], 150, { m: 90 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Din petrol se face benzina pentru mașini. Dar cărbunii și petrolul se vor termina într-o zi, iar fumul lor murdărește aerul.', s: { obiecte: rand([['n2', '🛢️', 'petrolul'], ['n4', '⛽', 'benzina'], ['n5', '🏭', 'fum']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce se face din petrol?', var: ['benzina', 'laptele', 'nisipul'], corect: 'benzina', bine: 'Bravo! Mașinile merg cu benzină, făcută din petrol.', rau: 'Din petrol se face benzina pentru mașini.' } },
  { c: 'B', q: { text: 'Ce sursă se va termina într-o zi?', var: ['petrolul', 'vântul', 'Soarele'], corect: 'petrolul', bine: 'Corect! Petrolul și cărbunii se termină.', rau: 'Vântul și Soarele nu se termină. Petrolul, da.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Energia nu trebuie risipită. Stingem lumina, închidem robinetul de apă caldă, iar când se poate, mergem pe jos sau cu bicicleta.', s: { obiecte: rand([['e1', '💡', 'stingem lumina'], ['e2', '🚰', 'închidem robinetul'], ['e3', '🚲', 'bicicleta']], 150, { m: 84 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu merg la școală pe jos. Așa nu ardem benzină!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: Soarele, vântul și apa nu se termină. Cărbunii și petrolul se termină, de aceea economisim energia.', s: { obiecte: [], card: { titlu: '⭐ Surse de energie', randuri: ['Soarele, vântul, apa: nu se termină.', 'Cărbunii, petrolul: se termină.', 'Economisim energia!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Soarele, vântul și apa nu se termină. Cărbunii și petrolul se termină.' });
  return [
    e('Ce fac panourile solare din lumină?', 'electricitate', ['apă', 'vânt']),
    e('Ce învârtea roata morii de apă?', 'apa care curge', ['Luna', 'zăpada']),
    e('Care sursă de energie se termină?', 'cărbunii', ['vântul', 'Soarele']),
    e('Ce se face din petrol?', 'benzina', ['făina', 'laptele']),
    e('Ce surse nu murdăresc aerul?', 'Soarele și vântul', ['cărbunii și petrolul']),
    e('Cum economisim energia?', 'stingem lumina', ['lăsăm lumina aprinsă', 'lăsăm televizorul pornit']),
  ];
}
