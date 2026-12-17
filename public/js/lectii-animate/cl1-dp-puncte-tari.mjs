// Dezvoltare personală, clasa I: Cine sunt eu? Punctele mele tari și ce vreau să învăț (puterea cuvântului „încă”). Profesor: Inimi.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-dp-puncte-tari', titlu: 'Ce știu să fac bine și ce vreau să învăț', icon: '💪', clasa: 1, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-dezvoltare-puncte-tari'] };
export const CAPITOLE = ['Pornim', 'Punctele tari', 'Ce vreau să învăț', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi vorbim despre tine: ce îți iese bine și ce vrei să înveți.', s: { obiecte: [{ k: 'd', e: '🪞', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu știu să fac multe lucruri. Dar nu chiar pe toate.' },
  { c: 'B', poza: 'bucuros', t: 'Așa e la toată lumea! Fiecare om are lucruri care îi ies bine și lucruri pe care încă le învață. Chiar și adulții.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Lucrurile care ne ies bine se numesc puncte tari. Pot fi la școală, la joacă sau acasă.', s: { obiecte: [...rand([['desen', '🎨', 'desenez'], ['cant', '🎵', 'cânt'], ['alerg', '🏃', 'alerg'], ['citesc', '📖', 'citesc']], 130, { m: 80 }), { k: 'w', w: 'Punctele mele tari', box: true, m: 30, x: 312, y: 300 }] } },
  { c: 'C', poza: 'bucuros', t: 'Mie îmi iese bine să desenez animale și să-i ajut pe cei mici să-și lege șireturile.' },
  { c: 'B', poza: 'arata', t: 'Frumos! Vezi? Un punct tare nu e doar ceva de la școală. Să ajuți, să asculți sau să-i faci pe alții să zâmbească sunt tot puncte tari.', s: { obiecte: rand([['ajut', '🤝', 'ajut'], ['ascult', '👂', 'ascult'], ['zambet', '😄', 'fac pe alții să zâmbească']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Care dintre acestea poate fi un punct tare?', var: ['ajut un coleg', 'râd de alții', 'stric jucării'], corect: 'ajut un coleg', bine: 'Bravo! Să ajuți e un punct tare frumos.', rau: 'Să ajuți un coleg e un punct tare. Râsul de alții și stricatul jucăriilor nu sunt.' } },
  { c: 'B', poza: 'arata', t: 'Când spui ce îți iese bine, nu te lauzi. Doar te cunoști mai bine. Și te bucuri și de punctele tari ale colegilor.' },
  { c: 'B', q: { text: 'Ioana cântă frumos, iar Matei aleargă repede. Ce înseamnă asta?', var: ['fiecare are puncte tari', 'doar unul are talent', 'nimeni nu știe nimic'], corect: 'fiecare are puncte tari', bine: 'Corect! Suntem diferiți și fiecare are punctele lui tari.', rau: 'Fiecare copil are punctele lui tari: Ioana la cântat, Matei la alergat.' }, s: { obiecte: rand([['ioana', '🎤', 'Ioana'], ['matei', '🏃', 'Matei']], 160, { m: 110 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Sunt și lucruri pe care nu le știm încă. Cuvântul magic este încă: nu știu încă, dar pot învăța.', s: { obiecte: [{ k: 'w', w: 'Nu știu ÎNCĂ', box: true, bg: '#fde68a', m: 40, x: 312, y: 150, lumina: true }, { k: 'plant', e: '🌱', x: 312, y: 280, m: 90 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu nu știu încă să merg pe bicicletă fără roți ajutătoare.', s: { obiecte: [{ k: 'bici', e: '🚲', x: 312, y: 160, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Atunci facem un plan: exersezi puțin în fiecare zi, ceri ajutor unui adult și te bucuri de fiecare pas mic.', s: { obiecte: coloanaCuv([['p1', '1. exersez puțin, zilnic'], ['p2', '2. cer ajutor'], ['p3', '3. mă bucur de fiecare pas']], 130, {}, 75) } },
  { c: 'B', q: { text: 'Ce spui când ceva nu îți iese încă?', var: ['Încă învăț.', 'Nu pot deloc.', 'Renunț.'], corect: 'Încă învăț.', bine: 'Perfect! Cu încă, orice drum e deschis.', rau: 'Spunem: încă învăț. Așa ne amintim că putem reuși.' } },
  { c: 'B', q: { text: 'Ce te ajută să înveți ceva nou?', var: ['exersez puțin zilnic', 'încerc o dată', 'mă supăr și plec'], corect: 'exersez puțin zilnic', bine: 'Da! Puțin câte puțin, în fiecare zi.', rau: 'Învățăm exersând puțin în fiecare zi.' } },
  { c: 'C', poza: 'bucuros', t: 'Atunci punctul meu tare e desenul, iar bicicleta o învăț de mâine!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: știi multe lucruri bune despre tine și poți învăța oricând ceva nou.', s: { obiecte: [], card: { titlu: '⭐ Cine sunt eu?', randuri: ['💪 Am puncte tari', '🌱 Învăț lucruri noi', '✨ Spun: nu știu ÎNCĂ'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Punctele tari sunt lucrurile care ne ies bine. Ce nu știm încă, învățăm exersând puțin în fiecare zi.' });
  return [
    e('Ce este un punct tare?', null, 'ceva ce îmi iese bine', ['ceva ce nu-mi place', 'o greșeală']),
    e('🤝 Să-ți ajuți colegii poate fi...', 'Să-ți ajuți colegii poate fi...', 'un punct tare', ['o pedeapsă', 'o greșeală']),
    e('Ce cuvânt magic spunem când nu știm ceva?', null, 'încă', ['niciodată', 'gata']),
    e('🚲 Vreau să merg pe bicicletă. Ce fac?', 'Vreau să merg pe bicicletă. Ce fac?', 'exersez zilnic', ['renunț', 'aștept să învăț în somn']),
    e('Colegul tău desenează frumos. Tu...', null, 'mă bucur pentru el', ['râd de desen', 'îi stric desenul']),
    e('Cine are puncte tari?', null, 'fiecare om', ['nimeni', 'doar adulții']),
  ];
}
