'use strict';
// Benzile desenate „Kooli Fulger”: fiecare volum are 10 episoade, al zecelea se termină cu „Va urma…”,
// iar fiecare panou folosește doar locuri cunoscute de cititor și are ceva de citit.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const DOSAR = path.join(__dirname, '../public/js/benzi');
const cititor = fs.readFileSync(path.join(__dirname, '../public/js/benzi-cititor.js'), 'utf8');
const bloc = cititor.slice(cititor.indexOf('export const LOCURI = {'));
const LOCURI = new Set([...bloc.slice(0, bloc.indexOf('\n};')).matchAll(/^ {2}'?([a-z0-9-]+)'?: \{/gm)].map((m) => m[1]));

function volum(f) {
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(DOSAR, f), 'utf8').replace(/export default/, 'globalThis.D ='), ctx, { filename: f });
  return ctx.D;
}
const panouri = (ep) => ep.panouri.flatMap((p) => (p.grila ? p.grila : [p]));

const fisiere = fs.readdirSync(DOSAR).filter((f) => /^v\d\.js$/.test(f));

test('există cel puțin primul volum', () => assert.ok(fisiere.includes('v1.js')));

for (const f of fisiere) {
  test(`benzi ${f}: 10 episoade, „Va urma…” la final, panouri corecte`, () => {
    const nr = f[1];
    const eps = volum(f);
    assert.strictEqual(eps.length, 10);
    eps.forEach((ep, i) => {
      assert.strictEqual(ep.id, `kf${nr}-${String(i + 1).padStart(2, '0')}`);
      assert.ok(ep.titlu && Array.isArray(ep.panouri) && ep.panouri.length, `${ep.id}: titlu și panouri`);
      for (const p of panouri(ep)) {
        assert.ok(LOCURI.has(p.loc), `${ep.id}: loc necunoscut „${p.loc}”`);
        assert.ok([p.caseta, p.text, ...(p.baloane || []).map((b) => b.t)].some((t) => t && String(t).trim()), `${ep.id}: panou fără text`);
        for (const b of p.baloane || []) assert.ok(b.a == null || (p.actori && p.actori[b.a]), `${ep.id}: balonul „${b.t}” arată spre un personaj care nu e în panou`);
      }
    });
    assert.strictEqual(eps[9].final, 'va-urma');
    const ultim = panouri(eps[9]).at(-1);
    assert.match(String(ultim.text || ultim.caseta), /Va urma/);
  });
}
