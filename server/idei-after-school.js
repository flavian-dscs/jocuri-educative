// 💡 Idei de activități pentru after-school (CP–IV): ce facem după teme, cu o grupă amestecată (CP lângă clasa a IV-a).
// O bancă de activități originale, fără ecran, pe 6 domenii, cu varianta pentru cei mici și pentru cei mari, și o variantă
// de 5 minute pentru acasă (o poate face oricine stă cu copilul). Sunt idei, nu documente oficiale: animatorul alege și
// adaptează. Datele: server/date/activitati-after-school-*.js. Doar la after-school (grădinița are banca ei).
const ACTIVITATI = [1, 2, 3].flatMap((n) => require(`./date/activitati-after-school-${n}`));

const DOMENII = {
  citim: '📚 Citim și povestim',
  numere: '🔢 Numere și logică',
  stiinta: '🔬 Experimente și natură',
  creatie: '🎨 Atelier de creație',
  miscare: '🏃 Mișcare și jocurile copilăriei',
  impreuna: '🤝 Împreună: emoții și prietenie',
};
const CLASE = { CP: 'CP', I: 'Clasa I', II: 'Clasa a II-a', III: 'Clasa a III-a', IV: 'Clasa a IV-a' };
const LOCURI = { sala: 'În sală', afara: 'Afară', oriunde: 'În sală sau afară' };
const DURATE = { scurt: 'Până la 15 minute', mediu: '15–30 de minute', lung: 'Peste 30 de minute' };
const GRUPARI = { 'toata-grupa': 'Toată grupa', echipe: 'Pe echipe', perechi: 'În perechi', singur: 'Fiecare singur' };
const TIPURI = ['joc', 'joc de mișcare', 'joc de cuvinte', 'joc de logică', 'experiment', 'atelier', 'proiect', 'poveste', 'discuție', 'joc de rol', 'concurs fără clasament', 'joc liniștit'];

const durata = (a) => (a.minute <= 15 ? 'scurt' : a.minute <= 30 ? 'mediu' : 'lung');
const fara = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/** Lista filtrată: domeniul, clasa, locul, durata, „fără materiale” și un cuvânt căutat în titlu, materiale și pași. */
function lista(q = {}) {
  const ales = (v, toate) => (v && toate[v] ? v : null);
  const domeniu = ales(q.domeniu, DOMENII);
  const clasa = ales(q.clasa, CLASE);
  const loc = ales(q.loc, LOCURI);
  const dur = ales(q.durata, DURATE);
  const faraMateriale = q.fara_materiale === '1';
  const cuvant = fara(q.cauta).trim().slice(0, 60);
  const activitati = ACTIVITATI.filter((a) => (!domeniu || a.domeniu === domeniu)
    && (!clasa || a.clase.includes(clasa))
    && (!loc || a.loc === loc || a.loc === 'oriunde')
    && (!dur || durata(a) === dur)
    && (!faraMateriale || !a.materiale.length)
    && (!cuvant || fara([a.titlu, a.tip, a.ce_exerseaza, ...a.materiale, ...a.pasi].join(' ')).includes(cuvant)));
  return {
    domenii: DOMENII, clase: CLASE, locuri: LOCURI, durate: DURATE, grupari: GRUPARI,
    ales: { domeniu, clasa, loc, durata: dur, fara_materiale: faraMateriale ? '1' : '', cauta: q.cauta ? String(q.cauta).slice(0, 60) : '' },
    total: ACTIVITATI.length,
    activitati: activitati.map((a) => ({ ...a, durata_tip: durata(a) })),
  };
}

module.exports = { ACTIVITATI, DOMENII, CLASE, LOCURI, DURATE, GRUPARI, TIPURI, lista, durata };
