'use strict';
// 📦 Dosarul de achiziție (C-N1 din docs/analiza-piata/analiza-v139.md): modelele pe care școala (sau primăria, pentru
// grădinițele de stat) le completează ca să cumpere licența sKOOLplay din buget, fără să caute „din ce bani?”.
//  - referatul de necesitate, justificarea utilității, specificațiile tehnice, declarația GDPR cu rezumatul DPIA,
//    oferta de preț și „cum se plătește”; la primărie, și adresa grădiniței către primărie;
//  - pagina de tipărit (A4) și arhiva .zip cu fișiere Word (.docx, server/office.js) și pagina întreagă (.html);
//  - în cont (director, contabilitate): completat cu ce știe aplicația (denumirea, CIF, cod SIIIR, județ, clase,
//    elevi, profesori / grupe, copii, educatoare); public (/dosar-achizitie): fără nicio dată de școală.
// Sunt MODELE de completat, nu documente oficiale. Prețul vine doar din pachetul „O clasă” pus de administrator
// (Platformă → Licențe → Pachete); fără preț, câmpul rămâne gol. Punctele de verificat de contabil și de jurist sunt marcate.
const express = require('express');
const { one } = require('./db');
const { HttpError, requireUser, orgRole } = require('./auth');
const { licenseState, currentSchoolYear } = require('./domain');
const office = require('./office');
// datele firmei: aceleași ca în contractul cu școlile (docs/contract-scoli/date-furnizor.json)
const FURNIZOR = (() => {
  try {
    return require('../docs/contract-scoli/date-furnizor.json');
  } catch {
    return { denumire: 'DIGITALITY SMART CREATIVE SOLUTIONS S.R.L.', cui: 'RO45671871', regcom: 'J2022003147409', sediu: 'București', reprezentant_functie: 'administrator', telefon_asistenta: '+40 748 089 687', program_asistenta: 'zilele lucrătoare, 9:00–17:00' };
  }
})();

const ROLURI = ['director', 'contabilitate', 'superadmin'];
const EMAIL = 'contact@digitalitysmart.ro';
const G = (t) => `[de completat: ${t}]`;
const VERIFICAT_CONTABIL = '⚠️ De verificat de contabil.';
const VERIFICAT_JURIST = '⚠️ De verificat de un jurist înainte de folosire.';
const nr = (n) => new Intl.NumberFormat('ro-RO').format(n);
const lei = (n) => new Intl.NumberFormat('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
/** „1 clasă”, „5 clase”, „25 de clase” (de la 20 în sus, „de”). */
const cate = (n, unu, multe) => `${nr(n)} ${n === 1 ? unu : (n % 100 >= 20 || (n % 100 === 0 && n > 0) ? `de ${multe}` : multe)}`;
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// ---------- ce știe aplicația ----------
/** Prețul pe clasă, doar dacă l-a pus administratorul la pachetul „O clasă” (altfel null: câmp gol). */
function pretClasa() {
  const p = one("SELECT pret FROM pachete_licenta WHERE nume = 'O clasă' AND activ = 1 AND pret > 0");
  return p ? Number(p.pret) : null;
}

/** Copia criptată în alt loc din UE e pornită? (doar atunci o scriem în specificații) */
function copieExterna() {
  try {
    return !!require('./copie-externa').config();
  } catch {
    return false;
  }
}

function cifreGradinita(orgId) {
  try {
    return one(`SELECT (SELECT COUNT(*) FROM gr_copii WHERE org_id = ? AND activ = 1) AS copii,
                       (SELECT COUNT(*) FROM gr_grupe WHERE org_id = ? AND activ = 1) AS grupe,
                       (SELECT COUNT(*) FROM org_members WHERE org_id = ? AND active = 1 AND role = 'profesor') AS educatoare`, orgId, orgId, orgId);
  } catch {
    return { copii: 0, grupe: 0, educatoare: 0 };
  }
}

/** Datele unei unități (doar ale ei): denumirea, codurile, locul, cifrele și licența. */
function dateUnitate(orgId) {
  const o = one('SELECT * FROM organizations WHERE id = ?', orgId);
  if (!o) throw new HttpError(404, 'Școala nu există.');
  const gradinita = o.type === 'gradinita';
  const cifre = gradinita
    ? cifreGradinita(o.id)
    : one(`SELECT (SELECT COUNT(*) FROM students WHERE org_id = ? AND active = 1) AS elevi,
                  (SELECT COUNT(*) FROM classes WHERE org_id = ? AND active = 1) AS clase,
                  (SELECT COUNT(*) FROM org_members WHERE org_id = ? AND active = 1 AND role IN ('director','profesor')) AS profesori`, o.id, o.id, o.id);
  const lic = licenseState(o.id)?.license || null;
  return {
    id: o.id,
    gradinita,
    privat: !!o.privat,
    nume: o.name,
    cif: o.cif || o.cui || null,
    siiir: o.siiir || null,
    judet: o.county || null,
    localitate: o.city || null,
    adresa: o.address || null,
    telefon: o.phone || null,
    email: o.email || null,
    cifre,
    licenta: lic && lic.plan !== 'demo' ? { max_elevi: lic.max_students, max_profesori: lic.max_teachers, pana: lic.ends_on } : null,
  };
}

// ---------- conținutul (blocuri: titlu, paragraf, lista, tabel; aceleași pentru .docx și pentru pagina de tipărit) ----------
const T = (text, nivel = 1) => ({ tip: 'titlu', nivel, text });
const P = (text) => ({ tip: 'paragraf', text });
const L = (elemente) => ({ tip: 'lista', elemente });
const TAB = (antet, randuri) => ({ tip: 'tabel', antet, randuri });
const NOTA = (text) => ({ tip: 'paragraf', text, nota: true });

function context({ tip = 'scoala', unitate = null } = {}) {
  const u = unitate;
  const v = (x, gol) => (x != null && x !== '' ? String(x) : G(gol));
  const pret = pretClasa();
  return {
    tip,
    public: !u,
    u,
    pret,
    an: currentSchoolYear(),
    nume: v(u?.nume, tip === 'primarie' ? 'denumirea grădiniței' : 'denumirea unității de învățământ'),
    cif: v(u?.cif, 'CIF'),
    siiir: v(u?.siiir, 'codul SIIIR'),
    judet: v(u?.judet, 'județul'),
    localitate: v(u?.localitate, 'localitatea'),
    adresa: v(u?.adresa, 'adresa'),
    primaria: u?.localitate ? `Primăria ${u.localitate}` : G('Primăria localității'),
    backupExtern: copieExterna(),
  };
}

const furnizorRand = () => `${FURNIZOR.denumire}, CUI ${FURNIZOR.cui}, ${FURNIZOR.regcom}, ${FURNIZOR.sediu}`;

function antetUnitate(c) {
  return TAB([], [
    [c.tip === 'primarie' ? 'Unitatea' : 'Unitatea de învățământ', c.nume],
    ['CIF', c.cif],
    ['Cod SIIIR', c.siiir],
    ['Localitatea, județul', `${c.localitate}, județul ${c.judet}`],
    ['Nr. de înregistrare / data', G('numărul și data din registrul de intrări-ieșiri')],
  ]);
}

/** Cantitatea: la școală, clasele (o clasă = un învățător și cel mult 30 de elevi); la grădiniță, grupele. */
function cantitate(c) {
  const f = c.u?.cifre;
  if (c.tip === 'primarie') {
    return {
      unitate: 'grădiniță / an școlar',
      n: null,
      text: f ? `${cate(f.grupe, 'grupă', 'grupe')}, ${cate(f.copii, 'copil', 'copii')} și ${cate(f.educatoare, 'educatoare', 'educatoare')} în contul grădiniței (la data descărcării)` : G('numărul de grupe, de copii și de educatoare'),
    };
  }
  return {
    unitate: 'clasă / an școlar',
    n: f?.clase ? f.clase : null,
    text: f ? `${cate(f.clase, 'clasă', 'clase')}, ${cate(f.elevi, 'elev', 'elevi')} și ${cate(f.profesori, 'profesor', 'profesori')} în contul școlii (la data descărcării)` : G('numărul de clase CP–IV, de elevi și de învățători'),
  };
}

function valoare(c) {
  const q = cantitate(c);
  if (c.tip !== 'primarie' && c.pret && q.n) return `${lei(c.pret * q.n)} lei fără TVA (${cate(q.n, 'clasă', 'clase')} × ${lei(c.pret)} lei)`;
  return G('valoarea estimată, fără TVA, din oferta sKOOLplay');
}

// 00 · cum se folosește dosarul
function docCitire(c) {
  const p = c.tip === 'primarie';
  return {
    fisier: '00-cititi-mai-intai',
    titlu: p ? 'Dosarul de achiziție sKOOLplay pentru primărie (grădinițele de stat)' : 'Dosarul de achiziție sKOOLplay pentru școală',
    blocuri: [
      NOTA('Acestea sunt MODELE de completat de unitate, nu documente oficiale. Le adaptați la procedurile dumneavoastră, le verificați cu contabilul (și, unde scrie, cu un jurist) și le semnați doar după aceea.'),
      P(c.public
        ? 'Aceasta este varianta publică: nu conține date despre nicio unitate. Din contul unității (🔑 Licența școlii sau 🗂️ Biroul), dosarul vine completat cu denumirea, codurile și cifrele din aplicație.'
        : `Dosarul este completat cu ce știe aplicația despre ${c.nume}. Verificați datele: dacă lipsesc sau s-au schimbat, le corectați în fișierele Word.`),
      P('Câmpurile de forma „[de completat: …]” sunt goale: le completați dumneavoastră. În fișierele Word ele sunt marcate cu galben.'),
      T('Ce conține', 2),
      L(p
        ? ['01 · Adresa grădiniței către primărie (cererea de includere în buget)', '02 · Referatul de necesitate al primăriei (compartimentul de specialitate → primar)', '03 · Justificarea utilității pentru procesul educațional', '04 · Specificațiile tehnice', '05 · Declarația privind protecția datelor (model) și rezumatul evaluării de impact (DPIA)', '06 · Oferta de preț (model)', '07 · Cum se plătește: sursele de finanțare și procedura']
        : ['01 · Referatul de necesitate (compartimentul solicitant → director)', '02 · Justificarea utilității pentru procesul educațional', '03 · Specificațiile tehnice', '04 · Declarația privind protecția datelor (model) și rezumatul evaluării de impact (DPIA)', '05 · Oferta de preț (model)', '06 · Cum se plătește: sursele de finanțare și procedura']),
      T('Ordinea obișnuită', 2),
      L(p
        ? ['Grădinița trimite primăriei adresa (01), cu justificarea (03) și specificațiile (04).', 'Primăria include suma în buget; compartimentul de specialitate face referatul (02), aprobat de primar.', 'Achiziția (de regulă directă, din catalogul electronic SEAP/SICAP), contractul și factura prin RO e-Factura.', 'Plata, după recepție.']
        : ['Compartimentul solicitant (de exemplu, comisia învățătorilor) face referatul (01), cu justificarea (02) și specificațiile (03).', 'Directorul aprobă; contabilul verifică încadrarea în buget și acordă viza de control financiar preventiv.', 'Achiziția (de regulă directă, din catalogul electronic SEAP/SICAP), contractul și factura prin RO e-Factura.', 'Recepția și plata (pașii ALOP îi puteți urmări în aplicație, la 🧾 ALOP și CFP din biroul școlii).']),
      P(`Întrebări: ${EMAIL} · ${FURNIZOR.telefon_asistenta} (${FURNIZOR.program_asistenta}).`),
    ],
  };
}

// 01 · referatul de necesitate (școala)
function docReferatScoala(c) {
  const q = cantitate(c);
  return {
    fisier: '01-referat-de-necesitate',
    titlu: 'Referat de necesitate (model)',
    blocuri: [
      antetUnitate(c),
      P(`Compartimentul solicitant: ${G('de exemplu, comisia metodică a învățătorilor / comisia pentru curriculum')}`),
      P(`Către: Directorul ${c.nume}`),
      T('1. Obiectul achiziției', 2),
      P(`Licența de utilizare a platformei educaționale online sKOOLplay pentru clasele pregătitoare – a IV-a, pentru anul școlar ${G(`de exemplu, ${c.an.replace('-', '–')} sau anul următor`)}.`),
      P('Cod CPV propus: 48190000-6 „Pachete software educaționale” (sau 72268000-1 „Servicii de furnizare de software”). ⚠️ De confirmat de contabil în nomenclatorul din SICAP.'),
      T('2. Necesitatea', 2),
      P(`Platforma sprijină predarea la clasă după programa școlară în vigoare (CP–IV), pregătirea Evaluării Naționale la clasele a II-a și a IV-a, evaluarea inițială și finală, învățarea remedială și, unde e cazul, proiectul PRIMII. Detaliile sunt în „Justificarea utilității pentru procesul educațional”, anexată. ${G('de ce are nevoie unitatea acum: de exemplu, rezultatele la evaluarea inițială, numărul de elevi în remediere, dotarea cu table interactive')}`),
      T('3. Cantitatea și caracteristicile', 2),
      P(`Licența se socotește pe clasă: o clasă = un învățător și cel mult 30 de elevi. Cantitatea solicitată: ${q.n ? cate(q.n, 'clasă', 'clase') : G('numărul de clase')}. Situația din aplicație: ${q.text}.`),
      P('Caracteristicile minime sunt în „Specificațiile tehnice”, anexate.'),
      T('4. Valoarea estimată și sursa de finanțare', 2),
      P(`Valoarea estimată: ${valoare(c)}. TVA: ${G('cota în vigoare')}.`),
      P(`Sursa de finanțare: ${G('finanțarea de bază, titlul 20 „Bunuri și servicii” / proiectul PRIMII / alt proiect')}. Articolul bugetar: ${G('de ales de contabil')}.`),
      T('5. Procedura propusă', 2),
      P('Achiziție directă (Legea nr. 98/2016, art. 7 alin. (5)), de regulă din catalogul electronic SEAP/SICAP. ⚠️ De verificat de contabil: pragul în vigoare și dacă e nevoie de contract scris sau ajunge comanda.'),
      P(`Termenul dorit: ${G('data până la care e nevoie de licență, de exemplu începutul semestrului')}.`),
      T('6. Semnături', 2),
      TAB(['Întocmit (compartimentul solicitant)', 'Avizat (contabil / administrator financiar)', 'Aprobat (director, ordonator de credite)'], [[G('nume, funcție, data, semnătura'), G('nume, data, semnătura'), G('nume, data, semnătura')]]),
    ],
  };
}

// 01 · adresa grădiniței către primărie; 02 · referatul primăriei
function docAdresaPrimarie(c) {
  const q = cantitate(c);
  return {
    fisier: '01-adresa-catre-primarie',
    titlu: 'Adresă către primărie: includerea în buget (model)',
    blocuri: [
      antetUnitate(c),
      P(`Către: ${c.primaria}, în atenția domnului / doamnei primar (ordonator principal de credite) și a ${G('compartimentului de specialitate: de exemplu, serviciul de învățământ sau direcția economică')}`),
      P(`Subiectul: includerea în bugetul pe anul ${G('anul bugetar')} a sumei pentru licența platformei educaționale sKOOLplay la ${c.nume}`),
      P('Stimate domnule primar / Stimată doamnă primar,'),
      P(`Vă rugăm să includeți în bugetul pe anul ${G('anul bugetar')} suma de ${G('suma, în lei, cu TVA')} pentru licența de utilizare a platformei educaționale online sKOOLplay (portalul grădiniței), pentru ${q.text}, pe anul școlar ${G('anul școlar')}.`),
      P('Platforma sprijină educatoarele în activitățile zilnice după curriculumul pentru educația timpurie (idei de activități pe domenii, programul pe tot anul, observațiile și fișele de apreciere a progresului), ține legătura cu familiile (anunțuri, cereri, acorduri) și ușurează evidențele grădiniței (prezența, porțiile și hrana pe lună, pontajul, registrul, contabilitatea bugetară). Justificarea și specificațiile tehnice sunt anexate.'),
      P(`Persoana de contact din grădiniță: ${G('nume, funcție, telefon, email')}.`),
      P('Cu stimă,'),
      TAB(['Directorul grădiniței', 'Contabil / administrator financiar'], [[G('nume, data, semnătura, ștampila'), G('nume, data, semnătura')]]),
      NOTA('⚠️ De verificat de contabil: cum trece suma prin bugetul grădiniței (finanțarea de bază sau finanțarea complementară de la bugetul local) și calendarul bugetului local.'),
    ],
  };
}

function docReferatPrimarie(c) {
  const q = cantitate(c);
  return {
    fisier: '02-referat-de-necesitate-primarie',
    titlu: 'Referat de necesitate al primăriei (model)',
    blocuri: [
      TAB([], [
        ['Autoritatea contractantă', `${c.primaria}, județul ${c.judet}`],
        ['Compartimentul solicitant', G('de exemplu, serviciul de învățământ / direcția economică')],
        ['Nr. de înregistrare / data', G('numărul și data')],
      ]),
      P('Către: Primar (ordonator principal de credite)'),
      T('1. Obiectul achiziției', 2),
      P(`Licența de utilizare a platformei educaționale online sKOOLplay (portalul grădiniței), pentru: ${c.public ? G('grădinițele de stat din localitate care o cer (denumirea, CIF, cod SIIIR)') : `${c.nume} (CIF ${c.cif}, cod SIIIR ${c.siiir}) ${G('alte grădinițe, dacă e cazul')}`}, pe anul școlar ${G('anul școlar')}.`),
      P('Cod CPV propus: 48190000-6 „Pachete software educaționale” (sau 72268000-1 „Servicii de furnizare de software”). ⚠️ De confirmat în nomenclatorul din SICAP.'),
      T('2. Necesitatea', 2),
      P(`Cererea grădiniței nr. ${G('numărul și data adresei grădiniței')}. Platforma sprijină activitatea educativă și evidențele grădinițelor de stat; detaliile sunt în justificarea și specificațiile anexate.`),
      T('3. Cantitatea', 2),
      P(`${G('numărul de grădinițe / grupe')}. Situația din aplicație: ${q.text}.`),
      T('4. Valoarea estimată și sursa de finanțare', 2),
      P(`Valoarea estimată: ${G('valoarea fără TVA, din oferta sKOOLplay')}. TVA: ${G('cota în vigoare')}.`),
      P(`Sursa de finanțare: ${G('bugetul local, capitolul învățământ / finanțarea de bază a grădiniței / alt proiect')}. ⚠️ De ales de compartimentul economic.`),
      T('5. Procedura propusă', 2),
      P('Achiziție directă (Legea nr. 98/2016, art. 7 alin. (5)), de regulă din catalogul electronic SEAP/SICAP. ⚠️ De verificat de compartimentul de achiziții: pragul în vigoare și dacă e nevoie de contract scris.'),
      T('6. Semnături', 2),
      TAB(['Întocmit (compartimentul solicitant)', 'Avizat (compartimentul economic / CFP)', 'Aprobat (primar)'], [[G('nume, data, semnătura'), G('nume, data, semnătura'), G('nume, data, semnătura')]]),
    ],
  };
}

// 02 / 03 · justificarea utilității
function docJustificare(c, n) {
  const p = c.tip === 'primarie';
  const blocuri = p
    ? [
        P(`Unitatea: ${c.nume}. Beneficiari: copiii grupelor, educatoarele, directorul și personalul grădiniței, familiile copiilor.`),
        T('1. Activitatea cu grupa', 2),
        L([
          'Idei de activități pentru grupă, pe domenii, și programul pe tot anul, zi de zi; planificarea anului, cu bifele a ce s-a făcut.',
          'Ideea zilei pe tablă, pe televizor sau pe videoproiector; jocuri cu toată grupa, pauze de mișcare, întâlnirea de dimineață, zilele de sărbătoare.',
          'Piese de construit și experimente simple, de făcut cu grupa.',
        ]),
        T('2. Observarea și aprecierea progresului', 2),
        L([
          'Jurnalul de observații al educatoarei, de pe telefon.',
          'Fișa de apreciere a progresului (A, D, Ns), în cele trei momente ale anului, și ciorna raportului descriptiv la grupa mare.',
        ]),
        T('3. Legătura cu familiile', 2),
        L([
          'Pagina familiei: anunțuri, raportul de seară, cererile părinților (absență, învoire, cine ia copilul), acordurile (de exemplu, pentru fotografii și ieșiri), albumul grupei (doar cu acordul familiei).',
          'Sosirea și plecarea copilului, cu persoana care vine după el.',
        ]),
        T('4. Evidențele grădiniței', 2),
        L([
          'Prezența pe zile și pe lună, porțiile, meniul și alergiile, contribuția părinților pentru hrană, tabelul pentru stimulentul educațional și „Masă sănătoasă”.',
          'Biroul grădiniței: pontajul, registrul de intrări-ieșiri, documentele biroului și contabilitatea bugetară (ALOP și CFP, bugetul și CAB, plățile OPME, Forexebug, salariile EduSAL, plata cu ora).',
        ]),
        T('5. Rezultatele așteptate', 2),
        P(G('ce urmărește grădinița: de exemplu, mai puțin timp pe evidențe, informarea zilnică a familiilor, fișele de progres completate la timp')),
      ]
    : [
        P(`Unitatea: ${c.nume}. Beneficiari: elevii claselor pregătitoare – a IV-a, învățătorii, directorul, personalul școlii și părinții.`),
        T('1. Legătura cu programa școlară (CP–IV)', 2),
        L([
          'Lecții animate pe materii și pe unități, după programa școlară în vigoare, de la clasa pregătitoare la clasa a IV-a, cu voce și pe trei niveluri de detaliu, gata de pus pe tablă.',
          'Jocuri la clasă, pe echipe, cu întrebările lecției, pe niveluri (ușor, normal, greu); învățătorul poate adăuga întrebările lui.',
          'Teme pentru acasă trimise părinților, provocarea zilei și testul unității, cu calificative propuse (calificativul îl pune învățătorul).',
        ]),
        T('2. Evaluarea', 2),
        L([
          'Evaluarea inițială și finală (clasele I–IV): matricea, testul, baremul și descriptorii, punctajele pe itemi, calificativele confirmate de învățător, măsurile și analiza.',
          'Pregătirea Evaluării Naționale la clasele a II-a și a IV-a: teste de antrenament (broșura și baremul de tipărit), punctajele pe itemi și raportul clasei.',
          'Raportul anual de evaluare la clasa pregătitoare (Anexa 1) și la clasa I (Anexa 2), cu ciorna din răspunsurile copilului și bifele confirmate de învățător.',
        ]),
        T('3. Învățarea remedială și literația', 2),
        L([
          'Învățarea remedială (ÎR): evaluarea inițială, grupele, ora remedială, catalogul ÎR, fișa de progres și planul individualizat.',
          'Proba de citire fluentă: cuvinte corecte pe minut și acuratețea, fără note, ca măsură a progresului.',
        ]),
        T('4. Proiectul PRIMII (dacă școala îl are)', 2),
        L([
          'Echipa de proiect, cu rolurile din cererea de finanțare; activitățile cu elevii și evidența pe fiecare elev; documentele proiectului; pontajul echipei, cu export pentru Excel; exportul pe elev pentru raportări.',
        ]),
        T('5. Școala și familia', 2),
        L([
          'Raportul zilei către familii și pagina părinților (anunțuri, mesaje, cereri către școală).',
          'Biroul școlii: pontajul, registrul de intrări-ieșiri, documentele biroului și contabilitatea (ALOP și CFP, bugetul și CAB, plățile OPME, Forexebug, salariile EduSAL, plata cu ora, rapoartele).',
        ]),
        T('6. Rezultatele așteptate', 2),
        P(G('ce urmărește școala, cu indicatori: de exemplu, progresul la evaluarea finală față de cea inițială, numărul de elevi ieșiți din remediere, cuvintele citite corect pe minut')),
      ];
  blocuri.push(T('Siguranța copiilor', 2), L([
    'Fără reclame, fără plăți făcute de copii și fără chat liber între copii în contul unității.',
    'Datele stau pe servere din Uniunea Europeană și nu se folosesc pentru publicitate (vedeți „Protecția datelor”).',
  ]));
  blocuri.push(TAB(['Întocmit', 'Aprobat'], [[G('nume, funcție, data, semnătura'), G('director / primar, data, semnătura')]]));
  return { fisier: `${n}-justificarea-utilitatii`, titlu: 'Justificarea utilității pentru procesul educațional (model)', blocuri };
}

// 03 / 04 · specificațiile tehnice
function docSpecificatii(c, n) {
  const p = c.tip === 'primarie';
  const lic = c.u?.licenta;
  const copii = [
    'O copie a bazei de date în fiecare zi; se păstrează ultimele 14 copii, apoi se rescriu singure.',
    ...(c.backupExtern ? ['În fiecare zi, o copie criptată (AES-256) pleacă și într-un spațiu de stocare separat, tot în UE.'] : []),
    ...(p ? ['Fotografiile din albumul grupei stau pe serverul din UE 365 de zile de la încărcare; deocamdată nu intră în copiile de siguranță zilnice. Albumul are o limită de 200 MB pe grădiniță.'] : []),
  ];
  return {
    fisier: `${n}-specificatii-tehnice`,
    titlu: 'Specificațiile tehnice',
    blocuri: [
      P(p
        ? 'Obiectul: licența de utilizare a platformei sKOOLplay, portalul grădiniței (serviciu online, fără instalare), pe anul școlar, pentru grădinițele de stat.'
        : 'Obiectul: licența de utilizare a platformei educaționale online sKOOLplay pentru clasele pregătitoare – a IV-a (serviciu online, fără instalare), pe anul școlar, până la 31 august.'),
      TAB(['Cerința', 'Ce oferă platforma'], [
        ['Acces', 'În browser, fără instalare: calculator legat la tablă interactivă sau la videoproiector, laptop, tabletă, telefon. Merge și pe internet slab.'],
        ['Conturi și roluri', p
          ? 'Director, educatoare, secretariat, contabilitate; familiile, pe pagina copilului, cu linkul primit de la grădiniță (fără parolă). Fiecare vede doar ce îi trebuie.'
          : 'Director (nu ocupă loc în licență dacă nu predă), învățători și profesori (își văd doar clasele lor), elevi (nume de utilizator generat și parolă simplă, fără email sau telefon), secretariat, contabilitate și personal de proiect (oricâte conturi, fără acces la clase și elevi), părinți (pagina părinților, cu linkul primit).'],
        ['Cât cuprinde licența', p
          ? G('numărul de grupe / copii, din oferta sKOOLplay')
          : `O clasă = un învățător și cel mult 30 de elevi.${lic ? ` Licența de acum a școlii: cel mult ${cate(lic.max_elevi, 'elev', 'elevi')} și ${cate(lic.max_profesori, 'profesor', 'profesori')}, până pe ${lic.pana.split('-').reverse().join('.')}.` : ''}`],
        ['Module', p
          ? 'Grupele și copiii (și din Excel), prezența, sosirea și plecarea, meniul și alergiile, porțiile și hrana pe lună, idei de activități și programul anului, observații și fișe de apreciere a progresului, jocuri pe videoproiector, pagina familiei (anunțuri, cereri, acorduri, album), stimulentul educațional, biroul (pontaj, registru, documente, ALOP și CFP, CAB, OPME, Forexebug, EduSAL).'
          : 'Lecții animate CP–IV, jocuri la clasă, teme și provocarea zilei, testul unității, evaluarea inițială și finală, Evaluarea Națională II și IV, raportul anual CP și clasa I, învățarea remedială și literația, PRIMII, raportul zilei către familii, biroul școlii (pontaj, registru, documente, ALOP și CFP, CAB, OPME, Forexebug, EduSAL, rapoarte).'],
        ['Rapoarte și exporturi', 'Paginile se tipăresc pe A4; tabelele se descarcă pentru Excel (CSV).'],
        ['Găzduirea datelor', 'Servere în Uniunea Europeană (Frankfurt, Germania), date criptate pe disc la furnizorul de găzduire.'],
        ['Securitate', 'HTTPS peste tot; parolele și PIN-urile doar ca amprente (scrypt); încercările greșite de autentificare sunt limitate; fiecare unitate vede doar datele ei; jurnalul acțiunilor importante.'],
        ['Copiile de siguranță', copii.join(' ')],
        ['După încheierea licenței', 'Datele se păstrează 12 luni, ca unitatea să poată reveni sau să-și descarce rapoartele, apoi se șterg. Unitatea poate cere ștergerea mai devreme.'],
        ['Asistență', `Email ${EMAIL}, telefon ${FURNIZOR.telefon_asistenta} (${FURNIZOR.program_asistenta}). În aplicație: manualul, butonul „❔ Cum fac?” și Kooli, asistentul.`],
        ['Livrarea', 'Online: contul unității sau un cod de activare a licenței, introdus de director.'],
        ['Fără', 'Reclame, plăți făcute de copii, chat liber între copii, vânzarea datelor, instrumente de urmărire (Google Analytics și altele).'],
      ]),
      NOTA('Specificațiile descriu platforma la data descărcării. Dacă o cerință a unității lipsește, scrieți-ne înainte de achiziție.'),
    ],
  };
}

// 04 / 05 · protecția datelor
function docGdpr(c, n) {
  const p = c.tip === 'primarie';
  return {
    fisier: `${n}-protectia-datelor-gdpr`,
    titlu: 'Declarație privind protecția datelor (model) și rezumatul evaluării de impact (DPIA)',
    blocuri: [
      NOTA(`MODEL. ${VERIFICAT_JURIST} Evaluarea de impact a unității se face de unitate, ca operator; aici este doar rezumatul punctelor pregătite de furnizor.`),
      T('Declarație', 2),
      P(`Subsemnatul / subsemnata ${FURNIZOR.reprezentant_nume || G('numele reprezentantului legal')}, în calitate de ${FURNIZOR.reprezentant_functie} al ${furnizorRand()} (furnizorul platformei sKOOLplay), declar că, pentru datele personale prelucrate prin platformă pentru ${c.nume}:`),
      L([
        'unitatea este operatorul datelor, iar furnizorul este persoana împuternicită (art. 28 din Regulamentul (UE) 2016/679, GDPR); regulile se stabilesc în acordul de prelucrare a datelor, anexă la contract;',
        'datele se prelucrează doar pentru activitatea unității, nu se vând și nu se folosesc pentru publicitate;',
        'datele stau pe servere din Uniunea Europeană (Frankfurt, Germania); furnizorii din afara UE primesc date doar pentru funcțiile descrise mai jos, cu garanțiile GDPR (cadrul UE–SUA privind protecția datelor sau clauzele contractuale standard);',
        'se aplică măsurile de securitate din specificațiile tehnice (art. 32 GDPR);',
        'furnizorul ajută unitatea să răspundă cererilor părinților (acces, rectificare, ștergere) și o anunță fără întârziere despre orice incident de securitate, în termenele din contract.',
      ]),
      T('Furnizorii care primesc date (persoane împuternicite secundare)', 2),
      TAB(['Furnizor', 'Pentru ce', 'Ce date'], [
        ['Render Services, Inc.', 'găzduirea serverului și a bazei de date, în UE (Frankfurt)', 'toate datele platformei, criptate pe disc'],
        ['Brevo (Sendinblue SAS, Franța)', 'emailurile (invitații, parole, anunțuri)', 'adresa de email și mesajul'],
        ...(p ? [] : [
          ['Anthropic, PBC (SUA)', 'raportul zilei: propunerea de text cerută de învățător', 'ce a lucrat copilul în ziua aceea și notițele învățătorului, fără numele copilului și ale colegilor'],
          ['Anthropic, PBC (SUA)', 'propuneri de întrebări pentru profesori', 'doar subiectul lecției și cererea profesorului, fără date despre elevi'],
          ['Anthropic, PBC (SUA)', 'PRIMII: ciornele documentelor cerute de școală', 'documentele proiectului încărcate de școală, cu datele din ele'],
        ]),
        ['Google Ireland Ltd.', 'doar pentru cine alege „Continuă cu Google”', 'numele, emailul și un identificator'],
      ]),
      P('Lista la zi este în Politica de confidențialitate sKOOLplay, secțiunea 6.'),
      T('Rezumatul evaluării de impact (DPIA)', 2),
      P(p
        ? 'De ce: platforma înregistrează sistematic date despre copii de 3–6 ani (prezența, observațiile, fișele de progres, fotografiile din album, alergiile). Evaluarea o face grădinița, cu responsabilul ei cu protecția datelor.'
        : 'De ce: platforma înregistrează sistematic răspunsurile și progresul elevilor de 6–11 ani (lista ANSPDCP, Decizia nr. 174/2018). Evaluarea o face școala, cu responsabilul ei cu protecția datelor.'),
      TAB(['Riscul', 'Măsurile'], [
        ['Acces neautorizat la conturi', 'parole stocate ca amprente (scrypt), sesiuni în cookie-uri sigure, fiecare rol vede doar ce îi trebuie, ieșirea din cont pe tabla clasei'],
        ['Scurgere de date de la furnizor', 'HTTPS, criptarea pe disc, acces administrativ restrâns, jurnalul acțiunilor, anunțarea unității'],
        ['Pierderea datelor', p ? 'copie zilnică a bazei de date (14 zile); fotografiile albumului nu intră încă în copii' : 'copie zilnică a bazei de date (14 zile)'],
        ['Transfer în afara UE', 'doar pentru funcțiile de mai sus, cu garanțiile GDPR; numele copiilor nu pleacă la furnizorul de inteligență artificială'],
        ['Folosirea datelor în alt scop', 'interzisă prin contract; fără publicitate și fără instrumente de urmărire'],
        [p ? 'Date despre sănătate (alergiile din meniu) și fotografii' : 'Etichetarea elevilor (de exemplu, în remediere)', p
          ? 'le văd doar oamenii grădiniței care au nevoie; fotografiile doar familiile care și-au dat acordul, 365 de zile'
          : 'rezultatele de remediere le văd doar învățătorul și directorul; fără clasamente pentru elevi și părinți'],
        ['Părinții nu înțeleg prelucrarea', 'informarea părinților la începutul anului; Politica de confidențialitate publică'],
      ]),
      P(`Riscul rămas, după măsuri: ${G('scăzut / mediu / ridicat, după evaluarea unității')}. Modelul complet al evaluării de impact și al informării pentru părinți îl trimitem la cerere.`),
      TAB(['Furnizorul (reprezentant legal)', 'Unitatea (director; avizul responsabilului cu protecția datelor)'], [[FURNIZOR.reprezentant_nume ? `${FURNIZOR.reprezentant_nume}, ${FURNIZOR.reprezentant_functie || 'administrator'}; ${G('data, semnătura')}` : G('nume, data, semnătura'), G('nume, data, semnătura')]]),
    ],
  };
}

// 05 / 06 · oferta de preț
function docOferta(c, n) {
  const p = c.tip === 'primarie';
  const q = cantitate(c);
  const pu = !p && c.pret ? `${lei(c.pret)} lei` : G('prețul pe unitate, fără TVA');
  const val = !p && c.pret && q.n ? `${lei(c.pret * q.n)} lei` : G('valoarea fără TVA');
  return {
    fisier: `${n}-oferta-de-pret`,
    titlu: 'Ofertă de preț (model)',
    blocuri: [
      NOTA('Model orientativ. Oferta fermă o trimite furnizorul, semnată, la cererea unității.'),
      TAB([], [
        ['Furnizorul', furnizorRand()],
        ['Contact', `${EMAIL} · ${FURNIZOR.telefon_asistenta}`],
        ['Beneficiarul', p ? `${c.primaria} / ${c.nume}` : c.nume],
        ['CIF beneficiar', p ? G('CIF-ul primăriei') : c.cif],
        ['Data ofertei / valabilă până la', G('data și termenul de valabilitate')],
      ]),
      TAB(['Produsul', 'Unitatea', 'Cantitatea', 'Preț unitar fără TVA', 'Valoare fără TVA'], [
        [p ? 'Licență sKOOLplay, portalul grădiniței, pe an școlar' : 'Licență sKOOLplay „O clasă” (un învățător, cel mult 30 de elevi), pe an școlar', q.unitate, q.n ? nr(q.n) : G('cantitatea'), pu, val],
        [G('alte servicii, dacă e cazul (de exemplu, serviciile PRIMII)'), '', '', '', ''],
      ]),
      P(`TVA: ${G('cota în vigoare și valoarea')}. Total cu TVA: ${G('totalul')}.`),
      P('Termenul de livrare: online, după comandă sau contract. Factura: prin RO e-Factura.'),
      P('Conținutul licenței: vedeți „Specificațiile tehnice”.'),
      TAB(['Furnizorul', 'Beneficiarul (am luat la cunoștință)'], [[G('nume, data, semnătura'), G('nume, data, semnătura')]]),
    ],
  };
}

// 06 / 07 · cum se plătește
function docPlata(c, n) {
  const p = c.tip === 'primarie';
  return {
    fisier: `${n}-cum-se-plateste`,
    titlu: 'Cum se plătește: sursele de finanțare și procedura',
    blocuri: [
      NOTA(`${VERIFICAT_CONTABIL} Sunt informații generale, nu consultanță juridică sau contabilă; regulile și pragurile se schimbă.`),
      T('1. Din ce bani', 2),
      L(p
        ? [
            'Bugetul local: primăria, ca ordonator principal de credite, poate prevedea suma în bugetul grădiniței (de exemplu, din finanțarea complementară) sau poate cumpăra licența pentru grădinițele din subordine.',
            'Finanțarea de bază a grădiniței, titlul 20 „Bunuri și servicii”, dacă suma e prevăzută în buget și justificată.',
            'Proiecte (de exemplu, proiecte europene sau ale primăriei), după regulile finanțatorului.',
          ]
        : [
            'Finanțarea de bază, titlul 20 „Bunuri și servicii”: Ministerul Educației a precizat public că abonamentele la platforme educaționale se pot plăti din finanțarea de bază, dacă sunt prevăzute în buget și justificate. Articolul bugetar îl alege contabilul.',
            'Proiectul PRIMII: doar dacă cheltuiala e prevăzută în bugetul proiectului aprobat și e eligibilă după ghid (de verificat cu echipa de proiect). Platforma are secțiunea PRIMII, pentru echipă, activități, documente și pontaj.',
            'Alte proiecte sau finanțări (de exemplu, bugetul local sau proiecte europene), după regulile finanțatorului.',
          ]),
      P('Bugetul se face la începutul anului: prevedeți suma în propunerea de buget cât mai devreme.'),
      T('2. Procedura', 2),
      L([
        'Achiziția directă: Legea nr. 98/2016, art. 7 alin. (5). Pragul pentru produse și servicii este, la data acestui dosar, 270.120 lei fără TVA. ⚠️ De verificat de contabil pragul în vigoare.',
        'Achiziția directă se face de regulă din catalogul electronic SEAP/SICAP (HG nr. 395/2016, art. 43). Căutați „sKOOLplay” în catalog; dacă pachetul nu apare încă, scrieți-ne la ' + EMAIL + '.',
        'Cheltuiala se angajează doar cu credite bugetare și cu viza de control financiar preventiv.',
        'Factura vine prin RO e-Factura (obligatoriu pentru instituțiile publice). Plata se face după recepție, de regulă în cel mult 30 de zile (Legea nr. 72/2013).',
      ]),
      T('3. Pașii, pe scurt', 2),
      TAB(['Pasul', 'Cine', 'Documentul'], p
        ? [
            ['Cererea de includere în buget', 'directorul grădiniței', '01 · Adresa către primărie, cu 03 și 04'],
            ['Referatul și aprobarea', 'compartimentul primăriei, primarul', '02 · Referatul de necesitate'],
            ['Angajamentul și viza CFP', 'compartimentul economic', G('documentele proprii')],
            ['Comanda din SICAP și contractul', 'compartimentul de achiziții', '06 · Oferta; contractul sKOOLplay'],
            ['Recepția și plata', 'grădinița / primăria', 'factura prin RO e-Factura'],
          ]
        : [
            ['Referatul de necesitate', 'compartimentul solicitant', '01 · Referatul, cu 02 și 03'],
            ['Aprobarea', 'directorul (ordonator de credite)', '01 · Referatul semnat'],
            ['Angajamentul și viza CFP', 'contabilul', 'în aplicație: 🧾 ALOP și CFP'],
            ['Comanda din SICAP și contractul', 'directorul / responsabilul cu achizițiile', '05 · Oferta; contractul sKOOLplay'],
            ['Recepția, lichidarea, ordonanțarea și plata', 'contabilul', 'factura prin RO e-Factura; în aplicație: 🧾 ALOP și CFP, 💸 Plăți (OPME)'],
          ]),
      P('Contractul-model sKOOLplay, cu acordul de prelucrare a datelor, îl trimitem la cerere.'),
    ],
  };
}

/** Toate documentele dosarului, în ordine. */
function documente(c) {
  if (c.tip === 'primarie') return [docCitire(c), docAdresaPrimarie(c), docReferatPrimarie(c), docJustificare(c, '03'), docSpecificatii(c, '04'), docGdpr(c, '05'), docOferta(c, '06'), docPlata(c, '07')];
  return [docCitire(c), docReferatScoala(c), docJustificare(c, '02'), docSpecificatii(c, '03'), docGdpr(c, '04'), docOferta(c, '05'), docPlata(c, '06')];
}

// ---------- pagina de tipărit ----------
const golHtml = (t) => esc(t).replace(/\[de completat[^\]]*\]/g, (m) => `<span class="gol">${m}</span>`);
function blocHtml(b) {
  if (b.tip === 'titlu') return `<h${Math.min(3, (b.nivel || 1) + 1)}>${golHtml(b.text)}</h${Math.min(3, (b.nivel || 1) + 1)}>`;
  if (b.tip === 'lista') return `<ul>${b.elemente.map((x) => `<li>${golHtml(x)}</li>`).join('')}</ul>`;
  if (b.tip === 'tabel') {
    const cap = b.antet.length ? `<thead><tr>${b.antet.map((x) => `<th>${golHtml(x)}</th>`).join('')}</tr></thead>` : '';
    return `<table class="${b.antet.length ? '' : 'fisa'}">${cap}<tbody>${b.randuri.map((r) => `<tr>${r.map((x) => `<td>${golHtml(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  return `<p${b.nota ? ' class="nota"' : ''}>${golHtml(b.text)}</p>`;
}

const CSS = `
@page { size: A4; margin: 16mm 16mm 14mm; }
* { box-sizing: border-box; }
body { font-family: 'Segoe UI', Arial, sans-serif; color: #111; margin: 0; padding: 20px; background: #eef1f6; }
.bara { max-width: 210mm; margin: 0 auto 14px; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.bara a, .bara button { font: inherit; font-weight: 600; padding: 9px 14px; border-radius: 8px; border: 1px solid #1f4fa3; background: #fff; color: #1f4fa3; text-decoration: none; cursor: pointer; }
.bara .plin { background: #1f4fa3; color: #fff; }
.bara span { color: #444; font-size: 13px; flex-basis: 100%; }
.foaie { background: #fff; max-width: 210mm; margin: 0 auto 18px; padding: 16mm; box-shadow: 0 2px 10px rgba(0,0,0,.12); }
.antet { display: flex; justify-content: space-between; gap: 12px; border-bottom: 2px solid #1f4fa3; padding-bottom: 8px; margin-bottom: 14px; font-size: 11px; color: #444; }
.antet b { color: #1f4fa3; font-size: 13px; }
h1 { font-size: 20px; margin: 6px 0 12px; }
h2 { font-size: 15px; margin: 16px 0 6px; }
h3 { font-size: 14px; margin: 12px 0 4px; }
p, li { line-height: 1.5; font-size: 13.5px; }
table { width: 100%; border-collapse: collapse; margin: 10px 0; font-size: 12.5px; }
th, td { border: 1px solid #aaa; padding: 6px 8px; vertical-align: top; text-align: left; }
th { background: #e7eef7; }
table.fisa td:first-child { width: 34%; font-weight: 600; background: #f6f8fc; }
.gol { background: #fff3b0; border-bottom: 1px dashed #b45309; padding: 0 2px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
h2, h3 { break-after: avoid; }
tr { break-inside: avoid; }
.nota { border-left: 4px solid #d97706; background: #fff8eb; padding: 6px 10px; }
.subsol { font-size: 10.5px; color: #555; border-top: 1px solid #ccc; margin-top: 18px; padding-top: 6px; }
@media print { body { background: none; padding: 0; } .bara { display: none; } .foaie { box-shadow: none; margin: 0; padding: 0; max-width: none; page-break-after: always; } .foaie:last-child { page-break-after: auto; } p, li { font-size: 12.5px; line-height: 1.42; } h2 { margin-top: 12px; } .subsol { display: none; } }
@media (max-width: 600px) { body { padding: 8px; } .foaie { padding: 14px; } table { font-size: 11.5px; } th, td { padding: 4px 5px; } }
`;

/** Pagina întreagă (toate documentele, câte o foaie A4 fiecare). `zip`: linkul arhivei (lipsește în fișierul din arhivă). */
function paginaHtml(c, docs, { zip = null, alta = null } = {}) {
  const gen = new Date().toISOString().slice(0, 10).split('-').reverse().join('.');
  const antet = `<div class="antet"><div><b>sKOOLplay</b> · dosarul de achiziție${c.tip === 'primarie' ? ' (varianta pentru primărie)' : ''}</div><div>${esc(c.public ? 'Varianta publică, fără date de unitate' : c.nume)} · model de completat, nu document oficial</div></div>`;
  const foi = docs.map((d) => `<section class="foaie">${antet}<h1>${golHtml(d.titlu)}</h1>${d.blocuri.map(blocHtml).join('\n')}<div class="subsol">Model generat de sKOOLplay pe ${gen}. Nu este un document oficial: se completează, se verifică și se semnează de unitate.</div></section>`).join('\n');
  const bara = zip
    ? `<div class="bara"><button class="plin" onclick="print()">🖨️ Tipărește</button><a href="${esc(zip)}">📦 Descarcă dosarul (.zip)</a>${alta ? `<a href="${esc(alta.href)}">${esc(alta.text)}</a>` : ''}<span>Fișierele Word din arhivă se pot completa și schimba. Câmpurile galbene sunt de completat.</span></div>`
    : '';
  return `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(docs[0].titlu)}</title><style>${CSS}</style></head><body>${bara}${foi}</body></html>`;
}

/** Arhiva: câte un .docx pe document, plus pagina întreagă (.html, de tipărit). */
function arhiva(c, docs) {
  const fisiere = docs.map((d) => ({ nume: `${d.fisier}.docx`, date: office.construiesteDocx({ titlu: d.titlu, blocuri: d.blocuri }) }));
  fisiere.push({ nume: 'dosar-complet.html', date: paginaHtml(c, docs) });
  return office.scrieZip(fisiere);
}

// ---------- rutele ----------
const numeFisier = (c) => `dosar-achizitie-skoolplay${c.tip === 'primarie' ? '-primarie' : ''}${c.u ? `-${String(c.u.nume).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50).toLowerCase()}` : ''}.zip`;
const trimiteHtml = (res, html) => res.set({ 'Cache-Control': 'no-store', 'Content-Type': 'text/html; charset=utf-8' }).send(html);
const trimiteZip = (res, c, docs) => res.set({ 'Cache-Control': 'no-store', 'Content-Type': 'application/zip', 'Content-Disposition': `attachment; filename="${numeFisier(c)}"` }).send(arhiva(c, docs));

/** Dosarul unei unități: doar directorul și contabilitatea ei (și administratorul platformei). */
function dinCont(req) {
  const orgId = Number(req.params.orgId);
  const rol = orgRole(req.user, orgId);
  if (!ROLURI.includes(rol)) throw new HttpError(403, 'Dosarul de achiziție îl descarcă directorul sau contabilitatea unității.');
  const u = dateUnitate(orgId);
  if (u.gradinita && u.privat) throw new HttpError(400, 'Dosarul de achiziție este pentru școli și grădinițe de stat (cumpărarea din bugetul public).');
  const tip = req.query.pentru === 'primarie' || u.gradinita ? 'primarie' : 'scoala';
  return context({ tip, unitate: u });
}

const router = express.Router();
router.get('/orgs/:orgId/dosar-achizitie', requireUser, (req, res) => {
  const c = dinCont(req);
  const q = c.tip === 'primarie' && !c.u.gradinita ? '?pentru=primarie' : '';
  const alta = c.u.gradinita ? null : c.tip === 'primarie'
    ? { href: `/api/orgs/${c.u.id}/dosar-achizitie`, text: '🏫 Varianta pentru școală' }
    : { href: `/api/orgs/${c.u.id}/dosar-achizitie?pentru=primarie`, text: '🏛️ Varianta pentru primărie' };
  trimiteHtml(res, paginaHtml(c, documente(c), { zip: `/api/orgs/${c.u.id}/dosar-achizitie.zip${q}`, alta }));
});
router.get('/orgs/:orgId/dosar-achizitie.zip', requireUser, (req, res) => {
  const c = dinCont(req);
  trimiteZip(res, c, documente(c));
});

/** Varianta publică (pagina „Despre”): aceleași modele, fără nicio dată de unitate. */
const pub = express.Router();
const tipPublic = (req) => (req.query.pentru === 'primarie' ? 'primarie' : 'scoala');
pub.get('/dosar-achizitie', (req, res) => {
  const c = context({ tip: tipPublic(req) });
  const alta = c.tip === 'primarie' ? { href: '/dosar-achizitie', text: '🏫 Varianta pentru școală' } : { href: '/dosar-achizitie?pentru=primarie', text: '🏛️ Varianta pentru primărie (grădinițele de stat)' };
  trimiteHtml(res, paginaHtml(c, documente(c), { zip: `/dosar-achizitie.zip${c.tip === 'primarie' ? '?pentru=primarie' : ''}`, alta }));
});
pub.get('/dosar-achizitie.zip', (req, res) => {
  const c = context({ tip: tipPublic(req) });
  trimiteZip(res, c, documente(c));
});

module.exports = { router, pub, documente, context, dateUnitate, paginaHtml, arhiva, pretClasa };
