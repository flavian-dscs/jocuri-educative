'use strict';
// Promisiunea (obiectivul pus de părinte) și raportul săptămânal pentru părinți, în aplicația familiei.
process.env.DB_FILE = ':memory:';
process.env.LIMITA_ZILNICA = 'da'; // testele verifică și limita de timp (oprită în perioada de test)
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, all, run } = require('../server/db');
const Pr = require('../server/promisiune');
const N = require('../server/notificari');
const E = require('../server/email');

test('steluțe: textul în română', () => {
  assert.equal(Pr.steluteText(1), 'o steluță');
  assert.equal(Pr.steluteText(15), '15 steluțe');
  assert.equal(Pr.steluteText(20), '20 de steluțe');
  assert.equal(Pr.steluteText(300), '300 de steluțe');
  assert.equal(Pr.steluteText(105), '105 steluțe');
  assert.equal(Pr.lunea('2026-12-16'), '2026-12-14');
  assert.equal(Pr.lunea('2026-12-20'), '2026-12-14', 'duminica e în săptămâna care a început lunea');
});

test('promisiunea și raportul săptămânii', async () => {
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
      return { status: res.status, body: await res.json().catch(() => null) };
    };
  };
  const trimise = [];
  E.setTransport(async (m) => (trimise.push(m), true));
  const p = sesiune();
  const alt = sesiune();
  try {
    await p('POST', '/inscriere', { name: 'Maria', email: 'mama@ex.ro', password: 'parola123', acord: true });
    await alt('POST', '/inscriere', { email: 'alt@ex.ro', password: 'parola123', acord: true });
    await p('PUT', '/pin', { pin: '1234' });
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    assert.equal(ana.promisiune, null);

    // părintele pune promisiunea
    assert.equal((await p('PUT', `/copii/${ana.id}/promisiune`, { tinta: 5, premiu: 'bicicleta' })).status, 400, 'prea puține steluțe');
    assert.equal((await p('PUT', `/copii/${ana.id}/promisiune`, { tinta: 20, premiu: '' })).status, 400, 'fără premiu');
    assert.equal((await alt('PUT', `/copii/${ana.id}/promisiune`, { tinta: 20, premiu: 'bicicleta' })).status, 404, 'alt părinte');
    let r = await p('PUT', `/copii/${ana.id}/promisiune`, { tinta: 20, premiu: '  bicicleta   roșie ', emoji: '🚲' });
    assert.equal(r.status, 201);
    assert.equal(r.body.promisiune.premiu, 'bicicleta roșie');
    assert.equal(r.body.promisiune.adunate, 0);
    assert.equal(r.body.promisiune.ramas, 20);
    r = await p('PUT', `/copii/${ana.id}/promisiune`, { tinta: 12, premiu: 'bicicleta', emoji: '💣' });
    assert.equal(r.status, 200, 'o schimbare păstrează promisiunea');
    assert.equal(r.body.promisiune.emoji, '🎁', 'emoji necunoscut → 🎁');
    await p('PUT', `/copii/${ana.id}/promisiune`, { tinta: 12, premiu: 'bicicleta', emoji: '🚲' });

    // copilul vede promisiunea pe drum
    let d = (await p('GET', `/copii/${ana.id}/drum`)).body;
    assert.equal(d.promisiune.tinta, 12);
    const mate = d.materii.find((m) => m.subject === 'matematica').unitati.flatMap((u) => u.lectii);
    // ușa Acasă: lecțiile cu lecție animată o au pe drum, înaintea exercițiilor
    const cuFilm = () => d.materii.flatMap((m) => m.unitati.flatMap((u) => u.lectii)).filter((l) => l.animata);
    const filme = cuFilm().map((l) => [l.id, l.animata.id, l.animata.vazuta]);
    for (const f of [['2-matematica-termen-necunoscut', 'cl2-termen-necunoscut', false], ['2-romana-sens-opus', 'romana-antonime', false]]) assert.deepEqual(filme.find((x) => x[0] === f[0]), f);
    assert.ok(filme.every(([id, , vazuta]) => id.startsWith('2-') && vazuta === false), 'doar lecții de clasa a II-a, încă nevăzute');

    // o lecție reușită: 10 din 10 → 3 steluțe
    const rasp = (lesson, ok) => Array.from({ length: 10 }, (_, k) => ({ subject: 'matematica', topic: 't', lesson, prompt: `${lesson} întrebarea ${k}`, answer: 'a', correct: k < ok }));
    r = await p('POST', `/copii/${ana.id}/lectie/${mate[0].id}/gata`, { answers: rasp(mate[0].id, 10), sec: 120 });
    assert.equal(r.body.stelute, 3);
    assert.equal(r.body.promisiune.adunate, 3);
    r = await p('POST', `/copii/${ana.id}/lectie/${mate[1].id}/gata`, { answers: rasp(mate[1].id, 4), sec: 60 });
    assert.equal(r.body.reusita, false);
    assert.equal(r.body.stelute, 0, 'o lecție nereușită nu dă steluțe');

    // lecția animată acasă
    assert.equal((await p('GET', `/copii/${ana.id}/lectie-animata`)).body.copil.first_name, 'Ana');
    assert.equal((await p('POST', `/copii/${ana.id}/lectie-animata/nu-exista/gata`, { corecte: 1, total: 2 })).status, 404);
    assert.equal((await p('POST', `/copii/${ana.id}/lectie-animata/stiinte-apa/gata`, { corecte: 9, total: 8 })).status, 400);
    r = await p('POST', `/copii/${ana.id}/lectie-animata/stiinte-apa/gata`, { corecte: 7, total: 8, sec: 200 });
    assert.equal(r.status, 200);
    assert.equal(r.body.stele, 3);
    assert.equal(r.body.stelute, 3);
    assert.equal(r.body.repetata, false);
    assert.ok(r.body.xp > 0);
    assert.equal(r.body.promisiune.adunate, 6);
    r = await p('POST', `/copii/${ana.id}/lectie-animata/stiinte-apa/gata`, { corecte: 8, total: 8, sec: 200 });
    assert.equal(r.body.repetata, true, 'aceeași lecție, aceeași zi: fără steluțe noi');
    assert.equal(r.body.stelute, 0);
    const animata = one("SELECT * FROM notificari WHERE student_id = ? AND kind = 'animata'", ana.id);
    assert.match(animata.title, /Ana a urmărit lecția animată „Apa și stările ei”/);
    assert.equal(all("SELECT id FROM notificari WHERE kind = 'animata'").length, 1);

    // se împlinește promisiunea
    r = await p('POST', `/copii/${ana.id}/lectie-animata/romana-antonime/gata`, { corecte: 5, total: 5 });
    r = await p('POST', `/copii/${ana.id}/lectie-animata/engleza-food/gata`, { corecte: 5, total: 5 });
    assert.equal(r.body.promisiune_atinsa, true);
    d = (await p('GET', `/copii/${ana.id}/drum`)).body;
    assert.equal(cuFilm().find((l) => l.id === '2-romana-sens-opus').animata.vazuta, true, 'lecția animată a fost văzută');
    assert.equal(r.body.promisiune.atinsa, true);
    assert.equal(r.body.promisiune.adunate, 12, 'progresul se oprește la țintă');
    const atinsa = one("SELECT * FROM notificari WHERE student_id = ? AND kind = 'promisiune'", ana.id);
    assert.match(atinsa.title, /Ana a adunat 12 steluțe: 🚲 bicicleta!/);
    assert.ok(trimise.some((m) => m.subject === atinsa.title), 'emailul pleacă imediat');
    r = await p('POST', `/copii/${ana.id}/lectie-animata/istorie-dacii/gata`, { corecte: 5, total: 5 });
    assert.equal(r.body.promisiune_atinsa, false, 'se anunță o singură dată');
    assert.equal(all("SELECT id FROM notificari WHERE kind = 'promisiune'").length, 1);

    // „am dat premiul”, apoi o promisiune nouă începe de la zero
    await p('POST', '/pin/inchide', {});
    assert.equal((await p('POST', `/copii/${ana.id}/promisiune/primit`, {})).status, 403, 'doar cu PIN');
    await p('POST', '/pin/verifica', { pin: '1234' });
    assert.equal((await p('POST', `/copii/${ana.id}/promisiune/primit`, {})).status, 200);
    assert.equal((await p('POST', `/copii/${ana.id}/promisiune/primit`, {})).status, 400);
    let g = (await p('GET', `/copii/${ana.id}/promisiune`)).body;
    assert.equal(g.promisiune, null);
    assert.equal(g.istoric.length, 1);
    assert.ok(g.emoji.includes('🚲'));
    r = await p('PUT', `/copii/${ana.id}/promisiune`, { tinta: 300, premiu: 'parcul de distracții', emoji: '🎡' });
    assert.equal(r.status, 201);
    assert.equal(r.body.promisiune.adunate, 0);
    assert.ok(r.body.promisiune.ritm > 0, 'ritmul din ultimele 14 zile');
    assert.ok(r.body.promisiune.zile > 0);
    assert.equal((await p('POST', `/copii/${ana.id}/promisiune/anuleaza`, {})).status, 200);
    assert.equal((await p('POST', `/copii/${ana.id}/promisiune/anuleaza`, {})).status, 404);
    await p('PUT', `/copii/${ana.id}/promisiune`, { tinta: 50, premiu: 'înghețată', emoji: '🍦' });

    // raportul săptămânii
    assert.equal((await alt('GET', `/copii/${ana.id}/raport`)).status, 404);
    const rap = (await p('GET', `/copii/${ana.id}/raport`)).body;
    assert.equal(rap.copil.first_name, 'Ana');
    assert.equal(rap.zile.length, 7);
    assert.equal(rap.zile_active, 1);
    assert.equal(rap.stele, 3 + 3 + 3 + 3 + 3);
    assert.equal(rap.lectii.length, 1);
    assert.equal(rap.lectii[0].stele, 3);
    assert.deepEqual(rap.animate.map((l) => l.titlu).sort(), ['Apa și stările ei', 'Cuvinte cu sens opus', 'This is Tom! Prezentăm un prieten', 'Dacii: scrieri ale anticilor, Burebista și Decebal'].sort());
    assert.equal(rap.animate.find((l) => l.id === 'stiinte-apa').materie, 'Științe');
    assert.equal(rap.promisiune.premiu, 'înghețată');
    assert.equal(rap.curenta, true);
    const trecuta = (await p('GET', `/copii/${ana.id}/raport?de=2020-01-08`)).body;
    assert.equal(trecuta.de, '2020-01-06', 'orice zi → lunea săptămânii');
    assert.equal(trecuta.stele, 0);
    assert.equal(trecuta.curenta, false);

    // duminică seara: raportul pleacă o singură dată pe săptămână
    trimise.length = 0;
    assert.equal(await N.raportSaptamanal({ fortat: true }), 1);
    const sapt = one("SELECT * FROM notificari WHERE student_id = ? AND kind = 'saptamana'", ana.id);
    assert.match(sapt.title, /Săptămâna lui Ana: 1 zi de învățat, 15 ⭐/);
    assert.equal(JSON.parse(sapt.data).stele, 15);
    assert.equal(trimise.length, 1);
    assert.match(trimise[0].html, /Promisiunea: înghețată/);
    assert.match(trimise[0].html, /Întrebați-o acasă|Lecții animate/);
    assert.equal(await N.raportSaptamanal({ fortat: true }), 0, 'deja trimis săptămâna asta');
    assert.equal((await alt('GET', '/eu')).body.copii.length, 0);
    const lista = (await p('GET', '/notificari')).body.notificari;
    assert.ok(lista.some((n) => n.kind === 'saptamana' && n.data.zile.length === 7));

    // /eu arată promisiunea fiecărui copil
    assert.equal((await p('GET', '/eu')).body.copii[0].promisiune.tinta, 50);
  } finally {
    E.setTransport(null);
    server.close();
  }
});
