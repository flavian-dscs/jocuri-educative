// Indexul vocilor înregistrate ale lui Kooli: public/audio/kooli/texte/M/chei.bin.
// Lista sortată a primelor 8 cifre hexa (32 de biți) din cheia fiecărei propoziții înregistrate (numele fișierului).
// Jocurile și aplicația familiei îl citesc (public/games/shared/intrebari.js, JOCURI_VOCE) ca să aleagă, dintre
// variantele generate ale unei întrebări, una pe care Kooli o poate citi în întregime cu vocea înregistrată.
//
//   node scripts/voci-index.mjs            → scrie indexul
//   node scripts/voci-index.mjs --verifica → iese cu eroare dacă indexul nu mai corespunde fișierelor
//   node scripts/voci-index.mjs --r2 <dosar> → ține minte vocile din <dosar>/M care stau doar pe Cloudflare R2
//       (server/date/voci-r2.bin, aceleași 32 de biți); serverul le trimite acolo, iar indexul le cuprinde și pe ele
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RADACINA = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOSAR = path.join(RADACINA, 'public/audio/kooli/texte/M');
const FISIER = path.join(DOSAR, 'chei.bin');
export const FISIER_R2 = path.join(RADACINA, 'server/date/voci-r2.bin');

const citeste = (b) => new Uint32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length - (b.length % 4)));
/** cheile (32 de biți) ale fișierelor dintr-un dosar M: subdosare de 2 cifre hexa cu <20 cifre>.mp3 */
async function dinDosar(dosar, out = new Set()) {
  for (const d of await readdir(dosar, { withFileTypes: true })) {
    if (!d.isDirectory() || !/^[0-9a-f]{2}$/.test(d.name)) continue;
    for (const f of await readdir(path.join(dosar, d.name))) if (/^[0-9a-f]{20}\.mp3$/.test(f)) out.add(parseInt(f.slice(0, 8), 16));
  }
  return out;
}

export async function chei() {
  const out = await dinDosar(DOSAR);
  for (const k of citeste(await readFile(FISIER_R2).catch(() => Buffer.alloc(0)))) out.add(k);
  return Uint32Array.from([...out].sort((a, b) => a - b));
}
const octeti = (v) => Buffer.from(new Uint8Array(new Uint32Array(v).buffer)); // little-endian, ca în browser

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const r2 = process.argv.indexOf('--r2');
  if (r2 > 0) {
    const locale = await dinDosar(DOSAR);
    const doarR2 = [...(await dinDosar(path.join(path.resolve(process.argv[r2 + 1]), 'M')))].filter((k) => !locale.has(k));
    for (const k of citeste(await readFile(FISIER_R2).catch(() => Buffer.alloc(0)))) if (!locale.has(k)) doarR2.push(k);
    const v = Uint32Array.from([...new Set(doarR2)].sort((a, b) => a - b));
    await writeFile(FISIER_R2, octeti(v));
    console.log(`voci-r2.bin: ${v.length} propoziții doar pe Cloudflare R2`);
  }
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
