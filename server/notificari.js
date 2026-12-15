'use strict';
// Mesajele pentru părinți: după fiecare lecție parcursă (cu ce să discute acasă) și după fiecare fișă.
// În aplicație apar mereu; pe email, după alegerea părintelui: după fiecare lecție, un rezumat seara sau deloc.
const { one, all, run } = require('./db');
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
  return text.replace(/(Întrebați|Rugați|Lăsați|Încurajați|Ajutați|Lăudați|Provocați|Invitați|Puneți)-l(?!\p{L})/gu, '$1-o');
}

const parintii = (studentId) => all('SELECT p.* FROM family_children f JOIN parents p ON p.id = f.parent_id WHERE f.student_id = ?', studentId);

function stele(correct, total) {
  const p = total ? correct / total : 0;
  return p >= 0.9 ? 3 : p >= 0.7 ? 2 : p >= 0.6 ? 1 : 0;
}

/** După o lecție parcursă: un mesaj pentru fiecare părinte al copilului. */
function dupaLectie(s, lessonId, { correct, total, greseli = [] }) {
  const l = catalog().lectii.get(lessonId);
  if (!l) return [];
  const al = one("SELECT COUNT(*) AS n FROM notificari WHERE student_id = ? AND kind = 'lectie'", s.id).n;
  const idei = D.alege(lessonId, Math.floor(al / Math.max(1, parintii(s.id).length))).map((x) => ({ ...x, text: dupaGen(x.text, s.gender) }));
  const data = { lesson: lessonId, titlu: l.titlu, materie: l.materie, subject: l.subject, unitate: l.unitate, correct, total, stele: stele(correct, total), idei, greseli: greseli.slice(0, 2) };
  const title = `${s.first_name} a terminat lecția „${l.titlu}”`;
  return parintii(s.id).map((p) => {
    const id = Number(run("INSERT INTO notificari (parent_id, student_id, kind, title, data) VALUES (?, ?, 'lectie', ?, ?)", p.id, s.id, title, JSON.stringify(data)).lastInsertRowid);
    if (p.email_pref === 'fiecare') trimiteAcum(p, id);
    if (p.push_lectii) P.laParinte(p.id, { title: `🎉 ${title}`, body: `${steleText(data.stele)} ${correct} din ${total} corecte. Vezi ce puteți discuta acasă.`, tag: `lectie-${s.id}` }).catch(() => {});
    return id;
  });
}

function dupaFisa(s, lessonId, { correct, total }) {
  const l = catalog().lectii.get(lessonId);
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

const out = (n) => ({ ...n, data: JSON.parse(n.data), citita: !!n.citita, emailed: !!n.emailed });
function lista(parentId, limit = 30) {
  return all('SELECT * FROM notificari WHERE parent_id = ? ORDER BY id DESC LIMIT ?', parentId, limit).map(out);
}
const necitite = (parentId) => one('SELECT COUNT(*) AS n FROM notificari WHERE parent_id = ? AND citita = 0', parentId).n;

// ---------- emailuri ----------
const steleText = (n) => '⭐'.repeat(n) + '☆'.repeat(3 - n);
function blocHtml(n) {
  const d = n.data;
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

/** Rezumatul de seară: un singur email cu tot ce a făcut copilul azi (pentru cei care au ales „seara”). */
async function rezumatSeara({ fortat = false } = {}) {
  const { zi, ora } = acumRo();
  if (!fortat && ora < ORA_SEARA) return 0;
  let trimise = 0;
  const parinti = all("SELECT DISTINCT p.* FROM parents p JOIN notificari n ON n.parent_id = p.id WHERE p.email_pref = 'seara' AND n.emailed = 0 AND (p.rezumat_la IS NULL OR p.rezumat_la < ?)", zi);
  for (const p of parinti) {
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

module.exports = { PREFERINTE, dupaLectie, dupaFisa, lista, necitite, rezumatSeara, trimiteAcum, dupaGen };
