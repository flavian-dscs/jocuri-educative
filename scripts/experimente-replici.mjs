// 🧪 Scrie docs/experimente-replici.md: toate replicile lui Labo din Experimentele lui Labo (id → text), pentru înregistrat.
// Fișierele audio se pun în public/audio/labo/<id>.mp3; laboratorul le cântă dacă există (altfel, doar bula).
// Rulare: node scripts/experimente-replici.mjs  (test/experimente.test.js verifică că documentul e la zi)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ORDINE_NIVELURI, NIVELURI, LABO_COMUN, replici } from '../public/js/experimente/experimente.mjs';

const radacina = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
export async function text() {
  const r = ['# 🧪 Experimentele lui Labo: replicile de înregistrat', '',
    'Generat de `node scripts/experimente-replici.mjs` din `public/js/experimente/date/*.mjs`. Nu îl editați de mână.', '',
    'Vocea: Labo, cercetătorul (băiat). Fișierele: `public/audio/labo/<id>.mp3`. Până la înregistrare, Labo vorbește doar în bulă',
    '(la 3–6 ani citește adultul: părintele sau educatoarea). Nu se folosește vocea sintetizată a dispozitivului.', '',
    '## Replicile comune', '', '| id | text |', '|---|---|'];
  for (const [id, t] of Object.entries(LABO_COMUN)) r.push(`| ${id} | ${t.replace(/\|/g, '\\|')} |`);
  let n = Object.keys(LABO_COMUN).length;
  for (const niv of ORDINE_NIVELURI) {
    const { EXPERIMENTE } = await import(`../public/js/experimente/date/${niv}.mjs`);
    r.push('', `## ${NIVELURI[niv].nume}`);
    for (const e of EXPERIMENTE) {
      r.push('', `### ${e.icon} ${e.titlu} (\`${e.id}\`)`, '', '| id | text |', '|---|---|');
      for (const [id, t] of replici(e)) { r.push(`| ${id} | ${t.replace(/\|/g, '\\|')} |`); n++; }
    }
  }
  r.splice(7, 0, `În total: ${n} replici.`, '');
  return `${r.join('\n')}\n`;
}
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  fs.writeFileSync(path.join(radacina, 'docs', 'experimente-replici.md'), await text());
  console.log('docs/experimente-replici.md scris.');
}
