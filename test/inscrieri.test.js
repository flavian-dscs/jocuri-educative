'use strict';
// 📝 Înscrierile online și lista de așteptare (after-school și grădinița privată): formularul public (validare, capcana,
// timpul minim, limita pe rețea, fără câmpuri interzise), rolurile din portal, stările, ordinea listei cu motivul,
// „✓ Acceptă” (copilul în grupă), pagina stării (doar starea și mesajul), ștergerea după 6 luni, grădinița de stat
// blocată, demo-ul, fără sedile. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.AFTER_SCHOOL;
delete process.env.GRADINITA;
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, all, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const Produse = require('../server/produse');
const I = require('../server/inscrieri');

const PUBLIC = path.join(__dirname, '..', 'public');

test('înscrierile: formularul public, portalul, acceptarea, starea, păstrarea', async () => {
  ensureSuperadmin();
  Produse.seteaza('after_school', true);
  Produse.seteaza('gradinita', true);
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = (ip = `10.9.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}`) => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': ip }, body: body && JSON.stringify(body) });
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
  const vechi = () => I.jeton(Date.now() - 10_000); // formularul deschis de 10 secunde
  try {
    const asId = Number(run("INSERT INTO organizations (name, city, type) VALUES ('After-school Albinuța', 'Iași', 'after_school')").lastInsertRowid);
    const stat = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița nr. 9', 'gradinita')").lastInsertRowid);
    const priv = Number(run("INSERT INTO organizations (name, type, privat) VALUES ('Grădinița Ursuleț', 'gradinita', 1)").lastInsertRowid);
    cont('adm@ins.ro', 'Ana Adm', asId, 'director');
    cont('rec@ins.ro', 'Rita Recepție', asId, 'secretariat');
    cont('anim@ins.ro', 'Dan Animator', asId, 'profesor');
    cont('cont@ins.ro', 'Cora Contabil', asId, 'contabilitate');
    cont('dir.stat@ins.ro', 'Dora Stat', stat, 'director');
    cont('dir.priv@ins.ro', 'Pia Privat', priv, 'director');
    const adm = await intra('adm@ins.ro');
    const rec = await intra('rec@ins.ro');
    const anim = await intra('anim@ins.ro');
    const cnt = await intra('cont@ins.ro');
    const dstat = await intra('dir.stat@ins.ro');
    const dpriv = await intra('dir.priv@ins.ro');

    // 🔐 rolurile: animatorul și contabilitatea nu văd înscrierile; recepția le vede, dar nu schimbă setările
    let r = await adm('GET', `/api/after-school/${asId}`);
    assert.deepEqual(r.body.inscrieri, { noi: 0 });
    assert.equal((await anim('GET', `/api/after-school/${asId}`)).body.inscrieri, null);
    assert.equal((await anim('GET', `/api/after-school/${asId}/inscrieri`)).status, 403);
    assert.equal((await cnt('GET', `/api/after-school/${asId}/inscrieri`)).status, 403);
    r = await rec('GET', `/api/after-school/${asId}/inscrieri`);
    assert.equal(r.status, 200);
    assert.equal(r.body.poate.setari, false);
    assert.equal((await rec('PUT', `/api/after-school/${asId}/inscrieri/setari`, { pornit: true })).status, 403);
    // 🏫 grădinița de stat: blocată (înscrierea e prin SIIIR); grădinița privată: are
    assert.equal((await dstat('GET', `/api/gradinita/${stat}`)).body.inscrieri, null);
    r = await dstat('GET', `/api/gradinita/${stat}/inscrieri`);
    assert.equal(r.status, 404);
    assert.match(r.body.error, /private|SIIIR/);
    assert.equal((await dstat('PUT', `/api/gradinita/${stat}/inscrieri/setari`, { pornit: true })).status, 404);
    assert.equal((await dpriv('GET', `/api/gradinita/${priv}/inscrieri`)).status, 200);
    // un after-school nu se deschide prin rutele grădiniței
    assert.equal((await adm('GET', `/api/gradinita/${asId}/inscrieri`)).status, 404);

    // ⚙️ oprite: linkul există, dar formularul nu primește cereri
    r = await adm('GET', `/api/after-school/${asId}/inscrieri`);
    const cod = r.body.setari.cod;
    assert.match(r.body.link, new RegExp(`/after-school/inscriere/${cod}$`));
    const pub = sesiune('10.20.0.1');
    assert.equal((await pub('GET', `/api/after-school/inscriere/${cod}`)).status, 403);
    // pornite, cu descrierea, locurile și prețurile (din încasări) și un opțional
    require('../server/gradinita-hrana').salveazaSetari({ id: null }, asId, { taxa_normal: '600', tarif_normal: '20', taxa_prelungit: '', tarif_prelungit: '', taxa_saptamanal: '', tarif_saptamanal: '' });
    run("INSERT INTO as_cluburi (org_id, nume, pret, descriere, orar) VALUES (?, 'Șah', 12000, 'Partide în perechi.', 'Marți, 16:00')", asId);
    r = await adm('POST', `/api/after-school/${asId}/grupe`, { nume: 'Grupa CP–II' });
    const g1 = r.body.grupa.id;
    r = await adm('POST', `/api/after-school/${asId}/grupe`, { nume: 'Grupa III–IV' });
    const g2 = r.body.grupa.id;
    r = await adm('PUT', `/api/after-school/${asId}/inscrieri/setari`, { pornit: true, descriere: 'Luăm copiii de la școală.', contact: '0722 000 000', locuri_grupe: { [g1]: 1, [g2]: '' }, locuri_program: { complet: 30 } });
    assert.equal(r.status, 200);
    assert.equal(r.body.setari.pornit, true);
    assert.equal((await adm('PUT', `/api/after-school/${asId}/inscrieri/setari`, { locuri_grupe: { [g1]: 99 } })).status, 400);
    r = await pub('GET', `/api/after-school/inscriere/${cod}`);
    assert.equal(r.status, 200);
    assert.equal(r.body.centru.name, 'After-school Albinuța');
    assert.equal(r.body.centru.descriere, 'Luăm copiii de la școală.');
    assert.deepEqual(r.body.programe.map((p) => [p.cheie, p.abonament, p.masa]), [['complet', 60000, 2000]], 'doar programele cu preț');
    assert.deepEqual(r.body.optionale.map((o) => [o.nume, o.pret, o.orar]), [['Șah', 12000, 'Marți, 16:00']]);
    assert.equal(r.body.optionale[0].copii, undefined, 'fără numărul copiilor înscriși');
    assert.equal(r.body.luni.length, 12);
    assert.ok(r.body.jeton && r.body.clase.length === 5);
    assert.equal((await pub('GET', '/api/after-school/inscriere/nu-exista-asa')).status, 404);
    assert.equal((await pub('GET', `/api/gradinita/inscriere/${cod}`)).status, 404, 'linkul after-school-ului nu merge pe ruta grădiniței');

    // ✍️ validarea formularului
    const luna = r.body.luni[1];
    const bun = { prenume: 'Ilinca', nume: 'Pop', clasa: 1, scoala: 'Școala nr. 3', program: 'complet', luna_start: luna, parinte: 'Maria Pop', telefon: '0722 123 456', email: '', mesaj: 'Are un frate la voi.', acord: true };
    const trimite = (s, b) => s('POST', `/api/after-school/inscriere/${cod}`, { jeton: vechi(), ...b });
    const p1 = sesiune('10.20.0.2');
    for (const [lipsa, re] of [[{ prenume: '' }, /prenumele/], [{ clasa: '' }, /clasa/], [{ clasa: 7 }, /clasa/i], [{ luna_start: '2020-01' }, /luna/], [{ parinte: '' }, /numele dumneavoastră/],
      [{ telefon: '', email: '' }, /telefon sau o adresă de email/], [{ telefon: '12' }, /telefon/], [{ email: 'nu-e-email' }, /email/], [{ acord: false }, /acordul/], [{ program: 'vip' }, /programele/],
      [{ mesaj: 'CNP 5010203040506, vă rog' }, /CNP/]]) {
      r = await trimite(p1, { ...bun, ...lipsa });
      assert.equal(r.status, 400, JSON.stringify(lipsa));
      assert.match(r.body.error, re, JSON.stringify(lipsa));
    }
    assert.equal(one('SELECT COUNT(*) AS n FROM gr_inscrieri').n, 0);
    // ⏱️ prea repede, fără jeton, jeton falsificat
    r = await p1('POST', `/api/after-school/inscriere/${cod}`, { ...bun, jeton: I.jeton() });
    assert.equal(r.status, 400);
    assert.match(r.body.error, /prea repede/);
    assert.equal((await p1('POST', `/api/after-school/inscriere/${cod}`, { ...bun })).status, 400);
    assert.equal((await p1('POST', `/api/after-school/inscriere/${cod}`, { ...bun, jeton: `${Date.now() - 10_000}.${'x'.repeat(22)}` })).status, 400);
    // 🪤 capcana: răspuns ca de obicei, nimic păstrat
    r = await trimite(p1, { ...bun, site_web: 'http://spam.example' });
    assert.equal(r.status, 201);
    assert.match(r.body.cod, /^[A-Z2-9]{4}-[A-Z2-9]{4}$/);
    assert.equal(one('SELECT COUNT(*) AS n FROM gr_inscrieri').n, 0);
    // ✓ cererea bună, cu câmpuri interzise trimise în plus: nu se păstrează
    r = await trimite(p1, { ...bun, cnp: '5010203040506', data_nasterii: '2018-03-04', adresa: 'Str. Lungă 1' });
    assert.equal(r.status, 201);
    const cod1 = r.body.cod;
    const rand = one('SELECT * FROM gr_inscrieri WHERE cod = ?', cod1);
    assert.equal(rand.prenume, 'Ilinca');
    assert.equal(rand.clasa, 1);
    assert.equal(rand.varsta, null, 'la after-school nu păstrăm vârsta');
    assert.equal(rand.telefon, '0722123456');
    assert.ok(rand.acord_la);
    const coloane = all('PRAGMA table_info(gr_inscrieri)').map((c) => c.name);
    for (const c of coloane) assert.ok(!/cnp|nastere|naștere|adresa|birth/i.test(c), `coloană interzisă: ${c}`);
    assert.ok(!JSON.stringify(rand).includes('5010203040506') && !JSON.stringify(rand).includes('2018-03-04') && !JSON.stringify(rand).includes('Lungă'));

    // 🚦 limita pe rețea: 5 cereri pe oră de pe același IP (prima a trecut; capcana nu se numără)
    for (let i = 0; i < 4; i++) assert.equal((await trimite(p1, { ...bun, prenume: `Copil${i}` })).status, 201);
    r = await trimite(p1, { ...bun, prenume: 'Al șaselea' });
    assert.equal(r.status, 429);
    assert.equal((await trimite(sesiune('10.20.0.3'), { ...bun, prenume: 'Altă rețea', telefon: '', email: 'ana@exemplu.ro' })).status, 201);
    assert.equal(one('SELECT COUNT(*) AS n FROM gr_inscrieri WHERE org_id = ?', asId).n, 6);

    // 🔎 pagina stării: doar centrul, starea și mesajul (nimic despre copil sau familie)
    const st = sesiune('10.20.0.4');
    r = await st('GET', `/api/after-school/inscriere-stare/${cod1.toLowerCase().replace('-', '')}`);
    assert.equal(r.status, 200);
    assert.deepEqual(Object.keys(r.body).sort(), ['centru', 'explicatie', 'mesaj', 'stare', 'titlu']);
    assert.equal(r.body.stare, 'noua');
    assert.ok(!/Ilinca|Pop|0722|Maria/.test(r.text), 'fără numele copilului, al părintelui sau telefonul');
    assert.equal((await st('GET', `/api/gradinita/inscriere-stare/${cod1}`)).status, 404, 'codul after-school-ului nu merge la grădiniță');
    assert.equal((await st('GET', '/api/after-school/inscriere-stare/AAAA-AAAA')).status, 404);

    // 📋 lista din portal; prima pagină arată cererile noi
    r = await rec('GET', `/api/after-school/${asId}/inscrieri`);
    assert.equal(r.body.cereri.length, 6);
    const c1 = r.body.cereri.find((c) => c.cod === cod1);
    assert.equal(c1.stare, 'noua');
    assert.equal(c1.telefon, '0722123456');
    assert.equal(c1.mesaj, 'Are un frate la voi.');
    assert.equal((await adm('GET', `/api/after-school/${asId}`)).body.inscrieri.noi, 6);
    const ids = r.body.cereri.map((c) => c.id);

    // stările: contactată, cu notița și mesajul pentru familie; „acceptată” doar prin „✓ Acceptă”
    assert.equal((await rec('PUT', `/api/after-school/${asId}/inscrieri/${c1.id}`, { stare: 'contactata', nota: 'Am sunat luni.', mesaj_centru: 'Vă așteptăm marți la 17.' })).status, 200);
    assert.equal((await rec('PUT', `/api/after-school/${asId}/inscrieri/${c1.id}`, { stare: 'acceptata' })).status, 400);
    assert.equal((await rec('PUT', `/api/after-school/${asId}/inscrieri/${c1.id}`, { stare: 'nu-exista' })).status, 400);
    assert.equal((await anim('PUT', `/api/after-school/${asId}/inscrieri/${c1.id}`, { stare: 'respinsa' })).status, 403);
    r = await st('GET', `/api/after-school/inscriere-stare/${cod1}`);
    assert.equal(r.body.stare, 'contactata');
    assert.equal(r.body.mesaj, 'Vă așteptăm marți la 17.');
    assert.ok(!r.text.includes('Am sunat luni'), 'notița internă nu ajunge la familie');

    // ⏳ lista de așteptare: în ordinea cererilor; directorul o schimbă doar cu motiv (rămâne în istoric)
    const [a, b, c] = ids.filter((id) => id !== c1.id).slice(0, 3).sort((x, y) => x - y);
    for (const id of [c, a, b]) assert.equal((await rec('PUT', `/api/after-school/${asId}/inscrieri/${id}`, { stare: 'asteptare' })).status, 200);
    const ordinea = async () => (await adm('GET', `/api/after-school/${asId}/inscrieri`)).body.cereri.filter((x) => x.stare === 'asteptare').sort((x, y) => x.loc - y.loc).map((x) => x.id);
    assert.deepEqual(await ordinea(), [a, b, c], 'în ordinea trimiterii, nu a mutării pe listă');
    assert.equal((await rec('POST', `/api/after-school/${asId}/inscrieri/${c}/muta`, { directie: 'sus', motiv: 'frate' })).status, 403, 'recepția nu schimbă ordinea');
    r = await adm('POST', `/api/after-school/${asId}/inscrieri/${c}/muta`, { directie: 'sus', motiv: '' });
    assert.equal(r.status, 400);
    assert.match(r.body.error, /motivul/);
    assert.equal((await adm('POST', `/api/after-school/${asId}/inscrieri/${c}/muta`, { directie: 'sus', motiv: 'Are un frate în grupă' })).status, 200);
    assert.deepEqual(await ordinea(), [a, c, b]);
    assert.equal((await adm('POST', `/api/after-school/${asId}/inscrieri/${a}/muta`, { directie: 'sus', motiv: 'test' })).status, 400, 'primul nu urcă');
    r = await adm('GET', `/api/after-school/${asId}/inscrieri`);
    const istC = r.body.cereri.find((x) => x.id === c).istoric;
    assert.ok(istC.some((x) => /mai sus/.test(x.ce) && x.motiv === 'Are un frate în grupă' && x.de === 'Ana Adm'));
    assert.ok(one("SELECT 1 AS x FROM activity_log WHERE action LIKE 'înscriere: ordinea%'"), 'mutarea e și în jurnal');
    r = await st('GET', `/api/after-school/inscriere-stare/${one('SELECT cod FROM gr_inscrieri WHERE id = ?', a).cod}`);
    assert.equal(r.body.stare, 'asteptare');
    assert.equal(r.body.loc, undefined, 'familia nu vede locul pe listă și nici altceva');

    // ✓ Acceptă: copilul intră în grupă (nume, clasă, școală, program), fără cont pentru familie
    const useri = one('SELECT COUNT(*) AS n FROM users').n;
    r = await rec('POST', `/api/after-school/${asId}/inscrieri/${c1.id}/accepta`, { grupa_id: g1 });
    assert.equal(r.status, 200);
    const copil = one('SELECT * FROM gr_copii WHERE id = ?', r.body.copil.id);
    assert.deepEqual([copil.prenume, copil.nume, copil.clasa, copil.scoala, copil.grupa_id], ['Ilinca', 'Pop', 1, 'Școala nr. 3', g1]);
    assert.equal(one('SELECT program FROM gr_hrana_copil WHERE copil_id = ?', copil.id).program, 'complet');
    assert.match(r.body.copil.link, /^\/after-school\/p\//, 'linkul familiei, ca la orice copil din grupă');
    assert.equal(one('SELECT COUNT(*) AS n FROM users').n, useri, 'niciun cont nou');
    assert.equal((await rec('POST', `/api/after-school/${asId}/inscrieri/${c1.id}/accepta`, { grupa_id: g1 })).status, 409, 'o singură dată');
    assert.equal((await rec('PUT', `/api/after-school/${asId}/inscrieri/${c1.id}`, { stare: 'respinsa' })).status, 409);
    // grupa plină (1 loc): nu mai primește; altă grupă, da
    r = await rec('POST', `/api/after-school/${asId}/inscrieri/${a}/accepta`, { grupa_id: g1 });
    assert.equal(r.status, 409);
    assert.match(r.body.error, /locurile ocupate/);
    r = await adm('GET', `/api/after-school/${asId}/inscrieri`);
    assert.deepEqual(r.body.locuri.grupe.find((x) => x.id === g1), { id: g1, nume: 'Grupa CP–II', nivel: 'combinata', program: 'normal', locuri: 1, copii: 1, libere: 0 });
    assert.equal(r.body.locuri.programe.find((x) => x.cheie === 'complet').libere, 29);
    assert.equal((await rec('POST', `/api/after-school/${asId}/inscrieri/${a}/accepta`, { grupa_id: g2 })).status, 200);
    assert.equal(one("SELECT stare FROM gr_inscrieri WHERE id = ?", a).stare, 'acceptata');
    assert.equal((await st('GET', `/api/after-school/inscriere-stare/${cod1}`)).body.stare, 'acceptata');

    // respinsă și retrasă; ștergerea la cerere
    const [d, e] = ids.filter((id) => ![c1.id, a, b, c].includes(id));
    assert.equal((await rec('PUT', `/api/after-school/${asId}/inscrieri/${d}`, { stare: 'respinsa' })).status, 200);
    assert.equal((await rec('PUT', `/api/after-school/${asId}/inscrieri/${e}`, { stare: 'retrasa' })).status, 200);
    assert.ok(one('SELECT inchis_la FROM gr_inscrieri WHERE id = ?', d).inchis_la);
    assert.equal((await rec('DELETE', `/api/after-school/${asId}/inscrieri/${b}`)).status, 200);
    assert.equal(one('SELECT COUNT(*) AS n FROM gr_inscrieri WHERE id = ?', b).n, 0);

    // 🧹 păstrarea (Flavian, 01.01.2027): cererile închise de peste 6 luni se șterg, iar cele deschise trimise acum mai bine de
    // 6 luni la fel (și cele de pe lista de așteptare); cele închise recent și cele deschise mai noi rămân
    run("UPDATE gr_inscrieri SET created_at = datetime('now', '-5 months') WHERE id = ?", e); // retrasă recent, trimisă acum 5 luni: rămâne
    assert.equal(one('SELECT stare FROM gr_inscrieri WHERE id = ?', c).stare, 'asteptare');
    // ziua ștergerii, în listă: închisă = de la închidere, deschisă = de la trimitere (lista curăță și ea, la deschidere)
    run("UPDATE gr_inscrieri SET created_at = datetime('now', '-5 months', '-20 days') WHERE id = ?", c);
    r = await rec('GET', `/api/after-school/${asId}/inscrieri`);
    assert.equal(r.body.cereri.find((x) => x.id === c).se_sterge_la, one("SELECT date(created_at, '+6 months') AS z FROM gr_inscrieri WHERE id = ?", c).z);
    assert.equal(r.body.cereri.find((x) => x.id === e).se_sterge_la, one("SELECT date(inchis_la, '+6 months') AS z FROM gr_inscrieri WHERE id = ?", e).z);
    run("UPDATE gr_inscrieri SET inchis_la = datetime('now', '-7 months') WHERE id IN (?, ?)", d, a);
    run("UPDATE gr_inscrieri SET created_at = datetime('now', '-2 years') WHERE id = ?", c); // pe listă de 2 ani: se șterge
    assert.equal(I.curata(), 3);
    assert.deepEqual(all('SELECT id FROM gr_inscrieri WHERE org_id = ? ORDER BY id', asId).map((x) => x.id), [c1.id, e].sort((x, y) => x - y));
    assert.ok(one('SELECT id FROM gr_copii WHERE id = (SELECT copil_id FROM gr_inscrieri WHERE id = ?)', c1.id), 'copilul acceptat rămâne în grupă');

    // 🔄 link nou: cel vechi nu mai merge; oprite: formularul refuză
    r = await adm('POST', `/api/after-school/${asId}/inscrieri/link-nou`);
    assert.notEqual(r.body.setari.cod, cod);
    assert.equal((await pub('GET', `/api/after-school/inscriere/${cod}`)).status, 404);
    assert.equal((await pub('GET', `/api/after-school/inscriere/${r.body.setari.cod}`)).status, 200);
    r = await adm('GET', `/api/after-school/${asId}/inscrieri/afis`);
    assert.match(r.body.qr, /^<svg/);
    assert.ok(r.body.link.endsWith(r.body.link.split('/').pop()));
    await adm('PUT', `/api/after-school/${asId}/inscrieri/setari`, { pornit: false });
    assert.equal((await pub('GET', `/api/after-school/inscriere/${r.body.link.split('/').pop()}`)).status, 403);

    // 🧸 grădinița privată: vârsta (și grupa dorită), programul grupei; acceptarea face copilul cu vârsta
    r = await dpriv('PUT', `/api/gradinita/${priv}/inscrieri/setari`, { pornit: true });
    const codGr = r.body.setari.cod;
    r = await dpriv('POST', `/api/gradinita/${priv}/grupe`, { nume: 'Grupa mică', nivel: 'mica', program: 'prelungit' });
    const gm = r.body.grupa.id;
    r = await pub('GET', `/api/gradinita/inscriere/${codGr}`);
    assert.equal(r.status, 200);
    assert.ok(r.body.niveluri && !r.body.clase);
    assert.deepEqual(r.body.programe.map((p) => p.cheie), ['prelungit'], 'fără prețuri: programele grupelor');
    const pg = sesiune('10.20.0.9');
    r = await pg('POST', `/api/gradinita/inscriere/${codGr}`, { jeton: vechi(), prenume: 'Tudor', nume: 'Rusu', luna_start: luna, parinte: 'Ion Rusu', email: 'ion@exemplu.ro', acord: true });
    assert.equal(r.status, 400);
    assert.match(r.body.error, /vârsta/);
    r = await pg('POST', `/api/gradinita/inscriere/${codGr}`, { jeton: vechi(), prenume: 'Tudor', nume: 'Rusu', varsta: 3, nivel: 'mica', program: 'prelungit', luna_start: luna, parinte: 'Ion Rusu', email: 'ion@exemplu.ro', acord: 'on', clasa: 2 });
    assert.equal(r.status, 201);
    const rg = one('SELECT * FROM gr_inscrieri WHERE cod = ?', r.body.cod);
    assert.deepEqual([rg.varsta, rg.nivel, rg.clasa, rg.scoala], [3, 'mica', null, ''], 'la grădiniță: doar vârsta și grupa dorită');
    r = await dpriv('POST', `/api/gradinita/${priv}/inscrieri/${rg.id}/accepta`, { grupa_id: gm });
    assert.equal(r.status, 200);
    const cg = one('SELECT * FROM gr_copii WHERE id = ?', r.body.copil.id);
    assert.deepEqual([cg.prenume, cg.varsta, cg.grupa_id], ['Tudor', 3, gm]);
    assert.ok(!one('SELECT program FROM gr_hrana_copil WHERE copil_id = ?', cg.id), 'același program ca grupa: nimic în plus');
    // dacă grădinița devine de stat, înscrierile se închid
    run('UPDATE organizations SET privat = 0 WHERE id = ?', priv);
    assert.equal((await pub('GET', `/api/gradinita/inscriere/${codGr}`)).status, 404);
    assert.equal((await dpriv('GET', `/api/gradinita/${priv}/inscrieri`)).status, 404);

    // 🧪 after-school-ul demo: înscrierile pornite, 6 cereri în stări diferite, lista de așteptare
    Produse.seteaza('after_school', false);
    const admin = sesiune();
    assert.equal((await admin('POST', '/api/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' })).status, 200);
    r = await admin('POST', '/api/after-school/demo');
    assert.equal(r.status, 200);
    const demoId = r.body.org.id;
    r = await admin('GET', `/api/after-school/${demoId}/inscrieri`);
    assert.equal(r.status, 200);
    assert.equal(r.body.setari.pornit, true);
    assert.equal(r.body.cereri.length, 6);
    assert.ok(new Set(r.body.cereri.map((x) => x.stare)).size >= 5);
    assert.equal(r.body.cereri.filter((x) => x.stare === 'asteptare').length, 2);
    assert.ok(r.body.cereri.find((x) => x.stare === 'acceptata').copil_id);
    assert.equal((await pub('GET', `/api/after-school/inscriere/${r.body.setari.cod}`)).status, 200, 'demo-ul merge și cu after-school-ul oprit');
    assert.equal((await admin('POST', '/api/after-school/demo')).status, 200, 'se reface fără erori');
    assert.equal((await admin('GET', `/api/after-school/${demoId}/inscrieri`)).body.cereri.length, 6);
  } finally {
    server.close();
  }
});

test('înscrierile: paginile, manualele și textele (fără sedile, modulele încărcate la nevoie)', () => {
  const surse = ['js/centru/inscriere.js', 'js/centru/inscrieri.js', '../server/inscrieri.js', 'js/manual/art-after-school.js', 'js/manual/art-gradinita.js'].map((f) => fs.readFileSync(path.join(PUBLIC, f), 'utf8'));
  for (const s of surse) assert.ok(!/[şţŞŢ]/.test(s), 'ș și ț cu virgulă, nu cu sedilă');
  const portal = fs.readFileSync(path.join(PUBLIC, 'js/centru/portal.js'), 'utf8');
  assert.match(portal, /import\('\.\/inscriere\.js'\)/, 'formularul public se încarcă la nevoie');
  assert.match(portal, /import\('\.\/inscrieri\.js'\)/, 'pagina din portal se încarcă la nevoie');
  assert.ok(!/from '\.\/inscrier/.test(portal), 'nu la pornire');
  // formularul: capcana, acordul cu linkul spre confidențialitate, fără câmpuri interzise
  const f = surse[0];
  assert.match(f, /name: 'site_web'/);
  assert.match(f, /name: 'acord', required: true/);
  assert.match(f, /\/confidentialitate#inscrieri/);
  assert.ok(!/name: '(cnp|data_nasterii|adresa)'/.test(f));
  const conf = fs.readFileSync(path.join(PUBLIC, 'confidentialitate.html'), 'utf8');
  assert.match(conf, /id="inscrieri"/);
  assert.match(conf, /6 luni/);
  // manualele: câte un articol în fiecare (after-school și grădinița)
  assert.match(surse[3], /id: 'after-school-inscrieri'/);
  assert.match(surse[4], /id: 'gradinita-inscrieri'/);
});

test('la grădiniță, textele pentru familie spun „grădinița”, nu „centrul”', () => {
  const { laGradinita } = require('../server/inscrieri');
  assert.equal(laGradinita('Cererea a ajuns la centru. Vă contactăm în curând.'), 'Cererea a ajuns la grădiniță. Vă contactăm în curând.');
  assert.equal(laGradinita('Centrul vă dă linkul paginii familiei.'), 'Grădinița vă dă linkul paginii familiei.');
  assert.equal(laGradinita('Bifați acordul de a fi contactat de centru, ca centrul să vă poată contacta; mesajul centrului.'), 'Bifați acordul de a fi contactat de grădiniță, ca grădinița să vă poată contacta; mesajul grădiniței.');
});
