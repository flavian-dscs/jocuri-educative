// Matematică și explorarea mediului, clasa I: Adunarea și scăderea până la 20, fără trecere peste 10 (zecea stă pe loc). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-adunare-scadere-20', titlu: 'Adunăm și scădem până la 20, fără trecere peste 10', icon: '🧮', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-adunare-scadere-0-20-fara'] };
export const CAPITOLE = ['Pornim', 'Adunăm unitățile', 'Scădem unitățile', 'Cu zecea întreagă', 'Regula'];

// o zece (cartonaș albastru) și unități (bile galbene); ultimele `noi` sunt luminate, ultimele `luate` sunt tăiate;
// `taiZece` = luăm și zecea
const numar = (unit, { noi = 0, luate = 0, taiZece = false } = {}) => [
  { k: 'zece', w: '10', box: true, bg: '#bfdbfe', m: 40, x: 70, y: 110, tai: taiZece },
  ...Array.from({ length: unit }, (_, i) => ({ k: `u${i}`, e: '🟡', m: 38, x: 150 + i * 50, y: 110, lumina: i >= unit - noi && !luate, tai: i >= unit - luate })),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi adunăm și scădem până la douăzeci. Zecea stă pe loc, iar noi lucrăm doar cu unitățile.' },
  { c: 'C', poza: 'gandeste', t: 'Doisprezece plus cinci? E cam mult!', s: { obiecte: numar(2), creta: ['12 + 5 = ?'], cretaY: 220 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Doisprezece înseamnă o zece și două unități. Zecea stă cuminte, iar noi adunăm unitățile.', s: { obiecte: numar(2).map((o) => (o.k === 'zece' ? { ...o, l: '1 zece' } : o)) } },
  { c: 'B', poza: 'arata', t: 'Două unități plus cinci unități fac șapte unități. O zece și șapte unități fac șaptesprezece!', s: { obiecte: numar(7, { noi: 5 }), creta: ['2 + 5 = 7', '!12 + 5 = 17'] } },
  { c: 'B', q: { text: '13 + 4 = ?', rostit: 'Treisprezece plus patru. Cât fac?', var: [17, 16, 53], corect: 17, bine: 'Bravo! Trei plus patru fac șapte, deci treisprezece plus patru fac șaptesprezece.', rau: 'Zecea rămâne. Adunăm unitățile: trei plus patru fac șapte. Rezultatul este șaptesprezece.' }, s: { obiecte: numar(7, { noi: 4 }), creta: ['13 + 4 = ?'] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La scădere facem la fel. Optsprezece minus șase: zecea stă pe loc, iar din cele opt unități luăm șase.', s: { obiecte: numar(8, { luate: 6 }), creta: ['18 − 6 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Opt minus șase fac doi. Rămân o zece și două unități: doisprezece.', s: { creta: ['8 − 6 = 2', '!18 − 6 = 12'] } },
  { c: 'B', q: { text: '19 − 5 = ?', rostit: 'Nouăsprezece minus cinci. Cât fac?', var: [14, 15, 4], corect: 14, bine: 'Corect! Nouă minus cinci fac patru, deci rămân paisprezece.', rau: 'Zecea stă pe loc. Nouă minus cinci fac patru. O zece și patru unități: paisprezece.' }, s: { obiecte: numar(9, { luate: 5 }), creta: ['19 − 5 = ?'] } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Dar dacă iau toate unitățile? Cincisprezece minus cinci?', s: { obiecte: numar(5, { luate: 5 }), creta: ['15 − 5 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Atunci rămâne doar zecea: cincisprezece minus cinci fac zece. Iar dacă luăm zecea, cincisprezece minus zece, rămân cinci unități.', s: { obiecte: numar(5, { taiZece: true }), creta: ['!15 − 5 = 10', '!15 − 10 = 5'] } },
  { c: 'B', q: { text: '10 + 6 = ?', rostit: 'Zece plus șase. Cât fac?', var: [16, 4, 60], corect: 16, bine: 'Bravo! O zece și șase unități fac șaisprezece.', rau: 'O zece și șase unități: șaisprezece.' }, s: { obiecte: numar(6, { noi: 6 }), creta: ['10 + 6 = ?'] } },
  { c: 'B', q: { text: '14 + 5 = ?', rostit: 'Paisprezece plus cinci. Cât fac?', var: [19, 18, 9], corect: 19, bine: 'Perfect! Patru plus cinci fac nouă, deci paisprezece plus cinci fac nouăsprezece.', rau: 'Adunăm unitățile: patru plus cinci fac nouă. O zece și nouă unități: nouăsprezece.' }, s: { obiecte: numar(9, { noi: 5 }), creta: ['14 + 5 = ?'] } },
  { c: 'B', q: { text: '17 − 7 = ?', rostit: 'Șaptesprezece minus șapte. Cât fac?', var: [10, 7, 0], corect: 10, bine: 'Super! Am luat toate unitățile și a rămas zecea.', rau: 'Luăm toate cele șapte unități și rămâne doar zecea: zece.' }, s: { obiecte: numar(7, { luate: 7 }), creta: ['17 − 7 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Zecea stă pe loc, iar eu socotesc cu unitățile.', s: { creta: ['!17 − 7 = 10'] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: când nu trecem peste zece, lucrăm doar cu unitățile.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Până la 20, fără trecere', randuri: ['Zecea stă pe loc.', 'Adunăm sau scădem doar unitățile.', '12 + 5 = 17, iar 18 − 6 = 12.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Zecea stă pe loc. Adună sau scade doar unitățile.' });
  return [
    e('11 + 7 = ?', 'Unsprezece plus șapte. Cât fac?', 18, [17, 19]),
    e('16 + 3 = ?', 'Șaisprezece plus trei. Cât fac?', 19, [18, 13]),
    e('15 − 4 = ?', 'Cincisprezece minus patru. Cât fac?', 11, [12, 19]),
    e('19 − 9 = ?', 'Nouăsprezece minus nouă. Cât fac?', 10, [9, 11]),
    e('13 + 6 = ?', 'Treisprezece plus șase. Cât fac?', 19, [18, 20]),
    e('18 − 10 = ?', 'Optsprezece minus zece. Cât fac?', 8, [10, 28]),
  ];
}
