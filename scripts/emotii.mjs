// Transformă GIF-urile cu emoțiile personajelor în WebP animat (mult mai mici, fără fundal) și actualizează lista.
//
//   node scripts/emotii.mjs <dosar-cu-gif-uri>
//
// Numele fișierelor: <personaj>-<stare>.gif, de ex. kooli-salut.gif, kooli-fata-trist.gif, bipo-bravo.gif.
// Kooli are două variante: băiat (kooli) și fată (kooli-fata → koolif), după vocea aleasă de copil.
// Stările: salut, ganditor, fericit, curios, bravo, trist, doarme (și câteva sinonime, mai jos).
// Ieșire: public/img/mascote/emotii/<personaj>-<stare>.webp (320 px, transparent) + emotii.json.
// Fundalul alb al GIF-urilor îl scoate scripts/emotii-fundal.py (Python 3 cu numpy, scipy, Pillow).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const STARI = ['salut', 'ganditor', 'fericit', 'curios', 'bravo', 'trist', 'doarme', 'repaus'];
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
// personajele care strălucesc: aura lor devine semi-transparentă (la ceilalți, părțile albe rămân întregi)
const CU_LUMINA = new Set(['sclipi']);
// personajele cu fundal gri, mai închis spre colțuri: umbra se compară cu fundalul din jur (altfel rămâne un văl gri)
const CU_VIGNETA = new Set(['clepsi', 'globi', 'noti', 'penso', 'semi', 'banu', 'frunzi', 'poni', 'bufi', 'scutu', 'trusi', 'iepu', 'inimi', 'bali']);
// haine albe pe fundal alb (ia lui Ursi): silueta se închide cu un disc de N px, ca mânecile să nu fie luate drept fundal
const CU_INCHIDE = { ursi: 9 };
// goluri albe închise sus (mânerul lui Trusi): devin transparente
const CU_GOLURI_SUS = new Set(['trusi']);
const CU_GOLURI = { bali: 0.7 };
// doar personajul, fără bucățile desprinse din jur (bulele lui Inimi)
const DOAR_CORP = new Set(['inimi']);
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
  let [n0, ...rest] = fara(path.parse(f).name).split(/[-_ ]+/);
  if (n0 === 'kooli' && ['fata', 'f'].includes(rest[0])) n0 = 'koolif', rest.shift();
  else if (n0 === 'kooli' && ['baiat', 'b', 'm'].includes(rest[0])) rest.shift();
  const nume = COLEGI[n0] || n0;
  const cuv = rest.join('');
  const stare = STARI.includes(cuv) ? cuv : SINONIME[cuv];
  if (!MASCOTE.has(nume) || !stare) {
    console.warn(`⚠️  ${f}: nu recunosc personajul sau starea (aștept <personaj>-<stare>, ex. kooli-salut.gif)`);
    continue;
  }
  const out = path.join(IESIRE, `${nume}-${stare}.webp`);
  // „repaus” = personajul liniștit (primul cadru, de preferat din salut): stă între animații fără să-și schimbe mărimea
  const cuRepaus = stare === 'salut' || !lista[nume]?.includes('repaus');
  const argRepaus = cuRepaus ? [`--repaus=${path.join(IESIRE, `${nume}-repaus.webp`)}`] : [];
  const lumina = [...(CU_LUMINA.has(nume) ? ['--lumina'] : []), ...(CU_VIGNETA.has(nume) ? ['--vigneta'] : []), ...(CU_INCHIDE[nume] ? [`--inchide=${CU_INCHIDE[nume]}`] : []), ...(CU_GOLURI_SUS.has(nume) ? ['--goluri-sus'] : []),
      ...(CU_GOLURI[nume] ? [`--goluri=${CU_GOLURI[nume]}`] : []), ...(DOAR_CORP.has(nume) ? ['--doar-corp'] : [])];
  execFileSync('python3', [path.join(RADACINA, 'scripts/emotii-fundal.py'), path.join(sursa, f), out, ...argRepaus, ...lumina], { stdio: 'inherit' });
  lista[nume] = [...new Set([...(lista[nume] || []), stare, ...(cuRepaus ? ['repaus'] : [])])].sort((a, b) => STARI.indexOf(a) - STARI.indexOf(b));
  const kb = Math.round(fs.statSync(out).size / 1024);
  console.log(`✓ ${f} → ${path.relative(RADACINA, out)} (${kb} KB)`);
  facute++;
}
fs.writeFileSync(LISTA, `${JSON.stringify(lista, null, 1)}\n`);
console.log(`${facute} animații. Personaje cu emoții: ${Object.keys(lista).join(', ') || '—'}`);
