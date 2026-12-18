// Comunicare în limba română, clasa I: Linia de dialog – arată că vorbește un personaj; fiecare replică
// începe pe rând nou; cuvintele „a spus”, „a întrebat”, „a răspuns” ne arată cine vorbește. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-linia-de-dialog', titlu: 'Linia de dialog: cine vorbește?', icon: '💬', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-linia-de-dialog'] };
export const CAPITOLE = ['Pornim', 'Linia de dialog', 'Cine vorbește?', 'Încearcă tu', 'Regula'];

// un dialog pe tablă: personajele în stânga, rândurile textului în dreapta
const rand_ = (k, w, y, alt = {}) => ({ k, w, box: true, m: 26, x: 360, y, ...alt });
const DIALOG = [
  { k: 'iep', e: '🐰', x: 70, y: 110, m: 60 },
  { k: 'urs', e: '🐻', x: 70, y: 290, m: 60 },
  rand_('d1', 'Iepurașul a întrebat:', 70),
  rand_('d2', '— Vii la joacă?', 150, { bg: '#bbf7d0' }),
  rand_('d3', 'Ursulețul a răspuns:', 250),
  rand_('d4', '— Vin imediat!', 330, { bg: '#fde68a' }),
];
const lum = (chei) => DIALOG.map((o) => ([].concat(chei).includes(o.k) ? { ...o, lumina: true } : o));
const LINIE = { k: 'linie', w: '—', box: true, bg: '#bbf7d0', m: 80, x: 312, y: 110 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi aflăm cum ne arată textul cine vorbește într-o poveste.' },
  { c: 'C', poza: 'gandeste', t: 'Când citesc o poveste, nu văd personajele. De unde știu cine vorbește?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne ajută un semn mic: linia de dialog. Este o liniuță mai lungă, pusă la începutul rândului.', s: { obiecte: [LINIE, { k: 'lw', w: 'linia de dialog', box: true, m: 30, x: 312, y: 250 }] } },
  { c: 'B', poza: 'arata', t: 'După linia de dialog scriem exact ce spune personajul. Ce spune un personaj se numește replică.', s: { obiecte: [{ ...LINIE, y: 90, m: 60 }, { k: 'rep', w: '— Bună dimineața!', box: true, bg: '#bbf7d0', m: 34, x: 312, y: 220, lumina: true }, { k: 'rl', w: 'replica', box: true, m: 24, x: 312, y: 310 }] } },
  { c: 'B', q: { text: 'Ce semn arată că vorbește un personaj?', rostit: null, var: ['linia de dialog', 'punctul', 'virgula'], corect: 'linia de dialog', bine: 'Bravo! Linia de dialog ne anunță că vorbește cineva.', rau: 'Linia de dialog, pusă la începutul rândului, arată că vorbește cineva.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Citește cu mine un dialog. Iepurașul a întrebat: Vii la joacă? Ursulețul a răspuns: Vin imediat!', s: { obiecte: DIALOG } },
  { c: 'B', poza: 'arata', t: 'Vezi? Înainte de replică, cuvintele a întrebat sau a răspuns ne spun cine vorbește.', s: { obiecte: lum(['d1', 'd3']) } },
  { c: 'B', poza: 'arata', t: 'Și încă ceva: când vorbește alt personaj, trecem pe rând nou și punem din nou linia de dialog.', s: { obiecte: lum(['d2', 'd4']) } },
  { c: 'B', q: { text: 'Cine spune: — Vii la joacă?', rostit: 'Cine spune: vii la joacă?', var: ['iepurașul', 'ursulețul'], corect: 'iepurașul', bine: 'Corect! Scrie: Iepurașul a întrebat.', rau: 'Uită-te deasupra replicii: Iepurașul a întrebat.' }, s: { obiecte: lum('d2') } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Fiecare personaj are rândul lui și linia lui de dialog.' },
  { cap: 3, c: 'B', q: { text: 'Unde punem linia de dialog?', rostit: null, var: ['la începutul replicii', 'la sfârșitul replicii', 'după fiecare cuvânt'], corect: 'la începutul replicii', bine: 'Perfect! Linia de dialog stă la începutul replicii.', rau: 'Linia de dialog se pune la începutul replicii, pe rând nou.' }, s: { obiecte: [{ k: 'rep', w: '— Bună dimineața!', box: true, bg: '#bbf7d0', m: 34, x: 312, y: 160, lumina: true }] } },
  { c: 'B', poza: 'arata', t: 'Acum un dialog nou. Vulpea a spus: Ce zi frumoasă! Bufnița a zis: Eu vreau să dorm.', s: { obiecte: [{ k: 'vul', e: '🦊', x: 70, y: 110, m: 60 }, { k: 'buf', e: '🦉', x: 70, y: 290, m: 60 }, rand_('v1', 'Vulpea a spus:', 70), rand_('v2', '— Ce zi frumoasă!', 150, { bg: '#bbf7d0' }), rand_('v3', 'Bufnița a zis:', 250), rand_('v4', '— Eu vreau să dorm.', 330, { bg: '#fde68a', lumina: true })] } },
  { c: 'B', q: { text: 'Cine spune: — Eu vreau să dorm.', rostit: 'Cine spune: eu vreau să dorm?', var: ['vulpea', 'bufnița', 'ursulețul'], corect: 'bufnița', bine: 'Bravo! Scrie: Bufnița a zis.', rau: 'Deasupra replicii scrie: Bufnița a zis. Deci vorbește bufnița.' } },
  { c: 'B', q: { text: 'Câte replici are dialogul?', rostit: 'Câte replici are dialogul dintre vulpe și bufniță?', var: ['două', 'una', 'cinci'], corect: 'două', bine: 'Corect! Două linii de dialog, deci două replici.', rau: 'Numără liniile de dialog: sunt două, deci două replici.' } },
  { c: 'B', poza: 'arata', t: 'Când citești un dialog cu voce tare, schimbă puțin vocea pentru fiecare personaj. Așa e mai frumos!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum arătăm cine vorbește.', s: { obiecte: [], card: { titlu: '⭐ Linia de dialog', randuri: ['Linia de dialog ( — ) arată că vorbește cineva.', 'O punem la începutul replicii, pe rând nou.', 'a spus, a întrebat, a răspuns: ne arată cine vorbește.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Linia de dialog stă la începutul replicii; cuvintele dinainte ne spun cine vorbește.' });
  return [
    e('Ce arată linia de dialog?', null, 'că vorbește cineva', ['că s-a terminat', 'că e un titlu']),
    e('Unde scriem replica unui personaj nou?', null, 'pe rând nou', ['pe același rând', 'în titlu']),
    e('Mama a întrebat: — Ai mâncat? Cine vorbește?', 'Mama a întrebat: ai mâncat? Cine vorbește?', 'mama', ['copilul', 'bunicul']),
    e('Ce cuvinte arată că un personaj întreabă?', null, 'a întrebat', ['a dormit', 'a fugit']),
    e('Cum se numește ce spune un personaj?', null, 'replică', ['titlu', 'autor']),
    e('Câte replici are un dialog cu trei linii de dialog?', null, 'trei', ['una', 'două']),
  ];
}
