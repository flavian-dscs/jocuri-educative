'use strict';
// Animăluțele mele: lecțiile noi încălzesc un ou; când e gata, din el iese un animăluț (comun, rar sau legendar).
// Animăluțul crește când copilul îl „hrănește” răspunzând corect la întrebări (verificate pe server)
// și evoluează în 3 etape. Animăluțul ales îl însoțește pe insulă și pe traseu.
const { one, all, run } = require('./db');
const { HttpError } = require('./auth');
const F = require('./familie');

// [id, nume, raritate, [etapa1, etapa2, etapa3]]
const SPECII = [
  ['pisi', 'Pisicuța Miau', 'comun', ['🐱', '🐈', '🐆']],
  ['catel', 'Cățelul Hau', 'comun', ['🐶', '🐕', '🐺']],
  ['iepuras', 'Iepurașul Țup', 'comun', ['🐰', '🐇', '🦘']],
  ['broscuta', 'Broscuța Oac', 'comun', ['🐸', '🐊', '🦖']],
  ['puisor', 'Puișorul Piu', 'comun', ['🐣', '🐥', '🐓']],
  ['testoasa', 'Țestoasa Leneșă', 'comun', ['🐢', '🦎', '🦕']],
  ['hamster', 'Hamsterul Ronț', 'comun', ['🐹', '🐿️', '🦫']],
  ['delfin', 'Delfinul Stropitor', 'rar', ['🐟', '🐬', '🐋']],
  ['bufnita', 'Bufnița Înțeleaptă', 'rar', ['🐦', '🦉', '🦅']],
  ['panda', 'Ursulețul Panda', 'rar', ['🐼', '🐻', '🐻‍❄️']],
  ['fluture', 'Fluturașul Zbor', 'rar', ['🐛', '🐝', '🦋']],
  ['dragon', 'Dragonelul Fulger', 'legendar', ['🦎', '🐉', '🐲']],
  ['unicorn', 'Unicornul Curcubeu', 'legendar', ['🐴', '🦄', '🦄']],
  ['pasare-foc', 'Pasărea de Foc', 'legendar', ['🐤', '🦜', '🦅']],
].map(([id, nume, raritate, etape]) => ({ id, nume, raritate, etape }));
const DUPA_ID = new Map(SPECII.map((x) => [x.id, x]));
const SANSE = { legendar: 0.06, rar: 0.26 }; // restul: comun
const PRAG = [0, 100, 300]; // XP pentru etapele 1, 2, 3
const XP_MAX = 600;
const XP_CORECT = 20;
const XP_GRESIT = 5;
const OU = { gratuit: 3, premium: 2 }; // câte lecții noi clocesc un ou
const PRET_OU = 30; // bănuți
const HRANA_ZI = { gratuit: 10, premium: 40 };
const MAX_ANIMALE = 40;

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

function hranaAzi(x) {
  return x.hrana_zi === F.ziRo() ? x.hrana_n : 0;
}
function pentruCopil(s) {
  const x = elev(s);
  const premium = F.premiumCopil(s.id);
  const animale = all('SELECT * FROM animale WHERE student_id = ? ORDER BY id DESC', s.id).map((a) => out(a, x.animal_ales));
  const are = new Set(animale.map((a) => a.specie));
  return {
    ou: { caldura: Math.min(x.ou_caldura, necesar(s)), necesar: necesar(s), gata: x.ou_caldura >= necesar(s) },
    pret_ou: PRET_OU,
    bani: x.coins,
    premium,
    hrana: { azi: hranaAzi(x), max: premium ? HRANA_ZI.premium : HRANA_ZI.gratuit, corect: XP_CORECT },
    animale,
    album: SPECII.map((sp) => ({ id: sp.id, nume: are.has(sp.id) ? sp.nume : '???', raritate: sp.raritate, emoji: are.has(sp.id) ? sp.etape[0] : null })),
  };
}

function clocire(s, { cumpara = false } = {}, r = Math.random) {
  const x = elev(s);
  if (one('SELECT COUNT(*) AS n FROM animale WHERE student_id = ?', s.id).n >= MAX_ANIMALE) throw new HttpError(400, 'Ai deja foarte multe animăluțe! 🐾');
  if (cumpara) {
    const u = run('UPDATE students SET coins = coins - ? WHERE id = ? AND coins >= ?', PRET_OU, s.id, PRET_OU);
    if (!u.changes) throw new HttpError(400, `Un ou costă ${PRET_OU} bănuți, iar tu ai ${x.coins}. 🪙`);
  } else {
    if (x.ou_caldura < necesar(s)) throw new HttpError(409, `Oul mai are nevoie de ${necesar(s) - x.ou_caldura} lecții noi ca să se clocească. 🥚`);
    run('UPDATE students SET ou_caldura = ou_caldura - ? WHERE id = ?', necesar(s), s.id);
  }
  const k = r();
  const raritate = k < SANSE.legendar ? 'legendar' : k < SANSE.legendar + SANSE.rar ? 'rar' : 'comun';
  const lista = SPECII.filter((sp) => sp.raritate === raritate);
  // întâi speciile pe care nu le are
  const are = new Set(all('SELECT specie FROM animale WHERE student_id = ?', s.id).map((a) => a.specie));
  const noi = lista.filter((sp) => !are.has(sp.id));
  const din = noi.length && r() < 0.75 ? noi : lista;
  const sp = din[Math.floor(r() * din.length)] || lista[0];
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
    if (!q.length) q = require('./concurs').setIntrebari(F.gradeOf(s), 8, (Date.now() ^ (s.id * 31337)) >>> 0);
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
  const inainte = etapa(a.xp);
  const xp = Math.min(XP_MAX, a.xp + (corect ? XP_CORECT : XP_GRESIT));
  run('UPDATE animale SET xp = ? WHERE id = ?', xp, a.id);
  const n = hranaAzi(x) + 1;
  run('UPDATE students SET hrana_zi = ?, hrana_n = ? WHERE id = ?', F.ziRo(), n, s.id);
  const dupa = out(one('SELECT * FROM animale WHERE id = ?', a.id), x.animal_ales);
  return { corect, corectIndex: p.q.corect, animal: dupa, evoluat: dupa.etapa > inainte, hrana: { azi: n, max: F.premiumCopil(s.id) ? HRANA_ZI.premium : HRANA_ZI.gratuit } };
}

module.exports = { SPECII, PRAG, XP_MAX, XP_CORECT, OU, PRET_OU, HRANA_ZI, etapa, companion, caldura, pentruCopil, clocire, alege, intrebare, raspunde, _asteapta: asteapta };
