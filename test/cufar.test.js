'use strict';
// 🗝️ Cufărul cu jocuri: câteva jocuri de la început, descoperiri după lecții, jocuri alese cu chei
// (o cheie pe lecție, un joc = 3 chei), totul socotit din progres (deci și retroactiv); părintele poate deschide tot.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
process.env.CUFAR_TREPTAT = '1'; // deschiderea treptată (cum va fi la lansare)

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { run } = require('../server/db');
const C = require('../server/cufar');

test('cufărul cu jocuri: start, descoperiri, chei, părinte', async () => {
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
  const lectie = (id, n) => run('INSERT INTO drum (student_id, lesson, facuta) VALUES (?, ?, 1)', id, `l${n}`);
  try {
    // fiecare joc al clasei care se joacă acasă are locul lui în cufăr
    const { GAMES } = require('../server/games');
    const toateCasa = GAMES.filter((g) => g.acasa?.length).map((g) => g.id).sort();
    const inCufar = [...C.START, ...C.DESCOPERIRI.map(([, id]) => id), ...C.CU_CHEI].filter((id) => !C.APP[id]).sort();
    assert.deepEqual(inCufar, toateCasa);

    await p('POST', '/inscriere', { email: 'bunica@ex.ro', password: 'parola123', acord: true });
    const ion = (await p('POST', '/copii', { first_name: 'Ion', grade: 2, gender: 'M' })).body.copil;
    let st = (await p('GET', `/copii/${ion.id}/cufar`)).body;
    assert.deepEqual(st.deschise.sort(), [...C.START].sort());
    assert.equal(st.chei.castigate, 0);
    assert.equal(st.chei.de_ales, 0);
    assert.equal(st.chei.urmatorul_la, 3);
    assert.deepEqual(st.urmatoarea, { prag: 2, lipsa: 2 });
    assert.equal((await p('POST', `/copii/${ion.id}/cufar/deschide`, { joc: 'elasticul' })).status, 402);
    assert.equal((await p('POST', `/copii/${ion.id}/cufar/deschide`, { joc: 'magazin' })).status, 400, 'descoperirile nu se cumpără');

    // 3 lecții: Magazinul se descoperă singur, iar cu 3 chei alege Elasticul
    for (let i = 0; i < 3; i++) lectie(ion.id, i);
    st = (await p('GET', `/copii/${ion.id}/cufar`)).body;
    assert.ok(st.deschise.includes('magazin'));
    assert.deepEqual(st.nou.map((x) => x.id), ['magazin']);
    assert.equal(st.chei.castigate, 3);
    assert.equal(st.chei.de_ales, 1, 'la 3 chei se alege un joc');
    st = (await p('POST', `/copii/${ion.id}/cufar/vazut`, {})).body;
    assert.equal(st.nou.length, 0, 'descoperirea se arată o singură dată');
    st = (await p('POST', `/copii/${ion.id}/cufar/deschide`, { joc: 'elasticul' })).body;
    assert.ok(st.deschise.includes('elasticul'));
    // cheile sunt progres: nu se cheltuie, rămân 3; următorul joc se alege la 6 chei
    assert.equal(st.chei.castigate, 3);
    assert.equal(st.chei.de_ales, 0);
    assert.equal(st.chei.urmatorul_la, 6);
    assert.equal((await p('POST', `/copii/${ion.id}/cufar/deschide`, { joc: 'fazan' })).status, 402);
    // un joc deja deschis nu mai folosește un loc
    assert.equal((await p('POST', `/copii/${ion.id}/cufar/deschide`, { joc: 'elasticul' })).body.chei.de_ales, 0);
    assert.equal(C.eDeschis(ion.id, 'elasticul'), true);
    assert.equal(C.eDeschis(ion.id, 'fazan'), false);
    assert.equal(C.eDeschis(ion.id, 'un-joc-nou'), true);

    // părintele deschide tot
    await p('PUT', '/pin', { pin: '1234' });
    assert.equal((await p('PUT', `/copii/${ion.id}/setari`, { toate_jocurile: 1 })).status, 200);
    st = (await p('GET', `/copii/${ion.id}/cufar`)).body;
    assert.equal(st.toate, true);
    assert.equal(st.deschise.length, st.jocuri.length);
    assert.equal(st.nou.length, 0);
  } finally {
    server.close();
  }
});
