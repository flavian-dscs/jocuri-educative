'use strict';
// 🎒 After-school-ul: produs separat (tipul after_school, comutatorul AFTER_SCHOOL, pagina /after-school), pe același
// nucleu ca grădinița, cu cuvintele lui (administrator, animator, recepție), clasa și școala copilului, fără hrana pe
// lună și fără biroul școlii. Un after-school nu se deschide prin rutele grădiniței și nici invers. Manualul lui e separat.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.AFTER_SCHOOL;
delete process.env.GRADINITA;
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const G = require('../server/gradinita');
const Produse = require('../server/produse');

const PUBLIC = path.join(__dirname, '..', 'public');
const citeste = (f) => fs.readFileSync(path.join(PUBLIC, f), 'utf8');

test('clasa din Excel: CP, pregătitoare, cifre romane și arabe; la after-school vârsta nu contează', () => {
  assert.deepEqual(['CP', 'pregătitoare', 'clasa I', 'a II-a', 'III', '4', 'a V-a', ''].map(G.clasaDinText), [0, 0, 1, 2, 3, 4, null, null]);
  const r = G.citesteImport('Nume\tPrenume\tClasa\tȘcoala\tVârsta\nPopa\tAna\ta II-a\tȘcoala nr. 5\t8\nRusu\tLuca\tCP\t\t6', 'after_school');
  assert.deepEqual(r.erori, [], 'vârsta 8 nu e o eroare la after-school');
  assert.deepEqual(r.copii.map((c) => [c.prenume, c.clasa, c.scoala, c.varsta]), [['Ana', 2, 'Școala nr. 5', null], ['Luca', 0, '', null]]);
  assert.equal(G.textAS('Doar directorul și secretariatul. Educatoarea grupei.'), 'Doar administratorul și recepția. Animatorul grupei.');
});

test('manualul after-school-ului: separat, articole complete, butoanele scrise ca pe ecranul after-school-ului', async () => {
  const manual = require('../server/manual');
  const as = manual.articole('after_school');
  assert.ok(as.length >= 6 && as.every((a) => a.id.startsWith('after-school-')));
  for (const p of ['scoala', 'familie', 'gradinita']) assert.ok(!manual.articole(p).some((a) => a.id.startsWith('after-school-')), p);
  assert.ok(!/art-after-school/.test(citeste('js/manual/index.js')), 'manualul școlii nu îl încarcă');
  const tx = G.textAS; // aceeași listă ca în browser (public/js/centru/cuvinte.js)
  const surse = tx(['js/centru/portal.js', 'js/centru/parinte.js'].map(citeste).join('\n'));
  const lipsa = [];
  for (const a of as) {
    assert.ok(/^after-school-[a-z-]+$/.test(a.id) && /\?$/.test(a.titlu), a.id);
    assert.ok(a.roluri.length && a.roluri.every((r) => ['director', 'profesor', 'secretariat', 'contabilitate', 'parinte'].includes(r)), a.id);
    assert.ok(!/educatoar|grădiniț/i.test(JSON.stringify(a)), `${a.id}: cuvinte de grădiniță`);
    for (const p of [...a.pasi, ...a.note]) for (const m of p.matchAll(/\*\*(.+?)\*\*/g)) if (!surse.includes(m[1])) lipsa.push(`${a.id}: „${m[1]}”`);
  }
  assert.deepEqual(lipsa, [], 'butoane din articole care nu sunt în portalul after-school-ului');
  assert.match(citeste('js/centru/portal.js'), /import\('\.\.\/manual\/art-after-school\.js'\)/);
  // pagina after-school-ului nu cere nimic din js/gradinita/ (nici din școală: testul din produse-gradinita.test.js)
  assert.ok(!/js\/gradinita\//.test(citeste('after-school.html')));
  assert.match(citeste('js/after-school/app.js'), /import '\.\.\/centru\/portal\.js'/);
});

test('portalul after-school-ului: comutatorul, rolurile, copiii cu clasa și școala, separarea de grădiniță, părintele', async () => {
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
      const text = await res.text();
      let json = null;
      try { json = JSON.parse(text); } catch {}
      return { status: res.status, body: json, text };
    };
  };
  const cont = (email, nume, orgId, rol) => {
    const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", email, nume, hashPassword('parola123')).lastInsertRowid);
    run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', orgId, id, rol);
    return id;
  };
  const intra = async (email) => { const s = sesiune(); assert.equal((await s('POST', '/api/auth/login', { email, password: 'parola123' })).status, 200); return s; };
  try {
    assert.equal(Produse.pornit('after_school'), false, 'oprit implicit');
    const orgId = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Ghiocel', 'after_school')").lastInsertRowid);
    const grId = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița nr. 2', 'gradinita')").lastInsertRowid);
    cont('adm@as.ro', 'Ana Administrator', orgId, 'director');
    const anId = cont('an@as.ro', 'Radu Animator', orgId, 'profesor');
    const adm = await intra('adm@as.ro');
    const an = await intra('an@as.ro');

    // oprit: portalul nu se deschide; pornit: da
    assert.equal((await adm('GET', `/api/after-school/${orgId}`)).status, 403);
    let r = await adm('GET', '/api/after-school/eu');
    assert.equal(r.body.pornit, false);
    assert.deepEqual(r.body.gradinite.map((o) => [o.id, o.eticheta, o.deschisa]), [[orgId, 'Administrator', false]]);
    Produse.seteaza('after_school', true);
    r = await adm('GET', `/api/after-school/${orgId}`);
    assert.equal(r.status, 200);
    assert.equal(r.body.gradinita.eticheta, 'Administrator');
    assert.equal(r.body.gradinita.tip, 'after_school');
    assert.deepEqual(Object.keys(r.body.mese), ['pranz', 'gustare_dupa'], 'prânzul și gustarea');
    assert.equal(r.body.clase.length, 5);
    assert.ok(!/educatoar/i.test(JSON.stringify(r.body.tipuri)), 'cererile vorbesc despre animator');
    assert.equal((await an('GET', `/api/after-school/${orgId}`)).body.gradinita.eticheta, 'Animator');
    // separarea: un after-school nu se deschide prin rutele grădiniței și invers
    assert.equal((await adm('GET', `/api/gradinita/${orgId}`)).status, 404);
    assert.equal((await adm('GET', `/api/after-school/${grId}`)).status, 404);
    assert.deepEqual((await adm('GET', '/api/gradinita/eu')).body.gradinite, []);
    // mesajele de eroare cu cuvintele after-school-ului
    r = await an('POST', `/api/after-school/${orgId}/grupe`, { nume: 'X' });
    assert.equal(r.status, 403);
    assert.equal(r.body.error, 'Doar administratorul și recepția pot face asta.');

    // grupa (fără nivel de grădiniță) și copiii cu clasa și școala
    r = await adm('POST', `/api/after-school/${orgId}/grupe`, { nume: 'Grupa CP–II', nivel: 'mica', program: 'prelungit', educatoare: [anId] });
    assert.equal(r.status, 201);
    const gid = r.body.grupa.id;
    assert.equal(r.body.grupa.nivel_text, 'Grupa after-school');
    assert.equal(one('SELECT nivel FROM gr_grupe WHERE id = ?', gid).nivel, 'combinata');
    r = await adm('POST', `/api/after-school/${orgId}/grupe/${gid}/copii`, { prenume: 'Ana', nume: 'Popa', clasa: '2', scoala: 'Școala nr. 5', varsta: 8 });
    assert.equal(r.status, 201);
    const copil = r.body.copil;
    assert.deepEqual([copil.clasa, copil.clasa_text, copil.scoala, copil.varsta], [2, 'clasa a II-a', 'Școala nr. 5', null]);
    assert.match(copil.link, /^\/after-school\/p\//);
    assert.equal((await adm('POST', `/api/after-school/${orgId}/grupe/${gid}/copii`, { prenume: 'Bob', clasa: 7 })).status, 400);
    r = await adm('POST', `/api/after-school/${orgId}/grupe/${gid}/import`, { text: 'Prenume;Nume;Clasa;Școala\nLuca;Rusu;CP;Școala nr. 5\nEva;Ene;III;', confirm: true });
    assert.equal(r.status, 201, r.text);
    r = await an('GET', `/api/after-school/${orgId}/grupe/${gid}`);
    assert.equal(r.status, 200);
    assert.deepEqual(r.body.copii.map((c) => [c.prenume, c.clasa_text]).sort(), [['Ana', 'clasa a II-a'], ['Eva', 'clasa a III-a'], ['Luca', 'clasa pregătitoare']]);
    r = await adm('PUT', `/api/after-school/${orgId}/grupe/${gid}/copii/${copil.id}`, { clasa: 3, scoala: 'Școala nr. 7' });
    assert.equal(r.status, 200);
    assert.deepEqual([r.body.copil.clasa, r.body.copil.scoala], [3, 'Școala nr. 7']);
    // biletele duc la pagina after-school-ului
    r = await adm('GET', `/api/after-school/${orgId}/grupe/${gid}/bilete`);
    assert.ok(r.body.bilete.every((b) => b.link.includes('/after-school/p/')));
    // hrana pe lună și porțiile sunt doar la grădiniță
    assert.equal((await adm('GET', `/api/after-school/${orgId}/hrana/portii`)).status, 404);

    // pagina părintelui: fără cont, fără „cât aveți de plată”, meniul cu prânzul și gustarea
    const token = one('SELECT token FROM gr_copii WHERE id = ?', copil.id).token;
    const p = sesiune();
    r = await p('GET', `/api/after-school/p/${token}`);
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.plata, null);
    assert.deepEqual(r.body.meniu.zile[0].mese.map((m) => m.masa), ['pranz', 'gustare_dupa']);
    assert.ok(!/educatoar/i.test(JSON.stringify(r.body.tipuri)));
    assert.equal((await p('GET', `/api/gradinita/p/${token}`)).status, 404, 'codul nu merge pe pagina grădiniței');
    r = await p('POST', `/api/after-school/p/${token}/cereri`, { tip: 'preluare', text: 'Azi o ia bunica la 17.', semnatura: 'Mama' });
    assert.equal(r.status, 201);

    // paginile
    for (const url of ['/after-school', '/after-school/grupa/3', `/after-school/p/${token}`]) {
      const pg = await p('GET', url);
      assert.equal(pg.status, 200, url);
      assert.ok(pg.text.includes('js/after-school/app.js'), url);
    }

    // demo: îl face administratorul platformei; se deschide și cu produsul oprit
    Produse.seteaza('after_school', false);
    const admin = sesiune();
    assert.equal((await admin('POST', '/api/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' })).status, 200);
    assert.equal((await adm('POST', '/api/after-school/demo')).status, 403);
    r = await admin('POST', '/api/after-school/demo');
    assert.equal(r.status, 200, r.text);
    const demo = r.body.org.id;
    assert.equal(one('SELECT type FROM organizations WHERE id = ?', demo).type, 'after_school');
    r = await admin('GET', `/api/after-school/${demo}`);
    assert.equal(r.status, 200);
    assert.equal(r.body.grupe.length, 2);
    assert.ok(r.body.grupe.every((g) => g.copii === 12));
    assert.equal((await admin('POST', '/api/after-school/demo')).status, 200, 'se reface');
    assert.equal(one("SELECT COUNT(*) AS n FROM organizations WHERE type = 'after_school' AND demo = 1").n, 1);
  } finally {
    server.close();
  }
});
