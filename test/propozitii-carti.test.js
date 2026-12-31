'use strict';
// 🔢 „Ordonează propoziția” cu propoziții din cele 372 de cărți de citit (SARCINI r. 873) și amestecul săptămânii cu număr
// exact de întrebări (r. 727). Rulare: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const RAD = path.join(__dirname, '..');
const FISIER = path.join(RAD, 'public', 'games', 'shared', 'propozitii-carti.js');
const SEDILA = /[\u015E\u015F\u0162\u0163]/;

test('propozițiile din cărți: generate din cărți, clare, pe clase, fără sedilă', () => {
  const inainte = fs.readFileSync(FISIER, 'utf8');
  execFileSync(process.execPath, [path.join(RAD, 'scripts', 'propozitii-carti.mjs')], { stdio: 'pipe' });
  assert.equal(fs.readFileSync(FISIER, 'utf8'), inainte, 'fișierul e la zi (rulați node scripts/propozitii-carti.mjs)');
  const g = {};
  new Function('globalThis', 'window', inainte)(g, g);
  const P = g.JOCURI_PROPOZITII_CARTI;
  const CUV = { 0: [3, 5], 1: [3, 7], 2: [4, 9], 3: [4, 10], 4: [4, 12] };
  for (const k of ['0', '1', '2', '3', '4']) {
    assert.ok(P[k].length >= 20, `clasa ${k}: ${P[k].length}`);
    for (const s of P[k]) {
      const c = s.split(' ');
      assert.ok(c.length >= CUV[k][0] && c.length <= CUV[k][1], s);
      assert.ok(/^\p{Lu}/u.test(s) && /[.!?]$/.test(s), s);
      assert.ok(c.slice(1).every((w) => !/^\p{Lu}/u.test(w)), `doar primul cuvânt cu literă mare: ${s}`);
      assert.ok(!s.includes(',') && !/\s(și|sau|dar|iar)\s/.test(s), `o singură ordine: ${s}`);
      assert.ok(!SEDILA.test(s), s);
      assert.ok(!/crăciun|paște|biseric|înger|colind/i.test(s), s);
    }
    assert.equal(new Set(P[k]).size, P[k].length, 'fără repetări');
  }
  // formate.js le folosește, dacă sunt încărcate (altfel lista scrisă de noi)
  const F = fs.readFileSync(path.join(RAD, 'public', 'games', 'shared', 'formate.js'), 'utf8');
  assert.match(F, /JOCURI_PROPOZITII_CARTI/);
  const J = fs.readFileSync(path.join(RAD, 'public', 'games', 'shared', 'joc.js'), 'utf8');
  assert.match(J, /propozitii-carti\.js/);
});

test('amestecul săptămânii: exact câte o întrebare pe lecție (joc.js, Escape Classroom, Statuile)', () => {
  const J = fs.readFileSync(path.join(RAD, 'public', 'games', 'shared', 'joc.js'), 'utf8');
  assert.match(J, /amestec: pachet \? \{ total: pachet\.total \} : null/);
  assert.match(J, /if \(!pachet && !corect/, 'întrebările greșite nu revin în amestec');
  assert.match(J, /Gata amestecul/);
  const E = fs.readFileSync(path.join(RAD, 'public', 'games', 'escape-classroom', 'index.html'), 'utf8');
  assert.match(E, /ctx\.amestec\?\.total/);
  const S = fs.readFileSync(path.join(RAD, 'public', 'games', 'statuile', 'index.html'), 'utf8');
  assert.match(S, /ctx\.amestec\?\.total \|\| RUNDE/);
});

test('online: formatele noi doar dacă le au amândouă telefoanele, alese cu numerele meciului', () => {
  const J = fs.readFileSync(path.join(RAD, 'public', 'games', 'shared', 'joc.js'), 'utf8');
  assert.match(J, /RETEA \? formateOnline : formateAmestecate\(\)/);
  assert.match(J, /formateOnline = am && d\?\.f === true/);
  assert.match(J, /RETEA\.trimite\('sunt', \{ f: am \}\)/);
  assert.match(J, /const r = RETEA \? rngF\[uk\] : Math\.random/);
});
