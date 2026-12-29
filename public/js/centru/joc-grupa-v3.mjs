// 🎲 Jocul grupei v3: jocurile noi (docs/analiza-piata/continut-jocuri-2027.md, G2), fără ecran, ca să le verifice testele
// (test/joc-grupa-v3.test.js). Conținutul vine din imaginile săptămânii (memoria, sortările, modelele) sau e generat:
// 🔍 Ce lipsește?, 🍎 Câte puneți?, ⚖️ Unde sunt mai multe?, 🌀 Labirintul, 🔊 Al cui e sunetul?, 🤔 Ce facem când…?
// Plus datele pentru 🐸 Mișcă-te ca… și 🗿 Statuile din „Azi la grupă” (luate din jocurile de acasă, pentru toată grupa).
// Reguli: educatoarea citește, copiii ating imagini; fără cronometru, fără voce generată (doar sunete reale existente),
// stelele merg la grupă sau la echipă, niciodată la un copil.

export const ETICHETE_V3 = {
  lipseste: '🔍 Ce lipsește?',
  cate: '🍎 Câte puneți?',
  multe: '⚖️ Unde sunt mai multe?',
  labirint: '🌀 Labirintul',
  sunet: '🔊 Al cui e sunetul?',
  cefacem: '🤔 Ce facem când…?',
};
export const FELURI_V3 = Object.keys(ETICHETE_V3);

const ia = (rnd, a) => a[Math.floor(rnd() * a.length)];
const intre = (rnd, a, b) => a + Math.floor(rnd() * (b - a + 1));
const amesteca = (a, rnd = Math.random) => {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i -= 1) { const j = Math.floor(rnd() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
  return x;
};
const desparte = (s) => { const k = s.indexOf(' '); return { emoji: s.slice(0, k), nume: s.slice(k + 1) }; };
const hash = (s) => [...String(s)].reduce((n, c) => (n * 31 + c.codePointAt(0)) >>> 0, 7);

/** Imaginile de rezervă, dacă săptămâna are prea puține (sau lipsesc datele ei). */
const REZERVA = ['🍎 mărul', '🍌 banana', '⚽ mingea', '🧸 ursulețul', '🚗 mașinuța', '🌸 floarea', '⭐ steaua', '🎈 balonul', '🐟 peștele', '🍐 para', '🥕 morcovul', '🐞 buburuza', '🌞 soarele', '🍓 căpșuna'].map(desparte);

/**
 * Imaginile săptămânii, fiecare o dată: memoria, obiectele din sortări (fără numele coșurilor) și piesele modelelor.
 * `noi` = { zile: [{ sorteaza, model: { piese } }], memorie } (ca în jocuri-grupa-toate.mjs) sau doar o zi.
 */
export function fondSaptamana(noi) {
  const lista = [];
  const zile = noi?.zile || (noi ? [noi] : []);
  for (const s of noi?.memorie || []) lista.push(s);
  for (const z of zile) {
    for (const c of z?.sorteaza?.cosuri || []) lista.push(...c.slice(1));
    lista.push(...(z?.model?.piese || []));
  }
  const vazute = new Set();
  return lista.map(desparte).filter((x) => x.emoji && !vazute.has(x.emoji) && vazute.add(x.emoji));
}
const cuRezerva = (fond, n) => {
  const vazute = new Set(fond.map((x) => x.emoji));
  return fond.length >= n ? fond : [...fond, ...REZERVA.filter((x) => !vazute.has(x.emoji))];
};

// ─────────────────────────────── 🔍 Ce lipsește?
export const LIPSESTE = { mica: { poze: 5, variante: 3 }, mijlocie: { poze: 6, variante: 3 }, mare: { poze: 7, variante: 4 } };
/** 5–7 imagini; după „Închideți ochii”, una dispare. Variantele: cea care lipsește și altele care nu erau pe ecran. */
export function genLipseste(fond, nivel, rnd = Math.random) {
  const s = LIPSESTE[nivel] || LIPSESTE.mijlocie;
  const pool = amesteca(cuRezerva(fond, s.poze + s.variante), rnd);
  const poze = pool.slice(0, s.poze);
  const lipsa = Math.floor(rnd() * poze.length);
  const variante = amesteca([poze[lipsa], ...pool.slice(s.poze, s.poze + s.variante - 1)], rnd);
  return {
    fel: 'lipseste', eticheta: ETICHETE_V3.lipseste, intrebare: 'Priviți bine imaginile. Țineți-le minte!',
    poze, lipsa, variante, corect: variante.indexOf(poze[lipsa]),
  };
}

// ─────────────────────────────── 🍎 Câte puneți?
/** Câte obiecte se cer (de la, până la) și câte stau în plus pe masă. Grupa mare numără până la 10. */
export const CATE = { mica: { min: 1, max: 4, extra: 2 }, mijlocie: { min: 2, max: 5, extra: 3 }, mare: { min: 3, max: 10, extra: 3 } };
export function genCate(fond, nivel, rnd = Math.random) {
  const s = CATE[nivel] || CATE.mijlocie;
  const n = intre(rnd, s.min, s.max);
  return {
    fel: 'cate', eticheta: ETICHETE_V3.cate, intrebare: 'Câte buline vedeți, atâtea puneți în coș!',
    obiect: ia(rnd, cuRezerva(fond, 1)), n, total: n + s.extra, cifra: nivel === 'mare',
  };
}

// ─────────────────────────────── ⚖️ Unde sunt mai multe? (și „mai puține”)
export const MULTE = { mica: { min: 1, max: 5, dif: 2, putine: false }, mijlocie: { min: 1, max: 7, dif: 1, putine: true }, mare: { min: 2, max: 10, dif: 1, putine: true } };
export function genMulte(fond, nivel, rnd = Math.random) {
  const s = MULTE[nivel] || MULTE.mijlocie;
  let a; let b;
  do { a = intre(rnd, s.min, s.max); b = intre(rnd, s.min, s.max); } while (Math.abs(a - b) < s.dif);
  const putine = s.putine && rnd() < 0.5;
  const pool = amesteca(cuRezerva(fond, 2), rnd);
  // la grupa mare, două imagini diferite: se compară numărul, nu imaginea
  const [o1, o2] = nivel === 'mare' ? [pool[0], pool[1]] : [pool[0], pool[0]];
  const grupuri = [{ obiect: o1, n: a }, { obiect: o2, n: b }];
  const corect = putine ? (a < b ? 0 : 1) : (a > b ? 0 : 1);
  return {
    fel: 'multe', eticheta: putine ? '⚖️ Unde sunt mai puține?' : ETICHETE_V3.multe,
    intrebare: putine ? 'Unde sunt mai puține?' : 'Unde sunt mai multe?', putine, grupuri, corect,
  };
}

// ─────────────────────────────── 🌀 Labirintul
/** Mărimea labirintului (coloane × rânduri), după grupă. */
export const LABIRINT = { mica: { col: 4, rand: 3 }, mijlocie: { col: 5, rand: 4 }, mare: { col: 7, rand: 5 } };
export const N = 1; export const E = 2; export const S = 4; export const V = 8;
const PASI = [[N, -1, 0, S], [E, 0, 1, V], [S, 1, 0, N], [V, 0, -1, E]]; // [latura, Δrând, Δcoloană, latura opusă]

/** Un labirint „perfect” (un singur drum între oricare două căsuțe): mereu se poate ajunge acasă. */
export function faLabirint(col, rand, rnd = Math.random) {
  const usi = Array.from({ length: rand }, () => Array(col).fill(0)); // biți: ce laturi sunt deschise
  const vazut = Array.from({ length: rand }, () => Array(col).fill(false));
  const stiva = [[0, 0]];
  vazut[0][0] = true;
  while (stiva.length) {
    const [r, c] = stiva.at(-1);
    const libere = PASI.filter(([, dr, dc]) => vazut[r + dr]?.[c + dc] === false);
    if (!libere.length) { stiva.pop(); continue; }
    const [lat, dr, dc, opus] = ia(rnd, libere);
    usi[r][c] |= lat; usi[r + dr][c + dc] |= opus; vazut[r + dr][c + dc] = true;
    stiva.push([r + dr, c + dc]);
  }
  return usi;
}
/** Se poate trece dintr-o căsuță în vecina ei? */
export function trece(usi, [r1, c1], [r2, c2]) {
  const p = PASI.find(([, dr, dc]) => r2 - r1 === dr && c2 - c1 === dc);
  return !!p && !!(usi[r1]?.[c1] & p[0]);
}
/** Drumul cel mai scurt (căsuțele, de la start la casă), sau null. */
export function rezolva(usi, start, casa) {
  const cheie = ([r, c]) => `${r},${c}`;
  const de = new Map([[cheie(start), null]]);
  const coada = [start];
  while (coada.length) {
    const x = coada.shift();
    if (cheie(x) === cheie(casa)) {
      const drum = [];
      for (let y = x; y; y = de.get(cheie(y))) drum.unshift(y);
      return drum;
    }
    for (const [lat, dr, dc] of PASI) {
      const y = [x[0] + dr, x[1] + dc];
      if (usi[x[0]][x[1]] & lat && !de.has(cheie(y))) { de.set(cheie(y), x); coada.push(y); }
    }
  }
  return null;
}
/** Animalul și locul la care vrea să ajungă (textul îl citește educatoarea). `sapt`: săptămânile în care se potrivește. */
export const DRUMURI = [
  { animal: '🐶', casa: '🏠', text: 'Cățelul vrea să ajungă la căsuța lui. Găsiți drumul!', sapt: ['casa', 'familia'] },
  { animal: '🐿️', casa: '🌳', text: 'Veverița vrea să ajungă în copacul ei. Găsiți drumul!', sapt: ['padurea', 'toamna'] },
  { animal: '🐝', casa: '🌻', text: 'Albinuța vrea să ajungă la floare. Găsiți drumul!', sapt: ['gazele', 'plantele', 'primavara'] },
  { animal: '🐭', casa: '🧀', text: 'Șoricelul vrea să ajungă la brânză. Găsiți drumul!', sapt: ['hrana'] },
  { animal: '🐰', casa: '🥕', text: 'Iepurașul vrea să ajungă la morcov. Găsiți drumul!', sapt: ['ferma', 'plantele'] },
  { animal: '🐟', casa: '🌊', text: 'Peștișorul vrea să ajungă în lac. Găsiți drumul!', sapt: ['apa'] },
  { animal: '🐧', casa: '🧊', text: 'Pinguinul vrea să ajungă la gheață. Găsiți drumul!', sapt: ['iarna', 'animale-departe'] },
  { animal: '🐌', casa: '🍃', text: 'Melcul vrea să ajungă la frunză. Găsiți drumul!', sapt: ['natura', 'vremea'] },
  { animal: '🐞', casa: '🌸', text: 'Buburuza vrea să ajungă la floare. Găsiți drumul!', sapt: ['gazele', 'culorile'] },
  { animal: '🐄', casa: '🌾', text: 'Văcuța vrea să ajungă la fân. Găsiți drumul!', sapt: ['ferma'] },
  { animal: '🧒', casa: '🏫', text: 'Copilul vrea să ajungă la grădiniță. Găsiți drumul!', sapt: ['la-gradinita', 'scoala', 'strada'] },
  { animal: '🚗', casa: '🅿️', text: 'Mașinuța vrea să ajungă la parcare. Găsiți drumul!', sapt: ['transport', 'strada'] },
  { animal: '🚀', casa: '🌙', text: 'Racheta vrea să ajungă pe Lună. Găsiți drumul!', sapt: ['cerul', 'exploratori'] },
  { animal: '🐻', casa: '🍯', text: 'Ursulețul vrea să ajungă la miere. Găsiți drumul!', sapt: ['padurea', 'iarna'] },
];
export function genLabirint(nivel, rnd = Math.random, saptamana = '') {
  const { col, rand } = LABIRINT[nivel] || LABIRINT.mijlocie;
  const start = [0, 0];
  const casa = [rand - 1, col - 1];
  const minim = col + rand - 1 + (nivel === 'mica' ? 0 : 2); // la mijlocie și mare, drumul are cel puțin o cotitură în plus
  let usi; let drum;
  for (let k = 0; k < 40; k += 1) {
    usi = faLabirint(col, rand, rnd);
    drum = rezolva(usi, start, casa);
    if (drum.length >= minim) break;
  }
  const potrivite = DRUMURI.filter((d) => d.sapt.includes(saptamana));
  const d = ia(rnd, potrivite.length ? potrivite : DRUMURI);
  return { fel: 'labirint', eticheta: ETICHETE_V3.labirint, intrebare: d.text, animal: d.animal, casa: d.casa, col, rand, usi, start, tinta: casa, drum };
}

// ─────────────────────────────── 🔊 Al cui e sunetul?
// Doar sunete care există în public/audio/sunete (le verifică testul), cu imaginea potrivită.
export const SUNETE = [
  { id: 'pisica', src: '/audio/sunete/animale/pisica.mp3', emoji: '🐱', nume: 'pisica', grup: 'animal', sapt: ['casa', 'ferma', 'familia'] },
  { id: 'caine', src: '/audio/sunete/animale/caine.mp3', emoji: '🐶', nume: 'câinele', grup: 'animal', sapt: ['casa', 'ferma'] },
  { id: 'vaca', src: '/audio/sunete/animale/vaca.mp3', emoji: '🐮', nume: 'vaca', grup: 'animal', sapt: ['ferma', 'hrana'] },
  { id: 'rata', src: '/audio/sunete/animale/rata.mp3', emoji: '🦆', nume: 'rața', grup: 'animal', sapt: ['ferma', 'apa'] },
  { id: 'cuc', src: '/audio/sunete/animale/cuc.mp3', emoji: '🐦', nume: 'cucul', grup: 'animal', sapt: ['padurea', 'primavara'] },
  { id: 'ursul', src: '/audio/sunete/muzeu/animale/ursul-brun.mp3', emoji: '🐻', nume: 'ursul', grup: 'animal', sapt: ['padurea', 'iarna'] },
  { id: 'lupul', src: '/audio/sunete/muzeu/animale/lupul.mp3', emoji: '🐺', nume: 'lupul', grup: 'animal', sapt: ['padurea', 'povestile'] },
  { id: 'elefantul', src: '/audio/sunete/muzeu/animale/elefantul-african.mp3', emoji: '🐘', nume: 'elefantul', grup: 'animal', sapt: ['animale-departe'] },
  { id: 'pinguinul', src: '/audio/sunete/muzeu/animale/pinguinul-imperial.mp3', emoji: '🐧', nume: 'pinguinul', grup: 'animal', sapt: ['animale-departe', 'iarna'] },
  { id: 'balena', src: '/audio/sunete/muzeu/animale/balena-albastra.mp3', emoji: '🐋', nume: 'balena', grup: 'animal', sapt: ['apa', 'animale-departe'] },
  { id: 'albina', src: '/audio/sunete/muzeu/animale/albina-melifera.mp3', emoji: '🐝', nume: 'albina', grup: 'animal', sapt: ['gazele', 'plantele', 'primavara'] },
  { id: 'pian', src: '/audio/sunete/instrumente/pian.mp3', emoji: '🎹', nume: 'pianul', grup: 'muzica', sapt: ['muzica', 'petrecerea'] },
  { id: 'toba', src: '/audio/sunete/instrumente/toba.mp3', emoji: '🥁', nume: 'toba', grup: 'muzica', sapt: ['muzica', 'petrecerea', 'sportul'] },
  { id: 'vioara', src: '/audio/sunete/instrumente/vioara.mp3', emoji: '🎻', nume: 'vioara', grup: 'muzica', sapt: ['muzica', 'teatrul'] },
  { id: 'clopotel', src: '/audio/sunete/jucarii/clopotel.mp3', emoji: '🔔', nume: 'clopoțelul', grup: 'muzica', sapt: ['la-gradinita', 'scoala', 'timpul'] },
  { id: 'ceas', src: '/audio/sunete/animale/ceas.mp3', emoji: '⏰', nume: 'ceasul', grup: 'lucru', sapt: ['timpul', 'casa'] },
  { id: 'telefonul', src: '/audio/sunete/muzeu/inventii/telefonul.mp3', emoji: '☎️', nume: 'telefonul', grup: 'lucru', sapt: ['oameni-munca', 'meserii'] },
  { id: 'bicicleta', src: '/audio/sunete/muzeu/inventii/bicicleta.mp3', emoji: '🚲', nume: 'bicicleta', grup: 'lucru', sapt: ['transport', 'strada', 'sportul'] },
  { id: 'avionul', src: '/audio/sunete/muzeu/inventii/avionul.mp3', emoji: '✈️', nume: 'avionul', grup: 'lucru', sapt: ['transport', 'cerul', 'exploratori'] },
  { id: 'ploaia', src: '/audio/sunete/natura/ploaie.mp3', emoji: '🌧️', nume: 'ploaia', grup: 'vreme', sapt: ['toamna', 'apa', 'vremea'] },
  { id: 'tunetul', src: '/audio/sunete/natura/tunet.mp3', emoji: '🌩️', nume: 'tunetul', grup: 'vreme', sapt: ['vremea', 'cerul'] },
  { id: 'vantul', src: '/audio/sunete/natura/vant.mp3', emoji: '🌬️', nume: 'vântul', grup: 'vreme', sapt: ['toamna', 'vremea', 'iarna'] },
];
/**
 * Un sunet (de preferat unul al săptămânii, dacă nu s-a mai auzit în runda asta) și 3 imagini.
 * La grupa mică, celelalte două sunt din alte grupe (un animal, un instrument, vremea); la mare, din aceeași, dacă se poate.
 */
export function genSunet(nivel, rnd = Math.random, saptamana = '', folosite = new Set()) {
  const libere = SUNETE.filter((x) => !folosite.has(x.id));
  const sursa = libere.length ? libere : SUNETE;
  const aleSaptamanii = sursa.filter((x) => x.sapt.includes(saptamana));
  const tinta = ia(rnd, aleSaptamanii.length ? aleSaptamanii : sursa);
  const alte = SUNETE.filter((x) => x.id !== tinta.id);
  const aceeasi = alte.filter((x) => x.grup === tinta.grup);
  const dif = alte.filter((x) => x.grup !== tinta.grup);
  const din = nivel === 'mare' && aceeasi.length >= 2 ? aceeasi : nivel === 'mica' ? dif : alte;
  const variante = amesteca([tinta, ...amesteca(din, rnd).slice(0, 2)], rnd);
  return { fel: 'sunet', eticheta: ETICHETE_V3.sunet, intrebare: 'Ascultați! Ce se aude?', sunet: tinta, variante, corect: variante.indexOf(tinta) };
}

// ─────────────────────────────── 🤔 Ce facem când…?
// Grupa votează cu mâna; educatoarea atinge varianta aleasă. Nu e „greșit”: fiecare variantă deschide o discuție scurtă,
// iar nota arată, cu blândețe, ce e cel mai blând. `bland`: varianta e una dintre cele blânde.
export const SITUATII = [
  { id: 'cazut', emoji: '🧒💧', text: 'Un prieten a căzut în curte și plânge.', nota: 'Cel mai blând: mergem la el, îl întrebăm cum se simte și chemăm un adult dacă s-a lovit.', variante: [
    { emoji: '🤗', nume: 'Mergem la el și îl întrebăm: „Te doare?”', bland: true, discutie: 'Ce frumos! Când cineva ne întreabă cum ne simțim, parcă doare mai puțin. Ce i-am mai putea spune?' },
    { emoji: '👩‍🏫', nume: 'Chemăm educatoarea.', bland: true, discutie: 'Da, un adult știe ce e de făcut dacă s-a lovit. Până vine, cum îl putem liniști?' },
    { emoji: '🏃', nume: 'Ne jucăm mai departe.', bland: false, discutie: 'Hmm, oare cum se simte el, singur și trist? Ce ne-ar plăcea nouă să facă ceilalți dacă am cădea?' }] },
  { id: 'leagan', emoji: '👧🧒', text: 'Este un singur leagăn, iar doi copii vor să se dea.', nota: 'Cel mai blând: ne dăm pe rând sau așteptăm cu răbdare.', variante: [
    { emoji: '🔄', nume: 'Ne dăm pe rând.', bland: true, discutie: 'Așa se dă fiecare! Cum hotărâm cine începe? De exemplu, cu o numărătoare.' },
    { emoji: '⏳', nume: 'Așteptăm și numărăm până la 10.', bland: true, discutie: 'Ce răbdare! Număratul ne ajută să așteptăm. Hai să numărăm împreună până la 10!' },
    { emoji: '😠', nume: 'Spunem: „E al meu!” și nu ne dăm jos.', bland: false, discutie: 'Oare cum se simte celălalt copil? Ce s-ar întâmpla dacă toți am face așa?' }] },
  { id: 'singur', emoji: '🧒💭', text: 'Un copil stă singur la masă și pare trist.', nota: 'Cel mai blând: îl vedem și îl chemăm lângă noi.', variante: [
    { emoji: '👋', nume: 'Îl chemăm să se joace cu noi.', bland: true, discutie: 'Bravo! Uneori o invitație e tot ce trebuie ca să zâmbească. La ce joc l-am chema?' },
    { emoji: '🎨', nume: 'Îl întrebăm: „Vrei să desenăm împreună?”', bland: true, discutie: 'Ce idee bună! Împreună, și desenul iese mai vesel.' },
    { emoji: '🙈', nume: 'Nu ne uităm la el.', bland: false, discutie: 'Dacă am fi noi triști și singuri, ce ne-am dori? Poate un prieten care să ne vadă.' }] },
  { id: 'varsat', emoji: '🥛💦', text: 'Am vărsat, fără să vrem, apa pe desenul unui coleg.', nota: 'Cel mai blând: spunem ce s-a întâmplat, cerem iertare și ajutăm.', variante: [
    { emoji: '🙏', nume: 'Spunem „Iartă-mă!” și ștergem.', bland: true, discutie: 'Bravo! Toți greșim uneori. Un „Iartă-mă” și o mână de ajutor repară multe.' },
    { emoji: '🤫', nume: 'Nu spunem nimic.', bland: false, discutie: 'Colegul găsește desenul ud și nu știe ce s-a întâmplat. Cum s-ar simți?' },
    { emoji: '👉', nume: 'Spunem că a fost altcineva.', bland: false, discutie: 'Hmm, atunci s-ar supăra și celălalt copil. Adevărul spus cu blândețe e mai bun.' }] },
  { id: 'jucaria', emoji: '🧸', text: 'Un prieten se joacă cu o jucărie pe care o vrem și noi.', nota: 'Cel mai blând: cerem frumos și așteptăm rândul nostru.', variante: [
    { emoji: '🙂', nume: 'Îl rugăm: „Îmi dai și mie, te rog?”', bland: true, discutie: 'Ce frumos am cerut! Și dacă spune „Încă puțin”, ce facem?' },
    { emoji: '⏳', nume: 'Așteptăm să termine.', bland: true, discutie: 'Ce răbdare! Până termină, cu ce altceva ne putem juca?' },
    { emoji: '✋', nume: 'I-o luăm din mână.', bland: false, discutie: 'Cum s-ar simți el dacă i-am lua jucăria? Ce cuvinte frumoase putem folosi în loc?' }] },
  { id: 'nou', emoji: '🎒', text: 'A venit un copil nou în grupă și nu cunoaște pe nimeni.', nota: 'Cel mai blând: ne prezentăm și îi arătăm grupa.', variante: [
    { emoji: '👋', nume: 'Îi spunem cum ne cheamă.', bland: true, discutie: 'Bravo! Acum are deja un prieten. Ce l-am mai putea întreba?' },
    { emoji: '🧩', nume: 'Îi arătăm unde sunt jucăriile.', bland: true, discutie: 'Ce bine! Așa se simte ca acasă. Ce colț al grupei îi arătăm întâi?' },
    { emoji: '👀', nume: 'Ne uităm la el doar de departe.', bland: false, discutie: 'E greu să fii nou! Ce ne-ar ajuta pe noi în prima zi?' }] },
  { id: 'suparare', emoji: '😠', text: 'Ne-am supărat foarte tare pe un prieten.', nota: 'Cel mai blând: ne liniștim întâi, apoi spunem cu vorbe ce ne-a supărat.', variante: [
    { emoji: '🌬️', nume: 'Respirăm adânc de trei ori.', bland: true, discutie: 'Hai să încercăm acum: tragem aer în piept… și îl dăm afară încet. De trei ori. Cum ne simțim?' },
    { emoji: '💬', nume: 'Spunem cu vorbe ce ne-a supărat.', bland: true, discutie: 'Bravo! Când spunem ce simțim, prietenul ne poate înțelege. Ce cuvinte am folosi?' },
    { emoji: '📣', nume: 'Țipăm la el.', bland: false, discutie: 'Când țipăm, celălalt se sperie și nu ne mai aude. Ce putem face în loc?' }] },
  { id: 'turnul', emoji: '🧱', text: 'Un prieten a construit un turn înalt din cuburi.', nota: 'Cel mai blând: ne bucurăm de turnul lui și îl întrebăm dacă ne jucăm împreună.', variante: [
    { emoji: '👏', nume: 'Îi spunem: „Ce frumos!”', bland: true, discutie: 'Ce bine i-a prins! Ce ne place cel mai mult la turnul lui?' },
    { emoji: '🤝', nume: 'Îl întrebăm dacă putem construi împreună.', bland: true, discutie: 'Împreună putem face un turn și mai înalt! Cine aduce cuburile?' },
    { emoji: '💥', nume: 'Dărâmăm turnul.', bland: false, discutie: 'Oare cum s-ar simți el, după ce a lucrat atât? Cum ne-am simți noi?' }] },
  { id: 'strangem', emoji: '🧺', text: 'Educatoarea spune că e timpul să strângem jucăriile.', nota: 'Cel mai bine: strângem împreună, fiecare câte puțin.', variante: [
    { emoji: '🙋', nume: 'Ajutăm la strâns.', bland: true, discutie: 'Bravo! Când ajută toți, gata repede. Ce strângem noi?' },
    { emoji: '🎵', nume: 'Strângem cântând, toți odată.', bland: true, discutie: 'Ce idee bună! Cu un cântec, strânsul merge repede și vesel.' },
    { emoji: '🙈', nume: 'Ne ascundem după dulap.', bland: false, discutie: 'Hmm, atunci strâng alții în locul nostru. E corect? Cum ar fi să ajutăm toți?' }] },
  { id: 'gustarea', emoji: '🍎', text: 'Un coleg și-a uitat gustarea acasă.', nota: 'Cel mai blând: îi spunem educatoarei și ne gândim împreună cum îl ajutăm.', variante: [
    { emoji: '👩‍🏫', nume: 'Îi spunem educatoarei.', bland: true, discutie: 'Bravo! Educatoarea găsește o soluție. Cum credeți că se simte colegul acum?' },
    { emoji: '🤲', nume: 'Îi oferim din gustarea noastră, dacă educatoarea spune că se poate.', bland: true, discutie: 'Ce frumos e să împărțim! Întrebăm întâi educatoarea, pentru că unii copii nu au voie să mănânce orice.' },
    { emoji: '😋', nume: 'Mâncăm repede, să nu ne ceară.', bland: false, discutie: 'Hmm, cum s-ar simți el, flămând, lângă noi? Ce am putea face în loc?' }] },
  { id: 'cuvantul', emoji: '🗯️', text: 'Cineva ne-a spus un cuvânt urât.', nota: 'Cel mai bine: spunem calm ce nu ne place și cerem ajutor unui adult.', variante: [
    { emoji: '✋', nume: 'Spunem: „Nu-mi place. Te rog, oprește-te!”', bland: true, discutie: 'Bravo! Am spus clar și calm ce nu ne place. Hai să spunem toți odată: „Te rog, oprește-te!”' },
    { emoji: '👩‍🏫', nume: 'Cerem ajutorul unui adult.', bland: true, discutie: 'Da, un adult ne ajută să ne împăcăm. Pe cine putem chema?' },
    { emoji: '🙊', nume: 'Îi spunem și noi un cuvânt urât.', bland: false, discutie: 'Atunci ne supărăm amândoi și mai tare. Ce cuvinte putem spune ca să se oprească?' }] },
  { id: 'jocul', emoji: '🎲', text: 'Un prieten a pierdut la un joc și e trist.', nota: 'Cel mai blând: îl încurajăm și ne jucăm din nou împreună.', variante: [
    { emoji: '🤗', nume: 'Îi spunem: „Data viitoare iese mai bine!”', bland: true, discutie: 'Ce frumos! Cuvintele bune ne fac curaj. Ce i-am mai putea spune?' },
    { emoji: '🔁', nume: 'Îl chemăm la încă un joc, împreună.', bland: true, discutie: 'Bravo! Jocul e mai frumos când ne bucurăm toți, oricine ar câștiga.' },
    { emoji: '😜', nume: 'Ne lăudăm că noi am câștigat.', bland: false, discutie: 'Cum s-ar simți el? Ce ne-ar plăcea să audim noi, dacă am pierde?' }] },
  { id: 'cadoul', emoji: '🎁', text: 'Primim un cadou care nu ne place prea mult.', nota: 'Cel mai blând: mulțumim, pentru că cineva s-a gândit la noi.', variante: [
    { emoji: '🙂', nume: 'Spunem: „Mulțumesc!”', bland: true, discutie: 'Bravo! Cel care ni l-a dat s-a gândit la noi. „Mulțumesc” îl bucură.' },
    { emoji: '🤗', nume: 'Îl îmbrățișăm pe cel care ni l-a dat.', bland: true, discutie: 'Ce frumos! O îmbrățișare spune „Mă bucur că te-ai gândit la mine”.' },
    { emoji: '😒', nume: 'Spunem: „Nu-mi place!”', bland: false, discutie: 'Hmm, cum s-ar simți cel care a ales cadoul pentru noi? Ce altceva am putea spune?' }] },
  { id: 'randul', emoji: '🚰', text: 'Stăm la rând la chiuvetă, să ne spălăm pe mâini.', nota: 'Cel mai bine: așteptăm rândul, ca să ajungă fiecare.', variante: [
    { emoji: '🧍', nume: 'Așteptăm liniștiți la rând.', bland: true, discutie: 'Bravo! Așa ajunge fiecare. Ce putem face cât așteptăm? Poate un cântec în gând.' },
    { emoji: '😊', nume: 'Îl lăsăm înainte pe un prieten care se grăbește.', bland: true, discutie: 'Ce frumos! Uneori și noi avem nevoie să ne lase cineva înainte.' },
    { emoji: '🏃', nume: 'Trecem în fața tuturor.', bland: false, discutie: 'Hmm, cum se simt cei care așteptau? E corect? Ce facem data viitoare?' }] },
  { id: 'fermoarul', emoji: '🧥', text: 'Un copil nu reușește să-și închidă fermoarul de la geacă.', nota: 'Cel mai blând: îl întrebăm dacă vrea ajutor.', variante: [
    { emoji: '🙋', nume: 'Îl întrebăm: „Te ajut?”', bland: true, discutie: 'Bravo! Întrebăm întâi, poate vrea să mai încerce singur. Cum îi arătăm?' },
    { emoji: '👩‍🏫', nume: 'Îi arătăm unde e educatoarea.', bland: true, discutie: 'Da, și un adult îl poate ajuta. Ce i-am spune educatoarei?' },
    { emoji: '😂', nume: 'Râdem de el.', bland: false, discutie: 'Oare cum se simte? Toți am învățat cândva să închidem fermoarul. Cum îl putem ajuta?' }] },
];
/** O situație după săptămână și zi (alta în fiecare zi), fără să se repete în aceeași rundă. */
export function genCeFacem(rnd = Math.random, saptamana = '', zi = 1, folosite = new Set()) {
  const start = (hash(saptamana) + zi * 3) % SITUATII.length;
  let k = start;
  for (let p = 0; p < SITUATII.length && folosite.has(SITUATII[k].id); p += 1) k = (k + 1) % SITUATII.length;
  const s = SITUATII[k];
  return { fel: 'cefacem', eticheta: ETICHETE_V3.cefacem, intrebare: s.text, id: s.id, scena: s.emoji, nota: s.nota, variante: amesteca(s.variante, rnd) };
}

// ─────────────────────────────── în runda zilei
/**
 * Ce jocuri noi intră în fiecare zi (luni–vineri), câte două, după grupă: în fiecare săptămână apar toate șase.
 * La mică: mai mult număratul și sunetele; la mare: și labirintul de două ori.
 */
export const PROGRAM_V3 = {
  mica: [['lipseste', 'sunet'], ['cate', 'cefacem'], ['multe', 'labirint'], ['sunet', 'cate'], ['lipseste', 'multe']],
  mijlocie: [['lipseste', 'cate'], ['sunet', 'cefacem'], ['multe', 'labirint'], ['cate', 'sunet'], ['lipseste', 'labirint']],
  mare: [['lipseste', 'cate'], ['sunet', 'cefacem'], ['labirint', 'multe'], ['cate', 'labirint'], ['lipseste', 'cefacem']],
};
export const jocuriV3Azi = (nivel, zi = 1) => (PROGRAM_V3[nivel] || PROGRAM_V3.mijlocie)[(Math.max(1, Number(zi) || 1) - 1) % 5];

/** Un joc nou al zilei. ctx = { fond, saptamana, zi, folosite (Set, ca să nu se repete sunetul sau situația) }. */
export function genereazaV3(fel, nivel, ctx = {}, rnd = Math.random) {
  const fond = ctx.fond || [];
  const folosite = ctx.folosite || new Set();
  let q = null;
  if (fel === 'lipseste') q = genLipseste(fond, nivel, rnd);
  else if (fel === 'cate') q = genCate(fond, nivel, rnd);
  else if (fel === 'multe') q = genMulte(fond, nivel, rnd);
  else if (fel === 'labirint') q = genLabirint(nivel, rnd, ctx.saptamana);
  else if (fel === 'sunet') { q = genSunet(nivel, rnd, ctx.saptamana, folosite); folosite.add(q.sunet.id); }
  else if (fel === 'cefacem') { q = genCeFacem(rnd, ctx.saptamana, ctx.zi, folosite); folosite.add(q.id); }
  return q && { ...q, v3: true };
}
/** O rundă dintr-un singur fel (aleasă de educatoare la început): 4 bucăți, 3 la labirint și la „Ce facem când…?”. */
export function rundaV3(fel, nivel, ctx = {}, rnd = Math.random) {
  const n = fel === 'labirint' || fel === 'cefacem' ? 3 : 4;
  const c = { ...ctx, folosite: new Set() };
  return Array.from({ length: n }, (_, k) => genereazaV3(fel, nivel, { ...c, zi: (ctx.zi || 1) + k }, rnd));
}

// ─────────────────────────────── 🐸 Mișcă-te ca… și 🗿 Statuile (pentru toată grupa, în „Azi la grupă”)
// Aceleași animale ca acasă (public/js/mici/joaca-date.mjs), cu rândul pentru educatoare; sunetul doar unde există.
// nivel: de la ce grupă (mica, mijlocie, mare) apare animalul.
export const MISCARI_GRUPA = [
  { id: 'ursul', emoji: '🐻', nume: 'ursul', anim: 'greu', ritm: 60, sunet: '/audio/sunete/muzeu/animale/ursul-brun.mp3', text: 'Mergem greu, legănat, ca ursul.', nivel: 'mica' },
  { id: 'broasca', emoji: '🐸', nume: 'broasca', anim: 'sare', ritm: 96, text: 'Ne ghemuim și sărim ca broasca: oac, oac!', nivel: 'mica' },
  { id: 'pasarea', emoji: '🐦', nume: 'pasărea', anim: 'zboara', ritm: 112, text: 'Desfacem brațele și zburăm prin sală.', nivel: 'mica' },
  { id: 'iepurele', emoji: '🐰', nume: 'iepurele', anim: 'topaie', ritm: 132, text: 'Țopăim mărunt, cu picioarele lipite.', nivel: 'mica' },
  { id: 'elefantul', emoji: '🐘', nume: 'elefantul', anim: 'greu', ritm: 52, sunet: '/audio/sunete/muzeu/animale/elefantul-african.mp3', text: 'Pași mari și grei; un braț e trompa.', nivel: 'mica' },
  { id: 'pisica', emoji: '🐱', nume: 'pisica', anim: 'furis', ritm: 70, sunet: '/audio/sunete/animale/pisica.mp3', text: 'Mergem în patru labe, fără zgomot.', nivel: 'mica' },
  { id: 'rata', emoji: '🦆', nume: 'rața', anim: 'legana', ritm: 100, sunet: '/audio/sunete/animale/rata.mp3', text: 'Ne legănăm de pe un picior pe altul: mac, mac!', nivel: 'mica' },
  { id: 'sarpele', emoji: '🐍', nume: 'șarpele', anim: 'serpuieste', ritm: 66, text: 'Unduim brațele încet, ca un șarpe: sss…', nivel: 'mijlocie' },
  { id: 'calul', emoji: '🐴', nume: 'calul', anim: 'galop', ritm: 150, text: 'Galopăm pe loc, cu genunchii sus.', nivel: 'mijlocie' },
  { id: 'fluturele', emoji: '🦋', nume: 'fluturele', anim: 'flutura', ritm: 120, text: 'Fluturăm ușor din brațe, pe vârfuri.', nivel: 'mijlocie' },
  { id: 'pinguinul', emoji: '🐧', nume: 'pinguinul', anim: 'legana', ritm: 92, sunet: '/audio/sunete/muzeu/animale/pinguinul-imperial.mp3', text: 'Brațele lipite de corp, pași mici, legănați.', nivel: 'mijlocie' },
  { id: 'cangurul', emoji: '🦘', nume: 'cangurul', anim: 'sare', ritm: 104, text: 'Sărituri mari, cu picioarele lipite.', nivel: 'mare' },
  { id: 'crocodilul', emoji: '🐊', nume: 'crocodilul', anim: 'serpuieste', ritm: 60, text: 'Brațele fac o gură mare care se deschide și se închide.', nivel: 'mare' },
  { id: 'melcul', emoji: '🐌', nume: 'melcul', anim: 'furis', ritm: 44, text: 'Cel mai încet mers din lume. Și mai încet!', nivel: 'mare' },
];
const ORDINE_NIVEL = ['mica', 'mijlocie', 'mare'];
/** Animalele unei runde: 6, potrivite grupei, amestecate. */
export function rundaMiscariGrupa(nivel, rnd = Math.random, n = 6) {
  const v = Math.max(0, ORDINE_NIVEL.indexOf(nivel));
  return amesteca(MISCARI_GRUPA.filter((m) => ORDINE_NIVEL.indexOf(m.nivel) <= v), rnd).slice(0, n);
}
/** 🗿 Statuile: câte opriri, cât durează dansul (de la, până la) și cât stă „statuia”, în secunde. Nimeni nu iese din joc. */
export function setariStatuiGrupa(nivel) {
  return { opriri: 6, dans: nivel === 'mare' ? [4, 10] : [6, 11], statuie: nivel === 'mica' ? 3 : nivel === 'mijlocie' ? 4 : 5 };
}
