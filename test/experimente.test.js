'use strict';
// 🧪 Experimentele lui Labo: datele pe niveluri (3–4 ani … clasa a IV-a), regulile de siguranță pentru acasă (doar lucruri
// din casă, nimic periculos, nimic de gustat, fără sticlă la cei mici), electroliza doar pe ecran, replicile lui Labo
// de înregistrat, bănuții de acasă (o dată pe experiment, plafon pe zi, prezicerea poate fi și greșită) și prezența în produse.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const X = require('../public/js/experimente/experimente.mjs');

const pub = path.join(__dirname, '..', 'public');
const citeste = (f) => fs.readFileSync(path.join(pub, f), 'utf8');
const fara = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const toate = X.ORDINE_NIVELURI.flatMap((n) => require(`../public/js/experimente/date/${n}.mjs`).EXPERIMENTE);
const acasa = toate.filter((e) => !e.doarDigital);

test('datele: cel puțin 8 experimente pe fiecare nivel, complete, fără greșeli de formă sau de siguranță', () => {
  const ids = new Set();
  for (const n of X.ORDINE_NIVELURI) {
    const { EXPERIMENTE } = require(`../public/js/experimente/date/${n}.mjs`);
    assert.ok(EXPERIMENTE.length >= 8, `${n}: doar ${EXPERIMENTE.length}`);
    for (const e of EXPERIMENTE) {
      assert.equal(e.nivel, n, e.id);
      assert.ok(!ids.has(e.id), `${e.id} de două ori`);
      ids.add(e.id);
      assert.deepEqual(X.verificaExperiment(e), [], e.id);
      // legătura cu programa: Domeniul Științe la grădiniță, MEM la CP–II, Științe ale naturii la III–IV
      const prog = { g: /DȘ|Domeniul Științe/, cp: /MEM|AVAP/, c1: /MEM/, c2: /MEM/, c3: /Științe ale naturii/, c4: /Științe ale naturii/ }[n[0] === 'g' ? 'g' : n];
      assert.match(e.programa, prog, `${e.id}: programa`);
    }
  }
  assert.ok(toate.length >= 64, `doar ${toate.length} experimente`);
  // titluri diferite (fiecare experiment e al lui)
  assert.equal(new Set(toate.map((e) => fara(e.titlu))).size, toate.length, 'titluri repetate');
});

test('siguranța acasă: materialele și pașii nu au nimic interzis (scanare directă)', () => {
  // lista de cuvinte a testului (separată de cea din experimente.mjs, ca să nu se strice amândouă odată)
  const INTERZIS = ['foc', 'flacara', 'lumanare', 'lumanari', 'chibrit', 'chibrituri', 'bricheta', 'aragaz', 'cuptor', 'plita', 'inalbitor', 'clor', 'clorul', 'amoniac', 'detergent', 'medicament', 'medicamente', 'pastile', 'ulei esential', 'uleiuri esentiale', 'gheata carbonica', 'gheata uscata', 'cutit', 'cutitul', 'foarfeca', 'foarfece', 'baterie', 'baterii', 'bateria', 'priza', 'prize', 'cablu', 'sarma', 'curent electric', 'alcool', 'spirt', 'acetona', 'apa oxigenata', 'benzina', 'petrol', 'vopsea', 'insecticid', 'sapun'];
  const lipsa = [];
  for (const e of acasa) {
    const text = ` ${fara([...e.materiale, ...(e.deCumparat || []), ...e.pasi].join(' ')).replace(/[^a-z0-9 ]/g, ' ')} `;
    for (const w of INTERZIS) if (text.includes(` ${w} `)) lipsa.push(`${e.id}: ${w}`);
    if (/\b(gusta|gustati|guste|mananca|bea|bei)\b/.test(text)) lipsa.push(`${e.id}: se gustă`);
    if (/^g/.test(e.nivel)) {
      assert.equal(e.cuParinte, true, `${e.id}: la 3–6 ani doar cu un adult`);
      if (/\bsticl\w*\b(?! de plastic)/.test(text)) lipsa.push(`${e.id}: sticlă la 3–6 ani`);
    }
    if (/fierb|fierbinte/.test(text)) assert.ok(e.cuParinte && /adult/i.test(e.siguranta), `${e.id}: apa fierbinte doar de la adult`);
    assert.ok(e.siguranta.length > 20, `${e.id}: siguranța`);
  }
  assert.deepEqual(lipsa, []);
});

test('regulile de siguranță prind ce nu e voie (exemple inventate)', () => {
  const baza = toate.find((e) => e.id === 'g3-bule');
  const cu = (schimb) => X.verificaSiguranta({ ...baza, ...schimb });
  assert.ok(cu({ materiale: ['o lumânare', 'un pahar'] }).length, 'lumânarea');
  assert.ok(cu({ materiale: ['un pahar de sticlă', 'apă'] }).length, 'sticla la 3–4 ani');
  assert.deepEqual(cu({ materiale: ['o sticlă de plastic', 'apă'] }), [], 'sticla de plastic e bună');
  assert.ok(cu({ materiale: ['boabe de fasole', 'apă'], siguranta: 'Ștergeți apa vărsată.' }).length, 'lucruri mici fără avertisment');
  assert.ok(cu({ materiale: ['apă fierbinte', 'un pahar de plastic'], siguranta: 'Atenție.' }).length, 'apa fierbinte fără adult');
  assert.ok(cu({ pasi: ['Gustă apa.', 'Spune ce simți.'] }).length, 'gustatul');
  assert.ok(cu({ materiale: ['o baterie', 'apă cu sare'] }).length, 'bateria acasă');
  assert.ok(cu({ deCumparat: ['înălbitor'] }).length, 'și ce se cumpără trece prin aceleași reguli');
  assert.ok(cu({ cuParinte: false }).length, 'la 3–6 ani fără adult');
  assert.ok(X.verificaExperiment({ ...toate.find((e) => e.id === 'c3-electroliza'), doarDigital: false }).length, 'electroliza nu poate fi acasă');
});

test('electroliza și circuitul: doar pe ecran (doarDigital), fără fișă pentru acasă', () => {
  const el = toate.find((e) => e.id === 'c3-electroliza');
  assert.ok(el && el.doarDigital === true && el.lab.efect === 'electric' && el.lab.mod === 'electroliza');
  assert.match(el.siguranta, /NU se face acasă/);
  assert.match(el.stiaiCa, /clor/);
  const c = toate.find((e) => e.id === 'c4-circuit');
  assert.ok(c && c.doarDigital === true);
  for (const e of toate) {
    if (/electroliz|baterie|circuit electric/i.test(`${e.titlu} ${e.materiale.join(' ')}`)) assert.equal(e.doarDigital, true, e.id);
    if (e.doarDigital) assert.ok(['c3', 'c4'].includes(e.nivel), `${e.id}: doar la clasele mari`);
  }
  // fișa de acasă spune „doar pe ecran”; serverul refuză „Am făcut experimentul” (testul API de mai jos)
  assert.match(citeste('js/experimente/fisa.mjs'), /⚠️ Doar pe ecran/);
});

test('deCumparat (mai târziu): gol la toate acum; dacă are ceva, fișa arată avertismentul', async () => {
  assert.ok(toate.every((e) => X.deCumparat(e).length === 0), 'acum totul e din casă');
  assert.deepEqual(X.deCumparat({ deCumparat: ['  ', 'o lupă'] }), ['o lupă']);
  // un DOM foarte mic, cât să desenăm fișa în Node
  class Nod {
    constructor(tag) { this.tagName = tag; this.copii = []; this.atribute = {}; this.nodeType = 1; }
    append(...c) { this.copii.push(...c); }
    prepend(...c) { this.copii.unshift(...c); }
    setAttribute(k, v) { this.atribute[k] = v; }
    addEventListener() {}
    get textContent() { return this.copii.map((c) => c.textContent).join(' '); }
  }
  global.document = { createElement: (t) => new Nod(t), createTextNode: (t) => ({ nodeType: 3, textContent: t }), getElementById: () => null, head: { append() {} } };
  try {
    const { fisaAcasa } = await import('../public/js/experimente/fisa.mjs');
    const e = toate.find((x) => x.id === 'c1-curcubeu');
    assert.ok(!fisaAcasa(e).textContent.includes('de cumpărat'));
    const t = fisaAcasa({ ...e, deCumparat: ['o prismă de sticlă (de la papetărie)'] }).textContent;
    assert.match(t, /⚠️ Pentru acesta s-ar putea să nu găsiți tot în casă: aveți nevoie de o prismă de sticlă \(de la papetărie\), de cumpărat\./);
    assert.match(t, /Siguranța/);
    assert.match(fisaAcasa(toate.find((x) => x.id === 'c3-electroliza')).textContent, /Doar pe ecran/);
  } finally {
    delete global.document;
  }
});

test('laboratorul digital: fiecare efect există, pașii folosesc lucrurile de pe tavă, fără voce sintetizată', async () => {
  const { EFECTE } = await import('../public/js/experimente/laborator.mjs');
  for (const ef of X.EFECTE) assert.equal(typeof EFECTE[ef], 'function', ef);
  const folosite = new Set(toate.map((e) => e.lab.efect));
  assert.ok(folosite.size >= 12, `doar ${folosite.size} efecte folosite`);
  for (const e of toate) {
    const ids = new Set(e.lab.obiecte.map((o) => o.id));
    for (const p of e.lab.pasi) if (p.ia) assert.ok(ids.has(p.ia), `${e.id}: ${p.ia}`);
    if (e.lab.efect === 'timp') assert.ok(e.lab.zile?.length >= 2, `${e.id}: cadrele în timp`);
  }
  for (const f of fs.readdirSync(path.join(pub, 'js', 'experimente')).filter((f) => f.endsWith('.mjs'))) {
    const s = citeste(`js/experimente/${f}`);
    assert.ok(!/speechSynthesis|SpeechSynthesisUtterance/.test(s), `${f}: fără voce sintetizată`);
    assert.ok(!/\b(lego|duplo)\b/i.test(s), `${f}: fără mărci`);
  }
  assert.match(citeste('js/experimente/laborator.mjs'), /\/audio\/labo\/\$\{id\}\.mp3/);
  // fără conținut religios (filtrul sărbătorilor)
  assert.ok(!/\b(craciun\w*|pastele|pastelui|biseric\w*|icoan\w*|inger\w*|sfant\w*|dumnezeu|rugaciun\w*)\b/.test(fara(JSON.stringify(toate))));
});

test('replicile lui Labo: docs/experimente-replici.md e la zi (node scripts/experimente-replici.mjs)', async () => {
  const { text } = await import('../scripts/experimente-replici.mjs');
  const doc = fs.readFileSync(path.join(__dirname, '..', 'docs', 'experimente-replici.md'), 'utf8');
  assert.equal(doc, await text(), 'rulați: node scripts/experimente-replici.mjs');
  for (const e of toate.slice(0, 3)) for (const [id] of X.replici(e)) assert.ok(doc.includes(`| ${id} |`), id);
});

test('acasă: bănuții pentru experimente (o dată, plafon pe zi) și „Am făcut experimentul”', async () => {
  const { createApp, ensureSuperadmin } = require('../server/index');
  ensureSuperadmin();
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
    assert.equal((await p('POST', '/inscriere', { name: 'Ana', email: 'experimente@ex.ro', password: 'parola123', acord: true })).status, 201);
    const id = (await p('POST', '/copii', { first_name: 'Radu', grade: 1, gender: 'M' })).body.copil.id;
    let r = await p('GET', `/copii/${id}/experimente`);
    assert.equal(r.status, 200);
    assert.deepEqual([r.body.nivel, r.body.niveluri, r.body.gata, r.body.acasa], ['c1', ['g5', 'cp', 'c1'], [], []]);
    const exp = toate.filter((e) => e.nivel === 'c1');
    const gata = (e, prezis = 0) => p('POST', `/copii/${id}/experimente/gata`, { exp: e.id, prezis });
    // fără prezicere nu se termină
    assert.equal((await p('POST', `/copii/${id}/experimente/gata`, { exp: exp[0].id })).status, 400);
    // prima dată: 3 bănuți, chiar dacă prezicerea a fost greșită; a doua oară: nimic
    const gresit = (exp[0].prezicere.corect + 1) % exp[0].prezicere.variante.length;
    r = await gata(exp[0], gresit);
    assert.deepEqual([r.status, r.body.bani, r.body.nou, r.body.corect, r.body.coins], [200, 3, true, false, 3]);
    r = await gata(exp[0]);
    assert.deepEqual([r.body.bani, r.body.nou, r.body.coins], [0, false, 3]);
    // cel mult 4 experimente plătite pe zi
    for (const e of exp.slice(1, 4)) assert.equal((await gata(e)).body.bani, 3);
    r = await gata(exp[4]);
    assert.deepEqual([r.body.bani, r.body.nou, r.body.coins], [0, true, 12]);
    // nivelul de dinainte (5–6 ani) merge; clasa a IV-a nu
    assert.equal((await gata(toate.find((e) => e.nivel === 'g5'))).status, 200);
    assert.equal((await gata(toate.find((e) => e.nivel === 'c4'))).status, 400);
    assert.equal((await p('POST', `/copii/${id}/experimente/gata`, { exp: 'c1-nu-exista', prezis: 0 })).status, 404);
    // acasă, cu familia: doar semnul, fără bănuți
    r = await p('POST', `/copii/${id}/experimente/acasa`, { exp: exp[0].id });
    assert.deepEqual([r.status, r.body.nou], [200, true]);
    r = await p('GET', `/copii/${id}/experimente`);
    assert.deepEqual([r.body.gata.length, r.body.acasa, r.body.platite_azi, r.body.coins], [6, [exp[0].id], 4, 12]);
    // electroliza (clasa a III-a) nu se poate „face acasă”
    const mare = (await p('POST', '/copii', { first_name: 'Ioana', grade: 3, gender: 'F' })).body.copil.id;
    assert.equal((await p('POST', `/copii/${mare}/experimente/acasa`, { exp: 'c3-electroliza' })).status, 400);
    assert.equal((await p('POST', `/copii/${mare}/experimente/gata`, { exp: 'c3-electroliza', prezis: 0 })).body.bani, 3);
  } finally {
    server.close();
  }
});

test('experimentele în toate produsele: acasă, cei mici, grădinița, after-school-ul, școala', () => {
  assert.match(citeste('js/familie.js'), /import\('\.\/experimente\/acasa\.mjs'\)/);
  const mici = citeste('js/mici/app.js');
  assert.match(mici, /\['experimente', '🧪', 'Experimente'\]/);
  assert.match(mici, /import\('\.\.\/experimente\/mici\.mjs'\)/);
  assert.match(citeste('css/mici.css'), /\.c-experimente \{/);
  const portal = citeste('js/centru/portal.js');
  assert.match(portal, /navLink\(`\$\{B\}\/experimente`, '🧪', 'Experimentele lui Labo'\)/);
  assert.match(portal, /import\('\.\.\/experimente\/portal\.mjs'\)/);
  assert.match(citeste('js/app.js'), /'\/clasa\/:id\/experimente'/);
  // la școală: fără butoane de AI; la cei mici: fără bănuți
  assert.ok(!/🤖|\bAI\b|Kooli AI/.test(citeste('js/experimente/portal.mjs') + citeste('js/views/experimente.js')));
  assert.ok(!/💰|bani|api\(/.test(citeste('js/experimente/mici.mjs')));
  // fără zile la rând, cufere-surpriză sau vânzare în ecranul copilului
  const cod = (f) => citeste(f).replace(/^\s*\/\/.*$/gm, ''); // fără comentarii
  assert.ok(!/zile la rând|serie|cufăr|Premium|cumpără/i.test(cod('js/experimente/acasa.mjs')));
});
