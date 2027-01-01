'use strict';
// 🎒 De la cei mici (/mici) la școlari: la 6 ani copilul trece singur în clasa pregătitoare, pe 15 septembrie, cu tot ce
// are (Flavian, 01.01.2027); părintele poate trece copilul mai devreme sau îl poate lăsa la cei mici încă un an.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.ACASA_MICI;
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server/index');
const { one, run } = require('../server/db');
const Produse = require('../server/produse');
const TC = require('../server/trecere-cp');
const M = require('../server/mici');
const GC = require('../server/gata-cp');
const Po = require('../server/poienita');
const SC = require('../server/setari-copil');

const ZI = process.env.ZI_AZI;
const zi = (z) => { process.env.ZI_AZI = z; };

test('anul în care începe CP: 15 septembrie de după ziua în care a ajuns la 6 ani, nu mai devreme de 2027', () => {
  const s = (profil_la) => ({ id: -1, profil_la, created_at: '2026-12-31 10:00:00' });
  assert.equal(TC.anTermen(s('2027-03-10'), null), 2027);
  assert.equal(TC.anTermen(s('2027-09-03'), null), 2027, 'după „Da, are 6 ani” din septembrie: chiar anul acesta');
  assert.equal(TC.anTermen(s('2027-09-15'), null), 2027);
  assert.equal(TC.anTermen(s('2027-09-16'), null), 2028, 'după începutul anului școlar: anul următor');
  assert.equal(TC.anTermen(s('2026-02-01'), null), 2027, 'niciun septembrie de dinainte de trecere');
  assert.equal(TC.anTermen(s('2027-03-10'), { amanat_an: 2027 }), 2028, 'amânat un an');
  assert.equal(TC.anTermen(s('2027-03-10'), { amanat_an: 2025 }), 2027, 'o amânare veche nu mai contează');
  assert.deepEqual(TC.MINUTE_SCOLAR, { 5: 10, 10: 10, 15: 15, 20: 20 });
});

test('trecerea prin API: propunerea, 15 septembrie singur, tot ce are rămâne, amânarea, înapoi la cei mici', async () => {
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const p = async (method, url, body) => {
    const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.4.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json() };
  };
  const eu = async (id) => (await p('GET', '/eu')).body.copii.find((c) => c.id === id);
  const alege = (id, ce, an) => p('POST', `/copii/${id}/clasa-pregatitoare`, { ce, an });
  try {
    Produse.seteaza('acasa_mici', true);
    zi('2027-03-10');
    assert.equal((await p('POST', '/inscriere', { name: 'Mara', email: 'mara.cp@ex.ro', password: 'parola123', acord: true })).status, 201);
    const ana = (await p('POST', '/copii', { first_name: 'Ana', gender: 'F', varsta: 6 })).body.copil;
    const dan = (await p('POST', '/copii', { first_name: 'Dan', gender: 'M', varsta: 5 })).body.copil;
    const ion = (await p('POST', '/copii', { first_name: 'Ion', gender: 'M', varsta: 6 })).body.copil;
    const eva = (await p('POST', '/copii', { first_name: 'Eva', gender: 'F', varsta: 6 })).body.copil;
    for (const c of [ana, ion, eva]) run("UPDATE students SET profil_la = '2027-03-10' WHERE id = ?", c.id);
    assert.equal(ana.nivel, 'gradinita');

    // tot ce are Ana la cei mici
    run('UPDATE students SET coins = 37, xp = 120 WHERE id = ?', ana.id);
    for (let k = 0; k < 3; k++) Po.inregistreaza(ana.id, { fel: 'poveste', titlu: `Povestea ${k + 1}` });
    const album = one('SELECT COUNT(*) AS n FROM mici_poienita WHERE student_id = ?', ana.id).n;
    assert.ok(album >= 1, 'are ceva în album');
    GC.porneste(ana.id);
    GC.facut(ana.id, 'a01');
    GC.facut(ana.id, 'a02');
    GC.bifeaza(ana.id, 'l05', 'stie');
    M.ascultaNoapte(ana.id, 'p-noapte-1');
    M.salveazaSetari(one('SELECT * FROM students WHERE id = ?', ana.id), { minute: 5 });
    SC.salveaza(ana.id, { culcare: '20:00' });
    run("INSERT INTO mici_constructii (student_id, date_json) VALUES (?, '{\"v\":3,\"piese\":[]}')", ana.id);
    run('INSERT INTO premium_copii (parent_id, student_id) SELECT parent_id, student_id FROM family_children WHERE student_id = ?', ana.id);

    // martie: nimic de propus încă; vârsta 5: nimic
    let a = await eu(ana.id);
    assert.equal(a.cp.fel, 'mic');
    assert.equal(a.cp.termen, '2027-09-15');
    assert.equal(a.cp.propune, false);
    assert.equal((await eu(dan.id)).cp, null, 'la 5 ani: nimic');

    // 1 iunie: propunerea apare
    zi('2027-06-01');
    a = await eu(ana.id);
    assert.equal(a.cp.propune, true);
    assert.equal(a.cp.termen_text, '15 septembrie 2027');

    // 🧸 Ion rămâne la cei mici încă un an (o atingere; a doua atingere nu mai sare încă un an)
    let r = await alege(ion.id, 'amana', 2027);
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.copil.cp.termen, '2028-09-15');
    assert.equal(r.body.copil.cp.amanat, 2027);
    assert.equal((await alege(ion.id, 'amana', 2027)).body.copil.cp.termen, '2028-09-15', 'idempotent');
    assert.equal((await alege(ion.id, 'amana', 2029)).status, 400, 'doar anul de acum');

    // 🎒 Eva trece acum (vara dinainte): „a crescut?” din 1 septembrie nu mai întreabă de clasa I
    zi('2027-07-20');
    r = await alege(eva.id, 'acum');
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.copil.nivel, null);
    assert.equal(r.body.copil.grade, 0);
    assert.equal(r.body.copil.cp.fel, 'trecut');
    assert.equal(r.body.copil.cp.cum, 'parinte');
    assert.equal(r.body.copil.cp.veste, false, 'a apăsat părintele: fără veste');
    assert.equal(one('SELECT profil_la FROM students WHERE id = ?', eva.id).profil_la, '2027-09-01');
    assert.equal((await alege(eva.id, 'acum')).status, 409, 'deja la școlari');
    zi('2027-09-02');
    assert.equal((await eu(eva.id)).crestere, null, 'tocmai a început CP: nu întrebăm de clasa I');

    // 14 septembrie: încă la cei mici; 15 septembrie: Ana trece singură, cu tot ce are
    zi('2027-09-14');
    assert.equal((await eu(ana.id)).nivel, 'gradinita');
    zi('2027-09-15');
    a = await eu(ana.id);
    assert.equal(a.id, ana.id, 'același copil (același id)');
    assert.equal(a.nivel, null);
    assert.equal(a.grade, 0, 'clasa pregătitoare');
    assert.equal(a.cp.fel, 'trecut');
    assert.equal(a.cp.cum, 'singur');
    assert.equal(a.cp.veste, true);
    assert.equal(a.cp.poate_inapoi, true);
    assert.equal(a.coins, 37, 'bănuții rămân');
    assert.equal(a.xp, 120, 'XP-ul rămâne');
    assert.equal(one('SELECT COUNT(*) AS n FROM premium_copii WHERE student_id = ?', ana.id).n, 1, 'copilul ales pentru Premium rămâne ales');
    assert.equal(a.setari.culcare, '20:00', 'ora de culcare rămâne');
    assert.equal(a.setari.limita_min, 10, 'minutele pe zi: 5 de la cei mici → 10 (cel mai mic la școlari)');
    // idempotent: a doua intrare nu schimbă nimic
    const inainte = one('SELECT * FROM trecere_cp WHERE student_id = ?', ana.id);
    zi('2027-09-16');
    a = await eu(ana.id);
    assert.deepEqual(one('SELECT * FROM trecere_cp WHERE student_id = ?', ana.id), inainte);
    assert.equal(a.cp.trecut_la, '2027-09-15');
    assert.equal(one('SELECT COUNT(*) AS n FROM students WHERE first_name = ?', 'Ana').n, 1, 'niciun copil nou');
    // Ion (amânat) rămâne la cei mici
    assert.equal((await eu(ion.id)).nivel, 'gradinita');

    // tot ce avea: albumul (și în albumul școlarului), Gata pentru CP, poveștile, construcțiile
    assert.equal(one('SELECT COUNT(*) AS n FROM mici_poienita WHERE student_id = ?', ana.id).n, album);
    const dl = (await p('GET', `/copii/${ana.id}/de-la-mici`)).body;
    assert.equal(dl.trecut, '2027-09-15');
    assert.equal(dl.album.length, album);
    assert.deepEqual(dl.gata_cp.facute.map((x) => x.id), ['a01', 'a02']);
    assert.equal(dl.gata_cp.facute[0].titlu, 'Ce s-a întâmplat azi?');
    assert.deepEqual(dl.gata_cp.lista.map((x) => [x.id, x.stare]), [['l05', '🌳 Știe deja']]);
    assert.equal(dl.povesti.length, 3);
    assert.equal(dl.povesti_noapte, 1);
    assert.equal(dl.constructii, 1);
    const alb = (await p('GET', `/copii/${ana.id}/abtibilduri`)).body;
    assert.equal(alb.mici.length, album, 'pagina „De la cei mici” din albumul școlarului');
    assert.ok(alb.mici[0].emoji && alb.mici[0].nume);
    assert.equal((await p('GET', `/copii/${dan.id}/abtibilduri`)).body.mici ?? null, null);
    assert.equal((await p('GET', `/copii/${ana.id}/mici`)).status, 400, '/mici nu mai e pentru ea');

    // vestea: „Am înțeles” o ascunde; după 30 de zile nu mai apare oricum
    assert.equal((await alege(ana.id, 'vazut')).body.copil.cp.veste, false);
    run('UPDATE trecere_cp SET vazut = 0 WHERE student_id = ?', ana.id);
    zi('2027-10-16');
    assert.equal((await eu(ana.id)).cp.veste, false);

    // 1 septembrie anul următor: întrebarea obișnuită „A trecut în clasa I?”
    zi('2028-09-01');
    a = await eu(ana.id);
    assert.equal(a.crestere?.fel, 'clasa');
    assert.equal(a.crestere?.nou, 1);

    // ↩️ înapoi la cei mici, din vară (Eva, trecută de părinte în iulie): nu trece din nou peste câteva zile
    zi('2027-08-10');
    r = await alege(eva.id, 'inapoi');
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.copil.nivel, 'gradinita');
    assert.equal(r.body.copil.varsta, 6);
    assert.equal(r.body.copil.cp.termen, '2028-09-15');
    zi('2027-09-15');
    assert.equal((await eu(eva.id)).nivel, 'gradinita', 'amânată un an');
    // anularea amânării după 15 septembrie: trece acum
    r = await alege(eva.id, 'anuleaza');
    assert.equal(r.body.copil.nivel, null);
    assert.equal(r.body.copil.cp.fel, 'trecut');

    // un școlar care nu a trecut de la cei mici: nimic; „înapoi” nu e pentru el
    const geo = (await p('POST', '/copii', { first_name: 'Geo', gender: 'M', grade: 0 })).body.copil;
    assert.equal(geo.cp, null);
    assert.equal((await alege(geo.id, 'inapoi')).status, 409);
    assert.equal((await alege(geo.id, 'ceva')).status, 400);
    // copilul legat de școală: clasa o dă școala
    const scoala = Number(run("INSERT INTO organizations (name, type) VALUES ('Școala test CP', 'scoala')").lastInsertRowid);
    run('UPDATE students SET org_id = ? WHERE id = ?', scoala, dan.id);
    assert.equal((await alege(dan.id, 'acum')).status, 400);
  } finally {
    if (ZI === undefined) delete process.env.ZI_AZI; else process.env.ZI_AZI = ZI;
    server.close();
  }
});

test('minutele pe zi: o limită pusă deja la școlari rămâne; fără alegere, minutele implicite ale celor mici', async () => {
  const F = require('../server/familie');
  run("INSERT INTO parents (email, name) VALUES ('t.min@ex.ro', 'T')");
  const pid = one("SELECT id FROM parents WHERE email = 't.min@ex.ro'").id;
  const a = F.copilNou(pid, { first_name: 'Ilinca', gender: 'F', grade: 0, varsta: 6 });
  const b = F.copilNou(pid, { first_name: 'Radu', gender: 'M', grade: 0, varsta: 6 });
  SC.salveaza(a.id, { limita_min: 30 });
  TC.treceLaScolari(a, 'parinte', '2027-10-01');
  TC.treceLaScolari(b, 'parinte', '2027-10-01');
  assert.equal(SC.alese(a.id).limita_min, 30);
  assert.equal(SC.alese(b.id).limita_min, M.IMPLICIT.gratuit, 'cele 15 minute de la cei mici');
  assert.equal(one('SELECT profil_la FROM students WHERE id = ?', b.id).profil_la, '2027-10-01', 'în timpul anului: clasa e pusă azi');
  // a doua oară: nimic
  TC.treceLaScolari(one('SELECT * FROM students WHERE id = ?', b.id), 'singur', '2027-10-02');
  assert.equal(one('SELECT cum FROM trecere_cp WHERE student_id = ?', b.id).cum, 'parinte');
});
