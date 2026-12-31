'use strict';
// 🎒 „Gata pentru clasa pregătitoare” (Acasă 5–6 ani; SARCINI r.148, propunerea 11 din analiza pieței):
// - 8 săptămâni × 5 activități scurte (5–10 minute), fiecare din cele 8 deprinderi de 5 ori, pe cele 5 domenii din
//   Curriculumul pentru educația timpurie (2019); jocurile din aplicație sunt cele care există (azi-gradinita.mjs);
// - lista „Ce știe deja”: două stări blânde, fără note, punctaj, comparații sau „nu știe”;
// - pe server: copilul vede abțibildurile și bifează activitatea făcută; pornirea, anularea și lista cer PIN-ul;
// - pagina se încarcă doar la nevoie: nu intră în pornirea aplicației /mici (limita de 150 KB rămâne).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.ACASA_MICI;
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server/index');
const { run } = require('../server/db');
const Produse = require('../server/produse');

const PUBLIC = path.join(__dirname, '..', 'public');
const citeste = (f) => fs.readFileSync(path.join(PUBLIC, f), 'utf8');
const fara = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

test('🎒 drumul: 8 săptămâni × 5 activități, fiecare deprindere de 5 ori, pe domeniile oficiale, cu jocuri care există', async () => {
  const D = await import('../public/js/mici/gata-cp-date.mjs');
  const { ACTIVITATI: JOCURI } = await import('../public/js/mici/azi-gradinita.mjs');
  assert.equal(D.SAPTAMANI.length, 8);
  assert.equal(D.ACTIVITATI.length, 40);
  assert.equal(new Set(D.ACTIVITATI.map((a) => a.id)).size, 40, 'id-uri unice');
  assert.equal(Object.keys(D.DOMENII_OFICIALE).length, 5, 'cele 5 domenii de dezvoltare');
  assert.deepEqual([...new Set(D.DEPRINDERI.map((d) => d.domeniu))].sort(), Object.keys(D.DOMENII_OFICIALE).sort(), 'fiecare domeniu are o deprindere');
  assert.equal(D.DEPRINDERI.length, 8);
  for (const d of D.DEPRINDERI) assert.equal(D.ACTIVITATI.filter((a) => a.d === d.id).length, 5, `${d.id}: de 5 ori`);
  for (const s of D.SAPTAMANI) {
    assert.equal(s.activitati.length, 5, `săptămâna ${s.nr}`);
    assert.equal(new Set(s.activitati.map((a) => a.d)).size, 5, `săptămâna ${s.nr}: 5 deprinderi diferite`);
  }
  for (const a of D.ACTIVITATI) {
    assert.ok(a.minute >= 5 && a.minute <= 10, `${a.id}: 5–10 minute`);
    assert.ok(a.cum.length >= 2 && a.cum.length <= 4, `${a.id}: 2–4 pași`);
    assert.ok(a.titlu && a.emoji, a.id);
    if (a.joc) assert.ok(JOCURI[a.joc], `${a.id}: jocul ${a.joc} există`);
    if (a.fisa) assert.ok(['linii', 'valuri', 'cercuri', 'zigzag'].includes(a.fisa), `${a.id}: fișa`);
    // părintelui i se spune „dumneavoastră” (ce e între ghilimele e spus copilului)
    for (const t of a.cum) {
      const cuvinte = t.replace(/„[^”]*”/g, '').toLowerCase().match(/\p{L}+/gu) || [];
      assert.ok(!cuvinte.some((w) => ['tu', 'tău', 'ta', 'te', 'ți'].includes(w)), `${a.id}: „dumneavoastră” (${t})`);
    }
  }
  assert.ok(D.ACTIVITATI.filter((a) => !a.joc).length >= 24, 'cele mai multe activități sunt fără ecran');
  assert.deepEqual([...new Set(D.ACTIVITATI.filter((a) => a.fisa).map((a) => a.fisa))].sort(), ['cercuri', 'linii', 'valuri', 'zigzag']);
  // lista „Ce știe deja”: 2 pe deprindere, două stări blânde
  assert.equal(D.LISTA.length, 16);
  for (const d of D.DEPRINDERI) assert.equal(D.LISTA.filter((x) => x.d === d.id).length, 2, d.id);
  assert.deepEqual(Object.keys(D.STARI), ['exersam', 'stie']);
  // abțibildurile: câte unul pentru fiecare activitate, toate diferite
  assert.equal(D.ABTIBILDURI.length, 40);
  assert.equal(new Set(D.ABTIBILDURI).size, 40);
  // următoarea activitate: prima nefăcută, în ordinea drumului (fără calendar)
  assert.equal(D.urmatoarea([]).id, 'a01');
  assert.equal(D.urmatoarea(['a01', 'a03']).id, 'a02');
  assert.equal(D.urmatoarea(D.ACTIVITATI.map((a) => a.id)), null);
  // cuvintele: blânde, fără note și fără presiune; ș și ț cu virgulă; fără date personale
  const tot = JSON.stringify([D.SAPTAMANI, D.LISTA, D.STARI, D.DEPRINDERI]);
  assert.ok(!/[şţŞŢ]/.test(tot), 'ș/ț cu virgulă');
  const t = fara(tot);
  assert.ok(!/\b(nota|note|punctaj|scor|clasament|rapid|repede ca|ramas in urma|intarzier\w*|nu stie|trebuie sa stie|test|examen|premiu|bani|cumpar\w*)\b/.test(t), `cuvânt nepotrivit: ${t.match(/\b(nota|note|punctaj|scor|clasament|rapid|nu stie|test|examen|premiu|bani)\b/)?.[0]}`);
  assert.ok(!/\b(adresa|cnp|telefon)\b/.test(t), 'fără date personale');
  assert.ok(!/conform programei/.test(t));
});

test('🎒 pagina: se încarcă doar la nevoie, fără note; Kooli spune doar propoziții înregistrate', async () => {
  const app = citeste('js/mici/app.js');
  assert.match(app, /import\('\.\/gata-cp\.js'\)/, 'gata-cp.js se încarcă doar când se deschide');
  assert.ok(!/from '\.\/gata-cp/.test(app), 'nu e importat la pornire');
  assert.ok(app.indexOf("gataCp('parinte')") > app.indexOf('async function setariParinte'), 'pagina părintelui e în setări');
  assert.match(app, /STARE\.gata_cp \? h\('button'/, '🎒 pe ecranul copilului doar când drumul e pornit');
  const { modulePagina } = await import('../scripts/modulepreload.mjs');
  const pornire = modulePagina('/js/mici/app.js');
  assert.ok(!pornire.some((u) => /gata-cp/.test(u)), 'nu e în pornirea aplicației');
  const ecran = citeste('js/mici/gata-cp.js');
  assert.ok(!/speechSynthesis/.test(ecran), 'fără vocea dispozitivului');
  for (const m of ecran.matchAll(/spune\(([^)]*)\)/g)) assert.match(m[1], /^SPUNE\.\w+$/, `doar propoziții înregistrate: spune(${m[1]})`);
  assert.ok(!/🤖/.test(ecran));
  assert.ok(!/[şţŞŢ]/.test(ecran + citeste('js/mici/gata-cp-date.mjs') + fs.readFileSync(path.join(__dirname, '..', 'server', 'gata-cp.js'), 'utf8')));
  // fișele de tipărit: SVG cu rânduri punctate; la zigzag, și prima literă a numelui
  const { fisaSvg } = await import('../public/js/mici/gata-cp-date.mjs');
  for (const f of ['linii', 'valuri', 'cercuri', 'zigzag']) assert.match(fisaSvg(f, 'Ana'), /^<svg[\s\S]+stroke-dasharray[\s\S]+<\/svg>$/, f);
  assert.match(fisaSvg('zigzag', 'ștefan'), />Ș<\/text>/);
  assert.ok(!/<text[^>]*>[^<]*Ș/.test(fisaSvg('linii', 'ștefan').replace('Numele: ștefan', '')), 'litera doar pe fișa cu zigzag');
});

test('🎒 serverul: copilul bifează, părintele pornește, anulează și completează lista (cu PIN)', async () => {
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const p = async (method, url, body) => {
    const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.3.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    const text = await res.text();
    let json = null;
    try { json = JSON.parse(text); } catch {}
    return { status: res.status, body: json, text };
  };
  try {
    Produse.seteaza('acasa_mici', true);
    assert.equal((await p('POST', '/api/familie/inscriere', { name: 'Ioana', email: 'ioana.gata@ex.ro', password: 'parola123', acord: true })).status, 201);
    const mic = (await p('POST', '/api/familie/copii', { first_name: 'Sara', gender: 'F', varsta: 5 })).body.copil;
    const mare = (await p('POST', '/api/familie/copii', { first_name: 'Matei', gender: 'M', grade: 2 })).body.copil;
    const u = `/api/familie/copii/${mic.id}/mici/gata-cp`;
    let r = await p('GET', u);
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.pornit, null);
    assert.deepEqual(r.body.facute, []);
    assert.equal(r.body.total, 40);
    assert.equal((await p('GET', `/api/familie/copii/${mic.id}/mici`)).body.gata_cp, false);
    assert.equal((await p('POST', `${u}/facut`, { id: 'a01' })).status, 400, 'nepornit: nu se bifează');
    assert.equal((await p('GET', `/api/familie/copii/${mare.id}/mici/gata-cp`)).status, 400, 'doar pentru cei mici');

    r = await p('PUT', u, { pornit: true });
    assert.equal(r.status, 200, r.text);
    assert.match(r.body.pornit, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal((await p('GET', `/api/familie/copii/${mic.id}/mici`)).body.gata_cp, true, '🎒 apare pe ecranul copilului');
    assert.deepEqual((await p('POST', `${u}/facut`, { id: 'a02' })).body.facute, ['a02']);
    assert.deepEqual((await p('POST', `${u}/facut`, { id: 'a01' })).body.facute, ['a01', 'a02'], 'în ordinea drumului');
    assert.deepEqual((await p('POST', `${u}/facut`, { id: 'a01' })).body.facute, ['a01', 'a02'], 'o dată');
    assert.equal((await p('POST', `${u}/facut`, { id: 'nu-exista' })).status, 400);
    r = await p('PUT', `${u}/lista/l05`, { stare: 'stie' });
    assert.equal(r.status, 200, r.text);
    assert.deepEqual(r.body.lista, { l05: 'stie' });
    assert.deepEqual((await p('PUT', `${u}/lista/l05`, { stare: 'exersam' })).body.lista, { l05: 'exersam' });
    assert.equal((await p('PUT', `${u}/lista/l05`, { stare: 'nu' })).status, 400);
    assert.equal((await p('PUT', `${u}/lista/x99`, { stare: 'stie' })).status, 400);
    assert.deepEqual((await p('PUT', `${u}/lista/l05`, { stare: null })).body.lista, {}, 'atins din nou: se șterge');
    await p('PUT', `${u}/lista/l01`, { stare: 'stie' });

    // cu PIN pus și zona părintelui închisă (ecranul copilului): copilul bifează, dar nu vede lista și nu schimbă nimic altceva
    assert.equal((await p('PUT', '/api/familie/pin', { pin: '1357' })).status, 200);
    run('UPDATE parent_sessions SET parinte_pana = NULL');
    r = await p('GET', u);
    assert.deepEqual(r.body.lista, {}, 'lista e doar pentru părinte');
    assert.deepEqual(r.body.facute, ['a01', 'a02']);
    assert.deepEqual((await p('POST', `${u}/facut`, { id: 'a03' })).body.facute, ['a01', 'a02', 'a03'], 'copilul bifează activitatea făcută');
    assert.equal((await p('POST', `${u}/facut`, { id: 'a03', facut: false })).status, 403, 'anularea: doar părintele');
    assert.equal((await p('PUT', `${u}/lista/l02`, { stare: 'stie' })).status, 403);
    assert.equal((await p('PUT', u, { pornit: false })).status, 403);
    assert.equal((await p('POST', '/api/familie/pin/verifica', { pin: '1357' })).status, 200);
    assert.deepEqual((await p('GET', u)).body.lista, { l01: 'stie' });
    assert.deepEqual((await p('POST', `${u}/facut`, { id: 'a03', facut: false })).body.facute, ['a01', 'a02']);
    r = await p('PUT', u, { pornit: false });
    assert.equal(r.body.pornit, null);
    assert.deepEqual(r.body.facute, ['a01', 'a02'], 'oprit: ce s-a făcut rămâne');
    assert.equal((await p('GET', `/api/familie/copii/${mic.id}/mici`)).body.gata_cp, false);
  } finally {
    Produse.seteaza('acasa_mici', false);
    server.close();
  }
});
