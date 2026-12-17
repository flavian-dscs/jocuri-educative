// Matematică și explorarea mediului, clasa pregătitoare: Modele repetitive (obiecte, desene, numere); descoperirea intrusului. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-modele', titlu: 'Ce urmează? Modele care se repetă și intrusul', icon: '🔁', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-modele-repetitive'] };
export const CAPITOLE = ['Pornim', 'Modele', 'Cu numere', 'Intrusul', 'Regula'];

// un șir de emoji pe un rând; „?” la sfârșit, dacă cerem continuarea
const sir = (lista, { y = 150, m = 54, intrebare = false } = {}) => {
  const tot = intrebare ? [...lista, '?'] : lista;
  const pas = Math.min(80, Math.floor(560 / tot.length));
  return tot.map((e, i) => {
    const x = Math.round(312 + (i - (tot.length - 1) / 2) * pas);
    return e === '?' ? { k: `s${i}`, w: '?', box: true, m: 32, x, y, bg: '#fecaca' } : { k: `s${i}`, e, x, y, m };
  });
};

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi descoperim modele care se repetă și căutăm intrusul!' },
  { c: 'C', poza: 'gandeste', t: 'Ce este un model?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Un model este un șir în care ceva se repetă mereu la fel. Uite: măr, pară, măr, pară, măr, pară.', s: { obiecte: sir(['🍎', '🍐', '🍎', '🍐', '🍎', '🍐']) } },
  { c: 'B', q: { text: 'Ce urmează?', rostit: 'Roșu, albastru, roșu, albastru, roșu. Ce urmează?', var: ['🔵', '🔴', '🟡'], corect: '🔵', bine: 'Bravo! După roșu vine albastru.', rau: 'Roșu, albastru se repetă: după roșu vine albastru.' }, s: { obiecte: sir(['🔴', '🔵', '🔴', '🔵', '🔴'], { intrebare: true }) } },
  { c: 'B', q: { text: 'Ce urmează?', rostit: 'Stea, stea, lună, stea, stea, lună, stea, stea. Ce urmează?', var: ['🌙', '⭐'], corect: '🌙', bine: 'Corect! Două stele, apoi o lună.', rau: 'Modelul este: două stele, apoi o lună. Acum urmează luna.' }, s: { obiecte: sir(['⭐', '⭐', '🌙', '⭐', '⭐', '🌙', '⭐', '⭐'], { intrebare: true, m: 46 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Modele putem face și cu numere: unu, doi, unu, doi. Sau din doi în doi: doi, patru, șase, opt.', s: { obiecte: [], creta: ['1, 2, 1, 2, 1, 2', '2, 4, 6, 8'], cretaY: 130 } },
  { c: 'B', q: { text: '1, 2, 3, 1, 2, 3, 1, ?', rostit: 'Unu, doi, trei, unu, doi, trei, unu. Ce urmează?', var: [2, 3, 1], corect: 2, bine: 'Bravo! După unu vine doi.', rau: 'Se repetă unu, doi, trei. După unu vine doi.' }, s: { creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Intrusul este cel care nu se potrivește în grup. Uite: câine, pisică, iepure și o mașină! Mașina este intrusul, pentru că nu este animal.', s: { obiecte: [{ k: 'i1', e: '🐶', x: 150, y: 150, m: 70 }, { k: 'i2', e: '🐱', x: 260, y: 150, m: 70 }, { k: 'i3', e: '🐰', x: 370, y: 150, m: 70 }, { k: 'i4', e: '🚗', x: 480, y: 150, m: 70, lumina: true }] } },
  { c: 'B', q: { text: 'Care este intrusul?', rostit: 'Măr, banană, pară, minge. Care este intrusul?', var: ['⚽', '🍌', '🍐'], corect: '⚽', bine: 'Corect! Mingea nu este fruct.', rau: 'Mărul, banana și para sunt fructe. Mingea este intrusul.' }, s: { obiecte: sir(['🍎', '🍌', '🍐', '⚽'], { m: 70 }) } },
  { c: 'B', q: { text: 'Care este intrusul?', rostit: 'Triunghi, triunghi, cerc, triunghi. Care este intrusul?', var: ['🔵', '🔺'], corect: '🔵', bine: 'Bravo! Cercul nu este triunghi.', rau: 'Toate sunt triunghiuri, doar cercul nu: el este intrusul.' }, s: { obiecte: sir(['🔺', '🔺', '🔵', '🔺'], { m: 70 }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: găsim ce se repetă și continuăm. Intrusul este cel care nu se potrivește.', s: { obiecte: [], card: { titlu: '⭐ Modele și intrusul', randuri: ['Un model se repetă mereu la fel.', 'Găsim ce se repetă și continuăm.', 'Intrusul nu se potrivește în grup.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Caută bucata care se repetă. Intrusul e cel diferit de ceilalți.' });
  return [
    e('🌞🌧️🌞🌧️🌞 ?', 'Soare, ploaie, soare, ploaie, soare. Ce urmează?', '🌧️', ['🌞', '⛄']),
    e('🐱🐶🐶🐱🐶🐶🐱 ?', 'Pisică, câine, câine, pisică, câine, câine, pisică. Ce urmează?', '🐶', ['🐱', '🐭']),
    e('5, 10, 5, 10, 5, ?', 'Cinci, zece, cinci, zece, cinci. Ce urmează?', 10, [5, 15]),
    e('Care este intrusul? 🚗🚌🚲🍎', 'Mașină, autobuz, bicicletă, măr. Care este intrusul?', '🍎', ['🚌', '🚲']),
    e('Care este intrusul? 2, 4, 6, 7', 'Doi, patru, șase, șapte. Care este intrusul?', 7, [4, 6]),
    e('Care este intrusul? 🌹🌻🌷🐟', 'Trandafir, floarea-soarelui, lalea, pește. Care este intrusul?', '🐟', ['🌻', '🌷']),
  ];
}
