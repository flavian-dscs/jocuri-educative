'use strict';
// 📷 Albumul grupei (grădinița și after-school-ul): doar cu acordul „Fotografii în albumul grupei”, copiii fără acord nu pot fi
// bifați, familiile fără acord nu văd albumul, fotografia se ascunde când o familie își retrage acordul, EXIF-ul se scoate,
// cine încarcă și cine șterge, descărcarea, ștergerea după 365 de zile (și a fișierelor rămase fără rând).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
process.env.ALBUM_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'album-test-'));
delete process.env.AFTER_SCHOOL;
delete process.env.GRADINITA;
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server/index');
const { one, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const G = require('../server/gradinita');
const AL = require('../server/gradinita-album');
const Produse = require('../server/produse');

let server;
let root;
const sesiune = () => {
  let cookie = '';
  return async (method, url, body) => {
    const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.9.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    const buf = Buffer.from(await res.arrayBuffer());
    let json = null;
    try { json = JSON.parse(buf.toString('utf8')); } catch {}
    return { status: res.status, body: json, buf, headers: res.headers };
  };
};
const intra = async (email, org, rol) => {
  const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", email, email, hashPassword('parola123')).lastInsertRowid);
  run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', org, id, rol);
  const s = sesiune();
  assert.equal((await s('POST', '/api/auth/login', { email, password: 'parola123' })).status, 200);
  s.id = id;
  return s;
};
const familie = sesiune();
let nr = 0;
const copil = (org, gid, prenume) => {
  const token = `tokenAlbum${String(++nr).padStart(3, '0')}xxxxxxxxxxxxxx`;
  return { id: Number(run('INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, token) VALUES (?, ?, ?, ?, ?)', org, gid, prenume, 'Test', token).lastInsertRowid), token };
};
/** Un JPEG mic, cu un segment EXIF (APP1) în care stă „locul” și un comentariu: serverul trebuie să le scoată. */
function jpeg(latime = 640, inaltime = 480) {
  const seg = (m, date) => { const b = Buffer.alloc(4); b[0] = 0xff; b[1] = m; b.writeUInt16BE(date.length + 2, 2); return Buffer.concat([b, date]); };
  const sof = Buffer.alloc(15);
  sof[0] = 8; sof.writeUInt16BE(inaltime, 1); sof.writeUInt16BE(latime, 3); sof[5] = 3;
  for (let i = 0; i < 3; i++) { sof[6 + i * 3] = i + 1; sof[7 + i * 3] = 0x11; sof[8 + i * 3] = 0; }
  return Buffer.concat([
    Buffer.from([0xff, 0xd8]),
    seg(0xe0, Buffer.from('JFIF\0\x01\x01\0\0\x01\0\x01\0\0', 'binary')),
    seg(0xe1, Buffer.from('Exif\0\0GPS-LOCUL-SECRET 45.6579N 25.6012E', 'binary')),
    seg(0xfe, Buffer.from('Comentariu cu telefonul lui Ion')),
    seg(0xdb, Buffer.alloc(65, 1)),
    seg(0xc0, sof),
    seg(0xc4, Buffer.alloc(30, 0)),
    seg(0xda, Buffer.from([3, 1, 0, 2, 0x11, 3, 0x11, 0, 0x3f, 0])),
    Buffer.alloc(200, 0x55),
    Buffer.from([0xff, 0xd9]),
  ]);
}
const b64 = (buf) => `data:image/jpeg;base64,${buf.toString('base64')}`;

test.before(async () => {
  server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  root = `http://localhost:${server.address().port}`;
  Produse.seteaza('after_school', true);
  Produse.seteaza('gradinita', true);
});
test.after(() => {
  Produse.seteaza('after_school', false);
  Produse.seteaza('gradinita', false);
  server.close();
  fs.rmSync(process.env.ALBUM_DIR, { recursive: true, force: true });
});

test('JPEG-ul: se scot EXIF-ul și comentariile, se citesc mărimile, orice altceva e refuzat', () => {
  const j = AL.curataJpeg(jpeg(800, 600));
  assert.equal(j.latime, 800);
  assert.equal(j.inaltime, 600);
  assert.ok(!j.date.includes(Buffer.from('GPS-LOCUL')), 'fără EXIF');
  assert.ok(!j.date.includes(Buffer.from('telefonul lui Ion')), 'fără comentariu');
  assert.ok(j.date.includes(Buffer.from('JFIF')), 'antetul JFIF rămâne');
  assert.throws(() => AL.curataJpeg(Buffer.from('nu sunt o fotografie, sunt un text oarecare'.repeat(5))), /JPEG/);
  assert.throws(() => AL.curataJpeg(jpeg(4000, 3000)), /prea mare/);
  const png = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47]), Buffer.alloc(300)]);
  assert.throws(() => AL.curataJpeg(png), /JPEG/);
});

test('albumul: acordul cerut, copiii fără acord nebifabili, familiile fără acord nu văd, ascunderea la retragere, cine încarcă și șterge, un an', async () => {
  const org = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița Album', 'gradinita')").lastInsertRowid);
  const dir = await intra('dir@album.ro', org, 'director');
  const sec = await intra('sec@album.ro', org, 'secretariat');
  const ed = await intra('ed@album.ro', org, 'profesor');
  const ed2 = await intra('ed2@album.ro', org, 'profesor');
  const ct = await intra('ct@album.ro', org, 'contabilitate');
  const g1 = Number(run("INSERT INTO gr_grupe (org_id, nume) VALUES (?, 'Fluturii')", org).lastInsertRowid);
  const g2 = Number(run("INSERT INTO gr_grupe (org_id, nume) VALUES (?, 'Albinuțele')", org).lastInsertRowid);
  run('INSERT INTO gr_grupa_educatoare (grupa_id, user_id) VALUES (?, ?)', g1, ed.id);
  run('INSERT INTO gr_grupa_educatoare (grupa_id, user_id) VALUES (?, ?)', g2, ed2.id);
  const ana = copil(org, g1, 'Ana');
  const maria = copil(org, g1, 'Maria');
  const ion = copil(org, g1, 'Ion');
  const dan = copil(org, g1, 'Dan');
  const B = `/api/gradinita/${org}/grupe/${g1}/album`;

  // fără acordul pentru fotografii în listă, albumul nu se folosește
  let r = await ed('GET', B);
  assert.equal(r.status, 200);
  assert.equal(r.body.acord, false);
  assert.equal((await ed('POST', B, { imagine: b64(jpeg()), fara_copii: true })).status, 409);
  assert.equal((await familie('GET', `/api/gradinita/p/${ana.token}`)).body.album, null, 'fără acord în listă, pagina familiei nu arată albumul');

  // directorul pune acordul; Ana și Maria spun Da, Ion Nu, Dan nu răspunde
  const acord = (await dir('POST', `/api/gradinita/${org}/acorduri`, { cheie: 'foto_grup' })).body.acord;
  const raspunde = (c, raspuns) => familie('POST', `/api/gradinita/p/${c.token}/acorduri/${acord.id}`, { raspuns, versiune: acord.versiune, semnatura: 'Elena Test, mama' });
  for (const [c, x] of [[ana, 'da'], [maria, 'da'], [ion, 'nu']]) assert.equal((await raspunde(c, x)).status, 201);

  // cine vede fila
  assert.equal((await sec('GET', B)).status, 403, 'secretariatul nu vede albumul');
  assert.equal((await ct('GET', B)).status, 403);
  assert.equal((await ed2('GET', B)).status, 403, 'educatoarea altei grupe nu');
  r = await dir('GET', B);
  assert.equal(r.status, 200);
  r = await ed('GET', B);
  assert.equal(r.body.acord, true);
  assert.deepEqual(r.body.copii.filter((c) => c.acord).map((c) => c.prenume).sort(), ['Ana', 'Maria']);
  assert.equal(r.body.zile, 365);

  // copiii fără acord nu pot fi bifați; fără bife și fără „niciun copil” nu merge
  r = await ed('POST', B, { imagine: b64(jpeg()), copii: [ana.id, ion.id] });
  assert.equal(r.status, 403);
  assert.match(r.body.error, /Ion/);
  assert.equal((await ed('POST', B, { imagine: b64(jpeg()), copii: [dan.id] })).status, 403, 'fără răspuns = Nu');
  assert.equal((await ed('POST', B, { imagine: b64(jpeg()) })).status, 400);
  assert.equal((await ed('POST', B, { imagine: b64(jpeg()), copii: [ana.id], fara_copii: true })).status, 400);
  assert.equal((await ed('POST', B, { imagine: 'data:image/jpeg;base64,bnUgZSBmb3RvZ3JhZmll', fara_copii: true })).status, 400, 'nu e JPEG');
  const strain = copil(org, g2, 'Străin');
  assert.equal((await ed('POST', B, { imagine: b64(jpeg()), copii: [strain.id] })).status, 400, 'un copil din altă grupă');

  // încărcarea: fotografia cu Ana, una cu Maria, una fără copii
  r = await ed('POST', B, { imagine: b64(jpeg()), copii: [ana.id], text: 'La plantat 1234567890123' });
  assert.equal(r.status, 201, JSON.stringify(r.body));
  const fAna = r.body.foto;
  assert.equal(fAna.sterge_la, G.ziPlus(G.azi(), 365), 'se șterge după un an');
  assert.equal(fAna.copii[0].prenume, 'Ana');
  const fMaria = (await dir('POST', B, { imagine: b64(jpeg()), copii: [maria.id] })).body.foto;
  const fSala = (await ed('POST', B, { imagine: b64(jpeg()), fara_copii: true })).body.foto;
  assert.ok(fMaria && fSala);
  const rand = one('SELECT * FROM gr_album WHERE id = ?', fAna.id);
  const peDisc = fs.readFileSync(AL.cale(org, rand.fisier));
  assert.ok(!peDisc.includes(Buffer.from('GPS-LOCUL')), 'pe disc fără EXIF');
  assert.ok(rand.fisier.length >= 20 && !rand.fisier.includes('Ana'), 'numele fișierului nu spune nimic despre copil');

  // personalul: imaginea și descărcarea
  r = await ed('GET', `${B}/${fAna.id}/foto`);
  assert.equal(r.status, 200);
  assert.equal(r.headers.get('content-type'), 'image/jpeg');
  assert.ok(r.buf.equals(peDisc));
  r = await ed('GET', `${B}/${fAna.id}/foto?descarca=1`);
  assert.match(r.headers.get('content-disposition'), /attachment; filename="album-\d{4}-\d{2}-\d{2}-\d+\.jpg"/);
  assert.equal((await ed2('GET', `${B}/${fAna.id}/foto`)).status, 403);

  // familiile: Ana și Maria văd albumul; Ion (Nu) și Dan (fără răspuns) nu
  r = await familie('GET', `/api/gradinita/p/${ana.token}`);
  assert.deepEqual(r.body.album, { acord: true, poze: 3, zile: 365 });
  assert.deepEqual((await familie('GET', `/api/gradinita/p/${ion.token}`)).body.album, { acord: false, poze: 0 });
  assert.equal((await familie('GET', `/api/gradinita/p/${ion.token}/album`)).status, 403);
  assert.equal((await familie('GET', `/api/gradinita/p/${dan.token}/album`)).status, 403);
  assert.equal((await familie('GET', `/api/gradinita/p/${dan.token}/album/${fSala.id}`)).status, 403);
  r = await familie('GET', `/api/gradinita/p/${maria.token}/album`);
  assert.equal(r.status, 200);
  assert.equal(r.body.poze.length, 3);
  assert.ok(!JSON.stringify(r.body).includes('Ana'), 'familia nu vede numele celorlalți copii');
  assert.deepEqual(r.body.poze.filter((p) => p.cu_copilul).map((p) => p.id), [fMaria.id]);
  r = await familie('GET', `/api/gradinita/p/${maria.token}/album/${fAna.id}?descarca=1`);
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-disposition'), /attachment/);
  assert.equal((await familie('GET', `/api/gradinita/p/${strain.token}/album/${fAna.id}`)).status, 403, 'altă grupă, fără acord');

  // Ana își retrage acordul: fotografia cu ea se ascunde de toate familiile; personalul o vede „ascunsă”
  assert.equal((await raspunde(ana, 'nu')).status, 201);
  r = await familie('GET', `/api/gradinita/p/${maria.token}/album`);
  assert.deepEqual(r.body.poze.map((p) => p.id).sort(), [fMaria.id, fSala.id].sort());
  assert.equal((await familie('GET', `/api/gradinita/p/${maria.token}/album/${fAna.id}`)).status, 404);
  r = await ed('GET', B);
  const x = r.body.poze.find((p) => p.id === fAna.id);
  assert.equal(x.ascunsa, true);
  assert.deepEqual(x.fara_acord, ['Ana']);
  assert.equal(r.body.poze.find((p) => p.id === fMaria.id).ascunsa, false);

  // ștergerea: educatoarea grupei (sau directorul); fișierul pleacă și el
  assert.equal((await ed2('DELETE', `${B}/${fAna.id}`)).status, 403);
  assert.equal((await ed('DELETE', `${B}/${fAna.id}`)).status, 200);
  assert.ok(!fs.existsSync(AL.cale(org, rand.fisier)));
  assert.equal((await ed('GET', `${B}/${fAna.id}/foto`)).status, 404);

  // după 365 de zile se șterg singure; fișierele rămase fără rând pleacă și ele
  const orfan = AL.cale(org, 'orfan-fara-rand-in-baza');
  fs.writeFileSync(orfan, 'x');
  fs.utimesSync(orfan, new Date(Date.now() - 2 * 3600e3), new Date(Date.now() - 2 * 3600e3));
  assert.equal(AL.curata(G.ziPlus(G.azi(), 364)), 1, 'doar fișierul orfan');
  assert.ok(!fs.existsSync(orfan));
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_album WHERE grupa_id = ?', g1).n, 2);
  assert.equal(AL.curata(G.ziPlus(G.azi(), 365)), 2);
  assert.equal(one('SELECT COUNT(*) AS n FROM gr_album WHERE grupa_id = ?', g1).n, 0);
  assert.equal(fs.readdirSync(path.join(process.env.ALBUM_DIR, String(org))).length, 0);
});

test('albumul și la after-school: aceleași reguli, cu acordul pentru fotografii', async () => {
  const org = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Album', 'after_school')").lastInsertRowid);
  const adm = await intra('adm@as-album.ro', org, 'director');
  const an = await intra('an@as-album.ro', org, 'profesor');
  const gr = Number(run("INSERT INTO gr_grupe (org_id, nume) VALUES (?, 'Grupa CP')", org).lastInsertRowid);
  run('INSERT INTO gr_grupa_educatoare (grupa_id, user_id) VALUES (?, ?)', gr, an.id);
  const ilie = copil(org, gr, 'Ilie');
  const B = `/api/after-school/${org}/grupe/${gr}/album`;
  const acord = (await adm('POST', `/api/after-school/${org}/acorduri`, { cheie: 'foto_grup' })).body.acord;
  assert.equal((await an('POST', B, { imagine: b64(jpeg()), copii: [ilie.id] })).status, 403, 'fără răspuns = Nu');
  assert.equal((await familie('POST', `/api/after-school/p/${ilie.token}/acorduri/${acord.id}`, { raspuns: 'da', versiune: acord.versiune, semnatura: 'Ion Test, tata' })).status, 201);
  assert.equal((await an('POST', B, { imagine: b64(jpeg()), copii: [ilie.id] })).status, 201);
  const r = await familie('GET', `/api/after-school/p/${ilie.token}/album`);
  assert.equal(r.body.poze.length, 1);
  assert.equal(r.body.poze[0].cu_copilul, true);
  assert.equal((await familie('GET', `/api/gradinita/p/${ilie.token}/album`)).status, 404, 'linkul after-school-ului nu merge la grădiniță');
});
