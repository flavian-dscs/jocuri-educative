'use strict';
// Aplicația pentru familii (B2C): drumul copilului prin lecții, deblocate pe rând, și limita zilnică.
//  - Lecțiile se deschid în ordine: următoarea se deblochează când copilul o parcurge pe cea de acum
//    (cel puțin 8 din 10 corecte), o sare printr-un test, sau o știe deja (3 stele, de exemplu de la școală).
//  - Cu Premium, părintele poate debloca orice lecție și nu există limită de timp.
//  - Gratuit: 15 minute pe zi. O lecție începută se poate termina chiar dacă timpul s-a scurs.
const crypto = require('node:crypto');
const { one, all, run, tx } = require('./db');
const { hartaElev } = require('./harta');
const { withProgress } = require('./domain');
const fs = require('node:fs');
const path = require('node:path');
const LA = require('./lectii-animate');

LA.incarca(); // clasa pregătitoare: drumul e făcut din lecțiile animate (se citesc o dată, la pornire)

const MATERII = ['matematica', 'romana', 'stiai']; // 💡 „Știai că?”: materia curiozităților, cu Sclipi
const LIMITA_SEC = 15 * 60; // 15 minute pe zi în planul gratuit (Flavian, 30.12.2026; înainte 10)
// PERIOADA DE TEST: conturile gratuite NU au limita de 15 minute pe zi, ca să putem testa aplicația.
// LA LANSARE (când spunem „gata, publicăm pe live”): PERIOADA_DE_TEST = false. Pe Render se poate și fără
// cod: LIMITA_ZILNICA=da pornește limita, LIMITA_ZILNICA=nu o oprește. Vezi SARCINI.md, „La lansare”.
const PERIOADA_DE_TEST = true;
const limitaActiva = () => (process.env.LIMITA_ZILNICA === 'da' ? true : process.env.LIMITA_ZILNICA === 'nu' ? false : !PERIOADA_DE_TEST);
// 🎁 7 zile de Premium gratuit pentru fiecare cont nou, de la crearea lui (fără card, fără buton), apoi planul
// gratuit (15 minute pe zi). Oprit în perioada de test; pornește singur la lansare (PERIOADA_DE_TEST = false).
// Din Render, fără cod: PROBA_LA_INSCRIERE=da o pornește, PROBA_LA_INSCRIERE=nu o oprește.
const probaLaInscriere = () => (process.env.PROBA_LA_INSCRIERE === 'da' ? true : process.env.PROBA_LA_INSCRIERE === 'nu' ? false : !PERIOADA_DE_TEST);
const INTREBARI = 10;
const PRAG_LECTIE = 8; // din 10 (C3: dacă nu trece, vede „Ce să reții” și primește o a doua încercare)
const SARI = { intrebari: 8, corecte: 7 };
const XP = { prima: 10, pe_corect: 2, banuti: 5 };
// lecțiile animate cu variante (de la clasa a II-a): bănuți prima dată când copilul ajunge la un nivel,
// steluțe în plus pentru variantele mai lungi. Niveluri: 1 = 🌱 De bază, 2 = 🚀 Aprofundată (intern „complet”),
// 3 = 📚 Completă (intern „integral”, doar la clasa a IV-a); un nivel mai mare le acoperă pe cele de dedesubt
// prag_cp: la pregătitoare, lecția animată deschide lecția următoare de la 8 răspunsuri bune din 10;
// efort_max: bănuți pentru greșelile reparate (1 pe greșeală), cel mult atâția pe lecție, o dată pe zi
const ANIMATA = { banuti: { baza: 3, complet: 8, integral: 14 }, bonus_complet: 2, bonus_integral: 3, min_complet: 12, min_integral: 20, prag_cp: 8, efort_max: 3 };
const NIVEL_ANIMATA = { baza: 1, complet: 2, integral: 3 };

const ziRo = (d = new Date()) => process.env.ZI_AZI || new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(d);
// Ziua din România a unui moment salvat de SQLite cu datetime('now') (UTC, „AAAA-LL-ZZ HH:MM:SS”).
const ziRoDin = (t) => (t ? new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date(`${String(t).replace(' ', 'T')}Z`)) : null);

/** Școala „virtuală” în care stau copiii adăugați direct de părinți (fără clasă). */
function orgFamilii() {
  const o = one("SELECT id FROM organizations WHERE type = 'familie' ORDER BY id LIMIT 1");
  if (o) return o.id;
  return Number(run("INSERT INTO organizations (name, type, notes) VALUES ('Familii (aplicația pentru acasă)', 'familie', 'Creată automat: copiii adăugați de părinți în aplicație.')").lastInsertRowid);
}

/**
 * ⭐ Premium pe copil (hotărârea lui Flavian, 30.12.2026). Două feluri de zile de Premium:
 *  - zilele gratuite ale contului (`parents.premium_until`): cele 7 zile de bun venit / încercarea, codul unui
 *    after-school, zilele date de noi din platformă. Ele acoperă TOȚI copiii din contul acela;
 *  - abonamentul plătit (`parents.abonament_pana`): acoperă DOAR copiii aleși și plătiți (`premium_copii`).
 * Un copil are Premium dacă oricare părinte legat de el îi dă Premium într-unul din aceste două feluri.
 */
function premium(parentIds) {
  const ids = [].concat(parentIds);
  if (!ids.length) return false;
  const now = new Date().toISOString();
  return !!one(`SELECT 1 AS x FROM parents WHERE id IN (${ids.map(() => '?').join(',')}) AND (premium_until > ? OR abonament_pana > ?)`, ...ids, now, now);
}
const parintii = (studentId) => all('SELECT parent_id FROM family_children WHERE student_id = ?', studentId).map((r) => r.parent_id);
/** Până când are copilul Premium (ISO), sau null. */
function premiumPanaCopil(studentId) {
  const r = all(
    `SELECT p.premium_until, p.abonament_pana, (pc.student_id IS NOT NULL) AS acoperit
     FROM family_children f JOIN parents p ON p.id = f.parent_id
     LEFT JOIN premium_copii pc ON pc.parent_id = p.id AND pc.student_id = f.student_id
     WHERE f.student_id = ?`,
    studentId,
  );
  let pana = null;
  for (const x of r) {
    for (const d of [x.premium_until, x.acoperit ? x.abonament_pana : null]) if (d && (!pana || d > pana)) pana = d;
  }
  return pana;
}
const premiumCopil = (studentId) => {
  const pana = premiumPanaCopil(studentId);
  return !!pana && pana > new Date().toISOString();
};

function clasaCopilului(s) {
  return s.class_id ? one('SELECT * FROM classes WHERE id = ? AND active = 1', s.class_id) : null;
}
function gradeOf(s) {
  return clasaCopilului(s)?.grade ?? s.grade ?? 1;
}

function timpAzi(studentId) {
  return one('SELECT sec FROM timp_zi WHERE student_id = ? AND day = ?', studentId, ziRo())?.sec || 0;
}
function adaugaTimp(studentId, sec) {
  const s = Math.max(0, Math.min(15 * 60, Math.round(Number(sec) || 0)));
  run('INSERT INTO timp_zi (student_id, day, sec) VALUES (?, ?, ?) ON CONFLICT (student_id, day) DO UPDATE SET sec = sec + excluded.sec', studentId, ziRo(), s);
}
/**
 * Limita de azi a copilului, în secunde (null = fără limită).
 * Limita pusă de părinte în setări se aplică mereu (și la Premium, și în perioada de test); 0 = fără limită.
 * Fără limită pusă: contul gratuit are LIMITA_SEC (când limita e pornită), Premium nu are limită.
 */
function limitaSec(studentId, prem) {
  const aleasa = require('./setari-copil').alese(studentId).limita_min;
  if (aleasa != null) return aleasa > 0 ? aleasa * 60 : null;
  if (prem === undefined) prem = premiumCopil(studentId);
  return prem || !limitaActiva() ? null : LIMITA_SEC;
}
/** Secunde rămase azi (null = fără limită). */
function ramas(studentId, prem) {
  if (require('./setari-copil').noapte(studentId)) return 0; // 🌙 ora de culcare: aplicația se închide până dimineață
  const lim = limitaSec(studentId, prem);
  // timpul câștigat azi cu întrebări (dacă părintele l-a pornit) se adună la limită
  return lim == null ? null : Math.max(0, lim + require('./timp-bonus').secAzi(studentId) - timpAzi(studentId));
}

/**
 * Ce îi trebuie telefonului ca să păstreze limita zilnică și fără internet (public/js/timp-offline.mjs):
 * limita de acum, limita de după ce se termină Premium (contul gratuit) și până când e plătit Premium.
 * Așa, dacă părintele nu mai plătește, contul trece la 15 minute pe zi și când copilul e fără internet.
 */
function limiteOffline(studentId) {
  const pana = premiumPanaCopil(studentId);
  return { zi: ziRo(), limita: limitaSec(studentId), fara_premium: limitaSec(studentId, false), premium_pana: pana };
}

// ---------- clasa pregătitoare ----------
// La pregătitoare nu sunt exerciții de joc: drumul e făcut din lecțiile animate (fiecare cu exercițiile ei),
// pe materiile din trunchiul comun, în ordinea unităților și a lecțiilor din programă.
const ORDINE_CP = ['matematica', 'romana', 'dezvoltare', 'limba-moderna', 'muzica', 'arte', 'educatie-fizica'];
let programeCP = null;
function programaCP() {
  if (programeCP) return programeCP;
  const dosar = path.join(__dirname, '..', 'curriculum', 'programe');
  programeCP = fs.readdirSync(dosar).filter((f) => /^0-.*\.json$/.test(f))
    .map((f) => JSON.parse(fs.readFileSync(path.join(dosar, f), 'utf8')))
    .filter((p) => p.tip === 'trunchi comun')
    .sort((a, b) => (ORDINE_CP.indexOf(a.materie) + 1 || 99) - (ORDINE_CP.indexOf(b.materie) + 1 || 99));
  return programeCP;
}
/** Materiile de la pregătitoare, cu unitățile și lecțiile animate (doar cele care există deja). */
function materiiCP() {
  const pe = new Map(); // lecția din programă → lecțiile animate care o acoperă
  for (const l of LA.toate()) if (l.clasa === 0) for (const p of l.programa || []) (pe.get(p) || pe.set(p, []).get(p)).push(l);
  return programaCP().map((p) => {
    const puse = new Set();
    const unitati = p.unitati.map((u) => {
      const lectii = [];
      for (const lp of u.lectii) for (const a of pe.get(lp.id) || []) if (!puse.has(a.id)) (puse.add(a.id), lectii.push(a));
      return { titlu: u.titlu, lectii };
    }).filter((u) => u.lectii.length);
    return { subject: p.materie, nume: p.disciplina, unitati };
  }).filter((m) => m.unitati.length);
}
function drumCP(s) {
  const prem = premiumCopil(s.id);
  const h = hartaElev(s, 0);
  const d = new Map(all('SELECT * FROM drum WHERE student_id = ?', s.id).map((r) => [r.lesson, r]));
  const st = new Map(all("SELECT ref, MAX(n) AS n FROM stele_copil WHERE student_id = ? AND sursa = 'animata' GROUP BY ref", s.id).map((r) => [r.ref, r.n]));
  let recenta = null;
  const materii = materiiCP().map((m) => {
    let deschis = true;
    let aici = null;
    let total = 0;
    let stiute = 0;
    const unitati = m.unitati.map((u) => {
      const lectii = u.lectii.map((a) => {
        const r = d.get(a.id);
        const l = { id: a.id, titlu: a.titlu, stele: st.get(a.id) || 0, doarAnimata: true, animata: { id: a.id, titlu: a.titlu, icon: a.icon, mascota: a.mascota, vazuta: st.has(a.id) } };
        l.parcursa = !!r?.facuta;
        l.sarita = false;
        l.blocata = !deschis && !r?.deblocata;
        l.deParinte = !deschis && !!r?.deblocata;
        if (!aici && !l.blocata && !l.parcursa) aici = l.id;
        if (r?.facuta && (!recenta || r.at > recenta.at)) recenta = { at: r.at, subject: m.subject };
        deschis = l.parcursa;
        total++;
        if (l.stele === 3) stiute++;
        return l;
      });
      return { titlu: u.titlu, gata: lectii.every((l) => l.parcursa), lectii };
    });
    return { subject: m.subject, nume: m.nume, total, stiute, unitatiGata: unitati.filter((u) => u.gata).length, aici, unitati };
  });
  // 💡 „Știai că?”: lecții din catalog (cu întrebări), nu animate; la final, după materiile programei
  const stiai = h.materii.find((m) => m.subject === 'stiai');
  if (stiai) blocheaza(stiai, d), materii.push(stiai);
  const el = withProgress(s);
  return {
    ...h,
    grade: 0,
    deschide: recenta?.subject || materii[0]?.subject || null,
    materii,
    elev: { ...h.elev, level: el.level },
    premium: prem,
    ramas: ramas(s.id, prem),
    limita: LIMITA_SEC,
    intrebari: INTREBARI,
    prag: PRAG_LECTIE,
    sari: SARI,
  };
}

/** Lecțiile unei materii, una după alta: blocate până se parcurge cea dinainte (sau le deschide părintele). */
function blocheaza(m, d) {
  let deschis = true;
  let aici = null;
  let sari = null;
  const inainte = [];
  m.unitati.forEach((u, ui) => {
    for (const [li, l] of u.lectii.entries()) {
      const r = d.get(l.id);
      l.parcursa = !!(r?.facuta || r?.sarita || l.stele === 3);
      l.sarita = !!r?.sarita && !r?.facuta;
      l.blocata = !deschis && !r?.deblocata;
      l.deParinte = !deschis && !!r?.deblocata;
      if (!aici && !l.blocata && !l.parcursa) aici = l.id;
      // „Sari aici”: doar pe prima unitate care începe cu o lecție blocată
      if (li === 0 && ui > 0 && l.blocata && !sari) {
        const lectii = inainte.filter((x) => !x.parcursa).map((x) => x.id);
        if (lectii.length) {
          sari = ui;
          u.sari = { lectii };
        }
      }
      inainte.push(l);
      deschis = l.parcursa;
    }
  });
  m.aici = aici;
}

// ---------- clasele I–IV: drumul după programa clasei ----------
// Toate materiile din trunchiul comun (fără educație fizică și „Joc și mișcare”): română, matematică, apoi restul,
// cu „Știai că?” la final. Fiecare lecție: lecția animată, apoi exercițiile din banca ei (public/intrebari/<id>.json).
// Progresul din drumul vechi (lecțiile din catalogul jocurilor) trece pe lecțiile din programă legate de ele.

/** Mută în drumul nou ce a făcut copilul în cel vechi (o singură dată; rândurile vechi rămân cum sunt). */
function mutaDrumulVechi(studentId, d, leg) {
  const noi = [];
  for (const r of d.values()) {
    if (!r.facuta && !r.sarita) continue;
    for (const id of leg.get(r.lesson) || []) {
      if (id === r.lesson) continue;
      const x = d.get(id);
      if ((r.facuta && !x?.facuta) || (r.sarita && !x?.facuta && !x?.sarita)) noi.push({ id, facuta: r.facuta ? 1 : 0, sarita: r.facuta ? 0 : 1, at: r.at });
    }
  }
  if (!noi.length) return;
  tx(() => {
    for (const n of noi)
      run(
        `INSERT INTO drum (student_id, lesson, facuta, sarita, at) VALUES (?, ?, ?, ?, ?)
         ON CONFLICT (student_id, lesson) DO UPDATE SET facuta = MAX(facuta, excluded.facuta), sarita = MAX(sarita, excluded.sarita)`,
        studentId, n.id, n.facuta, n.sarita, n.at,
      );
  });
  for (const r of all('SELECT * FROM drum WHERE student_id = ?', studentId)) d.set(r.lesson, r);
}

/** Stelele lecțiilor din programă: din răspunsurile la ele și din cele la lecțiile vechi legate de ele (cea mai bună). */
function steleProgramei(studentId, leg) {
  const { stele } = require('./harta');
  const st = new Map();
  for (const r of all('SELECT lesson, COUNT(*) AS n, SUM(correct) AS ok FROM answers WHERE student_id = ? AND lesson IS NOT NULL GROUP BY lesson', studentId)) {
    const n = stele(r);
    if (!n) continue;
    for (const id of [r.lesson, ...(leg.get(r.lesson) || [])]) if ((st.get(id) || 0) < n) st.set(id, n);
  }
  return st;
}

function drumProgrami(s, grade) {
  const C = require('./catalog').catalog();
  const P = C.programa;
  const prem = premiumCopil(s.id);
  const h = hartaElev(s, grade); // altă clasă decât a copilului: albumul claselor trecute
  const d = new Map(all('SELECT * FROM drum WHERE student_id = ?', s.id).map((r) => [r.lesson, r]));
  mutaDrumulVechi(s.id, d, P.leg);
  const st = steleProgramei(s.id, P.leg);
  // lecțiile animate ale programei (fiecare lecție din programă are una)
  const anim = new Map();
  for (const a of LA.toate()) if (a.clasa === grade) for (const p of a.programa || []) if (!anim.has(p)) anim.set(p, a);
  const vazute = new Set(all("SELECT DISTINCT ref FROM stele_copil WHERE student_id = ? AND sursa = 'animata'", s.id).map((r) => r.ref));
  const niveluri = niveluriAnimate(s.id);
  let recenta = null;
  const materii = (P.materii.get(grade) || []).map((pm) => {
    const unitati = pm.unitati.map((u) => ({
      titlu: u.titlu,
      lectii: u.lectii.map((id) => {
        const x = P.lectii.get(id);
        const a = anim.get(id);
        const r = d.get(id);
        if (r?.facuta && (!recenta || r.at > recenta.at)) recenta = { at: r.at, subject: pm.subject };
        const l = { id, titlu: x.titlu, stele: st.get(id) || 0, programa: true };
        if (a) l.animata = { id: a.id, titlu: a.titlu, icon: a.icon, mascota: a.mascota, vazuta: vazute.has(a.id), complet: LA.areComplet(a.id), integral: LA.areIntegral(a.id), nivel: niveluri.get(a.id) || 0 };
        return l;
      }),
    }));
    const m = { subject: pm.subject, nume: pm.nume, unitati };
    blocheaza(m, d);
    for (const u of unitati) u.gata = u.lectii.every((l) => l.parcursa);
    const toate = unitati.flatMap((u) => u.lectii);
    return { subject: m.subject, nume: m.nume, total: toate.length, stiute: toate.filter((l) => l.stele === 3).length, unitatiGata: unitati.filter((u) => u.gata).length, aici: m.aici, unitati };
  });
  // 💡 „Știai că?”: lecții din catalog (cu întrebări), la final
  const stiai = h.materii.find((m) => m.subject === 'stiai');
  if (stiai) blocheaza(stiai, d), materii.push(stiai);
  const el = withProgress(s);
  return {
    ...h,
    deschide: recenta?.subject || materii[0]?.subject || null,
    materii,
    elev: { ...h.elev, level: el.level },
    premium: prem,
    ramas: ramas(s.id, prem),
    limita: LIMITA_SEC,
    intrebari: INTREBARI,
    prag: PRAG_LECTIE,
    sari: SARI,
  };
}

/** Drumul copilului: harta (doar materiile aplicației), cu lecțiile blocate / deschise / parcurse. */
function drumCopil(s, grade = gradeOf(s)) {
  if (grade === 0) return drumCP(s);
  if (grade >= 1 && grade <= 4) return drumProgrami(s, grade);
  const prem = premiumCopil(s.id);
  const h = hartaElev(s, grade); // altă clasă decât a copilului: albumul claselor trecute
  const d = new Map(all('SELECT * FROM drum WHERE student_id = ?', s.id).map((r) => [r.lesson, r]));
  h.materii = h.materii.filter((m) => MATERII.includes(m.subject));
  for (const m of h.materii) blocheaza(m, d);
  const el = withProgress(s);
  return {
    ...h,
    elev: { ...h.elev, level: el.level },
    premium: prem,
    ramas: ramas(s.id, prem),
    limita: LIMITA_SEC,
    intrebari: INTREBARI,
    prag: PRAG_LECTIE,
    sari: SARI,
  };
}

/** Numărul scris de copil („1 000”, „1.000”, „01000”) în forma curată, ca tastatura din public/js/tastatura-numere.js. */
const numarCurat = (v) => {
  const t = String(v ?? '').replace(/[\s.\u00a0\u202f]/g, '');
  return /^\d{1,9}$/.test(t) ? t.replace(/^0+(?=\d)/, '') : null;
};
/** Răspunsurile scrise la tastatură (au `scris`): corecte dacă numărul scris e răspunsul corect, fără să conteze spațiile și zerourile din față. */
function verificaScrise(lista) {
  return lista.map((a) => {
    if (!a || typeof a !== 'object' || a.scris == null) return a;
    const n = numarCurat(a.scris);
    return { ...a, scris: String(a.scris).slice(0, 12), correct: n !== null && n === numarCurat(a.answer) };
  });
}

function gasesteLectia(drum, lessonId) {
  for (const m of drum.materii) for (const u of m.unitati) for (const l of u.lectii) if (l.id === lessonId) return { m, u, l };
  return null;
}

/** Răsplata pentru o lecție (XP la fiecare reluare, bănuți doar prima dată). */
function rasplata(s, corecte, prima, lectie = null) {
  const xp = XP.pe_corect * corecte + (prima ? XP.prima : 0);
  const coins = prima ? XP.banuti : 0;
  const inainte = withProgress(s).level;
  run('UPDATE students SET xp = xp + ?, coins = coins + ? WHERE id = ?', xp, coins, s.id);
  require('./comunitate').adaugaXp(s, xp); // săptămâna copilului (recordul lui, ținta comună)
  if (prima) require('./animale').caldura(s); // oul animăluțului se încălzește
  // prima trecere a unei lecții: abțibildul ei din „Albumul meu” (fiecare lecție din drum are abțibildul ei)
  const abtibild = prima && lectie ? require('./album-copil').pentruLectie(s, lectie) : null;
  const dupa = withProgress(one('SELECT * FROM students WHERE id = ?', s.id));
  return { xp, coins, level: dupa.level, levelUp: dupa.level > inainte, abtibild };
}

/** Cel mai mare nivel terminat al unei lecții animate (0 = deloc, 1 = De bază, 2 = Aprofundată, 3 = Completă de la clasa a IV-a). */
const nivelAnimata = (studentId, lectie) => one('SELECT nivel FROM animata_nivel WHERE student_id = ? AND lectie = ?', studentId, lectie)?.nivel || 0;
/** Nivelurile terminate ale tuturor lecțiilor animate ale copilului: lecție → 1 / 2. */
const niveluriAnimate = (studentId) => new Map(all('SELECT lectie, nivel FROM animata_nivel WHERE student_id = ?', studentId).map((r) => [r.lectie, r.nivel]));

/**
 * Răsplata pentru o lecție animată terminată, după nivel ('baza' / 'complet'): XP ca la lecții (fără bănuți),
 * plus bănuți doar prima dată când copilul ajunge la acel nivel (Completă îi dă chiar dacă a făcut De bază;
 * De bază după Completă nu mai dă). Ține minte cel mai mare nivel atins.
 */
function rasplataAnimata(s, lectie, nivel, corecte) {
  const r = rasplata(s, corecte, false);
  const n = NIVEL_ANIMATA[nivel] || 1;
  const inainte = nivelAnimata(s.id, lectie);
  const banuti = n > inainte ? ANIMATA.banuti[n === 3 ? 'integral' : n === 2 ? 'complet' : 'baza'] : 0;
  if (banuti) run('UPDATE students SET coins = coins + ? WHERE id = ?', banuti, s.id);
  run(
    "INSERT INTO animata_nivel (student_id, lectie, nivel) VALUES (?, ?, ?) ON CONFLICT (student_id, lectie) DO UPDATE SET nivel = MAX(nivel, excluded.nivel), at = datetime('now')",
    s.id, lectie, n,
  );
  return { ...r, coins: r.coins + banuti, banuti, nivel: Math.max(n, inainte) };
}

/** Mută tot ce a făcut copilul din aplicație (fără clasă) la contul lui de la școală. */
function unesteCopii(din, spre) {
  if (din.id === spre.id) return;
  tx(() => {
    run('UPDATE answers SET student_id = ?, org_id = ? WHERE student_id = ?', spre.id, spre.org_id, din.id);
    run('UPDATE notificari SET student_id = ? WHERE student_id = ?', spre.id, din.id);
    require('./recap-familie'); // tabelele recapitulării (se creează la prima folosire)
    require('./album-copil'); // tabelele albumului (abțibildurile lecțiilor văzute și cele din jocuri)
    require('./timp-bonus');
    require('./test-saptamana');
    require('./povesti-copil');
    require('./cufar');
    require('./test-unitate');
    require('./harta-mea');
    require('./stiai');
    require('./muzeu');
    require('./citire-voce'); // 📖 acordul părintelui și numerele citirii cu voce tare merg cu copilul
    require('./nivel-potrivit'); // 🎯 nivelul ales de părinte și cel potrivit pe materii merg cu copilul (testarea v139)
    require('./trecere-cp'); // 🎒 trecerea de la cei mici la CP (amânarea, vestea) merge cu copilul
    run('UPDATE timp_bonus SET student_id = ? WHERE student_id = ?', spre.id, din.id);
    run('UPDATE test_saptamana SET student_id = ? WHERE student_id = ?', spre.id, din.id);
    run('UPDATE test_unitate SET student_id = ? WHERE student_id = ?', spre.id, din.id);
    run('UPDATE citire_voce SET student_id = ? WHERE student_id = ?', spre.id, din.id);
    for (const t of ['drum', 'timp_zi', 'zile_active', 'daily', 'fise_familie', 'animata_nivel', 'recap_familie', 'recap_familie_zi', 'album_lectii', 'album_animate', 'abtibilduri_joc', 'trofee_saptamana', 'povesti_copil', 'povesti_zi', 'scriem_copil', 'cufar_jocuri', 'unitati_copil', 'recomandare_parinte', 'stiai_zi', 'muzeu_exponate', 'muzeu_duel', 'noapte_povesti', 'nivel_potrivit', 'nivel_potrivit_ales', 'citire_voce_acord', 'trecere_cp']) {
      run(`UPDATE OR IGNORE ${t} SET student_id = ? WHERE student_id = ?`, spre.id, din.id);
      run(`DELETE FROM ${t} WHERE student_id = ?`, din.id);
    }
    run('UPDATE OR IGNORE diplomas SET student_id = ?, class_id = ? WHERE student_id = ?', spre.id, spre.class_id, din.id);
    run('DELETE FROM diplomas WHERE student_id = ?', din.id);
    for (const r of all('SELECT * FROM student_stickers WHERE student_id = ?', din.id))
      run('INSERT INTO student_stickers (student_id, sticker_id, count, first_at) VALUES (?, ?, ?, ?) ON CONFLICT (student_id, sticker_id) DO UPDATE SET count = count + excluded.count', spre.id, r.sticker_id, r.count, r.first_at);
    run('DELETE FROM student_stickers WHERE student_id = ?', din.id);
    run('UPDATE sticker_events SET student_id = ? WHERE student_id = ?', spre.id, din.id);
    run('UPDATE game_results SET student_id = ? WHERE student_id = ?', spre.id, din.id);
    require('./joc-online'); // jocurile clasei jucate acasă
    run('UPDATE jocuri_acasa SET student_id = ? WHERE student_id = ?', spre.id, din.id);
    run('UPDATE stele_copil SET student_id = ? WHERE student_id = ?', spre.id, din.id); // steluțele și Promisiunea merg cu copilul
    run('UPDATE promisiuni SET student_id = ? WHERE student_id = ?', spre.id, din.id);
    // 🛡️ setările de siguranță alese de părinte merg cu copilul: limita de timp, ora de culcare, microfonul, jocul
    // online, timpul bonus, dislexia, contrastul. (Înainte se pierdeau la legarea de școală.) Alegerile părintelui
    // care leagă contul au întâietate; chatul rămâne oprit dacă era oprit în oricare dintre conturi.
    require('./setari-copil');
    if (one('SELECT 1 AS x FROM setari_copil WHERE student_id = ?', din.id)) {
      run('DELETE FROM setari_copil WHERE student_id = ?', spre.id);
      run('UPDATE setari_copil SET student_id = ? WHERE student_id = ?', spre.id, din.id);
    }
    run('UPDATE students SET chat_oprit = MAX(chat_oprit, ?) WHERE id = ?', din.chat_oprit ? 1 : 0, spre.id);
    run('UPDATE students SET xp = xp + ?, coins = coins + ? WHERE id = ?', din.xp, din.coins, spre.id);
    require('./comunitate').muta(din.id, spre.id);
    run('UPDATE OR IGNORE family_children SET student_id = ? WHERE student_id = ?', spre.id, din.id);
    run('DELETE FROM family_children WHERE student_id = ?', din.id);
    run('UPDATE OR IGNORE premium_copii SET student_id = ? WHERE student_id = ?', spre.id, din.id); // ⭐ copilul plătit rămâne plătit
    run('DELETE FROM premium_copii WHERE student_id = ?', din.id);
    run('DELETE FROM dispozitiv_copil WHERE student_id = ?', din.id);
    run('UPDATE students SET active = 0, xp = 0, coins = 0 WHERE id = ?', din.id);
  });
}

function copilNou(parentId, { first_name, grade, gender, varsta = null }) {
  const org = orgFamilii();
  const username = `familie.${crypto.randomBytes(5).toString('hex')}`;
  const id = Number(run('INSERT INTO students (org_id, class_id, first_name, last_name, gender, username, grade, nivel, varsta) VALUES (?, NULL, ?, ?, ?, ?, ?, ?, ?)', org, first_name, '', gender, username, grade, varsta ? 'gradinita' : null, varsta).lastInsertRowid);
  run('INSERT INTO family_children (parent_id, student_id) VALUES (?, ?)', parentId, id);
  return one('SELECT * FROM students WHERE id = ?', id);
}

// ---------- fișele ----------
// După prima parcurgere a unei lecții, copilul primește o fișă pe lecția aceea (6 exerciții).
// Premium: toate fișele. Gratuit: o fișă pe săptămână, dacă a învățat cel puțin 3 zile în săptămâna aceea.
const FISA = { exercitii: 6, zile: 3 };
const plusZile = (zi, n) => {
  const d = new Date(`${zi}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
const luniDin = (zi) => plusZile(zi, -((new Date(`${zi}T12:00:00Z`).getUTCDay() + 6) % 7));

// ---------- ținta săptămânii (în locul seriei de zile la rând, care se putea pierde) ----------
// O zi e activă dacă copilul a învățat sau s-a jucat în aplicație (timp_zi), sau dacă a fost marcată separat
// (jocurile unui copil Premium nu intră în limita zilnică, dar ziua contează). Ținta: 3 zile active pe săptămână
// (luni–duminică, ora României). Săptămânile reușite se adună și nu scad niciodată.
const TINTA_ZILE = 3;
require('./db').db.exec('CREATE TABLE IF NOT EXISTS zile_active (student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE, day TEXT NOT NULL, PRIMARY KEY (student_id, day))');
/** Marchează azi ca zi activă (fără să adauge timp la limita zilnică). */
function ziActiva(studentId) {
  run('INSERT OR IGNORE INTO zile_active (student_id, day) VALUES (?, ?)', studentId, ziRo());
}
/** Zilele active ale copilului (de la `de` încolo, dacă e dat). */
const zileActive = (studentId, de = '0000-00-00') =>
  new Set(all('SELECT day FROM timp_zi WHERE student_id = ? AND sec > 0 AND day >= ? UNION SELECT day FROM zile_active WHERE student_id = ? AND day >= ?', studentId, de, studentId, de).map((r) => r.day));
/** Câte zile active are copilul în săptămâna curentă. */
const zileSaptamana = (studentId) => zileActive(studentId, luniDin(ziRo())).size;
/** Câte săptămâni (inclusiv cea curentă, dacă a ajuns deja la țintă) au avut cel puțin 3 zile active. */
function saptamaniReusite(studentId) {
  const pe = new Map();
  for (const z of zileActive(studentId)) pe.set(luniDin(z), (pe.get(luniDin(z)) || 0) + 1);
  return [...pe.values()].filter((n) => n >= TINTA_ZILE).length;
}
/** Ce vede copilul: „🔥 2 din 3 zile săptămâna asta · ⭐ 5 săptămâni reușite”. */
const tintaSaptamana = (studentId) => ({ zile: Math.min(zileSaptamana(studentId), 7), tinta: TINTA_ZILE, reusite: saptamaniReusite(studentId) });

function gratuit(studentId) {
  const zile = zileSaptamana(studentId);
  const folosita = !!one('SELECT 1 AS x FROM fise_familie WHERE student_id = ? AND gratuita = 1 AND deschisa_la >= ?', studentId, luniDin(ziRo()));
  return { zile, trebuie: FISA.zile, folosita, poate: zile >= FISA.zile && !folosita };
}

/** Fișa lecției (o singură dată pe lecție). Întoarce fișa și dacă e nouă. */
function fisaDupaLectie(s, lessonId) {
  const prem = premiumCopil(s.id);
  const r = run('INSERT OR IGNORE INTO fise_familie (student_id, lesson, deschisa, deschisa_la) VALUES (?, ?, ?, ?)', s.id, lessonId, prem ? 1 : 0, prem ? ziRo() : null);
  return { fisa: one('SELECT * FROM fise_familie WHERE student_id = ? AND lesson = ?', s.id, lessonId), noua: r.changes > 0 };
}

function fise(s) {
  const C = require('./catalog').catalog();
  const prem = premiumCopil(s.id);
  // cu Premium, cele blocate se deschid singure
  if (prem) run('UPDATE fise_familie SET deschisa = 1, deschisa_la = ? WHERE student_id = ? AND deschisa = 0', ziRo(), s.id);
  const rows = all('SELECT * FROM fise_familie WHERE student_id = ? ORDER BY (done_at IS NOT NULL), id DESC', s.id);
  return {
    premium: prem,
    gratuit: prem ? null : gratuit(s.id),
    exercitii: FISA.exercitii,
    fise: rows.map((f) => {
      const l = C.lectie(f.lesson);
      return { id: f.id, lesson: f.lesson, titlu: l?.titlu || f.lesson, subject: l?.subject, unitate: l?.unitate, deschisa: !!f.deschisa, gratuita: !!f.gratuita, facuta: !!f.done_at, correct: f.correct, total: f.total, created_at: f.created_at };
    }),
  };
}

function deschideFisa(s, fisaId) {
  const f = one('SELECT * FROM fise_familie WHERE id = ? AND student_id = ?', fisaId, s.id);
  if (!f) return { eroare: 404 };
  if (f.deschisa) return { fisa: f };
  if (premiumCopil(s.id)) run('UPDATE fise_familie SET deschisa = 1, deschisa_la = ? WHERE id = ?', ziRo(), f.id);
  else if (gratuit(s.id).poate) run('UPDATE fise_familie SET deschisa = 1, gratuita = 1, deschisa_la = ? WHERE id = ?', ziRo(), f.id);
  else return { eroare: 402 };
  return { fisa: one('SELECT * FROM fise_familie WHERE id = ?', f.id) };
}

// Atelierul de pictură: cel mult atâția bănuți pe zi; o pictură făcută în mai puțin de min_sec nu primește bănuți
const ATELIER = { max_zi: 15, min_sec: 25 };

module.exports = { PERIOADA_DE_TEST, probaLaInscriere, ATELIER, FISA, TINTA_ZILE, ziActiva, zileActive, zileSaptamana, saptamaniReusite, tintaSaptamana, gratuit, fisaDupaLectie, fise, deschideFisa, luniDin, plusZile, MATERII, LIMITA_SEC, INTREBARI, PRAG_LECTIE, SARI, ziRo, ziRoDin, orgFamilii, premium, premiumCopil, premiumPanaCopil, clasaCopilului, gradeOf, timpAzi, adaugaTimp, ramas, limitaSec, limiteOffline, drumCopil, gasesteLectia, verificaScrise, rasplata, ANIMATA, NIVEL_ANIMATA, rasplataAnimata, nivelAnimata, niveluriAnimate, unesteCopii, copilNou };
