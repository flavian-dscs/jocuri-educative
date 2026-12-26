'use strict';
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, all, run } = require('../server/db');

test('legătura cu părinții: anunțuri, mesaje, cereri, cine vede ce, notificări în aplicația familiei', async () => {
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
    return async (method, url, body) => {
      const res = await fetch(root + '/api' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: res.headers.get('content-type')?.includes('json') ? await res.json() : await res.text() };
    };
  };
  const login = async (email) => {
    const s = sesiune();
    assert.equal((await s('POST', '/auth/login', { email, password: 'demo1234' })).status, 200);
    return s;
  };
  try {
    const inv = await login('invatatoare@scoala-demo.ro'); // învățătoarea clasei a II-a A
    const profesor = await login('profesor@scoala-demo.ro'); // predă la a II-a A
    const strain = await login('diriginte@scoala-demo.ro');
    const director = await login('director@scoala-demo.ro');
    const secretar = await login('secretariat@scoala-demo.ro');
    const contabil = await login('contabil@scoala-demo.ro');
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const c2 = one('SELECT * FROM classes WHERE org_id = ? AND grade = 2', org);
    const elevi = all('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY id', c2.id);
    const tok = 'x'.repeat(10) + 'LegaturaTest01';
    run('UPDATE students SET parent_token = ? WHERE id = ?', tok, elevi[0].id);
    const fam = sesiune();

    // familia din aplicație (cont de părinte legat de copilul de la școală) primește vestea
    const pid = Number(run("INSERT INTO parents (email, name, email_pref) VALUES ('parinte-lp@test.ro', 'Părinte', 'niciodata')").lastInsertRowid);
    run('INSERT INTO family_children (parent_id, student_id) VALUES (?, ?)', pid, elevi[0].id);

    // cine vede pagina
    assert.equal((await sesiune()('GET', `/classes/${c2.id}/legatura`)).status, 401);
    assert.equal((await strain('GET', `/classes/${c2.id}/legatura`)).status, 403);
    let r = await inv('GET', `/classes/${c2.id}/legatura`);
    assert.equal(r.status, 200);
    assert.equal(r.body.poate_anunt, true);
    assert.equal(r.body.poate_mesaje, true);
    assert.equal(r.body.familii.elevi, elevi.length);
    r = await profesor('GET', `/classes/${c2.id}/legatura`);
    assert.equal(r.body.poate_anunt, false, 'profesorul clasei nu trimite anunțuri');
    assert.equal(r.body.poate_mesaje, true, 'dar vede mesajele familiilor');
    r = await director('GET', `/classes/${c2.id}/legatura`);
    assert.equal(r.body.poate_mesaje, false, 'directorul nu citește mesajele unei clase care are învățător');
    assert.equal((await director('GET', `/classes/${c2.id}/legatura/elevi/${elevi[0].id}`)).status, 403);

    // anunțul clasei
    assert.equal((await profesor('POST', `/classes/${c2.id}/anunturi`, { titlu: 'Ședință', text: 'Joi la 17.' })).status, 403);
    assert.equal((await inv('POST', `/classes/${c2.id}/anunturi`, { titlu: '', text: 'x' })).status, 400);
    r = await inv('POST', `/classes/${c2.id}/anunturi`, { titlu: 'Ședința cu părinții', text: 'Joi, la ora 17:00, în sala clasei.', important: true });
    assert.equal(r.status, 201);
    const aid = r.body.anunt.id;
    assert.equal(r.body.anunt.total, elevi.length);
    assert.equal(r.body.anunt.citite, 0);
    const notif = one("SELECT * FROM notificari WHERE parent_id = ? AND kind = 'scoala' ORDER BY id DESC", pid);
    assert.ok(notif && notif.title.includes('Ședința cu părinții'), 'părintele din aplicație primește anunțul');

    // familia: pagina școlii pe linkul pentru părinți
    assert.equal((await fam('GET', '/parinte/linkgresitlinkgresit123/scoala')).status, 404);
    r = await fam('GET', `/parinte/${tok}/scoala`);
    assert.equal(r.status, 200);
    assert.equal(r.body.anunturi[0].titlu, 'Ședința cu părinții');
    assert.equal(r.body.anunturi[0].important, true);
    assert.ok(r.body.noi >= 1);
    assert.ok(r.body.tipuri.some((t) => t.cheie === 'adeverinta' && t.catre === 'secretariat'));
    assert.equal((await fam('POST', `/parinte/${tok}/anunturi/${aid}/citit`, {})).status, 200);
    r = await inv('GET', `/classes/${c2.id}/anunturi/${aid}/citiri`);
    assert.equal(r.body.elevi.filter((e) => e.citit_la).length, 1);
    assert.equal(r.body.elevi.find((e) => e.citit_la).id, elevi[0].id);

    // mesajele
    assert.equal((await fam('POST', `/parinte/${tok}/mesaje`, { text: ' ' })).status, 400);
    r = await fam('POST', `/parinte/${tok}/mesaje`, { text: 'Bună ziua! Andrei va întârzia mâine.\nMulțumim!', semnatura: 'Mama lui Andrei' });
    assert.equal(r.status, 201);
    assert.equal(r.body.mesaje.length, 1);
    assert.equal(r.body.mesaje[0].text, 'Bună ziua! Andrei va întârzia mâine.\nMulțumim!', 'rândurile noi rămân');
    assert.equal((await fam('POST', `/parinte/${tok}/mesaje`, { text: 'Încă unul' })).status, 429, 'nu două mesaje în 3 secunde');
    assert.equal((await inv('GET', `/classes/${c2.id}/legatura/noi`)).body.noi, 1);
    assert.equal((await director('GET', `/classes/${c2.id}/legatura/noi`)).body.noi, 0);
    r = await inv('GET', `/classes/${c2.id}/legatura`);
    assert.equal(r.body.conversatii[0].student_id, elevi[0].id, 'discuția cu mesaj necitit e prima');
    assert.equal(r.body.conversatii[0].necitite, 1);
    r = await inv('GET', `/classes/${c2.id}/legatura/elevi/${elevi[0].id}`);
    assert.equal(r.body.mesaje[0].semnatura, 'Mama lui Andrei');
    assert.equal((await inv('GET', `/classes/${c2.id}/legatura/noi`)).body.noi, 0, 'deschis = citit');
    r = await profesor('POST', `/classes/${c2.id}/legatura/elevi/${elevi[0].id}/mesaje`, { text: 'Am notat, mulțumesc!' });
    assert.equal(r.status, 201);
    assert.equal(r.body.mesaje.at(-1).din, 'scoala');
    assert.ok(one("SELECT 1 AS x FROM notificari WHERE parent_id = ? AND kind = 'scoala' AND title LIKE '💬 Mesaj de la%'", pid));
    r = await fam('GET', `/parinte/${tok}/scoala`);
    assert.equal(r.body.mesaje.at(-1).text, 'Am notat, mulțumesc!');
    assert.ok(r.body.noi >= 1);
    await fam('POST', `/parinte/${tok}/scoala/vazut`, {});
    assert.equal((await inv('GET', `/classes/${c2.id}/legatura/elevi/${elevi[0].id}`)).body.mesaje.at(-1).citit, true, 'școala vede că familia a citit');
    // un elev din altă clasă nu se deschide pe clasa aceasta
    const altul = one('SELECT id FROM students WHERE org_id = ? AND class_id != ? AND active = 1', org, c2.id);
    assert.equal((await inv('GET', `/classes/${c2.id}/legatura/elevi/${altul.id}`)).status, 404);

    // mesajele oprite de învățător
    assert.equal((await profesor('PUT', `/classes/${c2.id}/legatura/setari`, { mesaje: false })).status, 403);
    assert.equal((await inv('PUT', `/classes/${c2.id}/legatura/setari`, { mesaje: false, program: 'Răspund în zilele de școală.' })).status, 200);
    run("UPDATE lp_mesaje SET created_at = datetime('now', '-1 minute')");
    assert.equal((await fam('POST', `/parinte/${tok}/mesaje`, { text: 'Se mai poate?' })).status, 403);
    r = await fam('GET', `/parinte/${tok}/scoala`);
    assert.equal(r.body.mesaje_pornite, false);
    assert.equal(r.body.program, 'Răspund în zilele de școală.');
    await inv('PUT', `/classes/${c2.id}/legatura/setari`, { mesaje: true });

    // cererile: învoire către învățător
    assert.equal((await fam('POST', `/parinte/${tok}/cereri`, { tip: 'invoire', de: '2027-01-20', pana: '2027-01-19', text: 'Programare la medic' })).status, 400);
    assert.equal((await fam('POST', `/parinte/${tok}/cereri`, { tip: 'necunoscut', text: 'x y z' })).status, 400);
    r = await fam('POST', `/parinte/${tok}/cereri`, { tip: 'invoire', de: '2027-01-20', pana: '2027-01-21', text: 'Programare la medicul stomatolog.', semnatura: 'Tatăl lui Andrei' });
    assert.equal(r.status, 201);
    const invoire = r.body.cereri[0];
    assert.equal(invoire.catre, 'invatator');
    assert.equal(invoire.stare, 'noua');
    assert.equal((await inv('GET', `/classes/${c2.id}/legatura/noi`)).body.noi, 1);
    assert.equal((await inv('PUT', `/classes/${c2.id}/cereri/${invoire.id}`, { stare: 'respinsa', raspuns: '' })).status, 400, 'un refuz se explică');
    r = await inv('PUT', `/classes/${c2.id}/cereri/${invoire.id}`, { stare: 'rezolvata', raspuns: 'Aprobat. Vă rog să aduceți și scutirea.' });
    assert.equal(r.status, 200);
    assert.equal(r.body.cerere.stare, 'rezolvata');
    r = await fam('GET', `/parinte/${tok}/scoala`);
    assert.equal(r.body.cereri[0].raspuns, 'Aprobat. Vă rog să aduceți și scutirea.');
    assert.equal(r.body.cereri[0].vazut_familie, false);

    // cererea de adeverință ajunge direct la secretariat; învățătorul nu o vede ca deschisă
    r = await fam('POST', `/parinte/${tok}/cereri`, { tip: 'adeverinta', text: 'Pentru medicul de familie.' });
    const adev = r.body.cereri[0];
    assert.equal(adev.catre, 'secretariat');
    assert.equal((await contabil('GET', `/orgs/${org}/legatura`)).status, 403);
    assert.equal((await inv('GET', `/orgs/${org}/legatura`)).status, 403);
    r = await secretar('GET', `/orgs/${org}/legatura`);
    assert.equal(r.status, 200);
    assert.equal(r.body.poate_anunt, false);
    assert.equal(r.body.noi, 1);
    assert.equal(r.body.cereri[0].elev.includes(elevi[0].first_name), true);
    assert.equal((await secretar('GET', `/orgs/${org}/legatura/noi`)).body.noi, 1);
    // adeverința emisă din pagina de adeverințe se leagă de cerere
    const modele = (await secretar('GET', `/orgs/${org}/adeverinte-elevi`)).body.modele;
    r = await secretar('POST', `/orgs/${org}/adeverinte-elevi`, { model: modele[0].cheie, scop: 'medicul de familie', elevi: [elevi[0].id] });
    assert.equal(r.status, 201);
    const emisa = r.body.adeverinte[0];
    assert.ok(emisa.id && emisa.student_id === elevi[0].id);
    assert.equal((await secretar('PUT', `/orgs/${org}/cereri/${adev.id}`, { stare: 'rezolvata', adeverinta_id: 999999 })).status, 400);
    r = await secretar('PUT', `/orgs/${org}/cereri/${adev.id}`, { stare: 'rezolvata', raspuns: `Adeverința nr. ${emisa.numar} este gata.`, adeverinta_id: emisa.id });
    assert.equal(r.status, 200);
    assert.equal(r.body.cerere.adeverinta_id, emisa.id);

    // „altă cerere” trimisă de învățător la secretariat
    r = await fam('POST', `/parinte/${tok}/cereri`, { tip: 'alta', text: 'Ne mutăm, ce acte ne trebuie pentru transfer?' });
    const alta = r.body.cereri[0];
    r = await inv('PUT', `/classes/${c2.id}/cereri/${alta.id}`, { catre: 'secretariat', nota: 'Transfer la altă școală.' });
    assert.equal(r.body.trimisa, true);
    r = await secretar('GET', `/orgs/${org}/legatura`);
    assert.ok(r.body.cereri.some((c) => c.id === alta.id && c.text.includes('Nota învățătorului: Transfer')));
    assert.equal((await inv('PUT', `/classes/${c2.id}/cereri/${alta.id}`, { stare: 'rezolvata' })).status, 404, 'nu mai e a învățătorului');

    // anunțul pentru toată școala: doar directorul
    assert.equal((await inv('POST', `/orgs/${org}/anunturi`, { titlu: 'Vacanță', text: 'Școala e închisă vineri.' })).status, 403);
    assert.equal((await secretar('POST', `/orgs/${org}/anunturi`, { titlu: 'Vacanță', text: 'Școala e închisă vineri.' })).status, 403);
    r = await director('POST', `/orgs/${org}/anunturi`, { titlu: 'Zi liberă vineri', text: 'Vineri, școala este închisă.' });
    assert.equal(r.status, 201);
    assert.ok(r.body.anunt.total > elevi.length, 'ajunge la familiile tuturor claselor');
    r = await fam('GET', `/parinte/${tok}/scoala`);
    assert.equal(r.body.anunturi[0].titlu, 'Zi liberă vineri');
    assert.equal(r.body.anunturi[0].scoala, true);
    r = await inv('GET', `/classes/${c2.id}/legatura`);
    assert.ok(r.body.anunturi.some((a) => a.scoala && a.titlu === 'Zi liberă vineri'), 'învățătorul vede și anunțul școlii');
    assert.equal((await director('DELETE', `/orgs/${org}/anunturi/${r.body.anunturi[0].id}`)).status, 200);
    assert.equal((await inv('DELETE', `/classes/${c2.id}/anunturi/${aid}`)).status, 200);

    // familia din aplicație vede butonul „🏫 Școala” cu numărul lucrurilor noi
    const noi = require('../server/routes/legatura').noiFamilie(one('SELECT * FROM students WHERE id = ?', elevi[0].id));
    assert.ok(noi >= 1);

    // limitele: cel mult 10 cereri pe zi de la o familie
    for (let i = 0; i < 7; i++) await fam('POST', `/parinte/${tok}/cereri`, { tip: 'discutie', text: `Discuție ${i}` });
    assert.equal((await fam('POST', `/parinte/${tok}/cereri`, { tip: 'discutie', text: 'Încă una' })).status, 429);

    // ce e mai vechi de 400 de zile se șterge
    run("UPDATE lp_mesaje SET created_at = datetime('now', '-401 days')");
    require('../server/routes/legatura').curata();
    assert.equal(one('SELECT COUNT(*) AS n FROM lp_mesaje').n, 0);
  } finally {
    server.close();
  }
});
