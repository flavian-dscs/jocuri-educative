'use strict';
// 🏕️ Cercetaș: fișele pe niveluri (3 ani … clasa a IV-a), desenele fiecărei fișe și ale variantelor la cei mici, clipurile
// (15–40 de secunde, cadre desenate), mini-testele, regulile de siguranță ale textelor (cuțitul, bricheta, chibriturile,
// focul și apa din pârâu doar „cu un adult”), notarea pe server, bănuții (o dată pe temă, plafon pe zi, fără bănuți la cei
// mici), „Cercetașul de weekend”, abțibildurile și prezența în produse (acasă, /mici, școala).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.ACASA_MICI;

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const C = require('../public/js/cercetas/cercetas.mjs');
const { CLIPURI } = require('../public/js/cercetas/clipuri.mjs');

const pub = path.join(__dirname, '..', 'public');
const citeste = (f) => fs.readFileSync(path.join(pub, f), 'utf8');
const NIV = Object.fromEntries(C.ORDINE.map((n) => [n, require(`../public/js/cercetas/date/${n}.mjs`)]));
const toateTemele = C.ORDINE.flatMap((n) => NIV[n].TEME.map((t) => ({ ...t, nivel: n })));

test('datele: cel puțin 12 fișe pe nivel, teme complete, mini-teste valide', () => {
  let total = 0;
  for (const n of C.ORDINE) {
    const { TEME, WEEKEND } = NIV[n];
    const fise = TEME.reduce((s, t) => s + t.fise.length, 0);
    total += fise;
    assert.ok(fise >= 12, `${n}: ${fise} fișe`);
    assert.equal(new Set(TEME.map(C.idTema)).size, TEME.length, `${n}: teme cu aceeași cheie`);
    for (const t of TEME) {
      assert.ok(C.TEME[t.tema], `${n}: tema ${t.tema}`);
      assert.ok(t.titlu && t.fise.length >= 3, `${n}/${t.tema}: fișe`);
      assert.ok(CLIPURI[t.clip], `${n}/${t.tema}: clipul ${t.clip} nu există`);
      assert.ok(t.quiz.length >= 3 && t.quiz.length <= 5, `${n}/${t.tema}: 3–5 întrebări`);
      for (const f of t.fise) assert.ok(f.titlu && f.text && f.scena && f.text.length <= 260, `${n}/${f.titlu}`);
      for (const q of t.quiz) {
        assert.ok(q.q && Array.isArray(q.v) && q.v.length >= 2 && q.v.length <= 4, `${n}: ${q.q}`);
        assert.ok(Number.isInteger(q.c) && q.c >= 0 && q.c < q.v.length, `${n}: răspunsul bun la ${q.q}`);
        assert.equal(new Set(q.v).size, q.v.length, `${n}: variante repetate la ${q.q}`);
        if (C.eMic(n)) assert.ok(Array.isArray(q.e) && q.e.length === q.v.length, `${n}: la cei mici, fiecare variantă are desen (${q.q})`);
      }
      // notarea: toate bune = insignă; toate greșite = nu; răspunsuri de altă lungime sau în afara variantelor = null
      const bune = t.quiz.map((q) => q.c);
      assert.deepEqual(C.noteaza(t, bune), { corecte: bune.length, total: bune.length, insigna: true });
      assert.equal(C.noteaza(t, t.quiz.map((q) => (q.c + 1) % q.v.length)).insigna, false);
      assert.equal(C.noteaza(t, bune.slice(1)), null);
      assert.equal(C.noteaza(t, bune.map(() => 9)), null);
    }
    assert.ok(WEEKEND.titlu && WEEKEND.text && WEEKEND.pasi.length >= 3, `${n}: Cercetașul de weekend`);
  }
  assert.ok(total >= 100, `${total} fișe în total`);
});

test('desenele: fiecare fișă, fiecare cadru și fiecare variantă a celor mici are desen', async () => {
  const D = await import('../public/js/cercetas/desene.mjs');
  for (const t of toateTemele) {
    for (const f of t.fise) {
      assert.deepEqual(D.necunoscute(f.scena), [], `${t.nivel}/${f.titlu}: ${f.scena}`);
      assert.ok(D.pieseDesenate(f.scena) >= 1, `${t.nivel}/${f.titlu}: niciun personaj sau lucru desenat`);
      assert.match(D.desen(f.scena, 't'), /^<svg[\s\S]*<\/svg>$/);
    }
    if (t.icon) assert.ok(D.picto(t.icon), `${t.nivel}/${t.titlu}: iconul ${t.icon}`);
    if (C.eMic(t.nivel)) for (const q of t.quiz) for (const e of q.e) assert.ok(D.areDesenC(e) && D.picto(e), `${t.nivel}: varianta ${e} fără desen`);
  }
  for (const [id, c] of Object.entries(CLIPURI)) for (const k of c.cadre) assert.deepEqual(D.necunoscute(k.scena), [], `clipul ${id}: ${k.scena}`);
  for (const [id, t] of Object.entries(C.TEME)) assert.ok(D.picto(t.icon), `tema ${id}: iconul ${t.icon} nu are desen`);
  // ursul „departe” se desenează mic, nu lângă copii
  assert.match(D.desen('@munte 👩 🧒 departe:🐻', 'u'), /class="cs-departe"/);
});

test('clipurile: 15–40 de secunde, la fiecare nivel cel puțin unul, toate folosite', () => {
  const folosite = new Set(toateTemele.map((t) => t.clip));
  for (const [id, c] of Object.entries(CLIPURI)) {
    assert.ok(c.titlu && c.cadre.length >= 4, id);
    for (const mic of [false, true]) {
      const s = c.cadre.reduce((n, k) => n + C.durataCadru((mic && k.mic) || k.t), 0);
      assert.ok(s >= 15 && s <= 40, `clipul ${id}${mic ? ' (mic)' : ''}: ${s.toFixed(1)} s`);
    }
    assert.ok(folosite.has(id), `clipul ${id} nu e folosit de nicio temă`);
  }
  for (const n of C.ORDINE) {
    assert.ok(NIV[n].TEME.some((t) => CLIPURI[t.clip]), n);
    // clipurile celor mici au textul scurt pe fiecare cadru
    if (C.eMic(n)) for (const t of NIV[n].TEME) for (const k of CLIPURI[t.clip].cadre) assert.ok(k.mic, `${n}: clipul ${t.clip} fără text scurt`);
  }
});

test('siguranța: cuțitul, bricheta, chibriturile, focul, apa din pârâu și ciupercile doar cu un adult sau cu „nu”', () => {
  // regulile verifică ce trebuie
  assert.ok(C.verificaText('Aprinde focul cu bricheta.').length >= 2);
  assert.ok(C.verificaText('Bem apă din pârâu.').length);
  assert.ok(C.verificaText('Gustăm bobițele roșii.').length);
  assert.deepEqual(C.verificaText('Focul îl face doar un adult.'), []);
  assert.deepEqual(C.verificaText('Nu bem apă din pârâu.'), []);
  const texte = [];
  for (const t of toateTemele) {
    texte.push([`${t.nivel}/${t.tema}`, [t.titlu, ...t.fise.flatMap((f) => [f.titlu, f.text])].join('. ')]);
    // întrebarea împreună cu răspunsul bun; variantele greșite nu pot învăța nimic periculos fără „nu”
    for (const q of t.quiz) {
      texte.push([`${t.nivel}: ${q.q}`, `${q.q.replace(/[?…]/g, ',')} ${q.v[q.c]}`]);
      q.v.forEach((v, i) => { if (i !== q.c) for (const [re, ce] of C.DOAR_CU_ADULT) assert.ok(!re.test(v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')), `${t.nivel}: varianta greșită „${v}” are „${ce}”`); });
    }
  }
  for (const n of C.ORDINE) texte.push([`${n}: weekend`, [NIV[n].WEEKEND.titlu, NIV[n].WEEKEND.text, ...NIV[n].WEEKEND.pasi].join('. ')]);
  for (const [id, c] of Object.entries(CLIPURI)) for (const k of c.cadre) texte.push([`clipul ${id}`, `${k.t} ${k.mic || ''}`]);
  for (const [unde, text] of texte) assert.deepEqual(C.verificaText(text), [], unde);
  // nimic despre „cuțit/brichetă/chibrit” în niciun text (nici măcar cu adultul: nu sunt lucruri de învățat la vârsta asta)
  const tot = texte.map((x) => x[1]).join(' ').toLowerCase();
  for (const cuv of ['cuțit', 'brichet', 'chibrit', 'briceag', 'topor']) assert.ok(!tot.includes(cuv), cuv);
  // vipera: niciun „sfat” de supt sau de tăiat mușcătura
  assert.ok(!/sug|cresta|garou/.test(tot));
});

test('Kooli: propozițiile fixe și colecția de înregistrat', async () => {
  const T = await import('../public/js/cercetas/texte.mjs');
  const fixe = T.texteFixe();
  assert.ok(fixe.length >= 10 && fixe.every((t) => typeof t === 'string' && t.trim()));
  const tot = await T.texteDeInregistrat();
  assert.ok(tot.length > 500, `${tot.length} propoziții`);
  for (const t of toateTemele.slice(0, 3)) assert.ok(tot.includes(t.fise[0].text));
  assert.match(fs.readFileSync(path.join(__dirname, '..', 'scripts', 'voci-texte.mjs'), 'utf8'), /sectiune === 'cercetas'/);
  // vocea: doar înregistrată (fără vocea dispozitivului) și fără 🤖
  for (const f of fs.readdirSync(path.join(pub, 'js', 'cercetas'), { recursive: true }).filter((x) => /\.m?js$/.test(x))) {
    const s = citeste(`js/cercetas/${f}`);
    assert.ok(!/speechSynthesis|SpeechSynthesisUtterance/.test(s), f);
    assert.ok(!s.includes('🤖'), f);
  }
});

test('serverul: notarea, insignele, bănuții (o dată pe temă, plafon pe zi), cei mici fără bănuți, weekendul, abțibildurile', async () => {
  const { createApp, ensureSuperadmin } = require('../server/index');
  const Produse = require('../server/produse');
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
    Produse.seteaza('acasa_mici', true);
    assert.equal((await p('POST', '/inscriere', { name: 'Ana', email: 'cercetas@ex.ro', password: 'parola123', acord: true })).status, 201);
    const id = (await p('POST', '/copii', { first_name: 'Radu', grade: 2, gender: 'M' })).body.copil.id;
    let r = await p('GET', `/copii/${id}/cercetas`);
    assert.equal(r.status, 200);
    assert.deepEqual([r.body.nivel, r.body.niveluri, r.body.insigne, r.body.bani_tema], ['c2', ['cp', 'c1', 'c2'], [], 3]);
    const teme = NIV.c2.TEME;
    const bune = (t) => t.quiz.map((q) => q.c);
    const gata = (nivel, t, raspunsuri = bune(t)) => p('POST', `/copii/${id}/cercetas/gata`, { nivel, tema: C.idTema(t), raspunsuri });
    // răspunsuri de altă lungime sau în afara variantelor: 400; tema necunoscută: 404; nivel nepermis: 400
    assert.equal((await gata('c2', teme[0], [0])).status, 400);
    assert.equal((await gata('c2', teme[0], bune(teme[0]).map(() => 7))).status, 400);
    assert.equal((await p('POST', `/copii/${id}/cercetas/gata`, { nivel: 'c2', tema: 'nu-exista', raspunsuri: [0, 0, 0, 0] })).status, 404);
    assert.equal((await gata('c4', NIV.c4.TEME[0])).status, 400);
    assert.equal((await gata('g3', NIV.g3.TEME[0])).status, 400);
    // greșit: fără insignă și fără bănuți
    r = await gata('c2', teme[0], teme[0].quiz.map((q) => (q.c + 1) % q.v.length));
    assert.deepEqual([r.status, r.body.insigna, r.body.bani], [200, false, 0]);
    // bine: insigna, 3 bănuți și abțibildurile (primul pas + tema); a doua oară: nimic
    r = await gata('c2', teme[0]);
    assert.deepEqual([r.body.insigna, r.body.nou, r.body.bani, r.body.coins], [true, true, 3, 3]);
    assert.ok(r.body.abtibilduri_noi?.some((a) => a.cheie === 'cercetas-1'));
    assert.ok(r.body.abtibilduri_noi?.some((a) => a.cheie === `cercetas-${teme[0].tema}`));
    r = await gata('c2', teme[0]);
    assert.deepEqual([r.body.insigna, r.body.nou, r.body.bani, r.body.coins], [true, false, 0, 3]);
    // cele două teme „animale” din clasa a II-a (ursul și căpușele) sunt insigne separate
    const animale = teme.filter((t) => t.tema === 'animale');
    assert.equal(animale.length, 2);
    // cel mult 4 insigne plătite pe zi
    for (const t of teme.slice(1, 4)) assert.equal((await gata('c2', t)).body.bani, 3);
    r = await gata('c2', teme[4]);
    assert.deepEqual([r.body.insigna, r.body.nou, r.body.bani, r.body.coins], [true, true, 0, 12]);
    // nivelul de dinainte merge
    assert.equal((await gata('c1', NIV.c1.TEME[0])).status, 200);
    r = await p('GET', `/copii/${id}/cercetas`);
    assert.deepEqual([r.body.insigne.length, r.body.platite_azi, r.body.coins], [6, 4, 12]);
    // weekendul: doar semnul; nivelul trebuie să fie al copilului
    assert.equal((await p('POST', `/copii/${id}/cercetas/weekend`, { nivel: 'c4' })).status, 400);
    r = await p('POST', `/copii/${id}/cercetas/weekend`, { nivel: 'c2' });
    assert.deepEqual([r.status, r.body.nou], [200, true]);
    assert.ok(r.body.abtibilduri_noi?.some((a) => a.cheie === 'cercetas-weekend'));
    assert.deepEqual((await p('GET', `/copii/${id}/cercetas`)).body.weekend, ['c2']);
    // cei mici (3–6 ani): insigna fără bănuți, nivelurile grădiniței
    const mic = (await p('POST', '/copii', { first_name: 'Ilinca', gender: 'F', varsta: 4 })).body.copil.id;
    r = await p('GET', `/copii/${mic}/cercetas`);
    assert.deepEqual([r.body.mic, r.body.nivel, r.body.niveluri, r.body.bani_tema], [true, 'g4', ['g3', 'g4', 'g5'], 0]);
    const tm = NIV.g4.TEME[0];
    r = await p('POST', `/copii/${mic}/cercetas/gata`, { nivel: 'g4', tema: C.idTema(tm), raspunsuri: bune(tm) });
    assert.deepEqual([r.status, r.body.insigna, r.body.bani, r.body.coins], [200, true, 0, undefined]);
    assert.equal((await p('POST', `/copii/${mic}/cercetas/gata`, { nivel: 'c1', tema: C.idTema(NIV.c1.TEME[0]), raspunsuri: bune(NIV.c1.TEME[0]) })).status, 400);
  } finally {
    server.close();
  }
});

test('Cercetașul în produse: acasă, /mici (încărcat la nevoie), zona părintelui, școala (fără asistent)', () => {
  const familie = citeste('js/familie.js');
  assert.match(familie, /import\('\.\/cercetas\/acasa\.mjs'\)/);
  assert.match(familie, /import\('\.\/cercetas\/parinte\.mjs'\)/);
  const mici = citeste('js/mici/app.js');
  assert.match(mici, /\['cercetas', '🏕️', 'Cercetaș'\]/);
  assert.match(mici, /import\('\.\.\/cercetas\/mici\.mjs'\)/);
  assert.ok(!/from '\.\.\/cercetas\//.test(mici), '/mici încarcă Cercetașul doar când se deschide căsuța');
  assert.match(citeste('css/mici.css'), /\.c-cercetas \{/);
  const app = citeste('js/app.js');
  assert.match(app, /navLink\(`\$\{b\}\/cercetas`, '🏕️', 'Cercetaș'\)/);
  assert.match(app, /\['\/clasa\/:id\/cercetas', cercetasPagina\]/);
  for (const f of ['js/views/cercetas.js', 'js/cercetas/tabla.mjs']) assert.ok(!/asistent|🤖|\bAI\b/.test(citeste(f)), f);
});
