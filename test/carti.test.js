'use strict';
// Biblioteca de cărți: fiecare carte are titlu unic, pagini și întrebări corecte.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const dir = path.join(__dirname, '..', 'public', 'js', 'carti');
const fisiere = fs.readdirSync(dir).filter((f) => /^c\d-(usor|normal|greu)\.js$/.test(f));

async function incarca(f) {
  const src = fs.readFileSync(path.join(dir, f), 'utf8');
  return (await import(`data:text/javascript;base64,${Buffer.from(src).toString('base64')}`)).default;
}

test('cărțile au structura corectă și titluri unice', async () => {
  const titluri = new Set();
  const iduri = new Set();
  let total = 0;
  for (const f of fisiere) {
    const carti = await incarca(f);
    for (const c of carti) {
      total++;
      assert.ok(c.id && !iduri.has(c.id), `id dublat: ${c.id}`);
      iduri.add(c.id);
      assert.ok(c.t && !titluri.has(c.t.toLowerCase()), `titlu dublat: ${c.t}`);
      titluri.add(c.t.toLowerCase());
      assert.ok(c.i, `${c.id}: fără icon`);
      assert.ok(c.p.length >= 3, `${c.id}: prea puține pagini`);
      for (const [scena, text] of c.p) assert.ok(scena && text && text.length > 5, `${c.id}: pagină goală`);
      assert.ok(c.q.length >= 3, `${c.id}: prea puține întrebări`);
      for (const [intr, corect, gresite, pag] of c.q) {
        const g = gresite.split('|');
        assert.strictEqual(g.length, 3, `${c.id}: „${intr}” trebuie să aibă 3 variante greșite`);
        assert.ok(!g.includes(corect), `${c.id}: „${intr}” are răspunsul corect printre cele greșite`);
        assert.strictEqual(new Set(g).size, 3, `${c.id}: „${intr}” are variante repetate`);
        assert.ok(pag >= 1 && pag <= c.p.length, `${c.id}: „${intr}” trimite la o pagină care nu există`);
      }
    }
  }
  assert.ok(total >= fisiere.length * 30, `prea puține cărți: ${total}`);
});
