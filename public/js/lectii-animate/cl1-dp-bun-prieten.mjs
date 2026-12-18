// Dezvoltare personală, clasa I: Ce înseamnă să fii un bun prieten – ce face un prieten, cum ne împăcăm, cum ne facem prieteni noi. Profesor: Inimi.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-dp-bun-prieten', titlu: 'Un bun prieten', icon: '🤝', clasa: 1, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-dezvoltare-bun-prieten'] };
export const CAPITOLE = ['Pornim', 'Un prieten bun', 'Când ne certăm', 'Prieteni noi', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi vorbim despre prietenie: ce face un prieten bun și cum rămânem prieteni chiar și după o ceartă.', s: { obiecte: [{ k: 'd', e: '🤝', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am un prieten în bancă. Ne jucăm mereu împreună!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Un prieten bun te ascultă, se bucură cu tine, te ajută și îți spune adevărul.', s: { obiecte: rand([['asculta', '👂', 'ascultă'], ['bucura', '🎉', 'se bucură'], ['ajuta', '🤝', 'ajută'], ['adevar', '💬', 'spune adevărul']], 160, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Prietenia e ca o plantă. Ca să crească, o îngrijim în fiecare zi cu vorbe bune și cu fapte bune.', s: { obiecte: [{ k: 'planta', e: '🌱', x: 312, y: 160, m: 140 }] } },
  { c: 'B', q: { text: 'Prietenul tău a câștigat concursul de desen. Ce faci?', var: ['îl felicit', 'mă supăr pe el', 'îi stric desenul'], corect: 'îl felicit', bine: 'Bravo! Un prieten bun se bucură pentru celălalt.', rau: 'Prietenii se bucură unul pentru altul. Îl felicităm.' }, s: { obiecte: [{ k: 'd', e: '🏆', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Un prieten bun nu te pune să faci lucruri care te supără și nu îți cere să ascunzi un secret care te sperie. Dacă se întâmplă, vorbești cu un adult de încredere.', s: { obiecte: rand([['parinte', '👨‍👩‍👧', 'părinte'], ['inv', '🧑‍🏫', 'învățătoare']], 160, { m: 110 }) } },
  { c: 'B', q: { text: 'Cineva îți cere să ascunzi un secret care te sperie. Ce faci?', var: ['spun unui adult', 'îl păstrez mereu', 'nu fac nimic'], corect: 'spun unui adult', bine: 'Foarte bine! Un adult de încredere te ajută.', rau: 'Secretele care ne sperie le spunem unui adult de încredere: părintelui sau învățătoarei.' } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar ieri m-am certat cu prietenul meu pe o minge.', s: { obiecte: [{ k: 'minge', e: '⚽', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Se întâmplă chiar și prietenilor buni. Ne liniștim, spunem ce simțim, ne cerem iertare și căutăm o soluție.', s: { obiecte: coloanaCuv([['p1', '1. mă liniștesc'], ['p2', '2. spun ce simt'], ['p3', '3. îmi cer iertare'], ['p4', '4. găsim o soluție']], 100, {}, 68) } },
  { c: 'B', poza: 'bucuros', t: 'De exemplu: vă jucați cu mingea pe rând, câte puțin fiecare. Sau vă jucați amândoi cu ea, în același joc. Așa se bucură toată lumea.', s: { obiecte: rand([['c1', '🧒'], ['minge', '⚽'], ['c2', '🧒']], 160, { m: 100 }) } },
  { c: 'B', q: { text: 'Doi prieteni vor aceeași minge. Care e o soluție bună?', var: ['se joacă pe rând', 'o ascund', 'se ceartă mai tare'], corect: 'se joacă pe rând', bine: 'Corect! Pe rând, fiecare are timpul lui.', rau: 'O soluție bună este să se joace pe rând sau împreună.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Vezi un copil care stă deoparte în pauză? Poți să-l inviți: Vrei să te joci cu noi? Așa începe o prietenie nouă.', s: { obiecte: rand([['nou', '🧒', 'deoparte'], ['sag', '→'], ['grup', '👫', 'împreună']], 160, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'Mâine îl invit pe colegul nou la joacă!' },
  { c: 'B', q: { text: 'Un copil nou stă deoparte. Ce îi spui?', var: ['Vrei să te joci?', 'Pleacă de aici!', 'Nimic.'], corect: 'Vrei să te joci?', bine: 'Ce frumos! Așa îi faci ziua mai luminoasă.', rau: 'Îl invităm la joacă: vrei să te joci cu noi?' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: prietenia se îngrijește în fiecare zi, cu vorbe bune și cu fapte bune.', s: { obiecte: [], card: { titlu: '⭐ Un bun prieten', randuri: ['🤝 Ascultă, ajută, spune adevărul', '🕊️ După ceartă: iertare și soluție', '👋 Invită pe cine stă deoparte'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Un prieten bun ascultă, ajută și spune adevărul. După o ceartă ne cerem iertare și găsim o soluție.' });
  return [
    e('Un prieten bun...', null, 'spune adevărul', ['te minte', 'râde de tine']),
    e('M-am certat cu un prieten. Întâi...', null, 'mă liniștesc', ['țip mai tare', 'îl lovesc']),
    e('🙏 Am greșit față de prieten. Spun...', 'Am greșit față de prieten. Ce spun?', 'îmi pare rău', ['nu-mi pasă', 'e vina ta']),
    e('Prietenul e trist. Ce fac?', null, 'îl ascult', ['plec', 'râd']),
    e('🤫 Un secret care mă sperie îl spun...', 'Un secret care mă sperie îl spun...', 'unui adult de încredere', ['nimănui', 'unui străin']),
    e('🧒 Un copil stă singur în pauză. Eu...', 'Un copil stă deoparte în pauză. Ce fac?', 'îl invit la joacă', ['îl ocolesc', 'îl arăt cu degetul']),
  ];
}
