'use strict';
// 📋 Raportul anual de evaluare de la finalul clasei pregătitoare și al clasei I (Anexele nr. 1 și nr. 2 la Metodologia de
// completare și valorificare a rapoartelor descriptive de evaluare, aprobată prin OME nr. 6.583/2024).
// Structura: patru domenii, competențele lor și un singur nivel bifat pe competență (nerealizată, realizată cu sprijin,
// realizată independent); la final punctele tari și aspectele care necesită remediere sau aprofundare.
// Codurile competențelor din anexă sunt cele din programele școlare ale clasei (CLR, MEM, DP, EF), deci
// fiecare răspuns al copilului la o lecție din aplicație se poate lega de competențele lecției (curriculum/programe).
// Aplicația propune un nivel doar unde copilul are destule răspunsuri; ce nu se vede din întrebări (mișcarea, igiena,
// dialogul, interesul) rămâne observația învățătorului. Se tipărește doar ce a confirmat învățătorul.
const fs = require('node:fs');
const path = require('node:path');
const { one, all, run, tx, db } = require('./db');
const { HttpError } = require('./auth');

const NIVELURI = ['Nerealizată', 'Realizată cu sprijin', 'Realizată independent'];
const SCURT = ['N', 'S', 'I'];
/** Câte răspunsuri trebuie ca să propunem un nivel, și pragurile (procent de răspunsuri corecte). */
const MINIM = 10;
const PRAG_INDEPENDENT = 75;
const PRAG_SPRIJIN = 50;

// d = domeniul, g = competența generală, s = competențele specifice [cod, text, doarObservatie]
// Anexa nr. 1: clasa pregătitoare.
const DOMENII_CP = [
  {
    cheie: 'limbaj', nume: 'Dezvoltarea limbajului și a comunicării', programa: '0-romana',
    generale: [
      ['1', 'Receptarea de mesaje orale în contexte de comunicare cunoscute', [
        ['1.1', 'Identifică semnificația unui mesaj scurt, pe teme familiare, rostit clar și rar'],
        ['1.2', 'Identifică informații variate dintr-un mesaj scurt, rostit clar și rar'],
        ['1.3', 'Identifică sunetul inițial și/sau final dintr-un cuvânt, silabele și cuvintele din propoziții rostite clar și rar'],
        ['1.4', 'Exprimă interes pentru receptarea de mesaje orale, în contexte de comunicare cunoscute', true],
      ]],
      ['2', 'Exprimarea de mesaje orale în diverse situații de comunicare', [
        ['2.1', 'Pronunță clar sunetele și cuvintele în enunțuri simple', true],
        ['2.2', 'Transmite informații referitoare la sine și la universul apropiat, prin mesaje scurte'],
        ['2.3', 'Participă cu interes la dialoguri scurte, în situații de comunicare uzuală', true],
      ]],
      ['3', 'Receptarea unei varietăți de mesaje scrise, în contexte de comunicare cunoscute', [
        ['3.1', 'Recunoaște cuvinte uzuale, din universul apropiat, scrise cu litere mari și mici de tipar'],
        ['3.2', 'Identifică semnificația unei/unor imagini care prezintă întâmplări, fenomene, evenimente familiare'],
        ['3.3', 'Identifică semnificația unor simboluri care transmit mesaje de necesitate imediată, din universul familiar'],
        ['3.4', 'Exprimă în cuvinte proprii mesaje redate pe suport vizual sau auditiv, manifestând interes pentru lucrul cu cartea'],
      ]],
      ['4', 'Redactarea de mesaje în diverse situații de comunicare', [
        ['4.1', 'Trasează elemente grafice și contururile literelor, folosind resurse variate', true],
        ['4.2', 'Redactează mesaje simple, în contexte uzuale de comunicare', true],
        ['4.3', 'Exprimă idei, trăiri personale și informații prin intermediul limbajelor neconvenționale', true],
      ]],
    ],
  },
  {
    cheie: 'cognitiv', nume: 'Dezvoltarea cognitivă', programa: '0-matematica',
    generale: [
      ['1', 'Utilizarea numerelor în calcule elementare', [
        ['1.1', 'Recunoaște și scrie numerele în concentrul 0-31'],
        ['1.2', 'Compară numerele în concentrul 0-31'],
        ['1.3', 'Ordonează numerele în concentrul 0-31 folosind poziționarea pe axa numerelor'],
        ['1.4', 'Efectuează adunări și scăderi în concentrul 0-31, prin adăugarea/extragerea a 1-5 elemente dintr-o mulțime dată'],
        ['1.5', 'Efectuează adunări repetate/scăderi repetate prin numărare și reprezentări obiectuale în concentrul 0-31'],
        ['1.6', 'Utilizează denumiri și simboluri matematice (sumă, total, diferență, =, +, -) în rezolvarea și/sau compunerea de probleme'],
      ]],
      ['2', 'Evidențierea caracteristicilor geometrice ale unor obiecte localizate în spațiul înconjurător', [
        ['2.1', 'Se orientează și se mișcă în spațiu în raport cu repere/direcții precizate, folosind sintagme de tipul: în, pe, deasupra, dedesubt, lângă, în fața, în spatele, sus, jos, stânga, dreapta, orizontal, vertical, oblic'],
        ['2.2', 'Identifică forme geometrice plane (pătrat, triunghi, dreptunghi, cerc) și corpuri geometrice (cub, cuboid, sferă) în obiecte manipulate de copii și în mediul înconjurător'],
      ]],
      ['3', 'Identificarea unor fenomene/relații/regularități/structuri din mediul apropiat', [
        ['3.1', 'Descrie fenomene/procese/structuri repetitive simple din mediul apropiat, în scopul identificării unor regularități'],
        ['3.2', 'Manifestă grijă pentru comportarea corectă în relație cu mediul familiar', true],
      ]],
      ['4', 'Generarea unor explicații simple prin folosirea unor elemente de logică', [
        ['4.1', 'Formulează observații asupra mediului apropiat folosind limbajul comun, reprezentări prin desene și operatorii logici „și”, „nu”'],
        ['4.2', 'Identifică relațiile de tipul „dacă... atunci…” între două evenimente succesive'],
      ]],
      ['5', 'Rezolvarea de probleme pornind de la sortarea și reprezentarea unor date', [
        ['5.1', 'Sortează/clasifică obiecte/materiale etc., pe baza unui criteriu dat'],
        ['5.2', 'Rezolvă probleme în care intervin operații de adunare sau scădere cu 1-5 unități în concentrul 0-31, cu ajutorul obiectelor'],
      ]],
      ['6', 'Utilizarea unor etaloane convenționale pentru măsurări și estimări', [
        ['6.1', 'Utilizează măsuri neconvenționale pentru determinarea și compararea lungimilor'],
        ['6.2', 'Utilizează unități de măsură pentru determinarea/estimarea duratelor unor evenimente familiare'],
        ['6.3', 'Realizează schimburi echivalente valoric folosind reprezentări neconvenționale în probleme-joc simple de tip venituri-cheltuieli, cu numere din concentrul 0-31'],
      ]],
    ],
  },
  {
    cheie: 'socio', nume: 'Dezvoltarea socio-emoțională, a capacităților și atitudinilor de învățare', programa: '0-dezvoltare',
    generale: [
      ['1', 'Manifestarea interesului pentru auto-cunoaștere și a atitudinii pozitive față de sine și față de ceilalți', [
        ['1.1', 'Identifică trăsături personale elementare'],
        ['1.2', 'Identifică obiecte și activități simple de igienă personală'],
      ]],
      ['2', 'Exprimarea adecvată a emoțiilor în interacțiunea cu copii și adulți cunoscuți', [
        ['2.1', 'Recunoaște emoțiile de bază în situații simple, familiare'],
        ['2.2', 'Identifică regulile de comunicare în activitatea școlară'],
        ['2.3', 'Explorează caracteristicile ființelor și obiectelor preferate și interacțiunea simplă cu acestea'],
      ]],
      ['3', 'Utilizarea abilităților și a atitudinilor specifice învățării în context școlar', [
        ['3.1', 'Identifică rutine în activitatea școlară'],
        ['3.2', 'Aplică tehnici simple care sprijină învățarea și succesul școlar', true],
        ['3.3', 'Identifică hobby-uri, jocuri și activități preferate'],
      ]],
    ],
  },
  {
    cheie: 'fizic', nume: 'Dezvoltarea fizică și motrică', programa: '0-educatie-fizica',
    generale: [
      ['1', 'Valorificarea achizițiilor psiho-motrice în menținerea sănătății și a dezvoltării fizice armonioase', [
        ['1.1', 'Recunoaște influența soarelui și a temperaturii asupra sănătății'],
        ['1.2', 'Identifică principalele caracteristici ale posturii corporale corecte'],
        ['1.3', 'Utilizează cu interes variantele de mișcări specifice segmentelor corpului', true],
        ['1.4', 'Respectă regulile de igienă personală', true],
      ]],
      ['2', 'Exersarea deprinderilor și a capacităților motrice în funcție de capacitatea psiho-motrică individuală', [
        ['2.1', 'Aplică deprinderile motrice în condiții de joc', true],
        ['2.2', 'Participă la jocuri dinamice care antrenează capacitățile motrice individuale', true],
        ['2.3', 'Redă prin limbaj corporal acțiuni/trăiri personale', true],
      ]],
      ['3', 'Participarea la jocurile și activitățile motrice organizate sau spontane', [
        ['3.1', 'Sesizează regulile necesare desfășurării jocurilor'],
        ['3.2', 'Participă la activități motrice organizate în grup', true],
        ['3.3', 'Manifestă atitudine de cooperare, întrajutorare și fair-play în timpul jocurilor', true],
      ]],
    ],
  },
];

// Anexa nr. 2: clasa I (textele din anexă; ce nu se vede din întrebări e doar din observația învățătorului).
const DOMENII_I = [
  {
    cheie: 'limbaj', nume: 'Dezvoltarea limbajului și a comunicării', programa: '1-romana',
    generale: [
      ['1', 'Receptarea de mesaje orale în contexte de comunicare cunoscute', [
        ['1.1', 'Identifică semnificația unui mesaj oral, pe teme accesibile, rostit cu claritate'],
        ['1.2', 'Identifică informații variate dintr-un mesaj rostit cu claritate'],
        ['1.3', 'Identifică sunete, silabe, cuvinte în enunțuri rostite cu claritate'],
        ['1.4', 'Exprimă interesul pentru receptarea de mesaje orale, în contexte de comunicare cunoscute', true],
      ]],
      ['2', 'Exprimarea de mesaje orale în diverse situații de comunicare', [
        ['2.1', 'Formulează enunțuri proprii în diverse situații de comunicare', true],
        ['2.2', 'Transmite informații prin intermediul mesajelor simple'],
        ['2.3', 'Participă cu interes la dialoguri simple, în diferite contexte de comunicare', true],
        ['2.4', 'Exprimă propriile idei referitoare la contexte familiare, manifestând interes și încredere în sine', true],
      ]],
      ['3', 'Receptarea unei varietăți de mesaje scrise, în contexte de comunicare cunoscute', [
        ['3.1', 'Citește cuvinte și propoziții scurte, scrise cu litere de tipar sau de mână'],
        ['3.2', 'Identifică mesajul unui scurt text care prezintă întâmplări, fenomene, evenimente familiare'],
        ['3.3', 'Identifică semnificația unor simboluri din universul familiar, care transmit mesaje simple'],
        ['3.4', 'Exprimă interes pentru lectura unor texte simple, susținute de suport imagistic', true],
      ]],
      ['4', 'Redactarea de mesaje în diverse situații de comunicare', [
        ['4.1', 'Scrie literele de mână', true],
        ['4.2', 'Redactează mesaje scurte, formate din cuvinte scrise cu litere de mână, folosind materiale diverse', true],
        ['4.3', 'Exprimă idei și sentimente prin intermediul limbajelor convenționale și neconvenționale', true],
      ]],
    ],
  },
  {
    cheie: 'cognitiv', nume: 'Dezvoltarea cognitivă', programa: '1-matematica',
    generale: [
      ['1', 'Utilizarea numerelor în calcule elementare', [
        ['1.1', 'Scrie, citește și formează numere până la 100'],
        ['1.2', 'Compară numerele în concentrul 0-100'],
        ['1.3', 'Ordonează numerele în concentrul 0-100, folosind poziționarea pe axa numerelor, estimări, aproximări'],
        ['1.4', 'Efectuează adunări și scăderi, mental și în scris, în concentrul 0-100, recurgând frecvent la numărare'],
        ['1.5', 'Efectuează adunări repetate/scăderi repetate prin numărare și reprezentări obiectuale în concentrul 0-100'],
        ['1.6', 'Utilizează denumiri și simboluri matematice (termen, sumă, total, diferență, <, >, =, +, -) în rezolvarea și/sau compunerea de probleme'],
      ]],
      ['2', 'Evidențierea caracteristicilor geometrice ale unor obiecte localizate în spațiul înconjurător', [
        ['2.1', 'Se orientează și se mișcă în spațiu în raport cu repere/direcții date folosind sintagme de tipul: în, pe, deasupra, dedesubt, lângă, în față, în spate, stânga, dreapta, orizontal, vertical, oblic, interior, exterior'],
        ['2.2', 'Recunoaște figuri și corpuri geometrice în mediul apropiat și în reprezentări plane accesibile (incluzând desene, reproduceri de artă, reprezentări schematice)'],
      ]],
      ['3', 'Identificarea unor fenomene/relații/regularități/structuri din mediul apropiat', [
        ['3.1', 'Rezolvă probleme prin observarea unor regularități din mediul apropiat'],
        ['3.2', 'Manifestă grijă pentru comportarea corectă în relație cu mediul natural', true],
      ]],
      ['4', 'Generarea unor explicații simple prin folosirea unor elemente de logică', [
        ['4.1', 'Formulează rezultatele unor observații, folosind câțiva termeni științifici, reprezentări prin desene și operatorii logici „și”, „sau”, „nu”'],
        ['4.2', 'Identifică consecințe ale unor acțiuni, fenomene, procese simple'],
      ]],
      ['5', 'Rezolvarea de probleme pornind de la sortarea și reprezentarea unor date', [
        ['5.1', 'Sortează și clasifică unele date din mediul apropiat pe baza a două criterii'],
        ['5.2', 'Rezolvă probleme simple în care intervin operații de adunare sau scădere în concentrul 0-100, cu sprijin în obiecte, imagini sau reprezentări schematice'],
      ]],
      ['6', 'Utilizarea unor etaloane convenționale pentru măsurări și estimări', [
        ['6.1', 'Utilizează măsuri neconvenționale pentru determinarea și compararea capacităților și a lungimilor'],
        ['6.2', 'Utilizează unități de măsură pentru determinarea și compararea duratelor unor activități cotidiene'],
        ['6.3', 'Realizează schimburi echivalente valoric folosind reprezentări convenționale standard și nonstandard în probleme-joc simple de tip venituri-cheltuieli, cu numere din concentrul 0-100'],
        ['6.4', 'Identifică unități de măsură uzuale pentru lungime, capacitate (centimetrul, litrul) și unele instrumente adecvate'],
      ]],
    ],
  },
  {
    cheie: 'socio', nume: 'Dezvoltarea socio-emoțională, a capacităților și atitudinilor de învățare', programa: '1-dezvoltare',
    generale: [
      ['1', 'Manifestarea interesului pentru auto-cunoaștere și a atitudinii pozitive față de sine și față de ceilalți', [
        ['1.1', 'Prezintă trăsături personale elementare, în contexte variate'],
        ['1.2', 'Identifică reguli de igienă personală'],
      ]],
      ['2', 'Exprimarea adecvată a emoțiilor în interacțiunea cu copii și adulți cunoscuți', [
        ['2.1', 'Asociază emoții de bază cu elemente simple de limbaj nonverbal și paraverbal'],
        ['2.2', 'Transmite mesaje verbale și nonverbale simple despre propriile experiențe de viață', true],
        ['2.3', 'Explorează/descoperă/identifică caracteristici necesare pentru a fi bun prieten'],
      ]],
      ['3', 'Utilizarea abilităților și a atitudinilor specifice învățării în context școlar', [
        ['3.1', 'Identifică sarcini de lucru simple în contexte variate'],
        ['3.2', 'Evidențiază/recunoaște importanța învățării pentru propria persoană', true],
        ['3.3', 'Explorează meserii cunoscute sau preferate'],
      ]],
    ],
  },
  {
    cheie: 'fizic', nume: 'Dezvoltarea fizică și motrică', programa: '1-educatie-fizica',
    generale: [
      ['1', 'Valorificarea achizițiilor psiho-motrice în menținerea sănătății și a dezvoltării fizice armonioase', [
        ['1.1', 'Recunoaște influențele aerului și apei asupra sănătății'],
        ['1.2', 'Demonstrează principalele caracteristici ale posturii corporale corect adoptate'],
        ['1.3', 'Utilizează cu interes variantele de mișcări specifice principalelor segmente corporale', true],
        ['1.4', 'Respectă regulile de igienă personală', true],
      ]],
      ['2', 'Exersarea deprinderilor și a capacităților motrice în funcție de capacitatea psiho-motrică individuală', [
        ['2.1', 'Efectuează acțiuni motrice specifice unor forme de manifestare a capacităților motrice', true],
        ['2.2', 'Aplică deprinderile motrice în condiții de joc și de întrecere', true],
        ['2.3', 'Aplică deprinderile de expresivitate corporală și pe cele adaptate din diferite discipline sportive', true],
      ]],
      ['3', 'Participarea la jocurile și activitățile motrice organizate sau spontane', [
        ['3.1', 'Sesizează regulile necesare desfășurării jocurilor și altor activități motrice'],
        ['3.2', 'Participă la activități specifice educației fizice, organizate în grup', true],
        ['3.3', 'Manifestă atitudini de cooperare, întrajutorare și fair-play în timpul activităților motrice', true],
      ]],
    ],
  },
];

/** O anexă: domeniile, lista plată a competențelor { cheie: 'limbaj.1.1', domeniu, cod, text, generala, obs } și legătura cu lecțiile. */
function faAnexa(grade, nr, numeClasa, domenii) {
  const competente = domenii.flatMap((d) => d.generale.flatMap(([g, gNume, sp]) => sp.map(([cod, text, obs]) => ({ cheie: `${d.cheie}.${cod}`, domeniu: d.cheie, cod, text, generala: g, generala_nume: gNume, obs: !!obs }))));
  const peCheie = new Map(competente.map((c) => [c.cheie, c]));
  // Lecția din programă (id-ul din răspunsuri) → cheile competențelor din anexă care se pot vedea din întrebări.
  const lectii = new Map();
  for (const d of domenii) {
    const p = JSON.parse(fs.readFileSync(path.join(__dirname, '../curriculum/programe', `${d.programa}.json`), 'utf8'));
    for (const u of p.unitati || [])
      for (const l of u.lectii || []) {
        const chei = (l.competente || []).map((c) => `${d.cheie}.${c}`).filter((k) => peCheie.has(k) && !peCheie.get(k).obs);
        if (chei.length) lectii.set(l.id, chei);
      }
  }
  return { grade, nr, numeClasa, domenii, competente, peCheie, lectii };
}
const ANEXE = {
  0: faAnexa(0, 1, 'clasei pregătitoare', DOMENII_CP),
  1: faAnexa(1, 2, 'clasei întâi', DOMENII_I),
};
/** Clasele care au raport anual de evaluare (pregătitoare și I). */
const CLASE = [0, 1];
const anexa = (grade) => {
  const a = ANEXE[grade];
  if (!a) throw new HttpError(400, 'Raportul anual de evaluare (OME nr. 6.583/2024) se face la clasa pregătitoare și la clasa I.');
  return a;
};
const A = (cls) => anexa(cls.grade);
// Pentru clasa pregătitoare, ca până acum.
const DOMENII = DOMENII_CP;
const COMPETENTE = ANEXE[0].competente;
const LECTIE_COMPETENTE = ANEXE[0].lectii;

db.exec(`CREATE TABLE IF NOT EXISTS cp_rapoarte (
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  class_id    INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  niveluri    TEXT NOT NULL DEFAULT '{}',
  puncte_tari TEXT NOT NULL DEFAULT '',
  de_lucrat   TEXT NOT NULL DEFAULT '',
  stare       TEXT NOT NULL DEFAULT 'ciorna',
  informat_la TEXT,
  trimis_la   TEXT,
  updated_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  updated_at  TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, class_id)
)`);
if (!db.prepare('PRAGMA table_info(cp_rapoarte)').all().some((c) => c.name === 'trimis_la')) db.exec('ALTER TABLE cp_rapoarte ADD COLUMN trimis_la TEXT');

const elevi = (classId) => all('SELECT id, first_name, last_name FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', classId);
const numeElev = (s) => `${s.last_name || ''} ${s.first_name}`.trim();
const t = (v, n) => String(v ?? '').replace(/\r/g, '').trim().slice(0, n);

/** Nivelul propus după procentul de răspunsuri corecte: 2 independent, 1 cu sprijin, 0 nerealizată. */
const nivelDin = (p) => (p >= PRAG_INDEPENDENT ? 2 : p >= PRAG_SPRIJIN ? 1 : 0);

/** Pentru fiecare elev al clasei: { cheie: { raspunsuri, corecte, procent, nivel|null } } din răspunsurile la lecțiile clasei. */
function propuneri(cls) {
  const { lectii } = A(cls);
  const rows = all(
    `SELECT student_id, lesson, COUNT(*) AS n, SUM(correct) AS ok FROM answers
     WHERE class_id = ? AND student_id IS NOT NULL AND lesson LIKE ? GROUP BY student_id, lesson`,
    cls.id, `${cls.grade}-%`,
  );
  const pe = new Map();
  for (const r of rows) {
    const chei = lectii.get(r.lesson);
    if (!chei) continue;
    const m = pe.get(r.student_id) || new Map();
    pe.set(r.student_id, m);
    for (const k of chei) {
      const a = m.get(k) || { raspunsuri: 0, corecte: 0, lectii: 0 };
      a.raspunsuri += r.n;
      a.corecte += r.ok || 0;
      a.lectii += 1;
      m.set(k, a);
    }
  }
  const out = new Map();
  for (const [sid, m] of pe) {
    const o = {};
    for (const [k, a] of m) {
      const procent = Math.round((100 * a.corecte) / a.raspunsuri);
      o[k] = { raspunsuri: a.raspunsuri, procent, nivel: a.raspunsuri >= MINIM ? nivelDin(procent) : null };
    }
    out.set(sid, o);
  }
  return out;
}

const citeste = (r) => {
  let niv = {};
  try {
    niv = JSON.parse(r?.niveluri || '{}');
  } catch {}
  return { niveluri: niv, puncte_tari: r?.puncte_tari || '', de_lucrat: r?.de_lucrat || '', stare: r?.stare || null, informat_la: r?.informat_la || null, trimis_la: r?.trimis_la || null, updated_at: r?.updated_at || null };
};

function rapoarte(cls) {
  return new Map(all('SELECT * FROM cp_rapoarte WHERE class_id = ?', cls.id).map((r) => [r.student_id, citeste(r)]));
}

/** Clasa întreagă: elevii, nivelurile confirmate, propunerile, câte competențe are fiecare confirmate. */
function clasa(cls) {
  const { peCheie } = A(cls);
  const prop = propuneri(cls);
  const rap = rapoarte(cls);
  return elevi(cls.id).map((e) => {
    const r = rap.get(e.id) || citeste(null);
    return {
      id: e.id, nume: numeElev(e),
      niveluri: r.niveluri, propuneri: prop.get(e.id) || {},
      confirmate: Object.keys(r.niveluri).filter((k) => peCheie.has(k)).length,
      stare: r.stare, informat_la: r.informat_la, trimis_la: r.trimis_la,
    };
  });
}

function elevDin(cls, studentId) {
  const e = elevi(cls.id).find((x) => x.id === Number(studentId));
  if (!e) throw new HttpError(404, 'Elevul nu e în această clasă.');
  return e;
}

function scrie(cls, studentId, r, userId) {
  run(
    `INSERT INTO cp_rapoarte (student_id, class_id, niveluri, puncte_tari, de_lucrat, stare, informat_la, trimis_la, updated_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT (student_id, class_id) DO UPDATE SET niveluri = excluded.niveluri, puncte_tari = excluded.puncte_tari, de_lucrat = excluded.de_lucrat,
       stare = excluded.stare, informat_la = excluded.informat_la, trimis_la = excluded.trimis_la, updated_by = excluded.updated_by, updated_at = datetime('now')`,
    studentId, cls.id, JSON.stringify(r.niveluri), r.puncte_tari, r.de_lucrat, r.stare || 'ciorna', r.informat_la || null, r.trimis_la || null, userId,
  );
}

const valid = (v) => v === null || v === 0 || v === 1 || v === 2;

/** Schimbă nivelurile unor competențe (null = șterge bifa). Un raport final redevine ciornă dacă se schimbă. */
function seteazaNiveluri(cls, studentId, niveluri, userId) {
  const e = elevDin(cls, studentId);
  const { peCheie } = A(cls);
  if (!niveluri || typeof niveluri !== 'object' || Array.isArray(niveluri)) throw new HttpError(400, 'Lipsesc nivelurile.');
  const r = citeste(one('SELECT * FROM cp_rapoarte WHERE student_id = ? AND class_id = ?', e.id, cls.id));
  for (const [k, v] of Object.entries(niveluri)) {
    if (!peCheie.has(k)) throw new HttpError(400, `Competența ${k} nu e în raport.`);
    if (!valid(v)) throw new HttpError(400, 'Nivelul e 0 (nerealizată), 1 (cu sprijin) sau 2 (independent).');
    if (v === null) delete r.niveluri[k];
    else r.niveluri[k] = v;
  }
  if (r.stare === 'final') {
    r.stare = 'ciorna';
    r.trimis_la = null; // părintele nu mai vede raportul până nu e final din nou
  }
  scrie(cls, e.id, r, userId);
  return r.niveluri;
}

/** Confirmă propunerile: pentru o competență (toată clasa), pentru un domeniu sau pentru un elev. Nu suprascrie ce e deja bifat. */
function confirma(cls, { cheie = null, domeniu = null, student_id = null } = {}, userId) {
  const { peCheie, domenii } = A(cls);
  if (cheie && !peCheie.has(cheie)) throw new HttpError(400, 'Competența nu e în raport.');
  if (domeniu && !domenii.some((d) => d.cheie === domeniu)) throw new HttpError(400, 'Domeniul nu e în raport.');
  if (!cheie && !domeniu && !student_id) throw new HttpError(400, 'Alegeți competența, domeniul sau elevul.');
  const prop = propuneri(cls);
  const rap = rapoarte(cls);
  let n = 0;
  tx(() => {
    for (const e of elevi(cls.id)) {
      if (student_id && e.id !== Number(student_id)) continue;
      const p = prop.get(e.id) || {};
      const r = rap.get(e.id) || citeste(null);
      let schimbat = false;
      for (const [k, a] of Object.entries(p)) {
        if (a.nivel == null || k in r.niveluri) continue;
        if (cheie && k !== cheie) continue;
        if (domeniu && peCheie.get(k).domeniu !== domeniu) continue;
        r.niveluri[k] = a.nivel;
        schimbat = true;
        n += 1;
      }
      if (schimbat) {
        if (r.stare === 'final') {
          r.stare = 'ciorna';
          r.trimis_la = null;
        }
        scrie(cls, e.id, r, userId);
      }
    }
  });
  return n;
}

const scurtText = (c) => {
  const x = c.text.replace(/\s*\(.*?\)/g, '');
  return x.length > 110 ? `${x.slice(0, 107).trim()}…` : x;
};

/** Ciorna rândurilor de la final, din nivelurile confirmate (sau propuse, unde nu e nimic confirmat). */
function ciornaAprecieri(niveluri, prop = {}, grade = 0) {
  const { domenii, competente } = anexa(grade);
  const nivel = (k) => (k in niveluri ? niveluri[k] : prop[k]?.nivel ?? null);
  const tari = [];
  const lucru = [];
  for (const d of domenii) {
    const din = competente.filter((c) => c.domeniu === d.cheie);
    const bune = din.filter((c) => nivel(c.cheie) === 2);
    if (bune.length) tari.push(`- ${d.nume}: ${bune.slice(0, 2).map(scurtText).join('; ')}.`);
    const slabe = [...din.filter((c) => nivel(c.cheie) === 0), ...din.filter((c) => nivel(c.cheie) === 1)];
    if (slabe.length) lucru.push(`- ${d.nume}: ${slabe.slice(0, 2).map((c) => `${scurtText(c)} (${nivel(c.cheie) === 0 ? 'de remediat' : 'de consolidat'})`).join('; ')}.`);
  }
  return { puncte_tari: tari.slice(0, 4).join('\n'), de_lucrat: lucru.slice(0, 4).join('\n') };
}

/** Raportul unui elev: nivelurile, propunerile, textele de la final (ciornă dacă sunt goale). */
function raportElev(cls, studentId) {
  const e = elevDin(cls, studentId);
  const r = citeste(one('SELECT * FROM cp_rapoarte WHERE student_id = ? AND class_id = ?', e.id, cls.id));
  const prop = propuneri(cls).get(e.id) || {};
  const ciorna = ciornaAprecieri(r.niveluri, prop, cls.grade);
  return {
    elev: { id: e.id, nume: numeElev(e) },
    niveluri: r.niveluri, propuneri: prop, stare: r.stare, informat_la: r.informat_la, trimis_la: r.trimis_la,
    puncte_tari: r.puncte_tari || ciorna.puncte_tari, de_lucrat: r.de_lucrat || ciorna.de_lucrat,
    texte_salvate: !!(r.puncte_tari || r.de_lucrat), ciorna,
  };
}

/** Salvează textele de la final și, la cerere, marchează raportul final (doar cu toate competențele bifate). */
function salveazaElev(cls, studentId, { puncte_tari, de_lucrat, stare } = {}, userId) {
  const e = elevDin(cls, studentId);
  const r = citeste(one('SELECT * FROM cp_rapoarte WHERE student_id = ? AND class_id = ?', e.id, cls.id));
  if (puncte_tari !== undefined) r.puncte_tari = t(puncte_tari, 1500);
  if (de_lucrat !== undefined) r.de_lucrat = t(de_lucrat, 1500);
  if (stare !== undefined) {
    if (!['ciorna', 'final'].includes(stare)) throw new HttpError(400, 'Starea e „ciorna” sau „final”.');
    if (stare === 'final') {
      const lipsa = A(cls).competente.filter((c) => !(c.cheie in r.niveluri)).length;
      if (lipsa) throw new HttpError(400, `Mai ${lipsa === 1 ? 'este o competență' : `sunt ${lipsa}${lipsa >= 20 ? ' de' : ''} competențe`} fără nivel bifat. Bifați-le pe toate înainte de a salva raportul ca final.`);
      if (!r.puncte_tari.trim() || !r.de_lucrat.trim()) throw new HttpError(400, 'Completați punctele tari și aspectele care necesită remediere sau aprofundare.');
    }
    if (stare === 'ciorna') r.trimis_la = null;
    r.stare = stare;
  }
  scrie(cls, e.id, r, userId);
  return r;
}

function informat(cls, studentId, zi, userId) {
  const e = elevDin(cls, studentId);
  const r = citeste(one('SELECT * FROM cp_rapoarte WHERE student_id = ? AND class_id = ?', e.id, cls.id));
  if (zi !== null && !/^\d{4}-\d{2}-\d{2}$/.test(String(zi))) throw new HttpError(400, 'Data nu e bună.');
  if (zi && r.stare !== 'final') throw new HttpError(400, 'Salvați întâi raportul ca final, apoi bifați că l-ați comunicat părinților.');
  r.informat_la = zi;
  scrie(cls, e.id, r, userId);
  return r.informat_la;
}

/** Trimite raportul final părintelui (îl vede în pagina părinților și în aplicația pentru familii) sau îl retrage. */
function trimite(cls, studentId, da, userId) {
  const e = elevDin(cls, studentId);
  const r = citeste(one('SELECT * FROM cp_rapoarte WHERE student_id = ? AND class_id = ?', e.id, cls.id));
  if (da && r.stare !== 'final') throw new HttpError(400, 'Salvați întâi raportul ca final, apoi îl puteți trimite părintelui.');
  r.trimis_la = da ? new Date().toISOString().slice(0, 19).replace('T', ' ') : null;
  if (da && !r.informat_la) r.informat_la = r.trimis_la.slice(0, 10);
  scrie(cls, e.id, r, userId);
  return { trimis_la: r.trimis_la, informat_la: r.informat_la };
}

/** Antetul raportului, din datele școlii și ale clasei. */
function antet(cls) {
  const { className } = require('./domain');
  const org = one('SELECT name, city, county FROM organizations WHERE id = ?', cls.org_id);
  const inv = cls.homeroom_user_id ? one('SELECT name FROM users WHERE id = ?', cls.homeroom_user_id) : null;
  const a = anexa(cls.grade);
  return { scoala: org?.name || '', localitate: org?.city || '', judet: org?.county || '', an: cls.school_year, clasa: className(cls), invatator: inv?.name || '', grade: cls.grade, anexa: a.nr, nume_clasa: a.numeClasa };
}

/** Rapoartele anuale trimise părintelui pentru un copil (cel mai nou primul), gata de afișat și de tipărit. */
function pentruParinte(studentId) {
  const rows = all(
    `SELECT r.*, c.id AS cid FROM cp_rapoarte r JOIN classes c ON c.id = r.class_id
     WHERE r.student_id = ? AND r.stare = 'final' AND r.trimis_la IS NOT NULL ORDER BY r.trimis_la DESC`,
    Number(studentId),
  );
  const s = one('SELECT first_name, last_name FROM students WHERE id = ?', Number(studentId));
  return rows
    .map((row) => {
      const cls = one('SELECT * FROM classes WHERE id = ?', row.cid);
      if (!cls || !ANEXE[cls.grade]) return null;
      const r = citeste(row);
      return {
        ...antet(cls), trimis_la: r.trimis_la, niveluri_nume: NIVELURI, domenii: structura(cls.grade),
        raport: { id: Number(studentId), nume: s ? numeElev(s) : '', niveluri: r.niveluri, puncte_tari: r.puncte_tari, de_lucrat: r.de_lucrat, stare: r.stare },
      };
    })
    .filter(Boolean);
}

/** Câte rapoarte finale i-au fost trimise părintelui pentru copil. */
const trimiseParintelui = (studentId) => one("SELECT COUNT(*) AS n FROM cp_rapoarte WHERE student_id = ? AND stare = 'final' AND trimis_la IS NOT NULL", Number(studentId)).n;

/** Pentru tipărire: rapoartele (unul sau toți elevii), doar cu nivelurile confirmate. */
function deTiparit(cls, studentId = null) {
  const rap = rapoarte(cls);
  return elevi(cls.id)
    .filter((e) => !studentId || e.id === Number(studentId))
    .map((e) => {
      const r = rap.get(e.id) || citeste(null);
      return { id: e.id, nume: numeElev(e), niveluri: r.niveluri, puncte_tari: r.puncte_tari, de_lucrat: r.de_lucrat, stare: r.stare };
    });
}

/** Rezumatul clasei: pe fiecare competență, câți copii sunt la fiecare nivel (doar ce e confirmat). */
function rezumat(cls) {
  const rap = rapoarte(cls);
  const n = elevi(cls.id).length;
  return A(cls).competente.map((c) => {
    const pe = [0, 0, 0];
    for (const r of rap.values()) if (c.cheie in r.niveluri) pe[r.niveluri[c.cheie]] += 1;
    return { cheie: c.cheie, pe, fara: n - pe[0] - pe[1] - pe[2] };
  });
}

/** Structura pentru ecran: domeniile cu competențele lor. */
const structura = (grade = 0) => anexa(grade).domenii.map((d) => ({
  cheie: d.cheie, nume: d.nume,
  generale: d.generale.map(([cod, nume, s]) => ({ cod, nume, specifice: s.map(([c, text, obs]) => ({ cheie: `${d.cheie}.${c}`, cod: c, text, obs: !!obs })) })),
}));

module.exports = {
  DOMENII, COMPETENTE, NIVELURI, SCURT, MINIM, PRAG_INDEPENDENT, PRAG_SPRIJIN, LECTIE_COMPETENTE, ANEXE, CLASE, anexa,
  structura, propuneri, clasa, trimite, antet, pentruParinte, trimiseParintelui, seteazaNiveluri, confirma, ciornaAprecieri, raportElev, salveazaElev, informat, deTiparit, rezumat, nivelDin,
};
