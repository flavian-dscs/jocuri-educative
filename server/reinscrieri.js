'use strict';
// 🔁 Reînscrierile pentru anul școlar următor (Flavian, 01.01.2027: „da, o pornește centrul”), la grădinițe (de stat și
// private) și la after-school.
//
// - Directorul sau secretariatul (la after-school: administratorul sau recepția) deschide „🔁 Reînscrieri 2027–2028”,
//   alege termenul (ultima zi de răspuns), un mesaj scurt (opțional) și grupele, apoi apasă „Trimite familiilor”.
//   O singură campanie pe centru și pe an școlar; se poate închide mai devreme, iar termenul se poate prelungi (o campanie
//   închisă se redeschide cu un termen nou).
// - Familiile primesc vestea pe canalele pe care le au deja (lista de pe pagina copilului, telefonul abonat, rezumatul de
//   seară pe email), prin server/notificari-familii.js, felul „🔁 Reînscrierea” (familia îl poate opri, ca pe celelalte).
//   Pe pagina copilului: „✅ Da, rămâne” / „👋 Nu, pleacă la sfârșitul anului” și o notiță (opțional); răspunsul se poate
//   schimba până la termen. La grădinița de stat, și „Cererea de reînscriere” de tipărit, completată cu numele copilului,
//   grupa și anul (fără CNP și fără adresă: dacă grădinița le cere, familia le scrie de mână, pe hârtie).
// - Centrul vede tabelul pe grupe (✅ rămân / 👋 pleacă / ⏳ fără răspuns), trimite „✉️ Amintește celor fără răspuns”
//   (cel mult o dată pe zi), tipărește sau descarcă tabelul pentru Excel și vede câte locuri se eliberează în fiecare grupă
//   (cu trimitere la lista de așteptare, acolo unde există înscrierile online).
// - Cine a răspuns „pleacă” are eticheta „👋 Pleacă la sfârșitul anului” la grupă, la „👧 Copiii”; nu se șterge nimic
//   singur: centrul scoate copilul când pleacă, cu „🗑️ A plecat din grădiniță” (la grădiniță, cu arhiva de la
//   „📦 Copiii plecați”, ca până acum). Răspunsurile unui copil scos se șterg odată cu el.
// - Păstrarea: campania și răspunsurile se șterg singure la 6 luni după termen (ca cererile de înscriere).
const { db, all, one, run, tx, log } = require('./db');
const { HttpError } = require('./auth');
const G = require('./gradinita');
const NF = require('./notificari-familii');
const CSV = require('./csv');

db.exec(`
CREATE TABLE IF NOT EXISTS gr_reinscrieri (
  id           INTEGER PRIMARY KEY,
  org_id       INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  an           TEXT NOT NULL,
  termen       TEXT NOT NULL,
  mesaj        TEXT NOT NULL DEFAULT '',
  grupe_json   TEXT NOT NULL DEFAULT '[]',
  pornita_de   INTEGER REFERENCES users(id) ON DELETE SET NULL,
  pornita_la   TEXT NOT NULL DEFAULT (datetime('now')),
  inchisa_la   TEXT,
  amintire_zi  TEXT,
  amintiri     INTEGER NOT NULL DEFAULT 0,
  UNIQUE (org_id, an)
);
CREATE TABLE IF NOT EXISTS gr_reinscriere_raspunsuri (
  campanie_id  INTEGER NOT NULL REFERENCES gr_reinscrieri(id) ON DELETE CASCADE,
  copil_id     INTEGER NOT NULL REFERENCES gr_copii(id) ON DELETE CASCADE,
  raspuns      TEXT NOT NULL CHECK (raspuns IN ('ramane','pleaca')),
  nota         TEXT NOT NULL DEFAULT '',
  de_centru    INTEGER REFERENCES users(id) ON DELETE SET NULL,
  la           TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (campanie_id, copil_id)
);
CREATE INDEX IF NOT EXISTS idx_gr_reinscriere_copil ON gr_reinscriere_raspunsuri(copil_id);
`);

const LUNI_PASTRARE = 6; // după termen
const MAX_MESAJ = 300;
const MAX_NOTA = 300;
const RASPUNSURI = { ramane: '✅ Rămâne', pleaca: '👋 Pleacă la sfârșitul anului' };
const ETICHETA_PLEACA = '👋 Pleacă la sfârșitul anului (reînscriere)';

const eAS = (g) => (g.tip || g.type) === 'after_school';
const txt = (g, s) => (eAS(g) ? G.textAS(s) : s);
const dataRo = (z) => `${z.slice(8, 10)}.${z.slice(5, 7)}.${z.slice(0, 4)}`;
const anText = (an) => String(an).replace('-', '–');
/** Anul școlar următor celui al zilei: din septembrie, anul de după („2027-2028” pentru 01.01.2027 și pentru 15.06.2027). */
function anUrmator(zi = G.azi()) {
  const y = Number(zi.slice(0, 4));
  const start = Number(zi.slice(5, 7)) >= 9 ? y + 1 : y;
  return { an: `${start}-${start + 1}`, acum: `${start - 1}-${start}`, start, ultimaZi: `${start}-08-31` };
}
const json = (s, d) => { try { return JSON.parse(s); } catch { return d; } };
const areCnp = (s) => /(^|\D)[1-9]\d{12}(\D|$)/.test(String(s).replace(/[\s.-]/g, ''));

// ---------------------------------------------------------------- campania
const campanie = (orgId, an = anUrmator().an) => one('SELECT * FROM gr_reinscrieri WHERE org_id = ? AND an = ?', orgId, an);
const deschisa = (c, zi = G.azi()) => !!c && !c.inchisa_la && zi <= c.termen;
const grupeIds = (c) => json(c.grupe_json, []).map(Number).filter(Number.isInteger);
/** Grupele campaniei (toate grupele active, dacă nu s-au ales anume). */
function grupeCampanie(orgId, c) {
  const ids = c ? grupeIds(c) : [];
  return all(`SELECT * FROM gr_grupe WHERE org_id = ? AND activ = 1 ORDER BY ${G.ORDINE_GRUPE()}`, orgId).filter((x) => !ids.length || ids.includes(x.id));
}
const inCampanie = (c, copil) => !!copil.grupa_id && (!grupeIds(c).length || grupeIds(c).includes(copil.grupa_id));

function termenValid(t, zi = G.azi()) {
  const termen = String(t || '');
  if (!G.eData(termen)) throw new HttpError(400, 'Alegeți termenul: ultima zi în care familiile pot răspunde.');
  if (termen < zi) throw new HttpError(400, 'Termenul nu poate fi în trecut.');
  const u = anUrmator(zi).ultimaZi;
  if (termen > u) throw new HttpError(400, `Termenul e cel târziu pe ${dataRo(u)}, înainte să înceapă anul școlar.`);
  return termen;
}

// ---------------------------------------------------------------- 🔔 vestea pentru familii (pagina copilului, telefonul, emailul de seară)
function anunta(g, c, copii, fel) {
  const a = anText(c.an);
  const baza = fel === 'amintire' ? `${c.id}:amintire:${G.azi()}` : fel === 'termen' ? `${c.id}:termen:${c.termen}` : `${c.id}:start`;
  let n = 0;
  for (const k of copii) {
    const titlu = fel === 'amintire' ? `🔁 Amintire: reînscrierea lui ${k.prenume} pentru ${a}` : fel === 'termen' ? `🔁 Reînscrierea pentru ${a}: termen nou` : `🔁 Reînscrieți pe ${k.prenume} pentru anul școlar ${a}?`;
    const text = txt(g, `Răspundeți până pe ${dataRo(c.termen)}, pe pagina copilului: rămâne sau pleacă la sfârșitul anului.${c.mesaj && fel === 'start' ? ` ${c.mesaj}` : ''}`);
    if (NF.adauga(NF.pentruCopil(k.id), 'reinscriere', { cheie: `reinscriere:${baza}:${k.id}`, titlu, text, ancora: 'reinscriere' })?.noua) n++;
  }
  return n;
}
const copiiCampanie = (orgId, c) => grupeCampanie(orgId, c).flatMap((gr) => G.copiiGrupei(gr.id));
const raspunsuri = (c) => new Map(all('SELECT * FROM gr_reinscriere_raspunsuri WHERE campanie_id = ?', c.id).map((r) => [r.copil_id, r]));
const faraRaspuns = (g, c) => { const r = raspunsuri(c); return copiiCampanie(g.id, c).filter((k) => !r.has(k.id)); };

/** „Trimite familiilor”: pornește campania anului următor și anunță familiile grupelor alese. */
function porneste(user, g, b = {}) {
  const { an } = anUrmator();
  if (campanie(g.id, an)) throw new HttpError(409, `Reînscrierile pentru ${anText(an)} sunt deja pornite. Puteți prelungi termenul sau le puteți închide.`);
  const termen = termenValid(b.termen);
  const mesaj = G.curat(b.mesaj, MAX_MESAJ + 1);
  if (mesaj.length > MAX_MESAJ) throw new HttpError(400, `Mesajul are cel mult ${MAX_MESAJ} de caractere.`);
  if (areCnp(mesaj)) throw new HttpError(400, 'Mesajul nu trebuie să conțină un CNP.');
  const toate = all('SELECT id FROM gr_grupe WHERE org_id = ? AND activ = 1', g.id).map((x) => x.id);
  let grupe = Array.isArray(b.grupe) ? [...new Set(b.grupe.map(Number))] : [];
  if (grupe.some((id) => !toate.includes(id))) throw new HttpError(400, txt(g, 'Una dintre grupele alese nu este a grădiniței.'));
  if (Array.isArray(b.grupe) && !grupe.length) throw new HttpError(400, 'Alegeți cel puțin o grupă.');
  if (grupe.length === toate.length) grupe = []; // toate grupele (și cele făcute mai târziu)
  const id = Number(run('INSERT INTO gr_reinscrieri (org_id, an, termen, mesaj, grupe_json, pornita_de) VALUES (?, ?, ?, ?, ?, ?)', g.id, an, termen, mesaj, JSON.stringify(grupe), user?.id ?? null).lastInsertRowid);
  const c = one('SELECT * FROM gr_reinscrieri WHERE id = ?', id);
  const copii = copiiCampanie(g.id, c);
  anunta(g, c, copii, 'start');
  log(user?.id ?? null, g.id, 'reînscrieri pornite', { an, termen, grupe: grupe.length || 'toate', copii: copii.length });
  return { anuntati: copii.length };
}

/** Prelungește (sau scurtează) termenul, redeschide o campanie închisă ori o închide mai devreme. */
function schimba(user, g, b = {}) {
  const c = campanie(g.id);
  if (!c) throw new HttpError(404, 'Reînscrierile pentru anul următor nu sunt pornite.');
  if (b.inchide) {
    if (c.inchisa_la) throw new HttpError(409, 'Reînscrierile sunt deja închise.');
    run("UPDATE gr_reinscrieri SET inchisa_la = datetime('now') WHERE id = ?", c.id);
    log(user.id, g.id, 'reînscrieri închise mai devreme', { an: c.an });
    return { inchisa: true };
  }
  const termen = termenValid(b.termen);
  if (termen === c.termen && !c.inchisa_la) throw new HttpError(400, 'Alegeți o zi diferită de termenul de acum.');
  run('UPDATE gr_reinscrieri SET termen = ?, inchisa_la = NULL WHERE id = ?', termen, c.id);
  const nou = one('SELECT * FROM gr_reinscrieri WHERE id = ?', c.id);
  const n = anunta(g, nou, faraRaspuns(g, nou), 'termen'); // doar cei care n-au răspuns încă află de termenul nou
  log(user.id, g.id, 'reînscrieri: termen nou', { an: c.an, termen, anuntati: n });
  return { termen, anuntati: n };
}

/** „✉️ Amintește celor fără răspuns”: cel mult o dată pe zi, doar cât campania e deschisă. */
function aminteste(user, g) {
  const c = campanie(g.id);
  if (!c) throw new HttpError(404, 'Reînscrierile pentru anul următor nu sunt pornite.');
  if (!deschisa(c)) throw new HttpError(409, 'Reînscrierile sunt închise: termenul a trecut. Prelungiți termenul ca să mai trimiteți o amintire.');
  const zi = G.azi();
  if (c.amintire_zi === zi) throw new HttpError(429, 'Ați trimis deja amintirea azi. O puteți trimite din nou mâine.');
  const fara = faraRaspuns(g, c);
  if (!fara.length) throw new HttpError(400, 'Toate familiile au răspuns: nu e nimeni de amintit.');
  run('UPDATE gr_reinscrieri SET amintire_zi = ?, amintiri = amintiri + 1 WHERE id = ?', zi, c.id);
  const n = anunta(g, c, fara, 'amintire');
  log(user.id, g.id, 'reînscrieri: amintire trimisă', { an: c.an, familii: fara.length });
  return { familii: fara.length, anuntati: n };
}

function salveazaRaspuns(c, copilId, b, userId = null) {
  if (b.raspuns === '' || b.raspuns == null) {
    if (userId == null) throw new HttpError(400, 'Alegeți „Da, rămâne” sau „Nu, pleacă”.');
    return run('DELETE FROM gr_reinscriere_raspunsuri WHERE campanie_id = ? AND copil_id = ?', c.id, copilId);
  }
  if (!RASPUNSURI[b.raspuns]) throw new HttpError(400, 'Alegeți „Da, rămâne” sau „Nu, pleacă”.');
  const nota = G.curat(b.nota, MAX_NOTA + 1);
  if (nota.length > MAX_NOTA) throw new HttpError(400, `Notița are cel mult ${MAX_NOTA} de caractere.`);
  if (areCnp(nota)) throw new HttpError(400, 'Vă rugăm să nu scrieți CNP-ul: nu e nevoie de el pentru reînscriere.');
  run(`INSERT INTO gr_reinscriere_raspunsuri (campanie_id, copil_id, raspuns, nota, de_centru) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT (campanie_id, copil_id) DO UPDATE SET raspuns = excluded.raspuns, nota = excluded.nota, de_centru = excluded.de_centru, la = datetime('now')`, c.id, copilId, b.raspuns, nota, userId);
}
/** Centrul notează răspunsul spus de familie (la telefon, la ușă); gol = fără răspuns. Se poate și după termen. */
function noteazaDeCentru(user, g, copilId, b = {}) {
  const c = campanie(g.id);
  if (!c) throw new HttpError(404, 'Reînscrierile pentru anul următor nu sunt pornite.');
  const k = one('SELECT * FROM gr_copii WHERE id = ? AND org_id = ? AND activ = 1', Number(copilId), g.id);
  if (!k || !inCampanie(c, k)) throw new HttpError(404, txt(g, 'Copilul nu este într-o grupă din reînscrieri.'));
  salveazaRaspuns(c, k.id, b, user.id);
  log(user.id, g.id, 'reînscriere: răspuns notat de centru', { copil: k.id, raspuns: b.raspuns || '' });
}

// ---------------------------------------------------------------- pagina centrului
function situatie(g) {
  curata();
  const u = anUrmator();
  const c = campanie(g.id, u.an);
  const toate = all(`SELECT id, nume, nivel FROM gr_grupe WHERE org_id = ? AND activ = 1 ORDER BY ${G.ORDINE_GRUPE()}`, g.id);
  const baza = { an: u.an, an_text: anText(u.an), acum: anText(u.acum), azi: G.azi(), ultima_zi: u.ultimaZi, luni_pastrare: LUNI_PASTRARE, raspunsuri: RASPUNSURI, toate_grupele: toate,
    inscrieri: require('./inscrieri').are(g) ? { asteptare: one("SELECT COUNT(*) AS n FROM gr_inscrieri WHERE org_id = ? AND stare = 'asteptare'", g.id).n, deschise: one("SELECT COUNT(*) AS n FROM gr_inscrieri WHERE org_id = ? AND stare IN ('noua','contactata')", g.id).n } : null };
  if (!c) return { ...baza, campanie: null };
  const r = raspunsuri(c);
  const locuriGrupe = new Map(all('SELECT id, locuri FROM gr_grupe WHERE org_id = ?', g.id).map((x) => [x.id, x.locuri]));
  const grupe = grupeCampanie(g.id, c).map((gr) => {
    const copii = G.copiiGrupei(gr.id).map((k) => {
      const x = r.get(k.id);
      return { id: k.id, prenume: k.prenume, nume: k.nume, raspuns: x?.raspuns || null, nota: x?.nota || '', la: x?.la || null, de_centru: !!x?.de_centru };
    });
    const pleaca = copii.filter((k) => k.raspuns === 'pleaca').length;
    return { id: gr.id, nume: gr.nume, nivel: gr.nivel, copii, ramane: copii.filter((k) => k.raspuns === 'ramane').length, pleaca, fara: copii.filter((k) => !k.raspuns).length, locuri: locuriGrupe.get(gr.id) ?? null, se_elibereaza: pleaca };
  });
  const sum = (k) => grupe.reduce((n, x) => n + x[k], 0);
  return {
    ...baza,
    campanie: {
      id: c.id, termen: c.termen, mesaj: c.mesaj, grupe_alese: grupeIds(c), pornita_la: c.pornita_la, inchisa_la: c.inchisa_la, deschisa: deschisa(c),
      amintire_zi: c.amintire_zi, amintiri: c.amintiri, poate_aminti: deschisa(c) && c.amintire_zi !== G.azi() && sum('fara') > 0, se_sterge_la: addLuni(c.termen, LUNI_PASTRARE),
    },
    grupe, total: { copii: sum('ramane') + sum('pleaca') + sum('fara'), ramane: sum('ramane'), pleaca: sum('pleaca'), fara: sum('fara') },
  };
}
function addLuni(zi, n) {
  const [y, m, d] = zi.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1 + n, 1));
  const ultima = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
  t.setUTCDate(Math.min(d, ultima));
  return t.toISOString().slice(0, 10);
}
/** Tabelul pentru Excel: grupa, copilul, răspunsul, notița, data răspunsului. */
function csv(g) {
  const s = situatie(g);
  if (!s.campanie) throw new HttpError(404, 'Reînscrierile pentru anul următor nu sunt pornite.');
  const rows = [[txt(g, 'Grupa'), 'Prenumele', 'Numele', 'Răspunsul', 'Notița familiei', 'Data răspunsului', 'Notat de']];
  for (const gr of s.grupe) for (const k of gr.copii) rows.push([gr.nume, k.prenume, k.nume, k.raspuns ? RASPUNSURI[k.raspuns] : '⏳ Fără răspuns', k.nota, k.la ? dataRo(k.la.slice(0, 10)) : '', k.raspuns ? (k.de_centru ? txt(g, 'grădinița') : 'familia') : '']);
  rows.push([], [`Reînscrieri ${s.an_text}: ${s.total.ramane} rămân, ${s.total.pleaca} pleacă, ${s.total.fara} fără răspuns. Termen: ${dataRo(s.campanie.termen)}.`]);
  return { nume: `reinscrieri-${s.an}.csv`, text: CSV.csv(rows) };
}
/** Prima pagină și meniul: anul, dacă e deschisă și câte familii n-au răspuns. */
function rezumat(g) {
  const c = campanie(g.id);
  return { an: anUrmator().an, stare: !c ? 'nepornita' : deschisa(c) ? 'deschisa' : 'inchisa', fara: c && deschisa(c) ? faraRaspuns(g, c).length : 0 };
}
/** La „👧 Copiii” grupei: copiii care au răspuns „pleacă” (eticheta din tabel). */
function eticheteGrupa(orgId, grupaId) {
  const c = campanie(orgId);
  if (!c) return new Map();
  return new Map(all("SELECT r.copil_id FROM gr_reinscriere_raspunsuri r JOIN gr_copii k ON k.id = r.copil_id WHERE r.campanie_id = ? AND r.raspuns = 'pleaca' AND k.grupa_id = ?", c.id, grupaId).map((x) => [x.copil_id, ETICHETA_PLEACA]));
}

// ---------------------------------------------------------------- pagina familiei
/** Ce vede familia: null dacă nu e nicio campanie pentru grupa copilului. */
function pentruParinte(k) {
  const c = campanie(k.org_id);
  if (!c || !inCampanie(c, k)) return null;
  const r = one('SELECT * FROM gr_reinscriere_raspunsuri WHERE campanie_id = ? AND copil_id = ?', c.id, k.id);
  const o = one('SELECT type, privat FROM organizations WHERE id = ?', k.org_id);
  const gr = one('SELECT nume, program FROM gr_grupe WHERE id = ?', k.grupa_id);
  const stat = o.type === 'gradinita' && !o.privat;
  return {
    an: c.an, an_text: anText(c.an), acum: anText(anUrmator().acum), termen: c.termen, mesaj: c.mesaj, deschisa: deschisa(c),
    raspuns: r?.raspuns || null, nota: r?.nota || '', la: r?.la || null, de_centru: !!r?.de_centru, raspunsuri: RASPUNSURI,
    // 🖨️ grădinița de stat: cererea de tipărit, cu datele pe care le avem (fără CNP, fără adresă)
    cerere: stat ? { copil: `${k.prenume} ${k.nume || ''}`.trim(), grupa: gr?.nume || '', program: G.PROGRAME[gr?.program] || '', gradinita: k.gradinita } : null,
  };
}
/** Răspunsul familiei: doar pentru copilul ei, doar cât campania e deschisă (până la termen, inclusiv). */
function raspundeFamilie(k, b = {}) {
  const c = campanie(k.org_id);
  if (!c || !inCampanie(c, k)) throw new HttpError(404, txt(k, 'Grădinița nu a pornit reînscrierile pentru grupa copilului.'));
  if (!deschisa(c)) throw new HttpError(409, txt(k, `Termenul pentru răspuns a trecut (${dataRo(c.termen)}). Vorbiți direct cu grădinița.`));
  salveazaRaspuns(c, k.id, b, null);
  log(null, k.org_id, 'reînscriere: răspunsul familiei', { copil: k.id, raspuns: b.raspuns });
  return pentruParinte(k);
}

// ---------------------------------------------------------------- 🧹 păstrarea
/** Campania și răspunsurile se șterg la 6 luni după termen. Rulează la 12 ore și la fiecare deschidere a paginii. */
function curata(zi = G.azi()) {
  const vechi = all('SELECT id, termen FROM gr_reinscrieri').filter((c) => addLuni(c.termen, LUNI_PASTRARE) < zi).map((c) => c.id);
  for (const id of vechi) run('DELETE FROM gr_reinscrieri WHERE id = ?', id);
  return vechi.length;
}

// ---------------------------------------------------------------- 🧪 centrele demo: o campanie în curs, cu răspunsuri amestecate
const NOTE_DEMO = ['Din septembrie vine doar până la ora 16.', 'Ne mutăm în alt oraș din vară.'];
function demo(org) {
  run('DELETE FROM gr_reinscrieri WHERE org_id = ?', org.id);
  const zi = G.azi();
  const u = anUrmator(zi);
  const termen = [G.ziPlus(zi, 14), u.ultimaZi].sort()[0];
  // la grădiniță, fără grupa mare (copiii ei merg la școală), ca la pornirea din portal
  const grupe = org.type === 'gradinita' || org.tip === 'gradinita' ? all("SELECT id FROM gr_grupe WHERE org_id = ? AND activ = 1 AND nivel != 'mare' ORDER BY id", org.id).map((x) => x.id) : [];
  const id = Number(run("INSERT INTO gr_reinscrieri (org_id, an, termen, mesaj, grupe_json, pornita_la) VALUES (?, ?, ?, ?, ?, datetime('now', '-3 days'))", org.id, u.an, termen,
    'Vă rugăm să ne spuneți dacă rămâneți și anul viitor, ca să știm câte locuri oferim copiilor de pe lista de așteptare. Mulțumim!', JSON.stringify(grupe)).lastInsertRowid);
  const copii = all(`SELECT id FROM gr_copii WHERE org_id = ? AND activ = 1 AND grupa_id IS NOT NULL${grupe.length ? ` AND grupa_id IN (${grupe.join(',')})` : ''} ORDER BY id`, org.id);
  copii.forEach((k, i) => {
    const f = i % 6; // 0–2 rămân, 3 pleacă, 4–5 fără răspuns
    if (f > 3) return;
    const raspuns = f === 3 ? 'pleaca' : 'ramane';
    const nota = raspuns === 'pleaca' ? (i % 12 === 3 ? NOTE_DEMO[1] : '') : (i % 12 === 1 ? NOTE_DEMO[0] : '');
    run("INSERT INTO gr_reinscriere_raspunsuri (campanie_id, copil_id, raspuns, nota, la) VALUES (?, ?, ?, ?, datetime('now', ?))", id, k.id, raspuns, nota, `-${1 + (i % 3)} days`);
  });
  return id;
}

module.exports = {
  LUNI_PASTRARE, RASPUNSURI, ETICHETA_PLEACA, anUrmator, addLuni, campanie, deschisa, porneste, schimba, aminteste, noteazaDeCentru,
  situatie, csv, rezumat, eticheteGrupa, pentruParinte, raspundeFamilie, curata, demo,
};
