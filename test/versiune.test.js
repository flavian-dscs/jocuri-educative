// Eticheta versiunii (public/js/versiune.js) trebuie să aibă același număr ca CACHE din sw.js.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('versiunea din colț e cea din sw.js', () => {
  const pub = path.join(__dirname, '..', 'public');
  const sw = Number(fs.readFileSync(path.join(pub, 'sw.js'), 'utf8').match(/const CACHE = 'jocuri-v(\d+)'/)[1]);
  const v = Number(fs.readFileSync(path.join(pub, 'js', 'versiune.js'), 'utf8').match(/export const VERSIUNE = (\d+);/)[1]);
  assert.equal(v, sw, 'la fiecare publicare: crește CACHE în sw.js și VERSIUNE în js/versiune.js');
});

test('eticheta versiunii nu stă sub butonul de sezon (iPhone cu bara de jos)', () => {
  const pub = path.join(__dirname, '..', 'public');
  const v = fs.readFileSync(path.join(pub, 'js', 'versiune.js'), 'utf8').match(/\.versiune-app\{[^}]*\}/)[0];
  const s = fs.readFileSync(path.join(pub, 'js', 'sezon.js'), 'utf8').match(/\.sezon-buton\{[^}]*\}/)[0];
  // eticheta: jos, la marginea zonei sigure, 12px înălțime; butonul: deasupra ei, tot de la marginea zonei sigure
  assert.match(v, /bottom:max\(1px,env\(safe-area-inset-bottom\)\)/);
  assert.match(v, /font:600 10px\/12px/);
  const sus = Number(s.match(/bottom:calc\((\d+)px \+ env\(safe-area-inset-bottom\)\)/)?.[1]);
  assert.ok(sus >= 1 + 12 + 4, `butonul de sezon trebuie să stea peste etichetă: ${s}`);
});
