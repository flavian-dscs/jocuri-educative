#!/usr/bin/env node
/*
 * 🏛️ Muzeul meu: pune în aplicație desenele făcute (și comprimate) de ChatGPT după docs/prompt-muzeu-poze/.
 *   node scripts/muzeu-importa-poze.mjs <sala> <arhiva.zip | dosar> [alta.zip …]
 * Verifică fiecare fișier: WebP adevărat, 640×640, sub 250 KB, numele = id-ul unui exponat din sală. Pe cele bune le
 * copiază în public/img/muzeu/<sala>/ și reface lista public/img/muzeu/imagini.json; pe celelalte le arată, cu motivul.
 * Fișierele primite sunt date din afară: arhiva se despachetează într-un dosar nou, gol, și nu se rulează nimic din ea.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const RAD = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(RAD, 'public');
const [sala, ...surse] = process.argv.slice(2);
if (!sala || !surse.length) {
  console.error('Folosire: node scripts/muzeu-importa-poze.mjs <sala> <arhiva.zip | dosar> [alta.zip …]');
  process.exit(1);
}
const lista = sala === 'dinozauri'
  ? JSON.parse(fs.readFileSync(path.join(PUB, 'js/dinozauri/specii.json'), 'utf8')).specii
  : JSON.parse(fs.readFileSync(path.join(PUB, `js/muzeu/${sala}.json`), 'utf8')).exponate;
const ids = new Set(lista.map((x) => x.id));

/** Lățimea și înălțimea unui WebP (VP8, VP8L sau VP8X), sau null dacă nu e WebP. */
export function marimeWebp(b) {
  if (b.length < 30 || b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') return null;
  const tip = b.toString('ascii', 12, 16);
  if (tip === 'VP8 ') return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
  if (tip === 'VP8L') {
    const v = b.readUInt32LE(21);
    return { w: (v & 0x3fff) + 1, h: ((v >> 14) & 0x3fff) + 1 };
  }
  if (tip === 'VP8X') return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
  return null;
}

function fisiere(sursa) {
  if (fs.statSync(sursa).isDirectory()) return fs.readdirSync(sursa).map((f) => path.join(sursa, f));
  const dosar = fs.mkdtempSync(path.join(os.tmpdir(), 'muzeu-poze-'));
  execFileSync('unzip', ['-q', '-o', '-j', sursa, '-d', dosar]); // -j: fără dosarele din arhivă
  return fs.readdirSync(dosar).map((f) => path.join(dosar, f));
}

const tinta = path.join(PUB, 'img', 'muzeu', sala);
fs.mkdirSync(tinta, { recursive: true });
let bune = 0;
const probleme = [];
for (const sursa of surse) {
  for (const f of fisiere(sursa)) {
    const nume = path.basename(f);
    if (nume.startsWith('.') || fs.statSync(f).isDirectory()) continue;
    const id = nume.replace(/\.webp$/i, '').toLowerCase();
    const b = fs.readFileSync(f);
    const m = marimeWebp(b);
    if (!/\.webp$/i.test(nume)) probleme.push(`${nume}: nu e .webp`);
    else if (!ids.has(id)) probleme.push(`${nume}: nu există exponatul „${id}” în sala ${sala}`);
    else if (!m) probleme.push(`${nume}: nu e un WebP valid`);
    else if (m.w !== 640 || m.h !== 640) probleme.push(`${nume}: are ${m.w}×${m.h}, trebuie 640×640`);
    else if (b.length >= 250_000) probleme.push(`${nume}: are ${Math.round(b.length / 1024)} KB, trebuie sub 250 KB`);
    else {
      fs.writeFileSync(path.join(tinta, `${id}.webp`), b);
      bune++;
    }
  }
}
execFileSync(process.execPath, [path.join(RAD, 'scripts', 'muzeu-imagini.mjs')], { stdio: 'inherit' });
// miniaturile pentru grila sălii (160×160)
execFileSync('python3', [path.join(RAD, 'scripts', 'muzeu-miniaturi.py')], { stdio: 'inherit' });
const acum = JSON.parse(fs.readFileSync(path.join(PUB, 'img/muzeu/imagini.json'), 'utf8'))[sala] || [];
console.log(`${sala}: ${bune} poze puse; sala are acum desen la ${acum.length} din ${ids.size} exponate.`);
if (probleme.length) {
  console.log(`Nepuse (${probleme.length}):`);
  for (const p of probleme) console.log(`  - ${p}`);
}
