'use strict';
// 🖨️ Harta anului tipărită pe A3 (grădinița, „🗓️ Anul grupei”): public/js/centru/harta-a3.mjs.
// - 36 de opriri pe un drum șerpuit (9 pe rând, rândurile impare de la dreapta), una pentru fiecare săptămână din plan;
// - drumul leagă opririle vecine, aprins doar între două săptămâni terminate; totul încape pe hartă;
// - pagina are A3 pe lat (@page a3), butonul e în „🗓️ Anul grupei” și pe harta de pe proiector, manualul îl descrie.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const PUBLIC = path.join(__dirname, '..', 'public');
const M = () => import(path.join(PUBLIC, 'js', 'centru', 'harta-a3.mjs'));

const plan = () => {
  const I = require('../server/idei-gradinita');
  const P = require('../server/plan-gradinita');
  const ord = P.ordinePropusa();
  ord[20] = null; // o săptămână liberă (Școala altfel)
  const dupa = new Map(I.SAPTAMANI.map((s) => [s.id, s]));
  return {
    curenta: 5,
    teme: { 'cine-sunt': 'Cine sunt/suntem?', 'pe-pamant': 'Cu ce și cum exprimăm ceea ce simțim?' },
    sloturi: ord.map((id, i) => ({ slot: i + 1, facut: i < 4, saptamana: id ? { id, emoji: dupa.get(id).emoji, titlu: dupa.get(id).titlu, tema: dupa.get(id).tema, tema_text: 'tema' } : null })),
  };
};

test('🖨️ harta pe A3: 36 de opriri pe drumul șerpuit, săptămânile libere și cele făcute', async () => {
  const H = await M();
  const r = plan();
  const o = H.opririA3(r);
  assert.equal(o.length, 36);
  assert.deepEqual(o.slice(0, 3).map((x) => [x.rand, x.col]), [[0, 0], [0, 1], [0, 2]]);
  assert.deepEqual([o[8], o[9], o[17], o[18], o[35]].map((x) => [x.rand, x.col]), [[0, 8], [1, 8], [1, 0], [2, 0], [3, 0]], 'rândul 2 merge spre stânga');
  assert.equal(new Set(o.map((x) => `${x.rand},${x.col}`)).size, 36, 'fiecare oprire are locul ei');
  assert.ok(o[20].gol && o[20].emoji === '🌿' && !o[20].facut);
  assert.deepEqual(o.filter((x) => x.facut).map((x) => x.slot), [1, 2, 3, 4]);
  assert.deepEqual(o.filter((x) => x.curenta).map((x) => x.slot), [5]);
  assert.ok(o.every((x) => x.titlu && x.emoji));
  // drumul: 35 de linii între opriri vecine (fără salturi peste hartă), aprinse între săptămânile făcute
  const d = H.drumA3(o);
  assert.equal(d.length, 35);
  assert.deepEqual(d.map((l, i) => (l.aprins ? i + 1 : null)).filter(Boolean), [1, 2, 3]);
  const latH = H.A3.lat - 16;
  for (const l of d) {
    assert.ok(Math.abs(l.x1 - l.x2) < latH / 8 || Math.abs(l.y1 - l.y2) < 0.01, 'doar spre vecinul de pe rând sau în jos');
    for (const v of [l.x1, l.x2]) assert.ok(v > 0 && v < latH);
    for (const v of [l.y1, l.y2]) assert.ok(v > 0 && v < H.A3.inalt);
  }
});

test('🖨️ harta pe A3: pagina A3 pe lat, butoanele, încărcată la nevoie, manualul', () => {
  const css = fs.readFileSync(path.join(PUBLIC, 'css', 'centru.css'), 'utf8');
  assert.match(css, /@page a3 \{ size: A3 landscape;/);
  assert.match(css, /\.ha-a3 \{[^}]*page: a3/);
  const an = fs.readFileSync(path.join(PUBLIC, 'js', 'centru', 'an-grupa.js'), 'utf8');
  assert.match(an, /'🖨️ Harta pe A3'/);
  assert.match(an, /import\('\.\/harta-a3\.mjs'\)/);
  assert.ok(!/from '\.\/harta-a3/.test(an), 'nu e în prima încărcare');
  const cod = fs.readFileSync(path.join(PUBLIC, 'js', 'centru', 'harta-a3.mjs'), 'utf8');
  assert.ok(!/^import /m.test(cod), 'fără importuri: h vine din an-grupa.js');
  assert.ok(!/clasament|puncte:/i.test(cod.replace(/^\s*\/\/.*$/gm, '')));
  const a = require('../server/manual').articole('gradinita').find((x) => x.id === 'gradinita-harta-anului');
  assert.ok([...a.pasi, ...a.note].join('\n').includes('🖨️ Harta pe A3'));
});
