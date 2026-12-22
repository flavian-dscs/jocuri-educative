// Educație nutrițională (opțional), clasa I: Zahărul și băuturile – ce bem în fiecare zi? Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-nutritie-zahar-bauturi', titlu: 'Zahărul și băuturile: ce bem în fiecare zi?', icon: '💧', clasa: 1, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-nutritionala-zahar-si-bauturi'] };
export const CAPITOLE = ['Pornim', 'Zahărul', 'Apa', 'Alte băuturi', 'Regula'];

const DULCI = rand([['zahar', '🍬', 'zahăr'], ['miere', '🍯', 'miere'], ['artar', '🍁', 'sirop de arțar'], ['melasa', '🫙', 'melasă']], 150, { m: 80 });
const APA = rand([['plata', '💧', 'apă plată'], ['minerala', '🫧', 'apă minerală'], ['aroma', '🍋', 'apă cu lămâie']], 150, { m: 90 });
const BAUTURI = [
  { k: 'ceai', e: '🍵', l: 'ceai', x: 104, y: 150, m: 80 },
  { k: 'suc', e: '🧃', l: 'suc natural', x: 260, y: 150, m: 80 },
  { k: 'acidulat', e: '🥤', l: 'acidulat', x: 416, y: 150, m: 80 },
  { k: 'energizant', e: '⚡', l: 'energizant', x: 548, y: 150, m: 80 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm ce înseamnă zahărul pentru corpul nostru și ce e bine să bem în fiecare zi.', s: { obiecte: rand([['z', '🍬', 'zahăr'], ['a', '💧', 'apă']], 160, { m: 120 }) } },
  { c: 'C', poza: 'gandeste', t: 'Mie îmi plac mult dulciurile. Sunt rele?' },
  { c: 'B', poza: 'bucuros', t: 'Nu sunt rele, dar le mâncăm puțin și nu în fiecare zi. Prea mult zahăr strică dinții și ne obosește.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Alimentele dulci au zahăr. Pe lângă zahărul alb, mai există mierea, siropul de arțar și melasa.', s: { obiecte: DULCI } },
  { c: 'B', poza: 'arata', t: 'Siropul de arțar se face din seva unui copac, arțarul. Melasa este un sirop gros și maro, care rămâne când se face zahărul.', s: { obiecte: cu(DULCI, ['artar', 'melasa'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Toate acestea sunt tot zahăr. Le folosim doar puțin, ca să îndulcim.', s: { obiecte: [...DULCI, { k: 'lingurita', box: true, w: '🥄 doar puțin', bg: '#fff8e1', c: '#e65100', x: 312, y: 290, m: 28 }] } },
  { c: 'B', q: { text: 'Din ce se face siropul de arțar?', var: ['din seva unui copac', 'din lapte', 'din pește'], corect: 'din seva unui copac', bine: 'Bravo! Arțarul este un copac, iar din seva lui se face siropul.', rau: 'Siropul de arțar se face din seva copacului numit arțar.' }, s: { obiecte: [{ k: 'artar', e: '🍁', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cea mai bună băutură pentru corpul nostru este apa. O bem în fiecare zi, de mai multe ori.', s: { obiecte: [{ k: 'apa', e: '💧', x: 312, y: 150, m: 140, lumina: true }] } },
  { c: 'B', poza: 'arata', t: 'Există apă plată, apă minerală, cu bule, și apă aromatizată, adică apă în care punem felii de lămâie sau de castravete, fără zahăr.', s: { obiecte: APA } },
  { c: 'C', poza: 'gandeste', t: 'Când e bine să beau apă?' },
  { c: 'B', poza: 'arata', t: 'Dimineața, la masă, după joacă și când îți este sete. Ține o sticluță cu apă în ghiozdan!', s: { obiecte: [{ k: 'ghiozdan', e: '🎒', x: 230, y: 160, m: 110 }, { k: 'sticla', e: '🚰', x: 420, y: 160, m: 100 }] } },
  { c: 'B', q: { text: 'Care este cea mai bună băutură pentru fiecare zi?', var: ['apa', 'sucul acidulat', 'siropul de arțar'], corect: 'apa', bine: 'Corect! Apa ne potolește setea și ne ține sănătoși.', rau: 'Cea mai bună băutură pentru fiecare zi este apa.' }, s: { obiecte: APA } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Mai sunt și alte băuturi. Ceaiul de plante, cald sau rece, este bun, mai ales neîndulcit sau cu puțină miere.', s: { obiecte: cu(BAUTURI, 'ceai', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Sucul natural este stors din fructe. E gustos, dar are mult zahăr din fructe. Un pahar mic e destul.', s: { obiecte: cu(BAUTURI, 'suc', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Băuturile acidulate, cu bule și dulci, au foarte mult zahăr. Le bem doar rar, la ocazii.', s: { obiecte: cu(BAUTURI, 'acidulat', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Băuturile energizante nu sunt pentru copii. Pe ele nu le bem deloc.', s: { obiecte: cu(BAUTURI, 'energizant', { tai: true }) } },
  { c: 'B', q: { text: 'Băuturile energizante sunt pentru copii?', var: ['nu, deloc', 'da, în fiecare zi'], corect: 'nu, deloc', bine: 'Bravo! Copiii nu beau băuturi energizante.', rau: 'Băuturile energizante nu sunt pentru copii. Noi bem apă.' }, s: { obiecte: cu(BAUTURI, 'energizant', { tai: true }) } },
  { c: 'B', q: { text: 'Cât suc natural e bine să bei?', var: ['un pahar mic', 'o sticlă mare', 'în loc de apă, toată ziua'], corect: 'un pahar mic', bine: 'Perfect! Un pahar mic e destul. În rest, bem apă.', rau: 'Sucul natural are mult zahăr din fructe, așa că bem doar un pahar mic.' }, s: { obiecte: cu(BAUTURI, 'suc', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Activitate: cu un adult, pune într-o carafă cu apă câteva felii de lămâie sau de măr. Ai făcut apă aromatizată, fără zahăr!', s: { obiecte: [{ k: 'carafa', e: '🫗', x: 230, y: 160, m: 110 }, { k: 'lamaie', e: '🍋', x: 420, y: 160, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Și desenez câte un pahar pentru fiecare pahar de apă pe care îl beau azi!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce bem în fiecare zi!', s: { obiecte: [], card: { titlu: '⭐ Ce bem?', randuri: ['💧 Apă – în fiecare zi, des', '🧃 Suc natural – un pahar mic', '🥤 Acidulate – doar rar', '⚡ Energizante – deloc'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Bem apă în fiecare zi. Dulciurile și băuturile dulci – puțin și rar. Energizantele – deloc.' });
  return [
    e('💧 Ce bem cel mai des?', 'apă', ['suc acidulat', 'sirop']),
    e('🍯 Mierea este...', 'dulce, are zahăr', ['sărată', 'o legumă']),
    e('🍁 Siropul de arțar vine de la...', 'un copac', ['o vacă', 'un pește']),
    e('🍋 Apa aromatizată sănătoasă are...', 'felii de fruct, fără zahăr', ['mult zahăr', 'bomboane']),
    e('🥤 Băuturile acidulate dulci le bem...', 'rar', ['în fiecare oră', 'în loc de apă']),
    e('⚡ Băuturile energizante sunt...', 'nepotrivite pentru copii', ['bune pentru copii', 'apă curată']),
    e('🧃 Sucul natural se face din...', 'fructe stoarse', ['pâine', 'ouă']),
    e('🦷 Prea mult zahăr strică...', 'dinții', ['pantofii', 'caietul']),
    e('🎒 Ce e bine să ai în ghiozdan?', 'o sticluță cu apă', ['un suc acidulat', 'o pungă de bomboane']),
  ];
}
