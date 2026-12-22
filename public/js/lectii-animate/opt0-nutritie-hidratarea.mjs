// Educație nutrițională (opțional), clasa pregătitoare: Apa și hidratarea. Profesor: Labo.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-nutritie-hidratarea', titlu: 'Apa și hidratarea', icon: '💧', clasa: 0, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-educatie-nutritionala-hidratarea'] };
export const CAPITOLE = ['Pornim', 'Apa și corpul', 'Când bem apă', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi vorbim despre cea mai bună băutură: apa.' },
  { c: 'C', poza: 'gandeste', t: 'De ce trebuie să bem apă?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Corpul nostru are nevoie de apă în fiecare zi.', s: { obiecte: rand([['copil', '🧒'], ['apa', '💧']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Apa ne ajută să creștem, să gândim limpede și să avem putere la joacă.', s: { obiecte: rand([['crestem', '🌱', 'creștem'], ['gandim', '🧠', 'gândim'], ['joaca', '⚽', 'ne jucăm']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Când alergăm sau când e cald, transpirăm. Așa pierdem apă.', s: { obiecte: rand([['soare', '☀️'], ['alerg', '🏃'], ['picatura', '💦']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'De ce bem apă?', var: ['ca să fim sănătoși', 'ca să ne fie frig', 'ca să nu mai mâncăm'], corect: 'ca să fim sănătoși', bine: 'Corect! Apa ne ține sănătoși.', rau: 'Bem apă ca să fim sănătoși și plini de energie.' }, s: { obiecte: [{ k: 'apa', e: '💧', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Cum știu că am nevoie de apă?' },
  { c: 'B', poza: 'arata', t: 'Corpul îți spune: ți-e sete, ai gura uscată sau simți oboseală.', s: { obiecte: [{ k: 'sete', box: true, w: '👄 mi-e sete', bg: '#e3f2fd', c: '#1565c0', x: 312, y: 150, m: 32 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Bem apă dimineața, la școală, în pauze și la masă.', s: { obiecte: rand([['dimineata', '🌅', 'dimineața'], ['scoala', '🏫', 'la școală'], ['masa', '🍽️', 'la masă']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Bem apă înainte de joacă și după joacă.', s: { obiecte: rand([['inainte', '💧', 'înainte'], ['minge', '⚽', 'joacă'], ['dupa', '💧', 'după']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Când e cald afară, bem mai des, câte puțin.', s: { obiecte: rand([['soare', '☀️'], ['apa', '💧']], 150, { m: 110 }) } },
  { c: 'B', q: { text: 'Ai alergat mult în curte. Ce faci?', var: ['beau apă', 'nu beau nimic', 'mănânc bomboane'], corect: 'beau apă', bine: 'Bravo! După joacă bem apă.', rau: 'După joacă, corpul are nevoie de apă.' }, s: { obiecte: [{ k: 'alerg', e: '🏃', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Afară e foarte cald. Cum bem apă?', var: ['mai des, câte puțin', 'deloc', 'doar seara'], corect: 'mai des, câte puțin', bine: 'Corect! Când e cald, bem mai des.', rau: 'Când e cald, bem apă mai des, câte puțin.' }, s: { obiecte: [{ k: 'soare', e: '☀️', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Ia-ți la școală sticla ta cu apă și bea din ea.', s: { obiecte: [{ k: 'sticla', box: true, w: '💧 sticla mea', bg: '#e3f2fd', c: '#1565c0', x: 312, y: 150, m: 34 }] } },
  { c: 'B', poza: 'arata', t: 'Joc pentru acasă: desenează pe o foaie câte un pahar pentru fiecare pahar de apă băut azi.', s: { obiecte: [{ k: 'foaie', e: '📝', x: 230, y: 150, m: 100 }, { k: 'pahar', e: '🥛', l: 'pahar de apă', x: 420, y: 150, m: 90 }] } },
  { c: 'B', q: { text: 'Care băutură e cea mai bună când ți-e sete?', var: ['apa', 'sucul cu bule', 'siropul'], corect: 'apa', bine: 'Bravo! Apa e cea mai bună.', rau: 'Când ți-e sete, apa este cea mai bună alegere.' }, s: { obiecte: [{ k: 'apa', e: '💧', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu am o sticlă albastră, numai a mea!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ Apa și hidratarea', randuri: ['Beau apă în fiecare zi', 'Înainte și după joacă', 'Când e cald, beau mai des', 'Când mi-e sete, aleg apa'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Bem apă în fiecare zi: înainte și după joacă, și mai des când e cald.' });
  return [
    e('💧 Când ți-e sete, cel mai bine bei...', 'apă', ['suc cu bule', 'sirop']),
    e('⚽ După joacă bem...', 'apă', ['nimic', 'cafea']),
    e('☀️ Când e cald afară, bem apă...', 'mai des', ['deloc', 'doar iarna']),
    e('Apa ne ajută să fim...', 'sănătoși', ['bolnavi', 'triști']),
    e('Gura uscată îmi spune că...', 'mi-e sete', ['mi-e somn', 'mi-e frig']),
    e('La școală iau...', 'sticla mea cu apă', ['suc cu bule', 'nimic de băut']),
    e('Apa o bem...', 'în fiecare zi', ['o dată pe an', 'doar duminica']),
    e('🏃 Când alergăm mult, corpul...', 'transpiră', ['îngheață', 'adoarme']),
  ];
}
