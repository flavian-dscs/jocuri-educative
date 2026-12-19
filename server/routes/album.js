'use strict';
// Albumul cu abțibilduri al fiecărui elev: plicuri cumpărate cu bănuți, dubluri, pagini complete.
const express = require('express');
const { one, all, run, tx, log } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess, requireOrgAdmin, classRights } = require('../auth');
const { className, withProgress, progress } = require('../domain');
const S = require('../stickers');

const router = express.Router();
router.use(requireUser);

/** Elevul, cu verificarea accesului: orice profesor al clasei poate deschide albumul. */
function studentWithAccess(req) {
  const s = one('SELECT * FROM students WHERE id = ?', Number(req.params.id));
  if (!s) throw new HttpError(404, 'Elevul nu există.');
  const cls = s.class_id ? getClassOr404(s.class_id) : null;
  if (cls) requireClassAccess(req.user, cls);
  else requireOrgAdmin(req.user, s.org_id);
  return { s, cls };
}

const ownedMap = (studentId) =>
  new Map(all('SELECT sticker_id, count FROM student_stickers WHERE student_id = ? AND count > 0', studentId).map((r) => [r.sticker_id, r.count]));

function albumState(studentId) {
  const owned = ownedMap(studentId);
  const pages = S.PAGES.map((p) => {
    const stickers = p.stickers.map((st) => {
      const count = owned.get(st.id) || 0;
      // informația de pe spate se vede doar după ce abțibildul a fost lipit
      return { id: st.id, no: st.no, name: st.name, icon: st.icon, rarity: st.rarity, count, fact: count ? st.fact : null };
    });
    return { id: p.id, title: p.title, icon: p.icon, color: p.color, stickers, owned: stickers.filter((x) => x.count).length, total: stickers.length };
  });
  const ownedCount = pages.reduce((a, p) => a + p.owned, 0);
  const duplicates = [...owned.values()].reduce((a, c) => a + Math.max(0, c - 1), 0);
  return { pages, owned: ownedCount, total: S.ALL.length, duplicates };
}

/** Lipește abțibildurile și acordă XP pentru paginile completate acum. */
function addStickers(student, list, userId) {
  const before = ownedMap(student.id);
  const seen = new Set(before.keys());
  const result = list.map((st) => {
    const isNew = !seen.has(st.id);
    seen.add(st.id);
    run(
      `INSERT INTO student_stickers (student_id, sticker_id, count) VALUES (?, ?, 1)
       ON CONFLICT(student_id, sticker_id) DO UPDATE SET count = count + 1`,
      student.id,
      st.id,
    );
    return { id: st.id, no: st.no, name: st.name, icon: st.icon, rarity: st.rarity, fact: st.fact, page: st.page, isNew };
  });
  const completed = [];
  for (const p of S.PAGES) {
    const was = p.stickers.every((x) => before.has(x.id));
    const now = p.stickers.every((x) => seen.has(x.id));
    const rewarded = one("SELECT 1 AS ok FROM sticker_events WHERE student_id = ? AND kind = 'pagina' AND detail = ?", student.id, p.id);
    if (!was && now && !rewarded) {
      run('UPDATE students SET xp = xp + ? WHERE id = ?', S.PAGE_XP, student.id);
      run("INSERT INTO sticker_events (student_id, user_id, kind, detail, xp) VALUES (?, ?, 'pagina', ?, ?)", student.id, userId, p.id, S.PAGE_XP);
      completed.push({ id: p.id, title: p.title, icon: p.icon, xp: S.PAGE_XP });
      require('../diplome').verificaAlbum(student.id, p);
    }
  }
  return { stickers: result, completed };
}

function respond(res, s, cls, req, extra = {}) {
  const fresh = one('SELECT * FROM students WHERE id = ?', s.id);
  res.json({
    student: withProgress(fresh),
    class: cls ? { id: cls.id, name: className(cls), grade: cls.grade } : null,
    rights: cls ? classRights(req.user, cls) : { manage: true, access: true },
    rules: { packPrice: S.PACK_PRICE, packSize: S.PACK_SIZE, swapCost: S.SWAP_COST, pageXp: S.PAGE_XP },
    ...albumState(s.id),
    ...extra,
  });
}

router.get('/students/:id/album', (req, res) => {
  const { s, cls } = studentWithAccess(req);
  respond(res, s, cls, req);
});

router.post('/students/:id/album/plic', (req, res) => {
  const { s, cls } = studentWithAccess(req);
  if (!s.active) throw new HttpError(400, 'Elevul nu mai este în clasă.');
  const out = tx(() => {
    const cur = one('SELECT * FROM students WHERE id = ?', s.id);
    const pack = S.drawPack(ownedMap(s.id));
    if (!pack.length) throw new HttpError(400, 'Albumul este complet! Nu mai lipsește niciun abțibild.');
    if (cur.coins < S.PACK_PRICE) throw new HttpError(400, `Un plic costă ${S.PACK_PRICE} bănuți, iar ${cur.first_name} are doar ${cur.coins}.`);
    run('UPDATE students SET coins = coins - ? WHERE id = ?', S.PACK_PRICE, s.id);
    const before = progress(cur.xp);
    const r = addStickers(cur, pack, req.user.id);
    run("INSERT INTO sticker_events (student_id, user_id, kind, detail, coins, xp) VALUES (?, ?, 'plic', ?, ?, ?)",
      s.id, req.user.id, r.stickers.map((x) => x.id).join(','), -S.PACK_PRICE, r.completed.length * S.PAGE_XP);
    const after = progress(one('SELECT xp FROM students WHERE id = ?', s.id).xp);
    return { ...r, levelUp: after.level > before.level ? after : null };
  });
  log(req.user.id, s.org_id, 'plic deschis', { elev: `${s.first_name} ${s.last_name}` });
  respond(res, s, cls, req, { opened: out });
});

router.post('/students/:id/album/schimb', (req, res) => {
  const { s, cls } = studentWithAccess(req);
  if (!s.active) throw new HttpError(400, 'Elevul nu mai este în clasă.');
  const out = tx(() => {
    const owned = ownedMap(s.id);
    const dups = [...owned.entries()].filter(([, c]) => c > 1).sort((a, b) => b[1] - a[1]);
    if (dups.reduce((a, [, c]) => a + c - 1, 0) < S.SWAP_COST) throw new HttpError(400, `Pentru un schimb sunt necesare ${S.SWAP_COST} dubluri.`);
    const missing = S.lipsa(owned, 1);
    if (!missing.length) throw new HttpError(400, 'Albumul este complet! Nu mai lipsește niciun abțibild.');
    // dăm dublurile, începând cu cele pe care le are de cele mai multe ori
    let left = S.SWAP_COST;
    const given = [];
    while (left > 0) {
      dups.sort((a, b) => b[1] - a[1]);
      const d = dups[0];
      run('UPDATE student_stickers SET count = count - 1 WHERE student_id = ? AND sticker_id = ?', s.id, d[0]);
      given.push(d[0]);
      d[1]--;
      left--;
    }
    const before = progress(one('SELECT xp FROM students WHERE id = ?', s.id).xp);
    const pick = missing[0]; // abțibildul următor din album, fără noroc
    const r = addStickers(s, [pick], req.user.id);
    run("INSERT INTO sticker_events (student_id, user_id, kind, detail, xp) VALUES (?, ?, 'schimb', ?, ?)",
      s.id, req.user.id, `${given.join(',')}>${pick.id}`, r.completed.length * S.PAGE_XP);
    const after = progress(one('SELECT xp FROM students WHERE id = ?', s.id).xp);
    return { ...r, given, levelUp: after.level > before.level ? after : null };
  });
  respond(res, s, cls, req, { swapped: out });
});

/**
 * La prima trecere a unei lecții: abțibildul următor din pagina materiei lecției (vezi S.PAGINI_MATERIE).
 * O singură dată pe lecție (după id). Întoarce { id, name, icon, page, pagina, lectie, completed }
 * sau null (lecția a mai dat un abțibild sau albumul e complet).
 */
function pentruLectie(student, { id, titlu, materie } = {}) {
  const cheie = `lectie:${id}:`;
  if (id && one("SELECT 1 AS x FROM sticker_events WHERE student_id = ? AND kind = 'plic' AND substr(detail, 1, length(?)) = ?", student.id, cheie, cheie)) return null;
  const st = S.pentruLectie(ownedMap(student.id), materie);
  if (!st) return null;
  const r = addStickers(student, [st], null);
  run("INSERT INTO sticker_events (student_id, kind, detail, xp) VALUES (?, 'plic', ?, ?)", student.id, `${cheie}${st.id}`, r.completed.length * S.PAGE_XP);
  const p = S.PAGES.find((x) => x.id === st.page);
  return { id: st.id, name: st.name, icon: st.icon, fact: st.fact, rarity: st.rarity, page: st.page, pagina: p.title, lectie: titlu || null, completed: r.completed };
}

/** Plicul cumpărat de copil în aplicația familiei: următoarele abțibilduri lipsă, pe bănuți. */
function cumparaPlic(student) {
  return tx(() => {
    const cur = one('SELECT * FROM students WHERE id = ?', student.id);
    const pack = S.drawPack(ownedMap(cur.id));
    if (!pack.length) throw new HttpError(400, 'Albumul este complet! Nu mai lipsește niciun abțibild. 🎉');
    const u = run('UPDATE students SET coins = coins - ? WHERE id = ? AND coins >= ?', S.PACK_PRICE, cur.id, S.PACK_PRICE);
    if (!u.changes) throw new HttpError(400, `Un plic costă ${S.PACK_PRICE} bănuți, iar tu ai ${cur.coins}. 💰`);
    const r = addStickers(cur, pack, null);
    run("INSERT INTO sticker_events (student_id, kind, detail, coins, xp) VALUES (?, 'plic', ?, ?, ?)", cur.id, r.stickers.map((x) => x.id).join(','), -S.PACK_PRICE, r.completed.length * S.PAGE_XP);
    return r;
  });
}

module.exports = router;
module.exports.addStickers = addStickers;
module.exports.cumparaPlic = cumparaPlic;
module.exports.albumState = albumState;
module.exports.ownedMap = ownedMap;
module.exports.pentruLectie = pentruLectie;
