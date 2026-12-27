'use strict';
// PRIMII: echipa de proiect a școlii. Rolurile sunt cele din cererea de finanțare (secțiunea H.1).
// Directorul (sau coordonatorul de grant) alcătuiește echipa; membrii echipei văd datele PRIMII ale tuturor claselor.
const express = require('express');
const { one, all, run, tx, log } = require('../db');
const { HttpError, requireUser, isOrgAdmin, requireOrgMember, classRights, ePersonal } = require('../auth');
const { className } = require('../domain');
const { str, int, date } = require('../validate');

const router = express.Router();
router.use(requireUser);

const ROLURI = {
  coordonator: 'Coordonator grant',
  financiar: 'Responsabil financiar (contabil)',
  mate: 'Responsabil MATE',
  cadru_didactic: 'Cadru didactic – activități SDS / remediale',
  consilier: 'Consilier școlar / psiholog',
  logoped: 'Logoped / profesor de sprijin',
  raportare: 'Responsabil raportare și evidența grupului-țintă',
  administrativ: 'Personal administrativ (secretar, informatician)',
};

const roluriUser = (orgId, userId) => all('SELECT rol FROM primii_echipa WHERE org_id = ? AND user_id = ?', orgId, userId).map((r) => r.rol);
/** Directorul sau coordonatorul de grant: pot alcătui echipa. */
const poateConduce = (user, orgId) => isOrgAdmin(user, orgId) || roluriUser(orgId, user.id).includes('coordonator');
/** Face parte din echipa PRIMII (vede toate clasele în secțiunea PRIMII). */
const inEchipa = (user, orgId) => isOrgAdmin(user, orgId) || roluriUser(orgId, user.id).length > 0;

router.get('/orgs/:orgId/primii/echipa', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId, { personal: true });
  const membri = all(
    `SELECT u.id, u.name, u.email, m.role FROM org_members m JOIN users u ON u.id = m.user_id
     WHERE m.org_id = ? AND m.active = 1 ORDER BY u.name`, orgId);
  const roluri = new Map();
  for (const r of all('SELECT user_id, rol FROM primii_echipa WHERE org_id = ?', orgId)) {
    if (!roluri.has(r.user_id)) roluri.set(r.user_id, []);
    roluri.get(r.user_id).push(r.rol);
  }
  const conduce = poateConduce(req.user, orgId);
  res.json({
    roluri: ROLURI,
    pot_edita: conduce,
    eu: { in_echipa: inEchipa(req.user, orgId), vede_documente: inEchipa(req.user, orgId) || ePersonal(req.user, orgId), roluri: roluriUser(orgId, req.user.id) },
    membri: membri.map((m) => ({ id: m.id, nume: m.name, email: conduce ? m.email : undefined, rol_scoala: m.role, roluri: roluri.get(m.id) || [] })),
  });
});

router.put('/orgs/:orgId/primii/echipa/:userId', (req, res) => {
  const orgId = Number(req.params.orgId);
  const userId = Number(req.params.userId);
  if (!poateConduce(req.user, orgId)) throw new HttpError(403, 'Doar directorul sau coordonatorul de grant alcătuiesc echipa.');
  if (!one('SELECT 1 AS x FROM org_members WHERE org_id = ? AND user_id = ? AND active = 1', orgId, userId)) throw new HttpError(404, 'Persoana nu face parte din școală. Invit-o întâi în platformă.');
  const noi = [...new Set(Array.isArray(req.body?.roluri) ? req.body.roluri : [])];
  if (noi.some((r) => !ROLURI[r])) throw new HttpError(400, 'Rol necunoscut.');
  // coordonatorul nu își poate lua singur rolul (ca echipa să nu rămână fără cine s-o conducă)
  if (userId === req.user.id && !isOrgAdmin(req.user, orgId) && !noi.includes('coordonator')) throw new HttpError(400, 'Rolul de coordonator îl poate lua doar directorul.');
  tx(() => {
    run('DELETE FROM primii_echipa WHERE org_id = ? AND user_id = ?', orgId, userId);
    for (const r of noi) run('INSERT INTO primii_echipa (org_id, user_id, rol, created_by) VALUES (?, ?, ?, ?)', orgId, userId, r, req.user.id);
  });
  log(req.user.id, orgId, 'echipa PRIMII', { user: userId, roluri: noi.join(', ') || '—' });
  res.json({ roluri: noi });
});


// ---------- documentele proiectului ----------
// Documentele de bază ale proiectului: fiecare are locul lui pe pagină („încărcat” sau „încă neîncărcat”), în ordinea de aici.
// Lista completă vine de la Flavian: un document nou = un rând aici (cheie, iconiță, titlu, ce este;
// „mai_multe: true” când sunt mai multe fișiere la fel de importante, ca anexele). Cheia e și categoria documentului.
const DOCUMENTE_CHEIE = [
  { cheie: 'contract', ico: '📜', titlu: 'Contractul de finanțare', ce: 'Contractul (acordul) de finanțare semnat de școală cu Ministerul Educației și Cercetării.' },
  { cheie: 'anexe', ico: '📎', titlu: 'Anexele contractului', ce: 'Fiecare anexă a contractului, ca fișier separat (de exemplu, Anexa 1, Anexa 2).', mai_multe: true },
  { cheie: 'buget', ico: '💰', titlu: 'Bugetul proiectului', ce: 'Bugetul aprobat. La o rectificare încărcați versiunea nouă; cele vechi rămân în listă.' },
  { cheie: 'grafic', ico: '🗓️', titlu: 'Graficul de activități', ce: 'Calendarul activităților proiectului, pe luni și pe ani școlari.' },
  { cheie: 'cerere', ico: '📝', titlu: 'Cererea de finanțare', ce: 'Cererea de finanțare depusă de școală.' },
];
// celelalte documente (de lucru, fără loc fix), pe categorii
const ALTE_CATEGORII = {
  decizii: 'Decizii (echipa, numiri)',
  procese: 'Procese-verbale',
  prezenta: 'Liste de prezență și registre',
  rapoarte: 'Rapoarte',
  mate: 'MATE și planuri de servicii',
  altele: 'Alte documente',
};
const CATEGORII = Object.fromEntries([...DOCUMENTE_CHEIE.map((d) => [d.cheie, d.titlu]), ...Object.entries(ALTE_CATEGORII)]);
// tipurile primite, după extensie, cu semnătura de la începutul fișierului
const PDF = [0x25, 0x50, 0x44, 0x46];
const ZIP = [0x50, 0x4b, 0x03, 0x04];
const OLE = [0xd0, 0xcf, 0x11, 0xe0];
const TIPURI = {
  pdf: ['application/pdf', PDF],
  docx: ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', ZIP],
  xlsx: ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', ZIP],
  odt: ['application/vnd.oasis.opendocument.text', ZIP],
  ods: ['application/vnd.oasis.opendocument.spreadsheet', ZIP],
  doc: ['application/msword', OLE],
  xls: ['application/vnd.ms-excel', OLE],
};
const MAX_SCOALA = 300 * 1024 * 1024;
/** Spațiul ocupat de școală în PRIMII: documentele proiectului și cererile de documente (modelul și documentul gata). */
const ocupatScoala = (orgId) =>
  one('SELECT COALESCE(SUM(marime), 0) AS n FROM primii_documente WHERE org_id = ? AND sters_la IS NULL', orgId).n +
  one('SELECT COALESCE(SUM(marime + rez_marime), 0) AS n FROM primii_cereri WHERE org_id = ? AND sters_la IS NULL', orgId).n;
/** Fișierul încărcat: numele curățat, tipul după extensie și semnătura de la început (folosit și de 🗄️ Documentele biroului). */
function verificaFisier(buf, numeBrut) {
  if (!buf || !buf.length) throw new HttpError(400, 'Alegeți un fișier.');
  const nume = String(numeBrut || '').replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_').trim().slice(0, 120);
  const ext = (nume.match(/\.([a-z0-9]+)$/i)?.[1] || '').toLowerCase();
  const tip = TIPURI[ext];
  if (!tip) throw new HttpError(400, 'Se pot încărca doar documente PDF, Word sau Excel.');
  if (!tip[1].every((b, i) => buf[i] === b)) throw new HttpError(400, 'Fișierul nu pare să fie un document ' + ext.toUpperCase() + ' valid.');
  return { nume, mime: tip[0] };
}
/** Trimite un document descărcat, ca atașament (nu se deschide în pagină). */
function trimiteDocument(res, d) {
  res.set('Content-Type', d.mime);
  res.set('X-Content-Type-Options', 'nosniff');
  res.set('Cache-Control', 'private, no-store');
  res.set('Content-Disposition', `attachment; filename="${d.nume.replace(/[^\x20-\x7e]/g, '_').replace(/"/g, '')}"; filename*=UTF-8''${encodeURIComponent(d.nume)}`);
  res.send(Buffer.from(d.continut));
}
const docOut = (d) => ({ id: d.id, categorie: d.categorie, titlu: d.titlu, nume: d.nume, marime: d.marime, created_at: d.created_at, de_la: d.de_la || null });

// documentele le văd echipa PRIMII și personalul școlii (secretariat, contabilitate, personalul de proiect)
function cereEchipa(req, orgId) {
  requireOrgMember(req.user, orgId, { personal: true });
  if (!inEchipa(req.user, orgId) && !ePersonal(req.user, orgId)) throw new HttpError(403, 'Documentele proiectului le văd doar membrii echipei PRIMII.');
}

router.get('/orgs/:orgId/primii/documente', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereEchipa(req, orgId);
  const docs = all('SELECT d.id, d.categorie, d.titlu, d.nume, d.marime, d.created_at, d.created_by, u.name AS de_la FROM primii_documente d LEFT JOIN users u ON u.id = d.created_by WHERE d.org_id = ? AND d.sters_la IS NULL ORDER BY d.id DESC', orgId);
  const conduce = poateConduce(req.user, orgId);
  res.json({
    categorii: CATEGORII,
    cheie: DOCUMENTE_CHEIE,
    alte: ALTE_CATEGORII,
    extensii: Object.keys(TIPURI),
    ocupat: ocupatScoala(orgId),
    limita: MAX_SCOALA,
    documente: docs.map((d) => ({ ...docOut(d), poate_sterge: conduce || d.created_by === req.user.id })),
  });
});

router.post('/orgs/:orgId/primii/documente', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereEchipa(req, orgId);
  const buf = Buffer.isBuffer(req.body) ? req.body : null;
  const { nume, mime } = verificaFisier(buf, req.query.nume);
  const categorie = CATEGORII[req.query.categorie] ? String(req.query.categorie) : 'altele';
  const titlu = String(req.query.titlu || '').trim().slice(0, 120) || nume.replace(/\.[^.]+$/, '');
  if (ocupatScoala(orgId) + buf.length > MAX_SCOALA) throw new HttpError(413, 'S-a umplut spațiul pentru documentele proiectului (300 MB). Ștergeți documentele vechi.');
  const r = run('INSERT INTO primii_documente (org_id, categorie, titlu, nume, mime, marime, continut, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', orgId, categorie, titlu, nume, mime, buf.length, buf, req.user.id);
  log(req.user.id, orgId, 'document PRIMII', { document: titlu });
  res.status(201).json({ document: docOut(one('SELECT id, categorie, titlu, nume, marime, created_at FROM primii_documente WHERE id = ?', Number(r.lastInsertRowid))) });
});

router.get('/orgs/:orgId/primii/documente/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereEchipa(req, orgId);
  const d = one('SELECT * FROM primii_documente WHERE id = ? AND org_id = ? AND sters_la IS NULL', Number(req.params.id), orgId);
  if (!d) throw new HttpError(404, 'Documentul nu există.');
  trimiteDocument(res, d);
});

// titlul sau locul documentului (de exemplu, un contract încărcat la „Alte documente” se mută la „Contractul de finanțare”)
router.put('/orgs/:orgId/primii/documente/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereEchipa(req, orgId);
  const d = one('SELECT id, created_by, titlu, categorie FROM primii_documente WHERE id = ? AND org_id = ? AND sters_la IS NULL', Number(req.params.id), orgId);
  if (!d) throw new HttpError(404, 'Documentul nu există.');
  if (!poateConduce(req.user, orgId) && d.created_by !== req.user.id) throw new HttpError(403, 'Puteți schimba doar documentele încărcate de dumneavoastră.');
  const categorie = req.body?.categorie == null ? d.categorie : String(req.body.categorie);
  if (!CATEGORII[categorie]) throw new HttpError(400, 'Alegeți locul documentului.');
  const titlu = req.body?.titlu == null ? d.titlu : str(req.body.titlu, 'Titlul', { max: 120 });
  run('UPDATE primii_documente SET categorie = ?, titlu = ? WHERE id = ?', categorie, titlu, d.id);
  log(req.user.id, orgId, 'document PRIMII schimbat', { document: titlu, categorie: CATEGORII[categorie] });
  res.json({ ok: true });
});

router.delete('/orgs/:orgId/primii/documente/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereEchipa(req, orgId);
  const d = one('SELECT id, created_by, titlu FROM primii_documente WHERE id = ? AND org_id = ? AND sters_la IS NULL', Number(req.params.id), orgId);
  if (!d) throw new HttpError(404, 'Documentul nu există.');
  if (!poateConduce(req.user, orgId) && d.created_by !== req.user.id) throw new HttpError(403, 'Puteți șterge doar documentele încărcate de dumneavoastră.');
  // ștergem conținutul (ca să elibereze spațiul), păstrăm urma în jurnal
  run("UPDATE primii_documente SET sters_la = datetime('now'), continut = X'', marime = 0 WHERE id = ?", d.id);
  log(req.user.id, orgId, 'document PRIMII șters', { document: d.titlu });
  res.json({ ok: true });
});

// ---------- activitățile cu elevii și evidența pe elev ----------
// tag-urile corespund categoriilor de intervenții din proiect (răspunsul 57 din „Întrebări și răspunsuri”);
// nomenclatorul final vine de la minister, așa că le ținem într-un singur loc
const TAGURI = {
  remediale: 'Activități remediale',
  sds: '„Școala după Școală”',
  individual: 'Intervenții individualizate (terapii, logopedie)',
  consiliere: 'Consiliere și dezvoltare socio-emoțională',
  excursii: 'Excursii, tabere, vizite',
  extracurricular: 'Activități extracurriculare',
  hrana: 'Hrană',
  bunuri: 'Rechizite și alte bunuri și servicii',
  parinti: 'Consiliere și educație parentală',
  altele: 'Alte măsuri de sprijin',
};
const json = (v, d) => {
  try {
    return v ? JSON.parse(v) : d;
  } catch {
    return d;
  }
};
/** Anul școlar al unei zile: „2026-2027” (de la 1 septembrie). */
const anScolar = (zi) => {
  const [y, m] = zi.split('-').map(Number);
  return m >= 9 ? `${y}-${y + 1}` : `${y - 1}-${y}`;
};
const intervalAn = (an) => {
  const y = Number(String(an).slice(0, 4));
  return [`${y}-09-01`, `${y + 1}-08-31`];
};

/** Clasele de primar pe care le vede omul în PRIMII: echipa – toate; ceilalți – ale lor. */
function claseVazute(user, orgId) {
  const echipa = inEchipa(user, orgId);
  return all('SELECT c.*, COALESCE(s.structura, \'\') AS structura FROM classes c LEFT JOIN primii_structuri s ON s.class_id = c.id WHERE c.org_id = ? AND c.active = 1 AND c.grade BETWEEN 0 AND 4 ORDER BY c.grade, c.letter', orgId)
    .filter((c) => echipa || classRights(user, c).access);
}
const activitateOut = (a, user, conduce) => ({
  id: a.id, class_id: a.class_id, tag: a.tag, titlu: a.titlu, zi: a.zi, minute: a.minute, participanti: json(a.participanti, []), parinti: a.parinti,
  responsabil: a.responsabil, note: a.note, poate_edita: conduce || a.created_by === user.id,
});

router.get('/orgs/:orgId/primii/evidenta', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId);
  const an = /^\d{4}-\d{4}$/.test(String(req.query.an || '')) ? String(req.query.an) : anScolar(new Date().toISOString().slice(0, 10));
  const [de, pana] = intervalAn(an);
  const clase = claseVazute(req.user, orgId);
  const ids = clase.map((c) => c.id);
  const conduce = poateConduce(req.user, orgId);
  const semne = ids.map(() => '?').join(',') || 'NULL';
  const elevi = ids.length ? all(`SELECT id, first_name, last_name, class_id FROM students WHERE active = 1 AND class_id IN (${semne}) ORDER BY last_name, first_name`, ...ids) : [];
  const activitati = ids.length ? all(`SELECT * FROM primii_activitati WHERE org_id = ? AND sters_la IS NULL AND zi BETWEEN ? AND ? AND class_id IN (${semne}) ORDER BY zi DESC, id DESC`, orgId, de, pana, ...ids) : [];
  // ședințele de la orele remediale (ÎR) intră singure în evidență, ca „activități remediale”
  const sedinte = ids.length ? all(`SELECT s.zi, s.tema, s.prezenti, g.class_id, g.nume FROM ir_sedinte s JOIN ir_grupe g ON g.id = s.grupa_id WHERE g.class_id IN (${semne}) AND s.zi BETWEEN ? AND ? ORDER BY s.zi DESC`, ...ids, de, pana) : [];
  const pe = new Map(elevi.map((e) => [e.id, {}]));
  const adauga = (sid, tag, minute) => {
    const o = pe.get(sid);
    if (!o) return;
    o[tag] = o[tag] || { n: 0, minute: 0 };
    o[tag].n++;
    o[tag].minute += minute;
  };
  for (const a of activitati) for (const sid of json(a.participanti, [])) adauga(sid, a.tag, a.minute);
  for (const s of sedinte) for (const sid of json(s.prezenti, [])) adauga(sid, 'remediale', 45);
  res.json({
    an,
    ani: [...new Set([an, anScolar(new Date().toISOString().slice(0, 10)), ...all('SELECT DISTINCT zi FROM primii_activitati WHERE org_id = ? AND sters_la IS NULL', orgId).map((r) => anScolar(r.zi))])].sort().reverse(),
    taguri: TAGURI,
    in_echipa: inEchipa(req.user, orgId),
    pot_conduce: conduce,
    clase: clase.map((c) => ({ id: c.id, nume: className(c), grade: c.grade, structura: c.structura })),
    elevi: elevi.map((e) => ({ id: e.id, nume: `${e.first_name} ${e.last_name}`.trim(), class_id: e.class_id, tag: pe.get(e.id) })),
    activitati: activitati.map((a) => activitateOut(a, req.user, conduce)),
    sedinte_ir: sedinte.map((s) => ({ zi: s.zi, class_id: s.class_id, grupa: s.nume, tema: s.tema, prezenti: json(s.prezenti, []).length })),
  });
});

function citesteActivitate(req, orgId) {
  const b = req.body || {};
  const cls = one('SELECT * FROM classes WHERE id = ? AND org_id = ? AND active = 1', Number(b.class_id), orgId);
  if (!cls) throw new HttpError(400, 'Alegeți clasa.');
  if (!inEchipa(req.user, orgId) && !classRights(req.user, cls).access) throw new HttpError(403, 'Nu aveți acces la această clasă.');
  const tag = String(b.tag || '');
  if (!TAGURI[tag]) throw new HttpError(400, 'Alegeți tipul activității.');
  const zi = date(b.zi, 'Data');
  if (zi > new Date().toISOString().slice(0, 10)) throw new HttpError(400, 'Data nu poate fi în viitor.');
  const elevi = all('SELECT id FROM students WHERE class_id = ? AND active = 1', cls.id).map((x) => x.id);
  const participanti = [...new Set((Array.isArray(b.participanti) ? b.participanti : []).map(Number))].filter((id) => elevi.includes(id));
  const parinti = b.parinti == null || b.parinti === '' ? 0 : int(b.parinti, 'Numărul de părinți', { min: 0, max: 500 });
  if (!participanti.length && !parinti) throw new HttpError(400, 'Bifați copiii care au participat.');
  return {
    class_id: cls.id, tag, zi, participanti, parinti,
    titlu: str(b.titlu, 'Ce ați făcut', { max: 150 }),
    minute: b.minute == null || b.minute === '' ? 0 : int(b.minute, 'Durata', { min: 0, max: 7 * 24 * 60 }),
    responsabil: str(b.responsabil, 'Cine a ținut activitatea', { required: false, max: 120 }) || '',
    note: str(b.note, 'Observații', { required: false, max: 500 }) || '',
  };
}

router.post('/orgs/:orgId/primii/activitati', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId);
  const a = citesteActivitate(req, orgId);
  const r = run('INSERT INTO primii_activitati (org_id, class_id, tag, titlu, zi, minute, participanti, parinti, responsabil, note, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    orgId, a.class_id, a.tag, a.titlu, a.zi, a.minute, JSON.stringify(a.participanti), a.parinti, a.responsabil, a.note, req.user.id);
  log(req.user.id, orgId, 'activitate PRIMII', { activitate: a.titlu, tip: TAGURI[a.tag] });
  res.status(201).json({ activitate: activitateOut(one('SELECT * FROM primii_activitati WHERE id = ?', Number(r.lastInsertRowid)), req.user, poateConduce(req.user, orgId)) });
});

function activitateaMea(req) {
  const a = one('SELECT * FROM primii_activitati WHERE id = ? AND sters_la IS NULL', Number(req.params.id));
  if (!a) throw new HttpError(404, 'Activitatea nu există.');
  requireOrgMember(req.user, a.org_id);
  if (!poateConduce(req.user, a.org_id) && a.created_by !== req.user.id) throw new HttpError(403, 'Puteți schimba doar activitățile trecute de dumneavoastră.');
  return a;
}
router.put('/primii/activitati/:id', (req, res) => {
  const vechi = activitateaMea(req);
  const a = citesteActivitate(req, vechi.org_id);
  run("UPDATE primii_activitati SET class_id = ?, tag = ?, titlu = ?, zi = ?, minute = ?, participanti = ?, parinti = ?, responsabil = ?, note = ? WHERE id = ?",
    a.class_id, a.tag, a.titlu, a.zi, a.minute, JSON.stringify(a.participanti), a.parinti, a.responsabil, a.note, vechi.id);
  res.json({ activitate: activitateOut(one('SELECT * FROM primii_activitati WHERE id = ?', vechi.id), req.user, poateConduce(req.user, vechi.org_id)) });
});
router.delete('/primii/activitati/:id', (req, res) => {
  const a = activitateaMea(req);
  run("UPDATE primii_activitati SET sters_la = datetime('now') WHERE id = ?", a.id);
  log(req.user.id, a.org_id, 'activitate PRIMII ștearsă', { activitate: a.titlu });
  res.json({ ok: true });
});

router.put('/orgs/:orgId/primii/structuri/:classId', (req, res) => {
  const orgId = Number(req.params.orgId);
  if (!poateConduce(req.user, orgId)) throw new HttpError(403, 'Structurile le stabilesc directorul sau coordonatorul de grant.');
  const cls = one('SELECT id FROM classes WHERE id = ? AND org_id = ?', Number(req.params.classId), orgId);
  if (!cls) throw new HttpError(404, 'Clasa nu există.');
  const structura = str(req.body?.structura, 'Structura', { required: false, max: 120 }) || '';
  run('INSERT INTO primii_structuri (class_id, structura) VALUES (?, ?) ON CONFLICT (class_id) DO UPDATE SET structura = excluded.structura', cls.id, structura);
  res.json({ structura });
});

module.exports = { router, ROLURI, CATEGORII, DOCUMENTE_CHEIE, ALTE_CATEGORII, TAGURI, inEchipa, poateConduce, cereEchipa, verificaFisier, trimiteDocument, TIPURI, MAX_SCOALA, ocupatScoala };
