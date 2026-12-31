'use strict';
// 🎒 Legăturile after-school-ului (SARCINI r. 323, 457, 585): 🔑 codul temei scris de animator, ✉️ „Invită învățătoarea”,
// 🔔 codul de o zi trimis familiei ca notificare, 📚 „Continuați acasă” din cardul centrului, ▦ QR-ul codului de predare;
// plus 📘 căutarea din manualul grădiniței și after-school-ului și „Ce e nou” (doar citit din datele existente).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server/index');
const { one, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const Produse = require('../server/produse');
const G = require('../server/gradinita');
const A = require('../server/after-school');
const SC = require('../server/as-scoala');
const NF = require('../server/notificari-familii');
const CC = require('../server/centru-cod');

let server;
let root;
const sesiune = () => {
  let cookie = '';
  return async (method, url, body) => {
    const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.8.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    const text = await res.text();
    let json = null;
    try { json = JSON.parse(text); } catch {}
    return { status: res.status, body: json, text };
  };
};
const intra = async (email, org, rol) => {
  const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", email, email, hashPassword('parola123')).lastInsertRowid);
  run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', org, id, rol);
  const s = sesiune();
  assert.equal((await s('POST', '/api/auth/login', { email, password: 'parola123' })).status, 200);
  return s;
};

test.before(async () => {
  server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  root = `http://localhost:${server.address().port}`;
  Produse.seteaza('after_school', true);
});
test.after(() => { Produse.seteaza('after_school', false); server.close(); });

test('🔑 codul temei și ✉️ invitația învățătoarei, din portalul after-school-ului', async () => {
  const scoala = Number(run("INSERT INTO organizations (name, type) VALUES ('Școala 1', 'scoala')").lastInsertRowid);
  const clasa = Number(run("INSERT INTO classes (org_id, grade, school_year) VALUES (?, 2, '2026-2027')", scoala).lastInsertRowid);
  run("INSERT INTO homework (org_id, class_id, code, title, grade, subjects, due_on) VALUES (?, ?, 'K7P2QM', 'Adunări până la 100', 2, '[\"matematica\"]', '2027-01-08')", scoala, clasa);
  run("INSERT INTO homework (org_id, class_id, code, title, grade, active) VALUES (?, ?, 'VECHE1', 'Tema închisă', 2, 0)", scoala, clasa);
  const t = SC.temaDupaCod(' k7p2-qm ');
  assert.deepEqual({ ...t, lectii: undefined }, { cod: 'K7P2QM', titlu: 'Adunări până la 100', lectii: undefined, materii: t.materii, materie_as: 'matematica', termen: '2027-01-08', link: '/tema/K7P2QM' });
  assert.ok(Object.keys(t).every((k) => ['cod', 'titlu', 'lectii', 'materii', 'materie_as', 'termen', 'link'].includes(k)), 'nimic despre elevi sau rezultate');
  for (const rau of ['VECHE1', 'ABC', 'NUEXISTA']) assert.throws(() => SC.temaDupaCod(rau), /Nu am găsit tema/);

  const as = Number(run("INSERT INTO organizations (name, type) VALUES ('Ghiozdanul', 'after_school')").lastInsertRowid);
  const an = await intra('an@as.ro', as, 'profesor');
  const contabil = await intra('cont@as.ro', as, 'contabilitate');
  let r = await an('GET', `/api/after-school/${as}/tema-cod/K7P2QM`);
  assert.equal(r.status, 200, r.text);
  assert.equal(r.body.titlu, 'Adunări până la 100');
  assert.equal((await an('GET', `/api/after-school/${as}/tema-cod/ZZZZZZ`)).status, 404);
  assert.equal((await contabil('GET', `/api/after-school/${as}/tema-cod/K7P2QM`)).status, 403);
  // invitația: fără emailuri pornite, linkul se dă de mână; e o invitație de colegi, cu after-school-ul în jurnal
  assert.equal((await an('POST', `/api/after-school/${as}/invita-invatatoarea`, { email: 'nu-e-email' })).status, 400);
  r = await an('POST', `/api/after-school/${as}/invita-invatatoarea`, { email: 'ana@scoala.ro', nume: 'Ana Pop', centru: { id: 999, name: 'Altul' } });
  assert.equal(r.status, 201, r.text);
  assert.match(r.body.link, /\/invitatie\/|\?invitatie=|invit/i);
  assert.equal((await contabil('POST', `/api/after-school/${as}/invita-invatatoarea`, { email: 'b@scoala.ro' })).status, 403);
});

test('🔔 codul de o zi ajunge la familie (doar la after-school) și pleacă odată cu codul', () => {
  const as = Number(run("INSERT INTO organizations (name, type) VALUES ('AS Cod', 'after_school')").lastInsertRowid);
  const gr = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel) VALUES (?, 'Grupa CP', 'combinata')", as).lastInsertRowid);
  const id = Number(run("INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, token, clasa) VALUES (?, ?, 'Ana', 'Pop', 'tokenCodZi000000000000001', 2)", as, gr).lastInsertRowid);
  const c = one('SELECT c.*, o.type AS org_tip FROM gr_copii c JOIN organizations o ON o.id = c.org_id WHERE c.id = ?', id);
  A.codZiNou(c, { nume: 'Dan Ionescu', relatie: '' });
  const cod = one('SELECT * FROM as_cod_zi WHERE copil_id = ?', id);
  const n = NF.lista(`c:${id}`);
  assert.equal(n.length, 1);
  assert.equal(n[0].tip, 'predare');
  assert.match(n[0].titlu, new RegExp(`Dan Ionescu: ${cod.cod}$`));
  assert.ok(NF.tipuriFamilie(`c:${id}`).some((t) => t.id === 'predare'), 'tipul se poate opri din preferințe');
  A.stergeCodZi(c, cod.id);
  assert.equal(NF.lista(`c:${id}`).length, 0, 'codul șters își ia și notificarea');
  // la grădiniță: nici tipul, nici notificarea
  const gz = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădi', 'gradinita')").lastInsertRowid);
  const cg = Number(run("INSERT INTO gr_copii (org_id, prenume, nume, token) VALUES (?, 'Ion', 'Pop', 'tokenCodZi000000000000002')", gz).lastInsertRowid);
  assert.ok(!NF.tipuriFamilie(`c:${cg}`).some((t) => t.id === 'predare'));
  assert.equal(NF.codZi(cg, { id: 1, nume: 'X Y', cod: '1234' }), null);
});

test('📚 „Continuați acasă”: materiile temelor de la after-school, cu ce a rămas întâi', () => {
  const as = Number(run("INSERT INTO organizations (name, type) VALUES ('AS Acasă', 'after_school')").lastInsertRowid);
  const id = Number(run("INSERT INTO gr_copii (org_id, prenume, nume, token, clasa) VALUES (?, 'Mara', 'Pop', 'tokenAcasa00000000000000001', 3)", as).lastInsertRowid);
  const azi = G.azi();
  assert.equal(CC.continuaAcasa(id, azi), null, 'fără teme: nimic');
  run("INSERT INTO as_teme (copil_id, zi, materie, stare) VALUES (?, ?, 'matematica', 'gata'), (?, ?, 'limba_moderna', 'acasa'), (?, ?, 'alta', 'gata'), (?, ?, 'romana', 'gata')", id, azi, id, azi, id, azi, id, G.ziPlus(azi, -2));
  assert.deepEqual(CC.continuaAcasa(id, azi), { zi: azi, materii: [{ subject: 'engleza', nume: 'Limba modernă', ramas: true }, { subject: 'matematica', nume: 'Matematică', ramas: false }] });
  run("INSERT INTO as_teme (copil_id, zi, materie, stare) VALUES (?, ?, 'toate', 'fara')", id, G.ziPlus(azi, 1));
  assert.equal(CC.continuaAcasa(id, G.ziPlus(azi, 1)).zi, azi, '„Nu are temă” nu contează');
  assert.equal(CC.continuaAcasa(id, G.ziPlus(azi, 5)), null, 'doar ultimele 3 zile');
  for (const s of Object.values(CC.MATERIE_ACASA)) assert.ok(['romana', 'matematica', 'stiinte', 'engleza', 'istorie', 'geografie', 'civica'].includes(s));
});

test('📘 căutarea din manualul grădiniței și after-school-ului; „Ce e nou” citit din datele existente; ▦ QR-ul de predare', async () => {
  const { faCautare, fara, ceENou } = await import('../public/js/manual/cautare.mjs');
  const M = require('../server/manual');
  const gradinita = M.articole('gradinita');
  const afterSchool = M.articole('after_school');
  assert.equal(fara('Prezența'), 'prezenta');
  const cautaG = faCautare(gradinita);
  const g = cautaG('cum notez prezenta');
  assert.ok(g.length && /prezen/i.test(fara(g[0].titlu + g[0].id)), 'prezența, fără diacritice');
  const a = faCautare(afterSchool)('codul de predare');
  assert.ok(a.length && a.some((x) => /predare/i.test(fara(JSON.stringify(x)))));
  assert.deepEqual(cautaG(''), []);
  {
    const NOI = { 147: { gradinita: ['a', 'b'], afterSchool: ['c'] }, 148: { gradinita: ['d'], familie: ['e'] }, 149: { scoala: ['f'] } };
    assert.deepEqual(ceENou(NOI, 'gradinita').map((v) => [v.versiune, v.puncte]), [[148, ['d']], [147, ['a', 'b']]], 'cele mai noi întâi, doar ale produsului');
    assert.deepEqual(ceENou(NOI, 'afterSchool', 1).map((v) => v.versiune), [147]);
  }
  const { codDinQr, textQr } = await import('../public/js/centru/predare-qr.mjs');
  assert.equal(codDinQr(textQr('0427')), '0427');
  {
    assert.equal(codDinQr('SKOOLPLAY-PREDARE:0427'), '0427');
    assert.equal(codDinQr('0427'), '0427');
    assert.equal(codDinQr('https://exemplu.ro/0427'), null);
    assert.equal(codDinQr('SKOOLPLAY-PREDARE:12345'), null);
  }
});
