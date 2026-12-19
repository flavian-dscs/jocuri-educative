'use strict';
// După fiecare lecție: mesajul pentru părinte (cu ce să discute acasă), emailurile, fișele (Premium / una gratuită pe săptămână).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, all, run } = require('../server/db');
const F = require('../server/familie');
const N = require('../server/notificari');
const D = require('../server/discutii');
const E = require('../server/email');
const AI = require('../server/ai');

test('notificări, discuții, emailuri și fișe', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json() };
    };
  };
  const emailuri = [];
  E.setTransport(async (m) => (emailuri.push(m), true));
  const p = sesiune();
  const p2 = sesiune();
  try {
    await p('POST', '/inscriere', { email: 'mama@ex.ro', password: 'parola123', acord: true });
    await p('PUT', '/pin', { pin: '1111' });
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    // al doilea părinte, cu emailuri după fiecare lecție
    await p2('POST', '/inscriere', { email: 'tata@ex.ro', password: 'parola123', acord: true });
    const tata = one("SELECT id FROM parents WHERE email = 'tata@ex.ro'").id;
    run('INSERT INTO family_children (parent_id, student_id) VALUES (?, ?)', tata, ana.id);
    assert.equal((await p2('PUT', '/setari', { email_pref: 'altceva' })).status, 400);
    assert.equal((await p2('PUT', '/setari', { email_pref: 'fiecare' })).status, 200);

    let d = (await p('GET', `/copii/${ana.id}/drum`)).body;
    const lm = d.materii[0].unitati.flatMap((u) => u.lectii);
    const rasp = (lesson, ok) => Array.from({ length: 10 }, (_, k) => ({ subject: 'matematica', topic: 't', lesson, prompt: `${lesson} întrebarea ${k}`, answer: `r${k}`, correct: k < ok }));

    // nereușită: fără mesaj și fără fișă
    let r = await p('POST', `/copii/${ana.id}/lectie/${lm[0].id}/gata`, { answers: rasp(lm[0].id, 4), sec: 60 });
    assert.equal(r.body.fisa, null);
    assert.equal(one('SELECT COUNT(*) AS n FROM notificari').n, 0);

    // reușită: un mesaj pentru fiecare părinte
    r = await p('POST', `/copii/${ana.id}/lectie/${lm[0].id}/gata`, { answers: rasp(lm[0].id, 8), sec: 60 });
    assert.equal(r.body.fisa.deschisa, false, 'gratuit: fișa e închisă');
    assert.equal(r.body.fisa.gratuit.zile, 1);
    const ns = all('SELECT * FROM notificari ORDER BY id');
    assert.equal(ns.length, 2);
    const data = JSON.parse(ns[0].data);
    assert.match(ns[0].title, /^Ana a terminat lecția „/);
    assert.equal(data.correct, 8);
    assert.equal(data.stele, 2);
    assert.equal(data.idei.length, 3);
    assert.equal(data.idei[0].topic, 'intrebare');
    assert.ok(data.idei[0].raspuns);
    assert.equal(new Set(data.idei.map((x) => x.topic)).size, 3, 'topicuri diferite');
    assert.match(data.idei.map((x) => x.text).join(' '), /Întrebați-o|Rugați-o/, 'pentru fată: „-o”');
    assert.deepEqual(data.greseli[0], { prompt: `${lm[0].id} întrebarea 8`, answer: 'r8' });
    // emailul imediat: doar tata (după fiecare lecție)
    await new Promise((ok) => setTimeout(ok, 50));
    assert.equal(emailuri.length, 1);
    assert.equal(emailuri[0].to, 'tata@ex.ro');
    assert.match(emailuri[0].html, /Ce puteți discuta acasă/);

    // mesajele cer zona părintelui
    assert.equal((await p('GET', '/eu')).body.necitite, 1);
    await p('POST', '/pin/inchide', {});
    assert.equal((await p('GET', '/notificari')).status, 403);
    await p('POST', '/pin/verifica', { pin: '1111' });
    let m = (await p('GET', '/notificari')).body;
    assert.equal(m.notificari.length, 1);
    assert.equal(m.necitite, 1);
    assert.equal((await p('POST', '/notificari/citite', { ids: [m.notificari[0].id] })).body.necitite, 0);

    // rezumatul de seară: mama (implicit „seara”), doar după ora 19, o singură dată pe zi
    process.env.ZI_ORA = '15';
    assert.equal(await N.rezumatSeara(), 0);
    process.env.ZI_ORA = '19';
    assert.equal(await N.rezumatSeara(), 1);
    assert.equal(emailuri.at(-1).to, 'mama@ex.ro');
    assert.match(emailuri.at(-1).subject, /Ce a învățat azi Ana/);
    assert.equal(await N.rezumatSeara(), 0, 'o dată pe zi');
    delete process.env.ZI_ORA;

    // rotația: mesaje diferite la lecții repetate
    const a1 = D.alege(lm[0].id, 0).map((x) => x.topic).join();
    const a2 = D.alege(lm[0].id, 1).map((x) => x.topic).join();
    assert.notEqual(a1, a2);

    // ideile scrise cu AI (client fals), salvate o dată pe lecție
    let cereri = 0;
    const items = Object.keys(D.TOPICURI).flatMap((t) => [1, 2].map((k) => ({ topic: t, text: `Idee ${t} ${k}: întrebați-l ceva`, raspuns: t === 'intrebare' ? `${k}0` : '' })));
    AI.setClient({ beta: { messages: { create: async (req) => (cereri++, assert.match(req.messages[0].content, /Lecția: „/), { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ items }) }] }) } } });
    const g = await D.genereaza(lm[1].id);
    assert.equal(g.length, 16);
    await D.genereaza(lm[1].id);
    assert.equal(cereri, 1, 'păstrate');
    assert.equal(one('SELECT sursa FROM discutii WHERE lesson = ?', lm[1].id).sursa, 'ai');
    const ales = D.alege(lm[1].id, 3);
    assert.equal(ales[0].topic, 'intrebare');
    assert.ok(ales.every((x) => x.text.startsWith('Idee')));

    // fișele: gratuit = una pe săptămână, după 3 zile active în săptămâna aceea (oricare, nu neapărat la rând)
    let fs = (await p('GET', `/copii/${ana.id}/fise`)).body;
    assert.equal(fs.fise.length, 1);
    const f1 = fs.fise[0];
    assert.equal(f1.deschisa, false);
    assert.equal(fs.gratuit.poate, false);
    assert.equal((await p('POST', `/copii/${ana.id}/fise/${f1.id}/deschide`, {})).status, 402);
    // zilele din săptămâna de acum (luni–duminică), altele decât azi
    const alteZile = [0, 1, 2, 3, 4, 5, 6].map((i) => F.plusZile(F.luniDin(F.ziRo()), i)).filter((z) => z !== F.ziRo());
    run('INSERT INTO timp_zi (student_id, day, sec) VALUES (?, ?, 60)', ana.id, alteZile[0]);
    run('INSERT INTO timp_zi (student_id, day, sec) VALUES (?, ?, 60)', ana.id, F.plusZile(F.luniDin(F.ziRo()), -3)); // săptămâna trecută: nu contează
    fs = (await p('GET', `/copii/${ana.id}/fise`)).body;
    assert.equal(fs.gratuit.zile, 2);
    assert.equal(fs.gratuit.poate, false);
    run('INSERT INTO zile_active (student_id, day) VALUES (?, ?)', ana.id, alteZile[3]); // de ex. o zi cu jocuri
    fs = (await p('GET', `/copii/${ana.id}/fise`)).body;
    assert.equal(fs.gratuit.trebuie, 3);
    assert.equal(fs.gratuit.zile, 3);
    assert.equal(fs.gratuit.poate, true);
    assert.equal((await p('POST', `/copii/${ana.id}/fise/${f1.id}/deschide`, {})).status, 200);
    assert.equal(one('SELECT gratuita FROM fise_familie WHERE id = ?', f1.id).gratuita, 1);
    // a doua fișă din săptămână: închisă
    await p('POST', `/copii/${ana.id}/lectie/${lm[1].id}/gata`, { answers: rasp(lm[1].id, 9), sec: 60 });
    fs = (await p('GET', `/copii/${ana.id}/fise`)).body;
    assert.equal(fs.gratuit.folosita, true);
    const f2 = fs.fise.find((x) => x.lesson === lm[1].id);
    assert.equal((await p('POST', `/copii/${ana.id}/fise/${f2.id}/deschide`, {})).status, 402);
    // fișa făcută: răsplată și mesaj pentru părinți
    const raspF = (lesson, ok) => Array.from({ length: 6 }, (_, k) => ({ subject: 'matematica', topic: 't', lesson, prompt: `fisa ${k}`, answer: 'a', correct: k < ok }));
    assert.equal((await p('POST', `/copii/${ana.id}/fise/${f2.id}/gata`, { answers: raspF(f2.lesson, 6) })).status, 402);
    assert.equal((await p('POST', `/copii/${ana.id}/fise/${f1.id}/gata`, { answers: raspF(f1.lesson, 3).slice(0, 3) })).status, 400);
    r = await p('POST', `/copii/${ana.id}/fise/${f1.id}/gata`, { answers: raspF(f1.lesson, 5) });
    assert.equal(r.body.correct, 5);
    assert.equal(r.body.coins, 2);
    assert.equal(one("SELECT COUNT(*) AS n FROM notificari WHERE kind = 'fisa'").n, 2);
    r = await p('POST', `/copii/${ana.id}/fise/${f1.id}/gata`, { answers: raspF(f1.lesson, 6) });
    assert.equal(r.body.coins, 0, 'bănuții doar prima dată');
    assert.equal(one("SELECT COUNT(*) AS n FROM notificari WHERE kind = 'fisa'").n, 2);
    // Premium: toate se deschid
    run('UPDATE parents SET premium_until = ? WHERE id = ?', new Date(Date.now() + 864e5).toISOString(), tata);
    fs = (await p('GET', `/copii/${ana.id}/fise`)).body;
    assert.ok(fs.fise.every((x) => x.deschisa));
    assert.equal(fs.gratuit, null);
    assert.equal((await p('GET', '/eu')).body.copii[0].fise_noi, 1);
  } finally {
    AI.setClient(null);
    E.setTransport(null);
    server.close();
  }
});
