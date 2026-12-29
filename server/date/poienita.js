'use strict';
// 🌼 Poienița lui Kooli (Acasă 3–6 ani): tot ce poate apărea în poieniță, în ordinea în care apare.
// Regulile (docs/analiza-piata/jocuri-3-6.md, #1 și #2):
// - lucrurile vin ca o surpriză după o activitate terminată (nu ca plată anunțată dinainte);
// - nimic nu se ofilește și nimic nu dispare; o zi lipsă nu schimbă nimic;
// - `nume` e doar un cuvânt deja înregistrat de Kooli (test/mici-poienita.test.js verifică fișierul fiecăruia);
//   `sunet` e un sunet adevărat care există deja; desenele sunt emoji sau desenate din CSS (fără imagini noi).
//
// Câmpurile:
//   grup: pagina din 📒 Album; eticheta: ce scrie sub abțibild (pentru părinte, care citește cu copilul);
//   emoji / desen ('iaz': desenat din CSS) / img (desen din Muzeu); peste: un emoji mic peste cel mare (merele din pom);
//   zona: 'jos' (iarba), 'cer' sau 'apa' (pe iaz); x, y: locul (procente; y = unde atinge pământul);
//   marime: cât de mare e (1 = o floare); alege: copilul alege unde îl pune (din 3 locuri);
//   fix: nu se mută cu degetul (iazul, casa, ce stă pe iaz sau în copac); dupa: apare doar după acesta;
//   creste: e etapa următoare a aceluiași lucru (în poieniță îl înlocuiește, în album rămân toate etapele);
//   anotimp: apare doar în anotimpul acesta (apoi rămâne, ca tot restul); anim: cum se mișcă la atingere.

const GRUPURI = [
  { id: 'flori', emoji: '🌸', titlu: 'Flori' },
  { id: 'copaci', emoji: '🌳', titlu: 'Copaci' },
  { id: 'animale', emoji: '🐾', titlu: 'Animale' },
  { id: 'pasari', emoji: '🦋', titlu: 'Păsări și gâze' },
  { id: 'iaz', emoji: '💧', titlu: 'Iazul' },
  { id: 'casa', emoji: '🏡', titlu: 'Casa lui Kooli' },
  { id: 'cer', emoji: '☁️', titlu: 'Cerul' },
  { id: 'anotimpuri', emoji: '❄️', titlu: 'Anotimpurile' },
];

const A = '/audio/sunete/';
const ELEMENTE = [
  // primele zile: câte ceva din fiecare
  { id: 'margareta', grup: 'flori', emoji: '🌼', nume: 'margareta', eticheta: 'Margareta', zona: 'jos', x: 40, y: 62, alege: true, anim: 'leagana' },
  { id: 'copac-1', grup: 'copaci', emoji: '🌱', nume: 'sămânța', eticheta: 'Sămânța a încolțit', zona: 'jos', x: 62, y: 56, fix: true, anim: 'creste' },
  { id: 'fluture', grup: 'pasari', emoji: '🦋', nume: 'fluturele', eticheta: 'Fluturele', zona: 'jos', x: 30, y: 52, anim: 'zboara' },
  { id: 'casa-1', grup: 'casa', emoji: '🛖', nume: 'căsuța', eticheta: 'Căsuța lui Kooli', zona: 'jos', x: 83, y: 54, fix: true, marime: 2.2, anim: 'sare' },
  // lucrurile anotimpului: apar doar în anotimpul lor (apoi rămân, ca tot restul: nimic nu dispare)
  { id: 'omul-de-zapada', grup: 'anotimpuri', anotimp: ['iarna'], emoji: '⛄', nume: 'omul de zăpadă', eticheta: 'Omul de zăpadă (iarna)', zona: 'jos', x: 38, y: 74, alege: true, marime: 1.6, anim: 'sare' },
  { id: 'cuibul-primavara', grup: 'anotimpuri', anotimp: ['primavara'], emoji: '🥚', peste: '🥚', nume: 'ouăle', eticheta: 'Ouăle din cuib (primăvara)', zona: 'jos', x: 58, y: 84, alege: true, anim: 'sare' },
  { id: 'ciresele', grup: 'anotimpuri', anotimp: ['vara'], emoji: '🍒', nume: 'cireșe', eticheta: 'Cireșele (vara)', zona: 'jos', x: 20, y: 66, alege: true, anim: 'leagana' },
  { id: 'frunzele', grup: 'anotimpuri', anotimp: ['toamna'], emoji: '🍂', nume: 'frunzele', eticheta: 'Frunzele de toamnă', zona: 'jos', x: 70, y: 92, alege: true, anim: 'zboara', sunet: `${A}natura/vant.mp3` },
  { id: 'iaz', grup: 'iaz', desen: 'iaz', emoji: '💧', nume: 'lacul', eticheta: 'Iazul', zona: 'jos', x: 26, y: 95, fix: true, anim: 'unda' },
  { id: 'laleaua', grup: 'flori', emoji: '🌷', nume: 'laleaua', eticheta: 'Laleaua', zona: 'jos', x: 52, y: 72, alege: true, anim: 'leagana' },
  { id: 'buburuza', grup: 'pasari', emoji: '🐞', nume: 'buburuza', eticheta: 'Buburuza', zona: 'jos', x: 56, y: 78, alege: true, anim: 'sare' },
  { id: 'copac-2', grup: 'copaci', emoji: '🌿', nume: 'copacul', eticheta: 'Copăcelul a crescut', zona: 'jos', x: 62, y: 56, fix: true, dupa: 'copac-1', creste: 'copac-1', marime: 1.5, anim: 'leagana' },
  { id: 'rata', grup: 'iaz', emoji: '🦆', nume: 'rața', sunet: `${A}animale/rata.mp3`, eticheta: 'Rața', zona: 'apa', x: 20, y: 89, fix: true, dupa: 'iaz', anim: 'pluteste' },
  { id: 'iepurele', grup: 'animale', emoji: '🐰', nume: 'iepurele', eticheta: 'Iepurele', zona: 'jos', x: 70, y: 82, alege: true, anim: 'sare' },
  { id: 'norul', grup: 'cer', emoji: '☁️', nume: 'norul', eticheta: 'Norul', zona: 'cer', x: 22, y: 16, marime: 1.6, anim: 'pluteste', sunet: `${A}natura/vant.mp3` },
  { id: 'casa-2', grup: 'casa', emoji: '🏠', nume: 'casa', eticheta: 'Casa lui Kooli are acoperiș', zona: 'jos', x: 83, y: 54, fix: true, dupa: 'casa-1', creste: 'casa-1', marime: 2.4, anim: 'sare' },
  { id: 'trandafirul', grup: 'flori', emoji: '🌹', nume: 'trandafirul', eticheta: 'Trandafirul', zona: 'jos', x: 90, y: 68, alege: true, anim: 'leagana' },
  { id: 'melcul', grup: 'pasari', emoji: '🐌', nume: 'melcul', eticheta: 'Melcul', zona: 'jos', x: 12, y: 64, alege: true, anim: 'sare' },
  { id: 'albina', grup: 'pasari', emoji: '🐝', nume: 'albina', sunet: `${A}muzeu/animale/albina-melifera.mp3`, eticheta: 'Albina', zona: 'jos', x: 34, y: 56, anim: 'zboara' },
  { id: 'copac-3', grup: 'copaci', emoji: '🌳', nume: 'copacul', eticheta: 'Copacul e mare', zona: 'jos', x: 62, y: 56, fix: true, dupa: 'copac-2', creste: 'copac-2', marime: 3.2, anim: 'leagana', sunet: `${A}natura/vant.mp3` },
  { id: 'sania', grup: 'anotimpuri', anotimp: ['iarna'], emoji: '🛷', nume: 'sania', eticheta: 'Sania (iarna)', zona: 'jos', x: 58, y: 86, alege: true, anim: 'sare' },
  { id: 'ploaia', grup: 'anotimpuri', anotimp: ['primavara'], emoji: '🌦️', nume: 'ploaia', sunet: `${A}natura/ploaie.mp3`, eticheta: 'Ploaia de primăvară', zona: 'cer', x: 30, y: 26, marime: 1.4, anim: 'pluteste' },
  { id: 'soarele', grup: 'anotimpuri', anotimp: ['vara'], emoji: '🌞', nume: 'soarele', eticheta: 'Soarele de vară', zona: 'cer', x: 8, y: 20, marime: 1.4, anim: 'straluceste' },
  { id: 'castana', grup: 'anotimpuri', anotimp: ['toamna'], emoji: '🌰', nume: 'castana', eticheta: 'Castana (toamna)', zona: 'jos', x: 14, y: 72, alege: true, anim: 'sare' },
  { id: 'broasca', grup: 'iaz', emoji: '🐸', nume: 'broasca', eticheta: 'Broasca', zona: 'apa', x: 49, y: 93, fix: true, dupa: 'iaz', anim: 'sare' },
  { id: 'ciuperca', grup: 'flori', emoji: '🍄', nume: 'ciuperca', eticheta: 'Ciuperca', zona: 'jos', x: 8, y: 66, alege: true, anim: 'sare' },
  { id: 'ariciul', grup: 'animale', emoji: '🦔', nume: 'ariciul', eticheta: 'Ariciul', zona: 'jos', x: 34, y: 66, alege: true, anim: 'sare' },
  { id: 'floarea-soarelui', grup: 'flori', emoji: '🌻', nume: 'floarea-soarelui', eticheta: 'Floarea-soarelui', zona: 'jos', x: 74, y: 64, alege: true, marime: 1.3, anim: 'leagana' },
  { id: 'curcubeul', grup: 'cer', emoji: '🌈', nume: 'curcubeul', eticheta: 'Curcubeul', zona: 'cer', x: 52, y: 30, marime: 1.8, anim: 'straluceste' },
  { id: 'veverita', grup: 'animale', emoji: '🐿️', nume: 'veverița', eticheta: 'Veverița din copac', zona: 'jos', x: 68, y: 44, fix: true, dupa: 'copac-3', anim: 'sare' },
  { id: 'puii', grup: 'iaz', emoji: '🐥', peste: '🐥', nume: 'puii', sunet: `${A}animale/rata.mp3`, eticheta: 'Familia de rațe: puii', zona: 'apa', x: 31, y: 91, fix: true, dupa: 'rata', anim: 'pluteste' },
  { id: 'casa-3', grup: 'casa', emoji: '🏡', nume: 'casa', eticheta: 'Casa lui Kooli are grădină', zona: 'jos', x: 83, y: 54, fix: true, dupa: 'casa-2', creste: 'casa-2', marime: 2.6, anim: 'sare' },
  { id: 'marul', grup: 'copaci', emoji: '🌳', peste: '🍎', nume: 'mărul', eticheta: 'Mărul cu mere', zona: 'jos', x: 10, y: 56, alege: true, marime: 2.2, anim: 'leagana' },
  { id: 'vrabia', grup: 'pasari', emoji: '🐦', nume: 'vrabia', eticheta: 'Vrabia', zona: 'jos', x: 44, y: 54, alege: true, anim: 'zboara' },
  { id: 'barca', grup: 'iaz', emoji: '⛵', nume: 'barca', eticheta: 'Barca de pe iaz', zona: 'apa', x: 10, y: 89, fix: true, dupa: 'iaz', anim: 'pluteste' },
  { id: 'pisica', grup: 'casa', emoji: '🐱', nume: 'pisica', sunet: `${A}animale/pisica.mp3`, eticheta: 'Pisica lui Kooli', zona: 'jos', x: 93, y: 62, fix: true, dupa: 'casa-1', anim: 'sare' },
  { id: 'pestele', grup: 'iaz', emoji: '🐟', nume: 'peștele', eticheta: 'Peștele din iaz', zona: 'apa', x: 25, y: 94, fix: true, dupa: 'iaz', anim: 'saritura' },
  { id: 'vulpea', grup: 'animale', emoji: '🦊', nume: 'vulpea', eticheta: 'Vulpea', zona: 'jos', x: 56, y: 88, alege: true, anim: 'sare' },
  { id: 'bradul', grup: 'copaci', emoji: '🌲', nume: 'bradul', sunet: `${A}muzeu/plante/bradul.mp3`, eticheta: 'Bradul', zona: 'jos', x: 4, y: 50, alege: true, marime: 2.4, anim: 'leagana' },
  { id: 'caine', grup: 'casa', emoji: '🐶', nume: 'câinele', sunet: `${A}animale/caine.mp3`, eticheta: 'Câinele lui Kooli', zona: 'jos', x: 74, y: 60, fix: true, dupa: 'casa-2', anim: 'sare' },
  { id: 'lebada', grup: 'iaz', emoji: '🦢', nume: 'lebăda', eticheta: 'Lebăda', zona: 'apa', x: 39, y: 88, fix: true, dupa: 'puii', anim: 'pluteste' },
  { id: 'caprioara', grup: 'animale', emoji: '🦌', nume: 'căprioara', eticheta: 'Căprioara', zona: 'jos', x: 22, y: 60, alege: true, marime: 1.4, anim: 'sare' },
  { id: 'fulgii', grup: 'anotimpuri', anotimp: ['iarna'], emoji: '❄️', nume: 'fulgii de zăpadă', eticheta: 'Fulgii de zăpadă (iarna)', zona: 'cer', x: 42, y: 10, anim: 'pluteste' },
  { id: 'zmeul', grup: 'cer', emoji: '🪁', nume: 'zmeul', eticheta: 'Zmeul', zona: 'cer', x: 76, y: 14, anim: 'zboara', sunet: `${A}natura/vant.mp3` },
  { id: 'bufnita', grup: 'pasari', emoji: '🦉', nume: 'bufnița', eticheta: 'Bufnița din copac', zona: 'jos', x: 57, y: 40, fix: true, dupa: 'veverita', anim: 'leagana' },
  { id: 'banca', grup: 'casa', emoji: '🪑', nume: 'banca', eticheta: 'Banca de lângă casă', zona: 'jos', x: 92, y: 74, fix: true, dupa: 'casa-3', anim: 'sare' },
  { id: 'margareta-2', grup: 'flori', emoji: '🌺', nume: 'floarea', eticheta: 'Floarea roșie', zona: 'jos', x: 64, y: 90, alege: true, anim: 'leagana' },
  { id: 'cuibul', grup: 'pasari', emoji: '🪺', nume: 'cuibul', eticheta: 'Cuibul din copac', zona: 'jos', x: 65, y: 34, fix: true, dupa: 'bufnita', anim: 'leagana' },
  { id: 'vaca', grup: 'animale', emoji: '🐮', nume: 'vaca', sunet: `${A}animale/vaca.mp3`, eticheta: 'Vaca', zona: 'jos', x: 62, y: 94, alege: true, marime: 1.5, anim: 'sare' },
  { id: 'luna', grup: 'cer', emoji: '🌙', nume: 'luna', eticheta: 'Luna', zona: 'cer', x: 90, y: 12, anim: 'straluceste' },
  { id: 'gaina', grup: 'casa', emoji: '🐔', nume: 'găina', eticheta: 'Găina', zona: 'jos', x: 80, y: 80, fix: true, dupa: 'banca', anim: 'sare' },
  { id: 'stejarul', grup: 'copaci', emoji: '🌳', nume: 'stejarul', eticheta: 'Stejarul', zona: 'jos', x: 36, y: 50, alege: true, marime: 2.6, anim: 'leagana', sunet: `${A}natura/vant.mp3` },
  { id: 'oaia', grup: 'animale', emoji: '🐑', nume: 'oaia', eticheta: 'Oaia', zona: 'jos', x: 78, y: 92, alege: true, marime: 1.3, anim: 'sare' },
  { id: 'cocosul', grup: 'casa', emoji: '🐓', nume: 'cocoșul', eticheta: 'Cocoșul', zona: 'jos', x: 88, y: 86, fix: true, dupa: 'gaina', anim: 'sare' },
  { id: 'furnica', grup: 'pasari', emoji: '🐜', nume: 'furnica', eticheta: 'Furnica', zona: 'jos', x: 28, y: 70, alege: true, anim: 'sare' },
  { id: 'stelele', grup: 'cer', emoji: '✨', nume: 'stelele', eticheta: 'Stelele', zona: 'cer', x: 10, y: 8, anim: 'straluceste' },
  { id: 'clopotelul', grup: 'casa', emoji: '🔔', nume: 'clopoțelul', sunet: `${A}jucarii/clopotel.mp3`, eticheta: 'Clopoțelul de la ușă', zona: 'jos', x: 76, y: 42, fix: true, dupa: 'casa-3', anim: 'leagana' },
  { id: 'capra', grup: 'animale', emoji: '🐐', nume: 'capra', eticheta: 'Capra', zona: 'jos', x: 46, y: 66, alege: true, marime: 1.3, anim: 'sare' },
  { id: 'porumbelul', grup: 'pasari', emoji: '🕊️', nume: 'porumbelul', eticheta: 'Porumbelul', zona: 'cer', x: 36, y: 22, anim: 'zboara' },
  { id: 'balonul', grup: 'cer', emoji: '🎈', nume: 'balonul', eticheta: 'Balonul', zona: 'cer', x: 64, y: 22, anim: 'pluteste' },
  { id: 'piatra', grup: 'flori', emoji: '🪨', nume: 'piatra', eticheta: 'Piatra', zona: 'jos', x: 20, y: 70, alege: true, anim: 'sare' },
  { id: 'barza', grup: 'casa', img: '/img/muzeu/animale/mic/barza-alba.webp', emoji: '🪶', nume: 'barza', sunet: `${A}muzeu/animale/barza-alba.mp3`, eticheta: 'Barza de pe casă', zona: 'jos', x: 88, y: 36, fix: true, dupa: 'clopotelul', marime: 1.4, anim: 'leagana' },
  { id: 'ursul', grup: 'animale', emoji: '🐻', nume: 'ursul', sunet: `${A}muzeu/animale/ursul-brun.mp3`, eticheta: 'Ursul', zona: 'jos', x: 70, y: 96, alege: true, marime: 1.6, anim: 'sare' },
  { id: 'iarba', grup: 'flori', emoji: '🌾', nume: 'iarba', eticheta: 'Iarba înaltă', zona: 'jos', x: 96, y: 92, alege: true, anim: 'leagana', sunet: `${A}natura/vant.mp3` },
];

/** Anotimpul după luna din calendar (1–12). */
const anotimp = (luna) => ([12, 1, 2].includes(luna) ? 'iarna' : luna <= 5 ? 'primavara' : luna <= 8 ? 'vara' : 'toamna');

/** Ce spune Kooli în poieniță: textul exact al propozițiilor deja înregistrate. */
const SPUNE = { uite: 'Uite!', unde: 'Unde?', ceFrumos: 'Ce frumos!', ceSurpriza: 'Ce surpriză!', uau: 'Uau!' };

module.exports = { GRUPURI, ELEMENTE, SPUNE, anotimp };
