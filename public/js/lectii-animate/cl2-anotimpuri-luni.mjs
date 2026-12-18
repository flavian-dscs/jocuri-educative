// Matematică și explorarea mediului, clasa a II-a: Anotimpurile și lunile lor; ordinea (roata anului), ziua în care începe fiecare, semnele lor, câte zile are fiecare anotimp. Profesor: Cifo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-anotimpuri-luni', titlu: 'Roata anului: anotimpurile și lunile lor', icon: '🌍', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-anotimpuri-luni'] };
export const CAPITOLE = ['Pornim', 'Roata anului', 'Semnele', 'Câte zile', 'Regula'];

// roata anului: primăvara sus, vara în dreapta, toamna jos, iarna în stânga; dedesubt, ziua în care începe
const ROATA = [
  { k: 'pr', e: '🌸', l: 'primăvara · 1 martie', x: 312, y: 70, m: 64 },
  { k: 'va', e: '☀️', l: 'vara · 1 iunie', x: 500, y: 190, m: 64 },
  { k: 'to', e: '🍂', l: 'toamna · 1 septembrie', x: 312, y: 310, m: 64 },
  { k: 'ia', e: '⛄', l: 'iarna · 1 decembrie', x: 124, y: 190, m: 64 },
  { k: 'ro', e: '🔄', x: 312, y: 190, m: 70 },
];
// semnele anotimpurilor: două imagini pentru fiecare
const semne = (a, b, ea, eb) => [{ k: 's1', e: ea, l: a, x: 200, y: 150, m: 100 }, { k: 's2', e: eb, l: b, x: 424, y: 150, m: 100 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învârtim roata anului: anotimpurile, lunile lor și ziua în care începe fiecare.' },
  { c: 'C', poza: 'bucuros', t: 'Știu deja: fiecare anotimp are câte trei luni!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Bravo! Anotimpurile vin mereu în aceeași ordine, ca o roată: primăvara, vara, toamna, iarna, apoi iar primăvara.', s: { obiecte: ROATA } },
  { c: 'B', poza: 'arata', t: 'Fiecare anotimp începe în prima zi a unei luni. Primăvara începe pe întâi martie, vara pe întâi iunie, toamna pe întâi septembrie, iar iarna pe întâi decembrie.', s: { obiecte: cu(ROATA, ['pr', 'va', 'to', 'ia'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe 1 martie primim mărțișoare. Ce anotimp începe atunci?', rostit: 'Pe întâi martie primim mărțișoare. Ce anotimp începe atunci?', var: ['primăvara', 'iarna', 'vara'], corect: 'primăvara', bine: 'Bravo! Pe întâi martie începe primăvara, odată cu mărțișorul.', rau: 'Martie este prima lună a primăverii. Pe întâi martie începe primăvara.' }, s: { obiecte: ROATA } },
  { c: 'B', q: { text: 'Ce anotimp vine după toamnă?', var: ['iarna', 'vara', 'primăvara'], corect: 'iarna', bine: 'Corect! După toamnă, roata ajunge la iarnă.', rau: 'Ordinea este: primăvara, vara, toamna, iarna. După toamnă vine iarna.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare anotimp are semnele lui. Primăvara înfloresc pomii și se întorc păsările călătoare. Vara e cald, iar zilele sunt lungi.', s: { obiecte: [...semne('primăvara', 'vara', '🌸', '🏖️')] } },
  { c: 'B', poza: 'arata', t: 'Toamna cad frunzele și se culeg fructele și legumele. Iarna e frig și ninge, iar zilele sunt scurte și nopțile lungi.', s: { obiecte: [...semne('toamna', 'iarna', '🍂', '❄️')] } },
  { c: 'B', q: { text: 'Se culeg strugurii și cad frunzele. Ce anotimp este?', var: ['toamna', 'primăvara', 'vara'], corect: 'toamna', bine: 'Bravo! Culesul strugurilor și frunzele care cad sunt semne de toamnă.', rau: 'Toamna se culeg strugurii și cad frunzele copacilor.' }, s: { obiecte: [{ k: 's1', e: '🍇', x: 220, y: 150, m: 100 }, { k: 's2', e: '🍁', x: 404, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Ziua Copilului este pe 1 iunie. În ce anotimp este?', rostit: 'Ziua Copilului este pe întâi iunie. În ce anotimp este?', var: ['vara', 'primăvara', 'toamna'], corect: 'vara', bine: 'Corect! Pe întâi iunie începe vara, chiar de Ziua Copilului.', rau: 'Iunie este prima lună a verii. Ziua Copilului este în prima zi de vară.' }, s: { obiecte: [{ k: 's1', e: '🎈', x: 312, y: 150, m: 110 }] } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Dacă fiecare anotimp are trei luni, au toate la fel de multe zile?', s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Nu chiar! Vara are iunie, cu treizeci de zile, plus iulie și august, cu câte treizeci și una. Treizeci plus treizeci și unu plus treizeci și unu fac nouăzeci și două de zile.', s: { obiecte: [], creta: ['vara: 30 + 31 + 31 = 92 de zile'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Iarna are decembrie și ianuarie, cu câte treizeci și una de zile, și februarie, cu douăzeci și opt. De obicei, iarna are nouăzeci de zile: este cel mai scurt anotimp.', s: { creta: ['vara: 30 + 31 + 31 = 92 de zile', 'iarna: 31 + 31 + 28 = 90 de zile'] } },
  { c: 'B', q: { text: 'Toamna are septembrie (30 de zile), octombrie (31) și noiembrie (30). Câte zile are toamna?', rostit: 'Toamna are septembrie, cu treizeci de zile, octombrie, cu treizeci și una, și noiembrie, cu treizeci. Câte zile are toamna?', var: [91, 90, 92], corect: 91, bine: 'Bravo! Treizeci plus treizeci și unu fac șaizeci și unu, plus treizeci fac nouăzeci și unu.', rau: 'Adunăm pe rând: treizeci plus treizeci și unu fac șaizeci și unu, plus treizeci fac nouăzeci și unu de zile.' }, s: { creta: ['vara: 30 + 31 + 31 = 92 de zile', 'iarna: 31 + 31 + 28 = 90 de zile', 'toamna: 30 + 31 + 30 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Iarna e cea mai scurtă, dar are Crăciunul și săniușul!', s: { obiecte: [{ k: 's1', e: '🛷', x: 312, y: 150, m: 110 }], creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte roata anului.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Anotimpurile și lunile', randuri: ['Primăvara, vara, toamna, iarna: câte 3 luni.', 'Încep pe întâi martie, iunie, septembrie, decembrie.', 'Iarna este cel mai scurt anotimp.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Primăvara începe pe întâi martie, vara pe întâi iunie, toamna pe întâi septembrie, iarna pe întâi decembrie.' });
  return [
    e('În ce zi începe vara?', null, 'întâi iunie', ['întâi iulie', 'întâi mai']),
    e('Ce anotimp vine după iarnă?', null, 'primăvara', ['vara', 'toamna']),
    e('Care este cel mai scurt anotimp?', null, 'iarna', ['vara', 'primăvara']),
    e('Înfloresc pomii și se întorc rândunelele. Ce anotimp este?', null, 'primăvara', ['toamna', 'iarna']),
    e('În ce anotimp este luna noiembrie?', null, 'toamna', ['iarna', 'vara']),
    e('Vara are 30 + 31 + 31 de zile. Câte zile are vara?', 'Vara are treizeci, plus treizeci și una, plus treizeci și una de zile. Câte zile are vara?', 92, [91, 90]),
  ];
}
