// Matematică, clasa a IV-a: Compararea și ordonarea numerelor până la 1 000 000: numărul de cifre, compararea ordin cu ordin
// (de la sutele de mii spre unități), ordinea crescătoare și descrescătoare, predecesorul și succesorul la trecerea peste ordin. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-comparare-1000000', titlu: 'Comparăm și ordonăm numerele până la 1 000 000', icon: '⚖️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-comparare-ordonare-1000000'] };
export const CAPITOLE = ['Pornim', 'Comparăm', 'Ordonăm', 'Vecinii', 'Regula'];

// numerele mari se scriu pe tablă cu cifrele grupate câte trei: 482 315
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
// un cartonaș cu un număr; `l` = eticheta mică, dedesubt
const nr = (k, w, x, y, alt = {}) => ({ k, w: typeof w === 'number' ? fmt(w) : w, box: true, bg: '#fffbea', m: 36, x, y, ...alt });
// două numere de șase cifre, unul sub altul, pe ordine: SM ZM UM | S Z U; `lum` = ordinul la care se văd primele cifre diferite
const COLS = [['sm', 'SM'], ['zm', 'ZM'], ['um', 'UM'], ['s', 'S'], ['z', 'Z'], ['u', 'U']];
const XS = [102, 172, 242, 382, 452, 522];
const doua = (a, b, lum = null) => [
  { k: 'clM', w: 'clasa miilor', box: true, bg: '#bfdbfe', m: 18, x: 172, y: 26 },
  { k: 'clU', w: 'clasa unităților', box: true, bg: '#bbf7d0', m: 18, x: 452, y: 26 },
  ...COLS.map(([p, w], i) => ({ k: `h${p}`, w, m: 24, c: '#fde68a', x: XS[i], y: 70 })),
  ...[[a, 'a', 132], [b, 'b', 208]].flatMap(([n, r, y]) => COLS.map(([p], i) => ({ k: `${r}${p}`, w: String(n).padStart(6, ' ')[i], box: true, m: 40, x: XS[i], y, bg: lum === p ? '#fde68a' : '#fffbea', lumina: lum === p }))),
];
// patru prieteni și pașii numărați într-o lună; `ordine` = pozițiile în care îi așezăm
const PRIETENI = [['Ana', 236480], ['Radu', 263840], ['Ioana', 98760], ['Mihai', 236840]];
const pasi = (ordine = [0, 1, 2, 3], lum = []) => ordine.map((i, poz) => nr(`p${i}`, PRIETENI[i][1], 90 + poz * 148, 130, { m: 28, l: PRIETENI[i][0], lumina: lum.includes(i) }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. În clasa a treia am comparat numere până la zece mii. Azi comparăm și ordonăm numere până la un milion.' },
  { c: 'C', poza: 'gandeste', t: 'Un oraș are o sută douăzeci și cinci de mii de locuitori, iar altul are nouăzeci și opt de mii. Cum îmi dau seama repede care e mai mare?', s: { obiecte: [{ k: 'oras', e: '🏙️', m: 70, x: 312, y: 70 }, nr('n1', 125000, 170, 200, { l: 'primul oraș' }), nr('n2', 98000, 454, 200, { l: 'al doilea oraș' })] } },
  { c: 'B', poza: 'arata', t: 'Uneori nici nu trebuie să citim tot numărul. Ne uităm întâi cât de lung este, adică numărăm cifrele.' },

  // Comparăm
  { cap: 1, c: 'B', poza: 'arata', t: 'O sută douăzeci și cinci de mii are șase cifre, iar nouăzeci și opt de mii are doar cinci. Numărul cu mai multe cifre este mai mare.', s: { creta: ['6 cifre > 5 cifre', '!125 000 > 98 000'], cretaY: 290 } },
  { c: 'B', q: { text: 'Ce semn punem? 87 950 ? 102 300', rostit: 'Ce semn punem între optzeci și șapte de mii nouă sute cincizeci și o sută două mii trei sute?', var: ['<', '>', '='], corect: '<', bine: 'Bravo! Primul număr are cinci cifre, al doilea are șase. Deci primul este mai mic.', rau: 'Numărăm cifrele: optzeci și șapte de mii nouă sute cincizeci are cinci, iar o sută două mii trei sute are șase. Primul este mai mic, deci punem semnul mai mic.' }, s: { obiecte: [nr('n1', 87950, 170, 140), nr('n2', 102300, 454, 140)], creta: ['87 950 ? 102 300'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Dacă numerele au la fel de multe cifre, le scriem unul sub altul, pe ordine. Comparăm de la stânga la dreapta: sutele de mii, zecile de mii, unitățile de mii, apoi sutele, zecile și unitățile.', s: { obiecte: doua(356210, 362105, 'sm'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'La sutele de mii avem trei și trei: sunt egale, mergem mai departe. La zecile de mii, cinci este mai mic decât șase. Ne oprim aici: primul număr este mai mic.', s: { obiecte: doua(356210, 362105, 'zm'), creta: ['!356 210 < 362 105'], cretaY: 290 } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă toată clasa miilor este la fel? Patru sute optzeci și două de mii trei sute cincisprezece și patru sute optzeci și două de mii nouăzeci și șase.', s: { obiecte: doua(482315, 482096), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Atunci trecem în clasa unităților și continuăm. La sute, trei este mai mare decât zero. Primul număr este mai mare, chiar dacă al doilea are cifra nouă la zeci.', s: { obiecte: doua(482315, 482096, 's'), creta: ['!482 315 > 482 096'], cretaY: 290 } },
  { c: 'B', q: { text: 'Ce semn punem? 705 418 ? 705 481', rostit: 'Ce semn punem între șapte sute cinci mii patru sute optsprezece și șapte sute cinci mii patru sute optzeci și unu?', var: ['<', '>', '='], corect: '<', bine: 'Corect! Clasa miilor este la fel, la sute avem patru și patru. La zeci, unu este mai mic decât opt.', rau: 'Comparăm ordin cu ordin. Totul este egal până la zeci, unde unu este mai mic decât opt. Deci primul număr este mai mic.' }, s: { obiecte: doua(705418, 705481), creta: ['705 418 ? 705 481'], cretaY: 290 } },
  { c: 'B', q: { text: 'Care este mai mare: 640 099 sau 604 999?', rostit: 'Care număr este mai mare: șase sute patruzeci de mii nouăzeci și nouă sau șase sute patru mii nouă sute nouăzeci și nouă?', var: ['640 099', '604 999'], corect: '640 099', bine: 'Bravo! La zecile de mii, patru este mai mare decât zero. Cifrele de nouă de la sfârșit nu mai contează.', rau: 'Sutele de mii sunt egale. La zecile de mii, primul are patru, al doilea zero. Deci șase sute patruzeci de mii nouăzeci și nouă este mai mare.' }, s: { obiecte: doua(640099, 604999), creta: [] } },

  // Ordonăm
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum ordonăm. Patru prieteni și-au numărat pașii într-o lună. Îi punem în ordine crescătoare, de la cel mai mic număr la cel mai mare.', s: { obiecte: pasi() } },
  { c: 'B', poza: 'arata', t: 'Ioana are un număr de doar cinci cifre, deci are cei mai puțini pași: o punem prima. Dintre ceilalți, Radu are două sute șaizeci și trei de mii, cei mai mulți. Îl punem la sfârșit.', s: { obiecte: pasi([2, 0, 3, 1], [2, 1]) } },
  { c: 'B', q: { text: 'Ana: 236 480, Mihai: 236 840. Cine vine primul, în ordine crescătoare?', rostit: 'Ana are două sute treizeci și șase de mii patru sute optzeci de pași, iar Mihai, două sute treizeci și șase de mii opt sute patruzeci. Cine vine primul, în ordine crescătoare?', var: ['Ana', 'Mihai'], corect: 'Ana', bine: 'Corect! Clasa miilor este la fel. La sute, patru este mai mic decât opt, deci Ana are mai puțini pași.', rau: 'Clasa miilor este egală, două sute treizeci și șase. La sute, Ana are patru, iar Mihai opt. Ana are mai puțini pași, deci vine prima.' }, s: { obiecte: pasi([2, 0, 3, 1], [0, 3]) } },
  { c: 'B', poza: 'arata', t: 'Iată ordinea crescătoare: Ioana, Ana, Mihai, Radu. Dacă o citim de la sfârșit spre început, avem ordinea descrescătoare, de la cel mai mare număr la cel mai mic.', s: { obiecte: pasi([2, 0, 3, 1]), creta: ['crescător: 98 760 < 236 480 < 236 840 < 263 840', 'descrescător: 263 840 > 236 840 > 236 480 > 98 760'], cretaY: 230 } },

  // Vecinii
  { cap: 3, c: 'B', poza: 'arata', t: 'Fiecare număr are doi vecini. Predecesorul este cu unu mai mic, iar succesorul este cu unu mai mare. Vecinii lui patru sute zece mii sunt patru sute nouă mii nouă sute nouăzeci și nouă și patru sute zece mii unu.', s: { obiecte: [nr('a', 409999, 120, 110, { l: 'predecesorul', m: 30 }), nr('b', 410000, 312, 110, { bg: '#fde68a', m: 34 }), nr('c', 410001, 504, 110, { l: 'succesorul', m: 30 })], creta: ['410 000 − 1 = 409 999', '410 000 + 1 = 410 001'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Atenție la cifrele de nouă! Când adunăm unu, nouă devine zero și ordinul din stânga crește cu unu. Când scădem unu dintr-un număr cu zerouri la sfârșit, zerourile devin nouă.' },
  { c: 'B', q: { text: 'Care este succesorul lui 579 999?', rostit: 'Care este succesorul lui cinci sute șaptezeci și nouă de mii nouă sute nouăzeci și nouă?', var: ['580 000', '579 998', '570 000'], corect: '580 000', bine: 'Bravo! Adunăm unu, iar toate cifrele de nouă devin zero: cinci sute optzeci de mii.', rau: 'Succesorul este cu unu mai mare. Cinci sute șaptezeci și nouă de mii nouă sute nouăzeci și nouă plus unu fac cinci sute optzeci de mii.' }, s: { obiecte: [nr('a', 579998, 120, 110, { m: 30 }), nr('b', 579999, 312, 110, { bg: '#fde68a', m: 34 }), nr('c', '?', 504, 110, { lumina: true, m: 30 })], creta: [] } },
  { c: 'B', q: { text: 'Care este predecesorul lui 300 000?', rostit: 'Care este predecesorul lui trei sute de mii?', var: ['299 999', '300 001', '290 000'], corect: '299 999', bine: 'Corect! Trei sute de mii minus unu fac două sute nouăzeci și nouă de mii nouă sute nouăzeci și nouă.', rau: 'Predecesorul este cu unu mai mic, nu cu zece mii. Trei sute de mii minus unu fac două sute nouăzeci și nouă de mii nouă sute nouăzeci și nouă.' }, s: { obiecte: [nr('a', '?', 120, 110, { lumina: true, m: 30 }), nr('b', 300000, 312, 110, { bg: '#fde68a', m: 34 }), nr('c', 300001, 504, 110, { m: 30 })] } },
  { c: 'B', poza: 'bucuros', t: 'Și cel mai mare număr de șase cifre are un succesor special. Nouă sute nouăzeci și nouă de mii nouă sute nouăzeci și nouă plus unu fac un milion.', s: { obiecte: [nr('a', 999999, 170, 120, { m: 32 }), nr('b', 1000000, 454, 120, { bg: '#fde68a', m: 34, l: 'succesorul' })], creta: ['!999 999 + 1 = 1 000 000'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi număr cifrele. Dacă sunt la fel de multe, compar ordin cu ordin, de la stânga, până găsesc două cifre diferite.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum comparăm și ordonăm numerele până la un milion.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Comparăm numerele mari', randuri: ['Mai multe cifre înseamnă un număr mai mare.', 'La fel de multe cifre: comparăm ordin cu ordin, de la stânga.', 'Ne oprim la prima pereche de cifre diferite.', 'Crescător: de la mic la mare. Descrescător: de la mare la mic.', 'Vecinii lui 300 000 sunt 299 999 și 300 001.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întâi numără cifrele. Dacă sunt la fel de multe, compară ordin cu ordin, de la stânga la dreapta.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('518 302 ? 518 320', 'Ce semn punem între cinci sute optsprezece mii trei sute doi și cinci sute optsprezece mii trei sute douăzeci?', '<', ['>', '='], 'Clasa miilor și sutele sunt egale. Compară zecile.'),
    e('700 001 ? 699 999', 'Ce semn punem între șapte sute de mii unu și șase sute nouăzeci și nouă de mii nouă sute nouăzeci și nouă?', '>', ['<', '='], 'Compară întâi sutele de mii: șapte și șase.'),
    e('Cel mai mare: 456 789, 465 798, 456 879', 'Care număr este cel mai mare: patru sute cincizeci și șase de mii șapte sute optzeci și nouă, patru sute șaizeci și cinci de mii șapte sute nouăzeci și opt sau patru sute cincizeci și șase de mii opt sute șaptezeci și nouă?', '465 798', ['456 879', '456 789'], 'Sutele de mii sunt egale. Compară zecile de mii.'),
    e('Predecesorul lui 800 000 este…', 'Care este predecesorul lui opt sute de mii?', '799 999', ['800 001', '790 000'], 'Predecesorul este cu unu mai mic.'),
    e('Crescător: 340 500, 304 500, 345 000. Al doilea este…', 'Ordonăm crescător numerele trei sute patruzeci de mii cinci sute, trei sute patru mii cinci sute și trei sute patruzeci și cinci de mii. Care număr este al doilea?', '340 500', ['304 500', '345 000'], 'Crescător începe cu cel mai mic. Compară zecile de mii, apoi unitățile de mii.'),
    e('Descrescător: 98 400, 102 000, 99 800. Primul este…', 'Ordonăm descrescător numerele nouăzeci și opt de mii patru sute, o sută două mii și nouăzeci și nouă de mii opt sute. Care număr este primul?', '102 000', ['99 800', '98 400'], 'Descrescător începe cu cel mai mare. Numără întâi cifrele.'),
  ];
}
