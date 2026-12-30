'use strict';
// 💵 Plătit în plus (hotărârea din 30.12.2026): ce a plătit o familie peste suma unei luni închise se scade singur din luna
// următoare, după reducerea în procente; dacă e mai mult decât luna, restul trece mai departe. Recalculul nu scade de două
// ori; biletul, fișierul pentru facturare și pagina familiei au rândul „Plătit în plus luna trecută”; o plată în plus deja
// scăzută dintr-o lună închisă nu dispare printr-o ștergere. La fel la grădinița de stat.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.AFTER_SCHOOL;
delete process.env.GRADINITA;
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server/index');
const { run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const H = require('../server/gradinita-hrana');
const Produse = require('../server/produse');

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
  Produse.seteaza('gradinita', true);
});
test.after(() => {
  Produse.seteaza('gradinita', false);
  server.close();
});

test('grădinița privată: plătit în plus se scade din luna următoare, o singură dată; restul trece mai departe', async () => {
  const org = Number(run("INSERT INTO organizations (name, type, privat) VALUES ('Grădinița Licurici', 'gradinita', 1)").lastInsertRowid);
  const dir = await intra('dir@licurici.ro', org, 'director');
  const gid = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel, program) VALUES (?, 'Albinuțele', 'mare', 'normal')", org).lastInsertRowid);
  const copil = (p, t) => Number(run("INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, varsta, token) VALUES (?, ?, ?, 'Pop', 5, ?)", org, gid, p, t).lastInsertRowid);
  const ana = copil('Ana', 'tokenPlusAnaxxxxxxxxxxxxx');
  const ion = copil('Ion', 'tokenPlusIonxxxxxxxxxxxxx');
  const B = `/api/gradinita/${org}`;
  const [L1, L2, L3] = ['2026-09', '2026-10', '2026-11'];
  assert.equal((await dir('PUT', `${B}/hrana/setari`, { taxa_normal: '650', report: 'niciuna' })).status, 200);
  const rand = async (luna, c) => (await dir('GET', `${B}/hrana/luna/${luna}`)).body.randuri.find((x) => x.copil_id === c);
  const plateste = async (luna, c, suma, document) => {
    const r = await dir('POST', `${B}/hrana/luna/${luna}/plati/${c}`, { suma, metoda: 'numerar', document });
    assert.equal(r.status, 201, r.text);
    return r.body;
  };

  // luna 1: 650 de plată; Ana plătește 700 (în plus 50), Ion 1.500 (în plus 850)
  assert.deepEqual([(await rand(L1, ana)).de_plata, (await rand(L1, ana)).credit], [65000, 0]);
  assert.equal((await dir('POST', `${B}/hrana/luna/${L1}/inchide`, {})).status, 200);
  const pAna = await plateste(L1, ana, '700', 'A1');
  assert.deepEqual([pAna.stare, pAna.plus], ['platit', 5000]);
  assert.equal((await plateste(L1, ion, '1500', 'I1')).plus, 85000);

  // luna 2 (calcul de lucru): 650 − 50 = 600 la Ana; la Ion se scad 650 (tot), rămân 200 pentru luna 3
  let a2 = await rand(L2, ana);
  assert.deepEqual([a2.de_plata, a2.credit, a2.credit_ramas], [60000, 5000, 0]);
  a2 = await rand(L2, ana);
  assert.deepEqual([a2.de_plata, a2.credit], [60000, 5000], 'recalculul dă același rezultat');
  let i2 = await rand(L2, ion);
  assert.deepEqual([i2.de_plata, i2.credit, i2.credit_ramas], [0, 65000, 20000]);
  assert.equal((await dir('GET', `${B}/hrana/luna/${L2}`)).body.totaluri.credit, 70000);

  // închisă: suma se păstrează; recitită, la fel
  assert.equal((await dir('POST', `${B}/hrana/luna/${L2}/inchide`, {})).status, 200);
  a2 = await rand(L2, ana);
  assert.deepEqual([a2.de_plata, a2.credit, a2.stare, a2.rest], [60000, 5000, 'neplatit', 60000]);
  i2 = await rand(L2, ion);
  assert.deepEqual([i2.de_plata, i2.credit, i2.credit_ramas, i2.stare], [0, 65000, 20000, 'nimic']);

  // fișierul pentru facturare: rândul cu minus, iar rândurile copilului dau exact „De plată”
  const csv = (await dir('GET', `${B}/hrana/luna/${L2}/facturare.csv`)).text;
  const linii = csv.split(/\r?\n/).filter((l) => l.includes('Ana Pop'));
  assert.ok(linii.some((l) => l.includes('Plătit în plus luna trecută') && l.includes('-50')), csv);
  const valoare = (l) => Number(l.split(';')[8].replace(/"/g, '')); // coloana „Valoare”
  assert.equal(linii.reduce((t, l) => t + valoare(l), 0), 600);

  // luna 3: Ana a plătit exact 600 în luna 2 (nimic în plus) → 650; Ion are restul de 200 → 450
  await plateste(L2, ana, '600', 'A2');
  assert.deepEqual([(await rand(L3, ana)).de_plata, (await rand(L3, ana)).credit], [65000, 0], 'creditul din luna 1 nu se scade a doua oară');
  const i3 = await rand(L3, ion);
  assert.deepEqual([i3.de_plata, i3.credit, i3.credit_ramas], [45000, 20000, 0]);
  assert.deepEqual([(await rand(L3, ion)).de_plata], [45000], 'recalculul dă același rezultat');

  // pagina familiei: rândul „Plătit în plus luna trecută” și ce rămâne
  let r = await sesiune()('GET', '/api/gradinita/p/tokenPlusIonxxxxxxxxxxxxx');
  const [l2, l1] = r.body.plata.luni;
  assert.deepEqual([l2.luna, l2.de_plata, l2.credit, l2.credit_ramas, l2.stare], [L2, 0, 65000, 20000, 'nimic']);
  assert.deepEqual([l1.luna, l1.plus], [L1, 85000]);

  // 🛡️ plata în plus deja scăzută din luna 2 nu dispare printr-o ștergere; după redeschiderea lunii 2, da
  r = await dir('DELETE', `${B}/hrana/plati/${pAna.id}`);
  assert.equal(r.status, 409, r.text);
  assert.match(r.body.error, /octombrie 2026/);
  assert.equal((await rand(L1, ana)).platit_suma, 70000, 'plata a rămas');
  r = await dir('GET', `${B}/hrana/luna/${L2}`);
  const pA2 = r.body.randuri.find((x) => x.copil_id === ana).plati[0];
  assert.equal((await dir('DELETE', `${B}/hrana/plati/${pA2.id}`)).status, 200, 'plata lunii 2 (fără nimic în plus) se șterge');
  assert.equal((await dir('POST', `${B}/hrana/luna/${L2}/redeschide`)).status, 200, 'luna 2 nu mai are plăți: se redeschide');
  assert.equal((await dir('DELETE', `${B}/hrana/plati/${pAna.id}`)).status, 200, 'după redeschidere se poate șterge');
  assert.deepEqual([(await rand(L2, ana)).de_plata, (await rand(L2, ana)).credit], [65000, 0], 'fără plata în plus, nimic de scăzut');
  assert.deepEqual([(await rand(L2, ion)).de_plata, (await rand(L2, ion)).credit], [0, 65000], 'Ion: la fel ca înainte');
});

test('reducerea în procente se aplică întâi, apoi se scade plătitul în plus; la fel la grădinița de stat', async () => {
  const org = Number(run("INSERT INTO organizations (name, type, privat) VALUES ('Grădinița Fluturaș', 'gradinita', 1)").lastInsertRowid);
  const stat = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița nr. 4', 'gradinita')").lastInsertRowid);
  const dir = await intra('dir@fluturas.ro', org, 'director');
  const dirS = await intra('dir@gr4.ro', stat, 'director');
  const gp = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel, program) VALUES (?, 'Ursuleții', 'mare', 'normal')", org).lastInsertRowid);
  const gs = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel, program) VALUES (?, 'Iepurașii', 'mare', 'normal')", stat).lastInsertRowid);
  const mara = Number(run("INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, varsta, token) VALUES (?, ?, 'Mara', 'Ene', 5, 'tokenPlusMaraxxxxxxxxxxxx')", org, gp).lastInsertRowid);
  const vlad = Number(run("INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, varsta, token) VALUES (?, ?, 'Vlad', 'Ene', 5, 'tokenPlusVladxxxxxxxxxxxx')", stat, gs).lastInsertRowid);
  const [L1, L2] = ['2026-09', '2026-10'];

  // privată: taxa 1.000, reducere 10% → 900; a plătit 1.000 (100 în plus) → luna 2: 900 − 100 = 800, reducerea rămâne 100
  const B = `/api/gradinita/${org}`;
  assert.equal((await dir('PUT', `${B}/hrana/setari`, { taxa_normal: '1000', report: 'niciuna' })).status, 200);
  assert.equal((await dir('PUT', `${B}/hrana/copii/${mara}`, { scutire: 10 })).status, 200);
  assert.equal((await dir('POST', `${B}/hrana/luna/${L1}/inchide`, {})).status, 200);
  assert.equal((await dir('POST', `${B}/hrana/luna/${L1}/plati/${mara}`, { suma: '1000', metoda: 'card' })).body.plus, 10000);
  const m2 = (await dir('GET', `${B}/hrana/luna/${L2}`)).body.randuri[0];
  assert.deepEqual([m2.de_plata, m2.credit, m2.reducere], [80000, 10000, 10000]);
  const csv = (await dir('GET', `${B}/hrana/luna/${L2}/facturare.csv`)).text;
  assert.ok(csv.includes('Reducere 10%') && csv.includes('Plătit în plus luna trecută'), csv);

  // stat: contribuția pentru hrană (10 lei pe zi); plătit în plus se scade la fel
  const BS = `/api/gradinita/${stat}`;
  assert.equal((await dirS('PUT', `${BS}/hrana/setari`, { tarif_normal: '10', report: 'niciuna' })).status, 200);
  assert.equal((await dirS('POST', `${BS}/hrana/luna/${L1}/inchide`, {})).status, 200);
  const z1 = H.zileGradinita(stat, L1).zile.length;
  const z2 = H.zileGradinita(stat, L2).zile.length;
  assert.equal((await dirS('POST', `${BS}/hrana/luna/${L1}/plati/${vlad}`, { suma: String(z1 * 10 + 30), metoda: 'numerar' })).body.plus, 3000);
  const v2 = (await dirS('GET', `${BS}/hrana/luna/${L2}`)).body.randuri[0];
  assert.deepEqual([v2.de_plata, v2.credit], [z2 * 1000 - 3000, 3000]);
  const r = await sesiune()('GET', '/api/gradinita/p/tokenPlusVladxxxxxxxxxxxx');
  assert.equal(r.body.plata.luni[0].plus, 3000);
  // o plată în plus trecută după ce luna următoare e deja închisă nu se pierde: se scade din prima lună închisă după
  assert.equal((await dirS('POST', `${BS}/hrana/luna/${L2}/inchide`, {})).status, 200);
  assert.equal((await dirS('POST', `${BS}/hrana/luna/${L1}/plati/${vlad}`, { suma: '20', metoda: 'card' })).body.plus, 5000);
  assert.equal((await dirS('GET', `${BS}/hrana/luna/${L2}`)).body.randuri[0].credit, 3000, 'luna închisă nu se schimbă');
  const v3 = (await dirS('GET', `${BS}/hrana/luna/2026-11`)).body.randuri[0];
  assert.deepEqual([v3.de_plata, v3.credit], [H.zileGradinita(stat, '2026-11').zile.length * 1000 - 2000, 2000]);
});
