'use strict';
// Verifică sintaxa fișierelor JavaScript din browser (o greșeală de sintaxă oprește toată pagina).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

test('fișierele JavaScript ale paginilor au sintaxa corectă', () => {
  const dosare = ['public/js', 'public/js/views', 'public/games/shared'].map((d) => path.join(__dirname, '..', d));
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sintaxa-'));
  const rele = [];
  for (const d of dosare) {
    for (const f of fs.readdirSync(d).filter((x) => /\.m?js$/.test(x))) {
      const sursa = fs.readFileSync(path.join(d, f), 'utf8');
      // modulele ES le verificăm ca .mjs, scripturile clasice ca .cjs
      const modul = /^\s*(import|export)\s/m.test(sursa);
      const copie = path.join(tmp, f.replace(/\.m?js$/, modul ? '.mjs' : '.cjs'));
      fs.writeFileSync(copie, sursa);
      const r = spawnSync(process.execPath, ['--check', copie], { encoding: 'utf8' });
      if (r.status !== 0) rele.push(`${path.relative(path.join(__dirname, '..'), path.join(d, f))}: ${r.stderr.split('\n').find((l) => /Error/.test(l)) || r.stderr}`);
    }
  }
  fs.rmSync(tmp, { recursive: true, force: true });
  assert.deepEqual(rele, []);
});
