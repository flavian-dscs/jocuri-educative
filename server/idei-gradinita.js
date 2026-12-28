// 💡 Idei de activități pentru educatoare (doar grădinița): o bancă de activități originale pe cele 6 teme anuale,
// cele 5 domenii experiențiale și cele 3 categorii (ADE, ALA, ADP), plus idei pentru întâlnirea de dimineață și tranziții.
// Sunt idei, nu documente oficiale: educatoarea alege și adaptează. Datele: server/date/activitati-gradinita-*.js.
const BANCA = [...require('./date/activitati-gradinita-1'), ...require('./date/activitati-gradinita-2')];
const DIMINEATA = require('./date/activitati-gradinita-dimineata');

// 📅 Programul pe tot anul: 36 de săptămâni (1–13: pilotul de 3 luni, 14–36: restul anului școlar), câte 6 pe fiecare
// temă anuală. Aceeași temă și aceleași subiecte, zi de zi, ca „Ideea zilei” de acasă (public/js/mici/continut/ideea-zilei-*.mjs).
// Planul educatoarei: server/date/saptamani-gradinita-*.js. Numărul săptămânii e al catalogului; ordinea propusă pe anul
// școlar (septembrie–iunie, după anotimpuri) e ORDINEA_ANULUI, iar fiecare grupă și-o schimbă în „🗓️ Anul grupei”.
const SAPTAMANI = [
  ['corpul-meu', '🧒', 'Eu și corpul meu'], ['familia', '🏠', 'Familia și prietenii mei'], ['toamna', '🍂', 'Toamna'],
  ['apa', '💧', 'Apa'], ['ferma', '🐄', 'Animalele de la fermă'], ['padurea', '🌲', 'Animalele pădurii'], ['iarna', '❄️', 'Iarna'],
  ['meserii', '🩺', 'Meserii'], ['primavara', '🌷', 'Primăvara'], ['plantele', '🌱', 'Plantele cresc'], ['gazele', '🐞', 'Gâzele'],
  ['transport', '🚌', 'Cum călătorim'], ['cerul', '🌙', 'Ziua și noaptea'],
  ['la-gradinita', '🧸', 'La grădiniță'], ['emotiile', '😊', 'Emoțiile mele'], ['bunatatea', '🤗', 'Bunătatea'], ['casa', '🏡', 'Casa mea'],
  ['hrana', '🍎', 'Mâncăm sănătos'], ['hainele', '👕', 'Hainele mele'], ['cresc', '📏', 'Cresc și învăț'], ['vremea', '☀️', 'Cum e vremea?'],
  ['petrecerea', '🎂', 'Pregătim o petrecere'], ['povestile', '📚', 'Cărți și povești'], ['muzica', '🎵', 'Sunete și muzică'], ['culorile', '🎨', 'Culori și pictură'],
  ['timpul', '⏰', 'Ziua, săptămâna, anotimpurile'], ['constructii', '🧱', 'Construim împreună'], ['teatrul', '🎭', 'Teatru și dans'], ['exploratori', '🔍', 'Micii exploratori'],
  ['strada', '🚦', 'Pe stradă'], ['oameni-munca', '🚜', 'Oameni care muncesc'], ['natura', '♻️', 'Ocrotim natura'], ['animale-departe', '🐘', 'Animale din țări îndepărtate'],
  ['sportul', '⚽', 'Sportul și sănătatea'], ['ce-vreau-sa-fiu', '🚀', 'Ce vreau să fiu când voi fi mare'], ['scoala', '🎒', 'Mergem la școală'],
].map(([id, emoji, titlu], i) => ({ nr: i + 1, id, emoji, titlu }));
const PLANURI = Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].flatMap((n) => require(`./date/saptamani-gradinita-${n}`)).map((p) => [p.id, p]));
/** Ordinea propusă pe anul școlar: adaptarea în septembrie, anotimpurile la timpul lor, pregătirea pentru școală în iunie. */
const ORDINEA_ANULUI = [
  'la-gradinita', 'corpul-meu', 'emotiile', 'familia', // septembrie
  'toamna', 'hrana', 'ferma', 'casa', // octombrie
  'hainele', 'padurea', 'apa', 'vremea', // noiembrie
  'bunatatea', 'iarna', 'petrecerea', // decembrie
  'timpul', 'povestile', 'cresc', // ianuarie
  'meserii', 'oameni-munca', 'muzica', 'culorile', // februarie
  'primavara', 'plantele', 'teatrul', 'constructii', // martie
  'gazele', 'natura', 'exploratori', 'strada', // aprilie
  'transport', 'animale-departe', 'cerul', 'sportul', // mai
  'ce-vreau-sa-fiu', 'scoala', // iunie
];
const DIN_SAPTAMANI = SAPTAMANI.flatMap((s) => (PLANURI[s.id]?.zile || []).flatMap((z) => z.activitati.map((a) => ({ ...a, saptamana: s.id, zi: z.zi }))));
const ACTIVITATI = [...BANCA, ...DIN_SAPTAMANI];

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
    saptamani: Object.fromEntries(SAPTAMANI.map((x) => [x.id, `${x.emoji} ${x.titlu}`])),
    activitati,
  };
}

/** Lista celor 36 de săptămâni, cu scopul fiecăreia. */
const saptamani = () => ({
  saptamani: SAPTAMANI.map((s) => ({ ...s, tema: PLANURI[s.id]?.tema, tema_text: TEME[PLANURI[s.id]?.tema] || '', scop: PLANURI[s.id]?.scop || '' })),
});

/** Planul unei săptămâni: scopul, cuvintele, centrele, cele 5 zile cu câte 2 activități, mesajul pentru părinți. */
function saptamana(id) {
  const i = SAPTAMANI.findIndex((s) => s.id === id);
  if (i < 0 || !PLANURI[id]) return null;
  const p = PLANURI[id];
  return {
    ...SAPTAMANI[i], ...p, tema_text: TEME[p.tema] || '',
    inainte: SAPTAMANI[i - 1] || null, dupa: SAPTAMANI[i + 1] || null,
    teme: TEME, domenii: DOMENII, niveluri: NIVELURI,
  };
}

const dimineata = () => ({ tipuri: TIPURI_DIMINEATA, ...DIMINEATA });

module.exports = { BANCA, ACTIVITATI, SAPTAMANI, PLANURI, ORDINEA_ANULUI, saptamani, saptamana, DIMINEATA, TEME, DOMENII, CATEGORII, NIVELURI, TIPURI_DIMINEATA, lista, dimineata };
