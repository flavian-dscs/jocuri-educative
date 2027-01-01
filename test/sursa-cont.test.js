'use strict';
// 📣 De unde vin conturile noi: codurile UTM (trimise de pagină odată cu contul, fără cookie) și răspunsul opțional la
// „De unde ați aflat de noi?”, salvate în contul familiei și al profesorului; numărătoarea din panoul platformei.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const zlib = require('node:zlib');

const LISTA = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'scoli-sursa-')), 'scoli.json.gz');
fs.writeFileSync(LISTA, zlib.gzipSync(JSON.stringify({ actualizata: '2026-09-15', scoli: [
  { c: '2000000001', n: 'Școala Gimnazială de Test Sursa', j: 'Cluj', l: 'Cluj-Napoca', s: 'PJ' },
] })));
process.env.SCOLI_FISIER = LISTA;
process.env.SCOLI_GRATUIT = 'da';
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const SC = require('../server/sursa-cont');

test('curata: coduri UTM curate, răspunsuri doar din listă, textul doar la „Altceva”', () => {
  const r = SC.curata({ utm_source: ' FaceBook ', utm_medium: 'social', utm_campaign: 'Ianuarie 2027<script>', utm_content: 'x'.repeat(100), aflat: 'altul', aflat_text: '  de la  radio\n<b>local</b> ' });
  assert.equal(r.utm_source, 'facebook');
  assert.equal(r.utm_campaign, 'ianuarie_2027script');
  assert.equal(r.utm_content.length, 60);
  assert.equal(r.aflat_de_la, 'altul');
  assert.equal(r.aflat_text, 'de la radio b local /b');
  assert.deepEqual(SC.curata({ aflat: 'reclama-inventata', aflat_text: 'x' }), { utm_source: null, utm_medium: null, utm_campaign: null, utm_content: null, aflat_de_la: null, aflat_text: null });
  assert.equal(SC.curata({ aflat: 'facebook', aflat_text: 'nu se păstrează' }).aflat_text, null);
  assert.equal(SC.curata(null, { implicit: 'invitatie' }).aflat_de_la, 'invitatie');
  assert.equal(SC.curata('text', {}).utm_source, null, 'un corp ciudat nu strică nimic');
});

test('conturile noi păstrează sursa; panoul platformei le numără pe surse și pe răspunsuri', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let ip = 1;
  const sesiune = () => {
    let cookie = '';
    const adresa = `10.9.0.${ip++}`;
    return async (method, url, body) => {
      const res = await fetch(root + '/api' + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': adresa }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json().catch(() => null) };
    };
  };
  try {
    // familia: cu codul UTM al postării și răspunsul „Instagram”
    const f = sesiune();
    let r = await f('POST', '/familie/inscriere', { email: 'mama@exemplu.ro', name: 'Maria', password: 'parola123', acord: true, sursa: { utm_source: 'instagram', utm_medium: 'social', utm_campaign: 'ianuarie2027', utm_content: '03-kooli', aflat: 'instagram' } });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    let p = one("SELECT * FROM parents WHERE email = 'mama@exemplu.ro'");
    assert.deepEqual([p.utm_source, p.utm_medium, p.utm_campaign, p.utm_content, p.aflat_de_la], ['instagram', 'social', 'ianuarie2027', '03-kooli', 'instagram']);
    // „Google” după întoarcere: contul are deja o sursă, nu se schimbă
    assert.equal((await f('POST', '/familie/sursa', { sursa: { utm_source: 'altceva' } })).body.ok, false);
    assert.equal(one('SELECT utm_source FROM parents WHERE id = ?', p.id).utm_source, 'instagram');

    // familia fără nimic (întrebarea e opțională): contul se face la fel
    const f2 = sesiune();
    assert.equal((await f2('POST', '/familie/inscriere', { email: 'tata@exemplu.ro', password: 'parola123', acord: true })).status, 201);
    p = one("SELECT * FROM parents WHERE email = 'tata@exemplu.ro'");
    assert.equal(p.utm_source, null);
    // contul abia făcut (ca după Google) primește o dată sursa; un cont vechi, nu
    assert.equal((await f2('POST', '/familie/sursa', { sursa: { aflat: 'altul', aflat_text: 'De la radio' } })).body.ok, true);
    assert.deepEqual(Object.values(one('SELECT aflat_de_la, aflat_text FROM parents WHERE id = ?', p.id)), ['altul', 'De la radio']);
    const f3 = sesiune();
    await f3('POST', '/familie/inscriere', { email: 'bunica@exemplu.ro', password: 'parola123', acord: true });
    run("UPDATE parents SET created_at = datetime('now', '-3 hours') WHERE email = 'bunica@exemplu.ro'");
    assert.equal((await f3('POST', '/familie/sursa', { sursa: { utm_source: 'facebook' } })).body.ok, false);
    assert.equal((await sesiune()('POST', '/familie/sursa', { sursa: { utm_source: 'facebook' } })).status, 401);

    // școala: „Încercați gratuit”, cu codul Facebook și „De la un coleg”
    const s = sesiune();
    r = await s('POST', '/inscriere-scoala', { judet: 'Cluj', cod: '2000000001', nume: 'Ana Pop', functie: 'invatator', email: 'ana@scoala-sursa.ro', telefon: '0722 123 456', parola: 'parola123', acord: true, sursa: { utm_source: 'facebook', utm_medium: 'social', utm_campaign: 'ianuarie2027', aflat: 'coleg' } });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const ana = one("SELECT * FROM users WHERE email = 'ana@scoala-sursa.ro'");
    assert.deepEqual([ana.utm_source, ana.utm_campaign, ana.aflat_de_la], ['facebook', 'ianuarie2027', 'coleg']);
    // colegul invitat cu linkul: „Linkul de invitație al unui coleg”, plus codul UTM dacă a venit cu unul
    const link = (await s('POST', `/orgs/${r.body.orgId}/invitatie-coleg`)).body.link;
    const token = link.split('/alatura-te/')[1];
    const c = sesiune();
    r = await c('POST', `/alatura-te/${token}`, { nume: 'Ion Pop', functie: 'invatator', email: 'ion@scoala-sursa.ro', telefon: '0733 123 456', parola: 'parola123', acord: true, sursa: { utm_source: 'whatsapp' } });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const ion = one("SELECT * FROM users WHERE email = 'ion@scoala-sursa.ro'");
    assert.deepEqual([ion.utm_source, ion.aflat_de_la], ['whatsapp', 'invitatie']);

    // panoul platformei: doar administratorul
    assert.equal((await s('GET', '/platform/statistici/surse')).status, 403);
    const a = sesiune();
    assert.equal((await a('POST', '/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' })).status, 200);
    const rap = (await a('GET', '/platform/statistici/surse?zile=30')).body;
    assert.equal(rap.zile, 30);
    const sursa = (k) => rap.surse.find((x) => x.cheie === k);
    assert.deepEqual([sursa('instagram').familie, sursa('instagram').perioada, sursa('instagram').total], [1, 1, 1]);
    assert.deepEqual([sursa('facebook').scoala, sursa('facebook').detalii], [1, [{ text: 'ianuarie2027', n: 1 }]]);
    assert.equal(rap.surse.at(-1).cheie, null, '„Fără cod UTM” la final');
    assert.equal(sursa(null).familie, 2, 'cele două familii fără cod în ultimele 30 de zile (bunica are contul de 3 ore)');
    const raspuns = (k) => rap.raspunsuri.find((x) => x.cheie === k);
    assert.equal(raspuns('coleg').nume, 'De la un coleg');
    assert.equal(raspuns('invitatie').scoala, 1);
    assert.deepEqual(raspuns('altul').detalii, [{ text: 'De la radio', n: 1 }]);
    assert.equal(rap.conturi.perioada, 5, '3 familii + 2 învățători, fără administrator');
    // un cont mai vechi decât perioada apare doar „De la început”
    run("UPDATE parents SET created_at = datetime('now', '-40 days') WHERE email = 'mama@exemplu.ro'");
    const vechi = (await a('GET', '/platform/statistici/surse?zile=30')).body.surse.find((x) => x.cheie === 'instagram');
    assert.deepEqual([vechi.perioada, vechi.total], [0, 1]);
  } finally {
    server.close();
  }
});
