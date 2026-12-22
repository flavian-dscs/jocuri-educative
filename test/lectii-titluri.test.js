'use strict';
// Lista scurtă a lecțiilor animate (pagina de alegere) trebuie să fie la zi cu lecțiile.
const test = require('node:test');
const assert = require('node:assert');
const { execFileSync } = require('node:child_process');
const path = require('node:path');

test('titluri.json e la zi cu lecțiile animate', () => {
  const r = execFileSync(process.execPath, [path.join(__dirname, '../scripts/lectii-titluri.mjs'), '--verifica'], { encoding: 'utf8' });
  assert.match(r, /la zi/);
});
