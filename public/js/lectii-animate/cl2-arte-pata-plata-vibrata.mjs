// Arte vizuale și abilități practice, clasa a II-a: pata plată (uniformă, pensulă lată, tușe în aceeași
// direcție) și pata vibrată (nuanțe deschise și închise, tușe mici alăturate); când o folosim pe fiecare. Profesor: Penso.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-pata-plata-vibrata', titlu: 'Pata plată și pata vibrată', icon: '🖌️', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-pata-plata-vibrata'] };
export const CAPITOLE = ['Pornim', 'Pata plată', 'Pata vibrată', 'Le folosim', 'Regula'];

// un cartonaș colorat, ca o pată de culoare
const pata = (k, bg, x, y, w = '\u00a0\u00a0\u00a0\u00a0', m = 50, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const PLATA = pata('plata', '#2563eb', 170, 150, '\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0', 70, { l: 'pată plată' });
// pata vibrată: aceeași culoare în nuanțe apropiate, una lângă alta
const NUANTE = ['#1e3a8a', '#1d4ed8', '#3b82f6', '#0e7490', '#60a5fa', '#93c5fd'];
const VIBRATA = NUANTE.map((bg, i) => pata('v' + i, bg, 394 + (i % 3) * 60, 120 + Math.floor(i / 3) * 60, '\u00a0\u00a0', 34));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Anul trecut am ștampilat, am tamponat și am pulverizat pete. Azi privim pata de aproape: este plată sau vibrată?' },
  { c: 'C', poza: 'gandeste', t: 'Cum poate o pată să vibreze?' },
  { c: 'B', poza: 'bucuros', t: 'Nu tremură de-adevăratelea! Doar pare că vibrează, pentru că are mai multe nuanțe. Hai să vedem.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pata plată are aceeași culoare peste tot, fără locuri mai deschise sau mai închise. Este uniformă, ca un cartonaș colorat.', s: { obiecte: [{ ...PLATA, x: 312 }] } },
  { c: 'B', poza: 'arata', t: 'Ca să o pictăm, amestecăm bine culoarea în godeu, luăm o pensulă lată și tragem tușe una lângă alta, în aceeași direcție. Nu revenim peste locul care s-a uscat.', s: { obiecte: [{ ...PLATA, x: 312, y: 110 }, ...coloanaCuv([['r1', 'Culoarea bine amestecată'], ['r2', 'Pensulă lată, tușe în aceeași direcție']], 250)] } },
  { c: 'B', q: { text: 'Cum arată pata plată?', var: ['la fel peste tot', 'cu multe nuanțe', 'cu puncte'], corect: 'la fel peste tot', bine: 'Corect! Pata plată are aceeași culoare peste tot.', rau: 'Pata plată este uniformă: are aceeași culoare peste tot.' } },
  { c: 'B', poza: 'arata', t: 'Steagul României are trei pete plate: albastru, galben și roșu. Fiecare culoare este la fel, de la un capăt la altul.', s: { obiecte: [pata('s1', '#002b7f', 232, 150, '\u00a0\u00a0', 80), pata('s2', '#fcd116', 312, 150, '\u00a0\u00a0', 80), pata('s3', '#ce1126', 392, 150, '\u00a0\u00a0', 80)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pata vibrată are nuanțe: într-un loc e mai deschisă, în altul mai închisă. Pare vie, ca și cum lumina s-ar juca pe ea.', s: { obiecte: [PLATA, ...VIBRATA, { k: 'lv', w: 'pată vibrată', m: 22, x: 454, y: 230 }] } },
  { c: 'B', poza: 'arata', t: 'Ca să o pictăm, luăm o culoare, de exemplu albastru, și adăugăm pe rând puțin alb sau puțin verde. Punem tușe mici, una lângă alta, fără să le amestecăm de tot.', s: { obiecte: [...VIBRATA.map((o) => ({ ...o, x: o.x - 82 })), ...coloanaCuv([['r3', 'Albastru + puțin alb + puțin verde'], ['r4', 'Tușe mici, una lângă alta']], 270)] } },
  { c: 'C', poza: 'bucuros', t: 'Am pictat marea cu albastru, puțin verde și puțin alb. Parcă se mișcă valurile!', s: { obiecte: [{ k: 'mare', e: '🌊', x: 312, y: 150, m: 130, lumina: true }] } },
  { c: 'B', q: { text: 'Ce adăugăm culorii ca să facem o pată vibrată?', var: ['alte nuanțe', 'nimic', 'lipici'], corect: 'alte nuanțe', bine: 'Bravo! Puțin alb sau altă culoare apropiată fac pata să vibreze.', rau: 'Pata vibrată are nuanțe: adăugăm puțin alb sau o culoare apropiată.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pata plată e bună pentru afișe, steaguri și decoruri, unde vrem un mesaj clar. Pata vibrată e bună pentru cer, mare, iarbă și flori, unde vrem viață și mișcare.', s: { obiecte: [{ k: 'p1', w: 'Pata plată', l: 'afișe, steaguri, decoruri', box: true, m: 28, x: 170, y: 150 }, { k: 'p2', w: 'Pata vibrată', l: 'cer, mare, iarbă, flori', box: true, m: 28, x: 454, y: 150 }] } },
  { c: 'B', q: { text: 'Pictăm un cer de seară, plin de nuanțe. Ce fel de pată folosim?', var: ['vibrată', 'plată'], corect: 'vibrată', bine: 'Corect! Nuanțele fac cerul viu.', rau: 'Un cer cu multe nuanțe îl pictăm cu pata vibrată.' } },
  { c: 'B', q: { text: 'Pictăm steagul pentru serbare. Ce fel de pată folosim?', var: ['plată', 'vibrată'], corect: 'plată', bine: 'Bravo! Culorile steagului sunt uniforme.', rau: 'Steagul are culori uniforme, deci folosim pata plată.' } },
  { c: 'B', poza: 'arata', t: 'Și pictorii români au folosit pata vibrată. Florile lui Luchian și câmpurile lui Grigorescu sunt pline de tușe mici, în multe nuanțe.', s: { obiecte: [{ k: 'flori', e: '💐', x: 230, y: 150, m: 110 }, { k: 'camp', e: '🌾', x: 400, y: 150, m: 110 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: pata plată e la fel peste tot, iar pata vibrată are nuanțe care o fac vie.', s: { obiecte: [], card: { titlu: '⭐ Pata plată și pata vibrată', randuri: ['Plată: aceeași culoare peste tot', 'Pensulă lată, tușe în aceeași direcție', 'Vibrată: nuanțe mai deschise și mai închise', 'Tușe mici, alăturate, în nuanțe apropiate'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pata plată are aceeași culoare peste tot. Pata vibrată are nuanțe mai deschise și mai închise, puse în tușe mici.' });
  return [
    e('Pata care are aceeași culoare peste tot este...', null, 'plată', ['vibrată']),
    e('Pata cu nuanțe deschise și închise este...', null, 'vibrată', ['plată']),
    e('Pata plată o pictăm cu o pensulă...', null, 'lată', ['ruptă', 'uscată']),
    e('🌊 Marea plină de valuri o pictăm cu pata...', 'Cu ce fel de pată pictăm marea plină de valuri?', 'vibrată', ['plată']),
    e('Culorile steagului României sunt pete...', null, 'plate', ['vibrate']),
    e('Ca să deschidem o nuanță de albastru, adăugăm puțin...', null, 'alb', ['negru', 'maro']),
  ];
}
