'use strict';
// Adăugarea profesorilor și directorilor într-o școală.
const { one, run, log } = require('./db');
const { HttpError, hashPassword, tempPassword } = require('./auth');
const { licenseState } = require('./domain');

const CONT_EXISTENT =
  'Există deja un cont sKOOLplay cu acest email. Din motive de siguranță, un cont existent nu poate fi adăugat direct în școală: scrie-ne la contact@digitalitysmart.ro și îl mutăm după ce persoana confirmă.';

/**
 * Adaugă un utilizator în școală. Dacă nu are cont, i se creează unul cu parolă temporară,
 * pe care o primești înapoi ca s-o transmiți persoanei.
 */
function addMember({ orgId, name, email, role, actorId, enforceLimit = true, allowExisting = false }) {
  let user = one('SELECT * FROM users WHERE email = ?', email);
  let password = null;

  const existing = user && one('SELECT * FROM org_members WHERE org_id = ? AND user_id = ?', orgId, user.id);
  if (existing?.active) throw new HttpError(409, 'Această persoană face deja parte din școală.');
  // un cont care există deja (de la altă școală sau de administrator) nu se lipește de școală fără acordul
  // persoanei: altfel directorul ar putea apoi să-i reseteze parola. Doar administratorul platformei, la cerere.
  if (user && !existing && (!allowExisting || user.is_superadmin)) {
    throw new HttpError(409, CONT_EXISTENT);
  }

  if (enforceLimit) {
    const { license } = licenseState(orgId);
    if (license) {
      const count = one('SELECT COUNT(*) AS n FROM org_members WHERE org_id = ? AND active = 1', orgId).n;
      if (count >= license.max_teachers) {
        throw new HttpError(409, `Licența școlii permite cel mult ${license.max_teachers} profesori. Cere o licență mai mare.`);
      }
    }
  }

  if (!user) {
    password = tempPassword();
    const r = run(
      'INSERT INTO users (email, name, password_hash, must_change_password) VALUES (?, ?, ?, 1)',
      email,
      name,
      hashPassword(password),
    );
    user = one('SELECT * FROM users WHERE id = ?', Number(r.lastInsertRowid));
  }

  if (existing) {
    run('UPDATE org_members SET active = 1, role = ? WHERE org_id = ? AND user_id = ?', role, orgId, user.id);
  } else {
    run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', orgId, user.id, role);
  }
  log(actorId, orgId, role === 'director' ? 'director adăugat' : 'profesor adăugat', { user: user.name, email });
  return { user, tempPassword: password };
}

module.exports = { addMember, CONT_EXISTENT };
