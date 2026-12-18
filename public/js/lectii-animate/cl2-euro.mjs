// Matematică și explorarea mediului, clasa a II-a: Euro și cenții; bancnotele și monedele euro; 1 euro = 100 de cenți; sume și rest (fără curs de schimb). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-euro', titlu: 'Euro și cenții', icon: '💶', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-euro'] };
export const CAPITOLE = ['Pornim', 'Euro', 'Cenții', 'Socotim', 'Regula'];

// bancnotele euro, colorate cam ca cele adevărate; sunt mai mari când valoarea e mai mare
const CULORI = { 5: '#e5e7eb', 10: '#fecaca', 20: '#bfdbfe', 50: '#fed7aa', 100: '#bbf7d0', 200: '#fde68a' };
const bancnota = (k, v, x, y, m = 24) => ({ k, w: `${v} €`, box: true, bg: CULORI[v], m, x, y });
const BANCNOTE = [5, 10, 20, 50, 100, 200].map((v, i) => bancnota(`b${v}`, v, [110, 250, 400, 140, 310, 490][i], i < 3 ? 100 : 220, 20 + i * 3));
// monedele: o monedă cu valoarea dedesubt
const moneda = (k, l, x, y, m = 50) => ({ k, e: '🪙', l, x, y, m });
const MONEDE = [['m1', '1 cent'], ['m2', '2 cenți'], ['m5', '5 cenți'], ['m10', '10 cenți'], ['m20', '20 de cenți'], ['m50', '50 de cenți']]
  .map(([k, l], i) => moneda(k, l, 70 + i * 97, 100))
  .concat([moneda('e1', '1 €', 220, 240, 64), moneda('e2', '2 €', 404, 240, 64)]);
const steag = ['🇮🇹', '🇫🇷', '🇩🇪', '🇬🇷'].map((e, i) => ({ k: `s${i}`, e, x: 130 + i * 121, y: 280, m: 64 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi plecăm în călătorie prin Europa și cunoaștem o monedă nouă: euro.' },
  { c: 'C', poza: 'gandeste', t: 'În România plătim cu lei. Ce este euro?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Euro este moneda folosită în multe țări din Europa, de exemplu în Italia, Franța, Germania sau Grecia. Semnul lui îl vezi pe tablă.', s: { obiecte: [{ k: 'semn', w: '€', m: 110, x: 312, y: 120, c: '#fde68a' }, ...steag] } },
  { c: 'B', poza: 'arata', t: 'Bancnotele euro sunt de cinci, zece, douăzeci, cincizeci, o sută și două sute de euro. Cu cât valoarea e mai mare, cu atât bancnota e mai mare.', s: { obiecte: BANCNOTE } },
  { c: 'B', q: { text: 'Care dintre aceste bancnote euro valorează cel mai mult?', var: [200, 100, 50], corect: 200, bine: 'Bravo! Bancnota de două sute de euro valorează cel mai mult.', rau: 'Două sute este cel mai mare număr: bancnota de două sute de euro valorează cel mai mult.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și euro are o parte mai mică: centul. Un euro are o sută de cenți, la fel cum un leu are o sută de bani.', s: { obiecte: [moneda('e1', '1 €', 312, 120, 100)], creta: ['1 euro = 100 de cenți', '1 leu = 100 de bani'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Monedele mici sunt de un cent, doi, cinci, zece, douăzeci și cincizeci de cenți. Monedele mari sunt de un euro și de doi euro.', s: { obiecte: MONEDE, creta: [] } },
  { c: 'B', q: { text: 'Câți cenți are un euro?', var: [100, 10, 50], corect: 100, bine: 'Corect! Un euro are o sută de cenți.', rau: 'Un euro are o sută de cenți, la fel cum un leu are o sută de bani.' } },
  { c: 'B', q: { text: 'Câte monede de 50 de cenți fac 1 euro?', rostit: 'Câte monede de cincizeci de cenți fac un euro?', var: [2, 5, 50], corect: 2, bine: 'Bravo! Cincizeci plus cincizeci fac o sută de cenți, adică un euro.', rau: 'Cincizeci de cenți plus cincizeci de cenți fac o sută de cenți: un euro. Sunt două monede.' }, s: { obiecte: [moneda('m50', '50 de cenți', 150, 140, 80), moneda('m50b', '50 de cenți', 290, 140, 80), { k: 'eg', w: '=', m: 44, x: 390, y: 140, c: '#fff' }, moneda('e1', '1 €', 490, 140, 90)] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'În Italia, o înghețată costă doi euro. O putem plăti cu o monedă de doi euro sau cu două monede de un euro.', s: { obiecte: [{ k: 'ing', e: '🍦', x: 150, y: 150, m: 110 }, { k: 'pret', w: '2 €', box: true, m: 26, x: 150, y: 260, bg: '#fef9c3' }, moneda('e2', '2 €', 340, 150, 80), moneda('e1', '1 €', 460, 150, 64), moneda('e1b', '1 €', 550, 150, 64)] } },
  { c: 'B', poza: 'arata', t: 'Numărăm banii ca la lei, de la valoarea cea mai mare. O bancnotă de zece euro, una de cinci și o monedă de doi euro fac șaptesprezece euro.', s: { obiecte: [bancnota('a', 10, 140, 130, 28), bancnota('b', 5, 320, 130, 26), moneda('e2', '2 €', 490, 130, 70)], creta: ['10 € + 5 € + 2 € = 17 €'], cretaY: 260 } },
  { c: 'B', q: { text: 'Câți euro sunt?', rostit: 'O bancnotă de douăzeci de euro, una de zece și una de cinci. Câți euro sunt?', var: [35, 25, 30], corect: 35, bine: 'Corect! Douăzeci, treizeci, treizeci și cinci de euro.', rau: 'Pornim de la douăzeci, adăugăm zece: treizeci. Apoi încă cinci: treizeci și cinci.' }, s: { obiecte: [bancnota('a', 20, 140, 130, 30), bancnota('b', 10, 320, 130, 28), bancnota('c', 5, 490, 130, 26)], creta: [] } },
  { c: 'B', q: { text: 'O pizza costă 8 €. Plătești cu o bancnotă de 10 €. Cât rest primești?', rostit: 'O pizza costă opt euro. Plătești cu o bancnotă de zece euro. Câți euro primești rest?', var: [2, 18, 8], corect: 2, bine: 'Bravo! Zece minus opt fac doi: primești doi euro rest.', rau: 'Din banii dați scădem prețul: zece minus opt fac doi euro.' }, s: { obiecte: [{ k: 'pz', e: '🍕', x: 200, y: 140, m: 110 }, { k: 'pret', w: '8 €', box: true, m: 26, x: 200, y: 250, bg: '#fef9c3' }, bancnota('a', 10, 440, 140, 32)] } },
  { c: 'C', poza: 'bucuros', t: 'Când merg în vacanță în Grecia, o să știu să număr banii!', s: { obiecte: [steag[3]] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce știm despre euro.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Euro și cenții', randuri: ['Euro este moneda multor țări din Europa.', 'Un euro are 100 de cenți.', 'Bancnote: de la 5 la 200 de euro.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Un euro are o sută de cenți. Numărăm banii de la valoarea cea mai mare.' });
  return [
    e('Câți cenți are 1 euro?', 'Câți cenți are un euro?', 100, [10, 1000]),
    e('Câte monede de 20 de cenți fac 1 euro?', 'Câte monede de douăzeci de cenți fac un euro?', 5, [2, 20]),
    e('50 de cenți + 50 de cenți = ?', 'Cincizeci de cenți plus cincizeci de cenți. Cât fac?', 'un euro', ['o sută de euro', 'zece cenți']),
    e('20 € + 20 € + 5 € = ? €', 'Douăzeci de euro plus douăzeci de euro plus cinci euro. Câți euro fac?', 45, [40, 25]),
    e('În care țară plătim cu euro?', null, 'în Italia', ['în România']),
    e('Ai 10 €. Cumperi o carte de 6 €. Câți euro îți rămân?', 'Ai zece euro. Cumperi o carte de șase euro. Câți euro îți rămân?', 4, [16, 6]),
  ];
}
