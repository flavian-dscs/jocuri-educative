'use strict';
// Duelul LIVE părinte–copil, fiecare pe telefonul lui, în ACELAȘI cont de familie:
// invitația (din zona părintelui sau de la copil), acceptarea, jocul deodată, rezultatul, autorizarea
// (tokenul telefonului părintelui, altă familie, alt copil), expirarea și un singur duel activ.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const DL = require('../server/duel-live');

test('duelul live părinte–copil pe două telefoane', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  // un „telefon” = un cookie; telefonul părintelui și al copilului au același cont
  const telefon = () => {
    const t = { cookie: '' };
    t.p = async (method, url, body) => {
      const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie: t.cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) t.cookie = set.split(';')[0];
      return { status: res.status, body: await res.json() };
    };
    return t;
  };
  const ceas = Date.now;
  let acum = Date.now();
  Date.now = () => acum;
  try {
    const tata = telefon();
    await tata.p('POST', '/inscriere', { email: 'tata@ex.ro', password: 'parola123', acord: true });
    const ana = (await tata.p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    const dan = (await tata.p('POST', '/copii', { first_name: 'Dan', grade: 4, gender: 'M' })).body.copil;
    assert.equal((await tata.p('PUT', '/pin', { pin: '1234' })).status, 200);
    // telefonul copilului: același cont (intră cu aceeași parolă), zona părintelui închisă
    const copil = telefon();
    assert.equal((await copil.p('POST', '/login', { email: 'tata@ex.ro', password: 'parola123' })).status, 200);
    await copil.p('POST', '/pin/inchide', {});
    // altă familie
    const alta = telefon();
    await alta.p('POST', '/inscriere', { email: 'alta@ex.ro', password: 'parola123', acord: true });
    const ion = (await alta.p('POST', '/copii', { first_name: 'Ion', grade: 2, gender: 'M' })).body.copil;

    // ---- 1. părintele provoacă din zona părintelui (doar cu PIN-ul)
    assert.equal((await copil.p('POST', '/duel-parinte', { copil: ana.id, domeniu: 'amestec' })).status, 403, 'fără PIN, copilul nu poate trimite invitația „de la părinte”');
    assert.equal((await alta.p('POST', '/duel-parinte', { copil: ana.id, domeniu: 'amestec' })).status, 404, 'copilul altei familii');
    const info = (await tata.p('GET', `/duel-parinte/copil/${ana.id}`)).body;
    assert.equal(info.clasa, 2);
    assert.ok(info.domenii.some((d) => d.id === 'amestec'));
    const inv = await tata.p('POST', '/duel-parinte', { copil: ana.id, domeniu: 'amestec' });
    assert.equal(inv.status, 201);
    assert.equal(inv.body.stare, 'invitat');
    assert.equal(inv.body.clasa, 2, 'întrebări de la clasa copilului');
    assert.ok(inv.body.token, 'telefonul părintelui primește tokenul duelului');
    assert.equal(inv.body.cu.first_name, 'Ana');
    const { id, token } = inv.body;
    assert.notEqual(one('SELECT token FROM dueluri_parinte WHERE id = ?', id).token, token, 'în baza de date stă doar amprenta tokenului');

    // un singur duel activ în familie
    assert.equal((await tata.p('POST', '/duel-parinte', { copil: dan.id, domeniu: 'amestec' })).status, 409);
    assert.equal((await copil.p('POST', `/copii/${dan.id}/duel-parinte`, { domeniu: 'amestec', cine: 'Mama' })).status, 409);

    // invitația apare pe telefonul unde e aleasă Ana (oriunde în aplicație), nu la Dan, nu în altă familie
    const laAna = (await copil.p('GET', `/duel-parinte?copil=${ana.id}`)).body;
    assert.equal(laAna.pentru_copil.length, 1);
    assert.equal(laAna.pentru_copil[0].cu.first_name, 'Mama/Tata');
    assert.equal(laAna.pentru_parinte.length, 0);
    assert.equal((await copil.p('GET', `/duel-parinte?copil=${dan.id}`)).body.pentru_copil.length, 0);
    assert.equal((await alta.p('GET', `/duel-parinte?copil=${ana.id}`)).body.pentru_copil.length, 0, 'altă familie nu vede nimic');
    assert.equal((await alta.p('GET', `/copii/${ana.id}/duel-parinte/${id}`)).status, 404);
    assert.equal((await alta.p('GET', `/copii/${ion.id}/duel-parinte/${id}`)).status, 404, 'altă familie nu vede duelul nici prin copilul ei');
    assert.equal((await alta.p('GET', `/duel-parinte/${id}?t=${token}`)).status, 404, 'nici cu tokenul');

    // doar Ana poate răspunde; fără token, telefonul copilului nu poate juca drept părinte
    assert.equal((await copil.p('POST', `/copii/${dan.id}/duel-parinte/${id}/accept`)).status, 404, 'alt copil nu poate accepta');
    assert.equal((await copil.p('GET', `/duel-parinte/${id}`)).status, 403, 'fără tokenul duelului nu ești „părintele”');
    assert.equal((await copil.p('GET', `/duel-parinte/${id}?t=gresit`)).status, 403);
    assert.equal((await tata.p('POST', `/duel-parinte/${id}/accept`)).status, 403, 'părintele nu-și acceptă propria invitație');

    const acc = (await copil.p('POST', `/copii/${ana.id}/duel-parinte/${id}/accept`)).body;
    assert.equal(acc.stare, 'joc');
    assert.equal(acc.eu_am_provocat, false);
    acum += DL.START_MS;
    const sc = (await copil.p('GET', `/copii/${ana.id}/duel-parinte/${id}`)).body;
    const sp = (await tata.p('GET', `/duel-parinte/${id}?t=${token}`)).body;
    assert.ok(sc.intrebare && sp.intrebare);
    assert.equal(sc.intrebare.prompt, sp.intrebare.prompt, 'aceeași întrebare pe ambele telefoane');
    assert.equal(sc.intrebare.corect, undefined, 'răspunsul corect nu pleacă pe telefon');
    assert.equal((await copil.p('POST', `/copii/${dan.id}/duel-parinte/${id}/raspuns`, { i: 0, ales: 0 })).status, 404, 'alt copil nu poate răspunde');
    assert.equal((await copil.p('POST', `/duel-parinte/${id}/raspuns`, { t: 'x', i: 0, ales: 0 })).status, 403);

    const corect = (k) => JSON.parse(one('SELECT intrebari FROM dueluri_parinte WHERE id = ?', id).intrebari)[k].corect;
    const n = sc.n;
    // Ana corect la toate, tata greșește prima
    let r;
    for (let k = 0; k < n; k++) {
      acum += 1500;
      await copil.p('POST', `/copii/${ana.id}/duel-parinte/${id}/raspuns`, { i: k, ales: corect(k) });
      acum += 500;
      r = (await tata.p('POST', `/duel-parinte/${id}/raspuns`, { t: token, i: k, ales: k === 0 ? (corect(0) + 1) % sp.intrebare.choices.length : corect(k) })).body;
      assert.equal(r.istoric.length, k + 1);
      if (k + 1 < n) acum = r.deschis_la;
    }
    assert.equal(r.stare, 'gata');
    assert.deepEqual(r.scor, { eu: n - 1, el: n });
    assert.equal(r.rezultat.castigat, false, 'tata a pierdut');
    const fin = (await copil.p('GET', `/copii/${ana.id}/duel-parinte/${id}`)).body;
    assert.equal(fin.rezultat.castigat, true, 'Ana a câștigat');
    assert.deepEqual(fin.rezultat.scor_total, { eu: 1, el: 0, jucate: 1 });
    // nu intră în duelurile, scorurile și insignele dintre prieteni
    assert.equal(one('SELECT COUNT(*) AS n FROM dueluri_live').n, 0);
    assert.equal(require('../server/duel').castigate(ana.id), 0);
    assert.equal(one("SELECT COUNT(*) AS n FROM insigne WHERE student_id = ? AND cod LIKE 'duel-%'", ana.id).n, 0);

    // ---- 2. copilul îl provoacă pe părinte: invitația apare pe celelalte telefoane ale familiei (fără PIN)
    const ci = await copil.p('POST', `/copii/${dan.id}/duel-parinte`, { domeniu: 'amestec', cine: 'Tata' });
    assert.equal(ci.status, 201);
    assert.equal(ci.body.clasa, 4);
    assert.equal(ci.body.eu_am_provocat, true);
    assert.equal(ci.body.cu.first_name, 'Tata');
    const id2 = ci.body.id;
    assert.equal((await copil.p('GET', `/duel-parinte?copil=${dan.id}`)).body.pentru_parinte.length, 0, 'nu și pe telefonul lui Dan');
    await tata.p('POST', '/pin/inchide', {});
    const laTata = (await tata.p('GET', '/duel-parinte')).body;
    assert.equal(laTata.pentru_parinte.length, 1);
    assert.equal(laTata.pentru_parinte[0].cu.first_name, 'Dan');
    assert.equal(laTata.pentru_parinte[0].pentru, 'Tata');
    assert.equal((await alta.p('GET', '/duel-parinte')).body.pentru_parinte.length, 0);
    assert.equal((await alta.p('POST', `/duel-parinte/${id2}/accept`)).status, 404, 'altă familie nu poate accepta');
    assert.equal((await copil.p('POST', `/copii/${dan.id}/duel-parinte/${id2}/accept`)).status, 403, 'copilul nu-și acceptă singur invitația');
    const pa = await tata.p('POST', `/duel-parinte/${id2}/accept`);
    assert.equal(pa.status, 200, 'părintele acceptă fără PIN');
    assert.equal(pa.body.stare, 'joc');
    const t2 = pa.body.token;
    assert.ok(t2);
    assert.equal((await copil.p('POST', `/duel-parinte/${id2}/accept`)).status, 409, 'un singur telefon devine „părintele”');
    assert.ok(!(await tata.p('GET', '/eu')).body.zona, 'acceptarea nu deschide zona părintelui');
    // nimeni nu mai răspunde: duelul se încheie singur, după ceasul serverului
    acum += DL.START_MS + n * (DL.SEC * 1000 + DL.REZ_MS) + 100;
    const g2 = (await tata.p('GET', `/duel-parinte/${id2}?t=${t2}`)).body;
    assert.equal(g2.stare, 'gata');
    assert.equal(g2.rezultat.castigat, 'egal');

    // ---- 3. invitația neacceptată expiră
    const id3 = (await copil.p('POST', `/copii/${ana.id}/duel-parinte`, { domeniu: 'amestec', cine: 'Mama' })).body.id;
    assert.equal((await copil.p('POST', `/copii/${ana.id}/duel-parinte`, { domeniu: 'amestec', cine: 'Mama' })).status, 409, 'un singur duel activ');
    run("UPDATE dueluri_parinte SET created_at = datetime('now', ?) WHERE id = ?", `-${DL.INVITATIE_SEC + 5} seconds`, id3);
    assert.equal((await tata.p('POST', `/duel-parinte/${id3}/accept`)).status, 409, 'a expirat');
    assert.equal((await copil.p('GET', `/copii/${ana.id}/duel-parinte/${id3}`)).body.stare, 'expirat');
    // „Nu acum” de la părinte
    const id4 = (await copil.p('POST', `/copii/${ana.id}/duel-parinte`, { domeniu: 'amestec', cine: 'Bunica' })).body.id;
    assert.equal((await tata.p('POST', `/duel-parinte/${id4}/refuz`, {})).status, 200);
    assert.equal((await copil.p('GET', `/copii/${ana.id}/duel-parinte/${id4}`)).body.stare, 'refuzat');
    // numele scris de mână nu se păstrează: doar cele din listă
    const id5 = (await copil.p('POST', `/copii/${ana.id}/duel-parinte`, { domeniu: 'amestec', cine: 'Ana Popescu' })).body.id;
    assert.equal(one('SELECT cine FROM dueluri_parinte WHERE id = ?', id5).cine, null);
    assert.equal((await copil.p('POST', `/copii/${ana.id}/duel-parinte/${id5}/refuz`, {})).body.ok, true);
    assert.equal(one('SELECT stare FROM dueluri_parinte WHERE id = ?', id5).stare, 'anulat');
    assert.equal((await alta.p('GET', `/copii/${ion.id}/duel-parinte`)).status, 200, 'fiecare familie are duelurile ei');
  } finally {
    Date.now = ceas;
    server.close();
  }
});
