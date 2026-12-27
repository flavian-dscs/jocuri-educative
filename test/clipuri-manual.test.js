// ▶️ Clipurile manualului (public/manual/clipuri/, făcute cu scripts/clipuri-manual.mjs): fiecare intrare din index.json
// are fișierul ei, articolul ei și o mărime mică. Un clip vechi (pașii articolului s-au schimbat) NU pică testul:
// îl arată `node scripts/clipuri-manual.mjs verifica` și îl reface `… schimbate`.
process.env.DB_FILE = ':memory:';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const manual = require('../server/manual');

const DOSAR = path.join(__dirname, '..', 'public', 'manual', 'clipuri');
const MAX_CLIP = 2.5 * 1024 * 1024; // un clip
const MAX_TOTAL = 40 * 1024 * 1024; // toate clipurile din repo (istoria git e deja mare: nu mai mult de atât)

test('fiecare clip are fișierul și articolul lui, iar fișierele sunt mici', () => {
  const idx = JSON.parse(fs.readFileSync(path.join(DOSAR, 'index.json'), 'utf8'));
  const articole = new Map(manual.PRODUSE.flatMap((p) => manual.articole(p)).map((a) => [a.id, a])); // clipuri în toate cele trei manuale
  const intrari = Object.entries(idx.clipuri || {});
  assert.ok(intrari.length >= 1, 'index.json fără clipuri');
  let total = 0;
  for (const [id, c] of intrari) {
    const a = articole.get(id);
    assert.ok(a, `clipul ${id}: articolul nu (mai) există în manual`);
    assert.ok(a.pasi.length, `clipul ${id}: articolul nu are pași`);
    assert.match(c.fisier, /^[a-z0-9-]+\.webm$/, `clipul ${id}: nume de fișier ciudat`);
    const f = path.join(DOSAR, c.fisier);
    assert.ok(fs.existsSync(f), `clipul ${id}: lipsește ${c.fisier}`);
    const m = fs.statSync(f).size;
    assert.ok(m > 1000 && m <= MAX_CLIP, `clipul ${id}: ${(m / 1048576).toFixed(2)} MB`);
    total += m;
    assert.equal(typeof c.hash, 'string');
    assert.equal(typeof c.voce, 'string', `clipul ${id}: câmpul „voce” (gol până la înregistrare)`);
    assert.ok(Array.isArray(c.pasi) && c.pasi.length, `clipul ${id}: fără pași`);
    for (let i = 1; i < c.pasi.length; i++) assert.ok(c.pasi[i].t >= c.pasi[i - 1].t, `clipul ${id}: pașii nu sunt în ordine`);
  }
  // fișiere webm fără intrare în index.json nu stau degeaba în repo
  for (const f of fs.readdirSync(DOSAR).filter((x) => x.endsWith('.webm'))) assert.ok(intrari.some(([, c]) => c.fisier === f), `${f} nu e în index.json`);
  assert.ok(total <= MAX_TOTAL, `clipurile au ${(total / 1048576).toFixed(1)} MB`);
});

test('clipurile nu intră în pregătirea pentru fără internet și nici în cache-ul de la instalare; /manual rămâne pagina aplicației', async () => {
  const sw = fs.readFileSync(path.join(__dirname, '..', 'public', 'sw.js'), 'utf8');
  assert.ok(!/clipuri|\.webm'/.test(sw.match(/const ESENTIALE = \[([^\]]*)\]/)[1]));
  const { createApp } = require('../server/index');
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  try {
    const { fisiere } = await (await fetch(`${root}/api/offline/fisiere`)).json();
    assert.ok(fisiere.includes('/js/views/clip-manual.js'));
    assert.ok(!fisiere.some((f) => f.startsWith('/manual/')), 'clipurile nu se descarcă dinainte');
    const r = await fetch(`${root}/manual`, { redirect: 'manual' });
    assert.equal(r.status, 200, '/manual nu se trimite spre /manual/');
    assert.match(await r.text(), /<script type="module" src="\/js\/app.js">/);
    const idx = await fetch(`${root}/manual/clipuri/index.json`);
    assert.equal(idx.status, 200);
  } finally {
    server.close();
  }
});
