'use strict';
// 🧸 Produsele pentru grădiniță (Acasă 3–6 ani și portalul grădiniței): separate de școală.
// Școala nu încarcă nimic de la ele și nici ele de la școală; comutatoarele sunt oprite dacă nu le pornește cineva.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.ACASA_MICI;
delete process.env.GRADINITA;
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const Produse = require('../server/produse');

const PUBLIC = path.join(__dirname, '..', 'public');
const citeste = (url) => fs.readFileSync(path.join(PUBLIC, url), 'utf8');
const toate = (dir) => fs.readdirSync(path.join(PUBLIC, dir), { recursive: true }).filter((f) => /\.(m?js)$/.test(f)).map((f) => `/${dir}/${f}`.replace(/\\/g, '/'));
// toate specificațiile de import (statice și dinamice) dintr-un fișier
const importuri = (url) => [...citeste(url).replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(?:import|from)\s*\(?\s*['"`]([^'"`]+)['"`]/g)].map((m) => m[1]);

test('separarea codului: școala și familia nu cer nimic din /js/mici/, /js/gradinita/, /js/after-school/ sau /js/centru/', async () => {
  const { modulePagina } = await import('../scripts/modulepreload.mjs');
  const scoala = [...modulePagina('/js/app.js'), ...modulePagina('/js/familie.js'), ...toate('js/views'), '/js/familie.js', '/js/app.js'];
  for (const f of new Set(scoala)) {
    for (const spec of importuri(f)) assert.ok(!/(^|\/)(mici|gradinita|after-school|centru)\//.test(spec), `${f} importă ${spec}`);
  }
  const sw = citeste('/sw.js');
  const esentiale = sw.match(/const ESENTIALE = \[([^\]]*)\]/)[1];
  assert.ok(!/mici|gradinita|after-school|centru/.test(esentiale), 'service worker-ul nu pune dinainte fișierele grădiniței și ale after-school-ului');
  for (const html of ['index.html', 'familie.html']) assert.ok(!/js\/(mici|gradinita|after-school|centru)\//.test(citeste(`/${html}`)), html);
});

test('separarea codului: paginile grădiniței nu cer nimic din școală sau din aplicația claselor', async () => {
  const { modulePagina } = await import('../scripts/modulepreload.mjs');
  // 💬 asistent.js (Kooli pentru adulți, fără dependențe) e comun: portalul centrelor îl încarcă la nevoie, după pornire (J04);
  // nu are voie să intre la pornire (modulePagina) și nici în aplicația celor mici
  const INTERZISE = /(^|\/)(app\.js|familie\.js|views\/|games\/|lectii-animate\/|lectie-animata|povesti-familie|harta\.js)/;
  for (const [intrare, dir] of [['/js/mici/app.js', 'js/mici'], ['/js/gradinita/app.js', 'js/gradinita'], ['/js/after-school/app.js', 'js/after-school'], ['/js/centru/portal.js', 'js/centru']]) {
    for (const f of new Set([...modulePagina(intrare), ...toate(dir)])) {
      for (const spec of importuri(f)) if (!spec.startsWith('/api/')) assert.ok(!INTERZISE.test(spec), `${f} importă ${spec}`);
    }
    for (const f of new Set([...modulePagina(intrare), ...(dir === 'js/mici' ? toate(dir) : [])])) for (const spec of importuri(f)) assert.ok(!/(^|\/)asistent\.js/.test(spec), `${f} importă ${spec}`);
    // pornirea e mică (fără compresie): cel mult 150 KB de cod la prima încărcare
    const marime = modulePagina(intrare).reduce((n, u) => n + fs.statSync(path.join(PUBLIC, u)).size, 0);
    assert.ok(marime < 150 * 1024, `${intrare}: ${Math.round(marime / 1024)} KB la pornire`);
  }
});

test('comutatoarele, adăugarea unui copil de 3–6 ani, paginile și lista pentru tabletele școlii', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.1.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const text = await res.text();
      let json = null;
      try { json = JSON.parse(text); } catch {}
      return { status: res.status, body: json, text };
    };
  };
  try {
    // oprite implicit
    assert.equal(Produse.pornit('acasa_mici'), false);
    assert.equal(Produse.pornit('gradinita'), false);

    const p = sesiune();
    assert.equal((await p('POST', '/api/familie/inscriere', { name: 'Ana', email: 'ana.mici@ex.ro', password: 'parola123', acord: true })).status, 201);
    assert.equal((await p('GET', '/api/familie/eu')).body.mici, false);
    let r = await p('POST', '/api/familie/copii', { first_name: 'Ilinca', gender: 'F', varsta: 4 });
    assert.equal(r.status, 400, 'cât e oprit, nu se poate adăuga un copil de 4 ani');

    // pornit din platformă
    const admin = sesiune();
    assert.equal((await admin('POST', '/api/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' })).status, 200);
    r = await admin('POST', '/api/platform/produse/acasa_mici', { pornit: true });
    assert.equal(r.status, 200);
    assert.ok(r.body.produse.find((x) => x.cheie === 'acasa_mici').pornit);
    assert.equal((await admin('GET', '/api/platform/stare')).body.produse.length, 5); // + 📺 desene, 🏝️ Ținutul Meșterilor

    assert.equal((await p('GET', '/api/familie/eu')).body.mici, true);
    assert.equal((await p('POST', '/api/familie/copii', { first_name: 'Ilinca', gender: 'F', varsta: 9 })).status, 400, 'vârsta e 3–6');
    r = await p('POST', '/api/familie/copii', { first_name: 'Ilinca', gender: 'F', varsta: 4 });
    assert.equal(r.status, 201);
    assert.equal(r.body.copil.nivel, 'gradinita');
    assert.equal(r.body.copil.varsta, 4);
    const s = one('SELECT grade, nivel, varsta FROM students WHERE id = ?', r.body.copil.id);
    assert.deepEqual({ ...s }, { grade: 0, nivel: 'gradinita', varsta: 4 });
    // un copil de școală, ca până acum
    r = await p('POST', '/api/familie/copii', { first_name: 'Matei', gender: 'M', grade: 2 });
    assert.equal(r.status, 201);
    assert.equal(r.body.copil.nivel, null);

    // paginile separate
    for (const [url, semn] of [['/mici', 'js/mici/app.js'], ['/mici?copil=1', 'js/mici/app.js'], ['/gradinita', 'js/gradinita/app.js'], ['/gradinita/grupa/3', 'js/gradinita/app.js']]) {
      const pg = await p('GET', url);
      assert.equal(pg.status, 200, url);
      assert.ok(pg.text.includes(semn), url);
    }
    // tabletele școlii nu primesc nimic din produsele grădiniței
    const fis = (await p('GET', '/api/offline/fisiere')).body.fisiere;
    assert.ok(fis.length > 100);
    assert.deepEqual(fis.filter((u) => /^\/(mici|gradinita|after-school)(\.html)?$|^\/(js|css)\/(mici|gradinita|after-school|centru)[/.]/.test(u)), []);

    // portalul grădiniței: doar cu cont; o grădiniță demo se vede și cu produsul oprit
    assert.equal((await sesiune()('GET', '/api/gradinita/eu')).status, 401);
    const o = Number(run("INSERT INTO organizations (name, city, type, demo) VALUES ('Grădinița Demo', 'Test', 'gradinita', 1)").lastInsertRowid);
    const o2 = Number(run("INSERT INTO organizations (name, city, type) VALUES ('Grădinița Adevărată', 'Test', 'gradinita')").lastInsertRowid);
    const eu = (await admin('GET', '/api/gradinita/eu')).body;
    assert.equal(eu.pornit, false);
    assert.deepEqual(eu.gradinite.map((g) => g.id).sort(), [o, o2].sort());
    // grădinițele nu apar printre școlile din portalul școlii (le separă pagina), dar au tipul în /auth/me
    const ed = sesiune();
    const { hashPassword } = require('../server/auth');
    const u = Number(run("INSERT INTO users (email, name, password_hash, must_change_password) VALUES ('ed@ex.ro', 'Elena Educatoare', ?, 0)", hashPassword('parola123')).lastInsertRowid);
    run("INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, 'profesor'), (?, ?, 'profesor')", o, u, o2, u);
    assert.equal((await ed('POST', '/api/auth/login', { email: 'ed@ex.ro', password: 'parola123' })).status, 200);
    const me = (await ed('GET', '/api/auth/me')).body;
    assert.ok(me.orgs.every((x) => x.type === 'gradinita'));
    const geR = await ed('GET', '/api/gradinita/eu');
    assert.equal(geR.status, 200, geR.text);
    const ge = geR.body;
    assert.deepEqual(ge.gradinite.map((g) => [g.id, g.deschisa]).sort(), [[o, true], [o2, false]].sort());
  } finally {
    server.close();
  }
});
