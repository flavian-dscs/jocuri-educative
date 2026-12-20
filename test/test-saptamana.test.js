'use strict';
// Marea provocare a săptămânii: se deschide vineri (sau după 3 zile active), 10 întrebări din lecțiile
// săptămânii, două încercări, bronz/argint/aur cu cufărul (o medalie mai bună dă doar diferența),
// trofeul în vitrină și obiectul de campion după prima săptămână câștigată.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');

test('Marea provocare a săptămânii', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const p = async (method, url, body) => {
    const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json() };
  };
  try {
    await p('POST', '/inscriere', { email: 'tata@ex.ro', password: 'parola123', acord: true });
    const dan = (await p('POST', '/copii', { first_name: 'Dan', grade: 2, gender: 'M' })).body.copil;

    // marți, fără zile active: încuiată
    process.env.ZI_AZI = '2026-12-15';
    let st = (await p('GET', `/copii/${dan.id}/marea-provocare`)).body;
    assert.equal(st.deschis, false);
    assert.equal(st.zile_pana_vineri, 3);
    assert.equal((await p('POST', `/copii/${dan.id}/marea-provocare`, {})).status, 403);

    // lecții lucrate săptămâna asta
    const C = require('../server/catalog').catalog();
    const lectii = [...C.lectii.values()].filter((l) => l.grade === 2 && l.subject === 'matematica').slice(0, 3);
    for (const l of lectii) run('INSERT INTO drum (student_id, lesson, facuta) VALUES (?, ?, 1)', dan.id, l.id);

    // vineri: deschisă
    process.env.ZI_AZI = '2026-12-18';
    st = (await p('GET', `/copii/${dan.id}/marea-provocare`)).body;
    assert.equal(st.deschis, true);
    assert.equal(st.poate, true);
    assert.equal(st.lectii_saptamana, 3);
    assert.ok(st.trofeu.icon && st.trofeu.nume);

    const banuti0 = one('SELECT coins FROM students WHERE id = ?', dan.id).coins;
    const t1 = (await p('POST', `/copii/${dan.id}/marea-provocare`, {})).body;
    assert.equal(t1.intrebari.length, 10);
    assert.ok(t1.intrebari.every((q) => !('corect' in q)));
    assert.ok(t1.din_saptamana >= 3);
    const q1 = JSON.parse(one('SELECT intrebari FROM test_saptamana WHERE id = ?', t1.id).intrebari);
    assert.ok(q1.filter((q) => lectii.some((l) => l.id === q.lectie)).length >= 8, 'mai ales din lecțiile săptămânii');

    // 8 corecte: argint
    const r1 = (await p('POST', `/copii/${dan.id}/marea-provocare/${t1.id}`, { raspunsuri: q1.map((q, i) => (i < 8 ? q.corect : (q.corect + 1) % q.choices.length)) })).body;
    assert.equal(r1.corecte, 8);
    assert.equal(r1.medalie.id, 'argint');
    assert.equal(r1.cufar.banuti, 25);
    assert.equal(r1.cufar.obiect.id, 'stele-campion', 'prima săptămână: stelele campionului');
    assert.equal(one('SELECT coins FROM students WHERE id = ?', dan.id).coins, banuti0 + 25);
    assert.ok(one("SELECT 1 AS x FROM avatar_obiecte WHERE student_id = ? AND obiect = 'stele-campion'", dan.id));
    assert.equal(r1.stare.poate, true, 'mai are o încercare pentru aur');

    // a doua încercare: aur → doar diferența
    const t2 = (await p('POST', `/copii/${dan.id}/marea-provocare`, {})).body;
    const q2 = JSON.parse(one('SELECT intrebari FROM test_saptamana WHERE id = ?', t2.id).intrebari);
    const r2 = (await p('POST', `/copii/${dan.id}/marea-provocare/${t2.id}`, { raspunsuri: q2.map((q) => q.corect) })).body;
    assert.equal(r2.medalie.id, 'aur');
    assert.equal(r2.cufar.banuti, 15);
    assert.equal(r2.cufar.imbunatatit, true);
    assert.equal(r2.cufar.obiect, null, 'tot o săptămână câștigată');
    assert.equal(r2.stare.poate, false);
    assert.equal((await p('POST', `/copii/${dan.id}/marea-provocare`, {})).status, 429);

    // vitrina
    const v = (await p('GET', `/copii/${dan.id}/trofee`)).body;
    assert.equal(v.castigate, 1);
    assert.equal(v.aur, 1);
    assert.equal(v.trofee[0].medalie.id, 'aur');
    assert.equal(v.campion.find((o) => o.id === 'stele-campion').are, true);

    // obiectul de campion nu se cumpără
    const cump = await p('POST', `/copii/${dan.id}/garderoba/cumpara`, { obiect: 'cununa-lauri' });
    assert.ok([403, 404].includes(cump.status));

    // săptămâna viitoare: alt trofeu, încercări noi; un test de săptămâna trecută nu mai poate fi trimis
    const t3 = (await p('POST', `/copii/${dan.id}/marea-provocare`, {}).catch(() => ({}))).body;
    process.env.ZI_AZI = '2026-12-25';
    const st2 = (await p('GET', `/copii/${dan.id}/marea-provocare`)).body;
    assert.notEqual(st2.trofeu.n, st.trofeu.n);
    assert.equal(st2.incercari, 0);
    if (t3?.id) assert.equal((await p('POST', `/copii/${dan.id}/marea-provocare/${t3.id}`, { raspunsuri: [] })).status, 409);
  } finally {
    delete process.env.ZI_AZI;
    server.close();
  }
});
