'use strict';
// ☀️ Tabăra și programul de vacanță (after-school): programul și săptămânile (doar administratorul și recepția), activitățile
// din „💡 Idei după teme”, înscrierea familiei de pe pagina ei, locurile și lista de așteptare (primul de pe listă primește
// locul eliberat, cu notificare), prețul în situația lunară (și în CSV-ul pentru facturare), prezența obișnuită, demo-ul.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, all, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const Produse = require('../server/produse');
const G = require('../server/gradinita');
const TB = require('../server/as-tabara');

test('☀️ tabăra și programul de vacanță', async () => {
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
    Produse.seteaza('after_school', true);
    Produse.seteaza('gradinita', true);
    const orgId = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Soare', 'after_school')").lastInsertRowid);
    const anId = cont('an@soare.ro', 'Radu Animator', orgId, 'profesor');
    cont('adm@soare.ro', 'Ana Administrator', orgId, 'director');
    cont('rec@soare.ro', 'Rita Recepție', orgId, 'secretariat');
    cont('ct@soare.ro', 'Ina Contabil', orgId, 'contabilitate');
    const adm = await intra('adm@soare.ro');
    const an = await intra('an@soare.ro');
    const rec = await intra('rec@soare.ro');
    const ct = await intra('ct@soare.ro');
    const AB = `/api/after-school/${orgId}`;
    const gid = (await adm('POST', `${AB}/grupe`, { nume: 'Grupa CP–II', educatoare: [anId] })).body.grupa.id;
    const copii = [];
    for (const [p, n] of [['Luca', 'Rusu'], ['Mara', 'Ene'], ['Ioana', 'Pop'], ['Vlad', 'Dinu']]) copii.push((await adm('POST', `${AB}/grupe/${gid}/copii`, { prenume: p, nume: n, clasa: '1' })).body.copil);
    const link = (c) => `/api/after-school/p/${c.link.split('/').pop()}`;
    const fam = copii.map(() => sesiune());

    // cine: contabilitatea nu are acces; animatorul vede, dar nu face programul; grădinița nu are tabără
    assert.equal((await ct('GET', `${AB}/tabara`)).status, 403);
    assert.equal((await an('POST', `${AB}/tabara`, { nume: 'Tabăra animatorului' })).status, 403);
    const grId = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița Mică', 'gradinita')").lastInsertRowid);
    cont('dir@mica.ro', 'Dana', grId, 'director');
    assert.equal((await (await intra('dir@mica.ro'))('GET', `/api/gradinita/${grId}/tabara`)).status, 404);

    // programul și săptămânile
    let r = await rec('POST', `${AB}/tabara`, { nume: 'Tabăra de vară 2027', descriere: 'Luni–vineri, 8–17.', program_zi: TB.PROGRAM_IMPLICIT });
    assert.equal(r.status, 201);
    const tid = r.body.tabara.id;
    assert.equal(r.body.tabara.program_zi.length, 8);
    assert.equal((await adm('PUT', `${AB}/tabara/${tid}`, { program_zi: [{ ora: '8', ce: 'Primirea' }] })).status, 400, 'ora ca 08:00');
    let de = G.ziPlus(G.azi(), 10);
    while (new Date(`${de}T12:00:00Z`).getUTCDay() !== 1) de = G.ziPlus(de, 1);
    assert.equal((await adm('POST', `${AB}/tabara/${tid}/saptamani`, { de, pana: G.ziPlus(de, 9), locuri: 2 })).status, 400, 'cel mult 7 zile');
    assert.equal((await adm('POST', `${AB}/tabara/${tid}/saptamani`, { de: G.ziPlus(G.azi(), -3), pana: G.azi(), locuri: 2 })).status, 400, 'nu în trecut');
    r = await adm('POST', `${AB}/tabara/${tid}/saptamani`, { de, pana: G.ziPlus(de, 6), tema: 'Micii exploratori', locuri: 2, pret: '450,50' });
    assert.equal(r.status, 201);
    let s = r.body.tabara.saptamani[0];
    assert.equal(s.zile.length, 5, 'fără sâmbătă și duminică');
    assert.equal(s.pret, 45050);
    const sid = s.id;
    // ✨ activitățile din bancă: câte trei pe zi, din domenii diferite, fără repetări
    r = await adm('POST', `${AB}/tabara/${tid}/saptamani/${sid}/completeaza`, {});
    s = r.body.tabara.saptamani[0];
    assert.ok(s.zile.every((z) => z.activitati.length === 3 && new Set(z.activitati.map((a) => a.domeniu)).size === 3));
    const toate = s.zile.flatMap((z) => z.activitati.map((a) => a.id));
    assert.equal(new Set(toate).size, toate.length, 'nicio activitate de două ori');
    assert.ok(s.zile[0].activitati[0].materiale && s.zile[0].activitati[0].titlu, 'cu titlul și materialele (pentru tipărit)');
    r = await adm('PUT', `${AB}/tabara/${tid}/saptamani/${sid}/activitati`, { zi: s.zile[0].zi, ids: [toate[0], 'nu-exista'] });
    assert.deepEqual(r.body.tabara.saptamani[0].zile[0].activitati.map((a) => a.id), [toate[0]]);
    assert.equal((await adm('PUT', `${AB}/tabara/${tid}/saptamani/${sid}/activitati`, { zi: G.ziPlus(de, 5), ids: [toate[0]] })).status, 400, 'sâmbăta nu e zi de tabără');

    // familia: închis = nu vede săptămâna; deschis = se înscrie; peste locuri: lista de așteptare
    assert.equal((await fam[0]('GET', `${link(copii[0])}/as`)).body.tabara, null);
    assert.equal((await fam[0]('POST', `${link(copii[0])}/tabara/${sid}`)).status, 400, 'înscrierile sunt închise');
    await adm('PUT', `${AB}/tabara/${tid}`, { deschisa: true });
    let p = (await fam[0]('GET', `${link(copii[0])}/as`)).body.tabara;
    assert.equal(p.tabere[0].saptamani[0].libere, 2);
    assert.equal(p.tabere[0].saptamani[0].poate_inscrie, true);
    for (const i of [0, 1, 2, 3]) assert.equal((await fam[i]('POST', `${link(copii[i])}/tabara/${sid}`)).status, 201);
    p = (await fam[2]('GET', `${link(copii[2])}/as`)).body.tabara.tabere[0].saptamani[0];
    assert.deepEqual([p.stare, p.loc_asteptare, p.libere], ['asteptare', 1, 0]);
    assert.deepEqual([(await fam[3]('GET', `${link(copii[3])}/as`)).body.tabara.tabere[0].saptamani[0].loc_asteptare], [2]);
    assert.equal((await fam[0]('POST', `${link(copii[0])}/tabara/${sid}`)).status, 201, 'de două ori: nimic nou');
    r = await adm('GET', `${AB}/tabara/${tid}`);
    s = r.body.tabara.saptamani[0];
    assert.deepEqual([s.inscrisi, s.asteptare, s.inscrisi_lista.map((c) => c.prenume), s.asteptare_lista.map((c) => c.prenume)], [2, 2, ['Luca', 'Mara'], ['Ioana', 'Vlad']]);
    assert.ok(!JSON.stringify((await fam[0]('GET', `${link(copii[0])}/as`)).body).includes('Mara'), 'familia nu vede alți copii');
    // locurile mai puține decât cei înscriși: refuzat
    assert.equal((await adm('PUT', `${AB}/tabara/${tid}/saptamani/${sid}`, { locuri: 1 })).status, 400);
    // familia renunță: primul de pe listă primește locul și notificarea ☀️
    assert.equal((await fam[1]('DELETE', `${link(copii[1])}/tabara/${sid}`)).status, 200);
    p = (await fam[2]('GET', `${link(copii[2])}/as`)).body.tabara.tabere[0].saptamani[0];
    assert.equal(p.stare, 'inscris');
    const n = (await fam[2]('GET', `${link(copii[2])}/notificari`)).body.notificari.lista.find((x) => x.tip === 'tabara');
    assert.ok(n && /Ioana are loc la Tabăra de vară 2027/.test(n.titlu) && n.ancora === 'tabara');
    assert.ok((await fam[2]('GET', `${link(copii[2])}/notificari`)).body.notificari.preferinte.some((t) => t.id === 'tabara'), 'se poate opri');
    // mai multe locuri: și Vlad intră
    await adm('PUT', `${AB}/tabara/${tid}/saptamani/${sid}`, { locuri: 3 });
    assert.equal((await fam[3]('GET', `${link(copii[3])}/as`)).body.tabara.tabere[0].saptamani[0].stare, 'inscris');
    // recepția înscrie și scoate de mână (Mara înapoi: locurile sunt pline → pe listă)
    r = await rec('POST', `${AB}/tabara/${tid}/saptamani/${sid}/copii`, { copii: [copii[1].id] });
    assert.deepEqual(r.body.tabara.saptamani[0].asteptare_lista.map((c) => c.prenume), ['Mara']);
    assert.equal((await an('POST', `${AB}/tabara/${tid}/saptamani/${sid}/copii`, { copii: [copii[1].id] })).status, 403, 'animatorul nu înscrie');

    // 💰 situația lunară: prețul săptămânii, în luna în care începe; în CSV, linia „Tabără: …”
    const luna = de.slice(0, 7);
    r = await adm('GET', `${AB}/hrana/luna/${luna}`);
    const rand = r.body.randuri.find((x) => x.copil_id === copii[0].id);
    assert.ok(rand, 'copilul înscris are rând');
    assert.ok(rand.optionale.some((o) => o.tabara && o.pret === 45050 && o.nume.startsWith('☀️ Tabăra de vară 2027')));
    assert.ok(!r.body.randuri.find((x) => x.copil_id === copii[1].id)?.optionale?.some((o) => o.tabara), 'pe listă: fără preț');
    assert.ok(!(rand.cluburi_id || []).length, 'tabăra nu e un opțional de bifat');
    const csv = await adm('GET', `${AB}/hrana/luna/${luna}/facturare.csv`);
    assert.match(csv.text, /Tabără: Tabăra de vară 2027/);

    // 📋 prezența: doar în zilele săptămânii, nu dinainte; e aceeași prezență (gr_prezenta)
    r = await an('GET', `${AB}/tabara/${tid}/saptamani/${sid}/prezenta`);
    assert.equal(r.status, 200);
    assert.equal(r.body.zile.length, 5);
    assert.deepEqual(r.body.copii.map((c) => c.prenume).sort(), ['Ioana', 'Luca', 'Vlad']);
    assert.equal((await an('PUT', `${AB}/tabara/${tid}/saptamani/${sid}/prezenta`, { zi: de, copii: [{ id: copii[0].id, prezent: true }] })).status, 400, 'nu dinainte');
    // o săptămână de azi (pentru prezență): o face administratorul, cu copilul înscris de recepție
    const azi = G.azi();
    if (![0, 6].includes(new Date(`${azi}T12:00:00Z`).getUTCDay())) {
      const s2 = (await adm('POST', `${AB}/tabara/${tid}/saptamani`, { de: azi, pana: azi, locuri: 5 })).body.tabara.saptamani.find((x) => x.de === azi);
      await rec('POST', `${AB}/tabara/${tid}/saptamani/${s2.id}/copii`, { copii: [copii[0].id, copii[1].id] });
      r = await an('PUT', `${AB}/tabara/${tid}/saptamani/${s2.id}/prezenta`, { zi: azi, copii: [{ id: copii[0].id, prezent: true }, { id: copii[1].id, prezent: false }, { id: copii[2].id, prezent: true }] });
      assert.equal(r.status, 200);
      assert.deepEqual(r.body.copii.map((c) => [c.prenume, c.prezent]), [['Luca', true], ['Mara', false]]);
      assert.equal(one('SELECT prezent FROM gr_prezenta WHERE copil_id = ? AND zi = ?', copii[0].id, azi).prezent, 1);
      assert.ok(!one('SELECT 1 AS x FROM gr_prezenta WHERE copil_id = ? AND zi = ?', copii[2].id, azi), 'doar cei înscriși');
      assert.ok((await fam[0]('GET', `${link(copii[0])}/notificari`)).body.notificari.lista.some((x) => x.tip === 'sosire'), 'familia: „a ajuns”, ca de obicei');
      assert.equal((await fam[0]('DELETE', `${link(copii[0])}/tabara/${s2.id}`)).status, 400, 'a început: familia nu mai renunță');
      // săptămâna a început: familia nu se mai înscrie
      assert.equal((await fam[3]('POST', `${link(copii[3])}/tabara/${s2.id}`)).status, 400);
    }
    // scoaterea programului cu copii înscriși la săptămânile care urmează: refuzată
    assert.equal((await adm('DELETE', `${AB}/tabara/${tid}`)).status, 400);
    assert.equal((await adm('DELETE', `${AB}/tabara/${tid}/saptamani/${sid}`)).status, 400, 'săptămâna cu copii nu se scoate');

    // demo: programul de vacanță cu două săptămâni, deschis, cu un copil pe listă
    const demo = { id: Number(run("INSERT INTO organizations (name, type, demo) VALUES ('Demo AS', 'after_school', 1)").lastInsertRowid) };
    const dg = Number(run("INSERT INTO gr_grupe (org_id, nume) VALUES (?, 'Demo')", demo.id).lastInsertRowid);
    const ids = [1, 2, 3, 4, 5, 6].map((i) => Number(run("INSERT INTO gr_copii (org_id, grupa_id, prenume, token) VALUES (?, ?, ?, ?)", demo.id, dg, `Copil${i}`, `tokendemotabara000000${i}`).lastInsertRowid));
    TB.demo(demo, ids);
    TB.demo(demo, ids); // refăcut: tot unul
    const t = all('SELECT * FROM as_tabara WHERE org_id = ?', demo.id);
    assert.equal(t.length, 1);
    assert.equal(t[0].deschisa, 1);
    const sd = all('SELECT * FROM as_tabara_sapt WHERE tabara_id = ? ORDER BY de', t[0].id);
    assert.equal(sd.length, 2);
    assert.deepEqual(all('SELECT stare, COUNT(*) AS n FROM as_tabara_copil WHERE sapt_id = ? GROUP BY stare ORDER BY stare', sd[0].id).map((x) => [x.stare, x.n]), [['asteptare', 1], ['inscris', 4]]);
    assert.ok(Object.keys(JSON.parse(sd[1].activitati)).length === 5, 'zilele au activități');
  } finally { server.close(); }
});
