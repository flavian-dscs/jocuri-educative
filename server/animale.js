'use strict';
// Animăluțele mele: lecțiile noi încălzesc un ou; când e gata, copilul alege ce animăluț iese din el,
// dintre cele pe care nu le are încă (fără noroc). Cele 3 animăluțe speciale se deblochează precis:
// după 10, 20 și 30 de lecții terminate.
// Animăluțul crește când copilul îl „hrănește” răspunzând corect la întrebări (verificate pe server)
// și evoluează în 3 etape. Cu 💰 bănuți (singura monedă a copilului) îi poate cumpăra și o gustare: câteva pe zi,
// ca animăluțul să crească mai ales din răspunsuri. Animăluțul ales îl însoțește pe insulă și pe traseu.
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');
const F = require('./familie');

// [id, nume, lecții terminate necesare (0 = oricând; altfel animăluț special), [etapa1, etapa2, etapa3]]
const SPECII = [
  ['pisi', 'Pisicuța Miau', 0, ['🐱', '🐈', '🐆']],
  ['catel', 'Cățelul Hau', 0, ['🐶', '🐕', '🐺']],
  ['iepuras', 'Iepurașul Țup', 0, ['🐰', '🐇', '🦘']],
  ['broscuta', 'Broscuța Oac', 0, ['🐸', '🐊', '🦖']],
  ['puisor', 'Puișorul Piu', 0, ['🐣', '🐥', '🐓']],
  ['testoasa', 'Țestoasa Leneșă', 0, ['🐢', '🦎', '🦕']],
  ['hamster', 'Hamsterul Ronț', 0, ['🐹', '🐿️', '🦫']],
  ['delfin', 'Delfinul Stropitor', 0, ['🐟', '🐬', '🐋']],
  ['bufnita', 'Bufnița Înțeleaptă', 0, ['🐦', '🦉', '🦅']],
  ['panda', 'Ursulețul Panda', 0, ['🐼', '🐻', '🐻‍❄️']],
  ['fluture', 'Fluturașul Zbor', 0, ['🐛', '🐝', '🦋']],
  ['dragon', 'Dragonelul Fulger', 10, ['🦎', '🐉', '🐲']],
  ['unicorn', 'Unicornul Curcubeu', 20, ['🐴', '🦄', '🦄']],
  ['pasare-foc', 'Pasărea de Foc', 30, ['🐤', '🦜', '🦅']],
].map(([id, nume, dupa, etape]) => ({ id, nume, dupa, raritate: dupa ? 'special' : 'obisnuit', etape }));
const DUPA_ID = new Map(SPECII.map((x) => [x.id, x]));
const PRAG = [0, 100, 300]; // XP pentru etapele 1, 2, 3
const XP_MAX = 600;
const XP_CORECT = 20;
const XP_GRESIT = 5;
const OU = { gratuit: 3, premium: 2 }; // câte lecții noi clocesc un ou
const PRET_OU = 30; // bănuți
const HRANA_ZI = { gratuit: 10, premium: 40 };
const MAX_ANIMALE = 40;
// gustările cumpărate cu bănuți: [id, emoji, nume, preț în bănuți, puncte de creștere]
const GUSTARI = [
  ['mar', '🍎', 'Un măr', 2, 10],
  ['morcov', '🥕', 'Un morcov', 3, 15],
  ['biscuit', '🍪', 'Un biscuit', 5, 25],
  ['briosa', '🧁', 'O brioșă', 8, 40],
].map(([id, emoji, nume, pret, xp]) => ({ id, emoji, nume, pret, xp }));
const GUSTARI_ZI = 3;
db.exec(`CREATE TABLE IF NOT EXISTS animale_gustari (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  n          INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (student_id, zi)
)`);
const gustariAzi = (s) => one('SELECT n FROM animale_gustari WHERE student_id = ? AND zi = ?', s.id, F.ziRo())?.n || 0;

const etapa = (xp) => (xp >= PRAG[2] ? 3 : xp >= PRAG[1] ? 2 : 1);
const necesar = (s) => (F.premiumCopil(s.id) ? OU.premium : OU.gratuit);
function out(a, alesId) {
  const sp = DUPA_ID.get(a.specie);
  const e = etapa(a.xp);
  return { id: a.id, specie: sp.id, nume: sp.nume, raritate: sp.raritate, xp: a.xp, etapa: e, emoji: sp.etape[e - 1], urmatoarea: e < 3 ? PRAG[e] : XP_MAX, ales: a.id === alesId };
}
const elev = (s) => one('SELECT * FROM students WHERE id = ?', s.id);

/** Emoji-ul animăluțului ales (pentru insulă și traseu). */
function companion(s) {
  const x = elev(s);
  const a = x?.animal_ales ? one('SELECT * FROM animale WHERE id = ? AND student_id = ?', x.animal_ales, s.id) : null;
  return a ? out(a).emoji : null;
}

/** Apelat la fiecare lecție nouă reușită: oul se încălzește. */
function caldura(s) {
  run('UPDATE students SET ou_caldura = MIN(ou_caldura + 1, 9) WHERE id = ?', s.id);
}

/** Câte lecții diferite a terminat copilul (drumul și lecțiile animate): deblochează animăluțele speciale. */
const lectiiTerminate = (s) =>
  one('SELECT COUNT(*) AS n FROM (SELECT lesson FROM drum WHERE student_id = ? AND facuta = 1 UNION SELECT lectie FROM animata_nivel WHERE student_id = ?)', s.id, s.id).n;

/** Ce animăluțe poate alege copilul acum: cele deblocate pe care nu le are; dacă le are pe toate, oricare deblocat. */
function disponibile(s, lectii = lectiiTerminate(s)) {
  const are = new Set(all('SELECT specie FROM animale WHERE student_id = ?', s.id).map((a) => a.specie));
  const deblocate = SPECII.filter((sp) => lectii >= sp.dupa);
  const noi = deblocate.filter((sp) => !are.has(sp.id));
  return noi.length ? noi : deblocate;
}

function hranaAzi(x) {
  return x.hrana_zi === F.ziRo() ? x.hrana_n : 0;
}
function pentruCopil(s) {
  const x = elev(s);
  const premium = F.premiumCopil(s.id);
  const animale = all('SELECT * FROM animale WHERE student_id = ? ORDER BY id DESC', s.id).map((a) => out(a, x.animal_ales));
  const are = new Set(animale.map((a) => a.specie));
  const lectii = lectiiTerminate(s);
  return {
    ou: { caldura: Math.min(x.ou_caldura, necesar(s)), necesar: necesar(s), gata: x.ou_caldura >= necesar(s) },
    pret_ou: PRET_OU,
    bani: x.coins,
    premium,
    hrana: { azi: hranaAzi(x), max: premium ? HRANA_ZI.premium : HRANA_ZI.gratuit, corect: XP_CORECT },
    gustari: { lista: GUSTARI, azi: gustariAzi(s), max: GUSTARI_ZI },
    animale,
    lectii,
    // toate animăluțele se văd de la început (copilul alege ce clocește); cele speciale au pragul lor de lecții
    album: SPECII.map((sp) => ({ id: sp.id, nume: sp.nume, raritate: sp.raritate, dupa: sp.dupa, deblocat: lectii >= sp.dupa, are: are.has(sp.id), emoji: sp.etape[0] })),
    disponibile: disponibile(s, lectii).map((sp) => sp.id),
  };
}

function clocire(s, { cumpara = false, specie = null } = {}) {
  const x = elev(s);
  // fără noroc: copilul alege animăluțul (dacă nu alege, primește următorul din album, în ordine)
  const lista = disponibile(s);
  const sp = specie ? lista.find((y) => y.id === specie) : lista[0];
  if (!sp) throw new HttpError(400, DUPA_ID.has(specie) ? 'Alege un animăluț pe care nu-l ai încă (sau unul deblocat). 🐾' : 'Animăluțul nu există.');
  if (one('SELECT COUNT(*) AS n FROM animale WHERE student_id = ?', s.id).n >= MAX_ANIMALE) throw new HttpError(400, 'Ai deja foarte multe animăluțe! 🐾');
  if (cumpara) {
    const u = run('UPDATE students SET coins = coins - ? WHERE id = ? AND coins >= ?', PRET_OU, s.id, PRET_OU);
    if (!u.changes) throw new HttpError(400, `Un ou costă ${PRET_OU} bănuți, iar tu ai ${x.coins}. 💰`);
  } else {
    if (x.ou_caldura < necesar(s)) throw new HttpError(409, `Oul mai are nevoie de ${necesar(s) - x.ou_caldura} lecții noi ca să se clocească. 🥚`);
    run('UPDATE students SET ou_caldura = ou_caldura - ? WHERE id = ?', necesar(s), s.id);
  }
  const are = new Set(all('SELECT specie FROM animale WHERE student_id = ?', s.id).map((a) => a.specie));
  const id = Number(run('INSERT INTO animale (student_id, specie) VALUES (?, ?)', s.id, sp.id).lastInsertRowid);
  if (!x.animal_ales) run('UPDATE students SET animal_ales = ? WHERE id = ?', id, s.id);
  const a = one('SELECT * FROM animale WHERE id = ?', id);
  return { animal: out(a, elev(s).animal_ales), nou: !are.has(sp.id), bani: elev(s).coins };
}

function animalul(s, aid) {
  const a = one('SELECT * FROM animale WHERE id = ? AND student_id = ?', Number(aid), s.id);
  if (!a) throw new HttpError(404, 'Nu am găsit animăluțul.');
  return a;
}
function alege(s, aid) {
  const a = animalul(s, aid);
  run('UPDATE students SET animal_ales = ? WHERE id = ?', a.id, s.id);
  return { ales: a.id };
}

const asteapta = new Map();
const coada = new Map();
function intrebare(s, aid) {
  const a = animalul(s, aid);
  const x = elev(s);
  const max = F.premiumCopil(s.id) ? HRANA_ZI.premium : HRANA_ZI.gratuit;
  if (hranaAzi(x) >= max) return { satul: true, hrana: { azi: hranaAzi(x), max } };
  if (a.xp >= XP_MAX) return { maxim: true };
  let z = require('./lectie-joc').urmatoarea(s, 'animale'); // după o lecție: întrebările lecției
  if (!z) {
    let q = coada.get(s.id) || [];
    if (!q.length) q = require('./concurs').setIntrebari(F.gradeOf(s), 8, (Date.now() ^ (s.id * 31337)) >>> 0, require('./nivel-potrivit').pentru(s.id));
    z = q.shift();
    coada.set(s.id, q);
  }
  if (!z) throw new HttpError(503, 'Nu am găsit întrebări acum. Încearcă din nou.');
  asteapta.set(s.id, { q: z, aid: a.id });
  return { prompt: z.prompt, rostit: z.rostit || undefined, visual: z.visual, choices: z.choices, sunet: z.sunet || undefined };
}
function raspunde(s, aid, ales) {
  const p = asteapta.get(s.id);
  if (!p || p.aid !== Number(aid)) throw new HttpError(409, 'Cere mai întâi o întrebare.');
  asteapta.delete(s.id);
  const a = animalul(s, aid);
  const x = elev(s);
  const corect = Number(ales) === p.q.corect;
  require('./nivel-potrivit').dupaIntrebare(s.id, p.q, corect, coada); // 🎯 nivelul potrivit
  const inainte = etapa(a.xp);
  const xp = Math.min(XP_MAX, a.xp + (corect ? XP_CORECT : XP_GRESIT));
  run('UPDATE animale SET xp = ? WHERE id = ?', xp, a.id);
  const n = hranaAzi(x) + 1;
  run('UPDATE students SET hrana_zi = ?, hrana_n = ? WHERE id = ?', F.ziRo(), n, s.id);
  const dupa = out(one('SELECT * FROM animale WHERE id = ?', a.id), x.animal_ales);
  return { corect, corectIndex: p.q.corect, animal: dupa, evoluat: dupa.etapa > inainte, hrana: { azi: n, max: F.premiumCopil(s.id) ? HRANA_ZI.premium : HRANA_ZI.gratuit } };
}

/** O gustare cumpărată cu bănuți: crește animăluțul, cel mult GUSTARI_ZI pe zi. */
function gustare(s, aid, id) {
  const a = animalul(s, aid);
  const g = GUSTARI.find((x) => x.id === id);
  if (!g) throw new HttpError(404, 'Gustarea nu există.');
  if (a.xp >= XP_MAX) throw new HttpError(409, 'Animăluțul a crescut la maximum! 🏆');
  if (gustariAzi(s) >= GUSTARI_ZI) throw new HttpError(429, `Azi a primit deja ${GUSTARI_ZI} gustări. Mâine mai poți! Până atunci, hrănește-l cu răspunsuri bune. 🍎`);
  const u = run('UPDATE students SET coins = coins - ? WHERE id = ? AND coins >= ?', g.pret, s.id, g.pret);
  if (!u.changes) throw new HttpError(402, `${g.nume} costă ${g.pret} bănuți, iar tu ai ${elev(s).coins}. 💰`);
  run('INSERT INTO animale_gustari (student_id, zi, n) VALUES (?, ?, 1) ON CONFLICT (student_id, zi) DO UPDATE SET n = n + 1', s.id, F.ziRo());
  const inainte = etapa(a.xp);
  run('UPDATE animale SET xp = MIN(?, xp + ?) WHERE id = ?', XP_MAX, g.xp, a.id);
  const dupa = out(one('SELECT * FROM animale WHERE id = ?', a.id), elev(s).animal_ales);
  return { gustare: g, animal: dupa, evoluat: dupa.etapa > inainte, bani: elev(s).coins, gustari: { azi: gustariAzi(s), max: GUSTARI_ZI } };
}

module.exports = { GUSTARI, GUSTARI_ZI, gustare, SPECII, PRAG, XP_MAX, XP_CORECT, OU, PRET_OU, HRANA_ZI, etapa, companion, caldura, lectiiTerminate, disponibile, pentruCopil, clocire, alege, intrebare, raspunde, _asteapta: asteapta };
