// Comunicare în limba română, clasa pregătitoare: Salutul (Bună dimineața, Bună ziua, Bună seara, La revedere). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-salutul', titlu: 'Bună dimineața! La revedere! Salutăm', icon: '👋', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-salutul'] };
export const CAPITOLE = ['Pornim', 'Salutul zilei', 'Pe cine salutăm', 'Regula'];

const scena = (e, w, x = 312, alt = {}) => [{ k: `e${w}`, e, x, y: 120, m: 110, ...alt }, { k: `w${w}`, w, box: true, m: 30, x, y: 250, ...alt }];
const ZIUA = [...scena('🌅', 'Bună dimineața!', 110), ...scena('☀️', 'Bună ziua!', 312), ...scena('🌙', 'Bună seara!', 514)].map((o) => (o.box ? { ...o, m: 22 } : o));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună dimineața, {nume}! Eu sunt Bipo. Ai observat? Te-am salutat! Azi învățăm cum salutăm.' },
  { c: 'C', poza: 'bucuros', t: 'Bună dimineața, Bipo!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Dimineața, când ajungem la școală, spunem: Bună dimineața!', s: { obiecte: scena('🌅', 'Bună dimineața!') } },
  { c: 'B', poza: 'arata', t: 'În timpul zilei spunem: Bună ziua! Iar seara spunem: Bună seara!', s: { obiecte: ZIUA } },
  { c: 'B', poza: 'arata', t: 'Când plecăm, spunem: La revedere! Iar înainte de culcare: Noapte bună!', s: { obiecte: [...scena('👋', 'La revedere!', 200), ...scena('🛏️', 'Noapte bună!', 424)] } },
  { c: 'B', q: { text: '🌙 Seara o întâlnești pe vecina. Ce îi spui?', rostit: 'Seara o întâlnești pe vecina. Ce îi spui?', var: ['Bună seara!', 'Bună dimineața!', 'La revedere!'], corect: 'Bună seara!', bine: 'Foarte bine! Seara spunem: Bună seara!', rau: 'Seara spunem: Bună seara!' }, s: { obiecte: [{ k: 'vec', e: '👵', x: 230, y: 140, m: 120 }, { k: 'luna', e: '🌙', x: 420, y: 100, m: 90 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe prieteni și pe colegi îi salutăm simplu: Bună! sau Salut! Iar la plecare le spunem: Pa!', s: { obiecte: [{ k: 'pr', e: '🧒👧', x: 312, y: 130, m: 110 }, { k: 'w1', w: 'Bună! Salut! Pa!', box: true, m: 30, x: 312, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'Pe cei mari, pe doamna învățătoare, pe bunici și pe vecini, îi salutăm cu: Bună ziua! Îi privim în ochi și zâmbim.', s: { obiecte: [{ k: 'mari', e: '👩‍🏫👴👵', x: 312, y: 130, m: 100 }, { k: 'w2', w: 'Bună ziua!', box: true, m: 30, x: 312, y: 260 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și când plec de la școală, pot să-i spun doamnei învățătoare: Pa?' },
  { c: 'B', poza: 'arata', t: 'Mai frumos este: La revedere! Pa le spunem prietenilor.' },
  { c: 'B', q: { text: '🏫 Pleci de la școală. Ce îi spui doamnei învățătoare?', rostit: 'Pleci de la școală. Ce îi spui doamnei învățătoare?', var: ['La revedere!', 'Pa!', 'Bună dimineața!'], corect: 'La revedere!', bine: 'Bravo! Celor mari le spunem: La revedere!', rau: 'Doamnei învățătoare îi spunem: La revedere!' }, s: { obiecte: [{ k: 'inv', e: '👩‍🏫', x: 312, y: 140, m: 130 }] } },
  { c: 'B', q: { text: '🧒 Îl întâlnești pe colegul tău în parc. Ce îi spui?', rostit: 'Îl întâlnești pe colegul tău în parc. Ce îi spui?', var: ['Salut!', 'La revedere!'], corect: 'Salut!', bine: 'Exact! Când ne întâlnim, îi spunem: Salut!', rau: 'Când ne întâlnim, salutăm: Salut! La revedere spunem când plecăm.' }, s: { obiecte: [{ k: 'col', e: '🧒', x: 230, y: 140, m: 120 }, { k: 'parc', e: '🌳', x: 420, y: 140, m: 110 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: salutăm mereu, cu zâmbetul pe buze.', s: { obiecte: [], card: { titlu: '⭐ Salutăm frumos', randuri: ['Dimineața: Bună dimineața!', 'Ziua: Bună ziua! Seara: Bună seara!', 'Când plecăm: La revedere!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Dimineața: Bună dimineața! Ziua: Bună ziua! Seara: Bună seara! La plecare: La revedere!' });
  return [
    e('🌅 Dimineața spunem:', 'Ce spunem dimineața?', 'Bună dimineața!', ['Bună seara!', 'Noapte bună!']),
    e('🌙 Seara spunem:', 'Ce spunem seara?', 'Bună seara!', ['Bună dimineața!', 'Bună ziua!']),
    e('👋 Când plecăm spunem:', 'Ce spunem când plecăm?', 'La revedere!', ['Bună ziua!', 'Bună dimineața!']),
    e('👵 O saluți pe bunica la prânz:', 'O saluți pe bunica la prânz. Ce îi spui?', 'Bună ziua!', ['Pa!', 'Bună seara!']),
    e('🧒 Îl saluți pe prietenul tău:', 'Cum îl saluți pe prietenul tău?', 'Salut!', ['La revedere!', 'Noapte bună!']),
    e('🛏️ Înainte de culcare spunem:', 'Ce spunem înainte de culcare?', 'Noapte bună!', ['Bună dimineața!', 'Bună ziua!']),
  ];
}
