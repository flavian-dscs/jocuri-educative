// 💡 Idei de activități pentru educatoare (doar grădinița): o bancă de activități originale pe cele 6 teme anuale,
// cele 5 domenii experiențiale și cele 3 categorii (ADE, ALA, ADP), plus idei pentru întâlnirea de dimineață și tranziții.
// Sunt idei, nu documente oficiale: educatoarea alege și adaptează. Datele: server/date/activitati-gradinita-*.js.
const ACTIVITATI = [...require('./date/activitati-gradinita-1'), ...require('./date/activitati-gradinita-2')];
const DIMINEATA = require('./date/activitati-gradinita-dimineata');

const TEME = {
  'cine-sunt': 'Cine sunt/suntem?',
  'cand-cum-de-ce': 'Când, cum și de ce se întâmplă?',
  'pe-pamant': 'Cum este, a fost și va fi aici pe pământ?',
  'cine-planifica': 'Cine și cum planifică/organizează o activitate?',
  'ce-simtim': 'Cum exprimăm ceea ce simțim?',
  'ce-vreau-sa-fiu': 'Ce și cum vreau să fiu?',
};
const DOMENII = { DLC: 'Limbă și comunicare', DS: 'Științe', DEC: 'Estetic și creativ', DOS: 'Om și societate', DPM: 'Psihomotric' };
const CATEGORII = { ADE: 'Pe domenii experiențiale', ALA: 'Liber-alese (pe centre)', ADP: 'Dezvoltare personală' };
const NIVELURI = { mica: 'Grupa mică', mijlocie: 'Grupa mijlocie', mare: 'Grupa mare' };
const TIPURI_DIMINEATA = { impartasire: 'Împărtășirea cu ceilalți', 'activitate-grup': 'Activitate de grup', 'noutatea-zilei': 'Noutatea zilei' };

const fara = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/** Lista filtrată: tema, domeniul, categoria, nivelul (grupa) și un cuvânt căutat în titlu, materiale și pași. */
function lista(q = {}) {
  const cuvant = fara(q.cauta).trim().slice(0, 60);
  const ales = (v, toate) => (v && toate[v] ? v : null);
  const tema = ales(q.tema, TEME);
  const domeniu = ales(q.domeniu, DOMENII);
  const categorie = ales(q.categorie, CATEGORII);
  const nivel = ales(q.nivel, NIVELURI);
  const activitati = ACTIVITATI.filter((a) => (!tema || a.tema === tema)
    && (!domeniu || a.domeniu === domeniu)
    && (!categorie || a.categorie === categorie)
    && (!nivel || a.nivel.includes(nivel))
    && (!cuvant || fara([a.titlu, a.tip, a.ce_urmarim, ...a.materiale, ...a.pasi].join(' ')).includes(cuvant)));
  return {
    teme: TEME, domenii: DOMENII, categorii: CATEGORII, niveluri: NIVELURI,
    ales: { tema, domeniu, categorie, nivel, cauta: q.cauta ? String(q.cauta).slice(0, 60) : '' },
    total: ACTIVITATI.length,
    activitati,
  };
}

const dimineata = () => ({ tipuri: TIPURI_DIMINEATA, ...DIMINEATA });

module.exports = { ACTIVITATI, DIMINEATA, TEME, DOMENII, CATEGORII, NIVELURI, TIPURI_DIMINEATA, lista, dimineata };
