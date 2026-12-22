'use strict';
// Banca mare de întrebări pe lecțiile din programă: fiecare fișier are cel puțin 50 de întrebări corecte
// pe fiecare nivel, iar indexul citit de jocuri e la zi.
const test = require('node:test');
const assert = require('node:assert');
const { execFileSync } = require('node:child_process');
const path = require('node:path');

const SCRIPT = path.join(__dirname, '../scripts/intrebari-lectii.mjs');
const ruleaza = (...a) => {
  try {
    return { cod: 0, text: execFileSync(process.execPath, [SCRIPT, ...a], { encoding: 'utf8' }) };
  } catch (e) {
    return { cod: e.status, text: String(e.stdout) + String(e.stderr) };
  }
};

test('băncile de întrebări pe lecții sunt corecte (≥50 pe nivel, un singur răspuns corect)', () => {
  const r = ruleaza('verifica');
  assert.strictEqual(r.cod, 0, r.text.slice(0, 2000));
});

test('indexul băncilor (public/intrebari/index.json) e la zi', () => {
  const r = ruleaza('index', '--verifica');
  assert.strictEqual(r.cod, 0, r.text);
});
