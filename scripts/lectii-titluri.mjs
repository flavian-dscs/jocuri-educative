// Lista scurtă a lecțiilor animate (id, titlu, clasa, materia, profesorul), pentru pagina de alegere: așa nu mai
// descărcăm toate cele peste 900 de lecții doar ca să le arătăm titlurile (pe tablete vechi dura zeci de secunde).
//   node scripts/lectii-titluri.mjs            → scrie public/js/lectii-animate/titluri.json
//   node scripts/lectii-titluri.mjs --verifica → eroare dacă fișierul nu e la zi
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const DOSAR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/js/lectii-animate');
const { LISTA } = await import(pathToFileURL(path.join(DOSAR, 'index.mjs')));
const lectii = [];
for (const id of LISTA) {
  const { LECTIE: l } = await import(pathToFileURL(path.join(DOSAR, `${id}.mjs`)));
  lectii.push({ id: l.id, titlu: l.titlu, clasa: l.clasa, materie: l.materie, mascota: l.mascota });
}
const text = JSON.stringify(lectii) + '\n';
const fisier = path.join(DOSAR, 'titluri.json');
if (process.argv.includes('--verifica')) {
  const acum = await readFile(fisier, 'utf8').catch(() => '');
  if (acum !== text) {
    console.error('titluri.json nu e la zi: rulează node scripts/lectii-titluri.mjs');
    process.exit(1);
  }
  console.log(`titluri.json e la zi: ${lectii.length} lecții`);
} else {
  await writeFile(fisier, text);
  console.log(`titluri.json: ${lectii.length} lecții, ${text.length} octeți`);
}
