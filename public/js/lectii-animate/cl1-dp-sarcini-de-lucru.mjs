// Dezvoltare personală, clasa I: Sarcinile mele la școală și acasă – cât durează, cum le împart în pași, cum le termin. Profesor: Inimi.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-dp-sarcini-de-lucru', titlu: 'Sarcinile mele: cât durează și cum le termin', icon: '✅', clasa: 1, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-dezvoltare-sarcini-de-lucru'] };
export const CAPITOLE = ['Pornim', 'Sarcinile mele', 'Cât durează', 'Cum le termin', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi vorbim despre sarcini: lucrurile pe care le avem de făcut la școală și acasă.', s: { obiecte: [{ k: 'd', e: '📋', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Sarcini? Adică temele?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Tema e o sarcină, dar mai sunt și altele. La școală lucrăm pe fișă și ținem banca în ordine. Acasă ne strângem jucăriile și ne pregătim ghiozdanul.', s: { obiecte: [{ k: 'ts', w: 'La școală', box: true, bg: '#bfdbfe', m: 28, x: 170, y: 70 }, { k: 'fisa', e: '📝', l: 'fișa', x: 115, y: 190, m: 80 }, { k: 'banca', e: '📚', l: 'banca', x: 225, y: 190, m: 80 }, { k: 'ta', w: 'Acasă', box: true, bg: '#fde68a', m: 28, x: 454, y: 70 }, { k: 'jucarii', e: '🧸', l: 'jucăriile', x: 399, y: 190, m: 80 }, { k: 'ghiozdan', e: '🎒', l: 'ghiozdanul', x: 509, y: 190, m: 80 }] } },
  { c: 'B', q: { text: 'Care este o sarcină de acasă?', var: ['strâng jucăriile', 'lucrez pe fișă', 'răspund la oră'], corect: 'strâng jucăriile', bine: 'Bravo! Jucăriile le strângem acasă.', rau: 'Fișa și răspunsul la oră sunt de la școală. Acasă strângem jucăriile.' } },
  { c: 'C', poza: 'bucuros', t: 'Și eu am o sarcină acasă: ud floarea de pe pervaz în fiecare sâmbătă!', s: { obiecte: [{ k: 'floare', e: '🪴', x: 312, y: 160, m: 140 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Unele sarcini durează puțin, cât să numeri până la zece. Altele durează mai mult, cât un desen animat.', s: { obiecte: rand([['scurt', '🛏️', 'fac patul: puțin'], ['lung', '📝', 'tema: mai mult']], 160, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Ca să știm cât lucrăm, ne uităm la ceas sau folosim o clepsidră. Așa știm și când vine pauza.', s: { obiecte: rand([['ceas', '⏰', 'ceasul'], ['clepsidra', '⏳', 'clepsidra']], 160, { m: 120 }) } },
  { c: 'B', q: { text: 'Ce durează mai mult?', var: ['tema la scriere', 'să închid ușa', 'să sting lumina'], corect: 'tema la scriere', bine: 'Corect! Tema are mai mulți pași, deci durează mai mult.', rau: 'Ușa și lumina durează o clipă. Tema durează mai mult.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'O sarcină mare o împărțim în pași mici. Să zicem că strângem camera: întâi cărțile, apoi jucăriile, apoi hainele.', s: { obiecte: coloanaCuv([['p1', '1. cărțile 📚'], ['p2', '2. jucăriile 🧸'], ['p3', '3. hainele 👕']], 130, {}, 75) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mă plictisesc la jumătate?' },
  { c: 'B', poza: 'arata', t: 'Faci o pauză scurtă și apoi continui. Dacă te încurci, ceri ajutor. La final, verifici: am terminat tot?', s: { obiecte: rand([['pauza', '🧃', 'pauză scurtă'], ['ajutor', '🙋', 'cer ajutor'], ['verific', '✅', 'verific']], 160, { m: 96 }) } },
  { c: 'B', q: { text: 'Ai de făcut o sarcină mare. Ce faci?', var: ['o împart în pași', 'o las pe jumătate', 'o uit'], corect: 'o împart în pași', bine: 'Perfect! Pas cu pas, ajungi la capăt.', rau: 'O sarcină mare o împărțim în pași mici.' } },
  { c: 'B', q: { text: 'Ce faci la finalul unei sarcini?', var: ['verific', 'arunc tot', 'fug afară'], corect: 'verific', bine: 'Da! Verificăm dacă am făcut tot.', rau: 'La final verificăm dacă am terminat tot.' }, s: { obiecte: [{ k: 'verific', e: '✅', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'bucuros', t: 'Și încă un secret: întâi sarcina, apoi joaca. Joaca e mai frumoasă când știi că ai terminat.' },
  { c: 'C', poza: 'bucuros', t: 'Atunci azi fac întâi tema, apoi ies la joacă!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ducem o sarcină până la capăt.', s: { obiecte: [], card: { titlu: '⭐ Sarcinile mele', randuri: ['⏰ Știu cât durează', '👣 Împart în pași mici', '✅ Termin și verific'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'O sarcină mare o împărțim în pași. Facem o pauză scurtă, cerem ajutor dacă e nevoie și verificăm la final.' });
  return [
    e('🎒 Pregătesc ghiozdanul. E o sarcină...', 'Pregătesc ghiozdanul. Ce fel de sarcină este?', 'de acasă', ['de la cinema', 'de la piscină']),
    e('⏳ Cu ce vedem cât timp lucrăm?', 'Cu ce vedem cât timp lucrăm?', 'cu clepsidra', ['cu perna', 'cu mingea']),
    e('Ce facem întâi?', null, 'sarcina', ['joaca', 'nimic']),
    e('M-am încurcat la temă. Ce fac?', null, 'cer ajutor', ['rup caietul', 'renunț']),
    e('Strâng camera. Ce fac întâi?', null, 'un pas mic', ['totul deodată', 'mă culc']),
    e('✅ La finalul temei...', 'Ce fac la finalul temei?', 'verific', ['o ascund', 'o pierd']),
  ];
}
