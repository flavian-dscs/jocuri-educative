'use strict';
// Atelierul de pictură de acasă: pictura se salvează în galeria copilului, iar bănuții depind de cât de
// frumos a pictat, cu plafon pe zi. Copilul își poate șterge doar picturile de acasă.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createApp, ensureSuperadmin } = require('../server/index');
const F = require('../server/familie');

// o imagine JPEG minusculă (1×1), ca pictură
const IMG = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AKp//2Q==';

test('atelierul de pictură de acasă', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const p = async (method, url, body) => {
    const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json() };
  };
  try {
    assert.equal((await p('POST', '/inscriere', { name: 'Ioana', email: 'pictor@ex.ro', password: 'parola123', acord: true })).status, 201);
    const id = (await p('POST', '/copii', { first_name: 'Mara', grade: 1, gender: 'F' })).body.copil.id;
    const salveaza = (o) => p('POST', `/copii/${id}/desene`, { imagine: IMG, desen: 'e1f431', titlu: 'Pisicuța', mod: 'cuminte', zone_total: 10, sec: 60, ...o });

    // tot desenul pictat: 3 bănuți; pictat liber, fără să iasă din contur: 5
    let r = await salveaza({ zone_pictate: 10 });
    assert.equal(r.status, 201);
    assert.equal(r.body.bani, 3);
    r = await salveaza({ zone_pictate: 10, mod: 'liber', iesit: 0.05 });
    assert.equal(r.body.bani, 5);
    // liber, dar a ieșit mult din contur: fără bonus
    r = await salveaza({ zone_pictate: 10, mod: 'liber', iesit: 0.5 });
    assert.equal(r.body.bani, 3);
    // puțin pictat sau prea repede: mai puțini bănuți / deloc
    assert.equal((await salveaza({ zone_pictate: 4 })).body.bani, 1);
    assert.equal((await salveaza({ zone_pictate: 10, sec: 5 })).body.bani, 0);
    // plafonul zilei
    let total = 3 + 5 + 3 + 1;
    for (let i = 0; i < 5; i++) total += (await salveaza({ zone_pictate: 10 })).body.bani;
    assert.equal(total, F.ATELIER.max_zi);
    r = await salveaza({ zone_pictate: 10 });
    assert.equal(r.body.bani, 0);
    assert.equal(r.body.plafon, true);
    assert.equal(r.body.coins, F.ATELIER.max_zi);

    // la fel ca modelul (culorile sugerate, fără fundal pictat): încă un bănuț; cu culorile lui: bănuții obișnuiți
    const id2 = (await p('POST', '/copii', { first_name: 'Ilie', grade: 1, gender: 'M' })).body.copil.id;
    const salveaza2 = (o) => p('POST', `/copii/${id2}/desene`, { imagine: IMG, desen: 'e1f34e', titlu: 'Mărul', mod: 'cuminte', zone_total: 10, zone_pictate: 10, sec: 60, ...o });
    r = await salveaza2({ ca_modelul: 0.85, iesit: 0.05 });
    assert.deepEqual([r.body.bani, r.body.model], [4, true]);
    r = await salveaza2({ ca_modelul: 0.3 });
    assert.deepEqual([r.body.bani, r.body.model], [3, false]);
    r = await salveaza2({ ca_modelul: 0.9, iesit: 0.6 }); // a pictat și fundalul
    assert.deepEqual([r.body.bani, r.body.model], [3, false]);
    r = await salveaza2({ ca_modelul: 1, mod: 'intrebari' }); // la întrebări se pictează singur, cu modelul
    assert.deepEqual([r.body.bani, r.body.model], [4, false]);

    // galeria: picturile de acasă, cu imaginea; ștergerea
    const g = (await p('GET', `/copii/${id}/desene`)).body.desene;
    assert.ok(g.length >= 10);
    assert.ok(g.every((x) => x.acasa));
    const img = await fetch(`${root}/api/familie/copii/${id}/desene/${g[0].id}/imagine`, { headers: { cookie } });
    assert.equal(img.headers.get('content-type'), 'image/jpeg');
    assert.equal((await p('DELETE', `/copii/${id}/desene/${g[0].id}`)).status, 200);
    assert.equal((await p('GET', `/copii/${id}/desene`)).body.desene.length, g.length - 1);
  } finally {
    server.close();
  }
});

test('planșele: catalogul și categoriile sunt valide', () => {
  const D = path.join(__dirname, '../public/games/shared/planse');
  const idx = JSON.parse(fs.readFileSync(path.join(D, 'index.json'), 'utf8'));
  let n = 0;
  for (const c of idx.categorii) {
    const lista = JSON.parse(fs.readFileSync(path.join(D, c.id + '.json'), 'utf8'));
    assert.equal(lista.length, c.planse.length, c.id);
    for (const d of lista) {
      const zone = d.piese.filter((x) => !x[3]);
      assert.ok(zone.length >= 2 && zone.length <= 30, `${d.id}: ${zone.length} zone`);
      for (const [, cale, culoare] of d.piese) {
        assert.match(cale, /^M/);
        assert.match(culoare, /^#[0-9a-f]{6}$/);
      }
    }
    n += lista.length;
  }
  assert.ok(n >= 500, `sute de planșe (${n})`);
  assert.match(idx.credit, /CC-BY 4\.0/);
});
