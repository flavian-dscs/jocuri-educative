'use strict';
// 🌙 Raportul de seară al grădiniței: ziua grupei, bifele, propunerea (șablon și AI, fără nume la AI, cu modelul ieftin),
// trimiterea (unul și toate), pagina părintelui (doar varianta trimisă), drepturile.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.GRADINITA;
delete process.env.CENTRE_AI_MODEL;
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const G = require('../server/gradinita');
const AI = require('../server/ai-centre');
const Produse = require('../server/produse');

test('raportul de seară: șablon, AI fără nume, trimitere, părinte, drepturi', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.4.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json().catch(() => null) };
    };
  };
  const cont = (email, orgId, rol) => {
    const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", email, email, hashPassword('parola123')).lastInsertRowid);
    run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', orgId, id, rol);
    return id;
  };
  const intra = async (email) => { const s = sesiune(); assert.equal((await s('POST', '/api/auth/login', { email, password: 'parola123' })).status, 200); return s; };
  try {
    Produse.seteaza('gradinita', true);
    const org = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița Soarelui', 'gradinita')").lastInsertRowid);
    const ed = cont('ed@s.ro', org, 'profesor');
    cont('ed2@s.ro', org, 'profesor');
    cont('sec@s.ro', org, 'secretariat');
    const gr = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel, program) VALUES (?, 'Ursuleții', 'mare', 'prelungit')", org).lastInsertRowid);
    run('INSERT INTO gr_grupa_educatoare (grupa_id, user_id) VALUES (?, ?)', gr, ed);
    const ilinca = Number(run("INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, varsta, token) VALUES (?, ?, 'Ilinca', 'Moraru', 5, 'tokenIlincaxxxxxxxxxxxxxx')", org, gr).lastInsertRowid);
    const tudor = Number(run("INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, varsta, token) VALUES (?, ?, 'Tudor', 'Vasile', 5, 'tokenTudorxxxxxxxxxxxxxxx')", org, gr).lastInsertRowid);
    run('INSERT INTO gr_alergii (copil_id, alergeni, nota) VALUES (?, ?, ?)', ilinca, 'arahide', 'alergie severă');
    const [e1, e2, sec] = [await intra('ed@s.ro'), await intra('ed2@s.ro'), await intra('sec@s.ro')];
    const B = `/api/gradinita/${org}/grupe/${gr}/seara`;
    const azi = G.azi();

    // drepturile: altă educatoare nu vede grupa; secretariatul vede, dar nu scrie
    assert.equal((await e2('GET', B)).status, 403);
    let r = await sec('GET', B);
    assert.equal(r.status, 200);
    assert.equal(r.body.poate_scrie, false);
    assert.equal((await sec('PUT', `${B}/copii/${ilinca}`, { text: 'x' })).status, 403);
    assert.equal((await e1('GET', `${B}?zi=${G.ziPlus(azi, 1)}`)).status, 400, 'nu pentru mâine');

    r = await e1('GET', B);
    assert.equal(r.body.poate_scrie, true);
    assert.equal(r.body.copii.length, 2);
    assert.equal(r.body.are_somn, true);
    assert.ok(r.body.optiuni.bife.joaca);

    assert.equal((await e1('PUT', `${B}/zi`, { zi: azi, tema: 'Animalele iarna', activitati: 'Am citit povestea Mănușa. Tudor a făcut un arici din plastilină.' })).status, 200);

    // fără AI: șablonul pune bifele în rânduri
    AI.setClient(null);
    const fara = process.env.ANTHROPIC_API_KEY;
    delete process.env.ANTHROPIC_API_KEY;
    r = await e1('POST', `${B}/copii/${ilinca}/propune`, { zi: azi, stare: 'vesel', masa: 'tot', somn: 'dormit', bife: ['joaca', 'dor'] });
    assert.equal(r.status, 200);
    assert.equal(r.body.sursa, 'sablon');
    assert.match(r.body.text, /Animalele iarna/);
    assert.match(r.body.text, /s-a jucat frumos/);
    assert.equal(r.body.intrebari.length, 2);
    assert.ok(r.body.joc.length > 20);
    if (fara) process.env.ANTHROPIC_API_KEY = fara;

    // cu AI (client fals): numele nu pleacă, nici alergiile; modelul e cel ieftin; numele se pune la loc
    let cerere = null;
    AI.setClient({ messages: { create: async (p) => {
      cerere = p;
      return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ text: '«COPILUL» a ascultat povestea cu mare atenție și s-a jucat frumos.', intrebari: ['Ce animal a intrat primul în mănușă?', 'Cum doarme ariciul iarna?', 'a treia'], joc: 'Ascundeți o mănușă prin casă; «COPILUL» o caută.' }) }] };
    } } });
    r = await e1('POST', `${B}/copii/${ilinca}/propune`, { zi: azi, stare: 'vesel', bife: ['participat'], nota: 'Ilinca Moraru l-a ajutat pe Tudor.' });
    assert.equal(r.status, 200);
    assert.equal(r.body.sursa, 'ai');
    assert.equal(cerere.model, 'claude-haiku-5-5');
    const trimis = JSON.stringify(cerere.messages);
    assert.ok(!/Ilinca|Moraru|Tudor|Vasile/.test(trimis), 'niciun nume la AI');
    assert.ok(!/arahide|alergi/i.test(trimis), 'nicio alergie la AI');
    assert.match(trimis, /«COPILUL»/);
    assert.match(trimis, /un coleg/);
    assert.equal(r.body.text, 'Ilinca a ascultat povestea cu mare atenție și s-a jucat frumos.');
    assert.equal(r.body.intrebari.length, 2);
    assert.match(r.body.joc, /Ilinca o caută/);
    // refuz → mesaj, nu eroare de server
    AI.setClient({ messages: { create: async () => ({ stop_reason: 'refusal', content: [] }) } });
    assert.equal((await e1('POST', `${B}/copii/${ilinca}/propune`, { zi: azi })).status, 422);
    AI.setClient(null);

    // salvare, apoi părintele nu vede nimic până la trimitere
    r = await e1('PUT', `${B}/copii/${ilinca}`, { zi: azi, stare: 'vesel', masa: 'tot', bife: ['joaca', 'dor'], text: 'Ilinca a avut o zi frumoasă.', intrebari: ['Ce ai desenat?', 'Cu cine te-ai jucat?'], joc: 'Statuile.', ai: true });
    assert.equal(r.status, 200);
    assert.equal(r.body.stare_raport, 'netrimis');
    assert.equal((await e1('PUT', `${B}/copii/${ilinca}`, { zi: azi, masa: 'mult' })).status, 400);
    let p = await sesiune()('GET', '/api/gradinita/p/tokenIlincaxxxxxxxxxxxxxx');
    assert.deepEqual(p.body.seara, []);

    // trimite tot: doar rapoartele cu text
    assert.equal((await e1('PUT', `${B}/copii/${tudor}`, { zi: azi, stare: 'obosit' })).status, 200);
    r = await e1('POST', `${B}/trimite`, { zi: azi });
    assert.equal(r.body.trimise, 1);
    assert.equal((await e1('PUT', `${B}/copii/${tudor}`, { zi: azi, trimite: true })).status, 400, 'raport gol');

    p = await sesiune()('GET', '/api/gradinita/p/tokenIlincaxxxxxxxxxxxxxx');
    assert.equal(p.body.seara.length, 1);
    const s0 = p.body.seara[0];
    assert.equal(s0.text, 'Ilinca a avut o zi frumoasă.');
    assert.equal(s0.tema, 'Animalele iarna');
    assert.deepEqual(s0.intrebari, ['Ce ai desenat?', 'Cu cine te-ai jucat?']);
    assert.equal(s0.bife.length, 1, 'bifele mai puțin bune nu apar ca etichete');
    assert.equal(s0.citit, false);

    // o schimbare după trimitere: familia vede tot varianta trimisă, educatoarea vede „schimbat”
    r = await e1('PUT', `${B}/copii/${ilinca}`, { zi: azi, text: 'Text schimbat.' });
    assert.equal(r.body.stare_raport, 'schimbat');
    p = await sesiune()('GET', '/api/gradinita/p/tokenIlincaxxxxxxxxxxxxxx');
    assert.equal(p.body.seara[0].text, 'Ilinca a avut o zi frumoasă.');
    assert.equal((await sesiune()('POST', `/api/gradinita/p/tokenIlincaxxxxxxxxxxxxxx/seara/${s0.id}/citit`)).status, 200);
    assert.equal((await sesiune()('POST', `/api/gradinita/p/tokenTudorxxxxxxxxxxxxxxx/seara/${s0.id}/citit`)).status, 404, 'alt copil');
    r = await e1('GET', B);
    assert.equal(r.body.copii.find((c) => c.id === ilinca).raport.citit, true);
    // Tudor nu vede raportul Ilincăi
    p = await sesiune()('GET', '/api/gradinita/p/tokenTudorxxxxxxxxxxxxxxx');
    assert.deepEqual(p.body.seara, []);
  } finally {
    AI.setClient(null);
    Produse.seteaza('gradinita', false);
    server.close();
  }
});
