// Transformă GIF-urile cu emoțiile personajelor în WebP animat (mult mai mici) și actualizează lista.
//
//   node scripts/emotii.mjs <dosar-cu-gif-uri>
//
// Numele fișierelor: <personaj>-<stare>.gif, de ex. kooli-salut.gif, clepsi-trist.gif.
// Stările: salut, ganditor, fericit, curios, bravo, trist, doarme (și câteva sinonime, mai jos).
// Ieșire: public/img/mascote/emotii/<personaj>-<stare>.webp (320 px, fundal transparent) + emotii.json.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const STARI = ['salut', 'ganditor', 'fericit', 'curios', 'bravo', 'trist', 'doarme'];
const SINONIME = {
  buna: 'salut', saluta: 'salut', hello: 'salut',
  gandeste: 'ganditor', ganditoare: 'ganditor',
  entuziasmat: 'fericit', bucuros: 'fericit', bucuroasa: 'fericit', fericita: 'fericit',
  intrebator: 'curios', intreaba: 'curios', curioasa: 'curios',
  incurajator: 'bravo', incurajeaza: 'bravo',
  trista: 'trist',
  dormind: 'doarme', somn: 'doarme',
};
// colegii din lecții: Dede (băieți) și Ailra (fete)
const COLEGI = { dede: 'dede', baiat: 'dede', ailra: 'ailra', fata: 'ailra' };
const fara = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const sursa = process.argv[2];
if (!sursa) {
  console.error('Folosire: node scripts/emotii.mjs <dosar-cu-gif-uri>');
  process.exit(1);
}
const RADACINA = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const MASCOTE = new Set(fs.readdirSync(path.join(RADACINA, 'public/img/mascote')).map((f) => f.match(/^([a-z]+)-192\.webp$/)?.[1]).filter(Boolean));
for (const c of Object.values(COLEGI)) MASCOTE.add(c);
const IESIRE = path.join(RADACINA, 'public/img/mascote/emotii');
fs.mkdirSync(IESIRE, { recursive: true });
const LISTA = path.join(IESIRE, 'emotii.json');
const lista = fs.existsSync(LISTA) ? JSON.parse(fs.readFileSync(LISTA, 'utf8')) : {};

let facute = 0;
for (const f of fs.readdirSync(sursa).sort()) {
  if (!/\.(gif|webp|png|mp4|mov|webm)$/i.test(f)) continue;
  const [n0, ...rest] = fara(path.parse(f).name).split(/[-_ ]+/);
  const nume = COLEGI[n0] || n0;
  const cuv = rest.join('');
  const stare = STARI.includes(cuv) ? cuv : SINONIME[cuv];
  if (!MASCOTE.has(nume) || !stare) {
    console.warn(`⚠️  ${f}: nu recunosc personajul sau starea (aștept <personaj>-<stare>, ex. kooli-salut.gif)`);
    continue;
  }
  const out = path.join(IESIRE, `${nume}-${stare}.webp`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(sursa, f),
    '-vf', 'fps=15,scale=320:320:force_original_aspect_ratio=decrease:flags=lanczos,pad=320:320:(ow-iw)/2:(oh-ih)/2:color=0x00000000,format=rgba',
    '-loop', '0', '-c:v', 'libwebp_anim', '-lossless', '0', '-q:v', '72', '-an', out]);
  lista[nume] = [...new Set([...(lista[nume] || []), stare])].sort((a, b) => STARI.indexOf(a) - STARI.indexOf(b));
  const kb = Math.round(fs.statSync(out).size / 1024);
  console.log(`✓ ${f} → ${path.relative(RADACINA, out)} (${kb} KB)`);
  facute++;
}
fs.writeFileSync(LISTA, `${JSON.stringify(lista, null, 1)}\n`);
console.log(`${facute} animații. Personaje cu emoții: ${Object.keys(lista).join(', ') || '—'}`);
