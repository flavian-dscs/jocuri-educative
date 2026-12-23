'use strict';
// PRIMII, „Documente generate”: ciorna cu Claude, DOAR pentru administratorii platformei. Fără rețea: un client fals.
//  - citirea .docx / .xlsx (arhive zip construite aici) și documentul Word scris din blocuri
//  - fără cheie: mesaj clar, nimic trimis; directorul: 403 peste tot; școala nu vede niciodată ciorna
//  - „✅ Trimite școlii”: ciorna devine documentul gata, școala îl descarcă
// Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.ANTHROPIC_API_KEY; // nicio cerere spre exterior în teste

const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const office = require('../server/office');

/** XML bine format: etichetele se închid în ordine (verificare simplă, fără bibliotecă). */
function xmlBineFormat(xml) {
  assert.match(xml, /^<\?xml [^>]*\?>/);
  const stiva = [];
  const corp = xml.replace(/^<\?xml [^>]*\?>/, '');
  for (const m of corp.matchAll(/<(\/?)([\w:.-]+)((?:\s+[\w:.-]+="[^"<]*")*)\s*(\/?)>|<|&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);)/gi)) {
    if (m[0] === '<') assert.fail(`„<” rătăcit: ${corp.slice(m.index, m.index + 40)}`);
    if (m[0] === '&') assert.fail(`„&” neescapat: ${corp.slice(m.index, m.index + 40)}`);
    if (m[4]) continue;
    if (m[1]) assert.equal(stiva.pop(), m[2], `închidere greșită: ${m[2]}`);
    else stiva.push(m[2]);
  }
  assert.deepEqual(stiva, [], 'etichete neînchise');
}

const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
function docxMic() {
  const doc = `<?xml version="1.0" encoding="UTF-8"?><w:document ${W}><w:body>
    <w:p><w:pPr><w:pStyle w:val="Titlu1"/></w:pPr><w:r><w:t>Raport de progres</w:t></w:r></w:p>
    <w:p><w:r><w:t xml:space="preserve">Școala: </w:t></w:r><w:r><w:rPr><w:b/></w:rPr><w:t>[nume] &amp; „județ”</w:t></w:r></w:p>
    <w:tbl><w:tblPr/><w:tr><w:tc><w:p><w:r><w:t>Activitate</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>Luna</w:t></w:r></w:p></w:tc></w:tr>
    <w:tr><w:tc><w:p><w:r><w:t>Ateliere</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>ianuarie</w:t></w:r><w:r><w:tab/><w:t>2026</w:t></w:r></w:p></w:tc></w:tr></w:tbl>
    <w:p><w:r><w:t>Director,</w:t></w:r></w:p></w:body></w:document>`;
  return office.scrieZip([
    { nume: '[Content_Types].xml', date: '<?xml version="1.0"?><Types/>' },
    { nume: 'word/document.xml', date: doc },
  ]);
}
function xlsxMic() {
  return office.scrieZip([
    { nume: 'xl/workbook.xml', date: '<?xml version="1.0"?><workbook xmlns:r="r"><sheets><sheet name="Buget &amp; plăți" sheetId="1" r:id="rId1"/></sheets></workbook>' },
    { nume: 'xl/_rels/workbook.xml.rels', date: '<?xml version="1.0"?><Relationships><Relationship Id="rId1" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Target="sharedStrings.xml"/></Relationships>' },
    { nume: 'xl/sharedStrings.xml', date: '<?xml version="1.0"?><sst><si><t>Cheltuială</t></si><si><t>Sumă</t></si><si><r><t>Ateliere </t></r><r><t>ș/ț</t></r></si></sst>' },
    { nume: 'xl/worksheets/sheet1.xml', date: '<?xml version="1.0"?><worksheet><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c></row><row r="2"><c r="A2" t="s"><v>2</v></c><c r="B2"><v>1500.5</v></c><c r="D2" t="inlineStr"><is><t>notă</t></is></c></row><row r="3"/></sheetData></worksheet>' },
  ]);
}

test('Office: textul din .docx și .xlsx, arhivele stricate, documentul Word scris din blocuri', async () => {
  const t = await office.textDocx(docxMic());
  assert.match(t, /^# Raport de progres$/m, 'titlul („Titlu1” în Wordul românesc)');
  assert.match(t, /^Școala: \[nume\] & „județ”$/m);
  assert.match(t, /^\| Activitate \| Luna \|$/m);
  assert.match(t, /^\| Ateliere \| ianuarie 2026 \|$/m);
  assert.match(t, /Director,\s*$/);
  const x = await office.textXlsx(xlsxMic());
  assert.match(x, /### Foaia „Buget & plăți”/);
  assert.match(x, /^Cheltuială\tSumă$/m);
  assert.match(x, /^Ateliere ș\/ț\t1500\.5\t\tnotă$/m, 'celulele la coloana lor, cu Tab');
  await assert.rejects(office.textDocx(Buffer.from('nu e zip, doar text oarecare')), office.ZipEroare);
  await assert.rejects(office.textDocx(xlsxMic()), /word\/document\.xml/);

  const doc = {
    titlu: 'Raport trimestrial – Școala „Ion Creangă”',
    blocuri: [
      { tip: 'titlu', nivel: 1, text: '1. Date generale' },
      { tip: 'paragraf', text: 'Perioada: [de completat: luna] & <martie> "2026"\u0007' },
      { tip: 'lista', elemente: ['ateliere', 'tabără'] },
      { tip: 'lista_numerotata', elemente: ['unu', 'doi'] },
      { tip: 'tabel', antet: ['Nr.', 'Activitate'], randuri: [['1', 'Ateliere'], ['2']] },
      { tip: 'necunoscut', text: 'tot paragraf' },
    ],
  };
  const buf = office.construiesteDocx(doc);
  const z = office.citesteZip(buf);
  for (const n of ['[Content_Types].xml', '_rels/.rels', 'word/document.xml', 'word/styles.xml', 'word/numbering.xml', 'word/_rels/document.xml.rels', 'docProps/core.xml']) {
    assert.ok(z.intrari.has(n), `lipsește ${n}`);
    xmlBineFormat((await z.date(n)).toString('utf8'));
  }
  const xml = (await z.date('word/document.xml')).toString('utf8');
  assert.match(xml, /<w:pStyle w:val="Title"\/>/);
  assert.match(xml, /<w:pStyle w:val="Heading1"\/>/);
  assert.match(xml, /<w:highlight w:val="yellow"\/><\/w:rPr><w:t xml:space="preserve">\[de completat: luna\]/, '„[de completat]” evidențiat');
  assert.match(xml, /&amp; &lt;martie&gt; &quot;2026&quot;/);
  assert.ok(!xml.includes('\u0007'), 'caracterele de control nu intră în XML');
  assert.match(xml, /<w:tblHeader\/>/);
  assert.equal((xml.match(/<w:numId w:val="1"\/>/g) || []).length, 2, 'bulinele');
  assert.equal((xml.match(/<w:numId w:val="2"\/>/g) || []).length, 2, 'lista numerotată');
  // documentul scris se citește înapoi
  const inapoi = await office.textDocx(buf);
  assert.match(inapoi, /^# Raport trimestrial – Școala „Ion Creangă”$/m);
  assert.match(inapoi, /^\| 2 \|  \|$/m, 'rândul scurt e completat cu celule goale');
  assert.match(inapoi, /tot paragraf/);
  // dacă există Python, și zipfile + minidom confirmă arhiva (CRC-uri) și XML-ul
  let py = null;
  try {
    execFileSync('python3', ['-c', 'import zipfile, xml.dom.minidom'], { stdio: 'ignore' });
    py = 'python3';
  } catch {
    py = null;
  }
  if (py) {
    const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'docx-')), 'ciorna.docx');
    fs.writeFileSync(f, buf);
    const out = execFileSync(py, ['-I', '-c', 'import sys, zipfile, xml.dom.minidom\nz = zipfile.ZipFile(sys.argv[1])\nassert z.testzip() is None\nfor n in z.namelist(): xml.dom.minidom.parseString(z.read(n))\nprint(len(z.namelist()))', f]).toString().trim();
    assert.equal(out, '7');
  }
});

test('PRIMII: ciorna cu AI, doar pentru administratori (client fals, fără rețea)', async () => {
  const { createApp, ensureSuperadmin } = require('../server/index');
  const { seedDemo } = require('../server/seed-demo');
  const { one, run } = require('../server/db');
  const generare = require('../server/primii-generare');
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body, raw) => {
      const headers = { cookie, 'Content-Type': raw ? 'application/octet-stream' : 'application/json', ...(raw ? { 'X-Incarcare': '1' } : {}) };
      const res = await fetch(root + '/api' + url, { method, headers, body: raw || (body && JSON.stringify(body)) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const ct = res.headers.get('content-type') || '';
      return { status: res.status, headers: res.headers, body: ct.includes('json') ? await res.json() : Buffer.from(await res.arrayBuffer()) };
    };
  };
  const dir = sesiune();
  const adm = sesiune();
  const qs = (o) => new URLSearchParams(o).toString();
  try {
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    assert.equal((await dir('POST', '/auth/login', { email: 'director@scoala-demo.ro', password: 'demo1234' })).status, 200);
    assert.equal((await adm('POST', '/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' })).status, 200);

    // documentele proiectului: contractul (PDF), bugetul (Excel), o anexă în formatul vechi (.doc)
    const pdf = Buffer.concat([Buffer.from('%PDF-1.4\n'), Buffer.alloc(2000, 32)]);
    assert.equal((await dir('POST', `/orgs/${org}/primii/documente?nume=contract.pdf&categorie=contract`, null, pdf)).status, 201);
    assert.equal((await dir('POST', `/orgs/${org}/primii/documente?nume=buget.xlsx&categorie=buget`, null, xlsxMic())).status, 201);
    const ole = Buffer.concat([Buffer.from([0xd0, 0xcf, 0x11, 0xe0]), Buffer.alloc(600)]);
    assert.equal((await dir('POST', `/orgs/${org}/primii/documente?nume=${encodeURIComponent('Anexa 2.doc')}&categorie=anexe`, null, ole)).status, 201);
    // cererea școlii: modelul e un document Word
    let r = await dir('POST', `/orgs/${org}/primii/cereri?${qs({ nume: 'model raport.docx', titlu: 'Raportul de progres', nota: 'Trimestrul I.' })}`, null, docxMic());
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const id = r.body.cerere.id;

    // ---------- fără cheie: nimic trimis, mesaj clar ----------
    generare.setClient(null);
    r = await adm('GET', '/platform/primii/cereri');
    assert.equal(r.body.ai.activ, false);
    assert.equal(r.body.ai.limita, generare.LIMITA_ZI);
    r = await adm('POST', `/platform/primii/cereri/${id}/genereaza`, {});
    assert.equal(r.status, 503);
    assert.match(r.body.error, /ANTHROPIC_API_KEY/);
    assert.equal(one('SELECT generare_stare FROM primii_cereri WHERE id = ?', id).generare_stare, null);

    // ---------- clientul fals (ține minte cererea; răspunsul îl dăm noi, când vrem) ----------
    const cereri = [];
    let raspunsul = null;
    let elibereaza;
    let poarta = Promise.resolve();
    const flux = (cale) => (params, opts) => {
      cereri.push({ cale, params, opts });
      return {
        finalMessage: async () => {
          await poarta;
          if (raspunsul instanceof Error) throw raspunsul;
          return raspunsul;
        },
      };
    };
    const fals = { beta: { messages: { stream: flux('beta') } }, messages: { stream: flux('simplu') } };
    generare.setClient(fals);
    const doc = {
      titlu: 'Raportul de progres – trimestrul I',
      blocuri: [
        { tip: 'titlu', nivel: 1, text: 'Activități', elemente: [], antet: [], randuri: [] },
        { tip: 'tabel', nivel: 0, text: '', elemente: [], antet: ['Activitate', 'Luna'], randuri: [['Ateliere', 'ianuarie 2026']] },
        { tip: 'paragraf', nivel: 0, text: 'Director, [de completat]', elemente: [], antet: [], randuri: [] },
      ],
      observatii: ['Lipsește numărul contractului.'],
    };
    raspunsul = { stop_reason: 'end_turn', model: generare.MODEL, parsed_output: doc, usage: { input_tokens: 1200, output_tokens: 800 } };
    poarta = new Promise((ok) => (elibereaza = ok));

    // directorul nu are acces la nimic din generare
    assert.equal((await dir('POST', `/platform/primii/cereri/${id}/genereaza`, {})).status, 403);
    assert.equal((await dir('GET', `/platform/primii/cereri/${id}/generare`)).status, 403);
    assert.equal((await dir('GET', `/platform/primii/cereri/${id}/ciorna`)).status, 403);
    assert.equal((await dir('POST', `/platform/primii/cereri/${id}/ciorna/trimite`, {})).status, 403);
    assert.equal(cereri.length, 0);

    r = await adm('POST', `/platform/primii/cereri/${id}/genereaza`, {});
    assert.equal(r.status, 202, JSON.stringify(r.body));
    assert.equal(r.body.generare.stare, 'lucru');
    // o singură generare odată pe cerere
    assert.equal((await adm('POST', `/platform/primii/cereri/${id}/genereaza`, {})).status, 409);
    r = await adm('GET', `/platform/primii/cereri/${id}/generare`);
    assert.equal(r.body.generare.stare, 'lucru');
    assert.equal(r.body.stare, 'in_lucru', 'cererea trece la „În lucru”');
    assert.equal((await adm('POST', `/platform/primii/cereri/${id}/ciorna/trimite`, {})).status, 404, 'încă nu e ciornă');
    // școala vede doar „În lucru”: niciun câmp despre AI sau ciornă
    r = await dir('GET', `/orgs/${org}/primii/cereri`);
    assert.equal(r.body.ai_activ, false, 'școala nu are AI, nici cu cheia pe server');
    const laScoala = r.body.cereri.find((x) => x.id === id);
    assert.equal(laScoala.stare, 'in_lucru');
    assert.ok(!/ciorna|generare/.test(JSON.stringify(r.body)), 'școala nu vede ciorna sau generarea');

    elibereaza();
    await generare.toateGata();
    // ce a primit Claude: PDF-ul ca document, Word/Excel ca text, formatul vechi lăsat deoparte (spus în cerere)
    assert.equal(cereri.length, 1);
    const { params, opts } = cereri[0];
    assert.ok(opts.signal instanceof AbortSignal, 'cu oprire după 3 minute');
    assert.equal(params.model, generare.MODEL);
    assert.equal(params.output_config.format.type, 'json_schema');
    assert.match(params.system, /\[de completat\]/);
    assert.match(params.system, /IBAN/);
    const continut = params.messages[0].content;
    const pdfuri = continut.filter((b) => b.type === 'document'); // și documentele din demo
    assert.ok(pdfuri.every((b) => b.source.type === 'base64' && b.source.media_type === 'application/pdf'));
    assert.ok(Buffer.from(pdfuri[0].source.data, 'base64').equals(pdf), 'contractul întâi (documentele de bază, în ordine)');
    assert.match(pdfuri[0].title, /^Contractul de finanțare: .*\(contract\.pdf\)$/);
    const texte = continut.filter((b) => b.type === 'text').map((b) => b.text);
    assert.match(texte[0], /^<document nume="model raport.docx" rol="Modelul/);
    assert.match(texte[0], /\| Ateliere \| ianuarie 2026 \|/);
    assert.ok(texte.some((t) => /Foaia „Buget & plăți”/.test(t)), 'bugetul din Excel, ca text');
    assert.match(texte.at(-1), /Raportul de progres/);
    assert.match(texte.at(-1), /Trimestrul I\./);
    assert.match(texte.at(-1), /Anexa 2\.doc: format vechi/);

    // ciorna: doar la administrator
    r = await adm('GET', `/platform/primii/cereri/${id}/generare`);
    assert.equal(r.body.generare.stare, 'gata', JSON.stringify(r.body));
    assert.equal(r.body.ciorna.nume, 'Raportul de progres – trimestrul I.docx');
    assert.deepEqual(r.body.generare.note.observatii, ['Lipsește numărul contractului.']);
    assert.ok(r.body.generare.note.lasate.some((x) => /Anexa 2\.doc/.test(x)), 'administratorul vede ce a rămas pe dinafară');
    r = await adm('GET', '/platform/primii/cereri');
    assert.equal(r.body.cereri.find((x) => x.id === id).ciorna.nume, 'Raportul de progres – trimestrul I.docx');
    r = await adm('GET', `/platform/primii/cereri/${id}/ciorna`);
    assert.equal(r.status, 200);
    assert.equal(r.headers.get('content-type'), office.MIME_DOCX);
    const ciorna = r.body;
    const textCiorna = await office.textDocx(ciorna);
    assert.match(textCiorna, /^# Activități$/m);
    assert.match(textCiorna, /\| Ateliere \| ianuarie 2026 \|/);
    const jurnal = one("SELECT details FROM activity_log WHERE action = 'cerere de document PRIMII: ciornă generată cu AI' ORDER BY id DESC LIMIT 1");
    assert.deepEqual(JSON.parse(jurnal.details).tokeni, { intrare: 1200, iesire: 800 });
    // școala tot nu vede nimic: nici în listă, nici documentul gata
    r = await dir('GET', `/orgs/${org}/primii/cereri`);
    assert.ok(!/ciorna|generare|trimestrul I\.docx/.test(JSON.stringify(r.body)));
    assert.equal(r.body.cereri.find((x) => x.id === id).rezultat, null);
    assert.equal((await dir('GET', `/orgs/${org}/primii/cereri/${id}/rezultat`)).status, 404);
    assert.equal((await dir('GET', `/orgs/${org}/primii/cereri/${id}/ciorna`)).status, 404, 'școala nu are adresă pentru ciornă');

    // „✅ Trimite școlii”: ciorna devine documentul gata
    r = await adm('POST', `/platform/primii/cereri/${id}/ciorna/trimite`, {});
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.stare, 'gata');
    r = await dir('GET', `/orgs/${org}/primii/cereri`);
    const gata = r.body.cereri.find((x) => x.id === id);
    assert.equal(gata.stare, 'gata');
    assert.equal(gata.rezultat.nume, 'Raportul de progres – trimestrul I.docx');
    r = await dir('GET', `/orgs/${org}/primii/cereri/${id}/rezultat`);
    assert.equal(r.status, 200);
    assert.ok(r.body.equals(ciorna));

    // ---------- erorile rămân scrise pentru administrator ----------
    const urm = async (rasp) => {
      raspunsul = rasp;
      poarta = Promise.resolve();
      const x = await adm('POST', `/platform/primii/cereri/${id}/genereaza`, {});
      assert.equal(x.status, 202, JSON.stringify(x.body));
      await generare.toateGata();
      return (await adm('GET', `/platform/primii/cereri/${id}/generare`)).body;
    };
    let g = await urm({ stop_reason: 'max_tokens', parsed_output: null, usage: {} });
    assert.equal(g.generare.stare, 'eroare');
    assert.match(g.generare.eroare, /prea lung/);
    assert.ok(g.ciorna, 'ciorna de dinainte rămâne');
    g = await urm(Object.assign(new Error('rate'), { status: 429 }));
    assert.match(g.generare.eroare, /ocupat/);
    g = await urm({ stop_reason: 'refusal', usage: {} });
    assert.match(g.generare.eroare, /refuzat/);
    // contul fără modelul de rezervă (400 la cererea beta): se trece pe cererea simplă
    const n = cereri.length;
    fals.beta.messages.stream = (p, o) => (cereri.push({ cale: 'beta', params: p, opts: o }), { finalMessage: async () => { throw Object.assign(new Error('fallbacks'), { status: 400 }); } });
    g = await urm({ stop_reason: 'end_turn', parsed_output: doc, usage: {} });
    assert.equal(g.generare.stare, 'gata', JSON.stringify(g));
    assert.deepEqual(cereri.slice(n).map((c) => c.cale), ['beta', 'simplu']);

    // limita pe zi (PRIMII_LIMITA_ZI)
    for (let i = one("SELECT COUNT(*) AS n FROM activity_log WHERE action = 'cerere de document PRIMII: generare cu AI pornită' AND created_at >= date('now')").n; i < generare.LIMITA_ZI; i++)
      run("INSERT INTO activity_log (action) VALUES ('cerere de document PRIMII: generare cu AI pornită')");
    r = await adm('POST', `/platform/primii/cereri/${id}/genereaza`, {});
    assert.equal(r.status, 429);
    assert.match(r.body.error, /PRIMII_LIMITA_ZI/);
    assert.equal((await adm('GET', '/platform/primii/cereri')).body.ai.azi, generare.LIMITA_ZI);
  } finally {
    generare.setClient(null);
    server.close();
  }
});
