'use strict';
// 🌉 „Azi la grădiniță” (Acasă 3–6 ani): puntea grădiniță → acasă (server/azi-la-gradinita.js, ecranul în public/js/mici/app.js,
// activitățile pe teme în public/js/mici/azi-gradinita.mjs).
// - părintele leagă copilul mic de grupa lui doar cu acordul bifat (întâi vede al cui e linkul) și o desface oricând;
// - spre acasă merg DOAR tema săptămânii din planul grupei și ziua; nimic despre alți copii, prezență sau rapoarte;
// - fără `ACASA_MICI`, nimic din toate acestea nu apare (nici în aplicația de acasă, nici pe pagina părinților de la grădiniță).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.ACASA_MICI;
delete process.env.GRADINITA;
delete process.env.AFTER_SCHOOL;
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server/index');
const { one, run } = require('../server/db');
const G = require('../server/gradinita');
const Plan = require('../server/plan-gradinita');
const I = require('../server/idei-gradinita');
const AG = require('../server/azi-la-gradinita');
const Produse = require('../server/produse');

const PUBLIC = path.join(__dirname, '..', 'public');
const citeste = (f) => fs.readFileSync(path.join(PUBLIC, f), 'utf8');

test('legătura: acordul, doar tema zilei spre acasă, ziua, planul grupei, desfacerea, comutatorul', async () => {
  Produse.seteaza('acasa_mici', true);
  Produse.seteaza('gradinita', true);
  Produse.seteaza('after_school', true);
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = (baza = '/api/familie') => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + baza + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.8.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const text = await res.text();
      let json = null;
      try { json = JSON.parse(text); } catch {}
      return { status: res.status, body: json, text };
    };
  };
  try {
    // grădinița, grupa cu doi copii (Ana și un coleg), prezența și un raport de seară: nimic din ele nu trebuie să ajungă acasă
    const orgId = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița Albinuța', 'gradinita')").lastInsertRowid);
    const g = { id: orgId, tip: 'gradinita' };
    const gr = one('SELECT * FROM gr_grupe WHERE id = ?', G.salveazaGrupa(g, { nume: 'Grupa mijlocie „Fluturașii”', educatoare: [] }).id);
    const ana = G.adaugaCopil(g, gr, { prenume: 'Ana', nume: 'Popa', varsta: 4 });
    const coleg = G.adaugaCopil(g, gr, { prenume: 'Tudorel', nume: 'Ionescu', varsta: 4 });
    const token = one('SELECT token FROM gr_copii WHERE id = ?', ana.id).token;
    run('INSERT INTO gr_prezenta (copil_id, zi, prezent) VALUES (?, ?, 1)', coleg.id, G.azi());
    const asId = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Ghiozdanul', 'after_school')").lastInsertRowid);
    const gas = { id: asId, tip: 'after_school' };
    const gras = one('SELECT * FROM gr_grupe WHERE id = ?', G.salveazaGrupa(gas, { nume: 'Grupa I–II', educatoare: [] }).id);
    const tokenAS = one('SELECT token FROM gr_copii WHERE id = ?', G.adaugaCopil(gas, gras, { prenume: 'Eva', clasa: 1 }).id).token;

    const f = sesiune();
    const alta = sesiune();
    assert.equal((await f('POST', '/inscriere', { name: 'Maria', email: 'maria-gr@ex.ro', password: 'parola123', acord: true })).status, 201);
    assert.equal((await alta('POST', '/inscriere', { name: 'Dan', email: 'dan-gr@ex.ro', password: 'parola123', acord: true })).status, 201);
    const mic = (await f('POST', '/copii', { first_name: 'Ana', gender: 'F', varsta: 4 })).body.copil;
    const mare = (await f('POST', '/copii', { first_name: 'Matei', gender: 'M', grade: 1 })).body.copil;
    const u = `/copii/${mic.id}/mici/gradinita`;
    let r = await f('GET', `/copii/${mic.id}/mici`);
    assert.equal(r.body.gradinita, null, 'nelegat: nimic pe ecranul copilului');
    assert.deepEqual((await f('GET', u)).body, { legat: null });

    // 1) verificarea linkului: doar prenumele, grupa și grădinița
    assert.equal((await f('POST', u, { link: 'https://x.ro/gradinita/p/gresit-gresit-gresit-gresit', doar_verifica: true })).status, 404);
    assert.equal((await f('POST', u, { link: `https://x.ro/after-school/p/${tokenAS}`, doar_verifica: true })).status, 404, 'after-school-ul are puntea lui');
    r = await f('POST', u, { link: `https://jocuri.ro/gradinita/p/${token}`, doar_verifica: true });
    assert.equal(r.status, 200, r.text);
    assert.deepEqual(r.body, { copil: { prenume: 'Ana', grupa: 'Grupa mijlocie „Fluturașii”', gradinita: 'Grădinița Albinuța' } });
    assert.equal(one('SELECT COUNT(*) AS n FROM mici_gradinita').n, 0, 'verificarea nu leagă');
    // 2) fără acord: nu; un școlar: nu; altă familie: nu ajunge la copil
    assert.equal((await f('POST', u, { link: token })).status, 400);
    assert.equal((await f('POST', u, { link: token, acord: 'da' })).status, 400, 'acordul e o bifă, nu un text');
    assert.equal((await f('POST', `/copii/${mare.id}/mici/gradinita`, { link: token, acord: true })).status, 400);
    assert.equal((await alta('POST', u, { link: token, acord: true })).status, 404);
    // 3) cu acord: legat; ecranul copilului primește DOAR tema săptămânii și ziua
    r = await f('POST', u, { link: token, acord: true });
    assert.equal(r.status, 201, r.text);
    assert.deepEqual({ ...r.body.legat, acord_la: undefined }, { prenume: 'Ana', grupa: 'Grupa mijlocie „Fluturașii”', gradinita: 'Grădinița Albinuța', acord_la: undefined });
    assert.equal((await alta('GET', u)).status, 404, 'altă familie nu vede legătura');
    r = await f('GET', `/copii/${mic.id}/mici`);
    const gz = r.body.gradinita;
    assert.deepEqual(Object.keys(gz).sort(), ['saptamana', 'zi']);
    assert.deepEqual(Object.keys(gz.saptamana).sort(), ['emoji', 'id', 'titlu']);
    assert.equal(gz.saptamana.id, I.ORDINEA_ANULUI[0], 'prima săptămână din planul propus');
    assert.equal(gz.zi, AG.ziDin(G.azi()));
    const tot = JSON.stringify(r.body);
    for (const nu of ['Tudorel', 'Ionescu', 'Popa', 'Albinuța', 'Fluturașii', 'prezent', 'seara', token]) assert.ok(!tot.includes(nu), `nu trece spre acasă: ${nu}`);

    // 4) ziua: luni–vineri 1–5, weekendul null
    assert.deepEqual(['2027-01-04', '2027-01-06', '2027-01-08', '2027-01-09', '2027-01-10'].map((z) => AG.ziDin(z)), [1, 3, 5, null, null]);
    assert.equal(AG.pentruCopil(mic.id, '2027-01-09').zi, null);
    // 5) educatoarea bifează săptămâna: acasă vine următoarea; ordinea schimbată se vede și ea
    const director = { id: 0 };
    Plan.bifeazaSaptamana(director, { role: 'director' }, gr, 1, true);
    assert.equal(AG.pentruCopil(mic.id).saptamana.id, I.ORDINEA_ANULUI[1]);
    Plan.ordine(director, { role: 'director' }, gr, ['constructii', ...I.ORDINEA_ANULUI.filter((x) => x !== 'constructii')]);
    assert.equal(AG.pentruCopil(mic.id).saptamana.id, 'constructii');
    assert.equal(AG.pentruCopil(mic.id).saptamana.titlu, 'Construim împreună');
    // 5b) ziua exactă din program: bifele activităților din „🗓️ Anul grupei” (o zi sărită ține grupa în urmă)
    let W = G.azi();
    while (AG.ziDin(W) !== 3) W = G.ziPlus(W, -1); // ultima miercuri (cel mult acum 6 zile)
    const actZi = (n) => I.PLANURI.constructii.zile.find((z) => z.zi === n).activitati[0].id;
    const bifa = (n, zi) => run('INSERT OR REPLACE INTO gr_plan_bife (grupa_id, activitate_id, facut_la) VALUES (?, ?, ?)', gr.id, actZi(n), `${zi} 09:00:00`);
    run('DELETE FROM gr_plan_bife WHERE grupa_id = ?', gr.id);
    assert.equal(AG.ziDinProgram(gr.id, 'constructii', W), 3, 'fără bife: ziua din calendar');
    bifa(1, G.ziPlus(W, -2));
    assert.equal(AG.ziDinProgram(gr.id, 'constructii', W), 2, 'luni s-a făcut ziua 1, marți nimic: miercuri e ziua 2');
    bifa(2, W);
    assert.equal(AG.ziDinProgram(gr.id, 'constructii', W), 2, 'azi a bifat ziua 2');
    bifa(4, G.ziPlus(W, -1));
    assert.equal(AG.ziDinProgram(gr.id, 'constructii', G.ziPlus(W, -1)), 4, 'bifele de azi câștigă');
    assert.equal(AG.ziDinProgram(gr.id, 'constructii', W), 2, 'bifele de azi câștigă și miercuri');
    run('DELETE FROM gr_plan_bife WHERE grupa_id = ?', gr.id);
    bifa(5, G.ziPlus(W, -2));
    assert.equal(AG.ziDinProgram(gr.id, 'constructii', W), 3, 'niciodată înaintea calendarului');
    assert.equal(AG.ziDinProgram(gr.id, 'constructii', G.ziPlus(W, 3)), null, 'sâmbăta: null');
    run('DELETE FROM gr_plan_bife WHERE grupa_id = ?', gr.id);

    // 6) pagina părinților de la grădiniță: invitația doar la grădiniță și doar cu ACASA_MICI
    const anonim = sesiune('/api');
    r = await anonim('GET', `/gradinita/p/${token}`);
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.azi_acasa, true);
    assert.equal((await anonim('GET', `/after-school/p/${tokenAS}`)).body.azi_acasa, false);

    // 7) desfacerea
    assert.deepEqual((await f('DELETE', u)).body, { legat: null });
    assert.equal((await f('GET', `/copii/${mic.id}/mici`)).body.gradinita, null);
    assert.equal(one('SELECT COUNT(*) AS n FROM mici_gradinita').n, 0);

    // 8) legat din nou, apoi comutatorul oprit: nimic nu mai apare, nimic nu se mai poate lega
    assert.equal((await f('POST', u, { link: token, acord: true })).status, 201);
    Produse.seteaza('acasa_mici', false);
    assert.equal(AG.pentruCopil(mic.id), null);
    assert.equal(AG.legatura(mic.id), null);
    assert.equal((await f('GET', `/copii/${mic.id}/mici`)).body.gradinita, null);
    assert.equal((await f('POST', u, { link: token, acord: true })).status, 403);
    assert.equal((await f('GET', u)).status, 403);
    assert.equal((await anonim('GET', `/gradinita/p/${token}`)).body.azi_acasa, false, 'pagina grădiniței nu pomenește aplicația');
    // grădinița închisă (fără comutator și nu e demo): nici tema
    Produse.seteaza('acasa_mici', true);
    Produse.seteaza('gradinita', false);
    assert.equal(AG.pentruCopil(mic.id), null);
  } finally {
    server.close();
  }
});

test('acasă: fiecare săptămână are fișierul ei și 1–2 jocuri pe temă, care există; ziua dă ideea și jocul zilei', async () => {
  const A = await import('../public/js/mici/azi-gradinita.mjs');
  const { JOCURI_JOACA } = await import('../public/js/mici/joaca-date.mjs');
  const app = citeste('js/mici/app.js');
  const casute = [...app.matchAll(/\['(\w+)', '[^']+', '[^']+'\]/g)].map((m) => m[1]);
  assert.ok(casute.includes('atelier') && casute.includes('joaca'));
  assert.deepEqual(Object.keys(A.FISIER_SAPTAMANA).sort(), I.SAPTAMANI.map((s) => s.id).sort(), 'toate cele 36 de săptămâni');
  assert.deepEqual(Object.keys(A.PE_TEMA).sort(), I.SAPTAMANI.map((s) => s.id).sort());
  for (const a of Object.values(A.ACTIVITATI)) {
    assert.ok(casute.includes(a.casuta), a.casuta);
    if (a.casuta === 'joaca') assert.ok(JOCURI_JOACA.some((j) => j.id === a.deschide), a.deschide);
    if (a.casuta === 'atelier') assert.ok(['liber', 'model'].includes(a.deschide));
  }
  for (const s of I.SAPTAMANI) {
    const l = A.PE_TEMA[s.id];
    assert.ok(l.length >= 1 && l.length <= 2 && l.every((k) => A.ACTIVITATI[k]), s.id);
    const sapt = await A.saptamanaDin(s.id);
    assert.equal(sapt?.id, s.id, `${s.id} e în fișierul ${A.FISIER_SAPTAMANA[s.id]}`);
    for (const zi of [1, 2, 3, 4, 5]) {
      const z = A.ziuaDeAzi(sapt, zi);
      assert.ok(z.idee && z.joc && z.joc.variante.length >= 2 && z.joc.variante[z.joc.corect], `${s.id}, ziua ${zi}`);
      assert.equal(z.weekend, null);
      assert.equal(z.activitati.length, l.length);
    }
    const w = A.ziuaDeAzi(sapt, null);
    assert.ok(w.weekend?.titlu && !w.joc && !w.idee, `${s.id}: weekendul`);
  }
  assert.equal(A.ziuaDeAzi(null, 1), null);
  assert.equal(await A.saptamanaDin('nu-exista'), null);
  // săptămâna construcțiilor trimite la atelier
  assert.ok(A.PE_TEMA.constructii.some((k) => A.ACTIVITATI[k].casuta === 'atelier'));
});

test('acasă: ce spune Kooli e înregistrat; cardul apare doar cu tema de la server; setarea cere acordul; manualele', async () => {
  const A = await import('../public/js/mici/azi-gradinita.mjs');
  const { cale } = await import('../public/js/voce-inregistrata.mjs');
  for (const t of [...Object.values(A.SPUNE_AZI), ...A.LAUDE_AZI]) assert.ok(fs.existsSync(path.join(PUBLIC, await cale('ro', t))), t);
  const app = citeste('js/mici/app.js');
  assert.match(app, /STARE\.gradinita \? cardGradinita\(\) : null/, 'fără legătură (sau cu ACASA_MICI oprit, când serverul dă null), cardul nu există');
  assert.match(app, /import\('\.\/azi-gradinita\.mjs'\)/, 'se încarcă doar când e nevoie');
  assert.ok(!/from '\.\/azi-gradinita/.test(app));
  assert.match(app, /aziGr\.A\.SPUNE_AZI\.\w+|A\.SPUNE_AZI\.\w+/);
  assert.match(app, /acord: acord\.checked/, 'legarea trimite bifa de acord');
  assert.match(app, /disabled: true \}, '🌉 Legați'\)/, 'butonul de legare e oprit până la bifă');
  assert.match(app, /casuteDeschise\(\) && z\.activitati\.length/, 'jocurile de pe card respectă joaca liberă');
  assert.ok(!/[şţŞŢ]/.test(app + citeste('js/mici/azi-gradinita.mjs')));
  const cod = citeste('js/mici/azi-gradinita.mjs').replace(/^\s*\/\/.*$/gm, '');
  assert.ok(!/premium|abonament|bănuți|clasament/i.test(cod));
  // pagina părinților de la grădiniță: invitația, fără preț
  const p = citeste('js/centru/parinte.js');
  assert.match(p, /if \(!d\.azi_acasa\) return null;/);
  const card = p.slice(p.indexOf('function aziAcasa'), p.indexOf('/** Din ce se compune'));
  assert.ok(!/lei|preț|Premium/.test(card));
  // manualele: acasă și la grădiniță
  const M = require('../server/manual');
  const a = M.articole('familie').find((x) => x.id === 'familie-mici-gradinita');
  assert.ok(a && /\?$/.test(a.titlu));
  const tot = [...a.pasi, ...a.note].join('\n');
  for (const t of ['🔎 Verificați linkul', '🌉 Legați', '✂️ Desfaceți legătura', 'Azi la grădiniță']) {
    assert.ok(tot.includes(t), `manualul: ${t}`);
    assert.ok(app.includes(t), `aplicația: ${t}`);
  }
  assert.ok(M.articole('gradinita').find((x) => x.id === 'gradinita-pagina-parinte').note.some((n) => n.includes('🌉 Azi la grădiniță, și acasă')));
  assert.ok(p.includes('🌉 Azi la grădiniță, și acasă'));
  assert.match(fs.readFileSync(path.join(__dirname, '..', 'docs', 'manual-aplicatie.md'), 'utf8'), /familie-mici-gradinita/);
});
