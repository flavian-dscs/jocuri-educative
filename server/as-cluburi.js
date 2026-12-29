'use strict';
// 🎓 Cluburile after-school-ului (A2): un kit de club (server/date/kituri-club.js) pornit pentru o grupă sau pentru câțiva
// copii aleși (de exemplu, cei de la un opțional). Grupa urmează ședințele pe rând: animatorul deschide fișa săptămânii,
// bifează „✓ Am făcut ședința” și trimite familiilor mesajul săptămânii (prin anunțurile grupei sau, pentru copiii aleși,
// prin notificările lor obișnuite: nimic nou de abonat). La final, aceeași diplomă de participare pentru toți copiii.
// Fără clasament: nu se păstrează rezultate, scoruri sau cine a câștigat; doar ce ședință s-a făcut și când.
// Cine: administratorul (toate cluburile) și animatorii (cluburile grupelor lor și cele pe care le țin ei). Recepția și
// contabilitatea nu au acces. Familia vede pe pagina copilului un rând: „♟️ Clubul de șah · săptămâna 3 din 8” și ultimul mesaj.
const { db, all, one, run, log } = require('./db');
const { HttpError } = require('./auth');
const G = require('./gradinita');
require('./gradinita-hrana'); // tabela opționalelor (as_cluburi)
const { KITURI, KIT, PARTI } = require('./date/kituri-club');

db.exec(`
CREATE TABLE IF NOT EXISTS as_kit_club (
  id          INTEGER PRIMARY KEY,
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  kit         TEXT NOT NULL,
  grupa_id    INTEGER REFERENCES gr_grupe(id) ON DELETE CASCADE,
  optional_id INTEGER REFERENCES as_cluburi(id) ON DELETE SET NULL,
  animator_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  inceput     TEXT NOT NULL,
  sedinte     INTEGER,
  activ       INTEGER NOT NULL DEFAULT 1,
  created_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_as_kit_club ON as_kit_club(org_id, activ);
CREATE TABLE IF NOT EXISTS as_kit_copil (
  club_id  INTEGER NOT NULL REFERENCES as_kit_club(id) ON DELETE CASCADE,
  copil_id INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  PRIMARY KEY (club_id, copil_id)
);
CREATE INDEX IF NOT EXISTS idx_as_kit_copil ON as_kit_copil(copil_id);
CREATE TABLE IF NOT EXISTS as_kit_sedinta (
  club_id   INTEGER NOT NULL REFERENCES as_kit_club(id) ON DELETE CASCADE,
  nr        INTEGER NOT NULL,
  facuta_la TEXT,
  facuta_de INTEGER REFERENCES users(id) ON DELETE SET NULL,
  mesaj     TEXT,
  mesaj_la  TEXT,
  mesaj_de  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  anunt_id  INTEGER,
  PRIMARY KEY (club_id, nr)
);
`);

// Câte ședințe are clubul, pus la pornire. Kiturile 🔬 🎭 🏗️ 🎲 au avut întâi 6 ședințe; din 29.12.2026 au 8 („Tot de 8”).
// Un club pornit cu 6 rămâne cu 6 (nimic nu se schimbă sub animator: nici săptămâna de pe pagina familiei, nici diplomele unui
// club încheiat): are primele 5 ședințe și încheierea kitului (spectacolul, expoziția, ziua jocurilor). Cluburile noi au 8.
if (!db.prepare('PRAGMA table_info(as_kit_club)').all().some((c) => c.name === 'sedinte')) db.exec('ALTER TABLE as_kit_club ADD COLUMN sedinte INTEGER');
const KITURI_DE_6 = ['exploratori', 'teatru', 'ingineri', 'bunici'];
/** Cluburile de dinainte de coloană: kiturile care aveau 6 ședințe rămân la 6, celelalte (șahul) iau numărul kitului. */
function migreazaSedinte() {
  run(`UPDATE as_kit_club SET sedinte = 6 WHERE sedinte IS NULL AND kit IN (${KITURI_DE_6.map(() => '?').join(',')})`, ...KITURI_DE_6);
  for (const k of KITURI) run('UPDATE as_kit_club SET sedinte = ? WHERE sedinte IS NULL AND kit = ?', k.sedinte.length, k.id);
}
migreazaSedinte();

/** Ședințele clubului: toate ale kitului sau, la un club pornit cu mai puține, primele și încheierea (renumerotate 1…n). */
function sedinteClub(c) {
  const toate = KIT[c.kit].sedinte;
  const n = Number(c.sedinte) || toate.length;
  if (n >= toate.length) return toate;
  return [...toate.slice(0, n - 1), toate.at(-1)].map((s, i) => ({ ...s, nr: i + 1 }));
}

const MAX_CLUBURI = 20; // pornite deodată, într-un after-school
const MAX_COPII = 40;
const ROLURI = ['director', 'profesor'];
const NF = () => require('./notificari-familii');

function poate(g) {
  if (g.tip !== 'after_school') throw new HttpError(404, 'Cluburile sunt doar la after-school.');
  if (!ROLURI.includes(g.role)) throw new HttpError(403, 'Cluburile le folosesc administratorul și animatorii.');
}
const eAdm = (g) => g.role === 'director';
const rezumatKit = (k) => ({ id: k.id, emoji: k.emoji, nume: k.nume, scurt: k.scurt, pentru: k.pentru, durata: k.durata, sedinte: k.sedinte.length, complet: !!k.complet });
const numeCopil = (c) => `${c.prenume} ${c.nume || ''}`.trim();
/** Kitul pentru pagină: la fiecare ședință, activitățile din „💡 Idei după teme” la care trimite (titlul, materialele, pașii). */
function kitOut(kit, sedinte = kit.sedinte) {
  const IDEI = new Map(require('./idei-after-school').ACTIVITATI.map((a) => [a.id, a]));
  return { ...kit, sedinte: sedinte.map((s) => ({ ...s, idei: s.idei.filter((id) => IDEI.has(id)).map((id) => { const a = IDEI.get(id); return { id, titlu: a.titlu, minute: a.minute, materiale: a.materiale, pasi: a.pasi, grupa_mixta: a.grupa_mixta, mai_usor: a.mai_usor, mai_greu: a.mai_greu }; }) })) };
}

/** Cluburile pornite pe care le vede utilizatorul (administratorul: toate; animatorul: ale grupelor lui și ale lui). */
function vazute(user, g) {
  const toate = all('SELECT * FROM as_kit_club WHERE org_id = ? AND activ = 1 ORDER BY id DESC', g.id);
  if (eAdm(g)) return toate;
  const grupe = new Set(G.grupeleVazute(user, g).map((x) => x.id));
  return toate.filter((c) => (c.grupa_id && grupe.has(c.grupa_id)) || c.animator_id === user.id || c.created_by === user.id);
}
function clubul(user, g, id) {
  poate(g);
  const c = one('SELECT * FROM as_kit_club WHERE id = ? AND org_id = ? AND activ = 1', Number(id), g.id);
  if (!c || !KIT[c.kit]) throw new HttpError(404, 'Clubul nu există.');
  if (!vazute(user, g).some((x) => x.id === c.id)) throw new HttpError(403, 'Acest club nu este al dumneavoastră.');
  return c;
}

/** Copiii clubului: ai grupei (cei de acum) sau cei aleși la pornire (doar cei încă activi). */
function copiiClub(c) {
  return c.grupa_id
    ? all('SELECT id, prenume, nume, clasa, grupa_id FROM gr_copii WHERE grupa_id = ? AND activ = 1 ORDER BY prenume, nume', c.grupa_id)
    : all('SELECT x.id, x.prenume, x.nume, x.clasa, x.grupa_id FROM as_kit_copil k JOIN gr_copii x ON x.id = k.copil_id WHERE k.club_id = ? AND x.activ = 1 ORDER BY x.prenume, x.nume', c.id);
}

/** Unde a ajuns clubul: săptămâna de acum (prima ședință nefăcută), câte s-au făcut, dacă s-a încheiat, ultimul mesaj. */
function progres(c) {
  const lista = sedinteClub(c);
  const total = lista.length;
  const sed = new Map(all('SELECT * FROM as_kit_sedinta WHERE club_id = ? AND nr <= ?', c.id, total).map((s) => [s.nr, s]));
  const facute = lista.filter((s) => sed.get(s.nr)?.facuta_la).length;
  const gata = !!sed.get(total)?.facuta_la;
  const urm = lista.find((s) => !sed.get(s.nr)?.facuta_la);
  const trimise = [...sed.values()].filter((s) => s.mesaj_la).sort((a, b) => b.nr - a.nr);
  return { total, facute, gata, saptamana: gata || !urm ? total : urm.nr, sed, ultim_mesaj: trimise[0] ? { nr: trimise[0].nr, text: trimise[0].mesaj, la: trimise[0].mesaj_la } : null };
}

function clubOut(c) {
  const kit = KIT[c.kit];
  const p = progres(c);
  const gr = c.grupa_id ? one('SELECT id, nume FROM gr_grupe WHERE id = ?', c.grupa_id) : null;
  const opt = c.optional_id ? one('SELECT id, nume FROM as_cluburi WHERE id = ? AND activ = 1', c.optional_id) : null;
  const an = c.animator_id ? one('SELECT name FROM users WHERE id = ?', c.animator_id) : null;
  return {
    id: c.id, kit: rezumatKit(kit), grupa: gr, optional: opt, animator: an?.name || '', inceput: c.inceput,
    copii: copiiClub(c).length, pentru: gr ? gr.nume : 'copii aleși',
    total: p.total, facute: p.facute, saptamana: p.saptamana, gata: p.gata, ultim_mesaj: p.ultim_mesaj,
  };
}

/** Pagina „🎓 Cluburi”: kiturile, cluburile pornite și ce trebuie pentru a porni unul (grupele, opționalele, copiii). */
function lista(user, g) {
  poate(g);
  const grupe = G.grupeleVazute(user, g);
  const copii = grupe.length
    ? all(`SELECT id, prenume, nume, clasa, grupa_id FROM gr_copii WHERE grupa_id IN (${grupe.map(() => '?').join(',')}) AND activ = 1 ORDER BY prenume, nume`, ...grupe.map((x) => x.id))
    : [];
  const numeGr = new Map(grupe.map((x) => [x.id, x.nume]));
  return {
    kituri: KITURI.map(rezumatKit),
    cluburi: vazute(user, g).map(clubOut),
    grupe: grupe.map((x) => ({ id: x.id, nume: x.nume })),
    optionale: all('SELECT id, nume FROM as_cluburi WHERE org_id = ? AND activ = 1 ORDER BY nume', g.id),
    copii: copii.map((c) => ({ id: c.id, nume: numeCopil(c), grupa: numeGr.get(c.grupa_id) || '', clasa_text: c.clasa != null ? G.CLASE[c.clasa] || '' : '' })),
    animatori: eAdm(g) ? all("SELECT u.id, u.name FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.active = 1 AND m.role = 'profesor' ORDER BY u.name", g.id) : [],
    poate: { din_optional: eAdm(g), alege_animator: eAdm(g) },
    max: MAX_CLUBURI,
  };
}

/** Fișele unui kit (de văzut înainte de pornire). */
function fise(g, kitId) {
  poate(g);
  const kit = KIT[kitId];
  if (!kit) throw new HttpError(404, 'Kitul nu există.');
  return { kit: kitOut(kit), parti: PARTI };
}

/** ▶ Pornește un club: { kit, grupa_id } sau { kit, copii: [id] } sau { kit, din_optional: id }; opțional: optional_id, inceput, animator_id. */
function porneste(user, g, b = {}) {
  poate(g);
  const kit = KIT[b.kit];
  if (!kit) throw new HttpError(400, 'Alegeți kitul clubului.');
  if (one('SELECT COUNT(*) AS n FROM as_kit_club WHERE org_id = ? AND activ = 1', g.id).n >= MAX_CLUBURI) throw new HttpError(400, `Pot fi cel mult ${MAX_CLUBURI} cluburi pornite deodată. Opriți un club încheiat.`);
  const opt = (id) => {
    const o = one('SELECT id FROM as_cluburi WHERE id = ? AND org_id = ? AND activ = 1', Number(id), g.id);
    if (!o) throw new HttpError(400, 'Opționalul nu există.');
    return o.id;
  };
  let optionalId = b.optional_id ? opt(b.optional_id) : null;
  let grupaId = null;
  let copii = [];
  if (b.grupa_id) grupaId = G.grupa(user, g, b.grupa_id).id;
  else if (b.din_optional) {
    if (!eAdm(g)) throw new HttpError(403, 'Clubul pentru copiii unui opțional îl pornește administratorul.');
    optionalId = opt(b.din_optional);
    copii = all('SELECT k.copil_id AS id FROM as_club_copil k JOIN gr_copii x ON x.id = k.copil_id WHERE k.club_id = ? AND x.activ = 1 AND x.org_id = ?', optionalId, g.id).map((x) => x.id);
    if (!copii.length) throw new HttpError(400, 'Opționalul nu are încă niciun copil înscris.');
  } else if (Array.isArray(b.copii) && b.copii.length) {
    const ids = [...new Set(b.copii.map(Number).filter(Number.isInteger))];
    const grupe = new Set(G.grupeleVazute(user, g).map((x) => x.id));
    for (const id of ids) {
      const c = one('SELECT id, grupa_id FROM gr_copii WHERE id = ? AND org_id = ? AND activ = 1', id, g.id);
      if (!c) throw new HttpError(400, 'Un copil ales nu mai este la after-school.');
      if (!grupe.has(c.grupa_id)) throw new HttpError(403, 'Puteți alege doar copii din grupele dumneavoastră.');
    }
    copii = ids;
  } else throw new HttpError(400, 'Alegeți grupa sau copiii clubului.');
  if (copii.length > MAX_COPII) throw new HttpError(400, `Un club are cel mult ${MAX_COPII} de copii.`);
  let animatorId = user.id;
  if (b.animator_id && Number(b.animator_id) !== user.id) {
    if (!eAdm(g)) throw new HttpError(403, 'Animatorul clubului îl alege administratorul.');
    const m = one("SELECT user_id FROM org_members WHERE org_id = ? AND user_id = ? AND active = 1 AND role = 'profesor'", g.id, Number(b.animator_id));
    if (!m) throw new HttpError(400, 'Animatorul ales nu este în after-school.');
    animatorId = m.user_id;
  }
  const inceput = G.eData(b.inceput) ? b.inceput : G.azi();
  const id = Number(run('INSERT INTO as_kit_club (org_id, kit, grupa_id, optional_id, animator_id, inceput, sedinte, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', g.id, kit.id, grupaId, optionalId, animatorId, inceput, kit.sedinte.length, user.id).lastInsertRowid);
  for (const c of copii) run('INSERT OR IGNORE INTO as_kit_copil (club_id, copil_id) VALUES (?, ?)', id, c);
  log(user.id, g.id, 'after-school: club pornit', { club: id, kit: kit.id, grupa: grupaId, copii: copii.length });
  return id;
}

/** Clubul, cu fișele kitului, starea fiecărei ședințe și copiii (doar numele, pentru diplome). */
function detalii(user, g, id) {
  const c = clubul(user, g, id);
  const kit = KIT[c.kit];
  const lista = sedinteClub(c);
  const p = progres(c);
  const nume = (uid) => (uid ? one('SELECT name FROM users WHERE id = ?', uid)?.name || '' : '');
  return {
    club: { ...clubOut(c), din_kit: kit.sedinte.length }, kit: kitOut(kit, lista), parti: PARTI,
    sedinte: lista.map((s) => {
      const x = p.sed.get(s.nr) || {};
      return { nr: s.nr, facuta_la: x.facuta_la || null, facuta_de: nume(x.facuta_de), mesaj_la: x.mesaj_la || null, mesaj: x.mesaj || null };
    }),
    copii: copiiClub(c).map((x) => ({ id: x.id, nume: numeCopil(x), clasa_text: x.clasa != null ? G.CLASE[x.clasa] || '' : '' })),
    poate: { opreste: eAdm(g) || c.animator_id === user.id || c.created_by === user.id },
  };
}

const sedinta = (c, nr) => {
  const s = sedinteClub(c).find((x) => x.nr === Number(nr));
  if (!s) throw new HttpError(404, 'Ședința nu există.');
  return s;
};

/** ✓ Am făcut ședința (sau ↩︎ înapoi): doar ziua și cine a bifat. */
function bifeaza(user, g, id, nr, b = {}) {
  const c = clubul(user, g, id);
  const s = sedinta(c, nr);
  run('INSERT OR IGNORE INTO as_kit_sedinta (club_id, nr) VALUES (?, ?)', c.id, s.nr);
  if (b.facuta === false) run('UPDATE as_kit_sedinta SET facuta_la = NULL, facuta_de = NULL WHERE club_id = ? AND nr = ?', c.id, s.nr);
  else run('UPDATE as_kit_sedinta SET facuta_la = ?, facuta_de = ? WHERE club_id = ? AND nr = ?', G.eData(b.zi) && b.zi <= G.azi() ? b.zi : G.azi(), user.id, c.id, s.nr);
  log(user.id, g.id, `after-school: ședință de club ${b.facuta === false ? 'debifată' : 'făcută'}`, { club: c.id, nr: s.nr });
  return detalii(user, g, c.id);
}

/** ✉️ Mesajul săptămânii către familii: o singură dată pe ședință. Grupa: anunțul grupei; copiii aleși: notificarea fiecăruia. */
function trimiteMesaj(user, g, id, nr, b = {}) {
  const c = clubul(user, g, id);
  const s = sedinta(c, nr);
  const kit = KIT[c.kit];
  if (one('SELECT 1 AS x FROM as_kit_sedinta WHERE club_id = ? AND nr = ? AND mesaj_la IS NOT NULL', c.id, s.nr)) throw new HttpError(409, 'Mesajul acestei săptămâni a fost trimis deja familiilor.');
  const text = String(b.text ?? s.familie).replace(/\s+/g, ' ').trim().slice(0, 600);
  if (text.length < 10) throw new HttpError(400, 'Scrieți mesajul pentru familii.');
  const titlu = `${kit.emoji} ${kit.nume} · săptămâna ${s.nr} din ${sedinteClub(c).length}`;
  let anuntId = null;
  const copii = copiiClub(c);
  if (!copii.length) throw new HttpError(400, 'Clubul nu are niciun copil.');
  if (c.grupa_id) anuntId = G.anuntNou(user, g, c.grupa_id, { titlu, text });
  else for (const x of copii) NF().adauga(NF().pentruCopil(x.id), 'anunt', { cheie: `club:${c.id}:${s.nr}:${x.id}`, titlu: `📣 ${titlu}`, text, ancora: 'club' });
  run('INSERT OR IGNORE INTO as_kit_sedinta (club_id, nr) VALUES (?, ?)', c.id, s.nr);
  run("UPDATE as_kit_sedinta SET mesaj = ?, mesaj_la = datetime('now'), mesaj_de = ?, anunt_id = ? WHERE club_id = ? AND nr = ?", text, user.id, anuntId, c.id, s.nr);
  log(user.id, g.id, 'after-school: mesajul clubului trimis familiilor', { club: c.id, nr: s.nr, copii: copii.length });
  return detalii(user, g, c.id);
}

/** 🎓 Diplomele de participare: aceeași diplomă pentru toți copiii clubului, după ultima ședință. */
function diploma(user, g, id) {
  const c = clubul(user, g, id);
  const kit = KIT[c.kit];
  const lista = sedinteClub(c);
  if (!progres(c).gata) throw new HttpError(400, `Diplomele se tipăresc după ultima ședință („${lista.at(-1).titlu}”).`);
  const an = c.animator_id ? one('SELECT name FROM users WHERE id = ?', c.animator_id) : null;
  const ult = one('SELECT facuta_la FROM as_kit_sedinta WHERE club_id = ? AND nr = ?', c.id, lista.length);
  log(user.id, g.id, 'after-school: diplomele clubului', { club: c.id });
  return {
    centru: g.name, kit: { emoji: kit.emoji, nume: kit.nume, saptamani: lista.length, text: kit.diploma },
    animator: an?.name || '', zi: ult?.facuta_la || G.azi(),
    copii: copiiClub(c).map((x) => numeCopil(x)),
  };
}

/** Oprește clubul (de exemplu, după diplome): nu se mai vede în listă și nici pe pagina familiei. */
function opreste(user, g, id) {
  const c = clubul(user, g, id);
  if (!(eAdm(g) || c.animator_id === user.id || c.created_by === user.id)) throw new HttpError(403, 'Clubul îl oprește animatorul lui sau administratorul.');
  run('UPDATE as_kit_club SET activ = 0 WHERE id = ?', c.id);
  log(user.id, g.id, 'after-school: club oprit', { club: c.id });
  return { ok: true };
}

/** Pagina familiei: cluburile copilului, cu săptămâna și ultimul mesaj trimis (nimic despre alți copii). */
function pentruParinte(copil) {
  const cl = all(`SELECT * FROM as_kit_club WHERE org_id = ? AND activ = 1 AND (grupa_id = ? OR id IN (SELECT club_id FROM as_kit_copil WHERE copil_id = ?)) ORDER BY id`, copil.org_id, copil.grupa_id || 0, copil.id);
  return cl.filter((c) => KIT[c.kit]).map((c) => {
    const kit = KIT[c.kit];
    const p = progres(c);
    return { emoji: kit.emoji, nume: kit.nume, saptamana: p.saptamana, total: p.total, gata: p.gata, titlu: sedinteClub(c)[p.saptamana - 1].titlu, mesaj: p.ultim_mesaj };
  });
}

/** 🧪 After-school-ul demo: ♟️ Clubul de șah la o grupă, ajuns la săptămâna 3 (ședințele 1 și 2 făcute, cu mesajele trimise). */
function demo(org, grupa, animator, optionalId = null) {
  run('DELETE FROM as_kit_club WHERE org_id = ?', org.id);
  const g = { id: org.id, name: org.name, tip: 'after_school', role: 'director' };
  const inceput = G.ziPlus(G.azi(), -14);
  const id = Number(run('INSERT INTO as_kit_club (org_id, kit, grupa_id, optional_id, animator_id, inceput, sedinte, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', org.id, 'sah', grupa.id, optionalId, animator.id, inceput, KIT.sah.sedinte.length, animator.id).lastInsertRowid);
  for (const nr of [1, 2]) {
    const s = KIT.sah.sedinte[nr - 1];
    const zi = G.ziPlus(inceput, (nr - 1) * 7);
    const anunt = G.anuntNou(animator, g, grupa.id, { titlu: `${KIT.sah.emoji} ${KIT.sah.nume} · săptămâna ${nr} din 8`, text: s.familie });
    run(`INSERT INTO as_kit_sedinta (club_id, nr, facuta_la, facuta_de, mesaj, mesaj_la, mesaj_de, anunt_id) VALUES (?, ?, ?, ?, ?, datetime(?, '+15 hours'), ?, ?)`, id, nr, zi, animator.id, s.familie, zi, animator.id, anunt);
    run("UPDATE gr_anunturi SET created_at = datetime(?, '+15 hours') WHERE id = ?", zi, anunt);
  }
  return id;
}

module.exports = { KITURI, KIT, lista, fise, porneste, detalii, bifeaza, trimiteMesaj, diploma, opreste, pentruParinte, demo, progres, sedinteClub, migreazaSedinte, MAX_CLUBURI };
