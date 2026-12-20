// Verifică lecțiile „Știai că?”: node scripts/verifica-stiai.mjs [clasa]
import fs from 'node:fs';
import vm from 'node:vm';
const dir = new URL('../public/games/shared/', import.meta.url);
const lectii = [];
const window = {};
window.JOCURI_LECTII = { nume: {}, adauga: (subj, grade, titlu, ls) => ls.forEach(([slug, t, it]) => lectii.push({ grade, unitate: titlu, slug, titlu: t, items: it })) };
const ctx = vm.createContext({ window });
for (const f of ['lectii-stiai.js', ...[0, 1, 2, 3, 4].map((g) => `lectii-stiai-${g}.js`)]) vm.runInContext(fs.readFileSync(new URL(f, dir), 'utf8'), ctx, { filename: f });
const doar = process.argv[2] != null ? Number(process.argv[2]) : null;
const err = [];
const slugs = new Set();
const unitati = {};
for (const l of lectii) {
  const id = `${l.grade}-stiai-${l.slug}`;
  if (slugs.has(id)) err.push(`${id}: slug duplicat`);
  slugs.add(id);
  (unitati[l.grade] ||= {})[l.unitate] = ((unitati[l.grade] ||= {})[l.unitate] || 0) + 1;
  if (doar != null && l.grade !== doar) continue;
  const S = window.STIAI.lectii[id];
  if (!/^[a-z0-9-]+$/.test(l.slug)) err.push(`${id}: slug invalid`);
  if (!S || S.fapte.length !== 5) err.push(`${id}: trebuie 5 fapte`);
  if (l.items.length !== 10) err.push(`${id}: ${l.items.length} întrebări, trebuie 10`);
  const texte = new Set((S?.fapte || []).map((f) => f[1]));
  for (const [e, t] of S?.fapte || []) {
    if (!e || !t) err.push(`${id}: fapt incomplet`);
    if (/[şţŞŢ]/.test(t)) err.push(`${id}: diacritice cu sedilă: ${t}`);
    if (t.split(/\s+/).length > 25) err.push(`${id}: fapt prea lung: ${t}`);
  }
  const intrebari = new Set();
  for (const it of l.items) {
    const [q, c, g, e, x] = it;
    if (intrebari.has(q)) err.push(`${id}: întrebare repetată: ${q}`);
    intrebari.add(q);
    const gr = String(g).split('|');
    const af = /^Adevărat sau fals\?/.test(q);
    if (af ? !(gr.length === 1 && ['Adevărat', 'Fals'].includes(c)) : gr.length !== 3) err.push(`${id}: variante greșite (3, sau Adevărat/Fals): ${q}`);
    if (gr.includes(c) || new Set(gr).size !== gr.length) err.push(`${id}: variante greșite proaste: ${q}`);
    if (!e) err.push(`${id}: lipsă emoji: ${q}`);
    if (!x) err.push(`${id}: lipsă explicație: ${q}`);
    if (/[şţŞŢ]/.test(q + c + g)) err.push(`${id}: diacritice cu sedilă: ${q}`);
  }
}
for (const [g, u] of Object.entries(unitati)) for (const [t, n] of Object.entries(u)) if (n !== 4) err.push(`clasa ${g}, „${t}”: ${n} lecții, trebuie 4`);
console.log(Object.entries(unitati).map(([g, u]) => `clasa ${g}: ${Object.keys(u).length} unități`).join('; '));
if (err.length) { console.log(err.join('\n')); process.exit(1); }
console.log('OK', lectii.length, 'lecții');
