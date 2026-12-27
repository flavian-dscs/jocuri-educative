'use strict';
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
process.env.ZI_AZI = '2026-11-10';
delete process.env.ANTHROPIC_API_KEY;

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, all, run } = require('../server/db');
const RZ = require('../server/routes/raport-zilnic');

test('raportul zilei: activitățile din aplicație, propunerea (șablon și AI fără nume), trimiterea, familia', async () => {
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + '/api' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json().catch(() => null) };
    };
  };
  const login = async (email) => {
    const s = sesiune();
    assert.equal((await s('POST', '/auth/login', { email, password: 'demo1234' })).status, 200);
    return s;
  };
  try {
    const inv = await login('invatatoare@scoala-demo.ro');
    const sec = await login('secretariat@scoala-demo.ro');
    const u = one("SELECT id FROM users WHERE email = 'invatatoare@scoala-demo.ro'");
    const cls = one('SELECT * FROM classes WHERE homeroom_user_id = ? ORDER BY id LIMIT 1', u.id);
    const b = `/classes/${cls.id}/raport-zilnic`;
    const s = one('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY id LIMIT 1', cls.id);
    if (!s.parent_token) run("UPDATE students SET parent_token = 'tok-raport-zilnic-0000000001' WHERE id = ?", s.id);
    const token = one('SELECT parent_token FROM students WHERE id = ?', s.id).parent_token;

    assert.equal((await sesiune()('GET', b)).status, 401);
    assert.equal((await sec('GET', b)).status, 403, 'secretariatul nu scrie rapoartele clasei');
    assert.equal((await inv('GET', `${b}?zi=2026-11-11`)).status, 400, 'nu pentru mâine');
    assert.equal((await inv('GET', `${b}?zi=2026-10-01`)).status, 400, 'cel mult 14 zile în urmă');

    let r = await inv('GET', b);
    assert.equal(r.status, 200);
    assert.equal(r.body.zi, '2026-11-10');
    assert.equal(r.body.ai, false);
    assert.ok(r.body.elevi.length > 5);
    assert.ok(r.body.elevi.every((e) => e.stare === 'nou' || e.stare === 'ciorna' || e.stare === 'trimis' || e.stare === 'citit'));

    // activitatea de azi din aplicație: o lecție la tablă, o steluță, răspunsuri
    run("INSERT INTO class_lectii_predate (class_id, lectie, user_id, created_at) VALUES (?, 'x-lectie-test', ?, '2026-11-10 09:00:00')", cls.id, u.id);
    run("INSERT INTO class_stele (class_id, student_id, motiv, user_id, created_at) VALUES (?, ?, 'ajutor', ?, '2026-11-10 10:00:00')", cls.id, s.id, u.id);
    for (let i = 0; i < 4; i++) {
      run("INSERT INTO answers (org_id, class_id, student_id, subject, cheie, prompt, answer, correct, created_at) VALUES (?, ?, ?, 'matematica', ?, '2+2', '4', ?, '2026-11-10 11:00:00')", cls.org_id, cls.id, s.id, `k${i}`, i < 3 ? 1 : 0);
    }
    r = await inv('GET', `${b}/elevi/${s.id}`);
    assert.equal(r.status, 200);
    assert.match(r.body.lucrat_propus, /La tablă: x-lectie-test/);
    assert.match(r.body.lucrat_propus, /Matematică \(3 din 4 corecte\)/);
    assert.match(r.body.lucrat_propus, /a ajutat un coleg/);

    // propunerea fără cheie: șablon din bife
    r = await inv('POST', `${b}/elevi/${s.id}/propune`, { comportament: ['atent', 'atentionari'], stare: 'obosit', masa: 'parte' });
    assert.equal(r.status, 200);
    assert.equal(r.body.sursa, 'sablon');
    assert.match(r.body.bine, new RegExp(`${s.first_name} a fost atent`));
    const r2 = await inv('POST', `${b}/elevi/${s.id}/propune`, { comportament: [], idei: 'a citit primul text fără ajutor.' });
    assert.equal(r2.body.bine, `Azi, ${s.first_name} a citit primul text fără ajutor.`, 'ideile învățătorului intră și în șablon');
    assert.match(r.body.sprijin, /a avut nevoie de atenționări/);
    assert.match(r.body.lucrat, /x-lectie-test/);
    assert.equal((await inv('POST', `${b}/elevi/${s.id}/propune`, { sectiune: 'bine', text: 'a citit frumos' })).status, 503, 'dezvoltarea cere AI');

    // propunerea cu AI: numele copilului nu pleacă, se pune după
    const cereri = [];
    RZ.setClient({ beta: { messages: { create: async (p) => {
      cereri.push(p);
      const schema = p.output_config.format.schema;
      const text = schema.required.includes('text')
        ? { text: '«COPILUL» a citit azi cu voce tare un text întreg, fără să se oprească.' }
        : { bine: '«COPILUL» a fost atent la ora de matematică.', sprijin: 'Mai are nevoie de atenționări.', acasa: 'Citiți împreună 10 minute.' };
      return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify(text) }] };
    } } } });
    r = await inv('GET', b);
    assert.equal(r.body.ai, true);
    r = await inv('POST', `${b}/elevi/${s.id}/propune`, { comportament: ['atent'], nota: `${s.first_name} ${s.last_name} a ajutat la serbare`, idei: `${s.first_name} a fost la concurs` });
    assert.equal(r.status, 200);
    assert.equal(r.body.sursa, 'ai');
    assert.equal(r.body.bine, `${s.first_name} a fost atent la ora de matematică.`);
    const trimis = JSON.stringify(cereri[0]);
    assert.ok(!trimis.includes(s.first_name), 'prenumele nu pleacă la AI');
    assert.ok(!trimis.includes(s.last_name), 'nici numele de familie');
    assert.match(trimis, /«COPILUL» a fost la concurs/);
    const coleg = one('SELECT * FROM students WHERE class_id = ? AND id != ? AND length(first_name) > 2 ORDER BY id LIMIT 1', cls.id, s.id);
    assert.equal(RZ.faraNume(`Azi s-a jucat cu ${coleg.first_name} ${coleg.last_name}.`, s), 'Azi s-a jucat cu un coleg.', 'nici numele colegilor');
    r = await inv('POST', `${b}/elevi/${s.id}/propune`, { sectiune: 'bine', text: `${s.first_name} a citit frumos` });
    assert.equal(r.body.text, `${s.first_name} a citit azi cu voce tare un text întreg, fără să se oprească.`);
    assert.ok(!JSON.stringify(cereri[1]).includes(s.first_name));
    assert.equal((await inv('POST', `${b}/elevi/${s.id}/propune`, { sectiune: 'nimic', text: 'x' })).status, 400);
    RZ.setClient(null);

    // salvarea și trimiterea
    assert.equal((await inv('PUT', `${b}/elevi/${s.id}`, { masa: 'mult' })).status, 400);
    assert.equal((await inv('PUT', `${b}/elevi/${s.id}`, { stare: 'vesel' })).status, 400);
    r = await inv('PUT', `${b}/elevi/${s.id}`, { lucrat: 'La tablă: adunări', bine: 'A fost atent.', sprijin: '', acasa: 'Citiți 10 minute.', comportament: ['atent', 'nimic'], masa: 'tot', stare: 'bucuros', ai: true });
    assert.equal(r.status, 200);
    assert.equal(r.body.stare, 'ciorna');
    assert.deepEqual(r.body.raport.comportament, ['atent']);
    assert.equal(r.body.raport.ai, true);
    assert.equal((await inv('PUT', `${b}/anunt`, { text: 'Mâine aduceți acuarele.' })).status, 200);

    const notifInainte = one("SELECT COUNT(*) AS n FROM notificari WHERE kind = 'scoala'").n;
    const s2 = one('SELECT * FROM students WHERE class_id = ? AND active = 1 AND id != ? ORDER BY id LIMIT 1', cls.id, s.id);
    await inv('PUT', `${b}/elevi/${s2.id}`, { bine: 'A desenat frumos.' });
    r = await inv('POST', `${b}/trimite`, {});
    assert.equal(r.body.trimise, 2, 'trimite tuturor: cele două rapoarte completate');
    assert.equal((await inv('POST', `${b}/trimite`, {})).body.trimise, 0, 'a doua oară nu mai trimite nimic');
    const familii = all('SELECT DISTINCT parent_id FROM family_children WHERE student_id IN (?, ?)', s.id, s2.id).length;
    assert.equal(one("SELECT COUNT(*) AS n FROM notificari WHERE kind = 'scoala'").n - notifInainte, familii, 'câte o notificare pentru fiecare părinte din aplicație');

    // familia vede raportul pe pagina părinților
    const pub = (m, url, body) => fetch(`${root}/api/parinte/${token}${url}`, { method: m, headers: { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) }).then(async (x) => ({ status: x.status, body: await x.json() }));
    r = await pub('GET', '/scoala');
    assert.equal(r.status, 200);
    const rap = r.body.rapoarte.find((x) => x.zi === '2026-11-10');
    assert.equal(rap.zi, '2026-11-10');
    assert.equal(rap.bine, 'A fost atent.');
    assert.equal(rap.anunt, 'Mâine aduceți acuarele.');
    assert.equal(rap.masa.text, 'a mâncat tot');
    assert.equal(rap.stare.ic, '😄');
    assert.equal(rap.comportament[0].nume, s.gender === 'F' ? 'a fost atentă' : 'a fost atent', 'forma de feminin pentru fete');
    assert.equal(rap.citit_la, null);
    const noi = r.body.noi;
    r = await pub('POST', `/rapoarte/${rap.id}/citit`, {});
    assert.equal(r.body.noi, noi - 1);
    assert.equal((await pub('POST', '/rapoarte/999999/citit', {})).status, 404);
    r = await inv('GET', b);
    assert.equal(r.body.elevi.find((e) => e.id === s.id).stare, 'citit');

    // schimbat după trimitere, doar salvat: familia vede tot varianta trimisă; învățătoarea vede „modificat”
    r = await inv('PUT', `${b}/elevi/${s.id}`, { bine: 'A fost foarte atent.' });
    assert.equal(r.body.stare, 'modificat');
    assert.equal((await pub('GET', '/scoala')).body.rapoarte.find((x) => x.zi === '2026-11-10').bine, 'A fost atent.', 'familia vede varianta trimisă');
    assert.equal((await inv('GET', b)).body.elevi.find((e) => e.id === s.id).stare, 'modificat');
    assert.equal((await inv('POST', `${b}/trimite`, {})).body.trimise, 1, 'trimite tuturor ia și raportul schimbat');
    assert.equal((await pub('GET', '/scoala')).body.rapoarte.find((x) => x.zi === '2026-11-10').bine, 'A fost foarte atent.');
    r = await inv('PUT', `${b}/elevi/${s.id}`, { bine: 'A fost foarte, foarte atent.' });
    r = await inv('PUT', `${b}/elevi/${s.id}`, { trimite: true });
    assert.equal(r.body.stare, 'trimis');
    // înapoi la textul trimis = nu mai e „modificat”
    r = await inv('PUT', `${b}/elevi/${s.id}`, { bine: 'Altceva.' });
    r = await inv('PUT', `${b}/elevi/${s.id}`, { bine: 'A fost foarte, foarte atent.' });
    assert.equal(r.body.stare, 'trimis');
    assert.equal((await inv('PUT', `${b}/elevi/${s2.id}`, { bine: '', trimite: true, zi: '2026-11-09' })).status, 400, 'raport gol');
  } finally {
    server.close();
  }
});
