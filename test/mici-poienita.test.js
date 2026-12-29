'use strict';
// 🌼 Poienița lui Kooli, 📒 Albumul cu descoperiri și 🧲 Fișa de frigider (Acasă 3–6 ani).
// - lucrurile noi vin după activități terminate: la prima și la a treia din zi, cel mult 2 pe zi; nimic nu se șterge;
//   o zi lipsă nu schimbă nimic; lucrurile anotimpului doar în anotimpul lor;
// - doar familia copilului vede și schimbă poienița; rezumatul săptămânii doar cu zona părintelui deschisă;
// - Kooli spune doar cuvinte înregistrate; sunetele și desenele există; fără bănuți și fără Premium pe ecranul copilului;
// - fișa de frigider pentru toate cele 36 de săptămâni: întrebările, numărat după vârstă, perechile, 3 întrebări la masă.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.ACASA_MICI;
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server/index');
const { one, run } = require('../server/db');
const Produse = require('../server/produse');
const D = require('../server/date/poienita');
const Po = require('../server/poienita');

const PUBLIC = path.join(__dirname, '..', 'public');
const citeste = (f) => fs.readFileSync(path.join(PUBLIC, f), 'utf8');

test('lista poieniței: cuvinte înregistrate, sunete și desene care există, ordinea etapelor', async () => {
  const { cale } = await import('../public/js/voce-inregistrata.mjs');
  const lipsa = [];
  for (const t of new Set([...D.ELEMENTE.map((e) => e.nume).filter(Boolean), ...Object.values(D.SPUNE)])) {
    if (!fs.existsSync(path.join(PUBLIC, await cale('ro', t)))) lipsa.push(t);
  }
  assert.deepEqual(lipsa, [], 'cuvinte fără voce înregistrată');
  const ids = D.ELEMENTE.map((e) => e.id);
  assert.equal(new Set(ids).size, ids.length, 'id-uri unice');
  const grupuri = new Set(D.GRUPURI.map((g) => g.id));
  for (const [i, e] of D.ELEMENTE.entries()) {
    assert.ok(grupuri.has(e.grup), `${e.id}: grupul ${e.grup}`);
    assert.ok(e.emoji && e.eticheta, e.id);
    for (const f of [e.sunet, e.img].filter(Boolean)) assert.ok(fs.existsSync(path.join(PUBLIC, f)), `${e.id}: ${f}`);
    for (const d of [e.dupa, e.creste].filter(Boolean)) assert.ok(ids.indexOf(d) > -1 && ids.indexOf(d) < i, `${e.id}: ${d} trebuie să fie înainte`);
    if (e.creste) assert.equal(e.dupa, e.creste, `${e.id}: crește din etapa de dinainte`);
    assert.ok(['jos', 'cer', 'apa'].includes(e.zona), e.id);
    assert.ok(e.x >= 0 && e.x <= 100 && e.y >= 0 && e.y <= 100, e.id);
    if (e.zona === 'cer') assert.ok(e.y <= 36, `${e.id}: pe cer`);
    else assert.ok(e.y >= (e.fix ? 30 : 44), `${e.id}: pe pământ (sau în copac, la cele fixe)`);
    if (e.zona === 'apa') assert.ok(e.fix && e.dupa, `${e.id}: pe iaz, după iaz`);
    if (e.alege) assert.ok(!e.fix && e.zona === 'jos', `${e.id}: copilul alege locul doar pe iarbă`);
  }
  for (const a of ['iarna', 'primavara', 'vara', 'toamna']) assert.ok(D.ELEMENTE.some((e) => e.anotimp?.includes(a)), `${a}: are ceva al lui`);
  assert.deepEqual([12, 1, 2, 3, 6, 8, 9, 11].map(D.anotimp), ['iarna', 'iarna', 'iarna', 'primavara', 'vara', 'vara', 'toamna', 'toamna']);
});

test('ecranele copilului: fără bănuți, fără Premium, fără texte nespuse; diacritice cu virgulă', async () => {
  const cod = citeste('js/mici/poienita.js');
  assert.doesNotMatch(cod, /bănu|banu[tț]|monede|Premium|cumpăr|magazin|serie de zile|ai pierdut|clasament/i);
  assert.deepEqual([...cod.matchAll(/spune\(\s*'([^']+)'/g)].map((m) => m[1]), [], 'Kooli nu spune texte scrise direct');
  assert.doesNotMatch(cod, /🤖/);
  for (const f of ['js/mici/poienita.js', 'js/mici/frigider.js', 'js/mici/frigider.mjs', 'css/mici.css']) assert.doesNotMatch(citeste(f), /[şţŞŢ]/, `${f}: ș și ț cu virgulă`);
  for (const f of ['date/poienita.js', 'poienita.js']) assert.doesNotMatch(fs.readFileSync(path.join(__dirname, '..', 'server', f), 'utf8'), /[şţŞŢ]/, f);
  assert.doesNotMatch(JSON.stringify(D.ELEMENTE), /[şţŞŢ]|bănu|Premium/);
  // butonul e pe ecranul de acasă al celor mici, iar activitățile terminate intră în jurnal
  const app = citeste('js/mici/app.js');
  assert.match(app, /Poienița lui Kooli/);
  assert.match(app, /mici\/facut/);
  for (const [f, fel] of [['carti.js', 'poveste'], ['jocuri.js', 'joc'], ['animale.js', 'animale'], ['colorez.js', 'pictura'], ['joaca.js', 'joaca']]) {
    assert.match(citeste(`js/mici/${f}`), new RegExp(`o\\.facut\\?\\.\\('${fel}'`), `${f}: o.facut('${fel}')`);
  }
});

test('poienița: ce aduc activitățile, nimic nu se șterge, anotimpurile, mutatul, familia, rezumatul', async () => {
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.3.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const text = await res.text();
      let json = null;
      try { json = JSON.parse(text); } catch {}
      return { status: res.status, body: json, text };
    };
  };
  const p = sesiune();
  const strain = sesiune();
  try {
    Produse.seteaza('acasa_mici', true);
    process.env.ZI_AZI = '2026-12-29'; // marți, iarna
    assert.equal((await p('POST', '/api/familie/inscriere', { name: 'Ioana', email: 'ioana.poienita@ex.ro', password: 'parola123', acord: true })).status, 201);
    const mic = (await p('POST', '/api/familie/copii', { first_name: 'Ilinca', gender: 'F', varsta: 4 })).body.copil;
    const mare = (await p('POST', '/api/familie/copii', { first_name: 'Radu', gender: 'M', grade: 2 })).body.copil;
    const u = `/api/familie/copii/${mic.id}/mici`;

    let r = await p('GET', `${u}/poienita`);
    assert.equal(r.status, 200, r.text);
    assert.deepEqual(r.body.elemente, [], 'la început, poienița e goală');
    assert.equal(r.body.anotimp, 'iarna');
    assert.equal((await p('GET', u)).body.poienita.noi, 0);

    // prima activitate din zi aduce ceva; a doua nu; a treia da; apoi nimic până mâine
    const nou = [];
    for (let k = 0; k < 6; k++) {
      r = await p('POST', `${u}/facut`, { fel: 'poveste', ce: 'c1', titlu: 'Ursulețul somnoros' });
      assert.equal(r.status, 200, r.text);
      nou.push(r.body.nou?.id || null);
    }
    assert.deepEqual(nou.map(Boolean), [true, false, true, false, false, false]);
    assert.equal(nou[0], D.ELEMENTE[0].id);
    r = await p('GET', `${u}/poienita`);
    assert.equal(r.body.elemente.length, 2);
    assert.match(r.body.elemente[0].cum, /A apărut când ai ascultat povestea „Ursulețul somnoros”\./);
    assert.equal(r.body.elemente[0].data, '29 decembrie');
    assert.equal((await p('GET', u)).body.poienita.noi, 2, 'două sosiri nevăzute');
    assert.equal((await p('POST', `${u}/facut`, { fel: 'altceva' })).status, 400);
    // jocul spune ce fel de joc a fost (pentru părinte)
    process.env.ZI_AZI = '2026-12-30';
    r = await p('POST', `${u}/facut`, { fel: 'joc', ce: 'numaram' });
    assert.equal(r.status, 200, r.text);
    assert.match(r.body.nou?.cum || r.text, /un joc cu numere/);
    // văzut: data viitoare nu mai are animația sosirii
    r = await p('POST', `${u}/poienita/vazut`, { elemente: [nou[0]] });
    assert.equal(r.body.noi, 2);

    // zile multe (cu pauze): lista doar crește; o zi lipsă nu ia nimic; etapele cresc, dar rămân în album
    let inainte = (await p('GET', `${u}/poienita`)).body.elemente.map((e) => e.id);
    const zile = ['2027-01-02', '2027-01-03', '2027-01-09', '2027-01-10', '2027-01-11', '2027-01-20', '2027-01-21', '2027-01-22', '2027-01-25', '2027-02-01', '2027-02-02', '2027-02-03', '2027-02-04', '2027-02-05', '2027-02-06'];
    for (const z of zile) {
      process.env.ZI_AZI = z;
      for (let k = 0; k < 3; k++) await p('POST', `${u}/facut`, { fel: k ? 'joaca' : 'pictura', ce: 'puzzle', titlu: k ? 'Puzzle-ul care sună' : 'Pisica' });
      const acum = (await p('GET', `${u}/poienita`)).body;
      const ids = acum.elemente.map((e) => e.id);
      assert.ok(inainte.every((id) => ids.includes(id)), `${z}: nimic nu dispare`);
      assert.equal(ids.length, inainte.length + 2, `${z}: două lucruri noi`);
      for (const e of acum.elemente) {
        const def = D.ELEMENTE.find((x) => x.id === e.id);
        assert.ok(!def.dupa || ids.includes(def.dupa), `${e.id} vine după ${def.dupa}`);
        assert.ok(!def.anotimp || def.anotimp.includes('iarna'), `${e.id}: doar iarna`);
      }
      inainte = ids;
    }
    const P = (await p('GET', `${u}/poienita`)).body;
    assert.ok(P.elemente.find((e) => e.id === 'copac-1').crescut, 'sămânța a crescut (în poieniță se vede etapa nouă)');
    assert.ok(P.elemente.some((e) => e.id === 'omul-de-zapada'), 'iarna vine omul de zăpadă');
    assert.ok(P.grupuri.length >= 4 && P.grupuri.every((g) => P.elemente.some((e) => e.grup === g.id)), 'albumul are doar paginile cu ceva');
    assert.ok(!JSON.stringify(P).match(/din \d+|total/), 'fără „12 din 20”');

    // vara vin lucrurile verii (iar cele de iarnă rămân)
    process.env.ZI_AZI = '2027-07-05';
    r = await p('POST', `${u}/facut`, { fel: 'animale', ce: 'animale' });
    const vara = D.ELEMENTE.filter((e) => e.anotimp?.includes('vara')).map((e) => e.id);
    assert.ok(vara.includes(r.body.nou.id), `vara: ${r.body.nou.id}`);
    assert.ok((await p('GET', `${u}/poienita`)).body.elemente.some((e) => e.id === 'omul-de-zapada'), 'nimic nu se topește');

    // mutatul: doar ce nu e fix, în poieniță, în locul permis
    const liber = P.elemente.find((e) => !e.fix && e.zona === 'jos');
    r = await p('PUT', `${u}/poienita/${liber.id}`, { x: 150, y: 10 });
    assert.equal(r.status, 200, r.text);
    assert.deepEqual([r.body.x, r.body.y], [96, 44], 'rămâne pe iarbă, în poieniță');
    assert.equal((await p('PUT', `${u}/poienita/iaz`, { x: 50, y: 50 })).status, 400, 'iazul stă la locul lui');
    assert.equal((await p('PUT', `${u}/poienita/ursul-necunoscut`, { x: 50, y: 50 })).status, 404);
    assert.equal((await p('PUT', `${u}/poienita/${liber.id}`, { x: 'a', y: 50 })).status, 400);
    const necastigat = D.ELEMENTE.find((e) => !e.fix && !P.elemente.some((x) => x.id === e.id) && !e.anotimp);
    if (necastigat) assert.equal((await p('PUT', `${u}/poienita/${necastigat.id}`, { x: 50, y: 60 })).status, 404, 'doar ce a apărut deja');

    // altă familie: nu vede, nu mută, nu adaugă; școlarul nu are poieniță
    await strain('POST', '/api/familie/inscriere', { name: 'Altcineva', email: 'alt.poienita@ex.ro', password: 'parola123', acord: true });
    assert.equal((await strain('GET', `${u}/poienita`)).status, 404);
    assert.equal((await strain('POST', `${u}/facut`, { fel: 'poveste' })).status, 404);
    assert.equal((await strain('PUT', `${u}/poienita/${liber.id}`, { x: 10, y: 60 })).status, 404);
    assert.equal((await strain('POST', `${u}/poienita/vazut`, { elemente: [liber.id] })).status, 404);
    assert.equal((await strain('GET', `${u}/saptamana`)).status, 404);
    assert.equal((await p('GET', `/api/familie/copii/${mare.id}/mici/poienita`)).status, 400);
    assert.equal((await fetch(`${root}${u}/poienita`)).status, 401, 'fără cont, nimic');
    // varianta pentru cei mici oprită: nu se adaugă nimic
    Produse.seteaza('acasa_mici', false);
    assert.equal((await p('POST', `${u}/facut`, { fel: 'poveste' })).status, 403);
    Produse.seteaza('acasa_mici', true);

    // 🧲 rezumatul săptămânii: doar cu zona părintelui deschisă
    process.env.ZI_AZI = '2027-02-05';
    r = await p('GET', `${u}/saptamana?luni=2027-02-01`);
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.luni, '2027-02-01');
    assert.equal(r.body.duminica, '2027-02-07');
    assert.deepEqual(r.body.zile, ['2027-02-01', '2027-02-02', '2027-02-03', '2027-02-04', '2027-02-05', '2027-02-06']);
    assert.deepEqual(r.body.picturi, [{ titlu: 'Pisica', n: 6 }]);
    assert.deepEqual(r.body.jocuri, [{ titlu: 'Puzzle-ul care sună', n: 12 }]);
    assert.equal(r.body.poienita.length, 12);
    assert.equal((await p('GET', `${u}/saptamana?luni=2027-02-03`)).body.luni, '2027-02-01', 'orice zi duce la lunea ei');
    const parinte = one('SELECT parent_id FROM family_children WHERE student_id = ?', mic.id).parent_id;
    run("UPDATE parents SET pin_hash = 'x' WHERE id = ?", parinte);
    run('UPDATE parent_sessions SET parinte_pana = NULL WHERE parent_id = ?', parinte);
    assert.equal((await p('GET', `${u}/saptamana`)).status, 403, 'cu PIN, doar după PIN');
    assert.equal((await p('GET', `${u}/poienita`)).status, 200, 'poienița e a copilului: fără PIN');

    // cel mult 2 pe zi, oricât s-ar juca
    process.env.ZI_AZI = '2027-03-10';
    let n = 0;
    for (let k = 0; k < 12; k++) if ((await p('POST', `${u}/facut`, { fel: 'joc', ce: 'gandesc' })).body.nou) n++;
    assert.equal(n, 2);
  } finally {
    delete process.env.ZI_AZI;
    server.close();
  }
});

test('poienița plină: după toate lucrurile, nu mai vine nimic și nu se strică nimic', () => {
  const id = 987654;
  process.env.ZI_AZI = '2027-05-01';
  try {
    for (let k = 0; k < 80; k++) {
      process.env.ZI_AZI = new Date(Date.UTC(2027, 0, 1 + k)).toISOString().slice(0, 10);
      for (let j = 0; j < 3; j++) Po.inregistreaza(id, { fel: 'poveste', titlu: 'O poveste' });
    }
    const P = Po.poienita(id);
    const fara = D.ELEMENTE.filter((e) => !e.anotimp).map((e) => e.id);
    assert.ok(fara.every((x) => P.elemente.some((e) => e.id === x)), 'toate lucrurile de tot anul');
    assert.equal(new Set(P.elemente.map((e) => e.id)).size, P.elemente.length, 'fără dubluri');
  } finally {
    delete process.env.ZI_AZI;
  }
});

test('🧲 fișa de frigider pentru toate cele 36 de săptămâni', async () => {
  const Fr = await import('../public/js/mici/frigider.mjs');
  const { saptamani } = await import('../public/js/mici/continut/ideea-zilei-toate.mjs');
  const S = await saptamani();
  assert.equal(S.length, 36);
  // calendarul: aceeași ordine ca la grădiniță, fiecare temă există
  assert.deepEqual(Fr.ORDINEA_AN, require('../server/idei-gradinita').ORDINEA_ANULUI);
  for (const l of Object.keys(Fr.PE_LUNI)) for (const id of Fr.PE_LUNI[l]) assert.ok(S.some((s) => s.id === id), `${l}: ${id}`);
  assert.equal(Fr.temaDupaData('2026-09-07'), 'la-gradinita');
  assert.equal(Fr.temaDupaData('2026-12-16'), 'iarna', 'miercuri → lunea ei (14 decembrie)');
  assert.equal(Fr.temaDupaData('2027-06-28'), 'scoala');
  assert.equal(Fr.temaDupaData('2027-07-19'), 'natura');
  // de vineri: săptămâna aceasta; luni–joi: cea trecută
  assert.deepEqual(Fr.saptamanaFisei('2027-01-08'), { luni: '2027-01-04', duminica: '2027-01-10', aceasta: true, urmatoareaVineri: '2027-01-08' });
  assert.equal(Fr.saptamanaFisei('2027-01-10').luni, '2027-01-04', 'duminică: tot săptămâna aceasta');
  assert.deepEqual(Fr.saptamanaFisei('2026-12-29'), { luni: '2026-12-21', duminica: '2026-12-27', aceasta: false, urmatoareaVineri: '2027-01-01' });

  for (const s of S) {
    const intrebari = Fr.intrebariLaMasa(s);
    assert.equal(intrebari.length, 3, `${s.id}: 3 întrebări la masă`);
    assert.equal(new Set(intrebari).size, 3, s.id);
    assert.ok(intrebari.every((q) => /\?$/.test(q.trim())), `${s.id}: sunt întrebări`);
    const pp = Fr.pentruParinte(s);
    assert.ok(pp.idei.length >= 4 && pp.idei.every((x) => x.idee && x.emoji), s.id);
    assert.ok(pp.weekend?.titlu && pp.weekend?.cum, s.id);
    for (const v of [3, 4, 5, 6]) {
      const f = Fr.fisa(s, v);
      assert.deepEqual(f, Fr.fisa(s, v), 'la fel la retipărire');
      assert.equal(f.intrebari.length, v === 3 ? 2 : 3, `${s.id}/${v}`);
      for (const q of f.intrebari) assert.ok(q.intrebare && q.variante.length >= 2 && q.raspuns, s.id);
      assert.equal(f.numara.length, 3);
      const [min, max] = Fr.NUMARAT[v];
      assert.equal(f.cercuri, max);
      assert.ok(f.numara.every((x) => x.n >= min && x.n <= max), `${s.id}/${v}: numără până la ${max}`);
      assert.equal(new Set(f.numara.map((x) => x.emoji)).size, 3);
      const { stanga, dreapta } = f.perechi;
      assert.equal(stanga.length, v === 3 ? 3 : 4);
      assert.equal(new Set(stanga).size, stanga.length);
      assert.deepEqual([...dreapta].sort(), [...stanga].sort(), 'aceleași desene');
      assert.ok(dreapta.every((x, i) => x !== stanga[i]), `${s.id}/${v}: nicio pereche una în dreptul celeilalte`);
      assert.ok(![...stanga, ...f.numara.map((x) => x.emoji)].some((e) => ['📅', '📆', '🗓️'].includes(e)), 'fără calendare cu scris în engleză');
    }
  }
  // rezumatul, în propoziții, fără note
  const r = Fr.rezumat({ total: 5, zile: ['2027-01-04', '2027-01-06'], povesti: [{ titlu: 'Ursulețul', n: 2 }], jocuri: [{ titlu: 'Puzzle-ul care sună', n: 1 }], picturi: [{ titlu: 'Pisica', n: 1 }], animale: 1, poienita: [{ emoji: '🌷', eticheta: 'Laleaua' }] }, 'Ilinca');
  assert.equal(r[0], 'Ilinca s-a jucat în aplicație 2 zile: luni și miercuri.');
  assert.match(r.join(' '), /„Ursulețul \(de 2 ori\)”/);
  assert.match(r.join(' '), /🌷 laleaua/);
  assert.doesNotMatch(r.join(' '), /notă|punct|loc(ul)? \d|mai bine decât/i);
  assert.match(Fr.rezumat({ total: 0 }, 'Ilinca')[0], /nu a folosit aplicația/);
});
