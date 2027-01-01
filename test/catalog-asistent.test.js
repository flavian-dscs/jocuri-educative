'use strict';
// 📚 Ce știe Kooli despre conținutul platformei: cifrele din catalog se potrivesc cu datele (numărate aici separat),
// uneltele întorc ce trebuie, bucla cu unelte se oprește, iar întrebările tipice din secțiunile mari (ÎR, PRIMII,
// biroul școlii) găsesc articolul potrivit și ajung la model.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.ANTHROPIC_API_KEY;
delete process.env.ASISTENT_MODEL; // Haiku, implicit: cererile merg pe messages.create, fără rezervă

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createApp } = require('../server/index');
const K = require('../server/catalog-asistent');
const A = require('../server/asistent');

const RAD = path.join(__dirname, '..');
const citeste = (rel) => fs.readFileSync(path.join(RAD, rel), 'utf8');

test('catalogul: cifrele se potrivesc cu datele platformei', async () => {
  const C = await K.construieste();
  // matematica la clasa a IV-a, numărată direct din programă
  const prog = JSON.parse(citeste('curriculum/programe/4-matematica.json'));
  const nMate4 = prog.unitati.reduce((s, u) => s + u.lectii.length, 0);
  assert.equal(nMate4, 46);
  const d = C.discipline.find((x) => x.clasa === 4 && x.materie === 'matematica' && x.tip === 'trunchi comun');
  assert.equal(d.lectii.length, nMate4);
  assert.equal(d.unitati.length, prog.unitati.length);
  // întrebările ei, din băncile lecțiilor
  const intrebari = prog.unitati.flatMap((u) => u.lectii).reduce((s, l) => {
    const b = JSON.parse(citeste(`public/intrebari/${l.id}.json`));
    return s + b.usor.length + b.normal.length + b.greu.length;
  }, 0);
  assert.equal(d.lectii.reduce((s, l) => s + l.intrebari.usor + l.intrebari.normal + l.intrebari.greu, 0), intrebari);
  // toate lecțiile din programă (trunchi comun + opționale)
  let toate = 0;
  for (const dir of ['curriculum/programe', 'curriculum/optionale'])
    for (const f of fs.readdirSync(path.join(RAD, dir))) toate += JSON.parse(citeste(`${dir}/${f}`)).unitati.reduce((s, u) => s + u.lectii.length, 0);
  assert.equal(C.discipline.reduce((s, x) => s + x.lectii.length, 0), toate);
  // lecțiile animate: lista din index.mjs
  const LISTA = (await import(require('node:url').pathToFileURL(path.join(RAD, 'public/js/lectii-animate/index.mjs')).href)).LISTA;
  assert.equal(C.animate.length, LISTA.length);
  // jocurile de la clasă și butoanele de acasă
  assert.equal(C.jocuri.scoala.length, require('../server/games').GAMES.length);
  const fam = citeste('public/js/familie.js');
  const corp = fam.slice(fam.indexOf('function jocuriCard('), fam.indexOf('\n}\n', fam.indexOf('function jocuriCard(')));
  assert.equal(C.jocuri.acasa.length, corp.split("class: 'f-joc ").length - 1);
  assert.ok(C.jocuri.acasa.some((g) => g.titlu === 'De-a meseriile'));
  // poveștile de noapte bună, meseriile, sălile muzeului
  const noapte = (citeste('public/js/noapte/index.js').match(/"id":"n\d-/g) || []).length + (citeste('public/js/povesti-noapte.js').match(/\bid: 'n\d+'/g) || []).length;
  assert.equal(C.noapte.pe.reduce((s, l) => s + l.length, 0) + C.noapte.scurte.length, noapte);
  assert.equal(C.meserii.lista.length, 25);
  assert.equal(C.meserii.niveluri, 50);
  assert.equal(C.muzeu.length, require('../server/muzeu').SALI.length);
  // rezumatul din promptul de sistem are cifrele
  assert.match(C.rezumat, /Matematică 46 de lecții în 9 unități, 4 ore\/săpt\. \(46 cu varianta Aprofundată, 46 și cu Completă\)/);
  assert.match(C.rezumat, new RegExp(`${C.jocuri.scoala.length} dintre ele se joacă și acasă|Jocurile la clasă \\(🎮 Jocuri, pe tablă\\): ${C.jocuri.scoala.length}`));
  assert.match(C.rezumat, /7\.408,19 lei/, 'textul din „Despre finanțare” (PRIMII)');
  assert.match(C.rezumat, /formată” de la 75%/, 'pragurile ÎR');
  assert.ok(C.rezumat.length < 40000, `rezumatul e prea lung: ${C.rezumat.length}`);
});

test('uneltele: lecții, întrebări, jocuri, conținut', async () => {
  const C = await K.construieste();
  const prog = JSON.parse(citeste('curriculum/programe/4-matematica.json'));
  let r = K.executa(C, 'cauta_lectii', { clasa: 4, materie: 'matematică' });
  assert.match(r, /^46 lecții găsite\./);
  assert.ok(r.includes(prog.unitati[0].lectii[0].titlu));
  assert.ok(r.includes('De bază + Aprofundată + Completă'));
  r = K.executa(C, 'cauta_lectii', { clasa: 4, text: 'cifrele romane' });
  assert.match(r, /Cifrele romane/);
  assert.match(K.executa(C, 'cauta_lectii', {}), /Disciplinele găsite/);
  assert.match(K.executa(C, 'cauta_lectii', { clasa: 1, materie: 'științe' }), /lecții animate potrivite/, 'la clasa I științele sunt în MEM');
  r = K.executa(C, 'statistici_intrebari', { clasa: 4, materie: 'matematica' });
  assert.match(r, /^Total: 7\.\d{3} întrebări la 46 lecții\./);
  assert.match(K.executa(C, 'lista_jocuri', { unde: 'scoala' }), /Escape Classroom \(toată clasa/);
  assert.match(K.executa(C, 'lista_jocuri', { unde: 'acasa' }), /De-a meseriile.*se descoperă singur după 12 lecții terminate/);
  assert.match(K.executa(C, 'lista_continut', { ce: 'muzeu' }), /Tyrannosaurus rex/);
  assert.match(K.executa(C, 'lista_continut', { ce: 'meserii' }), /Pădurar/);
  assert.match(K.executa(C, 'lista_continut', { ce: 'povesti_noapte', clasa: 4 }), /^clasa a IV-a \(\d+\):/);
  assert.match(K.executa(C, 'lista_continut', { ce: 'nimic' }), /Nu știu ce este/);
  assert.match(K.executa(C, 'necunoscuta', {}), /nu există/);
  // doar conținut: nimic din baza de date (utilizatori, elevi, școli)
  for (const u of K.UNELTE) assert.doesNotMatch(JSON.stringify(u), /elev(ul|ii) (din|clasei)|email|parol/i, u.name);
});

test('fără AI: întrebările „câte … sunt?” primesc cifra exactă', async () => {
  const C = await K.construieste();
  assert.equal(K._pentruTeste.clasaDin('cate lectii sunt la clasa a iv-a'), 4);
  assert.equal(K._pentruTeste.clasaDin('la clasa i'), 1);
  assert.equal(K._pentruTeste.clasaDin('la pregatitoare'), 0);
  assert.equal(K._pentruTeste.clasaDin('clasa a 3-a'), 3);
  let r = A.raspunsClasic('Câte lecții de matematică sunt la clasa a IV-a?');
  assert.match(r.text, /^La clasa a IV-a, Matematică are 46 de lecții, în 9 unități/);
  assert.match(r.text, /46 cu varianta Aprofundată, 46 și cu Completă/);
  r = A.raspunsClasic('Câte lecții animate sunt la clasa I?');
  assert.match(r.text, new RegExp(`La clasa I sunt ${C.animate.filter((a) => a.clasa === 1).length} de lecții animate`));
  assert.match(A.raspunsClasic('Câte jocuri sunt?').text, new RegExp(`sunt ${C.jocuri.scoala.length} jocuri`));
  assert.match(A.raspunsClasic('câte întrebări sunt la clasa a 3-a la română').text, /întrebări la clasa a III-a, la Limba și literatura română/);
  assert.match(A.raspunsClasic('Câte meserii sunt în De-a meseriile?').text, /25 de meserii/);
  // o întrebare fără „câte” merge tot la manual / ghid
  assert.equal(A.raspunsClasic('Cum semnează directorul pontajul?').titlu, 'Cum semnez pontajul ca director?');
});

test('secțiunile mari: întrebările tipice găsesc articolul potrivit (fără AI)', () => {
  const caz = {
    // ÎR și literație
    'Cum fac grupele pentru orele remediale?': 'Cum fac grupele de învățare remedială?',
    'Cum dau evaluarea inițială ÎR?': 'Cum dau evaluarea inițială pentru orele remediale (ÎR)?',
    'Cum fac planul individualizat PII?': 'Cum fac planul individualizat (PII) și fișa de progres a unui copil din ÎR?',
    'Cum dau tema de recuperare acasă?': 'Cum dau o temă de recuperare acasă unui copil din ÎR?',
    'Cum fac proba de citire fluentă?': 'Cum fac proba de citire fluentă de un minut?',
    'Unde e raportul ÎR al școlii pentru director?': 'Ce arată Raportul ÎR al școlii și cum îl tipăresc?',
    // Evaluarea Națională
    'Cum pregătesc clasa pentru Evaluarea Națională?': 'Cum pregătesc clasa pentru Evaluarea Națională?',
    'Cum trec punctajele de la Evaluarea Națională propriu-zisă?': 'Cum trec punctajele de la Evaluarea Națională propriu-zisă?',
    'Cum fac PII după Evaluarea Națională?': 'Cum fac planurile elevilor după Evaluarea Națională (PII)?',
    'Cum fac procesul-verbal cu părinții după Evaluarea Națională?': 'Cum informez părinții și fac procesul-verbal după Evaluarea Națională?',
    'Cum fac raportul școlii după Evaluarea Națională?': 'Cum fac raportul școlii după Evaluarea Națională?',
    'Cum fac raportul anual de evaluare la clasa pregătitoare?': 'Cum fac raportul anual de evaluare de la clasa pregătitoare sau de la clasa I?',
    'Cum fac raportul de evaluare la clasa I?': 'Cum fac raportul anual de evaluare de la clasa pregătitoare sau de la clasa I?',
    'Unde bifez competențele din Anexa 1 la CP?': 'Cum fac raportul anual de evaluare de la clasa pregătitoare sau de la clasa I?',
    // PRIMII
    'Ce este PRIMII?': 'Ce găsesc în secțiunea PRIMII?',
    'Cine poate alcătui echipa PRIMII?': 'Cum alcătuiesc echipa de proiect PRIMII?',
    'Cum trec o activitate PRIMII?': 'Cum trec o activitate PRIMII făcută cu elevii?',
    'Unde încarc documentele proiectului PRIMII?': 'Unde încarc documentele proiectului PRIMII (contractul, anexele, bugetul, graficul)?',
    'Unde e contractul de finanțare PRIMII?': 'Unde încarc documentele proiectului PRIMII (contractul, anexele, bugetul, graficul)?',
    'Cum cer un document generat în PRIMII?': 'Cum cer un document pentru proiect (📄 Documente pregătite)?',
    'Cum cer un document pregătit în PRIMII?': 'Cum cer un document pentru proiect (📄 Documente pregătite)?',
    // biroul școlii și contabilitatea
    'Cum trec orele la plata cu ora?': 'Cum trec orele plătite cu ora?',
    'Cine dă viza CFP?': 'Cine dă viza CFP și unde e registrul vizelor?',
    'Cum introduc bugetul în CAB?': 'Cum introduc bugetul pe articole și văd cât a rămas disponibil?',
    'Cum pregătesc plățile OPME?': 'Cum pregătesc plățile pentru Forexebug (OPME)?',
    'Cum țin evidența raportărilor Forexebug?': 'Cum țin evidența raportărilor din Forexebug?',
    'Cum trimit variabilele pentru salarii în EduSAL?': 'Cum pregătesc datele lunii pentru salarii (EduSAL)?',
    'Cum verific statul de plată din EduSAL?': 'Cum verific statul de plată primit din EduSAL?',
    'Unde încarc statele de plată și contractele?': 'Unde încarc statele de plată, contractele și celelalte documente ale biroului?',
    'Cum semnează directorul pontajul?': 'Cum semnez pontajul ca director?',
  };
  for (const [q, titlu] of Object.entries(caz)) assert.equal(A.raspunsClasic(q).titlu, titlu, q);
});

test('cu AI (client fals): tot manualul și catalogul în sistem, uneltele în buclă, bucla se oprește', async () => {
  const C = await K.construieste();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const url = `http://localhost:${server.address().port}/api/asistent`;
  const intreaba = async (text, ip) => {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': ip }, body: JSON.stringify({ public: 'scoala', mesaje: [{ rol: 'eu', text }] }) });
    return res.json();
  };
  const cereri = [];
  let raspunsuri = [];
  A.setClient({ messages: { create: async (c) => (cereri.push(structuredClone(c)), raspunsuri.shift()) } });
  try {
    // 1) modelul cere lecțiile, apoi răspunde
    raspunsuri = [
      { stop_reason: 'tool_use', content: [{ type: 'thinking', thinking: '' }, { type: 'tool_use', id: 'tu_1', name: 'cauta_lectii', input: { clasa: 4, materie: 'matematică' } }] },
      { stop_reason: 'end_turn', content: [{ type: 'text', text: 'La clasa a IV-a sunt **46** de lecții de matematică.' }] },
    ];
    let r = await intreaba('Ce lecții de matematică sunt la clasa a IV-a?', '10.2.0.1');
    assert.deepEqual([r.sursa, r.text], ['ai', 'La clasa a IV-a sunt 46 de lecții de matematică.']);
    assert.equal(cereri.length, 2);
    const [c1, c2] = cereri;
    assert.deepEqual(c1.tools.map((t) => t.name), ['cauta_lectii', 'statistici_intrebari', 'lista_jocuri', 'lista_continut']);
    assert.deepEqual(c1.system[0].cache_control, { type: 'ephemeral' });
    assert.equal(c1.system[0].text, c2.system[0].text, 'același prefix: se refolosește din cache');
    assert.deepEqual(c1.tools, c2.tools);
    assert.ok(c1.system[0].text.includes(C.rezumat), 'catalogul e în sistem');
    assert.equal(c1.tool_choice, undefined);
    assert.equal(c2.messages.length, 3, 'întrebarea, cererea modelului, rezultatul uneltei');
    assert.equal(c2.messages[1].role, 'assistant');
    assert.equal(c2.messages[1].content[0].type, 'thinking', 'răspunsul modelului se trimite înapoi întreg');
    const rez = c2.messages[2].content[0];
    assert.deepEqual([rez.type, rez.tool_use_id], ['tool_result', 'tu_1']);
    assert.match(rez.content, /^46 lecții găsite\./);

    // 2) un model care tot cere unelte: după MAX_PASI cereri se oprește (ultima fără unelte), iar Kooli răspunde clasic
    cereri.length = 0;
    const cereMereu = () => ({ stop_reason: 'tool_use', content: [{ type: 'tool_use', id: `tu_${cereri.length}`, name: 'lista_jocuri', input: { unde: 'acasa' } }] });
    raspunsuri = Array.from({ length: 10 }, cereMereu);
    r = await intreaba('Câte jocuri sunt acasă?', '10.2.0.2');
    assert.equal(cereri.length, A.MAX_PASI);
    assert.deepEqual(cereri.at(-1).tool_choice, { type: 'none' });
    assert.equal(r.sursa, 'clasic');
    assert.match(r.text, /jocuri/);

    // 3) întrebări tipice pe secțiunile mari: articolele lor sunt în sistem (tot manualul, pe capitole, cu rolurile)
    cereri.length = 0;
    raspunsuri = [{ stop_reason: 'end_turn', content: [{ type: 'text', text: 'Din ⏱️ Pontaj → Pontajul tuturor.' }] }];
    r = await intreaba('Cum semnez pontajul ca director?', '10.2.0.3');
    const sistem = cereri[0].system[0].text;
    for (const t of [
      '## Cum fac grupele de învățare remedială?', '## Cum fac planul individualizat (PII) și fișa de progres a unui copil din ÎR?', '## Cum fac proba de citire fluentă de un minut?', '## Ce arată Raportul ÎR al școlii și cum îl tipăresc?',
      '## Cum alcătuiesc echipa de proiect PRIMII?', '## Cum trec o activitate PRIMII făcută cu elevii?', 'PRIMII, fila „📘 Despre finanțare”', 'Coordonator grant',
      '## Cum trec orele plătite cu ora?', '## Cum urmăresc o cheltuială de la propunere la plată (ALOP)?', '## Cine dă viza CFP și unde e registrul vizelor?', '## Cum pregătesc plățile pentru Forexebug (OPME)?',
      '## Cum țin evidența raportărilor din Forexebug?', '## Cum pregătesc datele lunii pentru salarii (EduSAL)?', '## Cum fac un raport pe luni pentru contabilitate?', '## Cum semnez pontajul ca director?\n(Pentru: director)',
      '## Unde încarc statele de plată, contractele și celelalte documente ale biroului?', '# Capitolul: Biroul școlii', '## Ce știe Kooli, asistentul, și cum îl întreb?',
    ]) assert.ok(sistem.includes(t), `lipsește din ce știe Kooli: ${t}`);
    assert.equal(r.sursa, 'ai');
  } finally {
    A.setClient(null);
    server.close();
  }
});
