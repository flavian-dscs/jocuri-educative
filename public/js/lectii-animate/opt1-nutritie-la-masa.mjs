// Educație nutrițională (opțional), clasa I: La masă acasă și în locuri publice. Profesor: Labo.
import { rand, cu, randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-nutritie-la-masa', titlu: 'La masă acasă și în locuri publice', icon: '🍴', clasa: 1, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-nutritionala-la-masa-acasa-si-in-oras'] };
export const CAPITOLE = ['Pornim', 'Punem masa', 'Servim masa', 'În oraș', 'Regula'];

const MASA = [
  { k: 'furc', e: '🍴', l: 'furculița: stânga', x: 150, y: 170, m: 80 },
  { k: 'farf', e: '🍽️', l: 'farfuria', x: 312, y: 170, m: 120 },
  { k: 'lingura', e: '🥄', l: 'lingura, cuțitul: dreapta', x: 474, y: 170, m: 80 },
  { k: 'pahar', e: '🥛', l: 'paharul', x: 520, y: 60, m: 60 },
  { k: 'servet', e: '🧻', l: 'șervețelul', x: 120, y: 290, m: 60 },
];
const FORMULE = randCuv([['pofta', 'Poftă bună!'], ['va rog', 'Vă rog!'], ['multumesc', 'Mulțumesc!']], 160, { m: 30 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi învățăm cum ne purtăm la masă, acasă și în oraș.', s: { obiecte: [{ k: 'masa', e: '🍽️', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu știu deja să spun „Poftă bună!”' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Și mai sunt multe lucruri frumoase de învățat.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai întâi, ne spălăm pe mâini. Apoi punem masa: farfuria la mijloc, furculița în stânga, iar lingura și cuțitul în dreapta.', s: { obiecte: cu(MASA, ['farf', 'furc', 'lingura'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Paharul stă sus, în dreapta farfuriei. Șervețelul îl punem lângă farfurie sau în poală.', s: { obiecte: cu(MASA, ['pahar', 'servet'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde punem furculița?', var: ['în stânga farfuriei', 'pe scaun', 'în pahar'], corect: 'în stânga farfuriei', bine: 'Bravo! Furculița stă în stânga farfuriei.', rau: 'Furculița se pune în stânga farfuriei, iar lingura și cuțitul în dreapta.' }, s: { obiecte: MASA } },
  { c: 'B', poza: 'arata', t: 'După masă, fiecare își duce farfuria la chiuvetă. Așa strângem masa împreună și ajutăm familia.', s: { obiecte: rand([['farf', '🍽️', 'farfuria mea'], ['sag', '➡️'], ['chiuveta', '🚰', 'chiuveta']], 160, { m: 90 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când mâncarea e pe masă, așteptăm până se servesc toți. Apoi spunem „Poftă bună!” și începem.', s: { obiecte: FORMULE.slice(0, 1) } },
  { c: 'B', poza: 'arata', t: 'Împărțim mâncarea cu cei de la masă. Nu luăm ultima bucată fără să întrebăm dacă mai vrea cineva.', s: { obiecte: rand([['tava', '🍕', 'împărțim'], ['intreb', '🙋', 'întreb']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Nu vorbim cu gura plină și mestecăm cu gura închisă. Dacă vrem ceva de departe, cerem frumos: „Îmi dai, te rog, pâinea?”', s: { obiecte: randCuv([['cer', 'Îmi dai, te rog, pâinea?']], 160, { m: 30 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și la sfârșit ce spun?' },
  { c: 'B', poza: 'arata', t: 'Spui „Mulțumesc pentru masă!”. Iar cel care a gătit îți răspunde: „Să-ți fie de bine!”', s: { obiecte: randCuv([['mult', 'Mulțumesc pentru masă!'], ['bine', 'Să-ți fie de bine!']], 160, { m: 28 }) } },
  { c: 'B', q: { text: 'Ce spunem la sfârșitul mesei?', var: ['Mulțumesc pentru masă!', 'Gata, am plecat!', 'Nimic.'], corect: 'Mulțumesc pentru masă!', bine: 'Corect! Mulțumim celor care au pregătit masa.', rau: 'La sfârșit spunem „Mulțumesc pentru masă!”.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Pe masă a rămas o singură prăjitură. Ce faci?', var: ['întreb dacă mai vrea cineva', 'o iau repede', 'o ascund în buzunar'], corect: 'întreb dacă mai vrea cineva', bine: 'Bravo! Așa arăți respect față de cei de la masă.', rau: 'Întrebăm întâi dacă mai vrea cineva. Așa arătăm respect.' }, s: { obiecte: [{ k: 'praj', e: '🍰', x: 312, y: 160, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori mâncăm în oraș: la restaurant, la cantină sau la cofetărie. Acolo vorbim încet și stăm frumos la masă, pe scaun.', s: { obiecte: rand([['rest', '🍽️', 'restaurant'], ['cantina', '🏫', 'cantină'], ['cofet', '🧁', 'cofetărie']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Cu ospătarul vorbim politicos: „Bună ziua! Aș dori, vă rog, o supă.” Iar când ne aduce mâncarea, spunem „Mulțumesc!”', s: { obiecte: [{ k: 'ospatar', e: '🤵', x: 200, y: 160, m: 110 }, ...randCuv([['cer', 'Aș dori, vă rog...']], 290, { m: 26 })] } },
  { c: 'B', q: { text: 'Cum îi cerem ospătarului o supă?', var: ['Aș dori, vă rog, o supă.', 'Dă-mi supa!', 'Supă! Repede!'], corect: 'Aș dori, vă rog, o supă.', bine: 'Perfect! Cu „vă rog” totul sună frumos.', rau: 'Cerem politicos: „Aș dori, vă rog, o supă.”' }, s: { obiecte: FORMULE } },
  { c: 'B', poza: 'arata', t: 'Activitate: diseară, ajută la punerea mesei acasă. Pune pentru fiecare: farfuria, furculița, lingura și paharul. Apoi spune „Poftă bună!”', s: { obiecte: MASA } },
  { c: 'C', poza: 'bucuros', t: 'Și la sfârșit duc farfuria la chiuvetă!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne purtăm la masă!', s: { obiecte: [], card: { titlu: '⭐ La masă', randuri: ['🍴 Furculița – stânga, lingura – dreapta', '😋 „Poftă bună!” – când începem', '🤝 Împărțim, nu vorbim cu gura plină', '🙏 „Vă rog”, „Mulțumesc pentru masă!”'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Furculița la stânga, lingura la dreapta. Spunem „Poftă bună!”, „Vă rog”, „Mulțumesc pentru masă!”' });
  return [
    e('🥄 Lingura stă...', 'în dreapta farfuriei', ['sub masă', 'în pahar']),
    e('Ce spunem când începem să mâncăm?', 'Poftă bună!', ['La revedere!', 'Noapte bună!']),
    e('😶 Cu gura plină...', 'nu vorbim', ['cântăm', 'strigăm']),
    e('🍽️ După masă, farfuria o ducem...', 'la chiuvetă', ['sub pat', 'în ghiozdan']),
    e('Cine a gătit ne spune: „Să-ți fie...”', 'de bine!', ['de rău!', 'de mâine!']),
    e('🤵 Ospătarului îi spunem...', 'Vă rog și mulțumesc', ['Hei, tu!', 'Repede!']),
    e('🏫 La cantină vorbim...', 'încet', ['foarte tare', 'cu gura plină']),
    e('🍰 A rămas o prăjitură. Ce faci?', 'întreb dacă mai vrea cineva', ['o iau fără să întreb', 'o arunc']),
    e('Înainte de masă, ne spălăm...', 'pe mâini', ['pe picioare', 'pe cap']),
  ];
}
