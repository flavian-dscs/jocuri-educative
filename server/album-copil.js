'use strict';
// „📒 Albumul meu” din aplicația familiei:
//  1. Albumul lecțiilor, pe clase: câte un abțibild pentru FIECARE lecție a clasei: lecțiile din drum (la
//     pregătitoare: lecțiile animate din drum) și toate lecțiile animate ale clasei din celelalte materii
//     (științe, istorie, engleză…). O lecție animată legată de o lecție din drum (câmpul `catalog`, legătura
//     folosită și de drum) e același abțibild. Se câștigă la prima trecere a lecției din drum (`parcursa`) sau
//     când copilul termină lecția animată cu cel puțin jumătate din răspunsuri bune (De bază sau Completă; urma:
//     album_animate; pentru lecțiile de dinainte: steluțele de cel puțin 2, adică ≥ 60%),
//     deci „toate lecțiile terminate” înseamnă „album complet”. Pagini pe materii. Albumele altor clase rămân.
//  2. Pagina „🎮 Jocuri”: abțibilduri pentru praguri precise în jocuri (efort și progres, nu viteză sau victorii
//     asupra altora), date o singură dată, pe server, când pragul e atins.
//  3. Colecțiile tematice (cele 70 din server/stickers.js) rămân ca pagini bonus, cu plicurile pe bănuți.
// Fără noroc nicăieri.
const { one, all, run, db } = require('./db');
const LA = require('./lectii-animate');

db.exec(`CREATE TABLE IF NOT EXISTS album_lectii (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  lesson     TEXT NOT NULL,                 -- lecția pentru care copilul a văzut mesajul „Ai primit abțibildul…”
  at         TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, lesson)
)`);
// lecțiile animate reușite (cel puțin jumătate din răspunsuri bune; la pregătitoare: pragul drumului)
db.exec(`CREATE TABLE IF NOT EXISTS album_animate (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  lectie     TEXT NOT NULL,
  at         TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, lectie)
)`);
db.exec(`CREATE TABLE IF NOT EXISTS abtibilduri_joc (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  cheie      TEXT NOT NULL,
  at         TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, cheie)
)`);

const F = () => require('./familie');
const NUME_CLASE = { 0: 'Clasa pregătitoare', 1: 'Clasa I', 2: 'Clasa a II-a', 3: 'Clasa a III-a', 4: 'Clasa a IV-a' };
const CULORI = {
  matematica: '#2563eb', romana: '#dc2626', dezvoltare: '#16a34a', 'limba-moderna': '#7c3aed', engleza: '#7c3aed',
  franceza: '#6d28d9', germana: '#5b21b6', spaniola: '#c2410c', italiana: '#15803d', muzica: '#db2777', arte: '#ea580c', 'educatie-fizica': '#0891b2', sport: '#0891b2',
  stiinte: '#059669', istorie: '#b45309', geografie: '#0e7490', civica: '#4f46e5', stiai: '#d97706',
};
// ordinea paginilor după cele din drum (celelalte materii, la sfârșit, în ordinea asta)
const ORDINE_MATERII = ['stiinte', 'istorie', 'geografie', 'civica', 'engleza', 'franceza', 'germana', 'spaniola', 'italiana', 'dezvoltare', 'muzica', 'arte', 'sport'];
const locMaterie = (m) => (ORDINE_MATERII.includes(m) ? ORDINE_MATERII.indexOf(m) : ORDINE_MATERII.length);
// emoji-ul lecțiilor fără lecție animată: după temă (cuvinte din titlu), altfel unul fix din lista materiei
const TEME = [
  [/adun/i, '➕'], [/scăd/i, '➖'], [/înmulț/i, '✖️'], [/împărț/i, '➗'], [/fracți/i, '🍕'], [/num[eă]r|cifr|clase și ordine/i, '🔢'],
  [/ordin|compar/i, '⚖️'], [/problem/i, '🧩'], [/lungim|măsur/i, '📏'], [/mas[aăe]\b|kilogram/i, '🏋️'], [/capacit|litru/i, '🥛'],
  [/timp|ceas|or[ăa]\b|calendar/i, '🕒'], [/ban[ie]|leu|lei/i, '🪙'], [/figur|geometr|form[eă]|corp/i, '🔷'], [/date|tabel|grafic/i, '📊'],
  [/sunet|liter|alfabet/i, '🔤'], [/silab/i, '👏'], [/propoz|enunț/i, '💬'], [/cuv[âi]nt/i, '🗨️'], [/substantiv/i, '🏷️'], [/verb/i, '🏃'],
  [/adjectiv/i, '🎨'], [/pronume/i, '👉'], [/numeral/i, '🔢'], [/ortogra|punctua|semne/i, '✏️'], [/poez|vers/i, '🎵'],
  [/povest|text|citi|lectur|basm/i, '📚'], [/scri|compun/i, '✍️'], [/comunic|dialog|vorbi|ascult/i, '🗣️'], [/scrisoar|felicit|invita/i, '✉️'],
];
const EMOJI_MATERIE = {
  matematica: ['🔢', '🧮', '📐', '🎲', '🔷'], romana: ['📖', '✍️', '🔤', '📚', '💬'], dezvoltare: ['🌱', '😊', '🤝'],
  'limba-moderna': ['🌍', '🗣️', '🇬🇧'], muzica: ['🎵', '🥁', '🎶'], arte: ['🎨', '🖍️', '✂️'], 'educatie-fizica': ['⚽', '🤸', '🏃'],
};
const hash = (t) => [...String(t)].reduce((a, ch) => (a * 31 + ch.codePointAt(0)) >>> 0, 7);
function iconLectie(l, subject) {
  const a = l.animata?.icon || LA.lectie(l.id)?.icon || LA.dupaCatalog(l.id)?.icon || require('./catalog').catalog().stiai[l.id]?.icon;
  if (a) return a;
  const t = TEME.find(([re]) => re.test(l.titlu || ''));
  if (t) return t[1];
  const lista = EMOJI_MATERIE[subject] || ['⭐', '🌟', '✨'];
  return lista[hash(l.id) % lista.length];
}

/** Pragul pentru abțibildul unei lecții animate (clasele I–IV): cel puțin jumătate din răspunsuri bune. */
const reusitaAnimata = (corecte, total) => corecte >= Math.ceil(total / 2);
/** Lecția animată a fost reușită: intră în album. */
function animataReusita(studentId, lectie) {
  run('INSERT OR IGNORE INTO album_animate (student_id, lectie) VALUES (?, ?)', studentId, lectie);
}
/**
 * Lecțiile animate reușite de copil (orice variantă): album_animate, abțibildurile deja primite (album_lectii)
 * și, pentru lecțiile de dinainte de prag, steluțele de cel puțin 2 (rezultat de cel puțin 60%).
 */
function animateTerminate(studentId) {
  const ids = new Set(all('SELECT lectie AS id FROM album_animate WHERE student_id = ?', studentId).map((r) => r.id));
  for (const r of all("SELECT DISTINCT ref AS id FROM stele_copil WHERE student_id = ? AND sursa = 'animata' AND n >= 2", studentId)) ids.add(r.id);
  for (const r of all('SELECT lesson AS id FROM album_lectii WHERE student_id = ?', studentId)) ids.add(r.id);
  return ids;
}

// materiile fără abțibilduri în album (decizia proprietarului: fără sport / educație fizică / joc și mișcare)
const FARA_ALBUM = new Set(['sport', 'educatie-fizica', 'joc-miscare']);

/** Albumul lecțiilor la o clasă: pagini pe materii, cu abțibildul fiecărei lecții (din drum și animate). */
function albumClasa(s, grade, terminate = animateTerminate(s.id)) {
  const d = F().drumCopil(s, grade);
  const pagini = d.materii.map((m) => ({
    subject: m.subject, nume: m.subject === 'stiai' ? '💡 Colecția curioșilor' : m.nume,
    abtibilduri: m.unitati.flatMap((u) => u.lectii).map((l) => {
      // lecția animată legată de lecția din drum: același abțibild (I–IV: cea din programă; altfel legătura `catalog`)
      const a = l.programa ? l.animata : l.animata?.id ? null : LA.dupaCatalog(l.id);
      return { id: l.id, titlu: l.titlu, icon: iconLectie(l, m.subject), anim: a?.id, are: !!l.parcursa || (!!a && terminate.has(a.id)) };
    }),
  }));
  const puse = new Set(pagini.flatMap((p) => p.abtibilduri.flatMap((x) => [x.id, x.anim].filter(Boolean))));
  // toate celelalte lecții animate ale clasei, pe materii (fără variantele Complete: sunt aceeași lecție)
  const alte = LA.toate().filter((a) => a.clasa === grade && !puse.has(a.id)).sort((a, b) => locMaterie(a.materie) - locMaterie(b.materie));
  for (const a of alte) {
    let p = pagini.find((x) => x.subject === a.materie);
    if (!p) pagini.push((p = { subject: a.materie, nume: LA.materie(a.materie), abtibilduri: [] }));
    p.abtibilduri.push({ id: a.id, titlu: a.titlu, icon: a.icon || iconLectie({ id: a.id, titlu: a.titlu }, a.materie), anim: a.id, are: terminate.has(a.id) });
  }
  const materii = pagini.map((m) => {
    const castigate = m.abtibilduri.filter((x) => x.are).length;
    return { ...m, culoare: CULORI[m.subject] || '#475569', total: m.abtibilduri.length, castigate, completa: castigate === m.abtibilduri.length && m.abtibilduri.length > 0 };
  }).filter((m) => m.total && !FARA_ALBUM.has(m.subject));
  const total = materii.reduce((a, m) => a + m.total, 0);
  const castigate = materii.reduce((a, m) => a + m.castigate, 0);
  return { grade, nume: NUME_CLASE[grade] || `Clasa ${grade}`, total, castigate, complet: total > 0 && castigate === total, materii };
}

/** Albumele de lecții: clasa de acum și celelalte clase la care copilul are măcar un abțibild. */
function albumeLectii(s) {
  const acum = F().gradeOf(s);
  const terminate = animateTerminate(s.id);
  const clase = [];
  for (let g = 0; g <= 4; g++) {
    const a = albumClasa(s, g, terminate);
    if (g === acum || a.castigate) clase.push({ ...a, curenta: g === acum });
  }
  return clase;
}

/**
 * Abțibildul unei lecții tocmai trecute (prima dată): { id, name, icon, page, pagina, lectie, completed }
 * în formatul afișat după lecție. O singură dată pe lecție; null dacă lecția nu e în albumul clasei copilului.
 */
function pentruLectie(s, { id } = {}) {
  if (!id) return null;
  const la = LA.lectie(id); // lecția animată: în albumul clasei ei
  const a = albumClasa(s, la && la.clasa >= 0 && la.clasa <= 4 ? la.clasa : F().gradeOf(s));
  for (const m of a.materii) {
    const x = m.abtibilduri.find((y) => y.id === id || y.anim === id);
    if (!x) continue;
    if (!x.are) return null; // lecția nu e încă trecută
    if (!run('INSERT OR IGNORE INTO album_lectii (student_id, lesson) VALUES (?, ?)', s.id, x.id).changes) return null;
    if (x.anim && x.anim !== x.id) run('INSERT OR IGNORE INTO album_lectii (student_id, lesson) VALUES (?, ?)', s.id, x.anim);
    return {
      id: x.id, name: x.titlu, icon: x.icon, page: m.subject, pagina: `${m.nume} · ${a.nume}`, lectie: x.titlu,
      contor: { castigate: a.castigate, total: a.total },
      completed: m.completa ? [{ id: m.subject, title: m.nume }] : [],
    };
  }
  return null;
}

// ---------- abțibildurile din jocuri ----------
const n = (sql, ...p) => {
  try {
    return one(sql, ...p)?.n || 0;
  } catch {
    return 0; // tabelul jocului nu există încă
  }
};
const ture = (id) => n('SELECT COUNT(*) AS n FROM traseu_ture WHERE student_id = ? AND timp_ms IS NOT NULL', id) + n('SELECT COUNT(*) AS n FROM trasee_copii_ture WHERE student_id = ? AND timp_ms IS NOT NULL', id);
const nivelMeserie = (id) => n('SELECT MAX(k) AS n FROM (SELECT COUNT(*) AS k FROM meserii_nivele WHERE student_id = ? AND stele >= 2 GROUP BY meserie)', id);
const animale = (id) => n('SELECT COUNT(*) AS n FROM animale WHERE student_id = ?', id);
const dueluri = (id) =>
  n('SELECT COUNT(*) AS n FROM dueluri WHERE (a = ? AND scor_a IS NOT NULL) OR (b = ? AND scor_b IS NOT NULL)', id, id) +
  n("SELECT COUNT(*) AS n FROM dueluri_live WHERE (a = ? OR b = ?) AND stare = 'gata'", id, id);
// [cheie, grup (prefixul rutei), emoji, nume, ce ai făcut, cât ai făcut acum (studentId) → număr, prag]
const JOCURI = [
  ['meserie-prima', 'meserii', '👷', 'Prima meserie', 'ai terminat o tură la o meserie', (id) => n('SELECT COUNT(*) AS n FROM meserii WHERE student_id = ?', id), 1],
  ['meserie-3', 'meserii', '🧰', 'Trei meserii', 'ai încercat 3 meserii', (id) => n('SELECT COUNT(*) AS n FROM meserii WHERE student_id = ?', id), 3],
  ['meserie-nivel-3', 'meserii', '🥉', 'Nivelul 3 la o meserie', 'ai ajuns la nivelul 3 la o meserie', nivelMeserie, 3],
  ['meserie-nivel-5', 'meserii', '🥈', 'Nivelul 5 la o meserie', 'ai ajuns la nivelul 5 la o meserie', nivelMeserie, 5],
  ['meserie-nivel-7', 'meserii', '🏅', 'Nivelul 7 la o meserie', 'ai ajuns la nivelul 7 la o meserie', nivelMeserie, 7],
  ['traseu-1', 'traseu', '🏁', 'Primul traseu', 'ai terminat un traseu cu obstacole', ture, 1],
  ['traseu-5', 'traseu', '🏃', '5 trasee', 'ai terminat 5 trasee', ture, 5],
  ['traseu-10', 'traseu', '🏆', '10 trasee', 'ai terminat 10 trasee', ture, 10],
  ['traseu-construit', 'trasee-mele', '🛠️', 'Constructor de trasee', 'ai construit un traseu care se poate trece', (id) => n('SELECT COUNT(*) AS n FROM trasee_copii WHERE student_id = ? AND verificat = 1', id), 1],
  ['lume-cub', 'lume', '🧱', 'Primul cub', 'ai așezat primul cub pe insula ta', (id) => n('SELECT puse AS n FROM lumi WHERE student_id = ?', id), 1],
  ['lume-100', 'lume', '🏠', '100 de cuburi', 'ai construit cu 100 de cuburi', (id) => n('SELECT puse AS n FROM lumi WHERE student_id = ?', id), 100],
  ['lume-500', 'lume', '🏰', '500 de cuburi', 'ai construit cu 500 de cuburi', (id) => n('SELECT puse AS n FROM lumi WHERE student_id = ?', id), 500],
  ['mina-aur', 'lume', '🥇', 'Primul aur', 'ai săpat primul aur în mină (10 răspunsuri bune)', (id) => n('SELECT mina_tot AS n FROM lumi WHERE student_id = ?', id), 10],
  ['mina-diamant', 'lume', '💎', 'Primul diamant', 'ai săpat primul diamant în mină (20 de răspunsuri bune)', (id) => n('SELECT mina_tot AS n FROM lumi WHERE student_id = ?', id), 20],
  ['lume-provocare', 'lume', '📜', 'Primul plan', 'ai construit prima provocare din Lumea Cuburilor', (id) => n('SELECT (SELECT COUNT(*) FROM json_each(provocari)) AS n FROM lumi WHERE student_id = ?', id), 1],
  ['lume-provocari-5', 'lume', '🏗️', 'Meșter constructor', 'ai construit 5 provocări din Lumea Cuburilor', (id) => n('SELECT (SELECT COUNT(*) FROM json_each(provocari)) AS n FROM lumi WHERE student_id = ?', id), 5],
  ['animal-primul', 'animale', '🐣', 'Primul animăluț', 'ai clocit primul animăluț', animale, 1],
  ['animal-mare', 'animale', '🦁', 'Animăluț crescut mare', 'ai crescut un animăluț până la ultima etapă', (id) => n('SELECT COUNT(*) AS n FROM animale WHERE student_id = ? AND xp >= ?', id, require('./animale').PRAG[2]), 1],
  ['animale-5', 'animale', '🐾', '5 animăluțe', 'ai 5 animăluțe', animale, 5],
  ['animale-10', 'animale', '🏡', '10 animăluțe', 'ai 10 animăluțe', animale, 10],
  ['magazin-10', 'magazin', '🧁', '10 clienți', 'ai servit corect 10 clienți în magazin', (id) => n('SELECT stele AS n FROM magazin WHERE student_id = ?', id), 10],
  ['magazin-50', 'magazin', '🏪', '50 de clienți', 'ai servit corect 50 de clienți în magazin', (id) => n('SELECT stele AS n FROM magazin WHERE student_id = ?', id), 50],
  ['pictura-1', 'desene', '🎨', 'Primul desen', 'ai pictat prima planșă', (id) => n('SELECT COUNT(*) AS n FROM student_desene WHERE student_id = ? AND user_id IS NULL', id), 1],
  ['pictura-10', 'desene', '🖼️', '10 desene', 'ai pictat 10 planșe', (id) => n('SELECT COUNT(*) AS n FROM student_desene WHERE student_id = ? AND user_id IS NULL', id), 10],
  ['duel-primul', 'duel', '🤝', 'Primul duel', 'ai jucat primul duel cu un prieten', dueluri, 1],
  ['recap-5', 'recapitulare', '🔁', '5 recapitulări', 'ai făcut 5 recapitulări', (id) => n('SELECT COUNT(*) AS n FROM recap_familie_zi WHERE student_id = ?', id), 5],
  // 🏙️ Orașul sKOOLplay
  ['oras-prima', 'oras', '🚗', 'Prima tură în oraș', 'ai terminat o tură de lucru în Orașul sKOOLplay', (id) => n('SELECT COUNT(*) AS n FROM oras_meserii WHERE student_id = ?', id), 1],
  ['oras-permis', 'oras', '🪪', 'Permis de conducere', 'ai oprit corect la semaforul roșu de 10 ori', (id) => n('SELECT opriri AS n FROM oras_stare WHERE student_id = ?', id), 10],
  ['oras-postas', 'oras', '📮', 'Poștașul orașului', 'ai făcut o tură perfectă de poștaș în oraș', (id) => n("SELECT COUNT(*) AS n FROM oras_meserii WHERE student_id = ? AND meserie = 'postas' AND stele = 3", id), 1],
  ['oras-cumparator', 'oras', '🛒', 'Cumpărătorul isteț', 'ai făcut ture perfecte la Magazin și la Bancă', (id) => n("SELECT COUNT(*) AS n FROM oras_meserii WHERE student_id = ? AND meserie IN ('vanzator', 'casier') AND stele = 3", id), 2],
  ['oras-urgente', 'oras', '🚑', 'Erou la urgențe', 'ai făcut ture perfecte de doctor, pompier și polițist', (id) => n("SELECT COUNT(*) AS n FROM oras_meserii WHERE student_id = ? AND meserie IN ('doctor', 'pompier', 'politist') AND stele = 3", id), 3],
  ['oras-parc', 'oras', '🌳', 'Prietenul parcului', 'ai lucrat în toate cele 6 meserii din Parcul și Lacul', (id) => n("SELECT COUNT(*) AS n FROM oras_meserii WHERE student_id = ? AND meserie IN ('gradinar', 'zoo', 'salvamar', 'fotbalist', 'muzician', 'pictor')", id), 6],
  ['oras-port', 'oras', '⚓', 'Lupul de mare', 'ai lucrat în toate cele 6 meserii din Portul și Aeroportul', (id) => n("SELECT COUNT(*) AS n FROM oras_meserii WHERE student_id = ? AND meserie IN ('pilot', 'meteorolog', 'marinar', 'astronaut', 'programator', 'reciclare')", id), 6],
  ['oras-sat', 'oras', '🌾', 'Prietenul satului', 'ai lucrat în toate cele 6 meserii din Satul de lângă oraș', (id) => n("SELECT COUNT(*) AS n FROM oras_meserii WHERE student_id = ? AND meserie IN ('fermier', 'morar', 'cioban', 'olar', 'apicultor', 'fierar')", id), 6],
  ['oras-garaj', 'oras', '🚌', 'Garajul meu', 'ți-ai cumpărat un vehicul nou în garaj', (id) => n("SELECT COUNT(*) AS n FROM oras_garaj WHERE student_id = ? AND obiect LIKE 'vehicul:%'", id), 1],
  ['oras-impreuna', 'oras', '🤝', 'Orașul cu prietenii', 'ai condus prin Orașul sKOOLplay împreună cu un prieten', (id) => n('SELECT impreuna AS n FROM oras_stare WHERE student_id = ?', id), 1],
  ['oras-gasca', 'oras', '🚙', 'Gașca din oraș', 'ai condus prin oraș cu prietenii de 5 ori', (id) => n('SELECT impreuna AS n FROM oras_stare WHERE student_id = ?', id), 5],
  ['oras-10', 'oras', '🏙️', '10 meserii în oraș', 'ai lucrat în 10 meserii din Orașul sKOOLplay', (id) => n('SELECT COUNT(*) AS n FROM oras_meserii WHERE student_id = ?', id), 10],
  ['oras-casa', 'oras', '🏡', 'În vizită', 'ai răspuns bine la întrebarea unui personaj, în casa lui', (id) => n('SELECT COUNT(*) AS n FROM oras_case WHERE student_id = ? AND corecte > 0', id), 1],
  ['oras-case', 'oras', '🏘️', 'Prietenul personajelor', 'ai răspuns bine în toate cele 21 de case de pe Strada personajelor', (id) => n('SELECT COUNT(*) AS n FROM oras_case WHERE student_id = ? AND corecte > 0', id), 21],
  // ♟️ Școala de șah
  ['sah-prima', 'sah', '♟️', 'Primul pion', 'ai terminat prima lecție de șah', (id) => n('SELECT COUNT(*) AS n FROM sah_lectii WHERE student_id = ?', id), 1],
  ['sah-calul', 'sah', '🐴', 'Calul săritor', 'ai învățat cum sare calul', (id) => n("SELECT COUNT(*) AS n FROM sah_lectii WHERE student_id = ? AND lectie = 'calul'", id), 1],
  ['sah-sah', 'sah', '⚠️', 'Primul șah', 'ai dat primul șah, în lecția despre șah', (id) => n("SELECT COUNT(*) AS n FROM sah_lectii WHERE student_id = ? AND lectie = 'sahul'", id), 1],
  ['sah-mat', 'sah', '🏆', 'Primul mat', 'ai dat primul șah mat', (id) => n("SELECT COUNT(*) AS n FROM sah_lectii WHERE student_id = ? AND lectie = 'matul'", id), 1],
  ['sah-rocada', 'sah', '🏯', 'Rocada', 'ai făcut prima rocadă', (id) => n("SELECT COUNT(*) AS n FROM sah_lectii WHERE student_id = ? AND lectie = 'rocada'", id), 1],
  ['sah-razboi', 'sah', '🏁', 'Războiul pionilor', 'ai câștigat Războiul pionilor cu Kooli', (id) => n('SELECT razboi_castigate AS n FROM sah_stare WHERE student_id = ?', id), 1],
  ['sah-centura-galbena', 'sah', '🟡', 'Centura galbenă', 'ai luat centura galbenă la șah', (id) => n("SELECT COUNT(*) AS n FROM sah_centuri WHERE student_id = ? AND centura = 'galbena'", id), 1],
  ['sah-centura-verde', 'sah', '🟢', 'Centura verde', 'ai învățat toate regulile șahului', (id) => n("SELECT COUNT(*) AS n FROM sah_centuri WHERE student_id = ? AND centura = 'verde'", id), 1],
  ['sah-colectie', 'sah', '🎨', 'Tabla mea de șah', 'ți-ai cumpărat o tablă sau un set de piese', (id) => n('SELECT COUNT(*) AS n FROM sah_colectie WHERE student_id = ?', id), 1],
  ['sah-problema', 'sah', '🧩', 'Prima problemă', 'ai rezolvat prima problemă a zilei la șah', (id) => n('SELECT COUNT(*) AS n FROM sah_probleme WHERE student_id = ? AND stele > 0', id), 1],
  ['sah-serie-7', 'sah', '🔥', 'O săptămână de șah', 'ai rezolvat probleme de șah 7 zile la rând', (id) => n('SELECT COUNT(*) AS n FROM sah_serie_premii WHERE student_id = ? AND prag >= 7', id), 1],
  ['sah-pioni', 'sah', '♟️', 'L-am învins pe Poni', 'ai câștigat prima partidă cu Poni', (id) => n("SELECT COUNT(*) AS n FROM sah_partide WHERE student_id = ? AND cu = 'pioni' AND rezultat = 'castig'", id), 1],
  ['sah-campion', 'sah', '🦁', 'Mai tare ca un campion', 'l-ai învins pe Poni campionul', (id) => n("SELECT COUNT(*) AS n FROM sah_partide WHERE student_id = ? AND cu = 'pioni' AND nivel = 3 AND rezultat = 'castig'", id), 1],
  ['sah-familie', 'sah', '👨‍👩‍👧', 'Șah în familie', 'ai jucat o partidă de șah cu cineva din familie', (id) => n("SELECT COUNT(*) AS n FROM sah_partide WHERE student_id = ? AND cu = 'familie'", id), 1],
  ['sah-prieten', 'sah', '🤝', 'Șah cu un prieten', 'ai terminat o partidă de șah cu un prieten', (id) => n("SELECT COUNT(*) AS n FROM sah_prieteni WHERE (alb = ? OR negru = ?) AND stare = 'gata' AND cum != 'parasita'", id, id), 1],
  ['sah-centura-albastra', 'sah', '🔵', 'Centura albastră', 'ai învățat primele strategii la șah', (id) => n("SELECT COUNT(*) AS n FROM sah_centuri WHERE student_id = ? AND centura = 'albastra'", id), 1],
  ['sah-probleme-50', 'sah', '🧠', '50 de probleme', 'ai rezolvat 50 de probleme de șah', (id) => n('SELECT COUNT(*) AS n FROM sah_probleme WHERE student_id = ? AND stele > 0', id), 50],
  // 💦 Bătălia Culorilor
  ['culori-prima', 'culori', '💦', 'Prima stropeală', 'ai curățat primul val din parc', (id) => n('SELECT val_max AS n FROM culori_stare WHERE student_id = ?', id), 1],
  ['culori-val5', 'culori', '🌷', 'Parcul înflorește', 'ai curățat 5 valuri într-o rundă', (id) => n('SELECT val_max AS n FROM culori_stare WHERE student_id = ?', id), 5],
  ['culori-parc', 'culori', '🌈', 'Parcul curat', 'ai curățat tot parcul, toate cele 10 valuri', (id) => n('SELECT val_max AS n FROM culori_stare WHERE student_id = ?', id), 10],
  ['culori-100', 'culori', '🧽', 'Marele curățător', 'ai stropit 100 de ținte în parc', (id) => n('SELECT curatate AS n FROM culori_stare WHERE student_id = ?', id), 100],
  ['culori-cristal', 'culori', '🧪', 'Primul experiment', 'ai răspuns bine în Laboratorul lui Labo', (id) => n('SELECT raspunsuri_bune AS n FROM culori_stare WHERE student_id = ?', id), 1],
  ['culori-savant', 'culori', '🧪', 'Micul savant', 'ai dat 50 de răspunsuri bune în Laborator', (id) => n('SELECT raspunsuri_bune AS n FROM culori_stare WHERE student_id = ?', id), 50],
  ['culori-arma', 'culori', '🎈', 'Stropitoare nouă', 'ai deblocat o stropitoare nouă', (id) => n("SELECT COUNT(*) AS n FROM culori_obiecte WHERE student_id = ? AND obiect LIKE 'arma:%'", id), 1],
  ['culori-abilitate', 'culori', '🛼', 'Abilitate nouă', 'ai deblocat o abilitate', (id) => n("SELECT COUNT(*) AS n FROM culori_obiecte WHERE student_id = ? AND obiect LIKE 'abilitate:%'", id), 1],
  ['culori-lume', 'culori', '🏖️', 'Lume nouă', 'ai jucat în a doua lume a Bătăliei Culorilor', (id) => n("SELECT COUNT(*) AS n FROM culori_lumi WHERE student_id = ? AND lume != 'parc'", id), 1],
  ['culori-prieten', 'culori', '👑', 'Un șef prieten', 'ai spălat primul șef al unei lumi și v-ați împrietenit', (id) => n('SELECT COUNT(*) AS n FROM culori_lumi WHERE student_id = ? AND sef = 1', id), 1],
  ['culori-prieteni', 'culori', '🤝', 'Prietenul tuturor șefilor', 'te-ai împrietenit cu toți cei 4 șefi ai lumilor', (id) => n('SELECT COUNT(*) AS n FROM culori_lumi WHERE student_id = ? AND sef = 1', id), 4],
  ['culori-pictor', 'culori', '🎨', 'Pictor mai iute ca Kooli', 'ai colorat mai mult decât Kooli în arena Pictează', (id) => n('SELECT pict_castig AS n FROM culori_stare WHERE student_id = ?', id), 1],
  ['culori-costum', 'culori', '🦸', 'Costum nou', 'ți-ai luat primul costum în Bătălia Culorilor', (id) => n("SELECT COUNT(*) AS n FROM culori_obiecte WHERE student_id = ? AND obiect LIKE 'costum:%'", id), 1],
  ['culori-echipa', 'culori', '👫', 'Echipa curățeniei', 'ai jucat Bătălia Culorilor împreună cu prietenii', (id) => n('SELECT impreuna AS n FROM culori_stare WHERE student_id = ?', id), 1],
  ['culori-luna', 'culori', '🌙', 'Curat și pe Lună', 'ai curățat toate valurile din Baza de pe Lună', (id) => n("SELECT val_max AS n FROM culori_lumi WHERE student_id = ? AND lume = 'luna'", id), 10],
  // 🃏 Cărțile lui Kooli
  ['cartile-prima', 'cartile', '🃏', 'Prima partidă de cărți', 'ai jucat prima partidă cu Kooli', (id) => n('SELECT SUM(jucate) AS n FROM cartile_stare WHERE student_id = ?', id), 1],
  ['cartile-reguli', 'cartile', '📜', 'Știu regulile', 'ai învățat regulile tuturor celor 4 jocuri de cărți', (id) => n('SELECT COUNT(*) AS n FROM cartile_stare WHERE student_id = ? AND reguli = 1', id), 4],
  ['cartile-socoteli', 'cartile', '🧮', 'Socotitorul cărților', 'ai spus corect de 50 de ori cine câștigă la Războiul cu socoteli', (id) => n("SELECT bune AS n FROM cartile_stare WHERE student_id = ? AND joc = 'razboi'", id), 50],
  ['cartile-macao', 'cartile', '🎴', 'Macao!', 'ai câștigat o partidă de Macao', (id) => n("SELECT castigate AS n FROM cartile_stare WHERE student_id = ? AND joc = 'macao'", id), 1],
  ['cartile-septica', 'cartile', '7️⃣', 'Maestrul Șepticii', 'ai câștigat o partidă de Șeptică', (id) => n("SELECT castigate AS n FROM cartile_stare WHERE student_id = ? AND joc = 'septica'", id), 1],
  ['cartile-patru', 'cartile', '🌈', 'Ultima carte!', 'ai câștigat o partidă de Patru culori', (id) => n("SELECT castigate AS n FROM cartile_stare WHERE student_id = ? AND joc = 'patru'", id), 1],
  ['cartile-10', 'cartile', '🏆', '10 partide de cărți', 'ai terminat 10 partide de cărți', (id) => n('SELECT SUM(jucate) AS n FROM cartile_stare WHERE student_id = ?', id), 10],
  // 🎓 Școala jocurilor lui Kooli: 🁫 Domino
  ['domino-reguli', 'scoala-jocuri', '📜', 'Știu să joc domino', 'ai învățat cu Kooli cum se joacă domino', (id) => n("SELECT reguli AS n FROM jocuri_scoala_stare WHERE student_id = ? AND joc = 'domino'", id), 1],
  ['domino-prima', 'scoala-jocuri', '🎲', 'Prima partidă de domino', 'ai terminat prima partidă de domino', (id) => n("SELECT jucate + familie AS n FROM jocuri_scoala_stare WHERE student_id = ? AND joc = 'domino'", id), 1],
  ['domino-castig', 'scoala-jocuri', '🏆', 'Am câștigat la domino', 'ai câștigat o partidă de domino cu Kooli', (id) => n("SELECT castigate AS n FROM jocuri_scoala_stare WHERE student_id = ? AND joc = 'domino'", id), 1],
  ['domino-buline', 'scoala-jocuri', '🧮', 'Socotitorul bulinelor', 'ai numărat sau adunat corect bulinele de 20 de ori', (id) => n("SELECT bune AS n FROM jocuri_scoala_stare WHERE student_id = ? AND joc = 'domino'", id), 20],
  ['domino-familie', 'scoala-jocuri', '👨‍👩‍👧', 'Domino în familie', 'ai jucat domino cu familia', (id) => n("SELECT familie AS n FROM jocuri_scoala_stare WHERE student_id = ? AND joc = 'domino'", id), 1],
  ['domino-maestru', 'scoala-jocuri', '🥇', 'Maestru la domino', 'l-ai învins pe Kooli isteț la domino', (id) => n(`SELECT COUNT(*) AS n FROM jocuri_scoala_partide WHERE student_id = ? AND joc = 'domino' AND rezultat = 'castig' AND json_extract(opt, '$.nivel') = 'istet'`, id), 1],
  // 🎓 Școala jocurilor lui Kooli: 🔢 Sudoku
  ['sudoku-reguli', 'scoala-jocuri', '📜', 'Știu să joc Sudoku', 'ai învățat cu Kooli regula Sudoku-ului', (id) => n("SELECT reguli AS n FROM jocuri_scoala_stare WHERE student_id = ? AND joc = 'sudoku'", id), 1],
  ['sudoku-primul', 'scoala-jocuri', '🔢', 'Primul Sudoku', 'ai rezolvat primul tău Sudoku', (id) => n("SELECT castigate AS n FROM jocuri_scoala_stare WHERE student_id = ? AND joc = 'sudoku'", id), 1],
  ['sudoku-6', 'scoala-jocuri', '🐥', 'Sudoku de 6 pe 6', 'ai rezolvat un Sudoku mijlociu, de 6 × 6', (id) => n(`SELECT COUNT(*) AS n FROM jocuri_scoala_partide WHERE student_id = ? AND joc = 'sudoku' AND rezultat = 'castig' AND json_extract(opt, '$.nivel') = 'mijlociu'`, id), 1],
  ['sudoku-9', 'scoala-jocuri', '🦉', 'Sudoku cel mare', 'ai rezolvat un Sudoku mare, de 9 × 9', (id) => n(`SELECT COUNT(*) AS n FROM jocuri_scoala_partide WHERE student_id = ? AND joc = 'sudoku' AND rezultat = 'castig' AND json_extract(opt, '$.nivel') = 'mare'`, id), 1],
  ['sudoku-10', 'scoala-jocuri', '🧩', '10 Sudoku-uri rezolvate', 'ai rezolvat 10 Sudoku-uri', (id) => n("SELECT castigate AS n FROM jocuri_scoala_stare WHERE student_id = ? AND joc = 'sudoku'", id), 10],
  ['sudoku-maestru', 'scoala-jocuri', '🥇', 'Maestru la Sudoku', 'ai rezolvat un Sudoku de maestru', (id) => n(`SELECT COUNT(*) AS n FROM jocuri_scoala_partide WHERE student_id = ? AND joc = 'sudoku' AND rezultat = 'castig' AND json_extract(opt, '$.nivel') = 'maestru'`, id), 1],
  // 🎓 Școala jocurilor lui Kooli: 🧩 Integrame
  ['integrame-reguli', 'scoala-jocuri', '📜', 'Știu să fac integrame', 'ai învățat cu Kooli cum se rezolvă o integramă', (id) => n("SELECT reguli AS n FROM jocuri_scoala_stare WHERE student_id = ? AND joc = 'integrame'", id), 1],
  ['integrame-prima', 'scoala-jocuri', '🧩', 'Prima integramă', 'ai rezolvat prima ta integramă', (id) => n("SELECT castigate AS n FROM jocuri_scoala_stare WHERE student_id = ? AND joc = 'integrame'", id), 1],
  ['integrame-10', 'scoala-jocuri', '🔤', '10 integrame rezolvate', 'ai rezolvat 10 integrame', (id) => n("SELECT castigate AS n FROM jocuri_scoala_stare WHERE student_id = ? AND joc = 'integrame'", id), 10],
  ['integrame-materii', 'scoala-jocuri', '📚', 'Integrame la trei materii', 'ai rezolvat integrame la trei materii diferite', (id) => n(`SELECT COUNT(DISTINCT json_extract(opt, '$.materie')) AS n FROM jocuri_scoala_partide WHERE student_id = ? AND joc = 'integrame' AND rezultat = 'castig' AND json_extract(opt, '$.materie') != 'toate'`, id), 3],
  ['integrame-fara-greseli', 'scoala-jocuri', '✨', 'Fără nicio greșeală', 'ai rezolvat o integramă fără nicio literă greșită', (id) => n(`SELECT COUNT(*) AS n FROM jocuri_scoala_partide WHERE student_id = ? AND joc = 'integrame' AND rezultat = 'castig' AND corecte = intrebari AND intrebari > 0`, id), 1],
  ['integrame-maestru', 'scoala-jocuri', '🥇', 'Maestru la integrame', 'ai rezolvat nivelul 50 la o materie', (id) => n(`SELECT COUNT(*) AS n FROM jocuri_scoala_partide WHERE student_id = ? AND joc = 'integrame' AND rezultat = 'castig' AND json_extract(opt, '$.nivel') = 50`, id), 1],
  // 🎓 Școala jocurilor lui Kooli: 🏝️ Kooliland (câte un abțibild pentru fiecare mărime de insulă)
  ['kooliland-reguli', 'scoala-jocuri', '📜', 'Știu regulile din Kooliland', 'ai învățat cu Kooli regulile din Kooliland', (id) => n("SELECT reguli AS n FROM jocuri_scoala_stare WHERE student_id = ? AND joc = 'kooliland'", id), 1],
  ...[['k4', '🐚', 'Insula mică', '4 × 4'], ['k5', '🌴', 'Insula cu palmieri', '5 × 5'], ['k6', '🗼', 'Insula cu far', '6 × 6'], ['k7', '🌋', 'Insula cu vulcan', '7 × 7'], ['k8', '🏝️', 'Insula cea mare', '8 × 8']].map(([nivel, ic, nume, marime]) => [
    `kooliland-${nivel}`, 'scoala-jocuri', ic, `Kooliland: ${nume}`, `ai rezolvat o insulă de ${marime} în Kooliland`,
    (id) => n(`SELECT COUNT(*) AS n FROM jocuri_scoala_partide WHERE student_id = ? AND joc = 'kooliland' AND rezultat = 'castig' AND json_extract(opt, '$.nivel') = ?`, id, nivel), 1]),
  ['kooliland-greu', 'scoala-jocuri', '🌳', 'Detectivul din Kooliland', 'ai rezolvat o insulă grea în Kooliland', (id) => n(`SELECT COUNT(*) AS n FROM jocuri_scoala_partide WHERE student_id = ? AND joc = 'kooliland' AND rezultat = 'castig' AND json_extract(opt, '$.greutate') = 'greu'`, id), 1],
  ['kooliland-10', 'scoala-jocuri', '🧩', '10 insule rezolvate', 'ai rezolvat 10 insule în Kooliland', (id) => n("SELECT castigate AS n FROM jocuri_scoala_stare WHERE student_id = ? AND joc = 'kooliland'", id), 10],
  // 🎓 Școala jocurilor: jocurile de masă în doi (câte 5 abțibilduri: lecțiile, prima partidă, prima victorie, în familie, maestrul)
  ...[['moara', '⚪', 'Moara', 'la moară'], ['mancala', '🌰', 'Mancala', 'la mancala'], ['patratele', '✏️', 'Pătrățelele', 'la pătrățele'], ['dame', '🔴', 'Damele', 'la dame'], ['cinci', '⚫', 'Cinci la rând', 'la Cinci la rând'], ['perechi', '🃏', 'Perechi', 'la Perechi']].flatMap(([joc, ic, nume, la]) => [
    [`${joc}-reguli`, 'scoala-jocuri', '📜', `Știu să joc: ${nume}`, `ai învățat cu Kooli regulile ${la}`, (id) => n('SELECT reguli AS n FROM jocuri_scoala_stare WHERE student_id = ? AND joc = ?', id, joc), 1],
    [`${joc}-prima`, 'scoala-jocuri', ic, `Prima partidă ${la}`, `ai terminat prima partidă ${la}`, (id) => n('SELECT jucate + familie AS n FROM jocuri_scoala_stare WHERE student_id = ? AND joc = ?', id, joc), 1],
    [`${joc}-castig`, 'scoala-jocuri', '🏆', `Am câștigat ${la}`, `ai câștigat o partidă ${la} cu Kooli`, (id) => n('SELECT castigate AS n FROM jocuri_scoala_stare WHERE student_id = ? AND joc = ?', id, joc), 1],
    [`${joc}-familie`, 'scoala-jocuri', '👨‍👩‍👧', `${nume} în familie`, `ai jucat ${la} cu familia`, (id) => n('SELECT familie AS n FROM jocuri_scoala_stare WHERE student_id = ? AND joc = ?', id, joc), 1],
    [`${joc}-maestru`, 'scoala-jocuri', '🥇', `Maestru ${la}`, `l-ai învins pe Kooli isteț ${la}`, (id) => n(`SELECT COUNT(*) AS n FROM jocuri_scoala_partide WHERE student_id = ? AND joc = ? AND rezultat = 'castig' AND json_extract(opt, '$.nivel') = 'istet'`, id, joc), 1],
  ]),
  // 🤔 Ghicitori (acasă, 6–10 ani)
  ['ghicitori-prima', 'ghicitori', '🤔', 'Prima ghicitoare', 'ai dezlegat prima ta ghicitoare', (id) => require('./ghicitori').numara(id, 'rezolvate'), 1],
  ['ghicitori-10', 'ghicitori', '💡', '10 ghicitori dezlegate', 'ai dezlegat 10 ghicitori', (id) => require('./ghicitori').numara(id, 'rezolvate'), 10],
  ['ghicitori-50', 'ghicitori', '🧠', 'Dezlegătorul de ghicitori', 'ai dezlegat 50 de ghicitori', (id) => require('./ghicitori').numara(id, 'rezolvate'), 50],
  ['ghicitori-prima-data', 'ghicitori', '✨', 'Din prima', 'ai dezlegat 20 de ghicitori din prima, fără indiciu', (id) => require('./ghicitori').numara(id, 'fara-indiciu'), 20],
  ['ghicitori-niveluri', 'ghicitori', '📚', 'Ghicitori la trei niveluri', 'ai dezlegat ghicitori la trei niveluri diferite', (id) => require('./ghicitori').numara(id, 'niveluri'), 3],
  ['ghicitori-nivel', 'ghicitori', '🏆', 'Un nivel întreg', 'ai dezlegat toate ghicitorile unui nivel', (id) => require('./ghicitori').numara(id, 'nivel-intreg'), 1],
  // 🌱 Grădina mea
  ['gradina-prima', 'gradina', '🌱', 'Prima recoltă', 'ai cules prima plantă din grădina ta', (id) => n('SELECT recolte AS n FROM gradina_stare WHERE student_id = ?', id), 1],
  ['gradina-10', 'gradina', '🧺', 'Coșul plin', 'ai cules 10 plante din grădină', (id) => n('SELECT recolte AS n FROM gradina_stare WHERE student_id = ?', id), 10],
  ['gradina-apa', 'gradina', '💧', 'Stropitoarea isteață', 'ai udat grădina cu 100 de răspunsuri bune', (id) => n('SELECT picaturi AS n FROM gradina_stare WHERE student_id = ?', id), 100],
  ['gradina-parti', 'gradina', '🔎', 'Știu părțile plantei', 'ai spus corect de 10 ori ce parte a plantei folosim', (id) => n('SELECT parti AS n FROM gradina_stare WHERE student_id = ?', id), 10],
  ['gradina-ierbar', 'gradina', '📗', 'Ierbarul meu', 'ai cules 12 plante diferite', (id) => n('SELECT COUNT(*) AS n FROM gradina_ierbar WHERE student_id = ?', id), 12],
  ...['iarna', 'primavara', 'vara', 'toamna'].map((a) => {
    const A = require('../public/js/gradina-date.mjs').ANOTIMPURI[a];
    return [`gradina-${a}`, 'gradina', A.ic, `Grădinarul de ${a === 'iarna' ? 'iarnă' : a === 'primavara' ? 'primăvară' : a === 'vara' ? 'vară' : 'toamnă'}`, `ai cules planta lunii în toate cele 3 luni ale anotimpului: ${A.nume.toLowerCase()}`,
      (id) => n(`SELECT COUNT(*) AS n FROM gradina_lunar WHERE student_id = ? AND luna IN (${A.luni.join(',')})`, id), 3];
  }),
  ['gradina-an', 'gradina', '📅', 'Grădinarul anului', 'ai cules planta lunii în toate cele 12 luni', (id) => n('SELECT COUNT(*) AS n FROM gradina_lunar WHERE student_id = ?', id), 12],
  // 🏅 Ești arbitru!
  ['sporturi-prim', 'sporturi', '🏅', 'Primul meci arbitrat', 'ai arbitrat primul meci cu Iepu', (id) => n('SELECT SUM(meciuri) AS n FROM sporturi_stare WHERE student_id = ?', id), 1],
  ['sporturi-aur', 'sporturi', '🥇', 'Fluierul de aur', 'ai luat toate deciziile bune într-un meci', (id) => n('SELECT SUM(aur) AS n FROM sporturi_stare WHERE student_id = ?', id), 1],
  ['sporturi-reguli', 'sporturi', '📋', 'Știu regulile', 'ai învățat regulile tuturor sporturilor', (id) => n('SELECT SUM(reguli) AS n FROM sporturi_stare WHERE student_id = ?', id), require('./sporturi-date').SPORTURI.length],
  ['sporturi-50', 'sporturi', '🟨', 'Arbitru priceput', 'ai luat 50 de decizii bune ca arbitru', (id) => n('SELECT SUM(bune) AS n FROM sporturi_stare WHERE student_id = ?', id), 50],
  ['sporturi-oina', 'sporturi', '🏏', 'Știu oina', 'ai arbitrat un meci de oină, sportul tradițional românesc', (id) => n("SELECT meciuri AS n FROM sporturi_stare WHERE student_id = ? AND sport = 'oina'", id), 1],
  ['sporturi-toate', 'sporturi', '🏆', 'Arbitrul tuturor sporturilor', 'ai luat Fluierul de aur la toate sporturile', (id) => n('SELECT SUM(aur) AS n FROM sporturi_stare WHERE student_id = ?', id), require('./sporturi-date').SPORTURI.length],
  // 💡 „Știai că?”: abțibildurile sclipitoare (faptul zilei, la 7 zile; lecțiile curiozităților)
  ['stiai-7', 'stiai', '💡', 'O săptămână de curiozități', 'ai aflat 7 „Știai că?” ale zilei', (id) => n('SELECT COUNT(*) AS n FROM stiai_zi WHERE student_id = ?', id), 7],
  ['stiai-14', 'stiai', '🔭', 'Două săptămâni de curiozități', 'ai aflat 14 „Știai că?” ale zilei', (id) => n('SELECT COUNT(*) AS n FROM stiai_zi WHERE student_id = ?', id), 14],
  ['stiai-30', 'stiai', '🌟', 'O lună de curiozități', 'ai aflat 30 de „Știai că?” ale zilei', (id) => n('SELECT COUNT(*) AS n FROM stiai_zi WHERE student_id = ?', id), 30],
  ['stiai-60', 'stiai', '🏆', 'Campionul curioșilor', 'ai aflat 60 de „Știai că?” ale zilei', (id) => n('SELECT COUNT(*) AS n FROM stiai_zi WHERE student_id = ?', id), 60],
  ['stiai-lectii-4', 'stiai', '🔦', 'Prima unitate de curiozități', 'ai terminat 4 lecții „Știai că?”', (id) => n("SELECT COUNT(*) AS n FROM drum WHERE student_id = ? AND facuta = 1 AND lesson LIKE '%-stiai-%'", id), 4],
  ['stiai-lectii-12', 'stiai', '🚀', 'Explorator curios', 'ai terminat 12 lecții „Știai că?”', (id) => n("SELECT COUNT(*) AS n FROM drum WHERE student_id = ? AND facuta = 1 AND lesson LIKE '%-stiai-%'", id), 12],
  ['stiai-lectii-20', 'stiai', '🧠', 'Enciclopedie vie', 'ai terminat 20 de lecții „Știai că?”', (id) => n("SELECT COUNT(*) AS n FROM drum WHERE student_id = ? AND facuta = 1 AND lesson LIKE '%-stiai-%'", id), 20],
  // 🏛️ Muzeul meu
  ['muzeu-1', 'muzeu', '🦴', 'Primul exponat', 'ai pus primul exponat în vitrina muzeului tău', (id) => n('SELECT COUNT(*) AS n FROM muzeu_exponate WHERE student_id = ?', id), 1],
  ['muzeu-10', 'muzeu', '🦕', '10 exponate', 'ai 10 exponate în muzeul tău', (id) => n('SELECT COUNT(*) AS n FROM muzeu_exponate WHERE student_id = ?', id), 10],
  ['muzeu-duel-1', 'muzeu', '🃏', 'Primul duel', 'ai câștigat primul joc „Duelul uriașilor”', (id) => n('SELECT castigate AS n FROM muzeu_duel WHERE student_id = ?', id), 1],
  ['muzeu-duel-10', 'muzeu', '🏆', 'Campion la cărți', 'ai câștigat 10 jocuri „Duelul uriașilor”', (id) => n('SELECT castigate AS n FROM muzeu_duel WHERE student_id = ?', id), 10],
  ['muzeu-dino', 'muzeu', '🦖', 'Paleontolog', 'ai vizitat toți dinozaurii din muzeu', (id) => n("SELECT COUNT(*) AS n FROM muzeu_exponate WHERE student_id = ? AND sala = 'dinozauri'", id), require('./muzeu').exponate('dinozauri').length],
  ['muzeu-50', 'muzeu', '🏛️', '50 de exponate', 'ai 50 de exponate în muzeul tău', (id) => n('SELECT COUNT(*) AS n FROM muzeu_exponate WHERE student_id = ?', id), 50],
  // câte un abțibild pentru fiecare sală deschisă, când toate exponatele ei sunt în vitrină
  ...[['animale', '🐾', 'Zoolog'], ['plante', '🌻', 'Botanist'], ['arheologie', '⛏️', 'Arheolog'], ['spatiu', '🪐', 'Astronom'], ['roci', '💎', 'Geolog'], ['satul', '🏡', 'Păstrător de tradiții'], ['inventii', '⚙️', 'Inventator']]
    .filter(([sala]) => require('./muzeu').exponate(sala))
    .map(([sala, icon, nume]) => [`muzeu-${sala}`, 'muzeu', icon, nume, `ai pus în vitrină toate exponatele din sala „${require('./muzeu').SALI.find((x) => x.id === sala).nume}”`, (id) => n('SELECT COUNT(*) AS n FROM muzeu_exponate WHERE student_id = ? AND sala = ?', id, sala), require('./muzeu').exponate(sala).length]),
  ['recap-20', 'recapitulare', '🧠', '20 de recapitulări', 'ai făcut 20 de recapitulări', (id) => n('SELECT COUNT(*) AS n FROM recap_familie_zi WHERE student_id = ?', id), 20],
  ...require('./cercetas').ABTIBILDURI, // 🏕️ Cercetaș: insignele temelor, prima, zece și weekendul (server/cercetas.js)
].map(([cheie, grup, icon, nume, descriere, cate, prag]) => ({ cheie, grup, icon, nume, descriere, cate, prag }));
const JOC = new Map(JOCURI.map((x) => [x.cheie, x]));
const out = (x) => ({ cheie: x.cheie, icon: x.icon, name: x.nume, descriere: x.descriere, prag: x.prag });

/** Dă abțibildul de joc `cheie` (o singură dată). Întoarce abțibildul dacă e nou, altfel null. */
function abtibildJoc(studentId, cheie) {
  const x = JOC.get(cheie);
  if (!x) return null;
  return run('INSERT OR IGNORE INTO abtibilduri_joc (student_id, cheie) VALUES (?, ?)', studentId, cheie).changes ? out(x) : null;
}
/** Verifică pragurile (ale unor grupuri de jocuri sau toate) și dă abțibildurile atinse acum. Întoarce cele noi. */
function verificaJocuri(studentId, grupuri = null) {
  const are = new Set(all('SELECT cheie FROM abtibilduri_joc WHERE student_id = ?', studentId).map((r) => r.cheie));
  const noi = [];
  for (const x of JOCURI) {
    if ((grupuri && !grupuri.includes(x.grup)) || are.has(x.cheie)) continue;
    if (x.cate(studentId) >= x.prag) {
      const a = abtibildJoc(studentId, x.cheie);
      if (a) noi.push(a);
    }
  }
  return noi;
}
/** Grupurile de jocuri ale unei rute (`/meserii/…`, `/lume/…`), ca abțibildurile să se verifice după fiecare acțiune. */
const RUTE = {
  meserii: ['meserii'], traseu: ['traseu'], 'trasee-mele': ['traseu', 'trasee-mele'], lume: ['lume'], animale: ['animale'],
  magazin: ['magazin'], desene: ['desene'], duel: ['duel'], 'duel-live': ['duel'], recapitulare: ['recapitulare'],
  'stiai-azi': ['stiai'], lectie: ['stiai'], muzeu: ['muzeu'], oras: ['oras'], sah: ['sah'], culori: ['culori'], cartile: ['cartile'], 'scoala-jocuri': ['scoala-jocuri'], ghicitori: ['ghicitori'], gradina: ['gradina'], sporturi: ['sporturi'],
  cercetas: ['cercetas'],
};
const grupRuta = (cale) => RUTE[String(cale || '').split('/').filter(Boolean)[0]] || null;

/** Pagina „🎮 Jocuri”: toate abțibildurile de joc, cu cele câștigate (și cât mai e până la prag). */
function paginaJocuri(studentId) {
  verificaJocuri(studentId); // pragurile atinse înainte de album apar fără „cadou” cu animație
  const are = new Map(all('SELECT cheie, at FROM abtibilduri_joc WHERE student_id = ?', studentId).map((r) => [r.cheie, r.at]));
  const abtibilduri = JOCURI.map((x) => ({ ...out(x), are: are.has(x.cheie), acum: are.has(x.cheie) ? x.prag : Math.min(x.prag, x.cate(studentId)) }));
  return { total: abtibilduri.length, castigate: abtibilduri.filter((x) => x.are).length, abtibilduri };
}

module.exports = { FARA_ALBUM, reusitaAnimata, animataReusita, NUME_CLASE, CULORI, JOCURI, iconLectie, albumClasa, albumeLectii, pentruLectie, abtibildJoc, verificaJocuri, grupRuta, paginaJocuri };
