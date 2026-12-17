// Comunicare în limba română, clasa a II-a: virgula când chemăm pe cineva („Ana, vino!”, „Vino, Ana!”)
// și când enumerăm („mere, pere și prune”, fără virgulă înainte de și). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-virgula', titlu: 'Virgula', icon: '✏️', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-virgula'] };
export const CAPITOLE = ['Pornim', 'Când chemăm pe cineva', 'Când înșirăm', 'Citim un dialog', 'Regula'];

const prop = (w, e, alt = {}) => [{ k: 'pe', e, x: 312, y: 100, m: 90 }, { k: 'pw', w, box: true, m: 30, x: 312, y: 250, ...alt }];
const doua = (e, a, b) => [{ k: 'pe', e, x: 312, y: 70, m: 70 }, { k: 'pw', w: a, box: true, m: 30, x: 312, y: 190 }, { k: 'pw2', w: b, box: true, m: 30, x: 312, y: 280 }];
const DIALOG = [
  { k: 'de', e: '👵🧺', x: 312, y: 70, m: 70 },
  { k: 'pw', w: '— Bunico, ce ai în coș?', box: true, m: 26, x: 312, y: 190 },
  { k: 'pw2', w: '— Am adus ouă, lapte, brânză și miere.', box: true, m: 26, x: 312, y: 280 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cunoaștem un semn care stă în mijlocul propoziției și ne lasă să respirăm: virgula.' },
  { c: 'C', poza: 'gandeste', t: 'Virgula? Seamănă cu un punct cu codiță!', s: { obiecte: [{ k: 'semn', w: ',', box: true, bg: '#fde68a', m: 90, x: 312, y: 130 }] } },
  { c: 'B', poza: 'bucuros', t: 'Exact așa arată! Când citim, la virgulă facem o mică pauză. Azi o folosim în două situații.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima: când chemăm pe cineva pe nume. Ana, vino la masă! Numele e despărțit de restul propoziției prin virgulă.', s: { obiecte: prop('Ana, vino la masă!', '👧🍲') } },
  { c: 'B', poza: 'arata', t: 'Numele poate sta și la sfârșit: Vino la masă, Ana! Atunci virgula stă înaintea lui.', s: { obiecte: prop('Vino la masă, Ana!', '👧🍲') } },
  { c: 'B', poza: 'arata', t: 'Chemăm și cu alte cuvinte, nu doar cu numele: Mamă, te ajut eu! Copii, a început pauza!', s: { obiecte: doua('👩🧒', 'Mamă, te ajut eu!', 'Copii, a început pauza!') } },
  { c: 'B', q: { text: 'Care propoziție este scrisă corect?', var: ['Andrei ai, terminat?', 'Andrei, ai terminat?'], corect: 'Andrei, ai terminat?', bine: 'Bravo! Îl chemăm pe Andrei, deci virgula stă imediat după numele lui.', rau: 'Îl chemăm pe Andrei. Virgula stă imediat după nume: Andrei, ai terminat?' }, s: { obiecte: [{ k: 'pe', e: '👦📒', x: 312, y: 150, m: 110 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'A doua: când înșirăm mai multe lucruri. Am cumpărat mere, pere și prune. Între ele punem virgulă.', s: { obiecte: prop('Am cumpărat mere, pere și prune.', '🍎🍐🛒') } },
  { c: 'B', poza: 'arata', t: 'Atenție! Înainte de și nu punem virgulă. Cuvântul și leagă ultimele două lucruri.', s: { obiecte: doua('🍎🍐', 'mere, pere, și prune', 'mere, pere și prune').map((o) => (o.k === 'pw' ? { ...o, tai: true } : o.k === 'pw2' ? { ...o, bg: '#bbf7d0' } : o)) } },
  { c: 'C', poza: 'gandeste', t: 'Deci virgulă, virgulă, apoi și, fără virgulă!' },
  { c: 'B', q: { text: 'Ce punem după lei? Am văzut lei_ tigri și zebre.', rostit: 'În propoziția: am văzut lei, tigri și zebre, ce punem după cuvântul lei?', var: ['punct', 'virgulă', 'nimic'], corect: 'virgulă', bine: 'Corect! Înșirăm animalele, deci punem virgulă.', rau: 'Înșirăm animalele: lei, tigri. Între ele punem virgulă.' }, s: { obiecte: prop('Am văzut lei _ tigri și zebre.', '🦁🐯🦓') } },
  { c: 'B', q: { text: 'Ce punem după tigri? Am văzut lei, tigri_ și zebre.', rostit: 'Ce punem după cuvântul tigri, înainte de și?', var: ['virgulă', 'nimic'], corect: 'nimic', bine: 'Perfect! Înainte de și nu punem virgulă.', rau: 'După tigri vine și. Înainte de și nu punem virgulă.' }, s: { obiecte: prop('Am văzut lei, tigri _ și zebre.', '🦁🐯🦓') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Citește cu mine un dialog. Bunico, ce ai în coș? Am adus ouă, lapte, brânză și miere.', s: { obiecte: DIALOG } },
  { c: 'B', q: { text: 'Câte virgule sunt în dialog?', var: ['două', 'trei', 'patru'], corect: 'trei', bine: 'Bravo! Una după bunico și două între lucrurile din coș.', rau: 'Numără din nou: una după bunico, apoi după ouă și după lapte. Sunt trei.' } },
  { c: 'C', poza: 'bucuros', t: 'Una când o chemăm pe bunica și două la lucrurile din coș!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele două situații.', s: { obiecte: [], card: { titlu: '⭐ Virgula', randuri: ['Când chemăm pe cineva: Ana, vino! Vino, Ana!', 'Când înșirăm: mere, pere și prune.', 'Înainte de și nu punem virgulă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Virgula: după numele celui chemat și între lucrurile înșirate. Înainte de și nu punem virgulă.' });
  return [
    e('Ce punem după Ioana? Ioana_ ai venit?', 'Ce semn punem după cuvântul Ioana, în propoziția: Ioana, ai venit?', 'virgulă', ['punct', 'nimic']),
    e('Ce punem după mere? Am cules mere_ pere și prune.', 'Ce semn punem după cuvântul mere, în propoziția: am cules mere, pere și prune?', 'virgulă', ['punct', 'nimic']),
    e('Ce punem după pere? Am cules mere, pere_ și prune.', 'Ce punem după cuvântul pere, înainte de și?', 'nimic', ['virgulă', 'punct']),
    e('Care propoziție este scrisă corect?', null, 'Vino aici, Dan!', ['Vino, aici Dan!', 'Vino aici Dan!']),
    e('Câte virgule lipsesc? Am pisici câini și iepuri.', 'Câte virgule lipsesc din propoziția de pe ecran?', 'una', ['două', 'trei']),
    e('Când punem virgula?', null, 'când chemăm pe cineva', ['la sfârșitul propoziției', 'înainte de și']),
  ];
}
