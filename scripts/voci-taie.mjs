// Tăierea unui lot (propoziții despărțite de <break time="1.5s"/>) în fișiere separate, după pauze.
// Mai sigură decât „taie-tacere”: caută tăcerile cu un prag larg (-25 dB), lipește tăcerile despărțite doar de o
// respirație scurtă, apoi alege exact atâtea pauze câte despărțiri are lotul, cu o potrivire (programare dinamică)
// între durata fiecărei bucăți și lungimea textului ei. Se scriu doar bucățile care se potrivesc bine; restul lipsesc
// (se refac într-un lot nou).
//   node scripts/voci-taie.mjs <dosar> <loturi.json> <lot> <url|->
import { readFile, writeFile, unlink } from 'node:fs/promises';
import { execFileSync, spawnSync } from 'node:child_process';
import path from 'node:path';

const PAUZA = '<break time="1.5s"/>';
const simplu = (x) => String(x).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '');
const [dosar, fisLoturi, nr, url] = process.argv.slice(2);
const lot = JSON.parse(await readFile(fisLoturi, 'utf8')).find((l) => String(l.lot) === String(nr));
if (!lot) throw new Error('nu există lotul ' + nr);
const brut = path.join(dosar, `lot-${path.basename(fisLoturi, '.json')}-${nr}.mp3`);
if (url && url !== '-') {
  let r;
  for (let i = 0; i < 4; i++) { r = await fetch(url).catch(() => null); if (r?.ok) break; await new Promise((x) => setTimeout(x, 2000 * (i + 1))); }
  if (!r?.ok) throw new Error(`descărcare ${r?.status}`);
  await writeFile(brut, Buffer.from(await r.arrayBuffer()));
}
const durata = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', brut], { encoding: 'utf8' }));
const C = await import('../public/js/lectii-animate/comun.mjs');
const litere = (t) => simplu(t.replace(/\d+/g, (x) => ' ' + C.inCuvinte(Number(x)) + ' ')).length || 1;
const texte = lot.prompt.split(PAUZA).map((t) => t.trim());
const n = texte.length;
const lit = texte.map(litere);

function taceri(db) {
  const err = spawnSync('ffmpeg', ['-hide_banner', '-i', brut, '-af', `silencedetect=noise=${db}dB:d=0.1`, '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  const t = []; let s = null;
  for (const l of err.split('\n')) {
    const a = l.match(/silence_start: (-?[\d.]+)/), b = l.match(/silence_end: ([\d.]+)/);
    if (a) s = Math.max(0, Number(a[1]));
    if (b && s != null) { t.push({ de: s, pana: Number(b[1]) }); s = null; }
  }
  if (s != null) t.push({ de: s, pana: durata });
  // lipim tăcerile despărțite de mai puțin de 0,3 s (o respirație, un zgomot)
  const m = [];
  for (const x of t) { const u = m[m.length - 1]; if (u && x.de - u.pana < 0.3) u.pana = x.pana; else m.push({ ...x }); }
  return m.map((x) => ({ ...x, lung: x.pana - x.de }));
}

function incearca(db) {
  const toate = taceri(db);
  const inceput = toate[0] && toate[0].de < 0.05 ? toate[0].pana : 0;
  const sfarsit = toate.length && toate[toate.length - 1].pana > durata - 0.05 ? toate[toate.length - 1].de : durata;
  const cand = toate.filter((x) => x.de > inceput + 0.05 && x.pana < sfarsit - 0.05 && x.lung >= 0.6);
  const K = cand.length, INF = 1e9;
  const pauze = Math.min(n - 1, cand.filter((x) => x.lung >= 1).length);
  const viteza = lit.reduce((a, b) => a + b, 0) / Math.max(sfarsit - inceput - pauze * 1.5, 1);
  const capDe = (j) => (j < 0 ? inceput : cand[j].pana), capPana = (j) => (j >= K ? sfarsit : cand[j].de);
  const sar = (x) => (x.lung >= 1.2 ? 4 : x.lung * 2); // o pauză lungă în mijlocul unei propoziții e puțin probabilă
  // f[i][j+1]: cost minim cu primele i propoziții puse, ultima graniță fiind cand[j] (j = -1: începutul)
  const f = Array.from({ length: n + 1 }, () => new Array(K + 2).fill(INF)), din = Array.from({ length: n + 1 }, () => new Array(K + 2).fill(null));
  f[0][0] = 0;
  for (let i = 0; i < n; i++) for (let j = -1; j < K; j++) {
    const c0 = f[i][j + 1]; if (c0 >= INF) continue;
    for (let k = 1; k <= 5 && i + k <= n; k++) {
      const asteapta = lit.slice(i, i + k).reduce((a, b) => a + b, 0) / viteza + 0.5 * (k - 1);
      let sarite = 0;
      for (let j2 = j + 1; j2 <= K; j2++) {
        if (j2 === K && i + k !== n) break;
        const sec = capPana(j2) - capDe(j);
        if (sec > 0.15) {
          const c = c0 + Math.abs(Math.log(sec / asteapta)) + 1.5 * (k - 1) + sarite + (j2 < K ? Math.max(0, 1.2 - cand[j2].lung) * 2 : 0);
          const ii = i + k, jj = j2 + 1;
          if (c < f[ii][jj]) { f[ii][jj] = c; din[ii][jj] = [i, j + 1, k]; }
        }
        if (j2 < K) sarite += sar(cand[j2]);
        if (sarite > 12) break;
      }
    }
  }
  if (f[n][K + 1] >= INF) return null;
  const s = new Array(n).fill(null);
  for (let ii = n, jj = K + 1; ii > 0;) {
    const [i, j1, k] = din[ii][jj];
    if (k === 1) s[i] = { de: capDe(j1 - 1), pana: capPana(jj - 1), min: j1 - 1 < 0 ? 0 : (cand[j1 - 1].de + cand[j1 - 1].pana) / 2, max: jj - 1 >= K ? durata : (cand[jj - 1].de + cand[jj - 1].pana) / 2, tare: (j1 - 1 < 0 || cand[j1 - 1].lung >= 0.9) && (jj - 1 >= K || cand[jj - 1].lung >= 0.9), viteza };
    ii = i; jj = j1;
  }
  return s;
}
const bun = (b, i) => b && b.tare && (() => { const r = lit[i] / (b.pana - b.de) / b.viteza; return r > 0.5 && r < 2; })();

let seg = null;
for (const db of [-25, -30, -20, -35]) {
  const s = incearca(db);
  if (!s) continue;
  const bune = s.filter(bun).length;
  if (!seg || bune > seg.bune) seg = { s, bune };
  if (bune === n) break;
}
let scrise = 0;
for (let i = 0; i < n; i++) {
  const fis = path.join(dosar, lot.chei[i] + '.mp3');
  const b = seg?.s[i];
  if (!bun(b, i)) { await unlink(fis).catch(() => {}); continue; }
  const de = Math.max(b.min, b.de - 0.3), pana = Math.min(b.max, b.pana + 0.55);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', brut, '-ss', de.toFixed(3), '-to', pana.toFixed(3), '-ar', '44100', '-ac', '1', '-b:a', '64k', fis]);
  scrise++;
}
console.log(`${scrise === n ? '✓' : '◐'} lotul ${nr}: ${scrise}/${n} replici`);
await unlink(brut).catch(() => {}); // lotul întreg nu mai trebuie (locul pe disc)
