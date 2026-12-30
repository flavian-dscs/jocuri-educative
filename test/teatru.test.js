'use strict';
// 🎭 Teatrul lui Kooli (📺 Desene cu Kooli, docs/teatru.md): episoadele sunt date care se verifică în cod.
// Regula principală: la orice moment, doar vorbitorul replicii de acum își mișcă gura; ceilalți au gura închisă.
// Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const DIR = path.join(__dirname, '..', 'public', 'js', 'teatru');
const mod = (f) => import(path.join(DIR, f));
const episod = (id) => JSON.parse(fs.readFileSync(path.join(DIR, 'episoade', `${id}.json`), 'utf8'));
const clona = (o) => JSON.parse(JSON.stringify(o));

test('ambele episoade trec de verificare și durează în jur de 5 minute', async () => {
  const { valideaza, compileaza } = await mod('scena.mjs');
  const { EPISOADE } = await mod('catalog.mjs');
  assert.equal(EPISOADE.length, 2);
  for (const e of EPISOADE) {
    const ep = episod(e.id);
    assert.deepEqual(valideaza(ep), [], e.id);
    assert.deepEqual(ep.varsta, e.varsta, `${e.id}: aceeași treaptă de vârstă în listă și în episod`);
    const tl = compileaza(ep);
    assert.ok(tl.durata >= 4 * 60 && tl.durata <= 6 * 60, `${e.id}: ${tl.durata.toFixed(0)} s`);
    assert.ok(tl.capitole.length >= 5, `${e.id}: capitolele pentru bara de jos`);
    assert.ok(Array.isArray(ep.cartonas) && ep.cartonas.length === 3, `${e.id}: cartonașul pentru părinte`);
    assert.ok(ep.scene.some((s) => s.pasi.some((p) => (p.alegeri || p.ordine) && p.asteapta > 0)), `${e.id}: are o pauză de participare`);
  }
});

test('fiecare replică are exact un vorbitor, aflat pe scenă, cu fața în cadru, și doar gura lui e deschisă', async () => {
  const { compileaza, stareLa, cadruCamera } = await mod('scena.mjs');
  const { EPISOADE, PERSONAJE } = await mod('catalog.mjs');
  for (const e of EPISOADE) {
    const tl = compileaza(episod(e.id));
    let replici = 0;
    for (const r of tl.replici) {
      if (r.tip === 'cor') { assert.equal(r.cine, null, 'corul de la generic nu are vorbitor'); continue; }
      replici++;
      assert.ok(PERSONAJE[r.cine], `vorbitor cunoscut: ${r.cine}`);
      for (let f = 0.02; f < 1; f += 0.08) {
        const s = stareLa(tl, r.t0 + (r.t1 - r.t0) * f);
        assert.equal(s.replica?.cine, r.cine);
        const a = s.actori.find((x) => x.p === r.cine);
        assert.ok(a?.vizibil && !a.spate, `${e.id}: ${r.cine} pe scenă, cu fața spre noi`);
        const c = cadruCamera(s.camera);
        assert.ok(a.x > c.x0 && a.x < c.x1, `${e.id}: ${r.cine} în cadru`);
        for (const [p, v] of Object.entries(s.guri)) if (p !== r.cine) assert.equal(v, 'X', `${e.id}, „${r.text}”: gura lui ${p} trebuie să fie închisă`);
      }
    }
    assert.ok(replici >= 20, `${e.id}: ${replici} replici`);
  }
});

test('pe tot episodul, cel mult o gură deschisă, și numai a vorbitorului', async () => {
  const { compileaza, stareLa } = await mod('scena.mjs');
  const { EPISOADE } = await mod('catalog.mjs');
  for (const e of EPISOADE) {
    const tl = compileaza(episod(e.id));
    let deschise = 0;
    for (let t = 0; t < tl.durata; t += 0.05) {
      const s = stareLa(tl, t);
      const g = Object.entries(s.guri).filter(([, v]) => v !== 'X');
      assert.ok(g.length <= 1, `${e.id} la ${t.toFixed(2)} s: ${g}`);
      if (g.length) { deschise++; assert.equal(g[0][0], s.replica?.cine, `${e.id} la ${t.toFixed(2)} s`); }
    }
    assert.ok(deschise > 100, 'gurile chiar se mișcă');
  }
});

test('guriLa: gura e hotărâtă într-un singur loc; cine nu vorbește are gura închisă', async () => {
  const { guriLa, pistaDinText } = await mod('vizeme.mjs');
  const { pista } = pistaDinText('Bună, Bombănel!');
  const replica = { cine: 'inimi', pista };
  const peScena = ['kooli', 'zum', 'bombanel', 'inimi'];
  let vorbit = 0;
  for (let t = 0; t < 1.5; t += 0.02) {
    const g = guriLa(peScena, replica, t);
    assert.deepEqual(Object.keys(g).sort(), [...peScena].sort());
    for (const p of ['kooli', 'zum', 'bombanel']) assert.equal(g[p], 'X');
    if (g.inimi !== 'X') vorbit++;
  }
  assert.ok(vorbit > 10, 'vorbitorul își mișcă gura');
  // vorbitorul care nu e pe scenă nu deschide nicio gură (și nici nu apare în listă)
  assert.deepEqual(guriLa(['kooli', 'zum'], replica, 0.5), { kooli: 'X', zum: 'X' });
  // fără replică (pauză, cântecul corului): toate gurile închise
  assert.deepEqual(guriLa(peScena, null, 0.5), { kooli: 'X', zum: 'X', bombanel: 'X', inimi: 'X' });
  // un nume moștenit din Object.prototype nu păcălește regula
  assert.deepEqual(guriLa(['kooli'], { cine: 'toString', pista }, 0.5), { kooli: 'X' });
});

test('verificarea respinge episoadele greșite', async () => {
  const { valideaza } = await mod('scena.mjs');
  const bun = episod('norul-care-bombanea');
  const strica = (f) => { const ep = clona(bun); f(ep); return valideaza(ep); };
  const pas = (ep, sc, i) => ep.scene.find((s) => s.id === sc).pasi[i];
  // replică fără vorbitor
  assert.ok(strica((ep) => { delete pas(ep, 'c02', 1).cine; }).length);
  // vorbitorul nu e pe scenă
  assert.ok(strica((ep) => { pas(ep, 'c04', 1).cine = 'ana'; }).some((g) => /nu e pe scenă/.test(g)));
  // vorbitorul e cu spatele
  assert.ok(strica((ep) => { ep.scene.find((s) => s.id === 'c04').actori[0].spate = true; }).some((g) => /spatele/.test(g)));
  // gura sau mărimea nu se scriu în scenă: le hotărăște codul
  assert.ok(strica((ep) => { pas(ep, 'c02', 1).gura = 'A'; }).some((g) => /gura/.test(g)));
  assert.ok(strica((ep) => { ep.scene[1].actori[0].scara = 2; }).some((g) => /scara/.test(g)));
  // personaj, loc, emoție, gest necunoscute
  assert.ok(strica((ep) => { ep.scene[1].actori[0].p = 'mickey'; }).length);
  assert.ok(strica((ep) => { ep.scene[1].loc = 'luna'; }).length);
  assert.ok(strica((ep) => { pas(ep, 'c02', 1).emotie = 'furios-tare'; }).length);
  // fața vorbitorului e tăiată de cameră
  assert.ok(strica((ep) => { ep.scene.find((s) => s.id === 'c04').camera = { la: 'aproape', pe: [10, 10] }; }).some((g) => /cadru/.test(g)));
  // regula celor 180°: doi copii își schimbă locurile fără „trece”
  assert.ok(strica((ep) => { pas(ep, 'c02', 1).fa = [{ p: 'ana', mergi: [70, 90], dur: 1 }]; }).some((g) => /partea ecranului/.test(g)));
  // emoji în replici (se citesc cu voce)
  assert.ok(strica((ep) => { pas(ep, 'c02', 1).text += ' 🏰'; }).length);
  // întrebare fără cât așteaptă
  assert.ok(strica((ep) => { delete pas(ep, 'c15', 1).asteapta; }).some((g) => /asteapta/.test(g)));
});

test('gura după text: literele românești, pauzele la punctuație, ~13 caractere pe secundă', async () => {
  const { pistaDinText, vizemaLitera, vizemaLa, CPS } = await mod('vizeme.mjs');
  assert.equal(CPS, 13);
  const v = (t) => [...t].map((_, i) => vizemaLitera(t, i));
  assert.deepEqual(v('mama'), ['M', 'A', 'M', 'A']);
  assert.deepEqual(v('foc'), ['F', 'O', 'L']);
  assert.equal(vizemaLitera('ce', 0), 'E', '„ce”: c ca ci');
  assert.equal(vizemaLitera('chema', 1), '', 'h din „ch” nu se aude');
  assert.equal(vizemaLitera('ăla', 0), 'A');
  assert.equal(vizemaLitera('îți', 0), 'E');
  assert.equal(vizemaLitera('unu', 0), 'U');
  assert.equal(vizemaLitera('bun', 0), 'M', 'b închide buzele');
  assert.equal(vizemaLitera('vin', 0), 'F');

  // durata crește cu textul, cam 13 caractere pe secundă
  const scurt = pistaDinText('Bună dimineața, Ana');
  const lung = pistaDinText('Bună dimineața, Ana. Bună dimineața, Ana');
  assert.ok(lung.durata > scurt.durata * 1.7);
  const cps = 'Bună dimineața, Ana'.length / (scurt.durata - 0.32);
  assert.ok(cps > 9 && cps < 15, `${cps.toFixed(1)} caractere/s`);
  // punctul face o pauză mai lungă decât virgula, cu gura închisă
  const virgula = pistaDinText('Da, da').durata;
  const punct = pistaDinText('Da. Da').durata;
  assert.ok(punct > virgula + 0.15);
  const { pista } = pistaDinText('Da. Da');
  const pauza = pista.find((s, i) => i > 0 && s.v === 'X' && s.t1 - s.t0 > 0.3);
  assert.ok(pauza, 'pauza de după punct are gura închisă');
  // segmentele sunt la rând, fără goluri, niciunul sub 60 ms (fără pâlpâit)
  for (let i = 1; i < pista.length; i++) assert.ok(Math.abs(pista[i].t0 - pista[i - 1].t1) < 1e-9);
  for (const s of pistaDinText('Unu, doi, trei, patru, cinci!').pista) assert.ok(s.t1 - s.t0 >= 0.06 - 1e-9, `${s.v}: ${(s.t1 - s.t0).toFixed(3)}`);
  // începe și se termină cu gura închisă
  assert.equal(vizemaLa(pista, 0), 'X');
  assert.equal(vizemaLa(pista, 99), 'X');
  // cântat: mai rar
  assert.ok(pistaDinText('Pas cu pas, în ordine', { cps: 8 }).durata > pistaDinText('Pas cu pas, în ordine').durata);
});

test('gura după vocea înregistrată: momentele literelor (ElevenLabs) și amplitudinea', async () => {
  const { pistaDinAliniere, pistaDinAmplitudine, vizemaLa } = await mod('vizeme.mjs');
  const chars = [...'Ana'];
  const al = { characters: chars, character_start_times_seconds: [0, 0.2, 0.4], character_end_times_seconds: [0.2, 0.4, 0.6] };
  const p = pistaDinAliniere(al).pista;
  assert.equal(vizemaLa(p, 0.1), 'A');
  assert.equal(vizemaLa(p, 0.5), 'A');
  assert.equal(vizemaLa(p, 5), 'X');
  const amp = pistaDinAmplitudine([0, 0, 0.6, 0.7, 0.1, 0, 0.8, 0], 0.1).pista;
  assert.equal(vizemaLa(amp, 0.05), 'X');
  assert.notEqual(vizemaLa(amp, 0.25), 'X');
});

test('cheile vocilor: aceeași replică are mereu același fișier; lista de înregistrat e în docs/teatru.md', async () => {
  const { cheieReplica, caleVoce, PERSONAJE } = await mod('catalog.mjs');
  const { compileaza } = await mod('scena.mjs');
  assert.equal(cheieReplica('kooli', 'Bună!'), cheieReplica('kooli', 'Bună!'));
  assert.notEqual(cheieReplica('kooli', 'Bună!'), cheieReplica('zum', 'Bună!'));
  assert.match(caleVoce('kooli', 'Bună!'), /^\/audio\/teatru\/kooli\/[0-9a-f]{14}$/);
  assert.equal(PERSONAJE.kooli.vocId, 'flT7eoDJclYSobTEQL4e', 'Kooli din serial are vocea lui Geo (Povestitorul)');
  const doc = fs.readFileSync(path.join(__dirname, '..', 'docs', 'teatru.md'), 'utf8');
  for (const id of ['norul-care-bombanea', 'martisorul-pierdut']) {
    for (const r of compileaza(episod(id)).replici.filter((x) => x.cine)) {
      assert.ok(doc.includes(r.text.replace(/\s\/\s/g, ' / ')), `docs/teatru.md: lipsește replica „${r.text}”`);
    }
  }
  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'public', 'audio', 'teatru', 'voci.json'), 'utf8'));
  assert.equal(typeof manifest.voci, 'object');
});

test('pachetul unui episod e mic (fără voci, cel mult 1,5 MB) și nu folosește vocea telefonului', () => {
  const fisiere = fs.readdirSync(DIR, { recursive: true }).map((f) => path.join(DIR, String(f))).filter((f) => fs.statSync(f).isFile());
  const total = fisiere.reduce((n, f) => n + fs.statSync(f).size, 0) + fs.statSync(path.join(__dirname, '..', 'public', 'css', 'teatru.css')).size;
  assert.ok(total < 1.5 * 1024 * 1024, `${Math.round(total / 1024)} KB`);
  for (const f of fisiere.filter((x) => /\.(m?js)$/.test(x))) {
    const s = fs.readFileSync(f, 'utf8');
    assert.ok(!/speechSynthesis|SpeechSynthesisUtterance/.test(s), `${path.basename(f)}: personajele vorbesc doar din fișiere înregistrate`);
    assert.ok(!s.includes('🤖'), path.basename(f));
  }
  for (const f of fisiere.filter((x) => x.endsWith('.json'))) assert.ok(!fs.readFileSync(f, 'utf8').includes('🤖'));
});

test('comutatorul DESENE: oprit implicit pentru familii, deschis conturilor demo (și pe live)', async () => {
  delete process.env.DESENE;
  const Produse = require('../server/produse');
  const demo = { email: 'parinte.2@demo.skoolplay.ro' };
  const real = { email: 'ana@exemplu.ro' };
  const vechi = { RENDER: process.env.RENDER, SEED_DEMO: process.env.SEED_DEMO };
  try {
    delete process.env.RENDER;
    delete process.env.SEED_DEMO;
    assert.equal(Produse.pornit('desene'), false);
    assert.equal(Produse.deseneDeschise(real), false);
    assert.equal(Produse.deseneDeschise(demo), true, 'în dezvoltare, conturile demo îl văd');
    process.env.SEED_DEMO = '0';
    assert.equal(Produse.deseneDeschise(demo), true, 'și pe serverul adevărat (SEED_DEMO=0), conturile demo îl văd: Flavian testează pe live');
    assert.equal(Produse.deseneDeschise(real), false, 'familiile adevărate nu');
    delete process.env.SEED_DEMO;
    process.env.RENDER = 'true';
    assert.equal(Produse.deseneDeschise(demo), true, 'pe Render, conturile demo îl văd');
    assert.equal(Produse.deseneDeschise(real), false, 'pe Render, familiile adevărate nu');
    process.env.DESENE = 'da';
    assert.equal(Produse.deseneDeschise(real), true, 'pornit: pentru toată lumea');
    process.env.DESENE = 'nu';
    delete process.env.RENDER;
    assert.equal(Produse.deseneDeschise(demo), false, 'DESENE=nu oprește tot');
  } finally {
    delete process.env.DESENE;
    for (const [k, v] of Object.entries(vechi)) if (v == null) delete process.env[k]; else process.env[k] = v;
  }
});

test('desenele stau în aplicația de acasă și în /mici, nu la școală și nu în pachetul offline', async () => {
  const PUBLIC = path.join(__dirname, '..', 'public');
  const citeste = (f) => fs.readFileSync(path.join(PUBLIC, f), 'utf8');
  assert.match(citeste('js/familie.js'), /import\('\.\/teatru\/ecran\.js'\)/);
  assert.match(citeste('js/mici/app.js'), /import\('\.\.\/teatru\/ecran\.js'\)/);
  // doar la cerere (import dinamic), nu la pornire
  const { modulePagina } = await import('../scripts/modulepreload.mjs');
  for (const intrare of ['/js/familie.js', '/js/mici/app.js', '/js/app.js']) assert.ok(!modulePagina(intrare).some((u) => u.includes('/teatru/')), intrare);
  for (const f of fs.readdirSync(path.join(PUBLIC, 'js', 'views'))) assert.ok(!citeste(`js/views/${f}`).includes('teatru/'), f);
  const { createApp } = require('../server/index');
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  try {
    const r = await fetch(`http://localhost:${server.address().port}/api/offline/fisiere`);
    const { fisiere } = await r.json();
    assert.ok(fisiere.length > 10);
    assert.ok(!fisiere.some((f) => f.includes('/teatru')), 'pachetul offline al școlii nu primește desenele');
  } finally { server.close(); }
});
