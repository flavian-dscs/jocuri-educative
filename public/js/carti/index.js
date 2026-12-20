// Biblioteca de cărți de citit: câte un fișier pentru fiecare clasă și dificultate, încărcat doar când e nevoie.
// Formatul scurt din fișiere: { id, t: titlu, i: icon, p: [[scena, text], …], q: [[întrebare, corect, 'greșit|greșit|greșit', pagina], …] }
import { POVESTI } from '../povesti-date.js';

export const DIFICULTATI = {
  1: { id: 1, nume: 'Ușor', culoare: 'verde' },
  2: { id: 2, nume: 'Normal', culoare: 'albastru' },
  3: { id: 3, nume: 'Greu', culoare: 'rosu' },
};
const FISIERE = {
  0: ['c0-ascultare'], // pregătitoarea: cărți de ascultat (le citește vocea)
  1: ['c1-usor', 'c1-normal', 'c1-greu'],
  2: ['c2-usor', 'c2-normal', 'c2-greu'],
  3: ['c3-usor', 'c3-normal', 'c3-greu'],
  4: ['c4-usor', 'c4-normal', 'c4-greu'],
};
// poveștile de la început, cu dificultatea lor
const VECHI = { 'ghemul-rosu': 1, 'ariciul-casa': 2, 'fulgul-curajos': 1, 'casca-lui-andrei': 2, 'vrabia-bunicii': 2, 'ceasul-grabit': 2, 'harta-din-pod': 2, 'zmeul-lui-tudor': 2 };

const cache = new Map();
/** Toate cărțile unei clase, ordonate: ușor, normal, greu. */
export async function cartiClasa(clasa) {
  if (cache.has(clasa)) return cache.get(clasa);
  const fisiere = FISIERE[clasa] || [];
  const loturi = await Promise.all(fisiere.map((f) => import(`./${f}.js`).then((m) => ({ d: f.endsWith('usor') || f.endsWith('ascultare') ? 1 : f.endsWith('normal') ? 2 : 3, carti: m.default })).catch(() => ({ d: 1, carti: [] }))));
  const noi = loturi.flatMap(({ d, carti }) =>
    carti.map((c) => ({
      id: c.id,
      titlu: c.t,
      clasa,
      icon: c.i,
      dificultate: d,
      pagini: c.p.map(([scena, text]) => ({ scena, text })),
      intrebari: c.q,
    })),
  );
  const vechi = POVESTI.filter((p) => p.clasa === clasa).map((p) => ({ ...p, dificultate: VECHI[p.id] || 2 }));
  const toate = [...vechi, ...noi].sort((a, b) => a.dificultate - b.dificultate);
  cache.set(clasa, toate);
  return toate;
}
