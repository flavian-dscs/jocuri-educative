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
 * Pozele puzzle-ului: picturile din Muzeu (cu sunetul lor) și scene desenate din emoji (animalele fermei, cu sunetul real).
 * nume: doar unde Kooli are numele înregistrat (altfel tace și se aude doar sunetul).
 */
export const PUZZLE_POZE = [
  { id: 'pisica', scena: 'ferma', emoji: '🐱', nume: 'pisica', sunet: '/audio/sunete/animale/pisica.mp3' },
  { id: 'caine', scena: 'ferma', emoji: '🐶', nume: 'câinele', sunet: '/audio/sunete/animale/caine.mp3' },
  { id: 'vaca', scena: 'ferma', emoji: '🐮', nume: 'vaca', sunet: '/audio/sunete/animale/vaca.mp3' },
  { id: 'rata', scena: 'lac', emoji: '🦆', nume: 'rața', sunet: '/audio/sunete/animale/rata.mp3' },
  { id: 'ursul-brun', img: `${MUZEU}animale/ursul-brun.webp`, mic: `${MUZEU}animale/mic/ursul-brun.webp`, nume: 'Ursul brun', sunet: `${SUNET_MUZEU}animale/ursul-brun.mp3` },
  { id: 'lupul', img: `${MUZEU}animale/lupul.webp`, mic: `${MUZEU}animale/mic/lupul.webp`, nume: 'Lupul', sunet: `${SUNET_MUZEU}animale/lupul.mp3` },
  { id: 'elefantul-african', img: `${MUZEU}animale/elefantul-african.webp`, mic: `${MUZEU}animale/mic/elefantul-african.webp`, nume: 'Elefantul african', sunet: `${SUNET_MUZEU}animale/elefantul-african.mp3` },
  { id: 'pinguinul-imperial', img: `${MUZEU}animale/pinguinul-imperial.webp`, mic: `${MUZEU}animale/mic/pinguinul-imperial.webp`, nume: 'Pinguinul imperial', sunet: `${SUNET_MUZEU}animale/pinguinul-imperial.mp3` },
  { id: 'balena-albastra', img: `${MUZEU}animale/balena-albastra.webp`, mic: `${MUZEU}animale/mic/balena-albastra.webp`, nume: 'Balena albastră', sunet: `${SUNET_MUZEU}animale/balena-albastra.mp3` },
  { id: 'zimbrul', img: `${MUZEU}animale/zimbrul.webp`, mic: `${MUZEU}animale/mic/zimbrul.webp`, nume: 'Zimbrul', sunet: `${SUNET_MUZEU}animale/zimbrul.mp3` },
  { id: 'barza-alba', img: `${MUZEU}animale/barza-alba.webp`, mic: `${MUZEU}animale/mic/barza-alba.webp`, nume: 'Barza albă', sunet: `${SUNET_MUZEU}animale/barza-alba.mp3` },
  { id: 'triceratops', img: `${MUZEU}dinozauri/triceratops.webp`, mic: `${MUZEU}dinozauri/mic/triceratops.webp`, sunet: '/audio/sunete/dinozauri/triceratops.mp3' },
  { id: 'stegosaurus', img: `${MUZEU}dinozauri/stegosaurus.webp`, mic: `${MUZEU}dinozauri/mic/stegosaurus.webp`, sunet: '/audio/sunete/dinozauri/stegosaurus.mp3' },
  { id: 'avionul', img: `${MUZEU}inventii/avionul.webp`, sunet: `${SUNET_MUZEU}inventii/avionul.mp3` },
  { id: 'bicicleta', img: `${MUZEU}inventii/bicicleta.webp`, nume: 'bicicleta', sunet: `${SUNET_MUZEU}inventii/bicicleta.mp3` },
];
/** Scenele desenate în cod (cerul, iarba, apa) pentru pozele din emoji. */
export const SCENE = {
  ferma: { cer: ['#bfe6ff', '#eaf7ff'], jos: '#8fd16a', decor: ['☀️', '🌳', '🌼'] },
  lac: { cer: ['#c7ecff', '#f2fbff'], jos: '#5fb3e8', decor: ['☀️', '🌾', '☁️'] },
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
// La 3–4 ani variantele sunt din grupe diferite (animal, fruct, lucru): umbra se recunoaște ușor; la 5–6 ani, din aceeași
// grupă (doar forma le deosebește), iar la 6 ani umbra e uneori întoarsă.
const ANIMALE_UMBRA = ANIMALE.filter((a) => !a.img && a.emoji);
export const GRUPE_UMBRA = [
  ANIMALE_UMBRA.map((a) => ({ nume: a.nume, emoji: a.emoji })),
  [...FRUCTE, ...LEGUME].map((x) => ({ nume: x.nume, emoji: x.emoji })),
  LUCRURI.map((x) => ({ nume: x.nume, emoji: x.emoji })),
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
/** Animalele cu sunet adevărat (poza din Muzeu sau emoji). */
export const PERECHI_ANIMALE = ANIMALE.filter((a) => a.sunet).map((a) => ({ id: a.id, nume: a.nume, emoji: a.emoji, img: a.img, sunet: a.sunet }));
/** Câte cărți: 4 la 3 ani (cu fața în sus), 6 la 4 ani, 8 la 5 ani, 12 la 6 ani. */
export function cartiPerechi(varsta) {
  const v = varstaOk(varsta);
  const n = { 3: 4, 4: 6, 5: 8, 6: 12 }[v];
  return { n, perechi: n / 2, cuFata: v === 3, coloane: n <= 4 ? 2 : n <= 6 ? 3 : 4 };
}
/** Cărțile amestecate. cuSunet: a doua carte din fiecare pereche are doar 🔊 (vaca și „muu”). */
export function impartePerechi(varsta, cuSunet = false, rnd = Math.random) {
  const { perechi } = cartiPerechi(varsta);
  const animale = PERECHI_ANIMALE.map((a) => [rnd(), a]).sort((a, b) => a[0] - b[0]).map((x) => x[1]).slice(0, perechi);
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
    ...PUZZLE_POZE.map((p) => p.nume), ...GRUPE_UMBRA.flat().map((x) => x.nume), ...PERECHI_ANIMALE.map((a) => a.nume),
    ...INSTRUMENTE.map((x) => x.nume), ...MISCARI.flatMap((m) => [m.nume, m.cuvant]), ...MISIUNI.flatMap((m) => m.spune),
  ].filter(Boolean);
}
