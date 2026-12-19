// Matematică, clasa a IV-a: Numerele naturale de la 0 la 1 000 000: formarea (din zece mii în zece mii, din sută de mii în sută de mii),
// clasa unităților și clasa miilor, citirea pe clase, scrierea cu cifre (clasa unităților are mereu trei cifre). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-numere-0-1000000', titlu: 'Numerele până la 1 000 000: clasa unităților și clasa miilor', icon: '🔢', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-numere-0-1000000'] };
export const CAPITOLE = ['Pornim', 'Clasele', 'Citim', 'Scriem', 'Regula'];

// numerele mari se scriu pe tablă cu cifrele grupate câte trei: 345 128
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
// un cartonaș cu un număr; `l` = eticheta mică, dedesubt
const nr = (k, w, x, y, alt = {}) => ({ k, w: String(w), box: true, bg: '#fffbea', m: 40, x, y, ...alt });
// zece cartonașe pe două rânduri, de câte cinci: din zece mii în zece mii sau din sută de mii în sută de mii
const zece = (p, pas, lum = []) => Array.from({ length: 10 }, (_, i) => ({ k: `${p}${i}`, w: fmt((i + 1) * pas), box: true, bg: i === 9 ? '#fde68a' : '#fffbea', m: 22, x: 80 + (i % 5) * 116, y: i < 5 ? 80 : 170, lumina: lum.includes(i + 1) }));
// tabelul cu cele două clase: SM ZM UM | S Z U; `lum` = ordinele luminate
const COLS = [['sm', 'SM'], ['zm', 'ZM'], ['um', 'UM'], ['s', 'S'], ['z', 'Z'], ['u', 'U']];
const XS = [102, 172, 242, 382, 452, 522];
const tabel = (n, { lum = [], ascuns = false, y = 170 } = {}) => {
  const c = String(n).padStart(6, '0');
  return [
    { k: 'clM', w: 'clasa miilor', box: true, bg: '#bfdbfe', m: 20, x: 172, y: y - 120 },
    { k: 'clU', w: 'clasa unităților', box: true, bg: '#bbf7d0', m: 20, x: 452, y: y - 120 },
    ...COLS.map(([p, w], i) => ({ k: `h${p}`, w, m: 26, c: '#fde68a', x: XS[i], y: y - 65 })),
    ...COLS.map(([p], i) => ({ k: `c${p}`, w: ascuns ? '?' : c[i], box: true, m: 46, x: XS[i], y, bg: lum.includes(p) ? '#fde68a' : '#fffbea', lumina: lum.includes(p) })),
  ];
};

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. În clasa a treia am ajuns până la zece mii. Azi mergem mult mai departe: până la un milion!' },
  { c: 'C', poza: 'gandeste', t: 'Un milion? Cum se ajunge la un număr atât de mare?' },
  { c: 'B', poza: 'arata', t: 'Pornim de la zece mii și numărăm din zece mii în zece mii: douăzeci de mii, treizeci de mii, și tot așa. Zece grupe de câte zece mii fac o sută de mii.', s: { obiecte: zece('zm', 10000, [10]), creta: ['10 grupe de 10 000 = 100 000'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Acum numărăm din sută de mii în sută de mii: două sute de mii, trei sute de mii, până la nouă sute de mii. Încă o sută de mii, și ajungem la un milion!', s: { obiecte: zece('sm', 100000, [10]), creta: ['10 grupe de 100 000 = 1 000 000'], cretaY: 250 } },
  { c: 'B', q: { text: 'Câte cifre are numărul 1 000 000?', rostit: 'Câte cifre are numărul un milion?', var: [7, 6, 9], corect: 7, bine: 'Bravo! Un milion se scrie cu unu urmat de șase zerouri: șapte cifre. Este cel mai mic număr cu șapte cifre.', rau: 'Numărăm: unu și încă șase zerouri. În total, un milion are șapte cifre.' } },
  { c: 'C', poza: 'gandeste', t: 'Și câte mii are un milion?' },
  { c: 'B', poza: 'bucuros', t: 'O mie de mii! Așa cum o mie are o mie de unități, un milion are o mie de mii. Azi lucrăm cu toate numerele de la zero până la el.', s: { obiecte: [nr('mil', '1 000 000', 312, 120, { m: 56, bg: '#fde68a', l: 'un milion = o mie de mii' })], creta: [] } },

  // Clasele
  { cap: 1, c: 'B', poza: 'arata', t: 'Un număr mare se citește ușor dacă îi grupăm cifrele câte trei, începând din dreapta. O astfel de grupă se numește clasă. Uite numărul trei sute patruzeci și cinci de mii o sută douăzeci și opt.', s: { obiecte: tabel(345128) } },
  { c: 'B', poza: 'arata', t: 'Grupa din dreapta este clasa unităților. Are trei ordine: unitățile, zecile și sutele. Aici, în clasa unităților avem o sută douăzeci și opt.', s: { obiecte: tabel(345128, { lum: ['s', 'z', 'u'] }) } },
  { c: 'B', poza: 'arata', t: 'Grupa din stânga este clasa miilor. Are și ea trei ordine: unitățile de mii, zecile de mii și sutele de mii. Aici avem trei sute patruzeci și cinci de mii.', s: { obiecte: tabel(345128, { lum: ['sm', 'zm', 'um'] }) } },
  { c: 'B', q: { text: 'În 345 128, ce număr stă în clasa miilor?', rostit: 'În numărul trei sute patruzeci și cinci de mii o sută douăzeci și opt, ce număr stă în clasa miilor?', var: [345, 128, 451], corect: 345, bine: 'Corect! Primele trei cifre din stânga formează clasa miilor: trei sute patruzeci și cinci. De aceea spunem trei sute patruzeci și cinci de mii.', rau: 'Clasa miilor este grupa din stânga: trei, patru, cinci. Clasa unităților este grupa din dreapta: o sută douăzeci și opt.' } },

  // Citim
  { cap: 2, c: 'B', poza: 'arata', t: 'Citim pe clase, de la stânga la dreapta. Întâi numărul din clasa miilor, urmat de cuvântul mii. Apoi clasa unităților, ca pe un număr de trei cifre.', s: { obiecte: [nr('n', '345 128', 312, 70, { m: 56 }), nr('a', '345', 180, 220, { bg: '#bfdbfe', l: 'trei sute patruzeci și cinci de mii' }), nr('b', '128', 450, 220, { bg: '#bbf7d0', l: 'o sută douăzeci și opt' })] } },
  { c: 'B', poza: 'arata', t: 'Încă trei exemple: șaptezeci și șase de mii patru sute, două sute opt mii cincisprezece și cinci sute de mii nouă sute. Zerourile țin locul, dar nu le citim.', s: { obiecte: [nr('n1', '76 400', 312, 60, { l: 'șaptezeci și șase de mii patru sute' }), nr('n2', '208 015', 312, 160, { l: 'două sute opt mii cincisprezece' }), nr('n3', '500 900', 312, 260, { l: 'cinci sute de mii nouă sute' })] } },
  { c: 'B', q: { text: 'Cum se citește 604 030?', rostit: 'Cum se citește numărul de pe tablă?', var: ['șase sute patru mii treizeci', 'șase sute patruzeci de mii treizeci', 'șaizeci și patru de mii treizeci'], corect: 'șase sute patru mii treizeci', bine: 'Bravo! Clasa miilor: șase sute patru, deci șase sute patru mii. Clasa unităților: zero, trei, zero, adică treizeci.', rau: 'Împărțim în clase: șase sute patru în clasa miilor și treizeci în clasa unităților. Citim: șase sute patru mii treizeci.' }, s: { obiecte: [nr('n', '604 030', 312, 130, { m: 64 })] } },
  { c: 'B', q: { text: '99 999 + 1 = ?', rostit: 'Nouăzeci și nouă de mii nouă sute nouăzeci și nouă plus unu. Ce număr obținem?', var: [100000, 10000, 99000], corect: 100000, bine: 'Bravo! Obținem o sută de mii, cel mai mic număr cu șase cifre.', rau: 'Nouăzeci și nouă de mii nouă sute nouăzeci și nouă este cel mai mare număr cu cinci cifre. Încă unu, și ajungem la o sută de mii.' }, s: { obiecte: [], creta: ['99 999 + 1 = ?'], cretaY: 150 } },

  // Scriem
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și cum scriu cu cifre trei sute cinci mii șaizeci? Aud doar câteva cuvinte!', s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'Scriem tot pe clase. Clasa miilor: trei sute cinci, adică trei, zero, cinci. Clasa unităților: șaizeci. Dar această clasă are mereu trei cifre, deci scriem zero, șase, zero.', s: { obiecte: tabel(305060, { lum: ['zm', 's', 'u'] }) } },
  { c: 'B', poza: 'arata', t: 'Ține minte: după clasa miilor, clasa unităților are întotdeauna trei cifre. Patruzeci de mii cinci se scrie patru, zero, apoi zero, zero, cinci. Altfel iese un număr mult mai mic!', s: { obiecte: [], creta: ['patruzeci de mii cinci', 'corect: 40 005', 'greșit: 405'], cretaY: 120 } },
  { c: 'B', q: { text: 'Scrie cu cifre: două sute treizeci de mii opt sute', rostit: 'Cum se scrie cu cifre numărul două sute treizeci de mii opt sute?', var: [230800, 230008, 23800], corect: 230800, bine: 'Corect! Clasa miilor: două sute treizeci. Clasa unităților: opt sute, adică opt, zero, zero.', rau: 'Clasa miilor este două sute treizeci, iar clasa unităților este opt sute: opt, zero, zero. Numărul este două sute treizeci de mii opt sute.' }, s: { creta: [] } },
  { c: 'B', q: { text: '🏟️ Pe stadion au venit cincizeci și două de mii patruzeci de spectatori. Scrie numărul cu cifre.', rostit: 'Pe stadion au venit cincizeci și două de mii patruzeci de spectatori. Cum se scrie acest număr cu cifre?', var: [52040, 52400, 5240], corect: 52040, bine: 'Bravo! Clasa miilor: cincizeci și doi. Clasa unităților: patruzeci, scris cu trei cifre: zero, patru, zero.', rau: 'Patruzeci are doar două cifre, dar clasa unităților are nevoie de trei: zero, patru, zero. Numărul este cincizeci și două de mii patruzeci.' }, s: { obiecte: [{ k: 'stadion', e: '🏟️', m: 110, x: 312, y: 130 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Grupez cifrele câte trei, citesc întâi clasa miilor, apoi clasa unităților, și pun zero pe locurile goale.', s: { obiecte: [], creta: ['!999 999 + 1 = 1 000 000'], cretaY: 150 } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum citim și scriem numerele până la un milion.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Numerele până la un milion', randuri: ['Grupăm cifrele câte trei, de la dreapta: fiecare grupă e o clasă.', 'Clasa unităților: unități, zeci, sute.', 'Clasa miilor: unități de mii, zeci de mii, sute de mii.', 'Citim întâi clasa miilor, cu cuvântul mii, apoi clasa unităților.', 'După clasa miilor, clasa unităților are mereu trei cifre.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Grupează cifrele câte trei, de la dreapta. Citește întâi clasa miilor, apoi clasa unităților. Clasa unităților are mereu trei cifre.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Scrie cu cifre: trei sute șapte mii două sute', 'Cum se scrie cu cifre numărul trei sute șapte mii două sute?', 307200, [372000, 307020]),
    e('Cum se citește 80 050?', 'Cum se citește numărul scris pe ecran?', 'optzeci de mii cincizeci', ['opt mii cincizeci', 'optzeci de mii cinci sute']),
    e('Ce număr urmează după 599 999?', 'Ce număr urmează după cinci sute nouăzeci și nouă de mii nouă sute nouăzeci și nouă?', 600000, [599998, 500000], 'Adună unu. Nouă unități și încă una fac o zece, iar trecerea merge mai departe, din ordin în ordin.'),
    e('Câte cifre are numărul 250 000?', 'Câte cifre are numărul două sute cincizeci de mii?', 6, [5, 3]),
    e('În 718 254, ce număr stă în clasa unităților?', 'În numărul șapte sute optsprezece mii două sute cincizeci și patru, ce număr stă în clasa unităților?', 254, [718, 182], 'Clasa unităților este grupa ultimelor trei cifre, din dreapta.'),
    e('Scrie cu cifre: nouăzeci de mii nouă', 'Cum se scrie cu cifre numărul nouăzeci de mii nouă?', 90009, [9009, 90090], 'Clasa unităților are trei cifre: nouă se scrie zero, zero, nouă.'),
  ];
}
