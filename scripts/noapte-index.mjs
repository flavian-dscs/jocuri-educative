// Face public/js/noapte/index.js: lista scurtă a poveștilor de noapte bună (fără pagini), pe care aplicația
// o arată pe raft; povestea întreagă se încarcă doar când e deschisă (din fișierul ei, c<clasa>-<nn>.js).
//   node scripts/noapte-index.mjs
import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const DOSAR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public/js/noapte');
const fisiere = (await readdir(DOSAR)).filter((f) => /^c\d-\d{2}\.js$/.test(f)).sort();
const lista = [];
for (const f of fisiere) {
  const ctx = {};
  vm.runInNewContext((await readFile(path.join(DOSAR, f), 'utf8')).replace(/^export default /m, 'globalThis.__D = '), ctx);
  for (const p of ctx.__D) lista.push({ id: p.id, titlu: p.titlu, icon: p.icon, minute: p.minute, fundal: p.fundal, f: f.replace(/\.js$/, '') });
}
const pe = (c) => lista.filter((p) => p.id.startsWith(`n${c}-`)).length;
await writeFile(
  path.join(DOSAR, 'index.js'),
  `// Poveștile de noapte bună, pe clase (generat de scripts/noapte-index.mjs; nu se scrie de mână).\n// id n<clasa>-NNN; f = fișierul cu paginile (public/js/noapte/<f>.js), încărcat doar la deschidere.\nexport const NOAPTE = [\n${lista.map((p) => `  ${JSON.stringify(p)},`).join('\n')}\n];\n`,
);
console.log(`${lista.length} povești (CP ${pe(0)}, I ${pe(1)}, II ${pe(2)}, III ${pe(3)}, IV ${pe(4)}) → public/js/noapte/index.js`);
