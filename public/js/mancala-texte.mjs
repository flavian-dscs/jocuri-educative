// 🌰 Mancala: lecțiile „Cum se joacă?” și tot ce spune Kooli (propoziții fixe, de înregistrat: colecția „tabla”
// din scripts/voci-texte.mjs). Pe telefon, tabla stă în picioare: gropile tale în stânga (de sus în jos), casa ta jos,
// gropile mele în dreapta (de jos în sus), casa mea sus.
import { texteJoc } from './tabla-texte.mjs';

export const VORBE = {
  alege: 'Alege o groapă de-a ta, cu semințe.',
  alegeNumara: 'Alege o groapă de-a ta. Apoi numără semințele!',
  numara: 'Câte semințe sunt în groapă?',
  numaraBine: 'Corect! Ai numărat bine.',
  numaraRau: 'Nu chiar. Data viitoare numără sămânță cu sămânță!',
  iarTu: 'Ultima sămânță a ajuns în casa ta: mai joci o dată!',
  luateTu: 'Bravo! Ai luat semințele din groapa mea!',
  iarEu: 'Ultima mea sămânță a ajuns în casa mea: mai joc o dată.',
  luateEu: 'Am luat semințele din groapa ta!',
  amImpartit: 'Am împărțit semințele.',
  goala: 'Groapa asta e goală. Alege una cu semințe.',
  aLui: 'Gropile tale sunt în stânga. Alege una de-a ta.',
  start: 'Hai la mancala! Tu începi. Alege o groapă de-a ta, cu semințe.',
  startNumara: 'Hai la mancala! Tu începi. Alege o groapă de-a ta și numără semințele.',
};

const t6 = (tu, eu, casaTu = 0, casaEu = 0) => [...tu, casaTu, ...eu, casaEu]; // gropile tale (sus → jos), casa ta, gropile mele (jos → sus), casa mea
// Un pas: t, demo: { n, g, lumina: [gropi], ascunde: true (fără numere), sens: true (săgețile) }, nota, sarcina.
export const LECTII = [
  { t: 'Aceasta e tabla de mancala, un joc foarte vechi, cu semințe. Gropile din stânga sunt ale tale, cele din dreapta sunt ale mele.', demo: { n: 6, g: t6([4, 4, 4, 4, 4, 4], [4, 4, 4, 4, 4, 4]), lumina: [0, 1, 2, 3, 4, 5] }, nota: 'în fiecare groapă: 4 semințe' },
  { t: 'Fiecare are și o casă, groapa mare. Casa ta e jos, casa mea e sus. Câștigă cine strânge mai multe semințe în casa lui.', demo: { n: 6, g: t6([4, 4, 4, 4, 4, 4], [4, 4, 4, 4, 4, 4]), lumina: [6, 13] }, nota: 'casa ta: jos · casa mea: sus' },
  { t: 'Ca să știi câte semințe iei, le numeri. Hai să numărăm împreună!', demo: { n: 6, g: t6([2, 5, 1, 3, 4, 2], [3, 1, 4, 2, 2, 3]), lumina: [1], ascunde: true }, sarcina: { q: 'Câte semințe sunt în groapa luminată?', variante: [4, 5, 6], bun: 5 } },
  { t: 'La rândul tău, iei toate semințele dintr-o groapă de-a ta și le pui câte una în gropile următoare: în jos pe partea ta, apoi în casa ta, apoi în sus pe partea mea.', demo: { n: 6, g: t6([4, 4, 4, 4, 4, 4], [4, 4, 4, 4, 4, 4]), sens: true }, nota: '⬇️ partea ta · 🏠 casa ta · ⬆️ partea mea' },
  { t: 'Uite: am luat cele 4 semințe din groapa de sus și am pus câte una în următoarele 4 gropi.', demo: { n: 6, g: t6([0, 5, 5, 5, 5, 4], [4, 4, 4, 4, 4, 4]), lumina: [1, 2, 3, 4] }, nota: 'câte una în fiecare groapă' },
  { t: 'Dacă ultima sămânță cade în casa ta, mai joci o dată!', demo: { n: 6, g: t6([1, 4, 4, 2, 5, 3], [4, 4, 4, 4, 4, 4]) }, sarcina: { q: 'Atinge groapa din care ultima sămânță ajunge în casa ta!', atinge: [2] } },
  { t: 'Dacă ultima sămânță cade într-o groapă goală de-a ta, iei și semințele din groapa mea din fața ei. Le pui pe toate în casa ta!', demo: { n: 6, g: t6([3, 0, 4, 4, 2, 1], [4, 4, 4, 4, 5, 4]), lumina: [1, 11] }, nota: 'groapa goală și groapa din fața ei' },
  { t: 'Ultima ta sămânță cade în groapa goală. În groapa mea din fața ei sunt 4 semințe.', demo: { n: 6, g: t6([3, 1, 4, 4, 2, 1], [4, 4, 4, 4, 4, 4]), lumina: [1, 11] }, sarcina: { q: 'Câte semințe pui în casă, cu tot cu sămânța ta?', variante: [4, 5, 6], bun: 5 } },
  { t: 'Casa mea o sari: semințele tale nu intră niciodată în casa mea, iar ale mele nu intră în casa ta.', demo: { n: 6, g: t6([4, 4, 4, 4, 4, 4], [4, 4, 4, 4, 4, 4]), lumina: [13] }, nota: 'casa celuilalt se sare' },
  { t: 'Jocul se termină când cineva nu mai are semințe în gropi. Celălalt își pune semințele rămase în casa lui. Câștigă cine are mai multe!', demo: { n: 6, g: t6([0, 0, 0, 0, 0, 0], [2, 0, 1, 0, 3, 0], 25, 17) }, nota: '🏆 numărăm semințele din case' },
  { t: 'La „Ca la grădiniță” jucăm cu 3 gropi și câte 3 semințe, iar tu numeri semințele înainte să le împarți. Hai să jucăm!', demo: { n: 3, g: [3, 3, 3, 0, 3, 3, 3, 0] }, nota: '🎓' },
];

export const texteDeInregistrat = () => texteJoc(LECTII, VORBE);
