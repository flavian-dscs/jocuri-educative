'use strict';
// „📒 Albumul meu” (aplicația familiei): un abțibild pentru fiecare lecție din drum (album complet ⇔ toate lecțiile
// parcurse), albumele claselor trecute rămân, abțibildurile din jocuri se dau o singură dată, la prag.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const F = require('../server/familie');
const LA = require('../server/lectii-animate');
const AC = require('../server/album-copil');

test('albumul lecțiilor, pe clase, și abțibildurile din jocuri', async () => {
  ensureSuperadmin();
  await LA.incarca();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}/api/familie`;
  let cookie = '';
  const p = async (method, url, body) => {
    const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json() };
  };
  const elev = (id) => one('SELECT * FROM students WHERE id = ?', id);
  const { FARA_ALBUM } = require('../server/album-copil');
  // lecțiile din drum care au abțibild (fără sport)
  const lectiiDrum = (id, grade) => F.drumCopil(elev(id), grade).materii.filter((m) => !FARA_ALBUM.has(m.subject)).flatMap((m) => m.unitati.flatMap((u) => u.lectii));
  // lecțiile animate ale clasei care nu sunt deja în drum (legătura `catalog` = aceeași lecție)
  const animateAlte = (drum, grade) => {
    const ids = new Set(drum.flatMap((l) => [l.id, l.programa && l.animata?.id].filter(Boolean)));
    return LA.toate().filter((a) => a.clasa === grade && !ids.has(a.id) && !(a.catalog && ids.has(a.catalog)) && !FARA_ALBUM.has(a.materie));
  };
  try {
    await p('POST', '/inscriere', { email: 'album@ex.ro', password: 'parola123', acord: true });

    // ---------- clasa a III-a: o lecție parcursă; apoi copilul trece în clasa a IV-a ----------
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 3, gender: 'F' })).body.copil;
    let d = (await p('GET', `/copii/${ana.id}/abtibilduri`)).body;
    assert.deepEqual(d.clase.map((c) => c.grade), [3], 'doar clasa de acum (clasele mici fără abțibilduri nu apar)');
    const cl3 = lectiiDrum(ana.id, 3);
    const anim3 = animateAlte(cl3, 3);
    assert.ok(anim3.length > 20);
    assert.equal(d.clase[0].total, cl3.length + anim3.length, 'câte un abțibild pentru fiecare lecție: din drum și animate');
    const toate3 = d.clase[0].materii.flatMap((m) => m.abtibilduri.map((x) => x.id));
    assert.equal(new Set(toate3).size, toate3.length, 'fără dubluri');
    assert.deepEqual(toate3.filter((id) => cl3.some((l) => l.id === id)), cl3.map((l) => l.id), 'lecțiile drumului, în ordinea din drum');
    assert.ok(!toate3.some((id) => /-complet$/.test(id)), 'varianta Completă nu e abțibild separat');
    assert.ok(d.clase[0].materii.some((m) => m.subject === 'stiinte'), 'pagină pentru științe');
    assert.ok(!d.clase[0].materii.some((m) => FARA_ALBUM.has(m.subject)), 'fără sport în album');
    assert.ok(LA.toate().some((a) => a.clasa === 3 && a.materie === 'sport'), 'există lecții de sport (care nu intră în album)');
    assert.equal(d.clase[0].castigate, 0);
    assert.ok(d.clase[0].materii.every((m) => m.abtibilduri.every((x) => x.icon && x.titlu)));
    run('INSERT INTO drum (student_id, lesson, facuta) VALUES (?, ?, 1)', ana.id, cl3[0].id);
    run('UPDATE students SET grade = 4 WHERE id = ?', ana.id);

    // ---------- clasa a IV-a: album complet ⇔ toate lecțiile drumului parcurse ----------
    const cl4 = lectiiDrum(ana.id, 4);
    const anim4 = animateAlte(cl4, 4);
    const ultima = cl4[cl4.length - 1];
    // o lecție de științe din drum, încă neparcursă: o trece copilul prin lecția ei animată
    const stiDrum = cl4.find((l) => l.id.startsWith('4-stiinte-'));
    const stiinte = { id: stiDrum.animata.id, icon: stiDrum.animata.icon };
    for (const l of cl4.slice(0, -1)) if (l !== stiDrum) run('INSERT INTO drum (student_id, lesson, facuta) VALUES (?, ?, 1)', ana.id, l.id);
    // lecția animată de științe terminată (ruta reală): abțibildul lecției din drum, o singură dată
    // sub jumătate din răspunsuri bune: fără abțibild (și nu apare câștigat în album)
    let g = await p('POST', `/copii/${ana.id}/lectie-animata/${stiinte.id}/gata`, { corecte: 4, total: 10, sec: 200 });
    assert.equal(g.status, 200, JSON.stringify(g.body));
    assert.equal(g.body.abtibild, null, '4 din 10: fără abțibild');
    assert.equal(g.body.reusita, false);
    d = (await p('GET', `/copii/${ana.id}/abtibilduri`)).body;
    assert.equal(d.clase.find((c) => c.grade === 4).materii.find((m) => m.subject === 'stiinte').abtibilduri.find((x) => x.id === stiDrum.id).are, false);
    // jumătate: abțibildul
    g = await p('POST', `/copii/${ana.id}/lectie-animata/${stiinte.id}/gata`, { corecte: 5, total: 10, sec: 200 });
    assert.equal(g.body.reusita, true);
    assert.equal(g.status, 200, JSON.stringify(g.body));
    assert.deepEqual([g.body.abtibild.id, g.body.abtibild.page, g.body.abtibild.icon], [stiDrum.id, 'stiinte', stiinte.icon]);
    g = await p('POST', `/copii/${ana.id}/lectie-animata/${stiinte.id}/gata`, { corecte: 9, total: 12, nivel: 'complet', sec: 200 });
    assert.equal(g.body.abtibild, null, 'varianta Completă nu dă al doilea abțibild');
    // celelalte lecții animate: terminate înainte cu cel puțin 2 steluțe (≥ 60%) → apar câștigate;
    // urma fără rezultat (animata_nivel) sau o singură steluță nu ajung
    const [prima4, ...restul4] = anim4;
    run("INSERT INTO stele_copil (student_id, n, sursa, ref, zi) VALUES (?, 1, 'animata', ?, '2026-01-05')", ana.id, prima4.id);
    run('INSERT OR IGNORE INTO animata_nivel (student_id, lectie, nivel) VALUES (?, ?, 1)', ana.id, prima4.id);
    d = (await p('GET', `/copii/${ana.id}/abtibilduri`)).body;
    assert.equal(d.clase.find((c) => c.grade === 4).materii.flatMap((m) => m.abtibilduri).find((x) => x.id === prima4.id).are, false, 'o steluță: fără abțibild');
    run("INSERT INTO stele_copil (student_id, n, sursa, ref, zi) VALUES (?, 2, 'animata', ?, '2026-01-06')", ana.id, prima4.id);
    for (const a of restul4) run("INSERT INTO stele_copil (student_id, n, sursa, ref, zi) VALUES (?, 3, 'animata', ?, '2026-01-05')", ana.id, a.id);
    d = (await p('GET', `/copii/${ana.id}/abtibilduri`)).body;
    assert.deepEqual(d.clase.map((c) => [c.grade, c.curenta, c.castigate]), [[3, false, 1], [4, true, cl4.length - 1 + anim4.length]], 'albumul clasei a III-a rămâne');
    assert.equal(d.clase[1].total, cl4.length + anim4.length);
    assert.equal(d.clase[1].complet, false, 'o lecție lipsă: albumul nu e complet');
    assert.equal(d.clase[1].materii.filter((m) => m.completa).length, d.clase[1].materii.length - 1);

    // ultima lecție, trecută pe drum (pragul existent): abțibildul ei, cu pagina materiei completă
    const raspunsuri = Array.from({ length: F.INTREBARI }, (_, k) => ({ lesson: ultima.id, correct: true, prompt: `q${k}`, answer: '1' }));
    let r = await p('POST', `/copii/${ana.id}/lectie/${ultima.id}/gata`, { answers: raspunsuri, sec: 100 });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.abtibild.id, ultima.id);
    assert.equal(r.body.abtibild.name, ultima.titlu);
    assert.equal(r.body.abtibild.lectie, ultima.titlu);
    assert.deepEqual(r.body.abtibild.contor, { castigate: cl4.length + anim4.length, total: cl4.length + anim4.length });
    assert.equal(r.body.abtibild.completed.length, 1, 'pagina materiei e completă');
    d = (await p('GET', `/copii/${ana.id}/abtibilduri`)).body;
    assert.equal(d.clase[1].complet, true, 'toate lecțiile parcurse = album complet');
    // o singură dată pe lecție
    r = await p('POST', `/copii/${ana.id}/lectie/${ultima.id}/gata`, { answers: raspunsuri, sec: 100 });
    assert.equal(r.body.abtibild, null);
    assert.equal(AC.pentruLectie(elev(ana.id), { id: ultima.id }), null);

    // ---------- pregătitoarea: abțibildurile lecțiilor animate din drum ----------
    const dan = (await p('POST', '/copii', { first_name: 'Dan', grade: 0, gender: 'M' })).body.copil;
    const cp = lectiiDrum(dan.id, 0);
    d = (await p('GET', `/copii/${dan.id}/abtibilduri`)).body;
    assert.equal(d.clase[0].grade, 0);
    assert.equal(d.clase[0].total, cp.length + animateAlte(cp, 0).length, 'drumul + lecțiile opționale animate');
    assert.equal(d.clase[0].materii[0].abtibilduri[0].icon, LA.lectie(cp[0].id).icon, 'iconița lecției animate');
    g = await p('POST', `/copii/${dan.id}/lectie-animata/${cp[0].id}/gata`, { corecte: 10, total: 10, sec: 120 });
    assert.equal(g.status, 200, JSON.stringify(g.body));
    assert.equal(g.body.abtibild.id, cp[0].id);
    const g2 = await p('POST', `/copii/${dan.id}/lectie-animata/${cp[1].id}/gata`, { corecte: 2, total: 10, sec: 120 });
    assert.equal(g2.body.abtibild, null, 'lecția netrecută nu dă abțibild');
    assert.equal((await p('POST', `/copii/${dan.id}/lectie-animata/${cp[0].id}/gata`, { corecte: 10, total: 10, sec: 120 })).body.abtibild, null);
    for (const l of cp) run('INSERT OR IGNORE INTO drum (student_id, lesson, facuta) VALUES (?, ?, 1)', dan.id, l.id);
    for (const a of animateAlte(cp, 0)) await p('POST', `/copii/${dan.id}/lectie-animata/${a.id}/gata`, { corecte: 10, total: 10, sec: 120 }); // și opționalele
    assert.equal((await p('GET', `/copii/${dan.id}/abtibilduri`)).body.clase[0].complet, true);

    // ---------- jocuri: o singură dată, la prag ----------
    d = (await p('GET', `/copii/${ana.id}/abtibilduri`)).body;
    assert.ok(d.jocuri.total >= 15 && d.jocuri.total <= 150, String(d.jocuri.total));
    // singurele câștigate până acum: pragurile de lecții „Știai că?” bifate pe drum mai sus
    assert.ok(d.jocuri.abtibilduri.filter((x) => x.are).every((x) => x.cheie.startsWith('stiai-lectii')), JSON.stringify(d.jocuri.abtibilduri.filter((x) => x.are).map((x) => x.cheie)));
    assert.ok(d.colectii.pages.length, 'colecțiile tematice rămân');
    run('UPDATE students SET ou_caldura = 9, coins = 100 WHERE id = ?', ana.id);
    r = await p('POST', `/copii/${ana.id}/animale/clocire`, {});
    assert.equal(r.status, 201);
    assert.deepEqual(r.body.abtibilduri_noi.map((x) => x.cheie), ['animal-primul']);
    r = await p('POST', `/copii/${ana.id}/animale/clocire`, { cumpara: true });
    assert.equal(r.body.abtibilduri_noi, undefined, 'abțibildul se dă o singură dată');
    // Lumea Cuburilor: primul cub așezat
    const lume = (await p('GET', `/copii/${ana.id}/lume`)).body;
    const b = Buffer.from(lume.blocuri, 'base64');
    const i = (x, y, z) => x + z * 24 + y * 24 * 24;
    b[i(12, 14, 12)] = 7;
    r = await p('PUT', `/copii/${ana.id}/lume`, { blocuri: b.toString('base64') });
    assert.equal(r.status, 200);
    assert.deepEqual(r.body.abtibilduri_noi.map((x) => x.cheie), ['lume-cub']);
    // un prag atins în alt fel apare în album (fără mesaj) și nu se mai dă a doua oară
    run("INSERT INTO magazin (student_id, stele) VALUES (?, 10) ON CONFLICT (student_id) DO UPDATE SET stele = 10", ana.id);
    assert.deepEqual(AC.verificaJocuri(ana.id, ['magazin']).map((x) => x.cheie), ['magazin-10']);
    assert.deepEqual(AC.verificaJocuri(ana.id, ['magazin']), []);
    assert.equal(AC.abtibildJoc(ana.id, 'magazin-10'), null);
    d = (await p('GET', `/copii/${ana.id}/abtibilduri`)).body;
    assert.deepEqual(d.jocuri.abtibilduri.filter((x) => x.are && !x.cheie.startsWith('stiai-lectii')).map((x) => x.cheie).sort(), ['animal-primul', 'lume-cub', 'magazin-10']);
    // alt părinte nu vede albumul
    cookie = '';
    await p('POST', '/inscriere', { email: 'altul@ex.ro', password: 'parola123', acord: true });
    assert.equal((await p('GET', `/copii/${ana.id}/abtibilduri`)).status, 404);
  } finally {
    server.close();
  }
});
