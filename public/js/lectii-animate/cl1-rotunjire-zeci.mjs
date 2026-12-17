// Matematică și explorarea mediului, clasa I: Rotunjim la zeci (5 se rotunjește în sus) și estimăm rezultatul unui calcul. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-rotunjire-zeci', titlu: 'Rotunjim la zeci și estimăm', icon: '🎯', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-rotunjire-zeci'] };
export const CAPITOLE = ['Pornim', 'Zecea cea mai apropiată', 'Cifra 5', 'Estimăm', 'Regula'];

// o bucată din axa numerelor, de la o zece la următoarea; zecile întregi sunt albastre,
// `ales` = numărul de rotunjit (galben), `lum` = pașii făcuți
const axa = (de, { ales = null, lum = [], y = 130 } = {}) => Array.from({ length: 11 }, (_, i) => ({
  k: `a${i}`, w: String(de + i), box: true, m: 24, x: Math.round(312 + (i - 5) * 54), y,
  bg: de + i === ales ? '#fde68a' : i % 10 === 0 ? '#bfdbfe' : '#fffbea', lumina: lum.includes(de + i),
}));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm să rotunjim numerele la zeci. Așa aflăm repede cam cât face un calcul.' },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă să rotunjești un număr?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Înseamnă să găsim zecea întreagă cea mai apropiată. Uite numărul douăzeci și trei pe axă. El stă între douăzeci și treizeci.', s: { obiecte: axa(20, { ales: 23 }) } },
  { c: 'B', poza: 'arata', t: 'De la douăzeci și trei până la douăzeci sunt trei pași. Până la treizeci sunt șapte pași. Douăzeci este mai aproape!', s: { obiecte: axa(20, { ales: 23, lum: [20, 21, 22] }), creta: ['23 → 20'], cretaY: 250 } },
  { c: 'B', q: { text: 'La ce zece rotunjim 28?', rostit: 'La ce zece rotunjim numărul douăzeci și opt?', var: [20, 30], corect: 30, bine: 'Bravo! De la douăzeci și opt până la treizeci sunt doar doi pași.', rau: 'Douăzeci și opt este la doar doi pași de treizeci. Rotunjim la treizeci.' }, s: { obiecte: axa(20, { ales: 28 }), creta: ['28 → ?'] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și douăzeci și cinci? Stă fix la mijloc!', s: { obiecte: axa(20, { ales: 25 }), creta: ['25 → ?'] } },
  { c: 'B', poza: 'arata', t: 'Bună întrebare! Când unitățile sunt cinci, rotunjim în sus, la zecea mai mare. Douăzeci și cinci se rotunjește la treizeci.', s: { obiecte: axa(20, { ales: 25, lum: [26, 27, 28, 29, 30] }), creta: ['!25 → 30'] } },
  { c: 'B', poza: 'arata', t: 'Regula scurtă: ne uităm la unități. Zero, unu, doi, trei, patru: rotunjim în jos. Cinci, șase, șapte, opt, nouă: rotunjim în sus.', s: { obiecte: [{ k: 'jos', e: '⬇️', m: 50, x: 80, y: 110 }, ...[0, 1, 2, 3, 4].map((c, i) => ({ k: `c${c}`, w: String(c), box: true, m: 36, bg: '#bfdbfe', x: 170 + i * 85, y: 110 })), { k: 'sus', e: '⬆️', m: 50, x: 80, y: 220 }, ...[5, 6, 7, 8, 9].map((c, i) => ({ k: `c${c}`, w: String(c), box: true, m: 36, bg: '#fecaca', x: 170 + i * 85, y: 220 }))], creta: [] } },
  { c: 'B', q: { text: 'Rotunjește la zeci: 64', rostit: 'Rotunjește la zeci numărul șaizeci și patru.', var: [60, 70, 65], corect: 60, bine: 'Corect! Unitățile sunt patru, deci rotunjim în jos, la șaizeci.', rau: 'Unitățile sunt patru. La zero, unu, doi, trei, patru rotunjim în jos: șaizeci.' }, s: { obiecte: axa(60, { ales: 64 }) } },
  { c: 'B', q: { text: 'Rotunjește la zeci: 85', rostit: 'Rotunjește la zeci numărul optzeci și cinci.', var: [80, 90], corect: 90, bine: 'Bravo! Unitățile sunt cinci, deci rotunjim în sus, la nouăzeci.', rau: 'Când unitățile sunt cinci, rotunjim în sus: nouăzeci.' }, s: { obiecte: axa(80, { ales: 85 }) } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'La ce ne folosește rotunjirea?', s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Ne ajută să estimăm, adică să aflăm cam cât face un calcul. La magazin, o minge costă treizeci și opt de lei, iar o carte costă douăzeci și unu de lei.', s: { obiecte: [{ k: 'minge', e: '⚽', l: '38 lei', m: 60, x: 200, y: 90 }, { k: 'carte', e: '📕', l: '21 lei', m: 60, x: 424, y: 90 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Rotunjim: treizeci și opt e aproape de patruzeci, iar douăzeci și unu e aproape de douăzeci. Patruzeci plus douăzeci fac șaizeci. Avem nevoie de cam șaizeci de lei.', s: { creta: ['38 → 40', '21 → 20', '!40 + 20 = 60'], cretaY: 190 } },
  { c: 'C', poza: 'bucuros', t: 'Și dacă socotesc exact, ies cincizeci și nouă de lei. Foarte aproape!', s: { creta: ['!40 + 20 = 60', '38 + 21 = 59'], cretaY: 190 } },
  { c: 'B', q: { text: 'Cam cât fac 49 + 32?', rostit: 'Rotunjim și estimăm. Cam cât fac patruzeci și nouă plus treizeci și doi?', var: [80, 60, 100], corect: 80, bine: 'Super! Patruzeci și nouă e aproape de cincizeci, treizeci și doi e aproape de treizeci. Cincizeci plus treizeci fac optzeci.', rau: 'Rotunjim: patruzeci și nouă devine cincizeci, treizeci și doi devine treizeci. Cincizeci plus treizeci fac optzeci.' }, s: { obiecte: [], creta: ['49 + 32 ≈ ?'], cretaY: 150 } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regula rotunjirii la zeci.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Rotunjim la zeci', randuri: ['Unități de la 0 la 4: rotunjim în jos.', 'Unități de la 5 la 9: rotunjim în sus.', '23 se rotunjește la 20, iar 25 la 30.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Uită-te la unități: de la 0 la 4 rotunjești în jos, de la 5 la 9 rotunjești în sus.' });
  return [
    e('Rotunjește la zeci: 42', 'Rotunjește la zeci numărul patruzeci și doi.', 40, [50, 45]),
    e('Rotunjește la zeci: 67', 'Rotunjește la zeci numărul șaizeci și șapte.', 70, [60, 65]),
    e('Rotunjește la zeci: 15', 'Rotunjește la zeci numărul cincisprezece.', 20, [10, 15]),
    e('Rotunjește la zeci: 91', 'Rotunjește la zeci numărul nouăzeci și unu.', 90, [100, 80]),
    e('Rotunjește la zeci: 76', 'Rotunjește la zeci numărul șaptezeci și șase.', 80, [70, 75]),
    e('Cam cât fac 19 + 31?', 'Rotunjește și estimează. Cam cât fac nouăsprezece plus treizeci și unu?', 50, [40, 70]),
  ];
}
