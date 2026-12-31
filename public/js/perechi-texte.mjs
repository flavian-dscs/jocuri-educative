// 🃏 Perechi: lecțiile „Cum se joacă?” și tot ce spune Kooli (propoziții fixe, de înregistrat: colecția „tabla”
// din scripts/voci-texte.mjs). Perechile copilului au marginea verde, ale lui Kooli marginea mov.
import { texteJoc } from './tabla-texte.mjs';

export const VORBE = {
  intoarce: 'Întoarce două cărți.',
  aDoua: 'Acum întoarce a doua carte.',
  bravo: 'Pereche! Bravo! Mai întorci două cărți.',
  diferite: 'Nu sunt la fel. Ține minte unde sunt!',
  amGasit: 'Am găsit o pereche! Mai întorc două.',
  nuAmGasit: 'N-am găsit perechea. Ține minte unde sunt!',
  luata: 'Cartea asta e deja luată. Alege alta.',
  faraSfat: 'Încă nu știm unde e vreo pereche. Întoarce o carte nouă!',
  start: 'Hai la Perechi! Tu începi. Întoarce două cărți.',
};

const C12 = ['🍎', '🐶', '⭐', '🚗', '🐶', '🌸', '🍎', '🐱', '⭐', '🌸', '🚗', '🐱'];
// Un pas: t, demo: { coloane, carti, fata: [cărți cu fața în sus], lumina, luate: [[carte, cine]] }, nota, sarcina.
export const LECTII = [
  { t: 'Acesta e jocul Perechi. Cărțile stau cu fața în jos. Pe fiecare carte e un desen, iar fiecare desen apare pe două cărți.', demo: { coloane: 4, carti: C12 }, nota: '12 cărți: 6 perechi' },
  { t: 'Iată cărțile cu fața în sus. Vezi? Fiecare desen are perechea lui.', demo: { coloane: 4, carti: C12, fata: C12.map((_, k) => k) }, sarcina: { q: 'Câte cărți au același desen?', variante: [2, 3, 4], bun: 2 } },
  { t: 'La rândul tău, întorci două cărți. Dacă au același desen, ai găsit o pereche: o păstrezi și mai întorci două!', demo: { coloane: 4, carti: C12, luate: [[0, 0], [6, 0]] }, nota: 'perechea ta: marginea verde' },
  { t: 'Ai întors mărul. Unde e celălalt măr? Hai să-l găsim printre cărțile întoarse!', demo: { coloane: 4, carti: C12, fata: [0, 3, 6, 9], lumina: [0] }, sarcina: { q: 'Atinge cartea care face pereche cu mărul!', atinge: [6] } },
  { t: 'Dacă desenele sunt diferite, cărțile se întorc la loc, cu fața în jos, și e rândul celuilalt.', demo: { coloane: 4, carti: C12, fata: [1, 2] }, nota: 'cățelul și steluța nu sunt la fel' },
  { t: 'Ține minte unde a fost fiecare desen! Și cărțile întoarse de mine te ajută: le vezi și tu.', demo: { coloane: 4, carti: C12, fata: [4] }, nota: '🧠 aici a fost un cățel' },
  { t: 'Știi unde a fost cățelul! Ai întors încă un cățel.', demo: { coloane: 4, carti: C12, fata: [1], lumina: [1] }, sarcina: { q: 'Unde era celălalt cățel? Atinge cartea!', atinge: [4] } },
  { t: 'Câștigă cine are mai multe perechi la final.', demo: { coloane: 4, carti: C12, luate: [[0, 0], [6, 0], [1, 1], [4, 1], [2, 0], [8, 0], [3, 1], [10, 1], [5, 0], [9, 0], [7, 1], [11, 1]] }, sarcina: { q: 'Câte perechi ai tu, cu marginea verde?', variante: [2, 3, 4], bun: 3 } },
  { t: 'La grădiniță jucăm cu 6 perechi, la școală cu 8, iar cu Kooli isteț cu 10. Kooli isteț ține minte aproape tot! Hai să jucăm!', demo: { coloane: 4, carti: C12 }, nota: '🎓' },
];

export const texteDeInregistrat = () => texteJoc(LECTII, VORBE);
