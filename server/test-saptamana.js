'use strict';
// „Marea provocare a săptămânii”: un test de recapitulare din tot ce a lucrat copilul în săptămâna asta.
//  - se deschide după 3 zile active în săptămână (ținta săptămânii) sau, oricum, de vineri; se închide duminică seara;
//  - 10 întrebări din lecțiile lucrate săptămâna asta (drumul și răspunsurile), completate cu lecții mai vechi
//    și, dacă nu sunt destule, cu materia clasei; întrebările și răspunsurile corecte stau pe server;
//  - două încercări pe săptămână; contează cea mai bună;
//  - 6 corecte = 🥉 bronz, 8 = 🥈 argint, 10 = 🥇 aur → cufărul săptămânii: bănuți, XP și trofeul săptămânii
//    (un trofeu diferit în fiecare săptămână, pus în „Vitrina cu trofee”); o încercare mai bună dă diferența;
//  - după 1, 3, 6, 10 și 15 săptămâni câștigate primește un obiect de campion pentru avatar (nu se cumpără).
//  Săptămânile câștigate se adună și nu scad niciodată (fără „serie” care se poate pierde).
//  🔁 Copilul legat de o clasă din școală: cam o treime din întrebări (3 din 10) vin din lecțiile „Amestecului săptămânii”
//  al clasei (server/amestec.js: lecțiile de acum 1, 3 și 8 săptămâni + cele grele). Doar lecțiile ajung aici, fără nume
//  de copii sau date ale învățătorului; fără clasă sau cu amestecul în rezervă („Amestec din materii”), testul e ca înainte.
const crypto = require('node:crypto');
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');

const N = 10;
const DIN_AMESTEC = 3; // întrebări din amestecul clasei (cam o treime)
const INCERCARI = 2;
const ZI_DESCHIS = 4; // vineri (luni = 0)
const MEDALII = [
  { id: 'bronz', icon: '🥉', nume: 'Bronz', prag: 6, banuti: 15, xp: 30 },
  { id: 'argint', icon: '🥈', nume: 'Argint', prag: 8, banuti: 25, xp: 50 },
  { id: 'aur', icon: '🥇', nume: 'Aur', prag: 10, banuti: 40, xp: 80 },
];
// obiectele de campion pentru avatar, după câte săptămâni a câștigat (definite în garderoba.js, cu { campion: n })
const CAMPION = [
  [1, 'stele-campion'],
  [3, 'cununa-lauri'],
  [6, 'mantie-aurie'],
  [10, 'aripi-aurii'],
  [15, 'aura-campion'],
];
// trofeul săptămânii: câte unul pentru fiecare săptămână din an (de colecționat)
const TROFEE = [
  ['⛄', 'Omul de zăpadă'], ['🐧', 'Pinguinul curajos'], ['🦉', 'Bufnița înțeleaptă'], ['🐻‍❄️', 'Ursul polar'], ['🦊', 'Vulpea isteață'],
  ['🐺', 'Lupul de munte'], ['❤️', 'Inima prieteniei'], ['🦌', 'Căprioara'], ['🌷', 'Mărțișorul'], ['🐣', 'Puiul de primăvară'],
  ['🌱', 'Mugurul'], ['🐞', 'Buburuza norocoasă'], ['🦋', 'Fluturele'], ['🌈', 'Curcubeul'], ['🐰', 'Iepurașul'],
  ['🌸', 'Floarea de cireș'], ['🐝', 'Albina harnică'], ['🐢', 'Țestoasa răbdătoare'], ['🦄', 'Unicornul'], ['🐬', 'Delfinul'],
  ['🎈', 'Balonul'], ['🌻', 'Floarea-soarelui'], ['🦁', 'Leul'], ['🐘', 'Elefantul'], ['⚽', 'Mingea de aur'],
  ['🍉', 'Pepenele'], ['🏖️', 'Plaja'], ['🐚', 'Scoica'], ['⛵', 'Corabia'], ['🦀', 'Crabul'],
  ['🐙', 'Caracatița'], ['🏕️', 'Cortul'], ['🔭', 'Telescopul'], ['🚀', 'Racheta'], ['🎒', 'Ghiozdanul'],
  ['📚', 'Cartea fermecată'], ['🍎', 'Mărul'], ['🍁', 'Frunza de arțar'], ['🦔', 'Ariciul'], ['🐿️', 'Veverița'],
  ['🍄', 'Ciuperca'], ['🎃', 'Dovleacul'], ['🌰', 'Castana'], ['🦃', 'Curcanul'], ['☔', 'Umbrela'],
  ['🇷🇴', 'Steagul României'], ['🧣', 'Fularul'], ['🎄', 'Bradul'], ['🎁', 'Cadoul'], ['⭐', 'Steaua'],
  ['❄️', 'Fulgul de nea'], ['🎆', 'Artificiile'],
];

db.exec(`CREATE TABLE IF NOT EXISTS test_saptamana (
  id          INTEGER PRIMARY KEY,
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  saptamana   TEXT NOT NULL,              -- lunea săptămânii
  intrebari   TEXT NOT NULL,
  raspunsuri  TEXT,
  corecte     INTEGER,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  terminat_la TEXT
)`);
db.exec('CREATE INDEX IF NOT EXISTS test_saptamana_copil ON test_saptamana (student_id, saptamana)');
// cea mai bună medalie a săptămânii (și ce s-a dat pentru ea)
db.exec(`CREATE TABLE IF NOT EXISTS trofee_saptamana (
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  saptamana   TEXT NOT NULL,
  medalie     TEXT NOT NULL,
  corecte     INTEGER NOT NULL,
  trofeu      INTEGER NOT NULL,
  at          TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, saptamana)
)`);

const F = () => require('./familie');
const zileDeLaLuni = (luni, azi) => Math.round((new Date(`${azi}T12:00:00Z`) - new Date(`${luni}T12:00:00Z`)) / 864e5);
/** Al câtelea trofeu (0–51) e al săptămânii care începe lunea `luni`. */
function nrTrofeu(luni) {
  const d = new Date(`${luni}T12:00:00Z`);
  const ian1 = new Date(Date.UTC(d.getUTCFullYear(), 0, 1, 12));
  return Math.min(TROFEE.length - 1, Math.floor((d - ian1) / (7 * 864e5)));
}
const trofeu = (n) => ({ n, icon: TROFEE[n][0], nume: TROFEE[n][1] });
const medalia = (corecte, total = N) => [...MEDALII].reverse().find((m) => corecte >= Math.ceil((m.prag / N) * total)) || null;
const dupaId = (id) => MEDALII.find((m) => m.id === id) || null;

const castigate = (studentId) => one('SELECT COUNT(*) AS n FROM trofee_saptamana WHERE student_id = ?', studentId).n;

/** Lecțiile lucrate de copil de la `de` (drumul și răspunsurile), care au exerciții generate pe server. */
function lectiiLucrate(studentId, de) {
  const C = require('./catalog').catalog();
  const ids = all(
    `SELECT lesson FROM drum WHERE student_id = ? AND facuta = 1 AND date(at) >= ?
     UNION SELECT DISTINCT lesson FROM answers WHERE student_id = ? AND lesson IS NOT NULL AND date(created_at) >= ?`,
    studentId, de, studentId, de,
  ).map((r) => r.lesson);
  return [...new Set(ids)].filter((id) => C.lectii.has(id));
}

/** O întrebare cu variante dintr-o lecție (sau null). */
function intrebareDin(C, id, r, vazute, nivel = null) {
  // 🎯 nivelul potrivit (F1): Ușor / Greu doar ca variantă a aceleiași lecții (nu din altă clasă), ca testul să rămână
  // din lecțiile săptămânii
  const materie = C.lectie(id)?.subject;
  const n = nivel && materie ? nivel(materie) : 'normal';
  for (let k = 0; k < 8; k++) {
    let ex;
    try {
      ex = n === 'normal' ? C.L.exercitiu(C.L.gaseste(id), r) : C.L.exercitiu(C.L.gaseste(id), r, n === 'usor', n === 'greu');
    } catch {
      return null;
    }
    if (!ex || !Array.isArray(ex.choices) || ex.choices.length < 2 || ex.choices.length > 4 || ex.correctIndex == null || ex.potrivire || ex.piese || ex.lipire) continue;
    const cheie = `${ex.visual || ''}|${ex.prompt}`;
    if (vazute.has(cheie)) continue;
    vazute.add(cheie);
    const l = C.lectie(id);
    return { prompt: String(ex.prompt), rostit: ex.rostit ? String(ex.rostit) : null, visual: ex.visual ? String(ex.visual) : null, choices: ex.choices.map(String), corect: ex.correctIndex, materie: l.subject, lectie: id, titlu: l.titlu, ...(nivel ? { nivel: n } : {}) };
  }
  return null;
}

/**
 * Lecțiile amestecului clasei copilului (doar id-urile), sau [] dacă nu e legat de o clasă din școală ori dacă amestecul
 * e în rezervă (istoric prea subțire). Nimic altceva din amestec (procente, surse, numele clasei) nu iese de aici.
 */
async function lectiiAmestec(s) {
  const cls = F().clasaCopilului(s);
  if (!cls || cls.grade == null) return [];
  let a;
  try {
    a = await require('./amestec').alcatuieste(cls);
  } catch {
    return [];
  }
  return a.rezerva ? [] : a.lectii.map((l) => l.id);
}

/**
 * Cele 10 întrebări: întâi (dacă e cazul) 3 din amestecul clasei, apoi din săptămâna asta, apoi din ultimele
 * 4 săptămâni, apoi din materia clasei.
 */
function alcatuieste(s, luni, amestec = []) {
  const { rng, amesteca } = require('./concurs');
  const r = rng(crypto.randomInt(1, 2 ** 31));
  const C = require('./catalog').catalog();
  const nivel = require('./nivel-potrivit').pentru(s.id); // 🎯 nivelul potrivit al copilului, pe materie (F1)
  const out = [];
  const vazute = new Set();
  const acum = lectiiLucrate(s.id, luni);
  const vechi = lectiiLucrate(s.id, F().plusZile(luni, -28)).filter((id) => !acum.includes(id));
  // cât mai multe lecții diferite: câte o întrebare din fiecare, pe rând, până se strâng 10 (8 din săptămâna asta, dacă sunt)
  const ture = (lista, cate) => {
    const l = amesteca(lista, r);
    for (let t = 0; t < 3 && out.length < cate; t++) for (const id of l) {
      if (out.length >= cate) break;
      const q = intrebareDin(C, id, r, vazute, nivel);
      if (q) out.push(q);
    }
  };
  // amestecul clasei: câte o întrebare din 3 lecții diferite, alese la întâmplare din cele ~14 (altele la a doua încercare)
  for (const id of amesteca(amestec, r)) {
    if (out.length >= DIN_AMESTEC) break;
    const q = intrebareDin(C, id, r, vazute, nivel);
    if (q) out.push({ ...q, amestec: true });
  }
  ture(acum, vechi.length ? N - 2 : N);
  ture(vechi, N);
  ture(acum, N);
  if (out.length < N) {
    for (const q of require('./duel').intrebari(F().gradeOf(s), 'amestec', crypto.randomInt(1, 2 ** 31), N - out.length, nivel)) {
      const cheie = `${q.visual || ''}|${q.prompt}`;
      if (!vazute.has(cheie)) vazute.add(cheie), out.push(q);
    }
  }
  const intrebari = amesteca(out, r).slice(0, N);
  return { intrebari, dinSaptamana: acum.length, dinAmestec: intrebari.filter((q) => q.amestec).length };
}

/** Ce vede copilul pe ecranul de acasă. */
function stare(s) {
  const Fm = F();
  const azi = Fm.ziRo();
  const luni = Fm.luniDin(azi);
  const zi = zileDeLaLuni(luni, azi);
  const zile = Fm.zileSaptamana(s.id);
  const deschis = zi >= ZI_DESCHIS || zile >= Fm.TINTA_ZILE;
  const facute = all('SELECT corecte FROM test_saptamana WHERE student_id = ? AND saptamana = ? AND corecte IS NOT NULL', s.id, luni);
  const cel = one('SELECT * FROM trofee_saptamana WHERE student_id = ? AND saptamana = ?', s.id, luni);
  const n = castigate(s.id);
  const urm = CAMPION.find(([k]) => k > n);
  return {
    deschis,
    zile,
    tinta: Fm.TINTA_ZILE,
    zile_pana_vineri: Math.max(0, ZI_DESCHIS - zi),
    zile_ramase: 6 - zi, // până duminică seara (0 = ultima zi)
    incercari: facute.length,
    max_incercari: INCERCARI,
    poate: deschis && facute.length < INCERCARI && !(cel && cel.medalie === 'aur'),
    cea_mai_buna: facute.length ? Math.max(...facute.map((f) => f.corecte)) : null,
    medalie: cel ? dupaId(cel.medalie) : null,
    trofeu: trofeu(nrTrofeu(luni)),
    n: N,
    medalii: MEDALII,
    castigate: n,
    urmatorul_campion: urm ? { saptamani: urm[0], obiect: obiectCampion(urm[1]) } : null,
    lectii_saptamana: lectiiLucrate(s.id, luni).length,
  };
}

function obiectCampion(id) {
  const o = require('./garderoba').OBIECTE.find((x) => x.id === id);
  return o ? { id: o.id, nume: o.nume, slot: o.slot } : { id };
}

/** Începe o încercare (una începută și nerăspunsă se înlocuiește). */
async function porneste(s) {
  const st = stare(s);
  if (!st.deschis) throw new HttpError(403, `Provocarea se deschide vineri sau după ${st.tinta} zile de învățat în săptămâna asta.`);
  if (!st.poate) throw new HttpError(429, st.medalie?.id === 'aur' ? 'Ai deja aurul săptămânii! 🥇' : 'Ai folosit încercările săptămânii. Ne vedem săptămâna viitoare!');
  const luni = F().luniDin(F().ziRo());
  const amestec = await lectiiAmestec(s);
  run('DELETE FROM test_saptamana WHERE student_id = ? AND saptamana = ? AND corecte IS NULL', s.id, luni);
  const alcatuite = alcatuieste(s, luni, amestec);
  const { dinSaptamana, dinAmestec } = alcatuite;
  const intrebari = require('./sprijin').adaptaIntrebari(s.id, alcatuite.intrebari); // 🧩 mai puține variante (profilul de sprijin)
  if (intrebari.length < 5) throw new HttpError(503, 'Nu am găsit destule întrebări acum. Încearcă puțin mai târziu.');
  const { lastInsertRowid } = run('INSERT INTO test_saptamana (student_id, saptamana, intrebari) VALUES (?, ?, ?)', s.id, luni, JSON.stringify(intrebari));
  return {
    id: Number(lastInsertRowid),
    incercarea: st.incercari + 1,
    max_incercari: INCERCARI,
    din_saptamana: dinSaptamana,
    din_amestec: dinAmestec,
    trofeu: st.trofeu,
    medalii: MEDALII,
    intrebari: intrebari.map((q) => ({ prompt: q.prompt, rostit: q.rostit || undefined, visual: q.visual, choices: q.choices, materie: q.materie, titlu: q.titlu, amestec: q.amestec || undefined })),
  };
}

/** Răspunsurile la tot testul; cufărul se deschide dacă a ieșit o medalie mai bună decât înainte. */
function raspunde(s, id, raspunsuri) {
  const t = one('SELECT * FROM test_saptamana WHERE id = ? AND student_id = ?', Number(id), s.id);
  if (!t) throw new HttpError(404, 'Testul nu există.');
  if (t.corecte != null) throw new HttpError(409, 'Ai trimis deja răspunsurile.');
  const Fm = F();
  const luni = Fm.luniDin(Fm.ziRo());
  if (t.saptamana !== luni) throw new HttpError(409, 'Testul era de săptămâna trecută.');
  const q = JSON.parse(t.intrebari);
  const ales = Array.isArray(raspunsuri) ? raspunsuri.map((x) => (Number.isInteger(Number(x)) ? Number(x) : -1)) : [];
  const bine = q.map((x, i) => ales[i] === x.corect);
  const corecte = bine.filter(Boolean).length;
  // 🎯 răspunsurile contează la nivelul potrivit (doar întrebările date la un nivel)
  require('./nivel-potrivit').raspunsuri(s.id, q.map((x, i) => (x.nivel ? { materie: x.materie, corect: bine[i] } : null)).filter(Boolean));
  run("UPDATE test_saptamana SET raspunsuri = ?, corecte = ?, terminat_la = datetime('now') WHERE id = ?", JSON.stringify(ales), corecte, t.id);

  const noua = medalia(corecte, q.length);
  const veche = one('SELECT * FROM trofee_saptamana WHERE student_id = ? AND saptamana = ?', s.id, luni);
  const vecheM = veche ? dupaId(veche.medalie) : null;
  let cufar = null;
  if (noua && (!vecheM || noua.prag > vecheM.prag)) {
    // o medalie mai bună: primește diferența (prima dată, tot)
    const banuti = noua.banuti - (vecheM?.banuti || 0);
    const xp = noua.xp - (vecheM?.xp || 0);
    const inainte = castigate(s.id);
    const nr = nrTrofeu(luni);
    run(
      `INSERT INTO trofee_saptamana (student_id, saptamana, medalie, corecte, trofeu) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT (student_id, saptamana) DO UPDATE SET medalie = excluded.medalie, corecte = excluded.corecte, at = datetime('now')`,
      s.id, luni, noua.id, corecte, nr,
    );
    run('UPDATE students SET coins = coins + ?, xp = xp + ? WHERE id = ?', banuti, xp, s.id);
    require('./comunitate').adaugaXp(s, xp);
    Fm.ziActiva(s.id);
    // obiectul de campion, la 1, 3, 6, 10, 15 săptămâni câștigate
    let obiect = null;
    const dupa = castigate(s.id);
    if (dupa > inainte) {
      const c = CAMPION.find(([k]) => k === dupa);
      if (c) {
        run('INSERT OR IGNORE INTO avatar_obiecte (student_id, obiect) VALUES (?, ?)', s.id, c[1]);
        obiect = obiectCampion(c[1]);
      }
    }
    cufar = { medalie: noua, banuti, xp, trofeu: trofeu(nr), nou: !veche, imbunatatit: !!veche, obiect, castigate: dupa };
  }
  const st = stare(s);
  return {
    corecte,
    total: q.length,
    medalie: noua,
    cufar,
    bine,
    corect: q.map((x) => x.corect),
    lectii: q.map((x) => x.titlu || null),
    stare: st,
  };
}

/** Vitrina cu trofee: toate săptămânile câștigate, plus obiectele de campion (câștigate sau nu). */
function vitrina(studentId) {
  const rows = all('SELECT saptamana, medalie, corecte, trofeu FROM trofee_saptamana WHERE student_id = ? ORDER BY saptamana DESC', studentId);
  const n = rows.length;
  return {
    castigate: n,
    aur: rows.filter((r) => r.medalie === 'aur').length,
    trofee: rows.map((r) => ({ saptamana: r.saptamana, medalie: dupaId(r.medalie), corecte: r.corecte, ...trofeu(r.trofeu) })),
    campion: CAMPION.map(([k, id]) => ({ saptamani: k, ...obiectCampion(id), are: n >= k })),
    total_trofee: TROFEE.length,
  };
}

/** Pentru părinte: rezultatele ultimelor săptămâni. */
function pentruParinte(studentId, cate = 6) {
  return all(
    `SELECT t.saptamana, MAX(t.corecte) AS corecte, COUNT(*) AS incercari, s.medalie FROM test_saptamana t
     LEFT JOIN trofee_saptamana s ON s.student_id = t.student_id AND s.saptamana = t.saptamana
     WHERE t.student_id = ? AND t.corecte IS NOT NULL GROUP BY t.saptamana ORDER BY t.saptamana DESC LIMIT ?`,
    studentId, cate,
  ).map((r) => ({ ...r, medalie: r.medalie ? dupaId(r.medalie) : null, total: N }));
}

module.exports = { N, DIN_AMESTEC, INCERCARI, MEDALII, CAMPION, TROFEE, nrTrofeu, medalia, stare, porneste, raspunde, vitrina, pentruParinte, lectiiLucrate, intrebareDin, lectiiAmestec, alcatuieste };
