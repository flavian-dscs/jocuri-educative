// 🆕 „Ce e nou” la fiecare versiune (cerut de Flavian, 30.12.2026): versiunea din versiune.js trebuie să aibă intrare
// în noutati-date.mjs, cu ce e nou pe produse și „deTestat” pentru administratorul platformei.
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const dir = path.join(__dirname, '..', 'public', 'js');
const importa = (f) => import('data:text/javascript;base64,' + Buffer.from(fs.readFileSync(path.join(dir, f), 'utf8')).toString('base64'));

test('versiunea curentă are „Ce e nou” pe produse și ce e de testat', async () => {
  const VERSIUNE = Number(/VERSIUNE = (\d+)/.exec(fs.readFileSync(path.join(dir, 'versiune.js'), 'utf8'))[1]);
  const { NOI } = await importa('noutati-date.mjs');
  const v = NOI[VERSIUNE];
  assert.ok(v, `lipsește „Ce e nou” pentru v${VERSIUNE} în public/js/noutati-date.mjs`);
  assert.match(v.data, /^\d{2}\.\d{2}\.\d{4}$/);
  const produse = ['scoala', 'gradinita', 'afterSchool', 'familie'];
  for (const k of Object.keys(v)) assert.ok(['data', 'deTestat', ...produse].includes(k), `cheie necunoscută: ${k}`);
  assert.ok(produse.some((k) => v[k]?.length), 'niciun produs nu are noutăți');
  assert.ok(v.deTestat?.length >= 1, 'lipsește lista „deTestat”');
  for (const k of [...produse, 'deTestat']) for (const p of v[k] || []) {
    assert.equal(typeof p, 'string');
    assert.equal((p.match(/\*\*/g) || []).length % 2, 0, `** nepereche: ${p}`);
  }
});

test('fereastra se încarcă doar la nevoie, în toate portalurile adulților', () => {
  const app = fs.readFileSync(path.join(dir, 'app.js'), 'utf8');
  const portal = fs.readFileSync(path.join(dir, 'centru', 'portal.js'), 'utf8');
  const familie = fs.readFileSync(path.join(dir, 'familie.js'), 'utf8');
  for (const [n, s] of [['app.js', app], ['portal.js', portal], ['familie.js', familie]]) {
    assert.match(s, /import\('\.\.?\/noutati-fereastra\.mjs'\)/, `${n}: fereastra trebuie încărcată cu import dinamic`);
    assert.doesNotMatch(s, /^import .*noutati-fereastra/m, `${n}: fără import static`);
  }
});
