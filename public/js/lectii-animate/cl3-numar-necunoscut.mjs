// Matematică, clasa a III-a: Aflarea numărului necunoscut prin metoda balanței (la adunare și la scădere, numere până la 10 000) și prin mersul invers („m-am gândit la un număr”). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-numar-necunoscut', titlu: 'Numărul necunoscut: balanța și mersul invers', icon: '🕵️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-numar-necunoscut'] };
export const CAPITOLE = ['Pornim', 'Balanța', 'Mersul invers', 'Regula'];

// o balanță în echilibru: cartonașele de pe talerul stâng și de pe cel drept; `tai` = cartonașele scoase (tăiate)
const greutate = (k, w, x, y, alt = {}) => ({ k, w, box: true, bg: w === '?' ? '#fde68a' : '#fffbea', m: 32, x, y, ...alt });
const balanta = (stanga, dreapta, tai = []) => [
  { k: 'bal', e: '⚖️', m: 150, x: 312, y: 110 },
  ...stanga.map((w, i) => greutate(`st${i}`, w, 90 + i * 100, 220, { tai: tai.includes(`st${i}`) })),
  ...dreapta.map((w, i) => greutate(`dr${i}`, w, 434 + i * 100, 220, { tai: tai.includes(`dr${i}`) })),
];
// un lanț de operații: numărul, apoi pașii, apoi rezultatul; `lum` = pozițiile luminate
const lant = (bucati, lum = [], y = 120) => bucati.map((w, i) => ({ k: `l${i}`, w, box: i % 2 === 0, bg: w === '?' ? '#fde68a' : '#fffbea', c: i % 2 ? '#86efac' : undefined, m: i % 2 ? 26 : 32, x: Math.round((624 * (i + 1)) / (bucati.length + 1)), y, lumina: lum.includes(i) }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi aflăm numere necunoscute cu două unelte noi: balanța și mersul invers.' },
  { c: 'C', poza: 'gandeste', t: 'În clasa a doua am căutat numere ascunse în cutii. Ce mai e nou acum?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Imaginează-ți o balanță în echilibru. Pe un taler stă o cutie cu un număr necunoscut și o greutate de trei sute cincizeci. Pe celălalt taler stă o greutate de opt sute.', s: { obiecte: balanta(['?', '350'], ['800']), creta: ['? + 350 = 800'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Balanța rămâne în echilibru dacă luăm aceeași greutate de pe ambele talere. Luăm trei sute cincizeci din stânga și trei sute cincizeci din dreapta. În stânga rămâne doar cutia, iar în dreapta rămân patru sute cincizeci.', s: { obiecte: balanta(['?', '350'], ['800 − 350'], ['st1']), creta: ['? + 350 = 800', '? = 800 − 350', '!? = 450'], cretaY: 270 } },
  { c: 'B', q: { text: '? + 1200 = 3000', rostit: 'Pe balanță: un număr necunoscut plus o mie două sute, egal trei mii. Care este numărul?', var: [1800, 4200, 2200], corect: 1800, bine: 'Bravo! Luăm o mie două sute de pe ambele talere: trei mii minus o mie două sute egal o mie opt sute.', rau: 'Scoatem aceeași greutate de pe ambele talere: trei mii minus o mie două sute fac o mie opt sute.' }, s: { obiecte: balanta(['?', '1200'], ['3000']), creta: ['? + 1200 = 3000'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Balanța ne ajută și la scădere. Dacă dintr-un număr am scăzut cinci sute și au rămas două mii, punem la loc cele cinci sute, pe ambele talere. Numărul era două mii cinci sute.', s: { obiecte: balanta(['? − 500', '+ 500'], ['2000', '+ 500']), creta: ['? − 500 = 2000', '? = 2000 + 500', '!? = 2500'], cretaY: 270 } },
  { c: 'B', q: { text: '? − 750 = 1250', rostit: 'Un număr minus șapte sute cincizeci egal o mie două sute cincizeci. Care este numărul?', var: [2000, 500, 1900], corect: 2000, bine: 'Corect! O mie două sute cincizeci plus șapte sute cincizeci egal două mii.', rau: 'Adunăm la loc ce am scăzut: o mie două sute cincizeci plus șapte sute cincizeci fac două mii.' }, s: { obiecte: [], creta: ['? − 750 = 1250'], cretaY: 150 } },
  { c: 'B', q: { text: '4000 − ? = 2600', rostit: 'Patru mii minus un număr egal două mii șase sute. Care este numărul?', var: [1400, 6600, 1600], corect: 1400, bine: 'Bravo! Din patru mii am luat ceva și au rămas două mii șase sute. Am luat patru mii minus două mii șase sute, adică o mie patru sute.', rau: 'Numărul scăzut îl aflăm tot prin scădere: patru mii minus două mii șase sute egal o mie patru sute.' }, s: { creta: ['4000 − ? = 2600'] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Un coleg s-a gândit la un număr. A adunat două sute cincizeci, apoi a scăzut o sută și a obținut șase sute. Ce număr a ales?', s: { obiecte: lant(['?', '+ 250', '?', '− 100', '600']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pornim de la sfârșit și mergem înapoi, făcând operația opusă. Ultima operație a fost minus o sută, deci noi adunăm o sută: șase sute plus o sută fac șapte sute.', s: { obiecte: lant(['?', '+ 250', '700', '− 100', '600'], [2, 3]), creta: ['600 + 100 = 700'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Înainte s-a adunat două sute cincizeci, deci noi scădem două sute cincizeci: șapte sute minus două sute cincizeci fac patru sute cincizeci. Numărul ales era patru sute cincizeci!', s: { obiecte: lant(['450', '+ 250', '700', '− 100', '600'], [0, 1]), creta: ['600 + 100 = 700', '!700 − 250 = 450'] } },
  { c: 'B', poza: 'bucuros', t: 'Verificăm, mergând înainte: patru sute cincizeci plus două sute cincizeci fac șapte sute, iar șapte sute minus o sută fac șase sute. Corect!', s: { creta: ['450 + 250 = 700', '700 − 100 = 600 ✔'] } },
  { c: 'B', q: { text: 'Un număr: + 300, apoi − 500, dă 1000. Care este numărul?', rostit: 'M-am gândit la un număr. Am adunat trei sute, apoi am scăzut cinci sute și am obținut o mie. La ce număr m-am gândit?', var: [1200, 1800, 800], corect: 1200, bine: 'Bravo! O mie plus cinci sute fac o mie cinci sute, iar o mie cinci sute minus trei sute fac o mie două sute.', rau: 'Mergem înapoi: în loc de minus cinci sute adunăm cinci sute și obținem o mie cinci sute. În loc de plus trei sute scădem trei sute: o mie două sute.' }, s: { obiecte: lant(['?', '+ 300', '?', '− 500', '1000']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Mersul invers merge și cu înmulțirea, iar opusul ei este împărțirea. Un număr înmulțit cu trei, plus cinci, dă douăzeci și șase. Înapoi: douăzeci și șase minus cinci fac douăzeci și unu, iar douăzeci și unu împărțit la trei fac șapte.', s: { obiecte: lant(['7', '× 3', '21', '+ 5', '26'], [0]), creta: ['26 − 5 = 21', '!21 : 3 = 7'], cretaY: 230 } },
  { c: 'B', q: { text: 'Un număr × 4, apoi − 6, dă 30. Care este numărul?', rostit: 'M-am gândit la un număr, l-am înmulțit cu patru, am scăzut șase și am obținut treizeci. Ce număr era?', var: [9, 6, 24], corect: 9, bine: 'Perfect! Treizeci plus șase fac treizeci și șase, iar treizeci și șase împărțit la patru fac nouă.', rau: 'Mergem înapoi: treizeci plus șase fac treizeci și șase. Apoi împărțim la patru și obținem nouă.' }, s: { obiecte: lant(['?', '× 4', '?', '− 6', '30']), creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! La balanță fac același lucru pe ambele talere, iar la mersul invers pornesc de la sfârșit și fac operația opusă.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte cele două unelte de detectiv.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Numărul necunoscut', randuri: ['Balanța: ce facem pe un taler, facem și pe celălalt.', 'Un număr plus 350 egal 800: scădem, 800 − 350 = 450.', 'Mersul invers: pornim de la sfârșit și facem operația opusă.', 'Plus devine minus, minus devine plus, înmulțirea devine împărțire.', 'La sfârșit verificăm, mergând înainte.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pe balanță faci același lucru pe ambele talere. La mersul invers pornești de la sfârșit și faci operația opusă.' });
  return [
    e('? + 2500 = 7000', 'Un număr plus două mii cinci sute egal șapte mii. Care este numărul?', 4500, [9500, 5500]),
    e('? − 1300 = 2700', 'Un număr minus o mie trei sute egal două mii șapte sute. Care este numărul?', 4000, [1400, 3000]),
    e('9000 − ? = 4500', 'Nouă mii minus un număr egal patru mii cinci sute. Care este numărul?', 4500, [13500, 5500]),
    e('Balanță: ? + 600 = 1500', 'Pe balanță: un număr plus șase sute egal o mie cinci sute. Care este numărul?', 900, [2100, 1000]),
    e('Un număr: + 400, apoi − 200, dă 900. Care este numărul?', 'M-am gândit la un număr. Am adunat patru sute, am scăzut două sute și am obținut nouă sute. Ce număr era?', 700, [1100, 500]),
    e('Un număr × 5, apoi + 3, dă 38. Care este numărul?', 'M-am gândit la un număr, l-am înmulțit cu cinci, am adunat trei și am obținut treizeci și opt. Ce număr era?', 7, [8, 41]),
  ];
}
