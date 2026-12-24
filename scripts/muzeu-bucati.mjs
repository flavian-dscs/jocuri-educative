#!/usr/bin/env node
/*
 * 🏛️ Muzeul meu: împarte fiecare sală în bucăți de câte 50 de exponate, ca pagina să descarce doar ce vede copilul.
 * Sursa rămâne fișierul întreg al sălii (public/js/muzeu/<sala>.json, public/js/dinozauri/specii.json), pe care îl
 * citesc serverul și scripturile. Pentru pagină se scriu, în public/js/muzeu/bucati/:
 *   <sala>-index.json   numele, ghidul, categoriile, câte exponate și câte bucăți are sala (câțiva KB)
 *   <sala>-1.json, -2…  câte 50 de exponate întregi, în ordinea din sală
 *   node scripts/muzeu-bucati.mjs             scrie bucățile
 *   node scripts/muzeu-bucati.mjs --verifica  iese cu cod 1 dacă nu sunt la zi (după ce se schimbă o sală)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const MARIME = 50;
const RAD = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(RAD, 'public');
const DOSAR = path.join(PUB, 'js', 'muzeu', 'bucati');

function sali() {
  const rez = [];
  const dino = JSON.parse(fs.readFileSync(path.join(PUB, 'js/dinozauri/specii.json'), 'utf8'));
  rez.push({ id: 'dinozauri', antet: { id: 'dinozauri', nume: 'Lumea dinozaurilor', icon: '🦖', ghid: 'labo' }, lista: dino.specii });
  for (const f of fs.readdirSync(path.join(PUB, 'js/muzeu')).filter((x) => x.endsWith('.json')).sort()) {
    const { exponate, ...antet } = JSON.parse(fs.readFileSync(path.join(PUB, 'js/muzeu', f), 'utf8'));
    rez.push({ id: f.replace('.json', ''), antet, lista: exponate });
  }
  return rez;
}

/** Fișierele care trebuie să existe în dosarul bucăților: { nume: text }. */
export function bucati() {
  const fis = {};
  for (const { id, antet, lista } of sali()) {
    const n = Math.ceil(lista.length / MARIME);
    fis[`${id}-index.json`] = JSON.stringify({ ...antet, total: lista.length, bucati: n, din_romania: lista.some((x) => x.din_romania) }) + '\n';
    for (let k = 0; k < n; k++) fis[`${id}-${k + 1}.json`] = JSON.stringify({ exponate: lista.slice(k * MARIME, (k + 1) * MARIME) }) + '\n';
  }
  return fis;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const fis = bucati();
  const acum = fs.existsSync(DOSAR) ? fs.readdirSync(DOSAR).filter((f) => f.endsWith('.json')) : [];
  if (process.argv.includes('--verifica')) {
    const rele = Object.entries(fis).filter(([f, t]) => !fs.existsSync(path.join(DOSAR, f)) || fs.readFileSync(path.join(DOSAR, f), 'utf8') !== t).map(([f]) => f);
    const vechi = acum.filter((f) => !(f in fis));
    if (rele.length || vechi.length) {
      console.error(`Bucățile muzeului nu sunt la zi (${[...rele, ...vechi].slice(0, 5).join(', ')}…): rulează node scripts/muzeu-bucati.mjs`);
      process.exit(1);
    }
    console.log('bucățile muzeului sunt la zi');
  } else {
    fs.mkdirSync(DOSAR, { recursive: true });
    for (const f of acum) if (!(f in fis)) fs.rmSync(path.join(DOSAR, f)); // bucățile unei săli care s-a micșorat
    for (const [f, t] of Object.entries(fis)) fs.writeFileSync(path.join(DOSAR, f), t);
    const mari = Object.entries(fis).filter(([f]) => !f.includes('index')).map(([, t]) => t.length);
    console.log(`bucăți: ${Object.keys(fis).length} fișiere în public/js/muzeu/bucati (cea mai mare ${Math.round(Math.max(...mari) / 1024)} KB)`);
  }
}
