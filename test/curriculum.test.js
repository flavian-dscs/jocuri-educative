'use strict';
// Lista lecțiilor din programa școlară (curriculum/) și bifele din lecțiile animate.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const RAD = path.join(__dirname, '..');
const CURR = path.join(RAD, 'curriculum');
const fisiere = (d) => (fs.existsSync(path.join(CURR, d)) ? fs.readdirSync(path.join(CURR, d)).filter((f) => f.endsWith('.json')).map((f) => path.join(d, f)) : []);

test('programele: JSON valid, id-uri unice cu prefixul clasei, diacritice cu virgulă', () => {
  const vazute = new Set();
  const toate = [...fisiere('programe'), ...fisiere('optionale')];
  assert.ok(toate.length >= 30, 'programele trunchiului comun sunt în curriculum/programe');
  for (const f of toate) {
    const text = fs.readFileSync(path.join(CURR, f), 'utf8');
    assert.ok(!/[şţŞŢ]/.test(text), `${f}: ș/ț cu sedilă`);
    const p = JSON.parse(text);
    assert.ok(Number.isInteger(p.clasa) && p.clasa >= 0 && p.clasa <= 4, `${f}: clasa`);
    assert.ok(p.disciplina && p.materie && Array.isArray(p.unitati) && p.unitati.length, `${f}: câmpuri`);
    assert.ok(path.basename(f).startsWith(`${p.clasa}-${p.materie}`), `${f}: numele fișierului`);
    for (const u of p.unitati) for (const l of u.lectii) {
      assert.ok(l.id.startsWith(`${p.clasa}-${p.materie}-`), `${f}: id ${l.id}`);
      assert.ok(!vazute.has(l.id), `id dublat: ${l.id}`);
      vazute.add(l.id);
      assert.ok(l.titlu, `${l.id}: titlu`);
    }
  }
});

test('STADIU.md e la zi și lecțiile animate trimit doar la lecții din programă', () => {
  const r = spawnSync(process.execPath, [path.join(RAD, 'scripts', 'curriculum.mjs'), '--verifica'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr || r.stdout);
});
