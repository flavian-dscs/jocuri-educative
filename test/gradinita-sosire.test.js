'use strict';
// 🚪 Sosirea, plecarea și „cine îl ia” la grădiniță (analiza pieței, grădinițe #4): același cod ca la after-school;
// familia adaugă persoane pe listă de pe pagina ei și le scoate doar pe cele adăugate de ea.
// ☀️ Dimineața grupei (grădinițe #5): ecranul de dimineață, fără nume și fără nimic salvat despre copii.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.GRADINITA;
delete process.env.AFTER_SCHOOL;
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

test('🚪 grădinița (de stat și privată): sosirea, plecarea, lista persoanelor, pagina părintelui', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': `10.4.0.${Math.floor(Math.random() * 250)}` }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const text = await res.text();
      let json = null;
      try { json = JSON.parse(text); } catch { /* nu e JSON */ }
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
    Produse.seteaza('gradinita', true);
    for (const privat of [0, 1]) {
      const orgId = Number(run("INSERT INTO organizations (name, type, privat) VALUES (?, 'gradinita', ?)", privat ? 'Grădinița privată Albinuța' : 'Grădinița cu PP nr. 3', privat).lastInsertRowid);
      const k = privat ? 'p' : 's';
      cont(`dir${k}@gs.ro`, 'Doina Director', orgId, 'director');
      const edId = cont(`ed${k}@gs.ro`, 'Elena Educatoare', orgId, 'profesor');
      cont(`ct${k}@gs.ro`, 'Ina Contabil', orgId, 'contabilitate');
      const dir = await intra(`dir${k}@gs.ro`);
      const ed = await intra(`ed${k}@gs.ro`);
      const ct = await intra(`ct${k}@gs.ro`);
      let r = await dir('POST', `/api/gradinita/${orgId}/grupe`, { nume: 'Grupa mare Albinuțele', nivel: 'mare', program: 'prelungit', educatoare: [edId] });
      assert.equal(r.status, 201, r.text);
      const gid = r.body.grupa.id;
      r = await dir('POST', `/api/gradinita/${orgId}/grupe/${gid}/copii`, { prenume: 'Ana', nume: 'Popa', varsta: 5 });
      assert.equal(r.status, 201, r.text);
      const copil = r.body.copil;
      const token = one('SELECT token FROM gr_copii WHERE id = ?', copil.id).token;
      const p = sesiune();

      // „Cine îl ia azi” de la familie (cererea există deja la grădiniță)
      assert.equal((await p('POST', `/api/gradinita/p/${token}/cereri`, { tip: 'preluare', text: 'Azi o ia bunica, Elena Popa, la 16.', semnatura: 'Mama' })).status, 201);

      const P = `/api/gradinita/${orgId}/grupe/${gid}/preluare`;
      r = await ed('GET', P);
      assert.equal(r.status, 200, r.text);
      let c0 = r.body.copii.find((c) => c.id === copil.id);
      assert.equal(c0.sosit_la, null);
      assert.deepEqual(c0.anuntat, ['Azi o ia bunica, Elena Popa, la 16.']);
      assert.ok(!('cnp' in c0) && !('data_nasterii' in c0));
      r = await ct('PUT', `${P}/${copil.id}`, { ce: 'sosire' });
      assert.equal(r.status, 403, 'contabilitatea doar vede');
      assert.equal(r.body.error, 'Sosirea și plecarea le notează educatoarea sau secretariatul.');
      assert.equal((await ed('PUT', `${P}/${copil.id}`, { ce: 'plecare', luat_de: 'Maria Popa' })).status, 400, 'întâi sosirea');
      r = await ed('PUT', `${P}/${copil.id}`, { ce: 'sosire', la: '07:55' });
      assert.equal(r.status, 200, r.text);
      assert.equal(r.body.copii.find((c) => c.id === copil.id).sosit_la, '07:55');
      assert.equal(one('SELECT prezent FROM gr_prezenta WHERE copil_id = ? AND zi = ?', copil.id, G.azi()).prezent, 1, 'sosirea îl trece prezent');
      r = await ed('GET', `/api/gradinita/${orgId}/grupe/${gid}/prezenta?zi=${G.azi()}`);
      assert.equal(r.body.copii.find((c) => c.id === copil.id).prezent, true, 'și în 📋 Prezența');

      // lista ținută de grădiniță: numele, cine este, telefonul (fără CNP sau dată de naștere)
      const L = `/api/gradinita/${orgId}/grupe/${gid}/copii/${copil.id}/persoane`;
      r = await ed('POST', L, { nume: 'Maria Popa', relatie: 'mama', telefon: '0722 111 222', cnp: '6200101123456', data_nasterii: '1990-01-01' });
      assert.equal(r.status, 201, r.text);
      assert.deepEqual(r.body.persoane.map((x) => [x.nume, x.relatie, x.telefon, x.de_familie]), [['Maria Popa', 'mama', '0722 111 222', undefined]]);
      assert.ok(!JSON.stringify(one('SELECT * FROM as_persoane WHERE copil_id = ?', copil.id)).includes('6200101123456'));
      assert.equal((await ed('POST', L, { nume: 'Maria' })).status, 400, 'numele și prenumele');
      assert.equal((await ed('POST', L, { nume: 'popa maria' })).status, 400, 'e deja pe listă');
      assert.equal((await ct('POST', L, { nume: 'Ion Pop' })).status, 403);

      // familia, de pe pagina ei: adaugă persoane și scoate doar ce a adăugat ea
      const PL = `/api/gradinita/p/${token}/persoane`;
      r = await p('POST', PL, { nume: 'Elena Popa', relatie: 'bunica', telefon: '0733 444 555' });
      assert.equal(r.status, 201, r.text);
      assert.deepEqual(r.body.persoane.map((x) => [x.nume, !!x.de_familie]), [['Maria Popa', false], ['Elena Popa', true]]);
      assert.ok(!r.text.includes('0722') && !r.text.includes('0733'), 'pe pagina deschisă prin link nu apar telefoane');
      const [mama, bunica] = r.body.persoane;
      r = await p('DELETE', `${PL}/${mama.id}`);
      assert.equal(r.status, 403, 'pe cea trecută de grădiniță o scoate doar grădinița');
      assert.match(r.body.error, /scrieți-i educatoarei/);
      assert.equal((await p('POST', PL, { nume: 'X' })).status, 400);
      assert.equal((await p('POST', '/api/gradinita/p/cod-gresit/persoane', { nume: 'Ion Pop' })).status, 404);
      r = await ed('GET', P);
      c0 = r.body.copii.find((c) => c.id === copil.id);
      assert.deepEqual(c0.persoane.map((x) => [x.nume, x.telefon, !!x.de_familie]), [['Maria Popa', '0722 111 222', false], ['Elena Popa', '0733 444 555', true]], 'educatoarea vede și telefonul, și cine a adăugat');

      // plecarea: din listă → autorizat; din afara listei → doar atenționare
      r = await ed('PUT', `${P}/${copil.id}`, { ce: 'plecare', luat_de: 'popa elena', la: '16:05' });
      assert.equal(r.status, 200, r.text);
      assert.equal(r.body.autorizat, true);
      assert.equal((await ed('PUT', `${P}/${copil.id}`, { ce: 'anuleaza_plecarea' })).status, 200);
      r = await ed('PUT', `${P}/${copil.id}`, { ce: 'plecare', luat_de: 'Ion Necunoscut', la: '16:10' });
      assert.equal(r.status, 200, 'nu se blochează');
      assert.equal(r.body.autorizat, false);

      // pagina părintelui: orele de azi, lista fără telefoane, fără teme (temele sunt doar la after-school)
      r = await p('GET', `/api/gradinita/p/${token}`);
      assert.equal(r.status, 200, r.text);
      assert.deepEqual(r.body.preluare.azi, { sosit_la: '07:55', plecat_la: '16:10', luat_de: 'Ion Necunoscut' });
      assert.deepEqual(r.body.preluare.teme, []);
      assert.ok(r.body.preluare.relatii.includes('bunica'));
      assert.ok(!r.text.includes('0722'));
      // familia își scoate persoana adăugată de ea
      r = await p('DELETE', `${PL}/${bunica.id}`);
      assert.equal(r.status, 200, r.text);
      assert.deepEqual(r.body.persoane.map((x) => x.nume), ['Maria Popa']);
      // un părinte de la alt copil nu atinge lista
      r = await dir('POST', `/api/gradinita/${orgId}/grupe/${gid}/copii`, { prenume: 'Luca', nume: 'Rusu', varsta: 5 });
      const alt = one('SELECT token FROM gr_copii WHERE id = ?', r.body.copil.id).token;
      assert.equal((await sesiune()('DELETE', `/api/gradinita/p/${alt}/persoane/${mama.id}`)).status, 404);
      // codul grădiniței nu merge pe after-school
      assert.equal((await p('POST', `/api/after-school/p/${token}/persoane`, { nume: 'Ion Pop' })).status, 404);
      // cel mult 8 persoane pe listă
      for (let i = 0; i < 7; i++) assert.equal((await p('POST', PL, { nume: `Persoana Numarul${'abcdefg'[i]}` })).status, 201);
      assert.equal((await p('POST', PL, { nume: 'Prea Multe' })).status, 400);
    }
  } finally { server.close(); }
});

test('🚪 portalul și pagina părintelui: fila „Sosire și plecare” e și la grădiniță', () => {
  const portal = fs.readFileSync(path.join(PUBLIC, 'js/centru/portal.js'), 'utf8');
  assert.match(portal, /preluare: true/);
  assert.match(portal, /\['sosire', '🚪 Sosire și plecare'\]/);
  const parinte = fs.readFileSync(path.join(PUBLIC, 'js/centru/parinte.js'), 'utf8');
  assert.match(parinte, /\/p\/\$\{encodeURIComponent\(cod\)\}\/persoane/);
  assert.match(parinte, /\+ Adaugă o persoană/);
  assert.ok(!/AS \? A\.pentruParinte/.test(fs.readFileSync(path.join(__dirname, '..', 'server/routes/gradinita.js'), 'utf8')), 'pagina părintelui are preluarea la ambele produse');
});

test('☀️ Dimineața grupei: calendarul, vremea, fețele de numărat; fără nume, fără nimic salvat', async () => {
  const sursa = fs.readFileSync(path.join(PUBLIC, 'js/centru/dimineata.js'), 'utf8');
  for (const e of ['☀️', '⛅', '🌧️', '❄️', '💨']) assert.ok(sursa.includes(e), `vremea: ${e}`);
  assert.ok(!/prenume|numeCopil|api\.(post|put|del)|localStorage|sessionStorage/.test(sursa), 'fără nume de copii, fără salvare');
  assert.equal((sursa.match(/api\.get\(/g) || []).length, 1, 'de la server: doar prezența de azi (numărul)');
  assert.match(sursa, /c\.filter\(\(x\) => x\.prezent\)\.length/);
  assert.ok(!/[şţŞŢ]/.test(sursa), 'diacritice cu virgulă');
  assert.match(sursa, /Câți suntem azi\?/);
  assert.match(sursa, /🖥️ Arată copiilor/);
  assert.match(sursa, /🎲 Jocul grupei/);
  const portal = fs.readFileSync(path.join(PUBLIC, 'js/centru/portal.js'), 'utf8');
  assert.match(portal, /btn\('☀️ Dimineața grupei'/);
  assert.match(portal, /import\('\.\/dimineata\.js'\)\.then\(\(m\) => m\.pentruGrupa\(/);
  const css = fs.readFileSync(path.join(PUBLIC, 'css/centru.css'), 'utf8');
  for (const c of ['.dm-fete', '.dm-fata', '.dm-zi']) assert.ok(css.includes(c), c);
  // calendarul și textul vremii (funcții fără DOM)
  // (fișierul e un modul pentru browser: îl încărcăm fără ui.js, care face elemente DOM)
  const fara = sursa.replace(/^import \{ h \} from '\.\.\/ui\.js';$/m, 'const h = () => null;').replace(/^import \{ api \} from '\.\/api\.js';$/m, 'const api = {};');
  assert.notEqual(fara, sursa);
  const { calendar, textVreme, EMOTII } = await import(`data:text/javascript,${encodeURIComponent(fara)}`);
  let c = calendar('2026-12-29');
  assert.deepEqual([c.zi_sapt, c.ieri, c.maine, c.data, c.anotimp, c.zi_scoala], ['marți', 'luni', 'miercuri', '29 decembrie 2026', 'iarnă', 2]);
  c = calendar('2027-03-01');
  assert.deepEqual([c.zi_sapt, c.ieri, c.anotimp, c.zi_scoala], ['luni', 'duminică', 'primăvară', 1]);
  assert.equal(calendar('2027-01-02').zi_scoala, 1, 'sâmbăta: ideea de luni');
  assert.equal(calendar('2027-07-15').anotimp, 'vară');
  assert.equal(calendar('2026-10-15').anotimp, 'toamnă');
  assert.equal(textVreme([]), '');
  assert.equal(textVreme(['soare']), 'Azi: ☀️ e soare.');
  assert.equal(textVreme(['ploaie', 'vant']), 'Azi: 🌧️ plouă și 💨 bate vântul.');
  assert.equal(EMOTII.length, 5);
});
