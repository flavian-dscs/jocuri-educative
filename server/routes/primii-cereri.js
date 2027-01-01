'use strict';
// PRIMII, „📄 Documente pregătite” (la administratori: „🤖 Documente generate”): deschisă pentru toate școlile (Flavian,
// 01.01.2027, fără cost pe cerere deocamdată). Școala (echipa PRIMII, directorul, personalul de proiect) trimite modelul (draftul)
// unui document de care are nevoie și scrie ce trebuie să iasă; echipa platformei (administratorii, din 🎯 Cereri PRIMII)
// descarcă modelul și documentele proiectului școlii, pregătește documentul și îl încarcă înapoi.
// Ciorna cu Claude (server/primii-generare.js) o pornesc DOAR administratorii platformei; școala nu are niciun buton
// de AI și nu vede niciodată ciorna (doar documentul gata, după „✅ Trimite școlii” sau încărcarea manuală).
// Aceleași fișiere și limite ca la documentele proiectului: PDF, Word, Excel, 15 MB, 300 MB pe școală (în total).
const express = require('express');
const { one, all, run, log } = require('../db');
const { HttpError, requireUser, requireSuperadmin } = require('../auth');
const { str } = require('../validate');
const { cereEchipa, poateConduce, verificaFisier, trimiteDocument, TIPURI, MAX_SCOALA, ocupatScoala } = require('./primii');
const generare = require('../primii-generare');

const STARI = { trimis: 'Trimis', in_lucru: 'În lucru', gata: 'Gata' };

// La fiecare cerere nouă, echipa platformei primește un email (Flavian, 23 dec.), pe lângă numărul din meniu.
// Adresa: EMAIL_ECHIPA (ca la alertele cu școli noi), altfel adresa de contact.
const CONTACT = 'contact@digitalitysmart.ro';
function anuntaEchipa(req, orgId, c) {
  const E = require('../email');
  const org = one('SELECT name, city, county FROM organizations WHERE id = ?', orgId) || {};
  const adr = (process.env.PUBLIC_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
  const subiect = `Cerere nouă PRIMII: ${c.titlu} (${org.name || 'școală'})`;
  const html = `<p><b>${E.esc(org.name || '')}</b>${org.city ? `<br>${E.esc(org.city)}, județul ${E.esc(org.county || '')}` : ''}</p>`
    + `<p>Documentul cerut: <b>${E.esc(c.titlu)}</b></p>${c.nota ? `<p>Ce trebuie să conțină: ${E.esc(c.nota)}</p>` : ''}`
    + `<p>Modelul trimis: ${E.esc(c.nume)} · de la ${E.esc(c.de_la || '')}</p>`;
  E.trimite({ to: process.env.EMAIL_ECHIPA || CONTACT, subject: subiect, html: E.sablon('Cerere nouă de document PRIMII', html, `${adr}/platforma/primii`, 'Vezi cererile PRIMII'), text: html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ') }).catch(() => {});
}

const COLOANE = `c.id, c.org_id, c.titlu, c.nota, c.nume, c.marime, c.stare, c.raspuns, c.rez_nume, c.rez_marime, c.rez_at,
  c.created_by, c.created_at, c.actualizat_la, u.name AS de_la`;
const cerereOut = (c) => ({
  id: c.id, titlu: c.titlu, nota: c.nota, nume: c.nume, marime: c.marime, stare: c.stare, raspuns: c.raspuns,
  rezultat: c.rez_nume ? { nume: c.rez_nume, marime: c.rez_marime, la: c.rez_at } : null,
  created_at: c.created_at, actualizat_la: c.actualizat_la, de_la: c.de_la || null,
});

// ---------- școala ----------
const router = express.Router();
router.use(requireUser);

const cerereaScolii = (req, orgId) => {
  const c = one('SELECT * FROM primii_cereri WHERE id = ? AND org_id = ? AND sters_la IS NULL', Number(req.params.id), orgId);
  if (!c) throw new HttpError(404, 'Cererea nu există.');
  return c;
};

router.get('/orgs/:orgId/primii/cereri', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereEchipa(req, orgId);
  const conduce = poateConduce(req.user, orgId);
  const cereri = all(`SELECT ${COLOANE} FROM primii_cereri c LEFT JOIN users u ON u.id = c.created_by WHERE c.org_id = ? AND c.sters_la IS NULL ORDER BY c.id DESC`, orgId);
  res.json({
    stari: STARI,
    ai_activ: false, // școala nu are niciun buton de AI: ciorna o pornesc doar administratorii platformei (🎯 Cereri PRIMII)
    extensii: Object.keys(TIPURI),
    ocupat: ocupatScoala(orgId),
    limita: MAX_SCOALA,
    cereri: cereri.map((c) => ({ ...cerereOut(c), poate_retrage: c.stare === 'trimis' && (conduce || c.created_by === req.user.id) })),
  });
});

// modelul vine ca fișier (application/octet-stream, antetul X-Incarcare), titlul și nota în adresă
router.post('/orgs/:orgId/primii/cereri', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereEchipa(req, orgId);
  const titlu = str(req.query.titlu, 'Ce document vă trebuie', { max: 150 });
  const nota = str(req.query.nota, 'Ce trebuie să conțină', { required: false, max: 1000 }) || '';
  const buf = Buffer.isBuffer(req.body) ? req.body : null;
  const { nume, mime } = verificaFisier(buf, req.query.nume);
  if (ocupatScoala(orgId) + buf.length > MAX_SCOALA) throw new HttpError(413, 'S-a umplut spațiul pentru documentele proiectului (300 MB). Ștergeți documentele vechi.');
  const r = run('INSERT INTO primii_cereri (org_id, titlu, nota, nume, mime, marime, continut, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', orgId, titlu, nota, nume, mime, buf.length, buf, req.user.id);
  log(req.user.id, orgId, 'cerere de document PRIMII', { document: titlu });
  const c = one(`SELECT ${COLOANE} FROM primii_cereri c LEFT JOIN users u ON u.id = c.created_by WHERE c.id = ?`, Number(r.lastInsertRowid));
  anuntaEchipa(req, orgId, c);
  res.status(201).json({ cerere: cerereOut(c) });
});

router.get('/orgs/:orgId/primii/cereri/:id/model', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereEchipa(req, orgId);
  trimiteDocument(res, cerereaScolii(req, orgId));
});

router.get('/orgs/:orgId/primii/cereri/:id/rezultat', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereEchipa(req, orgId);
  const c = cerereaScolii(req, orgId);
  if (c.stare !== 'gata' || !c.rez_nume) throw new HttpError(404, 'Documentul nu este încă gata.');
  trimiteDocument(res, { nume: c.rez_nume, mime: c.rez_mime, continut: c.rez_continut });
});

// retragerea: doar cât timp nu a început nimeni lucrul la ea
router.delete('/orgs/:orgId/primii/cereri/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereEchipa(req, orgId);
  const c = cerereaScolii(req, orgId);
  if (!poateConduce(req.user, orgId) && c.created_by !== req.user.id) throw new HttpError(403, 'Puteți retrage doar cererile trimise de dumneavoastră.');
  if (c.stare !== 'trimis') throw new HttpError(409, 'Echipa sKOOLplay lucrează deja la această cerere; nu mai poate fi retrasă.');
  run("UPDATE primii_cereri SET sters_la = datetime('now'), continut = X'', marime = 0, ciorna_continut = NULL, ciorna_marime = 0 WHERE id = ?", c.id);
  log(req.user.id, orgId, 'cerere de document PRIMII retrasă', { document: c.titlu });
  res.json({ ok: true });
});

// ---------- administratorii platformei (🎯 Cereri PRIMII) ----------
const admin = express.Router();
admin.use('/primii', requireUser, requireSuperadmin); // doar pe adresele lui (routerul stă sub /api/platform, lângă altele)

const cerereaOricui = (id) => {
  const c = one('SELECT * FROM primii_cereri WHERE id = ? AND sters_la IS NULL', Number(id));
  if (!c) throw new HttpError(404, 'Cererea nu există.');
  return c;
};

admin.get('/primii/cereri/numar', (_req, res) => {
  res.json({ noi: one("SELECT COUNT(*) AS n FROM primii_cereri WHERE sters_la IS NULL AND stare = 'trimis'").n });
});

admin.get('/primii/cereri', (req, res) => {
  const stare = STARI[req.query.stare] ? String(req.query.stare) : null;
  const cereri = all(
    `SELECT ${COLOANE}, o.name AS scoala, o.city AS localitate,
       c.ciorna_nume, c.ciorna_marime, c.ciorna_la, c.generare_stare, c.generare_eroare, c.generare_la, c.generare_note,
       (SELECT COUNT(*) FROM primii_documente d WHERE d.org_id = c.org_id AND d.sters_la IS NULL) AS documente
     FROM primii_cereri c JOIN organizations o ON o.id = c.org_id LEFT JOIN users u ON u.id = c.created_by
     WHERE c.sters_la IS NULL ${stare ? 'AND c.stare = ?' : ''} ORDER BY CASE c.stare WHEN 'trimis' THEN 0 WHEN 'in_lucru' THEN 1 ELSE 2 END, c.id DESC`,
    ...(stare ? [stare] : []));
  const numar = Object.fromEntries(Object.keys(STARI).map((k) => [k, 0]));
  for (const r of all('SELECT stare, COUNT(*) AS n FROM primii_cereri WHERE sters_la IS NULL GROUP BY stare')) numar[r.stare] = r.n;
  res.json({
    stari: STARI,
    numar,
    ai_activ: generare.activa(),
    ai: generare.stareAI(),
    cereri: cereri.map((c) => ({ ...cerereOut(c), ...generare.pentruAdmin(c), org_id: c.org_id, scoala: c.scoala, localitate: c.localitate, documente: c.documente })),
  });
});

admin.get('/primii/cereri/:id/model', (req, res) => trimiteDocument(res, cerereaOricui(req.params.id)));

admin.get('/primii/cereri/:id/rezultat', (req, res) => {
  const c = cerereaOricui(req.params.id);
  if (!c.rez_nume) throw new HttpError(404, 'Documentul gata nu a fost încă încărcat.');
  trimiteDocument(res, { nume: c.rez_nume, mime: c.rez_mime, continut: c.rez_continut });
});

// starea și răspunsul pentru școală („Gata” doar cu documentul încărcat)
admin.put('/primii/cereri/:id', (req, res) => {
  const c = cerereaOricui(req.params.id);
  const stare = req.body?.stare == null ? c.stare : String(req.body.stare);
  if (!STARI[stare]) throw new HttpError(400, 'Stare necunoscută.');
  if (stare === 'gata' && !c.rez_nume) throw new HttpError(400, 'Încărcați întâi documentul gata.');
  const raspuns = req.body?.raspuns == null ? c.raspuns : str(req.body.raspuns, 'Mesajul pentru școală', { required: false, max: 1000 }) || '';
  run("UPDATE primii_cereri SET stare = ?, raspuns = ?, actualizat_la = datetime('now') WHERE id = ?", stare, raspuns, c.id);
  log(req.user.id, c.org_id, 'cerere de document PRIMII: stare', { document: c.titlu, stare: STARI[stare] });
  res.json({ ok: true, stare });
});

// documentul gata (fișierul ca atare, ca la încărcarea școlii); cererea trece la „Gata”
admin.post('/primii/cereri/:id/rezultat', (req, res) => {
  const c = cerereaOricui(req.params.id);
  const buf = Buffer.isBuffer(req.body) ? req.body : null;
  const { nume, mime } = verificaFisier(buf, req.query.nume);
  run("UPDATE primii_cereri SET rez_nume = ?, rez_mime = ?, rez_marime = ?, rez_continut = ?, rez_by = ?, rez_at = datetime('now'), stare = 'gata', actualizat_la = datetime('now') WHERE id = ?",
    nume, mime, buf.length, buf, req.user.id, c.id);
  log(req.user.id, c.org_id, 'cerere de document PRIMII: document gata', { document: c.titlu, fisier: nume });
  res.status(201).json({ ok: true, stare: 'gata', rezultat: { nume, marime: buf.length } });
});

// 🤖 ciorna cu Claude: pornește în fundal (202); pagina întreabă starea până se termină. Fără cheie: 503, nu se trimite nimic.
admin.post('/primii/cereri/:id/genereaza', (req, res) => {
  const r = generare.porneste(req.params.id, req.user.id);
  res.status(202).json({ ok: true, generare: r });
});

// starea generării unei cereri (pentru pagina care așteaptă)
admin.get('/primii/cereri/:id/generare', (req, res) => {
  const c = cerereaOricui(req.params.id);
  res.json({ stare: c.stare, ...generare.pentruAdmin(c) });
});

admin.get('/primii/cereri/:id/ciorna', (req, res) => {
  const c = cerereaOricui(req.params.id);
  if (!c.ciorna_nume) throw new HttpError(404, 'Nu există o ciornă pentru această cerere.');
  trimiteDocument(res, { nume: c.ciorna_nume, mime: c.ciorna_mime, continut: c.ciorna_continut });
});

// „✅ Trimite școlii”: ciorna verificată devine documentul gata (ca la încărcarea manuală), cererea trece la „Gata”
admin.post('/primii/cereri/:id/ciorna/trimite', (req, res) => {
  const c = cerereaOricui(req.params.id);
  if (!c.ciorna_nume || !c.ciorna_continut) throw new HttpError(404, 'Nu există o ciornă pentru această cerere.');
  if (c.generare_stare === 'lucru') throw new HttpError(409, 'Se generează o ciornă nouă. Așteptați să se termine.');
  run("UPDATE primii_cereri SET rez_nume = ?, rez_mime = ?, rez_marime = ?, rez_continut = ?, rez_by = ?, rez_at = datetime('now'), stare = 'gata', actualizat_la = datetime('now') WHERE id = ?",
    c.ciorna_nume, c.ciorna_mime, c.ciorna_marime, c.ciorna_continut, req.user.id, c.id);
  log(req.user.id, c.org_id, 'cerere de document PRIMII: document gata', { document: c.titlu, fisier: c.ciorna_nume, din: 'ciorna AI' });
  res.json({ ok: true, stare: 'gata', rezultat: { nume: c.ciorna_nume, marime: c.ciorna_marime } });
});

module.exports = { router, admin, STARI };
