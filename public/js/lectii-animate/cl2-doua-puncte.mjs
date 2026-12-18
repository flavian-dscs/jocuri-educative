// Comunicare în limba română, clasa a II-a: două puncte înaintea vorbirii directe (Mama a spus: / — Vino la masă!)
// și înaintea unei înșiruiri anunțate (Am cumpărat fructe: mere, pere și prune.). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-doua-puncte', titlu: 'Două puncte', icon: '💬', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-doua-puncte'] };
export const CAPITOLE = ['Pornim', 'Înainte să vorbească cineva', 'Înainte de o înșiruire', 'Citim o poveste', 'Regula'];

const SEMN = { k: 'semn', w: ':', box: true, bg: '#fde68a', m: 90, x: 312, y: 130 };
const randuri = (e, lista, alt = {}) => [
  { k: 'pe', e, x: 312, y: 60, m: 60 },
  ...lista.map((w, i) => ({ k: `r${i}`, w, box: true, m: 26, x: 312, y: 150 + i * 75, ...alt })),
];
const POVESTE = [
  { k: 'pe', e: '🦔🐿️', x: 312, y: 45, m: 46 },
  { k: 'r0', w: 'Ariciul a strâns de toate:', box: true, m: 24, x: 312, y: 115 },
  { k: 'r1', w: 'mere, ciuperci și alune.', box: true, m: 24, x: 312, y: 180 },
  { k: 'r2', w: 'Veverița l-a întrebat:', box: true, m: 24, x: 312, y: 255 },
  { k: 'r3', w: '— Faci provizii pentru iarnă?', box: true, m: 24, x: 312, y: 320 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cunoaștem un semn făcut din două puncte, unul deasupra celuilalt. Se numește chiar așa: două puncte.' },
  { c: 'C', poza: 'bucuros', t: 'Un semn cu un nume ușor!', s: { obiecte: [SEMN] } },
  { c: 'B', poza: 'arata', t: 'Două puncte ne anunță că urmează ceva important. Le folosim în două situații.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima: înainte să vorbească un personaj. Scriem: Mama a spus, și punem două puncte. Pe rândul următor, cu linia de dialog, vine ce a spus mama: Vino la masă!', s: { obiecte: randuri('👩🍲', ['Mama a spus:', '— Vino la masă!']) } },
  { c: 'B', poza: 'arata', t: 'Cuvintele dinainte ne spun cine vorbește. Cele două puncte ne anunță: acum ascultă ce spune!' },
  { c: 'C', poza: 'gandeste', t: 'Ca la teatru: întâi aflu cine vorbește, apoi îl aud!' },
  { c: 'B', q: { text: 'Ce semn punem după întrebat?', rostit: 'Ionuț a întrebat. Pe rândul următor: Mergem în parc? Ce semn punem după cuvântul întrebat?', var: ['punct', 'două puncte', 'virgulă'], corect: 'două puncte', bine: 'Bravo! Urmează ce spune Ionuț, deci punem două puncte.', rau: 'Pe rândul următor vorbește Ionuț. Înainte punem două puncte.' }, s: { obiecte: randuri('👦🌳', ['Ionuț a întrebat _', '— Mergem în parc?']) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'A doua: înainte de o înșiruire. Am cumpărat fructe: mere, pere și prune. Cuvântul fructe anunță ce urmează.', s: { obiecte: randuri('🍎🍐🛒', ['Am cumpărat fructe: mere, pere și prune.']) } },
  { c: 'B', poza: 'arata', t: 'Încă un exemplu: În penar am trei lucruri: un creion, o riglă și o radieră.', s: { obiecte: randuri('✏️📏', ['În penar am trei lucruri:', 'un creion, o riglă și o radieră.']) } },
  { c: 'C', poza: 'gandeste', t: 'După două puncte vin lucrurile, despărțite prin virgulă!' },
  { c: 'B', poza: 'bucuros', t: 'Bine ai observat! Două puncte și virgula lucrează împreună. Iar înainte de și, tot nu punem virgulă.' },
  { c: 'B', q: { text: 'Ce semn punem? La zoo am văzut animale_ lei, urși și girafe.', rostit: 'Ce semn punem după cuvântul animale, înainte de înșiruirea: lei, urși și girafe?', var: ['două puncte', 'virgulă', 'punct'], corect: 'două puncte', bine: 'Corect! Cuvântul animale anunță înșiruirea, deci punem două puncte.', rau: 'Cuvântul animale anunță ce urmează: lei, urși și girafe. Punem două puncte.' }, s: { obiecte: randuri('🦁🐻🦒', ['La zoo am văzut animale _', 'lei, urși și girafe.']) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Citește cu mine o mini-poveste. Ariciul a strâns de toate: mere, ciuperci și alune. Veverița l-a întrebat: Faci provizii pentru iarnă?', s: { obiecte: POVESTE } },
  { c: 'B', q: { text: 'De câte ori apar două puncte în poveste?', var: ['o dată', 'de două ori', 'de trei ori'], corect: 'de două ori', bine: 'Bravo! O dată înaintea înșiruirii și o dată înainte să vorbească veverița.', rau: 'Caută din nou: după de toate și după întrebat. Apar de două ori.' } },
  { c: 'B', q: { text: 'De ce stau două puncte după întrebat?', var: ['urmează o înșiruire', 'vorbește veverița'], corect: 'vorbește veverița', bine: 'Corect! Pe rândul următor, veverița își spune întrebarea, cu linia de dialog.', rau: 'Pe rândul următor vorbește veverița. Înainte să vorbească cineva punem două puncte.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele două situații.', s: { obiecte: [], card: { titlu: '⭐ Două puncte', randuri: ['Înainte să vorbească cineva. Mama a spus:', 'Pe rândul următor: linia de dialog și ce spune.', 'Înainte de o înșiruire. Am cumpărat fructe: mere, pere și prune.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Două puncte: înainte să vorbească cineva și înainte de o înșiruire.' });
  return [
    e('Ce semn punem? Bunica a zis_ — Bine ați venit!', 'Bunica a zis. Pe rândul următor: Bine ați venit! Ce semn punem după cuvântul zis?', 'două puncte', ['punct', 'virgulă']),
    e('Ce semn punem? Am trei culori preferate_ roșu, verde și galben.', 'Ce semn punem după cuvintele: am trei culori preferate?', 'două puncte', ['virgulă', 'punct']),
    e('Ce semn punem? Pe masă sunt fructe: mere_ pere și prune.', 'Ce semn punem după cuvântul mere?', 'virgulă', ['două puncte', 'punct']),
    e('Ce ne anunță două puncte?', null, 'ce urmează', ['sfârșitul propoziției', 'o greșeală']),
    e('Pe rândul nou, după două puncte, cu ce semn începe replica?', null, 'linia de dialog', ['virgula', 'punctul']),
    e('Care rând este scris corect?', null, 'Tata a spus:', ['Tata a: spus', 'Tata: a spus']),
  ];
}
