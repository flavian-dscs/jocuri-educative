'use strict';
// 🌉 „Azi la grădiniță” (J6, docs/analiza-piata/jocuri-3-6.md, propunerea #10): puntea grădiniță → acasă pentru cei de 3–6 ani.
// Părintele lipește în aplicația de acasă (⚙️ setările copilului mic, după PIN) linkul paginii copilului de la grădiniță
// (același link personal ca la after-school, /gradinita/p/<cod>), vede al cui e (prenumele, grupa, grădinița) și bifează
// acordul. De atunci, ecranul copilului arată „Azi la grădiniță”: tema săptămânii din planul grupei și ziua (luni–vineri),
// cu 1–2 activități de acasă pe aceeași temă. Părintele o desface oricând.
// Ce trece de la grădiniță spre acasă: DOAR tema săptămânii (id, emoji, titlu) și numărul zilei. Nimic despre alți copii,
// prezență, rapoarte, plăți sau mesaje; grădinița nu vede nimic din aplicația de acasă (nici că familia s-a legat).
// Spre deosebire de after-school, aici nu e niciun cod de Premium (SARCINI.md: puntea cu cod nu se dă încă grădinițelor).
// Totul e ascuns cât timp `ACASA_MICI` e oprit (și cât pagina grădiniței e închisă).
const { db, one, all, run } = require('./db');
const { HttpError } = require('./auth');
const Produse = require('./produse');
const G = require('./gradinita');
const Plan = require('./plan-gradinita');
const I = require('./idei-gradinita');

db.exec(`CREATE TABLE IF NOT EXISTS mici_gradinita (
  student_id  INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  gr_copil_id INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  parent_id   INTEGER NOT NULL REFERENCES parents(id) ON DELETE CASCADE,
  acord_la    TEXT NOT NULL DEFAULT (datetime('now'))
)`);

const pornit = () => Produse.pornit('acasa_mici');
const TOKEN = /([A-Za-z0-9_-]{20,40})\/?\s*$/;
/** Copilul de la grădiniță din link (doar grădinițe deschise; after-school-ul are puntea lui, cu cod). */
function dinLink(link) {
  const m = String(link || '').trim().match(TOKEN);
  const c = m ? G.copilDupaToken(m[1], 'gradinita') : null;
  if (!c || !(Produse.pornit('gradinita') || c.demo)) throw new HttpError(404, 'Nu am găsit copilul. Lipiți linkul întreg al paginii de la grădiniță (cel primit de la educatoare).');
  return c;
}
const deschis = () => {
  if (!pornit()) throw new HttpError(403, 'Varianta pentru 3–6 ani nu este deschisă încă.');
};
const eMic = (s) => {
  if (!Produse.esteMic(s)) throw new HttpError(400, 'Legătura cu grădinița este pentru copiii de 3–6 ani.');
};

/** Ziua săptămânii la grădiniță: 1 (luni) … 5 (vineri); null în weekend. */
function ziDin(zi = G.azi()) {
  const d = new Date(`${zi}T12:00:00Z`).getUTCDay();
  return d >= 1 && d <= 5 ? d : null;
}

/** Pentru părinte (setări): de ce grădiniță e legat copilul (prenumele de acolo, grupa, grădinița); null dacă nu e. */
function legatura(studentId) {
  if (!pornit()) return null;
  const r = one(`SELECT k.acord_la, c.prenume, g.nume AS grupa, o.name AS gradinita FROM mici_gradinita k JOIN gr_copii c ON c.id = k.gr_copil_id
                 JOIN organizations o ON o.id = c.org_id LEFT JOIN gr_grupe g ON g.id = c.grupa_id WHERE k.student_id = ? AND c.activ = 1`, studentId);
  return r ? { prenume: r.prenume, grupa: r.grupa || '', gradinita: r.gradinita, acord_la: r.acord_la } : null;
}

/** Verifică linkul (fără să lege nimic) sau leagă, doar cu acordul bifat de părinte. */
function leaga(parent, s, b = {}) {
  deschis();
  eMic(s);
  const c = dinLink(b.link);
  const cine = { prenume: c.prenume, grupa: c.grupa_nume || '', gradinita: c.gradinita };
  if (b.doar_verifica) return { copil: cine };
  if (b.acord !== true) throw new HttpError(400, 'Bifați acordul: aplicația primește de la grădiniță doar tema zilei.');
  run(`INSERT INTO mici_gradinita (student_id, gr_copil_id, parent_id) VALUES (?, ?, ?)
       ON CONFLICT (student_id) DO UPDATE SET gr_copil_id = excluded.gr_copil_id, parent_id = excluded.parent_id, acord_la = datetime('now')`, s.id, c.id, parent.id);
  return { legat: legatura(s.id) };
}
function dezleaga(s) {
  run('DELETE FROM mici_gradinita WHERE student_id = ?', s.id);
  return { legat: null };
}

/**
 * Ce primește ecranul copilului: tema săptămânii grupei (din „🗓️ Anul grupei”) și ziua. Nimic altceva.
 * null: comutatorul e oprit, copilul nu e legat, grădinița e închisă sau grupa nu are o săptămână pusă.
 */
function pentruCopil(studentId, zi = G.azi()) {
  if (!pornit()) return null;
  const r = one(`SELECT c.grupa_id, o.demo FROM mici_gradinita k JOIN gr_copii c ON c.id = k.gr_copil_id JOIN organizations o ON o.id = c.org_id
                 WHERE k.student_id = ? AND c.activ = 1 AND o.active = 1 AND o.type = 'gradinita'`, studentId);
  if (!r || !r.grupa_id || !(Produse.pornit('gradinita') || r.demo)) return null;
  const s = Plan.pentruParinte(r.grupa_id);
  if (!s?.id) return null;
  return { saptamana: { id: s.id, emoji: s.emoji, titlu: s.titlu }, zi: ziDinProgram(r.grupa_id, s.id, zi) };
}

// 🗓️ Ziua exactă din program (SARCINI r. 457): dacă educatoarea bifează în „🗓️ Anul grupei” activitățile făcute, acasă apare
// ziua la care a ajuns grupa, nu ziua din calendar. Azi a bifat activități din săptămână: ziua lor (cea mai mare). Altfel, după
// bifele din ultimele 14 zile: ziua de după ultima bifată, dar niciodată înaintea calendarului (o zi sărită o ține în urmă,
// una nebifată nu o duce înainte). Fără bife: ziua din calendar. În weekend: null.
const ziRo = (utc) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(`${String(utc).replace(' ', 'T')}Z`));
function ziDinProgram(grupaId, saptamanaId, zi = G.azi()) {
  const d = ziDin(zi);
  if (!d) return null;
  const ziAct = new Map((I.PLANURI[saptamanaId]?.zile || []).flatMap((z) => z.activitati.map((a) => [a.id, z.zi])));
  if (!ziAct.size) return d;
  const bife = all(`SELECT activitate_id, facut_la FROM gr_plan_bife WHERE grupa_id = ? AND facut_la >= datetime('now', '-14 days')`, grupaId)
    .filter((b) => ziAct.has(b.activitate_id)).map((b) => ({ zi: ziAct.get(b.activitate_id), azi: ziRo(b.facut_la) === zi, viitor: ziRo(b.facut_la) > zi }))
    .filter((b) => !b.viitor);
  const azi = bife.filter((b) => b.azi);
  if (azi.length) return Math.max(...azi.map((b) => b.zi));
  return bife.length ? Math.min(d, Math.max(...bife.map((b) => b.zi)) + 1) : d;
}

module.exports = { legatura, leaga, dezleaga, pentruCopil, ziDin, ziDinProgram };
