// Matematică, clasa a IV-a (varianta Completă): Șiruri, reguli și corespondențe între numere: termenul și locul lui, numărarea cu
// pas dat până la 1 000 000 (crescător, descrescător, trecerea peste ordin), descrierea regulii (primul termen + operația; reguli cu
// două operații), termenul de pe un loc îndepărtat (primul termen + pașii; pașii sunt cu unu mai puțini decât locul), corespondențe
// între două mulțimi (zile și ore, mașina de numere), drumul invers cu probă, capcanele (regula verificată doar la prima pereche,
// pași și termeni, ordinea operațiilor), aplicații: pușculița, triunghiuri din bețe, un șir construit după o regulă dată. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-siruri-regularitati-complet', baza: 'cl4-siruri-regularitati', titlu: 'Șiruri, reguli și corespondențe între numere', icon: '🔍', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-siruri-regularitati'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// un șir de numere pe cartonașe, la distanțe egale; `dif` = ce scriem între doi vecini; `lum` = pozițiile luminate;
// `loc` = scriem sub fiecare termen locul lui în șir; scrisul se micșorează pentru numerele lungi, ca să încapă pe tablă
const sir = (numere, { dif = [], y = 150, lum = [], loc = false } = {}) => {
  const x = (i) => Math.round((624 * (i + 1)) / (numere.length + 1));
  const lung = Math.max(...numere.map((n) => String(n).length));
  const m = Math.min(numere.length > 6 ? 30 : 36, Math.floor((624 / (numere.length + 1)) * 0.85 / (lung * 0.62)));
  return [
    ...numere.map((n, i) => ({ k: `n${i}`, w: String(n), box: true, bg: n === '?' ? '#fde68a' : '#fffbea', m, x: x(i), y, lumina: n === '?' || lum.includes(i), ...(loc ? { l: `locul ${i + 1}` } : {}) })),
    ...dif.map((d, i) => ({ k: `d${i}`, w: d, m: 20, c: '#86efac', x: Math.round((x(i) + x(i + 1)) / 2), y: y - 58 })),
  ];
};
// o corespondență: două rânduri de numere, fiecare număr de sus cu perechea lui dedesubt
const tabel = (sus, jos, { etSus, etJos, lum = [], y = 110 } = {}) => [
  { k: 'eS', w: etSus, m: 22, c: '#fde68a', x: 72, y },
  { k: 'eJ', w: etJos, m: 22, c: '#fde68a', x: 72, y: y + 110 },
  ...sus.map((n, i) => ({ k: `ts${i}`, w: String(n), box: true, bg: lum.includes(i) ? '#fde68a' : '#bfdbfe', m: 30, x: 175 + i * 95, y, lumina: lum.includes(i) })),
  ...sus.map((_, i) => ({ k: `ta${i}`, w: '↓', m: 26, c: '#86efac', x: 175 + i * 95, y: y + 55 })),
  ...jos.map((n, i) => ({ k: `tj${i}`, w: String(n), box: true, bg: n === '?' || lum.includes(i) ? '#fde68a' : '#bbf7d0', m: 30, x: 175 + i * 95, y: y + 110, lumina: n === '?' || lum.includes(i) })),
];
const MASINA = { k: 'masina', e: '⚙️', m: 44, x: 40, y: 350 };
// triunghiuri lipite într-o bandă, desenate din bețe (un triunghi cu vârful în sus, unul cu vârful în jos, și tot așa)
const triunghiuri = (cate) => {
  const B = (j) => [5 + j * 60, 65], T = (j) => [35 + j * 60, 5];
  const laturi = new Set();
  for (let t = 0; t < cate; t++) {
    const j = Math.floor(t / 2);
    const v = t % 2 ? [T(j), T(j + 1), B(j + 1)] : [B(j), B(j + 1), T(j)];
    for (const [a, b] of [[v[0], v[1]], [v[1], v[2]], [v[2], v[0]]]) laturi.add([a, b].map((p) => p.join(',')).sort().join(' '));
  }
  const w = Math.floor((cate + 1) / 2) * 60 + (cate % 2 ? 10 : 40);
  const linii = [...laturi].map((s) => { const [[x1, y1], [x2, y2]] = s.split(' ').map((p) => p.split(',')); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; }).join('');
  return { img: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 70"><g stroke="#fde68a" stroke-width="5" stroke-linecap="round">${linii}</g></svg>`)}`, w, bete: laturi.size };
};
const TRIUNGHIURI = [1, 2, 3].map((c, i) => { const t = triunghiuri(c); return { k: `tr${c}`, img: t.img, m: t.w, h: 70, x: [80, 240, 450][i], y: 80, l: `${c} ${c === 1 ? 'triunghi' : 'triunghiuri'}: ${t.bete} bețe` }; });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi lucrăm pe larg cu șiruri și corespondențe: numărăm cu pași uriași, descriem regulile exact, aflăm termeni îndepărtați și construim regularități.' },
  { c: 'C', poza: 'gandeste', t: 'Știu să găsesc termenul următor dintr-un șir. Dar la ce folosesc șirurile în viața de zi cu zi?' },
  { c: 'B', poza: 'arata', t: 'Peste tot: zilele de luni din calendar, banii puși lunar în pușculiță, rândurile de scaune dintr-o sală. Să ne amintim cuvintele: fiecare număr din șir este un termen, iar termenul are un loc.', s: { obiecte: sir(['12 000', '14 000', '16 000', '18 000'], { loc: true }), creta: [] } },
  { c: 'B', q: { text: 'Ce termen stă pe locul 3?', rostit: 'În șirul douăsprezece mii, paisprezece mii, șaisprezece mii, optsprezece mii, ce termen stă pe locul trei?', var: ['16 000', '14 000', '3'], corect: '16 000', bine: 'Bravo! Pe locul trei stă termenul șaisprezece mii. Locul spune unde stă termenul, iar termenul este numărul de acolo.', rau: 'Numărăm locurile de la stânga: douăsprezece mii, paisprezece mii, apoi șaisprezece mii, pe locul trei.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Numărăm cu pas dat. Pornim de la două sute cincizeci de mii, cu pasul o sută douăzeci și cinci de mii. Adunăm pasul de fiecare dată, deci șirul este crescător.', s: { obiecte: sir(['250 000', '375 000', '500 000', '625 000'], { dif: ['+125 000', '+125 000', '+125 000'] }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Fii {atent} când trecem peste un ordin. Cu pasul două sute, după nouăzeci și nouă de mii opt sute vine o sută de mii. Se schimbă mai multe cifre deodată, iar numărul capătă o cifră în plus.', s: { obiecte: sir(['99 600', '99 800', '100 000', '100 200'], { dif: ['+200', '+200', '+200'], lum: [2] }), creta: [] } },
  { c: 'B', q: { text: '999 700, 999 800, 999 900, ?', rostit: 'Nouă sute nouăzeci și nouă de mii șapte sute, nouă sute nouăzeci și nouă de mii opt sute, nouă sute nouăzeci și nouă de mii nouă sute. Ce număr urmează?', var: ['1 000 000', '100 000', '999 990'], corect: '1 000 000', bine: 'Corect! Încă o sută și ajungem la un milion, cel mai mic număr cu șapte cifre.', rau: 'Pasul este o sută. Nouă sute nouăzeci și nouă de mii nouă sute plus o sută fac un milion.' }, s: { obiecte: sir(['999 700', '999 800', '999 900', '?']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Numărăm și în ordine descrescătoare: de la un milion, cu pasul două sute cincizeci de mii. Încă un pas după ultimul termen, și ajungem la zero.', s: { obiecte: sir(['1 000 000', '750 000', '500 000', '250 000'], { dif: ['−250 000', '−250 000', '−250 000'] }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Descrierea completă a unei reguli are două părți: primul termen și operația care ne duce de la un termen la următorul. Operația poate fi și o înmulțire.', s: { obiecte: sir([6, 18, 54, 162], { dif: ['× 3', '× 3', '× 3'], y: 110 }), creta: ['Primul termen: 6', 'Regula: înmulțim termenul dinainte cu 3'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Regula poate avea și două operații, una după alta. În șirul patru, cinci, șapte, unsprezece, nouăsprezece, fiecare termen se dublează, apoi scădem trei.', s: { obiecte: sir([4, 5, 7, 11, 19], { dif: ['× 2 − 3', '× 2 − 3', '× 2 − 3', '× 2 − 3'], y: 100 }), creta: ['4 × 2 − 3 = 5', '11 × 2 − 3 = 19'], cretaY: 220 } },
  { c: 'B', q: { text: '4, 5, 7, 11, 19, ?', rostit: 'Patru, cinci, șapte, unsprezece, nouăsprezece. Ce număr urmează?', var: [35, 27, 38], corect: 35, bine: 'Bravo! Nouăsprezece ori doi fac treizeci și opt, minus trei, treizeci și cinci.', rau: 'Regula este: dublăm și scădem trei. Nouăsprezece ori doi fac treizeci și opt, iar treizeci și opt minus trei fac treizeci și cinci.' }, s: { obiecte: sir([4, 5, 7, 11, 19, '?']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Un termen îndepărtat îl aflăm fără să scriem tot șirul. În șirul șapte, doisprezece, șaptesprezece, pasul este cinci. Până la locul zece facem nouă pași de la primul termen, adică adunăm de nouă ori cinci.', s: { obiecte: sir([7, 12, 17, 22], { dif: ['+5', '+5', '+5'], loc: true, y: 110 }), creta: ['locul 10: 9 pași', '!7 + 9 × 5 = 7 + 45 = 52'], cretaY: 260 } },
  { c: 'B', q: { text: '7, 12, 17, 22, … Termenul de pe locul 20 este…', rostit: 'În același șir, șapte, doisprezece, șaptesprezece, douăzeci și doi, și așa mai departe, care este termenul de pe locul douăzeci?', var: [102, 107, 100], corect: 102, bine: 'Corect! Până la locul douăzeci facem nouăsprezece pași: șapte plus nouăsprezece ori cinci egal o sută doi.', rau: 'Pașii sunt cu unu mai puțini decât locul: nouăsprezece pași. Șapte plus nouăzeci și cinci fac o sută doi.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum corespondențele. Avem două mulțimi de numere: zilele și orele. Fiecărei zile îi corespund douăzeci și patru de ore, deci regula de sus în jos este: înmulțim cu douăzeci și patru.', s: { obiecte: tabel([1, 2, 3, 4], [24, 48, 72, 96], { etSus: 'zile', etJos: 'ore' }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Putem merge și invers, de jos în sus, cu operația inversă: împărțim la douăzeci și patru. O sută patruzeci și patru de ore înseamnă șase zile.', s: { obiecte: tabel([1, 2, 3, 4, '?'], [24, 48, 72, 96, 144], { etSus: 'zile', etJos: 'ore', lum: [4] }), creta: ['144 : 24 = 6', 'proba: 6 × 24 = 144'], cretaY: 320 } },
  { c: 'B', poza: 'arata', t: 'Iată o mașină de numere: intră un număr, iese perechea lui. Găsește regula mașinii.', s: { obiecte: [MASINA, ...tabel([2, 5, 7, 10], [3, 9, 13, 19], { etSus: 'intră', etJos: 'iese' })], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Doi ori doi fac patru, minus unu, trei. Cinci ori doi fac zece, minus unu, nouă. Regula este: dublăm și scădem unu. Am verificat-o și la șapte și la zece.', s: { obiecte: [MASINA, ...tabel([2, 5, 7, 10], [3, 9, 13, 19], { etSus: 'intră', etJos: 'iese', lum: [0, 1, 2, 3] })], creta: ['× 2 − 1'], cretaY: 350 } },
  { c: 'B', q: { text: 'Intră 30. Ce iese?', rostit: 'În aceeași mașină de numere intră treizeci. Ce număr iese?', var: [59, 61, 29], corect: 59, bine: 'Bravo! Treizeci ori doi fac șaizeci, minus unu, cincizeci și nouă.', rau: 'Regula este: dublăm și scădem unu. Treizeci ori doi fac șaizeci, iar șaizeci minus unu fac cincizeci și nouă.' } },
  { c: 'B', poza: 'arata', t: 'Și dacă iese patruzeci și unu, ce a intrat? Mergem înapoi: facem operațiile inverse, în ordine inversă. Întâi adunăm unu, apoi împărțim la doi. La sfârșit facem proba.', s: { obiecte: [MASINA], creta: ['iese 41', '41 + 1 = 42', '42 : 2 = 21', '!a intrat 21', 'proba: 21 × 2 − 1 = 41'], cretaY: 70 } },
  { c: 'B', q: { text: 'Iese 25. Ce a intrat?', rostit: 'Din aceeași mașină iese douăzeci și cinci. Ce număr a intrat?', var: [13, 12, 49], corect: 13, bine: 'Corect! Douăzeci și cinci plus unu fac douăzeci și șase, împărțit la doi, treisprezece. Proba: treisprezece ori doi minus unu egal douăzeci și cinci.', rau: 'Mergem înapoi: întâi adunăm unu și obținem douăzeci și șase, apoi împărțim la doi și obținem treisprezece.' }, s: { obiecte: [MASINA], creta: ['iese 25', 'a intrat ?'], cretaY: 130 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: verificăm regula doar la prima pereche. Aici, plus doi pare bun pentru unu și trei, dar doi plus doi nu dă cinci. Regula care merge peste tot este: dublăm și adunăm unu.', s: { obiecte: tabel([1, 2, 3, 4], [3, 5, 7, 9], { etSus: 'sus', etJos: 'jos', lum: [1] }), creta: ['+ 2?  2 + 2 = 4, nu 5', '!× 2 + 1:  2 × 2 + 1 = 5'], cretaY: 310 } },
  { c: 'B', q: { text: 'Tabel: 1 → 3, 2 → 5, 3 → 7. Ce corespunde lui 10?', rostit: 'În același tabel, unu merge la trei, doi la cinci, trei la șapte. Ce număr corespunde lui zece?', var: [21, 12, 30], corect: 21, bine: 'Bravo! Dublăm și adunăm unu: zece ori doi plus unu fac douăzeci și unu.', rau: 'Plus doi și ori trei merg doar la prima pereche. Regula bună este: dublăm și adunăm unu. Zece ori doi plus unu fac douăzeci și unu.' }, s: { obiecte: tabel([1, 2, 3, 4, 10], [3, 5, 7, 9, '?'], { etSus: 'sus', etJos: 'jos' }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: confundăm pașii cu termenii. Numărăm din cinci mii în cinci mii, de la cinci mii la cincizeci de mii. Facem nouă pași, dar avem zece termeni, pentru că îl numărăm și pe primul.', s: { obiecte: [], creta: ['5 000, 10 000, … , 50 000', '50 000 − 5 000 = 45 000', '45 000 : 5 000 = 9 pași', '!9 pași → 10 termeni'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: ordinea operațiilor. Dublăm și adunăm unu nu este același lucru cu adunăm unu și apoi dublăm. Din cinci obținem unsprezece, în primul caz, și doisprezece, în al doilea.', s: { obiecte: [], creta: ['5 × 2 + 1 = 11', '(5 + 1) × 2 = 12'], cretaY: 140 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Maria are în pușculiță o sută cincizeci de lei. În fiecare săptămână pune încă douăzeci și cinci de lei. Sumele formează un șir: primul termen este o sută cincizeci, iar pasul este douăzeci și cinci.', s: { obiecte: [{ k: 'pusc', e: '🐷', m: 56, x: 312, y: 50 }, ...tabel([0, 1, 2, 3], [150, 175, 200, 225], { etSus: 'săptămâni', etJos: 'lei', y: 150 })], creta: [] } },
  { c: 'B', q: { text: 'După câte săptămâni are Maria 300 de lei?', rostit: 'După câte săptămâni are Maria trei sute de lei în pușculiță?', var: [6, 5, 12], corect: 6, bine: 'Corect! Îi mai trebuie o sută cincizeci de lei, iar o sută cincizeci împărțit la douăzeci și cinci fac șase săptămâni.', rau: 'Maria are deja o sută cincizeci de lei, deci îi mai trebuie o sută cincizeci. O sută cincizeci împărțit la douăzeci și cinci fac șase.' } },
  { c: 'B', poza: 'arata', t: 'Și figurile pot forma un șir. Un triunghi din bețe are trei bețe. Al doilea triunghi, lipit de primul, folosește latura comună, deci adaugă doar două bețe. Fiecare triunghi nou adaugă încă două.', s: { obiecte: TRIUNGHIURI, creta: ['3, 5, 7, 9 … (+2)'], cretaY: 230 } },
  { c: 'B', q: { text: 'Câte bețe trebuie pentru 10 triunghiuri lipite?', rostit: 'De câte bețe avem nevoie pentru zece triunghiuri lipite în același fel?', var: [21, 30, 20], corect: 21, bine: 'Bravo! Primul triunghi are trei bețe, iar celelalte nouă adaugă câte două: trei plus optsprezece fac douăzeci și unu.', rau: 'Primul triunghi are trei bețe. Celelalte nouă triunghiuri adaugă câte două bețe, adică optsprezece. Trei plus optsprezece fac douăzeci și unu.' } },
  { c: 'B', poza: 'arata', t: 'Acum construiești tu un șir după o regulă dată. Primul termen: un milion. Regula: scădem o sută douăzeci și cinci de mii.', s: { obiecte: [], creta: ['Primul termen: 1 000 000', 'Regula: scădem 125 000'], cretaY: 90 } },
  { c: 'C', poza: 'bucuros', t: 'Un milion, opt sute șaptezeci și cinci de mii, șapte sute cincizeci de mii, șase sute douăzeci și cinci de mii, cinci sute de mii. Dacă tot continui, după opt pași ajung la zero!', s: { creta: ['Primul termen: 1 000 000', 'Regula: scădem 125 000', '1 000 000, 875 000, 750 000, 625 000, 500 000 …', '!1 000 000 : 125 000 = 8 pași'], cretaY: 90 } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Ai construit un șir descrescător și ai aflat câți pași sunt până la zero, fără să-i scrii pe toți.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum lucrăm cu șiruri și corespondențe.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Șiruri și corespondențe', randuri: ['Regula spune primul termen și operația care se repetă.', 'Pașii sunt cu 1 mai puțini decât locul termenului.', 'Corespondența leagă fiecare număr de perechea lui.', 'Verificăm regula la toate perechile, nu doar la prima.', 'Pe drumul invers facem operațiile inverse, apoi proba.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Calculează pasul dintre vecini sau drumul de la un număr la perechea lui. Verifică regula la toate perechile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('600 000, 650 000, 700 000, ?', 'Șase sute de mii, șase sute cincizeci de mii, șapte sute de mii. Ce număr urmează?', '750 000', ['710 000', '800 000']),
    b('90 000, 85 000, 80 000, ?', 'Nouăzeci de mii, optzeci și cinci de mii, optzeci de mii. Ce număr urmează?', '75 000', ['70 000', '79 000']),
    b('Un bilet costă 7 lei. Câți lei costă 6 bilete?', 'Un bilet costă șapte lei. Câți lei costă șase bilete?', 42, [13, 48], 'Regula corespondenței este: înmulțim numărul de bilete cu prețul unui bilet.'),
    // mediu
    e('48 500, 49 500, ?, 51 500, 52 500', 'Patruzeci și opt de mii cinci sute, patruzeci și nouă de mii cinci sute, un termen lipsă, cincizeci și una de mii cinci sute, cincizeci și două de mii cinci sute. Ce număr lipsește?', '50 500', ['50 000', '49 600'], 'Află pasul dintre doi vecini cunoscuți, apoi fă proba cu vecinul următor.'),
    e('Mașina: 3 → 7, 5 → 11, 8 → 17. Iese 31. Ce a intrat?', 'O mașină de numere transformă trei în șapte, cinci în unsprezece și opt în șaptesprezece. Iese treizeci și unu. Ce număr a intrat?', 15, [16, 63], 'Regula este: dublăm și adunăm unu. Pe drumul invers: întâi scădem unu, apoi împărțim la doi.'),
    e('3, 7, 15, 31, ?', 'Trei, șapte, cincisprezece, treizeci și unu. Ce număr urmează?', 63, [47, 62], 'Fiecare termen se dublează, apoi primește încă unu.'),
    // de gândire
    e('9, 13, 17, 21, … Termenul de pe locul 30 este…', 'În șirul nouă, treisprezece, șaptesprezece, douăzeci și unu, și așa mai departe, care este termenul de pe locul treizeci?', 125, [129, 120], 'Pasul este patru. Până la locul treizeci facem douăzeci și nouă de pași de la primul termen.'),
    e('Câte numere are șirul 2 000, 4 000, 6 000, …, 40 000?', 'Câți termeni are șirul care merge din două mii în două mii, de la două mii până la patruzeci de mii?', 20, [19, 21], 'Află întâi câți pași sunt, apoi adaugă primul termen.'),
  ];
}
