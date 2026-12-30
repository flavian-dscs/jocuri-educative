'use strict';
// ✍️ Acordurile părinților (grădinița și after-school-ul, pe pagina familiei /p/<cod>).
//
// Centrul își face lista de acorduri: pornește de la modelele propuse de noi (fotografiile în albumul grupei, fotografiile
// pe pagina publică, ieșirile, informarea despre rapoarte, crema de soare; la after-school și drumul de la școală) sau scrie
// unul al lui. Textele propuse sunt un MODEL, de verificat cu un jurist înainte de folosire (SARCINI.md).
//
// Părintele vede fiecare acord cu tot textul și răspunde „Da” sau „Nu”, cu numele lui scris ca semnătură (fără CNP sau
// serie de buletin); păstrăm data și ora. Își poate schimba răspunsul oricând: fiecare răspuns e un rând nou (istoricul
// rămâne). Când centrul schimbă textul unui acord, acordul primește o versiune nouă: răspunsurile date înainte rămân în
// istoric „pentru textul vechi” și părintele e întrebat din nou.
//
// Nimic nu se presupune: un acord fără răspuns (sau cu răspunsul pentru textul vechi) înseamnă „Nu” (areAcord).
// Cine vede: directorul și secretariatul toate grupele, educatoarea grupele ei; contabilitatea nimic. Lista o face directorul.
const { db, all, one, run } = require('./db');
const { HttpError } = require('./auth');
const G = require('./gradinita');

db.exec(`
CREATE TABLE IF NOT EXISTS gr_acorduri (
  id          INTEGER PRIMARY KEY,
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  cheie       TEXT,
  titlu       TEXT NOT NULL,
  text        TEXT NOT NULL,
  versiune    INTEGER NOT NULL DEFAULT 1,
  activ       INTEGER NOT NULL DEFAULT 1,
  created_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  schimbat_la TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_gr_acorduri ON gr_acorduri(org_id, activ);
CREATE TABLE IF NOT EXISTS gr_acord_versiuni (
  acord_id INTEGER NOT NULL REFERENCES gr_acorduri(id) ON DELETE CASCADE,
  versiune INTEGER NOT NULL,
  titlu    TEXT NOT NULL,
  text     TEXT NOT NULL,
  de       INTEGER REFERENCES users(id) ON DELETE SET NULL,
  la       TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (acord_id, versiune)
);
CREATE TABLE IF NOT EXISTS gr_acord_raspunsuri (
  id        INTEGER PRIMARY KEY,
  acord_id  INTEGER NOT NULL REFERENCES gr_acorduri(id) ON DELETE CASCADE,
  copil_id  INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  versiune  INTEGER NOT NULL,
  da        INTEGER NOT NULL CHECK (da IN (0, 1)),
  semnatura TEXT NOT NULL,
  la        TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_gr_acord_raspunsuri ON gr_acord_raspunsuri(copil_id, acord_id, id);
CREATE INDEX IF NOT EXISTS idx_gr_acord_raspunsuri_acord ON gr_acord_raspunsuri(acord_id, id);
`);

const MAX_ACORDURI = 20;
/** Modelele propuse (de verificat cu un jurist). `as`: textul pentru after-school, unde e altfel; `doar`: doar acolo. */
const MODELE = [
  {
    cheie: 'foto_grup', titlu: 'Fotografii în albumul grupei',
    text: 'Sunt de acord ca personalul grădiniței să facă fotografii în care apare copilul meu, la activitățile din grădiniță, și să le arate doar familiilor copiilor din grupă, în albumul grupei din aplicație. Fotografiile nu se dau mai departe și nu se publică în altă parte. Pot retrage acordul oricând, de pe această pagină.',
  },
  {
    cheie: 'foto_public', titlu: 'Fotografii pe pagina publică a grădiniței',
    text: 'Sunt de acord ca fotografii în care apare copilul meu, făcute la activitățile grădiniței, să fie publicate pe pagina publică a grădiniței (site-ul sau pagina de pe rețelele sociale), fără numele copilului. Pot retrage acordul oricând, de pe această pagină; fotografiile publicate până atunci se scot la cerere.',
  },
  {
    cheie: 'iesiri', titlu: 'Ieșirile în afara grădiniței',
    text: 'Sunt de acord ca copilul meu să participe la ieșirile din apropierea grădiniței (plimbări, parcul, biblioteca, vizite la școală), însoțit de educatoare și de personalul grădiniței. Pentru o excursie, grădinița îmi cere un acord separat, cu data și locul.',
    as: 'Sunt de acord ca copilul meu să participe la ieșirile din apropierea after-school-ului (plimbări, parcul, biblioteca), însoțit de animator și de personalul after-school-ului. Pentru o excursie, after-school-ul îmi cere un acord separat, cu data și locul.',
  },
  {
    cheie: 'raport', titlu: 'Informarea despre rapoartele despre copil',
    text: 'Am fost informat(ă) că educatoarea scrie despre ziua copilului în raportul de seară din aplicație și că, la sfârșitul anului, completează raportul despre dezvoltarea copilului, pe care îl primesc. Știu că le pot discuta oricând cu educatoarea.',
    as: 'Am fost informat(ă) că animatorul scrie despre ziua copilului în raportul de seară din aplicație (temele, activitățile, cum s-a simțit). Știu că îl pot discuta oricând cu animatorul.',
  },
  {
    cheie: 'crema', titlu: 'Crema de protecție solară',
    text: 'Sunt de acord ca personalul grădiniței să aplice copilului meu crema de protecție solară dată de familie, înainte de joaca afară în zilele cu soare. Dacă copilul are o alergie la creme, o anunț educatoarei.',
  },
  {
    cheie: 'preluare_scoala', titlu: 'Drumul de la școală la after-school', doar: 'after_school',
    text: 'Sunt de acord ca personalul after-school-ului să preia copilul meu de la școală, la sfârșitul orelor, și să-l însoțească pe drum până la after-school.',
  },
];
/** Modelele centrului, cu cuvintele lui (la after-school: animatorul, administratorul). */
const modelePentru = (tip) => MODELE.filter((m) => !m.doar || m.doar === tip).map((m) => ({
  cheie: m.cheie,
  titlu: tip === 'after_school' ? G.textAS(m.titlu) : m.titlu,
  text: tip === 'after_school' ? (m.as || G.textAS(m.text)) : m.text,
}));

const ultimul = (acordId, copilId) => one('SELECT * FROM gr_acord_raspunsuri WHERE acord_id = ? AND copil_id = ? ORDER BY id DESC LIMIT 1', acordId, copilId);
/** Starea unui acord pentru un copil: „da”, „nu”, „vechi” (răspuns pentru textul de dinainte) sau „nedat”. */
function stare(a, r) {
  if (!r) return 'nedat';
  if (r.versiune !== a.versiune) return 'vechi';
  return r.da ? 'da' : 'nu';
}
const raspunsOut = (r) => (r ? { da: !!r.da, semnatura: r.semnatura, la: r.la, versiune: r.versiune } : null);

/** Are copilul acordul dat? Doar un „Da” pentru textul de acum; altfel (fără răspuns, „Nu”, text vechi) nu. */
function areAcord(copilId, cheie) {
  const c = one('SELECT org_id FROM gr_copii WHERE id = ? AND activ = 1', copilId);
  if (!c) return false;
  const a = one('SELECT * FROM gr_acorduri WHERE org_id = ? AND cheie = ? AND activ = 1', c.org_id, cheie);
  return !!a && stare(a, ultimul(a.id, copilId)) === 'da';
}

// ---------------------------------------------------------------- lista centrului (directorul o face)
function acordOut(a) {
  return { id: a.id, cheie: a.cheie, titlu: a.titlu, text: a.text, versiune: a.versiune, activ: !!a.activ, schimbat_la: a.schimbat_la };
}
/** Lista acordurilor, cu câte familii au răspuns (pe grupele văzute), și modelele încă nefolosite. */
function lista(user, g) {
  const grupe = G.grupeleVazute(user, g);
  const copii = grupe.flatMap((gr) => G.copiiGrupei(gr.id));
  const acorduri = all('SELECT * FROM gr_acorduri WHERE org_id = ? ORDER BY activ DESC, id', g.id).map((a) => {
    const n = { da: 0, nu: 0, vechi: 0, nedat: 0 };
    for (const c of copii) n[stare(a, ultimul(a.id, c.id))]++;
    return { ...acordOut(a), numar: n };
  });
  const folosite = new Set(acorduri.map((a) => a.cheie).filter(Boolean));
  return {
    acorduri, copii: copii.length,
    grupe: grupe.map((gr) => ({ id: gr.id, nume: gr.nume })),
    modele: modelePentru(g.tip).filter((m) => !folosite.has(m.cheie)),
    poate_schimba: G.eConducere(g),
  };
}
function valideaza(b) {
  const titlu = G.nume1(b.titlu, 120);
  const text = G.curat(b.text, 3000);
  if (titlu.length < 3) throw new HttpError(400, 'Scrieți titlul acordului (de exemplu „Fotografii în albumul grupei”).');
  if (text.length < 20) throw new HttpError(400, 'Scrieți tot textul acordului: părintele răspunde „Da” sau „Nu” la el.');
  return { titlu, text };
}
/** Un acord nou (dintr-un model sau scris de centru) sau schimbarea unuia: textul schimbat = o versiune nouă. */
function salveaza(user, g, id, b) {
  if (!id) {
    if (one('SELECT COUNT(*) AS n FROM gr_acorduri WHERE org_id = ? AND activ = 1', g.id).n >= MAX_ACORDURI) throw new HttpError(400, `Lista are cel mult ${MAX_ACORDURI} de acorduri.`);
    const model = b.cheie ? modelePentru(g.tip).find((m) => m.cheie === b.cheie) : null;
    if (b.cheie && !model) throw new HttpError(400, 'Modelul nu există.');
    if (model && one('SELECT 1 AS x FROM gr_acorduri WHERE org_id = ? AND cheie = ?', g.id, model.cheie)) throw new HttpError(409, 'Acordul acesta este deja în listă.');
    const { titlu, text } = valideaza({ titlu: b.titlu ?? model?.titlu, text: b.text ?? model?.text });
    // 🛡️ „+ Adaugă acordul” apăsat de două ori nu face două acorduri la fel (testarea v139)
    if (one('SELECT 1 AS x FROM gr_acorduri WHERE org_id = ? AND activ = 1 AND titlu = ? AND text = ?', g.id, titlu, text)) throw new HttpError(409, 'Acordul acesta este deja în listă.');
    const nou = Number(run('INSERT INTO gr_acorduri (org_id, cheie, titlu, text, created_by) VALUES (?, ?, ?, ?, ?)', g.id, model?.cheie || null, titlu, text, user.id).lastInsertRowid);
    run('INSERT INTO gr_acord_versiuni (acord_id, versiune, titlu, text, de) VALUES (?, 1, ?, ?, ?)', nou, titlu, text, user.id);
    return { acord: acordOut(one('SELECT * FROM gr_acorduri WHERE id = ?', nou)), versiune_noua: false };
  }
  const a = one('SELECT * FROM gr_acorduri WHERE id = ? AND org_id = ?', id, g.id);
  if (!a) throw new HttpError(404, 'Acordul nu există.');
  if ('activ' in b && !('text' in b) && !('titlu' in b)) {
    if (b.activ && !a.activ && one('SELECT COUNT(*) AS n FROM gr_acorduri WHERE org_id = ? AND activ = 1', g.id).n >= MAX_ACORDURI) throw new HttpError(400, `Lista are cel mult ${MAX_ACORDURI} de acorduri.`);
    run('UPDATE gr_acorduri SET activ = ? WHERE id = ?', b.activ ? 1 : 0, a.id);
    return { acord: acordOut(one('SELECT * FROM gr_acorduri WHERE id = ?', a.id)), versiune_noua: false };
  }
  const { titlu, text } = valideaza({ titlu: b.titlu ?? a.titlu, text: b.text ?? a.text });
  const textNou = text !== a.text;
  if (textNou) {
    run("UPDATE gr_acorduri SET titlu = ?, text = ?, versiune = versiune + 1, schimbat_la = datetime('now') WHERE id = ?", titlu, text, a.id);
    run('INSERT INTO gr_acord_versiuni (acord_id, versiune, titlu, text, de) VALUES (?, ?, ?, ?, ?)', a.id, a.versiune + 1, titlu, text, user.id);
  } else {
    // doar titlul (de exemplu o greșeală de scriere): părinții nu sunt întrebați din nou
    run('UPDATE gr_acorduri SET titlu = ? WHERE id = ?', titlu, a.id);
    run('UPDATE gr_acord_versiuni SET titlu = ? WHERE acord_id = ? AND versiune = ?', titlu, a.id, a.versiune);
  }
  return { acord: acordOut(one('SELECT * FROM gr_acorduri WHERE id = ?', a.id)), versiune_noua: textNou };
}
/** Scos din listă: fără răspunsuri se șterge; cu răspunsuri doar nu se mai arată părinților (istoricul rămâne). */
function scoate(g, id) {
  const a = one('SELECT * FROM gr_acorduri WHERE id = ? AND org_id = ?', id, g.id);
  if (!a) throw new HttpError(404, 'Acordul nu există.');
  if (one('SELECT 1 AS x FROM gr_acord_raspunsuri WHERE acord_id = ? LIMIT 1', a.id)) {
    run('UPDATE gr_acorduri SET activ = 0 WHERE id = ?', a.id);
    return { sters: false };
  }
  run('DELETE FROM gr_acorduri WHERE id = ?', a.id);
  return { sters: true };
}

// ---------------------------------------------------------------- pe grupă (educatoarea, directorul, secretariatul)
/** Tabelul grupei: fiecare copil și starea fiecărui acord din listă (doar cele active). */
function grupa(g, gr) {
  const acorduri = all('SELECT * FROM gr_acorduri WHERE org_id = ? AND activ = 1 ORDER BY id', g.id);
  return {
    acorduri: acorduri.map(acordOut),
    copii: G.copiiGrupei(gr.id).map((c) => ({
      id: c.id, prenume: c.prenume, nume: c.nume,
      acorduri: Object.fromEntries(acorduri.map((a) => { const r = ultimul(a.id, c.id); return [a.id, { stare: stare(a, r), ...(r ? { semnatura: r.semnatura, la: r.la } : {}) }]; })),
    })),
  };
}
/** Istoricul unui copil: toate răspunsurile, cu textul la care s-au dat. */
function istoric(g, c) {
  const acorduri = all('SELECT * FROM gr_acorduri WHERE org_id = ? ORDER BY activ DESC, id', g.id);
  return {
    copil: { id: c.id, prenume: c.prenume, nume: c.nume },
    acorduri: acorduri.map((a) => {
      const rs = all('SELECT r.*, v.text AS text_atunci FROM gr_acord_raspunsuri r LEFT JOIN gr_acord_versiuni v ON v.acord_id = r.acord_id AND v.versiune = r.versiune WHERE r.acord_id = ? AND r.copil_id = ? ORDER BY r.id DESC', a.id, c.id);
      return { ...acordOut(a), stare: stare(a, rs[0]), istoric: rs.map((r) => ({ ...raspunsOut(r), pentru_textul_vechi: r.versiune !== a.versiune, text: r.versiune !== a.versiune ? r.text_atunci : undefined })) };
    }),
  };
}

// ---------------------------------------------------------------- pagina părintelui
function pentruParinte(c) {
  return all('SELECT * FROM gr_acorduri WHERE org_id = ? AND activ = 1 ORDER BY id', c.org_id).map((a) => {
    const rs = all('SELECT * FROM gr_acord_raspunsuri WHERE acord_id = ? AND copil_id = ? ORDER BY id DESC LIMIT 20', a.id, c.id);
    return { id: a.id, titlu: a.titlu, text: a.text, versiune: a.versiune, schimbat_la: a.schimbat_la, stare: stare(a, rs[0]), ultim: raspunsOut(rs[0]), istoric: rs.map((r) => ({ ...raspunsOut(r), pentru_textul_vechi: r.versiune !== a.versiune })) };
  });
}
/** Răspunsul părintelui: „da” sau „nu”, numele ca semnătură; versiunea trebuie să fie cea de acum (textul citit). */
function raspunde(c, acordId, b) {
  const a = one('SELECT * FROM gr_acorduri WHERE id = ? AND org_id = ? AND activ = 1', Number(acordId), c.org_id);
  if (!a) throw new HttpError(404, 'Acordul nu există.');
  if (Number(b.versiune) !== a.versiune) throw new HttpError(409, 'Textul acordului s-a schimbat între timp. Citiți-l din nou și răspundeți la textul de acum.');
  if (!['da', 'nu'].includes(b.raspuns)) throw new HttpError(400, 'Alegeți „Da” sau „Nu”.');
  // cifrele se verifică pe textul scris, înainte ca nume1 să scoată un CNP: semnătura cu numere se refuză, nu se curăță
  if (/\d{3,}/.test(String(b.semnatura ?? ''))) throw new HttpError(400, 'Scrieți doar numele, fără CNP, serie de buletin sau alte numere.');
  const semnatura = G.nume1(b.semnatura, 80);
  if (/\d{3,}/.test(semnatura)) throw new HttpError(400, 'Scrieți doar numele, fără CNP, serie de buletin sau alte numere.');
  if (semnatura.replace(/[^\p{L}]/gu, '').length < 3) throw new HttpError(400, 'Scrieți numele dumneavoastră ca semnătură (de exemplu „Ana Popescu, mama”).');
  if (one("SELECT COUNT(*) AS n FROM gr_acord_raspunsuri WHERE copil_id = ? AND la > datetime('now', '-1 day')", c.id).n >= 60) throw new HttpError(429, 'Ați schimbat de multe ori răspunsurile azi. Mai încercați mâine.');
  run('INSERT INTO gr_acord_raspunsuri (acord_id, copil_id, versiune, da, semnatura) VALUES (?, ?, ?, ?, ?)', a.id, c.id, a.versiune, b.raspuns === 'da' ? 1 : 0, semnatura);
  return pentruParinte(c);
}

/** Câte acorduri are centrul și câte familii au răspuns la toate (pentru trusa de pornire). */
function rezumat(orgId) {
  const acorduri = all('SELECT * FROM gr_acorduri WHERE org_id = ? AND activ = 1', orgId);
  const copii = all('SELECT id FROM gr_copii WHERE org_id = ? AND activ = 1 AND grupa_id IS NOT NULL', orgId);
  const toate = copii.filter((c) => acorduri.length && acorduri.every((a) => ['da', 'nu'].includes(stare(a, ultimul(a.id, c.id))))).length;
  return { acorduri: acorduri.length, copii: copii.length, raspuns_la_toate: toate };
}

module.exports = { MODELE, modelePentru, stare, areAcord, lista, salveaza, scoate, grupa, istoric, pentruParinte, raspunde, rezumat };
