'use strict';
// 📝 Raportul zilei pentru părinți: la finalul zilei, învățătorul trimite fiecărei familii ce a făcut copilul la școală.
//  - „Ce a lucrat azi” vine din aplicație (lecțiile de la tablă, jocurile, întrebările, steluțele) și se poate schimba.
//  - Bife rapide: starea zilei, masa (doar tot / o parte / deloc), comportamentul (+ o notă scurtă).
//  - „✨ Scrie propunerea” compune cu AI (Claude) „Ce a mers bine”, „Unde mai are nevoie de sprijin” și „Ce puteți face acasă”;
//    „✨ Dezvoltă” duce până la capăt o idee scrisă de învățător. Decis de Flavian (26.12.2026): aici AI-ul e vizibil.
//    Numele copilului NU pleacă la furnizorul de AI: modelul scrie «COPILUL», iar serverul pune prenumele după.
//    Fără cheie (ANTHROPIC_API_KEY), propunerea se compune din bife, cu șabloane.
//  - Raportul pleacă doar când învățătorul apasă „Trimite” (pe rând sau „Trimite tuturor”); familia îl vede în „Școala”,
//    pe pagina părinților, cu notificare (telefon și email, după preferințe). Se păstrează 400 de zile, ca legătura.
const express = require('express');
const { db, one, all, run, log } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess } = require('../auth');
const { className } = require('../domain');

db.exec(`
CREATE TABLE IF NOT EXISTS rz_rapoarte (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  class_id    INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  zi          TEXT NOT NULL,
  lucrat      TEXT NOT NULL DEFAULT '',
  bine        TEXT NOT NULL DEFAULT '',
  sprijin     TEXT NOT NULL DEFAULT '',
  acasa       TEXT NOT NULL DEFAULT '',
  comportament TEXT NOT NULL DEFAULT '[]',
  nota        TEXT NOT NULL DEFAULT '',
  masa        TEXT,
  stare       TEXT,
  ai          INTEGER NOT NULL DEFAULT 0,
  trimis_la   TEXT,
  citit_la    TEXT,
  updated_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  updated_at  TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (student_id, zi)
);
CREATE INDEX IF NOT EXISTS rz_rapoarte_clasa ON rz_rapoarte (class_id, zi);
CREATE TABLE IF NOT EXISTS rz_anunt (
  class_id    INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  zi          TEXT NOT NULL,
  text        TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (class_id, zi)
);
`);
// varianta trimisă familiei: părintele o vede pe ea până la „Trimite din nou” (schimbările doar salvate rămân la învățător)
if (!db.prepare('PRAGMA table_info(rz_rapoarte)').all().some((c) => c.name === 'trimis_json')) db.exec('ALTER TABLE rz_rapoarte ADD COLUMN trimis_json TEXT');

const PASTRARE_ZILE = 400;
const ZILE_INAPOI = 14; // un raport se poate scrie sau trimite pentru azi și cele 14 zile de dinainte
const STARI = {
  bucuros: { ic: '😄', nume: 'bucuros', f: 'bucuroasă' },
  linistit: { ic: '🙂', nume: 'liniștit', f: 'liniștită' },
  obosit: { ic: '😴', nume: 'obosit', f: 'obosită' },
  suparat: { ic: '😟', nume: 'supărat', f: 'supărată' },
};
const MASA = { tot: 'a mâncat tot', parte: 'a mâncat o parte', deloc: 'nu a mâncat' };
const COMPORTAMENT = {
  atent: { ic: '👂', nume: 'a fost atent', f: 'a fost atentă', bun: true },
  activ: { ic: '🙋', nume: 'a participat activ', bun: true },
  ajutat: { ic: '🤝', nume: 'și-a ajutat colegii', bun: true },
  terminat: { ic: '🎯', nume: 'și-a terminat sarcinile', bun: true },
  politicos: { ic: '🌷', nume: 'a fost politicos', f: 'a fost politicoasă', bun: true },
  atentionari: { ic: '⏰', nume: 'a avut nevoie de atenționări', bun: false },
  vorbit: { ic: '💬', nume: 'a vorbit neîntrebat', bun: false },
  neterminat: { ic: '📝', nume: 'nu și-a terminat sarcinile', bun: false },
  conflict: { ic: '😤', nume: 'a avut o neînțelegere cu un coleg', bun: false },
};
const SECTIUNI = {
  lucrat: 'Ce a lucrat azi',
  bine: 'Ce a mers bine',
  sprijin: 'Unde mai are nevoie de sprijin',
  acasa: 'Ce puteți face acasă',
};

function curata() {
  run(`DELETE FROM rz_rapoarte WHERE zi < date('now', ?)`, `-${PASTRARE_ZILE} days`);
  run(`DELETE FROM rz_anunt WHERE zi < date('now', ?)`, `-${PASTRARE_ZILE} days`);
}
curata();
setInterval(() => { try { curata(); } catch (e) { console.error('Raportul zilei (curățare):', e.message); } }, 24 * 3600e3).unref();

const azi = () => require('./zi').ziRo();
const plus = (z, n) => { const d = new Date(`${z}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
function ziua(z) {
  const a = azi();
  const v = z == null || z === '' ? a : String(z);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || Number.isNaN(Date.parse(`${v}T12:00:00Z`))) throw new HttpError(400, 'Ziua nu este validă.');
  if (v > a) throw new HttpError(400, 'Raportul se scrie pentru azi sau pentru o zi trecută.');
  if (v < plus(a, -ZILE_INAPOI)) throw new HttpError(400, `Raportul se poate scrie pentru cel mult ${ZILE_INAPOI} zile în urmă.`);
  return v;
}
const textCurat = (s, max) => String(s ?? '').replace(/\r\n/g, '\n').trim().slice(0, max);

function elevulClasei(cls, sid) {
  const s = one('SELECT * FROM students WHERE id = ? AND class_id = ? AND active = 1', Number(sid), cls.id);
  if (!s) throw new HttpError(404, 'Elevul nu este în această clasă.');
  return s;
}
function clasa(req) {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  return cls;
}

// ---------------------------------------------------------------- ce a făcut elevul azi în aplicație
function activitati(cls, s, zi) {
  const LA = require('../lectii-animate');
  const { SUBJECTS } = require('../questions');
  const { getGame } = require('../games');
  const motive = new Map(require('../stele').MOTIVE.map((m) => [m.id, m]));
  const lectii = [...new Set(all('SELECT lectie FROM class_lectii_predate WHERE class_id = ? AND date(created_at) = ? ORDER BY id', cls.id, zi).map((r) => r.lectie))]
    .map((id) => ({ titlu: LA.lectie(id)?.titlu || id, icon: LA.lectie(id)?.icon || '🎬' }));
  const jocuri = all(`SELECT gs.game_id, SUM(gr.correct) AS corecte, COUNT(*) AS runde FROM game_results gr JOIN game_sessions gs ON gs.id = gr.session_id
    WHERE gr.student_id = ? AND date(gr.created_at) = ? GROUP BY gs.game_id ORDER BY MIN(gr.id)`, s.id, zi)
    .map((r) => ({ nume: getGame(r.game_id)?.title || r.game_id, corecte: r.corecte || 0 }));
  const intrebari = all(`SELECT subject, COUNT(*) AS total, SUM(correct) AS corecte, MAX(homework_id IS NOT NULL) AS tema FROM answers
    WHERE student_id = ? AND date(created_at) = ? GROUP BY subject ORDER BY total DESC`, s.id, zi)
    .map((r) => ({ materie: SUBJECTS[r.subject] || r.subject, total: r.total, corecte: r.corecte || 0, tema: !!r.tema }));
  const stele = all('SELECT motiv FROM class_stele WHERE student_id = ? AND date(created_at) = ? ORDER BY id', s.id, zi)
    .map((r) => motive.get(r.motiv) || { icon: '⭐', nume: r.motiv });
  return { lectii, jocuri, intrebari, stele };
}

/** „Ce a lucrat azi”, ca text, din activitățile din aplicație (îl poate schimba învățătorul). */
function textLucrat(a) {
  const r = [];
  if (a.lectii.length) r.push(`La tablă: ${a.lectii.map((l) => l.titlu).join('; ')}.`);
  if (a.intrebari.length) r.push(`A răspuns la întrebări: ${a.intrebari.map((x) => `${x.materie} (${x.corecte} din ${x.total} corecte${x.tema ? ', la temă' : ''})`).join('; ')}.`);
  if (a.jocuri.length) r.push(`S-a jucat: ${a.jocuri.map((j) => j.nume).join(', ')}.`);
  if (a.stele.length) r.push(`A primit ${a.stele.length === 1 ? 'o steluță' : `${a.stele.length} steluțe`}: ${a.stele.map((x) => x.nume.charAt(0).toLowerCase() + x.nume.slice(1)).join(', ')}.`);
  return r.join('\n');
}

/** Forma potrivită pentru fată / băiat („a fost atentă”, „obosită”). */
const deGen = (o, s) => (s?.gender === 'F' && o.f) || o.nume;

/** Ce vede familia: conținutul raportului (comparat cu varianta trimisă, ca să știm dacă s-a schimbat după trimitere). */
const continut = (r) => JSON.stringify({ lucrat: r.lucrat, bine: r.bine, sprijin: r.sprijin, acasa: r.acasa, comportament: JSON.parse(r.comportament || '[]'), nota: r.nota, masa: r.masa, stare: r.stare });

const raportOut = (r) => r && ({
  id: r.id, zi: r.zi, lucrat: r.lucrat, bine: r.bine, sprijin: r.sprijin, acasa: r.acasa,
  comportament: JSON.parse(r.comportament || '[]'), nota: r.nota, masa: r.masa, stare: r.stare, ai: !!r.ai,
  trimis_la: r.trimis_la, citit_la: r.citit_la, updated_at: r.updated_at,
});

function stareRaport(r) {
  if (!r) return 'nou';
  if (!r.trimis_la) return 'ciorna';
  if (schimbatDupaTrimitere(r)) return 'modificat';
  return r.citit_la ? 'citit' : 'trimis';
}
function schimbatDupaTrimitere(r) {
  if (!r?.trimis_la) return false;
  return r.trimis_json ? r.trimis_json !== continut(r) : r.updated_at > r.trimis_la;
}
const areContinut = (r) => Boolean(r && (r.lucrat || r.bine || r.sprijin || r.acasa || r.nota || r.masa || r.stare || JSON.parse(r.comportament || '[]').length));

// ---------------------------------------------------------------- propunerea
function sablon(s, v, idei = '') {
  const fata = s.gender === 'F';
  const bune = v.comportament.filter((k) => COMPORTAMENT[k]?.bun).map((k) => deGen(COMPORTAMENT[k], s));
  const rele = v.comportament.filter((k) => COMPORTAMENT[k] && !COMPORTAMENT[k].bun).map((k) => deGen(COMPORTAMENT[k], s));
  const prenume = s.first_name;
  const bine = [];
  const ideea = String(idei || '').trim().replace(/[.!]+$/, '');
  if (ideea) bine.push(/^\p{Ll}/u.test(ideea) ? `Azi, ${prenume} ${ideea}.` : `${ideea}.`);
  if (bune.length) bine.push(`${ideea ? 'De asemenea' : 'Azi'}, ${prenume} ${bune.join(', ')}.`);
  if (v.stare === 'bucuros') bine.push(`A fost ${fata ? 'bucuroasă' : 'bucuros'} și cu chef de lucru.`);
  const sprijin = [];
  if (rele.length) sprijin.push(`${prenume} ${rele.join(', ')}. Vă rugăm să discutați cu ${fata ? 'ea' : 'el'} acasă, cu blândețe.`);
  if (v.stare === 'obosit') sprijin.push(fata ? 'Ne-a părut obosită azi; un somn bun în seara aceasta o va ajuta.' : 'Ne-a părut obosit azi; un somn bun în seara aceasta îl va ajuta.');
  if (v.stare === 'suparat') sprijin.push(fata ? 'Ne-a părut supărată azi. Merită să o întrebați cum s-a simțit.' : 'Ne-a părut supărat azi. Merită să-l întrebați cum s-a simțit.');
  if (v.masa === 'deloc') sprijin.push('Nu a mâncat azi la școală.');
  const acasa = [];
  if (v.lucrat) acasa.push(`Rugați-${fata ? 'o' : 'l'} să vă povestească ce a lucrat azi la școală.`);
  acasa.push('Zece minute de citit împreună, cu voce tare, ajută mult.');
  return {
    bine: bine.join(' '),
    sprijin: sprijin.join(' '),
    acasa: acasa.join(' '),
  };
}

let clientAi = null;
function setClient(c) { clientAi = c; }
function clientul() {
  if (clientAi) return clientAi;
  return require('../ai').client();
}
const MODEL = process.env.RAPORT_ZILNIC_MODEL || 'claude-opus-5-6';
const LIMITA_ZI = Number(process.env.RAPORT_ZILNIC_LIMITA || 120); // generări pe învățător pe zi (o clasă are ~25 de elevi)
const folosire = new Map();
function limita(userId) {
  const zi = azi();
  for (const k of folosire.keys()) if (!k.startsWith(zi)) folosire.delete(k);
  const k = `${zi}|${userId}`;
  if ((folosire.get(k) || 0) >= LIMITA_ZI) throw new HttpError(429, `Ați folosit azi toate cele ${LIMITA_ZI} propuneri scrise automat. Mai încercați mâine.`);
  folosire.set(k, (folosire.get(k) || 0) + 1);
}

const SYSTEM = `Ești asistentul unei învățătoare din România (clasele pregătitoare – a IV-a). Scrii, în limba română, raportul zilei pe care învățătoarea îl trimite părinților unui elev.
Reguli:
- Scrie cald, simplu și respectuos față de părinți (cu „dumneavoastră”), ca o învățătoare care își cunoaște bine elevul. Fără jargon pedagogic.
- În loc de numele copilului scrie exact «COPILUL» (cu ghilimelele unghiulare). Nu inventa nume pentru copil, colegi sau alte persoane.
- Folosește DOAR faptele primite (activitățile din aplicație, bifele și notițele învățătoarei). Nu inventa întâmplări, note, calificative sau diagnostice. Nu pune etichete copilului.
- Lucrurile mai puțin bune le spui blând și constructiv, cu un pas concret pentru acasă. Nu dramatiza.
- Fiecare secțiune: 1–3 propoziții scurte. Dacă nu ai nimic de spus pentru o secțiune, întoarce text gol.
- Fără emoji, fără salut și fără semnătură (le pune aplicația).`;

const SCHEMA_PROPUNERE = {
  type: 'object', additionalProperties: false, required: ['bine', 'sprijin', 'acasa'],
  properties: { bine: { type: 'string' }, sprijin: { type: 'string' }, acasa: { type: 'string' } },
};
const SCHEMA_DEZVOLTA = { type: 'object', additionalProperties: false, required: ['text'], properties: { text: { type: 'string' } } };

const scapa = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const cuvant = (nume) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${nume.map(scapa).join('|')})(?![\\p{L}\\p{N}])`, 'giu');
/**
 * Scoate numele din text înainte să plece la AI: prenumele și numele copilului devin «COPILUL»,
 * prenumele și numele colegilor de clasă devin „un coleg”.
 */
function faraNume(text, s) {
  let t = String(text || '');
  const al = [s.first_name, s.last_name].filter((x) => x && x.length > 1);
  // întâi numele întregi ale colegilor („Ion Popescu”): un coleg poate avea același nume de familie ca elevul,
  // iar atunci „Ion Popescu” trebuie să devină „un coleg”, nu „un coleg «COPILUL»”
  const intregi = all('SELECT first_name, last_name FROM students WHERE class_id = ? AND id != ?', s.class_id, s.id)
    .filter((c) => c.first_name && c.last_name && c.first_name.toLowerCase() !== String(s.first_name || '').toLowerCase())
    .flatMap((c) => [[c.first_name, c.last_name], [c.last_name, c.first_name]])
    .map((pereche) => pereche.map(scapa).join('\\s+'));
  if (intregi.length) t = t.replace(new RegExp(`(?<![\\p{L}\\p{N}])(?:${intregi.join('|')})(?![\\p{L}\\p{N}])`, 'giu'), 'un coleg');
  if (al.length) t = t.replace(new RegExp(`${cuvant(al).source}(?:\\s+${cuvant(al).source})?`, 'giu'), '«COPILUL»');
  const colegi = [...new Set(all('SELECT first_name, last_name FROM students WHERE class_id = ? AND id != ?', s.class_id, s.id)
    .flatMap((c) => [c.first_name, c.last_name]).filter((x) => x && x.length > 2 && !al.some((a) => a.toLowerCase() === x.toLowerCase())))];
  if (colegi.length) t = t.replace(new RegExp(`${cuvant(colegi).source}(?:\\s+${cuvant(colegi).source})?`, 'giu'), 'un coleg');
  return t;
}

/** Faptele trimise la AI, fără nume (vezi faraNume). */
function fapte(s, cls, v, idei) {
  const ascunde = (t) => faraNume(t, s);
  const clase = ['clasa pregătitoare', 'clasa I', 'clasa a II-a', 'clasa a III-a', 'clasa a IV-a'];
  return [
    `Elev: ${s.gender === 'F' ? 'fată' : 'băiat'}, ${clases(cls.grade, clase)}.`,
    `Ce a lucrat azi (din aplicație și de la învățătoare):\n${ascunde(v.lucrat) || '(nimic notat)'}`,
    `Comportament (bife): ${v.comportament.map((k) => COMPORTAMENT[k]?.nume).filter(Boolean).join('; ') || '(nicio bifă)'}`,
    v.nota ? `Notița învățătoarei despre comportament: ${ascunde(v.nota)}` : null,
    v.stare ? `Starea zilei: ${STARI[v.stare].nume}.` : null,
    v.masa ? `Masa: ${MASA[v.masa]}.` : null,
    idei ? `Ideile învățătoarei pentru raport: ${ascunde(idei)}` : null,
  ].filter(Boolean).join('\n');
}
const clases = (g, l) => l[Math.max(0, Math.min(4, Number(g) || 0))];

async function cereAi(userContent, schema, maxTokens = 3000) {
  const cl = clientul();
  if (!cl) throw new HttpError(503, 'Scrierea automată nu este pornită pe acest server (lipsește cheia ANTHROPIC_API_KEY).');
  const Anthropic = require('@anthropic-ai/sdk');
  let r;
  try {
    r = await cl.beta.messages.create({
      model: MODEL,
      max_tokens: maxTokens,
      thinking: { type: 'adaptive' },
      output_config: { effort: 'low', format: { type: 'json_schema', schema } },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system: SYSTEM,
      messages: [{ role: 'user', content: userContent }],
    });
  } catch (ex) {
    if (Anthropic.AuthenticationError && (ex instanceof Anthropic.AuthenticationError || ex instanceof Anthropic.PermissionDeniedError)) {
      console.error('Raportul zilei: cheia ANTHROPIC_API_KEY nu este validă.', ex.message);
      throw new HttpError(503, 'Scrierea automată nu funcționează acum (cheia serverului nu este validă). Anunțați administratorul.');
    }
    if (Anthropic.APIError && ex instanceof Anthropic.APIError) {
      console.error('Raportul zilei: eroare de la Anthropic', ex.status, ex.message);
      throw new HttpError(503, 'Serviciul de scriere automată nu a răspuns acum. Mai încercați o dată peste un minut.');
    }
    if (Anthropic.APIConnectionError && ex instanceof Anthropic.APIConnectionError) throw new HttpError(503, 'Nu ne-am putut conecta la serviciul de scriere automată. Mai încercați o dată.');
    throw ex;
  }
  if (r.stop_reason === 'refusal') throw new HttpError(422, 'Textul nu a putut fi scris automat. Scrieți-l dumneavoastră sau schimbați notițele.');
  if (r.stop_reason === 'max_tokens' || r.stop_reason === 'schema_enforcement_failed') throw new HttpError(502, 'Propunerea nu a ieșit bine. Mai încercați o dată.');
  try {
    return JSON.parse(r.content.filter((b) => b.type === 'text').map((b) => b.text).join(''));
  } catch {
    throw new HttpError(502, 'Propunerea nu a ieșit bine. Mai încercați o dată.');
  }
}
const cuNume = (t, s) => textCurat(String(t || '').replace(/«\s*COPILUL\s*»|\bCOPILUL\b/g, s.first_name), 1500);

// ---------------------------------------------------------------- citirea și scrierea
function valori(b, vechi = {}) {
  const comportament = Array.isArray(b?.comportament) ? [...new Set(b.comportament.map(String).filter((k) => COMPORTAMENT[k]))] : JSON.parse(vechi.comportament || '[]');
  const masa = b?.masa == null || b.masa === '' ? null : String(b.masa);
  if (masa && !MASA[masa]) throw new HttpError(400, 'Alegerea pentru masă nu este validă.');
  const stare = b?.stare == null || b.stare === '' ? null : String(b.stare);
  if (stare && !STARI[stare]) throw new HttpError(400, 'Starea zilei nu este validă.');
  return {
    lucrat: textCurat(b?.lucrat ?? vechi.lucrat, 1500),
    bine: textCurat(b?.bine ?? vechi.bine, 1500),
    sprijin: textCurat(b?.sprijin ?? vechi.sprijin, 1500),
    acasa: textCurat(b?.acasa ?? vechi.acasa, 1500),
    nota: textCurat(b?.nota ?? vechi.nota, 500),
    comportament, masa, stare,
  };
}

function salveaza(cls, s, zi, v, userId, { ai = null } = {}) {
  const vechi = one('SELECT * FROM rz_rapoarte WHERE student_id = ? AND zi = ?', s.id, zi);
  run(`INSERT INTO rz_rapoarte (class_id, student_id, zi, lucrat, bine, sprijin, acasa, comportament, nota, masa, stare, ai, updated_by, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT (student_id, zi) DO UPDATE SET lucrat = excluded.lucrat, bine = excluded.bine, sprijin = excluded.sprijin, acasa = excluded.acasa,
         comportament = excluded.comportament, nota = excluded.nota, masa = excluded.masa, stare = excluded.stare,
         ai = MAX(rz_rapoarte.ai, excluded.ai), updated_by = excluded.updated_by, updated_at = excluded.updated_at`,
  cls.id, s.id, zi, v.lucrat, v.bine, v.sprijin, v.acasa, JSON.stringify(v.comportament), v.nota, v.masa, v.stare, ai ? 1 : vechi?.ai || 0, userId);
  return one('SELECT * FROM rz_rapoarte WHERE student_id = ? AND zi = ?', s.id, zi);
}

const dataRo = (z) => new Date(`${z}T12:00:00Z`).toLocaleDateString('ro-RO', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });

/** Trimite raportul: îl marchează și anunță familia (aplicația pentru familii, telefon, email). */
function trimite(cls, s, r) {
  run("UPDATE rz_rapoarte SET trimis_la = datetime('now'), citit_la = NULL, trimis_json = ? WHERE id = ?", continut(r), r.id);
  const { anuntaFamilia } = require('./legatura');
  const bucati = [r.bine, r.sprijin].filter(Boolean).join(' ');
  anuntaFamilia([s.id], { title: `📝 Ziua lui ${s.first_name} la școală (${dataRo(r.zi)})`, text: bucati || r.lucrat || 'Învățătorul v-a trimis raportul zilei.', tag: 'raport-zilnic', tip: 'raport', cheie: `raport:s:${r.id}` });
  return one('SELECT * FROM rz_rapoarte WHERE id = ?', r.id);
}

// ---------------------------------------------------------------- rutele (învățătorul clasei și profesorii clasei)
const router = express.Router();
router.use(requireUser);

router.get('/classes/:id/raport-zilnic', (req, res) => {
  const cls = clasa(req);
  const zi = ziua(req.query.zi);
  const elevi = all('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY first_name, last_name', cls.id);
  const rapoarte = new Map(all('SELECT * FROM rz_rapoarte WHERE class_id = ? AND zi = ?', cls.id, zi).map((r) => [r.student_id, r]));
  const familii = new Set(all('SELECT DISTINCT f.student_id FROM family_children f JOIN students s ON s.id = f.student_id WHERE s.class_id = ?', cls.id).map((r) => r.student_id));
  const anunt = one('SELECT text FROM rz_anunt WHERE class_id = ? AND zi = ?', cls.id, zi)?.text || '';
  res.json({
    clasa: className(cls), zi, azi: azi(), zile_inapoi: ZILE_INAPOI, anunt,
    ai: Boolean(clientul()),
    stari: STARI, masa: MASA, comportament: COMPORTAMENT, sectiuni: SECTIUNI,
    elevi: elevi.map((s) => {
      const r = rapoarte.get(s.id);
      return { id: s.id, prenume: s.first_name, nume: s.last_name, gen: s.gender, are_familie: familii.has(s.id) || Boolean(s.parent_token), stare: stareRaport(r), gata: areContinut(r), raport: raportOut(r) };
    }),
  });
});

router.get('/classes/:id/raport-zilnic/elevi/:sid', (req, res) => {
  const cls = clasa(req);
  const s = elevulClasei(cls, req.params.sid);
  const zi = ziua(req.query.zi);
  const a = activitati(cls, s, zi);
  const r = one('SELECT * FROM rz_rapoarte WHERE student_id = ? AND zi = ?', s.id, zi);
  res.json({ elev: { id: s.id, prenume: s.first_name, nume: s.last_name, gen: s.gender }, zi, activitati: a, lucrat_propus: textLucrat(a), raport: raportOut(r), stare: stareRaport(r) });
});

router.put('/classes/:id/raport-zilnic/elevi/:sid', (req, res) => {
  const cls = clasa(req);
  const s = elevulClasei(cls, req.params.sid);
  const zi = ziua(req.body?.zi);
  const vechi = one('SELECT * FROM rz_rapoarte WHERE student_id = ? AND zi = ?', s.id, zi) || {};
  let r = salveaza(cls, s, zi, valori(req.body, vechi), req.user.id, { ai: !!req.body?.ai });
  if (req.body?.trimite) {
    if (!areContinut(r)) throw new HttpError(400, 'Raportul e gol: completați măcar o secțiune.');
    r = trimite(cls, s, r);
    log(req.user.id, cls.org_id, 'raportul zilei trimis', { clasa: className(cls), zi, elevi: 1 });
  }
  res.json({ raport: raportOut(r), stare: stareRaport(r) });
});

router.put('/classes/:id/raport-zilnic/anunt', (req, res) => {
  const cls = clasa(req);
  const zi = ziua(req.body?.zi);
  const text = textCurat(req.body?.text, 1000);
  run('INSERT INTO rz_anunt (class_id, zi, text) VALUES (?, ?, ?) ON CONFLICT (class_id, zi) DO UPDATE SET text = excluded.text', cls.id, zi, text);
  res.json({ anunt: text });
});

// trimite tuturor: rapoartele completate și netrimise (sau schimbate după trimitere)
router.post('/classes/:id/raport-zilnic/trimite', (req, res) => {
  const cls = clasa(req);
  const zi = ziua(req.body?.zi);
  const lista = all('SELECT r.* FROM rz_rapoarte r JOIN students s ON s.id = r.student_id WHERE r.class_id = ? AND r.zi = ? AND s.active = 1', cls.id, zi)
    .filter((r) => areContinut(r) && (!r.trimis_la || schimbatDupaTrimitere(r)));
  for (const r of lista) trimite(cls, one('SELECT * FROM students WHERE id = ?', r.student_id), r);
  if (lista.length) log(req.user.id, cls.org_id, 'raportul zilei trimis', { clasa: className(cls), zi, elevi: lista.length });
  res.json({ trimise: lista.length });
});

// ✨ propunerea (bine, sprijin, acasă) sau dezvoltarea unei idei într-o secțiune
router.post('/classes/:id/raport-zilnic/elevi/:sid/propune', async (req, res) => {
  const cls = clasa(req);
  const s = elevulClasei(cls, req.params.sid);
  const zi = ziua(req.body?.zi);
  const vechi = one('SELECT * FROM rz_rapoarte WHERE student_id = ? AND zi = ?', s.id, zi) || {};
  const v = valori(req.body, vechi);
  if (!v.lucrat) v.lucrat = textLucrat(activitati(cls, s, zi));
  const idei = textCurat(req.body?.idei, 1000);
  const sectiune = req.body?.sectiune ? String(req.body.sectiune) : null;

  if (sectiune) {
    if (!SECTIUNI[sectiune]) throw new HttpError(400, 'Secțiunea nu există.');
    const ideea = textCurat(req.body?.text ?? v[sectiune], 1500);
    if (!ideea) throw new HttpError(400, 'Scrieți întâi ideea (câteva cuvinte), apoi apăsați „✨ Dezvoltă”.');
    limita(req.user.id);
    const ascunsa = faraNume(ideea, s);
    const r = await cereAi(`${fapte(s, cls, v, idei)}\n\nSecțiunea „${SECTIUNI[sectiune]}”. Ideea învățătoarei, de dezvoltat până la capăt (2–4 propoziții, păstrează sensul ei, nu adăuga fapte noi):\n${ascunsa}`, SCHEMA_DEZVOLTA, 2000);
    return res.json({ sectiune, text: cuNume(r.text, s), sursa: 'ai' });
  }

  if (!clientul()) return res.json({ ...sablon(s, v, idei), lucrat: v.lucrat, sursa: 'sablon' });
  limita(req.user.id);
  const r = await cereAi(`${fapte(s, cls, v, idei)}\n\nScrie secțiunile „${SECTIUNI.bine}”, „${SECTIUNI.sprijin}” și „${SECTIUNI.acasa}”.`, SCHEMA_PROPUNERE);
  res.json({ lucrat: v.lucrat, bine: cuNume(r.bine, s), sprijin: cuNume(r.sprijin, s), acasa: cuNume(r.acasa, s), sursa: 'ai' });
});

// ---------------------------------------------------------------- familia (linkul pentru părinți, prin legatura.js)
function rapoarteFamilie(s, limit = 20) {
  return all('SELECT * FROM rz_rapoarte WHERE student_id = ? AND trimis_la IS NOT NULL ORDER BY zi DESC LIMIT ?', s.id, limit).map((rand) => {
    // familia vede varianta trimisă, nu schimbările doar salvate
    let t = null;
    try { t = rand.trimis_json && JSON.parse(rand.trimis_json); } catch { t = null; }
    const r = t ? { ...rand, ...t, comportament: JSON.stringify(t.comportament || []) } : rand;
    return {
      ...raportOut(r),
      data: dataRo(r.zi),
      anunt: one('SELECT text FROM rz_anunt WHERE class_id = ? AND zi = ?', r.class_id, r.zi)?.text || '',
      comportament: JSON.parse(r.comportament || '[]').map((k) => COMPORTAMENT[k]).filter(Boolean).map((c) => ({ ic: c.ic, nume: deGen(c, s), bun: c.bun })),
      stare: r.stare ? { ic: STARI[r.stare].ic, nume: deGen(STARI[r.stare], s) } : null,
      masa: r.masa ? { cheie: r.masa, text: MASA[r.masa] } : null,
    };
  });
}
const necititeFamilie = (s) => one('SELECT COUNT(*) AS n FROM rz_rapoarte WHERE student_id = ? AND trimis_la IS NOT NULL AND citit_la IS NULL', s.id).n;
function citeste(s, id) {
  const r = one('SELECT * FROM rz_rapoarte WHERE id = ? AND student_id = ? AND trimis_la IS NOT NULL', Number(id), s.id);
  if (!r) throw new HttpError(404, 'Raportul nu mai există.');
  if (!r.citit_la) run("UPDATE rz_rapoarte SET citit_la = datetime('now') WHERE id = ?", r.id);
}

module.exports = { router, activitati, textLucrat, sablon, fapte, faraNume, rapoarteFamilie, necititeFamilie, citeste, setClient, STARI, MASA, COMPORTAMENT, PASTRARE_ZILE };
