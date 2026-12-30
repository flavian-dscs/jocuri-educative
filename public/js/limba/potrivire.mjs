// 🌐 Potrivirea unui text de pe ecran cu dicționarul limbii (fără DOM: o folosesc și testele).
// Dicționarul: { "text românesc": "traducere" }. Cheile cu {0}, {1}… sunt tipare: „{0} elevi” → „{0} students”
// se potrivește cu „12 elevi”, iar bucățile prinse ({0} = „12”) se pun la locul lor în traducere (și se traduc și ele,
// dacă sunt la rândul lor un text din dicționar, de pildă „Director”).
// Ca să fie rapid pe o pagină cu mii de texte: tiparele sunt puse după cel mai lung cuvânt fix al lor, iar un text se
// încearcă doar cu tiparele care au un cuvânt din el. Rezultatele se țin minte.

const CUVANT = /\p{L}{3,}/gu;

/** Pregătește dicționarul pentru căutare. */
export function compileaza(dict) {
  const exact = new Map();
  const index = new Map(); // cuvânt → [tipar]
  let tipare = 0;
  for (const [ro, tr] of Object.entries(dict || {})) {
    if (typeof tr !== 'string' || !tr || ro.startsWith('_')) continue;
    if (!/\{\d+\}/.test(ro)) {
      exact.set(ro, tr);
      continue;
    }
    const parti = ro.split(/\{(\d+)\}/);
    // părțile fixe sunt pe pozițiile pare, numerele locurilor pe cele impare
    const fix = parti.filter((_, i) => i % 2 === 0);
    const cuvinte = fix.join(' ').match(CUVANT);
    if (!cuvinte) continue; // „{0} · {1}”: nimic de tradus
    const ancora = cuvinte.reduce((a, b) => (b.length > a.length ? b : a));
    const ordine = parti.filter((_, i) => i % 2 === 1).map(Number);
    let sursa = '^';
    for (let i = 0; i < parti.length; i++) sursa += i % 2 ? '([\\s\\S]+?)' : parti[i].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    // un tipar cu puțin text fix („{0} din {1}”) prinde doar bucăți scurte (numere, un cuvânt), nu propoziții întregi
    const slab = (fix.join('').match(/\p{L}/gu) || []).length < 8;
    const t = { re: new RegExp(`${sursa}$`, 'u'), ordine, tr, slab, fix: fix.join('').length };
    const l = index.get(ancora);
    if (l) l.push(t);
    else index.set(ancora, [t]);
    tipare++;
  }
  // întâi tiparele cu mai mult text fix (mai precise)
  for (const l of index.values()) l.sort((a, b) => b.fix - a.fix);
  return { exact, index, tipare, memorie: new Map() };
}

const MARGINI = /^([^\p{L}\p{N}]*)([\s\S]*?)([^\p{L}\p{N}]*)$/u;

/** Traducerea unui text (cu spațiile de la capete păstrate) sau null dacă nu e în dicționar. */
export function traduce(C, text) {
  if (!C || typeof text !== 'string') return null;
  const m = C.memorie.get(text);
  if (m !== undefined) return m;
  let r = null;
  const inceput = text.match(/^\s*/)[0];
  const sfarsit = text.slice(inceput.length).match(/\s*$/)[0];
  const miez = text.slice(inceput.length, text.length - sfarsit.length);
  if (miez && /\p{L}/u.test(miez)) {
    const strans = miez.replace(/\s+/g, ' ');
    let t = cauta(C, strans);
    if (t == null) {
      // „⚙️ Setări” când dicționarul are doar „Setări”; „Salvează:” când are „Salvează”
      const [, pre, mijloc, post] = strans.match(MARGINI);
      if ((pre || post) && mijloc && mijloc !== strans) {
        const x = cauta(C, mijloc);
        if (x != null) t = pre + x + post;
      }
    }
    if (t != null) r = inceput + t + sfarsit;
  }
  if (C.memorie.size > 20000) C.memorie.clear();
  C.memorie.set(text, r);
  return r;
}

function cauta(C, s) {
  const e = C.exact.get(s);
  if (e !== undefined) return e;
  if (!C.index.size) return null;
  const vazute = new Set();
  for (const cuv of s.match(CUVANT) || []) {
    if (vazute.has(cuv)) continue;
    vazute.add(cuv);
    const l = C.index.get(cuv);
    if (!l) continue;
    for (const t of l) {
      const m = t.re.exec(s);
      if (!m || (t.slab && m.slice(1).some((v) => /\S\s+\S/.test(v) && /\p{L}/u.test(v)))) continue;
      const valori = {};
      t.ordine.forEach((nr, i) => {
        const v = m[i + 1];
        valori[nr] = C.exact.get(v.trim()) != null ? v.replace(v.trim(), C.exact.get(v.trim())) : v;
      });
      return t.tr.replace(/\{(\d+)\}/g, (x, nr) => (nr in valori ? valori[nr] : x));
    }
  }
  return null;
}

/** Locurile {n} dintr-un text, ca listă sortată (pentru verificarea traducerilor). */
export const locuri = (s) => [...String(s).matchAll(/\{(\d+)\}/g)].map((m) => m[1]).sort();
