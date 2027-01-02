'use strict';
// 📦 Dosarul de achiziție (C-N1): modelele pentru cumpărarea licenței din buget (școala; primăria, la grădinițele de stat).
// Completat din cont doar cu datele unității lui (directorul, contabilitatea); varianta publică fără nicio dată de unitate.
// Prețul apare doar dacă l-a pus administratorul la pachetul „O clasă”. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
process.env.ADMIN_EMAIL = 'admin@test.ro';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const office = require('../server/office');

test('dosarul de achiziție: completat din cont, fără datele altei școli; varianta publică fără date', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const ct = res.headers.get('content-type') || '';
      const buf = Buffer.from(await res.arrayBuffer());
      return { status: res.status, ct, disp: res.headers.get('content-disposition') || '', buf, text: buf.toString('utf8') };
    };
  };
  const membru = async (email, org, rol) => {
    const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", email, email, hashPassword('parola123')).lastInsertRowid);
    run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', org, id, rol);
    const s = sesiune();
    assert.equal((await s('POST', '/api/auth/login', { email, password: 'parola123' })).status, 200);
    return s;
  };
  /** Textul tuturor fișierelor Word din arhivă. */
  const textArhiva = async (buf) => {
    const z = office.citesteZip(buf);
    const nume = [...z.intrari.keys()];
    let tot = '';
    for (const n of nume.filter((x) => x.endsWith('.docx'))) tot += `\n${await office.textDocx(await z.date(n))}`;
    return { nume, tot, html: (await z.date('dosar-complet.html'))?.toString('utf8') || '' };
  };
  try {
    const scoala = (nume, cif, siiir, judet, oras) => {
      const id = Number(run("INSERT INTO organizations (name, type, city, county, cif, siiir) VALUES (?, 'scoala', ?, ?, ?, ?)", nume, oras, judet, cif, siiir).lastInsertRowid);
      run("INSERT INTO licenses (org_id, plan, max_students, max_teachers, starts_on, ends_on) VALUES (?, 'standard', 150, 15, '2020-09-01', '2099-08-31')", id);
      return id;
    };
    const A = scoala('Școala Gimnazială Albăstrele', '11112222', '1234500001', 'Cluj', 'Dej');
    const B = scoala('Școala Gimnazială Brândușa Secretă', '99998888', '9876500009', 'Iași', 'Pașcani');
    const dirA = await membru('dir-a@t.ro', A, 'director');
    const contA = await membru('cont-a@t.ro', A, 'contabilitate');
    const profA = await membru('prof-a@t.ro', A, 'profesor');
    const secA = await membru('sec-a@t.ro', A, 'secretariat');
    await membru('dir-b@t.ro', B, 'director');
    for (const l of ['A', 'B']) run("INSERT INTO classes (org_id, grade, letter, school_year) VALUES (?, 1, ?, '2026-2027')", A, l);

    // fără preț pus de administrator: câmpul rămâne gol
    run("UPDATE pachete_licenta SET pret = NULL WHERE nume = 'O clasă'");
    let r = await dirA('GET', `/api/orgs/${A}/dosar-achizitie`);
    assert.equal(r.status, 200);
    assert.match(r.ct, /text\/html/);
    for (const x of ['Școala Gimnazială Albăstrele', '11112222', '1234500001', 'Cluj', 'Dej', '2 clase', 'Referat de necesitate', 'Justificarea utilității', 'Specificațiile tehnice', 'Declarație privind protecția datelor', 'Ofertă de preț', 'Cum se plătește', 'de verificat de un jurist', 'De verificat de contabil', 'Legea nr. 98/2016', 'o clasă = un învățător și cel mult 30 de elevi', 'Flavian Popescu', '📦 Descarcă dosarul (.zip)', '@page { size: A4']) {
      assert.ok(r.text.toLowerCase().includes(x.toLowerCase()), `lipsește „${x}”`);
    }
    assert.ok(r.text.includes('prețul pe unitate, fără TVA'), 'fără preț: câmp gol');
    for (const x of ['Brândușa', '99998888', '9876500009', 'Pașcani']) assert.ok(!r.text.includes(x), `scapă date de la altă școală: ${x}`);

    // cu prețul pus de administrator: apare, cu valoarea pe clasele școlii
    run("UPDATE pachete_licenta SET pret = 123.5 WHERE nume = 'O clasă'");
    r = await dirA('GET', `/api/orgs/${A}/dosar-achizitie`);
    assert.ok(r.text.includes('123,50 lei') && r.text.includes('247,00 lei'), 'prețul și valoarea (2 clase)');

    // arhiva: fișiere Word pentru fiecare document + pagina întreagă; contabilitatea o poate descărca
    r = await contA('GET', `/api/orgs/${A}/dosar-achizitie.zip`);
    assert.equal(r.status, 200);
    assert.match(r.ct, /application\/zip/);
    assert.match(r.disp, /attachment; filename="dosar-achizitie-skoolplay-scoala-gimnaziala-albastrele\.zip"/);
    const z = await textArhiva(r.buf);
    for (const n of ['00-cititi-mai-intai.docx', '01-referat-de-necesitate.docx', '02-justificarea-utilitatii.docx', '03-specificatii-tehnice.docx', '04-protectia-datelor-gdpr.docx', '05-oferta-de-pret.docx', '06-cum-se-plateste.docx', 'dosar-complet.html']) assert.ok(z.nume.includes(n), `lipsește ${n}`);
    assert.ok(z.tot.includes('Școala Gimnazială Albăstrele') && z.tot.includes('11112222') && z.tot.includes('[de completat'));
    assert.ok(!z.tot.includes('Brândușa') && !z.html.includes('Brândușa'));
    assert.ok(!z.html.includes('Descarcă dosarul'), 'pagina din arhivă nu are butoanele');

    // varianta pentru primărie, tot din contul școlii
    r = await dirA('GET', `/api/orgs/${A}/dosar-achizitie?pentru=primarie`);
    assert.ok(r.text.includes('Primăria Dej') && r.text.includes('Adresă către primărie'));

    // cine nu are voie: altă școală, profesorul, secretariatul, fără cont
    assert.equal((await dirA('GET', `/api/orgs/${B}/dosar-achizitie`)).status, 403, 'nu dosarul altei școli');
    assert.equal((await dirA('GET', `/api/orgs/${B}/dosar-achizitie.zip`)).status, 403);
    assert.equal((await profA('GET', `/api/orgs/${A}/dosar-achizitie`)).status, 403);
    assert.equal((await secA('GET', `/api/orgs/${A}/dosar-achizitie.zip`)).status, 403);
    assert.equal((await sesiune()('GET', `/api/orgs/${A}/dosar-achizitie`)).status, 401);

    // varianta publică: fără nicio dată de unitate
    const pub = sesiune();
    r = await pub('GET', '/dosar-achizitie');
    assert.equal(r.status, 200);
    assert.ok(r.text.includes('Varianta publică') && r.text.includes('[de completat: denumirea unității de învățământ]'));
    for (const x of ['Albăstrele', 'Brândușa', '11112222', '99998888', '1234500001', 'Dej', 'Pașcani', '2 clase']) assert.ok(!r.text.includes(x), `pagina publică are date de școală: ${x}`);
    r = await pub('GET', '/dosar-achizitie.zip?pentru=primarie');
    assert.equal(r.status, 200);
    assert.match(r.disp, /dosar-achizitie-skoolplay-primarie\.zip/);
    const zp = await textArhiva(r.buf);
    assert.ok(zp.nume.includes('01-adresa-catre-primarie.docx') && zp.nume.includes('02-referat-de-necesitate-primarie.docx'));
    assert.ok(!/Albăstrele|Brândușa|11112222/.test(zp.tot + zp.html));
    // și cu o școală autentificată, pagina publică rămâne fără date
    r = await dirA('GET', '/dosar-achizitie');
    assert.ok(!r.text.includes('Albăstrele'));

    // 🧸 grădinița de stat: varianta pentru primărie, cu grupele și copiii; grădinița privată nu are dosar
    const gr = Number(run("INSERT INTO organizations (name, type, city, county, cif) VALUES ('Grădinița Licurici', 'gradinita', 'Turda', 'Cluj', '55554444')").lastInsertRowid);
    const dirG = await membru('dir-g@t.ro', gr, 'director');
    const grupa = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel) VALUES (?, 'Fluturașii', 'mare')", gr).lastInsertRowid);
    run("INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, varsta, token) VALUES (?, ?, 'Zamfirela', 'Cocoșatu', 5, 'tokenDosarAnaxxxxxxxxxxxx')", gr, grupa);
    r = await dirG('GET', `/api/orgs/${gr}/dosar-achizitie`);
    assert.equal(r.status, 200);
    for (const x of ['Grădinița Licurici', 'Primăria Turda', '1 grupă', '1 copil', 'Adresă către primărie', 'nu intră în copiile de siguranță', 'alergii']) assert.ok(r.text.includes(x), `grădinița: lipsește „${x}”`);
    assert.ok(!r.text.includes('Zamfirela') && !r.text.includes('Cocoșatu'), 'fără numele copiilor');
    assert.ok(!r.text.includes('Albăstrele'));
    assert.equal((await dirG('GET', `/api/orgs/${A}/dosar-achizitie`)).status, 403);
    run('UPDATE organizations SET privat = 1 WHERE id = ?', gr);
    assert.equal((await dirG('GET', `/api/orgs/${gr}/dosar-achizitie`)).status, 400, 'grădinița privată nu cumpără din bugetul public');
    assert.ok(one('SELECT COUNT(*) AS n FROM organizations').n >= 3);
  } finally {
    server.close();
  }
});
