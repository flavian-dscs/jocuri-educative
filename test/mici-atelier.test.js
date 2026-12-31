'use strict';
// 🧱 Atelierul de construit (Acasă 3–6 ani): public/js/mici/atelier.js, fizica și modelele în atelier-date.mjs.
// - fizica blândă e deterministă și stabilă: turnurile stau, piesele de pe margine se răstoarnă, nimic nu intră în nimic,
//   nimic nu se strică (numărul pieselor rămâne), totul se liniștește;
// - „Fă ca mine”: fiecare model stă singur, verificarea iartă abaterile mici și mutarea întregii construcții;
// - construcțiile se păstrează pe copil, doar în familia lui, cele mai noi 30;
// - Kooli spune doar propoziții înregistrate; nimic de vânzare sau de strâns; manualul de acasă descrie atelierul.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.ACASA_MICI;
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');

const PUBLIC = path.join(__dirname, '..', 'public');
const citeste = (f) => fs.readFileSync(path.join(PUBLIC, f), 'utf8');
const A = () => import('../public/js/mici/atelier-date.mjs');
const fara = (o) => JSON.stringify(o.piese.map((p) => [p.fel, p.r, p.x, p.y, p.st]));
const suprapuse = (l) => {
  const rez = [];
  for (const a of l.piese) for (const b of l.piese) {
    if (a.id >= b.id) continue;
    const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
    const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
    if (ox > 0.05 && oy > 0.05) rez.push(`${a.fel}#${a.id} și ${b.fel}#${b.id}`);
  }
  return rez;
};

test('fizica: turnul stă, piesa de pe margine se răstoarnă moale, cea de pe vârf alunecă; totul se liniștește', async () => {
  const D = await A();
  // un turn de 6 cuburi, lăsate de sus unul câte unul: stau exact unul peste altul
  let l = D.lumeNoua(10);
  for (let i = 0; i < 6; i++) {
    D.lasa(l, D.piesaNoua(l, 'cub'), 3, 9 + i);
    assert.ok(D.asaza(l) < 300, 'se așază repede');
  }
  assert.deepEqual(l.piese.map((p) => [p.x, p.y]), [0, 1, 2, 3, 4, 5].map((y) => [3, y]));
  const inainte = fara(l);
  for (let i = 0; i < 300; i++) assert.equal(D.pas(l), false, 'nimic nu se mai mișcă');
  assert.equal(fara(l), inainte);

  // un cub pus cu trei sferturi peste margine: se răstoarnă și ajunge pe pământ, lângă
  l = D.lumeNoua(10);
  D.lasa(l, D.piesaNoua(l, 'cub'), 3, 4);
  D.asaza(l);
  const sus = D.piesaNoua(l, 'cub');
  D.lasa(l, sus, 3.75, 4, 0.25);
  let vazutRasturnat = false;
  for (let i = 0; i < 600 && !(D.linistita(l) && i > 5); i++) { D.pas(l); if (sus.st === 'rastoarna') vazutRasturnat = true; }
  assert.ok(vazutRasturnat, 'se înclină peste muchie (nu sare)');
  assert.deepEqual([sus.x, sus.y, sus.st], [4, 0, 'sta']);
  // jumătate peste margine: stă (centrul e chiar pe muchie)
  l = D.lumeNoua(10);
  D.lasa(l, D.piesaNoua(l, 'cub'), 3, 4);
  D.asaza(l);
  D.lasa(l, D.piesaNoua(l, 'cub'), 3.5, 4);
  D.asaza(l);
  assert.deepEqual(l.piese.map((p) => [p.x, p.y]), [[3, 0], [3.5, 1]]);
  // dreptunghiul în picioare, prea pe margine: cade și rămâne culcat
  l = D.lumeNoua(10);
  D.lasa(l, D.piesaNoua(l, 'cub'), 3, 4);
  D.asaza(l);
  const st = D.piesaNoua(l, 'dreptunghi', { r: 1 });
  assert.deepEqual([st.w, st.h], [1, 2]);
  D.lasa(l, st, 3.75, 5, 0.25);
  D.asaza(l);
  assert.deepEqual([st.r, st.w, st.h, st.y, st.st], [0, 2, 1, 0, 'sta'], 'culcat pe pământ');
  // un cub pe vârful acoperișului alunecă jos; o roată pe pământ și un vagon pe două roți stau
  l = D.lumeNoua(10);
  D.lasa(l, D.piesaNoua(l, 'acoperis'), 3, 4);
  D.asaza(l);
  const c = D.piesaNoua(l, 'cub');
  D.lasa(l, c, 3.5, 4);
  D.asaza(l);
  assert.equal(c.y, 0, 'de pe vârf alunecă pe pământ');
  l = D.lumeNoua(10);
  D.lasa(l, D.piesaNoua(l, 'roata'), 1, 3);
  D.lasa(l, D.piesaNoua(l, 'roata'), 2, 3);
  D.asaza(l);
  const v = D.piesaNoua(l, 'dreptunghi');
  D.lasa(l, v, 1, 4);
  D.asaza(l);
  assert.deepEqual([v.x, v.y, v.st], [1, 1, 'sta'], 'vagonul stă pe roți');
  // nimic sub pământ și nimic în afara scenei
  assert.ok(l.piese.every((p) => p.y >= 0 && p.x >= 0 && p.x + p.w <= l.W));
});

test('fizica e deterministă și nu strică nimic: 200 de construcții la întâmplare (cu sămânță), fără suprapuneri', async () => {
  const D = await A();
  const joc = (seed) => {
    let s = seed;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const l = D.lumeNoua(9);
    let maxPasi = 0;
    for (let k = 0; k < 14; k++) {
      const p = D.piesaNoua(l, D.FELURI[Math.floor(rnd() * D.FELURI.length)], { r: Math.floor(rnd() * 2), c: Math.floor(rnd() * 8) });
      D.lasa(l, p, rnd() * 8, 6 + rnd() * 4, 0.25);
      maxPasi = Math.max(maxPasi, D.asaza(l, 3000));
      if (rnd() < 0.25) {
        D.intoarce(l, l.piese[Math.floor(rnd() * l.piese.length)]);
        maxPasi = Math.max(maxPasi, D.asaza(l, 3000));
      }
    }
    return { l, maxPasi };
  };
  for (let seed = 1; seed <= 200; seed++) {
    const { l, maxPasi } = joc(seed);
    assert.ok(maxPasi < 3000, `seed ${seed}: s-a liniștit`);
    assert.ok(D.linistita(l), `seed ${seed}`);
    assert.equal(l.piese.length, 14, 'nimic nu dispare, nimic nu se sparge');
    assert.deepEqual(suprapuse(l), [], `seed ${seed}: piese una în alta`);
    assert.ok(l.piese.every((p) => p.y >= 0 && p.x >= -1e-9 && p.x + p.w <= l.W + 1e-9), `seed ${seed}: în scenă`);
  }
  // aceeași sămânță dă exact aceeași construcție
  for (const seed of [3, 77, 150]) assert.equal(fara(joc(seed).l), fara(joc(seed).l));
});

test('„Fă ca mine”: fiecare model stă singur; vârsta alege modelele; verificarea iartă abaterile mici', async () => {
  const D = await A();
  const ids = new Set();
  for (const m of D.MODELE) {
    assert.ok(!ids.has(m.id), m.id);
    ids.add(m.id);
    // construit cu fizica, piesă cu piesă, în ordinea modelului: ajunge exact modelul
    const l = D.lumeNoua(12);
    const t = D.tinte(m, 2);
    for (const q of t) {
      D.lasa(l, D.piesaNoua(l, q.fel, { r: q.r, c: q.c }), q.x, q.y + 3, 0.25);
      D.asaza(l);
    }
    assert.ok(D.linistita(l), m.id);
    assert.deepEqual(l.piese.map((p) => [p.x, p.y, p.r]), t.map((q) => [q.x, q.y, q.r]), `${m.id}: stă exact cum e desenat`);
    for (const v of [3, 4, 5, 6]) assert.equal(D.verificaModel(l.piese, t, D.setariAtelier(v).toleranta).gata, true, `${m.id} la ${v} ani`);
    // toată construcția mutată cu 2,5 unități: tot bine
    const mutate = l.piese.map((p) => ({ ...p, x: p.x + 2.5 }));
    assert.equal(D.verificaModel(mutate, t, 0.4).gata, true, `${m.id} mutat`);
    // o piesă cu 0,3 mai încolo: tot bine; cu o unitate: nu
    const una = l.piese.map((p, i) => (i === l.piese.length - 1 ? { ...p, x: p.x + 0.3 } : p));
    assert.equal(D.verificaModel(una, t, 0.4).gata, true);
    const departe = l.piese.map((p, i) => (i === l.piese.length - 1 ? { ...p, y: p.y + 1.2 } : p));
    assert.equal(D.verificaModel(departe, t, 0.6).gata, false, `${m.id}: o piesă mult prea sus`);
    // o piesă lipsă: nu e gata (dar se știe câte sunt la locul lor)
    const lipsa = D.verificaModel(l.piese.slice(0, -1), t, 0.5);
    assert.deepEqual(lipsa, { gata: false, potrivite: t.length - 1 });
    // culoarea nu contează
    assert.equal(D.verificaModel(l.piese.map((p) => ({ ...p, c: (p.c + 3) % 8 })), t, 0.4).gata, true);
    assert.ok(m.nume && m.emoji && m.latime <= 7, m.id);
  }
  // poziția contează la piesele care se întorc: podul cu stâlpii culcați nu e podul
  const pod = D.MODELE.find((m) => m.id === 'pod');
  const culcati = D.tinte(pod).map((p, i) => (i < 2 ? { ...p, r: 0, w: 2, h: 1 } : p));
  assert.equal(D.verificaModel(culcati, D.tinte(pod), 0.6).gata, false);
  // vârsta: 3–4 piese la 3 ani, până la 9–10 la 6 ani; la 3–4 ani piesele vin întoarse
  const n = (v) => D.modeleVarsta(v).map((m) => m.piese.length);
  assert.ok(n(3).length >= 3 && n(3).every((k) => k >= 3 && k <= 4), `3 ani: ${n(3)}`);
  assert.ok(n(6).length >= 4 && n(6).every((k) => k >= 5 && k <= 10) && Math.max(...n(6)) >= 8, `6 ani: ${n(6)}`);
  for (const v of [4, 5]) assert.ok(n(v).length >= 4, `${v} ani`);
  assert.deepEqual([3, 4, 5, 6].map((v) => D.setariAtelier(v).intoarse), [true, true, false, false]);
  assert.ok(D.setariAtelier(3).toleranta > D.setariAtelier(6).toleranta && D.setariAtelier(3).magnet > D.setariAtelier(6).magnet);
  assert.deepEqual(D.setariAtelier(99), D.setariAtelier(5));
});

test('construcția ca date: curățată înainte de păstrare, deschisă din nou la fel', async () => {
  const D = await A();
  const l = D.lumeNoua(10);
  for (const [f, x] of [['cub', 1], ['cub', 1], ['roata', 4], ['acoperis', 0.5]]) {
    D.lasa(l, D.piesaNoua(l, f, { c: 2 }), x, 6);
    D.asaza(l);
  }
  const d = D.instantaneu(l);
  assert.deepEqual(D.curataConstructie(JSON.parse(JSON.stringify(d))), d);
  const din = D.dinInstantaneu(d);
  assert.deepEqual(din.piese.map((p) => [p.fel, p.x, p.y, p.c]), l.piese.map((p) => [p.fel, p.x, p.y, p.c]));
  assert.equal(D.asaza(din), 0, 'stă exact cum a fost păstrată');
  for (const rau of [null, 'x', {}, { W: 10, piese: [] }, { W: 2, piese: d.piese }, { W: 10, piese: [{ f: 'bomba', x: 1, y: 0, c: 0, r: 0 }] },
    { W: 10, piese: [{ f: 'cub', x: -1, y: 0, c: 0, r: 0 }] }, { W: 10, piese: [{ f: 'cub', x: 1, y: 0, c: 9, r: 0 }] },
    { W: 10, piese: [{ f: 'cub', x: 'a', y: 0, c: 0, r: 0 }] }, { W: 10, piese: Array.from({ length: 61 }, () => d.piese[0]) }]) {
    assert.equal(D.curataConstructie(rau), null, JSON.stringify(rau)?.slice(0, 80));
  }
  // câmpurile în plus nu trec mai departe
  assert.deepEqual(Object.keys(D.curataConstructie({ ...d, rau: 1, piese: d.piese.map((p) => ({ ...p, script: 'x' })) }).piese[0]).sort(), ['c', 'f', 'r', 'x', 'y']);
});

test('construcțiile se păstrează pe copil, doar în familia lui; cele mai noi 30; închis cât ACASA_MICI e oprit', async () => {
  const { createApp } = require('../server/index');
  const Produse = require('../server/produse');
  const D = await A();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.7.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const text = await res.text();
      let json = null;
      try { json = JSON.parse(text); } catch {}
      return { status: res.status, body: json, text };
    };
  };
  try {
    Produse.seteaza('acasa_mici', true);
    const a = sesiune();
    const b = sesiune();
    assert.equal((await a('POST', '/inscriere', { name: 'Ana', email: 'ana-atelier@ex.ro', password: 'parola123', acord: true })).status, 201);
    assert.equal((await b('POST', '/inscriere', { name: 'Bogdan', email: 'bogdan-atelier@ex.ro', password: 'parola123', acord: true })).status, 201);
    const mic = (await a('POST', '/copii', { first_name: 'Ilinca', gender: 'F', varsta: 4 })).body.copil;
    const mare = (await a('POST', '/copii', { first_name: 'Radu', gender: 'M', grade: 2 })).body.copil;
    const u = `/copii/${mic.id}/mici/constructii`;
    const l = D.lumeNoua(10);
    D.lasa(l, D.piesaNoua(l, 'cub'), 2, 3);
    D.asaza(l);
    const date = D.instantaneu(l);
    let r = await a('POST', u, { date });
    assert.equal(r.status, 201, r.text);
    const id = r.body.id;
    r = await a('GET', u);
    assert.deepEqual(r.body.constructii.map((k) => [k.id, k.date]), [[id, date]]);
    // altă familie nu vede și nu șterge
    assert.equal((await b('GET', u)).status, 404);
    assert.equal((await b('POST', u, { date })).status, 404);
    assert.equal((await b('DELETE', `${u}/${id}`)).status, 404);
    // date stricate; un școlar nu are atelierul celor mici
    assert.equal((await a('POST', u, { date: { W: 10, piese: [{ f: 'x' }] } })).status, 400);
    assert.equal((await a('POST', u, {})).status, 400);
    assert.equal((await a('POST', `/copii/${mare.id}/mici/constructii`, { date })).status, 400);
    // cele mai noi 30: cea mai veche iese singură
    for (let i = 0; i < D.MAX_SALVATE; i++) assert.equal((await a('POST', u, { date: { ...date, piese: [{ ...date.piese[0], c: i % 8 }] } })).status, 201);
    r = await a('GET', u);
    assert.equal(r.body.constructii.length, D.MAX_SALVATE);
    assert.ok(!r.body.constructii.some((k) => k.id === id), 'prima a ieșit');
    assert.ok(r.body.constructii[0].id > r.body.constructii[1].id, 'cele noi întâi');
    const ultima = r.body.constructii[0].id;
    assert.equal((await a('DELETE', `${u}/${ultima}`)).status, 200);
    assert.equal((await a('DELETE', `${u}/${ultima}`)).status, 404);
    assert.equal((await a('GET', u)).body.constructii.length, D.MAX_SALVATE - 1);
    // cu varianta celor mici oprită: nimic
    Produse.seteaza('acasa_mici', false);
    assert.equal((await a('GET', u)).status, 403);
    assert.equal((await a('POST', u, { date })).status, 403);
  } finally {
    server.close();
  }
});

test('🧊 construcția 3D și 🐾 casa: curățate, recunoscute; animalul stă sub acoperiș sau în fața casei', async () => {
  const D = await A();
  const casa3d = { v: 3, piese: [{ x: 0, y: 0, z: 0, l: 2, w: 4, c: 'rosu' }, { x: 4, y: 0, z: 0, l: 2, w: 4, c: 'rosu' }, { x: 0, y: 0, z: 1, l: 2, w: 4, c: 'galben' }] };
  assert.deepEqual(D.curataConstructie(JSON.parse(JSON.stringify({ ...casa3d, rau: 1 }))), casa3d);
  assert.deepEqual(D.curataConstructie({ ...casa3d, animal: 'iepurele' }).animal, 'iepurele');
  assert.equal(D.curataConstructie({ ...casa3d, animal: '<script>' }).animal, undefined, 'un id ciudat nu trece');
  for (const rau of [{ v: 3, piese: [] }, { v: 3, piese: [{ x: 0, y: 0, z: 0, l: 2, w: 2, c: 'auriu' }] },
    { v: 3, piese: [{ x: 9, y: 0, z: 0, l: 2, w: 2, c: 'rosu' }] }, { v: 3, piese: [{ x: 0.5, y: 0, z: 0, l: 2, w: 2, c: 'rosu' }] },
    { v: 3, piese: [{ x: 0, y: 0, z: 0, l: 2, w: 2, c: 'rosu' }, { x: 1, y: 1, z: 0, l: 2, w: 2, c: 'rosu' }] },
    { v: 3, piese: Array.from({ length: D.MAX_PIESE_3D + 1 }, (_, i) => ({ x: 0, y: 0, z: i, l: 2, w: 2, c: 'rosu' })) }]) {
    assert.equal(D.curataConstructie(rau), null, JSON.stringify(rau).slice(0, 90));
  }
  assert.ok(D.eCasa(casa3d));
  assert.deepEqual(D.locCasa(casa3d), { x: 3, y: 4, z: 0 });
  assert.ok(!D.eCasa({ v: 3, piese: casa3d.piese.map((p) => ({ ...p, z: 0, y: p.z * 5 })) }), 'fără pereți pe două rânduri nu e casă');
  // 2D: casa din „Fă ca mine” e o casă; un turn de cuburi nu; acoperișul pe pământ nu
  const casa = D.MODELE.find((m) => m.id === 'casa');
  const l = D.lumeNoua(10);
  for (const t of D.tinte(casa, 2)) D.piesaNoua(l, t.fel, { x: t.x, y: t.y, r: t.r });
  const d = D.instantaneu(l);
  assert.ok(D.eCasa(d), JSON.stringify(d));
  assert.equal(D.locCasa(d).y, 0);
  assert.ok(D.locCasa(d).x > 2 && D.locCasa(d).x < 4, 'animalul stă sub acoperiș');
  assert.ok(!D.eCasa({ ...d, piese: d.piese.map((p) => ({ ...p, y: 0 })) }));
  assert.ok(!D.eCasa({ ...d, piese: d.piese.filter((p) => p.f !== 'acoperis') }));
  // cine poate locui: animalele, păsările și gâzele din album, nu iazul sau barca
  const P = require('../server/date/poienita');
  const pot = P.ELEMENTE.filter(D.poateLocui).map((e) => e.id);
  for (const id of ['iepurele', 'ursul', 'rata', 'buburuza']) assert.ok(pot.includes(id), id);
  for (const id of ['iaz', 'barca', 'cuibul', 'pestele', 'margareta']) assert.ok(!pot.includes(id), id);
});

test('🐾 animalul din album se mută în casa păstrată: doar o casă, doar un animal din albumul copilului', async () => {
  const { createApp } = require('../server/index');
  const Produse = require('../server/produse');
  const { run } = require('../server/db');
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const a = async (method, url, body) => {
    const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.8.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    const text = await res.text();
    let json = null;
    try { json = JSON.parse(text); } catch {}
    return { status: res.status, body: json, text };
  };
  try {
    Produse.seteaza('acasa_mici', true);
    assert.equal((await a('POST', '/inscriere', { name: 'Ana', email: 'ana-casa@ex.ro', password: 'parola123', acord: true })).status, 201);
    const mic = (await a('POST', '/copii', { first_name: 'Ilinca', gender: 'F', varsta: 5 })).body.copil;
    const u = `/copii/${mic.id}/mici/constructii`;
    const casa = { v: 3, piese: [{ x: 0, y: 0, z: 0, l: 2, w: 4, c: 'rosu' }, { x: 4, y: 0, z: 0, l: 2, w: 4, c: 'rosu' }, { x: 0, y: 0, z: 1, l: 2, w: 4, c: 'galben' }] };
    const turn = { v: 3, piese: [{ x: 0, y: 0, z: 0, l: 2, w: 2, c: 'verde' }] };
    let r = await a('GET', u);
    assert.deepEqual(r.body.locatari, [], 'albumul e gol: niciun animal de mutat');
    const idCasa = (await a('POST', u, { date: { ...casa, animal: 'iepurele' } })).body.id;
    const idTurn = (await a('POST', u, { date: turn })).body.id;
    r = await a('GET', u);
    assert.equal(r.body.constructii.find((k) => k.id === idCasa).date.animal, undefined, 'un animal care nu e în album nu se mută');
    assert.equal((await a('PUT', `${u}/${idCasa}/locatar`, { animal: 'iepurele' })).status, 400);
    // iepurele și ursul apar în album (🌼 poienița); iazul nu poate locui într-o casă
    for (const e of ['iepurele', 'ursul', 'iaz']) run('INSERT INTO mici_poienita (student_id, element, x, y, zi) VALUES (?, ?, 50, 70, ?)', mic.id, e, '2026-12-30');
    r = await a('GET', u);
    assert.deepEqual(r.body.locatari.map((x) => x.id).sort(), ['iepurele', 'ursul']);
    assert.equal(r.body.locatari.find((x) => x.id === 'ursul').emoji, '🐻');
    r = await a('PUT', `${u}/${idCasa}/locatar`, { animal: 'ursul' });
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.locatar.emoji, '🐻');
    r = await a('GET', u);
    const k = r.body.constructii.find((x) => x.id === idCasa);
    assert.equal(k.date.animal, 'ursul');
    assert.equal(k.locatar.emoji, '🐻', 'galeria arată cine locuiește în casă');
    assert.equal((await a('PUT', `${u}/${idCasa}/locatar`, { animal: 'iaz' })).status, 400, 'iazul nu se mută în casă');
    assert.equal((await a('PUT', `${u}/${idTurn}/locatar`, { animal: 'ursul' })).status, 400, 'un turn nu e casă');
    assert.equal((await a('PUT', `${u}/999999/locatar`, { animal: 'ursul' })).status, 404);
    // o casă nouă cu animalul din album îl păstrează; animalul iese din casă
    const id2 = (await a('POST', u, { date: { ...casa, animal: 'iepurele' } })).body.id;
    assert.equal((await a('GET', u)).body.constructii.find((x) => x.id === id2).locatar.id, 'iepurele');
    assert.equal((await a('PUT', `${u}/${idCasa}/locatar`, { animal: null })).body.locatar, null);
    assert.equal((await a('GET', u)).body.constructii.find((x) => x.id === idCasa).date.animal, undefined);
  } finally {
    server.close();
  }
});

test('Kooli spune doar propoziții înregistrate; nimic de vânzare sau de strâns; diacritice cu virgulă', async () => {
  const D = await A();
  const { cale } = await import('../public/js/voce-inregistrata.mjs');
  const lipsa = [];
  for (const t of new Set(D.texteAtelier())) if (!fs.existsSync(path.join(PUBLIC, await cale('ro', t)))) lipsa.push(t);
  assert.deepEqual(lipsa, [], 'propoziții fără voce înregistrată');
  const cod = citeste('js/mici/atelier.js');
  const date = citeste('js/mici/atelier-date.mjs');
  assert.deepEqual([...cod.matchAll(/spune\(\s*['`]([^'`]+)/g)].map((m) => m[1]), [], 'spune(…) doar cu texte din atelier-date.mjs');
  for (const m of cod.matchAll(/\bSA\.(\w+)/g)) assert.ok(D.SPUNE_ATELIER[m[1]], `SPUNE_ATELIER.${m[1]} lipsește`);
  assert.ok(!/ton\('hmm'\)/.test(cod), 'fără tonul de greșeală');
  for (const s of [cod, date]) {
    const farăComentarii = s.replace(/^\s*\/\/.*$/gm, '');
    assert.ok(!/premium|abonament|bănuți|banuti|coins|monede|\/bani|clasament|serie de zile|cronometru/i.test(farăComentarii), 'nimic de vânzare, de strâns sau de grăbit');
    assert.ok(!/[şţŞŢ]/.test(s), 'ș și ț cu virgulă');
  }
  assert.ok(!/getContext\(\s*'(webgl|experimental)|three(\.module)?\.js/i.test(cod) && /getContext\('2d'\)/.test(cod), 'canvas 2D, fără WebGL');
  for (const m of cod.matchAll(/from '([^']+)'/g)) assert.ok(/^\.\.\/ui\.js$|^\.\/[\w-]+\.m?js$/.test(m[1]), `importă doar ce e al celor mici: ${m[1]}`);
});

test('căsuța 🧱 Construim e în meniul celor mici, se încarcă separat, iar manualul de acasă o descrie', () => {
  const app = citeste('js/mici/app.js');
  assert.match(app, /\['atelier', '🧱', 'Construim'\]/);
  assert.match(app, /import\('\.\/atelier\.js'\)/);
  assert.ok(!/from '\.\/atelier/.test(app), 'nu e în prima încărcare');
  assert.match(citeste('css/mici.css'), /\.c-atelier \{/);
  const manual = require('../server/manual').articole('familie');
  const a = manual.find((x) => x.id === 'familie-mici-atelier');
  assert.ok(a && /\?$/.test(a.titlu));
  const tot = [...a.pasi, ...a.note].join('\n');
  for (const t of ['Construiesc liber', 'Fă ca mine', 'Construcțiile mele', 'Păstrez construcția', 'Șterg tot', 'Alt model', 'Construiesc în 3D', 'Cine locuiește aici?']) {
    assert.ok(tot.includes(t), `manualul: ${t}`);
    assert.ok(citeste('js/mici/atelier.js').includes(`'${t}'`), `atelierul: ${t}`);
  }
  assert.match(fs.readFileSync(path.join(__dirname, '..', 'docs', 'manual-aplicatie.md'), 'utf8'), /familie-mici-atelier/);
});
