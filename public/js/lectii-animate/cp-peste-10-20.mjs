// Matematică și explorarea mediului, clasa pregătitoare: Adunarea și scăderea în concentrul 0–31 cu trecere peste ordin (peste 10, peste 20), cu suport intuitiv. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-peste-10-20', titlu: 'Adunăm și scădem trecând peste 10 și peste 20', icon: '🍎', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-adunare-scadere-0-31-cu'] };
export const CAPITOLE = ['Pornim', 'Peste 10', 'Scădem', 'Peste 20', 'Regula'];

// câte zece pe un rând, ca în cutia de zece: [emoji, câte, {tai}]...
function celule(grupe, y0 = 70) {
  const out = [];
  let i = 0;
  for (const [e, n, alt = {}] of grupe)
    for (let j = 0; j < n; j++, i++) out.push({ k: `c${i}`, e, x: Math.round(312 + ((i % 10) - 4.5) * 52), y: y0 + Math.floor(i / 10) * 62, m: 40, ...(alt.tai && j >= n - alt.tai ? { tai: true } : {}) });
  return out;
}

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi adunăm și scădem trecând peste zece și peste douăzeci, cu ajutorul obiectelor.' },
  { c: 'C', poza: 'gandeste', t: 'Peste zece? Cum trecem?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Avem opt mere roșii și mai primim cinci verzi. Așezăm merele câte zece pe un rând.', s: { obiecte: celule([['🍎', 8], ['🍏', 5]]) } },
  { c: 'B', poza: 'arata', t: 'Întâi completăm rândul până la zece: opt și cu două fac zece. Mai rămân trei: zece și cu trei fac treisprezece.', s: { obiecte: celule([['🍎', 8], ['🍏', 5]]), creta: ['8 + 5 = 8 + 2 + 3', '= 10 + 3 = 13'], cretaY: 230 } },
  { c: 'B', q: { text: '9 + 4 = ?', rostit: 'Nouă plus patru. Completează întâi rândul până la zece.', var: [12, 13, 14], corect: 13, bine: 'Bravo! Nouă și cu unu fac zece, și încă trei: treisprezece.', rau: 'Nouă și cu unu fac zece. Mai rămân trei: zece și cu trei fac treisprezece.' }, s: { obiecte: celule([['🍎', 9], ['🍏', 4]]), creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum scădem: treisprezece minus cinci. Luăm întâi trei, ca să rămână zece. Apoi mai luăm două: rămân opt.', s: { obiecte: celule([['🍎', 13, { tai: 5 }]]), creta: ['13 - 5 = 13 - 3 - 2', '= 10 - 2 = 8'], cretaY: 230 } },
  { c: 'B', q: { text: '12 - 4 = ?', rostit: 'Doisprezece minus patru. Întâi luăm doi, ca să rămână zece. Cât face?', var: [7, 8, 9], corect: 8, bine: 'Corect! Doisprezece minus doi fac zece, și minus încă doi fac opt.', rau: 'Luăm doi și rămân zece. Mai luăm doi: rămân opt.' }, s: { obiecte: celule([['🍎', 12, { tai: 4 }]]), creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La fel trecem și peste douăzeci. Optsprezece plus cinci: completăm până la douăzeci cu doi, apoi mai adăugăm trei. Fac douăzeci și trei.', s: { obiecte: celule([['🍎', 18], ['🍏', 5]], 60), creta: ['18 + 5 = 20 + 3 = 23'], cretaY: 270 } },
  { c: 'B', q: { text: '19 + 3 = ?', rostit: 'Nouăsprezece plus trei. Cât face?', var: [21, 22, 23], corect: 22, bine: 'Bravo! Nouăsprezece și cu unu fac douăzeci, și încă doi: douăzeci și doi.', rau: 'Nouăsprezece și cu unu fac douăzeci. Mai rămân doi: douăzeci și doi.' }, s: { obiecte: celule([['🍎', 19], ['🍏', 3]], 60), creta: [] } },
  { c: 'B', q: { text: '22 - 4 = ?', rostit: 'Douăzeci și doi minus patru. Întâi luăm doi, ca să ajungem la douăzeci. Cât face?', var: [17, 18, 19], corect: 18, bine: 'Corect! Douăzeci și doi minus doi fac douăzeci, minus încă doi fac optsprezece.', rau: 'Luăm doi și ajungem la douăzeci. Mai luăm doi: optsprezece.' }, s: { obiecte: celule([['🍎', 22, { tai: 4 }]], 60) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: când trecem peste zece sau peste douăzeci, ne oprim întâi la numărul rotund, apoi continuăm.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Trecem peste 10 și 20', randuri: ['Ne oprim întâi la 10 sau la 20.', '8 + 5 → 8 + 2 + 3 = 13', '13 - 5 → 13 - 3 - 2 = 8'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Completează întâi până la 10 sau 20, apoi adaugă (sau scoate) ce a rămas.' });
  return [
    e('7 + 5 = ?', null, 12, [11, 13]),
    e('9 + 2 = ?', null, 11, [10, 12]),
    e('14 - 6 = ?', 'Paisprezece minus șase. Cât face?', 8, [7, 9]),
    e('17 + 4 = ?', null, 21, [20, 22]),
    e('21 - 3 = ?', 'Douăzeci și unu minus trei. Cât face?', 18, [17, 19]),
    e('🍬 Ai 8 bomboane și mai primești 4. Câte ai acum?', 'Ai opt bomboane și mai primești patru. Câte ai acum?', 12, [11, 4]),
  ];
}
