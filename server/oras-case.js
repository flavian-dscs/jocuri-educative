'use strict';
// 🏡 Strada personajelor din Orașul sKOOLplay: fiecare personaj al platformei are casa lui (Kooli: la ușă stă Kooli-ul ales
// de copil, băiat sau fată, și cele 20 de mascote ale materiilor). Copilul ajunge cu trenul de la Gară, oprește în
// fața unei case și intră: personajul îl salută (emoția animată „salut”, ca în lecții), îi spune cine e și ce materie
// predă, îl trimite la lecțiile materiei și îi pune o întrebare din materia lui, pe măsura clasei.
//  - întrebările vin din aceleași lecții ca duelul cu prietenii (server/duel.js); răspunsul corect rămâne pe server;
//  - răsplata: 1 bănuț pentru un răspuns bun, o dată pe zi la fiecare casă, la cel mult 5 case pe zi (plafonul caselor,
//    separat de turele din oraș, ca jocul să nu aducă mai mult decât lecțiile);
//  - după un răspuns bun în toate casele: insigna „🏡 Prietenul personajelor”.
// Replicile personajelor sunt doar text (fără voci înregistrate noi).
const crypto = require('node:crypto');
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');

db.exec(`
CREATE TABLE IF NOT EXISTS oras_case (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  personaj   TEXT NOT NULL,
  vizite     INTEGER NOT NULL DEFAULT 0,
  corecte    INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (student_id, personaj)
);
CREATE TABLE IF NOT EXISTS oras_case_zi (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  personaj   TEXT NOT NULL,                   -- casa la care a primit azi bănuțul
  PRIMARY KEY (student_id, zi, personaj)
);
`);

const CASE_BANUTI = { pe_raspuns: 1, case_pe_zi: 5 };
const INSIGNA = '🏡 Prietenul personajelor';

// Personajele: [id, nume, icon, materia întrebărilor, materia (cum o spunem), peretele casei, acoperișul, replica]
// (Kooli: întrebări din toate materiile; Feni: limbile străine, întrebările din engleză)
const PERSONAJE = [
  ['kooli', 'Kooli', '⚡', 'amestec', 'toate materiile', '#bfdbfe', '#1d4ed8',
    'Bine ai venit la mine acasă! Sunt Kooli, flăcăruia albastră care te însoțește prin toate lecțiile și jocurile. Când aflu ceva nou, mă reîncarc cu lumină!'],
  ['sclipi', 'Sclipi', '💡', 'stiai', '„Știai că?”', '#fef9c3', '#ca8a04',
    'Salut, eu sunt Sclipi, becul cu idei! Când aflu un lucru uimitor, mă aprind de bucurie. La mine găsești curiozități despre lume, animale și oameni.'],
  ['cifo', 'Cifo', '🔢', 'matematica', 'matematică', '#dbeafe', '#2563eb',
    'Bună! Eu sunt Cifo, cubul care adoră numerele. Număr orice văd: ferestre, trepte, flori. Cu mine faci socoteli, cunoști formele și rezolvi probleme.'],
  ['bipo', 'Bipo', '📖', 'romana', 'limba română', '#fde68a', '#1e40af',
    'Bine ai venit! Eu sunt Bipo, cartea cu pană de scris. Iubesc poveștile, literele și cuvintele frumoase. Cu mine înveți să citești, să scrii și să povestești.'],
  ['feni', 'Feni', '🦊', 'engleza', 'limbile străine', '#fed7aa', '#ea580c',
    'Hello! Bonjour! Ciao! Eu sunt Feni, vulpița cu urechi mari: aud cuvinte în multe limbi. Cu mine înveți engleză și alte limbi străine.'],
  ['labo', 'Labo', '🧪', 'stiinte', 'științe', '#ccfbf1', '#0d9488',
    'Salut! Eu sunt Labo, eprubeta curioasă cu lupă. Mă uit de aproape la plante, la animale și la apă și fac experimente. Cu mine descoperi științele.'],
  ['clepsi', 'Clepsi', '⏳', 'istorie', 'istorie', '#f5e6c8', '#92400e',
    'Bună ziua! Eu sunt Clepsi, clepsidra care ține minte timpul. Îți povestesc despre oamenii și întâmplările de demult. Cu mine înveți istorie.'],
  ['globi', 'Globi', '🌍', 'geografie', 'geografie', '#bae6fd', '#0369a1',
    'Salut, exploratorule! Eu sunt Globi, globul cu ochelari de aviator. Am călătorit peste munți, râuri și mări. Cu mine înveți geografie.'],
  ['bali', 'Bali', '⚖️', 'civica', 'educație civică', '#e0e7ff', '#4338ca',
    'Bine ai venit! Eu sunt Bali, balanța cea dreaptă. Îmi place ca toți să fie tratați corect și să ne ajutăm unii pe alții. Cu mine înveți educație civică.'],
  ['inimi', 'Inimi', '💛', 'dezvoltare', 'dezvoltare personală', '#fce7f3', '#db2777',
    'Ce bine că ai venit! Eu sunt Inimi, inimioara care ascultă. Vorbim despre ce simți, despre prieteni și despre cum ai grijă de tine.'],
  ['noti', 'Noti', '🎵', 'muzica', 'muzică', '#ede9fe', '#7c3aed',
    'La-la-la, salut! Eu sunt Noti, nota muzicală cu căști. Fredonez toată ziua. Cu mine înveți cântece, ritm și sunete.'],
  ['penso', 'Penso', '🎨', 'arte', 'arte vizuale', '#fbcfe8', '#be185d',
    'Bună! Eu sunt Penso, pensula cu beretă. Văd culori peste tot și pot desena orice. Cu mine faci arte vizuale.'],
  ['iepu', 'Iepu', '🐰', 'sport', 'sport și olimpism', '#dcfce7', '#16a34a',
    'Hop, hop, salut! Eu sunt Iepu, iepurașul sportiv. Alerg, sar și joc mereu cinstit. Cu mine afli despre sport și despre Jocurile Olimpice.'],
  ['poni', 'Poni', '🐴', 'sah', 'șah', '#f1f5f9', '#334155',
    'Salutare! Eu sunt Poni, căluțul de șah. Sar în formă de L și mă gândesc bine înainte de fiecare mutare. Cu mine înveți șah.'],
  ['semi', 'Semi', '🚦', 'rutiera', 'educație rutieră', '#fee2e2', '#dc2626',
    'Stop! Ai oprit exact unde trebuie. Eu sunt Semi, semaforul. Roșul, galbenul și verdele sunt prietenii mei. Cu mine înveți să circuli în siguranță.'],
  ['trusi', 'Trusi', '🩹', 'siguranta', 'siguranță și prim ajutor', '#f8fafc', '#ef4444',
    'Bine ai venit! Eu sunt Trusi, trusa de prim ajutor. Știu ce facem când cineva s-a lovit și pe cine chemăm. Cu mine înveți siguranță și prim ajutor.'],
  ['scutu', 'Scutu', '🛡️', 'online', 'siguranță online', '#cffafe', '#0e7490',
    'Salut! Eu sunt Scutu, scutul cu lacăt. Îți păzesc parolele și te învăț să fii atent pe internet. Cu mine înveți siguranță online.'],
  ['banu', 'Banu', '🐷', 'financiara', 'educație financiară', '#fef08a', '#ca8a04',
    'Bună! Eu sunt Banu, purcelușul pușculiță. Strâng bănuț cu bănuț și mă gândesc bine înainte să cumpăr ceva. Cu mine înveți educație financiară.'],
  ['frunzi', 'Frunzi', '🍃', 'ecologie', 'educație ecologică', '#d9f99d', '#4d7c0f',
    'Salut, prieten al naturii! Eu sunt Frunzi, frunzulița verde. Am grijă de copaci, de apă și de aerul curat. Cu mine înveți educație ecologică.'],
  ['ursi', 'Ursi', '🐻', 'traditii', 'tradiții românești', '#fff7ed', '#b91c1c',
    'Bine ai venit! Eu sunt Ursi, ursulețul cu ie. Știu colinde, obiceiuri și povești din bătrâni. Cu mine afli despre tradițiile românești.'],
  ['bufi', 'Bufi', '🦉', 'cultura', 'cultură generală', '#fef3c7', '#78350f',
    'Bună! Eu sunt Bufi, bufnița înțeleaptă. Citesc mult și știu câte puțin din toate. Cu mine afli lucruri de cultură generală.'],
].map(([id, nume, icon, materie, despre, perete, acoperis, replica]) => ({ id, nume, icon, materie, despre, perete, acoperis, replica }));
const PERSONAJ = new Map(PERSONAJE.map((p) => [p.id, p]));

// Harta străzii (4 × 6): Gara, Piața personajelor, Caruselul și cele 21 de case.
// Un loc: [id, icon, nume, meserie, coloana, rândul, culoare, etaje, fel, personaj]
const ORDINE = [
  ['gara-personaje', 'piata-personaje', 'kooli', 'sclipi'],
  ['cifo', 'bipo', 'feni', 'labo'],
  ['clepsi', 'globi', 'bali', 'inimi'],
  ['noti', 'penso', 'iepu', 'poni'],
  ['semi', 'trusi', 'scutu', 'banu'],
  ['frunzi', 'ursi', 'bufi', 'carusel'],
];
const LOCURI = ORDINE.flatMap((rand, r) => rand.map((id, col) => {
  if (id === 'gara-personaje') return [id, '🚉', 'Gara personajelor', null, col, r, '#94a3b8', 1];
  if (id === 'piata-personaje') return [id, '⛲', 'Piața personajelor', null, col, r, '#a5f3fc', 1, 'loc'];
  if (id === 'carusel') return [id, '🎠', 'Caruselul', null, col, r, '#fbcfe8', 1, 'loc'];
  const p = PERSONAJ.get(id);
  return [`casa-${p.id}`, p.icon, `Casa lui ${p.nume}`, null, col, r, p.perete, 1, 'casa', p.id];
}));

const F = () => require('./familie');
const ziRo = () => F().ziRo();

/** Bănuții caselor de azi: câte case au dat bănuțul și care. */
function azi(studentId) {
  const case_ = all('SELECT personaj FROM oras_case_zi WHERE student_id = ? AND zi = ?', studentId, ziRo()).map((x) => x.personaj);
  return { pe_raspuns: CASE_BANUTI.pe_raspuns, case_pe_zi: CASE_BANUTI.case_pe_zi, ramase_azi: Math.max(0, CASE_BANUTI.case_pe_zi - case_.length), azi: case_ };
}
/** Pentru ecranul orașului: casele vizitate și cele în care copilul a răspuns bine, plus bănuții de azi. */
function stare(studentId) {
  const p = all('SELECT personaj, vizite, corecte FROM oras_case WHERE student_id = ?', studentId).filter((x) => PERSONAJ.has(x.personaj));
  return { total: PERSONAJE.length, vizitate: p.filter((x) => x.vizite).map((x) => x.personaj), prieteni: p.filter((x) => x.corecte).map((x) => x.personaj), ...azi(studentId) };
}

/** Are copilul lecții din materia personajului, în clasa lui (pentru „📚 Lecțiile lui …”)? */
function areLectii(g, materie) {
  if (materie === 'amestec') return false;
  try {
    return [...require('./catalog').catalog().lectii.values()].some((l) => l.grade === g && l.subject === materie);
  } catch {
    return false;
  }
}

/** O întrebare din materia personajului, pe clasa copilului; dacă materia nu are întrebări la clasa lui, din toate. */
function intrebare(g, materie, nivel = null) {
  const D = require('./duel');
  const seed = crypto.randomInt(1, 2 ** 31);
  for (const m of [materie, 'amestec', 'stiai']) {
    try {
      const q = D.intrebari(g, m, seed, 1, nivel)[0];
      if (q) return q;
    } catch {
      /* încercăm mai departe */
    }
  }
  return null;
}

const vizite = new Map(); // id → { student, personaj, corect, creat }
const VIATA = 30 * 60 * 1000;

/** Copilul intră în casa personajului: salutul, materia și o întrebare (fără răspunsul corect). */
function intra(s, personajId) {
  const p = PERSONAJ.get(String(personajId || ''));
  if (!p) throw new HttpError(404, 'Personajul nu are casă în oraș.');
  const acum = Date.now();
  for (const [k, v] of vizite) if (acum - v.creat > VIATA) vizite.delete(k);
  run('INSERT INTO oras_case (student_id, personaj, vizite) VALUES (?, ?, 1) ON CONFLICT (student_id, personaj) DO UPDATE SET vizite = vizite + 1', s.id, p.id);
  const g = Math.max(0, Math.min(4, F().gradeOf(s) ?? 1));
  const q = intrebare(g, p.materie, require('./nivel-potrivit').pentru(s.id)); // 🎯 nivelul potrivit (F1)
  let vizita = null;
  if (q) {
    vizita = crypto.randomBytes(9).toString('base64url');
    vizite.set(vizita, { student: s.id, personaj: p.id, corect: q.corect, choices: q.choices, materie: q.materie, nivel: q.nivel || null, creat: acum });
  }
  const z = azi(s.id);
  return {
    personaj: { id: p.id, nume: p.nume, icon: p.icon, materie: p.materie, despre: p.despre, perete: p.perete, acoperis: p.acoperis, replica: p.replica, casa: `casa-${p.id}` },
    are_lectii: areLectii(g, p.materie),
    vizita,
    intrebare: q ? { prompt: q.prompt, rostit: q.rostit || undefined, visual: q.visual || null, choices: q.choices } : null,
    banuti: { ...z, aici_azi: z.azi.includes(p.id) },
  };
}

/** Răspunsul la întrebarea din casă: bănuțul (o dată pe zi la casa asta, cel mult 5 case pe zi) și insigna. */
function raspunde(s, vizitaId, ales) {
  const v = vizite.get(String(vizitaId || ''));
  if (!v || v.student !== s.id) throw new HttpError(404, 'Vizita s-a terminat. Intră din nou în casă!');
  vizite.delete(String(vizitaId));
  const corect = ales === v.corect;
  require('./nivel-potrivit').dupaIntrebare(s.id, v, corect); // 🎯 contează la nivelul potrivit
  let bani = 0;
  let insigna = null;
  if (corect) {
    run('UPDATE oras_case SET corecte = corecte + 1 WHERE student_id = ? AND personaj = ?', s.id, v.personaj);
    const zi = ziRo();
    if (azi(s.id).ramase_azi > 0 && run('INSERT OR IGNORE INTO oras_case_zi (student_id, zi, personaj) VALUES (?, ?, ?)', s.id, zi, v.personaj).changes) {
      bani = CASE_BANUTI.pe_raspuns;
      run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
    }
    const prieteni = one('SELECT COUNT(*) AS n FROM oras_case WHERE student_id = ? AND corecte > 0', s.id).n;
    if (prieteni >= PERSONAJE.length && !one("SELECT 1 AS x FROM insigne WHERE student_id = ? AND cod = 'oras-case'", s.id)) {
      run("INSERT INTO insigne (student_id, cod, titlu) VALUES (?, 'oras-case', ?)", s.id, INSIGNA);
      insigna = INSIGNA;
    }
  }
  return { corect, raspuns: v.corect, bani, insigna, case: stare(s.id), coins: one('SELECT coins FROM students WHERE id = ?', s.id).coins };
}

module.exports = { PERSONAJE, LOCURI, CASE_BANUTI, INSIGNA, stare, intra, raspunde, __corect: (id) => vizite.get(id)?.corect };
