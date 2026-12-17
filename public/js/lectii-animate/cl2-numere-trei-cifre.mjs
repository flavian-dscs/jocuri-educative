// Matematică și explorarea mediului, clasa a II-a: Numerele de trei cifre: sute, zeci, unități (formare, citire, scriere cu cifre și cu litere; zero pe locul zecilor sau al unităților). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-numere-trei-cifre', titlu: 'Numerele de trei cifre: sute, zeci, unități', icon: '🔢', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-numere-trei-cifre'] };
export const CAPITOLE = ['Pornim', 'Sute, zeci, unități', 'Citim și scriem', 'Zero la mijloc', 'Regula'];

// un număr desenat: sutele (cartonașe mari „100”) sus, zecile („10”) la mijloc, unitățile (bile) jos
const sir = (p, cate, pas, o, y, lum) => Array.from({ length: cate }, (_, i) => ({ k: `${p}${i}`, ...o, x: Math.round(312 + (i - (cate - 1) / 2) * pas), y, lumina: lum }));
const desen = (n, lum = null) => [
  ...sir('s', Math.floor(n / 100), 90, { w: '100', box: true, bg: '#93c5fd', m: 28 }, 55, lum === 's'),
  ...sir('z', Math.floor(n / 10) % 10, 64, { w: '10', box: true, bg: '#bfdbfe', m: 26 }, 130, lum === 'z'),
  ...sir('u', n % 10, 48, { e: '🟡', m: 32 }, 200, lum === 'u'),
];
// tabelul S Z U, cu câte o cifră pe cartonaș, aliniate pe aceleași coloane
const XS = 232, XZ = 312, XU = 392;
const tabel = (n, lum = null, y = 130) => [
  ...[['hs', 'S', XS], ['hz', 'Z', XZ], ['hu', 'U', XU]].map(([k, w, x]) => ({ k, w, m: 34, c: '#fde68a', x, y: y - 72 })),
  ...[['cs', Math.floor(n / 100), XS, 's'], ['cz', Math.floor(n / 10) % 10, XZ, 'z'], ['cu', n % 10, XU, 'u']].map(([k, c, x, col]) => ({ k, w: String(c), box: true, m: 52, x, y, bg: lum === col ? '#fde68a' : '#fffbea', lumina: lum === col })),
];
const nr = (k, w, x, y, l) => ({ k, w, l, box: true, m: 44, bg: '#fffbea', x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi cunoaștem numerele cu trei cifre. Ele au sute, zeci și unități.' },
  { c: 'C', poza: 'gandeste', t: 'Am două sute patruzeci și trei de timbre în album. Cum scriu numărul ăsta cu cifre?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi îl desenăm. Cartonașele mari sunt sute, cele mici sunt zeci, iar bilele sunt unități. Avem două sute, patru zeci și trei unități.', s: { obiecte: desen(243), creta: ['2 sute, 4 zeci, 3 unități'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Acum îl scriem în tabel: S de la sute, Z de la zeci, U de la unități. Sutele stau în stânga, unitățile în dreapta.', s: { obiecte: tabel(243), creta: ['!243 = 200 + 40 + 3'], cretaY: 230 } },
  { c: 'B', q: { text: 'Câte zeci are 586?', rostit: 'Câte zeci are numărul cinci sute optzeci și șase?', var: [8, 5, 6], corect: 8, bine: 'Bravo! Cifra din mijloc arată zecile: opt.', rau: 'Cifra din mijloc arată zecile. La cinci sute optzeci și șase, ea este opt.' }, s: { obiecte: tabel(586), creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Citim întâi sutele, apoi zecile și unitățile, ca la numerele mai mici. Trei sute cincizeci și unu.', s: { obiecte: [nr('n1', '351', 312, 110, 'trei sute cincizeci și unu')] } },
  { c: 'B', poza: 'arata', t: 'Când scriem cu litere, spunem o sută și două sute. Apoi scriem zecile și unitățile la fel ca până acum.', s: { obiecte: [{ k: 'n1', w: '125', box: true, bg: '#fde68a', m: 32, x: 90, y: 90 }, { k: 'c1', w: 'o sută douăzeci și cinci', box: true, m: 24, x: 375, y: 90 }, { k: 'n2', w: '218', box: true, bg: '#fde68a', m: 32, x: 90, y: 190 }, { k: 'c2', w: 'două sute optsprezece', box: true, m: 24, x: 375, y: 190 }] } },
  { c: 'B', q: { text: '4 sute, 7 zeci și 2 unități = ?', rostit: 'Ce număr are patru sute, șapte zeci și două unități?', var: [472, 274, 427], corect: 472, bine: 'Corect! Întâi sutele: patru, apoi zecile: șapte, apoi unitățile: doi. Patru sute șaptezeci și doi.', rau: 'Scriem în ordine: sutele, zecile, unitățile. Patru, șapte, doi: patru sute șaptezeci și doi.' }, s: { obiecte: desen(472) } },
  { c: 'B', q: { text: 'Cum se citește 619?', rostit: 'Cum se citește numărul de pe tablă?', var: ['șase sute nouăsprezece', 'șase sute nouăzeci', 'nouăsprezece'], corect: 'șase sute nouăsprezece', bine: 'Bravo! Șase sute, și apoi o zece cu nouă unități: nouăsprezece.', rau: 'Avem șase sute, o zece și nouă unități. Citim: șase sute nouăsprezece.' }, s: { obiecte: [{ k: 'n1', w: '619', box: true, bg: '#fffbea', m: 60, x: 312, y: 130 }] } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și dacă un număr nu are zeci? Cum scriu trei sute cinci?', s: { obiecte: desen(305), creta: ['3 sute, 0 zeci, 5 unități'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Locul zecilor nu rămâne gol. Scriem acolo cifra zero: trei, zero, cinci.', s: { obiecte: tabel(305, 'z'), creta: ['!305'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Atenție! Trei sute cinci și trei sute cincizeci sunt numere diferite. Trei sute cincizeci are cinci zeci și zero unități.', s: { obiecte: [nr('n1', '305', 180, 110, '3 sute, 0 zeci, 5 unități'), nr('n2', '350', 444, 110, '3 sute, 5 zeci, 0 unități')], creta: [] } },
  { c: 'B', q: { text: 'Cum se scrie: opt sute patru?', rostit: 'Cum se scrie cu cifre numărul opt sute patru?', var: [804, 84, 840], corect: 804, bine: 'Perfect! Opt sute, zero zeci, patru unități: opt, zero, patru.', rau: 'Opt sute patru nu are zeci, așa că punem zero la mijloc: opt, zero, patru.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: '600 + 30 + 7 = ?', rostit: 'Șase sute plus treizeci plus șapte. Ce număr formăm?', var: [637, 736, 6307], corect: 637, bine: 'Bravo! Șase sute, trei zeci și șapte unități: șase sute treizeci și șapte.', rau: 'Șase sute înseamnă șase sute, treizeci înseamnă trei zeci, șapte înseamnă șapte unități. Șase sute treizeci și șapte.' }, s: { obiecte: [], creta: ['600 + 30 + 7 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Sute, zeci, unități, și pun zero când lipsește ceva.', s: { creta: ['!600 + 30 + 7 = 637'] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum sunt făcute numerele cu trei cifre.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Numerele cu trei cifre', randuri: ['Prima cifră arată sutele, a doua zecile, a treia unitățile.', '243 = 2 sute, 4 zeci, 3 unități.', 'Când lipsesc zecile, scriem 0: 305.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Prima cifră arată sutele, a doua zecile, a treia unitățile. Când lipsește ceva, scrii 0.' });
  return [
    e('Câte sute are 724?', 'Câte sute are numărul șapte sute douăzeci și patru?', 7, [2, 4]),
    e('3 sute, 6 zeci, 8 unități = ?', 'Trei sute, șase zeci și opt unități. Ce număr este?', 368, [863, 386]),
    e('Cum se scrie: nouă sute doi?', 'Cum se scrie cu cifre numărul nouă sute doi?', 902, [92, 920]),
    e('Câte unități are 450?', 'Câte unități are numărul patru sute cincizeci?', 0, [5, 4]),
    e('500 + 70 + 1 = ?', 'Cinci sute plus șaptezeci plus unu. Ce număr formăm?', 571, [517, 5701]),
    e('Câte zeci are 209?', 'Câte zeci are numărul două sute nouă?', 0, [2, 9]),
  ];
}
