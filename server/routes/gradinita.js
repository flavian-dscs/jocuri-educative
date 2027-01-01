'use strict';
// 🧸 Portalul grădiniței (director, educatoare, secretariat): un produs separat de școală, cu pagina lui (/gradinita) și
// rutele lui. Grădinița e o organizație cu type = 'gradinita'. Tabelele ei sunt separate (server/gradinita.js).
// Pagina părintelui (/gradinita/p/<cod>) intră fără cont, cu codul personal al copilului.
// 🎒 Același nucleu servește și after-school-ul (type = 'after_school', /api/after-school, comutatorul lui): faRuter(tip).
// Un after-school nu se deschide prin /api/gradinita și invers. Porțiile și biroul sunt doar la grădiniță; plata lunii (hrana) e la ambele (la after-school: „💳 Încasările”).
const express = require('express');
const QRCode = require('qrcode');
const { HttpError, requireUser, createSession, destroySession } = require('../auth');
const { all, one, run, log } = require('../db');
const Produse = require('../produse');
const G = require('../gradinita');
const H = require('../gradinita-hrana');
const S = require('../gradinita-seara');
const CC = require('../centru-cod'); // 🎒➜🏠 codul centrului și familiile conectate
const A = require('../after-school');
const AJ = require('../as-joc');
const ST = require('../structuri'); // 🏫 grădinița-structură și școala coordonatoare
const ASC = require('./as-centru'); // 🎒 🚶 tura de preluare, 📒 temele de la învățătoare, 📈 raportul lunar (doar after-school)
const NF = require('../notificari-familii'); // 🔔 notificările familiilor (pagina părinților)
const AC = require('../gradinita-acorduri'); // ✍️ acordurile părinților
const SM = require('../gradinita-stimulent'); // 💶 stimulentul și „Masă sănătoasă”; 🚀 trusa de pornire
const I = require('../inscrieri'); // 📝 înscrierile online și lista de așteptare (after-school și grădinița privată)
const AL = require('../gradinita-album'); // 📷 albumul grupei (fotografiile pe serverul nostru, un an)
const PS = require('../gradinita-pastrare'); // 📦 copiii plecați: arhiva și ștergerea după anunț
const SAN = require('../gradinita-sanatate'); // 🩹 incidentele și 💊 medicamentele
const SANR = require('./gradinita-sanatate');
const R = require('../reinscrieri'); // 🔁 reînscrierile pentru anul școlar următor (le pornește centrul)

function faRuter(tip = 'gradinita') {
const AS = tip === 'after_school';
const router = express.Router();
const deschis = (org) => Produse.pornit(tip) || !!org.demo;
const ET = G.ETICHETE[tip];
const BAZA = G.BAZA[tip];
const CE = AS ? 'after-school' : 'grădiniță'; // pentru jurnal
const PORTAL = AS ? 'Portalul after-school-ului' : 'Portalul grădiniței';
const MESE_AS = G.MESE_AS; // la after-school: prânzul și gustarea

// ---------------------------------------------------------------- pagina părintelui (fără cont)
function copilParinte(req) {
  const c = G.copilDupaToken(req.params.cod, tip);
  if (!c) throw new HttpError(404, 'Linkul nu este valid. Cereți-l din nou educatoarei.');
  if (!deschis(c)) throw new HttpError(403, AS ? 'Pagina after-school-ului nu este deschisă încă.' : 'Pagina grădiniței nu este deschisă încă.');
  return c;
}
// 📦 un fișier de trimis (arhiva .zip, o fotografie): nu trece prin JSON
const fisier = (res, { nume, date }, tipFisier = 'application/zip') => { res.set({ 'Content-Type': tipFisier, 'Content-Disposition': `attachment; filename="${nume}"` }); res.send(date); };
const foto = (req, res, { p, date }) => {
  res.set({ 'Content-Type': 'image/jpeg', 'Cache-Control': 'private, max-age=3600' });
  if (req.query.descarca) res.set('Content-Disposition', `attachment; filename="album-${p.created_at.slice(0, 10)}-${p.id}.jpg"`);
  res.send(date);
};
/** 📦 Copilul plecat (doar la grădiniță): linkul lui arată doar pagina arhivei, până la data ștergerii. */
const plecatParinte = (req) => { const c = AS ? null : PS.copilPlecatDupaToken(req.params.cod, tip); return c && deschis(c) ? c : null; };
router.get('/p/:cod/arhiva', (req, res) => {
  const c = plecatParinte(req);
  if (!c) throw new HttpError(404, 'Arhiva nu mai există sau linkul nu este valid.');
  log(null, c.org_id, 'grădiniță: arhiva descărcată de familie', { copil: c.id });
  fisier(res, PS.arhiva(c.id, { familie: true }));
});
// 📷 albumul grupei, pentru familiile cu acordul dat
router.get('/p/:cod/album', (req, res) => res.json(AL.listaParinte(copilParinte(req))));
router.get('/p/:cod/album/:id', (req, res) => foto(req, res, AL.imagineParinte(copilParinte(req), req.params.id)));
SANR.familie(router, copilParinte, CE); // 🩹 „Am luat la cunoștință”, 💊 cererile de medicamente
router.get('/p/:cod', (req, res) => {
  const pl = plecatParinte(req);
  if (pl) return res.json({ plecat: PS.pentruFamilie(pl) });
  const c = copilParinte(req);
  SM.vazut(c.id); // 👀 doar data (trusa de pornire: câte familii au deschis linkul)
  // 🌉 azi_acasa: invitația „Azi la grădiniță, și acasă” (doar cu ACASA_MICI pornit; familia leagă din aplicația ei)
  res.json({ ...G.paginaParinte(c), reinscriere: R.pentruParinte(c), notificari: notificari(c), acorduri: AC.pentruParinte(c), album: AL.rezumatParinte(c), sanatate: SAN.pentruFamilie(c), plata: H.plataParinte(c), optionale: H.optionaleParinte(c), seara: S.pentruParinte(c), preluare: A.pentruParinte(c, AS), acasa: AS ? CC.pentruParinte(c) : null, azi_acasa: !AS && Produse.pornit('acasa_mici'), expeditie: AS && c.grupa_id ? require('../expeditie').linie(require('../expeditie').tintaGrupa({ id: c.grupa_id, org_id: c.org_id })) : null }); // 📲 invitația la aplicația pentru acasă, cu codul centrului (fără preț) // 💰 doar lunile închise; 🌙 doar rapoartele trimise; 🚪 sosirea, plecarea și lista (la grădiniță și la after-school; temele doar la after-school)
});
// 👥 familia ține și ea lista celor care pot veni după copil: adaugă persoane și le scoate doar pe cele adăugate de ea
router.post('/p/:cod/persoane', (req, res) => {
  const c = copilParinte(req);
  const persoane = A.adaugaDeFamilie(c, req.body || {});
  log(null, c.org_id, `persoană autorizată adăugată de familie (${CE})`, { copil: c.id });
  res.status(201).json({ persoane });
});
router.delete('/p/:cod/persoane/:pid', (req, res) => {
  const c = copilParinte(req);
  const persoane = A.stergeDeFamilie(c, req.params.pid);
  log(null, c.org_id, `persoană autorizată ștearsă de familie (${CE})`, { copil: c.id });
  res.json({ persoane });
});
router.post('/p/:cod/seara/:id/citit', (req, res) => {
  S.citit(copilParinte(req), req.params.id);
  res.json({ ok: true });
});
router.post('/p/:cod/citit/:id', (req, res) => {
  const c = copilParinte(req);
  const a = one('SELECT id FROM gr_anunturi WHERE id = ? AND org_id = ? AND (grupa_id = ? OR grupa_id IS NULL)', Number(req.params.id), c.org_id, c.grupa_id || 0);
  if (!a) throw new HttpError(404, 'Anunțul nu există.');
  run('INSERT OR IGNORE INTO gr_anunt_citit (anunt_id, copil_id) VALUES (?, ?)', a.id, c.id);
  res.json({ ok: true });
});
// ✍️ răspunsul familiei la un acord (Da / Nu, numele ca semnătură); se poate schimba oricând, istoricul rămâne
router.post('/p/:cod/acorduri/:id', (req, res) => {
  const c = copilParinte(req);
  const acorduri = AC.raspunde(c, req.params.id, req.body || {});
  log(null, c.org_id, `acord ${req.body?.raspuns === 'da' ? 'dat' : 'refuzat'} de familie (${CE})`, { copil: c.id, acord: Number(req.params.id) });
  res.status(201).json({ acorduri });
});
// ⏰ ora obișnuită de sosire, scrisă de familie (o vede și personalul, la „🚪 Sosire și plecare”)
router.put('/p/:cod/ora-sosire', (req, res) => {
  const c = copilParinte(req);
  res.json({ ora_sosire: A.salveazaOraSosire(c, (req.body || {}).ora) });
});
// 🔁 răspunsul familiei la reînscriere: doar pentru copilul ei, până la termen (se poate schimba până atunci)
router.post('/p/:cod/reinscriere', (req, res) => res.status(201).json({ reinscriere: R.raspundeFamilie(copilParinte(req), req.body || {}) }));
router.post('/p/:cod/cereri', (req, res) => res.status(201).json({ cerere: G.cerereNoua(copilParinte(req), req.body || {}) }));
// 🔔 notificările familiei: lista, „marchează citite”, ce vrea să primească și telefoanele (doar cu cheile VAPID în variabile)
const notificari = (c) => NF.pentruPagina(NF.pentruCopil(c.id), tip);
router.get('/p/:cod/notificari', (req, res) => res.json({ notificari: notificari(copilParinte(req)) }));
router.post('/p/:cod/notificari/citite', (req, res) => {
  const c = copilParinte(req);
  NF.marcheazaCitite(NF.pentruCopil(c.id), (req.body || {}).ids);
  res.json({ notificari: notificari(c) });
});
router.put('/p/:cod/notificari/preferinte', (req, res) => {
  const c = copilParinte(req);
  NF.salveazaPreferinte(NF.pentruCopil(c.id), (req.body || {}).tipuri);
  res.json({ notificari: notificari(c) });
});
router.post('/p/:cod/notificari/telefon', async (req, res) => {
  const c = copilParinte(req);
  const r = await NF.aboneaza(NF.pentruCopil(c.id), (req.body || {}).abonament);
  if (!r.ok) throw new HttpError(r.motiv === 'indisponibil' ? 404 : 400, r.motiv === 'indisponibil' ? 'Notificările pe telefon nu sunt pornite pe acest server.' : 'Telefonul nu a putut fi abonat. Încercați din nou.');
  res.status(201).json({ notificari: notificari(c) });
});
router.post('/p/:cod/notificari/telefon/stare', (req, res) => res.json({ abonat: NF.esteAbonat(NF.pentruCopil(copilParinte(req).id), (req.body || {}).endpoint) }));
router.post('/p/:cod/notificari/telefon/opreste', (req, res) => {
  const c = copilParinte(req);
  NF.dezaboneaza(NF.pentruCopil(c.id), (req.body || {}).endpoint);
  res.json({ notificari: notificari(c) });
});
// ✉️ pe email: adresa (cu emailul de confirmare), cum o primește (auto / mereu / deloc) și scoaterea adresei
router.post('/p/:cod/notificari/email', async (req, res) => {
  const c = copilParinte(req);
  const r = await NF.emailCere(NF.pentruCopil(c.id), req.body || {});
  if (!r.ok) throw new HttpError(400, r.motiv);
  res.status(201).json({ notificari: notificari(c), deja: !!r.deja });
});
router.put('/p/:cod/notificari/email', (req, res) => {
  const c = copilParinte(req);
  if (!NF.emailMod(NF.pentruCopil(c.id), (req.body || {}).mod)) throw new HttpError(400, 'Scrieți întâi adresa de email.');
  res.json({ notificari: notificari(c) });
});
router.delete('/p/:cod/notificari/email', (req, res) => {
  const c = copilParinte(req);
  NF.emailScoate(NF.pentruCopil(c.id));
  res.json({ notificari: notificari(c) });
});
if (AS) {
  // 🔐 codurile de predare: doar familia le vede și le schimbă (un cod nou pentru o persoană, un cod de o zi)
  router.post('/p/:cod/predare/:pid/cod-nou', (req, res) => res.json({ preluare: A.codNouPersoana(copilParinte(req), req.params.pid) }));
  router.post('/p/:cod/predare/zi', (req, res) => res.status(201).json({ preluare: A.codZiNou(copilParinte(req), req.body || {}) }));
  router.delete('/p/:cod/predare/zi/:id', (req, res) => res.json({ preluare: A.stergeCodZi(copilParinte(req), req.params.id) }));
  ASC.familie(router, copilParinte); // 🚶 orele de preluare, 📒 legătura cu școala, 📈 rapoartele lunare
}

// ---------------------------------------------------------------- 📝 înscrierile online (fără cont): formularul și starea cererii
// Doar la after-school și la grădinița privată, cu înscrierile pornite de centru (server/inscrieri.js).
function centruInscriere(req) {
  const c = I.centruDupaCod(req.params.cod, tip);
  if (!Produse.pornit(tip) && !c.demo) throw new HttpError(403, AS ? 'Pagina after-school-ului nu este deschisă încă.' : 'Pagina grădiniței nu este deschisă încă.');
  return c;
}
router.get('/inscriere/:cod', (req, res) => res.json(I.formular(centruInscriere(req))));
// la grădiniță, familia citește „grădinița”, nu „centrul” (mesajele de eroare și pagina stării; testarea v139)
const textFamilie = (o) => (AS ? o : JSON.parse(JSON.stringify(o), (k, v) => (typeof v === 'string' && !['cod', 'centru', 'mesaj'].includes(k) ? I.laGradinita(v) : v)));
router.post('/inscriere/:cod', (req, res) => {
  try { res.status(201).json({ cod: I.trimite(centruInscriere(req), req.body || {}, req.ip).cod }); } catch (e) { if (!AS && e?.message) e.message = I.laGradinita(e.message); throw e; }
});
router.get('/inscriere-stare/:cod', (req, res) => res.json(textFamilie(I.stare(req.params.cod, tip, req.ip))));

// ---------------------------------------------------------------- de aici: doar cu cont
router.use(requireUser);

/** Grădinițele utilizatorului și dacă produsul e deschis pentru el (pornit, sau o grădiniță demo, sau administratorul). */
router.get('/eu', (req, res) => {
  const pornit = Produse.pornit(tip);
  const gradinite = G.gradiniteleMele(req.user, tip).map((o) => ({ ...o, eticheta: ET[o.role] || o.role, deschisa: pornit || !!o.demo || !!req.user.is_superadmin }));
  res.json({ user: { id: req.user.id, name: req.user.name, email: req.user.email, is_superadmin: !!req.user.is_superadmin, acord: !!req.user.acord_la, limba: req.user.limba || null }, pornit, gradinite, demo_admin: !!req.demoAdmin });
});

/** Grădinița demo (doar administratorul platformei): o face sau îi reface datele. */
router.post('/demo', (req, res) => {
  const a = adminDemo(req); // și din bara demo, dintr-un cont al centrului demo
  res.json({ org: require(AS ? '../demo-after-school' : '../demo-gradinita').refa(a) });
});

// 🎬 bara demo a centrului (ca la școala demo, Flavian 28.12): administratorul platformei trece, fără parole, în contul
// directorului (la grădinița-structură: directorul și secretariatul școlii coordonatoare), al unei educatoare (animator)
// sau deschide pagina părintelui unui copil; „Ieși din demo” îl întoarce în contul lui. Sesiunea demo ține 12 ore.
function adminDemo(req) {
  const id = req.demoAdmin ?? (req.user.is_superadmin ? req.user.id : null);
  const a = id ? one('SELECT * FROM users WHERE id = ? AND is_superadmin = 1 AND active = 1', id) : null;
  if (!a) throw new HttpError(403, `${AS ? 'After-school-ul' : 'Grădinița'} demo se deschide din contul de administrator al platformei.`);
  return a;
}
const orgDemo = () => one('SELECT * FROM organizations WHERE type = ? AND demo = 1 AND active = 1 ORDER BY id LIMIT 1', tip);
const ROL_DEMO = AS ? { director: 'Administrator', secretariat: 'Recepție', contabilitate: 'Contabilitate', profesor: 'Animator' } : { director: 'Director', secretariat: 'Secretariat', contabilitate: 'Contabilitate', profesor: 'Educatoare' };
function conturiDemo(org) {
  const ordine = "CASE m.role WHEN 'director' THEN 0 WHEN 'secretariat' THEN 1 WHEN 'contabilitate' THEN 2 ELSE 3 END, u.name";
  const grupaDe = (uid) => all('SELECT g.nume FROM gr_grupa_educatoare e JOIN gr_grupe g ON g.id = e.grupa_id WHERE e.user_id = ? AND g.org_id = ? AND g.activ = 1 ORDER BY g.id', uid, org.id).map((x) => x.nume).join(', ');
  const membri = all(`SELECT u.id, u.name, m.role FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.active = 1 AND u.active = 1 ORDER BY ${ordine}`, org.id)
    .map((x) => ({ id: x.id, nume: x.name, rol: [ROL_DEMO[x.role] || x.role, x.role === 'profesor' ? grupaDe(x.id) : ''].filter(Boolean).join(' · ') }));
  const scoala = AS ? [] : all(`SELECT u.id, u.name, m.role FROM gr_structuri s JOIN org_members m ON m.org_id = s.scoala_id JOIN users u ON u.id = m.user_id
                                WHERE s.gradinita_id = ? AND m.active = 1 AND u.active = 1 AND m.role IN ('director', 'secretariat', 'contabilitate') ORDER BY ${ordine}`, org.id)
    .map((x) => ({ id: x.id, nume: x.name, rol: `${ROL_DEMO[x.role]} · școala coordonatoare` }));
  const parinti = all('SELECT g.nume AS grupa, (SELECT c.id FROM gr_copii c WHERE c.grupa_id = g.id AND c.activ = 1 ORDER BY c.id LIMIT 1) AS copil FROM gr_grupe g WHERE g.org_id = ? AND g.activ = 1 ORDER BY g.id', org.id)
    .filter((x) => x.copil).map((x) => { const c = one('SELECT prenume, token FROM gr_copii WHERE id = ?', x.copil); return { nume: `Părintele copilului ${c.prenume}`, rol: x.grupa, link: `${AS ? '/after-school' : '/gradinita'}/p/${c.token}` }; });
  return { conturi: [...scoala, ...membri], parinti };
}
const inContDemo = (org, uid) => conturiDemo(org).conturi.some((c) => c.id === uid);

router.get('/demo/stare', (req, res) => {
  const org = orgDemo();
  const admin = req.demoAdmin || req.user.is_superadmin;
  if (!org || !admin) return res.json({ activ: false });
  res.json({ activ: true, org: { id: org.id, name: org.name }, eu: req.user.id, admin_id: req.demoAdmin || req.user.id, ...conturiDemo(org) });
});
router.post('/demo/schimba', (req, res) => {
  const a = adminDemo(req);
  const org = orgDemo();
  const id = Number((req.body || {}).id);
  if (!org) throw new HttpError(404, 'Nu există încă centrul demo.');
  if (id === a.id) {
    destroySession(req, res);
    createSession(res, a.id);
  } else {
    if (!inContDemo(org, id)) throw new HttpError(404, 'Contul nu este în centrul demo.');
    run("UPDATE users SET acord_la = COALESCE(acord_la, datetime('now')) WHERE id = ? AND email LIKE '%.demo.skoolplay.ro'", id); // conturile inventate ale demo-ului
    destroySession(req, res);
    createSession(res, id, { demoAdmin: a.id });
  }
  log(a.id, org.id, `${CE} demo: schimbarea contului`, { user_id: id });
  res.json({ ok: true, url: `${AS ? '/after-school' : '/gradinita'}?org=${org.id}` });
});

/** Orice rută de mai jos: grădinița trebuie să fie a utilizatorului și deschisă. */
router.param('orgId', (req, _res, next, id) => {
  req.gradinita = G.accesGradinita(req.user, Number(id), tip);
  if (!deschis(req.gradinita) && !req.user.is_superadmin) throw new HttpError(403, `${PORTAL} nu este deschis încă.`);
  next();
});
const doarAdmin = (g) => { if (!G.eAdmin(g)) throw new HttpError(403, AS ? 'Doar administratorul și recepția pot face asta.' : 'Doar directorul și secretariatul pot face asta.'); };
const veziAcorduri = (g) => ['director', 'secretariat', 'profesor'].includes(g.role);
const doarConducere = (g) => { if (!G.eConducere(g)) throw new HttpError(403, AS ? 'Doar administratorul poate face asta.' : 'Doar directorul poate face asta.'); };

/** Prima pagină: grupele văzute, ce e nou (cereri), dacă azi s-a notat prezența, ziua de azi. */
router.get('/:orgId', (req, res) => {
  const g = req.gradinita;
  const zi = G.azi();
  const grupe = G.grupeleVazute(req.user, g).map((x) => ({
    ...G.grupaOut(x, tip),
    cereri_noi: one("SELECT COUNT(*) AS n FROM gr_cereri WHERE grupa_id = ? AND stare = 'noua'", x.id).n,
    medicamente_noi: SAN.poate(req.user, g, x) ? SAN.deDatAzi(x.id, zi) : 0, // 💊 doze de azi încă nebifate (eticheta filei)
    // sosirile notate (after-school, „🚪 Sosiri”) trec copiii prezenți: ziua contează ca notată (testarea v139)
    notata_azi: !!one('SELECT 1 AS x FROM gr_zi_notata WHERE grupa_id = ? AND zi = ?', x.id, zi) || !!one('SELECT 1 AS x FROM gr_prezenta p JOIN gr_copii c ON c.id = p.copil_id WHERE c.grupa_id = ? AND c.activ = 1 AND p.zi = ?', x.id, zi),
    prezenti_azi: one('SELECT COUNT(*) AS n FROM gr_prezenta p JOIN gr_copii c ON c.id = p.copil_id WHERE c.grupa_id = ? AND c.activ = 1 AND p.zi = ? AND p.prezent = 1', x.id, zi).n,
    nu_au_ajuns: A.nuAuAjuns(G.copiiGrupei(x.id)).size, // ⏰ cu ora obișnuită trecută de 15 minute și nenotați
  }));
  res.json({
    gradinita: { id: g.id, name: g.name, city: g.city, demo: !!g.demo, role: g.role, eticheta: ET[g.role] || g.role, tip, privat: !AS && !!g.privat, scoala: AS ? null : ST.scoalaDe(g.id), prin_scoala: g.prin_scoala || null }, clase: AS ? G.CLASE : undefined,
    poate: { grupe: G.eAdmin(g), personal: G.eConducere(g), meniu: G.eAdmin(g), anunt_toata: G.eConducere(g), prezenta_luna: G.eAdmin(g) || g.role === 'contabilitate' || g.role === 'profesor', acorduri: veziAcorduri(g), stimulent: !AS && !g.privat && ['director', 'secretariat', 'contabilitate'].includes(g.role) },
    pornire: G.eConducere(g) ? SM.rezumatPornire(g, BAZA) : undefined, // 🚀 trusa de pornire (directorul)
    plecati: !AS && G.eConducere(g) ? PS.numarPlecati(g.id) : undefined, // 📦 copiii plecați, cu arhiva păstrată
    zi, grupe, niveluri: AS ? { combinata: 'Grupa after-school' } : G.NIVELURI, programe: AS ? {} : G.PROGRAME, alergeni: G.ALERGENI, mese: AS ? MESE_AS : G.MESE, motive: G.MOTIVE, tipuri: G.tipuriPentru(tip), stari: G.STARI, zile_aviz: G.ZILE_AVIZ,
    inscrieri: I.are(g) && G.eAdmin(g) ? { noi: I.noi(g) } : null,
    reinscrieri: G.eAdmin(g) ? R.rezumat(g) : undefined, // 🔁 reînscrierile pentru anul următor
    toate_grupele: G.eAdmin(g) || g.role === 'contabilitate' ? all(`SELECT id, nume FROM gr_grupe WHERE org_id = ? AND activ = 1 ORDER BY ${G.ORDINE_GRUPE()}`, g.id) : undefined,
  });
});

// ---------------------------------------------------------------- 🏫 școala coordonatoare (doar grădinița, directorul ei)
if (!AS) {
  router.get('/:orgId/scoala', (req, res) => {
    doarConducere(req.gradinita);
    res.json(req.gradinita.privat ? { scoala: null, cod: null, privat: true } : ST.pentruGradinita(req.gradinita));
  });
  // 🏡 de stat sau privată (directorul): privata nu are biroul bugetar și legătura cu o școală; are taxa lunară la plată
  router.put('/:orgId/setari', (req, res) => {
    const g = req.gradinita;
    doarConducere(g);
    if (g.prin_scoala) throw new HttpError(403, 'Setările le schimbă directorul grădiniței.');
    const privat = !!req.body?.privat;
    if (privat && ST.scoalaDe(g.id)) throw new HttpError(409, 'Grădinița este structură a unei școli. Desfaceți întâi legătura cu școala.');
    run('UPDATE organizations SET privat = ? WHERE id = ?', privat ? 1 : 0, g.id);
    if (privat) run('DELETE FROM gr_cod_legare WHERE gradinita_id = ?', g.id);
    log(req.user.id, g.id, 'setările grădiniței', { tip: privat ? 'privată' : 'de stat' });
    res.json({ privat });
  });
  router.post('/:orgId/scoala/cod-nou', (req, res) => {
    doarConducere(req.gradinita);
    if (ST.scoalaDe(req.gradinita.id)) throw new HttpError(409, 'Grădinița este deja legată de o școală.');
    res.json({ cod: ST.codLegare(req.gradinita.id, true) });
  });
  router.delete('/:orgId/scoala', (req, res) => {
    doarConducere(req.gradinita);
    res.json(ST.desface(req.user, req.gradinita.id));
  });
}

// ---------------------------------------------------------------- personalul (directorul): educatoare, secretariat, contabilitate
const ROLURI_PERSONAL_GR = ['profesor', 'secretariat', 'contabilitate', 'director'];
router.get('/:orgId/personal', (req, res) => {
  doarConducere(req.gradinita);
  res.json({ personal: all('SELECT u.id, u.name, u.email, u.last_login_at, u.must_change_password, m.role, m.active FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? ORDER BY m.active DESC, m.role, u.name', req.gradinita.id).map((p) => ({ ...p, eticheta: ET[p.role] || p.role })) });
});
router.post('/:orgId/personal', async (req, res) => {
  const g = req.gradinita;
  doarConducere(g);
  const { str, email, oneOf } = require('../validate');
  const role = oneOf(req.body?.role || 'profesor', 'Rol', ROLURI_PERSONAL_GR);
  const { user, tempPassword } = require('../members').addMember({ orgId: g.id, name: str(req.body?.name, 'Nume', { max: 100 }), email: email(req.body?.email), role, actorId: req.user.id });
  const invitatie = tempPassword ? await require('../resetare').invita(req, user, { scoala: g.name, rol: ET[role], deCine: req.user.name }) : false;
  res.status(201).json({ persoana: { id: user.id, name: user.name, email: user.email, role }, tempPassword, invitatie });
});
router.put('/:orgId/personal/:userId', (req, res) => {
  const g = req.gradinita;
  doarConducere(g);
  const userId = Number(req.params.userId);
  const m = one('SELECT * FROM org_members WHERE org_id = ? AND user_id = ?', g.id, userId);
  if (!m) throw new HttpError(404, 'Persoana nu face parte din grădiniță.');
  const activ = req.body?.active ? 1 : 0;
  if (!activ && m.role === 'director' && one("SELECT COUNT(*) AS n FROM org_members WHERE org_id = ? AND role = 'director' AND active = 1", g.id).n <= 1) throw new HttpError(400, 'Grădinița trebuie să aibă cel puțin un director activ.');
  if (!activ && userId === req.user.id) throw new HttpError(400, 'Nu vă puteți scoate singur din grădiniță.');
  run('UPDATE org_members SET active = ? WHERE org_id = ? AND user_id = ?', activ, g.id, userId);
  if (!activ) run('DELETE FROM gr_grupa_educatoare WHERE user_id = ? AND grupa_id IN (SELECT id FROM gr_grupe WHERE org_id = ?)', userId, g.id);
  log(req.user.id, g.id, activ ? 'cont reactivat (' + CE + ')' : 'cont scos (' + CE + ')', { user_id: userId });
  res.json({ ok: true });
});

// ---------------------------------------------------------------- grupele
router.get('/:orgId/educatoare', (req, res) => {
  doarAdmin(req.gradinita);
  res.json({ educatoare: all("SELECT u.id, u.name, m.role FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.active = 1 AND m.role IN ('profesor','director') ORDER BY u.name", req.gradinita.id) });
});
router.post('/:orgId/grupe', (req, res) => {
  doarAdmin(req.gradinita);
  const n = one('SELECT COUNT(*) AS n FROM gr_grupe WHERE org_id = ? AND activ = 1', req.gradinita.id).n;
  if (n >= 60) throw new HttpError(400, 'O grădiniță are cel mult 60 de grupe.');
  const gr = G.salveazaGrupa(req.gradinita, req.body || {});
  log(req.user.id, req.gradinita.id, 'grupă nouă (' + CE + ')', { grupa: gr.nume });
  res.status(201).json({ grupa: gr });
});
router.put('/:orgId/grupe/:gid', (req, res) => {
  doarAdmin(req.gradinita);
  const gr = G.grupa(req.user, req.gradinita, req.params.gid);
  res.json({ grupa: G.salveazaGrupa(req.gradinita, req.body || {}, gr.id) });
});
router.delete('/:orgId/grupe/:gid', (req, res) => {
  doarAdmin(req.gradinita);
  const gr = G.grupa(req.user, req.gradinita, req.params.gid);
  if (one('SELECT COUNT(*) AS n FROM gr_copii WHERE grupa_id = ? AND activ = 1', gr.id).n) throw new HttpError(400, 'Grupa mai are copii: mutați-i sau scoateți-i întâi.');
  run('UPDATE gr_grupe SET activ = 0 WHERE id = ?', gr.id);
  res.json({ ok: true });
});

/** O grupă: copiii (cu alergiile, pentru cine are voie), educatoarele, cererile noi, atenționările de azi. */
router.get('/:orgId/grupe/:gid', (req, res) => {
  const g = req.gradinita;
  const gr = G.grupa(req.user, g, req.params.gid);
  const alergii = G.veziAlergii(req.user, g, gr);
  res.json({
    grupa: G.grupaOut(gr, tip), alergii,
    copii: ((po, ri) => G.copiiGrupei(gr.id).map((c) => ({ ...G.copilOut(c, alergii, tip), ...(po.get(c.id) || {}), reinscriere: ri.get(c.id) || null })))(H.programOptionaleGrupa(g, gr), R.eticheteGrupa(g.id, gr.id)), // 🔁 „👋 Pleacă la sfârșitul anului” // 📚 programul și opționalele (privată, after-school)
    atentionari: alergii ? G.atentionari(gr, G.azi()) : null,
  });
});

// ---------------------------------------------------------------- copiii
router.post('/:orgId/grupe/:gid/copii', (req, res) => {
  doarAdmin(req.gradinita);
  const gr = G.grupa(req.user, req.gradinita, req.params.gid);
  res.status(201).json({ copil: G.copilOut(G.adaugaCopil(req.gradinita, gr, req.body || {}), false, tip) });
});
router.post('/:orgId/grupe/:gid/import', (req, res) => {
  doarAdmin(req.gradinita);
  const gr = G.grupa(req.user, req.gradinita, req.params.gid);
  const r = G.citesteImport(req.body?.text, tip);
  if (!req.body?.confirm) return res.json(r); // întâi previzualizarea
  const loc = 40 - one('SELECT COUNT(*) AS n FROM gr_copii WHERE grupa_id = ? AND activ = 1', gr.id).n;
  if (r.copii.length > loc) throw new HttpError(400, `În grupă mai sunt locuri pentru ${Math.max(0, loc)} copii (cel mult 40).`);
  let adaugati = 0; // 🛡️ „✓ Adaugă N copii” apăsat de două ori: copiii adăugați tocmai acum se sar (testarea v139)
  for (const c of r.copii) { try { G.adaugaCopil(req.gradinita, gr, c); adaugati++; } catch (e) { if (e.status !== 409) throw e; } }
  log(req.user.id, req.gradinita.id, 'import copii (' + CE + ')', { grupa: gr.nume, n: adaugati });
  res.status(201).json({ adaugati });
});
router.put('/:orgId/grupe/:gid/copii/:cid', (req, res) => {
  const g = req.gradinita;
  const gr = G.grupa(req.user, g, req.params.gid);
  const c = G.copilDinGrupa(gr, req.params.cid);
  const b = req.body || {};
  if ('alergii' in b) {
    if (!G.veziAlergii(req.user, g, gr)) throw new HttpError(403, 'Alergiile le trec directorul și educatoarele grupei.');
    const a = b.alergii || {};
    run(`INSERT INTO gr_alergii (copil_id, alergeni, nota, actualizat_de) VALUES (?, ?, ?, ?)
         ON CONFLICT (copil_id) DO UPDATE SET alergeni = excluded.alergeni, nota = excluded.nota, actualizat_de = excluded.actualizat_de, actualizat_la = datetime('now')`,
    c.id, G.listaAlergeni((a.alergeni || []).join(',')).join(','), G.curat(a.nota, 500), req.user.id);
  }
  if (AS && ['clasa', 'scoala'].some((k) => k in b)) {
    doarAdmin(g);
    run('UPDATE gr_copii SET clasa = ?, scoala = ? WHERE id = ?', 'clasa' in b ? G.clasaValida(b.clasa) : c.clasa, 'scoala' in b ? G.nume1(b.scoala, 80) : c.scoala, c.id);
  }
  if ('ora_sosire' in b) { // ⏰ ora obișnuită de sosire: administratorul, recepția și animatorii (educatoarele) grupei
    A.poateNota(g);
    A.salveazaOraSosire(c, b.ora_sosire, req.user);
  }
  if (['prenume', 'nume', 'varsta', 'grupa_id'].some((k) => k in b)) {
    doarAdmin(g);
    const prenume = 'prenume' in b ? G.nume1(b.prenume, 40) : c.prenume;
    if (!prenume) throw new HttpError(400, 'Scrieți prenumele copilului.');
    let grupaId = c.grupa_id;
    if ('grupa_id' in b) grupaId = G.grupa(req.user, g, b.grupa_id).id; // mutat în altă grupă
    run('UPDATE gr_copii SET prenume = ?, nume = ?, varsta = ?, grupa_id = ? WHERE id = ?', prenume, 'nume' in b ? G.nume1(b.nume, 40) : c.nume, 'varsta' in b ? G.varstaValida(b.varsta) : c.varsta, grupaId, c.id);
  }
  const nou = one('SELECT * FROM gr_copii WHERE id = ?', c.id);
  res.json({ copil: { ...G.copilOut(nou, G.veziAlergii(req.user, g, gr), tip), ora_sosire: nou.ora_sosire || null } });
});
/** Scos din grupă (a plecat din grădiniță): datele lui se șterg, linkul părintelui nu mai merge. Cu observații, fișe sau
 *  ciorne (doar la grădiniță), acestea se păstrează la „📦 Copiii plecați” până după anul școlar următor (gradinita-pastrare.js). */
router.delete('/:orgId/grupe/:gid/copii/:cid', (req, res) => {
  doarAdmin(req.gradinita);
  const gr = G.grupa(req.user, req.gradinita, req.params.gid);
  const c = G.copilDinGrupa(gr, req.params.cid);
  const r = PS.pleaca(req.user, req.gradinita, gr, c);
  log(req.user.id, req.gradinita.id, 'copil scos (' + CE + ')', { grupa: gr.nume, arhiva: !r.sters });
  res.json({ ok: true, ...r });
});
/** Un link nou pentru părinte (cel vechi nu mai merge): când linkul a ajuns la cine nu trebuie. */
router.post('/:orgId/grupe/:gid/copii/:cid/link-nou', (req, res) => {
  doarAdmin(req.gradinita);
  const c = G.copilDinGrupa(G.grupa(req.user, req.gradinita, req.params.gid), req.params.cid);
  run('UPDATE gr_copii SET token = ? WHERE id = ?', G.tokenNou(), c.id);
  res.json({ copil: G.copilOut(one('SELECT * FROM gr_copii WHERE id = ?', c.id), false, tip) });
});
/** Biletele pentru părinți: numele copilului, linkul și codul QR, de tipărit și împărțit. */
router.get('/:orgId/grupe/:gid/bilete', async (req, res) => {
  doarAdmin(req.gradinita);
  const gr = G.grupa(req.user, req.gradinita, req.params.gid);
  const baza = `${req.protocol}://${req.get('host')}`;
  SM.biletTiparit(gr.id); // 🚀 pentru trusa de pornire: biletele grupei au fost deschise pentru tipar
  const bilete = [];
  for (const c of G.copiiGrupei(gr.id)) {
    const link = `${baza}${BAZA}/p/${c.token}`;
    bilete.push({ copil: `${c.prenume} ${c.nume}`.trim(), link, qr: await QRCode.toString(link, { type: 'svg', margin: 1, errorCorrectionLevel: 'M' }) });
  }
  res.json({ grupa: gr.nume, gradinita: req.gradinita.name, bilete });
});

// ---------------------------------------------------------------- prezența
router.get('/:orgId/grupe/:gid/prezenta', (req, res) => {
  const gr = G.grupa(req.user, req.gradinita, req.params.gid);
  const zi = G.eData(req.query.zi) ? req.query.zi : G.azi();
  res.json(G.prezentaZi(gr, zi));
});
router.put('/:orgId/grupe/:gid/prezenta', (req, res) => {
  const g = req.gradinita;
  if (!['director', 'profesor', 'secretariat'].includes(g.role)) throw new HttpError(403, 'Prezența o notează educatoarea.');
  const gr = G.grupa(req.user, g, req.params.gid);
  res.json(G.noteazaPrezenta(req.user, gr, req.body?.zi || G.azi(), req.body?.copii));
});
router.get('/:orgId/grupe/:gid/prezenta-luna', (req, res) => {
  const g = req.gradinita;
  const gr = g.role === 'contabilitate' ? one('SELECT * FROM gr_grupe WHERE id = ? AND org_id = ? AND activ = 1', Number(req.params.gid), g.id) : G.grupa(req.user, g, req.params.gid);
  if (!gr) throw new HttpError(404, 'Grupa nu există.');
  res.json({ grupa: gr.nume, ...G.prezentaLuna(gr, req.query.luna || G.azi().slice(0, 7)) });
});

// ---------------------------------------------------------------- 🚪 sosirea, plecarea și cine îl ia (grădinița și after-school-ul)
// ⏰ copiii care nu au ajuns încă (prima pagină se reîmprospătează singură, din câteva în câteva minute)
router.get('/:orgId/nu-au-ajuns', (req, res) => res.json(A.nuAuAjunsCentru(req.user, req.gradinita)));
router.get('/:orgId/grupe/:gid/preluare', (req, res) => {
  const gr = G.grupa(req.user, req.gradinita, req.params.gid);
  const z = A.ziua(gr, G.eData(req.query.zi) ? req.query.zi : G.azi());
  res.json(AS ? ASC.cuTura(z) : z); // 🚶 la after-school: bifa turei de preluare (luat de la școală la …)
});
router.put('/:orgId/grupe/:gid/preluare/:cid', (req, res) => {
  A.poateNota(req.gradinita);
  const gr = G.grupa(req.user, req.gradinita, req.params.gid);
  res.json(A.noteaza(req.user, gr, G.copilDinGrupa(gr, req.params.cid), req.body || {}));
});
router.post('/:orgId/grupe/:gid/copii/:cid/persoane', (req, res) => {
  A.poateNota(req.gradinita);
  const gr = G.grupa(req.user, req.gradinita, req.params.gid);
  const c = G.copilDinGrupa(gr, req.params.cid);
  const persoane = A.adaugaPersoana(req.user, gr, c, req.body || {});
  log(req.user.id, req.gradinita.id, `persoană autorizată adăugată (${CE})`, { copil: c.id });
  res.status(201).json({ persoane });
});
router.delete('/:orgId/grupe/:gid/copii/:cid/persoane/:pid', (req, res) => {
  A.poateNota(req.gradinita);
  const gr = G.grupa(req.user, req.gradinita, req.params.gid);
  const c = G.copilDinGrupa(gr, req.params.cid);
  log(req.user.id, req.gradinita.id, `persoană autorizată ștearsă (${CE})`, { copil: c.id });
  res.json({ persoane: A.stergePersoana(c, req.params.pid) });
});

// ---------------------------------------------------------------- 📚 temele, 🎲 jocul după teme, familiile (doar after-school)
if (AS) {
  // 🎒➜🏠 codul centrului și familiile conectate în aplicația pentru acasă: doar cifre, doar pentru conducere
  router.get('/:orgId/familii', (req, res) => {
    if (!G.eConducere(req.gradinita)) throw new HttpError(403, 'Cifrele familiilor le vede administratorul.');
    res.json(CC.pentruCentru({ id: req.gradinita.id, name: req.gradinita.name, type: 'after_school' }));
  });
  // 🔐 codul de predare tastat la plecare: numele persoanei sau „nu se potrivește” (niciodată codul)
  router.post('/:orgId/grupe/:gid/preluare/:cid/cod', (req, res) => {
    A.poateNota(req.gradinita);
    const gr = G.grupa(req.user, req.gradinita, req.params.gid);
    res.json(A.verificaCod(req.user, G.copilDinGrupa(gr, req.params.cid), G.azi(), (req.body || {}).cod));
  });
  // 🎲 jocul „după teme”: întrebări pe clasa fiecărui copil, steluțe pe echipe; nu se salvează nimic
  router.get('/:orgId/grupe/:gid/joc', async (req, res) => {
    const gr = G.grupa(req.user, req.gradinita, req.params.gid);
    res.json(await AJ.pentruGrupa(gr, String(req.query.materie || 'teme')));
  });
  // 📚 temele pe copil
  router.get('/:orgId/grupe/:gid/teme', (req, res) => {
    const gr = G.grupa(req.user, req.gradinita, req.params.gid);
    res.json(ASC.cuTemeScoala(A.teme(gr, G.eData(req.query.zi) ? req.query.zi : G.azi()))); // 📒 cu temele de la învățătoare (dacă familia a legat copilul)
  });
  router.put('/:orgId/grupe/:gid/teme/:cid', (req, res) => {
    if (!['director', 'profesor', 'secretariat'].includes(req.gradinita.role)) throw new HttpError(403, 'Temele le notează animatorul.');
    const gr = G.grupa(req.user, req.gradinita, req.params.gid);
    res.json(A.salveazaTema(req.user, gr, G.copilDinGrupa(gr, req.params.cid), req.body || {}));
  });
  ASC.personal(router); // 🚶 tura de azi și orele, 🎲 rundele jocului, 📈 raportul lunar
  // 🗺️ Expediția grupei: harta pe tot anul, pașii grupei (fără nume de copii, fără clasament)
  const E = require('../expeditie');
  const expGrupa = (req) => E.tintaGrupa(G.grupa(req.user, req.gradinita, req.params.gid));
  const expPoate = (req) => ({ schimba: ['director', 'profesor'].includes(req.gradinita.role), pasi: ['director', 'profesor'].includes(req.gradinita.role), sterge_orice: G.eConducere(req.gradinita), user_id: req.user.id });
  const expSchimba = (req) => { if (!expPoate(req).schimba) throw new HttpError(403, 'Harta și pașii expediției le alege animatorul grupei sau administratorul.'); };
  router.get('/:orgId/grupe/:gid/expeditie', (req, res) => res.json(E.stare(expGrupa(req), expPoate(req))));
  router.put('/:orgId/grupe/:gid/expeditie', (req, res) => { const t = expGrupa(req); expSchimba(req); E.alege(req.user, t, req.body || {}); res.json(E.stare(t, expPoate(req))); });
  router.post('/:orgId/grupe/:gid/expeditie/pasi', (req, res) => { const t = expGrupa(req); expSchimba(req); E.adaugaPasi(req.user, t, req.body || {}); res.status(201).json(E.stare(t, expPoate(req))); });
  router.delete('/:orgId/grupe/:gid/expeditie/pasi/:id', (req, res) => { const t = expGrupa(req); expSchimba(req); E.stergePasi(req.user, t, req.params.id, expPoate(req).sterge_orice); res.json(E.stare(t, expPoate(req))); });
  router.post('/:orgId/grupe/:gid/expeditie/vazut', (req, res) => { const t = expGrupa(req); E.vazut(t, (req.body || {}).oprire); res.json({ ok: true }); });
  // 🎲 o rundă din „După teme” s-a terminat: se notează doar ziua (pentru expediție), apoi spunem dacă e o oprire nouă
  router.post('/:orgId/grupe/:gid/expeditie/runda', (req, res) => {
    const gr = G.grupa(req.user, req.gradinita, req.params.gid);
    const notata = E.runda(gr, (req.body || {}).raspunsuri);
    const s = E.stare(E.tintaGrupa(gr), expPoate(req));
    res.json({ notata, aleasa: s.aleasa, noi: s.noi || [], oprire: s.oprire ?? null });
  });
}

// ---------------------------------------------------------------- anunțurile și cererile
router.get('/:orgId/grupe/:gid/anunturi', (req, res) => {
  const gr = G.grupa(req.user, req.gradinita, req.params.gid);
  res.json({ anunturi: G.anunturiGrupa(req.gradinita, gr) });
});
router.post('/:orgId/anunturi', (req, res) => {
  const g = req.gradinita;
  const b = req.body || {};
  let grupaId = null;
  if (b.grupa_id) grupaId = G.grupa(req.user, g, b.grupa_id).id;
  else doarConducere(g); // anunțul pentru toată grădinița îl dă directorul
  if (!['director', 'profesor', 'secretariat'].includes(g.role)) throw new HttpError(403, 'Anunțurile le trimit educatoarele și directorul.');
  const n = one("SELECT COUNT(*) AS n FROM gr_anunturi WHERE created_by = ? AND created_at > datetime('now', '-1 day')", req.user.id).n;
  if (n >= 20) throw new HttpError(429, 'Ați trimis 20 de anunțuri azi. Mai trimiteți mâine.');
  res.status(201).json({ id: G.anuntNou(req.user, g, grupaId, b) });
});
router.delete('/:orgId/anunturi/:id', (req, res) => {
  const g = req.gradinita;
  const a = one('SELECT * FROM gr_anunturi WHERE id = ? AND org_id = ?', Number(req.params.id), g.id);
  if (!a) throw new HttpError(404, 'Anunțul nu există.');
  if (a.created_by !== req.user.id && !G.eConducere(g)) throw new HttpError(403, 'Doar cine l-a scris (sau directorul) îl poate șterge.');
  run('DELETE FROM gr_anunturi WHERE id = ?', a.id);
  NF.anuntCentruSters(a.id);
  res.json({ ok: true });
});
router.get('/:orgId/grupe/:gid/cereri', (req, res) => {
  const gr = G.grupa(req.user, req.gradinita, req.params.gid);
  res.json({ cereri: all("SELECT r.*, (c.prenume || ' ' || c.nume) AS copil FROM gr_cereri r JOIN gr_copii c ON c.id = r.copil_id WHERE r.grupa_id = ? ORDER BY (r.stare = 'noua') DESC, r.id DESC LIMIT 100", gr.id).map(G.cerereOut) });
});
router.put('/:orgId/grupe/:gid/cereri/:id', (req, res) => {
  const gr = G.grupa(req.user, req.gradinita, req.params.gid);
  const r = one('SELECT * FROM gr_cereri WHERE id = ? AND grupa_id = ?', Number(req.params.id), gr.id);
  if (!r) throw new HttpError(404, 'Cererea nu există.');
  const stare = G.STARI[req.body?.stare] ? req.body.stare : r.stare;
  const raspuns = 'raspuns' in (req.body || {}) ? G.curat(req.body.raspuns, 1000) : r.raspuns;
  run("UPDATE gr_cereri SET stare = ?, raspuns = ?, raspuns_de = ?, raspuns_la = datetime('now') WHERE id = ?", stare, raspuns || null, req.user.id, r.id);
  if (stare !== r.stare || (raspuns || null) !== (r.raspuns || null)) NF.cerereCentru(r, { ...G.cerereOut({ ...r, stare, raspuns }), raspuns }); // 🔔 familia: răspunsul
  // o absență anunțată de familie se trece singură în prezență (doar zilele încă nenotate, până azi)
  if (r.tip !== 'alta' && r.tip !== 'preluare' && stare === 'rezolvata' && r.de) {
    for (let z = r.de; z <= r.pana && z <= G.azi(); z = G.ziPlus(z, 1)) {
      run('INSERT OR IGNORE INTO gr_prezenta (copil_id, zi, prezent, motiv) VALUES (?, ?, 0, ?)', r.copil_id, z, r.tip === 'invoire' ? 'invoire' : 'boala');
    }
  }
  res.json({ cerere: G.cerereOut(one("SELECT r.*, (c.prenume || ' ' || c.nume) AS copil FROM gr_cereri r JOIN gr_copii c ON c.id = r.copil_id WHERE r.id = ?", r.id)) });
});

// ---------------------------------------------------------------- ✍️ acordurile părinților (grădinița și after-school-ul)
const doarAcorduri = (g) => { if (!veziAcorduri(g)) throw new HttpError(403, 'Acordurile le văd directorul, secretariatul și educatoarele.'); };
router.get('/:orgId/acorduri', (req, res) => { doarAcorduri(req.gradinita); res.json(AC.lista(req.user, req.gradinita)); });
router.post('/:orgId/acorduri', (req, res) => {
  doarConducere(req.gradinita);
  const r = AC.salveaza(req.user, req.gradinita, null, req.body || {});
  log(req.user.id, req.gradinita.id, `${CE}: acord adăugat`, { acord: r.acord.id, titlu: r.acord.titlu });
  res.status(201).json(r);
});
router.put('/:orgId/acorduri/:id', (req, res) => {
  doarConducere(req.gradinita);
  const r = AC.salveaza(req.user, req.gradinita, Number(req.params.id), req.body || {});
  log(req.user.id, req.gradinita.id, `${CE}: acord ${r.versiune_noua ? 'cu text nou (părinții sunt întrebați din nou)' : 'schimbat'}`, { acord: r.acord.id, versiune: r.acord.versiune, activ: r.acord.activ });
  res.json(r);
});
router.delete('/:orgId/acorduri/:id', (req, res) => {
  doarConducere(req.gradinita);
  const r = AC.scoate(req.gradinita, Number(req.params.id));
  log(req.user.id, req.gradinita.id, `${CE}: acord scos din listă`, { acord: Number(req.params.id), sters: r.sters });
  res.json(r);
});
router.get('/:orgId/grupe/:gid/acorduri', (req, res) => {
  doarAcorduri(req.gradinita);
  res.json(AC.grupa(req.gradinita, G.grupa(req.user, req.gradinita, req.params.gid)));
});
router.get('/:orgId/grupe/:gid/acorduri/copii/:cid', (req, res) => {
  doarAcorduri(req.gradinita);
  const gr = G.grupa(req.user, req.gradinita, req.params.gid);
  res.json(AC.istoric(req.gradinita, G.copilDinGrupa(gr, req.params.cid)));
});

// ---------------------------------------------------------------- 📷 albumul grupei (educatoarele grupei și directorul)
const grupaAlbum = (req) => AL.grupaPentru(req.user, req.gradinita, req.params.gid);
router.get('/:orgId/grupe/:gid/album', (req, res) => res.json(AL.pentruGrupa(req.user, req.gradinita, grupaAlbum(req))));
router.post('/:orgId/grupe/:gid/album', (req, res) => {
  const gr = grupaAlbum(req);
  const f = AL.incarca(req.user, req.gradinita, gr, req.body || {});
  log(req.user.id, req.gradinita.id, `${CE}: fotografie în albumul grupei`, { grupa: gr.id, copii: f.copii.length });
  res.status(201).json({ foto: f });
});
router.get('/:orgId/grupe/:gid/album/:id/foto', (req, res) => foto(req, res, AL.imagineGrupa(grupaAlbum(req), req.params.id)));
router.delete('/:orgId/grupe/:gid/album/:id', (req, res) => {
  const gr = grupaAlbum(req);
  AL.sterge(gr, req.params.id);
  log(req.user.id, req.gradinita.id, `${CE}: fotografie ștearsă din album`, { grupa: gr.id });
  res.json({ ok: true });
});

// ---------------------------------------------------------------- 🩹 incidentele și 💊 medicamentele (educatoarele grupei și directorul)
SANR.personal(router, CE);

// ---------------------------------------------------------------- meniul
router.get('/:orgId/meniu', (req, res) => res.json(G.meniuSaptamana(req.gradinita.id, req.query.zi, tip)));
router.put('/:orgId/meniu', (req, res) => {
  doarAdmin(req.gradinita);
  res.json(G.salveazaMeniu(req.gradinita.id, req.body || {}));
});

// ---------------------------------------------------------------- 🌙 raportul de seară
const grupaSeara = (req) => G.grupa(req.user, req.gradinita, req.params.gid);
router.get('/:orgId/grupe/:gid/seara', (req, res) => res.json(S.lista(req.user, req.gradinita, grupaSeara(req), req.query.zi)));
router.put('/:orgId/grupe/:gid/seara/zi', (req, res) => res.json({ zi_grupei: S.salveazaZiGrupei(req.user, req.gradinita, grupaSeara(req), req.body || {}) }));
router.put('/:orgId/grupe/:gid/seara/copii/:cid', (req, res) => {
  const r = S.salveaza(req.user, req.gradinita, grupaSeara(req), req.params.cid, req.body || {});
  if (req.body?.trimite) log(req.user.id, req.gradinita.id, `${CE}: raportul de seară trimis`, { copii: 1 });
  res.json(r);
});
router.post('/:orgId/grupe/:gid/seara/copii/:cid/propune', async (req, res) => res.json(await S.propune(req.user, req.gradinita, grupaSeara(req), req.params.cid, req.body || {})));
router.post('/:orgId/grupe/:gid/seara/trimite', (req, res) => {
  const n = S.trimiteTot(req.user, req.gradinita, grupaSeara(req), (req.body || {}).zi);
  if (n) log(req.user.id, req.gradinita.id, `${CE}: raportul de seară trimis`, { copii: n });
  res.json({ trimise: n });
});

// ---------------------------------------------------------------- 💡 idei de activități după teme (doar after-school, CP–IV)
if (AS) router.get('/:orgId/idei', (req, res) => res.json(require('../idei-after-school').lista(req.query)));

if (!AS) {
// ---------------------------------------------------------------- 💡 idei de activități (pentru toată echipa grădiniței)
router.get('/:orgId/idei', (req, res) => res.json(require('../idei-gradinita').lista(req.query)));
router.get('/:orgId/idei/dimineata', (req, res) => res.json(require('../idei-gradinita').dimineata()));
router.get('/:orgId/saptamani', (req, res) => res.json(require('../idei-gradinita').saptamani()));
router.get('/:orgId/saptamani/:id', (req, res) => {
  const s = require('../idei-gradinita').saptamana(req.params.id);
  if (!s) throw new HttpError(404, 'Săptămâna nu există.');
  res.json(s);
});

// ---------------------------------------------------------------- 🗓️ planificarea anului pe grupă (36 de săptămâni)
const P = require('../plan-gradinita');
const grupaPlan = (req) => G.grupa(req.user, req.gradinita, req.params.gid);
router.get('/:orgId/grupe/:gid/plan', (req, res) => {
  const gr = grupaPlan(req);
  res.json({ ...P.plan(gr), grupa: { id: gr.id, nume: gr.nume, nivel: gr.nivel }, poate_schimba: P.poateSchimba(req.user, req.gradinita, gr) });
});
router.put('/:orgId/grupe/:gid/plan', (req, res) => {
  const gr = grupaPlan(req);
  const r = P.ordine(req.user, req.gradinita, gr, (req.body || {}).ordine);
  log(req.user.id, req.gradinita.id, `${CE}: planificarea anului schimbată`, { grupa: gr.id });
  res.json({ ...r, grupa: { id: gr.id, nume: gr.nume, nivel: gr.nivel }, poate_schimba: true });
});
router.post('/:orgId/grupe/:gid/plan/:slot/facut', (req, res) => {
  const gr = grupaPlan(req);
  res.json({ ...P.bifeazaSaptamana(req.user, req.gradinita, gr, req.params.slot, !!(req.body || {}).facut), grupa: { id: gr.id, nume: gr.nume, nivel: gr.nivel }, poate_schimba: true });
});
router.post('/:orgId/grupe/:gid/plan/sarbatori/:pachet', (req, res) => { // 🌟 zilele de sărbătoare (pachete-sezon.js)
  const gr = grupaPlan(req);
  const b = req.body || {};
  res.json({ ...P.sarbatoare(req.user, req.gradinita, gr, req.params.pachet, { dupa: b.dupa, facut: b.facut }), grupa: { id: gr.id, nume: gr.nume, nivel: gr.nivel }, poate_schimba: true });
});
router.post('/:orgId/grupe/:gid/bife', (req, res) => {
  const gr = grupaPlan(req);
  res.json(P.bifeazaActivitate(req.user, req.gradinita, gr, (req.body || {}).activitate_id, !!(req.body || {}).facut));
});

// ---------------------------------------------------------------- 📓 observații, 📋 fișa de apreciere, 📝 ciorna raportului
require('./gradinita-observatii')(router);

// ---------------------------------------------------------------- 📦 copiii plecați: arhiva și ștergerea (directorul, doar la grădiniță)
const plecatiOrg = (req) => { if (AS) throw new HttpError(404, 'Pagina nu există.'); doarConducere(req.gradinita); return req.gradinita; };
router.get('/:orgId/plecati', (req, res) => res.json(PS.lista(plecatiOrg(req))));
router.get('/:orgId/plecati/arhiva', (req, res) => {
  const g = plecatiOrg(req);
  log(req.user.id, g.id, 'grădiniță: arhiva copiilor plecați descărcată', {});
  fisier(res, PS.arhivaToti(g));
});
router.get('/:orgId/plecati/:cid/arhiva', (req, res) => {
  const g = plecatiOrg(req);
  const r = PS.plecat(g, req.params.cid);
  log(req.user.id, g.id, 'grădiniță: arhiva unui copil plecat descărcată', { copil: r.copil_id });
  fisier(res, PS.arhiva(r.copil_id));
});
router.delete('/:orgId/plecati/:cid', (req, res) => {
  const g = plecatiOrg(req);
  const r = PS.plecat(g, req.params.cid);
  PS.stergeTot(r.copil_id);
  log(req.user.id, g.id, 'grădiniță: arhiva unui copil plecat ștearsă de director', {});
  res.json({ ok: true });
});

// ---------------------------------------------------------------- 💶 stimulentul educațional și „Masă sănătoasă” (grădinița de stat)
router.get('/:orgId/stimulent', (req, res) => {
  const g = req.gradinita;
  SM.doarStat(g);
  SM.veziTabel(g);
  const luna = req.query.luna || G.azi().slice(0, 7);
  const grupe = SM.grupeleOrg(g);
  const gr = req.query.grupa ? SM.grupaOrg(g, req.query.grupa) : grupe[0];
  res.json({ grupe: grupe.map((x) => ({ id: x.id, nume: x.nume })), tabel: gr ? SM.tabel(gr, luna) : null, luna, eticheta: SM.ETICHETA, poate_bifa: G.eConducere(g) });
});
router.put('/:orgId/stimulent/copii/:cid', (req, res) => {
  const g = req.gradinita;
  SM.doarStat(g);
  doarConducere(g);
  const r = SM.bifeaza(req.user, g, req.params.cid, req.body || {});
  log(req.user.id, g.id, 'grădiniță: bifele pentru stimulent / Masă sănătoasă', { copil: r.id, stimulent: r.stimulent, masa: r.masa });
  res.json(r);
});
router.put('/:orgId/stimulent/grupe/:gid/masa', (req, res) => {
  const g = req.gradinita;
  SM.doarStat(g);
  doarConducere(g);
  const gr = SM.grupaOrg(g, req.params.gid);
  SM.masaGrupa(req.user, g, gr, !!req.body?.masa);
  log(req.user.id, g.id, 'grădiniță: Masă sănătoasă pentru toată grupa', { grupa: gr.id, masa: !!req.body?.masa });
  res.json({ ok: true });
});
router.get('/:orgId/stimulent/luna/:luna/tabel.csv', (req, res) => {
  const g = req.gradinita;
  SM.doarStat(g);
  SM.veziTabel(g);
  const f = SM.csv(g, req.params.luna, req.query.grupa ? Number(req.query.grupa) : null);
  log(req.user.id, g.id, 'grădiniță: tabelul pentru stimulent și Masă sănătoasă descărcat', { luna: req.params.luna });
  res.set('Content-Type', 'text/csv; charset=utf-8').set('Content-Disposition', `attachment; filename="${f.nume}"`).send(f.text);
});

router.get('/:orgId/hrana/portii', (req, res) => {
  veziHrana(req.gradinita);
  res.json(H.portii(req.user, req.gradinita, req.query.zi));
});
}

// 🚀 trusa de pornire: la grădiniță și la after-school (SARCINI r. 237)
// ---------------------------------------------------------------- 🚀 trusa de pornire (directorul)
router.get('/:orgId/pornire', (req, res) => { doarConducere(req.gradinita); res.json({ ...SM.pornire(req.gradinita, BAZA), director: req.user.name }); });
router.put('/:orgId/pornire', (req, res) => { doarConducere(req.gradinita); SM.ascunde(req.gradinita, !!req.body?.ascunsa); res.json({ ascunsa: !!req.body?.ascunsa }); });
router.put('/:orgId/date', (req, res) => {
  doarConducere(req.gradinita);
  const d = SM.salveazaDatele(req.gradinita, req.body || {});
  log(req.user.id, req.gradinita.id, 'datele grădiniței', { nume: d.name });
  res.json({ date: d });
});


// ---------------------------------------------------------------- 🍲 hrana: contribuția pe lună, zilele libere
// 🎒 la after-school, aceleași rute sunt „💳 Încasările”: abonamentul pe program, masa, opționalele, reducerea pentru frați
const BIROU_HRANA = ['director', 'secretariat', 'contabilitate'];
function veziHrana(g) { if (!BIROU_HRANA.includes(g.role) && g.role !== 'superadmin') throw new HttpError(403, AS ? 'Încasările le văd administratorul, recepția și contabilitatea.' : g.privat ? 'Situația lunară de plată și opționalele le văd directorul, secretariatul și contabilitatea.' : 'Hrana o văd directorul, secretariatul și contabilitatea.'); }
const editHrana = (g) => { if (!['director', 'contabilitate', 'superadmin'].includes(g.role)) throw new HttpError(403, AS ? 'Prețurile, reducerile și închiderea lunii le fac administratorul și contabilitatea.' : 'Tarifele, scutirile și închiderea lunii le fac directorul și contabilitatea.'); };
router.get('/:orgId/hrana/luna/:luna', (req, res) => {
  veziHrana(req.gradinita);
  res.json({ ...H.calculLuna(req.gradinita, req.params.luna), poate_modifica: ['director', 'contabilitate', 'superadmin'].includes(req.gradinita.role) });
});
router.put('/:orgId/hrana/setari', (req, res) => {
  editHrana(req.gradinita);
  const s = H.salveazaSetari(req.user, req.gradinita.id, req.body || {});
  log(req.user.id, req.gradinita.id, `${CE}: ${AS ? 'prețurile încasărilor' : 'tarifele hranei'}`, { normal: s.tarif_normal / 100, prelungit: s.tarif_prelungit / 100, saptamanal: s.tarif_saptamanal / 100, report: s.report, ...(req.gradinita.privat || AS ? { taxa_normal: s.taxa_normal / 100, taxa_prelungit: s.taxa_prelungit / 100, taxa_saptamanal: s.taxa_saptamanal / 100 } : {}), ...(AS ? { reducere_frati: s.reducere_frati } : {}) });
  res.json({ setari: s });
});
router.post('/:orgId/hrana/zile-libere', (req, res) => {
  veziHrana(req.gradinita);
  res.json({ zile: H.salveazaZiLibera(req.gradinita.id, req.body || {}) });
});
router.put('/:orgId/hrana/copii/:cid', (req, res) => {
  editHrana(req.gradinita);
  H.scutire(req.gradinita, Number(req.params.cid), req.body || {});
  res.json({ ok: true });
});
router.put('/:orgId/hrana/luna/:luna/corectie/:cid', (req, res) => {
  editHrana(req.gradinita);
  H.corecteaza(req.gradinita, req.params.luna, Number(req.params.cid), req.body || {});
  res.json({ ok: true });
});
router.post('/:orgId/hrana/luna/:luna/inchide', (req, res) => {
  editHrana(req.gradinita);
  const r = H.inchide(req.user, req.gradinita, req.params.luna, (req.body || {}).nota);
  log(req.user.id, req.gradinita.id, `${CE}: luna ${AS ? 'încasărilor' : 'hranei'} închisă`, { luna: req.params.luna, copii: r.totaluri.copii });
  res.json(r);
});
router.post('/:orgId/hrana/luna/:luna/redeschide', (req, res) => {
  editHrana(req.gradinita);
  const r = H.redeschide(req.gradinita, req.params.luna);
  log(req.user.id, req.gradinita.id, `${CE}: luna ${AS ? 'încasărilor' : 'hranei'} redeschisă`, { luna: req.params.luna });
  res.json(r);
});
router.put('/:orgId/hrana/luna/:luna/platit/:cid', (req, res) => { // bifa de dinainte (da = plată fără detalii cu restul; nu = se șterg plățile)
  editHrana(req.gradinita);
  H.marcheazaPlata(req.gradinita, req.params.luna, Number(req.params.cid), !!(req.body || {}).platit);
  log(req.user.id, req.gradinita.id, `${CE}: plata trecută ${(req.body || {}).platit ? 'ca primită' : 'ca neprimită'}`, { luna: req.params.luna, copil: Number(req.params.cid) });
  res.json({ ok: true });
});
// 💵 plățile primite într-o lună închisă: una sau mai multe pe copil (suma, ziua, numerar / card / transfer, nr. documentului)
router.post('/:orgId/hrana/luna/:luna/plati/:cid', (req, res) => {
  editHrana(req.gradinita);
  const r = H.adaugaPlata(req.user, req.gradinita, req.params.luna, Number(req.params.cid), req.body || {});
  log(req.user.id, req.gradinita.id, `${CE}: plată trecută`, { luna: req.params.luna, copil: Number(req.params.cid), suma: r.suma / 100, zi: r.zi, metoda: r.metoda });
  res.status(201).json(r);
});
router.delete('/:orgId/hrana/plati/:id', (req, res) => {
  editHrana(req.gradinita);
  const r = H.stergePlata(req.gradinita, Number(req.params.id));
  log(req.user.id, req.gradinita.id, `${CE}: plată ștearsă`, { luna: r.luna, copil: r.copil_id, suma: r.sters.suma / 100, zi: r.sters.zi, metoda: r.sters.metoda, document: r.sters.document });
  res.json(r);
});
// 🧾 chitanța tipărită (grădinița privată și after-school): setările (seria, datele centrului), emiterea și retipărirea
router.put('/:orgId/hrana/chitante/setari', (req, res) => {
  editHrana(req.gradinita);
  const s = H.salveazaChitantaSetari(req.gradinita, req.body || {});
  log(req.user.id, req.gradinita.id, `${CE}: setările chitanțelor`, { serie: s.serie, start: s.start });
  res.json({ chitante: s });
});
router.get('/:orgId/hrana/plati/:id/chitanta', (req, res) => {
  veziHrana(req.gradinita);
  res.json(H.chitantaPlatii(req.gradinita, Number(req.params.id)));
});
router.post('/:orgId/hrana/plati/:id/chitanta', (req, res) => {
  editHrana(req.gradinita);
  const c = H.emiteChitanta(req.user, req.gradinita, Number(req.params.id));
  if (!c.deja) log(req.user.id, req.gradinita.id, `${CE}: chitanță emisă`, { serie: c.serie, nr: c.nr, suma: c.suma / 100, plata: Number(req.params.id) });
  res.status(c.deja ? 200 : 201).json(c);
});
// 🧾 exportul pentru facturare: un rând pe fiecare poziție (abonament, masă, report, opționale, reduceri), pentru SmartBill / Oblio
router.get('/:orgId/hrana/luna/:luna/facturare.csv', (req, res) => {
  veziHrana(req.gradinita);
  const f = H.facturare(req.gradinita, req.params.luna);
  log(req.user.id, req.gradinita.id, `${CE}: exportul pentru facturare`, { luna: req.params.luna });
  res.set('Content-Type', 'text/csv; charset=utf-8').set('Content-Disposition', `attachment; filename="${f.nume}"`).send(f.text);
});
// 📚 opționalele (after-school și grădinița privată): numele, descrierea, prețul pe lună, orarul, cine îl ține, pentru cine;
// copiii se înscriu din rândul lor, la plata lunii (✏️). La grădinița de stat nu există.
const cuOptionale = (g) => { if (!H.eOpt(g)) throw new HttpError(404, 'Opționalele sunt la grădinițele private și la after-school.'); };
const jurnalClub = (req, ce, b = {}) => log(req.user.id, req.gradinita.id, `${CE}: opțional ${ce}`, { nume: b.nume, pret: b.pret });
router.get('/:orgId/cluburi', (req, res) => { cuOptionale(req.gradinita); veziHrana(req.gradinita); res.json({ cluburi: H.cluburi(req.gradinita.id) }); });
router.get('/:orgId/cluburi/:id/copii', (req, res) => { cuOptionale(req.gradinita); veziHrana(req.gradinita); res.json(H.copiiClub(req.gradinita, Number(req.params.id))); });
router.post('/:orgId/cluburi', (req, res) => { cuOptionale(req.gradinita); editHrana(req.gradinita); const c = H.salveazaClub(req.gradinita, null, req.body || {}); jurnalClub(req, 'adăugat', req.body); res.status(201).json({ cluburi: c }); });
router.put('/:orgId/cluburi/:id', (req, res) => { cuOptionale(req.gradinita); editHrana(req.gradinita); const c = H.salveazaClub(req.gradinita, Number(req.params.id), req.body || {}); jurnalClub(req, 'schimbat', req.body); res.json({ cluburi: c }); });
router.delete('/:orgId/cluburi/:id', (req, res) => { cuOptionale(req.gradinita); editHrana(req.gradinita); const c = H.stergeClub(req.gradinita, Number(req.params.id)); log(req.user.id, req.gradinita.id, `${CE}: opțional scos`, { id: Number(req.params.id) }); res.json({ cluburi: c }); });

// ---------------------------------------------------------------- 📝 înscrierile (directorul / administratorul și secretariatul / recepția)
// Setările (pornit, descrierea, locurile) și ordinea listei de așteptare: doar directorul (administratorul).
const cuInscrieri = (req) => { I.cuInscrieri(req.gradinita); doarAdmin(req.gradinita); return req.gradinita; };
const linkInscriere = (req, cod) => `${req.protocol}://${req.get('host')}${BAZA}/inscriere/${cod}`;
router.get('/:orgId/inscrieri', (req, res) => {
  const g = cuInscrieri(req);
  const r = I.lista(g);
  res.json({ ...r, link: linkInscriere(req, r.setari.cod), poate: { setari: G.eConducere(g), ordine: G.eConducere(g) } });
});
router.put('/:orgId/inscrieri/setari', (req, res) => {
  const g = cuInscrieri(req);
  doarConducere(g);
  const s = I.salveazaSetari(req.user, g, req.body || {});
  log(req.user.id, g.id, `${CE}: setările înscrierilor`, { pornit: s.pornit });
  res.json({ setari: s, link: linkInscriere(req, s.cod) });
});
router.post('/:orgId/inscrieri/link-nou', (req, res) => {
  const g = cuInscrieri(req);
  doarConducere(g);
  const s = I.linkNou(g);
  log(req.user.id, g.id, `${CE}: link nou pentru înscrieri`, {});
  res.json({ setari: s, link: linkInscriere(req, s.cod) });
});
/** 🖨️ Afișul de tipărit: numele centrului, linkul și codul QR (SVG făcut aici, fără servicii din afară). */
router.get('/:orgId/inscrieri/afis', async (req, res) => {
  const g = cuInscrieri(req);
  const s = I.setari(g.id);
  const link = linkInscriere(req, s.cod);
  res.json({ centru: g.name, link, pornit: s.pornit, descriere: s.descriere, contact: s.contact, qr: await QRCode.toString(link, { type: 'svg', margin: 1, errorCorrectionLevel: 'M' }) });
});
router.put('/:orgId/inscrieri/:id', (req, res) => { const g = cuInscrieri(req); I.schimba(req.user, g, req.params.id, req.body || {}); res.json({ ok: true }); });
router.post('/:orgId/inscrieri/:id/accepta', (req, res) => { const g = cuInscrieri(req); res.json(I.accepta(req.user, g, req.params.id, req.body || {})); });
router.post('/:orgId/inscrieri/:id/muta', (req, res) => { const g = cuInscrieri(req); doarConducere(g); I.muta(req.user, g, req.params.id, req.body || {}); res.json({ ok: true }); });
router.delete('/:orgId/inscrieri/:id', (req, res) => { const g = cuInscrieri(req); I.sterge(req.user, g, req.params.id); res.json({ ok: true }); });

// ---------------------------------------------------------------- 🔁 reînscrierile pentru anul următor (directorul și secretariatul)
const cuReinscrieri = (req) => { doarAdmin(req.gradinita); return req.gradinita; };
router.get('/:orgId/reinscrieri', (req, res) => res.json(R.situatie(cuReinscrieri(req))));
router.post('/:orgId/reinscrieri', (req, res) => res.status(201).json(R.porneste(req.user, cuReinscrieri(req), req.body || {})));
router.put('/:orgId/reinscrieri', (req, res) => res.json(R.schimba(req.user, cuReinscrieri(req), req.body || {})));
router.post('/:orgId/reinscrieri/aminteste', (req, res) => res.json(R.aminteste(req.user, cuReinscrieri(req))));
router.put('/:orgId/reinscrieri/copii/:cid', (req, res) => { R.noteazaDeCentru(req.user, cuReinscrieri(req), req.params.cid, req.body || {}); res.json({ ok: true }); });
router.get('/:orgId/reinscrieri/tabel.csv', (req, res) => {
  const f = R.csv(cuReinscrieri(req));
  res.set('Content-Type', 'text/csv; charset=utf-8').set('Content-Disposition', `attachment; filename="${f.nume}"`).send(f.text);
});

// 🎒 mesajele de eroare ale after-school-ului, cu cuvintele lui (animator, administrator, recepție)
if (AS) router.use((err, _req, _res, next) => { if (err && typeof err.message === 'string') err.message = G.textAS(err.message); next(err); });

return router;
}

module.exports = faRuter('gradinita');
module.exports.faRuter = faRuter;
