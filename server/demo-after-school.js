'use strict';
// 🎒 After-school-ul demo, pentru prezentări: două grupe cu copii inventați de la CP la clasa a IV-a (cu clasa și școala),
// prezența ultimelor două săptămâni (cu orele de sosire și plecare și cine a venit după copil), lista persoanelor autorizate,
// temele din ultimele zile, raportul de seară de ieri, alergii, prânzul și gustarea, anunțuri și cereri de la părinți. Îl face (sau îi
// reface datele) administratorul platformei, din portalul after-school-ului. Se deschide și cu comutatorul AFTER_SCHOOL
// oprit (organizația are demo = 1). Numele de copii, de animatori și de școli sunt inventate.
// 💳 Încasările: prețurile celor trei programe, patru opționale (cu descrierea, orarul și cine le ține), programul și
// opționalele copiilor, doi frați; luna trecută e închisă, cu plăți inventate: plătite, parțial și neplătite.
// 🔐 Fiecare persoană de pe listă are codul ei de predare (îl vede doar pagina familiei).
// 🚶 Tura de la școli: cele două școli, orele de preluare pe zile, cine merge azi, bifele de azi (unul „nu era la școală”).
// 📒 Un copil legat de un elev al școlii demo (dacă există), cu o temă de la învățătoare pentru azi.
// 📈 Luna trecută: prezența, temele, activitățile și jocul de după teme, plus rapoartele lunare trimise la patru copii.
// 📝 Înscrierile online sunt pornite: 6 cereri inventate în stări diferite, două pe lista de așteptare, locurile grupelor.
// 🎓 Cluburile: ♟️ Clubul de șah pornit la „Grupa III–IV” (legat de opționalul „Șah”), cu ședințele 1 și 2 făcute: săptămâna 3 din 8.
const crypto = require('node:crypto');
const { all, one, run } = require('./db');
const G = require('./gradinita');
const A = require('./after-school'); // tabelele sosirii, plecării și temelor
const S = require('./gradinita-seara'); // raportul de seară (același ca la grădiniță, cu temele)
const H = require('./gradinita-hrana'); // 💳 încasările: prețurile, opționalele, programul copiilor
const T = require('./as-tura'); // 🚶 tura de preluare de la școli
const SC = require('./as-scoala'); // 📒 legătura cu școala (temele de la învățătoare)
const RL = require('./as-raport-luna'); // 📈 raportul lunar
const AC = require('./gradinita-acorduri'); // ✍️ acordurile părinților
const I = require('./inscrieri'); // 📝 înscrierile online: pornite, 6 cereri, lista de așteptare
const { hashPassword } = require('./auth');

const NUME_ORG = 'After-school demo „Ghiozdanul vesel”';
const SCOLI = ['Școala Gimnazială nr. 3 (demo)', 'Școala Gimnazială „Mihai Eminescu” (demo)'];
const GRUPE = [
  { nume: 'Grupa CP–II', clase: [0, 1, 2], animator: 'Andreea Pavel' },
  { nume: 'Grupa III–IV', clase: [3, 4], animator: 'Cristian Oprea' },
];
const PRENUME = ['Ana', 'Matei', 'Sofia', 'David', 'Maria', 'Luca', 'Ilinca', 'Tudor', 'Eva', 'Andrei', 'Daria', 'Victor', 'Irina', 'Mihai', 'Clara', 'Radu', 'Ioana', 'Vlad', 'Alesia', 'Ștefan', 'Bianca', 'Rareș', 'Natalia', 'Petru'];
const MAME = ['Elena', 'Cristina', 'Mihaela', 'Raluca', 'Simona', 'Diana'];
const TATI = ['Adrian', 'Bogdan', 'Cătălin', 'Florin', 'George', 'Sorin'];
const BUNICI = [['Maria', 'bunica'], ['Gheorghe', 'bunicul'], ['Ana', 'bunica'], ['Vasile', 'bunicul']];
const NUME = ['Popa', 'Ionescu', 'Stan', 'Dumitru', 'Moldovan', 'Lungu', 'Barbu', 'Nistor', 'Toma', 'Rusu', 'Marin', 'Ene'];

// numere „aleatoare” care ies la fel la fiecare refacere
let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

function organizatia() {
  let o = one("SELECT * FROM organizations WHERE type = 'after_school' AND demo = 1 AND name = ?", NUME_ORG);
  if (!o) {
    const id = Number(run("INSERT INTO organizations (name, city, county, type, demo) VALUES (?, 'Cluj-Napoca', 'Cluj', 'after_school', 1)", NUME_ORG).lastInsertRowid);
    o = one('SELECT * FROM organizations WHERE id = ?', id);
  }
  return o;
}
function animator(org, nume, i) {
  const email = `animator${i + 1}@after-school.demo.skoolplay.ro`;
  let u = one('SELECT * FROM users WHERE email = ?', email);
  if (!u) u = one('SELECT * FROM users WHERE id = ?', Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", email, nume, hashPassword(crypto.randomBytes(18).toString('base64url'))).lastInsertRowid));
  run("UPDATE users SET acord_la = COALESCE(acord_la, datetime('now')) WHERE id = ?", u.id); // cont inventat, ca la școala demo: intră din bara demo fără pagina de acord
  run("INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, 'profesor') ON CONFLICT DO UPDATE SET active = 1, role = 'profesor'", org.id, u.id);
  return u;
}

function refa(admin) {
  seed = 11;
  const org = organizatia();
  const g = { id: org.id, tip: 'after_school' };
  for (const t of ['gr_grupe', 'gr_copii', 'gr_anunturi', 'gr_meniu', 'gr_cereri', 'gr_hrana_plata', 'gr_hrana_luna', 'gr_hrana_corectie', 'gr_zile_libere', 'gr_hrana_setari', 'as_cluburi', 'gr_plati', 'as_scoli', 'gr_acorduri']) run(`DELETE FROM ${t} WHERE org_id = ?`, org.id);
  // 💳 prețurile (inventate, de exemplu): complet cu prânz și gustare, scurt cu gustare, doar teme fără masă
  H.salveazaSetari(admin || { id: null }, org.id, { taxa_normal: '650', tarif_normal: '22', taxa_prelungit: '450', tarif_prelungit: '8', taxa_saptamanal: '300', tarif_saptamanal: '', report: 'anuntate', ora_limita: '09:00', reducere_frati: '10', cont_plata: 'RO00 DEMO 0000 0000 0000 0000 · Ghiozdanul vesel SRL (cont inventat, pentru demo)', nota: 'Plata până pe 5 ale lunii, în contul de mai jos sau la recepție.' });
  const OPTIONALE = [ // inventate, ca exemplu
    { nume: 'Engleză prin joc', pret: '150', orar: 'Luni și miercuri, 16:00–16:45', profesor: 'Irina Matei', varsta: 'CP – clasa a IV-a', descriere: 'Engleză prin jocuri, cântece și povești scurte, în grupe de cel mult 8 copii. La final de semestru, o mică serbare pentru părinți.' },
    { nume: 'Șah', pret: '120', orar: 'Marți, 16:00–17:00', profesor: 'Dan Ilie', varsta: 'clasele I–IV', descriere: 'Regulile, deschiderile simple și partide în perechi. Copiii își notează partidele și le analizează împreună cu antrenorul.' },
    { nume: 'Robotică', pret: '200', orar: 'Joi, 16:00–17:15', profesor: 'Andrei Pop', varsta: 'clasele a II-a – a IV-a', descriere: 'Construim și programăm roboți din piese, cu tableta. Materialele sunt ale after-school-ului.' },
    { nume: 'Dans', pret: '130', orar: 'Vineri, 15:30–16:15', profesor: 'Corina Vlad', varsta: 'CP – clasa a IV-a', descriere: 'Dans modern și jocuri de ritm, pentru mișcare și coordonare. Îmbrăcăminte lejeră și pantofi sport.' },
  ];
  const cluburi = OPTIONALE.map((o) => H.salveazaClub({ id: org.id, tip: 'after_school' }, null, o).find((c) => c.nume === o.nume).id);
  const toti = [];
  const grupeDemo = []; // [grupa, animator, copii] pentru tură și luna trecută
  const azi = G.azi();
  const zile = [];
  const libere = new Set(zileLibereAn(azi).map(([z]) => z)); // 🗓️ în zilele libere nu vin copiii
  for (let d = G.ziPlus(azi, -1); zile.length < 10; d = G.ziPlus(d, -1)) if (![0, 6].includes(new Date(`${d}T12:00:00Z`).getUTCDay()) && !libere.has(d)) zile.push(d);
  let k = 0;
  GRUPE.forEach((x, gi) => {
    const an = animator(org, x.animator, gi);
    const gr = G.salveazaGrupa(g, { nume: x.nume, educatoare: [an.id] });
    const grupa = one('SELECT * FROM gr_grupe WHERE id = ?', gr.id);
    const copii = [];
    for (let i = 0; i < 12; i++, k++) {
      copii.push(G.adaugaCopil(g, grupa, { prenume: PRENUME[k % PRENUME.length], nume: NUME[(k * 5) % NUME.length], clasa: x.clase[i % x.clase.length], scoala: SCOLI[rnd() < 0.6 ? 0 : 1] }));
    }
    toti.push(...copii);
    grupeDemo.push([grupa, an, copii]);
    const hh = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
    for (const [ci, c] of copii.entries()) {
      // cine poate veni după copil: mama, tatăl și, la jumătate dintre copii, o bunică sau un bunic
      const pers = [[`${MAME[ci % MAME.length]} ${c.nume}`, 'mama'], [`${TATI[(ci + 2) % TATI.length]} ${c.nume}`, 'tata']];
      if (ci % 2 === 0) { const [p, r] = BUNICI[ci % BUNICI.length]; pers.push([`${p} ${c.nume}`, r]); }
      for (const [nume, rel] of pers) run('INSERT INTO as_persoane (copil_id, nume, relatie, telefon, created_by) VALUES (?, ?, ?, ?, ?)', c.id, nume, rel, `07${String(20000000 + Math.floor(rnd() * 9999999))}`, an.id);
      A.asiguraCoduri(c.id); // 🔐 codurile de predare
      for (const [zi_i, zi] of zile.entries()) {
        const lipsa = (c === copii[2] && zi_i < 2) || rnd() < 0.07;
        run('INSERT INTO gr_prezenta (copil_id, zi, prezent, motiv) VALUES (?, ?, ?, ?)', c.id, zi, lipsa ? 0 : 1, lipsa ? (c === copii[2] ? 'boala' : 'familie') : null);
        if (!lipsa) run('INSERT INTO as_preluare (copil_id, zi, sosit_la, plecat_la, luat_de, autorizat, notat_de) VALUES (?, ?, ?, ?, ?, 1, ?)', c.id, zi, hh(750 + Math.floor(rnd() * 45)), hh(990 + Math.floor(rnd() * 90)), pers[Math.floor(rnd() * pers.length)][0], an.id);
        if (!lipsa && zi_i < 4) { // temele din ultimele patru zile: două materii, de cele mai multe ori gata
          const m = A.materiiPentru(c.clasa).map((x) => x.id).filter((x) => x !== 'alta');
          for (const mat of [m[0], m[1 + Math.floor(rnd() * (m.length - 1))]]) {
            const x = rnd();
            run('INSERT OR IGNORE INTO as_teme (copil_id, zi, materie, stare, ajutor, nota, actualizat_de) VALUES (?, ?, ?, ?, ?, ?, ?)', c.id, zi, mat,
              x < 0.7 ? 'gata' : x < 0.88 ? 'partial' : 'acasa', rnd() < 0.6 ? '' : rnd() < 0.7 ? 'putin' : 'mult', x >= 0.88 ? 'Mai are de citit textul o dată, cu voce tare.' : '', an.id);
          }
        }
      }
      // azi (dacă e zi de școală): cei mai mulți au sosit, doi au și plecat
      if (![0, 6].includes(new Date(`${azi}T12:00:00Z`).getUTCDay()) && c !== copii[2] && ci < 10) {
        run('INSERT INTO gr_prezenta (copil_id, zi, prezent) VALUES (?, ?, 1) ON CONFLICT DO NOTHING', c.id, azi);
        run('INSERT INTO as_preluare (copil_id, zi, sosit_la, plecat_la, luat_de, autorizat, notat_de) VALUES (?, ?, ?, ?, ?, ?, ?)', c.id, azi, hh(755 + ci * 3), ci < 2 ? '15:40' : null, ci < 2 ? pers[0][0] : '', ci < 2 ? 1 : null, an.id);
      }
    }
    // 🌙 raportul de seară de ieri, trimis la primii trei copii prezenți (temele lor intră în text)
    const ieri = zile[0];
    const zg = { tema: 'Atelier de șah în perechi', activitati: 'Am citit o poveste și am ieșit în curte.' };
    run('INSERT OR REPLACE INTO gr_seara_grupa (grupa_id, zi, tema, activitati) VALUES (?, ?, ?, ?)', grupa.id, ieri, zg.tema, zg.activitati);
    const prezenti = copii.filter((c) => one('SELECT prezent FROM gr_prezenta WHERE copil_id = ? AND zi = ?', c.id, ieri)?.prezent === 1).slice(0, 3);
    for (const [i, c] of prezenti.entries()) {
      const v = { stare: i === 2 ? 'obosit' : 'vesel', masa: 'tot', somn: null, bife: i === 2 ? ['citit', 'pauza'] : ['concentrat', 'joaca'], nota: '' };
      const x = S.sablonAS(grupa, c, v, zg, ieri);
      run(`INSERT INTO gr_seara (org_id, grupa_id, copil_id, zi, stare, masa, bife, text, intrebari, joc, trimis_la, trimis_json)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now', '-14 hours'), ?)`, org.id, grupa.id, c.id, ieri, v.stare, v.masa, JSON.stringify(v.bife), x.text, JSON.stringify(x.intrebari), x.joc,
      JSON.stringify({ stare: v.stare, masa: v.masa, somn: null, bife: v.bife, nota: '', text: x.text, intrebari: x.intrebari, joc: x.joc }));
    }
    for (const zi of zile) run('INSERT INTO gr_zi_notata (grupa_id, zi, notat_de) VALUES (?, ?, ?)', grupa.id, zi, an.id);
    const alergii = [['arahide,nuci', 'Alergie severă: are în ghiozdan tratamentul de urgență, după planul de la medic.'], ['lapte', 'Intoleranță la lactoză.']];
    run('INSERT INTO gr_alergii (copil_id, alergeni, nota, actualizat_de) VALUES (?, ?, ?, ?)', copii[4].id, alergii[gi][0], alergii[gi][1], an.id);
    const a1 = G.anuntNou(an, g, grupa.id, { titlu: 'Atelierul de robotică de joi', text: 'Joi, după teme, facem un atelier de robotică cu piese de construcție. Nu e nevoie să aduceți nimic.', important: true });
    for (const c of copii.slice(0, 8)) run('INSERT INTO gr_anunt_citit (anunt_id, copil_id) VALUES (?, ?)', a1, c.id);
    G.cerereNoua(one('SELECT * FROM gr_copii WHERE id = ?', copii[2].id), { tip: 'absenta', de: zile[1], pana: azi, text: 'E răcit, stă acasă. Vă anunțăm când revine.', semnatura: 'Mama' });
    G.cerereNoua(one('SELECT * FROM gr_copii WHERE id = ?', copii[6].id), { tip: 'preluare', text: 'Azi îl ia bunicul, Ion Barbu, la ora 17:30.', semnatura: 'Tata' });
  });
  run("UPDATE gr_cereri SET created_at = datetime('now', '-1 hour') WHERE org_id = ?", org.id);
  // 💳 programul și opționalele copiilor: cei mai mulți complet, câțiva scurt sau doar teme; doi frați (același nume, grupe diferite)
  toti.forEach((c, i) => {
    const program = i % 6 === 4 ? 'scurt' : i % 8 === 7 ? 'teme' : 'complet';
    const ale = [i % 3 === 0 ? cluburi[0] : null, i % 4 === 1 ? cluburi[1] : null, i % 7 === 2 ? cluburi[2] : null, i % 5 === 3 ? cluburi[3] : null].filter(Boolean);
    H.scutire(g, c.id, { program, cluburi: ale, frate: i === 12 || i === 13 });
  });
  // 💵 luna trecută: închisă, cu plăți inventate (cele mai multe plătite, câteva parțial, câteva neplătite încă)
  const trecuta = H.lunaPlus(azi.slice(0, 7), -1);
  const c0 = H.inchide(admin || { id: null }, g, trecuta);
  c0.randuri.forEach((r, i) => {
    if (r.de_plata <= 0 || i % 6 === 5) return; // neplătit încă
    const zi = `${trecuta}-0${2 + (i % 4)}`;
    const metoda = i % 3 === 0 ? 'numerar' : i % 3 === 1 ? 'transfer' : 'card';
    const doc = metoda === 'numerar' ? `${100 + i}` : '';
    const suma = i % 6 === 2 ? Math.round(r.de_plata / 200) * 100 : r.de_plata; // parțial: cam jumătate
    H.adaugaPlata(admin || null, g, trecuta, r.copil_id, { suma: (suma / 100).toFixed(2).replace('.', ','), zi, metoda, document: doc });
    if (i % 12 === 2) H.adaugaPlata(admin || null, g, trecuta, r.copil_id, { suma: ((r.de_plata - suma) / 100).toFixed(2).replace('.', ','), zi: `${trecuta}-15`, metoda: 'numerar', document: `${200 + i}`, nota: 'Restul, la recepție' }); // a plătit și restul
  });
  const an1 = one("SELECT user_id AS id FROM org_members WHERE org_id = ? AND role = 'profesor' LIMIT 1", org.id);
  G.anuntNou(admin || an1, g, null, { titlu: 'Programul din vacanță', text: 'În vacanța de iarnă after-school-ul are program de la 8 la 17, cu activități în loc de teme.', important: false });
  const MENIU = [
    ['Supă de legume, piept de pui cu orez', 'telina', 'Iaurt cu fructe', 'lapte'],
    ['Ciorbă de perișoare, piure cu chiftele', 'oua,gluten,telina', 'Măr și biscuiți', 'gluten'],
    ['Supă cremă de dovleac, paste cu legume', 'gluten,telina', 'Fructe de sezon', ''],
    ['Ciorbă de legume, pește cu cartofi', 'peste,telina', 'Brioșă', 'gluten,oua,lapte'],
    ['Supă de găină cu tăiței, mâncare de mazăre', 'gluten,oua,telina', 'Budincă', 'lapte'],
  ];
  for (const sapt of [0, 7]) {
    const luni = G.ziPlus(G.luniDin(azi), sapt);
    MENIU.forEach((m, i) => {
      const zi = G.ziPlus(luni, i);
      run('INSERT INTO gr_meniu (org_id, zi, masa, fel, alergeni) VALUES (?, ?, ?, ?, ?)', org.id, zi, 'pranz', m[0], m[1]);
      run('INSERT INTO gr_meniu (org_id, zi, masa, fel, alergeni) VALUES (?, ?, ?, ?, ?)', org.id, zi, 'gustare_dupa', m[2], m[3]);
    });
  }
  turaSiLuna(org, admin, grupeDemo, azi);
  // ✍️ acordurile: drumul de la școală, ieșirile, fotografiile din album; răspunsuri amestecate (unele nedate)
  const ids = ['preluare_scoala', 'iesiri', 'foto_grup'].map((cheie) => AC.salveaza(admin || { id: null }, g, null, { cheie }).acord.id);
  all('SELECT id, nume FROM gr_copii WHERE org_id = ? ORDER BY id', org.id).forEach((c, i) => {
    if (i % 5 === 4) return;
    ids.forEach((a, j) => { if (j < 2 || i % 3) run("INSERT INTO gr_acord_raspunsuri (acord_id, copil_id, versiune, da, semnatura, la) VALUES (?, ?, 1, ?, ?, datetime('now', ?))", a, c.id, j === 2 && i % 4 === 1 ? 0 : 1, `${MAME[i % MAME.length]} ${c.nume}, mama`, `-${10 - (i % 7)} days`); });
  });
  expeditieDemo(org);
  require('./as-cluburi').demo(org, grupeDemo[1][0], grupeDemo[1][1], cluburi[1]); // 🎓 ♟️ Clubul de șah la „Grupa III–IV”, săptămâna 3 din 8
  const grupeIds = all('SELECT id FROM gr_grupe WHERE org_id = ? AND activ = 1 ORDER BY id', org.id).map((x) => x.id);
  I.demo(org, grupeIds, toti[toti.length - 1]);
  require('./reinscrieri').demo(org); // 🔁 reînscrierile pentru anul următor: în curs, răspunsuri amestecate
  require('./as-tabara').demo(org, toti.map((c) => c.id)); // ☀️ programul de vacanță, două săptămâni, înscrieri deschise
  require('./gradinita-sanatate').demo(org); // 🩹 trei incidente mici, 💊 un sirop de dat la 12:30
  zileLibereDemo(org, azi);
  faraViitor(org, azi);
  // 🚶 familia copilului care „nu era la școală” azi are vestea pe pagina ei; fără telefon și fără email (e demo).
  // La refacere, veștile turei de dinainte pleacă (bifele de azi se pun din nou).
  const NF = require('./notificari-familii');
  for (const c of all('SELECT id FROM gr_copii WHERE org_id = ?', org.id)) { NF.retrage(`tura:c${c.id}:`, { prefix: true }); NF.retrage(`tura-corect:c${c.id}:`, { prefix: true }); }
  for (const b of all("SELECT b.copil_id, b.la, s.nume AS scoala FROM as_tura_bifa b JOIN gr_copii c ON c.id = b.copil_id LEFT JOIN as_orar o ON o.copil_id = c.id LEFT JOIN as_scoli s ON s.id = o.scoala_id WHERE c.org_id = ? AND b.zi = ? AND b.stare = 'lipsa'", org.id, azi)) {
    NF.lipsaScoala(b.copil_id, { zi: azi, la: b.la, scoala: b.scoala || '', faraTelefon: true });
  }
  return { id: org.id, name: org.name };
}

// 🗓️ zilele libere legale ale anului școlar (testarea v138: decembrie avea 23 de zile de masă): trecute la secretariat,
// fără prezență, teme sau sosiri în zilele acelea (de ele țin zilele de masă și abonamentul)
const ZILE_LIBERE = [['11-30', 'Sărbătoare legală'], ['12-01', 'Ziua Națională'], ['12-25', 'Sărbătoare legală'], ['12-26', 'Sărbătoare legală'], ['01-01', 'Anul Nou'], ['01-02', 'Anul Nou']];
/** Zilele libere din anul școlar al zilei date, doar cele din timpul săptămânii: [[zi, motiv]]. */
function zileLibereAn(azi) {
  const an = Number(require('./expeditie').inceputAn(azi).slice(0, 4));
  return ZILE_LIBERE.map(([ll, motiv]) => [`${ll.startsWith('0') ? an + 1 : an}-${ll}`, motiv]).filter(([zi]) => ![0, 6].includes(new Date(`${zi}T12:00:00Z`).getUTCDay()));
}
function zileLibereDemo(org, azi) {
  const copii = `SELECT id FROM gr_copii WHERE org_id = ${Number(org.id)}`;
  for (const [zi, motiv] of zileLibereAn(azi)) {
    run('INSERT OR IGNORE INTO gr_zile_libere (org_id, zi, motiv) VALUES (?, ?, ?)', org.id, zi, motiv);
    for (const t of ['gr_prezenta', 'as_preluare', 'as_teme', 'as_tura_bifa']) run(`DELETE FROM ${t} WHERE zi = ? AND copil_id IN (${copii})`, zi);
    for (const t of ['gr_zi_notata', 'exp_runde']) run(`DELETE FROM ${t} WHERE zi = ? AND grupa_id IN (SELECT id FROM gr_grupe WHERE org_id = ?)`, zi, org.id);
  }
}

// ⏰ datele de azi țin de ora prezentării (testarea v138): dimineața nu există sosiri „din viitor”, iar o plecare notată acum
// nu mai iese „înaintea sosirii”. Ce ar fi fost mai târziu decât acum (ora României) se scoate: sosirea (și prezența de azi),
// plecarea, bifa turei; un copil luat de la școală, dar încă pe drum, rămâne doar cu bifa turei.
const oraRo = () => new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Bucharest', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
function faraViitor(org, azi, acum = oraRo()) {
  const copii = `SELECT id FROM gr_copii WHERE org_id = ${Number(org.id)}`;
  run(`UPDATE as_preluare SET plecat_la = NULL, luat_de = '', autorizat = NULL WHERE zi = ? AND plecat_la > ? AND copil_id IN (${copii})`, azi, acum);
  const neveniti = all(`SELECT copil_id FROM as_preluare WHERE zi = ? AND sosit_la > ? AND copil_id IN (${copii})`, azi, acum).map((x) => x.copil_id);
  for (const id of neveniti) {
    run('DELETE FROM as_preluare WHERE copil_id = ? AND zi = ?', id, azi);
    run('DELETE FROM gr_prezenta WHERE copil_id = ? AND zi = ? AND prezent = 1', id, azi);
  }
  run(`DELETE FROM as_tura_bifa WHERE zi = ? AND la > ? AND copil_id IN (${copii})`, azi, acum);
}

// 🚶 tura de la școli, 📒 tema de la învățătoare și 📈 luna trecută (rapoartele lunare)
function turaSiLuna(org, admin, grupe, azi) {
  const g = { id: org.id, role: 'director' };
  const u = { id: admin?.id || grupe[0][1].id };
  T.scoliDinCopii(u, g); // lista școlilor din fișele copiilor
  const oraCopil = (c, i) => {
    const s = one('SELECT s.nume FROM as_orar o JOIN as_scoli s ON s.id = o.scoala_id WHERE o.copil_id = ?', c.id)?.nume || '';
    const baza = c.clasa <= 1 ? '12:00' : c.clasa === 2 ? '12:50' : '13:00';
    const ora = s === SCOLI[1] ? baza.replace(/0$/, '5') : baza; // a doua școală iese cu 5 minute mai târziu
    return [1, 2, 3, 4, 5].map((z) => (z === 5 && i % 5 === 3 ? '' : z === 5 && c.clasa >= 3 ? '12:00' : ora));
  };
  const zi = T.ziSapt(azi);
  grupe.forEach(([, , copii]) => copii.forEach((c, i) => {
    const s = one('SELECT scoala_id FROM as_orar WHERE copil_id = ?', c.id);
    T.salveazaOrar(u, g, c.id, { scoala_id: s?.scoala_id, ore: Object.fromEntries(oraCopil(c, i).map((o, k) => [k + 1, o])) });
  }));
  if (zi) {
    // cine merge azi (și acum o săptămână): prima școală, animatorul primei grupe; a doua școală, al celei de-a doua
    const scoli = T.scoli(org.id);
    const runde = run.bind(null, 'INSERT OR IGNORE INTO as_tura_om (org_id, zi, scoala_id, ora, user_id) SELECT ?, ?, o.scoala_id, o.z' + zi + ', ? FROM as_orar o JOIN gr_copii c ON c.id = o.copil_id WHERE c.org_id = ? AND o.scoala_id = ? AND o.z' + zi + ' IS NOT NULL GROUP BY o.scoala_id, o.z' + zi);
    scoli.forEach((s, i) => { const an = grupe[Math.min(i, grupe.length - 1)][1]; for (const d of [azi, G.ziPlus(azi, -7)]) runde(org.id, d, an.id, org.id, s.id); });
    // bifele de azi: cei sosiți au fost luați de la școală la câteva minute după ora rundei (și au ajuns după un sfert de oră);
    // unul nu era la școală, iar doi încă nu sunt bifați (dacă ora rundei a trecut, runda iese „⏰ întârzie”)
    const hm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
    for (const [gi, [, an, copii]] of grupe.entries()) {
      for (const [ci, c] of copii.entries()) {
        const p = one('SELECT sosit_la FROM as_preluare WHERE copil_id = ? AND zi = ?', c.id, azi);
        const o = one(`SELECT z${zi} AS ora FROM as_orar WHERE copil_id = ?`, c.id)?.ora;
        if (!o) continue;
        const [hh, mm] = o.split(':').map(Number);
        const la = hh * 60 + mm + 3 + (ci % 4) * 2;
        if (p?.sosit_la) {
          run("INSERT OR REPLACE INTO as_tura_bifa (copil_id, zi, stare, la, notat_de) VALUES (?, ?, 'luat', ?, ?)", c.id, azi, hm(la), an.id);
          run('UPDATE as_preluare SET sosit_la = ? WHERE copil_id = ? AND zi = ?', hm(la + 14), c.id, azi);
        } else if (gi === 1 && ci === 10) run("INSERT OR REPLACE INTO as_tura_bifa (copil_id, zi, stare, la, notat_de) VALUES (?, ?, 'lipsa', ?, ?)", c.id, azi, hm(la), an.id);
      }
    }
  }
  // 📒 un copil legat de un elev al școlii demo (aceeași clasă), cu o temă de la învățătoare pentru azi
  const sd = one("SELECT id FROM organizations WHERE type = 'scoala' AND demo = 1 AND active = 1 ORDER BY id LIMIT 1");
  if (sd) {
    // întâi copiii din bara demo (primul din fiecare grupă), cu un elev de același prenume și aceeași clasă la școala demo
    const elev = (c, acelasi) => one(`SELECT s.* FROM students s JOIN classes k ON k.id = s.class_id AND k.active = 1 WHERE s.org_id = ? AND s.active = 1 AND k.grade = ? AND s.parent_token IS NOT NULL${acelasi ? ' AND s.first_name = ?' : ''} ORDER BY s.id LIMIT 1`, sd.id, c.clasa, ...(acelasi ? [c.prenume] : []));
    const primii = grupe.map(([, , copii]) => copii[0]);
    const ales = primii.find((c) => elev(c, true)) || grupe.flatMap(([, , copii]) => copii).find((c) => elev(c, true)) || primii[0];
    for (const c of [ales]) {
      const s = elev(c, true) || elev(c, false);
      if (!s) continue;
      run('INSERT OR REPLACE INTO as_scoala_legatura (copil_id, student_id) VALUES (?, ?)', c.id, s.id);
      if (!SC.temeElev(s.id, azi).length) {
        const C = require('./catalog').catalog();
        const lectii = [...C.lectii.values()].filter((l) => l.grade === c.clasa && l.subject === 'matematica').slice(0, 2).map((l) => l.id);
        const k = one('SELECT id, grade, homeroom_user_id FROM classes WHERE id = ?', s.class_id);
        run(`INSERT INTO homework (org_id, class_id, created_by, code, title, grade, lessons, subjects, level, count, due_on, kind) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'normal', 10, ?, 'tema')`,
          sd.id, k.id, k.homeroom_user_id, require('./routes/homework').codNou(), 'Tema la matematică (demo)', k.grade, JSON.stringify(lectii), JSON.stringify(['matematica']), G.ziPlus(azi, 2));
      }
      break;
    }
  }
  // 📈 luna trecută și luna aceasta: prezența, temele, activitățile și jocul (INSERT OR IGNORE: zilele recente rămân cum sunt)
  const luna = RL.lunaValida(G.ziPlus(`${azi.slice(0, 7)}-01`, -1).slice(0, 7));
  const zile = []; // luna trecută și luna aceasta, până ieri
  for (let d = `${luna}-01`; d < azi; d = G.ziPlus(d, 1)) if (T.ziSapt(d)) zile.push(d);
  const ACT = ['Atelier de șah în perechi', 'Experimentul cu vulcanul din bicarbonat', 'Ștafeta cuvintelor în curte', 'Atelier de origami', 'Lectură cu voce tare, pe echipe', 'Jocul „Am fost la piață”'];
  for (const [gi, [grupa, an, copii]] of grupe.entries()) {
    zile.forEach((d, i) => {
      if (i % 2 === 0) run('INSERT OR IGNORE INTO gr_seara_grupa (grupa_id, zi, tema, activitati) VALUES (?, ?, ?, ?)', grupa.id, d, ACT[(i / 2 + gi) % ACT.length], '');
      if (i % 3 === 1) run('INSERT OR IGNORE INTO as_joc_runde (grupa_id, zi, runde) VALUES (?, ?, 1)', grupa.id, d);
      run('INSERT OR IGNORE INTO gr_zi_notata (grupa_id, zi, notat_de) VALUES (?, ?, ?)', grupa.id, d, an.id);
    });
    for (const c of copii) {
      const m = A.materiiPentru(c.clasa).map((x) => x.id).filter((x) => x !== 'alta');
      for (const d of zile) {
        const lipsa = rnd() < 0.08;
        run('INSERT OR IGNORE INTO gr_prezenta (copil_id, zi, prezent, motiv) VALUES (?, ?, ?, ?)', c.id, d, lipsa ? 0 : 1, lipsa ? 'familie' : null);
        if (lipsa) continue;
        if (rnd() < 0.12) { run("INSERT OR IGNORE INTO as_teme (copil_id, zi, materie, stare, actualizat_de) VALUES (?, ?, 'toate', 'fara', ?)", c.id, d, an.id); continue; }
        for (const mat of [m[0], m[1 + Math.floor(rnd() * (m.length - 1))]]) {
          const x = rnd();
          run('INSERT OR IGNORE INTO as_teme (copil_id, zi, materie, stare, ajutor, actualizat_de) VALUES (?, ?, ?, ?, ?, ?)', c.id, d, mat, x < 0.75 ? 'gata' : x < 0.9 ? 'partial' : 'acasa', rnd() < 0.6 ? '' : rnd() < 0.7 ? 'putin' : 'mult', an.id);
        }
      }
    }
    // patru copii au primit deja raportul lunar (doi l-au citit); restul îl au ca ciornă
    for (const [i, c] of copii.slice(0, 2).entries()) {
      const copil = one('SELECT * FROM gr_copii WHERE id = ?', c.id);
      RL.salveaza({ id: an.id }, { id: org.id, role: 'director' }, grupa, c.id, { luna, text: RL.ciorna(copil, luna), nota: i === 0 ? 'În luna aceasta lucrăm mai mult la citirea cu voce tare.' : '', trimite: true });
      if (i === 0) run("UPDATE as_raport_luna SET citit_la = datetime('now', '-1 day') WHERE copil_id = ? AND luna = ?", c.id, luna);
    }
  }
}

/**
 * 🗺️ Expediția grupei: „Grupa CP–II” e pe drum de la începutul anului școlar. Pentru asta are și zilele dinainte de cele
 * două săptămâni de mai sus: prezența, temele și rundele din „După teme” (inventate), plus câteva activități fără ecran
 * adăugate de animator. „Grupa III–IV” nu are încă harta: animatorul o alege în prezentare.
 */
function expeditieDemo(org) {
  const E = require('./expeditie');
  const gr = one("SELECT * FROM gr_grupe WHERE org_id = ? AND nume = 'Grupa CP–II'", org.id);
  if (!gr) return;
  const an = one("SELECT user_id FROM gr_grupa_educatoare WHERE grupa_id = ? LIMIT 1", gr.id)?.user_id || null;
  const copii = G.copiiGrupei(gr.id);
  let s = 7;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const prima = one('SELECT MIN(zi) AS zi FROM gr_zi_notata WHERE grupa_id = ?', gr.id).zi || G.azi();
  for (let zi = E.inceputAn(G.azi()); zi < prima; zi = G.ziPlus(zi, 1)) {
    if ([0, 6].includes(new Date(`${zi}T12:00:00Z`).getUTCDay())) continue;
    run('INSERT OR IGNORE INTO gr_zi_notata (grupa_id, zi, notat_de) VALUES (?, ?, ?)', gr.id, zi, an);
    const cuTeme = r() < 0.75;
    for (const c of copii) {
      const lipsa = r() < 0.07;
      run('INSERT OR IGNORE INTO gr_prezenta (copil_id, zi, prezent, motiv) VALUES (?, ?, ?, ?)', c.id, zi, lipsa ? 0 : 1, lipsa ? 'familie' : null);
      if (lipsa || !cuTeme) continue;
      const m = A.materiiPentru(c.clasa).map((x) => x.id).filter((x) => x !== 'alta');
      for (const mat of [m[0], m[1 + Math.floor(r() * (m.length - 1))]]) {
        run('INSERT OR IGNORE INTO as_teme (copil_id, zi, materie, stare, actualizat_de) VALUES (?, ?, ?, ?, ?)', c.id, zi, mat, r() < 0.85 ? 'gata' : 'partial', an);
      }
    }
    if (r() < 0.55) run('INSERT OR IGNORE INTO exp_runde (grupa_id, zi, n) VALUES (?, ?, 1)', gr.id, zi);
  }
  E.demo(E.tintaGrupa(gr), 'romania', [
    [4, 2, 'Am făcut provocarea opririi, toată grupa'], [11, 1, 'Am cântat împreună în curte'], [19, 2, 'Atelierul de robotică, lucrat în echipe'],
    [33, 1, 'Am făcut ordine în sala de joacă, toți împreună'], [47, 2, 'Serbarea de 1 Decembrie'], [61, 1, 'Plimbarea prin parc, cu frunze adunate'],
  ], an);
}

module.exports = { refa, NUME_ORG, faraViitor, zileLibereDemo, zileLibereAn };
