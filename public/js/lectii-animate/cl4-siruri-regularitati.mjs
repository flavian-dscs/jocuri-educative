// Matematică, clasa a IV-a: Șiruri, reguli și corespondențe între numere: numărarea cu pas dat până la 1 000 000 (crescător și
// descrescător, cu trecere peste ordin), descrierea regulii (primul termen + operația; reguli cu două operații), corespondențe între
// două mulțimi de numere (tabelul cu două rânduri, mașina de numere), o regularitate construită cu figuri. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-siruri-regularitati', titlu: 'Șiruri, reguli și corespondențe între numere', icon: '🔍', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-siruri-regularitati'] };
export const CAPITOLE = ['Pornim', 'Numărăm cu pas', 'Descriem regula', 'Corespondențe', 'Regula'];

// un șir de numere pe cartonașe, la distanțe egale; `dif` = ce scriem între doi vecini (de exemplu „+25 000”); `lum` = pozițiile luminate
// mărimea scrisului se micșorează pentru numerele lungi, ca să încapă pe tablă
const sir = (numere, { dif = [], y = 150, lum = [] } = {}) => {
  const x = (i) => Math.round((624 * (i + 1)) / (numere.length + 1));
  const lung = Math.max(...numere.map((n) => String(n).length));
  const m = Math.min(numere.length > 6 ? 30 : 36, Math.floor((624 / (numere.length + 1)) * 0.85 / (lung * 0.62)));
  return [
    ...numere.map((n, i) => ({ k: `n${i}`, w: String(n), box: true, bg: n === '?' ? '#fde68a' : '#fffbea', m, x: x(i), y, lumina: n === '?' || lum.includes(i) })),
    ...dif.map((d, i) => ({ k: `d${i}`, w: d, m: 20, c: '#86efac', x: Math.round((x(i) + x(i + 1)) / 2), y: y - 58 })),
  ];
};
// o corespondență: două rânduri de numere, fiecare număr de sus cu perechea lui dedesubt
const tabel = (sus, jos, { etSus, etJos, lum = [], y = 120 } = {}) => [
  { k: 'eS', w: etSus, m: 22, c: '#fde68a', x: 72, y },
  { k: 'eJ', w: etJos, m: 22, c: '#fde68a', x: 72, y: y + 110 },
  ...sus.map((n, i) => ({ k: `ts${i}`, w: String(n), box: true, bg: lum.includes(i) ? '#fde68a' : '#bfdbfe', m: 30, x: 175 + i * 95, y, lumina: lum.includes(i) })),
  ...sus.map((_, i) => ({ k: `ta${i}`, w: '↓', m: 26, c: '#86efac', x: 175 + i * 95, y: y + 55 })),
  ...jos.map((n, i) => ({ k: `tj${i}`, w: String(n), box: true, bg: n === '?' || lum.includes(i) ? '#fde68a' : '#bbf7d0', m: 30, x: 175 + i * 95, y: y + 110, lumina: n === '?' || lum.includes(i) })),
];
// o regularitate cu figuri: rândul n are 2n − 1 pătrățele
const randuri = (cate) => Array.from({ length: cate }, (_, i) => [
  { k: `rl${i}`, w: `rândul ${i + 1}`, m: 20, c: '#fde68a', x: 80, y: 60 + i * 75 },
  { k: `rp${i}`, e: '🟦'.repeat(2 * i + 1), m: 26, x: 320, y: 60 + i * 75 },
  { k: `rn${i}`, w: String(2 * i + 1), box: true, bg: '#fffbea', m: 26, x: 560, y: 60 + i * 75 },
]).flat();

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi lucrăm cu șiruri de numere mari, spunem regula unui șir în cuvinte și descoperim perechi de numere legate între ele.' },
  { c: 'C', poza: 'gandeste', t: 'În clasa a treia am găsit regula ascunsă a multor șiruri. Ce poate fi nou?' },
  { c: 'B', poza: 'arata', t: 'Trei lucruri noi. Numărăm cu pași uriași, până la un milion. Descriem regula exact, în cuvinte. Și descoperim corespondențe, adică perechi de numere legate printr-o regulă.', s: { obiecte: [], creta: ['pași uriași, până la 1 000 000', 'regula spusă exact, în cuvinte', 'corespondențe între numere'], cretaY: 110 } },

  // Numărăm cu pas
  { cap: 1, c: 'B', poza: 'arata', t: 'Numărăm cu pasul douăzeci și cinci de mii: douăzeci și cinci de mii, cincizeci de mii, șaptezeci și cinci de mii, o sută de mii. Pasul este diferența dintre doi vecini.', s: { obiecte: sir(['25 000', '50 000', '75 000', '100 000'], { dif: ['+25 000', '+25 000', '+25 000'] }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum pornim de la o sută douăzeci de mii, cu pasul cincisprezece mii. Adunăm cincisprezece mii de fiecare dată și obținem un șir crescător.', s: { obiecte: sir(['120 000', '135 000', '150 000'], { dif: ['+15 000', '+15 000'] }), creta: [] } },
  { c: 'B', q: { text: '120 000, 135 000, 150 000, ?', rostit: 'O sută douăzeci de mii, o sută treizeci și cinci de mii, o sută cincizeci de mii. Ce număr urmează?', var: ['165 000', '160 000', '151 000'], corect: '165 000', bine: 'Bravo! O sută cincizeci de mii plus cincisprezece mii egal o sută șaizeci și cinci de mii.', rau: 'Pasul este cincisprezece mii. O sută cincizeci de mii plus cincisprezece mii fac o sută șaizeci și cinci de mii.' }, s: { obiecte: sir(['120 000', '135 000', '150 000', '?'], { dif: ['+15 000', '+15 000', '?'] }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Putem număra și înapoi, în ordine descrescătoare. Pornim de la un milion, cu pasul două sute cincizeci de mii. Încă un pas după ultimul termen, și ajungem la zero.', s: { obiecte: sir(['1 000 000', '750 000', '500 000', '250 000'], { dif: ['−250 000', '−250 000', '−250 000'] }), creta: [] } },
  { c: 'B', q: { text: '506 000, 504 000, 502 000, ?', rostit: 'Cinci sute șase mii, cinci sute patru mii, cinci sute două mii. Ce număr urmează?', var: ['500 000', '503 000', '498 000'], corect: '500 000', bine: 'Corect! Șirul scade cu două mii. Cinci sute două mii minus două mii egal cinci sute de mii.', rau: 'Termenii scad, de fiecare dată cu două mii. Cinci sute două mii minus două mii fac cinci sute de mii.' }, s: { obiecte: sir(['506 000', '504 000', '502 000', '?']), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Mă încurc când trec peste o sută de mii. Ce urmează după nouăzeci și șapte de mii cinci sute, dacă pasul este o mie două sute cincizeci?' },
  { c: 'B', poza: 'arata', t: 'Adunăm pasul cu atenție, pe ordine. Obținem nouăzeci și opt de mii șapte sute cincizeci, apoi fix o sută de mii. Am trecut peste o sută de mii, iar numărul are acum șase cifre!', s: { obiecte: sir(['97 500', '98 750', '100 000'], { dif: ['+1 250', '+1 250'], lum: [2] }), creta: ['98 750 + 1 250 = 100 000'], cretaY: 270 } },

  // Descriem regula
  { cap: 2, c: 'B', poza: 'arata', t: 'Când descriem regula unui șir, spunem exact două lucruri: de unde pornește șirul și cum obținem fiecare termen din cel dinainte. Uite un exemplu.', s: { obiecte: sir(['4 000', '7 500', '11 000', '14 500'], { dif: ['+3 500', '+3 500', '+3 500'], y: 110 }), creta: ['Primul termen: 4 000', 'Regula: adunăm 3 500 la termenul dinainte'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Regula poate avea și două operații, una după alta. În șirul șapte, cincisprezece, treizeci și unu, șaizeci și trei, fiecare termen se dublează și apoi primește încă unu.', s: { obiecte: sir([7, 15, 31, 63], { dif: ['× 2 + 1', '× 2 + 1', '× 2 + 1'], y: 100 }), creta: ['7 × 2 + 1 = 15', '15 × 2 + 1 = 31', '31 × 2 + 1 = 63'], cretaY: 200 } },
  { c: 'B', q: { text: '5, 11, 23, 47. Ce regulă are șirul?', rostit: 'Cinci, unsprezece, douăzeci și trei, patruzeci și șapte. Ce regulă are acest șir?', var: ['dublăm, adunăm unu', 'adunăm șase', 'dublăm'], corect: 'dublăm, adunăm unu', bine: 'Bravo! Cinci ori doi plus unu fac unsprezece, unsprezece ori doi plus unu fac douăzeci și trei. Regula merge la toate perechile.', rau: 'Plus șase merge doar la primii doi termeni: unsprezece plus șase nu dă douăzeci și trei. Regula care merge peste tot este: dublăm și adunăm unu.' }, s: { obiecte: sir([5, 11, 23, 47], { dif: ['?', '?', '?'] }), creta: [] } },
  { c: 'B', q: { text: '3, 5, 9, 17, ?', rostit: 'Trei, cinci, nouă, șaptesprezece. Ce număr urmează?', var: [33, 34, 25], corect: 33, bine: 'Corect! Regula este: dublăm și scădem unu. Șaptesprezece ori doi fac treizeci și patru, minus unu, treizeci și trei.', rau: 'Fiecare termen se dublează și apoi pierde unu: trei ori doi minus unu fac cinci. Șaptesprezece ori doi minus unu fac treizeci și trei.' }, s: { obiecte: sir([3, 5, 9, 17, '?']), creta: [] } },

  // Corespondențe
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori avem două rânduri de numere legate între ele. Fiecărui număr de sus îi corespunde un număr de jos. Asta este o corespondență. Aici, un caiet costă patru lei.', s: { obiecte: tabel([1, 2, 3, 4, 5], [4, 8, 12, 16, 20], { etSus: 'caiete', etJos: 'lei' }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ca să găsim regula, căutăm drumul de la numărul de sus la perechea lui de jos. Aici înmulțim cu patru. Verificăm la toate perechile: trei ori patru fac doisprezece, cinci ori patru fac douăzeci.', s: { obiecte: tabel([1, 2, 3, 4, 5], [4, 8, 12, 16, 20], { etSus: 'caiete', etJos: 'lei', lum: [2, 4] }), creta: ['regula: × 4'], cretaY: 330 } },
  { c: 'C', poza: 'bucuros', t: 'Atunci zece caiete costă patruzeci de lei, și nu trebuie să mai continui tabelul!', s: { creta: ['regula: × 4', '!10 × 4 = 40'], cretaY: 330 } },
  { c: 'B', poza: 'arata', t: 'Exact! Acum o mașină de numere: intră un număr, iese altul. Fiecare număr care intră are perechea lui, care iese. Caută regula mașinii.', s: { obiecte: [{ k: 'masina', e: '⚙️', m: 44, x: 40, y: 340 }, ...tabel([3, 5, 8, 10], [10, 16, 25, 31], { etSus: 'intră', etJos: 'iese' })], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Trei ori trei fac nouă, și încă unu, zece. Cinci ori trei fac cincisprezece, și încă unu, șaisprezece. Regula este: înmulțim cu trei și adunăm unu!', s: { obiecte: [{ k: 'masina', e: '⚙️', m: 44, x: 40, y: 340 }, ...tabel([3, 5, 8, 10], [10, 16, 25, 31], { etSus: 'intră', etJos: 'iese', lum: [0, 1] })], creta: ['× 3 + 1'], cretaY: 340 } },
  { c: 'B', q: { text: 'Intră 20. Ce iese?', rostit: 'În aceeași mașină de numere intră douăzeci. Ce număr iese?', var: [61, 60, 23], corect: 61, bine: 'Bravo! Douăzeci ori trei fac șaizeci, și încă unu, șaizeci și unu.', rau: 'Regula mașinii este: înmulțim cu trei și adunăm unu. Douăzeci ori trei fac șaizeci, plus unu, șaizeci și unu.' }, s: { obiecte: [{ k: 'masina', e: '⚙️', m: 44, x: 40, y: 340 }, ...tabel([3, 5, 8, 10, 20], [10, 16, 25, 31, '?'], { etSus: 'intră', etJos: 'iese' })], creta: ['× 3 + 1'], cretaY: 340 } },
  { c: 'B', poza: 'arata', t: 'Putem construi o regularitate și cu figuri. Rândul unu are un pătrățel, rândul doi are trei, rândul trei are cinci. La fiecare rând nou punem încă două pătrățele.', s: { obiecte: randuri(4), creta: [] } },
  { c: 'B', q: { text: 'Câte pătrățele are rândul 5?', rostit: 'Câte pătrățele are rândul cinci?', var: [9, 10, 7], corect: 9, bine: 'Corect! Rândul patru are șapte, iar rândul cinci are încă două: nouă pătrățele.', rau: 'Fiecare rând are cu două pătrățele mai mult decât cel dinainte. Rândul patru are șapte, deci rândul cinci are nouă.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Spun de unde pornește șirul și ce operație se repetă. La corespondențe, caut drumul de la un număr la perechea lui și îl verific la toate perechile.', s: { obiecte: randuri(5), creta: [] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum lucrăm cu șiruri și corespondențe.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Șiruri și corespondențe', randuri: ['Numărăm cu pas dat, crescător sau descrescător.', 'Regula spune primul termen și cum îl aflăm pe următorul.', 'Regula poate avea două operații: dublăm și adunăm 1.', 'Corespondența leagă fiecare număr de perechea lui.', 'Verificăm regula la toate perechile.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Calculează pasul dintre vecini sau drumul de la un număr la perechea lui. Verifică regula la toate perechile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('300 000, 350 000, 400 000, ?', 'Trei sute de mii, trei sute cincizeci de mii, patru sute de mii. Ce număr urmează?', '450 000', ['410 000', '500 000']),
    e('800 000, 780 000, 760 000, ?', 'Opt sute de mii, șapte sute optzeci de mii, șapte sute șaizeci de mii. Ce număr urmează?', '740 000', ['750 000', '720 000']),
    e('2, 5, 11, 23, ?', 'Doi, cinci, unsprezece, douăzeci și trei. Ce număr urmează?', 47, [46, 35], 'Fiecare termen se dublează și apoi primește încă unu.'),
    e('Sus: 1, 2, 3, 4. Jos: 5, 10, 15, 20. Ce număr corespunde lui 12?', 'În tabel, sus avem unu, doi, trei, patru, iar jos cinci, zece, cincisprezece, douăzeci. Ce număr corespunde lui doisprezece?', 60, [25, 17], 'Caută drumul de la numărul de sus la perechea lui de jos.'),
    e('Mașina de numere: 4 → 9, 6 → 13, 10 → 21. Intră 15. Ce iese?', 'O mașină de numere transformă patru în nouă, șase în treisprezece și zece în douăzeci și unu. Intră cincisprezece. Ce iese?', 31, [30, 26], 'Încearcă: dublează numărul care intră, apoi vezi cât mai trebuie adăugat.'),
    e('Ce regulă are șirul 64 000, 32 000, 16 000, 8 000?', 'Șaizeci și patru de mii, treizeci și două de mii, șaisprezece mii, opt mii. Ce regulă are acest șir?', 'împărțim la doi', ['scădem opt mii', 'înmulțim cu doi'], 'Verifică regula la toate perechile de vecini, nu doar la ultimii doi.'),
  ];
}
