'use strict';
// 📊 Statisticile de utilizare din panoul platformei: secțiunile deschise în fiecare produs (cu persoanele unice, fără
// nume) și ofertele Premium văzute/apăsate de fiecare familie. Doar administratorul platformei vede raportul.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, all, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const S = require('../server/statistici');

test('statisticile: secțiuni, persoane unice, oferte Premium pe familii, raportul doar pentru administrator', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.3.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json().catch(() => null) };
    };
  };
  try {
    // funcțiile: aceeași persoană în aceeași secțiune se numără o dată la 10 minute; ce nu e în listă se refuză
    assert.equal(S.sectiune('scoala', 'clasa/:id/teme', 'u901'), true);
    assert.equal(S.sectiune('scoala', 'clasa/:id/teme', 'u901'), false, 'a doua oară în 10 minute nu se numără');
    assert.equal(S.sectiune('scoala', 'clasa/:id/teme', 'u902'), true);
    assert.equal(S.sectiune('nimic', 'x', 'u901'), false);
    assert.equal(S.sectiune('scoala', 'Rău<script>', 'u901'), false);
    assert.equal(S.sectiune('scoala', 'catalog', null), false, 'fără cont nu se numără');
    assert.ok(!all('SELECT cine FROM stat_unici').some((r) => /^u\d+$/.test(r.cine)), 'în bază nu stă id-ul contului, ci un cod');

    // profesorul: pagina se numără prin /api/stat; fără cont, nu
    const orgId = Number(run("INSERT INTO organizations (name, type) VALUES ('Școala 1', 'scoala')").lastInsertRowid);
    const uid = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES ('inv@s.ro', 'Ina', ?, 0, datetime('now'))", hashPassword('parola123')).lastInsertRowid);
    run("INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, 'profesor')", orgId, uid);
    const prof = sesiune();
    assert.equal((await prof('POST', '/api/auth/login', { email: 'inv@s.ro', password: 'parola123' })).status, 200);
    assert.equal((await prof('POST', '/api/stat', { produs: 'scoala', sectiune: 'catalog' })).body.ok, true);
    assert.equal((await prof('POST', '/api/stat', { produs: 'familie', sectiune: 'sah' })).status, 400, 'familia se numără pe server');
    const anonim = sesiune();
    assert.equal((await anonim('POST', '/api/stat', { produs: 'scoala', sectiune: 'catalog' })).body.ok, false);
    assert.equal((await prof('GET', '/api/platform/statistici')).status, 403, 'profesorul nu vede raportul');

    // familia: secțiunile se numără singure, din cererile aplicației (fără timp, notificări și alte cereri repetate)
    const p = sesiune();
    assert.equal((await p('POST', '/api/familie/inscriere', { name: 'Maria', email: 'mama@stat.ro', password: 'parola123', acord: true })).status, 201);
    const copil = (await p('POST', '/api/familie/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    await p('GET', `/api/familie/copii/${copil.id}/drum`);
    await p('GET', `/api/familie/copii/${copil.id}/muzeu`);
    await p('GET', '/api/familie/eu');
    await new Promise((r) => setTimeout(r, 50));
    const fam = all("SELECT sectiune FROM stat_sectiuni WHERE produs = 'familie'").map((r) => r.sectiune);
    assert.ok(fam.includes('drum') && fam.includes('muzeu'), fam.join(','));
    assert.ok(!fam.includes('eu'), '/eu nu e o secțiune');

    // ofertele Premium: o familie cu Premium nu se numără; fără Premium, da
    run("UPDATE parents SET premium_until = datetime('now', '+5 days') WHERE email = ?", 'mama@stat.ro');
    assert.equal((await p('POST', '/api/familie/stat/premium', { carlig: 'timp_gata' })).body.ok, false, 'are Premium');
    run('UPDATE parents SET premium_until = NULL WHERE email = ?', 'mama@stat.ro');
    assert.equal((await p('POST', '/api/familie/stat/premium', { carlig: 'timp_gata' })).body.ok, true);
    assert.equal((await p('POST', '/api/familie/stat/premium', { carlig: 'timp_gata' })).body.ok, true);
    assert.equal((await p('POST', '/api/familie/stat/premium', { carlig: 'timp_gata', ce: 'apasat' })).body.ok, true);
    assert.equal((await p('POST', '/api/familie/stat/premium', { carlig: 'card_plan' })).body.ok, true);
    assert.equal((await p('POST', '/api/familie/stat/premium', { carlig: 'altceva' })).body.ok, false, 'doar locurile din listă');
    assert.equal((await anonim('POST', '/api/familie/stat/premium', { carlig: 'timp_gata' })).status, 401);
    await p('POST', '/api/familie/plan/plata', { plan: 'luna' }); // plata nu e pornită în teste (503), dar încercarea se numără
    const pid = one('SELECT id FROM parents WHERE email = ?', 'mama@stat.ro').id;
    assert.deepEqual({ ...one("SELECT vazut, apasat FROM stat_premium WHERE parent_id = ? AND carlig = 'timp_gata'", pid) }, { vazut: 2, apasat: 1 });
    assert.equal(one("SELECT apasat FROM stat_premium WHERE parent_id = ? AND carlig = 'plata'", pid).apasat, 1);

    // raportul administratorului
    const admin = sesiune();
    assert.equal((await admin('POST', '/api/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' })).status, 200);
    const r = (await admin('GET', '/api/platform/statistici?zile=7')).body;
    assert.equal(r.zile, 7);
    const scoala = r.produse.find((x) => x.id === 'scoala');
    assert.equal(scoala.sectiuni.find((x) => x.sectiune === 'clasa/:id/teme').unici, 2);
    assert.equal(scoala.activi, 3, 'cei doi de mai sus și profesorul');
    assert.ok(r.produse.find((x) => x.id === 'familie').sectiuni.some((x) => x.sectiune === 'drum'));
    const tg = r.carlige.find((c) => c.id === 'timp_gata');
    assert.deepEqual([tg.vazut, tg.apasat, tg.familii], [2, 1, 1]);
    assert.equal(r.familii.length, 1);
    assert.equal(r.familii[0].email, 'mama@stat.ro');
    assert.equal(r.familii[0].plati, 1);
    assert.deepEqual(r.familii[0].carlige.sort(), ['card_plan', 'plata', 'timp_gata']);
    assert.ok(!JSON.stringify(r).includes('Ana'), 'fără numele copiilor');

    // curățenia: ce e mai vechi de 120 de zile pleacă
    run("INSERT INTO stat_sectiuni (zi, produs, sectiune, deschideri) VALUES ('2020-01-01', 'scoala', 'vechi', 5)");
    S.curata();
    assert.equal(one("SELECT COUNT(*) AS n FROM stat_sectiuni WHERE sectiune = 'vechi'").n, 0);
  } finally {
    server.close();
  }
});
