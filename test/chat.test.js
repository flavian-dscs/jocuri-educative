'use strict';
// Chatul dintre prieteni: Premium, ore, fraze pentru cei mici, filtru, părintele citește, raportare și administrator.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const P = require('../server/push');
const Chat = require('../server/chat');

test('chat între prieteni aprobați', async () => {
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
  const push = [];
  P.setSender(async (_s, payload) => push.push(JSON.parse(payload)));
  const asteapta = () => new Promise((r) => setTimeout(r, 30));
  process.env.ZI_ORA = '15';
  const mama = sesiune();
  const tata = sesiune();
  try {
    await mama('POST', '/inscriere', { email: 'mama@ex.ro', password: 'parola123', acord: true });
    const ana = (await mama('POST', '/copii', { first_name: 'Ana', grade: 3, gender: 'F' })).body.copil;
    await tata('POST', '/inscriere', { email: 'tata@ex.ro', password: 'parola123', acord: true });
    const dan = (await tata('POST', '/copii', { first_name: 'Dan', grade: 1, gender: 'M' })).body.copil;
    run("INSERT INTO push_subs (parent_id, endpoint, p256dh, auth) SELECT id, 'https://push.ex/x' || id, 'k', 'a' FROM parents");

    // nu sunt prieteni: nu pot vorbi
    assert.equal((await mama('GET', `/copii/${ana.id}/chat/${dan.id}`)).status, 404);
    const cod = (await tata('GET', '/prieteni')).body.copii[0].cod;
    await mama('POST', '/prieteni/cerere', { copil: ana.id, cod });
    const cerere = (await tata('GET', '/prieteni')).body.copii[0].primite[0].cerere;
    await tata('POST', `/prieteni/cerere/${cerere}`, { accepta: true });

    // gratuit: poate citi, nu poate scrie
    let d = (await mama('GET', `/copii/${ana.id}/chat/${dan.id}`)).body;
    assert.equal(d.poate, false);
    assert.equal(d.motiv, 'premium');
    assert.equal(d.mod, 'text', 'clasa a III-a scrie text');
    assert.equal((await mama('POST', `/copii/${ana.id}/chat/${dan.id}`, { text: 'Salut!' })).status, 402);
    run("UPDATE parents SET premium_until = '2099-01-01'");

    // după ora 20 chatul e închis
    process.env.ZI_ORA = '20';
    assert.equal((await mama('GET', `/copii/${ana.id}/chat/${dan.id}`)).body.motiv, 'ora');
    assert.equal((await mama('POST', `/copii/${ana.id}/chat/${dan.id}`, { text: 'Salut!' })).status, 403);
    process.env.ZI_ORA = '15';

    // Ana (clasa a III-a) scrie text; Dan (clasa I) doar fraze și emoji
    let r = await mama('POST', `/copii/${ana.id}/chat/${dan.id}`, { text: '  Salut,   Dan! Ce lecție faci?  ' });
    assert.equal(r.status, 201);
    assert.equal(r.body.mesaj.text, 'Salut, Dan! Ce lecție faci?');
    d = (await tata('GET', `/copii/${dan.id}/chat/${ana.id}`)).body;
    assert.equal(d.mod, 'fraze');
    assert.equal(d.mesaje.length, 1);
    assert.equal(d.mesaje[0].al_meu, false);
    assert.equal((await tata('POST', `/copii/${dan.id}/chat/${ana.id}`, { text: 'Salut' })).status, 400, 'clasa I nu scrie text liber');
    assert.equal((await tata('POST', `/copii/${dan.id}/chat/${ana.id}`, { fraza: 2 })).body.mesaj.text, Chat.FRAZE[2]);
    await new Promise((r) => setTimeout(r, 1600));
    assert.equal((await tata('POST', `/copii/${dan.id}/chat/${ana.id}`, { emoji: '🔥' })).status, 201);
    assert.equal((await tata('POST', `/copii/${dan.id}/chat/${ana.id}`, { emoji: '💩' })).status, 400);

    // necitite: apar la Ana
    assert.equal((await mama('GET', '/eu')).body.copii[0].comunitate_noi, 2);
    const com = (await mama('GET', `/copii/${ana.id}/comunitate`)).body;
    assert.equal(com.prieteni[0].mesaje_noi, 2);
    await mama('GET', `/copii/${ana.id}/chat/${dan.id}`);
    assert.equal((await mama('GET', '/eu')).body.copii[0].comunitate_noi, 0);

    // filtrul: mesajul nu ajunge, părintele e anunțat
    await new Promise((r) => setTimeout(r, 1600));
    push.length = 0;
    r = await mama('POST', `/copii/${ana.id}/chat/${dan.id}`, { text: 'scrie-mi pe whatsapp la 0722 123 456' });
    assert.equal(r.status, 422);
    assert.match(r.body.error, /nu a putut fi trimis/);
    await asteapta();
    assert.equal(push.length, 1);
    assert.match(push[0].title, /Un mesaj al Anei a fost oprit/);
    assert.equal((await tata('GET', `/copii/${dan.id}/chat/${ana.id}`)).body.mesaje.length, 3, 'Dan nu vede mesajul oprit');
    const vedeAna = (await mama('GET', `/copii/${ana.id}/chat/${dan.id}`)).body.mesaje;
    assert.equal(vedeAna.at(-1).blocat, true, 'Ana vede că mesajul ei nu a plecat');
    // părintele citește tot, cu motivul
    const pc = (await mama('GET', '/chat')).body.copii[0];
    assert.equal(pc.conversatii[0].total, 4);
    assert.equal(pc.conversatii[0].blocate, 1);
    const toate = (await mama('GET', `/chat/${ana.id}/${dan.id}`)).body.mesaje;
    assert.equal(toate.length, 4);
    assert.match(toate.at(-1).motiv, /număr/);
    assert.equal((await tata('GET', `/chat/${ana.id}/${dan.id}`)).status, 404, 'tata nu citește conversațiile Anei');

    // raportare: Dan raportează mesajul Anei; chatul se oprește
    push.length = 0;
    const msg = (await tata('GET', `/copii/${dan.id}/chat/${ana.id}`)).body.mesaje.find((m) => !m.al_meu);
    assert.equal((await tata('POST', `/copii/${dan.id}/chat/${ana.id}/raporteaza`, { mesaj: msg.id })).status, 200);
    await asteapta();
    assert.equal(push.length, 2, 'ambii părinți sunt anunțați');
    assert.equal((await mama('GET', `/copii/${ana.id}/chat/${dan.id}`)).body.motiv, 'raportat');
    assert.equal((await mama('POST', `/copii/${ana.id}/chat/${dan.id}`, { text: 'Hei' })).status, 403);
    // administratorul verifică și redeschide
    const a = sesiune('/api');
    await a('POST', '/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' });
    const rap = (await a('GET', '/platform/raportari')).body.raportari;
    assert.equal(rap.length, 1);
    assert.equal(rap[0].autor, 'Ana');
    assert.ok(rap[0].context.length >= 3);
    assert.equal((await a('POST', `/platform/raportari/${rap[0].id}`, { decizie: 'redeschide' })).status, 200);
    assert.equal((await mama('GET', `/copii/${ana.id}/chat/${dan.id}`)).body.poate, true);

    // părintele oprește chatul copilului
    await tata('PUT', `/chat/${dan.id}`, { oprit: true });
    assert.equal((await tata('GET', `/copii/${dan.id}/chat/${ana.id}`)).body.motiv, 'oprit');
    assert.equal((await mama('GET', `/copii/${ana.id}/chat/${dan.id}`)).body.motiv, 'oprit-alt');
    await tata('PUT', `/chat/${dan.id}`, { oprit: false });

    // o a doua raportare, iar administratorul încheie prietenia
    await new Promise((r) => setTimeout(r, 1600));
    const m2 = (await mama('POST', `/copii/${ana.id}/chat/${dan.id}`, { text: 'Bravo pentru lecție!' })).body.mesaj;
    await tata('POST', `/copii/${dan.id}/chat/${ana.id}/raporteaza`, { mesaj: m2.id });
    const rap2 = (await a('GET', '/platform/raportari')).body.raportari.find((x) => x.stare === 'deschisa');
    await a('POST', `/platform/raportari/${rap2.id}`, { decizie: 'opreste' });
    assert.equal(one("SELECT COUNT(*) AS n FROM prietenii WHERE stare = 'prieteni'").n, 0);
    assert.equal((await mama('GET', `/copii/${ana.id}/chat/${dan.id}`)).status, 404);
  } finally {
    delete process.env.ZI_ORA;
    P.setSender(null);
    server.close();
  }
});

test('filtrul de mesaje', () => {
  const opriti = ['Esti prost', 'p u l a', 'esti un id1ot', 'da-mi nr tau', '0722 123 456', 'scrie-mi pe insta', 'www.joc.ro', 'joc . com', '@ana_23', 'unde stai?', 'te omor', 'fraiere', 'Hai pe roblox', 'ana@yahoo.com', 'trimite-mi o poza', 'PROOOOST'];
  const bune = ['Salut, ce faci?', 'Am terminat lecția cu fracții!', 'mi-e urât azi', 'Vrei să facem provocarea?', 'ma bucur ca esti prietena mea', 'am 3 bomboane si 2 mere', 'Bravo! Ai urcat în ligă 🏆', 'Mâine fac lecția despre vacă și porc'];
  for (const t of opriti) assert.ok(Chat.verifica(t), `ar trebui oprit: ${t}`);
  for (const t of bune) assert.equal(Chat.verifica(t), null, `ar trebui să treacă: ${t}`);
});

test('filtrul de mesaje: trucurile de ocolire', () => {
  const opriti = ['０７２２１２３４５６', '٠٧٢٢١٢٣٤٥٦', 'zero sapte doi doi', 'Bulevardul Unirii nr 5 ap 3', 'stau pe Calea Victoriei', 'hai sa ne intalnim in parc maine la 5', 'te astept la poarta', 'рula', 'pu\u200bla', 'site。ro', 'ana(at)protonmail', 'pass-ul meu e 123', 'care e pin-ul?'];
  const bune = ['Am doi frați și trei pisici', 'Cât ai la test? Eu 9 din 10', 'Am 100 de bănuți', 'Pinguinul e animalul meu preferat', 'Ai văzut Calea Lactee?', 'Ne jucăm Orașul Isteț mâine?', 'Unu, doi, trei, start!', 'Hai la Bătălia Culorilor!', 'Nivelul 12 e greu'];
  for (const t of opriti) assert.ok(Chat.verifica(t), `ar trebui oprit: ${t}`);
  for (const t of bune) assert.equal(Chat.verifica(t), null, `ar trebui să treacă: ${t}`);
  // numărul de telefon trimis pe bucăți (cel mai nou mesaj primul în „inainte”)
  assert.equal(Chat.verifica('0722'), null);
  assert.equal(Chat.verifica('123', ['0722']), 'telefon');
  assert.equal(Chat.verifica('456', ['123', '0722']), 'telefon');
  assert.equal(Chat.verifica('20', ['10']), null, 'două scoruri nu sunt un telefon');
  assert.equal(Chat.verifica('123', ['Am luat 10', '0722']), null, 'doar bucățile trimise una după alta');
});
