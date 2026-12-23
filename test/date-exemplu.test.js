'use strict';
// 📚 Datele de exemplu ale contabilității într-o școală adevărată: le pune și le șterge doar administratorul platformei;
// după încărcare fiecare modul are ce arăta, după ștergere școala e ca înainte (cu tot ce a trecut ea), iar școala demo
// rămâne neatinsă. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, all, run } = require('../server/db');
const { hashPassword } = require('../server/auth');

test('date de exemplu: încărcare, drepturi, ștergere', async () => {
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const client = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + '/api' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const ct = res.headers.get('content-type') || '';
      return { status: res.status, body: ct.includes('json') ? await res.json() : await res.text() };
    };
  };
  const intra = async (email, password) => {
    const c = client();
    assert.equal((await c('POST', '/auth/login', { email, password })).status, 200, email);
    return c;
  };
  // o școală adevărată, fără contabil și fără secretariat: un director și doi profesori
  const scoala = (nume, emailuri) => {
    const org = Number(run("INSERT INTO organizations (name, type) VALUES (?, 'scoala')", nume).lastInsertRowid);
    const ids = emailuri.map(([email, name, role]) => {
      const id = Number(run('INSERT INTO users (email, name, password_hash, must_change_password) VALUES (?, ?, ?, 0)', email, name, hashPassword('parola-test-1')).lastInsertRowid);
      run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', org, id, role);
      return id;
    });
    return { org, ids };
  };
  const A = scoala('Școala Gimnazială Nr. 7', [['dir7@exemplu.test', 'Ioana Director', 'director'], ['prof7a@exemplu.test', 'Radu Profesor', 'profesor'], ['prof7b@exemplu.test', 'Mara Profesor', 'profesor']]);
  const B = scoala('Școala Gimnazială Nr. 8', [['dir8@exemplu.test', 'Dan Director', 'director']]);
  // școala B are deja bugetul ei și un cadru didactic asociat
  require('../server/routes/cab');
  require('../server/routes/pco');
  const an = new Date().getFullYear();
  run("INSERT INTO buget_credite (org_id, an, sursa, articol, credite) VALUES (?, ?, 'buget_local', '20.01.01 Furnituri de birou', 777700)", B.org, an);
  run("INSERT INTO pco_externi (org_id, nume, functie) VALUES (?, 'Colaborator Propriu', 'Profesor de muzică')", B.org);

  const demoInainte = Object.fromEntries(['alop_dosare', 'pco_ore', 'sal_stat', 'buget_credite', 'contab_conturi', 'fx_depuneri'].map((t) => [t, one(`SELECT COUNT(*) AS n FROM ${t} WHERE org_id = (SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro')`).n]));
  try {
    const admin = await intra('admin@jocuri-educative.ro', 'parola-admin');
    const dir = await intra('dir7@exemplu.test', 'parola-test-1');
    const prof = await intra('prof7a@exemplu.test', 'parola-test-1');
    const contDemo = await intra('contabil@scoala-demo.ro', 'demo1234');

    // școala, înainte: totul gol, fără bandă
    assert.deepEqual((await dir('GET', `/orgs/${A.org}/date-exemplu`)).body, { are: false });
    assert.equal((await dir('GET', `/orgs/${A.org}/alop`)).body.dosare.length, 0);

    // cei din școală (și contabilul altei școli) nu pot pune sau șterge date de exemplu
    for (const c of [dir, prof, contDemo]) {
      assert.equal((await c('POST', `/platform/orgs/${A.org}/date-exemplu`, {})).status, 403);
      assert.equal((await c('DELETE', `/platform/orgs/${A.org}/date-exemplu`)).status, 403);
      assert.equal((await c('GET', `/platform/orgs/${A.org}/date-exemplu`)).status, 403);
    }
    // altcineva decât cei din școală nu vede nici banda
    assert.equal((await contDemo('GET', `/orgs/${A.org}/date-exemplu`)).status, 403);
    // școala demo are datele ei
    const demo = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    assert.equal((await admin('POST', `/platform/orgs/${demo}/date-exemplu`, {})).status, 409);

    // fișa școlii: lista conturilor, directorul primul
    const st = await admin('GET', `/platform/orgs/${A.org}/date-exemplu`);
    assert.equal(st.status, 200);
    assert.equal(st.body.are, false);
    assert.equal(st.body.membri[0].role, 'director');

    // încărcarea
    const inc = await admin('POST', `/platform/orgs/${A.org}/date-exemplu`, {});
    assert.equal(inc.status, 201, JSON.stringify(inc.body));
    assert.deepEqual(inc.body.puse.map((m) => m.cheie), ['pco', 'alop', 'cab', 'opme', 'fx', 'sal', 'documente']);
    assert.equal(inc.body.sarite.length, 0);
    assert.ok(inc.body.randuri > 50);
    // a doua oară: refuzat
    assert.equal((await admin('POST', `/platform/orgs/${A.org}/date-exemplu`, {})).status, 409);
    assert.deepEqual((await dir('GET', `/orgs/${A.org}/date-exemplu`)).body, { are: true });
    assert.deepEqual((await prof('GET', `/orgs/${A.org}/date-exemplu`)).body, { are: true });
    // niciun cont nou în școală
    assert.equal(one('SELECT COUNT(*) AS n FROM org_members WHERE org_id = ?', A.org).n, 3);

    // fiecare modul are ce arăta, directorului
    const luna = new Date().toISOString().slice(0, 7);
    const trecuta = (() => {
      const d = new Date();
      d.setUTCDate(1);
      d.setUTCMonth(d.getUTCMonth() - 1);
      return d.toISOString().slice(0, 7);
    })();
    const pco = (await dir('GET', `/orgs/${A.org}/pco?luna=${trecuta}`)).body;
    assert.ok(pco.persoane.filter((p) => p.total > 0).length >= 4, 'PCO');
    assert.ok(pco.persoane.some((p) => p.nume === 'Profesor Asociat Exemplu'));
    assert.ok(pco.persoane.some((p) => p.nume === 'Radu Profesor' && p.total > 0), 'profesorii școlii');
    const alop = (await dir('GET', `/orgs/${A.org}/alop`)).body;
    assert.equal(alop.dosare.length, 10);
    assert.ok(alop.dosare.every((d) => /exemplu/i.test(d.obiect)), 'obiectul scrie „(exemplu)”');
    assert.ok(alop.dosare.every((d) => !/demo/i.test(`${d.beneficiar} ${d.document} ${d.op}`)), 'fără „demo”');
    assert.ok(alop.dosare.filter((d) => d.document).every((d) => /exemplu/i.test(d.document)));
    assert.ok((await dir('GET', `/orgs/${A.org}/cfp`)).body.vize.length > 5, 'CFP');
    const cab = (await dir('GET', `/orgs/${A.org}/cab`)).body;
    assert.ok(cab.articole.some((a) => a.credite > 0), 'CAB');
    assert.ok(cab.angajamente.some((a) => /^EXEMPLU-/.test(a.cab_cod || '')), 'coduri EXEMPLU-');
    const opme = (await dir('GET', `/orgs/${A.org}/opme`)).body;
    assert.ok(opme.conturi.filter((c) => c.iban).length === 3 && opme.conturi.every((c) => !c.iban || /EXEMPLU/.test(c.iban)), 'conturile Trezoreriei de exemplu');
    assert.ok(opme.de_platit.length >= 1 && opme.loturi.length === 1, 'OPME');
    const fx = (await dir('GET', `/orgs/${A.org}/forexebug`)).body;
    assert.ok(fx.formulare.length > 3 && fx.reconciliere.length > 0, 'Forexebug');
    const sal = (await dir('GET', `/orgs/${A.org}/salarii?luna=${trecuta}`)).body;
    assert.ok(sal.variabile.length >= 3 && sal.stare === 'trimisa', 'Salarii');
    assert.ok(one('SELECT COUNT(*) AS n FROM sal_stat WHERE org_id = ? AND nume LIKE ?', A.org, '%xemplu%').n === one('SELECT COUNT(*) AS n FROM sal_stat WHERE org_id = ?', A.org).n, 'numele din stat scriu „exemplu”');
    const rap = (await dir('GET', `/orgs/${A.org}/rapoarte/luni?de_la=${trecuta}&pana_la=${luna}`)).body;
    assert.ok(rap.alop.total.plata.n > 0 && rap.loturi.length === 1 && rap.pco.length > 0 && rap.pe_articole.length > 0, 'Rapoarte');
    const docs = (await dir('GET', `/orgs/${A.org}/birou/documente`)).body;
    assert.equal(docs.documente.length, 5);
    // fără pontaj, semnături, echipă PRIMII sau setări ale școlii
    for (const t of ['pontaj', 'pontaj_semnaturi', 'primii_echipa', 'primii_documente', 'contab_setari'])
      assert.equal(one(`SELECT COUNT(*) AS n FROM ${t} WHERE org_id = ?`, A.org).n, 0, t);

    // după încărcare, școala trece și ea ceva: un cadru asociat și un dosar ALOP; rămân după ștergere
    const ext = await dir('POST', `/orgs/${A.org}/pco/externi`, { nume: 'Colaborator Adevărat', functie: 'Profesor de sport' });
    assert.ok([200, 201].includes(ext.status), JSON.stringify(ext.body));
    const dosarPropriu = Number(run("INSERT INTO alop_dosare (org_id, an, nr, obiect, beneficiar, cui, sursa, articol, suma, stare, created_by) VALUES (?, ?, 99, 'Dosarul școlii', 'Furnizor', '', 'buget_local', '20.02 Reparații curente', 1000, 'propunere', ?)", A.org, an, A.ids[0]).lastInsertRowid);

    // școala B: bugetul ei rămâne, deci CAB se sare; celelalte se pun
    const incB = await admin('POST', `/platform/orgs/${B.org}/date-exemplu`, {});
    assert.equal(incB.status, 201);
    assert.deepEqual(incB.body.sarite.map((m) => m.cheie), ['cab']);
    assert.equal(one('SELECT credite FROM buget_credite WHERE org_id = ?', B.org).credite, 777700);
    assert.equal(one('SELECT COUNT(*) AS n FROM buget_credite WHERE org_id = ?', B.org).n, 1);
    // fără profesori în școală: „Profesor Exemplu 1…”
    assert.ok(one("SELECT 1 AS x FROM pco_externi WHERE org_id = ? AND nume = 'Profesor Exemplu 1'", B.org));

    // ștergerea
    assert.equal((await admin('DELETE', `/platform/orgs/${A.org}/date-exemplu`)).status, 200);
    assert.equal((await admin('DELETE', `/platform/orgs/${A.org}/date-exemplu`)).status, 404);
    assert.deepEqual((await dir('GET', `/orgs/${A.org}/date-exemplu`)).body, { are: false });
    assert.deepEqual(all('SELECT id FROM alop_dosare WHERE org_id = ?', A.org).map((d) => d.id), [dosarPropriu]);
    assert.deepEqual(all('SELECT nume FROM pco_externi WHERE org_id = ?', A.org).map((e) => e.nume), ['Colaborator Adevărat']);
    for (const t of ['pco_ore', 'pco_luni', 'cfp_vize', 'buget_credite', 'buget_modificari', 'contab_conturi', 'opme_loturi', 'fx_formulare', 'fx_depuneri', 'fx_executie', 'sal_variabile', 'sal_stat', 'sal_luni', 'birou_documente', 'birou_categorii', 'date_exemplu'])
      assert.equal(one(`SELECT COUNT(*) AS n FROM ${t} WHERE org_id = ?`, A.org).n, 0, t);
    assert.equal((await dir('GET', `/orgs/${A.org}/cab`)).body.articole.filter((a) => a.credite > 0).length, 0);
    assert.equal((await dir('GET', `/orgs/${A.org}/birou/documente`)).body.documente.length, 0);
    // se pot pune din nou
    assert.equal((await admin('POST', `/platform/orgs/${A.org}/date-exemplu`, {})).status, 201);

    // B: după ștergere rămân bugetul și colaboratorul școlii
    assert.equal((await admin('DELETE', `/platform/orgs/${B.org}/date-exemplu`)).status, 200);
    assert.equal(one('SELECT credite FROM buget_credite WHERE org_id = ?', B.org).credite, 777700);
    assert.deepEqual(all('SELECT nume FROM pco_externi WHERE org_id = ?', B.org).map((e) => e.nume), ['Colaborator Propriu']);
    assert.equal(one('SELECT COUNT(*) AS n FROM alop_dosare WHERE org_id = ?', B.org).n, 0);

    // școala demo: neatinsă
    for (const [t, n] of Object.entries(demoInainte)) assert.equal(one(`SELECT COUNT(*) AS n FROM ${t} WHERE org_id = ?`, demo).n, n, t);
    assert.ok(one("SELECT 1 AS x FROM alop_dosare WHERE org_id = ? AND beneficiar = 'Apa Demo SA'", demo));
  } finally {
    server.close();
  }
});
