'use strict';
// 🌐 Limbile aplicației (faza 1: română, engleză, franceză, maghiară): dicționarele, potrivirea textelor,
// pornirea fără niciun cost în română, extractorul și limba ținută în cont (școală și familie). Vezi docs/limbi.md.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const assert = require('node:assert/strict');

const PUBLIC = path.join(__dirname, '..', 'public');
const DIR = path.join(PUBLIC, 'js/limba');
const LIMBI = ['en', 'fr', 'hu'];
const citeste = (f) => fs.readFileSync(path.join(PUBLIC, f), 'utf8');
const locuri = (s) => [...String(s).matchAll(/\{(\d+)\}/g)].map((m) => m[1]).sort();
const emoji = (s) => [...String(s).matchAll(/\p{Extended_Pictographic}/gu)].map((m) => m[0]).sort();

test('dicționarele en, fr, hu: JSON valid, traduceri nevide, locurile {n} și emoji-urile păstrate', () => {
  const { texte } = JSON.parse(fs.readFileSync(path.join(DIR, 'catalog.json'), 'utf8'));
  for (const cod of LIMBI) {
    const d = JSON.parse(fs.readFileSync(path.join(DIR, `${cod}.json`), 'utf8'));
    const chei = Object.keys(d);
    assert.ok(chei.length >= 500, `${cod}: are traducerile de pornire`);
    for (const k of chei) {
      assert.equal(typeof d[k], 'string', `${cod}: „${k}”`);
      assert.ok(d[k].trim(), `${cod}: traducere goală pentru „${k}”`);
      assert.deepEqual(locuri(d[k]), locuri(k), `${cod}: locurile {n} din „${k}” → „${d[k]}”`);
      assert.deepEqual(emoji(d[k]), emoji(k), `${cod}: emoji-urile din „${k}” → „${d[k]}”`);
    }
    // ce trebuie să fie tradus din prima: autentificarea, meniul, butoanele comune, selectorul limbii
    for (const k of ['Intră în cont', 'Contul meu', 'Ieșire', 'Salvează', 'Anulează', 'Înapoi', 'Închide', 'Șterge', 'Gata', '🌐 Limba aplicației', 'Clasele mele', 'Portalul grădiniței', '👪 Zona părintelui'])
      assert.ok(d[k] && texte[k], `${cod}: „${k}”`);
  }
});

test('potrivirea: texte exacte, tipare cu {0}, margini (emoji, „:”), tiparele scurte nu prind propoziții', async () => {
  const { compileaza, traduce } = await import('../public/js/limba/potrivire.mjs');
  const C = compileaza({ Salvează: 'Save', '{0} elevi': '{0} pupils', '{0} din {1}': '{0} of {1}', 'Bun venit, {0}!': 'Welcome, {0}!', Director: 'Principal', 'Rol: {0}': 'Role: {0}', '{1} împreună cu {0}': '{0} together with {1}', 'Gol': '' });
  assert.equal(traduce(C, 'Salvează'), 'Save');
  assert.equal(traduce(C, '  Salvează\n'), '  Save\n', 'spațiile de la capete rămân');
  assert.equal(traduce(C, '💾 Salvează:'), '💾 Save:', 'emoji-ul și „:” rămân, miezul se traduce');
  assert.equal(traduce(C, '12 elevi'), '12 pupils');
  assert.equal(traduce(C, '3 din 5'), '3 of 5');
  assert.equal(traduce(C, 'Elevi din clasa a II-a'), null, '„{0} din {1}” nu prinde o propoziție întreagă');
  assert.equal(traduce(C, 'Bun venit, Maria Pop!'), 'Welcome, Maria Pop!');
  assert.equal(traduce(C, 'Rol: Director'), 'Role: Principal', 'bucata prinsă se traduce și ea, dacă e în dicționar');
  assert.equal(traduce(C, 'mere împreună cu pere'), 'pere together with mere', 'locurile pot schimba ordinea');
  assert.equal(traduce(C, 'Gol'), null, 'o traducere goală nu se folosește');
  assert.equal(traduce(C, 'Ceva necunoscut'), null);
  assert.equal(traduce(C, '42'), null);
});

test('în română (implicit) pornirea nu aduce nimic: nici dicționar, nici traducătorul', async () => {
  const start = citeste('js/limba/start.js');
  assert.ok(Buffer.byteLength(start) < 1400, `start.js e mic (${Buffer.byteLength(start)} B; comprimat ~600 B)`);
  // start.js rulat ca în browser, cu import() înlocuit de o funcție care doar notează ce s-ar fi cerut
  const ruleaza = (limba) => {
    const clase = new Set();
    const importuri = [];
    const sandbox = {
      localStorage: { getItem: () => limba },
      document: { documentElement: { lang: '', classList: { add: (c) => clase.add(c), remove: (c) => clase.delete(c) } }, head: { appendChild: () => {} }, createElement: () => ({}) },
      setTimeout: () => {},
      __import: (u) => (importuri.push(u), new Promise(() => {})),
    };
    sandbox.window = sandbox;
    vm.runInNewContext(start.replace(/import\(/g, '__import('), sandbox);
    ruleaza.ultim = sandbox;
    return { lang: sandbox.document.documentElement.lang, cod: sandbox.window.Limba.cod, clase: [...clase], importuri };
  };
  assert.deepEqual(ruleaza(null), { lang: 'ro', cod: 'ro', clase: [], importuri: [] });
  assert.deepEqual(ruleaza('ro'), { lang: 'ro', cod: 'ro', clase: [], importuri: [] });
  assert.deepEqual(ruleaza('<script>'), { lang: 'ro', cod: 'ro', clase: [], importuri: [] }, 'o valoare ciudată = română');
  assert.deepEqual(ruleaza('en'), { lang: 'en', cod: 'en', clase: ['limba-asteapta'], importuri: ['/js/limba/traducere.js'] });
  // limba din cont: doar când e alta decât a dispozitivului se aduce js/limba/limba.js (care o pune și reîncarcă)
  const r = ruleaza('ro');
  ruleaza.ultim.window.Limba.cont(null, 'cont');
  ruleaza.ultim.window.Limba.cont('ro', 'cont');
  assert.deepEqual(r.importuri, []);
  ruleaza.ultim.window.Limba.cont('hu', 'cont');
  assert.deepEqual(r.importuri, ['/js/limba/limba.js']);

  // paginile aplicației îl au (amânat: nu oprește citirea paginii), iar modulele de pornire nu importă nimic din js/limba/
  for (const p of ['index.html', 'familie.html', 'mici.html', 'gradinita.html', 'after-school.html', 'parinte.html', 'tema.html'])
    assert.match(citeste(p), /<script src="\/js\/limba\/start\.js" defer><\/script>/, p);
  const { modulePagina } = await import('../scripts/modulepreload.mjs');
  for (const intrare of ['/js/app.js', '/js/familie.js', '/js/mici/app.js', '/js/gradinita/app.js', '/js/after-school/app.js'])
    assert.ok(!modulePagina(intrare).some((f) => f.startsWith('/js/limba/')), `${intrare}: js/limba/ se încarcă doar la nevoie`);
});

test('extractorul: textele de ecran da, codul nu; șabloanele devin tipare; conținutul e exclus', async () => {
  const { texteDin, pareText, EXCLUSE } = await import('../scripts/limbi-extrage.mjs');
  const src = `
    h('div', { class: 'btn btn-primary', title: 'Salvează datele' }, 'Gata', h('span', {}, 'sau'));
    toast(\`Am salvat \${n} elevi.\`, 'error');
    if (x === 'Nu se vede') localStorage.setItem('je:cheie', '1');
    const l = ['activ', 'expirat'].includes(s) ? cate(n, 'elev', 'elevi') : null;
    el.innerHTML = \`<b>\${a}</b> din \${b} lecții\`;
    throw new HttpError(400, 'Clasa nu există.');`;
  const t = texteDin(src);
  for (const k of ['Salvează datele', 'Gata', 'sau', 'Am salvat {0} elevi.', '1 elev', '{0} elevi', '{0} de elevi', 'din {0} lecții', 'Clasa nu există.']) assert.ok(t.includes(k), k);
  for (const k of ['btn btn-primary', 'error', 'Nu se vede', 'je:cheie', 'activ', 'expirat']) assert.ok(!t.includes(k), k);
  assert.deepEqual(texteDin(`res.status(400).json({ error: 'Lipsește numele.' }); const a = 'Text oarecare de pe server';`, { server: true }), ['Lipsește numele.']);
  assert.equal(pareText('display: none;'), false);
  assert.equal(pareText('/api/familie/eu'), false);
  assert.equal(pareText('⚙️ Setări'), true);
  for (const dir of ['public/js/lectii-animate/', 'public/js/mici/continut/', 'public/js/carti/', 'public/js/muzeu/', 'public/js/manual/']) assert.ok(EXCLUSE.includes(dir), dir);
  const { texte, total, tipare } = JSON.parse(fs.readFileSync(path.join(DIR, 'catalog.json'), 'utf8'));
  assert.equal(Object.keys(texte).length, total);
  assert.ok(total > 5000 && tipare > 1000, `catalogul: ${total} texte, ${tipare} tipare`);
  assert.ok(!Object.values(texte).some((f) => f.some((x) => /lectii-animate|mici\/continut|muzeu\//.test(x))), 'fără conținut în catalog');
});

test('limba ținută în cont: școala (/auth/limba) și familia (/familie/limba), cu /auth/me și /familie/eu', async () => {
  const { createApp, ensureSuperadmin } = require('../server/index');
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.7.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json().catch(() => null) };
    };
  };
  try {
    const a = sesiune();
    assert.equal((await a('PUT', '/api/auth/limba', { limba: 'hu' })).status, 401, 'fără cont, nu');
    assert.equal((await a('POST', '/api/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' })).status, 200);
    assert.equal((await a('GET', '/api/auth/me')).body.user.limba, null, 'la început: nealeasă (rămâne cea a dispozitivului)');
    assert.equal((await a('PUT', '/api/auth/limba', { limba: 'hu' })).status, 200);
    assert.equal((await a('GET', '/api/auth/me')).body.user.limba, 'hu');
    const gresit = await a('PUT', '/api/auth/limba', { limba: 'xx' });
    assert.equal(gresit.status, 400);
    assert.equal(gresit.body.error, 'Limba aleasă nu este disponibilă.');
    assert.equal((await a('PUT', '/api/auth/limba', { limba: 'RO' })).body.limba, 'ro');
    assert.equal((await a('GET', '/api/auth/me')).body.user.limba, 'ro');

    const p = sesiune();
    assert.equal((await p('PUT', '/api/familie/limba', { limba: 'fr' })).status, 401);
    assert.equal((await p('POST', '/api/familie/inscriere', { name: 'Éva', email: 'eva.limba@ex.ro', password: 'parola123', acord: true })).status, 201);
    assert.equal((await p('GET', '/api/familie/eu')).body.parinte.limba, null);
    assert.equal((await p('PUT', '/api/familie/limba', { limba: 'hu' })).status, 200, 'și fără PIN (limba nu e o setare sensibilă)');
    assert.equal((await p('GET', '/api/familie/eu')).body.parinte.limba, 'hu');
    assert.equal((await p('PUT', '/api/familie/limba', { limba: 'de' })).status, 400, 'germana vine în faza 2');
  } finally {
    server.close();
  }
});
