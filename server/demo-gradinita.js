'use strict';
// 🧸 Grădinița demo, pentru prezentări: trei grupe cu copii inventați, prezența ultimelor două săptămâni, alergii, meniul,
// anunțuri și cereri de la părinți. O face (sau îi reface datele) administratorul platformei, din portalul grădiniței.
// Se deschide și cu comutatorul GRADINITA oprit (organizația are demo = 1). Numele sunt inventate.
const crypto = require('node:crypto');
const { all, one, run } = require('./db');
const G = require('./gradinita');
const H = require('./gradinita-hrana');
const S = require('./gradinita-seara');
const AC = require('./gradinita-acorduri'); // ✍️ acordurile părinților
const SM = require('./gradinita-stimulent'); // 💶 stimulentul, „Masă sănătoasă”, 🚀 trusa de pornire
require('./after-school'); // 🚪 tabelele sosirii și plecării (as_persoane), comune cu after-school-ul
const { hashPassword } = require('./auth');

const NUME_ORG = 'Grădinița demo „Ursuleții”';
const GRUPE = [
  { nume: 'Grupa mică „Buburuzele”', nivel: 'mica', program: 'prelungit', varsta: 3, educatoare: 'Elena Mureșan', ajutor: [{ nume: 'Doina Rusu', rol: 'ingrijitoare' }] },
  { nume: 'Grupa mijlocie „Fluturașii”', nivel: 'mijlocie', program: 'normal', varsta: 4, educatoare: 'Ioana Dobre', ajutor: [{ nume: 'Mariana Tudor', rol: 'ingrijitoare' }, { nume: 'Andrei Vlad', rol: 'sprijin' }] },
  { nume: 'Grupa mare „Albinuțele”', nivel: 'mare', program: 'prelungit', varsta: 5, educatoare: 'Maria Stancu', ajutor: [{ nume: 'Florica Neagu', rol: 'ingrijitoare' }] },
];
const PRENUME = ['Ana', 'Matei', 'Sofia', 'David', 'Maria', 'Luca', 'Ilinca', 'Tudor', 'Eva', 'Andrei', 'Daria', 'Victor', 'Irina', 'Mihai', 'Clara', 'Radu', 'Ioana', 'Vlad', 'Alesia', 'Ștefan', 'Bianca', 'Rareș', 'Natalia', 'Petru', 'Carla', 'Sebastian', 'Emma', 'Toma', 'Yasmina', 'Filip', 'Alma', 'Bogdan', 'Sara', 'Cristian', 'Iris', 'Teodor'];
const MAME = ['Andreea', 'Cristina', 'Raluca', 'Simona', 'Oana', 'Laura'];
const TATI = ['Mihai', 'Adrian', 'Cosmin', 'Dan', 'Florin', 'Sorin'];
const NUME = ['Popa', 'Ionescu', 'Stan', 'Dumitru', 'Moldovan', 'Lungu', 'Barbu', 'Nistor', 'Toma', 'Rusu', 'Marin', 'Ene'];

// numere „aleatoare” care ies la fel la fiecare refacere
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

function organizatia() {
  let o = one("SELECT * FROM organizations WHERE type = 'gradinita' AND demo = 1 AND name = ?", NUME_ORG);
  if (!o) {
    const id = Number(run("INSERT INTO organizations (name, city, county, type, demo) VALUES (?, 'Brașov', 'Brașov', 'gradinita', 1)", NUME_ORG).lastInsertRowid);
    o = one('SELECT * FROM organizations WHERE id = ?', id);
  }
  return o;
}
function educatoare(org, nume, i) {
  const email = `educatoare${i + 1}@gradinita.demo.skoolplay.ro`;
  let u = one('SELECT * FROM users WHERE email = ?', email);
  if (!u) u = one('SELECT * FROM users WHERE id = ?', Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", email, nume, hashPassword(crypto.randomBytes(18).toString('base64url'))).lastInsertRowid));
  run("UPDATE users SET acord_la = COALESCE(acord_la, datetime('now')) WHERE id = ?", u.id); // cont inventat, ca la școala demo: intră din bara demo fără pagina de acord
  run("INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, 'profesor') ON CONFLICT DO UPDATE SET active = 1, role = 'profesor'", org.id, u.id);
  return u;
}

function refa(admin) {
  seed = 7;
  const org = organizatia();
  require('./structuri').leagaDemo(org.id); // 🏫 structura școlii demo: directorul și secretariatul ei o văd din contul lor
  run('DELETE FROM gr_grupe WHERE org_id = ?', org.id);
  run('DELETE FROM gr_copii WHERE org_id = ?', org.id);
  run('DELETE FROM gr_anunturi WHERE org_id = ?', org.id);
  run('DELETE FROM gr_meniu WHERE org_id = ?', org.id);
  run('DELETE FROM gr_cereri WHERE org_id = ?', org.id);
  run('DELETE FROM gr_acorduri WHERE org_id = ?', org.id);
  run('DELETE FROM gr_pornire WHERE org_id = ?', org.id);
  for (const t of ['gr_hrana_plata', 'gr_hrana_luna', 'gr_hrana_corectie', 'gr_zile_libere', 'gr_hrana_setari']) run(`DELETE FROM ${t} WHERE org_id = ?`, org.id);
  const azi = G.azi();
  const zile = [];
  for (let d = G.ziPlus(azi, -1); zile.length < 10; d = G.ziPlus(d, -1)) if (![0, 6].includes(new Date(`${d}T12:00:00Z`).getUTCDay())) zile.push(d);
  let k = 0;
  GRUPE.forEach((x, gi) => {
    const ed = educatoare(org, x.educatoare, gi);
    const gr = G.salveazaGrupa({ id: org.id }, { nume: x.nume, nivel: x.nivel, program: x.program, educatoare: [ed.id], ajutor: x.ajutor || [] }); // 👥 echipa grupei: și îngrijitoarea (și profesorul de sprijin)
    const grupa = one('SELECT * FROM gr_grupe WHERE id = ?', gr.id);
    const copii = [];
    for (let i = 0; i < 12; i++, k++) copii.push(G.adaugaCopil({ id: org.id }, grupa, { prenume: PRENUME[k % PRENUME.length], nume: NUME[(k * 5) % NUME.length], varsta: x.varsta + (rnd() < 0.3 ? 1 : 0) }));
    // 🚪 cine poate veni după copil: mama și tatăl (numele inventate); la un copil, și bunica, adăugată de familie
    copii.forEach((c, ci) => {
      run("INSERT INTO as_persoane (copil_id, nume, relatie, telefon, created_by) VALUES (?, ?, 'mama', '', ?), (?, ?, 'tata', '', ?)", c.id, `${MAME[ci % MAME.length]} ${c.nume}`, ed.id, c.id, `${TATI[(ci + 3) % TATI.length]} ${c.nume}`, ed.id);
      if (ci === 0) run("INSERT INTO as_persoane (copil_id, nume, relatie, de_familie) VALUES (?, ?, 'bunica', 1)", c.id, `Elena ${c.nume}`);
      if (ci === 1 || ci === 6) run('UPDATE gr_copii SET ora_sosire = ? WHERE id = ?', ci === 1 ? '08:00' : '08:30', c.id); // ⏰ ora obișnuită de sosire (azi nu e notat încă)
    });
    // prezența: cele mai multe zile prezenți; un copil din fiecare grupă lipsește ultimele 4 zile (aviz la revenire)
    for (const c of copii) for (const [zi_i, zi] of zile.entries()) {
      const lipsa = (c === copii[2] && zi_i < 4) || rnd() < 0.08;
      run('INSERT INTO gr_prezenta (copil_id, zi, prezent, motiv) VALUES (?, ?, ?, ?)', c.id, zi, lipsa ? 0 : 1, lipsa ? (c === copii[2] ? 'boala' : 'familie') : null);
    }
    for (const zi of zile) run('INSERT INTO gr_zi_notata (grupa_id, zi, notat_de) VALUES (?, ?, ?)', grupa.id, zi, ed.id);
    // alergii (date de sănătate: le văd doar directorul și educatoarea grupei)
    const alergii = [['lapte', 'Intoleranță la lactoză: lapte vegetal la micul dejun.'], ['oua', ''], ['arahide,nuci', 'Alergie severă: are la grădiniță tratamentul de urgență, după planul de la medic.']];
    run('INSERT INTO gr_alergii (copil_id, alergeni, nota, actualizat_de) VALUES (?, ?, ?, ?)', copii[(gi * 3 + 1) % 12].id, alergii[gi][0], alergii[gi][1], ed.id);
    // anunțuri și cereri
    const a1 = G.anuntNou(ed, { id: org.id }, grupa.id, { titlu: 'Serbarea de iarnă', text: 'Vineri, la ora 10, serbarea de iarnă a grupei. Copiii vin îmbrăcați în alb. Vă așteptăm cu drag!', important: true });
    G.anuntNou(ed, { id: org.id }, grupa.id, { titlu: 'Tema săptămânii: Animalele iarna', text: 'Săptămâna aceasta vorbim despre animalele care dorm iarna. Acasă puteți căuta împreună urme de păsări în zăpadă.' });
    for (const c of copii.slice(0, 7)) run('INSERT INTO gr_anunt_citit (anunt_id, copil_id) VALUES (?, ?)', a1, c.id);
    // 🗺️ planul anului: ordinea propusă, cu primele săptămâni bifate „✓ Am terminat” (se aprind pe „Harta anului”)
    const facute = [13, 14, 15][gi] ?? 12;
    require('./plan-gradinita').ordinePropusa().forEach((id, i) => run("INSERT INTO gr_plan (grupa_id, slot, saptamana_id, facut, facut_la) VALUES (?, ?, ?, ?, CASE WHEN ? THEN datetime('now', ?) END)",
      grupa.id, i + 1, id, i < facute ? 1 : 0, i < facute ? 1 : 0, `-${(facute - i) * 7} days`));
    const absent = one('SELECT * FROM gr_copii WHERE id = ?', copii[2].id);
    G.cerereNoua(absent, { tip: 'absenta', de: zile[3], pana: azi, text: 'Are febră, stă acasă câteva zile. Vă anunțăm când revine.', semnatura: 'Mama' });
    // o învoire pentru următoarea zi de grădiniță (se vede la „🍲 Porțiile pentru mâine”)
    const maine = H.urmatoareaZi(org.id, azi);
    G.cerereNoua(one('SELECT * FROM gr_copii WHERE id = ?', copii[8].id), { tip: 'invoire', de: maine, pana: maine, text: 'Mergem la controlul medical, vine poimâine.', semnatura: 'Mama' });
    G.cerereNoua(one('SELECT * FROM gr_copii WHERE id = ?', copii[5].id), { tip: 'preluare', text: 'Azi îl ia bunica, Maria Rusu, la ora 16.', semnatura: 'Tata' });
  });
  run("UPDATE gr_cereri SET created_at = datetime('now', '-1 hour') WHERE org_id = ?", org.id);
  const ed1 = one("SELECT user_id AS id FROM org_members WHERE org_id = ? AND role = 'profesor' LIMIT 1", org.id);
  G.anuntNou(admin || ed1, { id: org.id }, null, { titlu: 'Vacanța de iarnă', text: 'Grădinița are program redus între sărbători. Grupele cu program prelungit funcționează după anunțul fiecărei educatoare.', important: false });
  // meniul săptămânii acesteia și al celei viitoare
  const MENIU = [
    ['Lapte cu cereale, pâine cu unt și miere', 'lapte,gluten', 'Măr', '', 'Supă de legume, piept de pui cu orez', 'telina', 'Iaurt cu biscuiți', 'lapte,gluten'],
    ['Omletă, pâine, ceai de tei', 'oua,gluten', 'Banană', '', 'Ciorbă de perișoare, piure cu chiftele', 'oua,gluten,telina', 'Plăcintă cu brânză', 'lapte,gluten,oua'],
    ['Griș cu lapte', 'lapte,gluten', 'Pară', '', 'Supă cremă de dovleac, tocăniță de legume', 'telina', 'Fructe de sezon', ''],
    ['Pâine cu brânză și roșii, ceai', 'lapte,gluten', 'Morcov', '', 'Ciorbă de legume, pește cu cartofi', 'peste,telina', 'Prăjitură cu nucă', 'gluten,oua,nuci'],
    ['Cozonac, lapte', 'lapte,gluten,oua', 'Mandarine', '', 'Supă de găină cu tăiței, mâncare de mazăre', 'gluten,oua,telina', 'Budincă', 'lapte'],
  ];
  for (const sapt of [0, 7]) {
    const luni = G.ziPlus(G.luniDin(azi), sapt);
    MENIU.forEach((m, i) => {
      const zi = G.ziPlus(luni, i);
      [['mic_dejun', 0], ['gustare', 2], ['pranz', 4], ['gustare_dupa', 6]].forEach(([masa, j]) => run('INSERT INTO gr_meniu (org_id, zi, masa, fel, alergeni) VALUES (?, ?, ?, ?, ?)', org.id, zi, masa, m[j], m[j + 1]));
    });
  }
  // 🌙 raportul de seară de ieri, trimis la primii doi copii ai fiecărei grupe
  const ieri = zile[0];
  for (const gr of all('SELECT * FROM gr_grupe WHERE org_id = ? AND activ = 1', org.id)) {
    run('INSERT OR REPLACE INTO gr_seara_grupa (grupa_id, zi, tema, activitati) VALUES (?, ?, ?, ?)', gr.id, ieri, 'Animalele iarna', 'Am citit povestea „Mănușa”, am făcut urme de animale în făină și am cântat „Iarna pe uliță”.');
    for (const c of G.copiiGrupei(gr.id).slice(0, 2)) {
      const v = { stare: 'vesel', masa: 'tot', somn: gr.program === 'normal' ? null : 'dormit', bife: ['participat', 'joaca'], nota: '' };
      const p = S.sablon(gr, c, v, { tema: 'Animalele iarna', activitati: 'am citit povestea „Mănușa” și am făcut urme de animale în făină' });
      run(`INSERT INTO gr_seara (org_id, grupa_id, copil_id, zi, stare, masa, somn, bife, text, intrebari, joc, trimis_la, trimis_json)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now', '-14 hours'), ?)`, org.id, gr.id, c.id, ieri, v.stare, v.masa, v.somn, JSON.stringify(v.bife), p.text, JSON.stringify(p.intrebari), p.joc,
      JSON.stringify({ stare: v.stare, masa: v.masa, somn: v.somn, bife: v.bife, nota: '', text: p.text, intrebari: p.intrebari, joc: p.joc }));
    }
  }
  // 🍲 hrana: tarifele (doar programul prelungit are masa de prânz în demo), regula reportului și o zi liberă
  H.salveazaSetari(admin || ed1, org.id, { tarif_normal: '', tarif_prelungit: '18,00', tarif_saptamanal: '', report: 'anuntate', ora_limita: '09:00', nota: 'Hotărârea CA nr. 4 din 10 septembrie (demo)' });
  const an = Number(azi.slice(0, 4));
  for (const [zi, motiv] of [[`${an}-12-01`, 'Ziua Națională'], [`${an}-12-25`, 'Sărbătoare legală'], [`${an}-12-26`, 'Sărbătoare legală'], [`${an}-01-01`, 'Anul Nou'], [`${an}-01-02`, 'Anul Nou'], [`${an}-06-01`, 'Ziua Copilului']]) {
    if (![0, 6].includes(new Date(`${zi}T12:00:00Z`).getUTCDay())) run('INSERT OR IGNORE INTO gr_zile_libere (org_id, zi, motiv) VALUES (?, ?, ?)', org.id, zi, motiv);
  }
  require('./gradinita-observatii').demo(org); // 📓 observații, 📋 fișa inițială la grupa mare, 📝 o ciornă de raport
  acorduriDemo(admin || ed1, org);
  require('./gradinita-pastrare').demo(org); // 📦 un copil plecat în iunie, cu arhiva păstrată
  require('./gradinita-sanatate').demo(org); // 🩹 trei incidente mici, 💊 un sirop de dat la 12:30
  require('./reinscrieri').demo(org); // 🔁 reînscrierile pentru anul următor: în curs, răspunsuri amestecate
  return { id: org.id, name: org.name };
}

// ✍️ acordurile (răspunsuri amestecate: da, nu, nedate; la ieșiri textul s-a schimbat după primele răspunsuri),
// 💶 copiii bifați pentru stimulent și „Masă sănătoasă”, 🚀 trusa de pornire aproape gata (linkurile: două grupe din trei)
function acorduriDemo(user, org) {
  run("UPDATE organizations SET address = 'Strada Florilor nr. 1 (adresă de probă)', phone = '0268 000 000' WHERE id = ?", org.id);
  const g = { id: org.id, tip: 'gradinita' };
  const ids = {};
  for (const cheie of ['foto_grup', 'iesiri', 'raport', 'crema']) ids[cheie] = AC.salveaza(user, g, null, { cheie }).acord.id;
  ids.stomatolog = AC.salveaza(user, g, null, { titlu: 'Controlul stomatologic la grădiniță', text: 'Sunt de acord ca medicul stomatolog al cabinetului școlar să facă un control gratuit al dinților copilului meu, la grădiniță, în prezența educatoarei. Rezultatul îl primesc în scris.' }).acord.id;
  const copii = all('SELECT c.*, g.nume AS grupa FROM gr_copii c JOIN gr_grupe g ON g.id = c.grupa_id WHERE c.org_id = ? ORDER BY c.id', org.id);
  const raspuns = (acord, c, da, zile, versiune = 1) => run(`INSERT INTO gr_acord_raspunsuri (acord_id, copil_id, versiune, da, semnatura, la) VALUES (?, ?, ?, ?, ?, datetime('now', ?))`,
    acord, c.id, versiune, da ? 1 : 0, `${MAME[c.id % MAME.length]} ${c.nume}, mama`, `-${zile} days`);
  copii.forEach((c, i) => {
    if (i % 6 === 5) return; // câteva familii n-au răspuns încă la nimic
    raspuns(ids.foto_grup, c, i % 9 !== 3, 20 - (i % 10));
    raspuns(ids.raport, c, true, 19 - (i % 10));
    if (i % 4 !== 1) raspuns(ids.crema, c, i % 7 !== 2, 18 - (i % 10));
    if (i % 3 === 0) raspuns(ids.stomatolog, c, i % 2 === 0, 6);
    if (i % 4 === 0) raspuns(ids.iesiri, c, true, 25); // răspunsuri pentru textul vechi al ieșirilor
  });
  // o familie și-a schimbat răspunsul la fotografii (istoricul rămâne)
  raspuns(ids.foto_grup, copii[0], false, 2);
  // textul ieșirilor s-a schimbat (s-a adăugat parcul): primele răspunsuri sunt acum „pentru textul vechi”
  const ies = one('SELECT text FROM gr_acorduri WHERE id = ?', ids.iesiri).text;
  run("UPDATE gr_acorduri SET text = ?, created_at = datetime('now', '-30 days') WHERE id = ?", ies.replace('(plimbări, parcul, biblioteca, vizite la școală)', '(plimbări, biblioteca, vizite la școală)'), ids.iesiri);
  run("UPDATE gr_acord_versiuni SET text = (SELECT text FROM gr_acorduri WHERE id = ?), la = datetime('now', '-30 days') WHERE acord_id = ?", ids.iesiri, ids.iesiri);
  AC.salveaza(user, g, ids.iesiri, { text: ies });
  run("UPDATE gr_acorduri SET schimbat_la = datetime('now', '-10 days') WHERE id = ?", ids.iesiri);
  run("UPDATE gr_acord_versiuni SET la = datetime('now', '-10 days') WHERE acord_id = ? AND versiune = 2", ids.iesiri);
  copii.forEach((c, i) => { if (i % 3 === 1 || (i % 4 === 0 && i % 8 === 0)) raspuns(ids.iesiri, c, i % 10 !== 7, 1 + (i % 8), 2); });
  // 💶 stimulentul (doar bifa) și „Masă sănătoasă” (toți copiii, mai puțin unul)
  copii.forEach((c, i) => SM.bifeaza(user, g, c.id, { stimulent: [3, 10, 17, 22, 29].includes(i), masa: i !== 7 }));
  // 🚀 biletele tipărite la două grupe din trei; 14 familii au deschis pagina
  const grupe = all('SELECT id FROM gr_grupe WHERE org_id = ? AND activ = 1 ORDER BY id', org.id);
  for (const gr of grupe.slice(0, 2)) SM.biletTiparit(gr.id);
  for (const c of copii.slice(0, 14)) run("UPDATE gr_copii SET vazut_la = datetime('now', '-2 days') WHERE id = ?", c.id);
}

module.exports = { refa, NUME_ORG };
