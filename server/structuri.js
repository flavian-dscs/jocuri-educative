'use strict';
// 🏫🧸 Grădinița-structură și școala ei coordonatoare. O grădiniță fără personalitate juridică e arondată unei școli:
// directorul, secretariatul și contabilitatea școlii țin și biroul ei. Legătura se face cu acordul ambelor părți:
// directorul grădiniței vede un cod de legare și îl dă școlii; directorul școlii îl scrie în biroul școlii.
// După legare, directorul, secretariatul și contabilitatea școlii intră în portalul grădiniței din contul lor, cu același
// rol (grupele, prezența, hrana pe lună), fără un cont nou. Profesorii școlii nu primesc nimic. Doar grădinițele (nu
// after-school-urile) se leagă. Legătura o desface oricare dintre cei doi directori.
const crypto = require('node:crypto');
const { db, one, all, run, log } = require('./db');
const { HttpError } = require('./auth');

db.exec(`
CREATE TABLE IF NOT EXISTS gr_structuri (
  gradinita_id INTEGER PRIMARY KEY REFERENCES organizations(id) ON DELETE CASCADE,
  scoala_id    INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id      INTEGER,
  created_at   TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS gr_structuri_scoala ON gr_structuri(scoala_id);
CREATE TABLE IF NOT EXISTS gr_cod_legare (
  gradinita_id INTEGER PRIMARY KEY REFERENCES organizations(id) ON DELETE CASCADE,
  cod          TEXT NOT NULL UNIQUE,
  created_at   TEXT NOT NULL DEFAULT (datetime('now'))
);
`);

/** Rolurile din școală care țin și biroul structurii (le primesc la fel în grădiniță). */
const ROLURI_SCOALA = ['director', 'secretariat', 'contabilitate'];
const LITERE = 'ABCDEFGHJKLMNPRSTUVWXYZ23456789'; // fără litere care se confundă (I/1, O/0)

function codNou() {
  const b = crypto.randomBytes(8);
  const s = [...b].map((x) => LITERE[x % LITERE.length]).join('');
  return `GR-${s.slice(0, 4)}-${s.slice(4)}`;
}

const scoalaDe = (gradinitaId) => one(`SELECT o.id, o.name FROM gr_structuri s JOIN organizations o ON o.id = s.scoala_id WHERE s.gradinita_id = ? AND o.active = 1`, gradinitaId) || null;

/** Codul de legare al grădiniței (se face la prima cerere; nou = îl schimbă, de exemplu după ce a fost dat greșit). */
function codLegare(gradinitaId, nou = false) {
  const v = one('SELECT cod FROM gr_cod_legare WHERE gradinita_id = ?', gradinitaId);
  if (v && !nou) return v.cod;
  for (let i = 0; i < 5; i++) {
    const cod = codNou();
    try {
      run('INSERT INTO gr_cod_legare (gradinita_id, cod) VALUES (?, ?) ON CONFLICT(gradinita_id) DO UPDATE SET cod = excluded.cod, created_at = datetime(\'now\')', gradinitaId, cod);
      return cod;
    } catch { /* cod deja folosit: altul */ }
  }
  throw new HttpError(500, 'Nu am putut face codul. Încercați din nou.');
}

/** Pentru directorul grădiniței: școala coordonatoare sau codul de dat școlii. */
function pentruGradinita(g) {
  const scoala = scoalaDe(g.id);
  return { scoala, cod: scoala ? null : codLegare(g.id) };
}

/** Rolul pe care îl are utilizatorul în grădinița-structură prin școala coordonatoare (sau null). */
function rolPrinScoala(user, gradinitaId) {
  if (!user || user.is_superadmin) return null;
  return one(`SELECT m.role, o.id AS scoala_id, o.name AS scoala FROM gr_structuri s JOIN org_members m ON m.org_id = s.scoala_id
              JOIN organizations o ON o.id = s.scoala_id
              WHERE s.gradinita_id = ? AND m.user_id = ? AND m.active = 1 AND o.active = 1 AND m.role IN (${ROLURI_SCOALA.map(() => '?').join(',')})`,
  gradinitaId, user.id, ...ROLURI_SCOALA) || null;
}

/** Grădinițele-structură la care utilizatorul ajunge prin școala lui (cu rolul din școală). */
function gradinitePrinScoala(user) {
  if (!user || user.is_superadmin) return [];
  return all(`SELECT g.id, g.name, g.city, g.county, g.demo, m.role, o.name AS prin_scoala FROM gr_structuri s
              JOIN org_members m ON m.org_id = s.scoala_id JOIN organizations o ON o.id = s.scoala_id JOIN organizations g ON g.id = s.gradinita_id
              WHERE m.user_id = ? AND m.active = 1 AND o.active = 1 AND g.active = 1 AND g.type = 'gradinita'
                AND m.role IN (${ROLURI_SCOALA.map(() => '?').join(',')}) ORDER BY g.name`, user.id, ...ROLURI_SCOALA);
}

/** Structurile unei școli, cu cifrele lor (fără nume de copii). */
function structurileScolii(scoalaId) {
  return all(`SELECT g.id, g.name, g.city, g.demo, s.created_at AS legata_la,
                (SELECT COUNT(*) FROM gr_copii c WHERE c.org_id = g.id AND c.activ = 1) AS copii,
                (SELECT COUNT(*) FROM gr_grupe x WHERE x.org_id = g.id AND x.activ = 1) AS grupe
              FROM gr_structuri s JOIN organizations g ON g.id = s.gradinita_id WHERE s.scoala_id = ? AND g.active = 1 ORDER BY g.name`, scoalaId);
}

/** Directorul școlii leagă o grădiniță cu codul primit de la directorul ei. */
function leaga(user, scoala, cod) {
  const text = String(cod || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (!/^GR[A-Z0-9]{8}$/.test(text)) throw new HttpError(400, 'Codul are forma GR-XXXX-XXXX. Îl găsiți în portalul grădiniței, la „🏫 Școala coordonatoare”.');
  const v = one(`SELECT k.gradinita_id, o.name, o.demo, o.privat FROM gr_cod_legare k JOIN organizations o ON o.id = k.gradinita_id
                 WHERE k.cod = ? AND o.type = 'gradinita' AND o.active = 1`, `GR-${text.slice(2, 6)}-${text.slice(6)}`);
  if (!v) throw new HttpError(404, 'Codul nu este bun sau a fost schimbat. Cereți-l din nou directorului grădiniței.');
  if (v.privat) throw new HttpError(400, 'O grădiniță privată nu se leagă de o școală.');
  if (!!v.demo !== !!scoala.demo) throw new HttpError(400, 'O grădiniță demo se leagă doar de școala demo (și invers).');
  const acum = scoalaDe(v.gradinita_id);
  if (acum?.id === scoala.id) throw new HttpError(409, 'Grădinița este deja legată de școala dumneavoastră.');
  if (acum) throw new HttpError(409, 'Grădinița este legată de altă școală. Directorul grădiniței poate desface legătura din portalul ei.');
  run('INSERT INTO gr_structuri (gradinita_id, scoala_id, user_id) VALUES (?, ?, ?)', v.gradinita_id, scoala.id, user.id);
  run('DELETE FROM gr_cod_legare WHERE gradinita_id = ?', v.gradinita_id); // codul se folosește o singură dată
  log(user.id, scoala.id, 'grădiniță-structură legată', { gradinita: v.name });
  log(user.id, v.gradinita_id, 'legată de școala coordonatoare', { scoala: scoala.name });
  return { id: v.gradinita_id, name: v.name };
}

/** Desface legătura (directorul grădiniței sau al școlii). */
function desface(user, gradinitaId) {
  const s = scoalaDe(gradinitaId);
  if (!s) throw new HttpError(404, 'Grădinița nu este legată de o școală.');
  run('DELETE FROM gr_structuri WHERE gradinita_id = ?', gradinitaId);
  const g = one('SELECT name FROM organizations WHERE id = ?', gradinitaId);
  log(user.id, s.id, 'legătura cu grădinița-structură desfăcută', { gradinita: g?.name });
  log(user.id, gradinitaId, 'legătura cu școala coordonatoare desfăcută', { scoala: s.name });
  return { ok: true };
}

/** Școala demo își are grădinița demo ca structură (pentru prezentări). */
function leagaDemo(gradinitaId) {
  const sc = one("SELECT id FROM organizations WHERE type = 'scoala' AND demo = 1 AND active = 1 ORDER BY id LIMIT 1");
  if (sc) run('INSERT INTO gr_structuri (gradinita_id, scoala_id) VALUES (?, ?) ON CONFLICT(gradinita_id) DO UPDATE SET scoala_id = excluded.scoala_id', gradinitaId, sc.id);
}

module.exports = { ROLURI_SCOALA, codLegare, pentruGradinita, scoalaDe, rolPrinScoala, gradinitePrinScoala, structurileScolii, leaga, desface, leagaDemo };
