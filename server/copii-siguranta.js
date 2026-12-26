'use strict';
// Copii de siguranță ale bazei de date.
//   - în fiecare zi, o copie în BACKUP_DIR (implicit: dosarul „copii” de lângă baza de date);
//   - păstrăm ultimele BACKUP_ZILE copii (implicit 14);
//   - administratorul platformei poate descărca oricând o copie proaspătă.
// Copia se face cu backup() din node:sqlite: pe bucăți, cu pauze, așa că serverul răspunde în timpul copiei
// (VACUUM INTO, folosit înainte, oprea totul câteva secunde pe o bază mare). E sigur chiar dacă serverul scrie atunci.
const fs = require('node:fs');
const path = require('node:path');
const { backup } = require('node:sqlite');
const { db, DB_FILE } = require('./db');

const DIR = process.env.BACKUP_DIR || path.join(path.dirname(DB_FILE), 'copii');
const ZILE = Math.max(1, Number(process.env.BACKUP_ZILE) || 14);

const ziua = (d = new Date()) => d.toISOString().slice(0, 10);

/** Scrie o copie a bazei de date în fișierul dat (care nu trebuie să existe). */
async function copiaza(fisier) {
  fs.mkdirSync(path.dirname(fisier), { recursive: true });
  if (fs.existsSync(fisier)) fs.unlinkSync(fisier);
  await backup(db, fisier, { rate: 200 }); // 200 de pagini (~800 KB) pe pas, apoi serverul își vede de cereri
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
let copiaInLucru = false;
async function copiaZilnica() {
  if (DB_FILE === ':memory:' || copiaInLucru) return null;
  const fisier = path.join(DIR, `platforma-${ziua()}.db`);
  if (!fs.existsSync(fisier)) {
    const tmp = `${fisier}.tmp`;
    copiaInLucru = true;
    try {
      await copiaza(tmp);
    } finally {
      copiaInLucru = false;
    }
    fs.renameSync(tmp, fisier);
    console.log(`[copii] copie de siguranță: ${path.basename(fisier)}`);
  }
  const toate = lista();
  for (const c of toate.slice(0, Math.max(0, toate.length - ZILE))) {
    fs.unlinkSync(path.join(DIR, c.nume));
    fs.rmSync(path.join(DIR, `${c.nume}.trimis`), { force: true });
  }
  return fisier;
}

// ---------- copia criptată în alt loc din UE (server/copie-externa.js), dacă e configurată ----------
const externa = { ultima: null, la: null, eroare: null };
/** Trimite copia zilei, dacă nu a plecat deja (semnul: fișierul .trimis de lângă ea). Se reîncearcă la fiecare oră. */
async function trimiteExtern(fisier) {
  const E = require('./copie-externa');
  let c;
  try {
    c = E.config();
  } catch (e) {
    externa.eroare = e.message;
    return null;
  }
  if (!c || !fisier || fs.existsSync(`${fisier}.trimis`)) return null;
  try {
    const cheie = await E.trimite(fisier, c);
    fs.writeFileSync(`${fisier}.trimis`, new Date().toISOString());
    Object.assign(externa, { ultima: cheie, la: new Date().toISOString(), eroare: null });
    console.log(`[copii] copia criptată a plecat în stocarea externă: ${cheie}`);
    return cheie;
  } catch (e) {
    externa.eroare = e.message;
    console.error('[copii] copia externă nu a plecat (reîncerc peste o oră):', e.message);
    return null;
  }
}
function stareExterna() {
  let pornita = false;
  try {
    pornita = Boolean(require('./copie-externa').config());
  } catch (e) {
    externa.eroare = e.message;
  }
  return { pornita, ...externa };
}

/** Pornește copiile automate: acum (după un minut) și apoi verificăm la fiecare oră. */
/** Păstrarea datelor (vezi Politica de confidențialitate): ce a trecut de termen se șterge. */
function curatenie() {
  const { run } = require('./db');
  // mesajele din chat mai vechi de 12 luni, în afară de cele raportate și încă neverificate
  run("DELETE FROM mesaje WHERE created_at < datetime('now', '-365 days') AND id NOT IN (SELECT mesaj_id FROM raportari WHERE stare = 'deschisa')");
  // linkurile pentru parolă folosite sau expirate
  run("DELETE FROM reset_tokens WHERE expires_at < ? OR folosit_la < datetime('now', '-1 day')", new Date().toISOString());
  // sesiunile de autentificare expirate (nu mai folosesc la nimic, dar rămâneau în bază)
  run('DELETE FROM sessions WHERE expires_at < ?', new Date().toISOString());
}

function porneste() {
  const fa = async () => {
    try {
      curatenie();
    } catch (e) {
      console.error('[curățenie]', e.message);
    }
    let fisier = null;
    try {
      fisier = await copiaZilnica();
    } catch (e) {
      console.error('[copii] nu am putut face copia de siguranță:', e.message);
    }
    trimiteExtern(fisier);
  };
  setTimeout(fa, 60e3).unref();
  setInterval(fa, 60 * 60e3).unref();
}

module.exports = { curatenie, copiaza, copiaZilnica, lista, porneste, trimiteExtern, stareExterna, DIR, ZILE };
