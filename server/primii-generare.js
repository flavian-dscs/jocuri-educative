'use strict';
// 🤖 PRIMII, „Documente generate”: ciorna documentului, scrisă cu Claude (API-ul Anthropic), DOAR pentru
// administratorii platformei (🎯 Cereri PRIMII). Școala nu pornește niciodată generarea și nu vede ciorna.
//  1. Administratorul apasă „🤖 Generează cu AI” la o cerere → porneste(): cererea trece la „⏳ Se generează…”, iar
//     lucrul merge mai departe în fundal (serverul răspunde imediat; pagina întreabă din câteva în câteva secunde).
//  2. Claude primește modelul trimis de școală, nota (ce trebuie să conțină) și documentele de bază ale proiectului:
//     PDF-urile ca documente, Word/Excel (.docx/.xlsx, .odt/.ods) ca text citit aici (server/office.js). Formatele
//     vechi (.doc/.xls) nu se pot citi: administratorul vede ce a rămas pe dinafară.
//  3. Răspunsul vine structurat (titlu + blocuri: titluri, paragrafe, liste, tabele) și devine un document Word,
//     pus ca CIORNĂ: „⬇️ Descarcă ciorna”, apoi „✅ Trimite școlii” (devine documentul gata) sau un fișier corectat.
// Fără cheia ANTHROPIC_API_KEY pe server nu se trimite nimic. Limite: o generare odată pe cerere, PRIMII_LIMITA_ZI pe zi.
const { db, one, all, run, log } = require('./db');
const { HttpError } = require('./auth');
const office = require('./office');

// Modelul: PRIMII_MODEL pe Render îl schimbă
const MODEL = process.env.PRIMII_MODEL || 'claude-opus-5-6';
const CU_REZERVA = !/haiku/.test(MODEL); // la refuz, serverul trece singur pe un model de rezervă (Haiku nu are)
const LIMITA_ZI = Number(process.env.PRIMII_LIMITA_ZI || 30); // generări pe zi, pe toată platforma
const TIMP_MAXIM = 3 * 60 * 1000; // după 3 minute, generarea se oprește cu un mesaj clar
const MAX_SIMULTAN = 3; // generări în lucru în același timp, pe tot serverul
// cât trimitem, cel mult (costul și limitele API-ului): textul citit din Word/Excel și PDF-urile, la un loc
const LIMITA_TEXT = 300_000; // caractere
const LIMITA_PDF = 15 * 1024 * 1024; // octeți
const MAX_FISIERE = 25;
const ACTIUNE_PORNITA = 'cerere de document PRIMII: generare cu AI pornită';

// coloanele ciornei și ale generării (adăugate pe rând, ca celelalte migrări)
{
  const are = db.prepare('PRAGMA table_info(primii_cereri)').all().map((c) => c.name);
  for (const [c, def] of [
    ['ciorna_nume', 'TEXT'],
    ['ciorna_mime', 'TEXT'],
    ['ciorna_marime', 'INTEGER NOT NULL DEFAULT 0'],
    ['ciorna_continut', 'BLOB'],
    ['ciorna_la', 'TEXT'],
    ['generare_stare', 'TEXT'], // null | lucru | gata | eroare
    ['generare_eroare', 'TEXT'],
    ['generare_la', 'TEXT'],
    ['generare_note', 'TEXT'], // JSON: observațiile lui Claude și ce a rămas pe dinafară
  ]) if (!are.includes(c)) db.exec(`ALTER TABLE primii_cereri ADD COLUMN ${c} ${def}`);
  // limita pe zi se numără din jurnal: indexul o ține rapidă și când jurnalul e mare
  db.exec('CREATE INDEX IF NOT EXISTS idx_log_actiune ON activity_log(action, created_at)');
  // o generare rămasă „în lucru” de dinainte de repornire nu mai continuă
  run("UPDATE primii_cereri SET generare_stare = 'eroare', generare_eroare = ? WHERE generare_stare = 'lucru'",
    'Generarea a fost întreruptă (serverul a repornit). Apăsați din nou „🤖 Generează cu AI”.');
}

let clientCurent = null;
/** Pentru teste: un client fals (null = cel adevărat, după cheie). */
const setClient = (c) => (clientCurent = c);
function client() {
  if (clientCurent) return clientCurent;
  if (!process.env.ANTHROPIC_API_KEY) return null;
  const Anthropic = require('@anthropic-ai/sdk');
  clientCurent = new Anthropic({ timeout: TIMP_MAXIM, maxRetries: 1 });
  return clientCurent;
}
const activa = () => Boolean(client());
const folositeAzi = () => one("SELECT COUNT(*) AS n FROM activity_log WHERE action = ? AND created_at >= date('now')", ACTIUNE_PORNITA).n;
const stareAI = () => ({ activ: activa(), limita: LIMITA_ZI, azi: folositeAzi() });

/** Tot ce primește Claude pentru o cerere: cererea, modelul trimis și documentele proiectului școlii (fără cele șterse). */
function materiale(cerereId) {
  const c = one('SELECT * FROM primii_cereri WHERE id = ? AND sters_la IS NULL', Number(cerereId));
  if (!c) throw new HttpError(404, 'Cererea nu există.');
  const { DOCUMENTE_CHEIE } = require('./routes/primii');
  const ordine = DOCUMENTE_CHEIE.map((d) => d.cheie);
  const documente = all('SELECT categorie, titlu, nume, mime, continut FROM primii_documente WHERE org_id = ? AND sters_la IS NULL ORDER BY id', c.org_id)
    .sort((a, b) => (ordine.indexOf(a.categorie) + 1 || 99) - (ordine.indexOf(b.categorie) + 1 || 99));
  return {
    cerere: { id: c.id, org_id: c.org_id, titlu: c.titlu, nota: c.nota },
    model: { nume: c.nume, mime: c.mime, continut: c.continut },
    documente,
  };
}

const extensie = (nume) => (String(nume).match(/\.([a-z0-9]+)$/i)?.[1] || '').toLowerCase();
const atribut = (s) => String(s).replace(/[<>"&\n]/g, ' ');

/** Blocurile pentru Claude (PDF ca document, Word/Excel ca text) și lista cu ce a rămas pe dinafară. */
async function pregatesteIntrarea(mat) {
  const { CATEGORII } = require('./routes/primii');
  const fisiere = [
    { rol: 'Modelul (draftul) trimis de școală pentru acest document', nume: mat.model.nume, continut: mat.model.continut },
    ...mat.documente.map((d) => ({ rol: `${CATEGORII[d.categorie] || 'Document al proiectului'}: ${d.titlu}`, nume: d.nume, continut: d.continut })),
  ];
  const blocuri = [];
  const lasate = [];
  let text = 0;
  let pdf = 0;
  let incluse = 0;
  for (const f of fisiere) {
    const ext = extensie(f.nume);
    const buf = Buffer.from(f.continut || []);
    if (!buf.length) continue;
    if (incluse >= MAX_FISIERE) {
      lasate.push(`${f.nume}: prea multe fișiere (cel mult ${MAX_FISIERE} la o generare)`);
      continue;
    }
    if (ext === 'pdf') {
      if (pdf + buf.length > LIMITA_PDF) {
        lasate.push(`${f.nume}: PDF-urile depășesc împreună ${LIMITA_PDF / 1048576} MB`);
        continue;
      }
      pdf += buf.length;
      incluse++;
      blocuri.push({ type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: buf.toString('base64') }, title: `${f.rol} (${f.nume})` });
      continue;
    }
    if (ext === 'doc' || ext === 'xls') {
      lasate.push(`${f.nume}: format vechi (.${ext}), nu se poate citi; cereți școlii varianta .docx, .xlsx sau PDF`);
      continue;
    }
    const citeste = { docx: office.textDocx, xlsx: office.textXlsx, odt: office.textOdf, ods: office.textOdf }[ext];
    if (!citeste) {
      lasate.push(`${f.nume}: tip necunoscut`);
      continue;
    }
    let t;
    try {
      t = await citeste(buf);
    } catch (e) {
      lasate.push(`${f.nume}: nu s-a putut citi (${e instanceof office.ZipEroare ? e.message : 'fișier deteriorat'})`);
      continue;
    }
    if (!t) {
      lasate.push(`${f.nume}: nu conține text`);
      continue;
    }
    const loc = LIMITA_TEXT - text;
    if (loc < 2000) {
      lasate.push(`${f.nume}: s-a atins limita de text (${LIMITA_TEXT.toLocaleString('ro-RO')} de caractere)`);
      continue;
    }
    if (t.length > loc) {
      lasate.push(`${f.nume}: doar primele ${loc.toLocaleString('ro-RO')} de caractere din ${t.length.toLocaleString('ro-RO')}`);
      t = `${t.slice(0, loc)}\n[… restul documentului nu a fost inclus]`;
    }
    text += t.length;
    incluse++;
    blocuri.push({ type: 'text', text: `<document nume="${atribut(f.nume)}" rol="${atribut(f.rol)}">\n${t}\n</document>` });
  }
  return { blocuri, lasate };
}

const SISTEM = `Ești asistentul echipei sKOOLplay pentru documentația proiectelor școlare din România finanțate prin PNRR, în special proiectul PRIMII (Programul național de reducere a abandonului școlar). Pregătești ciorna unui document cerut de o școală; ciorna o verifică un om din echipă înainte să ajungă la școală.

Reguli:
- Folosești doar faptele din documentele primite (modelul trimis de școală, contractul, anexele, bugetul, graficul de activități, cererea de finanțare și celelalte). Nu adaugi nimic din afara lor.
- Nu inventezi niciodată nume de persoane, sume, cifre, date calendaristice, numere de înregistrare, coduri, IBAN-uri, CUI-uri sau semnături. Unde lipsește o informație, scrii exact „[de completat]” (poți adăuga ce anume, de exemplu „[de completat: data aprobării]”).
- Urmezi structura și ordinea modelului trimis de școală (titlurile, secțiunile, tabelele, coloanele); completezi conținutul din documentele proiectului, conform notei școlii.
- Scrii în limba română, formal, ca într-un document oficial, cu diacritice corecte (ș, ț cu virgulă dedesubt; ă, â, î). Fără Markdown (fără asteriscuri sau diezi în text).
- Locurile pentru semnături și ștampile rămân cu „[de completat]” sau cu textul din model (de exemplu „Director,”), niciodată cu un nume ales de tine.
- În „observatii” scrii, pentru echipă, ce lipsește din documente, ce ai dedus și ce trebuie verificat înainte de trimitere. Nu le pui în document.
- Dacă documentele primite nu sunt suficiente, faci totuși ciorna după model, cu „[de completat]” peste tot unde lipsesc date, și explici în „observatii”.`;

// structura răspunsului: titlul documentului și blocurile, în ordine; fiecare bloc are toate câmpurile (cele nefolosite goale)
const SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['titlu', 'blocuri', 'observatii'],
  properties: {
    titlu: { type: 'string', description: 'Titlul documentului, ca în model.' },
    blocuri: {
      type: 'array',
      description: 'Conținutul documentului, în ordine.',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['tip', 'nivel', 'text', 'elemente', 'antet', 'randuri'],
        properties: {
          tip: { type: 'string', enum: ['titlu', 'paragraf', 'lista', 'lista_numerotata', 'tabel'], description: 'titlu = titlu de secțiune; lista = cu buline; tabel = antet + rânduri.' },
          nivel: { type: 'integer', description: 'La titlu: 1, 2 sau 3. La celelalte: 0.' },
          text: { type: 'string', description: 'Textul titlului sau al paragrafului; gol la liste și tabele.' },
          elemente: { type: 'array', items: { type: 'string' }, description: 'Elementele listei; gol în rest.' },
          antet: { type: 'array', items: { type: 'string' }, description: 'Capul de tabel; gol în rest.' },
          randuri: { type: 'array', items: { type: 'array', items: { type: 'string' } }, description: 'Rândurile tabelului (câte o celulă pe coloană); gol în rest.' },
        },
      },
    },
    observatii: { type: 'array', items: { type: 'string' }, description: 'Pentru echipă: date lipsă, presupuneri, ce trebuie verificat.' },
  },
};

const nevoieCheie = () => new HttpError(503, 'Generarea cu AI are nevoie de cheia ANTHROPIC_API_KEY pe server (o pune Flavian pe Render). Până atunci nu se trimite nimic; pregătiți documentul și încărcați-l cu „⬆️ Încarcă documentul gata”.');

const inCurs = new Set(); // generările care merg acum (promisiunile lor)
/** Pentru teste: așteaptă să se termine generările pornite. */
const toateGata = () => Promise.all([...inCurs]);

/** Pornește generarea pentru o cerere (doar administratorii; ruta o păzește). Răspunde imediat; lucrul merge în fundal. */
function porneste(cerereId, userId) {
  const c = one('SELECT id, org_id, titlu, stare, generare_stare, generare_la FROM primii_cereri WHERE id = ? AND sters_la IS NULL', Number(cerereId));
  if (!c) throw new HttpError(404, 'Cererea nu există.');
  if (!client()) throw nevoieCheie();
  if (folositeAzi() >= LIMITA_ZI) throw new HttpError(429, `S-a atins limita de ${LIMITA_ZI} generări pe zi (PRIMII_LIMITA_ZI). Încercați mâine sau pregătiți documentul manual.`);
  if (inCurs.size >= MAX_SIMULTAN) throw new HttpError(429, 'Se generează deja alte documente. Încercați din nou peste un minut.');
  // o singură generare odată pe cerere (una blocată de peste 5 minute se socotește oprită)
  const r = run(`UPDATE primii_cereri SET generare_stare = 'lucru', generare_eroare = NULL, generare_la = datetime('now'),
      stare = CASE stare WHEN 'trimis' THEN 'in_lucru' ELSE stare END, actualizat_la = datetime('now')
    WHERE id = ? AND sters_la IS NULL AND (generare_stare IS NULL OR generare_stare != 'lucru' OR generare_la < datetime('now', '-5 minutes'))`, c.id);
  if (!r.changes) throw new HttpError(409, 'Documentul acesta se generează deja. Așteptați să se termine.');
  log(userId, c.org_id, ACTIUNE_PORNITA, { document: c.titlu, model: MODEL });
  const lucru = genereaza(c.id, userId).finally(() => inCurs.delete(lucru));
  inCurs.add(lucru);
  return { stare: 'lucru' };
}

// cererea către Claude: cu modelul de rezervă la refuz, dacă se poate; altfel cererea simplă
let cuRezerva = CU_REZERVA;
async function cere(cl, params, signal) {
  if (cuRezerva) {
    const { betaJSONSchemaOutputFormat } = require('@anthropic-ai/sdk/helpers/beta/json-schema');
    try {
      return await cl.beta.messages.stream({
        ...params,
        output_config: { ...params.output_config, format: betaJSONSchemaOutputFormat(SCHEMA) },
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
      }, { signal }).finalMessage();
    } catch (e) {
      if (e?.status !== 400 || signal.aborted) throw e;
      cuRezerva = false; // contul nu are încă rezerva: cererile simple
    }
  }
  const { jsonSchemaOutputFormat } = require('@anthropic-ai/sdk/helpers/json-schema');
  return cl.messages.stream({ ...params, output_config: { ...params.output_config, format: jsonSchemaOutputFormat(SCHEMA) } }, { signal }).finalMessage();
}

function mesajEroare(e, oprit) {
  if (oprit) return 'Generarea a durat mai mult de 3 minute și a fost oprită. Încercați din nou (eventual cu mai puține documente) sau pregătiți documentul manual.';
  if (e instanceof HttpError) return e.message;
  if (e?.status === 401 || e?.status === 403) return 'Cheia ANTHROPIC_API_KEY de pe server nu este acceptată. Verificați-o pe Render.';
  if (e?.status === 429 || e?.status === 529) return 'Serviciul AI este ocupat acum. Încercați din nou peste câteva minute.';
  if (e?.status === 400 || e?.status === 413) return `Cererea nu a fost acceptată (de obicei, documentele sunt prea mari): ${String(e.message || '').slice(0, 300)}`;
  if (e?.status) return `Serviciul AI a răspuns cu o eroare (${e.status}). Încercați din nou mai târziu.`;
  return 'Nu s-a putut genera documentul (conexiune întreruptă sau răspuns neclar). Încercați din nou.';
}

/** Generarea propriu-zisă (în fundal): ciorna se salvează la cerere; erorile rămân scrise pentru administrator. */
async function genereaza(cerereId, userId) {
  const ctrl = new AbortController();
  let oprit = false;
  const ceas = setTimeout(() => {
    oprit = true;
    ctrl.abort();
  }, TIMP_MAXIM);
  let titlu = '';
  let orgId = null;
  try {
    const cl = client();
    if (!cl) throw nevoieCheie();
    const mat = materiale(cerereId);
    titlu = mat.cerere.titlu;
    orgId = mat.cerere.org_id;
    const { blocuri, lasate } = await pregatesteIntrarea(mat);
    const extModel = extensie(mat.model.nume);
    const cerinta = `Documentul cerut de școală: „${mat.cerere.titlu}”.\n`
      + `Ce trebuie să conțină (nota școlii): ${mat.cerere.nota ? mat.cerere.nota : '(școala nu a scris o notă)'}\n\n`
      + (lasate.length ? `Nu au putut fi incluse: ${lasate.join('; ')}.\n\n` : '')
      + 'Pregătește ciorna documentului după modelul trimis de școală, folosind doar datele din documentele de mai sus.';
    const params = {
      model: MODEL,
      max_tokens: 32000,
      system: SISTEM,
      output_config: { effort: 'medium' },
      messages: [{ role: 'user', content: [...blocuri, { type: 'text', text: cerinta }] }],
    };
    const raspuns = await Promise.race([
      cere(cl, params, ctrl.signal),
      new Promise((_, nu) => ctrl.signal.addEventListener('abort', () => nu(new Error('oprit')), { once: true })),
    ]);
    if (raspuns.stop_reason === 'refusal') throw new HttpError(422, 'Serviciul AI a refuzat să genereze acest document. Pregătiți-l manual.');
    if (raspuns.stop_reason === 'max_tokens') throw new HttpError(422, 'Documentul a ieșit prea lung și s-a oprit la jumătate. Încercați din nou sau împărțiți cererea.');
    if (raspuns.stop_reason === 'schema_enforcement_failed') throw new HttpError(422, 'Răspunsul nu a avut forma așteptată. Încercați din nou.');
    const doc = raspuns.parsed_output;
    if (!doc || !Array.isArray(doc.blocuri) || !doc.blocuri.length) throw new HttpError(422, 'Răspunsul a venit gol. Încercați din nou.');
    const fisier = office.construiesteDocx(doc);
    const nume = `${String(doc.titlu || titlu).replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_').trim().slice(0, 110) || 'Document'}.docx`;
    const note = {
      observatii: (Array.isArray(doc.observatii) ? doc.observatii : []).map(String).slice(0, 30),
      lasate,
      ...(['xlsx', 'xls', 'ods'].includes(extModel) ? { foaie: 'Modelul este o foaie de calcul; ciorna este deocamdată un document Word (tabelele se pot copia în Excel).' } : {}),
    };
    const u = raspuns.usage || {};
    const tokeni = { intrare: (u.input_tokens || 0) + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0), iesire: u.output_tokens || 0 };
    run(`UPDATE primii_cereri SET ciorna_nume = ?, ciorna_mime = ?, ciorna_marime = ?, ciorna_continut = ?, ciorna_la = datetime('now'),
        generare_stare = 'gata', generare_eroare = NULL, generare_note = ? WHERE id = ? AND sters_la IS NULL`,
      nume, office.MIME_DOCX, fisier.length, fisier, JSON.stringify(note), cerereId);
    log(userId, orgId, 'cerere de document PRIMII: ciornă generată cu AI', { document: titlu, model: raspuns.model || MODEL, tokeni, lasate: lasate.length });
  } catch (e) {
    const mesaj = mesajEroare(e, oprit);
    if (!(e instanceof HttpError) && !oprit) console.error('PRIMII, generarea cu AI:', e?.status || '', e?.message || e);
    run("UPDATE primii_cereri SET generare_stare = 'eroare', generare_eroare = ? WHERE id = ?", mesaj, cerereId);
    log(userId, orgId, 'cerere de document PRIMII: generare cu AI eșuată', { document: titlu, eroare: mesaj.slice(0, 200) });
  } finally {
    clearTimeout(ceas);
  }
}

/** Ce vede administratorul despre ciornă și generare (școala nu primește niciodată aceste câmpuri). */
function pentruAdmin(c) {
  let note = null;
  try {
    note = c.generare_note ? JSON.parse(c.generare_note) : null;
  } catch {
    note = null;
  }
  return {
    ciorna: c.ciorna_nume ? { nume: c.ciorna_nume, marime: c.ciorna_marime, la: c.ciorna_la } : null,
    generare: c.generare_stare ? { stare: c.generare_stare, eroare: c.generare_eroare || null, la: c.generare_la, note } : null,
  };
}

module.exports = { MODEL, LIMITA_ZI, TIMP_MAXIM, SCHEMA, SISTEM, setClient, activa, stareAI, materiale, pregatesteIntrarea, porneste, genereaza, toateGata, pentruAdmin };
