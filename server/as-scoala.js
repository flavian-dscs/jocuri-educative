'use strict';
// 📒 Tema de la învățătoare în jurnalul temelor (after-school, A4 din docs/analiza-piata/after-school.md).
// Dacă școala copilului folosește sKOOLplay, familia poate lega copilul de la after-school de elevul de la școală. Legătura
// o face doar familia, de pe pagina ei de la after-school: lipește linkul paginii de părinți primit de la învățătoare
// (/parinte/<cod>), vede al cui e (prenumele, inițiala, clasa, școala), citește ce vede after-school-ul și confirmă.
// O poate desface oricând, tot de acolo. After-school-ul vede, la fila „📚 Temele”, doar temele date clasei prin sKOOLplay:
// titlul, lecțiile, materia și termenul („De la învățătoare: …”), ca propuneri pentru animator. Nu vede codul temei,
// rezultatele, notele sau calificativele, mesajele, prezența de la școală și nimic altceva despre elev.
// Școala nu vede nimic din after-school (nici că există legătura). Nimic nu se completează singur în jurnal.
const { db, all, one, run, log } = require('./db');
const { HttpError } = require('./auth');

db.exec(`
CREATE TABLE IF NOT EXISTS as_scoala_legatura (
  copil_id   INTEGER PRIMARY KEY REFERENCES gr_copii(id) ON DELETE CASCADE,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_as_scoala_legatura ON as_scoala_legatura(student_id);
`);

const TOKEN = /([A-Za-z0-9_-]{20,40})\/?\s*(?:#.*)?$/;
const MAX_TEME = 6;
const ZILE_FARA_TERMEN = 7; // o temă fără termen se arată o săptămână
// materiile lecțiilor de la școală → materiile din fila „📚 Temele” a after-school-ului
const MATERIE_AS = { matematica: 'matematica', romana: 'romana', comunicare: 'romana', stiinte: 'stiinte', engleza: 'limba_moderna', franceza: 'limba_moderna', germana: 'limba_moderna', istorie: 'istorie', geografie: 'geografie', civica: 'civica' };
const CLASE_SCOALA = ['clasa pregătitoare', 'clasa I', 'clasa a II-a', 'clasa a III-a', 'clasa a IV-a'];

function elevDinLink(link) {
  const m = String(link || '').trim().match(TOKEN);
  const s = m ? one("SELECT s.* FROM students s JOIN organizations o ON o.id = s.org_id WHERE s.parent_token = ? AND s.active = 1 AND o.active = 1 AND o.type = 'scoala'", m[1]) : null;
  if (!s) throw new HttpError(404, 'Nu am găsit elevul. Lipiți linkul întreg al paginii de părinți primit de la învățătoare (începe cu …/parinte/).');
  return s;
}
/** Ce vede familia înainte să confirme (și după): prenumele, inițiala numelui, clasa și școala. */
function despreElev(s) {
  const cls = s.class_id ? one('SELECT * FROM classes WHERE id = ? AND active = 1', s.class_id) : null;
  const scoala = one('SELECT name FROM organizations WHERE id = ?', s.org_id)?.name || '';
  return { prenume: s.first_name, initiala: (s.last_name || '').charAt(0), clasa: cls ? `${CLASE_SCOALA[cls.grade] || `clasa ${cls.grade}`}${cls.letter ? ` ${cls.letter}` : ''}` : null, scoala };
}

/** Familia leagă copilul de la after-school de elevul de la școală (întâi doar verifică al cui e linkul). */
function leaga(c, b) {
  const s = elevDinLink(b?.link);
  const elev = despreElev(s);
  if (b?.doar_verifica) return { elev };
  if (!b?.acord) throw new HttpError(400, 'Bifați că sunteți de acord ca after-school-ul să vadă titlurile temelor date prin sKOOLplay.');
  run(`INSERT INTO as_scoala_legatura (copil_id, student_id) VALUES (?, ?)
       ON CONFLICT (copil_id) DO UPDATE SET student_id = excluded.student_id, created_at = datetime('now')`, c.id, s.id);
  log(null, c.org_id, 'familia a legat copilul de școală (temele de la învățătoare)', { copil: c.id });
  return pentruParinte(c);
}
function dezleaga(c) {
  run('DELETE FROM as_scoala_legatura WHERE copil_id = ?', c.id);
  log(null, c.org_id, 'familia a desfăcut legătura cu școala (temele de la învățătoare)', { copil: c.id });
  return pentruParinte(c);
}
function pentruParinte(c) {
  const l = one('SELECT l.created_at, s.* FROM as_scoala_legatura l JOIN students s ON s.id = l.student_id WHERE l.copil_id = ? AND s.active = 1', c.id);
  return l ? { legat: true, din: l.created_at.slice(0, 10), elev: despreElev(l) } : { legat: false };
}

/**
 * Temele de la învățătoare pentru ziua dată: doar temele date clasei elevului (sau lui) prin sKOOLplay, deschise,
 * date până în ziua aceea, cu termenul azi sau mai târziu (fără termen: din ultima săptămână).
 * Doar câmpurile permise: titlul, lecțiile (titlurile), materia și termenul. Nimic altceva.
 */
function temeElev(studentId, zi) {
  const s = one('SELECT id, class_id FROM students WHERE id = ? AND active = 1', studentId);
  if (!s?.class_id) return [];
  const rows = all(`SELECT title, lessons, subjects, due_on, created_at FROM homework
                    WHERE class_id = ? AND kind = 'tema' AND active = 1 AND date(created_at) <= ?
                      AND (due_on >= ? OR (due_on IS NULL AND date(created_at) >= date(?, ?)))
                      AND (only_students IS NULL OR only_students = '[]' OR EXISTS (SELECT 1 FROM json_each(only_students) WHERE value = ?))
                    ORDER BY COALESCE(due_on, '9999'), id DESC LIMIT ?`, s.class_id, zi, zi, zi, `-${ZILE_FARA_TERMEN} days`, s.id, MAX_TEME);
  if (!rows.length) return [];
  const C = require('./catalog').catalog();
  const json = (x) => { try { const v = JSON.parse(x || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } };
  return rows.map((h) => {
    const lectii = json(h.lessons).map((id) => C.lectie(String(id))).filter(Boolean);
    const materii = [...new Set([...lectii.map((l) => l.subject), ...json(h.subjects).map(String)])];
    return {
      titlu: String(h.title || '').slice(0, 120),
      lectii: lectii.slice(0, 3).map((l) => l.titlu),
      materii: materii.map((m) => C.nume[m] || m).slice(0, 3),
      materie_as: MATERIE_AS[materii[0]] || 'alta',
      termen: h.due_on || null,
      data: String(h.created_at).slice(0, 10),
    };
  });
}

/**
 * 🔑 Codul temei scris de animator (din caietul copilului, de pe biletul primit de la învățătoare): pentru copiii fără
 * legătura familiei, after-school-ul află titlul, lecțiile, materia și termenul temei, ca la „📒 De la învățătoare”, plus
 * codul (pe care îl are deja), ca să o deschidă copilului pe tableta centrului (/tema/<cod>). Rezultatele nu le vede.
 */
function temaDupaCod(cod) {
  const c = String(cod || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const h = c.length >= 6 && c.length <= 10 ? one("SELECT h.title, h.lessons, h.subjects, h.due_on, h.created_at, h.code, h.kind, h.active FROM homework h JOIN organizations o ON o.id = h.org_id WHERE h.code = ? AND o.active = 1 AND o.type = 'scoala'", c) : null;
  if (!h || !h.active) throw new HttpError(404, 'Nu am găsit tema. Verificați codul scris de copil (6–10 litere și cifre, de pe biletul de la învățătoare).');
  const C = require('./catalog').catalog();
  const json = (x) => { try { const v = JSON.parse(x || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } };
  const lectii = json(h.lessons).map((id) => C.lectie(String(id))).filter(Boolean);
  const materii = [...new Set([...lectii.map((l) => l.subject), ...json(h.subjects).map(String)])];
  return { cod: h.code, titlu: String(h.title || '').slice(0, 120), lectii: lectii.slice(0, 3).map((l) => l.titlu), materii: materii.map((m) => C.nume[m] || m).slice(0, 3), materie_as: MATERIE_AS[materii[0]] || 'alta', termen: h.due_on || null, link: `/tema/${h.code}` };
}

/** Fila „📚 Temele”: la copiii legați de școală, temele de la învățătoare (propuneri pentru animator). */
function cuTemeScoala(r) {
  if (!r.copii.length) return r;
  const leg = new Map(all(`SELECT l.copil_id, l.student_id FROM as_scoala_legatura l JOIN students s ON s.id = l.student_id AND s.active = 1 WHERE l.copil_id IN (${r.copii.map(() => '?').join(',')})`, ...r.copii.map((c) => c.id)).map((x) => [x.copil_id, x.student_id]));
  for (const c of r.copii) {
    if (!leg.has(c.id)) continue;
    c.scoala_legata = true;
    c.de_la_scoala = temeElev(leg.get(c.id), r.zi);
  }
  return r;
}

module.exports = { leaga, dezleaga, pentruParinte, temeElev, cuTemeScoala, despreElev, temaDupaCod, MATERIE_AS };
