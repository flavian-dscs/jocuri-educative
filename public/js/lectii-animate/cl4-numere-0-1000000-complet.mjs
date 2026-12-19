// Matematică, clasa a IV-a: Numerele naturale de la 0 la 1 000 000, pe larg: treptele (zece unități de mii → o zece de mii →
// o sută de mii → un milion), numărarea cu pas de 10 000 și 100 000, clasele și ordinele numerotate de la 1 la 6, citirea pe clase
// (când spunem „de mii”), scrierea cu cifre și cu litere, capcanele (zerourile din clasa unităților, gruparea de la dreapta),
// cel mai mic și cel mai mare număr de 5, 6 și 7 cifre, sume scrise pe chitanță. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-numere-0-1000000-complet', baza: 'cl4-numere-0-1000000', titlu: 'Numerele până la 1 000 000: clasa unităților și clasa miilor', icon: '🔢', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-numere-0-1000000'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// numerele mari se scriu pe tablă cu cifrele grupate câte trei: 472 816
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
// un cartonaș cu un număr; `l` = eticheta mică, dedesubt
const nr = (k, w, x, y, alt = {}) => ({ k, w: String(w), box: true, bg: '#fffbea', m: 40, x, y, ...alt });
// treptele numerelor: fiecare este de zece ori mai mare decât cea dinainte (patru sus, trei jos)
const TR = [['1', 'o unitate'], ['10', 'o zece'], ['100', 'o sută'], ['1 000', 'o mie'], ['10 000', 'zece mii'], ['100 000', 'o sută de mii'], ['1 000 000', 'un milion']];
const trepte = (lum = []) => TR.map(([w, l], i) => ({ k: `t${i}`, w, l, box: true, bg: lum.includes(i) ? '#fde68a' : '#dbeafe', lumina: lum.includes(i), m: 24, x: i < 4 ? 90 + i * 148 : 140 + (i - 4) * 172, y: i < 4 ? 55 : 150 }));
// zece cartonașe pe două rânduri, de câte cinci: din zece mii în zece mii sau din sută de mii în sută de mii
const zece = (p, pas, lum = []) => Array.from({ length: 10 }, (_, i) => ({ k: `${p}${i}`, w: fmt((i + 1) * pas), box: true, bg: i === 9 ? '#fde68a' : '#fffbea', m: 22, x: 80 + (i % 5) * 116, y: i < 5 ? 80 : 170, lumina: lum.includes(i + 1) }));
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

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi călătorim prin numerele mari, până la un milion. Le formăm, le împărțim în clase, le citim și le scriem cu cifre și cu litere.' },
  { c: 'C', poza: 'gandeste', t: 'Până acum am lucrat cu numere până la zece mii. Ce vine după ele?' },
  { c: 'B', poza: 'arata', t: 'Să urcăm pe treptele numerelor. Zece unități fac o zece, zece zeci fac o sută, zece sute fac o mie. Fiecare treaptă este de zece ori mai mare decât cea dinainte.', s: { obiecte: trepte([0, 1, 2, 3]), creta: ['10 unități = 1 zece', '10 zeci = 1 sută', '10 sute = 1 mie'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Urcăm mai departe. Zece unități de mii fac o zece de mii, adică zece mii. Zece zeci de mii fac o sută de mii, iar zece sute de mii fac un milion.', s: { obiecte: trepte([4, 5, 6]), creta: ['10 unități de mii = 1 zece de mii', '10 zeci de mii = 1 sută de mii', '10 sute de mii = 1 milion'], cretaY: 230 } },
  { c: 'B', q: { text: 'Câte mii fac o sută de mii?', rostit: null, var: [100, 10, 1000], corect: 100, bine: 'Bravo! O sută de mii înseamnă o sută de grupe de câte o mie, chiar cum îi spune numele.', rau: 'Numele numărului ne dă răspunsul: o sută de mii înseamnă o sută de grupe de câte o mie.' } },
  { c: 'B', poza: 'arata', t: 'Numerele mari ne înconjoară. Un stadion mare are zeci de mii de locuri, iar un oraș mare are sute de mii de locuitori. Ca să le citim și să le scriem corect, avem nevoie de o regulă simplă.', s: { obiecte: [{ k: 'stadion', e: '🏟️', l: 'zeci de mii de locuri', m: 100, x: 190, y: 130 }, { k: 'oras', e: '🏙️', l: 'sute de mii de locuitori', m: 100, x: 434, y: 130 }], creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi numărăm din zece mii în zece mii: zece mii, douăzeci de mii, treizeci de mii, până la o sută de mii.', s: { obiecte: zece('zm', 10000, [10]) } },
  { c: 'B', poza: 'arata', t: 'Apoi din sută de mii în sută de mii, până la nouă sute de mii. Încă o sută de mii și ajungem la un milion: unu urmat de șase zerouri, adică șapte cifre.', s: { obiecte: zece('sm', 100000, [10]) } },
  { c: 'B', q: { text: '90 000, 100 000, 110 000, ?', rostit: 'Numărăm din zece mii în zece mii: nouăzeci de mii, o sută de mii, o sută zece mii. Ce număr urmează?', var: [120000, 111000, 200000], corect: 120000, bine: 'Corect! Adunăm încă zece mii: o sută douăzeci de mii.', rau: 'Pasul este de zece mii. O sută zece mii plus zece mii fac o sută douăzeci de mii.' }, s: { obiecte: [], creta: ['90 000, 100 000, 110 000, ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Ca să citim un număr mare, îi grupăm cifrele câte trei, de la dreapta. Fiecare grupă este o clasă. În dreapta stă clasa unităților, iar în stânga ei, clasa miilor.', s: { obiecte: tabel(472816), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Fiecare loc din tabel este un ordin. Le numărăm de la dreapta: unitățile sunt ordinul întâi, zecile al doilea, sutele al treilea. Urmează unitățile de mii, zecile de mii și sutele de mii: ordinele patru, cinci și șase.', s: { obiecte: tabel(472816, { ord: true }) } },
  { c: 'B', q: { text: 'Ce ordin sunt zecile de mii?', rostit: null, var: ['al cincilea', 'al patrulea', 'al șaselea'], corect: 'al cincilea', bine: 'Bravo! De la dreapta: unități, zeci, sute, unități de mii, iar zecile de mii sunt al cincilea ordin.', rau: 'Pornim din dreapta: unu, unitățile; doi, zecile; trei, sutele; patru, unitățile de mii; cinci, zecile de mii.' } },
  { c: 'B', poza: 'arata', t: 'Citim pe clase, de la stânga. Clasa miilor se citește ca un număr de trei cifre, urmat de cuvântul mii: patru sute șaptezeci și două de mii. Apoi clasa unităților: opt sute șaisprezece.', s: { obiecte: [nr('n', '472 816', 312, 70, { m: 56 }), nr('a', '472', 180, 220, { bg: '#bfdbfe', l: 'patru sute șaptezeci și două de mii' }), nr('b', '816', 450, 220, { bg: '#bbf7d0', l: 'opt sute șaisprezece' })] } },
  { c: 'B', poza: 'arata', t: 'Ascultă cuvântul de. Când clasa miilor se termină cu un număr de la unu la nouăsprezece, nu-l spunem: cinci mii, o sută cinci mii. În rest îl spunem: douăzeci de mii, trei sute de mii.', s: { obiecte: [], creta: ['5 000: cinci mii', '105 000: o sută cinci mii', '20 000: douăzeci de mii', '300 000: trei sute de mii'], cretaY: 100 } },
  { c: 'B', q: { text: 'Cum se citește 430 000?', rostit: 'Cum se citește numărul de pe tablă?', var: ['patru sute treizeci de mii', 'patru sute treizeci mii', 'patruzeci și trei de mii'], corect: 'patru sute treizeci de mii', bine: 'Corect! Clasa miilor se termină cu treizeci, deci spunem de: patru sute treizeci de mii.', rau: 'Clasa miilor este patru sute treizeci. Se termină cu treizeci, deci spunem patru sute treizeci de mii.' }, s: { obiecte: [nr('n', '430 000', 312, 130, { m: 64 })], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum scriem cu cifre. Tu spui, eu scriu: două sute șase mii patruzeci. Ce cifre punem în fiecare clasă?', s: { obiecte: tabel(206040, { ascuns: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Clasa miilor: două sute șase, adică doi, zero, șase. Clasa unităților: patruzeci, adică zero, patru, zero.', s: { obiecte: tabel(206040, { lum: ['zm', 's', 'u'] }) } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Ai pus zero la sute, pentru că după clasa miilor, clasa unităților are mereu trei cifre. Încă unul: optzeci de mii trei.', s: { obiecte: [], creta: ['optzeci de mii trei = ?'], cretaY: 120 } },
  { c: 'C', poza: 'gandeste', t: 'Clasa miilor: optzeci. Clasa unităților: trei. Scriu opt, zero, trei!', s: { creta: ['optzeci de mii trei = ?', '803 ?'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Aproape! Opt sute trei este un număr mult mai mic. Clasa unităților are nevoie de trei cifre: zero, zero, trei. Corect este optzeci, apoi zero, zero, trei.', s: { creta: ['optzeci de mii trei = ?', 'greșit: 803', 'corect: 80 003'], cretaY: 120 } },
  { c: 'B', q: { text: 'Scrie cu cifre: șase sute de mii șaptezeci', rostit: 'Cum se scrie cu cifre numărul șase sute de mii șaptezeci?', var: [600070, 600700, 60070, 670000], corect: 600070, bine: 'Bravo! Clasa miilor: șase sute. Clasa unităților: șaptezeci, scris zero, șapte, zero.', rau: 'Clasa unităților este șaptezeci și are nevoie de trei cifre: zero, șapte, zero. În față stă clasa miilor: șase, zero, zero.' }, s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'Scrierea cu litere înseamnă scrierea numărului în cuvinte, exact cum îl citim. Cuvintele se scriu separat, iar între zeci și unități punem și.', s: { creta: ['115 200 =', 'o sută cincisprezece mii două sute', '47 036 =', 'patruzeci și șapte de mii treizeci și șase'], cretaY: 100 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: scriem cifrele exact cum auzim cuvintele. Trei sute de mii cinci nu se scrie trei, zero, zero, cinci. Clasa unităților are trei cifre: zero, zero, cinci.', s: { obiecte: [], creta: ['trei sute de mii cinci', 'greșit: 3005', 'corect: 300 005'], cretaY: 120 } },
  { c: 'B', q: { text: 'Scrie cu cifre: patru sute de mii patru', rostit: 'Cum se scrie cu cifre numărul patru sute de mii patru?', var: [400004, 4004, 400040, 404000], corect: 400004, bine: 'Perfect! Patru, zero, zero în clasa miilor, apoi zero, zero, patru în clasa unităților.', rau: 'Fiecare clasă are aici trei cifre. Clasa miilor: patru sute. Clasa unităților: patru, scris zero, zero, patru.' }, s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: grupăm cifrele câte trei pornind din dreapta, nu din stânga. Patruzeci și cinci de mii șase sute are în dreapta grupa șase sute, iar în stânga rămân doar două cifre: patruzeci și cinci.', s: { creta: ['corect: 45 600', 'greșit: 456 00'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: cel mai mic și cel mai mare. Cel mai mare număr cu cinci cifre are numai cifra nouă. Cel mai mic număr cu șase cifre este o sută de mii, iar cel mai mic cu șapte cifre este un milion.', s: { creta: ['cel mai mare cu 5 cifre: 99 999', 'cel mai mic cu 6 cifre: 100 000', 'cel mai mare cu 6 cifre: 999 999', 'cel mai mic cu 7 cifre: 1 000 000'], cretaY: 90 } },
  { c: 'B', q: { text: 'Care este cel mai mic număr cu 6 cifre?', rostit: 'Care este cel mai mic număr cu șase cifre?', var: [100000, 111111, 999999, 100001], corect: 100000, bine: 'Bravo! Unu urmat de cinci zerouri: o sută de mii. Numărul dinaintea lui are doar cinci cifre.', rau: 'Cel mai mic număr cu șase cifre are unu pe primul loc și zero pe toate celelalte: o sută de mii.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Pe chitanțe și pe documentele de la bancă, sumele se scriu și cu cifre, și cu litere. Așa nimeni nu le poate schimba. De exemplu, optzeci și cinci de mii de lei.', s: { obiecte: [{ k: 'chit', e: '🧾', m: 100, x: 312, y: 100 }], creta: ['85 000 lei', 'optzeci și cinci de mii de lei'], cretaY: 220 } },
  { c: 'B', q: { text: '🧾 Pe chitanță scrie: două sute cincisprezece mii de lei. Cum se scrie suma cu cifre?', rostit: 'Pe o chitanță scrie: două sute cincisprezece mii de lei. Cum se scrie suma cu cifre?', var: [215000, 205150, 21500, 250015], corect: 215000, bine: 'Corect! Clasa miilor: două sute cincisprezece. Clasa unităților e goală: zero, zero, zero.', rau: 'Clasa miilor este două sute cincisprezece, iar clasa unităților e goală: zero, zero, zero. Suma este două sute cincisprezece mii de lei.' }, s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum o ghicitoare. Sunt un număr de șase cifre. În clasa miilor am două sute cincizeci, iar în clasa unităților am șapte. Ce număr sunt?', s: { obiecte: tabel(250007, { ascuns: true }) } },
  { c: 'B', q: { text: 'Ce număr sunt?', rostit: null, var: [250007, 250700, 257000, 25007], corect: 250007, bine: 'Bravo! Clasa unităților are trei cifre: zero, zero, șapte. Numărul este două sute cincizeci de mii șapte.', rau: 'Clasa miilor: doi, cinci, zero. Clasa unităților: șapte, scris zero, zero, șapte. Numărul este două sute cincizeci de mii șapte.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Împart numărul în clase de câte trei cifre, de la dreapta. Citesc întâi clasa miilor, iar clasa unităților o scriu mereu cu trei cifre.', s: { obiecte: tabel(250007, { lum: ['um', 's', 'z'] }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte tot ce am învățat despre numerele până la un milion.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Numerele până la un milion', randuri: ['Zece sute de mii fac un milion, cel mai mic număr cu șapte cifre.', 'Clasa unităților: unități, zeci, sute, ordinele 1, 2, 3.', 'Clasa miilor: unități de mii, zeci de mii, sute de mii, ordinele 4, 5, 6.', 'Citim pe clase: cinci mii, dar douăzeci de mii.', 'După clasa miilor, clasa unităților are mereu trei cifre.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Grupează cifrele câte trei, de la dreapta. Citește întâi clasa miilor, apoi clasa unităților. Clasa unităților are mereu trei cifre.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Scrie cu cifre: cinci sute patruzeci de mii trei sute', 'Cum se scrie cu cifre numărul cinci sute patruzeci de mii trei sute?', 540300, [504300, 540030]),
    b('Cum se citește 70 080?', 'Cum se citește numărul scris pe ecran?', 'șaptezeci de mii optzeci', ['șapte mii optzeci', 'șaptezeci de mii opt sute']),
    b('Câte cifre are numărul 100 000?', 'Câte cifre are numărul o sută de mii?', 6, [5, 7]),
    // mediu
    e('390 000, 400 000, 410 000, ?', 'Numărăm din zece mii în zece mii: trei sute nouăzeci de mii, patru sute de mii, patru sute zece mii. Ce urmează?', 420000, [411000, 500000], 'Pasul este de zece mii. Adună zece mii la ultimul număr.'),
    e('Ce ordin sunt sutele de mii?', null, 'al șaselea', ['al cincilea', 'al treilea'], 'Numără ordinele de la dreapta: unități, zeci, sute, unități de mii, zeci de mii, sute de mii.'),
    e('Scrie cu cifre: două sute nouă mii nouă', 'Cum se scrie cu cifre numărul două sute nouă mii nouă?', 209009, [290009, 209900]),
    // de gândire
    e('Ce număr are 4 în clasa miilor și 4 în clasa unităților?', 'Un număr are patru în clasa miilor și patru în clasa unităților. Ce număr este?', 4004, [44, 400004], 'Patru în clasa miilor înseamnă patru mii. Clasa unităților se scrie cu trei cifre: zero, zero, patru.'),
    e('Ce număr vine chiar înainte de 1 000 000?', 'Ce număr vine chiar înainte de un milion?', 999999, [99999, 900000], 'Scade unu din un milion. Obții cel mai mare număr cu șase cifre.'),
  ];
}
