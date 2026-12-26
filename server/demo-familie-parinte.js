'use strict';
// Școala demo: datele de acasă ale familiilor demo (parinte). Apelat din server/demo-scoala.js, în aceeași tranzacție.
// Ce vede părintele: mesajele de după lecții (cu idei de discutat acasă), raportul săptămânii (săptămâna asta și
// cea trecută), harta cu recomandarea, Promisiunea (în curs și istoricul), fișele, timpul câștigat cu întrebări,
// setările; și partea socială: prieteni (ceilalți copii demo și colegi de clasă), cereri, reacții, liga săptămânii,
// provocări, insigne, dueluri, șah cu prietenii și chatul dintre prieteni.
// Totul e relativ la „acum”, ca datele să arate proaspete la orice prezentare.
const fs = require('node:fs');
const path = require('node:path');
const { one, all, run } = require('./db');

const RADACINA = path.join(__dirname, '..');
const pad = (n) => String(n).padStart(2, '0');
const sql = (ms) => new Date(ms).toISOString().slice(0, 19).replace('T', ' ');
/** Diferența ora României – UTC (ms), la momentul dat (iarna +2, vara +3). */
function ofsRo(ms) {
  const d = new Date(ms);
  return Date.parse(d.toLocaleString('en-US', { timeZone: 'Europe/Bucharest' })) - Date.parse(d.toLocaleString('en-US', { timeZone: 'UTC' }));
}
/** Momentul (ms) zilei `zi` (YYYY-MM-DD, ora României) la ora h:m, ora României. */
function laRo(zi, h, m = 0) {
  const g = Date.parse(`${zi}T${pad(h)}:${pad(m)}:00Z`);
  return g - ofsRo(g);
}

// ---------- lecțiile animate (titlu, icon, materie, programa), citite direct din module ----------
// Pe server, lectii-animate.js le încarcă asincron la pornire; aici suntem într-o tranzacție sincronă, așa că
// le citim din fișiere (aceleași date, aceeași ordine ca LISTA din index.mjs).
let ANIM = null;
function animate() {
  const LA = require('./lectii-animate');
  if (LA.toate().length) return new Map(LA.toate().map((l) => [l.id, l]));
  if (ANIM) return ANIM;
  ANIM = new Map();
  const dosar = path.join(RADACINA, 'public', 'js', 'lectii-animate');
  try {
    const m = fs.readFileSync(path.join(dosar, 'index.mjs'), 'utf8').match(/export const LISTA = (\[[\s\S]*?\]);/);
    for (const id of m ? Function(`return ${m[1]}`)() : []) {
      try {
        const x = fs.readFileSync(path.join(dosar, `${id}.mjs`), 'utf8').match(/export const LECTIE = (\{.*\});/);
        const l = x && Function(`return ${x[1]}`)();
        if (l?.id === id) ANIM.set(id, l);
      } catch {
        /* lecția fără metadate: o sărim */
      }
    }
  } catch (e) {
    console.error('Școala demo (familie): lecțiile animate', e.message);
  }
  return ANIM;
}

/** Materiile pregătitoarei, ca în familie.js (materiiCP): unitățile programei cu lecțiile animate care le acoperă. */
function materiiCP() {
  const ORDINE = ['matematica', 'romana', 'dezvoltare', 'limba-moderna', 'muzica', 'arte', 'educatie-fizica'];
  const dosar = path.join(RADACINA, 'curriculum', 'programe');
  const programe = fs.readdirSync(dosar).filter((f) => /^0-.*\.json$/.test(f))
    .map((f) => JSON.parse(fs.readFileSync(path.join(dosar, f), 'utf8')))
    .filter((p) => p.tip === 'trunchi comun')
    .sort((a, b) => (ORDINE.indexOf(a.materie) + 1 || 99) - (ORDINE.indexOf(b.materie) + 1 || 99));
  const pe = new Map();
  for (const l of animate().values()) if (l.clasa === 0) for (const p of l.programa || []) (pe.get(p) || pe.set(p, []).get(p)).push(l);
  return programe.map((p) => {
    const puse = new Set();
    const unitati = p.unitati.map((u) => {
      const lectii = [];
      for (const lp of u.lectii) for (const a of pe.get(lp.id) || []) if (!puse.has(a.id)) (puse.add(a.id), lectii.push(a));
      return { titlu: u.titlu, lectii };
    }).filter((u) => u.lectii.length);
    return { subject: p.materie, nume: p.disciplina, unitati };
  }).filter((m) => m.unitati.length);
}

/** Drumul copilului, cu tipul fiecărei lecții: 'animata' (pregătitoarea) sau 'lectie' (exerciții), plus lecția animată a ei. */
function drumul(s, grade) {
  const F = require('./familie');
  const d = F.drumCopil(s);
  const anim = new Map();
  for (const a of animate().values()) if (a.clasa === grade) for (const p of a.programa || []) if (!anim.has(p)) anim.set(p, a);
  const conv = (m) => ({ subject: m.subject, nume: m.nume, unitati: m.unitati.map((u) => ({ titlu: u.titlu, lectii: u.lectii.map((l) => ({ id: l.id, titlu: l.titlu, tip: 'lectie', anim: anim.get(l.id) || null })) })) });
  if (grade !== 0) return d.materii.map(conv);
  const cp = materiiCP().map((m) => ({ subject: m.subject, nume: m.nume, unitati: m.unitati.map((u) => ({ titlu: u.titlu, lectii: u.lectii.map((a) => ({ id: a.id, titlu: a.titlu, tip: 'animata', anim: a })) })) }));
  const stiai = d.materii.find((m) => m.subject === 'stiai');
  return stiai ? [...cp, conv(stiai)] : cp;
}

/** Întrebări dintr-o lecție: din banca ei (public/intrebari/<id>.json) sau din generatorul jocurilor. */
function intrebari(id, n, rng) {
  const out = [];
  const f = path.join(RADACINA, 'public', 'intrebari', `${id}.json`);
  if (fs.existsSync(f)) {
    try {
      const b = JSON.parse(fs.readFileSync(f, 'utf8'));
      for (const x of [...(b.usor || []), ...(b.normal || [])]) {
        if (!Array.isArray(x) || !x[0] || x[1] == null || !Array.isArray(x[2]) || !x[2].length) continue;
        out.push({ prompt: String(x[0]), corect: String(x[1]), gresite: x[2].map(String) });
      }
    } catch {
      /* banca stricată: trecem la generator */
    }
  }
  if (!out.length) {
    const C = require('./catalog').catalog();
    const l = C.L.gaseste(id);
    const vazute = new Set();
    for (let k = 0; l && k < n * 5 && out.length < n; k++) {
      let ex;
      try {
        ex = C.L.exercitiu(l);
      } catch {
        continue;
      }
      if (!ex || ex.potrivire || !Array.isArray(ex.choices) || ex.choices.length < 2 || ex.correctIndex == null) continue;
      const prompt = `${ex.visual ? `${ex.visual} ` : ''}${ex.prompt}`.replace(/\s+/g, ' ').trim();
      if (vazute.has(prompt)) continue;
      vazute.add(prompt);
      out.push({ prompt, corect: String(ex.choices[ex.correctIndex]), gresite: ex.choices.filter((_, i) => i !== ex.correctIndex).map(String) });
    }
  }
  // amestecăm, ca să nu fie mereu primele din bancă
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out.slice(0, n);
}

/** 3 idei de discutat acasă (ca discutii.alege), din șablonul lecției, fără să pornim generarea cu AI. */
function ideiLectie(lessonId, dupa, gender) {
  const D = require('./discutii');
  const N = require('./notificari');
  let items = [];
  try {
    items = D.sablon(lessonId);
  } catch {
    return [];
  }
  const pe = new Map();
  for (const x of items) pe.set(x.topic, [...(pe.get(x.topic) || []), x]);
  const altele = Object.keys(D.TOPICURI).filter((k) => k !== 'intrebare' && pe.has(k));
  const ales = [];
  const intreb = pe.get('intrebare');
  if (intreb) ales.push(intreb[dupa % intreb.length]);
  for (let k = 0; k < altele.length && ales.length < 3; k++) {
    const lista = pe.get(altele[(dupa * 2 + k) % altele.length]);
    ales.push(lista[Math.floor(dupa / altele.length) % lista.length]);
  }
  return ales.map((x) => ({ ...x, text: N.dupaGen(x.text, gender), icon: D.TOPICURI[x.topic].icon, nume: D.TOPICURI[x.topic].nume }));
}

// ---------- texte ----------
const PROMISIUNI = [
  // [premiul de acum, emoji, premiul de dinainte (dat), emoji]
  ['un ursuleț de pluș', '🧸', 'o înghețată mare', '🍦'],
  ['o minge nouă', '⚽', 'o tură cu trotineta în parc', '🛴'],
  ['un set de acuarele', '🎨', 'o după-amiază la patinoar', '🎡'],
  ['un puzzle cu 500 de piese', '🧩', 'o seară de film în familie', '🎬'],
  ['o carte cu povești despre animale', '📚', 'o pizza făcută împreună', '🍕'],
];
// conversațiile dintre prieteni: [cine scrie ('eu' / 'el'), text (de la clasa a II-a), fraza gata făcută (index în chat.FRAZE) sau emoji]
const CONVERSATII = [
  [
    ['el', 'Salut! Ce faci?', 0],
    ['eu', 'Salut! Am terminat o lecție la mate 📚', 3],
    ['el', 'Bravo! Eu am luat trei stele la română 😀', 1],
    ['eu', 'Te provoc la un duel după teme! ⚔️', 7],
    ['el', 'Bine! Pregătește-te 😄', 8],
    ['eu', null, '👍'],
  ],
  [
    ['eu', 'Am urcat în clasament săptămâna asta! 🏆', 5],
    ['el', 'Super! Felicitări! 🎉', 1],
    ['el', 'Tu ce lecție faci acum?', 9],
    ['eu', 'Am început o unitate nouă. E despre plante 🌱', 4],
    ['el', null, '🔥'],
    ['eu', 'Mulțumesc! Mâine facem iar o lecție?', 10],
    ['el', 'Da! Hai că poți! 💪', 8],
  ],
];

// ---------- populeaza ----------
function populeaza(ctx) {
  const F = require('./familie');
  const N = require('./notificari');
  const Pr = require('./promisiune');
  const LA = require('./lectii-animate');
  const C = require('./catalog').catalog();
  const Du = require('./duel');
  const Chat = require('./chat');
  require('./harta-mea'); // recomandare_parinte
  require('./setari-copil'); // setari_copil
  require('./timp-bonus'); // timp_bonus + coloanele bonus din setari_copil
  require('./comunitate'); // sapt_copil
  require('./sah-prieteni'); // sah_prieteni
  require('./test-unitate'); // tabelele testelor (citite de recomandare)
  const R = require('../public/js/sah-reguli.mjs');
  const AIS = require('../public/js/sah-pioni.mjs');

  const { rng } = ctx;
  const intre = (a, b) => a + Math.floor(rng() * (b - a + 1));
  const ACUM = Date.now();
  const azi = F.ziRo();
  const luni = F.luniDin(azi);
  const luniTrecut = F.plusZile(luni, -7);
  const oraAcum = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Bucharest', hour: '2-digit', hourCycle: 'h23' }).format(new Date(ACUM)));
  /** Un moment din trecut: ziua `zi` la ora dată (ora României), dar niciodată după „acum”. */
  const moment = (zi, h, m = 0) => Math.min(laRo(zi, h, m), ACUM - intre(25, 70) * 60e3);
  const ziK = (k) => F.plusZile(azi, -k);
  const kids = ctx.familii.map((f) => ({ ...f, grade: f.clasa.grade, s: f.elev }));

  // ================= partea părintelui: lecții, mesaje, raport, promisiune, fișe =================
  kids.forEach((K, ki) => {
    const s = K.s;
    const grade = K.grade;
    const p = K.parinte;
    const stele = []; // { n, sursa, ref, zi, t }
    const notif = []; // { kind, title, data, t }
    const lectieInfo = (id) => C.lectie(id) || null;
    let nrNotifLectie = 0;
    const fiseNoi = new Set(); // fișele puse aici (doar pe ele le completăm)

    // 1) steluțele puse de școala demo fără lecție (ref gol): le legăm de lecțiile parcurse din drum, cel mult 3 pe lecție
    const facute = all('SELECT lesson, at FROM drum WHERE student_id = ? AND facuta = 1 ORDER BY at', s.id);
    const vechi = all("SELECT * FROM stele_copil WHERE student_id = ? AND ref = '' ORDER BY zi, id", s.id);
    const folosite = new Set();
    for (const r of vechi) {
      const zi = r.zi;
      let l = facute.find((x) => !folosite.has(x.lesson) && F.ziRoDin(x.at) === zi) || facute.find((x) => !folosite.has(x.lesson) && F.ziRoDin(x.at) <= zi) || facute.find((x) => !folosite.has(x.lesson));
      if (!l) l = facute[vechi.indexOf(r) % Math.max(1, facute.length)];
      if (l) folosite.add(l.lesson);
      const ref = l?.lesson || '';
      const sursa = r.sursa === 'lectie' && ref && !lectieInfo(ref) && animate().has(ref) ? 'animata' : r.sursa;
      stele.push({ n: Math.min(3, r.n), sursa, ref, zi, t: Date.parse(`${r.created_at.replace(' ', 'T')}Z`) });
    }
    run("DELETE FROM stele_copil WHERE student_id = ? AND ref = ''", s.id);

    // 2) drumul copilului și ce urmează pe fiecare materie
    const materii = drumul(s, grade);
    const facuteSet = new Set(facute.map((x) => x.lesson));
    const urmatoarea = (subject) => {
      const m = materii.find((x) => x.subject === subject);
      for (const u of m?.unitati || []) for (const l of u.lectii) if (!facuteSet.has(l.id)) return { l, m, u };
      return null;
    };
    const altaMaterie = materii.find((m) => !['romana', 'matematica', 'stiai'].includes(m.subject))?.subject || 'stiai';

    /** O lecție parcursă acasă: drumul, răspunsurile, steluțele și mesajul pentru părinte. */
    const lectieFacuta = (x, t, { mesaj = true, corecte = null, cuStele = true } = {}) => {
      if (!x) return null;
      const { l } = x;
      const zi = F.ziRoDin(sql(t));
      run("INSERT INTO drum (student_id, lesson, facuta, at) VALUES (?, ?, 1, ?) ON CONFLICT (student_id, lesson) DO UPDATE SET facuta = 1, at = excluded.at", s.id, l.id, sql(t));
      facuteSet.add(l.id);
      const total = 10;
      if (l.tip === 'animata') {
        const c = corecte ?? intre(8, 10);
        const n = c >= total - 1 ? 3 : c >= total * 0.6 ? 2 : 1;
        stele.push({ n, sursa: 'animata', ref: l.id, zi, t });
        if (mesaj) notif.push({ kind: 'animata', t: t + 60e3, title: `${s.first_name} a urmărit lecția animată „${l.titlu}”`, data: { lectie: l.id, titlu: l.titlu, icon: l.anim.icon, materie: LA.materie(l.anim.materie), correct: c, total, stele: n } });
        return { zi, n };
      }
      const info = lectieInfo(l.id);
      const qs = intrebari(l.id, total, rng);
      const c0 = corecte ?? (rng() < 0.25 ? 10 : intre(8, 9)); // de obicei 1–2 greșeli: părintele vede ce e de exersat
      const c = qs.length ? Math.min(qs.length, c0) : c0;
      const gresite = new Set();
      while (gresite.size < qs.length - c) gresite.add(intre(0, qs.length - 1));
      const greseli = [];
      qs.forEach((q, i) => {
        const ok = !gresite.has(i);
        const choices = [q.corect, ...q.gresite.slice(0, 3)];
        const answer = ok ? q.corect : q.gresite[0];
        if (!ok) greseli.push({ prompt: q.prompt.slice(0, 200), answer: q.corect.slice(0, 100) });
        run(
          'INSERT INTO answers (org_id, class_id, student_id, subject, topic, lesson, cheie, prompt, answer, correct, exercise, created_at) VALUES (?, NULL, ?, ?, NULL, ?, ?, ?, ?, ?, ?, ?)',
          s.org_id, s.id, info?.subject || x.m.subject, l.id, `${q.prompt}|${answer}`.slice(0, 480), q.prompt.slice(0, 300), answer.slice(0, 160), ok ? 1 : 0,
          ok ? null : JSON.stringify({ subject: info?.subject || x.m.subject, topic: null, prompt: q.prompt, choices, correctIndex: 0, lectie: l.id }), sql(t - (qs.length - i) * 40e3),
        );
      });
      const n = Math.max(1, N.stele(c, qs.length || total));
      if (cuStele) stele.push({ n, sursa: 'lectie', ref: l.id, zi, t });
      if (mesaj && info) {
        const idei = ideiLectie(l.id, nrNotifLectie++, s.gender);
        notif.push({ kind: 'lectie', t: t + 60e3, title: `${s.first_name} a terminat lecția „${info.titlu}”`, data: { lesson: l.id, titlu: info.titlu, materie: info.materie, subject: info.subject, unitate: info.unitate, correct: c, total: qs.length || total, stele: n, idei, greseli: greseli.slice(0, 2) } });
      }
      // fișa lecției (doar lecțiile din catalog au fișă)
      if (info && run('INSERT OR IGNORE INTO fise_familie (student_id, lesson, deschisa, deschisa_la, created_at) VALUES (?, ?, 1, ?, ?)', s.id, l.id, zi, sql(t + 90e3)).changes) fiseNoi.add(l.id);
      return { zi, n, info };
    };
    /** Lecția animată a unei lecții (clasele I–IV): steluțele ei și, uneori, mesajul. */
    const animataVazuta = (x, t, mesaj) => {
      const a = x?.l.anim;
      if (!a || x.l.tip === 'animata') return;
      const c = intre(8, 10);
      const n = c >= 9 ? 3 : 2;
      stele.push({ n, sursa: 'animata', ref: a.id, zi: F.ziRoDin(sql(t)), t });
      if (mesaj) notif.push({ kind: 'animata', t: t + 30e3, title: `${s.first_name} a urmărit lecția animată „${a.titlu}”`, data: { lectie: a.id, titlu: a.titlu, icon: a.icon, materie: LA.materie(a.materie), correct: c, total: 10, stele: n } });
    };

    // 3) pregătitoarea: dacă drumul nu are încă lecții animate parcurse, primele lecții din ultimele 3 săptămâni
    if (grade === 0 && ![...facuteSet].some((id) => animate().has(id))) {
      const ordine = ['matematica', 'romana', 'matematica', 'romana', 'dezvoltare', 'matematica', 'romana', 'arte', 'matematica', 'romana'];
      ordine.forEach((m, j) => {
        const k = 21 - j * 2;
        if (k < 7) return;
        lectieFacuta(urmatoarea(m) || urmatoarea('matematica'), moment(ziK(k), 17, intre(0, 50)), { mesaj: k <= 13 });
      });
    }

    // 4) săptămâna trecută: mesaje (cu idei și ce a fost greu) pentru câteva lecții, și lecțiile animate văzute
    const trecuta = [...new Map(stele.filter((x) => x.zi >= luniTrecut && x.zi < luni && x.sursa === 'lectie' && x.ref && lectieInfo(x.ref)).map((x) => [x.ref, x])).values()].sort((a, b) => a.t - b.t);
    trecuta.slice(-3).forEach((x, j) => {
      const l = materii.flatMap((m) => m.unitati.flatMap((u) => u.lectii.map((y) => ({ l: y, m, u })))).find((y) => y.l.id === x.ref);
      if (!l) return;
      // lecție deja socotită (steluțele ei sunt deja în listă): adăugăm răspunsurile, fișa și mesajul
      const r = lectieFacuta(l, x.t, { corecte: x.n >= 3 ? 9 : 8, cuStele: false });
      if (r) x.n = r.n;
      if (j < 2) animataVazuta(l, x.t - 15 * 60e3, j === 0);
    });

    // 5) săptămâna aceasta: o lecție (uneori două) în fiecare zi, cu o zi de pauză; azi, una de dimineață sau de după-amiază
    const zile = [];
    for (let z = luni; z < azi; z = F.plusZile(z, 1)) zile.push(z);
    const pauza = zile.length >= 3 ? zile[Math.floor(zile.length / 2)] : null;
    const rand = ['romana', 'matematica', grade === 0 ? 'romana' : altaMaterie, 'matematica', 'romana', 'stiai'];
    let r0 = ki;
    const ziua = (zi, t, doua) => {
      const x = urmatoarea(rand[r0++ % rand.length]) || urmatoarea('romana') || urmatoarea('matematica');
      if (!x) return;
      animataVazuta(x, t - 12 * 60e3, r0 % 2 === 0);
      lectieFacuta(x, t);
      // a doua lecție a zilei; la pregătitoare, una din „Știai că?” (lecție cu exerciții: mesajul are idei de discutat)
      if (doua) lectieFacuta((grade === 0 && urmatoarea('stiai')) || urmatoarea(rand[r0++ % rand.length]) || urmatoarea('stiai'), t + 25 * 60e3, { mesaj: true });
    };
    zile.forEach((zi, j) => {
      if (zi === pauza) return;
      ziua(zi, laRo(zi, 16 + (j % 3), intre(5, 40)), j === 0);
    });
    if (oraAcum >= 7) ziua(azi, moment(azi, Math.max(7, Math.min(18, oraAcum - 1)), intre(0, 30)), false);

    // 6) fișele: cele mai vechi făcute (cu steluțe și mesaj), cele noi încă de făcut
    for (const f of all('SELECT * FROM fise_familie WHERE student_id = ? ORDER BY created_at', s.id)) {
      if (!fiseNoi.has(f.lesson)) continue;
      const t0 = Date.parse(`${f.created_at.replace(' ', 'T')}Z`);
      if (ACUM - t0 < 40 * 3600e3 || rng() < 0.3) continue;
      const t = Math.min(t0 + 22 * 3600e3, ACUM - 3 * 3600e3);
      const c = intre(4, 6);
      const info = lectieInfo(f.lesson);
      run('UPDATE fise_familie SET correct = ?, total = 6, done_at = ? WHERE id = ?', c, sql(t), f.id);
      const n = N.stele(c, 6);
      stele.push({ n, sursa: 'fisa', ref: f.lesson, zi: F.ziRoDin(sql(t)), t });
      if (info) notif.push({ kind: 'fisa', t: t + 30e3, title: `${s.first_name} a făcut fișa „${info.titlu}”`, data: { lesson: f.lesson, titlu: info.titlu, materie: info.materie, subject: info.subject, correct: c, total: 6, stele: n } });
    }

    // 7) timpul de pe zi (timp_zi) pentru zilele cu lecții, plus câteva minute de joacă
    const peZi = new Map();
    for (const x of stele) peZi.set(x.zi, (peZi.get(x.zi) || 0) + 1);
    for (const [zi, n] of peZi) {
      if (zi > azi) continue;
      const sec = Math.round((6 + n * 4 + rng() * 6) * 60);
      run('INSERT INTO timp_zi (student_id, day, sec) VALUES (?, ?, ?) ON CONFLICT (student_id, day) DO UPDATE SET sec = MAX(sec, excluded.sec)', s.id, zi, sec);
    }

    // 8) steluțele, în ordine (Promisiunea numără după id), apoi Promisiunea: una dată deja și una în curs
    stele.sort((a, b) => a.zi.localeCompare(b.zi) || a.t - b.t);
    const [premiu, emoji, premiuVechi, emojiVechi] = PROMISIUNI[ki % PROMISIUNI.length];
    const startProm = ziK(11);
    let deLa = 0;
    for (const x of stele) {
      const id = Number(run('INSERT INTO stele_copil (student_id, n, sursa, ref, zi, created_at) VALUES (?, ?, ?, ?, ?, ?)', s.id, x.n, x.sursa, x.ref, x.zi, sql(x.t)).lastInsertRowid);
      if (x.zi < startProm) deLa = id;
    }
    const tVechi = laRo(ziK(30), 19, 10);
    const tAtinsa = laRo(ziK(14), 18, 30);
    run('INSERT INTO promisiuni (student_id, parent_id, tinta, premiu, emoji, de_la, created_at, atinsa_la, primita_la) VALUES (?, ?, ?, ?, ?, 0, ?, ?, ?)', s.id, p.id, 40, premiuVechi, emojiVechi, sql(tVechi), sql(tAtinsa), sql(tAtinsa + 20 * 3600e3));
    notif.push({ kind: 'promisiune', t: tAtinsa + 60e3, title: `${s.first_name} a adunat ${Pr.steluteText(40)}: ${emojiVechi} ${premiuVechi}!`, data: { tinta: 40, premiu: premiuVechi, emoji: emojiVechi } });
    const adunate = stele.filter((x) => x.zi >= startProm).reduce((a, x) => a + x.n, 0);
    const tinta = Math.max(Pr.TINTA.min, Math.ceil(Math.max(adunate + 8, adunate / 0.62) / 10) * 10);
    if (deLa === 0) deLa = one('SELECT COALESCE(MIN(id), 1) - 1 AS m FROM stele_copil WHERE student_id = ?', s.id).m;
    run('INSERT INTO promisiuni (student_id, parent_id, tinta, premiu, emoji, de_la, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)', s.id, p.id, tinta, premiu, emoji, deLa, sql(laRo(startProm, 8, 15)));

    // 9) mesajele: întâi cele de până duminică, apoi raportul săptămânii trecute, apoi restul (lista e după id)
    const duminica = laRo(F.plusZile(luni, -1), 18, 0);
    notif.sort((a, b) => a.t - b.t);
    // necitite: cele din ultimele 20 de ore și, oricum, ultimele 4
    const noi = new Set(notif.filter((x, i) => i >= notif.length - 4 || ACUM - x.t < 20 * 3600e3));
    const pune = (x) => run(
      'INSERT INTO notificari (parent_id, student_id, kind, title, data, citita, emailed, created_at) VALUES (?, ?, ?, ?, ?, ?, 0, ?)',
      p.id, s.id, x.kind, x.title, JSON.stringify(x.data), noi.has(x) ? 0 : 1, sql(x.t),
    );
    notif.filter((x) => x.t <= duminica).forEach(pune);
    if (duminica < ACUM) {
      const r = Pr.raport(s, luniTrecut);
      const an = animate();
      r.animate = r.animate.map((a) => (an.get(a.id) ? { ...a, titlu: an.get(a.id).titlu, icon: an.get(a.id).icon, materie: LA.materie(an.get(a.id).materie) } : a));
      pune({ kind: 'saptamana', t: duminica, title: `Săptămâna lui ${s.first_name}: ${r.zile_active} ${r.zile_active === 1 ? 'zi' : 'zile'} de învățat, ${r.stele} ⭐`, data: r });
    }
    notif.filter((x) => x.t > duminica).forEach(pune);

    // 10) harta: recomandarea părintelui („Exersează unitatea…”): întâi unitatea începută (albastră; nu are încă test de
    //     unitate, care ar închide recomandarea), apoi una galbenă (de recapitulat); recomandarea e pusă după ultima lecție
    //     din unitate (altfel s-ar socoti deja făcută)
    const ats = new Map(all('SELECT lesson, at FROM drum WHERE student_id = ? AND facuta = 1', s.id).map((r) => [r.lesson, r.at]));
    let culori = new Map();
    if (grade >= 1) {
      try {
        culori = new Map(require('./harta-mea').harta(s).materii.flatMap((m) => m.unitati.map((u) => [`${m.subject}|${u.titlu}`, u.culoare])));
      } catch (e) {
        console.error('Școala demo (familie): harta', e.message);
      }
    }
    const candidati = [];
    for (const m of materii) {
      if (m.subject === 'stiai') continue;
      for (const u of m.unitati) {
        const facuteU = u.lectii.filter((l) => ats.has(l.id));
        if (!facuteU.length) continue;
        const cul = culori.get(`${m.subject}|${u.titlu}`) || (facuteU.length === u.lectii.length ? 'verde' : 'albastru');
        const ultima = facuteU.map((l) => ats.get(l.id)).sort().at(-1);
        candidati.push({ m, u, ultima, pondere: ({ albastru: 0, galben: 2, verde: 4 }[cul] ?? 5) + (['romana', 'matematica'].includes(m.subject) ? 0 : 1) });
      }
    }
    const alesU = candidati.sort((a, b) => a.pondere - b.pondere || (a.ultima < b.ultima ? 1 : -1))[0];
    if (alesU) {
      const dupa = Date.parse(`${alesU.ultima.replace(' ', 'T')}Z`) + 20 * 60e3;
      const la = sql(Math.min(ACUM - 5 * 60e3, Math.max(dupa, ACUM - 3 * 3600e3)));
      run('INSERT INTO recomandare_parinte (student_id, materie, unitate, la) VALUES (?, ?, ?, ?) ON CONFLICT (student_id) DO UPDATE SET materie = excluded.materie, unitate = excluded.unitate, la = excluded.la', s.id, alesU.m.subject, alesU.u.titlu, la);
    }

    // 11) setările: liga pornită și timpul câștigat cu întrebări (cu istoricul ultimelor zile)
    run(
      `INSERT INTO setari_copil (student_id, liga, bonus, bonus_prag, bonus_min, bonus_seturi) VALUES (?, 1, 1, 4, 10, 2)
       ON CONFLICT (student_id) DO UPDATE SET liga = 1, bonus = 1, bonus_prag = 4, bonus_min = 10, bonus_seturi = 2, updated_at = datetime('now')`,
      s.id,
    );
    const qBonus = JSON.stringify(Du.intrebari(grade, 'amestec', 1000 + s.id, 5));
    for (let k = 1; k <= 6; k++) {
      if (k === 3) continue;
      const zi = ziK(k);
      for (let j = 0; j < (k % 2 ? 2 : 1); j++) {
        const c = intre(3, 5);
        const trecut = c >= 4 ? 1 : 0;
        run('INSERT INTO timp_bonus (student_id, zi, intrebari, corecte, trecut, sec, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)', s.id, zi, qBonus, c, trecut, trecut ? 600 : 0, sql(laRo(zi, 18, 10 + j * 20)));
      }
    }
  });

  // ================= partea socială =================
  const FRAZE = Chat.FRAZE;
  const colegiDe = new Map(kids.map((K) => [K.s.id, ctx.colegi(K.clasa.id).filter((x) => x.id !== K.s.id && x.active !== 0)]));
  const prieteni = new Set();
  const prietenie = (a, b, stare, t) => {
    const k = a < b ? `${a}-${b}` : `${b}-${a}`;
    if (prieteni.has(k)) return;
    prieteni.add(k);
    run('INSERT INTO prietenii (din, spre, stare, created_at) VALUES (?, ?, ?, ?) ON CONFLICT (din, spre) DO NOTHING', a, b, stare, sql(t));
  };
  // copiii demo sunt prieteni între ei (verișori, vecini); fiecare are și 3 colegi de clasă prieteni
  kids.forEach((A, i) => kids.slice(i + 1).forEach((B, j) => prietenie(A.s.id, B.s.id, 'prieteni', laRo(F.plusZile(azi, -(24 - i - j)), 19, 5 * j))));
  const cerc = new Map(); // copil → { colegi prieteni, cerere primită, cerere trimisă }
  for (const K of kids) {
    const col = colegiDe.get(K.s.id);
    const ai = [col[1], col[5], col[10]].filter(Boolean);
    ai.forEach((c, j) => prietenie(c.id, K.s.id, 'prieteni', laRo(ziK(18 - j * 4), 18, 30)));
    const primita = col[3];
    const trimisa = col[8];
    if (primita) prietenie(primita.id, K.s.id, 'cerere', ACUM - 5 * 3600e3);
    if (trimisa) prietenie(K.s.id, trimisa.id, 'cerere', laRo(ziK(1), 19, 40));
    cerc.set(K.s.id, { colegi: ai, toti: col });
  }

  const sapt = (id, s0, xp, lectii) =>
    run('INSERT INTO sapt_copil (student_id, saptamana, xp, lectii) VALUES (?, ?, ?, ?) ON CONFLICT (student_id, saptamana) DO UPDATE SET xp = excluded.xp, lectii = excluded.lectii', id, s0, xp, lectii);
  const lectiiIntre = (id, de, pana) => one("SELECT COUNT(*) AS n FROM stele_copil WHERE student_id = ? AND sursa IN ('lectie', 'animata') AND zi BETWEEN ? AND ?", id, de, pana).n;

  kids.forEach((K, ki) => {
    const s = K.s;
    const g = K.grade;
    const { colegi: ai, toti: col } = cerc.get(s.id);
    const altul = kids[(ki + 1) % kids.length].s;

    // săptămânile (recordul personal, obiectivul comun, provocările)
    for (let w = 0; w <= 5; w++) {
      const s0 = F.plusZile(luni, -7 * w);
      const l = lectiiIntre(s.id, s0, F.plusZile(s0, 6)) || (w ? intre(2, 6) : 0);
      sapt(s.id, s0, l * 30 + intre(5, 40), l);
    }
    for (const c of [...ai, col[3], col[8]].filter(Boolean)) {
      sapt(c.id, luni, intre(30, 180), intre(1, 4));
      sapt(c.id, luniTrecut, intre(40, 200), intre(1, 5));
    }

    // liga săptămânii: grupa plină (20 de copii din aceeași clasă), ca să nu intre în ea copii din afara școlii demo
    const nivel = [0, 1, 1, 2, 1][g] ?? 0;
    const membri = [s, ...col.filter((c) => c.id !== s.id).slice(0, 19)];
    const gid = Number(run('INSERT INTO liga_grupe (saptamana, nivel, grade) VALUES (?, ?, ?)', luni, nivel, g).lastInsertRowid);
    const xpEu = Math.max(60, one('SELECT xp FROM sapt_copil WHERE student_id = ? AND saptamana = ?', s.id, luni)?.xp || 0);
    // copilul e pe locul 3 (urcă dacă rămâne în primii 5); câțiva colegi nu au jucat încă săptămâna asta
    const altii = membri.slice(1).map((_, i) => (i === 0 ? xpEu + intre(25, 70) : i === 1 ? xpEu + intre(4, 20) : rng() < 0.15 ? 0 : Math.max(0, xpEu - intre(3, 15) - i * intre(2, 6))));
    membri.forEach((m, i) => {
      const xp = i === 0 ? xpEu : altii[i - 1];
      run('INSERT OR IGNORE INTO liga_membri (grupa, student_id, saptamana, xp, lectii) VALUES (?, ?, ?, ?, ?)', gid, m.id, luni, xp, Math.round(xp / 35));
      run('INSERT INTO setari_copil (student_id, liga) VALUES (?, 1) ON CONFLICT (student_id) DO UPDATE SET liga = 1', m.id);
      run('UPDATE students SET liga = ? WHERE id = ?', nivel, m.id);
    });

    // provocări: cea de săptămâna trecută (câștigată), una acceptată acum și una primită
    const [f1, f2, f3] = ai;
    if (f1) {
      const eu = lectiiIntre(s.id, luniTrecut, F.plusZile(luniTrecut, 6)) || 4;
      sapt(f1.id, luniTrecut, eu * 25, Math.max(0, eu - 2));
      run("INSERT INTO provocari (din, spre, saptamana, stare, castigator, created_at) VALUES (?, ?, ?, 'incheiata', ?, ?)", s.id, f1.id, luniTrecut, s.id, sql(laRo(luniTrecut, 17, 20)));
      run('INSERT INTO insigne (student_id, cod, titlu, created_at) VALUES (?, ?, ?, ?)', s.id, 'provocare', `⚔️ A câștigat provocarea cu ${f1.first_name}`, sql(laRo(luni, 7, 5)));
    }
    if (f2) run("INSERT INTO provocari (din, spre, saptamana, stare, created_at) VALUES (?, ?, ?, 'acceptata', ?)", s.id, f2.id, luni, sql(moment(luni, 17, 45)));
    if (f3) run("INSERT INTO provocari (din, spre, saptamana, stare, created_at) VALUES (?, ?, ?, 'propusa', ?)", f3.id, s.id, luni, sql(ACUM - 2 * 3600e3));

    // reacțiile primite de la prieteni (ultimele zile; cele de azi și de ieri încă nevăzute) și una trimisă azi
    const dela = [altul, ...ai, kids[(ki + 2) % kids.length].s];
    const tipuri = ['bravo', 'stea', 'hai', 'serie', 'bravo'];
    dela.forEach((x, j) => {
      const k = j === 0 ? 0 : j;
      const t = k === 0 ? ACUM - 50 * 60e3 : laRo(ziK(k), 18, 10 + j);
      run('INSERT INTO reactii (din, spre, tip, zi, vazuta, created_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (din, spre, zi) DO NOTHING', x.id, s.id, tipuri[j % tipuri.length], F.ziRoDin(sql(t)), k >= 2 ? 1 : 0, sql(t));
    });
    if (f1) run("INSERT INTO reactii (din, spre, tip, zi, vazuta, created_at) VALUES (?, ?, 'bravo', ?, 1, ?) ON CONFLICT (din, spre, zi) DO NOTHING", s.id, f1.id, azi, sql(ACUM - 40 * 60e3));

    // insigne: primul duel câștigat (și 5 dueluri, la cei mari)
    run("INSERT INTO insigne (student_id, cod, titlu, created_at) VALUES (?, 'duel-1', '⚔️ Primul duel câștigat', ?)", s.id, sql(laRo(ziK(16), 18, 40)));
    if (g >= 3) run("INSERT INTO insigne (student_id, cod, titlu, created_at) VALUES (?, 'duel-5', '⚔️ 5 dueluri câștigate', ?)", s.id, sql(laRo(ziK(4), 19, 0)));

    // dueluri: cu colegii (aceeași clasă) și cu un alt copil demo (întrebări de la clasa celui mai mic)
    const domeniu = (clasa, j) => (clasa === 0 ? 'stiai' : ['matematica', 'romana', 'amestec'][j % 3]);
    const duel = (a, b, clasa, j, { stare, scorA, scorB, cand, vazutA = 1, vazutB = 1 }) => {
      const materie = domeniu(clasa, j);
      const q = Du.intrebari(clasa, materie, 7000 + a.id * 31 + b.id + j);
      if (q.length < 3) return;
      const rasp = (scor, t0) => {
        let t = t0;
        const bune = new Set();
        while (bune.size < Math.min(scor, q.length)) bune.add(intre(0, q.length - 1));
        return q.map((x, i) => {
          const ms = intre(3500, 14000);
          t += ms;
          const ok = bune.has(i);
          return { ales: ok ? x.corect : (x.corect + 1) % x.choices.length, corect: ok, ms, la: t };
        });
      };
      const ra = rasp(scorA, cand - 3600e3);
      const timpA = ra.reduce((t, x) => t + x.ms, 0);
      if (stare === 'asteapta') {
        run("INSERT INTO dueluri (a, b, clasa, materie, intrebari, stare, rasp_a, scor_a, timp_a, start_a, a_jucat_la, created_at) VALUES (?, ?, ?, ?, ?, 'asteapta', ?, ?, ?, ?, ?, ?)",
          a.id, b.id, clasa, materie, JSON.stringify(q), JSON.stringify(ra), scorA, timpA, sql(cand - 3600e3), sql(cand - 3500e3), sql(cand - 3600e3));
        return;
      }
      const rb = rasp(scorB, cand - 600e3);
      const timpB = rb.reduce((t, x) => t + x.ms, 0);
      const castigator = scorA !== scorB ? (scorA > scorB ? a.id : b.id) : timpA !== timpB ? (timpA < timpB ? a.id : b.id) : null;
      run(
        `INSERT INTO dueluri (a, b, clasa, materie, intrebari, stare, rasp_a, scor_a, timp_a, start_a, a_jucat_la, rasp_b, scor_b, timp_b, start_b, castigator, vazut_a, vazut_b, gata_la, created_at)
         VALUES (?, ?, ?, ?, ?, 'gata', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        a.id, b.id, clasa, materie, JSON.stringify(q), JSON.stringify(ra), scorA, timpA, sql(cand - 3600e3), sql(cand - 3500e3), JSON.stringify(rb), scorB, timpB, sql(cand - 600e3), castigator, vazutA, vazutB, sql(cand), sql(cand - 3600e3),
      );
    };
    if (f1) {
      duel(s, f1, g, 0, { stare: 'gata', scorA: 3, scorB: 2, cand: laRo(ziK(9), 18, 5) });
      duel(f1, s, g, 1, { stare: 'gata', scorA: 4, scorB: 5, cand: laRo(ziK(6), 17, 40) });
      duel(s, f1, g, 2, { stare: 'gata', scorA: 4, scorB: 3, cand: laRo(ziK(1), 18, 20) });
      duel(f1, s, g, 3, { stare: 'asteapta', scorA: 4, cand: ACUM - 90 * 60e3 }); // e rândul copilului
    }
    if (f2) {
      duel(f2, s, g, 4, { stare: 'gata', scorA: 5, scorB: 4, cand: laRo(ziK(2), 17, 15) });
      duel(s, f2, g, 5, { stare: 'asteapta', scorA: 4, cand: laRo(ziK(1), 19, 0) }); // așteaptă colegul
    }
    // cu un alt copil demo: rezultat nou, încă nevăzut
    duel(s, altul, Math.min(g, kids[(ki + 1) % kids.length].grade), 6, { stare: 'gata', scorA: 4, scorB: 4, cand: ACUM - 3 * 3600e3, vazutA: 0, vazutB: 0 });

    // ♟️ șah cu prietenii: o partidă în care e rândul copilului (cu următorul copil demo), două terminate, o invitație
    const partida = (alb, negru, gazda, mutari, { stare = 'joc', rezultat = null, cum = null, cand, reactii = [] }) => {
      let poz = AIS.startPartida();
      const lista = [];
      for (const [de, la] of mutari) {
        const m = R.gaseste(poz, de, la);
        if (!m) break;
        lista.push({ de: R.nume(poz, m.de), la: R.nume(poz, m.la), promo: m.promo || null });
        poz = R.muta(poz, m);
      }
      const gata = stare === 'gata';
      run(
        `INSERT INTO sah_prieteni (alb, negru, gazda, mod, stare, mutari, rezultat, cum, reactii, ev, bani_alb, bani_negru, creat_la, mutat_la, gata_la)
         VALUES (?, ?, ?, 'rand', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        alb.id, negru.id, gazda.id, stare, JSON.stringify(lista), rezultat, cum, JSON.stringify(reactii), lista.length + 1,
        gata && rezultat === 'alb' ? 2 : 0, gata && rezultat === 'negru' ? 2 : 0, cand - (lista.length + 2) * 3600e3, cand, gata ? cand : null,
      );
    };
    const ITALIANA = [['e2', 'e4'], ['e7', 'e5'], ['g1', 'f3'], ['b8', 'c6'], ['f1', 'c4'], ['f8', 'c5'], ['c2', 'c3'], ['g8', 'f6']];
    const MAT_PASTOR = [['e2', 'e4'], ['e7', 'e5'], ['f1', 'c4'], ['b8', 'c6'], ['d1', 'h5'], ['g8', 'f6'], ['h5', 'f7']];
    const LUNGA = [['d2', 'd4'], ['d7', 'd5'], ['c2', 'c4'], ['e7', 'e6'], ['b1', 'c3'], ['g8', 'f6'], ['c1', 'g5'], ['f8', 'e7'], ['e2', 'e3'], ['e8', 'g8'], ['g1', 'f3'], ['b8', 'd7'], ['f1', 'd3'], ['c7', 'c6']];
    // partida cu următorul copil demo: copilul are albele, 8 mutări făcute → e rândul lui
    partida(s, altul, altul, ITALIANA, { cand: ACUM - intre(2, 9) * 3600e3, reactii: [{ n: 1, cine: 'b', r: 7 }, { n: 2, cine: 'w', r: 0 }] });
    if (f1) partida(s, f1, s, MAT_PASTOR, { stare: 'gata', rezultat: 'alb', cum: 'mat', cand: laRo(ziK(2), 18, 35), reactii: [{ n: 1, cine: 'b', r: 5 }, { n: 2, cine: 'w', r: 6 }] });
    if (f2) partida(f2, s, f2, LUNGA, { stare: 'gata', rezultat: 'remiza', cum: 'parasita', cand: laRo(ziK(4), 17, 50), reactii: [{ n: 1, cine: 'w', r: 1 }] });
    if (f3) run("INSERT INTO sah_prieteni (alb, negru, gazda, mod, stare, creat_la, mutat_la) VALUES (?, ?, ?, 'rand', 'invitat', ?, ?)", f3.id, s.id, f3.id, ACUM - 4 * 3600e3, ACUM - 4 * 3600e3);

    // 💬 chatul: cu următorul copil demo și cu primul coleg prieten (fraze gata făcute la clasele 0–II)
    const scrie = (din, spre, linie, t, citit) => {
      const [, text, fraza] = linie;
      const g0 = (din.id === s.id ? g : kids.find((x) => x.s.id === din.id)?.grade ?? g);
      let mesaj = g0 >= 2 && text ? text : typeof fraza === 'number' ? FRAZE[fraza] : fraza;
      if (Chat.verifica(mesaj)) mesaj = typeof fraza === 'number' ? FRAZE[fraza] : '👍';
      run("INSERT INTO mesaje (din, spre, text, stare, citit, created_at) VALUES (?, ?, ?, 'trimis', ?, ?)", din.id, spre.id, mesaj, citit ? 1 : 0, sql(t));
    };
    const conversatie = (el, linii, k) => {
      let t = Math.min(laRo(ziK(k), 17, intre(0, 20)), ACUM - 2 * 3600e3);
      // în afara orelor de chat (8–20)? o mutăm după-amiaza zilei de dinainte
      if (Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Bucharest', hour: '2-digit', hourCycle: 'h23' }).format(new Date(t))) < 8) t = laRo(ziK(k + 1), 17, 10);
      linii.forEach((l, j) => {
        t += intre(1, 6) * 60e3;
        const euScriu = l[0] === 'eu';
        scrie(euScriu ? s : el, euScriu ? el : s, l, t, euScriu || j < linii.length - 1);
      });
    };
    conversatie(altul, CONVERSATII[ki % 2], 0);
    if (f1) conversatie(f1, CONVERSATII[(ki + 1) % 2], 1);
    // un mesaj oprit de filtru (de la clasa a II-a se scrie și text scurt): părintele îl vede în zona lui
    if (g >= 3 && f1) {
      const text = 'Hai să vorbim pe whatsapp după teme!';
      const motiv = Chat.verifica(text);
      if (motiv) run("INSERT INTO mesaje (din, spre, text, stare, motiv, citit, created_at) VALUES (?, ?, ?, 'blocat', ?, 0, ?)", s.id, f1.id, text, motiv, sql(laRo(ziK(3), 18, 12)));
    }
  });
}

/** Șterge ce a pus populeaza (înainte de ștergerea școlii demo). */
function sterge({ elevi, parinti }) {
  void parinti; // notificările și promisiunile pleacă odată cu părinții și copiii (ON DELETE CASCADE)
  if (!elevi?.length) return;
  // grupele ligii nu au cheie spre elevi: le scoatem pe cele în care sunt doar copii din școala demo
  const semne = elevi.map(() => '?').join(',');
  run(
    `DELETE FROM liga_grupe WHERE id IN (SELECT DISTINCT grupa FROM liga_membri WHERE student_id IN (${semne}))
       AND NOT EXISTS (SELECT 1 FROM liga_membri m WHERE m.grupa = liga_grupe.id AND m.student_id NOT IN (${semne}))`,
    ...elevi, ...elevi,
  );
}

module.exports = { populeaza, sterge };
