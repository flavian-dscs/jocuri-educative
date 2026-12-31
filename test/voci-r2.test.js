'use strict';
// Vocile lui Kooli care stau doar pe Cloudflare R2 (server/date/voci-r2.bin): serverul le trimite acolo,
// pe celelalte (cele din aplicație și cele care nu există) le tratează ca înainte.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
process.env.VOCI_URL = 'https://voci.exemplu.test/';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createApp } = require('../server/index');

const BIN = path.join(__dirname, '..', 'server/date/voci-r2.bin');

test('vocile doar pe R2: redirecționare; restul: fișierul local sau 404', async () => {
  const b = fs.existsSync(BIN) ? fs.readFileSync(BIN) : Buffer.alloc(0);
  assert.equal(b.length % 4, 0, 'voci-r2.bin are câte 4 octeți pe propoziție');
  const v = new Uint32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
  for (let i = 1; i < v.length; i++) assert.ok(v[i - 1] < v[i], 'voci-r2.bin e sortat, fără dubluri');
  // nicio voce „doar pe R2” nu e și în aplicație
  const M = path.join(__dirname, '..', 'public/audio/kooli/texte/M');
  const locale = new Set();
  for (const d of fs.readdirSync(M)) if (/^[0-9a-f]{2}$/.test(d)) for (const f of fs.readdirSync(path.join(M, d))) locale.add(parseInt(f.slice(0, 8), 16));
  assert.ok(![...v].some((k) => locale.has(k)), 'o voce din voci-r2.bin e și în aplicație');

  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const base = `http://localhost:${server.address().port}`;
  try {
    if (v.length) {
      const k = v[0].toString(16).padStart(8, '0');
      const p = `/audio/kooli/texte/M/${k.slice(0, 2)}/${k}000000000000.mp3`;
      const r = await fetch(base + p, { redirect: 'manual' });
      assert.equal(r.status, 302);
      assert.equal(r.headers.get('location'), `https://voci.exemplu.test${p}`);
    }
    // o voce care nu există nicăieri: 404, fără redirecționare
    let lipsa = 1;
    while (v.includes(lipsa) || locale.has(lipsa)) lipsa++;
    const k = lipsa.toString(16).padStart(8, '0');
    const r = await fetch(`${base}/audio/kooli/texte/M/${k.slice(0, 2)}/${k}000000000000.mp3`, { redirect: 'manual' });
    assert.equal(r.status, 404);
    // o voce din aplicație vine de pe server
    const d = fs.readdirSync(M).find((x) => /^[0-9a-f]{2}$/.test(x));
    const f = fs.readdirSync(path.join(M, d)).find((x) => x.endsWith('.mp3'));
    const loc = await fetch(`${base}/audio/kooli/texte/M/${d}/${f}`, { redirect: 'manual' });
    assert.equal(loc.status, 200);
  } finally {
    server.close();
  }
});
