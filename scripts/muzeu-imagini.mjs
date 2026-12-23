#!/usr/bin/env node
/*
 * 🏛️ Muzeul meu: lista ilustrațiilor care există (public/img/muzeu/<sală>/<exponat>.webp), în public/img/muzeu/imagini.json.
 * Pagina (public/js/muzeu.js) cere doar imaginile din listă; exponatele fără ilustrație (de ex. cele noi, până le
 * desenăm) apar cu emoji-ul lor, fără pătrat gol și fără cereri spre fișiere care lipsesc.
 *   node scripts/muzeu-imagini.mjs             scrie lista
 *   node scripts/muzeu-imagini.mjs --verifica  iese cu cod 1 dacă lista nu e la zi
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAD = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOSAR = path.join(RAD, 'public', 'img', 'muzeu');
const FISIER = path.join(DOSAR, 'imagini.json');

const lista = {};
for (const sala of fs.readdirSync(DOSAR).sort()) {
  const d = path.join(DOSAR, sala);
  if (!fs.statSync(d).isDirectory()) continue;
  lista[sala] = fs.readdirSync(d).filter((f) => f.endsWith('.webp')).map((f) => f.slice(0, -5)).sort();
}
const text = JSON.stringify(lista) + '\n';
if (process.argv.includes('--verifica')) {
  const acum = fs.existsSync(FISIER) ? fs.readFileSync(FISIER, 'utf8') : '';
  if (acum !== text) {
    console.error('public/img/muzeu/imagini.json nu e la zi: rulează node scripts/muzeu-imagini.mjs');
    process.exit(1);
  }
  console.log('imagini.json e la zi');
} else {
  fs.writeFileSync(FISIER, text);
  console.log(`imagini.json: ${Object.values(lista).reduce((s, l) => s + l.length, 0)} ilustrații în ${Object.keys(lista).length} săli`);
}
