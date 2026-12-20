// Verifică o sală a muzeului: node scripts/verifica-sala.mjs public/js/muzeu/<sala>.json
// Structura: { id, nume, icon, ghid, salut, categorii: [[cheie, eticheta]], exponate: [ { id, nume, emoji, categorie,
//   din_romania?, date: [[eticheta, valoare]], fapte: [..], ghicitoare, intrebari: [{ enunt, corect, gresite: [..], explicatie, greu? }] } ] }
import fs from 'node:fs';

const f = process.argv[2];
const d = JSON.parse(fs.readFileSync(f, 'utf8'));
const err = [];
const e = (m) => err.push(m);
for (const k of ['id', 'nume', 'icon', 'ghid', 'salut']) if (typeof d[k] !== 'string' || !d[k].trim()) e(`sala: lipsește „${k}”`);
if (!Array.isArray(d.categorii) || !d.categorii.length) e('sala: lipsesc categoriile');
const cat = new Set((d.categorii || []).map((c) => c[0]));
if (!Array.isArray(d.exponate) || d.exponate.length < 10) e('sala: trebuie cel puțin 10 exponate');
const ids = new Set();
for (const x of d.exponate || []) {
  const p = `exponat ${x.id || '?'}`;
  if (!/^[a-z0-9-]+$/.test(x.id || '')) e(`${p}: id doar cu litere mici, cifre și cratimă`);
  if (ids.has(x.id)) e(`${p}: id repetat`);
  ids.add(x.id);
  for (const k of ['nume', 'emoji', 'categorie', 'ghicitoare']) if (typeof x[k] !== 'string' || !x[k].trim()) e(`${p}: lipsește „${k}”`);
  if (!cat.has(x.categorie)) e(`${p}: categoria „${x.categorie}” nu e în lista sălii`);
  if (!Array.isArray(x.date) || x.date.length < 3 || x.date.some((r) => !Array.isArray(r) || r.length !== 2 || !r[0] || !r[1])) e(`${p}: „date” = cel puțin 3 perechi [etichetă, valoare]`);
  if (!Array.isArray(x.fapte) || x.fapte.length < 4) e(`${p}: cel puțin 4 fapte`);
  for (const t of x.fapte || []) if (t.split(/\s+/).length > 30) e(`${p}: fapt prea lung (${t.slice(0, 40)}…)`);
  const cuv = (x.nume || '').toLowerCase().split(/\s+/)[0];
  const rad = cuv.slice(0, Math.max(3, cuv.length - 2)); // „lupul” → „lup”
  if (x.ghicitoare && x.ghicitoare.toLowerCase().includes(rad)) e(`${p}: ghicitoarea conține numele („${rad}”)`);
  const q = x.intrebari || [];
  if (q.length < 6) e(`${p}: cel puțin 6 întrebări`);
  if (q.filter((y) => !y.greu).length < 4) e(`${p}: cel puțin 4 întrebări ușoare (fără „greu”)`);
  for (const y of q) {
    if (!y.enunt || !y.corect || !y.explicatie) e(`${p}: întrebare incompletă (${y.enunt})`);
    if (!Array.isArray(y.gresite) || y.gresite.length < 2) e(`${p}: „${y.enunt}” are nevoie de cel puțin 2 variante greșite`);
    if ((y.gresite || []).includes(y.corect)) e(`${p}: „${y.enunt}”: răspunsul corect apare și la greșite`);
    if (new Set(y.gresite).size !== (y.gresite || []).length) e(`${p}: „${y.enunt}”: variante greșite repetate`);
  }
}
if (err.length) {
  console.log(`✗ ${f}: ${err.length} probleme`);
  for (const m of err) console.log('  - ' + m);
  process.exit(1);
}
console.log(`✓ ${f}: ${d.exponate.length} exponate, ${d.exponate.reduce((a, x) => a + x.intrebari.length, 0)} întrebări`);
