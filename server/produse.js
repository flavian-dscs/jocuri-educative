'use strict';
// Produsele noi pentru grădiniță (Flavian, 27.12.2026): două ramuri separate de școală, care se încarcă doar când sunt alese.
//  - acasa_mici: „Acasă 3–6 ani”, interfața copiilor mici din aplicația familiei (pagina /mici)
//  - gradinita:  portalul grădiniței, pentru director și educatoare (pagina /gradinita)
//  - after_school: portalul after-school-ului, pentru administrator și animatori (pagina /after-school)
//  - desene: „📺 Desene cu Kooli” (🎭 Teatrul lui Kooli, docs/teatru.md), în aplicația de acasă (6–10) și în /mici (3–6);
//    oprit implicit pentru familii; conturile demo îl văd (și pe live), ca să se poată testa
//  - tinutul: 🏝️ Ținutul Meșterilor, jocul mare de acasă (familiile din școala demo îl au deschis oricum)
// Comutatoarele: variabila de pe Render (ACASA_MICI / GRADINITA = da sau nu) are întâietate; apoi comutatorul din
// platformă (tabela setari); altfel sunt OPRITE (pe live rămân oprite până la lansarea lor).
const { db, one, run } = require('./db');

const PRODUSE = {
  acasa_mici: { env: 'ACASA_MICI', nume: 'Acasă 3–6 ani (aplicația familiei)' },
  gradinita: { env: 'GRADINITA', nume: 'Grădinița (director și educatoare)' },
  after_school: { env: 'AFTER_SCHOOL', nume: 'After-school (administrator și animatori)' },
  desene: { env: 'DESENE', nume: 'Desene cu Kooli (🎭 Teatrul lui Kooli, acasă și la 3–6 ani)' },
  // 🏝️ Ținutul Meșterilor, jocul mare pe motorul „Scânteia” (server/tinutul.js): ascuns pe live până hotărăște Flavian
  tinutul: { env: 'TINUTUL', nume: 'Ținutul Meșterilor (jocul mare, 6–11 ani)' },
};
db.exec('CREATE TABLE IF NOT EXISTS setari (cheie TEXT PRIMARY KEY, valoare TEXT NOT NULL)');

function pornit(produs) {
  const p = PRODUSE[produs];
  if (!p) return false;
  const env = process.env[p.env];
  if (env === 'da' || env === 'nu') return env === 'da';
  return one('SELECT valoare FROM setari WHERE cheie = ?', `produs_${produs}`)?.valoare === 'da';
}
const deUnde = (produs) => (['da', 'nu'].includes(process.env[PRODUSE[produs]?.env]) ? 'render' : 'platforma');
function seteaza(produs, da) {
  if (!PRODUSE[produs]) return false;
  run('INSERT INTO setari (cheie, valoare) VALUES (?, ?) ON CONFLICT(cheie) DO UPDATE SET valoare = excluded.valoare', `produs_${produs}`, da ? 'da' : 'nu');
  return pornit(produs);
}
// 🚀 Lansarea pe live (Flavian, 30.12.2026: „Pune pe live”): pe Render, o singură dată, cele trei produse pornesc.
// Rămâne semnul `lansare_produse_v141`, așa că un produs oprit apoi din platformă rămâne oprit. Testele (fără RENDER) nu sunt atinse.
if (process.env.RENDER && !one('SELECT 1 FROM setari WHERE cheie = ?', 'lansare_produse_v141')) {
  for (const k of ['acasa_mici', 'gradinita', 'after_school']) if (PRODUSE[k]) seteaza(k, true); // nu și produsele venite după (desene)
  run('INSERT INTO setari (cheie, valoare) VALUES (?, ?)', 'lansare_produse_v141', new Date().toISOString());
}
/** 📺 Desene cu Kooli pentru acest părinte: comutatorul pornit, sau un cont demo (și pe live, ca să le poată testa
 *  Flavian: „tot ce dezvoltăm apare pe live, ca să putem testa”; familiile adevărate nu le văd). DESENE=nu oprește tot. */
function deseneDeschise(parinte) {
  if (pornit('desene')) return true;
  if (process.env.DESENE === 'nu') return false;
  return require('./demo-scoala').eDemo(parinte?.email);
}
const stare = () => Object.entries(PRODUSE).map(([cheie, p]) => ({ cheie, nume: p.nume, variabila: p.env, pornit: pornit(cheie), comutator: deUnde(cheie) }));

// copiii de 3–6 ani din aplicația familiei: nivel = 'gradinita' și vârsta (fără data nașterii). `grade` rămâne 0, ca nimic
// din școală să nu primească o clasă nouă; codul școlii nu se uită la `nivel`, iar pagina /mici nu se uită la `grade`.
const VARSTE = [3, 4, 5, 6];
const esteMic = (s) => s?.nivel === 'gradinita';

module.exports = { PRODUSE, pornit, seteaza, stare, deseneDeschise, VARSTE, esteMic };
