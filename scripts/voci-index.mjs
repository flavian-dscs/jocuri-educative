// Indexul vocilor înregistrate ale lui Kooli: public/audio/kooli/texte/M/chei.bin.
// Lista sortată a primelor 8 cifre hexa (32 de biți) din cheia fiecărei propoziții înregistrate (numele fișierului).
// Jocurile și aplicația familiei îl citesc (public/games/shared/intrebari.js, JOCURI_VOCE) ca să aleagă, dintre
// variantele generate ale unei întrebări, una pe care Kooli o poate citi în întregime cu vocea înregistrată.
//
//   node scripts/voci-index.mjs            → scrie indexul
//   node scripts/voci-index.mjs --verifica → iese cu eroare dacă indexul nu mai corespunde fișierelor
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RADACINA = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOSAR = path.join(RADACINA, 'public/audio/kooli/texte/M');
const FISIER = path.join(DOSAR, 'chei.bin');

export async function chei() {
  const out = new Set();
  for (const d of await readdir(DOSAR, { withFileTypes: true })) {
    if (!d.isDirectory()) continue;
    for (const f of await readdir(path.join(DOSAR, d.name))) if (/^[0-9a-f]{20}\.mp3$/.test(f)) out.add(parseInt(f.slice(0, 8), 16));
  }
  return Uint32Array.from([...out].sort((a, b) => a - b));
}
const octeti = (v) => Buffer.from(new Uint8Array(new Uint32Array(v).buffer)); // little-endian, ca în browser

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const v = await chei();
  if (process.argv.includes('--verifica')) {
    const vechi = await readFile(FISIER).catch(() => Buffer.alloc(0));
    if (!octeti(v).equals(vechi)) {
      console.error(`chei.bin nu e la zi (${v.length} fișiere înregistrate): rulează node scripts/voci-index.mjs`);
      process.exit(1);
    }
    console.log(`chei.bin e la zi: ${v.length} propoziții`);
  } else {
    await writeFile(FISIER, octeti(v));
    console.log(`chei.bin: ${v.length} propoziții, ${v.length * 4} octeți`);
  }
}
