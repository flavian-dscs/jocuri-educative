'use strict';
// 📊 Raportul învățării, pentru director: consiliul de administrație (forma internă) și inspectorat (fără nume).
// Doar adună ce există deja: evaluarea finală, testele de unitate, exercițiile, învățarea remedială, Evaluarea Națională
// și activitatea cadrelor didactice. Nu calculează nimic nou despre copii, nu clasează învățătorii și nu face topuri.
// Forma pentru inspectorat: fără numele învățătorilor, fără activitatea lor, iar orice grup de 1–4 copii apare „sub 5”.
const express = require('express');
const { one, all, run, log, db } = require('../db');
const { HttpError, requireUser, requireOrgMember, isOrgAdmin } = require('../auth');
const { className, currentSchoolYear } = require('../domain');
const EV = require('../evaluare');
const EF = require('../evaluare-finala');

db.exec(`CREATE TABLE IF NOT EXISTS raport_invatare (
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  perioada    TEXT NOT NULL,
  masuri      TEXT,                                   -- măsurile scrise (sau rescrise) de director
  reg_intern  INTEGER REFERENCES reg_randuri(id) ON DELETE SET NULL,  -- numărul din registru, forma pentru consiliu
  reg_insp    INTEGER REFERENCES reg_randuri(id) ON DELETE SET NULL,  -- numărul din registru, forma pentru inspectorat
  updated_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  updated_at  TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (org_id, perioada)
);`);

const FORME = { intern: 'pentru consiliul de administrație', inspectorat: 'pentru inspectorat' };
const PRAG = 5; // grupurile mai mici de 5 copii nu apar ca număr în forma pentru inspectorat
const procent = (ok, n) => (n ? Math.round((100 * ok) / n) : null);
const json = (v, d) => {
  try {
    return v ? JSON.parse(v) : d;
  } catch {
    return d;
  }
};

/** Cine vede: directorul toată școala; învățătorul doar clasele lui (forma internă). Restul personalului: nu. */
function acces(req) {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId);
  if (isOrgAdmin(req.user, orgId)) return { orgId, director: true, clase: null };
  const clase = all(
    `SELECT id FROM classes WHERE org_id = ? AND active = 1 AND (homeroom_user_id = ? OR id IN (SELECT class_id FROM class_teachers WHERE user_id = ?))`,
    orgId, req.user.id, req.user.id,
  ).map((c) => c.id);
  if (!clase.length) throw new HttpError(403, 'Raportul îl văd directorul și, pentru clasa lui, învățătorul.');
  return { orgId, director: false, clase: new Set(clase) };
}

/** Perioada aleasă: un modul sau anul școlar (aceleași perioade ca la calificative). */
function perioadaAleasa(orgId, id) {
  const P = EV.perioade(orgId);
  const p = P.lista.find((x) => x.id === id) || P.lista.find((x) => x.id.endsWith('-an'));
  return { ...p, lista: P.lista };
}

/** Raportul, în forma cerută. `vede` = clasele învățătorului (null = toată școala). */
function raport(orgId, { perioada, forma = 'intern', vede = null, userId = null } = {}) {
  if (!FORME[forma]) forma = 'intern';
  const insp = forma === 'inspectorat';
  // în forma pentru inspectorat, un număr de copii între 1 și 4 nu se arată
  const n = (x) => (insp && x > 0 && x < PRAG ? 'sub 5' : x);
  const dist = (d) => (d ? Object.fromEntries(Object.entries(d).map(([k, v]) => [k, n(v)])) : d);
  const per = perioadaAleasa(orgId, perioada);
  const de = per.de, pana = per.pana;
  const org = one('SELECT name, city, county, address, phone, email FROM organizations WHERE id = ?', orgId);
  const clase = all(
    `SELECT c.*, u.name AS inv FROM classes c LEFT JOIN users u ON u.id = c.homeroom_user_id
      WHERE c.org_id = ? AND c.active = 1 AND c.grade BETWEEN 0 AND 4 ORDER BY c.grade, c.letter`, orgId,
  ).filter((c) => !vede || vede.has(c.id));
  const ids = clase.map((c) => c.id);
  const IN = ids.length ? `IN (${ids.map(() => '?').join(',')})` : 'IN (NULL)';
  const numeClasa = (c) => className(c);
  const mic = (t) => String(t).replace(/^Clasa/, 'clasa');

  // ---------- 1. pe scurt ----------
  const elevi = ids.length ? one(`SELECT COUNT(*) AS n FROM students WHERE active = 1 AND class_id ${IN}`, ...ids).n : 0;
  const ans = ids.length
    ? one(`SELECT COUNT(*) AS n, SUM(correct) AS ok, COUNT(DISTINCT student_id) AS activi FROM answers
            WHERE class_id ${IN} AND student_id IS NOT NULL AND created_at >= ? AND created_at < date(?, '+1 day')`, ...ids, de, pana)
    : { n: 0, ok: 0, activi: 0 };

  // ---------- evaluarea inițială și cea finală (punctul 3), în perioadă ----------
  const evaluari = [];
  for (const c of clase)
    for (const s of all('SELECT * FROM ef_sesiuni WHERE class_id = ? AND zi BETWEEN ? AND ? ORDER BY zi', c.id, de, pana)) {
      const t = EF.teste().get(s.test_id);
      if (!t) continue;
      const r = EF.raport(s);
      if (!r.prezenti) continue;
      evaluari.push({ c, t, r });
    }
  const finale = evaluari.filter((x) => x.t.fel === 'final');
  const initiale = evaluari.filter((x) => x.t.fel === 'initial');
  // competențele: din evaluarea finală; dacă nu e încă dată în perioadă, din cea inițială
  const dinFinala = finale.length > 0;
  const compEval = (dinFinala ? finale : initiale).flatMap(({ c, r }) => r.competente.filter((x) => x.procent != null).map((x) => ({ ...x, c, materie: r.test.materie_nume })));
  const formate = compEval.filter((x) => x.nivel === 'formata').length;
  // comparațiile inițial → final (clasele cu ambele teste la aceeași materie)
  const comparatii = finale.map(({ c, t }) => EF.comparatie(c, t.materie)).filter(Boolean);
  const medie = (xs) => (xs.length ? Math.round(xs.reduce((a, x) => a + x, 0) / xs.length) : null);

  // ---------- învățarea remedială ----------
  const IR = require('./remediere').raportScoalaIR(orgId);
  const irClase = IR.clase.filter((c) => !vede || vede.has(c.id));
  const irSum = (k) => irClase.reduce((t, c) => t + (c[k] || 0), 0);
  const irProgres = { reevaluati: 0, au_crescut: 0 };
  for (const c of irClase) for (const m of Object.values(c.materii)) (irProgres.reevaluati += m.reevaluati), (irProgres.au_crescut += m.au_crescut);

  const pe_scurt = [
    {
      cifra: ans.activi, din: elevi, eticheta: 'elevi au lucrat în aplicație',
      sens: elevi ? `${procent(ans.activi, elevi)}% dintre elevii claselor CP–IV au răspuns la cel puțin o întrebare în perioadă (${ans.n} răspunsuri, ${procent(ans.ok, ans.n) ?? 0}% corecte).` : 'Școala nu are încă elevi în clase.',
    },
    {
      cifra: formate, din: compEval.length, eticheta: `competențe formate la evaluarea ${dinFinala ? 'finală' : 'inițială'}`,
      sens: compEval.length
        ? `Din ${compEval.length} competențe evaluate (pe clase și materii), ${formate} au cel puțin 75% din punctaj. ${
          comparatii.length
            ? `La ${comparatii.length} ${comparatii.length === 1 ? 'clasă și materie' : 'clase și materii'} cu ambele evaluări, media a trecut de la ${medie(comparatii.map((x) => x.initial.media))}% (inițial) la ${medie(comparatii.map((x) => x.final.media))}% (final); ${n(comparatii.reduce((a, x) => a + x.elevi.au_urcat, 0))} din ${n(comparatii.reduce((a, x) => a + x.elevi.comparati, 0))} elevi au urcat cel puțin un calificativ.`
            : dinFinala ? 'Comparația cu începutul anului apare când clasa are și evaluarea inițială la aceeași materie.' : 'Evaluarea finală vine la sfârșitul anului.'}`
        : 'Evaluările inițială și finală nu au fost date în această perioadă; secțiunea se completează după ele.',
    },
    {
      cifra: n(irSum('in_grupe')), eticheta: 'copii în grupele de învățare remedială',
      sens: irProgres.reevaluati
        ? `${n(irProgres.au_crescut)} din ${n(irProgres.reevaluati)} reevaluări (pe materii) arată creștere față de evaluarea inițială ÎR; ${irSum('sedinte')} ore remediale ținute.`
        : `${irSum('sedinte')} ore remediale ținute; reevaluarea de progres nu a fost încă făcută.`,
    },
  ];

  // ---------- 2. pe clase și materii ----------
  const teste = (c) => {
    const lista = all(
      `SELECT * FROM homework WHERE class_id = ? AND kind = 'test' AND json_extract(options, '$.ir') IS NULL AND date(created_at) BETWEEN ? AND ?`, c.id, de, pana,
    );
    const d = { FB: 0, B: 0, S: 0, I: 0 };
    let trimise = 0;
    for (const h of lista) {
      const puse = new Map(all('SELECT student_id, calificativ FROM calificative WHERE homework_id = ?', h.id).map((r) => [r.student_id, r.calificativ]));
      for (const r of all('SELECT r.student_id, r.correct, r.total FROM homework_results r JOIN students s ON s.id = r.student_id AND s.active = 1 WHERE r.homework_id = ?', h.id)) {
        trimise++;
        d[puse.get(r.student_id) || EV.propune(procent(r.correct, r.total))]++;
      }
    }
    return { teste: lista.length, lucrari: trimise, distributie: d };
  };
  const scurt = (r) => ({ zi: r.sesiune.zi, prezenti: n(r.prezenti), media: r.media, distributie: dist(r.toate_confirmate ? r.confirmate_dist : r.propuse), doar_propuse: !r.toate_confirmate });
  const pe_clase = clase.map((c) => {
    const ini = initiale.filter((x) => x.c.id === c.id).map(({ t, r }) => ({ materie: r.test.materie_nume, ...scurt(r), neconfirmate: r.prezenti - r.confirmate, t: t.id }));
    const f = finale.filter((x) => x.c.id === c.id).map(({ t, r }) => ({
      materie: r.test.materie_nume, zi: r.sesiune.zi, prezenti: n(r.prezenti), media: r.media,
      confirmate: r.confirmate, neconfirmate: r.prezenti - r.confirmate,
      // ce se raportează: calificativele confirmate de învățător; până la confirmare, cele propuse, marcate ca atare
      distributie: dist(r.toate_confirmate ? r.confirmate_dist : r.propuse), doar_propuse: !r.toate_confirmate,
      // evaluarea inițială a clasei la aceeași materie (de la începutul anului, chiar dacă e în altă perioadă)
      initiala: (() => {
        const cmp = EF.comparatie(c, t.materie);
        return cmp ? { zi: cmp.initial.zi, prezenti: n(cmp.initial.prezenti), media: cmp.initial.media, distributie: dist(cmp.initial.distributie), au_urcat: n(cmp.elevi.au_urcat), comparati: n(cmp.elevi.comparati) } : null;
      })(),
      t: t.id,
    }));
    const u = teste(c);
    return { id: c.id, clasa: numeClasa(c), grade: c.grade, invatator: insp ? null : c.inv || null, initiale: ini, finale: f, teste: { ...u, lucrari: n(u.lucrari), distributie: dist(u.distributie) } };
  });

  // ---------- 3. competențele cele mai slabe (din evaluarea finală; altfel din exercițiile pe unități) ----------
  let competente;
  let sursa;
  if (compEval.length) {
    sursa = dinFinala ? 'evaluarea finală' : 'evaluarea inițială';
    competente = [...compEval].sort((a, b) => a.procent - b.procent).slice(0, 5).map((x) => ({
      clasa: numeClasa(x.c), class_id: x.c.id, materie: x.materie, cod: x.cod, text: x.text, procent: x.procent, lectii: x.lectii.map((l) => l.titlu),
    }));
  } else {
    sursa = 'exercițiile din aplicație (unitățile de învățare, cel puțin 20 de răspunsuri)';
    competente = clase.flatMap((c) => EV.unitati(c).filter((u) => u.raspunsuri >= 20).map((u) => ({
      clasa: numeClasa(c), class_id: c.id, materie: u.materie, cod: null, text: `Unitatea „${u.unitate}”`, procent: u.procent, lectii: u.lectii.slice(0, 3).map((l) => l.titlu),
    }))).sort((a, b) => a.procent - b.procent).slice(0, 5);
  }
  // ce face clasa pentru ele: ore remediale, teme de recuperare și teste date în perioadă (doar cifre, fără note)
  for (const x of competente) {
    x.ore_remediale = one('SELECT COUNT(*) AS n FROM ir_sedinte s JOIN ir_grupe g ON g.id = s.grupa_id WHERE g.class_id = ? AND s.zi BETWEEN ? AND ?', x.class_id, de, pana).n;
    x.teme = one("SELECT COUNT(*) AS n FROM homework WHERE class_id = ? AND kind = 'tema' AND date(created_at) BETWEEN ? AND ?", x.class_id, de, pana).n;
  }

  // ---------- 4. Evaluarea Națională (rezultatele reale, după mai) ----------
  let en = null;
  try {
    const EN = require('../evaluare-nationala');
    const an = currentSchoolYear();
    const date = EN.raportScoala(orgId, an);
    const niveluri = date.niveluri.map((nv) => ({
      nume: nv.nume, grade: nv.grade,
      probe: nv.probe.filter((p) => p.evaluati).map((p) => ({
        nume: p.nume, evaluati: n(p.evaluati), media: p.media, distributie: dist(p.distributie), arii: p.arii,
        clase: p.clase.filter((c) => !vede || vede.has(c.class_id)).map((c) => ({ clasa: c.clasa, prezenti: n(c.prezenti), media: c.media })),
      })),
      pii: dist(nv.pii),
    })).filter((nv) => nv.probe.length);
    if (niveluri.length) en = { an, niveluri, plan: EN.textRaportScoala(orgId, an)?.plan || null };
  } catch {
    en = null;
  }

  // ---------- 5. învățarea remedială ----------
  const remediere = {
    clase: irClase.map((c) => ({
      clasa: c.nume, elevi: c.elevi, in_grupe: n(c.in_grupe), grupe: c.grupe, pii: n(c.pii), sedinte: c.sedinte, prezenta: c.prezenta,
      progres: Object.fromEntries(Object.entries(c.materii).map(([m, x]) => [m, x.reevaluati ? { de_la: x.de_la, la: x.la, au_crescut: n(x.au_crescut), din: n(x.reevaluati) } : null])),
      fluenta: c.fluenta ? { masurati: n(c.fluenta.masurati), sub_reper: n(c.fluenta.sub_reper) } : null,
    })),
    materii: IR.materii,
  };

  // ---------- 6. activitatea cadrelor didactice (doar forma internă; cifre, nu note; ordinea alfabetică) ----------
  let profesori = null;
  if (!insp) {
    const membri = all(
      `SELECT u.id, u.name FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.active = 1 AND m.role IN ('profesor', 'director')
        ORDER BY u.name COLLATE NOCASE`, orgId,
    ).filter((u) => !vede || u.id === userId);
    profesori = membri.map((u) => ({
      nume: u.name,
      lectii: one('SELECT COUNT(*) AS n FROM game_sessions WHERE org_id = ? AND user_id = ? AND started_at >= ? AND started_at < date(?, \'+1 day\')', orgId, u.id, de, pana).n,
      teste: one("SELECT COUNT(*) AS n FROM homework WHERE org_id = ? AND created_by = ? AND kind = 'test' AND date(created_at) BETWEEN ? AND ?", orgId, u.id, de, pana).n,
      teme: one("SELECT COUNT(*) AS n FROM homework WHERE org_id = ? AND created_by = ? AND kind = 'tema' AND date(created_at) BETWEEN ? AND ?", orgId, u.id, de, pana).n,
      ore_remediale: one('SELECT COUNT(*) AS n FROM ir_sedinte s JOIN ir_grupe g ON g.id = s.grupa_id JOIN classes c ON c.id = g.class_id WHERE c.org_id = ? AND s.created_by = ? AND s.zi BETWEEN ? AND ?', orgId, u.id, de, pana).n,
      evaluari_finale: one('SELECT COUNT(*) AS n FROM ef_sesiuni s JOIN classes c ON c.id = s.class_id WHERE c.org_id = ? AND s.created_by = ? AND s.zi BETWEEN ? AND ?', orgId, u.id, de, pana).n,
    })).filter((p) => p.lectii || p.teste || p.teme || p.ore_remediale || p.evaluari_finale);
  }

  // ---------- 7. măsurile: ciorna după reguli fixe, pe care directorul o rescrie ----------
  const ciorna = [];
  for (const x of competente.filter((c) => c.procent < 50))
    ciorna.push(`La ${mic(x.clasa)}, ${x.materie}: ${x.cod ? `competența ${x.cod}` : x.text} are ${x.procent}% din punctaj. Măsură: ore de recuperare pe ea${x.lectii.length ? ` (lecțiile ${x.lectii.slice(0, 2).map((l) => `„${l}”`).join(', ')})` : ''} și o reevaluare scurtă după patru săptămâni.`);
  for (const x of competente.filter((c) => c.procent >= 50 && c.procent < 75).slice(0, 2))
    ciorna.push(`La ${mic(x.clasa)}, ${x.materie}: ${x.cod ? `competența ${x.cod}` : x.text} este în curs de formare (${x.procent}%). Măsură: exerciții de consolidare în orele obișnuite și ca temă.`);
  if (elevi && procent(ans.activi, elevi) < 60) ciorna.push(`Doar ${procent(ans.activi, elevi)}% dintre elevi au lucrat în aplicație în perioadă. Măsură: câte o lecție sau un joc pe săptămână la fiecare clasă și tema de acasă din aplicație.`);
  const neconf = pe_clase.reduce((t, c) => t + (dinFinala ? c.finale : c.initiale).reduce((a, f) => a + f.neconfirmate, 0), 0);
  if (neconf) ciorna.push(`La evaluarea ${dinFinala ? 'finală' : 'inițială'} sunt ${n(neconf)} calificative încă neconfirmate de învățători. Măsură: confirmarea lor înainte de consiliul profesoral.`);
  if (irSum('in_grupe') && irProgres.reevaluati === 0) ciorna.push('La învățarea remedială nu s-a făcut încă reevaluarea de progres. Măsură: evaluarea de progres pentru copiii din grupe, ca să se vadă cine poate ieși din ÎR.');
  if (en) for (const nv of en.niveluri) for (const p of nv.probe) for (const a of p.arii.filter((x) => x.procent < 50))
    ciorna.push(`Evaluarea Națională, ${nv.nume}, ${p.nume}: aria „${a.nume}” are ${a.procent}%. Măsură: inclusă în planul de acțiune al școlii.`);
  if (!ciorna.length) ciorna.push('Nu reiese nicio zonă sub 50% în datele perioadei. Măsură: menținerea ritmului de lucru și evaluarea de la sfârșitul perioadei următoare.');

  const salvat = one('SELECT * FROM raport_invatare WHERE org_id = ? AND perioada = ?', orgId, per.id);
  const numar = (regId) => {
    if (!regId) return null;
    const r = one('SELECT nr, data, anulat_la FROM reg_randuri WHERE id = ?', regId);
    return r && !r.anulat_la ? `${r.nr}/${r.data.split('-').reverse().join('.')}` : null;
  };
  return {
    forma, forma_nume: FORME[forma], prag: PRAG,
    scoala: { nume: org?.name || '', localitatea: org?.city || '', judetul: org?.county || '', adresa: org?.address || '', telefon: org?.phone || '', email: org?.email || '' },
    director: one("SELECT u.name FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.role = 'director' AND m.active = 1 ORDER BY m.user_id LIMIT 1", orgId)?.name || '',
    perioada: { id: per.id, nume: per.nume, de, pana }, perioade: per.lista.map((x) => ({ id: x.id, nume: x.nume, de: x.de, pana: x.pana })),
    doar_clasele_mele: !!vede,
    pe_scurt, pe_clase, competente: { sursa, lista: competente }, en, remediere, profesori,
    masuri: { ciorna: ciorna.join('\n'), text: salvat?.masuri || null },
    numar: numar(insp ? salvat?.reg_insp : salvat?.reg_intern),
  };
}

const router = express.Router();
router.use(requireUser);

router.get('/orgs/:orgId/raport-invatare', (req, res) => {
  const a = acces(req);
  const forma = a.director && req.query.forma === 'inspectorat' ? 'inspectorat' : 'intern';
  res.json({ ...raport(a.orgId, { perioada: String(req.query.perioada || ''), forma, vede: a.clase, userId: req.user.id }), poate_edita: a.director });
});

/** Măsurile rescrise de director (rămân pe perioadă; un text gol readuce ciorna). */
router.put('/orgs/:orgId/raport-invatare/masuri', (req, res) => {
  const a = acces(req);
  if (!a.director) throw new HttpError(403, 'Măsurile le scrie directorul.');
  const per = perioadaAleasa(a.orgId, String(req.body?.perioada || ''));
  const text = String(req.body?.text ?? '').replace(/\r/g, '').slice(0, 8000).trim() || null;
  run(`INSERT INTO raport_invatare (org_id, perioada, masuri, updated_by, updated_at) VALUES (?, ?, ?, ?, datetime('now'))
       ON CONFLICT (org_id, perioada) DO UPDATE SET masuri = excluded.masuri, updated_by = excluded.updated_by, updated_at = excluded.updated_at`,
  a.orgId, per.id, text, req.user.id);
  log(req.user.id, a.orgId, 'raportul învățării: măsuri', { perioada: per.nume });
  res.json({ ok: true, text });
});

/** Numărul din registrul de intrări-ieșiri pentru raport (o singură dată pe perioadă și formă). */
router.post('/orgs/:orgId/raport-invatare/numar', (req, res) => {
  const a = acces(req);
  if (!a.director) throw new HttpError(403, 'Numărul îl ia directorul.');
  const forma = req.body?.forma === 'inspectorat' ? 'inspectorat' : 'intern';
  const per = perioadaAleasa(a.orgId, String(req.body?.perioada || ''));
  const col = forma === 'inspectorat' ? 'reg_insp' : 'reg_intern';
  const REG = require('./secretariat');
  const salvat = one('SELECT * FROM raport_invatare WHERE org_id = ? AND perioada = ?', a.orgId, per.id);
  const vechi = salvat?.[col] ? one('SELECT * FROM reg_randuri WHERE id = ? AND anulat_la IS NULL', salvat[col]) : null;
  if (vechi) return res.json({ numar: REG.nrText(vechi), nou: false });
  const reg = REG.inregistreaza(a.orgId, {
    tip: 'iesire', data: new Date().toISOString().slice(0, 10),
    emitent: forma === 'inspectorat' ? 'Inspectoratul Școlar Județean' : 'Consiliul de administrație',
    continut: `Raportul învățării · ${per.nume} (${FORME[forma]})`, repartizat: null, termen: null, dosar: null, raspuns_la: null, document_id: null,
  }, req.user.id);
  run(`INSERT INTO raport_invatare (org_id, perioada, ${col}, updated_by) VALUES (?, ?, ?, ?)
       ON CONFLICT (org_id, perioada) DO UPDATE SET ${col} = excluded.${col}, updated_by = excluded.updated_by, updated_at = datetime('now')`,
  a.orgId, per.id, reg.id, req.user.id);
  log(req.user.id, a.orgId, 'raportul învățării: număr din registru', { perioada: per.nume, forma, numar: REG.nrText(reg) });
  res.status(201).json({ numar: REG.nrText(reg), nou: true });
});

/** Exportul pentru Excel: aceleași cifre, pe secțiuni. */
router.get('/orgs/:orgId/raport-invatare.csv', (req, res) => {
  const a = acces(req);
  const forma = a.director && req.query.forma === 'inspectorat' ? 'inspectorat' : 'intern';
  const r = raport(a.orgId, { perioada: String(req.query.perioada || ''), forma, vede: a.clase, userId: req.user.id });
  const rows = [[`Raportul învățării · ${r.scoala.nume} · ${r.perioada.nume} · forma ${r.forma_nume}`], []];
  rows.push(['Pe scurt']);
  for (const x of r.pe_scurt) rows.push([x.eticheta, x.din != null ? `${x.cifra} din ${x.din}` : x.cifra, x.sens]);
  rows.push([], ['Evaluarea inițială', 'Clasa', 'Materia', 'Prezenți', 'Media %', 'FB', 'B', 'S', 'I', 'Calificative']);
  for (const c of r.pe_clase) for (const f of c.initiale) rows.push(['', c.clasa, f.materie, f.prezenti, f.media, f.distributie.FB, f.distributie.B, f.distributie.S, f.distributie.I, f.doar_propuse ? 'propuse (neconfirmate toate)' : 'confirmate']);
  rows.push([], ['Evaluarea finală', 'Clasa', 'Materia', 'Prezenți', 'Media %', 'FB', 'B', 'S', 'I', 'Calificative', 'Media la evaluarea inițială %', 'Au urcat un calificativ']);
  for (const c of r.pe_clase) for (const f of c.finale) rows.push(['', c.clasa, f.materie, f.prezenti, f.media, f.distributie.FB, f.distributie.B, f.distributie.S, f.distributie.I, f.doar_propuse ? 'propuse (neconfirmate toate)' : 'confirmate', f.initiala?.media ?? '', f.initiala ? `${f.initiala.au_urcat} din ${f.initiala.comparati}` : '']);
  rows.push([], ['Testele de unitate', 'Clasa', 'Teste', 'Lucrări', 'FB', 'B', 'S', 'I']);
  for (const c of r.pe_clase) rows.push(['', c.clasa, c.teste.teste, c.teste.lucrari, c.teste.distributie.FB, c.teste.distributie.B, c.teste.distributie.S, c.teste.distributie.I]);
  rows.push([], [`Competențele cele mai slabe (din ${r.competente.sursa})`, 'Clasa', 'Materia', 'Competența', 'Procent', 'Ore remediale', 'Teme']);
  for (const x of r.competente.lista) rows.push(['', x.clasa, x.materie, x.cod ? `${x.cod} ${x.text}` : x.text, x.procent, x.ore_remediale, x.teme]);
  rows.push([], ['Învățarea remedială', 'Clasa', 'Elevi', 'În grupe', 'Grupe', 'PII', 'Ore', 'Prezență %']);
  for (const c of r.remediere.clase) rows.push(['', c.clasa, c.elevi, c.in_grupe, c.grupe, c.pii, c.sedinte, c.prezenta]);
  if (r.profesori) {
    rows.push([], ['Activitatea cadrelor didactice', 'Numele', 'Lecții și jocuri', 'Teste', 'Teme', 'Ore remediale', 'Evaluări (inițiale și finale)']);
    for (const p of r.profesori) rows.push(['', p.nume, p.lectii, p.teste, p.teme, p.ore_remediale, p.evaluari_finale]);
  }
  rows.push([], ['Măsurile propuse'], ...String(r.masuri.text || r.masuri.ciorna).split('\n').map((l) => ['', l]));
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="raportul-invatarii-${r.perioada.id}-${forma}.csv"`);
  res.send(require('../csv').csv(rows));
});

module.exports = { router, raport, FORME, PRAG };
