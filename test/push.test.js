'use strict';
// Aplicația pe telefon: abonarea la notificări, notificarea după lecție și mementoul zilnic pentru copil.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.VAPID_PUBLIC_KEY;
delete process.env.VAPID_PRIVATE_KEY;

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const P = require('../server/push');
const E = require('../server/email');

test('notificări pe telefon și memento zilnic', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = (prefix = '/api/familie') => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + prefix + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json() };
    };
  };
  E.setTransport(async () => true);
  const trimise = [];
  let raspuns = null; // pentru a simula un telefon dezinstalat
  P.setSender(async (sub, payload) => {
    if (raspuns) throw Object.assign(new Error('gone'), { statusCode: raspuns });
    trimise.push({ endpoint: sub.endpoint, ...JSON.parse(payload) });
  });
  const p = sesiune();
  try {
    // cheia publică e aceeași de fiecare dată (generată o singură dată și păstrată)
    const k1 = (await p('GET', '/push/cheie')).body.cheie;
    assert.ok(k1.length > 40);
    assert.equal((await p('GET', '/push/cheie')).body.cheie, k1);

    assert.equal((await p('POST', '/push/abonare', { abonament: { endpoint: 'https://push.ex/abc1234567' } })).status, 401);
    await p('POST', '/inscriere', { email: 'mama@ex.ro', password: 'parola123', acord: true });
    await p('PUT', '/pin', { pin: '1111' });
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    const sub = { endpoint: 'https://push.ex/telefon-1-abcdef', keys: { p256dh: 'BPx', auth: 'aa' } };
    assert.equal((await p('POST', '/push/abonare', { abonament: { endpoint: 'http://rau' } })).status, 400);
    assert.equal((await p('POST', '/push/abonare', { abonament: sub })).body.telefoane, 1);
    assert.equal((await p('POST', '/push/abonare', { abonament: sub })).body.telefoane, 1, 'același telefon nu se dublează');
    let eu = (await p('GET', '/eu')).body;
    assert.equal(eu.parinte.push_lectii, true);
    assert.equal(eu.parinte.telefoane, 1);
    assert.equal(eu.copii[0].memento_ora, null);

    // notificare de probă
    assert.equal((await p('POST', '/push/test', {})).body.trimise, 1);
    assert.equal(trimise.pop().title, '🦉 Merge!');

    // după o lecție reușită: notificare pentru părinte
    const d = (await p('GET', `/copii/${ana.id}/drum`)).body;
    const l = d.materii[0].unitati[0].lectii[0].id;
    const rasp = (ok) => Array.from({ length: 10 }, (_, k) => ({ subject: 'matematica', topic: 't', lesson: l, prompt: `q${k}`, answer: `r${k}`, correct: k < ok }));
    await p('POST', `/copii/${ana.id}/lectie/${l}/gata`, { answers: rasp(9), sec: 60 });
    await new Promise((r) => setTimeout(r, 30));
    assert.equal(trimise.length, 1);
    assert.match(trimise[0].title, /Ana a terminat lecția/);
    assert.match(trimise[0].body, /9 din 10/);
    trimise.length = 0;

    // părintele oprește notificările după lecții
    await p('PUT', '/setari', { push_lectii: false });
    await p('POST', `/copii/${ana.id}/lectie/${l}/gata`, { answers: rasp(9), sec: 60 });
    await new Promise((r) => setTimeout(r, 30));
    assert.equal(trimise.length, 0);
    assert.equal((await p('GET', '/eu')).body.parinte.email_pref, 'seara', 'setarea emailurilor rămâne neatinsă');

    // mementoul: ora între 7 și 21
    assert.equal((await p('PUT', `/copii/${ana.id}/memento`, { ora: 3 })).status, 400);
    assert.equal((await p('PUT', `/copii/${ana.id}/memento`, { ora: 18 })).body.memento_ora, 18);
    assert.equal((await p('GET', '/eu')).body.copii[0].memento_ora, 18);

    // Ana a învățat azi: nu primește memento (dar ziua e marcată)
    process.env.ZI_ORA = '18';
    const azi = one("SELECT day FROM timp_zi WHERE student_id = ?", ana.id).day;
    process.env.ZI_AZI = azi;
    assert.equal(await P.mementouri(), 0);
    // a doua zi, înainte de ora aleasă: nimic
    const maine = new Date(new Date(azi + 'T12:00:00Z').getTime() + 864e5).toISOString().slice(0, 10);
    process.env.ZI_AZI = maine;
    process.env.ZI_ORA = '17';
    assert.equal(await P.mementouri(), 0);
    // la ora aleasă: un memento blând (fără „nu-ți pierde seria”)
    process.env.ZI_ORA = '18';
    assert.equal(await P.mementouri(), 1);
    assert.match(trimise[0].title, /Ana, e timpul/);
    assert.match(trimise[0].body, /lecție/);
    assert.doesNotMatch(trimise[0].body, /serie|pierde/);
    // o singură dată pe zi
    process.env.ZI_ORA = '20';
    assert.equal(await P.mementouri(), 0);

    // când mai lipsește o singură zi până la ținta săptămânii (3 zile): „Încă o zi și ajungi la ținta săptămânii!”
    const F = require('../server/familie');
    const poimaine = F.plusZile(maine, 1);
    process.env.ZI_AZI = poimaine;
    process.env.ZI_ORA = '18';
    run('DELETE FROM zile_active WHERE student_id = ?', ana.id);
    run('DELETE FROM timp_zi WHERE student_id = ?', ana.id);
    const sapt = [0, 1, 2, 3, 4, 5, 6].map((i) => F.plusZile(F.luniDin(poimaine), i)).filter((z) => z !== poimaine);
    run('INSERT INTO zile_active (student_id, day) VALUES (?, ?), (?, ?)', ana.id, sapt[0], ana.id, sapt[1]);
    assert.equal(F.zileSaptamana(ana.id), 2);
    trimise.length = 0;
    assert.equal(await P.mementouri(), 1);
    assert.match(trimise[0].body, /Încă o zi și ajungi la ținta săptămânii/);

    // memento oprit
    await p('PUT', `/copii/${ana.id}/memento`, { ora: null });
    process.env.ZI_AZI = new Date(new Date(maine + 'T12:00:00Z').getTime() + 2 * 864e5).toISOString().slice(0, 10);
    assert.equal(await P.mementouri(), 0);

    // telefonul a dezinstalat aplicația: abonamentul dispare
    raspuns = 410;
    assert.equal((await p('POST', '/push/test', {})).body.trimise, 0);
    assert.equal(one('SELECT COUNT(*) AS n FROM push_subs').n, 0);
    raspuns = null;

    // dezabonare
    await p('POST', '/push/abonare', { abonament: sub });
    assert.equal((await p('POST', '/push/dezabonare', { endpoint: sub.endpoint })).body.telefoane, 0);

    // administratorul vede cheile de copiat în Render
    const a = sesiune('/api');
    await a('POST', '/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' });
    const k = (await a('GET', '/platform/push')).body;
    assert.equal(k.publicKey, k1);
    assert.equal(k.sursa, 'baza');
    assert.ok(k.privateKey);
  } finally {
    delete process.env.ZI_AZI;
    delete process.env.ZI_ORA;
    P.setSender(null);
    server.close();
  }
});
