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
