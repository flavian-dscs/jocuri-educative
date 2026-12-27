'use strict';
// Promisiunea și raportul săptămânal (aplicația familiei).
// Promisiunea: părintele pune un obiectiv („300 de steluțe → bicicleta”), iar copilul vede cât mai are.
// Steluțele vin din lecțiile drumului (1–3), din fișe și din lecțiile animate; se țin într-un registru (stele_copil),
// iar o promisiune numără doar steluțele de după ce a fost pusă (de_la).
const { one, all, run } = require('./db');
const F = require('./familie');
const LA = require('./lectii-animate');
const { catalog } = require('./catalog');

const EMOJI = ['🎁', '🚲', '🛴', '🎮', '🧸', '🍦', '🍕', '🎡', '⚽', '🎨', '📚', '🎬', '🏊', '🐶', '🎂', '🏕️', '🎢', '🧩'];
const TINTA = { min: 10, max: 2000 };
const SURSE = ['lectie', 'fisa', 'animata', 'complet', 'integral']; // complet / integral: steluțele în plus pentru varianta Aprofundată / Completă (clasa a IV-a) a unei lecții animate

/** „o steluță”, „15 steluțe”, „300 de steluțe” (cu „de” de la 20 în sus). */
function steluteText(n) {
  if (n === 1) return 'o steluță';
  const r = n % 100;
  return `${n}${n >= 20 && (r === 0 || r >= 20) ? ' de' : ''} steluțe`;
}

const activa = (studentId) => one('SELECT * FROM promisiuni WHERE student_id = ? AND primita_la IS NULL AND anulata_la IS NULL ORDER BY id DESC LIMIT 1', studentId);
const adunate = (p) => one('SELECT COALESCE(SUM(n), 0) AS n FROM stele_copil WHERE student_id = ? AND id > ?', p.student_id, p.de_la).n;
const ultimaId = () => one('SELECT COALESCE(MAX(id), 0) AS m FROM stele_copil').m;
const sumaIntre = (studentId, de, pana) => one('SELECT COALESCE(SUM(n), 0) AS n FROM stele_copil WHERE student_id = ? AND zi BETWEEN ? AND ?', studentId, de, pana).n;

/** Câte steluțe pe zi a adunat copilul în ultimele 14 zile (pentru „în ritmul ăsta, mai ai ~N zile”). */
function ritm(studentId) {
  const azi = F.ziRo();
  const de = F.plusZile(azi, -13);
  // un cont nou: numărăm de la prima zi cu steluțe, nu 14 zile întregi
  const prima = one('SELECT MIN(zi) AS z FROM stele_copil WHERE student_id = ? AND zi >= ?', studentId, de).z;
  if (!prima) return 0;
  const zile = Math.round((new Date(`${azi}T12:00:00Z`) - new Date(`${prima}T12:00:00Z`)) / 864e5) + 1;
  return Math.round((sumaIntre(studentId, de, azi) / Math.max(3, zile)) * 10) / 10;
}

/** Promisiunea în curs a copilului (sau null), cu progresul. */
function stare(studentId) {
  const p = activa(studentId);
  if (!p) return null;
  const a = Math.min(adunate(p), p.tinta);
  const r = ritm(studentId);
  const ramas = p.tinta - a;
  return {
    id: p.id,
    tinta: p.tinta,
    premiu: p.premiu,
    emoji: p.emoji,
    adunate: a,
    ramas,
    procent: Math.round((a / p.tinta) * 100),
    atinsa: !!p.atinsa_la,
    atinsa_la: p.atinsa_la,
    created_at: p.created_at,
    ritm: r,
    zile: ramas && r ? Math.ceil(ramas / r) : null,
  };
}

/** Steluțe noi pentru copil (0–3 o dată). Dacă se împlinește promisiunea, anunță părinții. */
function adaugaStele(s, n, sursa, ref = '') {
  if (!SURSE.includes(sursa)) throw new Error(`Sursă necunoscută: ${sursa}`);
  const k = Math.max(0, Math.min(3, Math.round(Number(n) || 0)));
  run('INSERT INTO stele_copil (student_id, n, sursa, ref, zi) VALUES (?, ?, ?, ?, ?)', s.id, k, sursa, String(ref).slice(0, 60), F.ziRo());
  const p = activa(s.id);
  let atinsaAcum = false;
  if (k && p && !p.atinsa_la && adunate(p) >= p.tinta) {
    run("UPDATE promisiuni SET atinsa_la = datetime('now') WHERE id = ?", p.id);
    require('./notificari').promisiuneAtinsa(s, p);
    atinsaAcum = true;
  }
  return { adaugate: k, promisiune: stare(s.id), atinsaAcum };
}

const azi = (studentId, sursa, ref) => !!one('SELECT 1 AS x FROM stele_copil WHERE student_id = ? AND sursa = ? AND ref = ? AND zi = ?', studentId, sursa, ref, F.ziRo());

// ---------- părintele: pune, schimbă, anulează, „am dat premiul” ----------
function valideaza({ tinta, premiu, emoji }) {
  const t = Math.round(Number(tinta));
  if (!Number.isFinite(t) || t < TINTA.min || t > TINTA.max) return { eroare: `Alegeți între ${TINTA.min} și ${TINTA.max} de steluțe.` };
  const pr = String(premiu || '').trim().replace(/\s+/g, ' ');
  if (pr.length < 2 || pr.length > 60) return { eroare: 'Scrieți premiul (cel mult 60 de litere), de exemplu „bicicleta”.' };
  return { tinta: t, premiu: pr, emoji: EMOJI.includes(emoji) ? emoji : '🎁' };
}

function seteaza(parentId, s, date) {
  const v = valideaza(date || {});
  if (v.eroare) return v;
  const p = activa(s.id);
  if (p && !p.atinsa_la) {
    // aceeași promisiune, schimbată: progresul rămâne
    run('UPDATE promisiuni SET tinta = ?, premiu = ?, emoji = ? WHERE id = ?', v.tinta, v.premiu, v.emoji, p.id);
    const q = one('SELECT * FROM promisiuni WHERE id = ?', p.id);
    if (adunate(q) >= q.tinta) {
      run("UPDATE promisiuni SET atinsa_la = datetime('now') WHERE id = ?", q.id);
      require('./notificari').promisiuneAtinsa(s, q);
    }
    return { promisiune: stare(s.id), noua: false };
  }
  // una împlinită dar nemarcată „primită” se închide; începe una nouă, de la zero
  if (p) run("UPDATE promisiuni SET primita_la = datetime('now') WHERE id = ?", p.id);
  run('INSERT INTO promisiuni (student_id, parent_id, tinta, premiu, emoji, de_la) VALUES (?, ?, ?, ?, ?, ?)', s.id, parentId, v.tinta, v.premiu, v.emoji, ultimaId());
  return { promisiune: stare(s.id), noua: true };
}

function primit(s) {
  const p = activa(s.id);
  if (!p || !p.atinsa_la) return false;
  run("UPDATE promisiuni SET primita_la = datetime('now') WHERE id = ?", p.id);
  return true;
}

function anuleaza(s) {
  const p = activa(s.id);
  if (!p) return false;
  run("UPDATE promisiuni SET anulata_la = datetime('now') WHERE id = ?", p.id);
  return true;
}

/** Promisiunile de până acum (împlinite și date), pentru zona părintelui. */
const istoric = (studentId) => all('SELECT tinta, premiu, emoji, created_at, atinsa_la, primita_la FROM promisiuni WHERE student_id = ? AND primita_la IS NOT NULL AND atinsa_la IS NOT NULL ORDER BY id DESC LIMIT 10', studentId);

// ---------- raportul săptămânal ----------
/** Lunea săptămânii în care e ziua dată (YYYY-MM-DD). */
function lunea(zi) {
  const d = new Date(`${zi}T12:00:00Z`);
  return F.plusZile(zi, -((d.getUTCDay() + 6) % 7));
}
const zileSapt = ['L', 'Ma', 'Mi', 'J', 'V', 'S', 'D'];
const ziData = (t) => String(t).slice(0, 10);

/**
 * Raportul săptămânii pentru un copil: zilele în care a învățat, steluțele, lecțiile (din drum și animate),
 * fișele, ce i-a fost greu, idei de discuție, ce s-a făcut la școală și Promisiunea.
 * `de` = lunea săptămânii (implicit: săptămâna de azi).
 */
function raport(s, de) {
  const luni = lunea(de && /^\d{4}-\d{2}-\d{2}$/.test(de) ? de : F.ziRo());
  const dum = F.plusZile(luni, 6);
  const timp = new Map(all('SELECT day, sec FROM timp_zi WHERE student_id = ? AND day BETWEEN ? AND ?', s.id, luni, dum).map((r) => [r.day, r.sec]));
  const st = all('SELECT n, sursa, ref, zi FROM stele_copil WHERE student_id = ? AND zi BETWEEN ? AND ? ORDER BY id', s.id, luni, dum);
  const zile = zileSapt.map((nume, k) => {
    const zi = F.plusZile(luni, k);
    const sec = timp.get(zi) || 0;
    const stele = st.filter((x) => x.zi === zi).reduce((a, x) => a + x.n, 0);
    return { zi, nume, min: Math.round(sec / 60), stele, activ: sec >= 60 || st.some((x) => x.zi === zi) };
  });
  const cat = catalog();
  const grupeaza = (sursa, info) => {
    const m = new Map();
    for (const x of st.filter((y) => y.sursa === sursa)) {
      const v = m.get(x.ref) || { id: x.ref, ...info(x.ref), stele: 0, ori: 0 };
      v.stele = Math.max(v.stele, x.n);
      v.ori++;
      m.set(x.ref, v);
    }
    return [...m.values()];
  };
  const lectii = grupeaza('lectie', (id) => ({ titlu: (cat.lectie(id) || {}).titlu || id, materie: (cat.lectie(id) || {}).materie || '' }));
  const animate = grupeaza('animata', (id) => {
    const l = LA.lectie(id);
    return { titlu: l?.titlu || id, icon: l?.icon || '🎬', materie: l ? LA.materie(l.materie) : '' };
  });
  // din mesajele de după lecții: ce i-a fost greu și ce puteți discuta (fără dubluri între părinți)
  const notif = all("SELECT data FROM notificari WHERE student_id = ? AND kind = 'lectie' AND date(created_at) BETWEEN ? AND ? ORDER BY id DESC", s.id, luni, dum).map((n) => JSON.parse(n.data));
  const greu = new Map();
  const idei = new Map();
  for (const d of notif) {
    for (const g of d.greseli || []) if (!greu.has(g.prompt)) greu.set(g.prompt, { ...g, lectie: d.titlu });
    for (const i of d.idei || []) if (!idei.has(i.text)) idei.set(i.text, { ...i, lectie: d.titlu });
  }
  // la școală (copilul legat de o clasă): lecțiile animate predate la tablă și steluțele de la învățător
  let scoala = null;
  if (s.class_id) {
    const predate = [...new Set(all('SELECT lectie FROM class_lectii_predate WHERE class_id = ? AND date(created_at) BETWEEN ? AND ? ORDER BY id', s.class_id, luni, dum).map((r) => r.lectie))]
      .map((id) => ({ id, titlu: LA.lectie(id)?.titlu || id, icon: LA.lectie(id)?.icon || '🎬' }));
    const motive = new Map(require('./stele').MOTIVE.map((m) => [m.id, m]));
    const steleClasa = all('SELECT motiv FROM class_stele WHERE student_id = ? AND date(created_at) BETWEEN ? AND ?', s.id, luni, dum)
      .map((r) => motive.get(r.motiv) || { id: r.motiv, icon: '⭐', nume: r.motiv });
    if (predate.length || steleClasa.length) scoala = { lectii: predate, stele: steleClasa };
  }
  const stele = st.reduce((a, x) => a + x.n, 0);
  return {
    de: luni,
    pana: dum,
    curenta: luni === lunea(F.ziRo()),
    copil: { id: s.id, first_name: s.first_name, gender: s.gender },
    zile,
    zile_active: zile.filter((z) => z.activ).length,
    minute: zile.reduce((a, z) => a + z.min, 0),
    stele,
    stele_trecuta: sumaIntre(s.id, F.plusZile(luni, -7), F.plusZile(luni, -1)),
    lectii,
    animate,
    fise: st.filter((x) => x.sursa === 'fisa').length,
    de_exersat: [...greu.values()].slice(0, 4),
    idei: [...idei.values()].slice(0, 3),
    scoala,
    promisiune: stare(s.id),
  };
}

module.exports = { EMOJI, TINTA, steluteText, stare, adaugaStele, azi, seteaza, primit, anuleaza, istoric, lunea, raport };
