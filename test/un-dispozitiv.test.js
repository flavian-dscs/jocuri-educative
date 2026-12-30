'use strict';
// 📱 Un profil de copil (acasă) e deschis pe un singur dispozitiv o dată (Flavian, 30.12.2026): dispozitivul care îl
// deschide îl ia, celălalt vede „s-a deschis pe alt dispozitiv” și îl poate lua înapoi oricând (nimeni nu rămâne blocat).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server/index');
const { run } = require('../server/db');

test('un profil de copil pe un singur dispozitiv o dată, cu „ia-l înapoi” mereu posibil', async () => {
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
    const id = (await p('POST', '/copii', { first_name: 'Ana', gender: 'F', grade: 2 })).body.copil.id;
    const frate = (await p('POST', '/copii', { first_name: 'Ion', gender: 'M', grade: 1 })).body.copil.id;
    const d = (dispozitiv, preia) => p('POST', `/copii/${id}/dispozitiv`, { dispozitiv, preia });
    const A = 'tableta-aaaaaaaa';
    const B = 'telefon-bbbbbbbb';
    assert.deepEqual((await d(A, true)).body, { ok: true, preluat: false }, 'primul dispozitiv deschide profilul');
    assert.equal((await d(A, false)).body.ok, true, 'pulsul aceluiași dispozitiv');
    assert.deepEqual((await d(B, true)).body, { ok: true, preluat: true }, 'al doilea dispozitiv deschide profilul și îl ia');
    assert.deepEqual((await d(A, false)).body, { ok: false, prenume: 'Ana' }, 'primul dispozitiv află că profilul e pe alt dispozitiv');
    assert.equal((await d(A, true)).body.ok, true, 'îl poate lua înapoi oricând');
    assert.equal((await d(B, false)).body.ok, false);
    // alt copil pe același dispozitiv: profiluri separate, fără legătură între ele
    assert.equal((await p('POST', `/copii/${frate}/dispozitiv`, { dispozitiv: B, preia: false })).body.ok, true);
    // dispozitivul care nu mai trimite puls de 2 minute nu mai ține profilul
    run('UPDATE dispozitiv_copil SET vazut = ? WHERE student_id = ?', Date.now() - 3 * 60e3, id);
    assert.equal((await d(B, false)).body.ok, true);
    // fără un id de dispozitiv bun: nu oprim nimic
    assert.equal((await d('x', false)).body.ok, true);
    assert.equal((await p('POST', '/copii/999999/dispozitiv', { dispozitiv: A })).status, 404, 'doar copiii din cont');
  } finally {
    server.close();
  }
});
