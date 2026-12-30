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

// ---------- înțelegerea textului: nivelul întrebărilor (L = literal, I = inferențial, C = critic) ----------
const RE_C = /^(ce crezi|ce părere|tu ce|ce ai face|cum ai proceda|ce ai fi făcut|ce ar trebui|ce ne învață|ce învățăm|ce învață|care (este|e) (învățătura|mesajul|ideea|lecția)|ce sfat|ți-ar plăcea|este corect|a procedat bine|a făcut bine|ce alt titlu|ce titlu|de ce (crezi|a scris|a ales)|ce vrea (să|autorul)|cu ce scop|care e scopul|care este scopul|la ce folosește|ce lecție|ce ai învățat|cum te-ai simți|tu cum)/i;
const RE_I = /^(de ce|din ce cauză|cum (s-a simțit|se simte|se simțea|se simțeau|s-au simțit|crezi)|ce (simte|simțea|a simțit|au simțit|simțeau)|ce înseamnă|ce putem|ce (fel de|anotimp|moment al zilei)|ce s-ar fi|ce (dovedește|arată|ne arată)|cum (a|au) (reușit|rezolvat|înțeles)|ce (a învățat|a înțeles|au învățat|au înțeles)|care (e|este|a fost) motivul|ce (fel|tip)|ce calitate|ce (trăsătură|însușire)|ce s-a schimbat|ce (a|au) descoperit)/i;
/** Nivelul unei întrebări de la cărți, după cum e formulată (cele mai multe sunt literale). */
export const nivelIntrebare = (q) => (RE_C.test(String(q).trim()) ? 'C' : RE_I.test(String(q).trim()) ? 'I' : 'L');
const FISIER_CARTE = { a: 'c0-ascultare', u: 'usor', n: 'normal', g: 'greu' };
/** Întrebările în plus (inferențiale și critice) scrise pentru o carte: [[întrebare, corect, [greșite], nivel, pagina?], …]. */
export async function intrebariInPlus(id) {
  const m = /^c(\d)([augn])\d+$/.exec(id || '');
  if (!m) return [];
  const f = m[2] === 'a' ? 'c0-ascultare' : `c${m[1]}-${FISIER_CARTE[m[2]]}`;
  try {
    return (await import(`./intelegere/${f}.js`)).default[id] || [];
  } catch {
    return [];
  }
}

/** Textul unei cărți sau povești (titlul și paginile), pentru 🕯️ sărbătorile religioase oprite de școală. */
export const textCarte = (c) => [c.titlu, ...(c.pagini || []).map((g) => g.text)];
/** Cărțile clasei, la școală: fără cele despre sărbătorile religioase, dacă școala le-a oprit (⚙️ Setările școlii). */
export async function cartiScoala(clasa) {
  const { filtreazaSarbatori } = await import('../sarbatori.js');
  return filtreazaSarbatori(await cartiClasa(clasa), textCarte);
}
