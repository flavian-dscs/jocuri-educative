'use strict';
// Steluțele clasei, planul zilei, fișa pentru ședință și întrebările împărtășite între învățători.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, all, run } = require('../server/db');

test('steluțe, plan, fișă și comunitate', async () => {
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const base = `http://localhost:${server.address().port}/api`;
  const client = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(base + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json() };
    };
  };
  const api = client();
  try {
    assert.equal((await api('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' })).status, 200);
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cls = one('SELECT id FROM classes WHERE org_id = ? AND grade = 2', org).id;
    const elevi = all('SELECT id FROM students WHERE class_id = ? AND active = 1', cls).map((r) => r.id);

    // ---------- steluțe ----------
    let r = await api('GET', `/classes/${cls}/stele`);
    assert.equal(r.status, 200);
    assert.equal(r.body.clasa.saptamana, 0);
    assert.equal((await api('POST', `/classes/${cls}/stele`, { elevi: [elevi[0]], motiv: 'nu-exista' })).status, 400);
    assert.equal((await api('POST', `/classes/${cls}/stele`, { elevi: [999999], motiv: 'ajutor' })).status, 400, 'copil din altă clasă');
    r = await api('POST', `/classes/${cls}/stele`, { elevi: [elevi[0], elevi[0], elevi[1]], motiv: 'ajutor' });
    assert.equal(r.status, 201);
    assert.equal(r.body.date.length, 2, 'un copil o singură dată pe clic');
    assert.equal(r.body.elevi[elevi[0]].saptamana, 1);
    r = await api('PUT', `/classes/${cls}/stele/tinta`, { tinta: 5, premiu: 'Poveste aleasă de ei' });
    assert.equal(r.body.clasa.tinta, 5);
    r = await api('POST', `/classes/${cls}/stele`, { elevi: elevi.slice(0, 3), motiv: 'curaj' });
    assert.equal(r.body.tinta_atinsa_acum, true);
    assert.equal(r.body.clasa.saptamana, 5);
    r = await api('POST', `/classes/${cls}/stele/anuleaza`, { ids: r.body.date });
    assert.equal(r.body.anulate, 3);
    assert.equal(r.body.clasa.saptamana, 2);
    r = await api('GET', `/students/${elevi[0]}`);
    assert.equal(r.body.stele.total, 1);
    assert.equal(r.body.stele.pe_motive[0].id, 'ajutor');

    // ---------- planul zilei ----------
    const zi = '2026-12-15';
    r = await api('GET', `/classes/${cls}/plan?zi=${zi}`);
    assert.deepEqual(r.body.pasi, []);
    assert.equal((await api('GET', `/classes/${cls}/plan?zi=azi`)).status, 400);
    assert.equal((await api('PUT', `/classes/${cls}/plan`, { zi, pasi: [{ icon: '🎮', text: 'Joc', minute: 10, link: 'https://exemplu.ro' }] })).status, 400, 'doar linkuri din aplicație');
    r = await api('PUT', `/classes/${cls}/plan`, { zi, pasi: [{ icon: '🔔', text: 'Începem ziua', minute: 5 }, { icon: '📖', text: 'Poveste', minute: 15, link: `/clasa/${cls}/povesti`, gata: true }] });
    assert.equal(r.status, 200);
    r = await api('GET', `/classes/${cls}/plan?zi=2026-12-16`);
    assert.equal(r.body.pasi.length, 0);
    assert.equal(r.body.anterior.zi, zi);
    assert.equal(r.body.anterior.pasi[1].gata, false, 'copia pornește nebifată');

    r = await api('PUT', `/classes/${cls}/plan`, { zi, pasi: [{ icon: '🎬', text: 'Lecție: Prietenia', minute: 10, link: `/lectie-animata.html?l=civica-prietenia&mod=predare&clasa=${cls}` }] });
    assert.equal(r.status, 200, 'o lecție animată poate fi pas în plan');
    assert.equal((await api('PUT', `/classes/${cls}/plan`, { zi, pasi: [{ icon: '🎬', text: 'X', minute: 1, link: '/lectie-animata.html?l=x&mod=predare&clasa=1&y=<script>' }] })).status, 400);
    // lecțiile cu două variante: linkul poate cere varianta (De bază / Completă)
    for (const nivel of ['complet', 'baza']) {
      r = await api('PUT', `/classes/${cls}/plan`, { zi, pasi: [{ icon: '🚀', text: 'Lecție: Înmulțim', minute: 15, link: `/lectie-animata.html?l=cl3-inmultire-cu-o-cifra&mod=predare&clasa=${cls}&nivel=${nivel}` }] });
      assert.equal(r.status, 200, `linkul cu &nivel=${nivel}`);
    }
    assert.equal((await api('PUT', `/classes/${cls}/plan`, { zi, pasi: [{ icon: '🎬', text: 'X', minute: 1, link: `/lectie-animata.html?l=cl3-verbul&mod=predare&clasa=${cls}&nivel=greu` }] })).status, 400);

    // ---------- lecțiile animate predate (Modul Predare) ----------
    r = await api('GET', `/classes/${cls}/lectii-predate`);
    assert.equal(r.status, 200);
    assert.equal(r.body.clasa.grade, 2);
    assert.ok(r.body.clasa.name, 'numele clasei, pentru titlul paginii');
    assert.deepEqual(r.body.predate, []);
    assert.equal((await api('POST', `/classes/${cls}/lectii-predate`, { lectie: '../x' })).status, 400);
    r = await api('POST', `/classes/${cls}/lectii-predate`, { lectie: 'peste-10' });
    assert.equal(r.status, 201);
    r = await api('POST', `/classes/${cls}/lectii-predate`, { lectie: 'peste-10' });
    assert.equal(r.status, 200, 'reluată în aceeași oră: o singură dată');
    assert.equal(r.body.predate[0].ori, 1);
    assert.equal(r.body.predate[0].complet, 0);
    // varianta Completă se notează (aceeași lecție, aceeași oră: tot o dată, dar ca Completă)
    r = await api('POST', `/classes/${cls}/lectii-predate`, { lectie: 'cl3-inmultire-cu-o-cifra', nivel: 'complet' });
    assert.equal(r.status, 201);
    assert.equal(r.body.predate.find((x) => x.lectie === 'cl3-inmultire-cu-o-cifra').complet, 1);
    r = await api('POST', `/classes/${cls}/lectii-predate`, { lectie: 'peste-10', nivel: 'complet' });
    assert.equal(r.status, 200);
    assert.equal(r.body.predate.find((x) => x.lectie === 'peste-10').ori, 1);
    assert.equal(r.body.predate.find((x) => x.lectie === 'peste-10').complet, 0, 'fără variantă Completă: rămâne De bază');
    assert.equal(one("SELECT nivel FROM class_lectii_predate WHERE class_id = ? AND lectie = 'cl3-inmultire-cu-o-cifra'", cls).nivel, 'complet');
    const altaClasa = one('SELECT id FROM classes WHERE org_id != ? LIMIT 1', org);
    if (altaClasa) assert.equal((await api('GET', `/classes/${altaClasa.id}/lectii-predate`)).status, 403);

    // ---------- fișa pentru ședință ----------
    r = await api('GET', `/students/${elevi[0]}/sedinta?zile=90`);
    assert.equal(r.status, 200);
    assert.equal(r.body.fise.length, 1);
    assert.equal(r.body.fise[0].stele.total, 1);
    assert.ok(r.body.antet.clasa);
    r = await api('GET', `/classes/${cls}/sedinta?zile=30`);
    assert.equal(r.body.fise.length, elevi.length);

    // observațiile se păstrează pe server: scrise de pe un calculator, se văd de pe altul și pe fișele clasei
    assert.equal((await api('PUT', `/students/${elevi[0]}/sedinta-nota`, { text: 'x'.repeat(3001) })).status, 400);
    r = await api('PUT', `/students/${elevi[0]}/sedinta-nota`, { text: 'Citește mult mai sigur.' });
    assert.equal(r.body.nota.text, 'Citește mult mai sigur.');
    r = await api('PUT', `/classes/${cls}/sedinta-nota`, { text: 'Vă mulțumim pentru sprijin!' });
    assert.ok(r.body.nota.cine);
    const altCalculator = client();
    await altCalculator('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' });
    r = await altCalculator('GET', `/students/${elevi[0]}/sedinta?zile=90`);
    assert.deepEqual([r.body.nota.text, r.body.fise[0].obs], ['Citește mult mai sigur.', 'Citește mult mai sigur.']);
    r = await altCalculator('GET', `/classes/${cls}/sedinta?zile=30`);
    assert.equal(r.body.nota.text, 'Vă mulțumim pentru sprijin!');
    assert.equal(r.body.fise.find((f) => f.elev.id === elevi[0]).obs, 'Citește mult mai sigur.');
    // un text gol o șterge
    r = await api('PUT', `/students/${elevi[0]}/sedinta-nota`, { text: '  ' });
    assert.equal(r.body.nota, null);
    // altă școală nu are acces
    if (altaClasa) assert.equal((await api('PUT', `/classes/${altaClasa.id}/sedinta-nota`, { text: 'x' })).status, 403);

    // ---------- comunitate ----------
    r = await api('POST', `/orgs/${org}/questions`, { grade: 2, subject: 'matematica', kind: 'alegere', prompt: 'Cât face 6 + 7?', answer: '13', wrong: ['12', '14'] });
    assert.equal(r.status, 201);
    const qid = r.body.question.id;
    assert.equal((await api('GET', `/comunitate/intrebari?orgId=${org}`)).body.questions.length, 0);
    r = await api('PUT', `/questions/${qid}/impartasita`, { da: true });
    assert.ok(r.body.shared_at);

    // o altă școală: o vede, îi pune inimă, o copiază o singură dată
    const alt = run("INSERT INTO organizations (name, email) VALUES ('Școala a doua', 'a-doua@scoala.ro')");
    const altOrg = Number(alt.lastInsertRowid);
    r = await api('GET', `/comunitate/intrebari?orgId=${org}`);
    assert.equal(r.body.questions.length, 1);
    assert.equal(r.body.questions[0].din_scoala_mea, true);
    assert.equal(r.body.questions[0].autor.endsWith('.'), true, 'doar inițiala numelui');
    r = await api('POST', `/comunitate/intrebari/${qid}/inima`);
    assert.deepEqual(r.body, { imi_place: true, likes: 1 });
    r = await api('POST', `/comunitate/intrebari/${qid}/inima`);
    assert.equal(r.body.likes, 0);
    assert.equal((await api('POST', `/comunitate/intrebari/${qid}/copiaza`, { orgId: org })).status, 400, 'deja în școala ta');
    assert.equal((await api('POST', `/comunitate/intrebari/${qid}/copiaza`, { orgId: altOrg })).status, 403, 'nu ești în cealaltă școală');
    run('UPDATE questions SET org_id = ? WHERE id = ?', altOrg, qid); // acum e a altei școli
    r = await api('POST', `/comunitate/intrebari/${qid}/copiaza`, { orgId: org });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    assert.equal(r.body.question.copiata_din, qid);
    assert.equal((await api('POST', `/comunitate/intrebari/${qid}/copiaza`, { orgId: org })).status, 400, 'a doua oară nu');
    r = await api('GET', `/comunitate/intrebari?orgId=${org}`);
    assert.equal(r.body.questions[0].copiata, true);
    assert.equal(r.body.questions[0].copii, 1);
    // retrasă: nu mai apare
    run('UPDATE questions SET org_id = ? WHERE id = ?', org, qid);
    await api('PUT', `/questions/${qid}/impartasita`, { da: false });
    assert.equal((await api('GET', `/comunitate/intrebari?orgId=${org}`)).body.questions.length, 0);

    // retragerea din comunitate: autorul și administratorul da, alt învățător nu
    await api('PUT', `/questions/${qid}/impartasita`, { da: true });
    assert.equal((await api('GET', `/comunitate/intrebari?orgId=${org}`)).body.questions[0].poate_retrage, true);
    const coleg = client();
    assert.equal((await coleg('POST', '/auth/login', { email: 'invatator1@scoala-demo.ro', password: 'demo1234' })).status, 200);
    r = await coleg('GET', '/comunitate/intrebari');
    assert.equal(r.body.questions[0].poate_retrage, false);
    assert.equal((await coleg('POST', `/comunitate/intrebari/${qid}/retrage`)).status, 403);
    const admin = client();
    assert.equal((await admin('POST', '/auth/login', { email: process.env.ADMIN_EMAIL || 'admin@jocuri-educative.ro', password: 'parola-admin' })).status, 200);
    r = await admin('GET', '/comunitate/intrebari');
    assert.equal(r.body.questions[0].poate_retrage, true);
    assert.equal((await admin('POST', `/comunitate/intrebari/${qid}/retrage`)).status, 200);
    assert.equal((await api('GET', `/comunitate/intrebari?orgId=${org}`)).body.questions.length, 0);
    assert.equal(one('SELECT active FROM questions WHERE id = ?', qid).active, 1, 'rămâne în școala autorului');
    await api('PUT', `/questions/${qid}/impartasita`, { da: true });
    assert.equal((await api('POST', `/comunitate/intrebari/${qid}/retrage`)).status, 200, 'și autorul o poate retrage');
    assert.equal((await api('POST', `/comunitate/intrebari/${qid}/retrage`)).status, 404, 'deja retrasă');
  } finally {
    server.close();
  }
});
