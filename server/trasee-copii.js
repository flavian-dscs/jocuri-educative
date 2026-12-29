'use strict';
// „Traseul meu”: copilul își construiește traseul cu obstacole din piese (platformă, treaptă, punte îngustă,
// trambulină, platformă mobilă, cuburi care dispar, bară rotitoare, 🚩 cu întrebare), îl încearcă și, după ce
// l-a terminat o dată (deci se poate trece), îl publică pentru prietenii lui. Prietenii îl joacă, cu întrebări
// pe măsura clasei LOR la fiecare 🚩, își văd recordul (fără clasament: doar cine a terminat) și îi dau steluțe. Autorul primește bănuți când
// prietenii îi termină traseul.
// Siguranță: numele traseului se alege din liste (nu se scrie liber); traseele se văd doar la prietenii
// aprobați de părinți.
const { one, all, run } = require('./db');
const { HttpError } = require('./auth');
const F = require('./familie');
const C = () => require('./comunitate');

const PIESE = [
  { id: 'salt', icon: '🟦', nume: 'Platformă' },
  { id: 'sus', icon: '⬆️', nume: 'Treaptă în sus' },
  { id: 'jos', icon: '⬇️', nume: 'Treaptă în jos' },
  { id: 'stanga', icon: '↖️', nume: 'La stânga' },
  { id: 'dreapta', icon: '↗️', nume: 'La dreapta' },
  { id: 'ingust', icon: '🌉', nume: 'Punte îngustă' },
  { id: 'trambulina', icon: '🤸', nume: 'Trambulină' },
  { id: 'mobil', icon: '↔️', nume: 'Platformă mobilă' },
  { id: 'dispare', icon: '👻', nume: 'Cuburi care dispar' },
  { id: 'bara', icon: '🌀', nume: 'Bară rotitoare' },
  { id: 'punct', icon: '🚩', nume: 'Steag cu întrebare' },
];
const ID_PIESE = new Set(PIESE.map((p) => p.id));
const NUME_A = ['🌋 Vulcanul', '🌉 Podul', '🗼 Turnul', '🏝️ Insula', '🛤️ Drumul', '🏰 Castelul', '🌀 Labirintul', '⛰️ Muntele', '🌈 Curcubeul', '🚀 Racheta', '🐉 Dragonul', '🍭 Bomboana'];
const NUME_B = ['de foc', 'fermecat', 'curajoșilor', 'săritorilor', 'cu surprize', 'fulgerului', 'de lavă', 'norilor', 'campionilor', 'stelelor', 'nebun', 'misterios'];
const LIMITE = { trasee: 10, piese_min: 3, piese_max: 30, steaguri_max: 8 };
const BANI = { prima_sosire: 2, sosiri_pe_zi: 3, autor: 1, autor_pe_zi: 10 };
const MIN_MS_PE_PIESA = 600; // mai repede de atât nu se poate (anti-trișat)

const numeTraseu = (t) => `${NUME_A[t.nume_a] || NUME_A[0]} ${NUME_B[t.nume_b] || NUME_B[0]}`;
const pieseDin = (t) => JSON.parse(t.piese);
const puncteDin = (piese) => piese.filter((p) => p === 'punct').length + 1; // + sosirea (🏆), cu întrebare

function curataPiese(piese) {
  if (!Array.isArray(piese)) throw new HttpError(400, 'Traseul nu are piese.');
  const p = piese.map(String).filter((x) => ID_PIESE.has(x));
  if (p.length < LIMITE.piese_min) throw new HttpError(400, `Pune cel puțin ${LIMITE.piese_min} piese pe traseu.`);
  if (p.length > LIMITE.piese_max) throw new HttpError(400, `Un traseu are cel mult ${LIMITE.piese_max} de piese.`);
  if (p.filter((x) => x === 'punct').length > LIMITE.steaguri_max) throw new HttpError(400, `Cel mult ${LIMITE.steaguri_max} steaguri 🚩 pe un traseu.`);
  return p;
}
const indice = (x, lista) => (Number.isInteger(Number(x)) && Number(x) >= 0 && Number(x) < lista.length ? Number(x) : 0);

function alMeu(s, id) {
  const t = one('SELECT * FROM trasee_copii WHERE id = ? AND student_id = ?', Number(id), s.id);
  if (!t) throw new HttpError(404, 'Traseul nu există.');
  return t;
}
/** Un traseu pe care copilul îl poate juca: al lui, sau publicat de un prieten. */
function deJucat(s, id) {
  const t = one('SELECT * FROM trasee_copii WHERE id = ?', Number(id));
  if (!t || (t.student_id !== s.id && !(t.publicat && C().suntPrieteni(s.id, t.student_id)))) throw new HttpError(404, 'Traseul nu există sau nu mai e publicat.');
  return t;
}

const recordul = (traseuId, studentId) => one('SELECT MIN(timp_ms) AS t FROM trasee_copii_ture WHERE traseu_id = ? AND student_id = ? AND timp_ms IS NOT NULL', traseuId, studentId)?.t ?? null;
/** 👋 Cine dintre prieteni (și autorul) a terminat traseul: doar numele, alfabetic, fără timpi și fără locuri. */
function prieteniGata(s, t) {
  const ids = [...new Set([t.student_id, ...C().prieteniDe(s.id).map((p) => p.id)])].filter((id) => id !== s.id);
  if (!ids.length) return [];
  return all(
    `SELECT DISTINCT student_id FROM trasee_copii_ture WHERE traseu_id = ? AND timp_ms IS NOT NULL AND student_id IN (${ids.map(() => '?').join(',')})`,
    t.id, ...ids,
  ).map((r) => C().public_(one('SELECT * FROM students WHERE id = ?', r.student_id)))
    .sort((x, y) => String(x.first_name).localeCompare(String(y.first_name), 'ro'));
}
function steleTraseu(t) {
  const r = one('SELECT COUNT(*) AS n, AVG(stele) AS m FROM trasee_copii_stele WHERE traseu_id = ?', t.id);
  return { voturi: r.n, medie: r.n ? Math.round(r.m * 10) / 10 : null };
}
function descriere(s, t) {
  const piese = pieseDin(t);
  return {
    id: t.id, nume: numeTraseu(t), nume_a: t.nume_a, nume_b: t.nume_b, piese, puncte: puncteDin(piese),
    verificat: !!t.verificat, publicat: !!t.publicat, al_meu: t.student_id === s.id,
    autor: t.student_id === s.id ? null : C().public_(one('SELECT * FROM students WHERE id = ?', t.student_id)),
    record: recordul(t.id, s.id),
    jucatori: one('SELECT COUNT(DISTINCT student_id) AS n FROM trasee_copii_ture WHERE traseu_id = ? AND timp_ms IS NOT NULL AND student_id != ?', t.id, t.student_id).n,
    stele: steleTraseu(t),
    steaua_mea: one('SELECT stele FROM trasee_copii_stele WHERE traseu_id = ? AND student_id = ?', t.id, s.id)?.stele || 0,
  };
}

/** Ecranul „Traseul meu”: traseele mele, cele publicate de prieteni și piesele editorului. */
function pentruCopil(s) {
  const prieteni = C().prieteniDe(s.id).map((p) => p.id);
  const aleLor = prieteni.length
    ? all(`SELECT * FROM trasee_copii WHERE publicat = 1 AND student_id IN (${prieteni.map(() => '?').join(',')}) ORDER BY updated_at DESC LIMIT 40`, ...prieteni)
    : [];
  return {
    mele: all('SELECT * FROM trasee_copii WHERE student_id = ? ORDER BY updated_at DESC', s.id).map((t) => descriere(s, t)),
    prieteni: aleLor.map((t) => descriere(s, t)),
    piese: PIESE,
    nume: { a: NUME_A, b: NUME_B },
    limite: LIMITE,
    bani: BANI,
    eu: { first_name: s.first_name, gender: s.gender, level: require('./domain').withProgress(s).level, tinuta: require('./garderoba').tinutaDe(s), animal: require('./animale').companion(s) },
    ramas: F.ramas(s.id),
  };
}

/** Salvează un traseu (nou, dacă id lipsește). Orice schimbare îl scoate de la prieteni până îl termină din nou. */
function salveaza(s, id, body = {}) {
  const piese = curataPiese(body.piese);
  const a = indice(body.nume_a, NUME_A);
  const b = indice(body.nume_b, NUME_B);
  if (id == null) {
    if (one('SELECT COUNT(*) AS n FROM trasee_copii WHERE student_id = ?', s.id).n >= LIMITE.trasee) throw new HttpError(409, `Poți avea cel mult ${LIMITE.trasee} trasee. Șterge unul ca să faci altul.`);
    const nou = Number(run('INSERT INTO trasee_copii (student_id, nume_a, nume_b, piese) VALUES (?, ?, ?, ?)', s.id, a, b, JSON.stringify(piese)).lastInsertRowid);
    return descriere(s, one('SELECT * FROM trasee_copii WHERE id = ?', nou));
  }
  const t = alMeu(s, id);
  const schimbat = JSON.stringify(piese) !== t.piese;
  if (schimbat) run("UPDATE trasee_copii SET piese = ?, versiune = versiune + 1, verificat = 0, publicat = 0, updated_at = datetime('now') WHERE id = ?", JSON.stringify(piese), t.id);
  run("UPDATE trasee_copii SET nume_a = ?, nume_b = ?, updated_at = datetime('now') WHERE id = ?", a, b, t.id);
  return descriere(s, one('SELECT * FROM trasee_copii WHERE id = ?', t.id));
}
function sterge(s, id) {
  run('DELETE FROM trasee_copii WHERE id = ?', alMeu(s, id).id);
  return { ok: true };
}
function publica(s, id, da = true) {
  const t = alMeu(s, id);
  if (da && !t.verificat) throw new HttpError(409, 'Termină-ți traseul o dată, ca să știm că se poate trece. Apoi îl poți publica!');
  run("UPDATE trasee_copii SET publicat = ?, updated_at = datetime('now') WHERE id = ?", da ? 1 : 0, t.id);
  return descriere(s, one('SELECT * FROM trasee_copii WHERE id = ?', t.id));
}

// ---------------------------------------------------------------- jocul pe traseu (ca la traseul săptămânii)
function start(s, id) {
  const t = deJucat(s, id);
  if (F.ramas(s.id) === 0) throw new HttpError(429, 'Timpul de azi s-a terminat.');
  run('DELETE FROM trasee_copii_ture WHERE student_id = ? AND timp_ms IS NULL', s.id);
  const tura = Number(run('INSERT INTO trasee_copii_ture (traseu_id, student_id, versiune, start_at) VALUES (?, ?, ?, ?)', t.id, s.id, t.versiune, Date.now()).lastInsertRowid);
  const piese = pieseDin(t);
  return { tura, traseu: t.id, nume: numeTraseu(t), piese, puncte: puncteDin(piese), al_meu: t.student_id === s.id };
}
function tura(s, id) {
  const t = one('SELECT * FROM trasee_copii_ture WHERE id = ? AND student_id = ?', Number(id), s.id);
  if (!t) throw new HttpError(404, 'Tura nu există. Începe din nou.');
  if (t.timp_ms != null) throw new HttpError(409, 'Tura s-a terminat deja.');
  return t;
}
const asteapta = new Map(); // tura → întrebarea
const coada = new Map();
function intrebare(s, id) {
  const t = tura(s, id);
  const LJ = require('./lectie-joc');
  let x = LJ.urmatoarea(s, 'trasee'); // după o lecție: întrebările lecției
  if (!x) {
    let q = coada.get(s.id) || [];
    if (!q.length) q = require('./concurs').setIntrebari(F.gradeOf(s), 8, (Date.now() ^ (s.id * 104729)) >>> 0);
    x = q.shift();
    coada.set(s.id, q);
  }
  if (!x) throw new HttpError(503, 'Nu am găsit întrebări acum. Încearcă din nou.');
  asteapta.set(t.id, x);
  return { prompt: x.prompt, rostit: x.rostit || undefined, visual: x.visual, choices: x.choices, materie: x.materie, sunet: x.sunet || undefined, lectie: x.lectie ? LJ.focus(s) : undefined, punct: t.puncte + 1 };
}
function raspunde(s, id, ales) {
  const t = tura(s, id);
  const q = asteapta.get(t.id);
  if (!q) throw new HttpError(409, 'Cere mai întâi o întrebare.');
  asteapta.delete(t.id);
  const corect = Number(ales) === q.corect;
  if (corect) run('UPDATE trasee_copii_ture SET puncte = puncte + 1 WHERE id = ?', t.id);
  // întrebările lecției: comoara lecției (bănuți)
  const comoara = corect && q.lectie ? require('./lectie-joc').rasplata(s, 1) : undefined;
  return { corect, corectIndex: q.corect, puncte: t.puncte + (corect ? 1 : 0), comoara };
}
function gata(s, id) {
  const t = tura(s, id);
  const tr = one('SELECT * FROM trasee_copii WHERE id = ?', t.traseu_id);
  if (!tr) throw new HttpError(404, 'Traseul nu mai există.');
  const piese = pieseDin(tr);
  if (t.puncte < puncteDin(piese)) throw new HttpError(409, 'Mai ai steaguri de trecut. 🚩');
  const timp = Date.now() - t.start_at;
  if (timp < MIN_MS_PE_PIESA * piese.length) throw new HttpError(409, 'Prea repede! Mai încearcă o dată.');
  const recordVechi = recordul(tr.id, s.id);
  const autor = tr.student_id === s.id;
  const zi = F.ziRo();
  let bani = 0;
  let verificatAcum = false;
  if (autor) {
    // autorul l-a terminat: se poate trece, deci îl poate publica (dacă nu l-a schimbat între timp)
    if (t.versiune === tr.versiune && !tr.verificat) {
      run('UPDATE trasee_copii SET verificat = 1 WHERE id = ?', tr.id);
      verificatAcum = true;
    }
  } else if (recordVechi == null) {
    // prima sosire pe traseul unui prieten: bănuți pentru jucător (de câteva ori pe zi) și pentru autor
    const azi = one('SELECT COUNT(*) AS n FROM trasee_copii_ture WHERE student_id = ? AND zi = ? AND bani > 0', s.id, zi).n;
    if (azi < BANI.sosiri_pe_zi) bani = BANI.prima_sosire;
    const autorAzi = one(
      `SELECT COUNT(*) AS n FROM trasee_copii_ture u JOIN trasee_copii c ON c.id = u.traseu_id
       WHERE c.student_id = ? AND u.student_id != c.student_id AND u.zi = ? AND u.timp_ms IS NOT NULL
         AND u.id = (SELECT MIN(id) FROM trasee_copii_ture WHERE traseu_id = u.traseu_id AND student_id = u.student_id AND timp_ms IS NOT NULL)`,
      tr.student_id, zi,
    ).n;
    if (autorAzi < BANI.autor_pe_zi) run('UPDATE students SET coins = coins + ? WHERE id = ?', BANI.autor, tr.student_id);
  }
  run('UPDATE trasee_copii_ture SET timp_ms = ?, zi = ?, bani = ? WHERE id = ?', timp, zi, bani, t.id);
  if (bani) run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
  return {
    timp_ms: timp,
    record: recordVechi == null ? timp : Math.min(recordVechi, timp),
    record_nou: recordVechi == null || timp < recordVechi,
    bani,
    autor,
    verificat: verificatAcum || !!one('SELECT verificat FROM trasee_copii WHERE id = ?', tr.id).verificat,
    verificat_acum: verificatAcum,
    prieteni_gata: prieteniGata(s, tr),
  };
}
/** Steluțe (1–3) pentru traseul unui prieten, după ce l-a terminat. */
function stele(s, id, n) {
  const t = deJucat(s, id);
  if (t.student_id === s.id) throw new HttpError(400, 'Steluțele le dau prietenii. 🙂');
  const k = Number(n);
  if (![1, 2, 3].includes(k)) throw new HttpError(400, 'Alege între 1 și 3 steluțe.');
  if (recordul(t.id, s.id) == null) throw new HttpError(409, 'Termină traseul ca să-i dai steluțe.');
  run('INSERT INTO trasee_copii_stele (traseu_id, student_id, stele) VALUES (?, ?, ?) ON CONFLICT (traseu_id, student_id) DO UPDATE SET stele = excluded.stele', t.id, s.id, k);
  return { ...steleTraseu(t), steaua_mea: k };
}

module.exports = { PIESE, NUME_A, NUME_B, LIMITE, BANI, MIN_MS_PE_PIESA, pentruCopil, salveaza, sterge, publica, start, intrebare, raspunde, gata, stele, _asteapta: asteapta };
