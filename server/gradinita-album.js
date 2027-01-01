'use strict';
// 📷 Albumul grupei (grădinița și after-school-ul; decizia lui Flavian din 01.01.2027: „pe serverul nostru din UE, păstrate un an”).
//
// - Fotografiile stau pe discul serverului nostru (lângă baza de date, în dosarul „album”), nu la alt furnizor. Nu intră în
//   copiile de siguranță zilnice (discul e mic): un album pierdut nu e o pierdere de date oficiale.
// - Educatoarea (animatorul) grupei sau directorul le încarcă din telefon. Telefonul micșorează fotografia (cel mult 1600 px,
//   JPEG), iar serverul scoate din ea tot ce nu e imagine (EXIF: locul, data, telefonul), verifică mărimea și o păstrează.
// - Acordul: modelul „Fotografii în albumul grupei” (cheia foto_grup) din ✍️ Acordurile părinților. Fără el, albumul nu se
//   folosește. La încărcare se bifează copiii care apar; un copil fără acord nu poate fi bifat (nimic nu se presupune: fără
//   răspuns = „Nu”). Dacă o familie își retrage acordul, fotografiile cu copilul ei se ascund singure de toate familiile, iar
//   educatoarea le vede marcate „ascunsă” și le șterge.
// - Le văd: educatoarele grupei și directorul (cu tot cu copiii bifați); familiile grupei care au dat acordul (fără numele
//   celorlalți copii: doar „apare și copilul dumneavoastră”). Familiile fără acord nu văd albumul.
// - Se păstrează 365 de zile de la încărcare, apoi se șterg singure (data e scrisă sub fiecare fotografie). Le șterge oricând
//   educatoarea grupei sau directorul. Fără recunoașterea fețelor, fără AI.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { db, all, one, run, DB_FILE } = require('./db');
const { HttpError } = require('./auth');
const G = require('./gradinita');
const AC = require('./gradinita-acorduri');

db.exec(`
CREATE TABLE IF NOT EXISTS gr_album (
  id          INTEGER PRIMARY KEY,
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  grupa_id    INTEGER NOT NULL REFERENCES gr_grupe(id) ON DELETE CASCADE,
  fisier      TEXT NOT NULL UNIQUE,
  marime      INTEGER NOT NULL,
  latime      INTEGER NOT NULL,
  inaltime    INTEGER NOT NULL,
  text        TEXT NOT NULL DEFAULT '',
  fara_copii  INTEGER NOT NULL DEFAULT 0,
  incarcat_de INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  sterge_la   TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_gr_album ON gr_album(grupa_id, id);
CREATE INDEX IF NOT EXISTS idx_gr_album_sterge ON gr_album(sterge_la);
CREATE TABLE IF NOT EXISTS gr_album_copii (
  foto_id  INTEGER NOT NULL REFERENCES gr_album(id) ON DELETE CASCADE,
  copil_id INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  PRIMARY KEY (foto_id, copil_id)
);
CREATE INDEX IF NOT EXISTS idx_gr_album_copii ON gr_album_copii(copil_id);
`);

const ZILE_PASTRARE = 365;
const LATURA = 1600; // telefonul micșorează la atât (latura mare)
const MAX_LATURA = 2560; // serverul refuză ce trece de atât
const MAX_OCTETI = 600 * 1024;
const MAX_PE_GRUPA = 300; // fotografii păstrate odată, pe grupă
const MAX_PE_ZI = 60; // încărcate de același om într-o zi
const MAX_TEXT = 200;
const MB_CENTRU = () => Math.max(10, Number(process.env.ALBUM_MB_CENTRU) || 200); // tot albumul unui centru
const MIN_LIBER = 150 * 1024 * 1024; // pe disc rămân mereu cel puțin 150 MB liberi (baza de date are nevoie de loc)

const DIR = process.env.ALBUM_DIR || (DB_FILE === ':memory:' ? path.join(os.tmpdir(), `skoolplay-album-${process.pid}`) : path.join(path.dirname(DB_FILE), 'album'));
const cale = (orgId, fisier) => path.join(DIR, String(Number(orgId)), `${fisier}.jpg`);

// ---------------------------------------------------------------- acordul
const acordFoto = (orgId) => one("SELECT * FROM gr_acorduri WHERE org_id = ? AND cheie = 'foto_grup' AND activ = 1", orgId);
/** „Da” la textul de acum al acordului pentru fotografii (și pentru un copil plecat: ultimul lui răspuns). */
function cuAcord(a, copilId) {
  if (!a) return false;
  return AC.stare(a, one('SELECT * FROM gr_acord_raspunsuri WHERE acord_id = ? AND copil_id = ? ORDER BY id DESC LIMIT 1', a.id, copilId)) === 'da';
}
const copiiFoto = (fotoId) => all('SELECT c.id, c.prenume, c.nume, c.activ FROM gr_album_copii k JOIN gr_copii c ON c.id = k.copil_id WHERE k.foto_id = ? ORDER BY c.prenume, c.nume', fotoId);
/** O fotografie se vede la familii doar dacă există acordul și toți copiii bifați în ea au „Da”. */
const vizibila = (a, copii) => !!a && copii.every((c) => cuAcord(a, c.id));

// ---------------------------------------------------------------- cine
const eEducatoarea = (user, gr) => !!one('SELECT 1 AS x FROM gr_grupa_educatoare WHERE grupa_id = ? AND user_id = ?', gr.id, user.id);
const poate = (user, g, gr) => G.eConducere(g) || (g.role === 'profesor' && eEducatoarea(user, gr));
function grupaPentru(user, g, gid) {
  const gr = G.grupa(user, g, gid);
  if (!poate(user, g, gr)) throw new HttpError(403, 'Albumul grupei îl văd și îl completează educatoarele grupei și directorul.');
  return gr;
}

// ---------------------------------------------------------------- JPEG: verificat și curățat
/**
 * Primește un JPEG și întoarce { date, latime, inaltime }: același JPEG, fără segmentele APP1–APP15 (EXIF cu locul și data,
 * XMP, profilul telefonului) și fără comentarii. Orice altceva decât un JPEG întreg e refuzat.
 */
function curataJpeg(buf) {
  const rau = () => new HttpError(400, 'Fișierul nu este o fotografie JPEG. Alegeți din nou fotografia.');
  if (!Buffer.isBuffer(buf) || buf.length < 125 || buf[0] !== 0xff || buf[1] !== 0xd8) throw rau();
  const parti = [buf.subarray(0, 2)];
  let p = 2;
  let latime = 0;
  let inaltime = 0;
  let sos = false;
  while (p + 4 <= buf.length) {
    if (buf[p] !== 0xff) throw rau();
    const m = buf[p + 1];
    if (m === 0xff) { p++; continue; }
    if ((m >= 0xd0 && m <= 0xd7) || m === 0x01) { p += 2; continue; }
    if (m === 0xd9) break;
    const n = buf.readUInt16BE(p + 2);
    if (n < 2 || p + 2 + n > buf.length) throw rau();
    if (m === 0xda) { parti.push(buf.subarray(p)); sos = true; break; }
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) {
      if (n < 7) throw rau();
      inaltime = buf.readUInt16BE(p + 5);
      latime = buf.readUInt16BE(p + 7);
    }
    if (!((m >= 0xe1 && m <= 0xef) || m === 0xfe)) parti.push(buf.subarray(p, p + 2 + n));
    p += 2 + n;
  }
  if (!sos || !latime || !inaltime) throw rau();
  if (latime > MAX_LATURA || inaltime > MAX_LATURA) throw new HttpError(400, `Fotografia e prea mare (${latime} × ${inaltime}). Aplicația o micșorează singură: încercați din nou din pagina albumului.`);
  return { date: Buffer.concat(parti), latime, inaltime };
}
function dinText(s) {
  const t = String(s || '');
  const m = t.match(/^data:image\/jpeg;base64,(.*)$/s);
  const b64 = (m ? m[1] : t).replace(/\s+/g, '');
  if (!b64 || !/^[A-Za-z0-9+/]+=*$/.test(b64)) throw new HttpError(400, 'Alegeți o fotografie.');
  if (b64.length > Math.ceil(MAX_OCTETI / 3) * 4 + 8) throw new HttpError(413, 'Fotografia e prea mare (cel mult 600 KB după micșorare).');
  return Buffer.from(b64, 'base64');
}
function liberPeDisc() {
  try { fs.mkdirSync(DIR, { recursive: true }); const s = fs.statfsSync(DIR); return Number(s.bavail) * Number(s.bsize); } catch { return Infinity; }
}

// ---------------------------------------------------------------- personalul
const zi = (ts) => String(ts || '').slice(0, 10);
const scurt = (u) => one('SELECT name FROM users WHERE id = ?', u)?.name || '';
function fotoOut(p, a) {
  const copii = copiiFoto(p.id);
  const fara = copii.filter((c) => !cuAcord(a, c.id));
  return {
    id: p.id, zi: zi(p.created_at), text: p.text, sterge_la: p.sterge_la, latime: p.latime, inaltime: p.inaltime, marime: p.marime,
    fara_copii: !!p.fara_copii, copii: copii.map((c) => ({ id: c.id, prenume: c.prenume, nume: c.nume, plecat: !c.activ })),
    ascunsa: !vizibila(a, copii), fara_acord: fara.map((c) => c.prenume), de: scurt(p.incarcat_de),
  };
}
const folositCentru = (orgId) => one('SELECT COALESCE(SUM(marime), 0) AS n FROM gr_album WHERE org_id = ?', orgId).n;
/** Fila „📷 Albumul” a grupei: copiii (cu acordul lor), fotografiile păstrate și cât loc mai e. */
function pentruGrupa(user, g, gr) {
  const a = acordFoto(g.id);
  const poze = all('SELECT * FROM gr_album WHERE grupa_id = ? AND sterge_la > ? ORDER BY id DESC', gr.id, G.azi()).map((p) => fotoOut(p, a));
  return {
    acord: !!a, poate_acorduri: G.eConducere(g),
    copii: G.copiiGrupei(gr.id).map((c) => ({ id: c.id, prenume: c.prenume, nume: c.nume, acord: cuAcord(a, c.id) })),
    poze, zile: ZILE_PASTRARE, latura: LATURA, max_octeti: MAX_OCTETI, max_text: MAX_TEXT,
    loc: { grupa: poze.length, max_grupa: MAX_PE_GRUPA, mb_centru: Math.round(folositCentru(g.id) / 1048576), max_mb_centru: MB_CENTRU() },
  };
}
/** O fotografie nouă: imaginea (JPEG micșorat de telefon, în base64), copiii bifați (toți cu acord) sau „niciun copil”. */
function incarca(user, g, gr, b = {}) {
  const a = acordFoto(g.id);
  if (!a) throw new HttpError(409, 'Albumul se folosește după ce directorul pune acordul „Fotografii în albumul grupei” în ✍️ Acordurile părinților.');
  const fara = b.fara_copii === true;
  const ids = [...new Set((Array.isArray(b.copii) ? b.copii : []).map(Number).filter(Number.isInteger))].slice(0, 60);
  if (!ids.length && !fara) throw new HttpError(400, 'Bifați copiii care apar în fotografie sau „În fotografie nu apare niciun copil”.');
  if (ids.length && fara) throw new HttpError(400, 'Ați bifat copii și „niciun copil” în același timp. Alegeți una.');
  const aiGrupei = new Map(G.copiiGrupei(gr.id).map((c) => [c.id, c]));
  for (const id of ids) {
    const c = aiGrupei.get(id);
    if (!c) throw new HttpError(400, 'Un copil bifat nu este în această grupă.');
    if (!cuAcord(a, id)) throw new HttpError(403, `Familia lui ${c.prenume} nu a dat acordul pentru fotografii: ${c.prenume} nu poate apărea în album. Alegeți altă fotografie.`);
  }
  if (one('SELECT COUNT(*) AS n FROM gr_album WHERE grupa_id = ? AND sterge_la > ?', gr.id, G.azi()).n >= MAX_PE_GRUPA) throw new HttpError(400, `Albumul grupei are deja ${MAX_PE_GRUPA} de fotografii. Ștergeți câteva mai vechi.`);
  if (one("SELECT COUNT(*) AS n FROM gr_album WHERE incarcat_de = ? AND created_at > datetime('now', '-1 day')", user.id).n >= MAX_PE_ZI) throw new HttpError(429, `Ați încărcat ${MAX_PE_ZI} de fotografii azi. Mai încărcați mâine.`);
  const j = curataJpeg(dinText(b.imagine));
  if (j.date.length > MAX_OCTETI) throw new HttpError(413, 'Fotografia e prea mare (cel mult 600 KB după micșorare).');
  if (folositCentru(g.id) + j.date.length > MB_CENTRU() * 1048576) throw new HttpError(400, `Albumele centrului au ajuns la ${MB_CENTRU()} MB. Ștergeți fotografii mai vechi.`);
  if (liberPeDisc() - j.date.length < MIN_LIBER) throw new HttpError(507, 'Serverul nu mai are loc pentru fotografii acum. Spuneți-ne la contact; datele grădiniței nu sunt în pericol.');
  const fisier = crypto.randomBytes(18).toString('base64url');
  fs.mkdirSync(path.dirname(cale(g.id, fisier)), { recursive: true });
  fs.writeFileSync(cale(g.id, fisier), j.date, { mode: 0o600 });
  try {
    const id = Number(run('INSERT INTO gr_album (org_id, grupa_id, fisier, marime, latime, inaltime, text, fara_copii, incarcat_de, sterge_la) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      g.id, gr.id, fisier, j.date.length, j.latime, j.inaltime, G.nume1(b.text, MAX_TEXT), fara ? 1 : 0, user.id, G.ziPlus(G.azi(), ZILE_PASTRARE)).lastInsertRowid);
    for (const c of ids) run('INSERT INTO gr_album_copii (foto_id, copil_id) VALUES (?, ?)', id, c);
    return fotoOut(one('SELECT * FROM gr_album WHERE id = ?', id), a);
  } catch (e) {
    fs.rmSync(cale(g.id, fisier), { force: true });
    throw e;
  }
}
const fotoGrupei = (gr, id) => {
  const p = one('SELECT * FROM gr_album WHERE id = ? AND grupa_id = ? AND sterge_la > ?', Number(id), gr.id, G.azi());
  if (!p) throw new HttpError(404, 'Fotografia nu mai există.');
  return p;
};
function sterge(gr, id) {
  const p = fotoGrupei(gr, id);
  run('DELETE FROM gr_album WHERE id = ?', p.id);
  fs.rmSync(cale(p.org_id, p.fisier), { force: true });
  return { ok: true };
}
/** Imaginea (pentru <img> sau pentru descărcare). */
function imagine(p) {
  try { return fs.readFileSync(cale(p.org_id, p.fisier)); } catch { throw new HttpError(404, 'Fotografia nu mai există.'); }
}
const imagineGrupa = (gr, id) => { const p = fotoGrupei(gr, id); return { p, date: imagine(p) }; };

// ---------------------------------------------------------------- familia (pagina părinților)
/** Pe pagina familiei: dacă grădinița are albumul, dacă familia are acordul și câte fotografii vede. */
function rezumatParinte(c) {
  const a = acordFoto(c.org_id);
  if (!a || !c.grupa_id) return null;
  if (!cuAcord(a, c.id)) return { acord: false, poze: 0 };
  return { acord: true, poze: pozeParinte(c, a).length, zile: ZILE_PASTRARE };
}
function pozeParinte(c, a) {
  return all('SELECT * FROM gr_album WHERE grupa_id = ? AND sterge_la > ? ORDER BY id DESC', c.grupa_id, G.azi()).map((p) => ({ p, copii: copiiFoto(p.id) })).filter((x) => vizibila(a, x.copii));
}
function listaParinte(c) {
  const a = acordFoto(c.org_id);
  if (!a || !c.grupa_id || !cuAcord(a, c.id)) throw new HttpError(403, 'Albumul grupei îl vedeți după ce dați acordul „Fotografii în albumul grupei”, mai sus pe pagină.');
  return {
    prenume: c.prenume, zile: ZILE_PASTRARE,
    poze: pozeParinte(c, a).map(({ p, copii }) => ({ id: p.id, zi: zi(p.created_at), text: p.text, sterge_la: p.sterge_la, latime: p.latime, inaltime: p.inaltime, cu_copilul: copii.some((x) => x.id === c.id) })),
  };
}
function imagineParinte(c, id) {
  const a = acordFoto(c.org_id);
  if (!a || !c.grupa_id || !cuAcord(a, c.id)) throw new HttpError(403, 'Albumul grupei îl vedeți după ce dați acordul pentru fotografii.');
  const p = one('SELECT * FROM gr_album WHERE id = ? AND grupa_id = ? AND sterge_la > ?', Number(id), c.grupa_id, G.azi());
  if (!p || !vizibila(a, copiiFoto(p.id))) throw new HttpError(404, 'Fotografia nu mai există.');
  return { p, date: imagine(p) };
}
/** Fotografiile în care e bifat copilul (pentru arhiva familiei, la plecare), cele mai noi întâi. */
function alecopilului(copilId, max = 100) {
  return all('SELECT a.* FROM gr_album a JOIN gr_album_copii k ON k.foto_id = a.id WHERE k.copil_id = ? AND a.sterge_la > ? ORDER BY a.id DESC LIMIT ?', copilId, G.azi(), max)
    .map((p) => { try { return { p, date: fs.readFileSync(cale(p.org_id, p.fisier)) }; } catch { return null; } }).filter(Boolean);
}

// ---------------------------------------------------------------- ștergerea după un an (și fișierele rămase fără rând)
function curata(ziua = G.azi()) {
  let n = 0;
  for (const p of all('SELECT id, org_id, fisier FROM gr_album WHERE sterge_la <= ?', ziua)) {
    run('DELETE FROM gr_album WHERE id = ?', p.id);
    fs.rmSync(cale(p.org_id, p.fisier), { force: true });
    n++;
  }
  // un rând șters altfel (grupa sau centrul șters, demo-ul refăcut): fișierul lui pleacă și el, după o oră
  if (fs.existsSync(DIR)) {
    const ale = new Set(all('SELECT org_id, fisier FROM gr_album').map((p) => `${p.org_id}/${p.fisier}.jpg`));
    for (const org of fs.readdirSync(DIR)) {
      const d = path.join(DIR, org);
      if (!/^\d+$/.test(org) || !fs.statSync(d).isDirectory()) continue;
      for (const f of fs.readdirSync(d)) {
        if (ale.has(`${org}/${f}`)) continue;
        const full = path.join(d, f);
        if (Date.now() - fs.statSync(full).mtimeMs > 3600e3) { fs.rmSync(full, { force: true }); n++; }
      }
    }
  }
  return n;
}
let pornit = false;
function porneste() {
  if (pornit) return;
  pornit = true;
  const fa = () => { try { const n = curata(); if (n) console.log(`[album] ${n} fotografii șterse (mai vechi de un an sau fără rând)`); } catch (e) { console.error('[album] curățare:', e.message); } };
  setTimeout(fa, 90e3).unref();
  setInterval(fa, 12 * 3600e3).unref();
}

module.exports = {
  ZILE_PASTRARE, LATURA, MAX_OCTETI, MAX_PE_GRUPA, DIR, cale, acordFoto, cuAcord, curataJpeg, grupaPentru, poate,
  pentruGrupa, incarca, sterge, imagineGrupa, rezumatParinte, listaParinte, imagineParinte, alecopilului, curata, porneste,
};
