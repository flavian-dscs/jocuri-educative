// Educație nutrițională (opțional), clasa pregătitoare: La masă: așezăm masa, servim și vorbim frumos. Profesor: Labo.
import { randCuv, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-nutritie-la-masa', titlu: 'La masă: așezăm masa, servim și vorbim frumos', icon: '🍴', clasa: 0, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-educatie-nutritionala-la-masa'] };
export const CAPITOLE = ['Pornim', 'Așezăm masa', 'Servim masa', 'Vorbim frumos', 'Regula'];

const fraza = (k, w, y = 150) => ({ k, box: true, w, bg: '#fff8e1', c: '#5d4037', x: 312, y, m: 34 });
const LOC = [
  { k: 'fata', box: true, w: 'fața de masă', bg: '#ffcdd2', c: '#b71c1c', x: 312, y: 60, m: 24 },
  { k: 'furculita', e: '🍴', l: 'stânga', x: 170, y: 180, m: 80 },
  { k: 'farfurie', e: '🍽️', x: 312, y: 180, m: 110 },
  { k: 'cutit', e: '🔪', l: 'dreapta', x: 440, y: 180, m: 70 },
  { k: 'lingura', e: '🥄', l: 'dreapta', x: 520, y: 180, m: 70 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi învățăm să așezăm masa și să ne purtăm frumos la masă.' },
  { c: 'C', poza: 'gandeste', t: 'Cum se așază masa?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi punem fața de masă. Apoi punem câte o farfurie în fața fiecărui scaun.', s: { obiecte: LOC.filter((o) => ['fata', 'farfurie'].includes(o.k)) } },
  { c: 'B', poza: 'arata', t: 'Furculița stă în stânga farfuriei. Cuțitul și lingura stau în dreapta.', s: { obiecte: LOC } },
  { c: 'B', poza: 'arata', t: 'Lângă farfurie punem un șervețel. Paharul stă sus, în dreapta.', s: { obiecte: [...LOC, { k: 'pahar', e: '🥛', x: 500, y: 90, m: 60 }] } },
  { c: 'B', q: { text: 'În ce parte a farfuriei stă furculița?', var: ['în stânga', 'în dreapta', 'sub farfurie'], corect: 'în stânga', bine: 'Corect! Furculița stă în stânga.', rau: 'Furculița stă în stânga farfuriei.' }, s: { obiecte: [{ k: 'farfurie', e: '🍽️', x: 312, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'La sărbători avem masa festivă: o față de masă specială, flori și veselă frumoasă.', s: { obiecte: [{ k: 'flori', e: '💐', x: 200, y: 150, m: 90 }, { k: 'festiv', box: true, w: '🎉 masa festivă', bg: '#f3e5f5', c: '#6a1b9a', x: 424, y: 150, m: 30 }] } },
  { c: 'B', poza: 'arata', t: 'După masă, strângem masa. Ducem cu grijă farfuriile la chiuvetă.', s: { obiecte: [{ k: 'farfurie', e: '🍽️', x: 200, y: 150, m: 90 }, { k: 'sageata', e: '➡️', x: 312, y: 150, m: 60 }, { k: 'chiuveta', box: true, w: '🚰 chiuvetă', bg: '#e3f2fd', c: '#1565c0', x: 440, y: 150, m: 28 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Mâncarea se servește pe rând: întâi supa, apoi felul doi, la sfârșit desertul.', s: { obiecte: coloanaCuv([['f1', '1. supa'], ['f2', '2. felul doi'], ['f3', '3. desertul']], 90, {}, 80) } },
  { c: 'B', poza: 'arata', t: 'Mâncarea pentru toți o luăm cu un clește, cu polonicul sau cu mănuși, nu cu mâna.', s: { obiecte: randCuv([['clete', 'clește'], ['polonic', 'polonic'], ['manusi', 'mănuși']], 150) } },
  { c: 'B', q: { text: 'Ce servim întâi la prânz?', var: ['supa', 'desertul', 'felul doi'], corect: 'supa', bine: 'Bravo! Întâi supa.', rau: 'Ordinea este: supa, felul doi, apoi desertul.' }, s: { obiecte: [{ k: 'supa', e: '🍲', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Cum luăm pâinea din coșul comun?', var: ['cu un clește', 'cu mâna nespălată', 'o luăm pe toată'], corect: 'cu un clește', bine: 'Corect! Cu un clește, ca să rămână curată pentru toți.', rau: 'Mâncarea pentru toți o luăm cu un clește sau cu un polonic.' }, s: { obiecte: [{ k: 'paine', e: '🍞', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Înainte de masă le spunem tuturor: „Poftă bună!”', s: { obiecte: [fraza('pofta', 'Poftă bună!')] } },
  { c: 'B', poza: 'arata', t: 'În timpul mesei spunem „te rog” și „mulțumesc”. De exemplu: „Îmi dai pâinea, te rog?”', s: { obiecte: [fraza('terog', 'te rog', 110), fraza('multumesc', 'mulțumesc', 210)] } },
  { c: 'B', poza: 'arata', t: 'După masă spunem: „Mulțumesc pentru masă!” Apoi cerem voie să ne ridicăm.', s: { obiecte: [fraza('dupa', 'Mulțumesc pentru masă!')] } },
  { c: 'B', q: { text: 'Ce spunem înainte să începem să mâncăm?', var: ['Poftă bună!', 'La revedere!', 'Noapte bună!'], corect: 'Poftă bună!', bine: 'Corect! Le urăm tuturor poftă bună.', rau: 'Înainte de masă spunem: „Poftă bună!”' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Acasă, ajută la așezarea mesei: furculița în stânga, lingura în dreapta.', s: { obiecte: LOC.filter((o) => o.k !== 'cutit') } },
  { c: 'C', poza: 'bucuros', t: 'Iar la final spun: „Mulțumesc pentru masă!”' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ La masă', randuri: ['Furculița în stânga, lingura în dreapta', 'Supa, felul doi, apoi desertul', 'Iau mâncarea cu clește sau polonic', '„Poftă bună!”, „Te rog!”, „Mulțumesc!”'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Furculița în stânga, lingura în dreapta. Întâi supa. Spunem „Poftă bună!” și „Mulțumesc!”.' });
  return [
    e('🍴 Furculița stă...', 'în stânga farfuriei', ['în dreapta farfuriei', 'în pahar']),
    e('🥄 Lingura stă...', 'în dreapta farfuriei', ['în stânga farfuriei', 'sub scaun']),
    e('Înainte de masă spunem...', 'Poftă bună!', ['Noapte bună!', 'La revedere!']),
    e('După masă spunem...', 'Mulțumesc pentru masă!', ['Bună dimineața!', 'Noapte bună!']),
    e('🍲 La prânz, întâi mâncăm...', 'supa', ['desertul', 'înghețata']),
    e('Desertul vine...', 'la sfârșit', ['primul', 'înaintea supei']),
    e('🍞 Pâinea din coșul comun o luăm cu...', 'un clește', ['mâna nespălată', 'cotul']),
    e('Când cerem ceva la masă, spunem...', 'te rog', ['dă-mi repede', 'gata']),
    e('🎉 Masa pentru o sărbătoare este masa...', 'festivă', ['goală', 'de joacă']),
  ];
}
