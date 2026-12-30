// 🎭 Teatrul lui Kooli: lista replicilor de înregistrat, pe episoade, cu vocea fiecărui personaj și cheia fișierului.
// Rulare: node scripts/teatru-replici.mjs            → Markdown (se lipește în docs/teatru.md, „Replicile de înregistrat”)
//         node scripts/teatru-replici.mjs --json     → aceeași listă, pentru scriptul care va genera vocile
// Fișierul fiecărei replici: public/audio/teatru/<personaj>/<cheie>.mp3 (+ <cheie>.json cu momentele literelor),
// apoi cheia intră în public/audio/teatru/voci.json: { "<cheie>": { "d": durata, "al": true } }.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { EPISOADE, PERSONAJE, cheieReplica } from '../public/js/teatru/catalog.mjs';

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'js', 'teatru', 'episoade');
const lista = EPISOADE.map((e) => {
  const ep = JSON.parse(fs.readFileSync(path.join(DIR, `${e.id}.json`), 'utf8'));
  const vazute = new Set();
  const replici = [];
  for (const sc of ep.scene) for (const p of sc.pasi) {
    const cine = p.cine;
    const text = p.text ?? p.canta;
    if (!cine || !text) continue;
    const cheie = cheieReplica(cine, text);
    if (vazute.has(cheie)) continue; // aceeași replică (cântecelul repetat) se înregistrează o dată
    vazute.add(cheie);
    replici.push({ cadru: sc.cadru, cine, text, cantat: !!p.canta, cheie });
  }
  return { ...e, replici };
});

if (process.argv.includes('--json')) {
  console.log(JSON.stringify(lista.map((e) => ({ id: e.id, replici: e.replici.map((r) => ({ ...r, vocId: PERSONAJE[r.cine].vocId || null })) })), null, 2));
} else {
  for (const e of lista) {
    const pe = {};
    for (const r of e.replici) pe[r.cine] = (pe[r.cine] || 0) + 1;
    console.log(`### ${e.titlu} (${e.varsta[0]}–${e.varsta[1]} ani): ${e.replici.length} replici\n`);
    console.log('| Personaj | Replici | Vocea |');
    console.log('|---|---|---|');
    for (const [p, n] of Object.entries(pe)) {
      const P = PERSONAJE[p];
      console.log(`| ${P.nume} | ${n} | ${P.voce ? `${P.voce}${P.vocId ? ` (\`${P.vocId}\`)` : ''}` : '**fără voce încă**'}${P.provizoriu ? ` ⚠️ provizoriu: ${P.provizoriu}` : ''} |`);
    }
    console.log('\n| Cadrul | Cine | Replica | Cheia |');
    console.log('|---|---|---|---|');
    for (const r of e.replici) console.log(`| ${r.cadru} | ${PERSONAJE[r.cine].nume}${r.cantat ? ' (cântat)' : ''} | ${r.text} | \`${r.cheie}\` |`);
    console.log('');
  }
}
