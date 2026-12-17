// Matematică și explorarea mediului, clasa I: Rezolvăm probleme (o singură operație). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-probleme', titlu: 'Rezolvăm probleme', icon: '🧩', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: '1-matematica-probleme-0-10', joc: '/games/matematica-aventurilor/', programa: ['1-matematica-probleme-o-operatie'] };
export const CAPITOLE = ['Pornim', 'Pașii', 'Încearcă tu', 'Regula'];

const rand = (p, e, n, x0, y = 110, pas = 56) => Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, x: x0 + i * pas, y, m: 50 }));
const cuvant = (k, w, x, y = 200) => ({ k, w, box: true, m: 24, x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi devenim detectivi și rezolvăm probleme de matematică.' },
  { c: 'C', poza: 'gandeste', t: 'Probleme? Sună greu…' },
  { c: 'B', poza: 'bucuros', t: 'Deloc! O problemă e o poveste scurtă care se termină cu o întrebare. Avem trei pași: citim, alegem operația și calculăm.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă: Maria are patru baloane. Bunica îi mai dă trei baloane. Câte baloane are Maria acum?', s: { obiecte: [...rand('a', '🎈', 4, 90), ...rand('b', '🎈', 3, 380)] } },
  { c: 'B', poza: 'arata', t: 'Primul pas: ce știm? Patru baloane și încă trei. Maria primește baloane, deci are mai multe. Adunăm!', s: { obiecte: [...rand('a', '🎈', 4, 90), ...rand('b', '🎈', 3, 380, 110, 56).map((o) => ({ ...o, lumina: true })), cuvant('cv', 'are mai multe → adunăm', 312, 210)] } },
  { c: 'B', q: { text: '4 + 3 = ?', rostit: 'Patru plus trei. Câte baloane are Maria?', var: [6, 7, 8], corect: 7, bine: 'Bravo! Maria are șapte baloane.', rau: 'Patru și încă trei fac șapte.' }, s: { creta: ['4 + 3 = ?'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Și la sfârșit scriem răspunsul: Maria are șapte baloane.', s: { creta: ['4 + 3 = 7', '!R: 7 baloane'], cretaY: 265 } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar dacă în problemă cineva mănâncă sau pierde ceva?', s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Atunci rămân mai puține, deci scădem! Ascultă: pe ramură stau nouă vrăbiuțe. Zboară două. Câte vrăbiuțe au rămas?', s: { obiecte: [...rand('v', '🐦', 9, 90, 110, 56).map((o, i) => (i >= 7 ? { ...o, y: 50, lumina: true } : o)), cuvant('cz', 'rămân mai puține → scădem', 312, 210)] } },
  { c: 'B', q: { text: '9 − 2 = ?', rostit: 'Nouă minus doi. Câte vrăbiuțe au rămas?', var: [6, 7, 11], corect: 7, bine: 'Corect! Au rămas șapte vrăbiuțe.', rau: 'Din nouă vrăbiuțe zboară două: rămân șapte.' }, s: { creta: ['9 − 2 = ?'], cretaY: 290 } },
  { c: 'B', q: { text: 'Adunăm sau scădem?', rostit: 'Andrei are douăzeci și cinci de mașinuțe. Primește de ziua lui încă trei. Adunăm sau scădem?', var: ['adunăm', 'scădem'], corect: 'adunăm', bine: 'Da! Are mai multe, deci adunăm: douăzeci și cinci plus trei egal douăzeci și opt.', rau: 'Andrei primește mașinuțe, deci are mai multe: adunăm.' }, s: { obiecte: [{ k: 'm', e: '🚗', x: 200, y: 110, m: 90 }, { k: 'mn', w: '25', box: true, m: 40, x: 200, y: 230 }, { k: 'n', e: '🎁', x: 424, y: 110, m: 90 }, { k: 'nn', w: '+ 3', box: true, bg: '#bbf7d0', m: 40, x: 424, y: 230 }], creta: [] } },
  { c: 'B', q: { text: 'Adunăm sau scădem?', rostit: 'În coș sunt patruzeci de mere. Mama folosește zece pentru plăcinte. Adunăm sau scădem?', var: ['adunăm', 'scădem'], corect: 'scădem', bine: 'Perfect! Rămân mai puține mere, deci scădem: patruzeci minus zece egal treizeci.', rau: 'Mama ia mere din coș, deci rămân mai puține: scădem.' }, s: { obiecte: [{ k: 'p', e: '🧺', x: 200, y: 110, m: 90 }, { k: 'pn', w: '40 🍎', box: true, m: 40, x: 200, y: 230 }, { k: 'pl', e: '🥧', x: 424, y: 110, m: 90 }, { k: 'ln', w: '− 10 🍎', box: true, bg: '#fecaca', m: 40, x: 424, y: 230 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte pașii unui bun detectiv al problemelor.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Pașii unei probleme', randuri: ['Citim și aflăm ce știm.', 'Sunt mai multe la sfârșit: adunăm. Rămân mai puține: scădem.', 'Calculăm și scriem răspunsul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La sfârșit sunt mai multe? Adunăm. Rămân mai puține? Scădem.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ai 3 🍬, mai primești 2. Câte ai?', 'Ai trei bomboane și mai primești două. Câte ai?', 5, [1, 6]),
    e('Sunt 6 🐟, pleacă 1. Câți rămân?', 'Sunt șase pești, pleacă unul. Câți rămân?', 5, [7, 4]),
    e('Pe raft sunt 30 📚, se aduc 20. Câte sunt?', 'Pe raft sunt treizeci de cărți și se mai aduc douăzeci. Câte cărți sunt?', 50, [10, 40]),
    e('În autobuz sunt 48 🧍, coboară 6. Câți rămân?', 'În autobuz sunt patruzeci și opt de călători și coboară șase. Câți rămân?', 42, [54, 44]),
    e('Pierzi 2 din 8 🧦. Adunăm sau scădem?', 'Ai opt șosete și pierzi două. Adunăm sau scădem?', 'scădem', ['adunăm']),
    e('Sunt 62 🐥, mai vin 5. Câți sunt?', 'În curte sunt șaizeci și doi de pui și mai vin cinci. Câți pui sunt?', 67, [57, 66]),
  ];
}
