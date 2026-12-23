'use strict';
// PRIMII: echipa de proiect (roluri din cererea de finanțare) și documentele proiectului (PDF, Word, Excel). Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one } = require('../server/db');

test('PRIMII: echipa de proiect și documentele (acces doar pentru echipă)', async () => {
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body, raw) => {
      const headers = { cookie, 'Content-Type': raw ? 'application/octet-stream' : 'application/json', ...(raw ? { 'X-Incarcare': '1' } : {}) };
      const res = await fetch(root + '/api' + url, { method, headers, body: raw || (body && JSON.stringify(body)) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const ct = res.headers.get('content-type') || '';
      return { status: res.status, headers: res.headers, body: ct.includes('json') ? await res.json() : Buffer.from(await res.arrayBuffer()) };
    };
  };
  const dir = sesiune();
  const inv = sesiune();
  const prof = sesiune();
  try {
    assert.equal((await dir('POST', '/auth/login', { email: 'director@scoala-demo.ro', password: 'demo1234' })).status, 200);
    assert.equal((await inv('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' })).status, 200);
    assert.equal((await prof('POST', '/auth/login', { email: 'profesor@scoala-demo.ro', password: 'demo1234' })).status, 200);
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const idInv = one("SELECT id FROM users WHERE email = 'invatatoare@scoala-demo.ro'").id;
    const idProf = one("SELECT id FROM users WHERE email = 'profesor@scoala-demo.ro'").id;

    // învățătoarea nu e încă în echipă: vede lista, dar nu poate edita și nu vede documentele
    let r = await inv('GET', `/orgs/${org}/primii/echipa`);
    assert.equal(r.status, 200);
    assert.equal(r.body.pot_edita, false);
    assert.equal(r.body.eu.in_echipa, false);
    assert.equal((await inv('GET', `/orgs/${org}/primii/documente`)).status, 403);
    assert.equal((await inv('PUT', `/orgs/${org}/primii/echipa/${idInv}`, { roluri: ['coordonator'] })).status, 403);

    // directorul o face coordonator și cadru didactic
    assert.equal((await dir('PUT', `/orgs/${org}/primii/echipa/${idInv}`, { roluri: ['coordonator', 'cadru_didactic'] })).status, 200);
    assert.equal((await dir('PUT', `/orgs/${org}/primii/echipa/${idInv}`, { roluri: ['sef'] })).status, 400);
    r = await inv('GET', `/orgs/${org}/primii/echipa`);
    assert.equal(r.body.pot_edita, true);
    assert.deepEqual(r.body.eu.roluri.sort(), ['cadru_didactic', 'coordonator']);
    // coordonatorul adaugă un coleg ca responsabil financiar, dar nu își poate lua singur rolul de coordonator
    assert.equal((await inv('PUT', `/orgs/${org}/primii/echipa/${idProf}`, { roluri: ['financiar'] })).status, 200);
    assert.equal((await inv('PUT', `/orgs/${org}/primii/echipa/${idInv}`, { roluri: ['cadru_didactic'] })).status, 400);

    // documente: PDF valid, fișier care doar se dă drept PDF, tip nepermis
    const pdf = Buffer.concat([Buffer.from('%PDF-1.4\n'), Buffer.alloc(2000, 32)]);
    r = await inv('POST', `/orgs/${org}/primii/documente?nume=${encodeURIComponent('Graficul activităților.pdf')}&categorie=grafic`, null, pdf);
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const docId = r.body.document.id;
    assert.equal(r.body.document.titlu, 'Graficul activităților');
    assert.equal((await inv('POST', `/orgs/${org}/primii/documente?nume=fals.pdf`, null, Buffer.from('<html>nu</html>'))).status, 400);
    assert.equal((await inv('POST', `/orgs/${org}/primii/documente?nume=poza.exe`, null, Buffer.from('MZ'))).status, 400);
    // excel (zip)
    r = await prof('POST', `/orgs/${org}/primii/documente?nume=buget.xlsx&categorie=buget`, null, Buffer.concat([Buffer.from([0x50, 0x4b, 0x03, 0x04]), Buffer.alloc(100)]));
    assert.equal(r.status, 201);
    const bugetId = r.body.document.id;

    r = await prof('GET', `/orgs/${org}/primii/documente`);
    // (școala demo are și câteva documente de probă, pentru 📊 Rapoarte)
    assert.equal(r.body.documente.filter((x) => [docId, bugetId].includes(x.id)).length, 2);
    assert.equal(r.body.documente.find((x) => x.id === docId).poate_sterge, false, 'financiarul nu șterge documentele altora');
    r = await prof('GET', `/orgs/${org}/primii/documente/${docId}`);
    assert.equal(r.status, 200);
    assert.equal(r.headers.get('content-type'), 'application/pdf');
    assert.match(r.headers.get('content-disposition'), /attachment/);
    assert.ok(r.body.equals(pdf));
    assert.equal((await prof('DELETE', `/orgs/${org}/primii/documente/${docId}`)).status, 403);
    assert.equal((await inv('DELETE', `/orgs/${org}/primii/documente/${bugetId}`)).status, 200, 'coordonatorul poate șterge');
    assert.equal((await prof('GET', `/orgs/${org}/primii/documente/${bugetId}`)).status, 404);
    // scos din echipă → nu mai vede documentele
    assert.equal((await dir('PUT', `/orgs/${org}/primii/echipa/${idProf}`, { roluri: [] })).status, 200);
    assert.equal((await prof('GET', `/orgs/${org}/primii/documente`)).status, 403);

    // activitățile cu elevii: învățătoarea (în afara echipei) le trece doar la clasa ei
    const clsInv = one("SELECT id FROM classes WHERE homeroom_user_id = ? AND grade BETWEEN 0 AND 4", idInv).id;
    const alta = one("SELECT id FROM classes WHERE org_id = ? AND grade BETWEEN 0 AND 4 AND id != ? AND COALESCE(homeroom_user_id, 0) != ?", org, clsInv, idInv).id;
    assert.equal((await dir('PUT', `/orgs/${org}/primii/echipa/${idInv}`, { roluri: [] })).status, 200);
    const copii = require('../server/db').all('SELECT id FROM students WHERE class_id = ? AND active = 1 ORDER BY id', clsInv).map((x) => x.id);
    const azi = new Date().toISOString().slice(0, 10);
    r = await inv('POST', `/orgs/${org}/primii/activitati`, { class_id: clsInv, tag: 'sds', titlu: 'Teme și lectură', zi: azi, minute: 120, participanti: [...copii.slice(0, 3), 999999] });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    assert.deepEqual(r.body.activitate.participanti, copii.slice(0, 3), 'copiii din afara clasei sunt ignorați');
    const actId = r.body.activitate.id;
    assert.equal((await inv('POST', `/orgs/${org}/primii/activitati`, { class_id: alta, tag: 'sds', titlu: 'X', zi: azi, participanti: [1] })).status, 403);
    assert.equal((await inv('POST', `/orgs/${org}/primii/activitati`, { class_id: clsInv, tag: 'necunoscut', titlu: 'X', zi: azi, participanti: copii })).status, 400);
    assert.equal((await inv('POST', `/orgs/${org}/primii/activitati`, { class_id: clsInv, tag: 'hrana', titlu: 'X', zi: '2099-01-01', participanti: copii })).status, 400);
    assert.equal((await inv('POST', `/orgs/${org}/primii/activitati`, { class_id: clsInv, tag: 'hrana', titlu: 'Masa caldă', zi: azi, participanti: copii })).status, 201);
    // evidența: învățătoarea vede doar clasa ei; directorul vede toate clasele de primar
    r = await inv('GET', `/orgs/${org}/primii/evidenta`);
    assert.equal(r.status, 200);
    assert.deepEqual(r.body.clase.map((c) => c.id), [clsInv]);
    const e0 = r.body.elevi.find((e) => e.id === copii[0]);
    assert.deepEqual(e0.tag.sds, { n: 1, minute: 120 });
    assert.equal(e0.tag.hrana.n, 1);
    assert.equal(r.body.elevi.find((e) => e.id === copii[5]).tag.sds, undefined);
    r = await dir('GET', `/orgs/${org}/primii/evidenta`);
    assert.ok(r.body.clase.length > 1 && r.body.clase.every((c) => c.grade <= 4));
    // structura arondată, doar de director/coordonator
    assert.equal((await inv('PUT', `/orgs/${org}/primii/structuri/${clsInv}`, { structura: 'Școala Primară Sat' })).status, 403);
    assert.equal((await dir('PUT', `/orgs/${org}/primii/structuri/${clsInv}`, { structura: 'Școala Primară Sat' })).status, 200);
    assert.equal((await dir('GET', `/orgs/${org}/primii/evidenta`)).body.clase.find((c) => c.id === clsInv).structura, 'Școala Primară Sat');
    // ștergerea: profesorul (în afara echipei) nu poate șterge activitatea învățătoarei
    assert.equal((await prof('DELETE', `/primii/activitati/${actId}`)).status, 403);
    assert.equal((await inv('DELETE', `/primii/activitati/${actId}`)).status, 200);
  } finally {
    server.close();
  }
});
