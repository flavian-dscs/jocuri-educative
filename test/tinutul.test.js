'use strict';
// 🏝️ Ținutul Meșterilor pe server: comutatorul, salvarea verificată, premiile date o singură dată, cufărul.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.TINUTUL;

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { run, one } = require('../server/db');
const T = require('../server/tinutul');
const M = require('../public/js/motor/lume.mjs');
const B = require('../public/js/motor/blocuri.mjs');
const H = require('../public/jocuri-mari/tinutul-mesterilor/harta.mjs');
const PLANURI = require('../public/jocuri-mari/tinutul-mesterilor/planuri.json');

test('Ținutul Meșterilor: comutator, salvare, premii, cufăr', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const familie = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json().catch(() => ({})) };
    };
  };
  process.env.ZI_AZI = '2027-02-10';
  try {
    const p = familie();
    await p('POST', '/inscriere', { email: 'tm@ex.ro', password: 'parola123', acord: true });
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 3, gender: 'F' })).body.copil;
    const url = `/copii/${ana.id}/tinutul`;

    // fără cont: 401
    assert.equal((await familie()('GET', url)).status, 401);
    // comutatorul oprit (implicit): totul 404, ca și cum jocul n-ar exista
    for (const [m, u, b] of [['GET', `${url}/deschis`], ['GET', url], ['PUT', url, { bucati: [] }], ['POST', `${url}/misiuni/podul`, {}], ['GET', `${url}/cufar`]]) {
      assert.equal((await p(m, u, b)).status, 404, `${m} ${u}`);
    }
    // familiile din școala demo îl au deschis oricum; celelalte, doar cu comutatorul
    assert.equal(T.deschis({ email: 'parinte.3@demo.skoolplay.ro' }), true);
    assert.equal(T.deschis({ email: 'tm@ex.ro' }), false);
    run("INSERT INTO setari (cheie, valoare) VALUES ('produs_tinutul', 'da')");
    assert.equal(T.deschis({ email: 'tm@ex.ro' }), true, 'comutatorul din platformă');
    run("DELETE FROM setari WHERE cheie = 'produs_tinutul'");
    process.env.TINUTUL = 'da';

    assert.deepEqual((await p('GET', `${url}/deschis`)).body, { deschis: true });
    let d = (await p('GET', url)).body;
    assert.equal(d.joc, 'tinutul-mesterilor');
    assert.deepEqual(d.bucati, []);
    assert.deepEqual(d.gata, []);
    assert.equal(d.chei, 0);
    assert.equal(d.stare.intro, false);
    const bani0 = d.bani;

    // copilul altei familii: 404
    const alt = familie();
    await alt('POST', '/inscriere', { email: 'alt@ex.ro', password: 'parola123', acord: true });
    assert.equal((await alt('GET', url)).status, 404);

    // ---------- salvarea: doar bucățile schimbate, verificate cub cu cub
    const baza = H.genereaza();
    const L = baza.copie();
    const bucata = (Lx, cx, cy, cz) => ({ cx, cy, cz, rle: M.laBase64(M.rleCod(Lx.bucata(cx, cy, cz, true))) });
    // becul farului nu se ia
    const Lb = baza.copie();
    Lb.set(...H.FAR.bec, 0);
    const [bx, by, bz] = H.FAR.bec.map((v) => v >> 4);
    assert.equal((await p('PUT', url, { bucati: [bucata(Lb, bx, by, bz)] })).status, 400, 'becul e protejat');
    // un bec pus de copil nu (nu se pune din inventar)
    const Lc = baza.copie();
    Lc.set(20, 10, 40, B.ID.bec);
    assert.equal((await p('PUT', url, { bucati: [bucata(Lc, 1, 0, 2)] })).status, 400);
    // iarba insulei nu se sapă
    const Ld = baza.copie();
    Ld.set(20, H.SOL, 40, 0);
    assert.equal((await p('PUT', url, { bucati: [bucata(Ld, 1, 0, 2)] })).status, 400);
    // date stricate și bucăți în afara lumii
    assert.equal((await p('PUT', url, { bucati: [{ cx: 1, cy: 0, cz: 2, rle: 'nu-e-rle' }] })).status, 400);
    assert.equal((await p('PUT', url, { bucati: [{ cx: 9, cy: 0, cz: 2, rle: null }] })).status, 400);
    // limitele: prea multe bucăți, prea mare
    assert.equal((await p('PUT', url, { bucati: Array.from({ length: T.MAX_BUCATI + 1 }, () => ({ cx: 0, cy: 0, cz: 0, rle: null })) })).status, 413);
    assert.equal((await p('PUT', url, { bucati: [{ cx: 0, cy: 0, cz: 0, rle: 'A'.repeat(T.MAX_RLE + 10) }] })).status, 413);
    assert.equal((await p('PUT', url, { stare: { gunoi: 'x'.repeat(9000) } })).status, 413);

    // podul pus pe fantomă + starea (a măsurat pârâul)
    const pod = PLANURI.pod;
    for (const [dx, dy, dz, k] of pod.exemplu) L.set(pod.zona.x + dx, pod.zona.y + dy, pod.zona.z + dz, B.ID[k]);
    const schimbate = L.exporta(baza);
    assert.ok(schimbate.length >= 1 && schimbate.length <= 2);
    // fără „a măsurat”: premiul nu vine, chiar dacă podul e pus
    let r = await p('PUT', url, { bucati: schimbate, stare: { misiuni: { misiune: 'podul', pas: 7, aflate: [] }, inventar: { scanduri: 2, inventat: 5 }, poz: { x: 999, y: 10, z: 30, yaw: 1 }, intro: true } });
    assert.equal(r.status, 200);
    assert.equal(r.body.versiune, 1);
    assert.equal((await p('POST', `${url}/misiuni/podul`, {})).status, 409);
    // misiuni de mai târziu și misiuni care nu există
    assert.equal((await p('POST', `${url}/misiuni/farul`, {})).status, 409);
    assert.equal((await p('POST', `${url}/misiuni/nu-exista`, {})).status, 404);
    d = (await p('GET', url)).body;
    assert.equal(d.lume.versiune, 1);
    assert.equal(d.bucati.length, schimbate.length, 'lumea se reia de pe server');
    assert.deepEqual(d.stare.inventar, { scanduri: 2 }, 'obiectele inventate se aruncă');
    assert.equal(d.stare.poz.x, 63.5, 'locul copilului rămâne în lume');
    assert.equal(d.stare.intro, true);
    const L2 = baza.copie();
    L2.importa(d.bucati);
    assert.equal(L2.get(pod.zona.x, pod.zona.y, pod.zona.z), B.ID.scanduri);

    // „gata” nu se poate trimite de pe telefon
    await p('PUT', url, { stare: { misiuni: { misiune: 'podul', pas: 7, aflate: ['masurare-lungime'], gata: ['podul', 'moara', 'gradina'] } } });
    d = (await p('GET', url)).body;
    assert.deepEqual(d.gata, []);
    assert.deepEqual(d.stare.misiuni.gata, []);

    // ---------- premiul: o singură dată, cu plafonul zilei
    const lume = one('SELECT id FROM motor_lumi WHERE student_id = ?', ana.id);
    run('UPDATE motor_lumi_stare SET bani_zi = ?, bani_azi = ? WHERE lume_id = ?', '2027-02-10', T.BANI_PE_ZI - 2, lume.id);
    r = await p('POST', `${url}/misiuni/podul`, {});
    assert.equal(r.status, 200);
    assert.equal(r.body.banuti, 2, 'plafonul de azi: doar 2 din 3');
    assert.equal(r.body.plafon, true);
    assert.equal(r.body.chei_noi, 1, 'cheia vine oricum');
    assert.equal(r.body.chei, 1);
    assert.deepEqual(r.body.gata, ['podul']);
    assert.equal(r.body.bani, bani0 + 2);
    r = await p('POST', `${url}/misiuni/podul`, {});
    assert.equal(r.body.deja, true, 'a doua oară: nimic');
    assert.equal(r.body.banuti, 0);
    assert.equal(r.body.chei, 1);
    assert.equal(one('SELECT coins FROM students WHERE id = ?', ana.id).coins, bani0 + 2);
    // a doua zi, plafonul o ia de la capăt
    process.env.ZI_AZI = '2027-02-11';
    // moara: experimentul lipsește → 409; construcția lipsește → 409
    assert.equal((await p('POST', `${url}/misiuni/moara`, {})).status, 409);
    await p('PUT', url, { stare: { misiuni: { misiune: 'moara', pas: 7, aflate: ['masurare-lungime', 'energia-apei'] } } });
    r = await p('POST', `${url}/misiuni/moara`, {});
    assert.equal(r.status, 409);
    assert.match(r.body.error, /roată/);
    const m = PLANURI.moara;
    for (const [dx, dy, dz, k] of m.exemplu) L.set(m.zona.x + dx, m.zona.y + dy, m.zona.z + dz, B.ID[k]);
    r = await p('PUT', url, { bucati: L.exporta(baza) });
    assert.equal(r.status, 200);
    r = await p('POST', `${url}/misiuni/moara`, {});
    assert.equal(r.status, 200);
    assert.equal(r.body.banuti, 4);
    assert.equal(r.body.chei, 2);

    // ---------- cufărul cu ghicitori: o întrebare pe zi, răspunsul nu pleacă la copil
    const q = (await p('GET', `${url}/cufar`)).body;
    assert.ok(q.set && q.intrebare.prompt && q.intrebare.choices.length >= 2);
    assert.equal(q.intrebare.corect, undefined);
    assert.equal(q.corect, undefined);
    const corect = T._ghicitori.get(q.set).q.corect;
    const bani1 = one('SELECT coins FROM students WHERE id = ?', ana.id).coins;
    r = (await p('POST', `${url}/cufar`, { set: q.set, ales: corect })).body;
    assert.equal(r.corect, true);
    assert.equal(r.banut, 1);
    assert.equal(r.bani, bani1 + 1);
    assert.equal((await p('GET', `${url}/cufar`)).status, 429, 'mâine, altă ghicitoare');
    assert.equal((await p('POST', `${url}/cufar`, { set: q.set, ales: corect })).status, 404, 'același bilet nu merge de două ori');
    d = (await p('GET', url)).body;
    assert.equal(d.cufar, false);
    assert.equal(d.bani_azi, 5, '4 de la moară + 1 de la cufăr');

    // comutatorul oprit din nou: jocul dispare, lumea rămâne pentru când se redeschide
    process.env.TINUTUL = 'nu';
    assert.equal((await p('GET', url)).status, 404);
    process.env.TINUTUL = 'da';
    assert.deepEqual((await p('GET', url)).body.gata, ['podul', 'moara']);
  } finally {
    delete process.env.TINUTUL;
    delete process.env.ZI_AZI;
    server.close();
  }
});
