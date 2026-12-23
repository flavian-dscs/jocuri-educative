'use strict';
// PRIMII: documentele de bază (fiecare cu locul lui) și 🤖 „Documente generate”: școala trimite modelul (draftul),
// administratorii platformei îl descarcă, schimbă starea și încarcă documentul gata. Ciorna cu AI: test/primii-generare.test.js.
// Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.ANTHROPIC_API_KEY; // nicio cerere spre exterior în teste

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, run } = require('../server/db');
const { hashPassword } = require('../server/auth');

test('PRIMII: documentele de bază și cererile de documente (școala trimite, administratorul răspunde)', async () => {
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
    return async (method, url, body, raw, antet = true) => {
      const headers = { cookie, 'Content-Type': raw ? 'application/octet-stream' : 'application/json', ...(raw && antet ? { 'X-Incarcare': '1' } : {}) };
      const res = await fetch(root + '/api' + url, { method, headers, body: raw || (body && JSON.stringify(body)) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const ct = res.headers.get('content-type') || '';
      return { status: res.status, headers: res.headers, body: ct.includes('json') ? await res.json() : Buffer.from(await res.arrayBuffer()) };
    };
  };
  const dir = sesiune();
  const inv = sesiune();
  const sec = sesiune();
  const adm = sesiune();
  const altDir = sesiune();
  try {
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    // o altă școală, cu directorul ei
    const org2 = Number(run("INSERT INTO organizations (name, type, city, county) VALUES ('Școala de test 2', 'scoala', 'Sibiu', 'Sibiu')").lastInsertRowid);
    const u2 = Number(run("INSERT INTO users (email, name, password_hash, must_change_password) VALUES ('dir2@test.ro', 'Director 2', ?, 0)", hashPassword('parola-dir2')).lastInsertRowid);
    run("INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, 'director')", org2, u2);

    assert.equal((await dir('POST', '/auth/login', { email: 'director@scoala-demo.ro', password: 'demo1234' })).status, 200);
    assert.equal((await inv('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' })).status, 200);
    assert.equal((await sec('POST', '/auth/login', { email: 'secretariat@scoala-demo.ro', password: 'demo1234' })).status, 200);
    assert.equal((await adm('POST', '/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' })).status, 200);
    assert.equal((await altDir('POST', '/auth/login', { email: 'dir2@test.ro', password: 'parola-dir2' })).status, 200);

    // ---------- documentele de bază: lista vine de la server, cu locul fiecăruia ----------
    let r = await dir('GET', `/orgs/${org}/primii/documente`);
    assert.equal(r.status, 200);
    const chei = r.body.cheie.map((k) => k.cheie);
    for (const k of ['contract', 'anexe', 'buget', 'grafic', 'cerere']) assert.ok(chei.includes(k), `lipsește locul ${k}`);
    assert.ok(r.body.cheie.every((k) => k.titlu && k.ce && k.ico && r.body.categorii[k.cheie] === k.titlu));
    assert.ok(!('contract' in r.body.alte) && 'procese' in r.body.alte);
    // în demo, contractul nu are document (nu inventăm documente oficiale)
    assert.equal(r.body.documente.filter((x) => x.categorie === 'contract').length, 0);

    const pdf = Buffer.concat([Buffer.from('%PDF-1.4\n'), Buffer.alloc(3000, 32)]);
    const docx = Buffer.concat([Buffer.from([0x50, 0x4b, 0x03, 0x04]), Buffer.alloc(500)]);
    r = await sec('POST', `/orgs/${org}/primii/documente?nume=contract.pdf&categorie=contract`, null, pdf);
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const contractId = r.body.document.id;
    r = await dir('POST', `/orgs/${org}/primii/documente?nume=${encodeURIComponent('Anexa 1.pdf')}&categorie=anexe`, null, pdf);
    assert.equal(r.status, 201);
    const anexaId = r.body.document.id;
    r = await dir('GET', `/orgs/${org}/primii/documente`);
    assert.equal(r.body.documente.find((x) => x.id === contractId).categorie, 'contract');
    // mutarea în alt loc și titlul: cel care l-a încărcat sau directorul; locul trebuie să existe
    assert.equal((await inv('PUT', `/orgs/${org}/primii/documente/${anexaId}`, { categorie: 'altele' })).status, 403, 'învățătoarea nu e în echipă');
    assert.equal((await dir('PUT', `/orgs/${org}/primii/documente/${anexaId}`, { categorie: 'nu-exista' })).status, 400);
    assert.equal((await dir('PUT', `/orgs/${org}/primii/documente/${anexaId}`, { categorie: 'anexe', titlu: 'Anexa 1: bugetul detaliat' })).status, 200);
    assert.equal(one('SELECT titlu FROM primii_documente WHERE id = ?', anexaId).titlu, 'Anexa 1: bugetul detaliat');
    assert.equal((await altDir('PUT', `/orgs/${org}/primii/documente/${anexaId}`, { titlu: 'X' })).status, 403, 'directorul altei școli');

    // ---------- 🤖 cererile de documente: școala ----------
    const url = `/orgs/${org}/primii/cereri`;
    const qs = (o) => new URLSearchParams(o).toString();
    assert.equal((await inv('GET', url)).status, 403, 'în afara echipei PRIMII');
    assert.equal((await altDir('GET', url)).status, 403, 'altă școală');
    assert.equal((await altDir('POST', `${url}?${qs({ nume: 'm.docx', titlu: 'X' })}`, null, docx)).status, 403);
    // titlul e obligatoriu; doar PDF, Word, Excel cu semnătura bună; antetul X-Incarcare e obligatoriu
    assert.equal((await dir('POST', `${url}?${qs({ nume: 'm.docx' })}`, null, docx)).status, 400);
    assert.equal((await dir('POST', `${url}?${qs({ nume: 'm.exe', titlu: 'X' })}`, null, Buffer.from('MZ'))).status, 400);
    assert.equal((await dir('POST', `${url}?${qs({ nume: 'm.pdf', titlu: 'X' })}`, null, Buffer.from('<html>'))).status, 400);
    assert.equal((await dir('POST', `${url}?${qs({ nume: 'm.docx', titlu: 'X' })}`, null, docx, false)).status, 415);
    const trimise = [];
    require('../server/email').setTransport(async (m) => (trimise.push(m), true));
    r = await dir('POST', `${url}?${qs({ nume: 'model raport.docx', titlu: 'Raportul trimestrial de progres', nota: 'Trimestrul I, cu datele din grafic.' })}`, null, docx);
    assert.equal(r.status, 201, JSON.stringify(r.body));
    // echipa platformei primește un email la fiecare cerere nouă
    await new Promise((ok) => setImmediate(ok));
    assert.equal(trimise.length, 1);
    assert.equal(trimise[0].to, process.env.EMAIL_ECHIPA || 'contact@digitalitysmart.ro');
    assert.match(trimise[0].subject, /Cerere nouă PRIMII: Raportul trimestrial de progres/);
    assert.match(trimise[0].html, /Trimestrul I, cu datele din grafic\./);
    assert.match(trimise[0].html, /\/platforma\/primii/);
    require('../server/email').setTransport(null);
    const cId = r.body.cerere.id;
    assert.equal(r.body.cerere.stare, 'trimis');
    assert.equal(r.body.cerere.rezultat, null);
    r = await sec('POST', `${url}?${qs({ nume: 'lista.xlsx', titlu: 'Lista elevilor din grupul-țintă' })}`, null, docx.subarray(0));
    assert.equal(r.status, 201);
    const c2 = r.body.cerere.id;
    r = await sec('GET', url);
    assert.equal(r.status, 200);
    assert.equal(r.body.ai_activ, false);
    assert.deepEqual(Object.keys(r.body.stari), ['trimis', 'in_lucru', 'gata']);
    assert.deepEqual(r.body.cereri.map((c) => c.id), [c2, cId]);
    assert.equal(r.body.cereri.find((c) => c.id === cId).poate_retrage, false, 'secretara nu retrage cererea directorului');
    assert.equal(r.body.cereri.find((c) => c.id === c2).poate_retrage, true);
    r = await sec('GET', `${url}/${cId}/model`);
    assert.equal(r.status, 200);
    assert.ok(r.body.equals(docx));
    assert.match(r.headers.get('content-disposition'), /attachment/);
    assert.equal((await sec('GET', `${url}/${cId}/rezultat`)).status, 404, 'nu e încă gata');
    r = await altDir('GET', `/orgs/${org2}/primii/cereri/${cId}/model`);
    assert.equal(r.status, 404, 'cererea altei școli nu se vede prin școala lui');
    assert.equal((await sec('DELETE', `${url}/${cId}`)).status, 403);
    // spațiul ocupat include și cererile
    const ocupat = (await dir('GET', `/orgs/${org}/primii/documente`)).body.ocupat;
    assert.ok(ocupat >= pdf.length * 2 + docx.length * 2);

    // ---------- administratorii platformei ----------
    assert.equal((await dir('GET', '/platform/primii/cereri')).status, 403, 'directorul nu vede zona administratorului');
    assert.equal((await dir('PUT', `/platform/primii/cereri/${cId}`, { stare: 'in_lucru' })).status, 403);
    assert.equal((await dir('POST', `/platform/primii/cereri/${cId}/rezultat?nume=x.pdf`, null, pdf)).status, 403);
    assert.equal((await dir('GET', `/platform/primii/cereri/${cId}/model`)).status, 403);
    r = await adm('GET', '/platform/primii/cereri/numar');
    assert.equal(r.body.noi, 2);
    r = await adm('GET', '/platform/primii/cereri');
    assert.equal(r.status, 200);
    const c = r.body.cereri.find((x) => x.id === cId);
    assert.equal(c.scoala, 'Școala Gimnazială Demo');
    assert.equal(c.org_id, org);
    assert.equal(c.nota, 'Trimestrul I, cu datele din grafic.');
    assert.ok(c.documente >= 2);
    assert.equal(r.body.numar.trimis, 2);
    r = await adm('GET', `/platform/primii/cereri/${cId}/model`);
    assert.ok(r.body.equals(docx));
    // administratorul vede și documentele proiectului școlii (aceleași adrese, are acces la toate școlile)
    r = await adm('GET', `/orgs/${org}/primii/documente`);
    assert.equal(r.status, 200);
    assert.ok(r.body.documente.some((x) => x.id === contractId));
    assert.ok((await adm('GET', `/orgs/${org}/primii/documente/${contractId}`)).body.equals(pdf));
    // starea: „Gata” doar cu documentul încărcat; stare necunoscută → 400
    assert.equal((await adm('PUT', `/platform/primii/cereri/${cId}`, { stare: 'gata' })).status, 400);
    assert.equal((await adm('PUT', `/platform/primii/cereri/${cId}`, { stare: 'pierdut' })).status, 400);
    assert.equal((await adm('PUT', `/platform/primii/cereri/${cId}`, { stare: 'in_lucru', raspuns: 'Îl pregătim până vineri.' })).status, 200);
    r = await dir('GET', url);
    assert.equal(r.body.cereri.find((x) => x.id === cId).stare, 'in_lucru');
    assert.equal(r.body.cereri.find((x) => x.id === cId).raspuns, 'Îl pregătim până vineri.');
    assert.equal(r.body.cereri.find((x) => x.id === cId).poate_retrage, false, 'în lucru: nu se mai retrage');
    assert.equal((await dir('DELETE', `${url}/${cId}`)).status, 409);
    // generarea cu Claude (doar administratorii): fără cheia ANTHROPIC_API_KEY nu se trimite nimic (503, cu explicația)
    r = await adm('POST', `/platform/primii/cereri/${cId}/genereaza`, {});
    assert.equal(r.status, 503);
    assert.match(r.body.error, /ANTHROPIC_API_KEY/);
    assert.equal((await dir('POST', `/platform/primii/cereri/${cId}/genereaza`, {})).status, 403);
    const mat = require('../server/primii-generare').materiale(cId);
    assert.equal(mat.cerere.titlu, 'Raportul trimestrial de progres');
    assert.equal(mat.documente[0].categorie, 'contract', 'documentele de bază întâi');
    // documentul gata: tipuri permise, antetul obligatoriu; cererea trece la „Gata”
    assert.equal((await adm('POST', `/platform/primii/cereri/${cId}/rezultat?nume=x.exe`, null, Buffer.from('MZ'))).status, 400);
    assert.equal((await adm('POST', `/platform/primii/cereri/${cId}/rezultat?nume=x.pdf`, null, pdf, false)).status, 415);
    r = await adm('POST', `/platform/primii/cereri/${cId}/rezultat?${qs({ nume: 'Raport trimestrial.pdf' })}`, null, pdf);
    assert.equal(r.status, 201, JSON.stringify(r.body));
    r = await dir('GET', url);
    const gata = r.body.cereri.find((x) => x.id === cId);
    assert.equal(gata.stare, 'gata');
    assert.equal(gata.rezultat.nume, 'Raport trimestrial.pdf');
    r = await sec('GET', `${url}/${cId}/rezultat`);
    assert.equal(r.status, 200);
    assert.equal(r.headers.get('content-type'), 'application/pdf');
    assert.ok(r.body.equals(pdf));
    assert.equal((await inv('GET', `${url}/${cId}/rezultat`)).status, 403);
    assert.equal((await adm('GET', '/platform/primii/cereri?stare=gata')).body.cereri.map((x) => x.id).join(), String(cId));
    assert.equal((await adm('GET', '/platform/primii/cereri/numar')).body.noi, 1);

    // retragerea: secretara își retrage cererea (cât e „Trimis”); apoi nu mai există nici la administrator
    assert.equal((await sec('DELETE', `${url}/${c2}`)).status, 200);
    assert.equal((await sec('GET', `${url}/${c2}/model`)).status, 404);
    assert.equal((await adm('GET', `/platform/primii/cereri/${c2}/model`)).status, 404);
    assert.equal((await adm('PUT', `/platform/primii/cereri/${c2}`, { stare: 'in_lucru' })).status, 404);
    assert.equal((await adm('GET', '/platform/primii/cereri/numar')).body.noi, 0);
    // celelalte adrese /api/platform rămân cum erau pentru ceilalți (routerul nou nu le blochează altfel)
    assert.equal((await dir('GET', '/platform/dashboard')).status, 403);
  } finally {
    server.close();
  }
});
