// Geografie, clasa a IV-a: Clima și apele României. Clima temperat-continentală (patru anotimpuri, veri calde, ierni
// reci); diferențe: la munte mai răcoros și mai umed, la câmpie mai cald, în vest mai umed, în est mai uscat; vânturile
// Crivățul și Austrul; apele: râurile pornesc din Carpați în toate direcțiile și ajung aproape toate în Dunăre; Dunărea
// se varsă în Marea Neagră prin trei brațe (Chilia, Sulina, Sfântu Gheorghe); lacuri glaciare, vulcanic, de baraj, din
// Deltă și de lângă mare; Marea Neagră. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-clima-ape', titlu: 'Clima și apele României', icon: '🌦️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-clima-ape'] };
export const CAPITOLE = ['Pornim', 'Clima', 'Râurile și Dunărea', 'Lacurile și marea', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// România, schematic (desen 440 × 305; pe tablă, colțul din stânga sus e la 92, 30): conturul, Dunărea, Marea Neagră
const RO = 'M133 39 159 37 180 39 205 39 222 52 247 40 272 36 290 20 314 45 331 72 352 99 356 126 352 156 356 188 377 201 398 191 419 204 415 225 388 240 377 264 373 291 348 288 322 276 317 269 285 279 264 291 238 299 209 293 180 291 150 285 133 277 124 263 123 238 112 233 96 243 70 229 54 204 37 189 23 149 54 141 62 120 79 96 96 72 108 51Z';
const MAREA = '<path d="M375 305 L440 305 L440 150 L410 200 L419 204 L415 225 L388 240 L377 264 L373 291Z" fill="#7dd3fc"/>';
const DUNAREA = '<path d="M70 227 96 240 112 233 123 238 124 263 135 277 175 289 216 292 237 296 262 283 290 271 317 269 349 256 346 235 346 200 350 190 367 200 381 205 M381 205 398 192 418 201 M381 205 417 207 M381 205 398 219 415 225" fill="none" stroke="#2563eb" stroke-width="5" stroke-linejoin="round"/>';
const harta = (corp = '', fond = '#bbf7d0') => ({ k: 'harta', img: svg(`${MAREA}<path d="${RO}" fill="${fond}" stroke="#fef3c7" stroke-width="3"/>${corp}${DUNAREA}`, 440, 305), x: 312, y: 182, m: 440, h: 305 });
const P = (x, y) => ({ x: 92 + x, y: 30 + y }); // un punct de pe desen, mutat pe tablă
// un oraș: semnul pe hartă și, sub el, numele într-o etichetă
const oras = (k, l, x, y, e = '🔴', m = 14, lum = false) => [{ k, e, m, ...P(x, y), lumina: lum }, { k: `${k}-n`, w: l, box: true, bg: lum ? '#fde68a' : '#ffffff', m: 12, x: P(x, y).x, y: P(x, y).y + m / 2 + 11 }];
const tara = (k, w, x, y, bg = '#fde68a', m = 16) => ({ k, w, box: true, bg, m, x, y });
// harta fizică, schematic: câmpiile verzi, dealurile și podișurile galbene, Carpații maro, Delta Dunării
const CARP = 'M180 42 230 78 259 126 276 168 255 189 222 189 180 189 138 198 108 216 96 219 M96 219 117 180 121 138 138 105';
const DEAL = 'M163 48 201 60 264 72 293 120 301 168 285 207 222 216 163 222 125 234 87 198 91 144 104 96 121 72Z';
const RELIEF = `<defs><clipPath id="ro"><path d="${RO}"/></clipPath></defs><g clip-path="url(#ro)"><rect width="440" height="305" fill="#86efac"/><path d="${DEAL}" fill="#fde68a"/><path d="M296 48 330 75 352 100 356 150 346 185 305 182 292 120Z" fill="#fde68a"/><ellipse cx="362" cy="248" rx="28" ry="30" fill="#fde68a"/><path d="${CARP}" fill="none" stroke="#b45309" stroke-width="26" stroke-linejoin="round" stroke-linecap="round"/><path d="M383 197 L420 190 L420 228 L392 222Z" fill="#5eead4"/></g>`;
// râurile principale (desen)
const RAURI = { mures: 'M243 108 205 123 163 150 133 162 66 145 28 147', olt: 'M255 120 255 162 222 168 192 180 192 210 196 252 201 291', siret: 'M259 39 276 84 306 126 318 156 346 189', jiu: 'M150 192 171 258 180 289', somes: 'M201 84 175 96 163 78 133 45', arges: 'M205 192 217 228 268 246 285 271' };
const rauri = (care = Object.keys(RAURI), gros = []) => care.map((r) => `<path d="${RAURI[r]}" fill="none" stroke="#2563eb" stroke-width="${gros.includes(r) ? 5 : 3}" stroke-linejoin="round"/>`).join('');
const pe = (k, w, x, y, bg = '#ffffff', lum = false) => ({ k, w, box: true, bg: lum ? '#fde68a' : bg, m: 12, ...P(x, y), lumina: lum });
const CLIMA = [
  { k: 'cr', e: '🌬️', l: '', m: 40, ...P(392, 70) }, pe('crt', 'Crivățul: iarna, rece, din nord-est', 330, 22, '#bfdbfe'),
  { k: 'au', e: '💨', m: 34, ...P(20, 232) }, pe('aut', 'Austrul: în sud-vest, uscat', 60, 268, '#fde68a'),
  pe('vu', 'vestul: mai umed', 60, 105, '#bbf7d0'), pe('eu', 'estul: mai uscat', 362, 160, '#fed7aa'), pe('mu', 'munții: mai răcoros', 200, 100, '#e5e7eb'),
];
const ET_RAURI = (lum = []) => [['mures', 'Mureș', 100, 140], ['olt', 'Olt', 176, 215], ['siret', 'Siret', 286, 100], ['jiu', 'Jiu', 155, 262], ['somes', 'Someș', 175, 72], ['arges', 'Argeș', 280, 236], ['prut', 'Prut', 372, 120]].map(([k, w, x, y]) => pe(k, w, x, y, '#bfdbfe', lum.includes(k)));
const BRATE = [pe('ch', 'Chilia', 425, 185, '#99f6e4'), pe('su', 'Sulina', 425, 207, '#99f6e4'), pe('sg', 'Sf. Gheorghe', 418, 230, '#99f6e4')];
const LACURI = [...oras('bal', 'Bâlea (glaciar)', 206, 172, '💧', 16), ...oras('sfa', 'Sf. Ana (vulcanic)', 259, 140, '💧', 16), ...oras('vid', 'Vidraru (baraj)', 206, 205, '💧', 16), ...oras('raz', 'Razim', 387, 228, '💧', 16)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Azi aflăm ce vreme e de obicei în România și pe unde curg apele ei, de la izvoarele din munți până la Marea Neagră.', s: { obiecte: [ob('a', '🌦️', '', 200, 160, 110), ob('b', '🌊', '', 420, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Vara facem baie în râu, iar iarna ne dăm cu sania. La noi sunt toate anotimpurile!' },

  // Clima
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Felul în care e vremea într-un loc, an după an, se numește climă. România are o climă temperat-continentală: patru anotimpuri, veri calde și ierni reci, fără căldură sau ger prea mari.', s: { obiecte: [ob('a1', '🌷', 'primăvara', 90, 140, 60), ob('a2', '☀️', 'vara', 240, 140, 60), ob('a3', '🍁', 'toamna', 390, 140, 60), ob('a4', '❄️', 'iarna', 540, 140, 60)] } },
  { c: 'B', poza: 'arata', t: 'Nu e la fel peste tot. La munte e mai răcoros și cad mai multe ploi și zăpezi. La câmpie e mai cald. Vestul țării e mai umed, iar estul, mai ales Dobrogea, e mai uscat.', s: { obiecte: [harta(RELIEF), ...CLIMA.slice(4)] } },
  { c: 'B', poza: 'arata', t: 'Iarna, dinspre nord-est, bate Crivățul, un vânt rece care aduce viscol. În sud-vest bate Austrul, un vânt uscat.', s: { obiecte: [harta(RELIEF), ...CLIMA] } },
  { c: 'B', q: { text: 'Ce climă are România?', var: ['temperat-continentală', 'tropicală', 'polară'], corect: 'temperat-continentală', bine: 'Corect! Avem patru anotimpuri, veri calde și ierni reci.', rau: 'Clima tropicală e foarte caldă, iar cea polară, foarte rece. România are o climă temperat-continentală.' } },
  { c: 'B', q: { text: 'Cum se numește vântul rece de iarnă, care aduce viscol?', var: ['Crivățul', 'Austrul', 'briza'], corect: 'Crivățul', bine: 'Bravo! Crivățul bate iarna dinspre nord-est.', rau: 'Austrul e un vânt uscat din sud-vest. Vântul rece de iarnă, cu viscol, e Crivățul.' } },

  // Râurile și Dunărea
  { cap: 2, c: 'B', poza: 'arata', t: 'Cele mai multe râuri ale țării pornesc din Munții Carpați și curg în toate direcțiile, ca razele unei roți: Mureșul, Oltul, Siretul, Someșul, Jiul, Argeșul. Prutul vine din afara țării.', s: { obiecte: [harta(RELIEF + rauri()), ...ET_RAURI()] } },
  { c: 'B', poza: 'arata', t: 'Aproape toate apele ajung, mai devreme sau mai târziu, în Dunăre. Dunărea este marele fluviu al țării. Ea curge prin sud și se varsă în Marea Neagră prin trei brațe: Chilia, Sulina și Sfântu Gheorghe.', s: { obiecte: [harta(RELIEF + rauri()), ...BRATE] } },
  { c: 'B', q: { text: 'De unde pornesc cele mai multe râuri ale României?', var: ['din Munții Carpați', 'din Marea Neagră', 'din Câmpia Română'], corect: 'din Munții Carpați', bine: 'Corect! Din munți, apele curg în toate direcțiile.', rau: 'Apa curge de sus în jos. Râurile pornesc din Munții Carpați și coboară spre câmpii.' } },
  { c: 'B', q: { text: 'Prin câte brațe se varsă Dunărea în Marea Neagră?', var: [3, 2, 5], corect: 3, bine: 'Bravo! Chilia, Sulina și Sfântu Gheorghe.', rau: 'Dunărea se desface în trei brațe: Chilia, Sulina și Sfântu Gheorghe. Între ele e Delta.' } },

  // Lacurile și marea
  { cap: 3, c: 'B', poza: 'arata', t: 'Lacurile sunt de mai multe feluri. Sus, în munți, sunt lacuri glaciare, ca Bâlea. Lacul Sfânta Ana s-a format în craterul unui vulcan stins. Lacurile de baraj, ca Vidraru, au fost făcute de oameni. În Deltă și lângă mare sunt și ele lacuri, ca Razim.', s: { obiecte: [harta(RELIEF + rauri()), ...LACURI] } },
  { c: 'B', q: { text: 'Cum s-a format lacul Sfânta Ana?', var: ['în craterul unui vulcan stins', 'în spatele unui baraj', 'pe malul mării'], corect: 'în craterul unui vulcan stins', bine: 'Corect! Este un lac vulcanic.', rau: 'Lacurile de baraj sunt făcute de oameni. Sfânta Ana s-a format în craterul unui vulcan stins.' } },
  { c: 'B', poza: 'arata', t: 'La sud-est, România are ieșire la Marea Neagră. Aici sunt plajele și portul Constanța, prin care vin și pleacă vapoare cu mărfuri.', s: { obiecte: [harta(RELIEF + rauri()), ...oras('cta', 'Constanța', 375, 265)] } },
  { c: 'C', poza: 'bucuros', t: 'Deci un strop de ploaie din Carpați poate ajunge într-un râu, apoi în Dunăre și, la sfârșit, în Marea Neagră!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte clima și apele României!', s: { obiecte: [], card: { titlu: '⭐ Clima și apele României', randuri: ['Clima: temperat-continentală, cu patru anotimpuri.', 'Munte: mai rece și mai umed. Vest: umed. Est: uscat. Crivățul, Austrul.', 'Râurile pornesc din Carpați și ajung aproape toate în Dunăre.', 'Dunărea se varsă în Marea Neagră prin 3 brațe: Chilia, Sulina, Sf. Gheorghe.', 'Lacuri: glaciare, vulcanic (Sf. Ana), de baraj, din Deltă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Clima temperat-continentală; râurile pornesc din Carpați; Dunărea se varsă în Marea Neagră.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Câte anotimpuri are clima României?', null, 4, [2, 1]),
    e('Unde este mai răcoros și cad mai multe precipitații?', null, 'la munte', ['la câmpie', 'în Dobrogea']),
    e('Ce parte a țării este cea mai uscată?', null, 'Dobrogea', ['Maramureșul', 'Munții Făgăraș'], 'Estul țării, mai ales Dobrogea, e cel mai uscat.'),
    e('În ce mare se varsă Dunărea?', null, 'Marea Neagră', ['Marea Mediterană', 'Marea Baltică']),
    e('Lacul Bâlea, din munți, este un lac:', null, 'glaciar', ['vulcanic', 'de baraj'], 'Lacurile glaciare sunt sus, în munți.'),
    e('Care este un braț al Dunării?', null, 'Sulina', ['Siret', 'Olt'], 'Brațele Dunării: Chilia, Sulina, Sfântu Gheorghe.'),
  ];
}
