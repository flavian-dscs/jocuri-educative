// Matematică și explorarea mediului, clasa I: La piață; schimburi echivalente valoric; cumpărături și rest până la 100 de lei. Profesor: Cifo.
import { FINAL, nota } from './comun.mjs';

export const LECTIE = { id: 'cl1-schimburi-100', titlu: 'La piață: schimbăm, plătim și primim rest', icon: '🧺', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-schimburi-0-100'] };
export const CAPITOLE = ['Pornim', 'Schimbăm', 'Cumpărăm', 'Restul', 'Regula'];

// bancnotele: 1, 5, 10 lei cu helperul comun; 50 de lei (galbenă) și 100 de lei (albastră) le desenăm aici
const CULORI_MARI = { 50: '#fde68a', 100: '#bfdbfe' };
const bancnota = (k, v, x, y, m = 26) => (v <= 10 ? nota(k, v, x, y, m) : { k, w: `${v} LEI`, box: true, bg: CULORI_MARI[v], m, x, y });
const egal = (x, y) => ({ k: 'eg', w: '=', m: 44, x, y, c: '#fff' });
// marfa de pe tarabă, cu prețul pe un cartonaș dedesubt
const marfa = (k, e, pret, x, y = 100) => [{ k, e, x, y, m: 80 }, { k: k + 'p', w: `${pret} lei`, box: true, m: 22, x, y: y + 80, bg: '#fef9c3' }];
const TARABA = [...marfa('ro', '🍅', 25, 140), ...marfa('br', '🧀', 40, 312), ...marfa('pe', '🍉', 30, 484)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi mergem la piață! Cumpărăm, plătim și primim rest, cu sume până la o sută de lei.' },
  { c: 'C', poza: 'bucuros', t: 'Eu duc coșul!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'O bancnotă de zece lei o putem schimba pe două bancnote de cinci lei. Avem alte bancnote, dar aceeași sumă: zece lei.', s: { obiecte: [bancnota('a', 10, 140, 150, 32), egal(280, 150), bancnota('b', 5, 400, 150, 28), bancnota('c', 5, 530, 150, 28)] } },
  { c: 'B', poza: 'arata', t: 'La fel, o bancnotă de o sută de lei se schimbă pe două bancnote de cincizeci de lei, pentru că cincizeci plus cincizeci fac o sută.', s: { obiecte: [bancnota('a', 100, 140, 150, 32), egal(280, 150), bancnota('b', 50, 400, 150, 28), bancnota('c', 50, 530, 150, 28)], creta: ['100 = 50 + 50'], cretaY: 260 } },
  { c: 'B', q: { text: 'Câte bancnote de 10 lei primim pe o bancnotă de 50 de lei?', rostit: 'Câte bancnote de zece lei primim pe o bancnotă de cincizeci de lei?', var: [5, 10, 2], corect: 5, bine: 'Bravo! Zece, douăzeci, treizeci, patruzeci, cincizeci: cinci bancnote.', rau: 'Numărăm din zece în zece până la cincizeci: zece, douăzeci, treizeci, patruzeci, cincizeci. Sunt cinci bancnote.' }, s: { obiecte: [bancnota('a', 50, 312, 150, 36)], creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uite taraba. Roșiile costă douăzeci și cinci de lei, brânza costă patruzeci de lei, iar pepenele costă treizeci de lei.', s: { obiecte: TARABA } },
  { c: 'B', poza: 'arata', t: 'Cumpăr roșiile și pepenele. Adun prețurile: douăzeci și cinci plus treizeci fac cincizeci și cinci de lei.', s: { obiecte: [...marfa('ro', '🍅', 25, 200), ...marfa('pe', '🍉', 30, 424)], creta: ['25 + 30 = 55 de lei'], cretaY: 270 } },
  { c: 'B', q: { text: 'Cât costă împreună brânza și pepenele?', rostit: 'Brânza costă patruzeci de lei, pepenele costă treizeci de lei. Cât costă împreună?', var: [70, 10, 60], corect: 70, bine: 'Corect! Patruzeci plus treizeci fac șaptezeci de lei.', rau: 'Adunăm prețurile: patruzeci plus treizeci fac șaptezeci de lei.' }, s: { obiecte: [...marfa('br', '🧀', 40, 200), ...marfa('pe', '🍉', 30, 424)], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Roșiile și pepenele costă cincizeci și cinci de lei. Dau șaizeci de lei. Vânzătorul numără de la cincizeci și cinci până la șaizeci: mai sunt cinci lei. Acesta este restul.', s: { obiecte: [bancnota('a', 50, 200, 130, 30), bancnota('b', 10, 424, 130, 30)], creta: ['60 - 55 = 5 lei rest'], cretaY: 260 } },
  { c: 'B', q: { text: 'Un pepene costă 30 de lei. Dau 50 de lei. Cât rest primesc?', rostit: 'Un pepene costă treizeci de lei. Dau cincizeci de lei. Cât rest primesc?', var: [20, 80, 30], corect: 20, bine: 'Bravo! Cincizeci minus treizeci fac douăzeci de lei rest.', rau: 'Din banii dați scădem prețul: cincizeci minus treizeci fac douăzeci de lei.' }, s: { obiecte: [...marfa('pe', '🍉', 30, 200), bancnota('a', 50, 424, 130, 30)], creta: [] } },
  { c: 'B', q: { text: 'Am 100 de lei. Cumpăr brânză de 40 de lei. Câți lei îmi rămân?', rostit: 'Am o sută de lei. Cumpăr brânză de patruzeci de lei. Câți lei îmi rămân?', var: [60, 140, 50], corect: 60, bine: 'Corect! O sută minus patruzeci fac șaizeci de lei.', rau: 'Scădem zecile: zece zeci minus patru zeci fac șase zeci, adică șaizeci de lei.' }, s: { obiecte: [...marfa('br', '🧀', 40, 200), bancnota('a', 100, 424, 130, 30)] } },
  { c: 'C', poza: 'gandeste', t: 'Cum știu dacă îmi ajung banii?' },
  { c: 'B', poza: 'arata', t: 'Comparăm suma pe care o avem cu prețul. Dacă avem cât costă sau mai mult, ne ajung banii. Dacă avem mai puțin, nu ne ajung.', s: { obiecte: [], creta: ['prețul: 50 de lei', 'am 60 > 50: îmi ajung', 'am 40 < 50: nu-mi ajung'], cretaY: 140 } },
  { c: 'B', q: { text: 'Ai 50 de lei. Îți ajung pentru roșii de 25 de lei și un pepene de 30 de lei?', rostit: 'Ai cincizeci de lei. Îți ajung pentru roșii de douăzeci și cinci de lei și un pepene de treizeci de lei?', var: ['nu, nu-mi ajung', 'da, îmi ajung'], corect: 'nu, nu-mi ajung', bine: 'Corect! Douăzeci și cinci plus treizeci fac cincizeci și cinci de lei, mai mult decât cincizeci.', rau: 'Roșiile și pepenele costă cincizeci și cinci de lei. Cincizeci e mai puțin: nu ne ajung banii.' }, s: { obiecte: [...marfa('ro', '🍅', 25, 200), ...marfa('pe', '🍉', 30, 424)], creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: la piață adunăm prețurile, plătim, apoi verificăm restul.', s: { obiecte: [], creta: [], card: { titlu: '⭐ La piață', randuri: ['Schimbăm bani pe bani de aceeași valoare.', 'Adunăm prețurile: aflăm cât plătim.', 'Restul: ce am dat minus prețul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Adunăm prețurile. Restul: din banii dați scădem prețul.' });
  return [
    e('Pe ce schimbăm o bancnotă de 100 de lei?', 'Pe ce schimbăm o bancnotă de o sută de lei?', '50 lei + 50 lei', ['50 lei + 10 lei', '10 lei + 10 lei']),
    e('Merele costă 20 de lei, perele 15 lei. Cât plătim pe amândouă?', 'Merele costă douăzeci de lei, perele cincisprezece lei. Cât plătim pe amândouă?', 35, [5, 25]),
    e('Dau 50 de lei pentru o carte de 40 de lei. Cât rest primesc?', 'Dau cincizeci de lei pentru o carte de patruzeci de lei. Cât rest primesc?', 10, [90, 40]),
    e('Câte bancnote de 10 lei fac 100 de lei?', 'Câte bancnote de zece lei fac o sută de lei?', 10, [5, 50]),
    e('Am 80 de lei. Cumpăr o minge de 30 de lei. Câți lei îmi rămân?', 'Am optzeci de lei. Cumpăr o minge de treizeci de lei. Câți lei îmi rămân?', 50, [110, 40]),
    e('Ai 60 de lei. Îți ajung pentru o carte de 45 de lei?', 'Ai șaizeci de lei. Îți ajung pentru o carte de patruzeci și cinci de lei?', 'da', ['nu']),
  ];
}
