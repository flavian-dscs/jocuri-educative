'use strict';
// „Invită un coleg”: un învățător trimite un link unui coleg din altă școală. Colegul își face singur contul,
// iar școala lui primește perioada gratuită pentru școli (45 de zile, până la 6 învățători; vezi scoli.js).
// Linkul merge o singură dată, 30 de zile.
const crypto = require('node:crypto');
const express = require('express');
const { one, all, run, tx, log, db } = require('./db');
const { HttpError, requireUser, hashPassword, validatePassword, createSession } = require('./auth');
const { str, email: emailValid } = require('./validate');
const E = require('./email');

db.exec(`CREATE TABLE IF NOT EXISTS invitatii (
  token       TEXT PRIMARY KEY,
  de_la       INTEGER REFERENCES users(id) ON DELETE CASCADE,
  org_de_la   INTEGER REFERENCES organizations(id) ON DELETE SET NULL,
  email       TEXT NOT NULL,
  nume        TEXT,
  creata_la   TEXT NOT NULL DEFAULT (datetime('now')),
  expira_la   TEXT NOT NULL,
  folosita_la TEXT,
  org_noua    INTEGER REFERENCES organizations(id) ON DELETE SET NULL
)`);

const ZILE_VALABILA = 30;
const ZILE_INCERCARE = require('./scoli').ZILE_GRATUIT;
const MAX_PE_LUNA = 10;
const adresa = (req) => (process.env.PUBLIC_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
const azi = () => new Date().toISOString().slice(0, 10);
const plusZile = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);

function valida(token) {
  const i = one('SELECT * FROM invitatii WHERE token = ?', String(token || ''));
  if (!i) throw new HttpError(404, 'Invitația nu există. Verificați linkul primit.');
  if (i.folosita_la) throw new HttpError(410, 'Invitația a fost deja folosită. Intrați în cont cu emailul și parola alese.');
  if (i.expira_la < azi()) throw new HttpError(410, 'Invitația a expirat. Rugați-l pe colegul dumneavoastră să vă trimită alta.');
  return i;
}

// ---------- profesorul care invită ----------
const prof = express.Router();
prof.get('/invitatii', requireUser, (req, res) => {
  const lista = all('SELECT token, email, nume, creata_la, expira_la, folosita_la FROM invitatii WHERE de_la = ? ORDER BY creata_la DESC LIMIT 50', req.user.id);
  res.json({
    // cu emailul pornit, linkul îl primește doar colegul (pe email): așa știm că adresa e a lui
    invitatii: lista.map(({ token, ...i }) => ({ ...i, stare: i.folosita_la ? 'acceptata' : i.expira_la < azi() ? 'expirata' : 'trimisa', link: i.folosita_la || E.configurat() ? null : `${adresa(req)}/invitatie/${token}` })),
    ramase: Math.max(0, MAX_PE_LUNA - one("SELECT COUNT(*) AS n FROM invitatii WHERE de_la = ? AND creata_la >= datetime('now', '-30 days')", req.user.id).n),
    email: E.configurat(),
  });
});

/**
 * Invitația (un link, o singură dată, 30 de zile). „centru”: 🎒 after-school-ul care invită învățătoarea unui copil
 * (Invită învățătoarea, P1-5): același link și aceeași perioadă gratuită pentru școală, alt text în email.
 * Întoarce { link, trimis } (linkul doar când emailurile nu sunt pornite).
 */
async function invita(req, { email: emailBrut, nume: numeBrut, centru = null }) {
  const email = emailValid(emailBrut, centru ? 'Emailul învățătoarei' : 'Emailul colegului');
  const nume = str(numeBrut, centru ? 'Numele învățătoarei' : 'Numele colegului', { required: false, max: 100 }) || null;
  if (one('SELECT id FROM users WHERE email = ?', email)) throw new HttpError(409, centru ? 'Învățătoarea are deja cont pe platformă: școala ei folosește sKOOLplay. Familia poate lega copilul din pagina ei de after-school.' : 'Colegul are deja cont pe platformă. Îl poate adăuga directorul școlii lui.');
  const recente = one("SELECT COUNT(*) AS n FROM invitatii WHERE de_la = ? AND creata_la >= datetime('now', '-30 days')", req.user.id).n;
  if (recente >= MAX_PE_LUNA) throw new HttpError(429, `Puteți trimite cel mult ${MAX_PE_LUNA} invitații în 30 de zile.`);
  if (one("SELECT token FROM invitatii WHERE de_la = ? AND email = ? AND folosita_la IS NULL AND expira_la >= ?", req.user.id, email, azi())) {
    throw new HttpError(409, centru ? 'I-ați trimis deja o invitație acestei învățătoare (linkul e valabil 30 de zile).' : 'I-ați trimis deja o invitație acestui coleg. O găsiți mai jos, în lista invitațiilor.');
  }
  const org = centru || one('SELECT o.id, o.name FROM org_members m JOIN organizations o ON o.id = m.org_id WHERE m.user_id = ? AND m.active = 1 ORDER BY m.org_id LIMIT 1', req.user.id);
  const token = crypto.randomBytes(18).toString('base64url');
  run('INSERT INTO invitatii (token, de_la, org_de_la, email, nume, expira_la) VALUES (?, ?, ?, ?, ?, ?)', token, req.user.id, org?.id ?? null, email, nume, plusZile(ZILE_VALABILA));
  log(req.user.id, org?.id ?? null, centru ? 'învățătoare invitată de after-school' : 'coleg invitat', { email });
  const link = `${adresa(req)}/invitatie/${token}`;
  let trimis = false;
  if (E.configurat()) {
    const salut = nume ? `Bună, ${E.esc(nume.split(' ')[0])}!` : 'Bună!';
    try {
      await E.trimite(centru ? {
        to: email,
        subject: `After-school-ul ${centru.name} vă invită pe platforma sKOOLplay`,
        html: E.sablon('Vă invită after-school-ul elevilor dumneavoastră', `<p>${salut}</p><p><b>${E.esc(req.user.name)}</b>, de la after-school-ul <b>${E.esc(centru.name)}</b>, unde vin după ore și elevi de-ai dumneavoastră, vă propune <b>sKOOLplay</b>: jocuri pe tabla interactivă pentru ultimele 5–10 minute ale orei și teme pe platformă, cu lecțiile din programa claselor 0–IV.</p><p>Temele date pe platformă pot apărea, doar cu acordul părinților, în jurnalul temelor de la after-school (titlul, lecțiile și termenul; nimic altceva despre elevi). Școala dumneavoastră primește gratuit <b>${ZILE_INCERCARE} de zile</b>. Linkul e valabil ${ZILE_VALABILA} de zile.</p>`, link, 'Încep perioada gratuită'),
        text: `After-school-ul ${centru.name} vă invită pe platforma sKOOLplay (${ZILE_INCERCARE} de zile gratuite pentru școala dumneavoastră): ${link}`,
      } : {
        to: email,
        subject: `${req.user.name} vă invită pe platforma sKOOLplay`,
        html: E.sablon('Vă invită un coleg', `<p>${salut}</p><p><b>${E.esc(req.user.name)}</b>${org ? ` (${E.esc(org.name)})` : ''} folosește la clasă <b>sKOOLplay</b>: jocuri pe tabla interactivă pentru ultimele 5–10 minute ale orei, cu lecțiile din programa claselor 0–IV.</p><p>Vă invită să le încercați și dumneavoastră: școala dumneavoastră primește gratuit <b>${ZILE_INCERCARE} de zile</b>, pentru dumneavoastră și pentru colegii pe care îi chemați (până la 6 învățători), fiecare cu clasa lui. Linkul e valabil ${ZILE_VALABILA} de zile.</p>`, link, 'Încep perioada gratuită'),
        text: `${req.user.name} vă invită pe platforma sKOOLplay (${ZILE_INCERCARE} de zile gratuite pentru școala dumneavoastră): ${link}`,
      });
      trimis = true;
    } catch {
      // fără email trimis, invitația nu folosește la nimic: o ștergem, ca profesorul să poată încerca din nou
      run('DELETE FROM invitatii WHERE token = ?', token);
      throw new HttpError(502, 'Nu am putut trimite emailul cu invitația. Verificați adresa și încercați din nou peste câteva minute.');
    }
    // linkul nu se întoarce profesorului: altfel și-ar putea face singur cont cu emailul altcuiva
    return { link: null, trimis };
  }
  // emailurile nu sunt pornite (de ex. local): linkul se trimite de mână, pe WhatsApp / SMS
  return { link, trimis };
}

prof.post('/invitatii', requireUser, async (req, res) => res.status(201).json(await invita(req, { email: req.body?.email, nume: req.body?.nume })));

// ---------- colegul invitat (fără cont) ----------
const pub = express.Router();
pub.get('/invitatie/:token', (req, res) => {
  const i = valida(req.params.token);
  const de = one('SELECT name FROM users WHERE id = ?', i.de_la);
  const scoala = i.org_de_la ? one('SELECT name FROM organizations WHERE id = ?', i.org_de_la)?.name : null;
  res.json({ email: i.email, nume: i.nume, de_la: de?.name || 'Un coleg', scoala_de_la: scoala, zile: ZILE_INCERCARE });
});

pub.post('/invitatie/:token', (req, res) => {
  const i = valida(req.params.token);
  const b = req.body || {};
  const nume = str(b.nume, 'Numele dumneavoastră', { max: 100 });
  // școala aleasă din lista oficială (județ → localitate → școală) sau scrisă de mână, dacă nu e în listă
  const S = require('./scoli');
  // 🔒 cu înscrierea școlilor oprită din platformă, nici invitația nu face o școală nouă (testarea v139, J02)
  if (!S.pornit()) throw new HttpError(403, 'Înscrierea școlilor pornește în curând. Linkul de invitație rămâne valabil până atunci.');
  const dinLista = b.cod ? S.lista().dupaCod.get(String(b.cod)) : null;
  if (b.cod && !dinLista) throw new HttpError(400, 'Școala aleasă nu mai e în listă. Alegeți-o din nou.');
  const scoala = dinLista ? dinLista.n : str(b.scoala, 'Numele școlii', { max: 150 });
  const localitate = dinLista ? dinLista.l : str(b.localitate, 'Localitatea', { max: 80 });
  const judet = dinLista ? dinLista.j : str(b.judet, 'Județul', { required: false, max: 40 }) || null;
  const cif = dinLista ? dinLista.f || null : S.cifCurat(b.cif);
  const privata = dinLista ? !!dinLista.pr : !!b.privata;
  const tel = b.telefon ? String(b.telefon).replace(/[^\d+]/g, '').slice(0, 15) : null;
  validatePassword(b.parola);
  if (!b.acord) throw new HttpError(400, 'Ca să continuați, bifați acordul cu Termenii și Politica de confidențialitate.');
  if (one('SELECT id FROM users WHERE email = ?', i.email)) throw new HttpError(409, 'Există deja un cont cu acest email. Intrați în cont din pagina de autentificare.');
  if (dinLista) S.scoalaPlina(dinLista.c, { req, nume, email: i.email, tel: tel || '' });
  const userId = tx(() => {
    const o = run(
      "INSERT INTO organizations (name, type, city, county, email, phone, notes, siiir, siiir_pj, gratuit_la, de_verificat, cif, privata) VALUES (?, 'scoala', ?, ?, ?, ?, ?, ?, ?, date('now'), ?, ?, ?)",
      scoala, localitate, judet, i.email, tel, `Creată prin invitația unui coleg (utilizatorul #${i.de_la}).`, dinLista?.c ?? null, dinLista ? (dinLista.s === 'AR' ? dinLista.p : dinLista.c) ?? null : null, dinLista ? 0 : 1, cif, privata ? 1 : 0,
    );
    const orgId = Number(o.lastInsertRowid);
    S.licentaGratuita(orgId);
    const u = run("INSERT INTO users (email, name, phone, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, ?, 0, datetime('now'))", i.email, nume, tel, hashPassword(b.parola));
    const id = Number(u.lastInsertRowid);
    run("INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, 'director')", orgId, id);
    require('./sursa-cont').salveaza('users', id, b.sursa, { implicit: 'invitatie' }); // 📣 a venit cu invitația unui coleg
    run("UPDATE invitatii SET folosita_la = datetime('now'), org_noua = ? WHERE token = ?", orgId, i.token);
    log(id, orgId, 'școală creată din invitație', { scoala, 'invitat de': one('SELECT name FROM users WHERE id = ?', i.de_la)?.name || '' });
    return id;
  });
  createSession(res, userId);
  S.anuntEchipa(req, `${dinLista ? '' : '⚠️ De adăugat în listă · '}Școală nouă din invitația unui coleg: ${scoala}`, `<p><b>${E.esc(scoala)}</b><br>${E.esc(localitate)}${judet ? `, județul ${E.esc(judet)}` : ''}${cif ? `<br>CIF: ${E.esc(cif)}` : ''}${privata ? '<br>Școală particulară' : ''}${dinLista ? '' : '<br><b>Școala nu era în listă: de verificat și de adăugat</b> (în „Școli înscrise gratuit” → „Adaugă în listă”).'}</p><p>${E.esc(nume)}<br>${E.esc(i.email)} · ${E.esc(tel || '')}</p><p>Invitat de ${E.esc(one('SELECT name FROM users WHERE id = ?', i.de_la)?.name || 'un coleg')}.</p>`);
  res.status(201).json({ ok: true });
});

module.exports = { pub, prof, invita, ZILE_INCERCARE };
