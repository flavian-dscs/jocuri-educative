// Matematică și explorarea mediului, clasa I: Numerele de la 31 la 100: formare din zeci și unități, citire, scriere. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-numere-31-100', titlu: 'Numerele de la 31 la 100', icon: '🔢', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-numere-31-100'] };
export const CAPITOLE = ['Pornim', 'Formăm numere', 'Citim și scriem', 'Încearcă tu', 'Regula'];

// zecile: cartonașe albastre „10” pe rândul de sus; unitățile: bile galbene pe rândul de jos
const numar = (zeci, unit, { y = 70, lumU = false } = {}) => [
  ...Array.from({ length: zeci }, (_, i) => ({ k: `z${i}`, w: '10', box: true, bg: '#bfdbfe', m: 30, x: Math.round(312 + (i - (zeci - 1) / 2) * 64), y })),
  ...Array.from({ length: unit }, (_, i) => ({ k: `u${i}`, e: '🟡', m: 36, x: Math.round(312 + (i - (unit - 1) / 2) * 50), y: y + 75, lumina: lumU })),
];
// un număr pe un cartonaș, cu o etichetă dedesubt
const nr = (k, w, x, y, l, bg = '#fffbea') => ({ k, w, l, box: true, m: 44, bg, x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi formăm, citim și scriem numerele mari, de la treizeci și unu până la o sută.' },
  { c: 'C', poza: 'gandeste', t: 'Știu numerele până la treizeci și unu. Dar mai departe?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cartonașul albastru este o zece, iar bila galbenă este o unitate. Trei zeci și o unitate fac treizeci și unu. Mai punem o unitate: treizeci și doi.', s: { obiecte: numar(3, 2), creta: ['31, 32, 33, …'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Mergem mai departe, până la treizeci și nouă: trei zeci și nouă unități. Dacă mai vine o unitate, avem zece unități!', s: { obiecte: numar(3, 9), creta: ['39 + 1 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Zece unități le strângem într-o zece nouă. Acum avem patru zeci: patruzeci!', s: { obiecte: numar(4, 0), creta: ['!39 + 1 = 40'] } },
  { c: 'B', q: { text: 'Ce număr este?', rostit: 'Cinci zeci și șapte unități. Ce număr este?', var: [57, 75, 12], corect: 57, bine: 'Bravo! Cinci zeci și șapte unități fac cincizeci și șapte.', rau: 'Întâi zecile: cinci zeci înseamnă cincizeci. Apoi unitățile: șapte. Cincizeci și șapte.' }, s: { obiecte: numar(5, 7), creta: ['? zeci și ? unități'] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când scriem, punem întâi cifra zecilor, apoi cifra unităților. Șase zeci și patru unități se scriu așa: șase, apoi patru.', s: { obiecte: numar(6, 4), creta: ['6 zeci și 4 unități', '!64'] } },
  { c: 'B', poza: 'arata', t: 'Când citim, spunem întâi zecile, apoi cuvântul și, apoi unitățile: șaizeci și patru.', s: { obiecte: [nr('n1', '64', 312, 110, 'șaizeci și patru')], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci șaptezeci și cinci și cincizeci și șapte sunt la fel? Au aceleași cifre!', s: { obiecte: [nr('n1', '75', 200, 110), nr('n2', '57', 424, 110)] } },
  { c: 'B', poza: 'arata', t: 'Nu! Cifrele stau în alt loc. Șaptezeci și cinci are șapte zeci. Cincizeci și șapte are doar cinci zeci.', s: { obiecte: [nr('n1', '75', 200, 110, '7 zeci, 5 unități', '#bfdbfe'), nr('n2', '57', 424, 110, '5 zeci, 7 unități', '#fde68a')] } },
  { cap: 3, c: 'B', q: { text: 'Cum se scrie: nouăzeci și doi?', rostit: 'Cum se scrie numărul nouăzeci și doi?', var: [92, 29, 902], corect: 92, bine: 'Bravo! Nouă zeci și două unități: întâi nouă, apoi doi.', rau: 'Întâi scriem zecile: nouă, apoi unitățile: doi. Nouăzeci și doi.' }, s: { obiecte: [], creta: [] } },
  { c: 'B', q: { text: 'Câte unități are 48?', rostit: 'Câte unități are numărul patruzeci și opt?', var: [8, 4, 48], corect: 8, bine: 'Corect! Patruzeci și opt are patru zeci și opt unități.', rau: 'Cifra din dreapta arată unitățile: opt.' }, s: { obiecte: numar(4, 8, { lumU: true }) } },
  { c: 'B', q: { text: 'Ce număr are 7 zeci și 0 unități?', rostit: 'Ce număr are șapte zeci și zero unități?', var: [70, 7, 17], corect: 70, bine: 'Perfect! Șapte zeci și nicio unitate: șaptezeci.', rau: 'Șapte zeci se scriu cu șapte, iar zero unități, cu zero: șaptezeci.' }, s: { obiecte: numar(7, 0) } },
  { c: 'B', q: { text: 'Ce număr vine după 99?', rostit: 'Ce număr vine după nouăzeci și nouă?', var: [100, 90, 98], corect: 100, bine: 'Super! Nouă zeci și zece unități fac zece zeci: o sută.', rau: 'La nouăzeci și nouă mai adăugăm o unitate și ajungem la zece zeci: o sută.' }, s: { obiecte: numar(9, 9), creta: ['99 + 1 = ?'], cretaY: 260 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi zecile, apoi unitățile.', s: { creta: ['!99 + 1 = 100'] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: locul cifrei contează. În stânga stau zecile, în dreapta stau unitățile.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Numerele până la 100', randuri: ['Întâi scriem zecile, apoi unitățile.', '64 = 6 zeci și 4 unități.', '75 are 7 zeci, 57 are 5 zeci.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Prima cifră arată zecile, a doua arată unitățile.' });
  return [
    e('4 zeci + 6 unități = ?', 'Patru zeci și șase unități. Ce număr este?', 46, [64, 10]),
    e('Câte zeci are 83?', 'Câte zeci are numărul optzeci și trei?', 8, [3, 83]),
    e('Cum se scrie: cincizeci și nouă?', 'Cum se scrie numărul cincizeci și nouă?', 59, [95, 509]),
    e('9 zeci + 9 unități = ?', 'Nouă zeci și nouă unități. Ce număr este?', 99, [18, 90]),
    e('Câte unități are 60?', 'Câte unități are numărul șaizeci?', 0, [6, 60]),
    e('7 zeci + 3 unități = ?', 'Șapte zeci și trei unități. Ce număr este?', 73, [37, 10]),
  ];
}
