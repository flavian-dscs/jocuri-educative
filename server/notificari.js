'use strict';
// Mesajele pentru părinți: după fiecare lecție parcursă (cu ce să discute acasă) și după fiecare fișă.
// În aplicație apar mereu; pe email, după alegerea părintelui: după fiecare lecție, un rezumat seara sau deloc.
const { db, one, all, run } = require('./db');
const { catalog } = require('./catalog');
const D = require('./discutii');
const E = require('./email');
const P = require('./push');

const ORA_SEARA = 19;
const PREFERINTE = ['fiecare', 'seara', 'niciodata'];
const adresa = () => (process.env.PUBLIC_URL || 'https://jocuri.dscs.ro').replace(/\/$/, '') + '/familie';

/** „Întrebați-l” → „Întrebați-o” pentru fete. */
function dupaGen(text, gender) {
  if (gender !== 'F') return text;
  return text.replace(/(Întrebați|Rugați|Lăsați|Încurajați|Ajutați|Lăudați|Provocați|Invitați|Puneți|Felicitați)-l(?!\p{L})/gu, '$1-o');
}

const parintii = (studentId) => all('SELECT p.* FROM family_children f JOIN parents p ON p.id = f.parent_id WHERE f.student_id = ?', studentId);

function stele(correct, total) {
  const p = total ? correct / total : 0;
  return p >= 0.9 ? 3 : p >= 0.7 ? 2 : p >= 0.6 ? 1 : 0;
}

/** După o lecție parcursă: un mesaj pentru fiecare părinte al copilului. */
function dupaLectie(s, lessonId, { correct, total, greseli = [] }) {
  const l = catalog().lectie(lessonId);
  if (!l) return [];
  const al = one("SELECT COUNT(*) AS n FROM notificari WHERE student_id = ? AND kind = 'lectie'", s.id).n;
  const idei = D.alege(lessonId, Math.floor(al / Math.max(1, parintii(s.id).length))).map((x) => ({ ...x, text: dupaGen(x.text, s.gender) }));
  const data = { lesson: lessonId, titlu: l.titlu, materie: l.materie, subject: l.subject, unitate: l.unitate, correct, total, stele: stele(correct, total), idei, greseli: greseli.slice(0, 2) };
  const title = `${s.first_name} a terminat lecția „${l.titlu}”`;
  return parintii(s.id).map((p) => {
    const id = Number(run("INSERT INTO notificari (parent_id, student_id, kind, title, data) VALUES (?, ?, 'lectie', ?, ?)", p.id, s.id, title, JSON.stringify(data)).lastInsertRowid);
    if (p.email_pref === 'fiecare') trimiteAcum(p, id);
    if (p.push_lectii) P.laParinte(p.id, { title: `🎉 ${title}`, body: `${steleText(data.stele)} ${correct} din ${total} corecte. Vedeți ce puteți discuta acasă.`, tag: `lectie-${s.id}` }).catch(() => {});
    return id;
  });
}

function dupaFisa(s, lessonId, { correct, total }) {
  const l = catalog().lectie(lessonId);
  if (!l) return [];
  const title = `${s.first_name} a făcut fișa „${l.titlu}”`;
  const data = { lesson: lessonId, titlu: l.titlu, materie: l.materie, subject: l.subject, correct, total, stele: stele(correct, total) };
  return parintii(s.id).map((p) => {
    const id = Number(run("INSERT INTO notificari (parent_id, student_id, kind, title, data) VALUES (?, ?, 'fisa', ?, ?)", p.id, s.id, title, JSON.stringify(data)).lastInsertRowid);
    if (p.email_pref === 'fiecare') trimiteAcum(p, id);
    if (p.push_lectii) P.laParinte(p.id, { title: `📝 ${title}`, body: `${steleText(data.stele)} ${correct} din ${total} corecte.`, tag: `fisa-${s.id}` }).catch(() => {});
    return id;
  });
}

/** După o lecție animată urmărită acasă (din aplicația familiei). */
function dupaAnimata(s, l, { correct, total, stele: n }) {
  const data = { lectie: l.id, titlu: l.titlu, icon: l.icon, materie: require('./lectii-animate').materie(l.materie), correct, total, stele: n };
  const title = `${s.first_name} a urmărit lecția animată „${l.titlu}”`;
  return parintii(s.id).map((p) => {
    const id = Number(run("INSERT INTO notificari (parent_id, student_id, kind, title, data) VALUES (?, ?, 'animata', ?, ?)", p.id, s.id, title, JSON.stringify(data)).lastInsertRowid);
    if (p.email_pref === 'fiecare') trimiteAcum(p, id);
    if (p.push_lectii) P.laParinte(p.id, { title: `🎬 ${title}`, body: `${steleText(n)} ${correct} din ${total} răspunsuri corecte.`, tag: `animata-${s.id}` }).catch(() => {});
    return id;
  });
}

/** Promisiunea s-a împlinit: un mesaj (și email, dacă părintele primește emailuri) pentru fiecare părinte. */
function promisiuneAtinsa(s, pr) {
  const Pr = require('./promisiune');
  const data = { tinta: pr.tinta, premiu: pr.premiu, emoji: pr.emoji };
  const title = `${s.first_name} a adunat ${Pr.steluteText(pr.tinta)}: ${pr.emoji} ${pr.premiu}!`;
  return parintii(s.id).map((p) => {
    const id = Number(run("INSERT INTO notificari (parent_id, student_id, kind, title, data) VALUES (?, ?, 'promisiune', ?, ?)", p.id, s.id, title, JSON.stringify(data)).lastInsertRowid);
    if (p.email_pref !== 'niciodata') trimiteAcum(p, id);
    P.laParinte(p.id, { title: `🎉 ${title}`, body: dupaGen('Promisiunea s-a împlinit. Felicitați-l și dați-i premiul promis!', s.gender), tag: `promisiune-${s.id}` }).catch(() => {});
    return id;
  });
}

// ---------- Premium: mesajele de dinainte de final (cu 3, 2 și 1 zile înainte) ----------
db.exec(`CREATE TABLE IF NOT EXISTS premium_mementouri (
  parent_id INTEGER NOT NULL REFERENCES parents(id) ON DELETE CASCADE,
  pana      TEXT NOT NULL,
  zile      INTEGER NOT NULL,
  PRIMARY KEY (parent_id, pana, zile)
)`);
const ZILE_MEMENTO = [3, 2, 1];
const zileText = (n) => (n === 1 ? 'o zi' : `${n} zile`);
const dataRo = (iso) => new Date(iso).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', timeZone: 'Europe/Bucharest' });
/** Textul mesajului: abonament care se reînnoiește singur, sau Premium care se termină (gratuit, oprit, dat de noi). */
function textMemento(p, n) {
  const min = Math.round(require('./familie').LIMITA_SEC / 60);
  const reinnoire = p.abonament && ['active', 'trialing'].includes(p.abonament) && !p.abonament_anulat;
  if (reinnoire) {
    return {
      title: `Abonamentul Premium ${p.abonament_plan === 'an' ? 'anual' : 'lunar'} se reînnoiește în ${zileText(n)}`,
      text: `Nu trebuie să faceți nimic: Premium continuă. Dacă vreți să-l opriți, intrați în zona părintelui, la „Planul tău” → „Gestionează abonamentul”.`,
    };
  }
  const gratuit = !p.abonament && !!(p.proba_inscriere || p.proba_folosita); // încercarea gratuită (fără abonament plătit vreodată)
  return {
    title: `Mai aveți ${zileText(n)} de Premium${gratuit ? ' gratuit' : ''}`,
    text: `Pe ${dataRo(p.premium_until)}, contul trece pe planul gratuit: ${min} minute pe zi pentru fiecare copil. Nu se plătește nimic. Ca să rămână fără limită de timp, alegeți un abonament din zona părintelui, la „Planul tău”.`,
  };
}
/**
 * Cu 3, 2 și 1 zile înainte să se termine Premium (gratuit sau plătit, lunar sau anual): câte un mesaj pentru părinte,
 * în aplicație, pe telefon și pe email (dacă primește emailuri). Fiecare o singură dată pentru aceeași dată de final.
 */
function mementouriPremium(acum = Date.now()) {
  // ⭐ capătul Premium al contului: cel mai târziu dintre zilele gratuite (premium_until) și abonamentul plătit (abonament_pana)
  const lista = all(
    "SELECT * FROM (SELECT *, MAX(COALESCE(premium_until, ''), COALESCE(abonament_pana, '')) AS pana_tot FROM parents) WHERE pana_tot > ? AND pana_tot <= ?",
    new Date(acum).toISOString(), new Date(acum + 3 * 864e5).toISOString(),
  ).map((p) => ({ ...p, premium_until: p.pana_tot }));
  let trimise = 0;
  for (const p of lista) {
    const n = Math.ceil((Date.parse(p.premium_until) - acum) / 864e5);
    if (!ZILE_MEMENTO.includes(n)) continue;
    if (one('SELECT 1 AS x FROM premium_mementouri WHERE parent_id = ? AND pana = ? AND zile <= ?', p.id, p.premium_until, n)) continue; // deja trimis (sau unul mai nou)
    run('INSERT OR IGNORE INTO premium_mementouri (parent_id, pana, zile) VALUES (?, ?, ?)', p.id, p.premium_until, n);
    const { title, text } = textMemento(p, n);
    const id = Number(run("INSERT INTO notificari (parent_id, kind, title, data) VALUES (?, 'premium', ?, ?)", p.id, title, JSON.stringify({ text, zile: n })).lastInsertRowid);
    if (p.email_pref !== 'niciodata') trimiteAcum(p, id).catch(() => {});
    P.laParinte(p.id, { title: `⭐ ${title}`, body: text, tag: 'premium-final' }).catch(() => {});
    trimise++;
  }
  return trimise;
}

const out = (n) => ({ ...n, data: JSON.parse(n.data), citita: !!n.citita, emailed: !!n.emailed });
function lista(parentId, limit = 30) {
  return all('SELECT * FROM notificari WHERE parent_id = ? ORDER BY id DESC LIMIT ?', parentId, limit).map(out);
}
const necitite = (parentId) => one('SELECT COUNT(*) AS n FROM notificari WHERE parent_id = ? AND citita = 0', parentId).n;

// ---------- emailuri ----------
const steleText = (n) => '⭐'.repeat(n) + '☆'.repeat(3 - n);
function blocHtml(n) {
  const d = n.data;
  if (n.kind === 'premium') return `<h3 style="margin:18px 0 4px;font-size:17px">⭐ ${E.esc(n.title)}</h3><div style="color:#667085">${E.esc(d.text || '')}</div>`;
  if (n.kind === 'promisiune') return `<h3 style="margin:18px 0 4px;font-size:17px">🎉 ${E.esc(n.title)}</h3><div style="color:#667085">Promisiunea s-a împlinit! Lăudați copilul pentru efort și dați-i premiul promis. Apoi, în zona părintelui, apăsați „Am dat premiul” și puneți o promisiune nouă.</div>`;
  if (n.kind === 'saptamana') return raportHtml(d);
  if (n.kind === 'animata') return `<h3 style="margin:18px 0 4px;font-size:17px">${d.icon || '🎬'} ${E.esc(n.title)}</h3><div style="color:#667085">${E.esc(d.materie)} · ${steleText(d.stele)} ${d.correct} din ${d.total} răspunsuri corecte. Rugați copilul să vă povestească ce a învățat.</div>`;
  if (n.kind === 'scoala') return `<h3 style="margin:18px 0 4px;font-size:17px">${E.esc(n.title)}</h3><div style="color:#344054;white-space:pre-line">${E.esc(d.text || '')}</div><div style="color:#667085;margin-top:6px">Răspunsul și tot ce v-a scris școala sunt în aplicația pentru familii (zona părintelui, butonul 🏫 Școala) și pe pagina părinților.</div>`;
  if (n.kind === 'desen') return `<h3 style="margin:18px 0 4px;font-size:17px">🎨 ${E.esc(n.title)}</h3><div style="color:#667085">Pictura a fost făcută la școală, în Atelierul de pictură. O găsiți în aplicația familiei, la mesaje și în galeria copilului.</div>`;
  const sus = `<h3 style="margin:18px 0 4px;font-size:17px">${n.kind === 'fisa' ? '📝' : d.subject === 'romana' ? '📖' : '🔢'} ${E.esc(n.title)}</h3>
<div style="color:#667085">${E.esc(d.materie)} · ${steleText(d.stele)} ${d.correct} din ${d.total} răspunsuri corecte</div>`;
  if (n.kind !== 'lectie') return sus;
  const idei = (d.idei || []).map((x) => `<li style="margin:8px 0"><b>${x.icon} ${E.esc(x.nume)}:</b> ${E.esc(x.text)}${x.raspuns ? `<br><span style="color:#667085;font-size:13px">Răspuns: ${E.esc(x.raspuns)}</span>` : ''}</li>`).join('');
  const greu = (d.greseli || []).length ? `<li style="margin:8px 0"><b>🎯 I-a fost mai greu:</b> ${d.greseli.map((g) => `„${E.esc(g.prompt)}” (răspuns: ${E.esc(g.answer)})`).join('; ')}</li>` : '';
  return `${sus}<div style="margin-top:8px;font-weight:700">Ce puteți discuta acasă:</div><ul style="padding-left:18px;margin:4px 0">${idei}${greu}</ul>`;
}
function textSimplu(n) {
  const d = n.data;
  if (n.kind === 'premium') return `${n.title}\n${d.text || ''}`;
  if (n.kind === 'promisiune') return `${n.title}\nPromisiunea s-a împlinit: dați-i premiul promis!`;
  if (n.kind === 'saptamana') return raportText(d);
  if (n.kind === 'animata') return `${n.title}\n${d.materie} · ${d.correct} din ${d.total} corecte`;
  if (n.kind === 'scoala') return `${n.title}\n${d.text || ''}`;
  if (n.kind === 'desen') return `${n.title}\nPictura o găsiți în aplicația familiei.`;
  return [n.title, `${d.materie} · ${d.correct} din ${d.total} corecte`, ...(d.idei || []).map((x) => `- ${x.nume}: ${x.text}${x.raspuns ? ` (Răspuns: ${x.raspuns})` : ''}`)].join('\n');
}

async function trimiteAcum(p, notifId) {
  const n = one('SELECT * FROM notificari WHERE id = ?', notifId);
  if (!n || n.emailed) return false;
  const o = out(n);
  run('UPDATE notificari SET emailed = 1 WHERE id = ?', n.id);
  return E.trimite({ to: p.email, subject: o.title, html: E.sablon(o.title, blocHtml(o), adresa()), text: `${textSimplu(o)}\n\n${adresa()}` });
}

const acumRo = () => {
  const f = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const g = (t) => f.find((x) => x.type === t).value;
  return { zi: process.env.ZI_AZI || `${g('year')}-${g('month')}-${g('day')}`, ora: process.env.ZI_ORA != null ? Number(process.env.ZI_ORA) : Number(g('hour')) };
};

const pauza = () => new Promise((r) => setImmediate(r));

/** Rezumatul de seară: un singur email cu tot ce a făcut copilul azi (pentru cei care au ales „seara”). */
async function rezumatSeara({ fortat = false } = {}) {
  const { zi, ora } = acumRo();
  if (!fortat && ora < ORA_SEARA) return 0;
  let trimise = 0;
  const parinti = all("SELECT DISTINCT p.* FROM parents p JOIN notificari n ON n.parent_id = p.id WHERE p.email_pref = 'seara' AND n.emailed = 0 AND (p.rezumat_la IS NULL OR p.rezumat_la < ?)", zi);
  for (const p of parinti) {
    await pauza(); // între părinți, serverul răspunde și altor cereri (pe o bază mare, bucla durează)
    const ns = all('SELECT * FROM notificari WHERE parent_id = ? AND emailed = 0 AND created_at >= datetime(\'now\', \'-2 days\') ORDER BY id', p.id).map(out);
    run('UPDATE parents SET rezumat_la = ? WHERE id = ?', zi, p.id);
    if (!ns.length) continue;
    run(`UPDATE notificari SET emailed = 1 WHERE id IN (${ns.map(() => '?').join(',')})`, ...ns.map((n) => n.id));
    const copii = [...new Set(ns.map((n) => n.title.split(' ')[0]))].join(' și ');
    const subject = `Ce a învățat azi ${copii} 🌟`;
    const html = E.sablon(subject, `<p>Bună seara! Iată ce a făcut azi ${E.esc(copii)} în aplicație:</p>${ns.map(blocHtml).join('')}`, adresa());
    if (await E.trimite({ to: p.email, subject, html, text: `${ns.map(textSimplu).join('\n\n')}\n\n${adresa()}` })) trimise++;
  }
  return trimise;
}

// ---------- raportul săptămânal (duminică seara) ----------
const ORA_RAPORT = 18;
const dataScurta = (zi) => new Date(`${zi}T12:00:00Z`).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', timeZone: 'UTC' });
function raportHtml(r) {
  const Pr = require('./promisiune');
  const nume = E.esc(r.copil.first_name);
  const zile = r.zile.map((z) => `<td style="text-align:center;padding:4px"><div style="width:30px;height:30px;line-height:30px;border-radius:50%;margin:auto;background:${z.activ ? '#22c55e' : '#e5e7eb'};color:${z.activ ? '#fff' : '#667085'};font-weight:700">${z.activ ? '✓' : ''}</div><div style="font-size:12px;color:#667085">${z.nume}</div></td>`).join('');
  const li = (x) => `<li style="margin:4px 0">${x}</li>`;
  const lista = (titlu, items) => (items.length ? `<div style="margin-top:12px;font-weight:700">${titlu}</div><ul style="padding-left:18px;margin:4px 0">${items.map(li).join('')}</ul>` : '');
  const pr = r.promisiune;
  const promisiune = pr ? `<div style="margin-top:14px;padding:12px;border-radius:12px;background:#fff7d6"><b>${pr.emoji} Promisiunea: ${E.esc(pr.premiu)}</b><div style="margin:8px 0;height:14px;border-radius:7px;background:#fde68a;overflow:hidden"><div style="height:14px;width:${pr.procent}%;background:#f59e0b"></div></div>${pr.atinsa ? 'Împlinită! 🎉' : `${pr.adunate} din ${pr.tinta} ⭐ · mai are ${Pr.steluteText(pr.ramas)}${pr.zile ? ` (cam ${pr.zile} ${pr.zile === 1 ? 'zi' : 'zile'} în ritmul de acum)` : ''}`}</div>` : '';
  const comp = r.stele > r.stele_trecuta ? ` (cu ${r.stele - r.stele_trecuta} mai multe decât săptămâna trecută 📈)` : '';
  return `<h3 style="margin:18px 0 4px;font-size:18px">📊 Săptămâna lui ${nume} · ${dataScurta(r.de)} – ${dataScurta(r.pana)}</h3>
<table style="border-collapse:collapse;margin:8px 0"><tr>${zile}</tr></table>
<div>A învățat <b>${r.zile_active} ${r.zile_active === 1 ? 'zi' : 'zile'}</b> din 7 · <b>${r.minute} minute</b> · <b>${r.stele} ⭐</b>${comp}</div>
${promisiune}
${lista('📚 Lecții parcurse', r.lectii.map((l) => `${E.esc(l.titlu)} ${steleText(l.stele)}`))}
${lista('🎬 Lecții animate', r.animate.map((l) => `${l.icon} ${E.esc(l.titlu)} <span style="color:#667085">(${E.esc(l.materie)})</span>`))}
${r.fise ? `<div style="margin-top:8px">📝 Fișe terminate: <b>${r.fise}</b></div>` : ''}
${r.scoala ? lista('🏫 La școală', [...r.scoala.lectii.map((l) => `${l.icon} La tablă: ${E.esc(l.titlu)}`), ...r.scoala.stele.map((m) => `${m.icon} Steluță de la învățător: ${E.esc(m.nume)}`)]) : ''}
${lista('🎯 De exersat împreună', r.de_exersat.map((g) => `„${E.esc(g.prompt)}” (răspuns: ${E.esc(g.answer)})`))}
${lista(dupaGen('💬 Întrebați-l acasă', r.copil.gender), r.idei.map((i) => `${i.icon} ${E.esc(i.text)}`))}`;
}
function raportText(r) {
  const pr = r.promisiune;
  return [
    `Săptămâna lui ${r.copil.first_name} (${r.de} – ${r.pana})`,
    `A învățat ${r.zile_active} zile din 7, ${r.minute} minute, ${r.stele} steluțe.`,
    pr ? `Promisiunea (${pr.premiu}): ${pr.adunate} din ${pr.tinta} steluțe.` : '',
    ...r.lectii.map((l) => `- Lecție: ${l.titlu}`),
    ...r.animate.map((l) => `- Lecție animată: ${l.titlu}`),
    ...r.de_exersat.map((g) => `- De exersat: ${g.prompt} (${g.answer})`),
  ].filter(Boolean).join('\n');
}

/** Duminică seara: raportul săptămânii, pentru fiecare copil care a învățat (în aplicație, pe email și pe telefon). */
async function raportSaptamanal({ fortat = false } = {}) {
  const Pr = require('./promisiune');
  const { zi, ora } = acumRo();
  const duminica = new Date(`${zi}T12:00:00Z`).getUTCDay() === 0;
  if (!fortat && (!duminica || ora < ORA_RAPORT)) return 0;
  const luni = Pr.lunea(zi);
  let trimise = 0;
  const parinti = all('SELECT DISTINCT p.* FROM parents p JOIN family_children f ON f.parent_id = p.id WHERE p.raport_sapt_la IS NULL OR p.raport_sapt_la < ?', luni);
  for (const p of parinti) {
    await pauza();
    run('UPDATE parents SET raport_sapt_la = ? WHERE id = ?', luni, p.id);
    const copii = all('SELECT s.* FROM family_children f JOIN students s ON s.id = f.student_id WHERE f.parent_id = ? AND s.active = 1', p.id);
    const rapoarte = copii.map((s) => Pr.raport(s, luni)).filter((r) => r.zile_active || r.stele);
    if (!rapoarte.length) continue;
    const ids = rapoarte.map((r) => Number(run("INSERT INTO notificari (parent_id, student_id, kind, title, data, emailed) VALUES (?, ?, 'saptamana', ?, ?, 1)", p.id, r.copil.id, `Săptămâna lui ${r.copil.first_name}: ${r.zile_active} ${r.zile_active === 1 ? 'zi' : 'zile'} de învățat, ${r.stele} ⭐`, JSON.stringify(r)).lastInsertRowid));
    const nume = rapoarte.map((r) => r.copil.first_name).join(' și ');
    P.laParinte(p.id, { title: `📊 Săptămâna lui ${nume}`, body: rapoarte.map((r) => `${r.copil.first_name}: ${r.zile_active} zile, ${r.stele} ⭐`).join(' · '), tag: 'saptamana' }).catch(() => {});
    if (p.email_pref === 'niciodata' || !ids.length) continue;
    const subject = `Săptămâna lui ${nume} în sKOOLplay 📊`;
    const html = E.sablon(subject, `<p>Bună seara! Iată cum a fost săptămâna:</p>${rapoarte.map(raportHtml).join('<hr style="border:0;border-top:1px solid #e5e7eb;margin:20px 0">')}`, adresa());
    if (await E.trimite({ to: p.email, subject, html, text: `${rapoarte.map(raportText).join('\n\n')}\n\n${adresa()}` })) trimise++;
  }
  return trimise;
}

module.exports = { mementouriPremium, PREFERINTE, dupaLectie, dupaFisa, dupaAnimata, promisiuneAtinsa, raportSaptamanal, raportHtml, stele, lista, necitite, rezumatSeara, trimiteAcum, dupaGen };
