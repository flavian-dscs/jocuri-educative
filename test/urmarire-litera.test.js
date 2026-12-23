'use strict';
// ✍️ Pasul „urm” din lecțiile animate: copilul urmărește cu degetul litera de mână (public/js/urmarire-litera.js).
// Literele cerute există în cursiv.js, lauda și îndemnul au replici (pentru voci), iar playerul știe pasul.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const RAD = path.join(__dirname, '..');

test('lecția „Desenăm literele de mână”: pașii de urmărit sunt buni', async () => {
  const M = await import('../public/js/lectii-animate/cp-desenam-litere-mana.mjs');
  // cursiv.js e modul de browser (.js într-un pachet CommonJS): îl încărcăm ca modul din text (nu are importuri)
  const src = fs.readFileSync(path.join(RAD, 'public/js/cursiv.js'), 'utf8');
  const { GLIFE } = await import('data:text/javascript,' + encodeURIComponent(src));
  const { LISTA } = await import('../public/js/lectii-animate/index.mjs');
  const C = await import('../public/js/lectii-animate/comun.mjs');
  assert.ok(LISTA.includes('cp-desenam-litere-mana'), 'lecția e în listă');
  assert.equal(M.LECTIE.clasa, 0);
  const urm = M.PASI.filter((p) => p.urm);
  assert.ok(urm.length >= 8, 'cel puțin 8 litere de urmărit');
  const replici = new Set(C.replici(M).map((r) => r.text));
  for (const p of urm) {
    const litere = p.urm.litere.split(/\s+/);
    for (const l of litere) assert.ok(GLIFE[l], `litera „${l}” nu are formă de mână în cursiv.js`);
    assert.ok(p.t && p.urm.bine && p.urm.inca, 'explicația, lauda și îndemnul');
    assert.ok(replici.has(C.pronunta(C.rostire(p.urm.bine, 'M'))), 'lauda e printre replicile de înregistrat');
    assert.ok(replici.has(C.pronunta(C.rostire(p.urm.inca, 'M'))), 'îndemnul e printre replicile de înregistrat');
  }
  // literele mici și perechile mare–mică
  const toate = urm.map((p) => p.urm.litere).join(' ');
  for (const l of ['i', 'u', 'n', 'm', 'o', 'a', 'e', 'A', 'M', 'O']) assert.ok(toate.split(' ').includes(l), `lipsește ${l}`);
});

test('playerul lecțiilor știe pasul „urm” și nu blochează lecția', () => {
  const js = fs.readFileSync(path.join(RAD, 'public/js/lectie-animata.js'), 'utf8');
  assert.match(js, /if \(pas\.urm\) return urmareste\(pas, tok\);/);
  assert.match(js, /'Mai departe ➜'/, 'butonul de trecere mai departe e mereu acolo');
  assert.match(js, /incercari >= 3/, 'după 3 încercări, lecția merge mai departe');
  const u = fs.readFileSync(path.join(RAD, 'public/js/urmarire-litera.js'), 'utf8');
  assert.match(u, /offsetX/, 'punctele se iau în coordonatele tablei (merge și pe tabla rotită a telefonului)');
  const html = fs.readFileSync(path.join(RAD, 'public/lectie-animata.html'), 'utf8');
  assert.match(html, /\.urm-panza \{[^}]*touch-action: none/, 'degetul scrie, nu derulează pagina');
});
