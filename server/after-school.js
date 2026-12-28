'use strict';
// 🎒 After-school: ce are after-school-ul (pachetul 1, Flavian, 27.12.2026); sosirea și plecarea sunt acum și la grădiniță.
// AS2. Sosirea, plecarea și cine îl ia: la fiecare copil, ora la care a sosit, ora la care a plecat și cine
// l-a luat. Din 28.12.2026 (analiza pieței, propunerea 4) e și la grădiniță (de stat și privată), cu același cod.
// Lista persoanelor care au voie să-l ia o țin directorul (administratorul), secretariatul (recepția) și educatoarele
// (animatorii) grupei; familia adaugă și ea persoane de pe pagina ei și le poate scoate doar pe cele adăugate de ea
// (pe cele trecute de grădiniță le scoate doar grădinița: un părinte nu-l poate scoate pe celălalt). La plecare, dacă
// persoana nu e pe listă și nici familia n-a anunțat-o azi („Cine îl ia azi”), aplicația atenționează: nu oprește nimic,
// omul de la centru verifică actul și sună părintele. Nu se păstrează CNP, dată de naștere sau serie de buletin.
// Părintele vede pe pagina lui orele de azi și lista (numele și legătura; telefonul nu apare pe pagina deschisă prin link).
const { db, all, one, run } = require('./db');
const { HttpError } = require('./auth');
const G = require('./gradinita');

db.exec(`
CREATE TABLE IF NOT EXISTS as_persoane (
  id         INTEGER PRIMARY KEY,
  copil_id   INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  nume       TEXT NOT NULL,
  relatie    TEXT NOT NULL DEFAULT '',
  telefon    TEXT NOT NULL DEFAULT '',
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_as_persoane ON as_persoane(copil_id);
CREATE TABLE IF NOT EXISTS as_preluare (
  copil_id   INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  sosit_la   TEXT,
  plecat_la  TEXT,
  luat_de    TEXT NOT NULL DEFAULT '',
  autorizat  INTEGER,
  notat_de   INTEGER REFERENCES users(id) ON DELETE SET NULL,
  PRIMARY KEY (copil_id, zi)
);
CREATE TABLE IF NOT EXISTS as_teme (
  copil_id      INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  zi            TEXT NOT NULL,
  materie       TEXT NOT NULL,
  stare         TEXT NOT NULL CHECK (stare IN ('gata','partial','acasa','fara')),
  ajutor        TEXT NOT NULL DEFAULT '' CHECK (ajutor IN ('','putin','mult')),
  nota          TEXT NOT NULL DEFAULT '',
  actualizat_de INTEGER REFERENCES users(id) ON DELETE SET NULL,
  actualizat_la TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (copil_id, zi, materie)
);
`);
// persoanele adăugate de familie, de pe pagina ei (le poate scoate tot ea)
if (!db.prepare('PRAGMA table_info(as_persoane)').all().some((c) => c.name === 'de_familie')) db.exec('ALTER TABLE as_persoane ADD COLUMN de_familie INTEGER NOT NULL DEFAULT 0');

const MAX_PERSOANE = 8;
const RELATII = ['mama', 'tata', 'bunica', 'bunicul', 'mătușa', 'unchiul', 'fratele', 'sora', 'bona', 'altcineva'];
const ora = () => new Intl.DateTimeFormat('ro-RO', { timeZone: 'Europe/Bucharest', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
const eOra = (s) => /^([01]\d|2[0-3]):[0-5]\d$/.test(String(s || ''));
const normal = (s) => String(s || '').toLocaleLowerCase('ro').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();

/** Cine notează sosirea și plecarea și ține lista: administratorul, recepția și animatorii grupei (grupa e deja verificată). */
// (mesajele sunt scrise pentru grădiniță; la after-school ruterul le schimbă cuvintele: educatoarea → animatorul)
function poateNota(g) {
  if (!['director', 'profesor', 'secretariat'].includes(g.role)) throw new HttpError(403, 'Sosirea și plecarea le notează educatoarea sau secretariatul.');
}

const persoaneOut = (copilId, cuTelefon) => all('SELECT id, nume, relatie, telefon, de_familie FROM as_persoane WHERE copil_id = ? ORDER BY id', copilId)
  .map((p) => ({ id: p.id, nume: p.nume, relatie: p.relatie, ...(cuTelefon ? { telefon: p.telefon } : {}), ...(p.de_familie ? { de_familie: true } : {}) }));

function pune(copilId, b, userId, deFamilie) {
  const nume = G.nume1(b?.nume, 60);
  if (nume.length < 3 || !/\s/.test(nume)) throw new HttpError(400, 'Scrieți numele și prenumele persoanei.');
  const relatie = RELATII.includes(b?.relatie) ? b.relatie : '';
  const telefon = String(b?.telefon || '').replace(/[^\d+ ]/g, '').trim().slice(0, 20);
  if (one('SELECT COUNT(*) AS n FROM as_persoane WHERE copil_id = ?', copilId).n >= MAX_PERSOANE) throw new HttpError(400, `Pe listă pot fi cel mult ${MAX_PERSOANE} persoane.`);
  const cheie = (x) => normal(x).split(' ').sort().join(' '); // aceeași persoană, oricare ordine a numelor
  if (all('SELECT nume FROM as_persoane WHERE copil_id = ?', copilId).some((p) => cheie(p.nume) === cheie(nume))) throw new HttpError(400, `${nume} este deja pe listă.`);
  run('INSERT INTO as_persoane (copil_id, nume, relatie, telefon, created_by, de_familie) VALUES (?, ?, ?, ?, ?, ?)', copilId, nume, relatie, telefon, userId, deFamilie ? 1 : 0);
}
function adaugaPersoana(user, gr, copil, b) {
  pune(copil.id, b, user.id, false);
  return persoaneOut(copil.id, true);
}
function stergePersoana(copil, pid) {
  run('DELETE FROM as_persoane WHERE id = ? AND copil_id = ?', Number(pid), copil.id);
  return persoaneOut(copil.id, true);
}
/** Familia, de pe pagina ei: adaugă o persoană (numele, cine este, telefonul opțional). */
function adaugaDeFamilie(copil, b) {
  pune(copil.id, b, null, true);
  return persoaneOut(copil.id, false);
}
/** Familia scoate doar persoanele adăugate de ea; pe cele trecute de grădiniță le scoate grădinița. */
function stergeDeFamilie(copil, pid) {
  const p = one('SELECT id, de_familie FROM as_persoane WHERE id = ? AND copil_id = ?', Number(pid), copil.id);
  if (!p) throw new HttpError(404, 'Persoana nu mai este pe listă.');
  if (!p.de_familie) throw new HttpError(403, 'Pe această persoană a trecut-o grădinița: pentru a o scoate de pe listă, scrieți-i educatoarei.');
  run('DELETE FROM as_persoane WHERE id = ?', p.id);
  return persoaneOut(copil.id, false);
}

/** Cererile „Cine îl ia azi” ale familiei trimise în ziua dată (ora României), fără cele respinse. */
const ziRo = (utc) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date(`${String(utc).replace(' ', 'T')}Z`));
const anuntatAzi = (copilId, zi) => all("SELECT text, created_at FROM gr_cereri WHERE copil_id = ? AND tip = 'preluare' AND stare != 'respinsa' AND created_at >= datetime(?, '-1 day') AND created_at < datetime(?, '+1 day') ORDER BY id DESC", copilId, zi, zi)
  .filter((r) => ziRo(r.created_at) === zi).map((r) => r.text);

/** E persoana pe listă sau numită de familie azi? Compară numele fără diacritice, oricare ordine a cuvintelor. */
function eAutorizat(copilId, zi, nume) {
  const n = normal(nume);
  if (!n) return false;
  const cuvinte = n.split(' ');
  const potriveste = (alt) => { const a = normal(alt); return a && (a === n || cuvinte.every((w) => w.length > 1 && a.split(' ').includes(w))); };
  if (all('SELECT nume FROM as_persoane WHERE copil_id = ?', copilId).some((p) => potriveste(p.nume))) return true;
  return anuntatAzi(copilId, zi).some((t) => { const a = normal(t); return cuvinte.length >= 2 && cuvinte.every((w) => a.split(' ').includes(w)); });
}

function ziua(gr, zi) {
  const copii = G.copiiGrupei(gr.id);
  const p = new Map(all('SELECT * FROM as_preluare WHERE zi = ? AND copil_id IN (SELECT id FROM gr_copii WHERE grupa_id = ?)', zi, gr.id).map((r) => [r.copil_id, r]));
  return {
    zi, azi: G.azi(), ora: ora(), relatii: RELATII,
    copii: copii.map((c) => {
      const r = p.get(c.id);
      return {
        id: c.id, prenume: c.prenume, nume: c.nume,
        sosit_la: r?.sosit_la || null, plecat_la: r?.plecat_la || null, luat_de: r?.luat_de || '',
        autorizat: r?.autorizat == null ? null : !!r.autorizat,
        persoane: persoaneOut(c.id, true), anuntat: anuntatAzi(c.id, zi),
      };
    }),
  };
}

function ziValida(zi) {
  if (!G.eData(zi)) throw new HttpError(400, 'Data nu este validă.');
  if (zi > G.azi()) throw new HttpError(400, 'Sosirea și plecarea nu se notează dinainte.');
  if (zi < G.ziPlus(G.azi(), -7)) throw new HttpError(400, 'Sosirea și plecarea se pot corecta cel mult 7 zile în urmă.');
  return zi;
}

/** Notează sosirea (și îl trece prezent), plecarea (cu cine l-a luat) sau anulează una dintre ele. */
function noteaza(user, gr, copil, b) {
  const zi = ziValida(b?.zi || G.azi());
  const r = one('SELECT * FROM as_preluare WHERE copil_id = ? AND zi = ?', copil.id, zi);
  const la = eOra(b?.la) ? b.la : ora();
  let autorizat = null;
  if (b?.ce === 'sosire') {
    if (r?.plecat_la && la > r.plecat_la) throw new HttpError(400, 'Ora sosirii este după plecare.');
    run(`INSERT INTO as_preluare (copil_id, zi, sosit_la, notat_de) VALUES (?, ?, ?, ?)
      ON CONFLICT (copil_id, zi) DO UPDATE SET sosit_la = excluded.sosit_la, notat_de = excluded.notat_de`, copil.id, zi, la, user.id);
    run('INSERT INTO gr_prezenta (copil_id, zi, prezent, motiv) VALUES (?, ?, 1, NULL) ON CONFLICT (copil_id, zi) DO UPDATE SET prezent = 1, motiv = NULL', copil.id, zi);
  } else if (b?.ce === 'plecare') {
    if (!r?.sosit_la) throw new HttpError(400, 'Mai întâi notați sosirea copilului.');
    const luat = G.nume1(b.luat_de, 60);
    if (luat.length < 3) throw new HttpError(400, 'Scrieți cine a venit după copil (numele și prenumele).');
    if (la < r.sosit_la) throw new HttpError(400, 'Ora plecării este înaintea sosirii.');
    autorizat = eAutorizat(copil.id, zi, luat);
    run('UPDATE as_preluare SET plecat_la = ?, luat_de = ?, autorizat = ?, notat_de = ? WHERE copil_id = ? AND zi = ?', la, luat, autorizat ? 1 : 0, user.id, copil.id, zi);
  } else if (b?.ce === 'anuleaza_plecarea') {
    run("UPDATE as_preluare SET plecat_la = NULL, luat_de = '', autorizat = NULL, notat_de = ? WHERE copil_id = ? AND zi = ?", user.id, copil.id, zi);
  } else if (b?.ce === 'anuleaza_sosirea') {
    if (r?.plecat_la) throw new HttpError(400, 'Anulați întâi plecarea.');
    run('DELETE FROM as_preluare WHERE copil_id = ? AND zi = ?', copil.id, zi);
  } else throw new HttpError(400, 'Nu știu ce să notez.');
  return { ...ziua(gr, zi), autorizat };
}

/** Pe pagina părintelui: orele de azi, lista (fără telefoane), relațiile pentru formular și (la after-school) temele de azi. */
function pentruParinte(c, cuTeme = true) {
  const zi = G.azi();
  const r = one('SELECT sosit_la, plecat_la, luat_de FROM as_preluare WHERE copil_id = ? AND zi = ?', c.id, zi);
  return { azi: r ? { sosit_la: r.sosit_la, plecat_la: r.plecat_la, luat_de: r.plecat_la ? r.luat_de : '' } : null, persoane: persoaneOut(c.id, false), relatii: RELATII, max: MAX_PERSOANE, teme: cuTeme ? temeCopil(c, zi) : [] };
}

// ---------------------------------------------------------------- AS3. temele pe copil
// Animatorul notează, la fiecare copil, temele de azi: materia, cum a rămas (gata, parțial, rămâne pentru acasă) și cât
// ajutor i-a trebuit. „Nu are teme azi” e un rând cu materia „toate”. Nu e catalog și nu se dau note: e pentru familie.
// Materiile sunt cele din planul-cadru pentru clasele primare; numele diferă la CP–II (de exemplu „Matematică și explorarea mediului”).
const STARI_TEMA = { gata: '✓ Gata', partial: '½ Parțial', acasa: '🏠 Rămâne pentru acasă', fara: '— Nu are temă' };
const AJUTOR = { '': 'Singur', putin: 'Cu puțin ajutor', mult: 'Cu mult ajutor' };
const MATERII = [
  ['romana', (c) => (c >= 3 ? 'Limba și literatura română' : 'Comunicare în limba română')],
  ['matematica', (c) => (c >= 3 ? 'Matematică' : 'Matematică și explorarea mediului')],
  ['stiinte', (c) => (c >= 3 ? 'Științe ale naturii' : null)],
  ['limba_moderna', () => 'Limba modernă'],
  ['istorie', (c) => (c === 4 ? 'Istorie' : null)],
  ['geografie', (c) => (c === 4 ? 'Geografie' : null)],
  ['civica', (c) => (c >= 3 ? 'Educație civică' : null)],
  ['lectura', () => 'Lectură'],
  ['alta', () => 'Altă temă'],
];
/** Materiile pentru clasa copilului (fără clasă: toate, cu numele de la III–IV). */
const materiiPentru = (clasa) => MATERII.map(([id, f]) => ({ id, nume: f(clasa == null ? 3 : clasa) ?? (clasa == null ? f(4) : null) })).filter((m) => m.nume);
const numeMaterie = (id, clasa) => (id === 'toate' ? 'Toate temele' : (MATERII.find((m) => m[0] === id)?.[1](clasa == null ? 3 : clasa) ?? MATERII.find((m) => m[0] === id)?.[1](4) ?? id));
const temaOut = (r, clasa) => ({ materie: r.materie, materie_text: numeMaterie(r.materie, clasa), stare: r.stare, stare_text: STARI_TEMA[r.stare], ajutor: r.ajutor, ajutor_text: AJUTOR[r.ajutor], nota: r.nota });
const temeCopil = (c, zi) => all("SELECT * FROM as_teme WHERE copil_id = ? AND zi = ? ORDER BY CASE materie WHEN 'toate' THEN 0 ELSE 1 END, rowid", c.id, zi).map((r) => temaOut(r, c.clasa));

function teme(gr, zi) {
  return {
    zi, azi: G.azi(), stari: STARI_TEMA, ajutor: AJUTOR,
    copii: G.copiiGrupei(gr.id).map((c) => ({ id: c.id, prenume: c.prenume, nume: c.nume, clasa: c.clasa, clasa_text: G.CLASE[c.clasa] || '', materii: materiiPentru(c.clasa), teme: temeCopil(c, zi) })),
  };
}
/** Salvează (sau șterge, cu stare = 'sterge') tema unui copil la o materie. „toate” + „fara” = nu are teme azi (șterge restul). */
function salveazaTema(user, gr, copil, b) {
  const zi = ziValida(b?.zi || G.azi());
  const materie = String(b?.materie || '');
  if (b?.stare === 'sterge') {
    run('DELETE FROM as_teme WHERE copil_id = ? AND zi = ? AND materie = ?', copil.id, zi, materie);
    return { zi, copil: copil.id, teme: temeCopil(copil, zi) };
  }
  if (materie === 'toate') {
    run('DELETE FROM as_teme WHERE copil_id = ? AND zi = ?', copil.id, zi);
    run("INSERT INTO as_teme (copil_id, zi, materie, stare, actualizat_de) VALUES (?, ?, 'toate', 'fara', ?)", copil.id, zi, user.id);
    return { zi, copil: copil.id, teme: temeCopil(copil, zi) };
  }
  if (!MATERII.some((m) => m[0] === materie)) throw new HttpError(400, 'Alegeți materia.');
  if (!STARI_TEMA[b?.stare]) throw new HttpError(400, 'Alegeți cum a rămas tema.');
  const ajutor = AJUTOR[b.ajutor] !== undefined ? b.ajutor : '';
  run("DELETE FROM as_teme WHERE copil_id = ? AND zi = ? AND materie = 'toate'", copil.id, zi);
  run(`INSERT INTO as_teme (copil_id, zi, materie, stare, ajutor, nota, actualizat_de) VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT (copil_id, zi, materie) DO UPDATE SET stare = excluded.stare, ajutor = excluded.ajutor, nota = excluded.nota, actualizat_de = excluded.actualizat_de, actualizat_la = datetime('now')`,
  copil.id, zi, materie, b.stare, ajutor, G.curat(b.nota, 200), user.id);
  return { zi, copil: copil.id, teme: temeCopil(copil, zi) };
}

module.exports = { STARI_TEMA, AJUTOR, MATERII, materiiPentru, numeMaterie, teme, temeCopil, salveazaTema, RELATII, MAX_PERSOANE, poateNota, persoaneOut, adaugaPersoana, stergePersoana, adaugaDeFamilie, stergeDeFamilie, eAutorizat, ziua, noteaza, pentruParinte, ora };
