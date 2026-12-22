'use strict';
// Indexul vocilor înregistrate (chei.bin) și alegerea variantei de întrebare pe care Kooli o poate citi toată.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');

const RAD = path.join(__dirname, '..');
const BIN = path.join(RAD, 'public/audio/kooli/texte/M/chei.bin');

function context() {
  const ctx = { TextEncoder, URLSearchParams, console, setTimeout, clearTimeout, location: { hash: '', search: '' }, localStorage: { getItem: () => null, setItem() {} } };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(RAD, 'public/games/shared/intrebari.js'), 'utf8'), ctx);
  const b = fs.readFileSync(BIN);
  ctx.fetch = async () => ({ ok: true, arrayBuffer: async () => b.buffer.slice(b.byteOffset, b.byteOffset + b.length) });
  return ctx;
}

test('chei.bin e la zi cu fișierele înregistrate', () => {
  execFileSync(process.execPath, [path.join(RAD, 'scripts/voci-index.mjs'), '--verifica'], { stdio: 'pipe' });
});

test('JOCURI_VOCE găsește propozițiile înregistrate (aceeași cheie ca voce-inregistrata.mjs)', async () => {
  const ctx = context();
  const V = ctx.JOCURI_VOCE;
  V.incarca.p = null;
  await V.incarca();
  assert.ok(V.gata());
  // o propoziție înregistrată: primul fișier din index
  const dosar = path.join(RAD, 'public/audio/kooli/texte/M');
  const sub = fs.readdirSync(dosar).find((d) => /^[0-9a-f]{2}$/.test(d));
  const k = fs.readdirSync(path.join(dosar, sub))[0].slice(0, 8);
  assert.ok(new Uint32Array(fs.readFileSync(BIN).buffer.slice(0)).includes(parseInt(k, 16)));
  assert.equal(V.are('ro-RO', 'O propoziție inventată care sigur nu are voce 12345.'), false);
  // alege: dintre variante, cea înregistrată
  const cheie = (t) => crypto.createHash('sha1').update(`ro|${t}`).digest('hex').slice(0, 20);
  const are = (t) => fs.existsSync(path.join(dosar, cheie(t).slice(0, 2), `${cheie(t)}.mp3`));
  const exInregistrat = ['Da', 'Nu'].every(are) ? { subject: 'romana', prompt: 'Da', choices: ['Nu'] } : null;
  ctx.Joc = { vorbit: (t) => String(t) };
  if (exInregistrat) {
    let n = 0;
    const ales = V.alege(() => (n++ === 0 ? { subject: 'romana', prompt: 'Ceva fără voce 98765?', choices: ['Nu'] } : exInregistrat), 5);
    assert.equal(ales, exInregistrat);
  }
  // fără index (sau fără vorbit) se întoarce prima variantă
  ctx.Joc = null;
  const prima = { prompt: 'x', choices: [] };
  assert.equal(V.alege(() => prima), prima);
  // rezerva: aceeași sămânță, aceeași variantă
  assert.equal(V.samanta(3)(), V.samanta(3)());
});
