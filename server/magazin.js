'use strict';
// Magazinul meu: copilul are o cofetărie (apoi fructărie și magazin de jucării). Vin clienți, cer produse;
// copilul calculează cât costă și dă restul cu bancnote și monede. Leii sunt doar banii de la casă, cu care
// se socotește; nu se strâng. Clientul servit perfect aduce un bănuț 💰 (singura monedă a copilului), iar cu
// bănuții se cumpără produse noi, decor și magazine noi. Comenzile și răspunsurile se verifică pe server.
// Sumele din comenzi sunt în bani (100 bani = 1 leu). Leii strânși până în v128 au devenit bănuți (20 lei = 1 bănuț).
const { one, run, db, tx } = require('./db');
const { HttpError } = require('./auth');
const F = require('./familie');

// prețurile produselor (după poziția lor în raft), pe clase
const PRETURI = {
  1: [100, 200, 300, 400, 500, 200, 300, 400, 500],
  2: [300, 500, 800, 1200, 1500, 2000, 700, 900, 1000],
  3: [600, 1200, 1500, 2500, 3000, 4000, 4500, 5000, 3500],
  4: [250, 450, 750, 1250, 1500, 2250, 3000, 4500, 1750],
};
const COST_PRODUS = [0, 0, 0, 3, 6, 9, 12, 18, 25]; // bănuți, pentru deblocare
const TEME = [
  { id: 'cofetarie', nume: 'Cofetăria', icon: '🧁', cost: 0, produse: [['briosa', '🧁', 'Brioșă'], ['fursec', '🍪', 'Fursec'], ['corn', '🥐', 'Corn'], ['gogoasa', '🍩', 'Gogoașă'], ['inghetata', '🍦', 'Înghețată'], ['ciocolata', '🍫', 'Ciocolată'], ['placinta', '🥧', 'Plăcintă'], ['prajitura', '🍰', 'Prăjitură'], ['tort', '🎂', 'Tort']] },
  { id: 'fructarie', nume: 'Fructăria', icon: '🍎', cost: 40, produse: [['mar', '🍎', 'Măr'], ['banana', '🍌', 'Banană'], ['para', '🍐', 'Pară'], ['struguri', '🍇', 'Struguri'], ['capsuni', '🍓', 'Căpșuni'], ['pepene', '🍉', 'Pepene'], ['ananas', '🍍', 'Ananas'], ['mango', '🥭', 'Mango'], ['cirese', '🍒', 'Cireșe']] },
  { id: 'jucarii', nume: 'Magazinul de jucării', icon: '🧸', cost: 75, premium: true, produse: [['ursulet', '🧸', 'Ursuleț'], ['yoyo', '🪀', 'Yo-yo'], ['balon', '🎈', 'Balon'], ['minge', '⚽', 'Minge'], ['zmeu', '🪁', 'Zmeu'], ['trenulet', '🚂', 'Trenuleț'], ['robot', '🤖', 'Robot'], ['zar', '🎲', 'Joc cu zaruri'], ['trotineta', '🛴', 'Trotinetă']] },
];
const DECOR = [['planta', '🪴', 'Plantă', 2], ['baloane', '🎈', 'Baloane', 3], ['lumini', '💡', 'Lumini', 4], ['tablou', '🖼️', 'Tablou', 5], ['muzica', '🎵', 'Muzică', 8], ['firma', '⭐', 'Firmă luminoasă', 12]]; // prețuri în bănuți
const BANCNOTE = { 1: [100, 500], 2: [100, 500, 1000, 5000], 3: [100, 500, 1000, 5000, 10000], 4: [50, 100, 500, 1000, 5000, 10000] };
const PLATI = [1000, 2000, 5000, 10000, 20000];
const MAX_TOTAL = { 1: 900, 2: 9000, 3: 19000, 4: 19000 };
const CLIENTI_ZI = { gratuit: 15, premium: 60 };
const BANUTI = { max_zi: 10 }; // 1 bănuț pentru fiecare client servit perfect, cel mult 10 pe zi
const LEI_PE_BANUT = 20; // pentru leii strânși până în v128
const CLIENTI = [['👧', 'Ioana'], ['👦', 'Matei'], ['👩', 'Doamna Elena'], ['👨', 'Domnul Radu'], ['👵', 'Bunica Maria'], ['👴', 'Bunicul Ion'], ['🧑', 'Alex'], ['👱‍♀️', 'Sofia'], ['🧔', 'Domnul Andrei'], ['👩‍🦰', 'Doamna Ana'], ['🧒', 'Luca'], ['👮', 'Polițistul Dan'], ['👩‍🍳', 'Bucătăreasa Irina'], ['🧑‍🚒', 'Pompierul Vlad']];

// o singură monedă: leii strânși înainte devin bănuți (20 lei = 1 bănuț, rotunjit în sus, ca nimeni să nu piardă)
function mutaLei() {
  // tx: dacă modulul e încărcat prima oară dintr-o tranzacție (școala demo), face parte din ea
  tx(() => db.exec(`
UPDATE students SET coins = coins + (SELECT (lei + ${LEI_PE_BANUT - 1}) / ${LEI_PE_BANUT} FROM magazin WHERE student_id = students.id)
  WHERE id IN (SELECT student_id FROM magazin WHERE lei > 0);
UPDATE magazin SET lei = 0 WHERE lei > 0;`));
}
mutaLei();
const bani = (id) => one('SELECT coins FROM students WHERE id = ?', id)?.coins || 0;

const lei = (bani) => (bani % 100 ? (bani / 100).toFixed(2).replace('.', ',') : String(bani / 100));
const grad = (s) => Math.min(4, Math.max(1, F.gradeOf(s)));
const tema = (id) => TEME.find((t) => t.id === id) || TEME[0];

function stare(s) {
  let m = one('SELECT * FROM magazin WHERE student_id = ?', s.id);
  if (!m) {
    run('INSERT OR IGNORE INTO magazin (student_id) VALUES (?)', s.id);
    m = one('SELECT * FROM magazin WHERE student_id = ?', s.id);
  }
  return m;
}
const deblocate = (m) => new Set(JSON.parse(m.deblocate || '[]'));
const azi = (m) => (m.zi === F.ziRo() ? { clienti: m.clienti_n, corecti: m.corecti_n } : { clienti: 0, corecti: 0 });
function produse(m, g) {
  const t = tema(m.tema);
  const d = deblocate(m);
  return t.produse.map(([id, emoji, nume], i) => ({ id, emoji, nume, pret: PRETURI[g][i], cost: COST_PRODUS[i], deblocat: COST_PRODUS[i] === 0 || d.has(`${t.id}:${id}`) }));
}

function pentruCopil(s) {
  const m = stare(s);
  const g = grad(s);
  const d = deblocate(m);
  const premium = F.premiumCopil(s.id);
  return {
    clasa: g,
    tema: tema(m.tema).id,
    teme: TEME.map((t) => ({ id: t.id, nume: t.nume, icon: t.icon, cost: t.cost, premium: !!t.premium, deblocat: t.cost === 0 || d.has(`tema:${t.id}`) })),
    produse: produse(m, g),
    decor: DECOR.map(([id, emoji, nume, cost]) => ({ id, emoji, nume, cost, are: d.has(`decor:${id}`) })),
    bani: bani(s.id),
    stele: m.stele,
    clienti: { azi: azi(m).clienti, max: premium ? CLIENTI_ZI.premium : CLIENTI_ZI.gratuit },
    bancnote: BANCNOTE[g],
    premium,
    // pentru magazinul în doi (cu Kooli, familia sau un prieten): cofetăria întreagă, clienții se fac pe telefon
    doi: { produse: TEME[0].produse.map(([id, emoji, nume]) => ({ id, emoji, nume })), preturi: PRETURI, bancnote: BANCNOTE, plati: PLATI, max_total: MAX_TOTAL, clienti: CLIENTI },
  };
}

const asteapta = new Map();
function client(s, r = Math.random) {
  const m = stare(s);
  const g = grad(s);
  const max = F.premiumCopil(s.id) ? CLIENTI_ZI.premium : CLIENTI_ZI.gratuit;
  if (azi(m).clienti >= max) return { inchis: true, clienti: { azi: azi(m).clienti, max } };
  const raft = produse(m, g).filter((p) => p.deblocat);
  let comanda;
  let total = 0;
  for (let k = 0; k < 50; k++) {
    const tipuri = 1 + Math.floor(r() * (g === 1 ? 1 : g === 3 ? 3 : 2));
    const alese = [...raft].sort(() => r() - 0.5).slice(0, tipuri);
    comanda = alese.map((p) => ({ emoji: p.emoji, nume: p.nume, pret: p.pret, cant: 1 + Math.floor(r() * (g >= 3 ? 3 : 2)) }));
    total = comanda.reduce((a, x) => a + x.pret * x.cant, 0);
    if (total <= MAX_TOTAL[g]) break;
  }
  if (total > MAX_TOTAL[g]) {
    comanda = [{ ...comanda[0], cant: 1 }];
    total = comanda[0].pret;
  }
  let pi = PLATI.findIndex((b) => b > total);
  if (g >= 3 && pi < PLATI.length - 1 && r() < 0.3) pi++;
  const plata = PLATI[g === 1 ? 0 : pi];
  // variantele pentru total
  const pas = g === 4 ? 50 : 100;
  const variante = new Set([total]);
  const cand = [total + pas, total - pas, total + comanda[0].pret, comanda.reduce((a, x) => a + x.pret, 0), total + 10 * pas, total - 10 * pas, total + 2 * pas];
  for (const v of cand) if (v > 0 && variante.size < 4) variante.add(v);
  const optiuni = [...variante].sort(() => r() - 0.5);
  const [emoji, nume] = CLIENTI[Math.floor(r() * CLIENTI.length)];
  // după o lecție, clientul curios întreabă ceva din lecție (comoara lecției: bănuți, dacă răspunzi bine)
  const lq = require('./lectie-joc').urmatoarea(s, 'magazin');
  asteapta.set(s.id, { total, plata, rest: plata - total, lq });
  const intrebare = lq ? { prompt: lq.prompt, rostit: lq.rostit || undefined, choices: lq.choices, sunet: lq.sunet || undefined, lectie: require('./lectie-joc').focus(s) } : undefined;
  return { client: { emoji, nume }, comanda, plata, optiuni, intrebare };
}

/** Răspunsul la întrebarea din lecție a clientului: comoara lecției (bănuți, ca în orice joc după lecție). */
function raspundeLectie(s, ales) {
  const p = asteapta.get(s.id);
  if (!p?.lq) throw new HttpError(409, 'Clientul nu are nicio întrebare.');
  const q = p.lq;
  p.lq = null;
  const corect = Number(ales) === q.corect;
  let comoara;
  if (corect) comoara = require('./lectie-joc').rasplata(s, 1);
  return { corect, corectIndex: q.corect, bani: bani(s.id), comoara };
}

/** Pasul 1: cât costă tot. Copilul află imediat dacă a calculat bine (și totalul corect). */
function raspundeTotal(s, total) {
  const p = asteapta.get(s.id);
  if (!p) throw new HttpError(409, 'Nu e niciun client la tejghea.');
  if (p.okT == null) p.okT = Number(total) === p.total;
  return { corect: p.okT, total: p.total, plata: p.plata };
}
/** Pasul 2: restul. */
function raspunde(s, { rest }) {
  const p = asteapta.get(s.id);
  if (!p) throw new HttpError(409, 'Nu e niciun client la tejghea.');
  if (p.okT == null) throw new HttpError(409, 'Mai întâi spune cât costă tot.');
  asteapta.delete(s.id);
  const m = stare(s);
  const okT = p.okT;
  const okR = Number(rest) === p.rest;
  const a = azi(m);
  const corecti = a.corecti + (okT && okR ? 1 : 0);
  const banuti = okT && okR && corecti <= BANUTI.max_zi ? 1 : 0;
  run('UPDATE magazin SET stele = stele + ?, zi = ?, clienti_n = ?, corecti_n = ? WHERE student_id = ?', okT && okR ? 1 : 0, F.ziRo(), a.clienti + 1, corecti, s.id);
  if (banuti) run('UPDATE students SET coins = coins + ? WHERE id = ?', banuti, s.id);
  const dupa = stare(s);
  return { corect_total: okT, corect_rest: okR, total: p.total, plata: p.plata, rest: p.rest, bani: bani(s.id), stele: dupa.stele, banuti, banuti_azi: Math.min(corecti, BANUTI.max_zi), banuti_max: BANUTI.max_zi, clienti: { azi: a.clienti + 1, max: F.premiumCopil(s.id) ? CLIENTI_ZI.premium : CLIENTI_ZI.gratuit } };
}

function cumpara(s, tip, id) {
  const m = stare(s);
  const d = deblocate(m);
  let cost;
  let cheie;
  if (tip === 'produs') {
    const t = tema(m.tema);
    const i = t.produse.findIndex(([pid]) => pid === id);
    if (i < 0) throw new HttpError(404, 'Produsul nu există.');
    cost = COST_PRODUS[i];
    cheie = `${t.id}:${id}`;
  } else if (tip === 'decor') {
    const x = DECOR.find(([did]) => did === id);
    if (!x) throw new HttpError(404, 'Decorul nu există.');
    cost = x[3];
    cheie = `decor:${id}`;
  } else if (tip === 'tema') {
    const t = TEME.find((x) => x.id === id);
    if (!t) throw new HttpError(404, 'Magazinul nu există.');
    if (t.premium && !F.premiumCopil(s.id)) throw new HttpError(403, `${t.nume} este în Premium. ⭐`);
    cost = t.cost;
    cheie = `tema:${id}`;
  } else throw new HttpError(400, 'Ce vrei să cumperi?');
  if (!cost || d.has(cheie)) return { ok: true, deja: true };
  const u = run('UPDATE students SET coins = coins - ? WHERE id = ? AND coins >= ?', cost, s.id, cost);
  if (!u.changes) throw new HttpError(400, `Îți mai trebuie ${cost - bani(s.id)} bănuți. Servește mai mulți clienți! 🛒`);
  d.add(cheie);
  run('UPDATE magazin SET deblocate = ? WHERE student_id = ?', JSON.stringify([...d]), s.id);
  if (tip === 'tema') run('UPDATE magazin SET tema = ? WHERE student_id = ?', id, s.id);
  return { ok: true };
}
function schimbaTema(s, id) {
  const m = stare(s);
  const t = TEME.find((x) => x.id === id);
  if (!t) throw new HttpError(404, 'Magazinul nu există.');
  if (t.cost && !deblocate(m).has(`tema:${id}`)) throw new HttpError(403, 'Încă nu ai deschis acest magazin.');
  run('UPDATE magazin SET tema = ? WHERE student_id = ?', id, s.id);
  return { ok: true };
}

module.exports = { mutaLei, TEME, DECOR, PRETURI, BANCNOTE, CLIENTI_ZI, BANUTI, lei, pentruCopil, client, raspundeTotal, raspunde, cumpara, schimbaTema, raspundeLectie, _asteapta: asteapta };
