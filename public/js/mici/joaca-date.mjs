// 🎪 Joacă (Acasă 3–6 ani): datele celor 7 jocuri noi, fără nimic din pagină (le verifică test/mici-joaca.test.js).
// Regulile (docs/analiza-piata/jocuri-3-6.md, propunerile #4–#9 și principiile):
// - fără citit: imagini mari, sunete reale și DOAR propoziții deja înregistrate de Kooli (aici, ca în date.mjs);
//   unde ar trebui o propoziție nouă, punem o imagine sau o animație; rândul scurt de sub imagine e pentru părinte;
// - fără cronometru care grăbește, fără sunet de greșeală, fără serii de zile, fără bănuți;
// - greutatea după vârsta copilului (3, 4, 5, 6 ani).
import { ANIMALE, FRUCTE, LEGUME, LUCRURI, pentruVarsta } from './date.mjs';

/** Ce spune Kooli în jocurile din 🎪 Joacă: textul exact al propozițiilor deja înregistrate. */
export const SPUNE_JOACA = {
  ceEAsta: 'Ce e asta?',
  randulTau: 'Rândul tău!',
  asculta: 'Ascultă!',
  stai: 'Stai!',
  hop: 'Hop!',
  danseaza: 'dansează',
  batePalme: 'Bate din palme!',
  teAiIntors: 'Te-ai întors!',
  uau: 'Uau!',
  ceBine: 'Ce bine!',
  uite: 'Uite!',
};

const varstaOk = (v) => ([3, 4, 5, 6].includes(Number(v)) ? Number(v) : 5);

// ------------------------------------------------------------------ 🧩 Puzzle-ul care sună
/** Câte piese are puzzle-ul: 4 la 3 ani, 6 la 4 ani, 9 la 5–6 ani; la 3 ani se vede ușor poza pe fundal. */
export function piesePuzzle(varsta) {
  const v = varstaOk(varsta);
  const [col, rand] = v === 3 ? [2, 2] : v === 4 ? [3, 2] : [3, 3];
  return { col, rand, n: col * rand, fantoma: v === 3 ? 0.35 : v === 4 ? 0.18 : 0 };
}
const MUZEU = '/img/muzeu/';
const SUNET_MUZEU = '/audio/sunete/muzeu/';
/**
 * Pozele puzzle-ului (60): picturile din Muzeu (cu sunetul lor) și scene desenate în cod din emoji (cu un sunet real:
 * animalele fermei, cucul, ceasul, ploaia, tunetul, vântul, instrumentele).
 * nume: doar unde Kooli are numele înregistrat (altfel tace și se aude doar sunetul; dinozaurii nu au încă numele rostit).
 */
const muzeu = (dosar, id, nume, sunet = `${SUNET_MUZEU}${dosar}/${id}.mp3`) => ({ id, img: `${MUZEU}${dosar}/${id}.webp`, mic: `${MUZEU}${dosar}/mic/${id}.webp`, nume, sunet });
const dino = (id) => ({ id, img: `${MUZEU}dinozauri/${id}.webp`, mic: `${MUZEU}dinozauri/mic/${id}.webp`, sunet: `/audio/sunete/dinozauri/${id}.mp3` });
export const PUZZLE_POZE = [
  // animalele fermei și ale lacului (scene desenate)
  { id: 'pisica', scena: 'ferma', emoji: '🐱', nume: 'pisica', sunet: '/audio/sunete/animale/pisica.mp3' },
  { id: 'caine', scena: 'ferma', emoji: '🐶', nume: 'câinele', sunet: '/audio/sunete/animale/caine.mp3' },
  { id: 'vaca', scena: 'ferma', emoji: '🐮', nume: 'vaca', sunet: '/audio/sunete/animale/vaca.mp3' },
  { id: 'rata', scena: 'lac', emoji: '🦆', nume: 'rața', sunet: '/audio/sunete/animale/rata.mp3' },
  // 🏛️ Muzeul: animalele
  { id: 'ursul-brun', img: `${MUZEU}animale/ursul-brun.webp`, mic: `${MUZEU}animale/mic/ursul-brun.webp`, nume: 'Ursul brun', sunet: `${SUNET_MUZEU}animale/ursul-brun.mp3` },
  { id: 'lupul', img: `${MUZEU}animale/lupul.webp`, mic: `${MUZEU}animale/mic/lupul.webp`, nume: 'Lupul', sunet: `${SUNET_MUZEU}animale/lupul.mp3` },
  { id: 'elefantul-african', img: `${MUZEU}animale/elefantul-african.webp`, mic: `${MUZEU}animale/mic/elefantul-african.webp`, nume: 'Elefantul african', sunet: `${SUNET_MUZEU}animale/elefantul-african.mp3` },
  { id: 'pinguinul-imperial', img: `${MUZEU}animale/pinguinul-imperial.webp`, mic: `${MUZEU}animale/mic/pinguinul-imperial.webp`, nume: 'Pinguinul imperial', sunet: `${SUNET_MUZEU}animale/pinguinul-imperial.mp3` },
  { id: 'balena-albastra', img: `${MUZEU}animale/balena-albastra.webp`, mic: `${MUZEU}animale/mic/balena-albastra.webp`, nume: 'Balena albastră', sunet: `${SUNET_MUZEU}animale/balena-albastra.mp3` },
  { id: 'zimbrul', img: `${MUZEU}animale/zimbrul.webp`, mic: `${MUZEU}animale/mic/zimbrul.webp`, nume: 'Zimbrul', sunet: `${SUNET_MUZEU}animale/zimbrul.mp3` },
  { id: 'barza-alba', img: `${MUZEU}animale/barza-alba.webp`, mic: `${MUZEU}animale/mic/barza-alba.webp`, nume: 'Barza albă', sunet: `${SUNET_MUZEU}animale/barza-alba.mp3` },
  muzeu('animale', 'pelicanul-comun', 'Pelicanul comun'),
  muzeu('animale', 'albina-melifera', 'Albina meliferă'),
  muzeu('animale', 'cameleonul', 'Cameleonul'),
  // 🦕 dinozaurii (cei blânzi), cu sunetul închipuit din Muzeu
  { id: 'triceratops', img: `${MUZEU}dinozauri/triceratops.webp`, mic: `${MUZEU}dinozauri/mic/triceratops.webp`, sunet: '/audio/sunete/dinozauri/triceratops.mp3' },
  { id: 'stegosaurus', img: `${MUZEU}dinozauri/stegosaurus.webp`, mic: `${MUZEU}dinozauri/mic/stegosaurus.webp`, sunet: '/audio/sunete/dinozauri/stegosaurus.mp3' },
  ...['brachiosaurus', 'diplodocus', 'ankylosaurus', 'parasaurolophus', 'iguanodon', 'maiasaura', 'pteranodon', 'archaeopteryx',
    'protoceratops', 'edmontosaurus', 'styracosaurus', 'plateosaurus'].map(dino),
  // 💡 invențiile
  { id: 'avionul', img: `${MUZEU}inventii/avionul.webp`, sunet: `${SUNET_MUZEU}inventii/avionul.mp3` },
  { id: 'bicicleta', img: `${MUZEU}inventii/bicicleta.webp`, nume: 'bicicleta', sunet: `${SUNET_MUZEU}inventii/bicicleta.mp3` },
  muzeu('inventii', 'roata', 'Roata'),
  muzeu('inventii', 'becul-electric', 'Becul electric'),
  muzeu('inventii', 'telefonul', 'Telefonul'),
  muzeu('inventii', 'hartia', 'Hârtia'),
  // 🏡 satul românesc (fără colinde: sărbătorile religioase așteaptă hotărârea lui Flavian)
  muzeu('satul', 'casa-taraneasca', 'Casa țărănească'),
  muzeu('satul', 'fantana-cu-cumpana', 'Fântâna cu cumpănă'),
  muzeu('satul', 'moara-de-apa', 'Moara de apă'),
  muzeu('satul', 'poarta-maramureseana', 'Poarta maramureșeană'),
  muzeu('satul', 'plugul-tras-de-boi', 'Plugul tras de boi'),
  muzeu('satul', 'furca-si-fusul', 'Furca și fusul'),
  muzeu('satul', 'razboiul-de-tesut', 'Războiul de țesut'),
  // 🚀 spațiul, 🌿 plantele, 🪨 rocile, 🏺 arheologia
  muzeu('spatiu', 'statia-spatiala-internationala', 'Stația Spațială Internațională'),
  muzeu('spatiu', 'apollo-11', 'Apollo 11: primii oameni pe Lună'),
  muzeu('plante', 'bradul', 'Bradul'),
  muzeu('plante', 'bambusul', 'Bambusul'),
  muzeu('plante', 'graul', 'Grâul'),
  muzeu('plante', 'capcana-lui-venus', 'Capcana lui Venus'),
  muzeu('roci', 'stalactitele-si-stalagmitele', 'Stalactitele și stalagmitele'),
  muzeu('roci', 'cuartul-si-ametistul', 'Cuarțul și ametistul'),
  muzeu('roci', 'vulcanii-noroiosi', 'Vulcanii Noroioși'),
  muzeu('arheologie', 'uneltele-arheologului', 'Uneltele arheologului'),
  // scene desenate, cu un sunet adevărat
  { id: 'cucul', scena: 'padure', emoji: '🐦', nume: 'cucul', sunet: '/audio/sunete/animale/cuc.mp3' },
  { id: 'ceasul', scena: 'casa', emoji: '⏰', nume: 'ceasul', sunet: '/audio/sunete/animale/ceas.mp3' },
  { id: 'ploaia', scena: 'nori', emoji: '🌧️', nume: 'ploaia', sunet: '/audio/sunete/natura/ploaie.mp3' },
  { id: 'tunetul', scena: 'nori', emoji: '⛈️', nume: 'tunetul', sunet: '/audio/sunete/natura/tunet.mp3' },
  { id: 'vantul', scena: 'vant', emoji: '🪁', nume: 'vântul', sunet: '/audio/sunete/natura/vant.mp3' },
  { id: 'toba', scena: 'scena', emoji: '🥁', nume: 'toba', sunet: '/audio/sunete/instrumente/toba.mp3' },
  { id: 'pianul', scena: 'scena', emoji: '🎹', nume: 'pianul', sunet: '/audio/sunete/instrumente/pian.mp3' },
  { id: 'vioara', scena: 'scena', emoji: '🎻', nume: 'vioara', sunet: '/audio/sunete/instrumente/vioara.mp3' },
  { id: 'clopotelul', scena: 'casa', emoji: '🔔', nume: 'clopoțelul', sunet: '/audio/sunete/jucarii/clopotel.mp3' },
];
/** Scenele desenate în cod (cerul sau peretele, iarba, apa ori podeaua) pentru pozele din emoji. */
export const SCENE = {
  ferma: { cer: ['#bfe6ff', '#eaf7ff'], jos: '#8fd16a', decor: ['☀️', '🌳', '🌼'] },
  lac: { cer: ['#c7ecff', '#f2fbff'], jos: '#5fb3e8', decor: ['☀️', '🌾', '☁️'] },
  padure: { cer: ['#cdeccf', '#f1fbf0'], jos: '#6dbb5a', decor: ['☀️', '🌲', '🍄'] },
  casa: { cer: ['#ffe9c7', '#fff7ea'], jos: '#c98e5a', decor: ['🖼️', '🪴', '🧸'] },
  nori: { cer: ['#9fb3c8', '#dfe7ef'], jos: '#7fb069', decor: ['☁️', '🌳', '💧'] },
  vant: { cer: ['#d6efff', '#f4fbff'], jos: '#9ad07a', decor: ['☁️', '🌳', '🍃'] },
  scena: { cer: ['#ffd6e0', '#fff0f4'], jos: '#b5651d', decor: ['🎵', '🎶', '🎵'] },
};

/** Unde trebuie să fie fiecare piesă (rândul, coloana) și ordinea amestecată din tavă (niciodată deja rezolvată). */
export function amestecaPiese(n, rnd = Math.random) {
  const ordine = Array.from({ length: n }, (_, i) => i);
  for (let k = 0; k < 6; k++) {
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [ordine[i], ordine[j]] = [ordine[j], ordine[i]];
    }
    if (ordine.some((x, i) => x !== i)) break;
  }
  if (ordine.every((x, i) => x === i) && n > 1) ordine.push(ordine.shift());
  return ordine;
}
/** O piesă lăsată aproape de locul ei se lipește singură (ajutor pentru degetele mici): mai mult loc la cei mici. */
export const toleranta = (varsta) => (varstaOk(varsta) <= 4 ? 0.6 : 0.45);

// ------------------------------------------------------------------ 🌑 Umbra cui e?
// Umbrele se fac din emoji (filtrul CSS le face negre). Variantele: 2 la 3 ani, 3 la 4–5 ani, 4 la 6 ani.
// La 3–4 ani variantele sunt din grupe diferite (un animal, un fruct, o jucărie): umbra se recunoaște ușor; la 5–6 ani, din aceeași
// grupă (doar forma le deosebește), iar la 6 ani umbra e uneori întoarsă.
// 10 grupe, fiecare cu cel puțin 4 lucruri (la 6 ani sunt 4 variante din aceeași grupă); numele sunt înregistrate, emoji-urile unice.
const u = (nume, emoji) => ({ nume, emoji });
export const GRUPE_UMBRA = [
  // 🐄 ferma
  [u('pisica', '🐱'), u('câinele', '🐶'), u('vaca', '🐮'), u('calul', '🐴'), u('oaia', '🐑'), u('porcul', '🐷'), u('găina', '🐔'), u('capra', '🐐'), u('rața', '🦆')],
  // 🌲 pădurea
  [u('iepurele', '🐰'), u('vulpea', '🦊'), u('ariciul', '🦔'), u('veverița', '🐿️'), u('bufnița', '🦉'), u('ursul', '🐻'), u('căprioara', '🦌')],
  // 🌍 animalele de departe
  [u('leul', '🦁'), u('girafa', '🦒'), u('Elefantul african', '🐘'), u('Pinguinul imperial', '🐧'), u('Balena albastră', '🐋'), u('Cameleonul', '🦎')],
  // 🐞 cei mici: gâze, broaște și pești
  [u('broasca', '🐸'), u('peștele', '🐟'), u('fluturele', '🦋'), u('melcul', '🐌'), u('buburuza', '🐞'), u('albina', '🐝'), u('furnica', '🐜'), u('șoarecele', '🐭')],
  // 🍎 fructele și legumele
  [...FRUCTE, ...LEGUME].map((x) => u(x.nume, x.emoji)),
  // 🧸 jucăriile
  [u('mingea', '⚽'), u('ursulețul', '🧸'), u('balonul', '🎈'), u('zmeul', '🪁'), u('sania', '🛷')],
  // 🚗 vehiculele
  [u('mașina', '🚗'), u('trenul', '🚂'), u('avionul', '✈️'), u('vaporul', '🚢'), u('bicicleta', '🚲'), u('barca', '⛵')],
  // ☁️ cerul
  [u('soarele', '☀️'), u('luna', '🌙'), u('steaua', '⭐'), u('norul', '☁️'), u('curcubeul', '🌈')],
  // 🏠 acasă
  [u('cartea', '📖'), u('creionul', '✏️'), u('casa', '🏠'), u('lingura', '🥄'), u('pantoful', '👟'), u('șoseta', '🧦'), u('scaunul', '🪑')],
  // 🌸 florile și copacii
  [u('floarea', '🌸'), u('laleaua', '🌷'), u('floarea-soarelui', '🌻'), u('copacul', '🌳'), u('bradul', '🌲'), u('ciuperca', '🍄')],
];
export function setariUmbra(varsta) {
  const v = varstaOk(varsta);
  return { variante: pentruVarsta(v).variante, aceeasiGrupa: v >= 5, intoarsa: v >= 6 };
}
/** O întrebare: { tinta, variante (amestecate, cu tinta printre ele), intoarsa }. */
export function intrebareUmbra(varsta, rnd = Math.random) {
  const s = setariUmbra(varsta);
  const alege = (l) => l[Math.floor(rnd() * l.length)];
  const grupa = alege(GRUPE_UMBRA);
  const tinta = alege(grupa);
  const sursa = s.aceeasiGrupa ? grupa : GRUPE_UMBRA.filter((g) => g !== grupa).flat();
  const altele = [];
  const libere = sursa.filter((x) => x.emoji !== tinta.emoji);
  while (altele.length < s.variante - 1 && libere.length) altele.push(libere.splice(Math.floor(rnd() * libere.length), 1)[0]);
  const variante = [tinta, ...altele].map((x) => [rnd(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  return { tinta, variante, intoarsa: s.intoarsa && rnd() < 0.4 };
}

// ------------------------------------------------------------------ 🃏 Perechi cu sunet
/**
 * Perechile (40), fiecare cu sunetul ei adevărat: animalele (poza din Muzeu sau emoji), instrumentele, vremea, lucruri din
 * casă, invențiile și satul din Muzeu, câțiva dinozauri. nume: doar unde e înregistrat (dinozaurii tac, se aude doar sunetul).
 * grupa: la „Poza și sunetul ei” nu punem doi dinozauri în aceeași rundă (sunetele lor închipuite seamănă).
 */
const pereche = (id, nume, poza, sunet, grupa) => ({ id, nume, ...(poza.startsWith('/') ? { img: poza } : { emoji: poza }), sunet, grupa });
export const PERECHI = [
  ...ANIMALE.filter((a) => a.sunet).map((a) => ({ id: a.id, nume: a.nume, emoji: a.emoji, img: a.img, sunet: a.sunet, grupa: 'animale' })),
  pereche('cucul', 'cucul', '🐦', '/audio/sunete/animale/cuc.mp3', 'animale'),
  pereche('toba', 'toba', '🥁', '/audio/sunete/instrumente/toba.mp3', 'muzica'),
  pereche('pianul', 'pianul', '🎹', '/audio/sunete/instrumente/pian.mp3', 'muzica'),
  pereche('vioara', 'vioara', '🎻', '/audio/sunete/instrumente/vioara.mp3', 'muzica'),
  pereche('clopotelul', 'clopoțelul', '🔔', '/audio/sunete/jucarii/clopotel.mp3', 'muzica'),
  pereche('ploaia', 'ploaia', '🌧️', '/audio/sunete/natura/ploaie.mp3', 'vremea'),
  pereche('tunetul', 'tunetul', '⛈️', '/audio/sunete/natura/tunet.mp3', 'vremea'),
  pereche('vantul', 'vântul', '🌬️', '/audio/sunete/natura/vant.mp3', 'vremea'),
  pereche('ceasul', 'ceasul', '⏰', '/audio/sunete/animale/ceas.mp3', 'casa'),
  ...[['avionul', 'Avionul'], ['bicicleta', 'Bicicleta'], ['telefonul', 'Telefonul'], ['roata', 'Roata'], ['becul-electric', 'Becul electric']]
    .map(([id, nume]) => pereche(id, nume, `${MUZEU}inventii/mic/${id}.webp`, `${SUNET_MUZEU}inventii/${id}.mp3`, 'inventii')),
  ...[['casa-taraneasca', 'Casa țărănească'], ['fantana-cu-cumpana', 'Fântâna cu cumpănă'], ['moara-de-apa', 'Moara de apă'], ['poarta-maramureseana', 'Poarta maramureșeană'], ['plugul-tras-de-boi', 'Plugul tras de boi']]
    .map(([id, nume]) => pereche(id, nume, `${MUZEU}satul/mic/${id}.webp`, `${SUNET_MUZEU}satul/${id}.mp3`, 'satul')),
  pereche('bradul', 'Bradul', `${MUZEU}plante/mic/bradul.webp`, `${SUNET_MUZEU}plante/bradul.mp3`, 'plante'),
  pereche('graul', 'Grâul', `${MUZEU}plante/mic/graul.webp`, `${SUNET_MUZEU}plante/graul.mp3`, 'plante'),
  pereche('statia-spatiala', 'Stația Spațială Internațională', `${MUZEU}spatiu/mic/statia-spatiala-internationala.webp`, `${SUNET_MUZEU}spatiu/statia-spatiala-internationala.mp3`, 'spatiu'),
  ...['triceratops', 'stegosaurus', 'brachiosaurus', 'parasaurolophus']
    .map((id) => pereche(id, null, `${MUZEU}dinozauri/mic/${id}.webp`, `/audio/sunete/dinozauri/${id}.mp3`, 'dinozauri')),
];
/** Numele vechi (aceeași listă). */
export const PERECHI_ANIMALE = PERECHI;
/** Câte cărți: 4 la 3 ani (cu fața în sus), 6 la 4 ani, 8 la 5 ani, 12 la 6 ani. */
export function cartiPerechi(varsta) {
  const v = varstaOk(varsta);
  const n = { 3: 4, 4: 6, 5: 8, 6: 12 }[v];
  return { n, perechi: n / 2, cuFata: v === 3, coloane: n <= 4 ? 2 : n <= 6 ? 3 : 4 };
}
/** Cărțile amestecate. cuSunet: a doua carte din fiecare pereche are doar 🔊 (vaca și „muu”). */
export function impartePerechi(varsta, cuSunet = false, rnd = Math.random) {
  const { perechi } = cartiPerechi(varsta);
  const amestecate = PERECHI.map((a) => [rnd(), a]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const animale = [];
  for (const a of amestecate) {
    if (animale.length >= perechi) break;
    if (cuSunet && a.grupa === 'dinozauri' && animale.some((x) => x.grupa === 'dinozauri')) continue;
    animale.push(a);
  }
  const carti = animale.flatMap((a) => [{ a, fel: 'poza' }, { a, fel: cuSunet ? 'sunet' : 'poza' }]);
  return carti.map((c) => [rnd(), c]).sort((x, y) => x[0] - y[0]).map((x, i) => ({ ...x[1], i }));
}

// ------------------------------------------------------------------ 🥁 Orchestra
/** Instrumentele: 5 cu sunet înregistrat, 2 făcute din sunete generate (maracasul, tamburina). Numele sunt înregistrate. */
export const INSTRUMENTE = [
  { id: 'toba', nume: 'toba', emoji: '🥁', sunet: '/audio/sunete/instrumente/toba.mp3', culoare: '#ffd6e0' },
  { id: 'pian', nume: 'pianul', emoji: '🎹', sunet: '/audio/sunete/instrumente/pian.mp3', culoare: '#e3e7ff' },
  { id: 'clopotel', nume: 'clopoțelul', emoji: '🔔', sunet: '/audio/sunete/jucarii/clopotel.mp3', culoare: '#fff0b3' },
  { id: 'xilofon', nume: 'xilofonul', desen: 'xilofon', sunet: '/audio/sunete/jucarii/xilofon.mp3', culoare: '#d7f5cf' },
  { id: 'vioara', nume: 'vioara', emoji: '🎻', sunet: '/audio/sunete/instrumente/vioara.mp3', culoare: '#ffe3c7' },
  { id: 'maracas', nume: 'maracasul', desen: 'maracas', generat: 'maracas', culoare: '#ecdcff' },
  { id: 'tamburina', nume: 'tamburina', desen: 'tamburina', generat: 'tamburina', culoare: '#d6f3ff' },
];
/** „Ecoul”: câte instrumente sunt pe ecran și câte bătăi are ritmul (2 la 3–4 ani, 3 la 5 ani, 4 la 6 ani). */
export function setariEcou(varsta) {
  const v = varstaOk(varsta);
  return { instrumente: { 3: 3, 4: 4, 5: 5, 6: 6 }[v], batai: { 3: 2, 4: 2, 5: 3, 6: 4 }[v], diferite: v === 3 ? 1 : v === 4 ? 2 : 3 };
}
/** Un ritm: lista instrumentelor de atins, în ordine (cel mult `diferite` instrumente diferite). */
export function ritm(varsta, rnd = Math.random, pePagina = INSTRUMENTE.slice(0, setariEcou(varsta).instrumente)) {
  const s = setariEcou(varsta);
  const folosite = pePagina.map((x) => [rnd(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]).slice(0, Math.max(1, s.diferite));
  return Array.from({ length: s.batai }, () => folosite[Math.floor(rnd() * folosite.length)].id);
}

/**
 * 🎼 Cântecele de urmat (10): ritmuri simple, în măsuri de câte 4 bătăi, cu instrumentele de mai sus.
 * Pe ecran, fiecare bătaie e o bulină cu desenul instrumentului ('_' = o pauză, bulina goală). Copilul ascultă cântecul,
 * apoi îl cântă în ritmul lui (bulina următoare clipește; nu se grăbește nimic), iar la sfârșit îl aude întreg, cântat de el.
 * Numele cântecelor sunt doar pentru părinte (eticheta); copilul vede desenul. Melodii inventate de noi.
 */
export const CANTECE = [
  { id: 'trenul', ic: '🚂', eticheta: 'Trenul', tempo: 116, masuri: [
    ['toba', 'toba', 'toba', 'clopotel'], ['toba', 'toba', 'toba', 'clopotel'], ['maracas', 'maracas', 'maracas', 'clopotel'], ['toba', 'toba', 'clopotel', '_']] },
  { id: 'elefantul', ic: '🐘', eticheta: 'Pașii elefantului', tempo: 72, masuri: [
    ['toba', '_', 'toba', '_'], ['toba', 'toba', 'toba', '_'], ['pian', '_', 'pian', '_'], ['toba', 'toba', 'pian', '_']] },
  { id: 'iepurasul', ic: '🐰', eticheta: 'Iepurașul țopăie', tempo: 120, masuri: [
    ['xilofon', 'xilofon', 'clopotel', '_'], ['xilofon', 'xilofon', 'clopotel', '_'], ['xilofon', 'clopotel', 'xilofon', 'clopotel'], ['xilofon', 'xilofon', 'clopotel', '_']] },
  { id: 'ploaia', ic: '🌧️', eticheta: 'Picăturile de ploaie', tempo: 104, masuri: [
    ['maracas', 'maracas', 'maracas', 'maracas'], ['tamburina', '_', 'tamburina', '_'], ['maracas', 'maracas', 'maracas', 'maracas'], ['tamburina', 'tamburina', 'tamburina', '_']] },
  { id: 'calul', ic: '🐴', eticheta: 'Căluțul la galop', tempo: 126, masuri: [
    ['toba', 'tamburina', 'toba', 'tamburina'], ['toba', 'tamburina', 'toba', '_'], ['toba', 'tamburina', 'toba', 'tamburina'], ['toba', 'toba', 'tamburina', '_']] },
  { id: 'ceasul', ic: '⏰', eticheta: 'Tic-tac, ceasul', tempo: 92, masuri: [
    ['clopotel', '_', 'xilofon', '_'], ['clopotel', '_', 'xilofon', '_'], ['clopotel', 'xilofon', 'clopotel', 'xilofon'], ['clopotel', '_', 'clopotel', '_']] },
  { id: 'broasca', ic: '🐸', eticheta: 'Broscuța sare', tempo: 100, masuri: [
    ['toba', 'toba', 'xilofon', '_'], ['toba', 'toba', 'xilofon', '_'], ['toba', 'xilofon', 'toba', 'xilofon'], ['toba', 'toba', 'xilofon', '_']] },
  { id: 'albina', ic: '🐝', eticheta: 'Albina zumzăie', tempo: 96, masuri: [
    ['vioara', 'vioara', 'maracas', '_'], ['vioara', 'vioara', 'maracas', '_'], ['maracas', 'maracas', 'vioara', '_'], ['vioara', 'maracas', 'vioara', '_']] },
  { id: 'seara', ic: '🌙', eticheta: 'Cântec de seară', tempo: 66, masuri: [
    ['pian', '_', 'pian', '_'], ['clopotel', '_', 'clopotel', '_'], ['pian', '_', 'pian', '_'], ['clopotel', '_', 'pian', '_']] },
  { id: 'petrecerea', ic: '🎉', eticheta: 'Petrecerea', tempo: 120, masuri: [
    ['tamburina', 'toba', 'tamburina', 'toba'], ['pian', 'pian', 'tamburina', '_'], ['tamburina', 'toba', 'tamburina', 'toba'], ['pian', 'tamburina', 'pian', '_']] },
];
/** Câte măsuri cântă copilul: 2 la 3–4 ani, 3 la 5 ani, toate 4 la 6 ani. */
export const masuriPeVarsta = (varsta) => ({ 3: 2, 4: 2, 5: 3, 6: 4 })[varstaOk(varsta)];
/** Cântecul potrivit vârstei: bătăile, la rând ('_' = pauză), și instrumentele lui (în ordinea în care apar). */
export function cantecPeVarsta(c, varsta) {
  const batai = c.masuri.slice(0, masuriPeVarsta(varsta)).flat();
  return { ...c, batai, instrumente: [...new Set(batai.filter((x) => x !== '_'))] };
}

// ------------------------------------------------------------------ 🐸 Mișcă-te ca… și 🗿 Statuile
/**
 * Animalele de imitat: emoji mare cu animația mișcării, numele spus de Kooli și un cuvânt înregistrat („sare”, „încet”…).
 * ritm: bătăile pe minut ale tobei de fundal; parinte: rândul scurt pentru adultul care se joacă alături.
 */
export const MISCARI = [
  { id: 'ursul', emoji: '🐻', nume: 'ursul', cuvant: 'încet', anim: 'greu', ritm: 60, sunet: `${SUNET_MUZEU}animale/ursul-brun.mp3`, parinte: 'Mergem greu, legănat, ca ursul.', varsta: 3 },
  { id: 'broasca', emoji: '🐸', nume: 'broasca', cuvant: 'sare', anim: 'sare', ritm: 96, parinte: 'Ne ghemuim și sărim ca broasca.', varsta: 3 },
  { id: 'pasarea', emoji: '🐦', nume: 'pasărea', cuvant: 'Zboară!', anim: 'zboara', ritm: 112, parinte: 'Desfacem brațele și zburăm prin cameră.', varsta: 3 },
  { id: 'iepurele', emoji: '🐰', nume: 'iepurele', cuvant: 'sare', anim: 'topaie', ritm: 132, parinte: 'Țopăim mărunt, cu picioarele lipite.', varsta: 3 },
  { id: 'elefantul', emoji: '🐘', nume: 'elefantul', cuvant: 'încet', anim: 'greu', ritm: 52, sunet: `${SUNET_MUZEU}animale/elefantul-african.mp3`, parinte: 'Pași mari și grei; brațul e trompa.', varsta: 3 },
  { id: 'pisica', emoji: '🐱', nume: 'pisica', cuvant: 'încet', anim: 'furis', ritm: 70, sunet: '/audio/sunete/animale/pisica.mp3', parinte: 'Mergem în patru labe, fără zgomot.', varsta: 3 },
  { id: 'rata', emoji: '🦆', nume: 'rața', anim: 'legana', ritm: 100, sunet: '/audio/sunete/animale/rata.mp3', parinte: 'Ne legănăm de pe un picior pe altul.', varsta: 3 },
  { id: 'sarpele', emoji: '🐍', nume: 'șarpele', cuvant: 'încet', anim: 'serpuieste', ritm: 66, parinte: 'Ne târâm pe burtă (sau unduim brațele).', varsta: 4 },
  { id: 'calul', emoji: '🐴', nume: 'calul', cuvant: 'aleargă', anim: 'galop', ritm: 150, parinte: 'Galopăm pe loc, cu genunchii sus.', varsta: 4 },
  { id: 'fluturele', emoji: '🦋', nume: 'fluturele', cuvant: 'Zboară!', anim: 'flutura', ritm: 120, parinte: 'Fluturăm ușor din brațe, pe vârfuri.', varsta: 4 },
  { id: 'pinguinul', emoji: '🐧', nume: 'pinguinul', anim: 'legana', ritm: 92, sunet: `${SUNET_MUZEU}animale/pinguinul-imperial.mp3`, parinte: 'Brațele lipite, pași mici, legănați.', varsta: 4 },
  { id: 'cangurul', emoji: '🦘', nume: 'cangurul', cuvant: 'sare', anim: 'sare', ritm: 104, parinte: 'Sărituri mari, cu picioarele lipite.', varsta: 5 },
  { id: 'crocodilul', emoji: '🐊', nume: 'crocodilul', cuvant: 'încet', anim: 'serpuieste', ritm: 60, parinte: 'Brațele fac o gură mare care se închide.', varsta: 5 },
  { id: 'melcul', emoji: '🐌', nume: 'melcul', cuvant: 'încet', anim: 'furis', ritm: 44, parinte: 'Cel mai încet mers din lume.', varsta: 5 },
];
/** Animalele unei runde: 6, potrivite vârstei, amestecate. */
export function rundaMiscari(varsta, rnd = Math.random, n = 6) {
  const v = varstaOk(varsta);
  return MISCARI.filter((m) => m.varsta <= v).map((m) => [rnd(), m]).sort((a, b) => a[0] - b[0]).map((x) => x[1]).slice(0, n);
}
/** 🗿 Statuile: câte opriri și cât durează dansul și „statuia” (în secunde). Nimeni nu iese din joc. */
export function setariStatui(varsta) {
  const v = varstaOk(varsta);
  return { opriri: 6, dans: v <= 4 ? [6, 11] : [4, 10], statuie: v === 3 ? 3 : v === 4 ? 4 : 5 };
}

// ------------------------------------------------------------------ 🔍 Misiuni prin casă
// Fiecare misiune: un desen mare (ce caută copilul), cuvintele spuse de Kooli (înregistrate) și un rând pentru părinte.
// fel: 'culoare' | 'forma' | 'lucru' | 'numar' | 'miscare'. n: câte bucăți (la numărat, Kooli le numără la întoarcere).
// 60 de misiuni (23 la început, 37 noi în v139): toate se spun cu cuvinte deja înregistrate, deci nu cer voce nouă.
export const MISIUNI = [
  { id: 'rosu', fel: 'culoare', culoare: '#e5383b', exemple: ['🍎', '🚗', '🍓'], spune: ['roșu'], parinte: 'Găsiți ceva roșu.', varsta: 3 },
  { id: 'galben', fel: 'culoare', culoare: '#ffcf0a', exemple: ['🍌', '🌻', '⭐'], spune: ['galben'], parinte: 'Găsiți ceva galben.', varsta: 3 },
  { id: 'albastru', fel: 'culoare', culoare: '#1f5fd1', exemple: ['🧢', '💧', '🫐'], spune: ['albastru'], parinte: 'Găsiți ceva albastru.', varsta: 3 },
  { id: 'verde', fel: 'culoare', culoare: '#2f9e44', exemple: ['🍏', '🌿', '🥒'], spune: ['verde'], parinte: 'Găsiți ceva verde.', varsta: 3 },
  { id: 'minge', fel: 'lucru', emoji: '⚽', spune: ['o minge'], parinte: 'Aduceți o minge (sau altă jucărie rotundă).', varsta: 3 },
  { id: 'carte', fel: 'lucru', emoji: '📖', spune: ['o carte'], parinte: 'Aduceți o carte preferată.', varsta: 3 },
  { id: 'jucarie', fel: 'lucru', emoji: '🧸', spune: ['o jucărie'], parinte: 'Aduceți o jucărie.', varsta: 3 },
  { id: 'soseta', fel: 'lucru', emoji: '🧦', spune: ['o șosetă'], parinte: 'Găsiți o șosetă.', varsta: 3 },
  { id: 'pantof', fel: 'lucru', emoji: '👟', spune: ['un pantof'], parinte: 'Aduceți un pantof.', varsta: 3 },
  { id: 'palme', fel: 'miscare', emoji: '👏', n: 3, spune: ['Bate din palme!'], parinte: 'Bateți din palme de 3 ori.', varsta: 3 },
  { id: 'cana', fel: 'lucru', emoji: '🥤', spune: ['o cană'], parinte: 'Găsiți o cană (de plastic).', varsta: 4 },
  { id: 'lingura', fel: 'lucru', emoji: '🥄', spune: ['o lingură'], parinte: 'Aduceți o lingură (de lemn sau de plastic).', varsta: 4 },
  { id: 'rotund', fel: 'forma', forma: 'cerc', exemple: ['⚽', '🍊', '🕒'], spune: ['rotund'], parinte: 'Găsiți ceva rotund.', varsta: 4 },
  { id: 'moale', fel: 'lucru', emoji: '🧸', exemple: ['🧸', '🧦', '🧣'], spune: ['moale'], parinte: 'Găsiți ceva moale.', varsta: 4 },
  { id: 'linguri-3', fel: 'numar', emoji: '🥄', n: 3, spune: ['trei'], parinte: 'Aduceți 3 linguri.', varsta: 4 },
  { id: 'broasca-3', fel: 'miscare', emoji: '🐸', n: 3, spune: ['broasca', 'sare'], parinte: 'Faceți 3 sărituri ca broasca.', varsta: 4 },
  { id: 'creioane-4', fel: 'numar', emoji: '✏️', n: 4, spune: ['patru'], parinte: 'Aduceți 4 creioane.', varsta: 5 },
  { id: 'jucarii-5', fel: 'numar', emoji: '🧸', n: 5, spune: ['cinci'], parinte: 'Aduceți 5 jucării.', varsta: 5 },
  { id: 'patrat', fel: 'forma', forma: 'patrat', exemple: ['📦', '🖼️', '🧇'], spune: ['pătrat'], parinte: 'Găsiți ceva în formă de pătrat.', varsta: 5 },
  { id: 'sosete-2', fel: 'numar', emoji: '🧦', n: 2, spune: ['două'], parinte: 'Aduceți 2 șosete la fel (o pereche).', varsta: 5 },
  { id: 'triunghi', fel: 'forma', forma: 'triunghi', exemple: ['🍕', '⛺', '📐'], spune: ['triunghi'], parinte: 'Găsiți ceva în formă de triunghi.', varsta: 6 },
  { id: 'rosu-rotund', fel: 'culoare', culoare: '#e5383b', forma: 'cerc', exemple: ['🍎', '🍅', '🔴'], spune: ['roșu', 'rotund'], parinte: 'Găsiți ceva roșu și rotund.', varsta: 6 },
  { id: 'galben-moale', fel: 'culoare', culoare: '#ffcf0a', exemple: ['🧽', '🐤', '🧸'], spune: ['galben', 'moale'], parinte: 'Găsiți ceva galben și moale.', varsta: 6 },
  // ----- 37 de misiuni noi (v139): tot cu cuvinte deja înregistrate de Kooli și cu un desen clar, fără propoziții noi
  // culorile
  { id: 'portocaliu', fel: 'culoare', culoare: '#fb8500', exemple: ['🍊', '🥕', '🦊'], spune: ['portocaliu'], parinte: 'Găsiți ceva portocaliu.', varsta: 4 },
  { id: 'mov', fel: 'culoare', culoare: '#7b2cbf', exemple: ['🍇', '🍆', '☂️'], spune: ['mov'], parinte: 'Găsiți ceva mov.', varsta: 4 },
  { id: 'roz', fel: 'culoare', culoare: '#f06292', exemple: ['🌸', '🐷', '🎀'], spune: ['roz'], parinte: 'Găsiți ceva roz.', varsta: 4 },
  { id: 'maro', fel: 'culoare', culoare: '#7f4a26', exemple: ['🧸', '🌰', '🪵'], spune: ['maro'], parinte: 'Găsiți ceva maro.', varsta: 4 },
  { id: 'negru', fel: 'culoare', culoare: '#222222', exemple: ['🎩', '🕶️', '🎱'], spune: ['negru'], parinte: 'Găsiți ceva negru.', varsta: 5 },
  // lucruri de adus
  { id: 'manusa', fel: 'lucru', emoji: '🧤', spune: ['o mănușă'], parinte: 'Aduceți o mănușă.', varsta: 3 },
  { id: 'creion', fel: 'lucru', emoji: '✏️', spune: ['un creion'], parinte: 'Aduceți un creion (sau o cariocă).', varsta: 3 },
  { id: 'ursulet', fel: 'lucru', emoji: '🧸', spune: ['un ursuleț'], parinte: 'Aduceți un ursuleț (sau altă jucărie de pluș).', varsta: 3 },
  { id: 'masinuta', fel: 'lucru', emoji: '🚗', spune: ['o mașinuță'], parinte: 'Aduceți o mașinuță.', varsta: 3 },
  { id: 'frunza', fel: 'lucru', emoji: '🍃', spune: ['o frunză'], parinte: 'Găsiți o frunză (de la o plantă din casă sau desenată).', varsta: 3 },
  { id: 'fruct', fel: 'lucru', emoji: '🍎', exemple: ['🍎', '🍌', '🍐'], spune: ['un fruct'], parinte: 'Găsiți un fruct în bucătărie.', varsta: 3 },
  { id: 'floare', fel: 'lucru', emoji: '🌸', spune: ['o floare'], parinte: 'Găsiți o floare (adevărată, desenată sau pe o haină).', varsta: 4 },
  { id: 'leguma', fel: 'lucru', emoji: '🥕', exemple: ['🥕', '🥒', '🍅'], spune: ['o legumă'], parinte: 'Găsiți o legumă în bucătărie.', varsta: 4 },
  // locuri din casă (Kooli spune doar numele; copilul merge până acolo și se întoarce)
  { id: 'patul', fel: 'lucru', emoji: '🛏️', spune: ['patul'], parinte: 'Mergeți până la pat, atingeți-l și veniți înapoi.', varsta: 3 },
  { id: 'scaunul', fel: 'lucru', emoji: '🪑', spune: ['scaunul'], parinte: 'Atingeți un scaun și veniți înapoi.', varsta: 3 },
  { id: 'fereastra', fel: 'lucru', emoji: '🪟', spune: ['fereastra'], parinte: 'Mergeți la o fereastră și priviți afară.', varsta: 3 },
  { id: 'usa', fel: 'lucru', emoji: '🚪', spune: ['ușa'], parinte: 'Atingeți o ușă și veniți înapoi.', varsta: 3 },
  { id: 'sapunul', fel: 'lucru', emoji: '🧼', spune: ['săpunul'], parinte: 'Arătați unde stă săpunul.', varsta: 4 },
  // hainele
  { id: 'tricoul', fel: 'lucru', emoji: '👕', spune: ['tricoul'], parinte: 'Găsiți un tricou.', varsta: 3 },
  { id: 'geaca', fel: 'lucru', emoji: '🧥', spune: ['geaca'], parinte: 'Arătați geaca (cea de afară).', varsta: 4 },
  { id: 'fularul', fel: 'lucru', emoji: '🧣', spune: ['fularul'], parinte: 'Găsiți un fular (sau o eșarfă).', varsta: 4 },
  { id: 'cizmele', fel: 'lucru', emoji: '👢', spune: ['cizmele'], parinte: 'Arătați cizmele (sau ghetele).', varsta: 4 },
  // cum sunt lucrurile
  { id: 'mic', fel: 'lucru', emoji: '🐭', exemple: ['🐭', '🔑', '🧩'], spune: ['mic'], parinte: 'Găsiți ceva mic, mai mic decât palma.', varsta: 4 },
  { id: 'tare', fel: 'lucru', emoji: '🪨', exemple: ['🪨', '🧱', '🥜'], spune: ['tare'], parinte: 'Găsiți ceva tare (o piatră, o cutie, o piesă de construit).', varsta: 5 },
  { id: 'lung', fel: 'lucru', emoji: '📏', exemple: ['📏', '🧣', '🥖'], spune: ['lung'], parinte: 'Găsiți ceva lung (o riglă, un fular, un șnur).', varsta: 5 },
  { id: 'usor', fel: 'lucru', emoji: '🪶', exemple: ['🪶', '🎈', '🍃'], spune: ['ușor'], parinte: 'Găsiți ceva ușor (o pană, o foaie, un balon).', varsta: 5 },
  // de numărat
  { id: 'pantofi-2', fel: 'numar', emoji: '👟', n: 2, spune: ['doi'], parinte: 'Aduceți 2 pantofi la fel (o pereche).', varsta: 5 },
  { id: 'carti-3', fel: 'numar', emoji: '📖', n: 3, spune: ['trei'], parinte: 'Aduceți 3 cărți.', varsta: 5 },
  { id: 'cuburi-4', fel: 'numar', emoji: '🧱', n: 4, spune: ['patru'], parinte: 'Aduceți 4 cuburi (piese de construit).', varsta: 5 },
  // de mișcat (Kooli numără la întoarcere)
  { id: 'iepurele-3', fel: 'miscare', emoji: '🐰', n: 3, spune: ['iepurele', 'sare'], parinte: 'Faceți 3 sărituri mici, ca iepurele.', varsta: 3 },
  { id: 'pasarea-3', fel: 'miscare', emoji: '🐦', n: 3, spune: ['pasărea', 'Zboară!'], parinte: 'Fluturați brațele de 3 ori, ca pasărea.', varsta: 3 },
  { id: 'melcul-3', fel: 'miscare', emoji: '🐌', n: 3, spune: ['melcul', 'încet'], parinte: 'Faceți 3 pași foarte încet, ca melcul.', varsta: 4 },
  { id: 'ursul-4', fel: 'miscare', emoji: '🐻', n: 4, spune: ['ursul', 'încet'], parinte: 'Faceți 4 pași mari și grei, ca ursul.', varsta: 4 },
  { id: 'cangurul-4', fel: 'miscare', emoji: '🦘', n: 4, spune: ['cangurul', 'sare'], parinte: 'Faceți 4 sărituri mari, ca cangurul.', varsta: 5 },
  { id: 'palme-5', fel: 'miscare', emoji: '👏', n: 5, spune: ['Bate din palme!'], parinte: 'Bateți din palme de 5 ori.', varsta: 5 },
  // două lucruri deodată (la 6 ani)
  { id: 'albastru-moale', fel: 'culoare', culoare: '#1f5fd1', exemple: ['🧸', '🧦', '🧢'], spune: ['albastru', 'moale'], parinte: 'Găsiți ceva albastru și moale.', varsta: 6 },
  { id: 'galben-rotund', fel: 'culoare', culoare: '#ffcf0a', forma: 'cerc', exemple: ['🍋', '🌕', '🟡'], spune: ['galben', 'rotund'], parinte: 'Găsiți ceva galben și rotund.', varsta: 6 },
];
/** Misiunile unei sesiuni: 3, potrivite vârstei, fără repetare. */
export function misiuniAzi(varsta, rnd = Math.random, n = 3) {
  const v = varstaOk(varsta);
  return MISIUNI.filter((m) => m.varsta <= v).map((m) => [rnd(), m]).sort((a, b) => a[0] - b[0]).map((x) => x[1]).slice(0, n);
}

// ------------------------------------------------------------------ meniul 🎪 Joacă
/** Cele 7 jocuri (ordinea din meniu). eticheta: ce citește părintele (aria-label); copilul vede doar desenul. */
export const JOCURI_JOACA = [
  { id: 'puzzle', ic: '🧩', eticheta: 'Puzzle-ul care sună', culoare: '#d6e8ff' },
  { id: 'umbra', ic: '🌑', eticheta: 'Umbra cui e?', culoare: '#e8e2ff' },
  { id: 'perechi', ic: '🃏', eticheta: 'Perechi cu sunet', culoare: '#ffd6e0' },
  { id: 'orchestra', ic: '🥁', eticheta: 'Orchestra', culoare: '#fff0b3' },
  { id: 'miscare', ic: '🐸', eticheta: 'Mișcă-te ca…', culoare: '#d7f5cf' },
  { id: 'statui', ic: '🗿', eticheta: 'Statuile', culoare: '#ffe3c7' },
  { id: 'misiuni', ic: '🔍', eticheta: 'Misiuni prin casă', culoare: '#d6f3ff' },
];

/** Toate textele pe care le poate spune Kooli în 🎪 Joacă (testul verifică fișierul înregistrat al fiecăruia). */
export function texteJoaca() {
  return [
    ...Object.values(SPUNE_JOACA),
    ...PUZZLE_POZE.map((p) => p.nume), ...GRUPE_UMBRA.flat().map((x) => x.nume), ...PERECHI.map((a) => a.nume),
    ...INSTRUMENTE.map((x) => x.nume), ...MISCARI.flatMap((m) => [m.nume, m.cuvant]), ...MISIUNI.flatMap((m) => m.spune),
  ].filter(Boolean);
}
