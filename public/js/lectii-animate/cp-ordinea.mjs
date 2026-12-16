// Comunicare în limba română, clasa pregătitoare: Povestea în ordine (întâi, apoi, la sfârșit). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-ordinea', titlu: 'Întâi, apoi, la sfârșit', icon: '🔢', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-intai-apoi-la-sfarsit'] };
export const CAPITOLE = ['Pornim', 'În ordine', 'Încearcă tu', 'Regula'];

// trei cadre ale unei povești, numerotate; `ascuns` = indicii cadrelor încă neafișate
const cadre = (k, lista, { ascuns = [], lumina = -1 } = {}) => lista.flatMap(([e, w], i) => (ascuns.includes(i) ? [] : [
  { k: `${k}${i}`, e, x: 130 + i * 182, y: 120, m: 100, lumina: i === lumina },
  { k: `${k}w${i}`, w, box: true, m: 24, x: 130 + i * 182, y: 245 },
]));
const SAMANTA = [['🌰', 'întâi'], ['🌱', 'apoi'], ['🌻', 'la sfârșit']];
const OU = [['🥚', 'întâi'], ['🐣', 'apoi'], ['🐥', 'la sfârșit']];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm să povestim lucrurile în ordine: întâi, apoi, la sfârșit.' },
  { c: 'C', poza: 'gandeste', t: 'De ce contează ordinea?' },
  { c: 'B', poza: 'arata', t: 'Pentru că altfel povestea nu are sens! Nu poți să mănânci tortul înainte să îl coci.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite povestea unei flori. Întâi, punem sămânța în pământ.', s: { obiecte: cadre('s', SAMANTA, { ascuns: [1, 2], lumina: 0 }) } },
  { c: 'B', poza: 'arata', t: 'Apoi, sămânța încolțește și crește o plantă mică.', s: { obiecte: cadre('s', SAMANTA, { ascuns: [2], lumina: 1 }) } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, se deschide o floarea-soarelui mare și frumoasă!', s: { obiecte: cadre('s', SAMANTA, { lumina: 2 }) } },
  { c: 'B', q: { text: 'Ce vine întâi?', rostit: 'Povestea puișorului. Ce vine întâi?', var: ['🐥', '🥚', '🐣'], corect: '🥚', bine: 'Bravo! Întâi este oul.', rau: 'Puișorul iese din ou, deci întâi este oul.' }, s: { obiecte: [{ k: 'p1', e: '🐣', x: 160, y: 140, m: 100 }, { k: 'p2', e: '🐥', x: 312, y: 140, m: 100 }, { k: 'p3', e: '🥚', x: 464, y: 140, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Așa e: întâi oul, apoi puiul iese din găoace, la sfârșit puișorul se plimbă prin curte.', s: { obiecte: cadre('o', OU) } },
  { cap: 2, c: 'C', poza: 'bucuros', t: 'Acum povestesc eu! Dimineața: întâi mă trezesc, apoi mă spăl pe dinți, la sfârșit plec la școală!', s: { obiecte: cadre('d', [['⏰', 'întâi'], ['🪥', 'apoi'], ['🎒', 'la sfârșit']]) } },
  { c: 'B', q: { text: 'Ce vine la sfârșit?', rostit: 'Omul de zăpadă. Întâi ninge, apoi facem omul de zăpadă. Ce se întâmplă la sfârșit, când iese soarele?', var: ['⛄', '🌨️', '💧'], corect: '💧', bine: 'Corect! La sfârșit, omul de zăpadă se topește.', rau: 'Când iese soarele, zăpada se topește: la sfârșit rămâne doar apă.' }, s: { obiecte: cadre('z', [['🌨️', 'întâi'], ['⛄', 'apoi'], ['☀️', 'la sfârșit']]) } },
  { c: 'B', q: { text: 'Ce faci întâi?', rostit: 'Vrei să mănânci o banană. Ce faci întâi?', var: ['o mănânc', 'o curăț', 'arunc coaja'], corect: 'o curăț', bine: 'Perfect! Întâi o curățăm, apoi o mâncăm, la sfârșit aruncăm coaja la gunoi.', rau: 'Întâi curățăm banana, abia apoi o mâncăm.' }, s: { obiecte: [{ k: 'ban', e: '🍌', x: 312, y: 140, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte cuvintele care pun povestea în ordine.', s: { obiecte: [], card: { titlu: '⭐ În ordine', randuri: ['Întâi: ce se întâmplă primul.', 'Apoi: ce urmează.', 'La sfârșit: cum se termină.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Gândește-te ce se întâmplă primul, ce urmează și cum se termină.' });
  return [
    e('Întâi? 🥚 🐣 🐥', 'Ce vine întâi: oul, puiul care iese sau puișorul?', '🥚', ['🐥', '🐣']),
    e('La sfârșit? 🌰 🌱 🌳', 'Ce vine la sfârșit: ghinda, planta mică sau copacul?', '🌳', ['🌰', '🌱']),
    e('Întâi? 🛁 🧼 🧴', 'Faci baie. Ce faci întâi: intri în cadă, te săpunești sau te ștergi?', '🛁', ['🧴', '🧼']),
    e('Plantăm 🌱 → ? → culegem 🧺', 'Întâi plantăm, la sfârșit culegem. Ce facem apoi, la mijloc?', 'udăm', ['culegem', 'plantăm']),
    e('La sfârșit? 🛏️ 📖 😴', 'Seara: te bagi în pat, citești o poveste, apoi ce faci la sfârșit?', '😴', ['🛏️', '📖']),
    e('Întâi? 🐛 🦋', 'Ce vine întâi: omida sau fluturele?', '🐛', ['🦋']),
  ];
}
