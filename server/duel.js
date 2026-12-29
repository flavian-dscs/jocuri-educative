'use strict';
// Duelul cu prietenul, acasă (ca „Țară, țară, vrem ostași!” de la școală, dar la distanță):
//  - cel care provoacă alege domeniul (materia) și răspunde primul la 5 întrebări;
//  - prietenul primește provocarea și răspunde la ACELEAȘI întrebări; câștigă cine are mai multe corecte
//    (la egalitate, cine a fost mai rapid);
//  - apoi revanșa: celălalt alege domeniul și îl provoacă înapoi, și tot așa;
//  - nu cere lecții terminate: întrebările vin din toată materia clasei;
//  - prieteni din clase diferite: întrebările sunt de la clasa CELUI MAI MIC, ca să fie corect pentru amândoi.
// Întrebările și răspunsurile corecte stau pe server; telefonul primește doar enunțul și variantele.
const crypto = require('node:crypto');
const { one, all, run } = require('./db');
const { HttpError } = require('./auth');

const N = 5; // întrebări într-un duel
const DUEL_N = N;
const SEC = 25; // secunde pe întrebare (peste atât, răspunsul nu se mai socotește)
const PE_ZI = 20; // dueluri noi pe zi pentru un copil
const ZILE_VALABIL = 3; // după atâtea zile, un duel nejucat expiră

const CO = () => require('./comunitate');
const F = () => require('./familie');

const NUME = {
  amestec: ['🎲', 'Din toate'],
  matematica: ['🔢', 'Matematică'],
  romana: ['📖', 'Limba română'],
  stiinte: ['🌱', 'Științe'],
  explorare: ['🌍', 'Explorarea mediului'],
  engleza: ['🇬🇧', 'Limba engleză'],
  istorie: ['🏰', 'Istorie'],
  geografie: ['🗺️', 'Geografie'],
  civica: ['🤝', 'Educație civică'],
  stiai: ['💡', 'Știai că? (cine știe mai multe)'],
};
// la pregătitoare „științele” sunt explorarea mediului
const numeLa = (materie, clasa) => (clasa === 0 && materie === 'stiinte' ? ['🌍', 'Explorarea mediului'] : NUME[materie]);

/** Domeniile din care se pot pune întrebări la clasa dată (doar cele care au exerciții). */
function domenii(clasa) {
  let are;
  const C = require('./catalog').catalog();
  if (clasa === 0) are = new Set(require('./cp-exercitii').exercitiiCP().map((x) => x.materie));
  else are = new Set([...C.lectii.values()].filter((l) => l.grade === clasa).map((l) => l.subject));
  // 💡 „Știai că?” (și la pregătitoare, din catalog)
  if ([...C.lectii.values()].some((l) => l.grade === clasa && l.subject === 'stiai')) are.add('stiai');
  const lista = Object.keys(NUME).filter((k) => k !== 'amestec' && are.has(k));
  return ['amestec', ...lista].map((id) => ({ id, icon: numeLa(id, clasa)[0], nume: numeLa(id, clasa)[1] }));
}

/** Cele N întrebări ale duelului, generate din seed (aceleași pentru amândoi).
 * nivel (doar acasă, un singur copil; nivel-potrivit.js): materie → 'usor' | 'normal' | 'greu'; implicit Normal. */
function intrebari(clasa, materie, seed, N = DUEL_N, nivel = null) {
  const { rng, amesteca } = require('./concurs');
  const r = rng(seed);
  const materii = materie === 'amestec' ? domenii(clasa).map((d) => d.id).filter((x) => x !== 'amestec') : [materie];
  const out = [];
  const vazute = new Set();
  if (clasa === 0 && !(materii.length === 1 && materii[0] === 'stiai')) {
    const pool = require('./cp-exercitii').exercitiiCP().filter((q) => materii.includes(q.materie));
    for (const q of amesteca(pool, r)) {
      if (out.length >= N) break;
      if (vazute.has(q.prompt)) continue;
      vazute.add(q.prompt);
      const ord = amesteca(q.choices.map((_, i) => i), r);
      out.push({ prompt: q.prompt, rostit: q.rostit || null, visual: null, choices: ord.map((i) => q.choices[i]), corect: ord.indexOf(q.corect), materie: q.materie });
    }
    return out;
  }
  const C = require('./catalog').catalog();
  const lectii = [...C.lectii.values()].filter((l) => l.grade === clasa && materii.includes(l.subject));
  for (let k = 0; out.length < N && lectii.length && k < N * 40; k++) {
    const l = lectii[Math.floor(r() * lectii.length)];
    let ex;
    try {
      ex = nivel ? require('./nivel-potrivit').exercitiu(C, l, r, nivel(l.subject)) : C.L.exercitiu(C.L.gaseste(l.id), r);
    } catch {
      continue;
    }
    if (!ex || !Array.isArray(ex.choices) || ex.choices.length < 2 || ex.choices.length > 4 || ex.correctIndex == null || ex.potrivire || ex.piese || ex.lipire) continue;
    const cheie = `${ex.visual || ''}|${ex.prompt}`;
    if (vazute.has(cheie)) continue;
    vazute.add(cheie);
    out.push({ prompt: String(ex.prompt), rostit: ex.rostit ? String(ex.rostit) : null, visual: ex.visual ? String(ex.visual) : null, choices: ex.choices.map(String), corect: ex.correctIndex, materie: l.subject, ...(nivel ? { nivel: nivel(l.subject) } : {}) });
  }
  return out;
}

const deCitit = (d) => ({ ...d, intrebari: JSON.parse(d.intrebari), rasp_a: JSON.parse(d.rasp_a || '[]'), rasp_b: JSON.parse(d.rasp_b || '[]') });
const eA = (d, s) => d.a === s.id;
/** Duelul, dacă acest copil e unul dintre cei doi. */
function alMeu(s, id) {
  const d = one('SELECT * FROM dueluri WHERE id = ? AND (a = ? OR b = ?)', id, s.id, s.id);
  if (!d) throw new HttpError(404, 'Nu am găsit duelul.');
  return deCitit(d);
}

function expira() {
  run(`UPDATE dueluri SET stare = 'expirat' WHERE stare IN ('pregatit','asteapta') AND created_at < datetime('now', ?)`, `-${ZILE_VALABIL} days`);
}

/** Copilul s îl provoacă pe prietenul spreId la duel, în domeniul ales. Întoarce duelul, gata de jucat. */
function provoaca(s, spreId, materie) {
  const alt = one('SELECT * FROM students WHERE id = ? AND active = 1', spreId);
  if (!alt || !CO().suntPrieteni(s.id, spreId)) throw new HttpError(400, 'Poți provoca la duel doar prietenii.');
  expira();
  if (one("SELECT 1 AS x FROM dueluri WHERE stare IN ('pregatit','asteapta') AND ((a = ? AND b = ?) OR (a = ? AND b = ?))", s.id, spreId, spreId, s.id))
    throw new HttpError(409, `Aveți deja un duel neterminat cu ${alt.first_name}. Terminați-l întâi!`);
  if (one("SELECT COUNT(*) AS n FROM dueluri WHERE a = ? AND created_at >= datetime('now', '-1 day')", s.id).n >= PE_ZI)
    throw new HttpError(429, 'Ajunge pentru azi! Mâine poți provoca din nou.');
  // corect pentru amândoi: clasa celui mai mic
  const clasa = Math.min(F().gradeOf(s), F().gradeOf(alt));
  if (!domenii(clasa).some((d) => d.id === materie)) throw new HttpError(400, 'Alege un domeniu din listă.');
  const seed = crypto.randomInt(1, 2 ** 31);
  const q = intrebari(clasa, materie, seed);
  if (q.length < 3) throw new HttpError(503, 'Nu am găsit destule întrebări la domeniul ăsta. Alege altul!');
  const { lastInsertRowid } = run(
    "INSERT INTO dueluri (a, b, clasa, materie, intrebari, stare) VALUES (?, ?, ?, ?, ?, 'pregatit')",
    s.id,
    spreId,
    clasa,
    materie,
    JSON.stringify(q),
  );
  return pentruJoc(s, Number(lastInsertRowid));
}

/** Jocul de acasă, fără adversar de pe alt telefon (singur, sau cu părintele pe același ecran): n întrebări
 * de la clasa copilului, cu răspunsul corect (nu se dau bănuți, deci nu are ce trișa). */
function deAcasa(s, materie, n = 10) {
  const clasa = F().gradeOf(s);
  const LJ = require('./lectie-joc');
  const lectie = LJ.focus(s);
  // după o lecție, primul domeniu e „Din lecția de azi” (și e ales singur, dacă nu s-a ales altul)
  const PS = require('./pachete-sezon'); // 🗓️ runda de sezon (Mărțișorul, 1 Decembrie…), cât ține fereastra pachetului
  const sezon = PS.domeniuAcasa(clasa);
  const dom = [...(lectie ? [{ id: 'lectie', icon: lectie.icon, nume: `Din lecția de azi: ${lectie.titlu}`, lectie: true }] : []), ...(sezon ? [{ ...sezon, lectie: true }] : []), ...domenii(clasa)];
  const cate = Math.max(3, Math.min(15, n));
  // materia și nivelul fiecărei întrebări: pentru 🎯 nivelul potrivit (nivel-potrivit.js), pe materie
  const curat = (x) => ({ prompt: x.prompt, rostit: x.rostit || undefined, visual: x.visual, choices: x.choices, corect: x.corect, sunet: x.sunet || undefined, materie: x.lectie ? undefined : x.materie, nivel: x.nivel || undefined });
  if (sezon && materie === 'sezon') return { clasa, domeniu: { id: 'sezon', icon: sezon.icon, nume: sezon.nume }, lectie, domenii: dom, intrebari: PS.intrebariAcasa(clasa, cate).map(curat) };
  if (lectie && (materie === 'lectie' || materie === 'auto' || !materie)) {
    const q = LJ.intrebari(s, cate);
    if (cate >= 5) LJ.dateInJocAcasa(s, q.length); // cele 3 de pe ecranul „Cu cine joci?” nu se joacă
    return { clasa, domeniu: { id: 'lectie', icon: lectie.icon, nume: lectie.titlu }, lectie, comoara: LJ.stare(s).comoara, domenii: dom, intrebari: q.map((x) => curat({ ...x, lectie: true })) };
  }
  const m = dom.some((d) => d.id === materie && !d.lectie) ? materie : 'amestec';
  const NP = require('./nivel-potrivit');
  const q = intrebari(clasa, m, crypto.randomInt(1, 2 ** 31), cate, NP.pentru(s.id));
  return { clasa, domeniu: { id: m, icon: numeLa(m, clasa)[0], nume: numeLa(m, clasa)[1] }, lectie, domenii: dom, intrebari: q.map(curat), nivel_potrivit: NP.pentruCopil(s.id) };
}

/** Ce primește telefonul ca să joace: enunțurile și variantele, fără răspunsurile corecte. */
function pentruJoc(s, id) {
  const d = alMeu(s, id);
  const randul = eA(d, s) ? d.stare === 'pregatit' : d.stare === 'asteapta';
  if (!randul) throw new HttpError(409, 'Ai jucat deja duelul ăsta.');
  const rasp = eA(d, s) ? d.rasp_a : d.rasp_b;
  const alt = one('SELECT * FROM students WHERE id = ?', eA(d, s) ? d.b : d.a);
  return {
    id: d.id,
    cu: CO().public_(alt),
    clasa: d.clasa,
    domeniu: { id: d.materie, icon: numeLa(d.materie, d.clasa)[0], nume: numeLa(d.materie, d.clasa)[1] },
    sec: SEC,
    urmatoarea: rasp.length,
    intrebari: d.intrebari.map((q) => ({ prompt: q.prompt, rostit: q.rostit || undefined, visual: q.visual, choices: q.choices, materie: q.materie })),
  };
}

/** Un răspuns: i = a câta întrebare, ales = varianta (sau -1 dacă a expirat timpul). Timpul îl măsoară serverul. */
function raspunde(s, id, i, ales) {
  const d = alMeu(s, id);
  const euA = eA(d, s);
  const randul = euA ? d.stare === 'pregatit' : d.stare === 'asteapta';
  if (!randul) throw new HttpError(409, 'Duelul nu mai așteaptă răspunsuri de la tine.');
  const rasp = euA ? d.rasp_a : d.rasp_b;
  if (i !== rasp.length || !d.intrebari[i]) throw new HttpError(409, 'Întrebarea asta a trecut.');
  const acum = Date.now();
  const deLa = rasp.length ? rasp[rasp.length - 1].la : Date.parse(`${String((euA ? d.start_a : d.start_b) || '').replace(' ', 'T')}Z`) || acum;
  const ms = Math.max(0, acum - deLa);
  const q = d.intrebari[i];
  const corect = ales === q.corect && ms <= (SEC + 3) * 1000;
  rasp.push({ ales, corect, ms: Math.min(ms, SEC * 1000), la: acum });
  const gata = rasp.length >= d.intrebari.length;
  const scor = rasp.filter((x) => x.corect).length;
  const timp = rasp.reduce((t, x) => t + x.ms, 0);
  if (euA) run(`UPDATE dueluri SET rasp_a = ?, scor_a = ?, timp_a = ?, stare = CASE WHEN ? THEN 'asteapta' ELSE stare END, a_jucat_la = CASE WHEN ? THEN datetime('now') ELSE a_jucat_la END WHERE id = ?`, JSON.stringify(rasp), scor, timp, gata ? 1 : 0, gata ? 1 : 0, d.id);
  else {
    let castigator = null;
    if (gata) {
      if (scor !== d.scor_a) castigator = scor > d.scor_a ? d.b : d.a;
      else if (timp !== d.timp_a) castigator = timp < d.timp_a ? d.b : d.a;
    }
    run(`UPDATE dueluri SET rasp_b = ?, scor_b = ?, timp_b = ?, stare = CASE WHEN ? THEN 'gata' ELSE stare END, castigator = ?, gata_la = CASE WHEN ? THEN datetime('now') ELSE gata_la END WHERE id = ?`, JSON.stringify(rasp), scor, timp, gata ? 1 : 0, castigator, gata ? 1 : 0, d.id);
    if (gata && castigator) {
      const n = castigate(castigator);
      if ([1, 5, 10, 25, 50].includes(n) && !one('SELECT 1 AS x FROM insigne WHERE student_id = ? AND cod = ?', castigator, `duel-${n}`)) run('INSERT INTO insigne (student_id, cod, titlu) VALUES (?, ?, ?)', castigator, `duel-${n}`, n === 1 ? '⚔️ Primul duel câștigat' : `⚔️ ${n} dueluri câștigate`);
    }
  }
  return { corect, raspuns: q.corect, gata, ...(gata ? { rezultat: rezultat(s, d.id) } : {}) };
}

/** Pornește cronometrul când copilul vede prima întrebare. */
function porneste(s, id) {
  const d = alMeu(s, id);
  if (eA(d, s) && d.stare === 'pregatit' && !d.start_a) run("UPDATE dueluri SET start_a = datetime('now', 'subsec') WHERE id = ?", d.id);
  if (!eA(d, s) && d.stare === 'asteapta' && !d.start_b) run("UPDATE dueluri SET start_b = datetime('now', 'subsec') WHERE id = ?", d.id);
  return { ok: true };
}

/** Prietenul nu vrea acum: duelul se încheie fără câștigător. */
function refuza(s, id) {
  const d = alMeu(s, id);
  if (d.b !== s.id || d.stare !== 'asteapta') throw new HttpError(409, 'Duelul nu mai poate fi refuzat.');
  run("UPDATE dueluri SET stare = 'refuzat' WHERE id = ?", d.id);
  return { ok: true };
}

/** Rezultatul văzut de copilul s. */
function rezultat(s, id) {
  const d = alMeu(s, id);
  const euA = eA(d, s);
  const alt = one('SELECT * FROM students WHERE id = ?', euA ? d.b : d.a);
  const eu = { scor: euA ? d.scor_a : d.scor_b, timp: euA ? d.timp_a : d.timp_b };
  const el = { scor: euA ? d.scor_b : d.scor_a, timp: euA ? d.timp_b : d.timp_a };
  if (d.stare === 'gata') run(`UPDATE dueluri SET ${euA ? 'vazut_a' : 'vazut_b'} = 1 WHERE id = ?`, d.id);
  return {
    id: d.id,
    stare: d.stare,
    cu: CO().public_(alt),
    domeniu: { id: d.materie, icon: numeLa(d.materie, d.clasa)[0], nume: numeLa(d.materie, d.clasa)[1] },
    din: d.intrebari.length,
    eu,
    el: d.stare === 'gata' ? el : null,
    castigat: d.stare !== 'gata' ? null : d.castigator == null ? 'egal' : d.castigator === s.id,
    scor_total: scorTotal(s.id, alt.id),
    // revanșa: cel care a fost provocat alege acum domeniul
    revansa: d.stare === 'gata' && !euA,
  };
}

/** Câte dueluri a câștigat fiecare, între cei doi prieteni (pe rând și live, la un loc). */
function scorTotal(eu, el) {
  const z = { eu: 0, el: 0, jucate: 0 };
  for (const t of ['dueluri', 'dueluri_live']) {
    const r = one(
      `SELECT SUM(castigator = ?) AS eu, SUM(castigator = ?) AS el, COUNT(*) AS n FROM ${t}
       WHERE stare = 'gata' AND ((a = ? AND b = ?) OR (a = ? AND b = ?))`,
      eu, el, eu, el, el, eu,
    );
    z.eu += r.eu || 0;
    z.el += r.el || 0;
    z.jucate += r.n || 0;
  }
  return z;
}
/** Câte dueluri a câștigat copilul, în total (pentru insigne). */
const castigate = (id) =>
  one("SELECT COUNT(*) AS n FROM dueluri WHERE castigator = ? AND stare = 'gata'", id).n + one("SELECT COUNT(*) AS n FROM dueluri_live WHERE castigator = ? AND stare = 'gata'", id).n;

/** Pentru ecranul Prieteni: duelurile deschise și ultimele rezultate, plus domeniile pentru fiecare prieten. */
function pentruCopil(s) {
  expira();
  const randuri = all(
    `SELECT * FROM dueluri WHERE (a = ? OR b = ?) AND (stare IN ('asteapta','pregatit') OR (stare = 'gata' AND gata_la >= datetime('now', '-3 days')))
     ORDER BY id DESC LIMIT 20`,
    s.id,
    s.id,
  );
  const dueluri = randuri
    .map(deCitit)
    .filter((d) => !(d.stare === 'pregatit' && d.b === s.id)) // prietenul nu vede duelul până nu joacă cel care provoacă
    .map((d) => {
      const euA = eA(d, s);
      const alt = one('SELECT * FROM students WHERE id = ?', euA ? d.b : d.a);
      if (!alt) return null;
      return {
        id: d.id,
        stare: d.stare,
        eu_am_provocat: euA,
        randul_meu: euA ? d.stare === 'pregatit' : d.stare === 'asteapta',
        cu: CO().public_(alt),
        domeniu: { id: d.materie, icon: numeLa(d.materie, d.clasa)[0], nume: numeLa(d.materie, d.clasa)[1] },
        eu: euA ? d.scor_a : d.scor_b,
        el: d.stare === 'gata' ? (euA ? d.scor_b : d.scor_a) : null,
        castigat: d.stare !== 'gata' ? null : d.castigator == null ? 'egal' : d.castigator === s.id,
        nou: d.stare === 'gata' && !(euA ? d.vazut_a : d.vazut_b),
        revansa: d.stare === 'gata' && !euA,
      };
    })
    .filter(Boolean);
  const gradEu = F().gradeOf(s);
  const prieteni = CO().prieteniDe(s.id).map((x) => {
    const clasa = Math.min(gradEu, F().gradeOf(x));
    return { id: x.id, clasa, mai_mic: clasa < gradEu, domenii: domenii(clasa), scor: scorTotal(s.id, x.id), n: N };
  });
  return { dueluri, prieteni, n: N, sec: SEC };
}

/** Câte dueluri îl așteaptă pe copil (pentru bulina de pe „Prieteni”). */
const deJucat = (studentId) => {
  expira();
  return one("SELECT COUNT(*) AS n FROM dueluri WHERE b = ? AND stare = 'asteapta'", studentId).n + one("SELECT COUNT(*) AS n FROM dueluri WHERE a = ? AND stare = 'gata' AND vazut_a = 0", studentId).n;
};

module.exports = { N, SEC, NUME, numeLa, castigate, deAcasa, domenii, intrebari, provoaca, pentruJoc, porneste, raspunde, refuza, rezultat, pentruCopil, deJucat, scorTotal };
