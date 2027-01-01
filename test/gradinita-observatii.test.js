'use strict';
// 📓 Jurnalul de observații, 📋 Fișa de apreciere și 📝 Ciorna Raportului descriptiv (grădinița, G3 + G4 + G8):
// cine vede și cine scrie, validarea, golurile, fișa cu A / D / Ns, ciorna făcută doar din ce e salvat, demo-ul.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.GRADINITA;
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const Produse = require('../server/produse');
const O = require('../server/gradinita-observatii');
const G = require('../server/gradinita');

const SEDILA = /[şţŞŢ]/;

test('structura fișei: 5 domenii, indicatori pe fiecare, propoziții fără gen și fără sedilă', () => {
  assert.deepEqual(Object.keys(O.DOMENII), ['A', 'B', 'C', 'D', 'E']);
  for (const d of Object.keys(O.DOMENII)) assert.ok(O.INDICATORI.filter((i) => i.domeniu === d).length >= 4, d);
  assert.equal(new Set(O.INDICATORI.map((i) => i.id)).size, O.INDICATORI.length);
  for (const i of O.INDICATORI) {
    assert.match(i.s, /^să[ -]/, i.id);
    assert.ok(!/\bsingur[aă]?\b/.test(`${i.t} ${i.s}`), `${i.id}: fără cuvinte cu gen`);
  }
  assert.match(O.ETICHETA_PROPUSA, /Structură propusă, de verificat cu o educatoare/);
  assert.deepEqual(Object.keys(O.MOMENTE), ['initiala', 'intermediara', 'finala']);
  assert.deepEqual(O.SECTIUNI.map((s) => s.cheie), ['A', 'E', 'D', 'B', 'C', 'final']);
  assert.equal(O.anScolar('2026-12-29'), '2026-2027');
  assert.equal(O.anScolar('2027-06-10'), '2026-2027');
  assert.equal(O.anScolar('2027-09-01'), '2027-2028');
  for (const f of ['server/gradinita-observatii.js', 'server/routes/gradinita-observatii.js', 'public/js/centru/observatii.js', 'public/css/centru-observatii.css']) {
    assert.ok(!SEDILA.test(fs.readFileSync(path.join(__dirname, '..', f), 'utf8')), `${f}: ș și ț cu virgulă`);
  }
});

test('observațiile, fișa și ciorna: roluri, validare, goluri, niveluri, ciorna din datele salvate', async () => {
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
      return { status: res.status, body: await res.json().catch(() => null) };
    };
  };
  const cont = (email, nume, orgId, rol) => {
    const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", email, nume, hashPassword('parola123')).lastInsertRowid);
    run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', orgId, id, rol);
    return id;
  };
  const intra = async (email, parola = 'parola123') => { const s = sesiune(); assert.equal((await s('POST', '/api/auth/login', { email, password: parola })).status, 200); return s; };
  try {
    Produse.seteaza('gradinita', true);
    const orgId = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița cu PP nr. 7', 'gradinita')").lastInsertRowid);
    cont('dir@obs.ro', 'Dana Director', orgId, 'director');
    const ed1 = cont('ed1@obs.ro', 'Elena Educatoare', orgId, 'profesor');
    const ed1b = cont('ed1b@obs.ro', 'Corina Educatoare', orgId, 'profesor');
    const ed2 = cont('ed2@obs.ro', 'Ioana Educatoare', orgId, 'profesor');
    cont('sec@obs.ro', 'Sorin Secretar', orgId, 'secretariat');
    cont('cnt@obs.ro', 'Carmen Contabil', orgId, 'contabilitate');
    const [dir, e1, e1b, e2, sec, cnt] = await Promise.all(['dir', 'ed1', 'ed1b', 'ed2', 'sec', 'cnt'].map((x) => intra(`${x}@obs.ro`)));
    const U = `/api/gradinita/${orgId}`;
    const gm = (await dir('POST', `${U}/grupe`, { nume: 'Grupa mare Albinuțele', nivel: 'mare', educatoare: [ed1, ed1b] })).body.grupa.id;
    const gj = (await dir('POST', `${U}/grupe`, { nume: 'Grupa mijlocie', nivel: 'mijlocie', educatoare: [ed2] })).body.grupa.id;
    const copil = async (gid, prenume) => (await sec('POST', `${U}/grupe/${gid}/copii`, { prenume, nume: 'Pop', varsta: 5 })).body.copil;
    const ana = await copil(gm, 'Ana');
    const matei = await copil(gm, 'Matei');
    const sofia = await copil(gj, 'Sofia');

    // ✍️ educatoarea grupei scrie o observație despre unul sau mai mulți copii
    let r = await e1('POST', `${U}/grupe/${gm}/observatii`, { text: 'A numărat 12 cuburi fără greșeală și a făcut un turn.', domenii: ['E', 'C', 'E', 'X'], copii: [ana.id] });
    assert.equal(r.status, 201);
    const o1 = r.body.observatie;
    assert.deepEqual(o1.domenii, ['C', 'E'], 'domeniile: doar A–E, o singură dată');
    assert.equal(o1.zi, G.azi(), 'data implicită: azi');
    assert.equal(o1.a_mea, true);
    r = await e1('POST', `${U}/grupe/${gm}/observatii`, { text: 'Au construit podul împreună și și-au împărțit piesele.', domenii: ['B'], copii: [ana.id, matei.id], zi: G.ziPlus(G.azi(), -1) });
    assert.equal(r.status, 201);
    const o2 = r.body.observatie;
    assert.deepEqual(o2.copii.map((c) => c.prenume).sort(), ['Ana', 'Matei']);
    // la grupa mijlocie, o observație despre Sofia (alt copil, altă grupă)
    r = await e2('POST', `${U}/grupe/${gj}/observatii`, { text: 'A pus masa pentru toată grupa, câte o farfurie la fiecare.', domenii: ['B', 'E'], copii: [sofia.id] });
    assert.equal(r.status, 201);
    const oSofia = r.body.observatie;

    // 🚫 validarea
    const rau = async (corp, mesaj) => { const x = await e1('POST', `${U}/grupe/${gm}/observatii`, corp); assert.equal(x.status, 400, mesaj); return x; };
    await rau({ text: '', domenii: ['A'], copii: [ana.id] }, 'fără text');
    await rau({ text: 'x'.repeat(501), domenii: ['A'], copii: [ana.id] }, 'peste 500 de caractere');
    assert.equal((await e1('POST', `${U}/grupe/${gm}/observatii`, { text: 'x'.repeat(500), domenii: ['A'], copii: [ana.id] })).status, 201, 'exact 500 de caractere');
    await rau({ text: 'Ceva văzut', domenii: [], copii: [ana.id] }, 'fără domeniu');
    await rau({ text: 'Ceva văzut', domenii: ['Z'], copii: [ana.id] }, 'domeniu necunoscut');
    await rau({ text: 'Ceva văzut', domenii: ['A'], copii: [] }, 'fără copil');
    await rau({ text: 'Ceva văzut', domenii: ['A'], copii: [sofia.id] }, 'copil din altă grupă');
    await rau({ text: 'Ceva văzut', domenii: ['A'], copii: [ana.id], zi: G.ziPlus(G.azi(), 1) }, 'o zi din viitor');
    await rau({ text: 'Ceva văzut', domenii: ['A'], copii: [ana.id], zi: '2026-02-30' }, 'o dată greșită');
    await rau({ text: 'Ceva văzut', domenii: ['A'], copii: [ana.id], activitate_id: 'nu-exista' }, 'o activitate necunoscută');
    const act = require('../server/idei-gradinita').ACTIVITATI[0];
    r = await e1('POST', `${U}/grupe/${gm}/observatii`, { text: 'A descris imaginea în propoziții.', domenii: ['D'], copii: [matei.id], activitate_id: act.id });
    assert.equal(r.body.observatie.activitate, act.titlu, 'legătura cu activitatea păstrează titlul');
    const oMatei = r.body.observatie;

    // 👀 cine vede: educatoarele grupei și directorul; nu educatoarea altei grupe, nu secretariatul, nu contabilitatea
    r = await dir('GET', `${U}/grupe/${gm}/observatii`);
    assert.equal(r.status, 200);
    assert.equal(r.body.poate_scrie, false, 'directorul citește, nu scrie');
    assert.ok(r.body.observatii.some((o) => o.id === o1.id));
    assert.ok(!r.body.observatii.some((o) => o.id === oSofia.id), 'doar observațiile grupei');
    assert.equal((await e1b('GET', `${U}/grupe/${gm}/observatii`)).body.poate_scrie, true, 'a doua educatoare a grupei');
    for (const [s, cine] of [[e2, 'educatoarea altei grupe'], [sec, 'secretariatul'], [cnt, 'contabilitatea']]) {
      for (const url of [`/grupe/${gm}/observatii`, `/grupe/${gm}/observatii/goluri`, `/grupe/${gm}/fisa`, `/grupe/${gm}/fisa/tipar`, `/grupe/${gm}/copii/${ana.id}/fisa`, `/grupe/${gm}/raport`, `/grupe/${gm}/copii/${ana.id}/raport`]) {
        const x = await s('GET', U + url);
        assert.equal(x.status, 403, `${cine}: ${url}`);
        assert.ok(!JSON.stringify(x.body).includes('cuburi'), `${cine} nu vede textul`);
      }
    }
    assert.equal((await sec('POST', `${U}/grupe/${gm}/observatii`, { text: 'Ceva văzut', domenii: ['A'], copii: [ana.id] })).status, 403);
    assert.equal((await dir('POST', `${U}/grupe/${gm}/observatii`, { text: 'Ceva văzut', domenii: ['A'], copii: [ana.id] })).status, 403, 'directorul nu scrie în jurnalul grupei');
    // la after-school nu există
    assert.equal((await e1('GET', `/api/after-school/${orgId}/grupe/${gm}/observatii`)).status === 200, false);
    // 👪 părintele: pagina lui nu are observațiile, fișa sau ciorna
    const p = sesiune();
    r = await p('GET', `/api/gradinita/p/${ana.link.split('/').pop()}`);
    assert.equal(r.status, 200);
    const pag = JSON.stringify(r.body);
    assert.ok(!pag.includes('cuburi') && !pag.includes('podul') && !/observatii|fisa|ciorna/.test(pag), 'părintele nu vede observațiile');
    assert.equal((await p('GET', `${U}/grupe/${gm}/observatii`)).status, 401);

    // 🔎 filtrele: pe copil și pe domeniu
    r = await e1('GET', `${U}/grupe/${gm}/observatii?copil=${matei.id}`);
    assert.deepEqual(r.body.observatii.map((o) => o.id).sort(), [o2.id, oMatei.id].sort());
    r = await e1('GET', `${U}/grupe/${gm}/observatii?domeniu=B`);
    assert.deepEqual(r.body.observatii.map((o) => o.id), [o2.id]);

    // ✏️ schimbă și șterge doar cine a scris
    assert.equal((await e1b('PUT', `${U}/grupe/${gm}/observatii/${o1.id}`, { text: 'Altceva', domenii: ['A'], copii: [ana.id] })).status, 403);
    assert.equal((await e1b('DELETE', `${U}/grupe/${gm}/observatii/${o1.id}`)).status, 403);
    assert.equal((await e2('PUT', `${U}/grupe/${gj}/observatii/${o1.id}`, { text: 'Altceva', domenii: ['A'], copii: [sofia.id] })).status, 404, 'din altă grupă: nu există');
    r = await e1('PUT', `${U}/grupe/${gm}/observatii/${o1.id}`, { text: 'A numărat 12 cuburi și a construit un turn.', domenii: ['E'], copii: [ana.id] });
    assert.equal(r.status, 200);
    assert.equal(r.body.observatie.schimbata, true);
    assert.deepEqual(r.body.observatie.domenii, ['E']);
    const deSters = (await e1('POST', `${U}/grupe/${gm}/observatii`, { text: 'De șters', domenii: ['A'], copii: [matei.id] })).body.observatie;
    assert.equal((await e1('DELETE', `${U}/grupe/${gm}/observatii/${deSters.id}`)).status, 200);
    assert.equal(one('SELECT COUNT(*) AS n FROM gr_observatie_copii WHERE observatie_id = ?', deSters.id).n, 0);

    // 🕳️ golurile: numărul observațiilor pe domeniu, pe copil, în ordinea listei (nu după număr)
    r = await e1('GET', `${U}/grupe/${gm}/observatii/goluri?perioada=an`);
    assert.equal(r.status, 200);
    const gA = r.body.copii.find((c) => c.id === ana.id);
    assert.deepEqual(gA.numar, { A: 1, B: 1, C: 0, D: 0, E: 1 }, 'Ana: turnul (E), podul (B) și nota de 500 de caractere (A)');
    assert.deepEqual(gA.fara, ['C', 'D']);
    assert.deepEqual(r.body.copii.map((c) => c.prenume), G.copiiGrupei(gm).map((c) => c.prenume), 'ordinea grupei');
    assert.ok(!('loc' in gA) && !('scor' in gA), 'fără clasament');
    assert.equal(r.body.cu_goluri, 2);

    // 📋 fișa de apreciere: niveluri A / D / Ns, salvate doar de educatoare
    r = await e1('GET', `${U}/grupe/${gm}/copii/${ana.id}/fisa`);
    assert.equal(r.status, 200);
    assert.equal(r.body.fise.initiala, null, 'nimic completat singur');
    assert.ok(r.body.observatii.E.some((o) => o.id === o1.id), 'observațiile stau lângă indicatorii domeniului');
    assert.ok(!r.body.observatii.E.some((o) => o.id === oMatei.id), 'doar ale copilului');
    assert.match(r.body.eticheta, /Structură propusă/);
    const F = `${U}/grupe/${gm}/copii/${ana.id}/fisa`;
    assert.equal((await e1('PUT', `${F}/initiala`, { niveluri: { E3: 'X' } })).status, 400, 'nivel necunoscut');
    assert.equal((await e1('PUT', `${F}/initiala`, { niveluri: { Z9: 'A' } })).status, 400, 'indicator necunoscut');
    assert.equal((await e1('PUT', `${F}/altul`, { niveluri: { E3: 'A' } })).status, 400, 'moment necunoscut');
    assert.equal((await dir('PUT', `${F}/initiala`, { niveluri: { E3: 'A' } })).status, 403, 'directorul nu completează');
    assert.equal((await e2('PUT', `${F}/initiala`, { niveluri: { E3: 'A' } })).status, 403);
    assert.equal((await e1('PUT', `${F}/initiala`, { niveluri: { E3: 'A' }, discutat_la: G.ziPlus(G.azi(), 2) })).status, 400, 'discuția cu familia nu e în viitor');
    r = await e1('PUT', `${F}/initiala`, { niveluri: { E3: 'A', E1: 'D', D1: 'Ns', B1: 'A' } });
    assert.equal(r.status, 200);
    r = await e1('PUT', `${F}/initiala`, { niveluri: { E1: 'A', B1: '' }, concluzii: 'Îi place să construiască.', discutat_la: G.azi() });
    assert.deepEqual(r.body.fise.initiala.niveluri, { E3: 'A', E1: 'A', D1: 'Ns' }, 'o schimbare păstrează celelalte niveluri; golul șterge nivelul');
    assert.equal(r.body.fise.initiala.discutat_la, G.azi());
    assert.equal(r.body.fise.intermediara, null);
    r = await e1('PUT', `${F}/intermediara`, { niveluri: { D1: 'D' } });
    assert.equal(r.body.fise.intermediara.niveluri.D1, 'D');
    assert.equal(r.body.fise.initiala.niveluri.D1, 'Ns', 'fiecare moment are nivelurile lui (progresul față de copilul însuși)');
    r = await dir('GET', `${U}/grupe/${gm}/fisa`);
    assert.equal(r.status, 200);
    const fa = r.body.copii.find((c) => c.id === ana.id);
    assert.equal(fa.momente.initiala.completate, 3);
    assert.ok(!('niveluri' in fa.momente.initiala), 'lista grupei nu arată nivelurile');
    r = await dir('GET', `${U}/grupe/${gm}/fisa/tipar`);
    assert.equal(r.body.copii.length, 2);
    assert.equal(r.body.copii.find((c) => c.id === ana.id).fise.initiala.niveluri.E3, 'A');

    // 📝 ciorna: doar la grupa mare, doar din ce e salvat (fișa cea mai nouă completată și observațiile alese ale copilului)
    assert.equal((await e2('GET', `${U}/grupe/${gj}/raport`)).status, 400, 'nu la grupa mijlocie');
    r = await e1('GET', `${U}/grupe/${gm}/copii/${ana.id}/raport`);
    assert.equal(r.status, 200);
    assert.equal(r.body.salvata, null);
    assert.equal(r.body.propunere.sursa, 'intermediara', 'fișa finală nu e completată: ciorna pornește de la cea intermediară');
    r = await e1('POST', `${U}/grupe/${gm}/copii/${ana.id}/raport/propunere`, { observatii: [o1.id, oMatei.id, oSofia.id, 999999], niveluri: { E5: 'A' } });
    assert.equal(r.status, 200);
    assert.deepEqual(r.body.observatii, [o1.id], 'doar observațiile copilului, din grupa lui');
    const tot = r.body.sectiuni.map((s) => s.text).join(' ');
    assert.ok(!tot.includes('farfurie') && !tot.includes('imaginea'), 'nicio observație a altui copil');
    assert.ok(!tot.includes('ființele vii'), 'un nivel trimis de pagină nu intră');
    const D = r.body.sectiuni.find((s) => s.cheie === 'D').text;
    assert.match(D, /^Ana încă învață să povestească o întâmplare/, 'D la D1 (fișa intermediară)');
    assert.ok(r.body.sectiuni.find((s) => s.cheie === 'E').text.includes('12 cuburi'), 'observația aleasă');
    assert.match(r.body.sectiuni.find((s) => s.cheie === 'A').text, /Fișa nu are încă aprecieri/);
    // fișa finală are prioritate când e completată
    await e1('PUT', `${F}/finala`, { niveluri: { E3: 'A', E1: 'A', D1: 'A' }, concluzii: 'Gata pentru clasa pregătitoare.' });
    r = await e1('POST', `${U}/grupe/${gm}/copii/${ana.id}/raport/propunere`, { observatii: [] });
    assert.equal(r.body.sursa, 'finala');
    assert.match(r.body.sectiuni.find((s) => s.cheie === 'E').text, /^Ana grupează obiecte după două criterii și numără până la 10/);
    assert.match(r.body.sectiuni.find((s) => s.cheie === 'final').text, /se descurcă cu ușurință la .*Gata pentru clasa pregătitoare\./);
    assert.ok(!SEDILA.test(JSON.stringify(r.body)));
    // salvarea textului schimbat de educatoare
    const sect = r.body.sectiuni.map((s) => (s.cheie === 'final' ? { ...s, text: 'Textul meu, scris de mână.' } : s));
    assert.equal((await dir('PUT', `${U}/grupe/${gm}/copii/${ana.id}/raport`, { sectiuni: sect })).status, 403, 'directorul nu scrie ciorna');
    assert.equal((await e1('PUT', `${U}/grupe/${gm}/copii/${ana.id}/raport`, { sectiuni: [] })).status, 400, 'goală');
    assert.equal((await e1('PUT', `${U}/grupe/${gm}/copii/${ana.id}/raport`, { sectiuni: [{ cheie: 'A', text: 'x'.repeat(3001) }] })).status, 400);
    r = await e1('PUT', `${U}/grupe/${gm}/copii/${ana.id}/raport`, { sectiuni: [...sect, { cheie: 'altceva', text: 'nu intră' }], observatii: [o1.id, oSofia.id] });
    assert.equal(r.status, 200);
    assert.equal(r.body.salvata.sectiuni.find((s) => s.cheie === 'final').text, 'Textul meu, scris de mână.');
    assert.ok(!JSON.stringify(r.body.salvata).includes('nu intră'));
    assert.deepEqual(r.body.salvata.observatii, [o1.id]);
    r = await dir('GET', `${U}/grupe/${gm}/copii/${ana.id}/raport`);
    assert.equal(r.body.salvata.sectiuni.find((s) => s.cheie === 'final').text, 'Textul meu, scris de mână.', 'directorul o citește');
    r = await dir('GET', `${U}/grupe/${gm}/raport`);
    assert.ok(r.body.copii.find((c) => c.id === ana.id).salvata_la);
    assert.equal(r.body.copii.find((c) => c.id === matei.id).salvata_la, null);

    // 🗑️ copilul scos din grădiniță: observațiile, fișele și ciorna rămân la „📦 Copiii plecați” (decizia lui Flavian,
    // 01.01.2027; test/gradinita-pastrare.test.js), iar educatoarele nu-l mai văd în grupă
    const scos = await sec('DELETE', `${U}/grupe/${gm}/copii/${ana.id}`);
    assert.equal(scos.status, 200);
    assert.equal(scos.body.sters, false);
    assert.ok(one('SELECT COUNT(*) AS n FROM gr_fisa WHERE copil_id = ?', ana.id).n > 0);
    assert.ok(!(await e1('GET', `${U}/grupe/${gm}/fisa`)).body.copii.some((c) => c.id === ana.id));
    // „🗑️ Șterge acum” de la director: pleacă toate
    assert.equal((await dir('DELETE', `${U}/plecati/${ana.id}`)).status, 200);
    assert.equal(one('SELECT COUNT(*) AS n FROM gr_fisa WHERE copil_id = ?', ana.id).n, 0);
    assert.equal(one('SELECT COUNT(*) AS n FROM gr_raport_ciorna WHERE copil_id = ?', ana.id).n, 0);
    assert.equal(one('SELECT COUNT(*) AS n FROM gr_observatie_copii WHERE copil_id = ?', ana.id).n, 0);

    // 🎬 demo: observații, fișa inițială la toată grupa mare, o ciornă; ale educatoarei grupei
    const admin = await intra('admin@jocuri-educative.ro', 'parola-admin');
    r = await admin('POST', '/api/gradinita/demo');
    assert.equal(r.status, 200);
    const demo = r.body.org.id;
    const grupe = (await admin('GET', `/api/gradinita/${demo}`)).body.grupe;
    const mare = grupe.find((x) => x.nivel === 'mare');
    r = await admin('GET', `/api/gradinita/${demo}/grupe/${mare.id}/observatii`);
    assert.ok(r.body.observatii.length >= 10);
    assert.ok(r.body.goluri.copii.some((c) => c.fara.length), 'în demo se văd și golurile');
    r = await admin('GET', `/api/gradinita/${demo}/grupe/${mare.id}/fisa`);
    assert.ok(r.body.copii.every((c) => c.momente.initiala?.completate === O.INDICATORI.length), 'fișa inițială completată la fiecare copil');
    assert.ok(r.body.copii.every((c) => !c.momente.finala));
    r = await admin('GET', `/api/gradinita/${demo}/grupe/${mare.id}/raport`);
    assert.equal(r.body.copii.filter((c) => c.salvata_la).length, 1, 'o ciornă salvată');
    const mica = grupe.find((x) => x.nivel === 'mica');
    assert.equal((await admin('GET', `/api/gradinita/${demo}/grupe/${mica.id}/fisa`)).body.copii.filter((c) => c.momente.initiala).length, 0);
    // refacerea demo-ului nu dublează nimic
    await admin('POST', '/api/gradinita/demo');
    const mare2 = (await admin('GET', `/api/gradinita/${demo}`)).body.grupe.find((x) => x.nivel === 'mare');
    assert.equal((await admin('GET', `/api/gradinita/${demo}/grupe/${mare2.id}/observatii`)).body.observatii.length, 12);
  } finally {
    Produse.seteaza('gradinita', false);
    server.close();
  }
});
