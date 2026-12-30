'use strict';
// Produsele noi pentru grădiniță (Flavian, 27.12.2026): două ramuri separate de școală, care se încarcă doar când sunt alese.
//  - acasa_mici: „Acasă 3–6 ani”, interfața copiilor mici din aplicația familiei (pagina /mici)
//  - gradinita:  portalul grădiniței, pentru director și educatoare (pagina /gradinita)
//  - after_school: portalul after-school-ului, pentru administrator și animatori (pagina /after-school)
// Comutatoarele: variabila de pe Render (ACASA_MICI / GRADINITA = da sau nu) are întâietate; apoi comutatorul din
// platformă (tabela setari); altfel sunt OPRITE (pe live rămân oprite până la lansarea lor).
const { db, one, run } = require('./db');

const PRODUSE = {
  acasa_mici: { env: 'ACASA_MICI', nume: 'Acasă 3–6 ani (aplicația familiei)' },
  gradinita: { env: 'GRADINITA', nume: 'Grădinița (director și educatoare)' },
  after_school: { env: 'AFTER_SCHOOL', nume: 'After-school (administrator și animatori)' },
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
  for (const k of Object.keys(PRODUSE)) seteaza(k, true);
  run('INSERT INTO setari (cheie, valoare) VALUES (?, ?)', 'lansare_produse_v141', new Date().toISOString());
}
const stare = () => Object.entries(PRODUSE).map(([cheie, p]) => ({ cheie, nume: p.nume, variabila: p.env, pornit: pornit(cheie), comutator: deUnde(cheie) }));

// copiii de 3–6 ani din aplicația familiei: nivel = 'gradinita' și vârsta (fără data nașterii). `grade` rămâne 0, ca nimic
// din școală să nu primească o clasă nouă; codul școlii nu se uită la `nivel`, iar pagina /mici nu se uită la `grade`.
const VARSTE = [3, 4, 5, 6];
const esteMic = (s) => s?.nivel === 'gradinita';

module.exports = { PRODUSE, pornit, seteaza, stare, VARSTE, esteMic };
