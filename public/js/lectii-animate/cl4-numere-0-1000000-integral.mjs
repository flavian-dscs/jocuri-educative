// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre numerele naturale de la 0 la 1 000 000 – ce știm
// deja (numerele până la 10 000, ordinele U, Z, S, UM, zero ca cel mai mic număr natural); formarea numerelor (treptele:
// 10 unități de mii = 1 zece de mii, 10 zeci de mii = 1 sută de mii, 10 sute de mii = 1 milion; numărarea din 1 000 în
// 1 000, din 10 000 în 10 000 și din 100 000 în 100 000; vecinii unui număr); clasele și ordinele (clasa unităților,
// clasa miilor, ordinele numerotate de la dreapta, gruparea câte trei de la dreapta, milionul și clasa milioanelor);
// citirea pe clase (când spunem „de mii”; „două mii”, „douăsprezece mii”); scrierea cu cifre (clasa unităților are mereu
// trei cifre); scrierea cu litere (cuvinte separate, „și” între zeci și unități); capcane (zerourile, gruparea, cel mai
// mic și cel mai mare număr de 5, 6 și 7 cifre); aplicăm: chitanța, ghicitori. Programa: numerele naturale 0 – 1 000 000:
// formare, citire, scriere cu cifre și cu litere. Variantele De bază și Completă: cl4-numere-0-1000000(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-numere-0-1000000-integral', baza: 'cl4-numere-0-1000000', titlu: 'Numerele până la 1 000 000: clasa unităților și clasa miilor', icon: '🔢', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-numere-0-1000000'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Formăm numerele', 'Clase și ordine', 'Citim numerele', 'Scriem cu cifre', 'Scriem cu litere', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// numerele mari se scriu pe tablă cu cifrele grupate câte trei: 472 816
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
// un cartonaș cu un număr; `l` = eticheta mică, dedesubt
const nr = (k, w, x, y, alt = {}) => ({ k, w: String(w), box: true, bg: '#fffbea', m: 40, x, y, ...alt });
// treptele numerelor: fiecare este de zece ori mai mare decât cea dinainte (patru sus, trei jos)
const TR = [['1', 'o unitate'], ['10', 'o zece'], ['100', 'o sută'], ['1 000', 'o mie'], ['10 000', 'zece mii'], ['100 000', 'o sută de mii'], ['1 000 000', 'un milion']];
const trepte = (lum = []) => TR.map(([w, l], i) => ({ k: `t${i}`, w, l, box: true, bg: lum.includes(i) ? '#fde68a' : '#dbeafe', lumina: lum.includes(i), m: 24, x: i < 4 ? 90 + i * 148 : 140 + (i - 4) * 172, y: i < 4 ? 55 : 150 }));
// zece cartonașe pe două rânduri, de câte cinci: numărăm cu pasul `pas`, pornind de la `start`
const zece = (p, pas, start = pas, lum = []) => Array.from({ length: 10 }, (_, i) => ({ k: `${p}${i}`, w: fmt(start + i * pas), box: true, bg: i === 9 ? '#fde68a' : '#fffbea', m: 22, x: 80 + (i % 5) * 116, y: i < 5 ? 80 : 170, lumina: lum.includes(i) }));
// tabelul cu cele două clase: SM ZM UM | S Z U; `lum` = ordinele luminate, `ord` = numărul ordinului sub fiecare cifră
const COLS = [['sm', 'SM'], ['zm', 'ZM'], ['um', 'UM'], ['s', 'S'], ['z', 'Z'], ['u', 'U']];
const XS = [102, 172, 242, 382, 452, 522];
const tabel = (n, { lum = [], ascuns = false, ord = false, y = 170 } = {}) => {
  const c = String(n).padStart(6, '0');
  return [
    { k: 'clM', w: 'clasa miilor', box: true, bg: '#bfdbfe', m: 20, x: 172, y: y - 120 },
    { k: 'clU', w: 'clasa unităților', box: true, bg: '#bbf7d0', m: 20, x: 452, y: y - 120 },
    ...COLS.map(([p, w], i) => ({ k: `h${p}`, w, m: 26, c: '#fde68a', x: XS[i], y: y - 65 })),
    ...COLS.map(([p], i) => ({ k: `c${p}`, w: ascuns ? '?' : c[i], l: ord ? `ordinul ${6 - i}` : undefined, box: true, m: 46, x: XS[i], y, bg: lum.includes(p) ? '#fde68a' : '#fffbea', lumina: lum.includes(p) })),
  ];
};
// tabelul de până acum: UM | S Z U
const tabel4 = (n) => [['UM', 172], ['S', 262], ['Z', 352], ['U', 442]].flatMap(([w, x], i) => [
  { k: `g${i}`, w, m: 26, c: '#fde68a', x, y: 70 },
  { k: `d${i}`, w: String(n).padStart(4, '0')[i], box: true, m: 46, x, y: 140 },
]);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre numerele până la un milion: cum se formează, cum le împărțim în clase, cum le citim și cum le scriem cu cifre și cu litere.', s: { obiecte: [{ k: 'em', e: '🔢', x: 312, y: 170, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Un milion? Cum se ajunge la un număr atât de mare?' },
  { c: 'B', poza: 'arata', t: 'Pas cu pas, ca pe o scară. Numerele mari ne înconjoară: un stadion mare are zeci de mii de locuri, iar un oraș mare are sute de mii de locuitori.', s: { obiecte: [{ k: 'stadion', e: '🏟️', l: 'zeci de mii de locuri', m: 100, x: 190, y: 130 }, { k: 'oras', e: '🏙️', l: 'sute de mii de locuitori', m: 100, x: 434, y: 130 }] } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. În clasa a treia am lucrat cu numere până la zece mii. Un număr de patru cifre are unități de mii, sute, zeci și unități. De exemplu, șapte mii trei sute patruzeci și cinci.', s: { obiecte: tabel4(7345) } },
  { c: 'B', poza: 'arata', t: 'Numerele pe care le folosim la numărat se numesc numere naturale. Cel mai mic număr natural este zero. Pentru a le scrie, avem zece cifre: de la zero la nouă.', s: { obiecte: [], creta: ['numere naturale: 0, 1, 2, 3, …', 'cifrele: 0 1 2 3 4 5 6 7 8 9'], cretaY: 130 } },
  { c: 'B', q: { text: 'În 7 345, care este cifra sutelor?', rostit: 'În numărul șapte mii trei sute patruzeci și cinci, care este cifra sutelor?', var: [3, 7, 4], corect: 3, bine: 'Bravo! Sutele stau pe locul al treilea de la dreapta: trei.', rau: 'Numărăm de la dreapta: unitățile, cinci; zecile, patru; sutele, trei.' }, s: { obiecte: tabel4(7345), creta: [] } },

  // Formăm numerele
  { cap: 2, c: 'B', poza: 'arata', t: 'Să urcăm pe treptele numerelor. Zece unități fac o zece, zece zeci fac o sută, zece sute fac o mie. Fiecare treaptă este de zece ori mai mare decât cea dinainte.', s: { obiecte: trepte([0, 1, 2, 3]), creta: ['10 unități = 1 zece', '10 zeci = 1 sută', '10 sute = 1 mie'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Urcăm mai departe. Zece unități de mii fac o zece de mii, adică zece mii. Zece zeci de mii fac o sută de mii, iar zece sute de mii fac un milion.', s: { obiecte: trepte([4, 5, 6]), creta: ['10 unități de mii = 1 zece de mii', '10 zeci de mii = 1 sută de mii', '10 sute de mii = 1 milion'], cretaY: 230 } },
  { c: 'B', q: { text: 'Câte mii fac o sută de mii?', var: [100, 10, 1000], corect: 100, bine: 'Bravo! O sută de mii înseamnă o sută de grupe de câte o mie, chiar cum îi spune numele.', rau: 'Numele numărului ne dă răspunsul: o sută de mii înseamnă o sută de grupe de câte o mie.' }, s: { obiecte: trepte([5]), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum numărăm din zece mii în zece mii: zece mii, douăzeci de mii, treizeci de mii, până la o sută de mii.', s: { obiecte: zece('zm', 10000) } },
  { c: 'B', poza: 'arata', t: 'Apoi din sută de mii în sută de mii, până la nouă sute de mii. Încă o sută de mii și ajungem la un milion: unu urmat de șase zerouri.', s: { obiecte: zece('sm', 100000) } },
  { c: 'B', poza: 'arata', t: 'Putem număra și din mie în mie, pornind de oriunde. După două sute treizeci și opt de mii vine două sute treizeci și nouă de mii, apoi două sute patruzeci de mii.', s: { obiecte: zece('m', 1000, 235000, [3, 4, 5]) } },
  { c: 'B', q: { text: '90 000, 100 000, 110 000, ?', rostit: 'Numărăm din zece mii în zece mii: nouăzeci de mii, o sută de mii, o sută zece mii. Ce număr urmează?', var: [120000, 111000, 200000], corect: 120000, bine: 'Corect! Adunăm încă zece mii: o sută douăzeci de mii.', rau: 'Pasul este de zece mii. O sută zece mii plus zece mii fac o sută douăzeci de mii.' }, s: { obiecte: [], creta: ['90 000, 100 000, 110 000, ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Fiecare număr are vecini. Numărul care vine imediat după el se numește succesor: e cu unu mai mare. Numărul care vine imediat înainte se numește predecesor: e cu unu mai mic.', s: { obiecte: [nr('a', '399 999', 140, 140, { l: 'predecesorul', m: 30 }), nr('b', '400 000', 312, 140, { bg: '#fde68a', m: 36 }), nr('c', '400 001', 484, 140, { l: 'succesorul', m: 30 })], creta: [] } },
  { c: 'B', q: { text: 'Care este succesorul numărului 59 999?', rostit: 'Care este succesorul numărului cincizeci și nouă de mii nouă sute nouăzeci și nouă?', var: [60000, 59998, 50000], corect: 60000, bine: 'Bravo! Cu unu mai mult: șaizeci de mii. Toți nouării s-au făcut zero.', rau: 'Succesorul este cu unu mai mare. Cincizeci și nouă de mii nouă sute nouăzeci și nouă plus unu fac șaizeci de mii.' } },

  // Clase și ordine
  { cap: 3, c: 'B', poza: 'arata', t: 'Ca să citim un număr mare, îi grupăm cifrele câte trei, de la dreapta. Fiecare grupă este o clasă. În dreapta stă clasa unităților: unități, zeci, sute. În stânga ei, clasa miilor: unități de mii, zeci de mii, sute de mii.', s: { obiecte: tabel(472816) } },
  { c: 'B', poza: 'arata', t: 'Fiecare loc este un ordin. Le numărăm de la dreapta: unitățile sunt ordinul întâi, zecile al doilea, sutele al treilea. Unitățile de mii, zecile de mii și sutele de mii sunt ordinele patru, cinci și șase.', s: { obiecte: tabel(472816, { ord: true }) } },
  { c: 'B', q: { text: 'Ce ordin sunt zecile de mii?', var: ['al cincilea', 'al patrulea', 'al șaselea'], corect: 'al cincilea', bine: 'Bravo! De la dreapta: unități, zeci, sute, unități de mii, iar zecile de mii sunt al cincilea ordin.', rau: 'Pornim din dreapta: unu, unitățile; doi, zecile; trei, sutele; patru, unitățile de mii; cinci, zecile de mii.' }, s: { obiecte: tabel(472816, { lum: ['zm'] }) } },
  { c: 'B', q: { text: 'În 472 816, cifrele 4, 7 și 2 formează…', rostit: 'În numărul patru sute șaptezeci și două de mii opt sute șaisprezece, primele trei cifre din stânga formează…', var: ['clasa miilor', 'clasa unităților', 'clasa milioanelor'], corect: 'clasa miilor', bine: 'Corect! Grupa din stânga este clasa miilor: patru sute șaptezeci și două de mii.', rau: 'Grupăm câte trei de la dreapta: opt, unu, șase este clasa unităților. Patru, șapte, doi formează clasa miilor.' }, s: { obiecte: tabel(472816, { lum: ['sm', 'zm', 'um'] }) } },
  { c: 'C', poza: 'gandeste', t: 'Și un milion? Are șapte cifre. Unde stă al șaptelea ordin?' },
  { c: 'B', poza: 'arata', t: 'Cu milionul începe o clasă nouă, clasa milioanelor. Un milion are unu în clasa milioanelor, iar în celelalte două clase are numai zerouri. Clasa milioanelor o vei studia mai târziu.', s: { obiecte: [nr('mil', '1 000 000', 312, 110, { m: 60, l: 'un milion: șapte cifre' })], creta: ['1 | 000 | 000', 'milioane | mii | unități'], cretaY: 230 } },

  // Citim numerele
  { cap: 4, c: 'B', poza: 'arata', t: 'Citim pe clase, de la stânga. Clasa miilor se citește ca un număr de trei cifre, urmat de cuvântul mii: patru sute șaptezeci și două de mii. Apoi clasa unităților: opt sute șaisprezece.', s: { obiecte: [nr('n', '472 816', 312, 70, { m: 56 }), nr('a', '472', 180, 220, { bg: '#bfdbfe', l: 'patru sute șaptezeci și două de mii' }), nr('b', '816', 450, 220, { bg: '#bbf7d0', l: 'opt sute șaisprezece' })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ascultă cuvântul de. Când clasa miilor se termină cu un număr de la unu la nouăsprezece, nu-l spunem: cinci mii, o sută cinci mii. În rest îl spunem: douăzeci de mii, trei sute de mii.', s: { obiecte: [], creta: ['5 000: cinci mii', '105 000: o sută cinci mii', '20 000: douăzeci de mii', '300 000: trei sute de mii'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Și încă ceva: spunem o mie, dar două mii, douăsprezece mii, douăzeci și două de mii. Cuvântul mii cere forma două, nu doi.', s: { creta: ['1 000: o mie', '2 000: două mii', '12 000: douăsprezece mii', '22 000: douăzeci și două de mii'], cretaY: 100 } },
  { c: 'B', q: { text: 'Cum se citește 430 000?', rostit: 'Cum se citește numărul de pe tablă?', var: ['patru sute treizeci de mii', 'patru sute treizeci mii', 'patruzeci și trei de mii'], corect: 'patru sute treizeci de mii', bine: 'Corect! Clasa miilor se termină cu treizeci, deci spunem de.', rau: 'Clasa miilor este patru sute treizeci. Se termină cu treizeci, deci spunem patru sute treizeci de mii.' }, s: { obiecte: [nr('n', '430 000', 312, 130, { m: 64 })], creta: [] } },
  { c: 'B', q: { text: 'Cum se citește 12 008?', rostit: 'Cum se citește numărul de pe tablă?', var: ['douăsprezece mii opt', 'doisprezece mii opt', 'douăsprezece mii optzeci'], corect: 'douăsprezece mii opt', bine: 'Bravo! Douăsprezece mii, apoi clasa unităților: opt.', rau: 'Cu mii spunem douăsprezece, nu doisprezece. Clasa unităților, zero, zero, opt, se citește opt.' }, s: { obiecte: [nr('n', '12 008', 312, 130, { m: 64 })] } },

  // Scriem cu cifre
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum scriem cu cifre. Tu spui, eu scriu: două sute șase mii patruzeci. Întâi clasa miilor: două sute șase. Apoi clasa unităților: patruzeci.', s: { obiecte: tabel(206040, { ascuns: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Clasa miilor: doi, zero, șase. Clasa unităților: patruzeci, adică zero, patru, zero.', s: { obiecte: tabel(206040, { lum: ['zm', 's', 'u'] }) } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Ai pus zero la sute, pentru că după clasa miilor, clasa unităților are mereu trei cifre. Pe tablă și în caiet lăsăm un mic spațiu între clase.', s: { obiecte: [nr('n', fmt(206040), 312, 150, { m: 60 })] } },
  { c: 'B', q: { text: 'Scrie cu cifre: șase sute de mii șaptezeci', rostit: 'Cum se scrie cu cifre numărul șase sute de mii șaptezeci?', var: [600070, 600700, 60070, 670000], corect: 600070, bine: 'Bravo! Clasa miilor: șase sute. Clasa unităților: șaptezeci, scris zero, șapte, zero.', rau: 'Clasa unităților este șaptezeci și are nevoie de trei cifre: zero, șapte, zero. În față stă clasa miilor: șase, zero, zero.' } },
  { c: 'B', q: { text: 'Scrie cu cifre: optzeci și cinci de mii cinci sute', rostit: 'Cum se scrie cu cifre numărul optzeci și cinci de mii cinci sute?', var: [85500, 855000, 80550], corect: 85500, bine: 'Corect! Clasa miilor are doar două cifre: opt, cinci. Clasa unităților: cinci, zero, zero.', rau: 'Clasa miilor este optzeci și cinci: opt, cinci. Clasa unităților este cinci sute: cinci, zero, zero.' } },

  // Scriem cu litere
  { cap: 6, c: 'B', poza: 'arata', t: 'Scrierea cu litere înseamnă scrierea numărului în cuvinte, exact cum îl citim. Cuvintele se scriu separat, iar între zeci și unități punem și.', s: { obiecte: [], creta: ['115 200 =', 'o sută cincisprezece mii două sute', '47 036 =', 'patruzeci și șapte de mii treizeci și șase'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Scriem fără greșeli numerele de la unsprezece la nouăsprezece: unsprezece, doisprezece, paisprezece, șaisprezece. Atenție la paisprezece și la șaisprezece.', s: { creta: ['11 unsprezece · 12 doisprezece', '14 paisprezece · 16 șaisprezece', '60 șaizeci · 70 șaptezeci'], cretaY: 120 } },
  { c: 'B', q: { text: 'Care este scrierea corectă a numărului 64 016?', rostit: 'Care este scrierea corectă, cu litere, a numărului de pe tablă?', var: ['șaizeci și patru de mii șaisprezece', 'șaizeci și patru mii șaisprezece', 'șasezeci și patru de mii șasesprezece'], corect: 'șaizeci și patru de mii șaisprezece', bine: 'Bravo! Scriem șaizeci și șaisprezece, iar după șaizeci și patru spunem de mii.', rau: 'Scriem șaizeci și șaisprezece. Clasa miilor se termină cu șaizeci și patru, deci spunem de mii.' }, s: { obiecte: [nr('n', '64 016', 312, 140, { m: 60 })], creta: [] } },

  { c: 'B', q: { text: 'Cum scriem cu litere 30 019?', rostit: 'Cum scriem cu litere numărul de pe tablă?', var: ['treizeci de mii nouăsprezece', 'treizeci mii nouăsprezece', 'treizeci de mii nouăzeci'], corect: 'treizeci de mii nouăsprezece', bine: 'Bravo! Treizeci de mii, apoi clasa unităților: zero, unu, nouă, adică nouăsprezece.', rau: 'Clasa miilor este treizeci, deci spunem de mii. Clasa unităților, zero, unu, nouă, înseamnă nouăsprezece.' }, s: { obiecte: [nr('n', '30 019', 312, 140, { m: 60 })] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: scriem cifrele exact cum auzim cuvintele. Trei sute de mii cinci nu se scrie trei, zero, zero, cinci. Clasa unităților are trei cifre: zero, zero, cinci.', s: { obiecte: [], creta: ['trei sute de mii cinci', 'greșit: 3005', 'corect: 300 005'], cretaY: 120 } },
  { c: 'B', q: { text: 'Scrie cu cifre: patru sute de mii patru', rostit: 'Cum se scrie cu cifre numărul patru sute de mii patru?', var: [400004, 4004, 400040, 404000], corect: 400004, bine: 'Perfect! Patru, zero, zero în clasa miilor, apoi zero, zero, patru în clasa unităților.', rau: 'Fiecare clasă are aici trei cifre. Clasa miilor: patru sute. Clasa unităților: patru, scris zero, zero, patru.' }, s: { creta: [] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: grupăm cifrele câte trei pornind din dreapta, nu din stânga. Patruzeci și cinci de mii șase sute are în dreapta grupa șase sute, iar în stânga rămân doar două cifre.', s: { creta: ['corect: 45 600', 'greșit: 456 00'], cretaY: 130 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: cel mai mic și cel mai mare. Cel mai mare număr cu cinci cifre are numai cifra nouă. Cel mai mic număr cu șase cifre este o sută de mii, iar cel mai mic cu șapte cifre este un milion.', s: { creta: ['cel mai mare cu 5 cifre: 99 999', 'cel mai mic cu 6 cifre: 100 000', 'cel mai mare cu 6 cifre: 999 999', 'cel mai mic cu 7 cifre: 1 000 000'], cretaY: 90 } },
  { c: 'B', q: { text: 'Care este cel mai mic număr cu 6 cifre?', rostit: 'Care este cel mai mic număr cu șase cifre?', var: [100000, 111111, 999999, 100001], corect: 100000, bine: 'Bravo! Unu urmat de cinci zerouri: o sută de mii.', rau: 'Cel mai mic număr cu șase cifre are unu pe primul loc și zero pe toate celelalte: o sută de mii.' } },
  { c: 'B', q: { text: 'Care este predecesorul lui 1 000 000?', rostit: 'Care este predecesorul numărului un milion?', var: [999999, 99999, 900000], corect: 999999, bine: 'Corect! Cu unu mai puțin: cel mai mare număr cu șase cifre.', rau: 'Predecesorul este cu unu mai mic. Un milion minus unu înseamnă nouă sute nouăzeci și nouă de mii nouă sute nouăzeci și nouă.' }, s: { creta: [] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Pe chitanțe și pe documentele de la bancă, sumele se scriu și cu cifre, și cu litere. Așa nimeni nu le poate schimba.', s: { obiecte: [{ k: 'chit', e: '🧾', m: 100, x: 312, y: 100 }], creta: ['85 000 lei', 'optzeci și cinci de mii de lei'], cretaY: 220 } },
  { c: 'B', q: { text: '🧾 Pe chitanță scrie: două sute cincisprezece mii de lei. Cum se scrie suma cu cifre?', rostit: 'Pe o chitanță scrie: două sute cincisprezece mii de lei. Cum se scrie suma cu cifre?', var: [215000, 205150, 21500, 250015], corect: 215000, bine: 'Corect! Clasa miilor: două sute cincisprezece. Clasa unităților e goală: zero, zero, zero.', rau: 'Clasa miilor este două sute cincisprezece, iar clasa unităților e goală: zero, zero, zero.' }, s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum o ghicitoare. Sunt un număr de șase cifre. În clasa miilor am două sute cincizeci, iar în clasa unităților am șapte. Ce număr sunt?', s: { obiecte: tabel(250007, { ascuns: true }) } },
  { c: 'B', q: { text: 'Ce număr sunt?', var: [250007, 250700, 257000, 25007], corect: 250007, bine: 'Bravo! Clasa unităților are trei cifre: zero, zero, șapte. Numărul este două sute cincizeci de mii șapte.', rau: 'Clasa miilor: doi, cinci, zero. Clasa unităților: șapte, scris zero, zero, șapte.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Împart numărul în clase de câte trei cifre, de la dreapta. Citesc întâi clasa miilor, iar clasa unităților o scriu mereu cu trei cifre.', s: { obiecte: tabel(250007, { lum: ['um', 's', 'z'] }) } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Zece unități de mii fac o zece de mii; zece zeci de mii fac o sută de mii.', 'Zece sute de mii fac un milion, cel mai mic număr cu șapte cifre.', 'Clasa unităților: unități, zeci, sute, ordinele unu, doi, trei.', 'Clasa miilor: unități de mii, zeci de mii, sute de mii, ordinele patru, cinci, șase.', 'Citim pe clase: cinci mii, dar douăzeci de mii.', 'După clasa miilor, clasa unităților are mereu trei cifre.', 'Cu litere, cuvintele se scriu separat, cu și între zeci și unități.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Clasa: o grupă de trei ordine.', 'Ordinul: locul unei cifre în număr.', 'Succesorul: numărul cu unu mai mare.', 'Predecesorul: numărul cu unu mai mic.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    '10 unități de mii = 1 zece de mii (10 000); 10 zeci de mii = 1 sută de mii (100 000); 10 sute de mii = 1 milion (1 000 000).',
    'Grupăm cifrele câte trei, de la dreapta. Clasa unităților: U, Z, S (ordinele 1, 2, 3). Clasa miilor: UM, ZM, SM (ordinele 4, 5, 6).',
    'Citim pe clase, de la stânga: 472 816 = patru sute șaptezeci și două de mii opt sute șaisprezece.',
    'Spunem „de mii” după 20 și mai mult: douăzeci de mii, dar cinci mii, o sută cinci mii. Spunem două mii, douăsprezece mii.',
    'După clasa miilor, clasa unităților are mereu trei cifre: optzeci de mii trei = 80 003.',
    'Cu litere, cuvintele se scriu separat, iar între zeci și unități punem „și”: 47 036 = patruzeci și șapte de mii treizeci și șase.',
    'Succesorul = numărul cu 1 mai mare; predecesorul = numărul cu 1 mai mic. Cel mai mic număr natural este 0.',
    'Cel mai mare număr cu 6 cifre: 999 999. Cel mai mic număr cu 7 cifre: 1 000 000.',
  ],
  cuvinte: [
    { cuvant: 'clasă', sens: 'o grupă de trei ordine: clasa unităților, clasa miilor' },
    { cuvant: 'ordin', sens: 'locul unei cifre în număr: unități, zeci, sute…' },
    { cuvant: 'succesor', sens: 'numărul care vine imediat după, cu 1 mai mare' },
    { cuvant: 'predecesor', sens: 'numărul care vine imediat înainte, cu 1 mai mic' },
    { cuvant: 'milion', sens: '1 000 000 – zece sute de mii' },
  ],
  intrebari: [
    { q: 'Scrie cu cifre: trei sute patru mii nouăzeci.', r: '304 090' },
    { q: 'Scrie cu litere: 56 012.', r: 'cincizeci și șase de mii doisprezece' },
    { q: 'Care este succesorul lui 409 999?', r: '410 000' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Grupează cifrele câte trei, de la dreapta. Citește întâi clasa miilor, apoi clasa unităților. Clasa unităților are mereu trei cifre.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Câte cifre are numărul 100 000?', 'Câte cifre are numărul o sută de mii?', 6, [5, 7]),
    e('Câte zeci de mii fac o sută de mii?', null, 10, [100, 1000], 'Fiecare treaptă este de zece ori mai mare decât cea dinainte.'),
    e('Scrie cu cifre: cinci sute patruzeci de mii trei sute', 'Cum se scrie cu cifre numărul cinci sute patruzeci de mii trei sute?', 540300, [504300, 540030]),
    e('Cum se citește 70 080?', 'Cum se citește numărul scris pe ecran?', 'șaptezeci de mii optzeci', ['șapte mii optzeci', 'șaptezeci de mii opt sute']),
    // mediu
    e('390 000, 400 000, 410 000, ?', 'Numărăm din zece mii în zece mii: trei sute nouăzeci de mii, patru sute de mii, patru sute zece mii. Ce urmează?', 420000, [411000, 500000], 'Pasul este de zece mii. Adună zece mii la ultimul număr.'),
    e('Ce ordin sunt sutele de mii?', null, 'al șaselea', ['al cincilea', 'al treilea'], 'Numără ordinele de la dreapta: unități, zeci, sute, unități de mii, zeci de mii, sute de mii.'),
    e('Scrie cu cifre: două sute nouă mii nouă', 'Cum se scrie cu cifre numărul două sute nouă mii nouă?', 209009, [290009, 209900]),
    e('Cum se citește 2 000?', 'Cum se citește numărul de pe ecran?', 'două mii', ['doi mii', 'două de mii'], 'Cuvântul mii cere forma două.'),
    e('Care este predecesorul lui 300 000?', 'Care este predecesorul numărului trei sute de mii?', 299999, [300001, 299000], 'Predecesorul este cu unu mai mic.'),
    // de gândire
    e('Ce număr are 4 în clasa miilor și 4 în clasa unităților?', 'Un număr are patru în clasa miilor și patru în clasa unităților. Ce număr este?', 4004, [44, 400004], 'Patru în clasa miilor înseamnă patru mii. Clasa unităților se scrie cu trei cifre: zero, zero, patru.'),
    e('Care este cel mai mare număr cu 5 cifre?', 'Care este cel mai mare număr cu cinci cifre?', 99999, [10000, 999999], 'Cel mai mare număr cu cinci cifre are numai cifra nouă.'),
    e('Care scriere cu litere este corectă pentru 16 014?', 'Care scriere cu litere este corectă pentru numărul de pe ecran?', 'șaisprezece mii paisprezece', ['șasesprezece mii patrusprezece', 'șaisprezece de mii paisprezece']),
    e('Ce număr vine chiar după 99 999?', 'Ce număr vine chiar după nouăzeci și nouă de mii nouă sute nouăzeci și nouă?', 100000, [99998, 1000000], 'Succesorul: adaugă unu. Obții cel mai mic număr cu șase cifre.'),
  ];
}
