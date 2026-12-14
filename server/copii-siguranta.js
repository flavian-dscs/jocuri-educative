'use strict';
// Copii de siguranță ale bazei de date.
//   - în fiecare zi, o copie în BACKUP_DIR (implicit: dosarul „copii” de lângă baza de date);
//   - păstrăm ultimele BACKUP_ZILE copii (implicit 14);
//   - administratorul platformei poate descărca oricând o copie proaspătă.
// Copia se face cu „VACUUM INTO”, care e sigur chiar dacă serverul scrie în acel moment.
const fs = require('node:fs');
const path = require('node:path');
const { db, DB_FILE } = require('./db');

const DIR = process.env.BACKUP_DIR || path.join(path.dirname(DB_FILE), 'copii');
const ZILE = Math.max(1, Number(process.env.BACKUP_ZILE) || 14);

const ziua = (d = new Date()) => d.toISOString().slice(0, 10);

/** Scrie o copie a bazei de date în fișierul dat (care nu trebuie să existe). */
function copiaza(fisier) {
  fs.mkdirSync(path.dirname(fisier), { recursive: true });
  if (fs.existsSync(fisier)) fs.unlinkSync(fisier);
  db.exec(`VACUUM INTO '${fisier.replace(/'/g, "''")}'`);
  return fisier;
}

function lista() {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => /^platforma-\d{4}-\d{2}-\d{2}\.db$/.test(f))
    .sort()
    .map((f) => {
      const st = fs.statSync(path.join(DIR, f));
      return { nume: f, marime: st.size, data: st.mtime.toISOString() };
    });
}

/** Copia zilei de azi (dacă nu există deja) și ștergerea celor vechi. */
function copiaZilnica() {
  if (DB_FILE === ':memory:') return null;
  const fisier = path.join(DIR, `platforma-${ziua()}.db`);
  if (!fs.existsSync(fisier)) {
    const tmp = `${fisier}.tmp`;
    copiaza(tmp);
    fs.renameSync(tmp, fisier);
    console.log(`[copii] copie de siguranță: ${path.basename(fisier)}`);
  }
  const toate = lista();
  for (const c of toate.slice(0, Math.max(0, toate.length - ZILE))) fs.unlinkSync(path.join(DIR, c.nume));
  return fisier;
}

/** Pornește copiile automate: acum (după un minut) și apoi verificăm la fiecare oră. */
/** Păstrarea datelor (vezi Politica de confidențialitate): ce a trecut de termen se șterge. */
function curatenie() {
  const { run } = require('./db');
  // mesajele din chat mai vechi de 12 luni, în afară de cele raportate și încă neverificate
  run("DELETE FROM mesaje WHERE created_at < datetime('now', '-365 days') AND id NOT IN (SELECT mesaj_id FROM raportari WHERE stare = 'deschisa')");
  // linkurile pentru parolă folosite sau expirate
  run("DELETE FROM reset_tokens WHERE expires_at < ? OR folosit_la < datetime('now', '-1 day')", new Date().toISOString());
}

function porneste() {
  const fa = () => {
    try {
      curatenie();
    } catch (e) {
      console.error('[curățenie]', e.message);
    }
    try {
      copiaZilnica();
    } catch (e) {
      console.error('[copii] nu am putut face copia de siguranță:', e.message);
    }
  };
  setTimeout(fa, 60e3).unref();
  setInterval(fa, 60 * 60e3).unref();
}

module.exports = { curatenie, copiaza, copiaZilnica, lista, porneste, DIR, ZILE };
