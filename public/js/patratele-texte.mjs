// ✏️ Pătrățelele: lecțiile „Cum se joacă?” și tot ce spune Kooli (propoziții fixe, de înregistrat: colecția „tabla”
// din scripts/voci-texte.mjs). Pătrățelele copilului au o steluță ⭐, ale lui Kooli o inimă 💜.
import { texteJoc } from './tabla-texte.mjs';
import { geometrie, sigure } from './patratele-reguli.mjs';

export const VORBE = {
  trage: 'Trage o linie între două puncte vecine.',
  inchide: 'Poți închide un pătrățel! Caută latura care lipsește.',
  atentie: 'Atenție: nu trage a treia latură a unui pătrățel!',
  bravo: 'Ai închis un pătrățel! Mai tragi o linie.',
  bravoMulte: 'Ai închis mai multe pătrățele! Mai tragi o linie.',
  amTras: 'Am tras o linie.',
  amInchis: 'Am închis un pătrățel! Mai trag o linie.',
  start: 'Hai la pătrățele! Tu începi. Trage o linie între două puncte vecine.',
};

const G = geometrie(3, 3);
const { h, v } = G;
// Un pas: t, demo: { n, linii: [[linia, cine]], cutii: [[pătrățelul, cine]], lumina: [linii], atinse }, nota, sarcina.
const sigureDin = (linii) => {
  const st = { n: 3, gata: false, linii: Array(G.L).fill(null), cutii: Array(9).fill(null) };
  for (const [l, i] of linii) st.linii[l] = i;
  return sigure(st).map((m) => m.l);
};
const PERICOL = [[h(1, 1), 1], [h(2, 1), 0], [v(0, 0), 0], [h(0, 2), 1]];

export const LECTII = [
  { t: 'Acestea sunt pătrățelele: o tablă cu puncte. Pe rând, fiecare trage câte o linie între două puncte vecine.', demo: { n: 3 }, nota: '16 puncte, 9 pătrățele' },
  { t: 'Liniile merg drept, orizontal sau vertical, doar între două puncte de lângă ele. Liniile tale sunt verzi, ale mele sunt mov.', demo: { n: 3, linii: [[h(0, 0), 0], [v(1, 2), 1], [h(2, 1), 0], [v(0, 3), 1]] }, nota: 'verde: tu · mov: Kooli' },
  { t: 'Un pătrățel are patru laturi. Cine trage a patra latură îl închide, iar pătrățelul e al lui!', demo: { n: 3, linii: [[h(0, 0), 0], [h(1, 0), 1], [v(0, 0), 0], [v(0, 1), 1]], cutii: [[0, 1]] }, nota: 'pătrățelul închis de Kooli: 💜', sarcina: { q: 'Câte laturi are un pătrățel?', variante: [3, 4, 5], bun: 4 } },
  { t: 'Hai să încercăm! Pătrățelul din colț are trei laturi.', demo: { n: 3, linii: [[h(0, 0), 1], [v(0, 0), 0], [h(1, 0), 1], [v(1, 2), 0]] }, sarcina: { q: 'Atinge linia care închide pătrățelul!', atinge: [v(0, 1)] } },
  { t: 'Când închizi un pătrățel, mai tragi o linie. Așa poți închide mai multe pătrățele, unul după altul!', demo: { n: 3, linii: [[h(0, 0), 0], [h(1, 0), 0], [v(0, 0), 1], [v(0, 1), 0], [h(0, 1), 1], [h(1, 1), 0], [v(0, 2), 0]], cutii: [[0, 0], [1, 0]] }, nota: 'două pătrățele ⭐ la rând' },
  { t: 'Atenție! Dacă tragi a treia latură a unui pătrățel, celălalt îl închide cu a patra.', demo: { n: 3, linii: PERICOL, lumina: [v(1, 1), v(1, 2)] }, nota: 'liniile luminate dau pătrățelul celuilalt' },
  { t: 'Caută o linie sigură, care nu face a treia latură la niciun pătrățel.', demo: { n: 3, linii: PERICOL }, sarcina: { q: 'Atinge o linie sigură!', atinge: sigureDin(PERICOL) } },
  { t: 'Spre final, orice linie face a treia latură. Atunci alege linia care îi dă celuilalt cât mai puține pătrățele.', demo: { n: 3, linii: [[h(0, 0), 0], [h(0, 1), 1], [h(0, 2), 0], [h(3, 0), 1], [h(3, 1), 0], [h(3, 2), 1], [v(0, 0), 0], [v(1, 0), 1], [v(2, 0), 0], [v(0, 3), 1], [v(1, 3), 0], [v(2, 3), 1], [h(1, 1), 0], [h(2, 1), 1]] }, nota: 'dă-i celuilalt cât mai puțin' },
  { t: 'Când toate liniile sunt trase, numărăm pătrățelele. Câștigă cine are mai multe!', demo: { n: 3, toate: [0, 0, 1, 0, 1, 1, 0, 1, 0] }, sarcina: { q: 'Câte pătrățele are steluța ⭐?', variante: [4, 5, 6], bun: 5 } },
  { t: 'La grădiniță, tabla are 3 pe 3 pătrățele; la școală, 4 pe 4; cu Kooli isteț, 5 pe 5. Hai să jucăm!', demo: { n: 3 }, nota: '🎓' },
];

export const texteDeInregistrat = () => texteJoc(LECTII, VORBE);
