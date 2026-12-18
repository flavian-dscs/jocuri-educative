// Matematică și explorarea mediului, clasa a II-a: Adunăm și scădem sute întregi și zeci întregi (300 + 200, 700 − 400, 240 + 30, 480 − 50), fără trecere peste ordin. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-sute-zeci-intregi', titlu: 'Adunăm și scădem sute și zeci întregi', icon: '🧮', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-sute-zeci-intregi'] };
export const CAPITOLE = ['Pornim', 'Sute cu sute', 'Zeci cu zeci', 'Sute și zeci', 'Regula'];

// un rând de cartonașe; ultimele `noi` sunt cele adăugate (galbene, luminate), ultimele `tai` sunt cele luate (tăiate)
const sir = (p, cate, pas, o, y, noi = 0, tai = 0) => Array.from({ length: cate }, (_, i) => ({
  k: `${p}${i}`, ...o, x: Math.round(312 + (i - (cate - 1) / 2) * pas), y,
  ...(i >= cate - noi ? { bg: '#fde68a', lumina: true } : {}), tai: i >= cate - tai,
}));
// sutele („100”, albastre) pe rândul de sus, zecile („10”) pe rândul de jos
const sute = (n, noi, tai, y = 70) => sir('s', n, 84, { w: '100', box: true, bg: '#93c5fd', m: 28 }, y, noi, tai);
const zeci = (n, noi, tai, y = 150) => sir('z', n, 62, { w: '10', box: true, bg: '#bfdbfe', m: 26 }, y, noi, tai);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi adunăm și scădem sute întregi și zeci întregi. E mai ușor decât pare!' },
  { c: 'C', poza: 'gandeste', t: 'Trei sute plus două sute? Numerele sunt mari, mă încurc.', s: { obiecte: [], creta: ['300 + 200 = ?'], cretaY: 150 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Desenăm! Trei cartonașe de câte o sută și încă două. Trei sute plus două sute fac cinci sute, la fel cum trei mere și două mere fac cinci mere.', s: { obiecte: sute(5, 2), creta: ['3 sute + 2 sute = 5 sute', '!300 + 200 = 500'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'La scădere e la fel. Șapte sute minus patru sute: din șapte cartonașe luăm patru. Rămân trei sute.', s: { obiecte: sute(7, 0, 4), creta: ['7 sute − 4 sute = 3 sute', '!700 − 400 = 300'] } },
  { c: 'B', q: { text: '600 + 300 = ?', rostit: 'Șase sute plus trei sute. Cât fac?', var: [900, 800, 630], corect: 900, bine: 'Bravo! Șase sute plus trei sute fac nouă sute.', rau: 'Numărăm sutele: șase și încă trei fac nouă. Nouă sute.' }, s: { obiecte: sute(6), creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cu zecile întregi facem la fel, ca în clasa întâi. Cincizeci plus treizeci: cinci zeci și încă trei zeci fac opt zeci, adică optzeci.', s: { obiecte: zeci(8, 3, 0, 110), creta: ['5 zeci + 3 zeci = 8 zeci', '!50 + 30 = 80'], cretaY: 200 } },
  { c: 'B', q: { text: '90 − 60 = ?', rostit: 'Nouăzeci minus șaizeci. Cât fac?', var: [30, 40, 150], corect: 30, bine: 'Corect! Nouă zeci minus șase zeci fac trei zeci: treizeci.', rau: 'Din nouă zeci luăm șase zeci. Rămân trei zeci: treizeci.' }, s: { obiecte: zeci(9, 0, 0, 110), creta: [] } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și dacă am și sute, și zeci? Două sute patruzeci plus treizeci?', s: { obiecte: [], creta: ['240 + 30 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Adunăm zecile cu zecile: patru zeci plus trei zeci fac șapte zeci. Sutele rămân neschimbate. Rezultatul este două sute șaptezeci!', s: { obiecte: [...sute(2), ...zeci(7, 3)], creta: ['4 zeci + 3 zeci = 7 zeci', '!240 + 30 = 270'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Și sutele cu sutele: o sută cincizeci plus trei sute. O sută plus trei sute fac patru sute. Zecile rămân neschimbate: patru sute cincizeci.', s: { obiecte: [...sute(4, 3), ...zeci(5)], creta: ['1 sută + 3 sute = 4 sute', '!150 + 300 = 450'] } },
  { c: 'B', poza: 'arata', t: 'La scădere, la fel: patru sute optzeci minus cincizeci. Opt zeci minus cinci zeci fac trei zeci. Rezultatul este patru sute treizeci.', s: { obiecte: [...sute(4), ...zeci(8, 0, 5)], creta: ['8 zeci − 5 zeci = 3 zeci', '!480 − 50 = 430'] } },
  { c: 'B', q: { text: '360 + 200 = ?', rostit: 'Trei sute șaizeci plus două sute. Cât fac?', var: [560, 380, 580], corect: 560, bine: 'Bravo! Trei sute plus două sute fac cinci sute, iar zecile rămân: cinci sute șaizeci.', rau: 'Adunăm sutele: trei sute plus două sute fac cinci sute. Cele șase zeci rămân: cinci sute șaizeci.' }, s: { obiecte: [], creta: ['360 + 200 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '870 − 40 = ?', rostit: 'Opt sute șaptezeci minus patruzeci. Cât fac?', var: [830, 470, 810], corect: 830, bine: 'Corect! Șapte zeci minus patru zeci fac trei zeci. Opt sute treizeci.', rau: 'Scădem zecile din zeci: șapte minus patru fac trei. Sutele rămân: opt sute treizeci.' }, s: { creta: ['870 − 40 = ?'] } },
  { c: 'B', q: { text: '1000 − 300 = ?', rostit: 'O mie minus trei sute. Cât fac?', var: [700, 300, 970], corect: 700, bine: 'Super! O mie înseamnă zece sute. Zece sute minus trei sute fac șapte sute.', rau: 'O mie are zece sute. Zece minus trei fac șapte: șapte sute.' }, s: { obiecte: [], creta: ['1000 − 300 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Adun sutele cu sutele și zecile cu zecile.', s: { creta: ['!1000 − 300 = 700'] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum adunăm și scădem sute și zeci întregi.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Sute și zeci întregi', randuri: ['Sute cu sute: 300 + 200 = 500.', 'Zeci cu zeci: 240 + 30 = 270.', 'Ce nu adunăm și nu scădem rămâne neschimbat.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Adună sau scade sutele cu sutele și zecile cu zecile.' });
  return [
    e('400 + 500 = ?', 'Patru sute plus cinci sute. Cât fac?', 900, [800, 450]),
    e('800 − 600 = ?', 'Opt sute minus șase sute. Cât fac?', 200, [300, 140]),
    e('70 + 20 = ?', 'Șaptezeci plus douăzeci. Cât fac?', 90, [50, 900]),
    e('520 + 40 = ?', 'Cinci sute douăzeci plus patruzeci. Cât fac?', 560, [920, 540]),
    e('690 − 300 = ?', 'Șase sute nouăzeci minus trei sute. Cât fac?', 390, [660, 360]),
    e('750 − 30 = ?', 'Șapte sute cincizeci minus treizeci. Cât fac?', 720, [450, 780]),
  ];
}
