'use strict';
// Aplicația pentru familii: contul părintelui (email + parolă sau Google), PIN-ul zonei părintelui,
// copiii, drumul lecțiilor și legătura cu clasa de la școală.
const crypto = require('node:crypto');
const express = require('express');
const { one, all, run, db } = require('../db');
const { HttpError, hashPassword, verifyPassword, validatePassword } = require('../auth');
const { str, int, oneOf } = require('../validate');
const answers = require('../answers');
const F = require('../familie');
const N = require('../notificari');
const P = require('../push');
const Pl = require('../plata');
const C = require('../comunitate');
const Chat = require('../chat');
const K = require('../concurs');
const { className } = require('../domain');
const Pr = require('../promisiune');
const LA = require('../lectii-animate');
const SC = require('../setari-copil');
const Produse = require('../produse');
const TB = require('../timp-bonus');
const TS = require('../test-saptamana');
const JL = require('../joaca-libera');
const Cr = require('../crestere-copil');
const TrCP = require('../trecere-cp'); // 🎒 de la cei mici la clasa pregătitoare (Flavian, 01.01.2027)

const COOKIE = 'je_familie';
const ZILE_SESIUNE = 60;
const MIN_PARINTE = 15; // cât rămâne deschisă zona părintelui după PIN
const router = express.Router();

// ---------- sesiune ----------
function deschideSesiune(res, parentId) {
  const token = crypto.randomBytes(32).toString('hex');
  const expires = new Date(Date.now() + ZILE_SESIUNE * 864e5);
  // tocmai s-a autentificat un adult: zona părintelui e deschisă câteva minute
  run('INSERT INTO parent_sessions (token, parent_id, expires_at, parinte_pana) VALUES (?, ?, ?, ?)', token, parentId, expires.toISOString(), new Date(Date.now() + MIN_PARINTE * 60e3).toISOString());
  res.cookie(COOKIE, token, { httpOnly: true, sameSite: 'lax', secure: process.env.COOKIE_SECURE === '1', expires, path: '/' });
}
// abțibildurile din jocuri: după o acțiune reușită într-un joc (POST/PUT), serverul verifică pragurile jocului
// și adaugă în răspuns abțibildurile câștigate acum (`abtibilduri_noi`), ca jocul să spună „Ai câștigat abțibildul…”
router.use('/copii/:id', (req, res, next) => {
  const grupuri = req.method === 'GET' ? null : require('../album-copil').grupRuta(req.path);
  if (!grupuri) return next();
  const json = res.json.bind(res);
  res.json = (body) => {
    if (res.statusCode < 300 && body && typeof body === 'object' && !Array.isArray(body)) {
      try {
        const noi = require('../album-copil').verificaJocuri(Number(req.params.id), grupuri);
        if (noi.length) body = { ...body, abtibilduri_noi: noi };
      } catch (e) {
        console.error('Abțibildurile din jocuri:', e.message);
      }
    }
    return json(body);
  };
  next();
});
router.use((req, _res, next) => {
  req.parinte = null;
  const t = req.cookies?.[COOKIE];
  if (t) {
    const r = one('SELECT s.token, s.parinte_pana, p.* FROM parent_sessions s JOIN parents p ON p.id = s.parent_id WHERE s.token = ? AND s.expires_at > ?', t, new Date().toISOString());
    if (r) req.parinte = r;
  }
  next();
});
function cont(req) {
  if (!req.parinte) throw new HttpError(401, 'Intrați în cont.');
  return req.parinte;
}
const zonaDeschisa = (p) => !p.pin_hash || (p.parinte_pana && p.parinte_pana > new Date().toISOString());
function zonaParinte(req) {
  const p = cont(req);
  if (!zonaDeschisa(p)) throw new HttpError(403, 'Scrieți PIN-ul părintelui.');
  return p;
}
function copilul(req, p = cont(req), id = req.params.id) {
  const s = one('SELECT s.* FROM family_children f JOIN students s ON s.id = f.student_id WHERE f.parent_id = ? AND f.student_id = ? AND s.active = 1', p.id, Number(id));
  if (!s) throw new HttpError(404, 'Nu am găsit copilul.');
  return s;
}

// limită pe încercări greșite (parolă, PIN, „am uitat parola”): ținută în baza de date, ca să nu se piardă
// la o repornire și să nu poată fi ștearsă cu multe încercări (fiecare cheie expiră singură după fereastra ei)
db.exec(`CREATE TABLE IF NOT EXISTS incercari_gresite (cheie TEXT PRIMARY KEY, n INTEGER NOT NULL, t INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS incercari_gresite_t ON incercari_gresite (t);`);
const FEREASTRA = 15 * 60e3;
const ZI_MS = 24 * 60 * 60e3; // cea mai lungă fereastră: rândurile mai vechi se șterg
function verificaIncercari(k, max = 8, fereastra = FEREASTRA, mesaj = 'Prea multe încercări greșite. Mai încercați peste 15 minute.') {
  const g = one('SELECT n, t FROM incercari_gresite WHERE cheie = ?', k);
  if (g && Date.now() - g.t < fereastra && g.n >= max) throw new HttpError(429, mesaj);
}
function gresit(k, fereastra = FEREASTRA) {
  const acum = Date.now();
  run('DELETE FROM incercari_gresite WHERE t < ?', acum - ZI_MS);
  run(`INSERT INTO incercari_gresite (cheie, n, t) VALUES (?, 1, ?)
       ON CONFLICT (cheie) DO UPDATE SET n = CASE WHEN ? - t > ? THEN 1 ELSE n + 1 END, t = CASE WHEN ? - t > ? THEN ? ELSE t END`,
  k, acum, acum, fereastra, acum, fereastra, acum);
}
const iarta = (k) => run('DELETE FROM incercari_gresite WHERE cheie = ?', k);

// ---------- cont ----------
const googleConfigurat = () => !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
const email = (v) => {
  const e = String(v || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) || e.length > 160) throw new HttpError(400, 'Adresa de email nu pare corectă.');
  return e;
};

router.post('/inscriere', (req, res) => {
  // cel mult 60 de conturi noi pe oră de pe aceeași adresă (altfel, conturi gratuite fără număr).
  // Nu mai puțin: la o ședință cu părinții, o clasă întreagă se înscrie de pe wifi-ul școlii.
  const ki = `inscriere|${req.ip}`;
  verificaIncercari(ki, 60, 60 * 60e3, 'Prea multe conturi noi de pe această rețea. Mai încercați peste o oră.');
  const e = email(req.body?.email);
  const name = str(req.body?.name, 'Numele', { required: false, max: 80 }) || '';
  validatePassword(req.body?.password);
  if (!req.body?.acord) throw new HttpError(400, 'Bifați că sunteți de acord cu Termenii și Politica de confidențialitate.');
  if (one('SELECT 1 AS x FROM parents WHERE email = ?', e)) throw new HttpError(409, 'Există deja un cont cu acest email. Intrați în cont.');
  const id = Number(run("INSERT INTO parents (email, name, password_hash, acord_la) VALUES (?, ?, ?, datetime('now'))", e, name, hashPassword(req.body.password)).lastInsertRowid);
  require('../sursa-cont').salveaza('parents', id, req.body?.sursa); // 📣 codul UTM al linkului și „De unde ați aflat de noi?”
  Pl.probaLaInscriere(id); // 🎁 7 zile de Premium gratuit (doar după lansare)
  gresit(ki, 60 * 60e3); // numărăm conturile făcute, nu doar încercările greșite
  deschideSesiune(res, id);
  res.status(201).json({ ok: true });
});

router.post('/login', (req, res) => {
  const e = String(req.body?.email || '').trim().toLowerCase();
  const k = `p|${e}|${req.ip}`;
  const ke = `p|${e}`; // același cont, de pe multe adrese
  verificaIncercari(k);
  verificaIncercari(ke, 30);
  const p = one('SELECT * FROM parents WHERE email = ?', e);
  if (!p || !p.password_hash || !verifyPassword(String(req.body?.password || ''), p.password_hash)) {
    gresit(k);
    gresit(ke);
    throw new HttpError(401, p && !p.password_hash ? 'Contul acesta folosește „Continuă cu Google”.' : 'Email sau parolă greșită.');
  }
  iarta(k);
  deschideSesiune(res, p.id);
  res.json({ ok: true });
});

// ---------- am uitat parola (link pe email) ----------
const R = () => require('../resetare');
router.post('/am-uitat', async (req, res) => {
  const k = `uitat|${req.ip}`;
  verificaIncercari(k);
  gresit(k);
  await R().cere(req, 'parinte');
  res.json({ ok: true });
});
router.get('/resetare/:token', (req, res) => {
  const c = R().verifica('parinte', req.params.token);
  if (!c) throw new HttpError(400, 'Linkul nu mai este valabil. Cereți unul nou cu „Am uitat parola”.');
  res.json(c);
});
router.post('/resetare', (req, res) => {
  const p = R().foloseste('parinte', String(req.body?.token || ''), req.body?.password);
  deschideSesiune(res, p.id);
  res.json({ ok: true });
});

// ---------- ștergerea contului (dreptul la ștergere, GDPR) ----------
router.post('/cont/sterge', (req, res) => {
  const p = zonaParinte(req);
  if (String(req.body?.confirmare || '').trim().toUpperCase() !== 'STERGE' && String(req.body?.confirmare || '').trim().toUpperCase() !== 'ȘTERGE') throw new HttpError(400, 'Scrieți ȘTERGE ca să confirmați.');
  if (p.password_hash && !verifyPassword(String(req.body?.password || ''), p.password_hash)) throw new HttpError(400, 'Parola nu este corectă.');
  if (Pl.stare(p).abonament && !Pl.stare(p).abonament.anulat) throw new HttpError(400, 'Aveți un abonament Premium activ. Anulați-l mai întâi din „Gestionează abonamentul”, apoi ștergeți contul.');
  const org = F.orgFamilii();
  require('../db').tx(() => {
    for (const c of all('SELECT s.id, s.org_id FROM family_children f JOIN students s ON s.id = f.student_id WHERE f.parent_id = ?', p.id)) {
      const altii = one('SELECT COUNT(*) AS n FROM family_children WHERE student_id = ? AND parent_id <> ?', c.id, p.id).n;
      // copilul creat în aplicația familiei dispare cu tot cu progres; cel din catalogul școlii rămâne la școală
      if (c.org_id === org && !altii) run('DELETE FROM students WHERE id = ?', c.id);
    }
    run('DELETE FROM reset_tokens WHERE tip = ? AND cont_id = ?', 'parinte', p.id);
    run('DELETE FROM parents WHERE id = ?', p.id);
  });
  res.clearCookie(COOKIE, { path: '/' });
  res.json({ ok: true });
});

router.post('/logout', (req, res) => {
  if (req.parinte) run('DELETE FROM parent_sessions WHERE token = ?', req.parinte.token);
  res.clearCookie(COOKIE, { path: '/' });
  res.json({ ok: true });
});

// ---------- Google ----------
const adresa = (req) => process.env.PUBLIC_URL?.replace(/\/$/, '') || `${req.protocol}://${req.get('host')}`;
router.get('/google', (req, res) => {
  if (!googleConfigurat()) throw new HttpError(404, 'Intrarea cu Google nu este încă activată.');
  const state = crypto.randomBytes(16).toString('hex');
  res.cookie('je_google', state, { httpOnly: true, sameSite: 'lax', secure: process.env.COOKIE_SECURE === '1', maxAge: 10 * 60e3, path: '/' });
  const q = new URLSearchParams({ client_id: process.env.GOOGLE_CLIENT_ID, redirect_uri: `${adresa(req)}/api/familie/google/callback`, response_type: 'code', scope: 'openid email profile', state, prompt: 'select_account' });
  res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${q}`);
});
router.get('/google/callback', async (req, res) => {
  const inapoi = (eroare) => res.redirect(`/familie${eroare ? `?eroare=${encodeURIComponent(eroare)}` : ''}`);
  if (!googleConfigurat()) return inapoi('Intrarea cu Google nu este activată.');
  if (!req.query.code || !req.query.state || req.query.state !== req.cookies?.je_google) return inapoi('Intrarea cu Google n-a mers. Mai încercați o dată.');
  res.clearCookie('je_google', { path: '/' });
  let info;
  try {
    const r = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ code: String(req.query.code), client_id: process.env.GOOGLE_CLIENT_ID, client_secret: process.env.GOOGLE_CLIENT_SECRET, redirect_uri: `${adresa(req)}/api/familie/google/callback`, grant_type: 'authorization_code' }),
    });
    const t = await r.json();
    if (!r.ok || !t.id_token) throw new Error('token');
    // id_token vine direct de la Google (prin HTTPS, cu cheia secretă), deci îl putem citi fără altă verificare
    info = JSON.parse(Buffer.from(t.id_token.split('.')[1], 'base64url').toString('utf8'));
    if (info.aud !== process.env.GOOGLE_CLIENT_ID || !info.sub || !info.email || info.email_verified === false) throw new Error('cont');
  } catch {
    return inapoi('Intrarea cu Google n-a mers. Mai încercați o dată.');
  }
  const e = String(info.email).toLowerCase();
  let p = one('SELECT * FROM parents WHERE google_sub = ?', info.sub) || one('SELECT * FROM parents WHERE email = ?', e);
  if (p && !p.google_sub) run('UPDATE parents SET google_sub = ? WHERE id = ?', info.sub, p.id);
  if (!p) {
    p = { id: Number(run("INSERT INTO parents (email, name, google_sub, acord_la) VALUES (?, ?, ?, datetime('now'))", e, String(info.name || '').slice(0, 80), info.sub).lastInsertRowid) };
    Pl.probaLaInscriere(p.id); // 🎁 7 zile de Premium gratuit (doar după lansare)
  }
  deschideSesiune(res, p.id);
  inapoi();
});

/** 📣 Contul făcut cu Google: pagina trimite, la întoarcere, codul UTM și răspunsul ales înainte (o singură dată). */
router.post('/sursa', (req, res) => {
  const p = cont(req);
  res.json({ ok: require('../sursa-cont').dupaGoogle(p.id, req.body?.sursa) });
});

// ---------- PIN ----------
const pinValid = (v) => {
  const p = String(v ?? '');
  if (!/^\d{4}$/.test(p)) throw new HttpError(400, 'PIN-ul are 4 cifre.');
  return p;
};
router.put('/pin', (req, res) => {
  const p = zonaParinte(req);
  run('UPDATE parents SET pin_hash = ? WHERE id = ?', hashPassword(pinValid(req.body?.pin)), p.id);
  res.json({ ok: true });
});
router.post('/pin/verifica', (req, res) => {
  const p = cont(req);
  const k = `pin|${p.id}`;
  const kz = `pinzi|${p.id}`; // și pe zi: un PIN de 4 cifre nu se poate ghici încercând câte puțin, zile la rând
  verificaIncercari(k);
  verificaIncercari(kz, 30, ZI_MS, 'Prea multe încercări greșite azi. Ați uitat PIN-ul? Ieșiți din cont și intrați din nou cu parola.');
  if (!p.pin_hash) return res.json({ ok: true });
  if (!verifyPassword(String(req.body?.pin ?? ''), p.pin_hash)) {
    gresit(k);
    gresit(kz, ZI_MS);
    throw new HttpError(401, 'PIN greșit.');
  }
  iarta(k);
  run('UPDATE parent_sessions SET parinte_pana = ? WHERE token = ?', new Date(Date.now() + MIN_PARINTE * 60e3).toISOString(), p.token);
  res.json({ ok: true });
});
router.post('/pin/inchide', (req, res) => {
  const p = cont(req);
  run('UPDATE parent_sessions SET parinte_pana = NULL WHERE token = ?', p.token);
  res.json({ ok: true });
});

// ---------- contul și copiii ----------
function copilOut(s) {
  const cls = F.clasaCopilului(s);
  const { withProgress } = require('../domain');
  const e = withProgress(s);
  return {
    id: s.id,
    first_name: s.first_name,
    gender: s.gender,
    level: e.level,
    tinuta: require('../garderoba').tinutaDe(s),
    rank: e.rank,
    xp: s.xp,
    coins: s.coins,
    grade: F.gradeOf(s),
    nivel: Produse.esteMic(s) ? 'gradinita' : null, // 🧸 Acasă 3–6 ani (pagina /mici)
    varsta: Produse.esteMic(s) ? s.varsta : null,
    din_familie: s.org_id === F.orgFamilii(), // ✏️ profilul (prenume, clasă) se schimbă doar la copiii făcuți aici
    zi_nastere: s.zi_nastere || null, // 🎂 opțional, doar 'LL-ZZ' (fără an)
    ziua_azi: Cr.ziuaAzi(s), // 🎂 azi e ziua lui: „La mulți ani!” când deschide aplicația
    crestere: Cr.intrebare(s), // 🌱 de la 1 septembrie: „A trecut în clasa / grupa următoare?” (zona părintelui; null = nimic de întrebat)
    cp: TrCP.stare(s), // 🎒 la 6 ani: „… începe clasa pregătitoare” (cei mici) sau vestea trecerii (școlari); null = nimic
    clasa: cls ? `${className(cls)} · ${one('SELECT name FROM organizations WHERE id = ?', cls.org_id)?.name || ''}` : null,
    ramas: F.ramas(s.id),
    premium: F.premiumCopil(s.id), // ⭐ Premium e pe copil (abonamentul acoperă copiii aleși; zilele gratuite, pe toți)
    limita_sec: F.limitaSec(s.id), // limita efectivă pe zi (null = fără limită)
    memento_ora: s.memento_ora ?? null,
    comunitate_noi: C.nevazute(s.id),
    fise_noi: one('SELECT COUNT(*) AS n FROM fise_familie WHERE student_id = ? AND done_at IS NULL', s.id).n,
    promisiune: Pr.stare(s.id),
    kooli: require('../kooli').profil(s.id),
    setari: SC.pentru(s.id, F.gradeOf(s)),
    citire_voce: require('../citire-voce').activ(s.id), // 📖 Citesc cu voce tare: doar dacă l-a pornit părintele
    timp_bonus: TB.stare(s.id),
    joaca_libera: (({ activ, minute, folosit_sec, deblocat }) => ({ activ, minute, folosit_min: Math.round(folosit_sec / 60), deblocat }))(JL.stare(s)), // 🎈 pentru zona părintelui
    rapoarte_anuale: require('../raport-cp').trimiseParintelui(s.id),
    en_de_corectat: require('../en-acasa').clasaEn(s) ? require('../en-acasa').deCorectat(s.id) : null,
    // 🏫 legătura cu școala (anunțuri, mesaje, cereri): doar pentru copiii dintr-o clasă, în zona părintelui
    scoala: cls && s.parent_token ? { pagina: `/parinte/${s.parent_token}#scoala`, noi: require('./legatura').noiFamilie(s) } : null,
    // 🎒 centrele (after-school) de care e legat copilul: raportul de seară și pagina centrului, în zona părintelui
    centre: require('../centru-cod').pentruCopil(s.id),
  };
}
router.get('/eu', (req, res) => {
  if (!req.parinte) return res.json({ parinte: null, google: googleConfigurat() });
  const p = req.parinte;
  const copii = all('SELECT s.*, f.memento_ora FROM family_children f JOIN students s ON s.id = f.student_id WHERE f.parent_id = ? AND s.active = 1 ORDER BY f.created_at', p.id)
    .map((s) => (s.nivel === 'gradinita' ? { ...TrCP.verifica(s), memento_ora: s.memento_ora } : s)); // 🎒 15 septembrie: cei de 6 ani trec singuri la CP
  res.json({
    parinte: { name: p.name, email: p.email, limba: p.limba || null, premium: F.premium(p.id), premium_until: p.premium_until, abonament_pana: p.abonament_pana || null, are_pin: !!p.pin_hash, are_parola: !!p.password_hash, email_pref: p.email_pref, push_lectii: !!p.push_lectii, telefoane: P.abonamente(p.id), plan: { ...Pl.stare(p), cod_centru: Produse.pornit('after_school') } },
    necitite: N.necitite(p.id),
    cereri_prieteni: C.cereriNoi(p.id),
    zona: zonaDeschisa(p),
    copii: copii.map(copilOut),
    limita: F.LIMITA_SEC,
    google: googleConfigurat(),
    mici: Produse.pornit('acasa_mici'), // 🧸 se poate adăuga un copil de 3–6 ani
    desene: Produse.deseneDeschise(p), // 📺 Desene cu Kooli (🎭 Teatrul lui Kooli)
  });
});

/** Prenumele copilului: doar litere, spații, apostrof și cratimă (testarea v139). */
function prenumeCopil(v) {
  const x = str(v, 'Prenumele', { max: 40 }).replace(/\s+/g, ' ').trim();
  if (!/^\p{L}[\p{L}\p{M} '’-]{0,39}$/u.test(x)) throw new HttpError(400, 'Scrieți doar prenumele copilului, cu litere.');
  return x;
}
router.post('/copii', (req, res) => {
  const p = zonaParinte(req);
  if (one('SELECT COUNT(*) AS n FROM family_children WHERE parent_id = ?', p.id).n >= 8) throw new HttpError(400, 'Puteți avea cel mult 8 copii în cont.');
  const first_name = prenumeCopil(req.body?.first_name);
  const gender = oneOf(req.body?.gender, 'Fată sau băiat', ['F', 'M']);
  // 🧸 3–6 ani: părintele alege vârsta (Acasă 3–6 ani, doar cât e pornit); altfel clasa, ca până acum
  const mic = req.body?.varsta != null && req.body?.varsta !== '';
  if (mic && !Produse.pornit('acasa_mici')) throw new HttpError(400, 'Varianta pentru 3–6 ani nu este deschisă încă.');
  const s = mic
    ? F.copilNou(p.id, { first_name, gender, grade: 0, varsta: oneOf(Number(req.body.varsta), 'Vârsta', Produse.VARSTE) })
    : F.copilNou(p.id, { first_name, gender, grade: int(req.body?.grade, 'Clasa', { min: 0, max: 4 }) });
  res.status(201).json({ copil: copilOut(s) });
});

/** ✏️ Profilul copilului: prenumele, fată/băiat, clasa (vârsta la 3–6 ani) și 🎂 ziua de naștere, opțională, fără an.
 *  La un copil legat de școală, clasa și numele le dă școala; aici se schimbă doar la copiii făcuți în aplicația
 *  familiei (testarea v139; Flavian, 30.12.2026: „să pot să modific numele copiilor”). */
router.put('/copii/:id', (req, res) => {
  const p = zonaParinte(req);
  const s = copilul(req, p);
  if (s.org_id !== F.orgFamilii()) throw new HttpError(400, 'Copilul este legat de școală: numele și clasa le schimbă învățătorul.');
  const b = req.body || {};
  const first_name = b.first_name != null ? prenumeCopil(b.first_name) : s.first_name;
  const gender = b.gender != null ? oneOf(b.gender, 'Fată sau băiat', ['F', 'M']) : s.gender;
  let { grade, varsta } = s;
  if (Produse.esteMic(s)) { if (b.varsta != null && b.varsta !== '') varsta = oneOf(Number(b.varsta), 'Vârsta', Produse.VARSTE); }
  else if (b.grade != null && b.grade !== '') grade = int(b.grade, 'Clasa', { min: 0, max: 4 });
  const zi_nastere = 'zi_nastere' in b ? Cr.ziNastere(b.zi_nastere) : s.zi_nastere ?? null;
  // 🌱 clasa sau vârsta puse acum de părinte: nu mai întrebăm „a crescut?” pentru perioada de acum
  const profil_la = grade !== s.grade || varsta !== s.varsta ? F.ziRo() : s.profil_la ?? null;
  run('UPDATE students SET first_name = ?, gender = ?, grade = ?, varsta = ?, zi_nastere = ?, profil_la = ? WHERE id = ?', first_name, gender, grade, varsta, zi_nastere, profil_la, s.id);
  res.json({ copil: copilOut(one('SELECT * FROM students WHERE id = ?', s.id)) });
});
/** 🌱 De la 1 septembrie: „A trecut în clasa următoare?” / „A trecut la grupa următoare?”: { raspuns: 'da' } crește
 *  clasa sau vârsta cu unu, { raspuns: 'nu' } („Nu acum”) nu mai întreabă în anul școlar acesta. Niciodată singur,
 *  doar la copiii făcuți aici. */
router.post('/copii/:id/crestere', (req, res) => {
  const p = zonaParinte(req);
  const s = copilul(req, p);
  const q = Cr.raspunde(s, String(req.body?.raspuns || ''));
  res.json({ ok: true, intrebare: q, copil: copilOut(one('SELECT * FROM students WHERE id = ?', s.id)) });
});
/** 🎒 Clasa pregătitoare: { ce: 'acum' } (trece acum la școlari), 'amana' (+ an: mai rămâne la cei mici un an),
 *  'anuleaza' (fără amânare), 'inapoi' (după trecere, cât e la CP) sau 'vazut' (vestea citită). Doar părintele (PIN). */
router.post('/copii/:id/clasa-pregatitoare', (req, res) => {
  const p = zonaParinte(req);
  const s = copilul(req, p);
  const nou = TrCP.alege(s, String(req.body?.ce || ''), undefined, req.body?.an);
  res.json({ ok: true, copil: copilOut(one('SELECT * FROM students WHERE id = ?', nou.id)) });
});
/** 🧸 Ce a adus copilul de la cei mici: albumul, „Gata pentru CP”, poveștile, construcțiile (doar părintele). */
router.get('/copii/:id/de-la-mici', (req, res) => {
  const p = zonaParinte(req);
  res.json(TrCP.deLaMici(copilul(req, p)));
});
/** 🗑️ Scoate copilul din cont (cu prenumele scris ca confirmare). Copilul făcut aici dispare cu tot cu progres;
 *  copilul din catalogul școlii rămâne la școală, doar nu mai e în acest cont. */
router.delete('/copii/:id', (req, res) => {
  const p = zonaParinte(req);
  const s = copilul(req, p);
  const scris = String(req.body?.confirmare || '').trim().toLocaleLowerCase('ro');
  if (scris !== String(s.first_name).trim().toLocaleLowerCase('ro')) throw new HttpError(400, `Scrieți prenumele „${s.first_name}” ca să confirmați.`);
  require('../db').tx(() => {
    const altii = one('SELECT COUNT(*) AS n FROM family_children WHERE student_id = ? AND parent_id <> ?', s.id, p.id).n;
    run('DELETE FROM family_children WHERE parent_id = ? AND student_id = ?', p.id, s.id);
    if (s.org_id === F.orgFamilii() && !altii) run('DELETE FROM students WHERE id = ?', s.id);
  });
  res.json({ ok: true });
});

/** Legătura cu școala: linkul (sau codul) primit de la învățător pentru pagina părinților. */
router.post('/copii/:id/leaga', (req, res) => {
  const p = zonaParinte(req);
  const m = String(req.body?.link || '').trim().match(/([A-Za-z0-9_-]{20,40})\/?\s*$/);
  const scoala = m ? one('SELECT * FROM students WHERE parent_token = ? AND active = 1', m[1]) : null;
  if (!scoala) throw new HttpError(404, 'Nu am găsit copilul. Lipiți linkul întreg primit de la învățător pentru pagina părinților.');
  // întâi doar vedem al cui e linkul (numele, clasa, școala), ca părintele să confirme înainte de legare
  if (req.body?.doar_verifica) {
    const cls = F.clasaCopilului(scoala);
    const scoalaNume = cls ? one('SELECT name FROM organizations WHERE id = ?', cls.org_id)?.name || null : null;
    return res.json({ copil: { first_name: scoala.first_name, last_initial: (scoala.last_name || '').charAt(0), clasa: cls ? className(cls) : null, scoala: scoalaNume } });
  }
  const deja = one('SELECT 1 AS x FROM family_children WHERE parent_id = ? AND student_id = ?', p.id, scoala.id);
  if (req.params.id === 'nou') {
    if (deja) throw new HttpError(409, 'Copilul este deja în contul dumneavoastră.');
    run('INSERT INTO family_children (parent_id, student_id) VALUES (?, ?)', p.id, scoala.id);
    return res.status(201).json({ copil: copilOut(scoala) });
  }
  const s = copilul(req, p);
  if (s.id === scoala.id) return res.json({ copil: copilOut(s) });
  const org = one('SELECT type FROM organizations WHERE id = ?', s.org_id);
  if (org?.type !== 'familie') throw new HttpError(400, 'Acest copil este deja legat de o clasă.');
  F.unesteCopii(s, scoala);
  res.json({ copil: copilOut(one('SELECT * FROM students WHERE id = ?', scoala.id)), unit: true });
});

/** 🎒 Legătura cu after-school-ul: linkul copilului de la centru (de pe bilet). Prima dată aduce și zilele de Premium ale centrului. */
router.post('/copii/:id/leaga-centru', (req, res) => {
  const p = zonaParinte(req);
  const r = require('../centru-cod').leaga(p, req.params.id, req.body || {}, F.copilNou);
  if (req.body?.doar_verifica) return res.json(r);
  if (r.premium) require('../statistici').premium(p.id, 'centru_cod', 'apasat');
  res.status(req.params.id === 'nou' ? 201 : 200).json({ ...r, copil: copilOut(one('SELECT * FROM students WHERE id = ?', r.student_id)) });
});

// ---------- drumul ----------
// 🌙 e ora de culcare? (ecranul „Noapte bună” al copilului)
router.get('/copii/:id/noapte', (req, res) => res.json({ noapte: SC.noapte(copilul(req).id) }));
router.get('/copii/:id/drum', async (req, res) => {
  const s = copilul(req);
  await LA.incarca(); // „ușa Acasă”: lecțiile care au lecție animată o arată înaintea exercițiilor
  const d = F.drumCopil(s);
  d.noapte = SC.noapte(s.id);
  const vazute = new Set(all("SELECT DISTINCT ref FROM stele_copil WHERE student_id = ? AND sursa = 'animata'", s.id).map((r) => r.ref));
  const niveluri = F.niveluriAnimate(s.id);
  for (const m of d.materii)
    for (const u of m.unitati)
      for (const l of u.lectii) {
        if (l.doarAnimata || l.programa) continue; // pregătitoarea: lecțiile sunt chiar cele animate; I–IV: puse deja în drum
        const a = LA.dupaCatalog(l.id);
        // complet: lecția are și varianta Completă (copilul alege); nivel: cel mai mare terminat (1 / 2)
        if (a) l.animata = { id: a.id, titlu: a.titlu, icon: a.icon, mascota: a.mascota, vazuta: vazute.has(a.id), complet: LA.areComplet(a.id), integral: LA.areIntegral(a.id), nivel: niveluri.get(a.id) || 0 };
      }
  require('../test-unitate').peDrum(s, d); // 🎓 testul de la finalul fiecărei unități
  res.json({ ...d, promisiune: Pr.stare(s.id), saptamana: F.tintaSaptamana(s.id), exerseaza: require('../harta-mea').pentruCopil(s, d), stiai: require('../stiai').azi(s), limite: F.limiteOffline(s.id) });
});

router.post('/copii/:id/lectie/:lesson/start', (req, res) => {
  const s = copilul(req);
  const d = F.drumCopil(s);
  const x = F.gasesteLectia(d, req.params.lesson);
  if (!x) throw new HttpError(404, 'Lecția nu este în drum.');
  if (x.l.blocata) throw new HttpError(403, 'Lecția este încă blocată.');
  if (d.ramas === 0) throw new HttpError(429, 'Timpul de azi s-a terminat.');
  // întrebările din lecția asta greșite în ultimele 14 zile: dacă revin și copilul răspunde bine, „Ai reparat o greșeală!”
  const greseli = all(
    `SELECT DISTINCT a.prompt FROM answers a WHERE a.student_id = ? AND a.lesson = ? AND a.correct = 0 AND a.created_at >= datetime('now', '-14 days')
       AND NOT EXISTS (SELECT 1 FROM answers b WHERE b.student_id = a.student_id AND b.cheie = a.cheie AND b.correct = 1 AND b.id > a.id) LIMIT 50`,
    s.id, x.l.id,
  ).map((r) => r.prompt);
  inceputLectie.set(`${s.id}|${x.l.id}`, Date.now());
  res.json({ ok: true, ramas: d.ramas, greseli });
});

// când a pornit copilul lecția (pentru timpul de azi: durata o știe și serverul, nu doar telefonul)
const inceputLectie = new Map();
const MAX_SEC_LECTIE = 15 * 60;
function secundeLectie(studentId, lessonId, secTelefon) {
  const k = `${studentId}|${lessonId}`;
  const t = inceputLectie.get(k);
  inceputLectie.delete(k);
  const acum = Date.now();
  if (inceputLectie.size > 2000) for (const [cheie, cand] of inceputLectie) if (acum - cand > 60 * 60e3) inceputLectie.delete(cheie); // doar cele vechi
  const telefon = Math.max(0, Math.min(MAX_SEC_LECTIE, Math.round(Number(secTelefon) || 0)));
  // cel puțin cât a trecut de la start (cel mult 15 minute) și cel puțin 30 de secunde: 10 întrebări nu durează mai puțin
  const server = t && acum - t < 60 * 60e3 ? Math.min(MAX_SEC_LECTIE, Math.round((acum - t) / 1000)) : 30;
  return Math.max(telefon, server, 30);
}
// reluările aceleiași lecții în aceeași zi: steluțele promisiunii doar la prima reușită, XP doar la primele 3
db.exec('CREATE TABLE IF NOT EXISTS lectie_reluari (student_id INTEGER NOT NULL, lesson TEXT NOT NULL, zi TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (student_id, lesson, zi))');
const RELUARI_CU_XP = 3;

router.post('/copii/:id/lectie/:lesson/gata', (req, res) => {
  const s = copilul(req);
  const inainte = F.drumCopil(s);
  const x = F.gasesteLectia(inainte, req.params.lesson);
  if (!x || x.l.blocata) throw new HttpError(403, 'Lecția este încă blocată.');
  const lista = F.verificaScrise(Array.isArray(req.body?.answers) ? req.body.answers.slice(0, 30) : []); // răspunsurile scrise: verificate aici
  const ale = lista.filter((a) => a && a.lesson === x.l.id);
  const corecte = ale.filter((a) => a.correct === true).length;
  const diplomeInainte = one('SELECT COALESCE(MAX(id), 0) AS m FROM diplomas').m;
  answers.salveaza({ orgId: s.org_id, classId: null, studentId: s.id }, lista);
  F.adaugaTimp(s.id, secundeLectie(s.id, x.l.id, req.body?.sec));
  const reusita = ale.length >= F.INTREBARI && corecte >= F.PRAG_LECTIE;
  const prima = reusita && !one('SELECT facuta FROM drum WHERE student_id = ? AND lesson = ?', s.id, x.l.id)?.facuta;
  if (reusita) run("INSERT INTO drum (student_id, lesson, facuta) VALUES (?, ?, 1) ON CONFLICT (student_id, lesson) DO UPDATE SET facuta = 1, at = datetime('now')", s.id, x.l.id);
  const zi = F.ziRo();
  run('INSERT INTO lectie_reluari (student_id, lesson, zi, n) VALUES (?, ?, ?, 1) ON CONFLICT (student_id, lesson, zi) DO UPDATE SET n = n + 1', s.id, x.l.id, zi);
  const deAzi = one('SELECT n FROM lectie_reluari WHERE student_id = ? AND lesson = ? AND zi = ?', s.id, x.l.id, zi).n;
  const steleAzi = Pr.azi(s.id, 'lectie', x.l.id); // steluțele lecției asta s-au dat deja azi
  const r = F.rasplata(s, prima || deAzi <= RELUARI_CU_XP ? corecte : 0, prima, { id: x.l.id, titlu: x.l.titlu, materie: x.m.subject });
  if (reusita) C.adaugaXp(s, 0, { lectie: true }); // pentru provocările între prieteni
  let fisa = null;
  let st = { adaugate: 0, promisiune: Pr.stare(s.id), atinsaAcum: false };
  if (reusita && !steleAzi) st = Pr.adaugaStele(s, N.stele(corecte, ale.length), 'lectie', x.l.id);
  if (reusita) {
    const greseli = ale.filter((a) => a.correct !== true).map((a) => ({ prompt: String(a.prompt || '').slice(0, 200), answer: String(a.answer || '').slice(0, 100) }));
    N.dupaLectie(s, x.l.id, { correct: corecte, total: ale.length, greseli });
    const f = F.fisaDupaLectie(s, x.l.id);
    if (f.noua) fisa = { id: f.fisa.id, deschisa: !!f.fisa.deschisa, gratuit: f.fisa.deschisa ? null : F.gratuit(s.id) };
  }
  const dupa = F.drumCopil(one('SELECT * FROM students WHERE id = ?', s.id));
  const m = dupa.materii.find((y) => y.subject === x.m.subject);
  const urm = m.aici && m.aici !== x.l.id ? F.gasesteLectia(dupa, m.aici).l : null;
  res.json({
    correct: corecte,
    total: ale.length,
    reusita,
    prima,
    ...r,
    stele: F.gasesteLectia(dupa, x.l.id).l.stele,
    urmatoarea: urm ? { id: urm.id, titlu: urm.titlu, noua: !!F.gasesteLectia(inainte, urm.id)?.l.blocata } : null,
    ramas: dupa.ramas,
    fisa,
    stelute: st.adaugate,
    stele_deja: !!(reusita && steleAzi), // steluțele lecției s-au dat azi: la reluare, doar exersăm
    promisiune: st.promisiune,
    promisiune_atinsa: st.atinsaAcum,
    diplome: all('SELECT id, emoji, title, text FROM diplomas WHERE student_id = ? AND id > ?', s.id, diplomeInainte),
  });
});

// ---------- recapitularea (clasele I–IV): lecțiile de acum o zi, o săptămână și o lună ----------
router.get('/copii/:id/recapitulare', (req, res) => {
  const st = require('../recap-familie').stare(copilul(req));
  // ?start=1: copilul pornește recapitularea; ca la lecții, nu se începe după ce s-a terminat timpul de azi
  if (req.query.start && st.ramas === 0) throw new HttpError(429, 'Timpul de azi s-a terminat.');
  res.json(st);
});
router.post('/copii/:id/recapitulare/gata', (req, res) => {
  const s = copilul(req);
  const lista = F.verificaScrise((Array.isArray(req.body?.answers) ? req.body.answers.slice(0, 20) : []).filter((a) => a && typeof a === 'object'));
  if (lista.length < 4) throw new HttpError(400, 'Recapitularea nu e terminată.');
  answers.salveaza({ orgId: s.org_id, classId: null, studentId: s.id }, lista);
  F.adaugaTimp(s.id, req.body?.sec);
  const r = require('../recap-familie').gata(s, lista);
  res.json({ ...r, ramas: F.ramas(s.id) });
});

/** „Sari aici”: un test scurt din lecțiile neparcurse dinaintea unității. */
router.post('/copii/:id/sari', (req, res) => {
  const s = copilul(req);
  const d = F.drumCopil(s);
  const m = d.materii.find((y) => y.subject === req.body?.materie);
  const u = m?.unitati[Number(req.body?.unitate)];
  if (!u?.sari) throw new HttpError(400, 'Aici nu se poate sări.');
  if (d.ramas === 0 && req.body?.start) throw new HttpError(429, 'Timpul de azi s-a terminat.');
  if (req.body?.start) return res.json({ ok: true, lectii: u.sari.lectii, ramas: d.ramas });
  const ids = new Set(u.sari.lectii);
  const lista = (Array.isArray(req.body?.answers) ? req.body.answers.slice(0, 30) : []).filter((a) => a && ids.has(a.lesson));
  const corecte = lista.filter((a) => a.correct === true).length;
  answers.salveaza({ orgId: s.org_id, classId: null, studentId: s.id }, lista);
  F.adaugaTimp(s.id, req.body?.sec);
  const reusit = lista.length >= F.SARI.intrebari && corecte >= F.SARI.corecte;
  if (reusit) for (const id of ids) run('INSERT INTO drum (student_id, lesson, sarita) VALUES (?, ?, 1) ON CONFLICT (student_id, lesson) DO UPDATE SET sarita = 1', s.id, id);
  res.json({ reusit, correct: corecte, total: lista.length, ramas: F.ramas(s.id) });
});

/** Premium: părintele deblochează o lecție (sau o blochează la loc). */
router.post('/copii/:id/deblocheaza', (req, res) => {
  const p = zonaParinte(req);
  const s = copilul(req, p);
  if (!F.premiumCopil(s.id)) throw new HttpError(402, 'Deblocarea lecțiilor în altă ordine este în Premium.');
  const x = F.gasesteLectia(F.drumCopil(s), String(req.body?.lesson || ''));
  if (!x) throw new HttpError(404, 'Lecția nu este în drum.');
  const v = req.body?.deblocata === false ? 0 : 1;
  run('INSERT INTO drum (student_id, lesson, deblocata) VALUES (?, ?, ?) ON CONFLICT (student_id, lesson) DO UPDATE SET deblocata = excluded.deblocata', s.id, x.l.id, v);
  res.json(F.drumCopil(s));
});

// ---------- fișele ----------
router.get('/copii/:id/desene', (req, res) => res.json({ desene: require('./desene').pentruCopil(copilul(req).id) }));
// ---------- setările copilului (siguranță și accesibilitate), doar din zona părintelui ----------
router.get('/copii/:id/setari', (req, res) => {
  const p = zonaParinte(req);
  const s = copilul(req, p);
  res.json({ setari: SC.pentru(s.id, F.gradeOf(s)), alese: SC.alese(s.id), limite: SC.LIMITE_MIN, culcare_opt: SC.CULCARE_OPT, trezire_opt: SC.TREZIRE_OPT, premium: F.premiumCopil(s.id), bonus: { ...TB.setari(s.id), praguri: TB.PRAGURI, minute_opt: TB.MINUTE, seturi_opt: TB.SETURI, istoric: TB.istoric(s.id) }, joaca_libera: jlParinte(s) });
});
// 🎈 joaca liberă în setările copilului: ce a ales părintele, opțiunile și cât s-a jucat azi
const jlParinte = (s) => ({ ...JL.setari(s.id), optiuni: JL.optiuni(), azi_min: Math.round(JL.stare(s).folosit_sec / 60) });
router.put('/copii/:id/setari', (req, res) => {
  const p = zonaParinte(req);
  const s = copilul(req, p);
  const b = { ...(req.body || {}) };
  // fără Premium, limita pe zi nu poate trece de limita contului gratuit
  if ('limita_min' in b && b.limita_min !== null && !F.premiumCopil(s.id)) {
    const n = Number(b.limita_min);
    if (n === 0 || n * 60 > F.LIMITA_SEC) throw new HttpError(402, 'Mai mult timp pe zi e disponibil cu Premium.');
  }
  // 🧩 la copilul legat de o clasă, profilul de sprijin îl pune învățătorul: părintele doar îl vede
  if (SC.SPRIJIN_ACASA.some((k) => k in b) && require('../sprijin').legat(s.id)) throw new HttpError(403, 'Profilul de sprijin îl stabilește învățătorul clasei. Dacă ceva nu se potrivește, vorbiți cu învățătorul.');
  JL.salveaza(s.id, b); // întâi joaca liberă: o valoare nepermisă oprește tot (nu se salvează pe jumătate)
  SC.salveaza(s.id, b);
  const bonus = TB.salveaza(s.id, b);
  res.json({ setari: SC.pentru(s.id, F.gradeOf(s)), alese: SC.alese(s.id), bonus, joaca_libera: jlParinte(s) });
});
// ---------- 📖 Citesc cu voce tare (pilot acasă): acordul părintelui și doar numerele citirii ----------
// Nicio înregistrare: vocea nu ajunge aici, nici textul auzit. Fără acordul din zona părintelui nu se salvează nimic.
const CV = require('../citire-voce');
router.get('/copii/:id/citire-voce', (req, res) => {
  const p = zonaParinte(req);
  res.json(CV.pentruParinte(copilul(req, p)));
});
router.put('/copii/:id/citire-voce/acord', (req, res) => {
  const p = zonaParinte(req);
  const s = copilul(req, p);
  if (Produse.esteMic(s)) throw new HttpError(400, 'Citirea cu voce tare e pentru copiii de 6–10 ani.');
  res.json({ acord: CV.seteaza(s, p.id, req.body || {}) });
});
router.delete('/copii/:id/citire-voce', (req, res) => {
  const p = zonaParinte(req);
  res.json(CV.sterge(copilul(req, p)));
});
router.post('/copii/:id/citire-voce', (req, res) => res.json(CV.salveaza(copilul(req), req.body || {})));
// ---------- timp câștigat cu întrebări (pornit de părinte) ----------
router.get('/copii/:id/timp-bonus', (req, res) => {
  const s = copilul(req);
  res.json({ ...TB.stare(s.id), ramas: F.ramas(s.id) });
});
router.post('/copii/:id/timp-bonus', (req, res) => res.json(TB.porneste(copilul(req))));
// ---------- 🎈 Joacă liberă (pusă de părinte): tabla copilului, deschiderea unui joc, minutele numărate aici ----------
router.get('/copii/:id/joaca-libera', (req, res) => res.json(JL.stare(copilul(req))));
router.post('/copii/:id/joaca-libera/start', (req, res) => res.json(JL.porneste(copilul(req), String(req.body?.joc || ''))));
// Poarta pe server: cât e pornită joaca liberă, jocurile ei se deschid doar când tabla e deschisă și jocul e bifat de părinte
// (aplicația le ascunde oricum; așa nici o adresă scrisă de mână nu le ocolește). Doar intrarea în joc: ce se joacă deja nu
// se taie la mijloc (minutele se opresc din puls, iar ecranul „Gata joaca pe azi!” îl închide).
for (const [seg, joc] of [['lume', 'lume'], ['oras', 'oras'], ['culori', 'culori'], ['piese', 'piese'], ['cartile', 'cartile'], ['scoala-jocuri', 'scoala-jocuri'], ['sah', 'sah'], ['gradina', 'gradina'], ['trasee-mele', 'traseu-meu']]) {
  router.get(`/copii/:id/${seg}`, (req, res, next) => {
    const s = copilul(req);
    if (JL.setari(s.id).activ) JL.porneste(s, joc); // 403 / 429 cu mesajul pentru copil, dacă nu e deschis acum
    next();
  });
}
const ultimPulsJL = new Map();
router.post('/copii/:id/joaca-libera/timp', (req, res) => {
  const s = copilul(req);
  const acum = Date.now();
  const ultim = ultimPulsJL.get(s.id);
  let sec = Math.max(0, Math.min(30, Number(req.body?.sec) || 0));
  if (ultim) sec = Math.min(sec, Math.round((acum - ultim) / 1000) + 2); // pulsuri dese (alt tab, reîncărcări): nu se adună de două ori
  ultimPulsJL.set(s.id, acum);
  // ca la /joc/timp: în timpul pe zi intră la contul gratuit sau când părintele a pus o limită
  const cuTimpZi = !F.premiumCopil(s.id) || SC.alese(s.id).limita_min != null;
  const st = JL.adauga(s, String(req.body?.joc || ''), sec, cuTimpZi);
  res.json({ ramas: F.ramas(s.id), joaca_libera: st });
});
// ---------- Marea provocare a săptămânii (testul de recapitulare) ----------
router.get('/copii/:id/marea-provocare', (req, res) => res.json(TS.stare(copilul(req))));
router.post('/copii/:id/marea-provocare', async (req, res) => {
  const s = copilul(req);
  if (F.ramas(s.id) === 0) throw new HttpError(429, 'Timpul de azi s-a terminat.');
  res.json(await TS.porneste(s));
});
router.post('/copii/:id/marea-provocare/:tid', (req, res) => res.json(TS.raspunde(copilul(req), req.params.tid, req.body?.raspunsuri)));
// ---------- 🎓 Testul unității: 10 întrebări după ultima lecție a unității, cu calificativ și diplomă ----------
router.post('/copii/:id/test-unitate', (req, res) => res.json(require('../test-unitate').porneste(copilul(req), String(req.body?.materie || ''), String(req.body?.unitate || ''))));
router.post('/copii/:id/test-unitate/:tid', (req, res) => res.json(require('../test-unitate').raspunde(copilul(req), req.params.tid, req.body?.raspunsuri)));
router.get('/copii/:id/diploma-unitate/:did', (req, res) => res.json(require('../test-unitate').diploma(copilul(req), req.params.did)));
// ---------- 🧭 Harta mea (părintele): unitățile colorate și „Exersează asta” ----------
router.get('/copii/:id/harta-mea', (req, res) => res.json(require('../harta-mea').harta(copilul(req, zonaParinte(req)))));
router.post('/copii/:id/exerseaza', (req, res) => {
  const s = copilul(req, zonaParinte(req));
  res.json(require('../harta-mea').exerseaza(s, String(req.body?.materie || ''), String(req.body?.unitate || '')));
});
// ---------- 🏛️ Muzeul meu: sălile, vitrina copilului, exponatele vizitate ----------
router.get('/copii/:id/muzeu', (req, res) => res.json(require('../muzeu').stare(copilul(req))));
router.post('/copii/:id/muzeu/duel', (req, res) => res.json(require('../muzeu').duel(copilul(req), req.body || {})));
router.post('/copii/:id/muzeu/:sala/:exponat', (req, res) => res.json(require('../muzeu').gata(copilul(req), req.params.sala, req.params.exponat, req.body || {})));
// ---------- 💡 „Știai că?” al zilei (Sclipi) ----------
router.get('/copii/:id/stiai-azi', (req, res) => res.json({ fapt: require('../stiai').azi(copilul(req)) }));
router.post('/copii/:id/stiai-azi', (req, res) => {
  const f = require('../stiai').raspunde(copilul(req), String(req.body?.raspuns || ''));
  if (!f) throw new HttpError(400, 'Răspunsul nu e valid.');
  res.json({ fapt: f });
});
router.get('/copii/:id/trofee', (req, res) => res.json(TS.vitrina(copilul(req).id)));
// poveștile citite acasă: steluțe, bănuți pentru steluțele noi; poveștile de noapte bună doar se țin minte
router.get('/copii/:id/povesti', (req, res) => res.json(require('../povesti-copil').stare(copilul(req))));
router.post('/copii/:id/povesti', (req, res) => res.json(require('../povesti-copil').citita(copilul(req), req.body)));
// 🗝️ Cufărul cu jocuri: ce e deschis, descoperirile, jocurile alese cu chei
router.get('/copii/:id/cufar', (req, res) => {
  const s = copilul(req);
  res.json({ ...require('../cufar').stare(s), joaca_libera: JL.stare(s) }); // 🎈 ce jocuri țin de joaca liberă (și starea ei)
});
router.post('/copii/:id/cufar/deschide', (req, res) => res.json(require('../cufar').deschide(copilul(req), String(req.body?.joc || ''))));
router.post('/copii/:id/cufar/vazut', (req, res) => res.json(require('../cufar').vazut(copilul(req))));
router.post('/copii/:id/scriem', (req, res) => res.json(require('../povesti-copil').scris(copilul(req), req.body)));
router.post('/copii/:id/timp-bonus/:sid', (req, res) => res.json(TB.raspunde(copilul(req), req.params.sid, req.body?.raspunsuri)));
// ---------- Kooli: turul de la prima intrare, „știi să citești?”, salutul pe nume ----------
router.post('/copii/:id/kooli', (req, res) => {
  const s = copilul(req);
  const b = req.body || {};
  const citeste = b.citeste === 0 || b.citeste === 1 ? b.citeste : undefined;
  const cuvinte = b.cuvinte_min == null ? null : Math.max(1, Math.min(400, Math.round(Number(b.cuvinte_min) || 0))) || null;
  res.json({ kooli: require('../kooli').salveaza(s.id, { intro: b.intro === true, citeste, cuvinte_min: cuvinte, voce: b.voce }) });
});
// vocea lui Kooli (cea aleasă de copil; ?v=M|F ca să le asculte pe amândouă la alegere)
const voceaCeruta = (req, s) => {
  const K = require('../kooli');
  const v = ['M', 'F', 'P', 'B'].includes(req.query.v) ? req.query.v : K.voceCopil(s.id, s.gender);
  return v === 'F' && K.VOCE_FATA_PE_PAUZA ? 'M' : v; // vocea de fată e pe pauză
};
const trimiteMp3 = (res, mp3, mesaj) => {
  if (!mp3) return res.status(404).json({ error: mesaj });
  res.set('Cache-Control', 'private, max-age=2592000');
  res.type('audio/mpeg').send(mp3);
};
// orice text citit de Kooli: întrebarea, fiecare variantă de răspuns
router.get('/copii/:id/voce.mp3', async (req, res) => {
  const s = copilul(req);
  // 📖 gata=1: doar o înregistrare care există deja (Citesc cu voce tare, „🔊 Ascultă cuvântul”); nu se face voce nouă
  if (req.query.gata === '1') return trimiteMp3(res, await require('../kooli').voceText(req.query.t, voceaCeruta(req, s), `copil:${s.id}`, { doarGata: true }), 'Nu avem încă înregistrarea.');
  // 503: serverul nu are vocea lui Kooli deloc (fără cheie): aplicația trece pe vocea dispozitivului
  if (!process.env.ELEVENLABS_API_KEY) return res.status(503).json({ error: 'Vocea lui Kooli nu e disponibilă acum.' });
  trimiteMp3(res, await require('../kooli').voceText(req.query.t, voceaCeruta(req, s), `copil:${s.id}`), 'Vocea lui Kooli nu e disponibilă acum.');
});
router.get('/copii/:id/kooli/:fel.mp3', async (req, res) => {
  const s = copilul(req);
  trimiteMp3(res, await require('../kooli').vocePentru(req.params.fel, s.first_name, voceaCeruta(req, s), `copil:${s.id}`), 'Salutul pe nume nu e disponibil.');
});

// Atelierul de pictură de acasă: copilul salvează pictura și primește bănuți după cât de frumos a pictat
router.post('/copii/:id/desene', (req, res) => {
  const s = copilul(req);
  const D = require('./desene');
  const { mime, buf } = D.imagineDin(req.body?.imagine);
  D.verificaLoc(s.id, buf.length);
  const desen = str(req.body?.desen, 'desen', { required: false, max: 40 }) || 'liber';
  const titlu = str(req.body?.titlu, 'titlu', { required: false, max: 80 }) || 'Pictura mea';
  const mod = ['cuminte', 'liber', 'intrebari'].includes(req.body?.mod) ? req.body.mod : 'cuminte';
  const total = Math.max(0, Math.min(60, Number(req.body?.zone_total) || 0));
  const pictate = Math.max(0, Math.min(total, Number(req.body?.zone_pictate) || 0));
  const sec = Math.max(0, Number(req.body?.sec) || 0);
  const id = Number(run('INSERT INTO student_desene (student_id, class_id, user_id, desen, titlu, mime, imagine) VALUES (?, ?, NULL, ?, ?, ?, ?)', s.id, s.class_id || null, desen, titlu, mime, buf).lastInsertRowid);
  const B = F.ATELIER;
  const zi = F.ziRo();
  const azi = one('SELECT bani, picturi FROM atelier_bani WHERE student_id = ? AND zi = ?', s.id, zi) || { bani: 0, picturi: 0 };
  // cât de bine: ce parte din desen e pictată; pictatul liber (fără pensula cuminte) e mai greu, deci primește în plus
  const parte = total ? pictate / total : 0;
  let bani = sec < B.min_sec ? 0 : parte >= 0.9 ? 3 : parte >= 0.6 ? 2 : parte >= 0.3 ? 1 : 0;
  const iesit = Math.max(0, Math.min(1, Number(req.body?.iesit) || 0));
  if (bani && mod === 'liber' && parte >= 0.9 && iesit < 0.2) bani += 2;
  if (bani && mod === 'intrebari') bani += 1;
  // a pictat la fel ca modelul (culorile sugerate): încă un bănuț; și pictatul cu culorile lui primește bănuții obișnuiți
  const caModelul = Math.max(0, Math.min(1, Number(req.body?.ca_modelul) || 0));
  const model = Boolean(bani && mod !== 'intrebari' && parte >= 0.9 && caModelul >= 0.7 && iesit < 0.3);
  if (model) bani += 1;
  bani = Math.max(0, Math.min(bani, B.max_zi - azi.bani));
  if (Produse.esteMic(s)) bani = 0; // 🧸 cei mici nu primesc bănuți: pictura se păstrează doar în galerie
  run('INSERT INTO atelier_bani (student_id, zi, bani, picturi) VALUES (?, ?, ?, 1) ON CONFLICT (student_id, zi) DO UPDATE SET bani = bani + excluded.bani, picturi = picturi + 1', s.id, zi, bani);
  if (bani) run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
  const nr = one('SELECT COUNT(*) AS n FROM student_desene WHERE student_id = ?', s.id).n;
  res.status(201).json({ id, bani, model: model && bani > 0, plafon: azi.bani + bani >= B.max_zi, coins: one('SELECT coins FROM students WHERE id = ?', s.id).coins, total: nr });
});
router.delete('/copii/:id/desene/:did', (req, res) => {
  const s = copilul(req);
  run('DELETE FROM student_desene WHERE id = ? AND student_id = ? AND user_id IS NULL', Number(req.params.did), s.id);
  res.json({ ok: true });
});
router.get('/copii/:id/desene/:did/imagine', (req, res) => require('./desene').imaginePentruCopil(res, copilul(req).id, req.params.did));

router.get('/copii/:id/fise', (req, res) => {
  res.json(F.fise(copilul(req)));
});
router.post('/copii/:id/fise/:fid/deschide', (req, res) => {
  const s = copilul(req);
  const r = F.deschideFisa(s, Number(req.params.fid));
  if (r.eroare === 404) throw new HttpError(404, 'Fișa nu există.');
  if (r.eroare === 402) throw new HttpError(402, 'Fișa e încuiată deocamdată. 🔒 O fișă se deschide în fiecare săptămână, după 5 zile de învățat la rând.');
  res.json({ ok: true, fisa: { id: r.fisa.id, lesson: r.fisa.lesson } });
});
router.post('/copii/:id/fise/:fid/gata', (req, res) => {
  const s = copilul(req);
  const f = one('SELECT * FROM fise_familie WHERE id = ? AND student_id = ?', Number(req.params.fid), s.id);
  if (!f) throw new HttpError(404, 'Fișa nu există.');
  if (!f.deschisa) throw new HttpError(402, 'Fișa este încă închisă.');
  const lista = (Array.isArray(req.body?.answers) ? req.body.answers.slice(0, 20) : []).filter((a) => a && a.lesson === f.lesson);
  const corecte = lista.filter((a) => a.correct === true).length;
  if (lista.length < F.FISA.exercitii) throw new HttpError(400, 'Fișa nu e terminată.');
  answers.salveaza({ orgId: s.org_id, classId: null, studentId: s.id }, lista);
  const prima = !f.done_at;
  run("UPDATE fise_familie SET correct = ?, total = ?, done_at = datetime('now') WHERE id = ?", corecte, lista.length, f.id);
  const r = F.rasplata(s, corecte, false);
  let coins = 0;
  let st = { adaugate: 0, promisiune: Pr.stare(s.id), atinsaAcum: false };
  if (prima) {
    st = Pr.adaugaStele(s, N.stele(corecte, lista.length), 'fisa', f.lesson);
    coins = 2;
    run('UPDATE students SET coins = coins + 2 WHERE id = ?', s.id);
    N.dupaFisa(s, f.lesson, { correct: corecte, total: lista.length });
  }
  res.json({ correct: corecte, total: lista.length, ...r, coins, stelute: st.adaugate, promisiune: st.promisiune, promisiune_atinsa: st.atinsaAcum });
});

// ---------- Promisiunea (obiectivul pus de părinte) și raportul săptămânii ----------
router.get('/copii/:id/promisiune', (req, res) => {
  const s = copilul(req);
  res.json({ promisiune: Pr.stare(s.id), istoric: Pr.istoric(s.id), emoji: Pr.EMOJI, tinta: Pr.TINTA });
});
router.put('/copii/:id/promisiune', (req, res) => {
  const p = zonaParinte(req);
  const r = Pr.seteaza(p.id, copilul(req, p), req.body);
  if (r.eroare) throw new HttpError(400, r.eroare);
  res.status(r.noua ? 201 : 200).json(r);
});
router.post('/copii/:id/promisiune/primit', (req, res) => {
  const p = zonaParinte(req);
  if (!Pr.primit(copilul(req, p))) throw new HttpError(400, 'Promisiunea nu este încă împlinită.');
  res.json({ ok: true, promisiune: null });
});
router.post('/copii/:id/promisiune/anuleaza', (req, res) => {
  const p = zonaParinte(req);
  if (!Pr.anuleaza(copilul(req, p))) throw new HttpError(404, 'Nu există o promisiune în curs.');
  res.json({ ok: true, promisiune: null });
});
// 📋 Raportul anual de evaluare (CP, clasa I), după ce învățătorul l-a trimis părintelui
router.get('/copii/:id/raport-anual', (req, res) => {
  const p = zonaParinte(req);
  res.json({ rapoarte: require('../raport-cp').pentruParinte(copilul(req, p).id) });
});
// 📝 Antrenament pentru Evaluarea Națională (clasele a II-a și a IV-a): copilul lucrează, părintele corectează cu baremul
const ENA = () => require('../en-acasa');
router.get('/copii/:id/en', (req, res) => res.json(ENA().lista(copilul(req))));
router.post('/copii/:id/en/:testId', (req, res) => res.json(ENA().porneste(copilul(req), req.params.testId)));
router.put('/copii/:id/en/incercari/:aid', (req, res) => res.json(ENA().salveaza(copilul(req), req.params.aid, req.body?.raspunsuri, req.body?.secunde)));
router.post('/copii/:id/en/incercari/:aid/predau', (req, res) => res.json(ENA().preda(copilul(req), req.params.aid, req.body?.raspunsuri, req.body?.secunde)));
router.get('/copii/:id/en/incercari/:aid', (req, res) => res.json(ENA().pentruCopil(copilul(req), req.params.aid)));
router.get('/copii/:id/en-parinte', (req, res) => {
  const p = zonaParinte(req);
  res.json(ENA().pentruParinte(copilul(req, p)));
});
router.get('/copii/:id/en-parinte/:aid', (req, res) => {
  const p = zonaParinte(req);
  res.json(ENA().corectare(copilul(req, p), req.params.aid));
});
router.put('/copii/:id/en-parinte/:aid', (req, res) => {
  const p = zonaParinte(req);
  res.json(ENA().puncteaza(copilul(req, p), req.params.aid, req.body?.puncte));
});
router.get('/copii/:id/raport', (req, res) => {
  const p = zonaParinte(req);
  const s = copilul(req, p);
  const r = Pr.raport(s, String(req.query.de || ''));
  // Marea provocare a săptămânii și minutele câștigate cu întrebări, în săptămâna raportului
  const prov = TS.pentruParinte(s.id, 60).find((x) => x.saptamana === r.de) || null;
  const bonus = one('SELECT COUNT(*) AS seturi, COALESCE(SUM(trecut), 0) AS castigate, COALESCE(SUM(sec), 0) / 60 AS minute FROM timp_bonus WHERE student_id = ? AND zi BETWEEN ? AND ? AND corecte IS NOT NULL', s.id, r.de, r.pana);
  const povesti = require('../povesti-copil').pentruParinte(s.id, r.de, r.pana);
  const unitati = require('../test-unitate').pentruParinte(s.id).filter((x) => { const z = F.ziRoDin(x.la); return z >= r.de && z <= r.pana; });
  const jl = JL.pentruParinte(s.id, r.de, r.pana); // 🎈 minutele de joacă liberă: azi și în săptămâna raportului
  res.json({ ...r, provocare: prov, timp_bonus: bonus.seturi ? bonus : null, povesti: povesti.citite ? povesti : null, unitati: unitati.length ? unitati : null, joaca_libera: jl.activ || jl.minute ? jl : null });
});

// ---------- lecțiile animate, acasă (pagina /lectie-animata.html?copil=…) ----------
router.get('/copii/:id/lectie-animata', async (req, res) => {
  const s = copilul(req);
  const { withProgress } = require('../domain');
  await LA.incarca();
  // lecțiile cu două variante: ce nivel a terminat copilul (1 = De bază, 2 = Completă)
  const niveluri = Object.fromEntries(F.niveluriAnimate(s.id));
  res.json({ copil: { id: s.id, first_name: s.first_name, gender: s.gender, level: withProgress(s).level, grade: F.gradeOf(s), kooli_voce: require('../kooli').voceCopil(s.id, s.gender) }, ramas: F.ramas(s.id), limite: F.limiteOffline(s.id), promisiune: Pr.stare(s.id), niveluri });
});
router.post('/copii/:id/lectie-animata/:lectie/gata', async (req, res) => {
  const s = copilul(req);
  await LA.incarca();
  const l = LA.lectie(req.params.lectie);
  if (!l) throw new HttpError(404, 'Lecția nu există.');
  const total = int(req.body?.total, 'Totalul', { min: 1, max: 30 });
  const corecte = int(req.body?.corecte, 'Răspunsurile corecte', { min: 0, max: total });
  // varianta Aprofundată („complet”) / Completă de la clasa a IV-a („integral”) se socotește doar dacă lecția o are
  // și dacă s-au dat destule întrebări; altfel, nivelul de dedesubt
  const nv = LA.nivelValid(l.id, req.body?.nivel);
  const nivel = nv === 'integral' && total >= F.ANIMATA.min_integral ? 'integral' : nv !== 'baza' && total >= F.ANIMATA.min_complet ? 'complet' : 'baza';
  F.adaugaTimp(s.id, req.body?.sec);
  // o lecție urmărită până la capăt: 1–3 steluțe (o dată pe zi pentru aceeași lecție);
  // varianta Completă: încă 2 steluțe (tot o dată pe zi), ca registru separat, ca 1–3 să rămână nota lecției
  const n = corecte >= total - 1 ? 3 : corecte >= total * 0.6 ? 2 : 1;
  const dejaBaza = Pr.azi(s.id, 'animata', l.id);
  const dejaComplet = nivel !== 'baza' && Pr.azi(s.id, nivel, l.id);
  const repetata = nivel !== 'baza' ? dejaBaza && dejaComplet : dejaBaza;
  let st = { adaugate: 0, promisiune: Pr.stare(s.id), atinsaAcum: false };
  let r = { xp: 0, coins: 0, banuti: 0 };
  let bonus = 0;
  // pregătitoarea: lecția animată reușită (8 răspunsuri bune din 10) deschide lecția următoare de pe drum;
  // dacă nu trece, copilul reia doar exercițiile („A doua încercare”) și trimite din nou rezultatul lor
  const trecuta = F.gradeOf(s) === 0 ? corecte >= Math.ceil((total * F.ANIMATA.prag_cp) / 10) : null;
  if (trecuta)
    run("INSERT INTO drum (student_id, lesson, facuta) VALUES (?, ?, 1) ON CONFLICT (student_id, lesson) DO UPDATE SET facuta = 1, at = datetime('now')", s.id, l.id);
  // efortul, nu viteza: +1 bănuț pe greșeală reparată (cel mult 3), o dată pe zi pentru aceeași lecție
  const reparate = int(req.body?.reparate ?? 0, 'Greșelile reparate', { min: 0, max: 30 });
  let efort = 0;
  if (reparate > 0 && !one('SELECT 1 AS x FROM animata_efort WHERE student_id = ? AND lectie = ? AND zi = ?', s.id, l.id, F.ziRo())) {
    efort = Math.min(reparate, F.ANIMATA.efort_max);
    run('INSERT INTO animata_efort (student_id, lectie, zi, banuti) VALUES (?, ?, ?, ?)', s.id, l.id, F.ziRo(), efort);
    run('UPDATE students SET coins = coins + ? WHERE id = ?', efort, s.id);
  }
  if (!repetata) {
    r = F.rasplataAnimata(s, l.id, nivel, corecte);
    if (!dejaBaza) st = Pr.adaugaStele(s, n, 'animata', l.id);
    if (nivel !== 'baza' && !dejaComplet) {
      const b = Pr.adaugaStele(s, nivel === 'integral' ? F.ANIMATA.bonus_integral : F.ANIMATA.bonus_complet, nivel, l.id);
      bonus = b.adaugate;
      st = { adaugate: st.adaugate + b.adaugate, promisiune: b.promisiune, atinsaAcum: st.atinsaAcum || b.atinsaAcum };
    }
    N.dupaAnimata(s, l, { correct: corecte, total, stele: n });
  }
  // abțibildul lecției, o dată pe lecție: la pregătitoare cu pragul drumului, la clasele I–IV cu cel puțin
  // jumătate din răspunsuri bune
  const AC = require('../album-copil');
  const reusita = trecuta ?? AC.reusitaAnimata(corecte, total);
  if (reusita) AC.animataReusita(s.id, l.id);
  const abtibild = reusita ? AC.pentruLectie(s, { id: l.id }) : null;
  // jocurile de după lecție („Hai la joacă”) folosesc întrebările ei (la Completă: simple și mai grele)
  await require('../lectie-joc').alege(s, l.id, nivel).catch(() => {});
  res.json({
    stele: n, stelute: st.adaugate, bonus, repetata, nivel, nivel_atins: F.nivelAnimata(s.id, l.id), banuti: r.banuti || 0,
    xp: r.xp, levelUp: !!r.levelUp, level: r.level, promisiune: st.promisiune, promisiune_atinsa: st.atinsaAcum, ramas: F.ramas(s.id),
    trecuta, reusita, efort, abtibild,
  });
});

// ---------- mesajele pentru părinte și setările ----------
router.get('/notificari', (req, res) => {
  const p = zonaParinte(req);
  res.json({ notificari: N.lista(p.id), necitite: N.necitite(p.id), email: require('../email').configurat() });
});
router.post('/notificari/citite', (req, res) => {
  const p = zonaParinte(req);
  const ids = Array.isArray(req.body?.ids) ? req.body.ids.map(Number).filter(Number.isInteger).slice(0, 200) : null;
  if (ids?.length) run(`UPDATE notificari SET citita = 1 WHERE parent_id = ? AND id IN (${ids.map(() => '?').join(',')})`, p.id, ...ids);
  else if (!ids) run('UPDATE notificari SET citita = 1 WHERE parent_id = ?', p.id);
  res.json({ necitite: N.necitite(p.id) });
});
router.put('/setari', (req, res) => {
  const p = zonaParinte(req);
  if (req.body?.email_pref !== undefined) run('UPDATE parents SET email_pref = ? WHERE id = ?', oneOf(req.body.email_pref, 'Emailurile', N.PREFERINTE), p.id);
  if (req.body?.push_lectii !== undefined) run('UPDATE parents SET push_lectii = ? WHERE id = ?', req.body.push_lectii ? 1 : 0, p.id);
  res.json({ ok: true });
});

// 🌐 limba aplicației, aleasă de părinte (în zona lui) și ținută în cont: copiii o au pe dispozitivele familiei
router.put('/limba', (req, res) => {
  const p = cont(req);
  const limba = require('../limbi').limbaValida(req.body?.limba);
  run('UPDATE parents SET limba = ? WHERE id = ?', limba, p.id);
  res.json({ ok: true, limba });
});

// ---------- Premium: încercarea gratuită și plata ----------
router.post('/plan/proba', (req, res) => {
  const p = zonaParinte(req);
  const pana = Pl.incepeProba(p);
  if (!pana) throw new HttpError(409, 'Ați folosit deja cele 7 zile gratuite.');
  res.json({ premium_until: pana });
});
// 🎒 codul primit de la un centru (after-school): zile de Premium, o singură dată pe familie, fără card
router.post('/plan/cod', (req, res) => {
  const p = zonaParinte(req);
  const r = require('../centru-cod').aplica(p, req.body?.cod);
  require('../statistici').premium(p.id, 'centru_cod', 'apasat');
  res.json(r);
});
// ⭐ plata pe copil: părintele alege copiii Premium (copii: [id]); cu un abonament activ, o plată nouă îl înlocuiește
// (alt număr de copii sau alt plan): cel vechi se oprește singur, iar partea neconsumată rămâne credit pentru plățile următoare
router.post('/plan/plata', async (req, res) => {
  const p = zonaParinte(req);
  const plan = oneOf(req.body?.plan, 'Planul', ['luna', 'an']);
  require('../statistici').premium(p.id, 'plata', 'apasat');
  if (!Pl.configurat()) throw new HttpError(503, 'Plata online va fi disponibilă în curând.');
  const copii = Pl.copiiAlesi(p, req.body?.copii);
  if (!copii.length) throw new HttpError(400, 'Alegeți copiii pentru care plătiți Premium.');
  const ab = Pl.stare(p).abonament;
  if (ab && ab.copii === copii.length && ab.plan === plan) throw new HttpError(409, 'Abonamentul are deja acest număr de copii. Ca să alegeți alt copil, apăsați „Salvează copiii aleși”.');
  res.json({ url: await Pl.pornestePlata(p, plan, copii) });
});
// ⭐ alt copil acoperit, cu același abonament (fără plată): un loc liber oricând, o înlocuire o dată la 30 de zile
router.put('/plan/copii', (req, res) => {
  const p = zonaParinte(req);
  const acoperiti = Pl.schimbaCopii(one('SELECT * FROM parents WHERE id = ?', p.id), req.body?.copii);
  res.json({ acoperiti, plan: Pl.stare(one('SELECT * FROM parents WHERE id = ?', p.id)) });
});
// 📊 o ofertă Premium văzută sau apăsată (pentru statisticile platformei; doar locurile din lista server/statistici.js)
router.post('/stat/premium', (req, res) => {
  const p = cont(req);
  if (F.premium(p.id)) return res.json({ ok: false }); // are deja Premium
  res.json({ ok: require('../statistici').premium(p.id, String(req.body?.carlig || ''), req.body?.ce === 'apasat' ? 'apasat' : 'vazut') });
});
router.post('/plan/portal', async (req, res) => {
  const p = zonaParinte(req);
  if (!Pl.configurat()) throw new HttpError(503, 'Plata online nu este pornită.');
  const url = await Pl.portal(p);
  if (!url) throw new HttpError(404, 'Nu aveți încă un abonament plătit.');
  res.json({ url });
});

// ---------- comunitatea: prieteni (aprobați de părinți), reacții, provocări (fără clasament) ----------
router.get('/copii/:id/comunitate', (req, res) => {
  const s = copilul(req);
  res.json(C.pentruCopil(s, { premium: F.premiumCopil(s.id) }));
});
router.post('/copii/:id/reactie', (req, res) => {
  const s = copilul(req);
  const r = C.reactie(s, Number(req.body?.spre), String(req.body?.tip || ''));
  if (r.eroare) throw new HttpError(400, r.eroare);
  res.json(r);
});
router.post('/copii/:id/provocare', (req, res) => {
  const s = copilul(req);
  if (!F.premiumCopil(s.id)) throw new HttpError(402, 'Țelul comun cu prietenii e încuiat deocamdată. 🔒');
  const r = C.provoaca(s, Number(req.body?.spre));
  if (r.eroare) throw new HttpError(400, r.eroare);
  res.status(201).json(r);
});
router.post('/copii/:id/provocare/:pid', (req, res) => {
  const s = copilul(req);
  if (!C.raspundeProvocare(s, Number(req.params.pid), !!req.body?.accepta)) throw new HttpError(404, 'Provocarea nu mai este valabilă.');
  res.json({ ok: true });
});
// ---------- duelul cu prietenul (cel care provoacă alege domeniul; întrebările de la clasa celui mai mic) ----------
const D = require('../duel');
router.get('/copii/:id/dueluri', (req, res) => res.json(D.pentruCopil(copilul(req))));
router.post('/copii/:id/duel', (req, res) => {
  const s = copilul(req);
  res.status(201).json(D.provoaca(s, Number(req.body?.spre), String(req.body?.domeniu || '')));
});
router.get('/copii/:id/duel/:did', (req, res) => res.json(D.pentruJoc(copilul(req), Number(req.params.did))));
router.post('/copii/:id/duel/:did/start', (req, res) => res.json(D.porneste(copilul(req), Number(req.params.did))));
router.post('/copii/:id/duel/:did/raspuns', (req, res) => {
  const s = copilul(req);
  const ales = Number(req.body?.ales);
  res.json(D.raspunde(s, Number(req.params.did), Number(req.body?.i), Number.isInteger(ales) ? ales : -1));
});
router.post('/copii/:id/duel/:did/refuz', (req, res) => res.json(D.refuza(copilul(req), Number(req.params.did))));
router.get('/copii/:id/duel/:did/rezultat', (req, res) => res.json(D.rezultat(copilul(req), Number(req.params.did))));
// jocul de acasă, după lecție: singur sau cu părintele pe același telefon (fără echipe)
router.get('/copii/:id/joc-acasa', (req, res) => {
  const s = copilul(req);
  const ramas = F.ramas(s.id);
  if (ramas === 0) throw new HttpError(429, 'Timpul de azi s-a terminat.');
  res.json({ ...D.deAcasa(s, String(req.query.domeniu || 'auto'), Number(req.query.n) || 10), ramas });
});
// 🎯 Nivelul potrivit (F1): Ușor / Normal / Greu pe copil și pe materie, după răspunsuri (nivel-potrivit.js)
const NP = require('../nivel-potrivit');
const materieNP = (m) => {
  const v = NP.materieValida(m);
  if (!v) throw new HttpError(400, 'Materia nu există.');
  return v;
};
router.get('/copii/:id/nivel-potrivit', (req, res) => res.json(NP.pentruCopil(copilul(req).id)));
router.post('/copii/:id/nivel-potrivit/raspuns', (req, res) => {
  const s = copilul(req);
  const b = req.body || {};
  if (Array.isArray(b.raspunsuri)) return res.json({ materii: NP.raspunsuri(s.id, b.raspunsuri) });
  res.json(NP.raspuns(s.id, materieNP(b.materie), b.corect === true || b.corect === 1));
});
router.post('/copii/:id/nivel-potrivit/mai-greu', (req, res) => res.json(NP.maiGreu(copilul(req).id, materieNP(req.body?.materie))));
// întrebări noi la o materie, la nivelul de acum (Întrebările rapide le schimbă pe cele rămase când urcă sau coboară)
router.get('/copii/:id/nivel-potrivit/intrebari', (req, res) => {
  const s = copilul(req);
  if (F.ramas(s.id) === 0) throw new HttpError(429, 'Timpul de azi s-a terminat.');
  const clasa = F.gradeOf(s);
  const m = materieNP(req.query.materie);
  if (!D.domenii(clasa).some((d) => d.id === m)) throw new HttpError(400, 'Materia nu e la clasa copilului.');
  const n = Math.max(1, Math.min(15, Number(req.query.n) || 5));
  const q = D.intrebari(clasa, m, require('node:crypto').randomInt(1, 2 ** 31), n, NP.pentru(s.id));
  res.json({ intrebari: q.map((x) => ({ prompt: x.prompt, rostit: x.rostit || undefined, visual: x.visual, choices: x.choices, corect: x.corect, materie: x.materie, nivel: x.nivel })) });
});
// zona părintelui: „exersează la nivelul potrivit” pe materie; potrivit singur (recomandat) sau ales de părinte
router.get('/copii/:id/nivel-potrivit/parinte', (req, res) => {
  const p = zonaParinte(req);
  res.json(NP.pentruParinte(copilul(req, p).id));
});
router.put('/copii/:id/nivel-potrivit', (req, res) => {
  const p = zonaParinte(req);
  const r = NP.alege(copilul(req, p).id, req.body?.nivel ?? null);
  if (!r) throw new HttpError(400, 'Alegeți Ușor, Normal sau Greu.');
  res.json(r);
});
// „Din lecția de azi”: lecția aleasă pentru jocuri și comoara ei (bănuți)
const LJ = require('../lectie-joc');
router.get('/copii/:id/lectie-joc', (req, res) => res.json(LJ.stare(copilul(req))));
router.post('/copii/:id/lectie-joc', async (req, res) => res.json(await LJ.alege(copilul(req), req.body?.lectie, req.body?.nivel)));
router.delete('/copii/:id/lectie-joc', (req, res) => res.json(LJ.opreste(copilul(req))));
router.post('/copii/:id/lectie-joc/rasplata', (req, res) => res.json(LJ.rasplataJocAcasa(copilul(req), req.body?.corecte)));
// duelul LIVE: invitație → prietenul acceptă → amândoi joacă deodată (telefoanele întreabă starea o dată pe secundă)
const DL = require('../duel-live');
router.get('/copii/:id/duel-live', (req, res) => res.json(DL.pentruCopil(copilul(req))));
router.post('/copii/:id/duel-live', (req, res) => res.status(201).json(DL.invita(copilul(req), Number(req.body?.spre), String(req.body?.domeniu || ''))));
router.get('/copii/:id/duel-live/:did', (req, res) => res.json(DL.stare(copilul(req), Number(req.params.did))));
router.post('/copii/:id/duel-live/:did/accept', (req, res) => res.json(DL.accepta(copilul(req), Number(req.params.did))));
router.post('/copii/:id/duel-live/:did/refuz', (req, res) => res.json(DL.refuza(copilul(req), Number(req.params.did))));
router.post('/copii/:id/duel-live/:did/raspuns', (req, res) => {
  const ales = Number(req.body?.ales);
  res.json(DL.raspunde(copilul(req), Number(req.params.did), Number(req.body?.i), Number.isInteger(ales) ? ales : -1));
});
// ⚔️ duelul LIVE părinte–copil, fiecare pe telefonul lui, în același cont de familie (duel-parinte.js).
// Telefonul părintelui se recunoaște după tokenul duelului (`t`), primit când trimite invitația din zona părintelui
// (cu PIN) sau când acceptă invitația copilului (fără PIN: doar ca să joace, fără acces la zona părintelui).
const DP = require('../duel-parinte');
const tokenDuel = (req) => String(req.body?.t || req.query?.t || '');
const alesDuel = (req) => {
  const ales = Number(req.body?.ales);
  return Number.isInteger(ales) ? ales : -1;
};
router.get('/duel-parinte', (req, res) => res.json(DP.pentruFamilie(cont(req), Number(req.query.copil) || null)));
router.get('/duel-parinte/copil/:sid', (req, res) => {
  const p = zonaParinte(req);
  res.json(DP.info(p, copilul(req, p, req.params.sid)));
});
router.post('/duel-parinte', (req, res) => res.status(201).json(DP.parinteInvita(zonaParinte(req), Number(req.body?.copil), String(req.body?.domeniu || ''))));
router.get('/duel-parinte/:did', (req, res) => res.json(DP.stareParinte(cont(req), Number(req.params.did), tokenDuel(req))));
router.post('/duel-parinte/:did/accept', (req, res) => res.json(DP.parinteAccepta(cont(req), Number(req.params.did))));
router.post('/duel-parinte/:did/refuz', (req, res) => res.json(DP.parinteRefuza(cont(req), Number(req.params.did), tokenDuel(req))));
router.post('/duel-parinte/:did/raspuns', (req, res) => res.json(DP.parinteRaspunde(cont(req), Number(req.params.did), tokenDuel(req), Number(req.body?.i), alesDuel(req))));
router.get('/copii/:id/duel-parinte', (req, res) => res.json(DP.info(cont(req), copilul(req))));
router.post('/copii/:id/duel-parinte', (req, res) => res.status(201).json(DP.copilInvita(cont(req), copilul(req), String(req.body?.domeniu || ''), String(req.body?.cine || ''))));
router.get('/copii/:id/duel-parinte/:did', (req, res) => res.json(DP.stareCopil(cont(req), copilul(req), Number(req.params.did))));
router.post('/copii/:id/duel-parinte/:did/accept', (req, res) => res.json(DP.copilAccepta(cont(req), copilul(req), Number(req.params.did))));
router.post('/copii/:id/duel-parinte/:did/refuz', (req, res) => res.json(DP.copilRefuza(cont(req), copilul(req), Number(req.params.did))));
router.post('/copii/:id/duel-parinte/:did/raspuns', (req, res) => res.json(DP.copilRaspunde(cont(req), copilul(req), Number(req.params.did), Number(req.body?.i), alesDuel(req))));
// jocurile clasei acasă: catalogul (cu modurile fiecăruia), rezultatele, jocul ONLINE cu un prieten
const JO = require('../joc-online');
router.get('/jocuri-clasice', (req, res) => {
  const { GAMES } = require('../games');
  res.json({ jocuri: GAMES.filter((g) => g.acasa?.length).map((g) => ({ id: g.id, titlu: g.title, icon: g.icon, descriere: g.description, moduri: g.acasa, materii: g.materiiAcasa || null, url: g.urlAcasa })) });
});
router.post('/copii/:id/joc-clasic/rezultat', (req, res) => res.json(JO.rezultatAcasa(copilul(req), req.body || {})));
router.get('/copii/:id/joc-online', (req, res) => {
  const s = copilul(req);
  res.json({ ...JO.pentruCopil(s), grupuri: require('../grup').invitatii(s), sah: require('../sah-prieteni').invitatiiLive(s) });
});
// 👫 jocurile în grup (până la 20 de copii): gazda deschide camera și invită; intrarea e pe /ws/grup
const Gr = require('../grup');
router.post('/copii/:id/grup', (req, res) => res.json(Gr.deschide(copilul(req), String(req.body?.joc || ''))));
router.post('/copii/:id/grup/:gid/invita', (req, res) => res.json(Gr.invita(copilul(req), req.params.gid, req.body?.spre)));
router.post('/copii/:id/grup/:gid/refuz', (req, res) => res.json(Gr.refuza(copilul(req), req.params.gid)));
router.post('/copii/:id/joc-online', (req, res) => res.status(201).json(JO.invita(copilul(req), Number(req.body?.spre), String(req.body?.joc || ''))));
router.get('/copii/:id/joc-online/:jid', (req, res) => res.json(JO.stare(copilul(req), Number(req.params.jid))));
router.post('/copii/:id/joc-online/:jid/accept', (req, res) => res.json(JO.accepta(copilul(req), Number(req.params.jid))));
router.post('/copii/:id/joc-online/:jid/refuz', (req, res) => res.json(JO.refuza(copilul(req), Number(req.params.jid))));
router.post('/copii/:id/joc-online/:jid/ev', (req, res) => res.json(JO.trimite(copilul(req), Number(req.params.jid), req.body?.date)));
router.get('/copii/:id/joc-online/:jid/ev', async (req, res) => {
  const s = copilul(req);
  res.json(await JO.evenimente(s, Number(req.params.jid), req.query.dupa, { asteapta: req.query.asteapta !== '0', req }));
});
router.post('/copii/:id/joc-online/:jid/rezultat', (req, res) => res.json(JO.rezultat(copilul(req), Number(req.params.jid), req.body || {})));
router.post('/copii/:id/joc-online/:jid/revansa', (req, res) => res.json(JO.redeschide(copilul(req), Number(req.params.jid))));
router.post('/copii/:id/joc-online/:jid/iesire', (req, res) => res.json(JO.iese(copilul(req), Number(req.params.jid))));
router.get('/prieteni', (req, res) => {
  const p = zonaParinte(req);
  res.json({ copii: C.pentruParinte(p.id) });
});
router.post('/prieteni/cerere', (req, res) => {
  const p = zonaParinte(req);
  const s = copilul(req, p, req.body?.copil);
  // codurile nu se pot ghici încercând la rând: cel mult 20 de cereri pe oră și 6 coduri greșite pe oră
  const ORA = 60 * 60e3;
  verificaIncercari(`cerere|${p.id}`, 20, ORA, 'Ați trimis multe cereri de prietenie. Mai încercați peste o oră.');
  verificaIncercari(`cerere-gresit|${p.id}`, 6, ORA, 'Prea multe coduri greșite. Verificați codul cu părintele celuilalt copil și mai încercați peste o oră.');
  gresit(`cerere|${p.id}`, ORA);
  const r = C.cerere(s, str(req.body?.cod, 'Codul', { required: true, max: 20 }));
  if (r.eroare) {
    if (r.negasit) gresit(`cerere-gresit|${p.id}`, ORA);
    throw new HttpError(400, r.eroare);
  }
  res.status(201).json(r);
});
router.post('/prieteni/cerere/:cid', (req, res) => {
  const p = zonaParinte(req);
  if (!C.raspunde(p.id, Number(req.params.cid), !!req.body?.accepta)) throw new HttpError(404, 'Cererea nu mai există.');
  res.json({ ok: true, cereri_prieteni: C.cereriNoi(p.id) });
});
router.post('/prieteni/sterge', (req, res) => {
  const p = zonaParinte(req);
  const s = copilul(req, p, req.body?.copil);
  C.sterge(s.id, Number(req.body?.prieten));
  res.json({ ok: true });
});

// ---------- chatul cu prietenii ----------
const raspunsChat = (res, r) => {
  if (r.eroare) return res.status(r.cod).json({ error: r.eroare, mesaj: r.mesaj });
  res.status(201).json(r);
};
router.get('/copii/:id/chat/:alt', (req, res) => {
  const d = Chat.deschide(copilul(req), Number(req.params.alt));
  if (!d) throw new HttpError(404, 'Nu am găsit prietenul.');
  res.json(d);
});
router.post('/copii/:id/chat/:alt', (req, res) => raspunsChat(res, Chat.trimite(copilul(req), Number(req.params.alt), req.body)));
router.post('/copii/:id/chat/:alt/raporteaza', (req, res) => {
  if (!Chat.raporteaza(copilul(req), Number(req.body?.mesaj))) throw new HttpError(404, 'Nu am găsit mesajul.');
  res.json({ ok: true });
});
router.get('/chat', (req, res) => {
  const p = zonaParinte(req);
  res.json({ copii: Chat.pentruParinte(p.id), ore: Chat.ORE });
});
router.get('/chat/:id/:alt', (req, res) => {
  const p = zonaParinte(req);
  res.json({ mesaje: Chat.citestePentruParinte(copilul(req, p), Number(req.params.alt)) });
});
router.put('/chat/:id', (req, res) => {
  const p = zonaParinte(req);
  const s = copilul(req, p);
  run('UPDATE students SET chat_oprit = ? WHERE id = ?', req.body?.oprit ? 1 : 0, s.id);
  res.json({ ok: true, chat_oprit: !!req.body?.oprit });
});

// ---------- garderoba avatarului ----------
const G = require('../garderoba');
const stareG = (s) => ({ nivel: require('../domain').withProgress(s).level, premium: F.premiumCopil(s.id) });
router.get('/copii/:id/garderoba', (req, res) => {
  const s = copilul(req);
  res.json(G.pentruCopil(s, stareG(s)));
});
router.post('/copii/:id/garderoba/cumpara', (req, res) => {
  const s = copilul(req);
  res.json(G.cumpara(s, req.body?.obiect, stareG(s)));
});
router.put('/copii/:id/garderoba/tinuta', (req, res) => {
  const s = copilul(req);
  res.json({ tinuta: G.imbraca(s, req.body?.tinuta) });
});

// ---------- timpul petrecut în jocuri (intră în limita zilnică a contului gratuit) ----------
const ultimPuls = new Map();
router.post('/copii/:id/joc/timp', (req, res) => {
  const s = copilul(req);
  const acum = Date.now();
  const ultim = ultimPuls.get(s.id);
  let sec = Math.max(0, Math.min(30, Number(req.body?.sec) || 0));
  if (ultim) sec = Math.min(sec, Math.round((acum - ultim) / 1000) + 2);
  ultimPuls.set(s.id, acum);
  if (sec > 0) F.ziActiva(s.id); // ziua contează la ținta săptămânii (și pentru Premium, fără să intre în limită)
  // la Premium timpul se numără doar când părintele a pus o limită pe zi (altfel nu e nicio limită)
  if (!F.premiumCopil(s.id) || SC.alese(s.id).limita_min != null) F.adaugaTimp(s.id, sec);
  res.json({ ramas: F.ramas(s.id) });
});

// ---------- 📱 un profil de copil pe un singur dispozitiv o dată (acasă; Flavian, 30.12.2026) ----------
// Telefonul sau tableta trimite id-ul lui (ținut în localStorage) cât timp profilul copilului e deschis. Dispozitivul
// care deschide profilul îl ia (preia: true); celălalt, la pulsul următor, vede „s-a deschis pe alt dispozitiv” și îl
// poate lua înapoi oricând (tot cu preia: true), deci nu se blochează nimeni. Zona părintelui și școala nu trimit nimic.
const PULS_DISPOZITIV = 2 * 60e3; // un dispozitiv fără puls de 2 minute nu mai ține profilul
router.post('/copii/:id/dispozitiv', (req, res) => {
  const s = copilul(req);
  const d = String(req.body?.dispozitiv || '');
  // fără un id bun, sau conturile demo (folosite de mulți deodată, la prezentări): nu oprim nimic
  if (!/^[A-Za-z0-9_-]{8,64}$/.test(d) || require('../demo-scoala').eDemo(req.parinte?.email)) return res.json({ ok: true });
  const acum = Date.now();
  const r = one('SELECT dispozitiv, vazut FROM dispozitiv_copil WHERE student_id = ?', s.id);
  const altul = !!r && r.dispozitiv !== d && acum - r.vazut <= PULS_DISPOZITIV;
  if (altul && req.body?.preia !== true) return res.json({ ok: false, prenume: s.first_name });
  run('INSERT INTO dispozitiv_copil (student_id, dispozitiv, vazut) VALUES (?, ?, ?) ON CONFLICT (student_id) DO UPDATE SET dispozitiv = excluded.dispozitiv, vazut = excluded.vazut', s.id, d, acum);
  res.json({ ok: true, preluat: altul });
});

// ---------- 🧸 Acasă 3–6 ani (pagina /mici): minutele, setările, povestea de noapte (server/mici.js) ----------
const M = require('../mici');
function copilMic(req, p) {
  const s = copilul(req, p);
  if (!Produse.esteMic(s)) throw new HttpError(400, 'Acest profil nu este pentru grădiniță.');
  return s;
}
const deschisMici = () => {
  if (!Produse.pornit('acasa_mici')) throw new HttpError(403, 'Varianta pentru 3–6 ani nu este deschisă încă.');
};
router.get('/copii/:id/mici', (req, res) => res.json(M.stare(copilMic(req))));
router.post('/copii/:id/mici/timp', (req, res) => {
  deschisMici();
  const s = copilMic(req);
  const acum = Date.now();
  const ultim = ultimPuls.get(s.id);
  let sec = Math.max(0, Math.min(30, Number(req.body?.sec) || 0));
  if (ultim) sec = Math.min(sec, Math.round((acum - ultim) / 1000) + 2);
  ultimPuls.set(s.id, acum);
  if (sec > 0) (F.ziActiva(s.id), F.adaugaTimp(s.id, sec)); // la cei mici, timpul se numără mereu (și cu Premium)
  res.json({ ramas: M.ramas(s.id) });
});
router.put('/copii/:id/mici/setari', (req, res) => {
  const p = zonaParinte(req); // setările le schimbă doar părintele (cu PIN)
  const s = copilMic(req, p);
  try {
    M.salveazaSetari(s, req.body || {});
  } catch (e) {
    throw new HttpError(e.status || 400, e.message);
  }
  res.json(M.stare(copilMic(req, p)));
});
router.post('/copii/:id/mici/noapte', (req, res) => {
  deschisMici();
  const s = copilMic(req);
  const poveste = str(req.body?.poveste, 'Povestea', { max: 40 });
  const n = M.ascultaNoapte(s.id, poveste);
  if (!n.poate && n.motiv !== 'oprita') require('../statistici').premium(req.parinte?.id, 'mici_noapte'); // o limită a planului gratuit, atinsă
  if (!n.poate) throw new HttpError(403, n.motiv === 'oprita' ? 'Povestea de noapte este oprită din setări.' : 'Povestea de noapte din această săptămână a fost ascultată.');
  res.json({ noapte: n });
});
// 🌼 Poienița lui Kooli și 📒 Albumul (server/poienita.js): doar familia copilului (copilul() verifică părintele)
const Po = require('../poienita');
const prinPoienita = (f) => {
  try {
    return f();
  } catch (e) {
    throw new HttpError(e.status || 400, e.message);
  }
};
router.post('/copii/:id/mici/facut', (req, res) => {
  deschisMici();
  const s = copilMic(req);
  res.json(prinPoienita(() => Po.inregistreaza(s.id, { fel: req.body?.fel, ce: req.body?.ce, titlu: req.body?.titlu })));
});
router.get('/copii/:id/mici/poienita', (req, res) => res.json(Po.poienita(copilMic(req).id)));
router.put('/copii/:id/mici/poienita/:element', (req, res) => {
  deschisMici();
  const s = copilMic(req);
  res.json(prinPoienita(() => Po.muta(s.id, req.params.element, req.body?.x, req.body?.y)));
});
router.post('/copii/:id/mici/poienita/vazut', (req, res) => res.json(Po.vazut(copilMic(req).id, req.body?.elemente)));
// 🧲 Fișa de frigider: rezumatul săptămânii, doar pentru părinte (cu PIN)
router.get('/copii/:id/mici/saptamana', (req, res) => {
  const p = zonaParinte(req);
  res.json(Po.saptamana(copilMic(req, p).id, req.query.luni));
});

// 🧱 Atelierul de construit: construcțiile copilului mic (galeria lui), ca date
router.get('/copii/:id/mici/constructii', (req, res) => {
  deschisMici();
  const s = copilMic(req);
  res.json({ constructii: M.constructii(s.id), locatari: M.locatari(s.id) }); // 🐾 locatari: animalele din album care se pot muta într-o casă
});
router.post('/copii/:id/mici/constructii', (req, res) => {
  deschisMici();
  const s = copilMic(req);
  try {
    res.status(201).json({ id: M.pastreazaConstructie(s.id, req.body?.date) });
  } catch (e) {
    throw new HttpError(e.status || 400, e.message);
  }
});
// 🐾 animalul din album se mută în casa construită ({ animal: id } sau { animal: null })
router.put('/copii/:id/mici/constructii/:cid/locatar', (req, res) => {
  deschisMici();
  const s = copilMic(req);
  try {
    res.json(M.mutaLocatar(s.id, req.params.cid, req.body?.animal));
  } catch (e) {
    throw new HttpError(e.status || 400, e.message);
  }
});
router.delete('/copii/:id/mici/constructii/:cid', (req, res) => {
  deschisMici();
  const s = copilMic(req);
  if (!M.stergeConstructie(s.id, req.params.cid)) throw new HttpError(404, 'Construcția nu mai există.');
  res.json({ ok: true });
});
// 🎒 „Gata pentru clasa pregătitoare” (server/gata-cp.js): copilul vede abțibildurile și bifează activitatea făcută;
// pornirea drumului, anularea unei activități și lista „Ce știe deja” le face doar părintele (cu PIN)
const GC = require('../gata-cp');
const prinGata = (f) => {
  try {
    return f();
  } catch (e) {
    throw new HttpError(e.status || 400, e.message);
  }
};
router.get('/copii/:id/mici/gata-cp', (req, res) => {
  deschisMici();
  const s = copilMic(req);
  const r = GC.stare(s.id);
  res.json(zonaDeschisa(cont(req)) ? r : { ...r, lista: {} }); // lista e doar pentru părinte
});
router.put('/copii/:id/mici/gata-cp', (req, res) => {
  const p = zonaParinte(req);
  deschisMici();
  res.json(GC.porneste(copilMic(req, p).id, req.body?.pornit !== false));
});
router.post('/copii/:id/mici/gata-cp/facut', (req, res) => {
  deschisMici();
  const da = req.body?.facut !== false;
  const s = da ? copilMic(req) : copilMic(req, zonaParinte(req)); // anularea, doar părintele
  res.json(prinGata(() => GC.facut(s.id, req.body?.id, da)));
});
router.put('/copii/:id/mici/gata-cp/lista/:rand', (req, res) => {
  const p = zonaParinte(req);
  deschisMici();
  res.json(prinGata(() => GC.bifeaza(copilMic(req, p).id, req.params.rand, req.body?.stare ?? null)));
});
// 🌉 „Azi la grădiniță”: legătura cu grupa de la grădiniță (doar părintele, cu PIN; doar tema zilei trece spre acasă)
const AG = require('../azi-la-gradinita');
router.get('/copii/:id/mici/gradinita', (req, res) => {
  const p = zonaParinte(req);
  deschisMici();
  res.json({ legat: AG.legatura(copilMic(req, p).id) });
});
router.post('/copii/:id/mici/gradinita', (req, res) => {
  const p = zonaParinte(req);
  const r = AG.leaga(p, copilMic(req, p), req.body || {});
  res.status(req.body?.doar_verifica ? 200 : 201).json(r);
});
router.delete('/copii/:id/mici/gradinita', (req, res) => {
  const p = zonaParinte(req);
  res.json(AG.dezleaga(copilMic(req, p)));
});

// ---------- Lumea Cuburilor ----------
const Lu = require('../lume');
router.get('/copii/:id/lume', (req, res) => {
  const s = copilul(req);
  res.json({ ...Lu.pentruCopil(s), ramas: F.ramas(s.id) });
});
router.put('/copii/:id/lume', (req, res) => res.json(Lu.salveaza(copilul(req), req.body?.blocuri)));
router.get('/copii/:id/lume/intrebare', (req, res) => {
  const s = copilul(req);
  if (F.ramas(s.id) === 0) throw new HttpError(429, 'Timpul de azi s-a terminat.');
  res.json(Lu.intrebare(s));
});
router.post('/copii/:id/lume/raspuns', (req, res) => res.json(Lu.raspunde(copilul(req), req.body?.ales)));
router.post('/copii/:id/lume/magazin', (req, res) => res.json(Lu.cumpara(copilul(req), { tip: req.body?.tip, pachete: req.body?.pachete }))); // cuburi pe bănuți
router.post('/copii/:id/lume/provocare', (req, res) => res.json(Lu.provocare(copilul(req), req.body || {}))); // 📜 provocarea (sau planul unui prieten) construită: regulile verificate pe insula salvată
router.post('/copii/:id/lume/zona', (req, res) => res.json(Lu.zona(copilul(req), req.body || {}))); // 📜 locul de construit
router.post('/copii/:id/lume/zona/renunt', (req, res) => res.json(Lu.renunta(copilul(req))));
router.post('/copii/:id/lume/planuri', (req, res) => res.status(201).json(Lu.trimitePlan(copilul(req), req.body || {}))); // 📜 „Planul meu”, doar pentru prieteni
router.get('/copii/:id/lume/planuri/:pid', (req, res) => res.json(Lu.unPlan(copilul(req), req.params.pid)));
router.post('/copii/:id/lume/comoara', (req, res) => res.json(Lu.comoara(copilul(req), req.body || {}))); // 🗝️ comoara zilei
// albumul cu abțibilduri al copilului (fără noroc: lecțiile și plicurile dau abțibildurile lipsă, în ordine)
// albumul copilului: lecțiile pe clase (câte un abțibild pentru fiecare lecție din drum), jocurile și colecțiile
const colectii = (s) => ({ ...require('./album').albumState(s.id), reguli: { plic: require('../stickers').PACK_PRICE, marime: require('../stickers').PACK_SIZE } });
const albumCopil = (s) => {
  const AC = require('../album-copil');
  // 🌼 albumul cu descoperiri de la cei mici (poienița) vine cu copilul la școlari: o pagină în plus, doar dacă are ceva
  const mici = Produse.esteMic(s) ? [] : require('../poienita').poienita(s.id).elemente.map((e) => ({ emoji: e.emoji, nume: e.nume || e.eticheta, data: e.data, cum: e.cum }));
  return { clase: AC.albumeLectii(s), jocuri: AC.paginaJocuri(s.id), colectii: colectii(s), mici: mici.length ? mici : null, bani: one('SELECT coins FROM students WHERE id = ?', s.id).coins };
};
router.get('/copii/:id/abtibilduri', async (req, res) => {
  const s = copilul(req);
  await LA.incarca(); // pregătitoarea: drumul e făcut din lecțiile animate
  res.json(albumCopil(s));
});
router.post('/copii/:id/abtibilduri/plic', (req, res) => {
  const s = copilul(req);
  const deschis = require('./album').cumparaPlic(s);
  res.json({ colectii: colectii(s), bani: one('SELECT coins FROM students WHERE id = ?', s.id).coins, deschis });
});
router.get('/copii/:id/lume/vizita/:alt', (req, res) => {
  const s = copilul(req);
  res.json({ ...Lu.vizita(s, req.params.alt), ramas: F.ramas(s.id) });
});
router.post('/copii/:id/lume/vizita/:alt/inima', (req, res) => res.json(Lu.inima(copilul(req), req.params.alt)));

// ---------- Traseul cu obstacole ----------
const Tr = require('../traseu');
router.get('/copii/:id/traseu', (req, res) => res.json(Tr.pentruCopil(copilul(req))));
router.post('/copii/:id/traseu/start', (req, res) => res.status(201).json(Tr.start(copilul(req), req.body?.nivel)));
router.get('/copii/:id/traseu/:tura/intrebare', (req, res) => res.json(Tr.intrebare(copilul(req), req.params.tura)));
router.post('/copii/:id/traseu/:tura/raspuns', (req, res) => res.json(Tr.raspunde(copilul(req), req.params.tura, req.body?.ales)));
router.post('/copii/:id/traseu/:tura/gata', (req, res) => res.json(Tr.gata(copilul(req), req.params.tura)));

// ---------- „Traseul meu”: traseele construite de copii, jucate de prietenii lor ----------
const TC = require('../trasee-copii');
router.get('/copii/:id/trasee-mele', (req, res) => res.json(TC.pentruCopil(copilul(req))));
router.post('/copii/:id/trasee-mele', (req, res) => res.status(201).json(TC.salveaza(copilul(req), null, req.body)));
router.put('/copii/:id/trasee-mele/:tid', (req, res) => res.json(TC.salveaza(copilul(req), req.params.tid, req.body)));
router.delete('/copii/:id/trasee-mele/:tid', (req, res) => res.json(TC.sterge(copilul(req), req.params.tid)));
router.post('/copii/:id/trasee-mele/:tid/publica', (req, res) => res.json(TC.publica(copilul(req), req.params.tid, req.body?.publicat !== false)));
router.post('/copii/:id/trasee-mele/:tid/stele', (req, res) => res.json(TC.stele(copilul(req), req.params.tid, req.body?.stele)));
router.post('/copii/:id/trasee-mele/:tid/start', (req, res) => res.status(201).json(TC.start(copilul(req), req.params.tid)));
router.get('/copii/:id/trasee-mele/tura/:tura/intrebare', (req, res) => res.json(TC.intrebare(copilul(req), req.params.tura)));
router.post('/copii/:id/trasee-mele/tura/:tura/raspuns', (req, res) => res.json(TC.raspunde(copilul(req), req.params.tura, req.body?.ales)));
router.post('/copii/:id/trasee-mele/tura/:tura/gata', (req, res) => res.json(TC.gata(copilul(req), req.params.tura)));

// ---------- De-a meseriile (25 de meserii × 50 de niveluri, în 5 trepte): ture de 5–12 sarcini, uniforma la prima tură perfectă ----------
const Me = require('../meserii');
router.get('/copii/:id/meserii', (req, res) => {
  const s = copilul(req);
  res.json({ ...Me.pentruCopil(s), ramas: F.ramas(s.id) });
});
router.post('/copii/:id/meserii/start', (req, res) => {
  const s = copilul(req);
  if (F.ramas(s.id) === 0) throw new HttpError(429, 'Timpul de azi s-a terminat.'); // tura începută se termină; una nouă, nu
  res.status(201).json(Me.start(s, req.body?.meserie, req.body?.nivel));
});
router.post('/copii/:id/meserii/raspuns', (req, res) => {
  const ales = Number(req.body?.ales);
  res.json(Me.raspunde(copilul(req), String(req.body?.tura || ''), Number(req.body?.i), Number.isInteger(ales) ? ales : -1));
});

// ---------- 🏙️ Orașul sKOOLplay: centrul, Strada personajelor și cartierele (Parc, Port, Sat), 36 de meserii, garajul ----------
const Or = require('../oras');
router.get('/copii/:id/oras', (req, res) => {
  const s = copilul(req);
  res.json({ ...Or.pentruCopil(s, req.query.cartier), ramas: F.ramas(s.id) });
});
// 👫 orașul cu un prieten: de câteva ori pe secundă (de aceea nu e sub /oras: fără verificarea abțibildurilor la fiecare pas)
router.post('/copii/:id/oras-impreuna/:jid', (req, res) => res.json(Or.impreuna(copilul(req), req.params.jid, req.body || {})));
router.post('/copii/:id/oras/garaj', (req, res) => res.json(Or.garaj(copilul(req), req.body || {})));
router.post('/copii/:id/oras/start', (req, res) => {
  const s = copilul(req);
  if (F.ramas(s.id) === 0) throw new HttpError(429, 'Timpul de azi s-a terminat.');
  res.status(201).json(Or.start(s, req.body?.meserie));
});
router.post('/copii/:id/oras/raspuns', (req, res) => {
  const ales = Number(req.body?.ales);
  res.json(Or.raspunde(copilul(req), String(req.body?.tura || ''), Number(req.body?.i), Number.isInteger(ales) ? ales : -1));
});
router.post('/copii/:id/oras/semafor', (req, res) => res.json(Or.semafor(copilul(req), req.body?.opriri)));
// 📋 misiunile de pe Drumul mare (o întrebare la final, bănuți cu plafon pe zi) și 🧩 piesele de puzzle
const OM = require('../oras-misiuni');
router.get('/copii/:id/oras/misiuni', (req, res) => res.json(OM.stare(copilul(req), req.query.cartier)));
router.post('/copii/:id/oras/misiune/start', (req, res) => {
  const s = copilul(req);
  if (F.ramas(s.id) === 0) throw new HttpError(429, 'Timpul de azi s-a terminat.');
  res.status(201).json(OM.start(s, req.body || {}));
});
router.post('/copii/:id/oras/misiune/gata', (req, res) => res.json(OM.gata(copilul(req), req.body?.misiune)));
router.post('/copii/:id/oras/misiune/raspuns', (req, res) => {
  const ales = Number(req.body?.ales);
  res.json(OM.raspunde(copilul(req), String(req.body?.misiune || ''), Number.isInteger(ales) ? ales : -1));
});
router.post('/copii/:id/oras/piesa', (req, res) => res.json(OM.piesa(copilul(req), req.body || {})));
// 🏡 casele personajelor (Strada personajelor): intră (salutul și o întrebare din materia personajului), apoi răspunde
router.post('/copii/:id/oras/casa', (req, res) => {
  const s = copilul(req);
  if (F.ramas(s.id) === 0) throw new HttpError(429, 'Timpul de azi s-a terminat.');
  res.json(Or.Case.intra(s, req.body?.personaj));
});
router.post('/copii/:id/oras/casa/raspuns', (req, res) => {
  const ales = Number(req.body?.ales);
  res.json(Or.Case.raspunde(copilul(req), String(req.body?.vizita || ''), Number.isInteger(ales) ? ales : -1));
});

// ---------- ♟️ Școala de șah: lecțiile cu Poni, centurile, Războiul pionilor, colecția ----------
// 🔧 Piese de construit (atelierul 3D): fișele gata, bănuții, construcția liberă
const Piese = require('../piese');
router.get('/copii/:id/piese', (req, res) => res.json(Piese.pentruCopil(copilul(req))));
router.post('/copii/:id/piese/gata', (req, res) => res.json(Piese.gata(copilul(req), req.body || {})));
router.put('/copii/:id/piese/liber', (req, res) => res.json(Piese.liber(copilul(req), req.body || {})));
// 🧪 Experimentele lui Labo: terminate pe ecran (bănuți, cu plafon pe zi) și făcute acasă cu familia (doar semnul)
const Experimente = require('../experimente');
router.get('/copii/:id/experimente', (req, res) => res.json(Experimente.pentruCopil(copilul(req))));
router.post('/copii/:id/experimente/gata', (req, res) => res.json(Experimente.gata(copilul(req), req.body || {})));
router.post('/copii/:id/experimente/acasa', (req, res) => res.json(Experimente.acasa(copilul(req), req.body || {})));
// 🏕️ Cercetaș (server/cercetas.js): insignele pe teme (notate aici, pe server) și „Cercetașul de weekend”
const Cercetas = require('../cercetas');
router.get('/copii/:id/cercetas', (req, res) => res.json(Cercetas.pentruCopil(copilul(req))));
router.post('/copii/:id/cercetas/gata', (req, res) => res.json(Cercetas.gata(copilul(req), req.body || {})));
router.post('/copii/:id/cercetas/weekend', (req, res) => res.json(Cercetas.weekend(copilul(req), req.body || {})));
const Sah = require('../sah');
router.get('/copii/:id/sah', (req, res) => res.json(Sah.pentruCopil(copilul(req))));
router.post('/copii/:id/sah/lectie', (req, res) => res.json(Sah.lectie(copilul(req), req.body || {})));
router.post('/copii/:id/sah/razboi', (req, res) => res.json(Sah.razboi(copilul(req), req.body || {})));
router.post('/copii/:id/sah/colectie', (req, res) => res.json(Sah.colectie(copilul(req), req.body || {})));
router.post('/copii/:id/sah/problema', (req, res) => res.json(Sah.rezolva(copilul(req), req.body || {})));
router.post('/copii/:id/sah/indiciu', (req, res) => res.json(Sah.indiciu(copilul(req), req.body || {})));
router.post('/copii/:id/sah/partida', (req, res) => res.json(Sah.partida(copilul(req), req.body || {})));
router.post('/copii/:id/sah/mic', (req, res) => res.json(Sah.mic(copilul(req), req.body || {})));
// ♟️ șah cu prietenii: live sau pe rând, doar cu reacții din listă
const SP = require('../sah-prieteni');
router.get('/copii/:id/sah/prieteni', (req, res) => res.json(SP.pentruCopil(copilul(req))));
router.post('/copii/:id/sah/prieteni', (req, res) => res.status(201).json(SP.invita(copilul(req), req.body || {})));
router.get('/copii/:id/sah/prieteni/:pid', async (req, res) => res.json(await SP.urmareste(copilul(req), req.params.pid, req.query.dupa, res)));
router.post('/copii/:id/sah/prieteni/:pid/accept', (req, res) => res.json(SP.accepta(copilul(req), req.params.pid)));
router.post('/copii/:id/sah/prieteni/:pid/refuz', (req, res) => res.json(SP.refuza(copilul(req), req.params.pid)));
router.post('/copii/:id/sah/prieteni/:pid/muta', (req, res) => res.json(SP.muta(copilul(req), req.params.pid, req.body || {})));
router.post('/copii/:id/sah/prieteni/:pid/renunt', (req, res) => res.json(SP.renunta(copilul(req), req.params.pid)));
router.post('/copii/:id/sah/prieteni/:pid/reactie', (req, res) => res.json(SP.reactie(copilul(req), req.params.pid, req.body?.r)));
// 🎨 Bătălia Culorilor: joaca în parc, Laboratorul cu întrebări, stropitorile și abilitățile
const Culori = require('../culori');
router.get('/copii/:id/culori', (req, res) => res.json(Culori.pentruCopil(copilul(req))));
router.post('/copii/:id/culori/laborator', (req, res) => res.json(Culori.laborator(copilul(req))));
router.post('/copii/:id/culori/raspuns', (req, res) => res.json(Culori.raspuns(copilul(req), req.body || {})));
router.post('/copii/:id/culori/deblocheaza', (req, res) => res.json(Culori.deblocheaza(copilul(req), req.body || {})));
router.post('/copii/:id/culori/alege', (req, res) => res.json(Culori.alege(copilul(req), req.body || {})));
router.post('/copii/:id/culori/runda', (req, res) => res.json(Culori.runda(copilul(req), req.body || {})));
router.post('/copii/:id/culori/lada', (req, res) => res.json(Culori.lada(copilul(req))));
router.post('/copii/:id/culori/picteaza', (req, res) => res.json(Culori.picteaza(copilul(req), req.body || {})));
router.post('/copii/:id/culori/lada/raspuns', (req, res) => res.json(Culori.ladaRaspuns(copilul(req), req.body || {})));
// 🃏 Cărțile lui Kooli: Războiul cu socoteli, Macao, Șeptică (partida se rejoacă pe server)
const Cartile = require('../cartile');
router.get('/copii/:id/cartile', (req, res) => res.json(Cartile.pentruCopil(copilul(req))));
router.post('/copii/:id/cartile/reguli', (req, res) => res.json(Cartile.reguli(copilul(req), req.body || {})));
router.post('/copii/:id/cartile/start', (req, res) => res.json(Cartile.start(copilul(req), req.body || {})));
router.post('/copii/:id/cartile/gata', (req, res) => res.json(Cartile.gata(copilul(req), req.body || {})));
// 🎓 Școala jocurilor lui Kooli: 🁫 Domino (partida se rejoacă pe server, ca la cărți)
const ScoalaJocuri = require('../scoala-jocuri');
router.get('/copii/:id/scoala-jocuri', (req, res) => res.json(ScoalaJocuri.pentruCopil(copilul(req))));
for (const f of ['reguli', 'start', 'gata']) {
  router.post(`/copii/:id/scoala-jocuri/${f}`, (req, res) => res.json(ScoalaJocuri[f](copilul(req), req.body || {})));
}

// 🧩 Codez cu Kooli: codare prin blocuri (programul se verifică din nou pe server)
const Codare = require('../codare');
router.get('/copii/:id/codare', (req, res) => res.json(Codare.stare(copilul(req))));
router.post('/copii/:id/codare/rezolvat', (req, res) => res.json(Codare.rezolvat(copilul(req), req.body || {})));
// 🤔 Ghicitori (6–10 ani): răspunsul se verifică pe server (bănuții, cu plafon pe zi)
const Ghicitori = require('../ghicitori');
router.get('/copii/:id/ghicitori', (req, res) => res.json(Ghicitori.stare(copilul(req))));
router.post('/copii/:id/ghicitori/raspuns', (req, res) => res.json(Ghicitori.raspunde(copilul(req), req.body || {})));
router.post('/copii/:id/ghicitori/indiciu', (req, res) => res.json(Ghicitori.indiciu(copilul(req), req.body || {})));
router.post('/copii/:id/ghicitori/arata', (req, res) => res.json(Ghicitori.arata(copilul(req), req.body || {})));

// 🏅 Ești arbitru! (regulile sporturilor)
const Sporturi = require('../sporturi');
router.get('/copii/:id/sporturi', (req, res) => res.json(Sporturi.pentruCopil(copilul(req))));
for (const f of ['reguli', 'meci', 'fluier']) {
  router.post(`/copii/:id/sporturi/${f}`, (req, res) => res.json(Sporturi[f](copilul(req), req.body || {})));
}
// 🌱 Grădina mea
const Gradina = require('../gradina');
router.get('/copii/:id/gradina', (req, res) => res.json(Gradina.pentruCopil(copilul(req))));
for (const f of ['planteaza', 'scoate', 'intrebare', 'raspuns', 'culege']) {
  router.post(`/copii/:id/gradina/${f}`, (req, res) => res.json(Gradina[f](copilul(req), req.body || {})));
}

// ---------- Animăluțele mele ----------
const An = require('../animale');
router.get('/copii/:id/animale', (req, res) => {
  const s = copilul(req);
  res.json({ ...An.pentruCopil(s), ramas: F.ramas(s.id) });
});
router.post('/copii/:id/animale/clocire', (req, res) => res.status(201).json(An.clocire(copilul(req), { cumpara: !!req.body?.cumpara, specie: req.body?.specie ? String(req.body.specie) : null })));
router.post('/copii/:id/animale/:aid/alege', (req, res) => res.json(An.alege(copilul(req), req.params.aid)));
router.get('/copii/:id/animale/:aid/intrebare', (req, res) => {
  const s = copilul(req);
  if (F.ramas(s.id) === 0) throw new HttpError(429, 'Timpul de azi s-a terminat.');
  res.json(An.intrebare(s, req.params.aid));
});
router.post('/copii/:id/animale/:aid/raspuns', (req, res) => res.json(An.raspunde(copilul(req), req.params.aid, req.body?.ales)));
router.post('/copii/:id/animale/:aid/gustare', (req, res) => res.json(An.gustare(copilul(req), req.params.aid, String(req.body?.gustare || ''))));

// ---------- Magazinul meu ----------
const Mg = require('../magazin');
router.get('/copii/:id/magazin', (req, res) => {
  const s = copilul(req);
  res.json({ ...Mg.pentruCopil(s), ramas: F.ramas(s.id) });
});
router.post('/copii/:id/magazin/client', (req, res) => {
  const s = copilul(req);
  if (F.ramas(s.id) === 0) throw new HttpError(429, 'Timpul de azi s-a terminat.');
  res.json(Mg.client(s));
});
router.post('/copii/:id/magazin/lectie', (req, res) => res.json(Mg.raspundeLectie(copilul(req), req.body?.ales)));
router.post('/copii/:id/magazin/total', (req, res) => res.json(Mg.raspundeTotal(copilul(req), req.body?.total)));
router.post('/copii/:id/magazin/raspuns', (req, res) => res.json(Mg.raspunde(copilul(req), req.body || {})));
router.post('/copii/:id/magazin/cumpara', (req, res) => res.json(Mg.cumpara(copilul(req), req.body?.tip, req.body?.id)));
router.post('/copii/:id/magazin/tema', (req, res) => res.json(Mg.schimbaTema(copilul(req), req.body?.id)));

// ---------- concursul național ----------
const raspunsK = (res, r, cod = 200) => (r.eroare ? res.status(r.cod).json({ error: r.eroare }) : res.status(cod).json(r));
router.get('/copii/:id/concurs', (req, res) => {
  const s = copilul(req);
  res.json(K.pentruCopil(s, { premium: F.premiumCopil(s.id) }));
});
router.post('/copii/:id/concurs/start', (req, res) => {
  const s = copilul(req);
  const c = K.curent();
  if (!c) throw new HttpError(404, 'Nu există o ediție a concursului acum.');
  raspunsK(res, K.start(s, c, { antrenament: !!req.body?.antrenament, premium: F.premiumCopil(s.id) }), 201);
});
router.post('/copii/:id/concurs/raspuns', (req, res) => raspunsK(res, K.raspunde(copilul(req), Number(req.body?.incercare), req.body?.i, req.body?.ales)));
router.post('/copii/:id/concurs/gata', (req, res) => raspunsK(res, K.gata(copilul(req), Number(req.body?.incercare))));
router.get('/concurs', (req, res) => {
  const p = zonaParinte(req);
  res.json(K.pentruParinte(p.id));
});
router.post('/concurs/inscriere', (req, res) => {
  const p = zonaParinte(req);
  const s = copilul(req, p, req.body?.copil);
  if (req.body?.acord !== true) throw new HttpError(400, 'Este nevoie de acordul cu regulamentul.');
  raspunsK(res, K.inscrie(s, p.id, str(req.body?.oras, 'Orașul', { required: true, max: 60 })), 201);
});
router.post('/concurs/contact', (req, res) => {
  const p = zonaParinte(req);
  const s = copilul(req, p, req.body?.copil);
  const date = {
    parentId: p.id,
    nume_complet: str(req.body?.nume_complet, 'Numele complet al copilului', { required: true, max: 100 }),
    telefon: str(req.body?.telefon, 'Telefonul', { required: true, max: 30 }),
    adresa: str(req.body?.adresa, 'Adresa pentru premiu', { required: true, max: 300 }),
  };
  if (!K.contact(s, date)) throw new HttpError(404, 'Copilul nu are un premiu la această ediție.');
  res.json({ ok: true });
});

// ---------- notificările pe telefon ----------
router.get('/push/cheie', (_req, res) => res.json({ cheie: P.chei().publicKey }));
router.post('/push/abonare', (req, res) => {
  const p = cont(req);
  if (!P.aboneaza(p.id, req.body?.abonament)) throw new HttpError(400, 'Telefonul nu a trimis un abonament valid.');
  res.status(201).json({ ok: true, telefoane: P.abonamente(p.id) });
});
router.post('/push/dezabonare', (req, res) => {
  const p = cont(req);
  P.dezaboneaza(p.id, req.body?.endpoint);
  res.json({ ok: true, telefoane: P.abonamente(p.id) });
});
router.post('/push/test', async (req, res) => {
  const p = zonaParinte(req);
  const n = await P.laParinte(p.id, { title: '🦉 Merge!', body: 'Așa vor arăta notificările de la sKOOLplay.', tag: 'test' });
  res.json({ trimise: n });
});
router.put('/copii/:id/memento', (req, res) => {
  const p = zonaParinte(req);
  const s = copilul(req);
  const ora = req.body?.ora == null || req.body.ora === '' ? null : int(req.body.ora, 'Ora', { min: 7, max: 21 });
  run('UPDATE family_children SET memento_ora = ?, memento_la = NULL WHERE parent_id = ? AND student_id = ?', ora, p.id, s.id);
  res.json({ ok: true, memento_ora: ora });
});

module.exports = { router, deschideSesiune, COOKIE };
