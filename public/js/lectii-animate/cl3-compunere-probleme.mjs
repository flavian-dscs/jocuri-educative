// Matematică, clasa a III-a: Compunem și transformăm probleme: părțile unei probleme (date, legătură, întrebare), compunem după exercițiu și după desen, problema inversă, schimbăm datele sau cuvintele. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-compunere-probleme', titlu: 'Compunem și transformăm probleme', icon: '✍️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-compunere-probleme'] };
export const CAPITOLE = ['Pornim', 'Părțile', 'Compunem', 'Transformăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// un segment din bucăți egale, cu eticheta în fiecare bucată
const bara = (n, w, t, f) => svg(Array.from({ length: n }, (_, i) => `<rect x="${i * w + 1}" y="2" width="${w - 2}" height="36" rx="4" fill="${f}" stroke="#fff" stroke-width="2"/><text x="${i * w + w / 2}" y="27" font-size="20" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="middle">${t}</text>`).join(''), n * w, 40);
const segment = (k, nume, n, y, f) => [{ k: `${k}n`, w: nume, m: 24, x: 110, y, c: '#fde68a' }, { k: `${k}b`, img: bara(n, 90, '20', f), m: n * 90, h: 40, x: 180 + (n * 90) / 2, y }];
const PARTI = [
  { k: 'p1', w: 'Bunica a copt 24 de plăcinte.', l: 'datele', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 70 },
  { k: 'p2', w: 'A dat vecinilor 9 plăcinte.', l: 'datele și legătura', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 165 },
  { k: 'p3', w: 'Câte plăcinte i-au rămas?', l: 'întrebarea', box: true, bg: '#fde68a', m: 24, x: 312, y: 260 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi schimbăm rolurile: tu devii autor de probleme. Compunem probleme noi și le transformăm pe cele vechi.' },
  { c: 'C', poza: 'gandeste', t: 'Eu, autor de probleme? De ce am nevoie?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'O problemă are trei părți: datele, adică numerele cunoscute, legătura dintre ele și întrebarea. Fără întrebare nu avem o problemă, ci doar o poveste.', s: { obiecte: PARTI } },
  { c: 'B', q: { text: 'Ce lipsește? „Tata a cumpărat 5 kg de mere și 3 kg de pere.”', rostit: 'Ce lipsește din textul: Tata a cumpărat cinci kilograme de mere și trei kilograme de pere?', var: ['întrebarea', 'datele', 'numerele'], corect: 'întrebarea', bine: 'Bravo! Avem datele, dar nu știm ce trebuie să aflăm. Lipsește întrebarea.', rau: 'Numerele sunt acolo: cinci și trei. Lipsește întrebarea, adică ce vrem să aflăm.' }, s: { obiecte: [{ k: 'tx', w: 'Tata a cumpărat 5 kg de mere și 3 kg de pere.', box: true, bg: '#fef3c7', m: 24, x: 312, y: 130 }] } },
  { c: 'B', poza: 'arata', t: 'La aceleași date putem pune întrebări diferite, și fiecare face o altă problemă. Câte kilograme de fructe a cumpărat în total? Sau: cu câte kilograme de mere a cumpărat mai mult?', s: { creta: ['Câte kg în total? 5 + 3 = 8', 'Cu câte kg mai mult? 5 − 3 = 2'], cretaY: 220 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum compunem după un exercițiu: patru ori doisprezece, minus zece. Ne trebuie o poveste cu patru grupuri egale de câte doisprezece, din care apoi pleacă zece.', s: { obiecte: [{ k: 'au', e: '✍️', m: 90, x: 312, y: 110 }], creta: ['4 × 12 − 10 = ?'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'Știu! Într-o cutie sunt patru rânduri cu câte douăsprezece prăjituri. La petrecere s-au mâncat zece. Câte prăjituri au rămas?', s: { obiecte: [{ k: 'au', e: '🧁', m: 90, x: 312, y: 110 }] } },
  { c: 'B', q: { text: 'Se potrivește povestea cu 4 × 12 − 10?', rostit: 'Se potrivește povestea cu exercițiul patru ori doisprezece, minus zece?', var: ['da', 'nu'], corect: 'da', bine: 'Bravo! Patru ori doisprezece egal patruzeci și opt, minus zece egal treizeci și opt de prăjituri.', rau: 'Se potrivește: patru rânduri cu câte douăsprezece înseamnă patru ori doisprezece, iar cele zece mâncate înseamnă minus zece.' } },
  { c: 'B', poza: 'arata', t: 'Putem compune și după un desen cu segmente. Uite: Ana are un segment de douăzeci de lei, iar Ion are trei segmente la fel. Ce problemă ar putea fi?', s: { obiecte: [...segment('sa', 'Ana', 1, 120, '#93c5fd'), ...segment('si', 'Ion', 3, 200, '#fca5a5')], creta: [] } },
  { c: 'B', q: { text: 'Ion are față de Ana…', rostit: 'Privește desenul. Ion are față de Ana…', var: ['de trei ori mai mult', 'cu trei mai mult'], corect: 'de trei ori mai mult', bine: 'Corect! Trei segmente egale cu al Anei: Ion are de trei ori mai mult, adică șaizeci de lei.', rau: 'Ion are trei segmente la fel de lungi ca al Anei, deci de trei ori mai mult: trei ori douăzeci egal șaizeci.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum transformăm o problemă. Ion are douăzeci de timbre și primește cincisprezece. Câte timbre are acum? Răspuns: treizeci și cinci.', s: { obiecte: [{ k: 'tb', e: '📮', m: 90, x: 312, y: 100 }], creta: ['20 + 15 = 35'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Problema inversă pornește de la rezultat și caută una dintre datele de la început. Ion are acum treizeci și cinci de timbre, după ce a primit cincisprezece. Câte timbre avea la început?', s: { creta: ['? + 15 = 35'] } },
  { c: 'B', q: { text: 'Ce operație rezolvă problema inversă?', rostit: 'Ion are acum treizeci și cinci de timbre, după ce a primit cincisprezece. Ce operație ne arată câte avea la început?', var: ['scădere', 'adunare', 'înmulțire'], corect: 'scădere', bine: 'Perfect! Treizeci și cinci minus cincisprezece egal douăzeci. Exact numărul de la început!', rau: 'Ce a primit scădem: treizeci și cinci minus cincisprezece egal douăzeci.' }, s: { creta: ['? + 15 = 35', '35 − 15 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Putem schimba chiar și un cuvânt. Ana are opt mere, iar Dan are cu cinci mai multe: treisprezece. Dacă spunem că Dan are de cinci ori mai multe, se schimbă operația: patruzeci.', s: { obiecte: [], creta: ['cu 5 mai multe: 8 + 5 = 13', 'de 5 ori mai multe: 8 × 5 = 40'], cretaY: 130 } },
  { c: 'B', q: { text: 'Maria are 6 cărți, Ioana de 3 ori mai multe. Ce schimbăm ca răspunsul să fie 8?', rostit: 'Maria are șase cărți, iar Ioana de trei ori mai multe. Ce scriem în loc, ca Ioana să aibă opt cărți?', var: ['cu două mai multe', 'de două ori mai multe'], corect: 'cu două mai multe', bine: 'Bravo! Cu două mai multe: șase plus doi egal opt.', rau: 'De două ori mai multe ar fi doisprezece. Cu două mai multe: șase plus doi egal opt.' }, s: { creta: ['6 … = 8'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Pot compune o problemă după un exercițiu sau un desen și o pot transforma schimbând datele, cuvintele sau întrebarea.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte secretele unui autor de probleme.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Compunem și transformăm probleme', randuri: ['O problemă are date, o legătură între ele și o întrebare.', 'Compunem după un exercițiu, un desen sau câteva numere.', 'Transformăm: schimbăm datele, cuvintele sau întrebarea.', 'Problema inversă caută una dintre datele de la început.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'O problemă are date și o întrebare. Cu mai mult înseamnă adunare, de câteva ori mai mult înseamnă înmulțire.' });
  return [
    e('📦 3 cutii cu câte 8 creioane. Se pierd 5. Ce exercițiu?', 'Sunt trei cutii cu câte opt creioane și se pierd cinci creioane. Ce exercițiu se potrivește?', '3 × 8 − 5', ['3 + 8 − 5', '3 × 8 + 5']),
    e('Ana are 12 nuci, Dan 7. Ce întrebare se rezolvă prin scădere?', 'Ana are douăsprezece nuci, iar Dan are șapte. Ce întrebare se rezolvă printr-o scădere?', 'Cu câte mai multe?', ['Câte au împreună?']),
    e('Problema inversă pentru 10 + 5 = 15 se rezolvă prin…', 'Problema inversă pentru zece plus cinci egal cincisprezece se rezolvă prin…', 'scădere', ['adunare', 'înmulțire']),
    e('Un text cu date, dar fără întrebare, este…', null, 'o poveste', ['o problemă']),
    e('Dan are 4 bile, Ion de 3 ori mai multe. Câte are Ion?', 'Dan are patru bile, iar Ion de trei ori mai multe. Câte bile are Ion?', 12, [7, 1]),
    e('Dan are 4 bile, Ion cu 3 mai multe. Câte are Ion?', 'Dan are patru bile, iar Ion cu trei mai multe. Câte bile are Ion?', 7, [12, 1]),
  ];
}
