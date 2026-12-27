'use strict';
// 🧸 Grădinița: datele ei (grupe, copii, prezență, comunicare, meniu). Tabele separate de ale școlii.
const { all, one } = require('./db');
const { HttpError } = require('./auth');

// rolurile din org_members rămân cele de la școală: „director” = directorul grădiniței (sau al școlii, la o structură),
// „profesor” = educatoarea; în pagina grădiniței „profesor” se afișează „Educatoare”.
const ETICHETA_ROL = { director: 'Director', profesor: 'Educatoare', secretariat: 'Secretariat', contabilitate: 'Contabilitate', proiect: 'Personal proiect' };

function gradiniteleMele(user) {
  if (user.is_superadmin) return all("SELECT o.id, o.name, o.city, o.county, o.demo, 'director' AS role FROM organizations o WHERE o.type = 'gradinita' AND o.active = 1 ORDER BY o.name");
  return all(
    `SELECT o.id, o.name, o.city, o.county, o.demo, m.role FROM org_members m JOIN organizations o ON o.id = m.org_id
     WHERE m.user_id = ? AND m.active = 1 AND o.active = 1 AND o.type = 'gradinita' ORDER BY o.name`,
    user.id,
  );
}

/** Grădinița cu acest id, dacă utilizatorul are acces la ea (altfel 404/403). */
function accesGradinita(user, orgId) {
  const o = one("SELECT id, name, city, county, demo FROM organizations WHERE id = ? AND type = 'gradinita' AND active = 1", orgId);
  if (!o) throw new HttpError(404, 'Grădinița nu există.');
  if (user.is_superadmin) return { ...o, role: 'director' };
  const m = one('SELECT role FROM org_members WHERE org_id = ? AND user_id = ? AND active = 1', orgId, user.id);
  if (!m) throw new HttpError(403, 'Nu aveți acces la această grădiniță.');
  return { ...o, role: m.role };
}

module.exports = { ETICHETA_ROL, gradiniteleMele, accesGradinita };
