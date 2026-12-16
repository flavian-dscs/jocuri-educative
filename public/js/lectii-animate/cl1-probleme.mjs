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
  { c: 'B', poza: 'arata', t: 'Primul pas: ce știm? Patru baloane și încă trei. Cuvântul „mai dă” ne spune că se adaugă. Deci adunăm!', s: { obiecte: [...rand('a', '🎈', 4, 90), ...rand('b', '🎈', 3, 380, 110, 56).map((o) => ({ ...o, lumina: true })), cuvant('cv', 'mai dă → adunăm', 312, 210)] } },
  { c: 'B', q: { text: '4 + 3 = ?', rostit: 'Patru plus trei. Câte baloane are Maria?', var: [6, 7, 8], corect: 7, bine: 'Bravo! Maria are șapte baloane.', rau: 'Patru și încă trei fac șapte.' }, s: { creta: ['4 + 3 = ?'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Și la sfârșit scriem răspunsul: Maria are șapte baloane.', s: { creta: ['4 + 3 = 7', '!R: 7 baloane'], cretaY: 265 } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar dacă în problemă cineva mănâncă sau pierde ceva?', s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Atunci scădem! Ascultă: pe ramură stau nouă vrăbiuțe. Zboară două. Câte vrăbiuțe au rămas?', s: { obiecte: [...rand('v', '🐦', 9, 90, 110, 56).map((o, i) => (i >= 7 ? { ...o, y: 50, lumina: true } : o)), cuvant('cz', 'zboară → scădem', 312, 210)] } },
  { c: 'B', q: { text: '9 − 2 = ?', rostit: 'Nouă minus doi. Câte vrăbiuțe au rămas?', var: [6, 7, 11], corect: 7, bine: 'Corect! Au rămas șapte vrăbiuțe.', rau: 'Din nouă vrăbiuțe zboară două: rămân șapte.' }, s: { creta: ['9 − 2 = ?'], cretaY: 290 } },
  { c: 'B', q: { text: 'Adunăm sau scădem?', rostit: 'Andrei are cinci mașinuțe. Primește de ziua lui încă trei. Adunăm sau scădem?', var: ['adunăm', 'scădem'], corect: 'adunăm', bine: 'Da! Primește mai multe, deci adunăm: cinci plus trei egal opt.', rau: 'Andrei primește mașinuțe, deci are mai multe: adunăm.' }, s: { obiecte: [...rand('m', '🚗', 5, 90), ...rand('n', '🎁', 3, 400)], creta: [] } },
  { c: 'B', q: { text: 'Adunăm sau scădem?', rostit: 'În coș sunt opt mere. Mama folosește patru pentru plăcintă. Adunăm sau scădem?', var: ['adunăm', 'scădem'], corect: 'scădem', bine: 'Perfect! Merele se împuținează, deci scădem: opt minus patru egal patru.', rau: 'Mama ia mere din coș, deci rămân mai puține: scădem.' }, s: { obiecte: [...rand('p', '🍎', 8, 120, 110, 54), { k: 'pl', e: '🥧', x: 312, y: 230, m: 80 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte pașii unui bun detectiv al problemelor.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Pașii unei probleme', randuri: ['Citim și aflăm ce știm.', 'Primește, vin, mai dă: adunăm. Pierde, zboară, mănâncă: scădem.', 'Calculăm și scriem răspunsul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Se adaugă? Adunăm. Se ia? Scădem.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ai 3 🍬, mai primești 2. Câte ai?', 'Ai trei bomboane și mai primești două. Câte ai?', 5, [1, 6]),
    e('Sunt 6 🐟, pleacă 1. Câți rămân?', 'Sunt șase pești, pleacă unul. Câți rămân?', 5, [7, 4]),
    e('Sunt 7 🌷, mai cresc 3. Câte sunt?', 'Sunt șapte lalele, mai cresc trei. Câte sunt?', 10, [4, 9]),
    e('Ai 10 🍪, mănânci 4. Câte rămân?', 'Ai zece biscuiți și mănânci patru. Câte rămân?', 6, [14, 5]),
    e('Pierzi 2 din 8 🧦. Adunăm sau scădem?', 'Ai opt șosete și pierzi două. Adunăm sau scădem?', 'scădem', ['adunăm']),
    e('5 🐥 + vin 4. Câți sunt?', 'Sunt cinci pui și mai vin patru. Câți pui sunt?', 9, [1, 8]),
  ];
}
