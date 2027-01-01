'use strict';
// 📦 Cât păstrăm observațiile, fișele de apreciere și ciornele raportului unui copil plecat din grădiniță
// (decizia lui Flavian din 01.01.2027: „se șterg doar după ce familiei și grădiniței li s-a spus să-și salveze arhiva”).
//
// - „🗑️ A plecat din grădiniță”: dacă copilul nu are observații, fișe sau ciorne (și la after-school, unde nu există), se
//   șterge tot, ca până acum. Altfel copilul trece la „📦 Copiii plecați”: linkul părintelui arată doar pagina arhivei, iar
//   în portal copilul nu mai apare nicăieri. Prezența, cererile, alergiile, plățile și restul se șterg pe loc, ca înainte;
//   rămân doar observațiile, fișele, ciornele, răspunsurile la acorduri (istoricul), fotografiile lui din album și 🩹 incidentele
//   notate pentru el (registrul incidentelor, gradinita-sanatate.js). Medicamentele se șterg pe loc.
// - Data ștergerii: 1 septembrie de după sfârșitul anului școlar următor plecării (plecat în iunie 2027 → anul următor se
//   termină pe 31.08.2028 → se șterg pe 01.09.2028). Se vede pe pagina familiei și la „📦 Copiii plecați”.
// - Anunțul: cu 45 de zile înainte, familia primește emailul (dacă a lăsat o adresă) și directorii grădiniței un email cu
//   lista; pagina familiei și „📦 Copiii plecați” arată data de la început. Ștergerea se face doar după cel puțin 30 de zile
//   de la anunț: dacă anunțul a plecat târziu, data se mută.
// - Arhiva (📦, un .zip cu o pagină de citit și tipărit și datele în JSON): familia o descarcă de pe linkul ei (fișele,
//   ciornele, observațiile scrise doar despre copilul ei, fotografiile în care e bifat); directorul o descarcă pentru un copil
//   sau pentru toți (cu toate observațiile). Directorul poate șterge mai devreme, de exemplu la cererea familiei.
const { db, all, one, run, tx, log } = require('./db');
const { HttpError } = require('./auth');
const G = require('./gradinita');
const O = require('./gradinita-observatii');
const AL = require('./gradinita-album');
const { scrieZip } = require('./office');

db.exec(`
CREATE TABLE IF NOT EXISTS gr_plecati (
  copil_id    INTEGER PRIMARY KEY REFERENCES gr_copii(id) ON DELETE CASCADE,
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  grupa       TEXT NOT NULL DEFAULT '',
  plecat_la   TEXT NOT NULL,
  sterge_dupa TEXT NOT NULL,
  email       TEXT NOT NULL DEFAULT '',
  aviz_la     TEXT,
  aviz_email  INTEGER NOT NULL DEFAULT 0,
  de          INTEGER REFERENCES users(id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS idx_gr_plecati ON gr_plecati(org_id);
`);

const ZILE_AVIZ = 45; // anunțul pleacă cu 45 de zile înainte
const MIN_ZILE_AVIZ = 30; // și se șterge abia la cel puțin 30 de zile după anunț
// tabelele care rămân cât copilul e la „📦 Copiii plecați” (restul se golesc la plecare, ca înainte)
const PASTRATE = new Set(['gr_observatie_copii', 'gr_fisa', 'gr_raport_ciorna', 'gr_acord_raspunsuri', 'gr_album_copii', 'gr_plecati', 'gr_incident_copii']);
const SAN = () => require('./gradinita-sanatate'); // 🩹 registrul incidentelor

/** 1 septembrie de după anul școlar următor celui în care a plecat copilul. */
function stergeDupa(zi) {
  const y = Number(zi.slice(0, 4));
  return Number(zi.slice(5, 7)) >= 9 ? `${y + 2}-09-01` : `${y + 1}-09-01`;
}
/** Data ștergerii: cea calculată, dar nu mai devreme de 30 de zile de la anunț. */
function dataStergerii(r) {
  if (!r.aviz_la) return r.sterge_dupa;
  const min = G.ziPlus(r.aviz_la, MIN_ZILE_AVIZ);
  return min > r.sterge_dupa ? min : r.sterge_dupa;
}
const dataRo = (z) => `${z.slice(8, 10)}.${z.slice(5, 7)}.${z.slice(0, 4)}`;
const numar = (copilId) => ({
  observatii: one('SELECT COUNT(*) AS n FROM gr_observatie_copii WHERE copil_id = ?', copilId).n,
  fise: one('SELECT COUNT(*) AS n FROM gr_fisa WHERE copil_id = ?', copilId).n,
  ciorne: one('SELECT COUNT(*) AS n FROM gr_raport_ciorna WHERE copil_id = ?', copilId).n,
  incidente: SAN().numarIncidente(copilId),
});
const areArhiva = (copilId) => Object.values(numar(copilId)).some(Boolean);

/** Adresa la care anunțăm familia: cea confirmată pe pagina ei (dacă n-a ales „Deloc”) sau cea din cererea de înscriere. */
function emailFamilie(copilId) {
  const r = one("SELECT email FROM nf_email WHERE familie = ? AND confirmat_la IS NOT NULL AND mod != 'nu'", `c:${copilId}`);
  if (r?.email) return r.email;
  try { return one("SELECT email FROM gr_inscrieri WHERE copil_id = ? AND email != '' ORDER BY id DESC LIMIT 1", copilId)?.email || ''; } catch { return ''; }
}
/** Tabelele legate de copil (citite din baza de date, ca să le prindă și pe cele adăugate mai târziu). */
function legaturi() {
  const r = [];
  for (const t of all("SELECT name FROM sqlite_master WHERE type = 'table'")) {
    for (const fk of all(`PRAGMA foreign_key_list("${t.name.replace(/"/g, '')}")`)) if (fk.table === 'gr_copii') r.push({ tabel: t.name, col: fk.from, la: fk.on_delete });
  }
  return r;
}
const nfStergeFamilia = (copilId) => { for (const t of ['nf_notificari', 'nf_push', 'nf_preferinte', 'nf_email']) { try { run(`DELETE FROM ${t} WHERE familie = ?`, `c:${copilId}`); } catch { /* tabelul nu există */ } } };
/** Șterge copilul de tot (cu observațiile scrise doar despre el). */
function stergeTot(copilId) {
  return tx(() => {
    run('DELETE FROM gr_observatii WHERE id IN (SELECT observatie_id FROM gr_observatie_copii WHERE copil_id = ?) AND (SELECT COUNT(*) FROM gr_observatie_copii k WHERE k.observatie_id = gr_observatii.id) = 1', copilId);
    nfStergeFamilia(copilId);
    SAN().laStergere(copilId); // 🩹 incidentele lui (și cele rămase fără niciun copil)
    return run('DELETE FROM gr_copii WHERE id = ?', copilId).changes;
  });
}

/** „A plecat din grădiniță”: șterge tot sau trece copilul la „📦 Copiii plecați”. Întoarce mesajul pentru personal. */
function pleaca(user, g, gr, c) {
  if (g.tip !== 'gradinita' || !areArhiva(c.id)) {
    SAN().laPlecare(c.id); // 🩹 after-school: incidentele rămân în registru, cu numele, până la 1 septembrie de după anul următor
    stergeTot(c.id);
    return { sters: true };
  }
  const zi = G.azi();
  const dupa = stergeDupa(zi);
  tx(() => {
    run('INSERT INTO gr_plecati (copil_id, org_id, grupa, plecat_la, sterge_dupa, email, de) VALUES (?, ?, ?, ?, ?, ?, ?)', c.id, g.id, gr.nume, zi, dupa, emailFamilie(c.id), user.id);
    for (const l of legaturi()) {
      if (PASTRATE.has(l.tabel)) continue;
      if (l.la === 'SET NULL') run(`UPDATE "${l.tabel}" SET "${l.col}" = NULL WHERE "${l.col}" = ?`, c.id);
      else run(`DELETE FROM "${l.tabel}" WHERE "${l.col}" = ?`, c.id);
    }
    nfStergeFamilia(c.id);
    run('UPDATE gr_copii SET activ = 0 WHERE id = ?', c.id);
  });
  return {
    sters: false, sterge_la: dupa,
    mesaj: `${c.prenume} a fost scos din grupă. Observațiile, fișa, ciorna raportului și incidentele notate se păstrează până pe ${dataRo(dupa)}, ca familia și grădinița să-și descarce arhiva (📦 Copiii plecați). Familia o descarcă de pe linkul ei.`,
  };
}

// ---------------------------------------------------------------- arhiva
const json = (s, d) => { try { return JSON.parse(s); } catch { return d; } };
/** Ce intră în arhivă. Familia: doar observațiile scrise numai despre copilul ei (cele despre mai mulți copii pot pomeni alți copii). */
function continut(copilId, { familie = false } = {}) {
  const c = one('SELECT c.*, o.name AS centru, p.grupa, p.plecat_la FROM gr_copii c JOIN organizations o ON o.id = c.org_id LEFT JOIN gr_plecati p ON p.copil_id = c.id WHERE c.id = ?', copilId);
  const obs = all(`SELECT o.*, (SELECT COUNT(*) FROM gr_observatie_copii k WHERE k.observatie_id = o.id) AS nr FROM gr_observatii o
    JOIN gr_observatie_copii oc ON oc.observatie_id = o.id WHERE oc.copil_id = ? ORDER BY o.zi, o.id`, copilId).filter((o) => !familie || o.nr === 1);
  const numeDom = (k) => O.DOMENII[k] || k;
  return {
    copil: { prenume: c.prenume, nume: c.nume }, centru: c.centru, grupa: c.grupa || '', plecat_la: c.plecat_la || null, facut_la: G.azi(),
    observatii: obs.map((o) => ({ zi: o.zi, text: o.text, domenii: o.domenii.split(',').filter(Boolean).map(numeDom), activitate: o.activitate_text || '', ...(familie ? {} : { cu_alti_copii: o.nr > 1 }) })),
    fise: all('SELECT * FROM gr_fisa WHERE copil_id = ? ORDER BY an, CASE moment WHEN \'initiala\' THEN 1 WHEN \'intermediara\' THEN 2 ELSE 3 END', copilId).map((f) => {
      const niv = json(f.niveluri, {});
      return {
        an: f.an, moment: O.MOMENTE[f.moment] || f.moment, discutat_cu_familia: f.discutat_la || null, concluzii: f.concluzii, alt_text: f.alt_text,
        indicatori: O.INDICATORI.filter((i) => niv[i.id]).map((i) => ({ domeniu: numeDom(i.domeniu), indicator: i.text, nivel: O.NIVELURI[niv[i.id]] || niv[i.id] })),
      };
    }),
    ciorne: all('SELECT * FROM gr_raport_ciorna WHERE copil_id = ? ORDER BY an', copilId).map((r) => ({ an: r.an, sectiuni: json(r.sectiuni, []).map((s) => ({ titlu: s.titlu, text: s.text })) })),
    incidente: SAN().pentruArhiva(copilId, { familie }), // 🩹 registrul incidentelor (familia: fără nota directorului)
  };
}
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[x]);
function paginaHtml(d, poze = []) {
  const nume = `${d.copil.prenume} ${d.copil.nume}`.trim();
  const obs = d.observatii.length ? `<ul>${d.observatii.map((o) => `<li><b>${dataRo(o.zi)}</b>${o.domenii.length ? ` · <i>${esc(o.domenii.join(', '))}</i>` : ''}${o.activitate ? ` · ${esc(o.activitate)}` : ''}<br>${esc(o.text)}</li>`).join('')}</ul>` : '<p>—</p>';
  const fise = d.fise.length ? d.fise.map((f) => `<h3>${esc(f.moment)}, anul școlar ${esc(f.an)}</h3>${f.discutat_cu_familia ? `<p>Discutată cu familia: ${dataRo(f.discutat_cu_familia)}</p>` : ''}<table><tr><th>Domeniul</th><th>Indicatorul</th><th>Nivelul</th></tr>${f.indicatori.map((i) => `<tr><td>${esc(i.domeniu)}</td><td>${esc(i.indicator)}</td><td>${esc(i.nivel)}</td></tr>`).join('')}</table>${f.alt_text ? `<p>${esc(f.alt_text)}</p>` : ''}${f.concluzii ? `<p><b>Concluzii:</b> ${esc(f.concluzii)}</p>` : ''}`).join('') : '<p>—</p>';
  const ciorne = d.ciorne.length ? d.ciorne.map((r) => `<h3>Anul școlar ${esc(r.an)}</h3>${r.sectiuni.map((s) => `<h4>${esc(s.titlu)}</h4><p>${esc(s.text).replace(/\n/g, '<br>')}</p>`).join('')}`).join('') : '<p>—</p>';
  const inc = (d.incidente || []).length ? `<table><tr><th>Ziua și ora</th><th>Ce s-a întâmplat</th><th>Primul ajutor</th><th>Familia anunțată</th></tr>${d.incidente.map((i) => `<tr><td>${dataRo(i.zi)}, ${esc(i.ora)}${i.accident ? '<br><b>accident</b>' : ''}</td><td>${i.ce ? `<i>${esc(i.ce)}</i>${i.loc ? ` · ${esc(i.loc)}` : ''}<br>` : ''}${esc(i.descriere)}${i.nota_directorului ? `<br><b>Nota directorului:</b> ${esc(i.nota_directorului)}` : ''}</td><td>${esc(i.prim_ajutor)}</td><td>${esc(i.familia_anuntata)}</td></tr>`).join('')}</table>` : '<p>—</p>';
  const foto = poze.length ? `<h2>📷 Fotografii (${poze.length})</h2><p>În dosarul „fotografii” al arhivei.</p>` : '';
  return `<!doctype html><html lang="ro"><head><meta charset="utf-8"><title>Arhiva lui ${esc(nume)}</title>
<style>body{font-family:Segoe UI,Arial,sans-serif;max-width:820px;margin:24px auto;padding:0 16px;color:#1d2433;line-height:1.5}h1{font-size:24px}h2{margin-top:28px;border-bottom:2px solid #e3e8f2}table{border-collapse:collapse;width:100%;font-size:14px}td,th{border:1px solid #c9d2e3;padding:4px 6px;text-align:left;vertical-align:top}li{margin:6px 0}.mic{color:#667085;font-size:13px}@media print{h2{break-after:avoid}}</style></head><body>
<h1>📦 Arhiva lui ${esc(nume)}</h1>
<p>${esc(d.centru)}${d.grupa ? ` · ${esc(d.grupa)}` : ''}${d.plecat_la ? ` · a plecat pe ${dataRo(d.plecat_la)}` : ''}</p>
<p class="mic">Făcută pe ${dataRo(d.facut_la)} din aplicația sKOOLplay. Observațiile și fișa sunt notițele educatoarei, nu documente oficiale; ciorna nu este Raportul descriptiv oficial.</p>
<h2>📋 Fișa de apreciere</h2>${fise}
<h2>📝 Ciorna Raportului descriptiv</h2>${ciorne}
<h2>📓 Observații (${d.observatii.length})</h2>${obs}
<h2>🩹 Incidente și accidente mici (${(d.incidente || []).length})</h2>${inc}
${foto}
</body></html>`;
}
const curatNume = (s) => String(s || 'copil').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase() || 'copil';
/** Arhiva .zip a unui copil: { nume, date }. */
function arhiva(copilId, { familie = false } = {}) {
  const d = continut(copilId, { familie });
  const poze = familie ? AL.alecopilului(copilId) : [];
  const fisiere = [
    { nume: 'arhiva.html', date: paginaHtml(d, poze) },
    { nume: 'date.json', date: JSON.stringify(d, null, 2) },
    ...poze.map(({ p, date }) => ({ nume: `fotografii/${p.created_at.slice(0, 10)}-${p.id}.jpg`, date })),
  ];
  return { nume: `arhiva-${curatNume(`${d.copil.prenume} ${d.copil.nume}`)}.zip`, date: scrieZip(fisiere) };
}
/** Toată arhiva copiilor plecați ai grădiniței (directorul): un dosar pe copil. */
function arhivaToti(g) {
  const fisiere = [];
  for (const r of all('SELECT p.copil_id, c.prenume, c.nume FROM gr_plecati p JOIN gr_copii c ON c.id = p.copil_id WHERE p.org_id = ? ORDER BY c.prenume, c.nume', g.id)) {
    const d = continut(r.copil_id);
    const dosar = `${curatNume(`${r.prenume} ${r.nume}`)}-${r.copil_id}`;
    fisiere.push({ nume: `${dosar}/arhiva.html`, date: paginaHtml(d) }, { nume: `${dosar}/date.json`, date: JSON.stringify(d, null, 2) });
  }
  if (!fisiere.length) throw new HttpError(404, 'Nu sunt copii plecați cu arhivă.');
  return { nume: `arhiva-copii-plecati-${G.azi()}.zip`, date: scrieZip(fisiere) };
}

// ---------------------------------------------------------------- personalul (directorul)
const randOut = (r) => ({
  id: r.copil_id, prenume: r.prenume, nume: r.nume, grupa: r.grupa, plecat_la: r.plecat_la, sterge_la: dataStergerii(r),
  anuntat_la: r.aviz_la, email_familie: !!r.email, email_trimis: !!r.aviz_email, ...numar(r.copil_id),
});
const randuri = (orgId) => all('SELECT p.*, c.prenume, c.nume FROM gr_plecati p JOIN gr_copii c ON c.id = p.copil_id WHERE p.org_id = ? ORDER BY p.sterge_dupa, c.prenume', orgId);
function lista(g) {
  return { copii: randuri(g.id).map(randOut), zile_aviz: ZILE_AVIZ, min_zile: MIN_ZILE_AVIZ, azi: G.azi() };
}
const numarPlecati = (orgId) => one('SELECT COUNT(*) AS n FROM gr_plecati WHERE org_id = ?', orgId).n;
function plecat(g, cid) {
  const r = one('SELECT p.*, c.prenume, c.nume FROM gr_plecati p JOIN gr_copii c ON c.id = p.copil_id WHERE p.copil_id = ? AND p.org_id = ?', Number(cid), g.id);
  if (!r) throw new HttpError(404, 'Copilul nu este la „Copiii plecați”.');
  return r;
}

// ---------------------------------------------------------------- familia (linkul copilului plecat)
function copilPlecatDupaToken(t, tip = 'gradinita') {
  const s = String(t || '');
  if (!/^[A-Za-z0-9_-]{20,40}$/.test(s)) return null;
  return one(`SELECT c.*, p.grupa, p.plecat_la, p.sterge_dupa, p.aviz_la, o.name AS gradinita, o.demo FROM gr_copii c JOIN gr_plecati p ON p.copil_id = c.id
    JOIN organizations o ON o.id = c.org_id WHERE c.token = ? AND c.activ = 0 AND o.active = 1 AND o.type = ?`, s, G.tipValid(tip));
}
function pentruFamilie(c) {
  const n = numar(c.id);
  return {
    prenume: c.prenume, gradinita: c.gradinita, grupa: c.grupa, plecat_la: c.plecat_la, sterge_la: dataStergerii(c), anuntat_la: c.aviz_la,
    observatii: continut(c.id, { familie: true }).observatii.length, fise: n.fise, ciorne: n.ciorne, incidente: n.incidente, fotografii: AL.alecopilului(c.id).length,
  };
}

// ---------------------------------------------------------------- anunțul și ștergerea (o dată pe zi)
const adresa = () => (process.env.PUBLIC_URL || 'https://jocuri.dscs.ro').replace(/\/$/, '');
async function avizeaza({ zi = G.azi() } = {}) {
  const E = require('./email');
  const r = all(`SELECT p.*, c.prenume, c.nume, c.token, o.name AS centru, o.demo FROM gr_plecati p JOIN gr_copii c ON c.id = p.copil_id JOIN organizations o ON o.id = p.org_id
    WHERE p.aviz_la IS NULL AND date(p.sterge_dupa, ?) <= ?`, `-${ZILE_AVIZ} days`, zi);
  const peCentru = new Map();
  for (const x of r) {
    run('UPDATE gr_plecati SET aviz_la = ? WHERE copil_id = ? AND aviz_la IS NULL', zi, x.copil_id);
    const cand = dataStergerii({ ...x, aviz_la: zi });
    if (x.email && !x.demo) {
      const link = `${adresa()}/gradinita/p/${x.token}`;
      const corp = `<p>Bună ziua,</p><p>${E.esc(x.centru)} păstrează în aplicație observațiile educatoarei, fișa de apreciere, ciorna raportului și incidentele notate pentru <b>${E.esc(x.prenume)}</b> până pe <b>${dataRo(cand)}</b>. Atunci se șterg definitiv.</p><p>Dacă vreți să le păstrați, descărcați arhiva (un fișier .zip, cu o pagină pe care o puteți tipări) de pe pagina copilului, cu butonul de mai jos.</p>`;
      const ok = await E.trimite({ to: x.email, subject: `📦 Arhiva lui ${x.prenume}: descărcați-o până pe ${dataRo(cand)}`, html: E.sablon('📦 Salvați arhiva copilului', corp, link, '📦 Descarcă arhiva', 'Primiți acest email pentru că ați lăsat adresa pe pagina copilului de la grădiniță. Este singurul email despre arhivă.'), text: `Arhiva lui ${x.prenume} se șterge pe ${dataRo(cand)}. O descărcați de aici: ${link}` }).catch(() => false);
      if (ok) run('UPDATE gr_plecati SET aviz_email = 1 WHERE copil_id = ?', x.copil_id);
    }
    if (!peCentru.has(x.org_id)) peCentru.set(x.org_id, { centru: x.centru, demo: x.demo, copii: [] });
    peCentru.get(x.org_id).copii.push({ nume: `${x.prenume} ${x.nume}`.trim(), cand });
  }
  for (const [orgId, c] of peCentru) {
    log(null, orgId, 'grădiniță: anunțul de ștergere a arhivei', { copii: c.copii.length });
    if (c.demo) continue;
    const directori = all("SELECT u.email FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.role = 'director' AND m.active = 1 AND u.active = 1", orgId);
    const corp = `<p>Pentru acești copii plecați din grădiniță, observațiile, fișele, ciornele raportului și incidentele se șterg definitiv:</p><ul>${c.copii.map((x) => `<li>${E.esc(x.nume)}: pe ${dataRo(x.cand)}</li>`).join('')}</ul><p>Dacă grădinița vrea să le păstreze, descărcați arhiva din portal, la „📦 Copiii plecați”. Familiile care au lăsat o adresă de email au fost anunțate; celelalte își văd data pe linkul copilului.</p>`;
    for (const d of directori) await E.trimite({ to: d.email, subject: `📦 ${c.centru}: arhivele copiilor plecați se șterg în curând`, html: E.sablon('📦 Salvați arhivele copiilor plecați', corp, `${adresa()}/gradinita/plecati`, '📦 Copiii plecați', 'Primiți acest email pentru că sunteți directorul grădiniței în aplicația sKOOLplay.'), text: `Arhivele copiilor plecați se șterg în curând: ${c.copii.map((x) => `${x.nume} (${dataRo(x.cand)})`).join(', ')}.` }).catch(() => false);
  }
  return r.length;
}
/** Șterge arhivele ajunse la data lor: doar cu anunțul făcut de cel puțin 30 de zile. */
function stergeExpirate({ zi = G.azi() } = {}) {
  let n = 0;
  for (const r of all('SELECT * FROM gr_plecati WHERE aviz_la IS NOT NULL')) {
    if (dataStergerii(r) > zi || G.ziPlus(r.aviz_la, MIN_ZILE_AVIZ) > zi) continue;
    stergeTot(r.copil_id);
    log(null, r.org_id, 'grădiniță: arhiva copilului plecat ștearsă la termen', {});
    n++;
  }
  return n;
}
let pornit = false;
function porneste() {
  if (pornit) return;
  pornit = true;
  const fa = async () => {
    try { await avizeaza(); } catch (e) { console.error('[arhive] anunț:', e.message); }
    try { const n = stergeExpirate(); if (n) console.log(`[arhive] ${n} arhive de copii plecați șterse la termen`); } catch (e) { console.error('[arhive] ștergere:', e.message); }
  };
  setTimeout(fa, 120e3).unref();
  setInterval(fa, 12 * 3600e3).unref();
}

// ---------------------------------------------------------------- 🎬 demo: un copil plecat în iunie, cu observații și fișa lui
function demo(org) {
  const gr = one("SELECT * FROM gr_grupe WHERE org_id = ? AND activ = 1 AND nivel = 'mare' ORDER BY id LIMIT 1", org.id);
  const ed = gr && one('SELECT user_id AS id FROM gr_grupa_educatoare WHERE grupa_id = ? LIMIT 1', gr.id);
  if (!gr || !ed) return;
  const y = Number(G.azi().slice(0, 4)) - (Number(G.azi().slice(5, 7)) >= 7 ? 0 : 1);
  const plecat = `${y}-06-20`;
  const an = `${y - 1}-${y}`;
  const id = Number(run('INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, varsta, token, activ) VALUES (?, ?, ?, ?, ?, ?, 0)', org.id, gr.id, 'Horia', 'Căpraru', 6, G.tokenNou()).lastInsertRowid);
  for (const [z, text, dom] of [[`${y}-03-12`, 'A numărat până la 20 și a pus cifrele în ordine pe bandă, fără ajutor.', 'E'], [`${y}-05-08`, 'A povestit excursia la grădina botanică, cu început, mijloc și sfârșit.', 'D']]) {
    const o = Number(run('INSERT INTO gr_observatii (org_id, grupa_id, zi, text, domenii, autor_id) VALUES (?, ?, ?, ?, ?, ?)', org.id, gr.id, z, text, dom, ed.id).lastInsertRowid);
    run('INSERT INTO gr_observatie_copii (observatie_id, copil_id) VALUES (?, ?)', o, id);
  }
  const niv = Object.fromEntries(O.INDICATORI.map((x, i) => [x.id, i % 5 === 3 ? 'D' : 'A']));
  run("INSERT INTO gr_fisa (copil_id, an, moment, niveluri, concluzii, discutat_la, actualizat_de, actualizat_la) VALUES (?, ?, 'finala', ?, ?, ?, ?, ?)", id, an, JSON.stringify(niv), 'Este pregătit pentru clasa pregătitoare.', `${y}-06-05`, ed.id, `${y}-06-04 10:00:00`);
  run('INSERT INTO gr_plecati (copil_id, org_id, grupa, plecat_la, sterge_dupa, de) VALUES (?, ?, ?, ?, ?, ?)', id, org.id, gr.nume, plecat, stergeDupa(plecat), ed.id);
}

module.exports = {
  ZILE_AVIZ, MIN_ZILE_AVIZ, stergeDupa, dataStergerii, areArhiva, pleaca, stergeTot, continut, arhiva, arhivaToti, lista, numarPlecati, plecat,
  copilPlecatDupaToken, pentruFamilie, avizeaza, stergeExpirate, porneste, demo,
};
