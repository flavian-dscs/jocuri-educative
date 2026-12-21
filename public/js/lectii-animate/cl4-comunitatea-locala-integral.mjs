// Istorie, clasa a IV-a (varianta Integrală): Comunitatea locală și națională — teritoriu, locuințe și viața de zi cu zi;
// toată lecția de la școală, spusă concis. Ce știm deja: familia, sursele istorice. Comunitatea (oameni, reguli, griji și
// locuri comune), comunitatea locală; teritoriul: sat, comună (primar, consiliul local), oraș, municipiu, județ (reședința
// de județ), țara (41 de județe și municipiul București, în jur de 19 milioane de locuitori). Așezările: de ce s-au așezat
// oamenii acolo (apă, pământ bun, pădure, drumuri), cum s-au născut orașele (târguri, cetăți, porturi), numele locurilor
// (Târgu Jiu, Târgu Mureș, Baia Mare, Câmpulung). Locuințele de altădată: casa țărănească (prispa, tinda, odaia, camera
// bună), materialele locului (lemn și șindrilă, stuf, chirpici, bordeiul), gospodăria; casele de la oraș. Viața de zi cu
// zi: ocupațiile, meșteșugarii, târgul; atunci și acum. Comunitatea națională: cetățenii, limba oficială, capitala,
// simbolurile (drapelul, stema, imnul), Ziua Națională, comunitățile etnice. Capcane; cercetăm localitatea (Muzeul
// Satului, 1936; Dumbrava Sibiului). Varianta De bază: cl4-comunitatea-locala. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-comunitatea-locala-integral', baza: 'cl4-comunitatea-locala', titlu: 'Comunitatea locală și națională: teritoriu, locuințe și viața de zi cu zi', icon: '🏘️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-comunitatea-locala'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Comunitatea și teritoriul', 'Așezările și numele lor', 'Locuințele de altădată', 'Viața de zi cu zi', 'Comunitatea națională', 'Capcane', 'Cercetăm localitatea', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 16, fill = '#1f2937', g = 700) => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="${g}" fill="${fill}" text-anchor="middle">${t}</text>`;

// o casă țărănească veche: acoperiș înalt, pereți albi, prispă cu stâlpi de lemn
const casa = (x = 180, y = 170) => ({ k: 'casa', img: svg('<polygon points="20,80 160,10 300,80" fill="#92400e"/><rect x="40" y="80" width="240" height="100" fill="#f8fafc"/><rect x="70" y="105" width="40" height="40" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3"/><rect x="210" y="105" width="40" height="40" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3"/><rect x="140" y="110" width="40" height="70" fill="#a16207"/><rect x="30" y="172" width="260" height="14" fill="#b45309"/>' + [40, 110, 210, 280].map((x) => `<rect x="${x - 4}" y="80" width="8" height="92" fill="#78350f"/>`).join(''), 320, 190), x, y, m: 320, h: 190 });

// tabelul: acum o sută de ani, la sat, și azi
const tabel = (randuri, lum = -1) => {
  const CW = [150, 225, 225], RH = 40;
  let s = '', y = 0;
  const rand = (cel, fill, g) => {
    let x = 0;
    cel.forEach((c, i) => { s += `<rect x="${x + 1}" y="${y + 1}" width="${CW[i] - 2}" height="${RH - 2}" fill="${fill}" stroke="#94a3b8" stroke-width="1.5"/>${txt(x + CW[i] / 2, y + 26, c, 16, '#1f2937', g)}`; x += CW[i]; });
    y += RH;
  };
  rand(['', 'acum o sută de ani, la sat', 'azi'], '#fde68a', 700);
  randuri.forEach((r, i) => rand(r, i === lum ? '#fcd34d' : '#ffffff', 400));
  return { k: 'tab', img: svg(s, 600, y + 2), x: 312, y: 30 + (y + 2) / 2, m: 600, h: y + 2 };
};
const IERI = [
  ['lumina', 'lampa cu gaz', 'becul electric'], ['apa', 'de la fântână', 'de la robinet'], ['căldura', 'soba cu lemne', 'calorifere, sobe'],
  ['drumul', 'cu căruța, pe jos', 'cu mașina, autobuzul'], ['cumpărăturile', 'la târg', 'la magazin, la piață'], ['munca', 'mai ales la câmp', 'multe meserii'],
];

// Pornim, Ce știm deja
const VECHE = [casa(), ob('v1', '❓', 'cine a locuit aici?', 480, 150, 80)];
const CERCURI = [ob('k1', '👨‍👩‍👧', 'familia', 112, 130, 80), ob('k2', '🏘️', 'comunitatea locală', 312, 130, 80), ob('k3', '🇷🇴', 'comunitatea națională', 512, 130, 80), et('k4', 'de la mic la mare', 312, 280, '#fde68a', 21)];

// Comunitatea și teritoriul
const DEF = [
  et('d1', 'COMUNITATE: oamenii care trăiesc în același loc', 312, 70, '#fde68a', 19),
  et('d2', 'au reguli, griji și locuri comune', 312, 160, '#bbf7d0', 19),
  et('d3', 'se cunosc și se ajută unii pe alții', 312, 250, '#bfdbfe', 19),
];
const LOCURI = [ob('l1', '🏫', 'școala', 90, 130, 64), ob('l2', '🏛️', 'primăria', 200, 130, 64), ob('l3', '🌳', 'parcul', 310, 130, 64), ob('l4', '🏥', 'dispensarul', 420, 130, 64), ob('l5', '🛒', 'piața', 535, 130, 64), et('l6', 'locurile comune ale comunității', 312, 280, '#fde68a', 20)];
const UNITATI = [
  et('u1', 'sat: așezare la țară', 312, 45, '#fef9e7', 18),
  et('u2', 'comună: unul sau mai multe sate, cu primărie', 312, 115, '#f5e6c4', 18),
  et('u3', 'oraș; municipiu: oraș mare și important', 312, 185, '#e7cfa4', 18),
  et('u4', 'județ: comunele și orașele unei zone', 312, 255, '#d6b48a', 18),
  et('u5', 'România: 41 de județe și municipiul București', 312, 325, '#fde68a', 18),
];
const CONDUC = [ob('c1', '🧑‍💼', 'primarul', 170, 130, 90), ob('c2', '🪑', 'consiliul local', 450, 130, 90), et('c3', 'conduc comuna, orașul sau municipiul', 312, 270, '#fde68a', 19), et('c4', 'reședința de județ: orașul principal al județului', 312, 320, '#fffbea', 17)];

// Așezările
const ALES = [
  ob('a1', '💧', 'apă', 125, 120, 80), ob('a2', '🌾', 'pământ bun', 250, 120, 80), ob('a3', '🌲', 'pădure', 374, 120, 80), ob('a4', '🛤️', 'drumuri', 499, 120, 80),
  et('a5', 'aici și-au întemeiat oamenii satele', 312, 290, '#fde68a', 20),
];
const ORASE = [ob('o1', '🛒', 'târguri', 125, 130, 84), ob('o2', '🏰', 'cetăți', 312, 130, 84), ob('o3', '⚓', 'porturi', 499, 130, 84), et('o4', 'în jurul lor au crescut orașele', 312, 280, '#fde68a', 20)];
const NUME = [
  et('n1', 'Târgu Jiu, Târgu Mureș ➜ târguri vechi', 312, 80, '#fde68a', 20),
  et('n2', 'Baia Mare ➜ baie însemna mină', 312, 170, '#bbf7d0', 20),
  et('n3', 'Câmpulung ➜ un câmp lung', 312, 260, '#bfdbfe', 20),
];

// Locuințele
const PARTI = [
  casa(170, 180),
  et('p1', 'prispa: sub streașină', 480, 70, '#fde68a', 16), et('p2', 'tinda: la intrare', 480, 140, '#fde68a', 16),
  et('p3', 'odaia, cu soba sau vatra', 480, 210, '#fde68a', 16), et('p4', 'camera bună: la sărbători', 480, 280, '#fde68a', 16),
];
const CASE = [
  ob('h1', '🏔️', 'la munte', 110, 80, 76), ob('h2', '🌊', 'în Delta Dunării', 312, 80, 76), ob('h3', '🌾', 'la câmpie', 514, 80, 76),
  et('h4', 'lemn, șindrilă', 110, 210, '#fde68a', 19), et('h5', 'acoperiș de stuf', 312, 210, '#fde68a', 19), et('h6', 'chirpici', 514, 210, '#fde68a', 19),
  et('h7', 'bordeiul: casă pe jumătate în pământ', 312, 320, '#bbf7d0', 19),
];
const GOSP = [ob('g1', '🐄', 'grajdul', 90, 130, 64), ob('g2', '🌽', 'pătulul', 200, 130, 64), ob('g3', '🪣', 'fântâna', 310, 130, 64), ob('g4', '🍞', 'cuptorul', 420, 130, 64), ob('g5', '🌳', 'livada', 535, 130, 64), et('g6', 'GOSPODĂRIA: casa, curtea și tot ce ține de ele', 312, 280, '#fde68a', 18)];
const ORAS = [ob('r1', '🧱', 'piatră, cărămidă', 170, 130, 90), ob('r2', '🏢', 'case cu etaj', 450, 130, 90), et('r3', 'la oraș: prăvălii la parter, locuința sus', 312, 280, '#fde68a', 18)];

// Viața de zi cu zi
const MESTESUGARI = [
  ob('m1', '🔨', 'fierarul', 90, 120, 74), ob('m2', '🏺', 'olarul', 240, 120, 74), ob('m3', '🪚', 'tâmplarul', 390, 120, 74), ob('m4', '🌾', 'morarul', 540, 120, 74),
  et('m5', 'potcoave, oale de lut, mobilă, făină', 312, 290, '#fde68a', 20),
];

// Comunitatea națională
const SIMBOLURI = [ob('s1', '🇷🇴', 'drapelul', 112, 120, 84), ob('s2', '🦅', 'stema', 312, 120, 84), ob('s3', '🎵', 'imnul', 512, 120, 84), et('s4', 'roșu, galben, albastru', 112, 230, '#fffbea', 16), et('s5', '„Deșteaptă-te, române!”', 512, 230, '#fffbea', 16), et('s6', 'simbolurile României', 312, 310, '#fde68a', 21)];
const NATIONAL = [et('t1', 'cetățenii României', 312, 60, '#fde68a', 21), et('t2', 'limba oficială: limba română', 312, 130, '#fffbea', 19), et('t3', 'capitala: București', 312, 195, '#fffbea', 19), et('t4', '1 Decembrie: Ziua Națională', 312, 260, '#bbf7d0', 19), et('t5', 'în jur de 19 milioane de locuitori', 312, 325, '#fffbea', 18)];
const ETNII = [
  et('e1', 'români', 110, 80, '#ffffff', 19), et('e2', 'maghiari', 312, 80, '#ffffff', 19), et('e3', 'romi', 514, 80, '#ffffff', 19),
  et('e4', 'germani', 110, 160, '#ffffff', 19), et('e5', 'ucraineni', 312, 160, '#ffffff', 19), et('e6', 'turci, tătari', 514, 160, '#ffffff', 19),
  et('e7', 'ruși lipoveni', 200, 240, '#ffffff', 19), et('e8', 'și alții', 430, 240, '#ffffff', 19),
  et('e9', 'toți: cetățeni ai României', 312, 330, '#fde68a', 21),
];

// Capcane, cercetăm
const OAMENI = [ob('o1', '🏚️', 'doar clădiri', 200, 150, 100), ob('o2', '🧑‍🤝‍🧑', 'oamenii fac comunitatea', 430, 150, 100)];
const COMUNA = [
  et('c1', 'COMUNA', 312, 50, '#fde68a', 24), ob('c2', '🏛️', 'primăria', 312, 140, 64),
  et('c3', 'satul 1', 140, 260, '#ffffff', 20), et('c4', 'satul 2', 312, 260, '#ffffff', 20), et('c5', 'satul 3', 484, 260, '#ffffff', 20),
];
const PASII = [
  et('f1', '1. sat, comună, oraș? ce județ?', 312, 50, '#ffffff', 19),
  et('f2', '2. cea mai veche clădire: când? din ce?', 312, 125, '#ffffff', 19),
  et('f3', '3. interviu: cum arăta strada odinioară?', 312, 200, '#ffffff', 19),
  et('f4', '4. tabel: atunci și acum', 312, 275, '#ffffff', 19),
];
const MUZEE = [ob('z1', '🏡', 'Muzeul Satului', 170, 130, 100), ob('z2', '🌳', 'Dumbrava Sibiului', 454, 130, 100), et('z3', 'București, înființat în 1936', 170, 270, '#fde68a', 17), et('z4', 'muzeu în aer liber, Sibiu', 454, 270, '#fde68a', 17)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre comunitatea locală și cea națională: cum se împarte teritoriul, cum arătau casele de altădată și cum trăiau oamenii zi de zi.' },
  { c: 'C', poza: 'gandeste', t: 'Pe drumul spre școală trec pe lângă o casă veche, cu prispă și stâlpi de lemn. Cine o fi locuit acolo?', s: { obiecte: VECHE } },
  { c: 'B', poza: 'arata', t: 'Asta e o întrebare de istoric! Casele, străzile și numele locurilor păstrează urme ale trecutului. Oamenii care au trăit acolo înaintea noastră au format, ca și noi, o comunitate.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai învățat despre familie, cea mai mică comunitate. Familiile care trăiesc în același sat sau oraș formează comunitatea locală. Iar toți oamenii din țară formează comunitatea națională.', s: { obiecte: CERCURI } },
  { c: 'B', poza: 'arata', t: 'Ca să cercetăm trecutul localității, folosim tot sursele istorice: case și obiecte vechi, documente, fotografii și amintirile oamenilor în vârstă.' },
  { c: 'B', q: { text: 'Ce păstrează urme ale trecutului unei localități?', var: ['casele și străzile vechi', 'mașinile noi', 'vremea de azi'], corect: 'casele și străzile vechi', bine: 'Corect! Casele, străzile și numele locurilor sunt mărturii ale trecutului.', rau: 'Mașinile noi și vremea de azi țin de prezent. Casele și străzile vechi păstrează urme ale trecutului.' }, s: { obiecte: VECHE } },

  // Comunitatea și teritoriul
  { cap: 2, c: 'B', poza: 'arata', t: 'O comunitate este un grup de oameni care trăiesc în același loc, au reguli, griji și locuri comune, se cunosc și se ajută unii pe alții. Satul sau orașul tău este comunitatea ta locală.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Locurile comune sunt ale tuturor: școala, primăria, parcul, dispensarul, piața. Grija pentru ele este și a noastră.', s: { obiecte: LOCURI } },
  { c: 'B', poza: 'arata', t: 'Acum, teritoriul. Satele și orașele sunt așezări omenești. Unul sau mai multe sate formează o comună. Orașele mari și importante se numesc municipii. Comunele, orașele și municipiile dintr-o zonă formează un județ.', s: { obiecte: UNITATI.slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'Comuna, orașul și municipiul sunt conduse de un primar și de consiliul local, aleși de locuitori. Fiecare județ are un oraș principal, numit reședința de județ.', s: { obiecte: CONDUC } },
  { c: 'B', poza: 'arata', t: 'România are patruzeci și unu de județe și municipiul București, capitala țării.', s: { obiecte: UNITATI } },
  { c: 'B', q: { text: 'Unul sau mai multe sate, cu o primărie, formează:', var: ['o comună', 'un județ', 'un municipiu'], corect: 'o comună', bine: 'Corect! Comuna cuprinde unul sau mai multe sate și are un primar.', rau: 'Județul este mult mai mare, iar municipiul este un oraș. Satele cu o primărie formează o comună.' }, s: { obiecte: cu(UNITATI, 'u2', { lumina: true }) } },
  { c: 'B', q: { text: 'Cine conduce o comună, împreună cu consiliul local?', var: ['primarul', 'directorul școlii', 'poștașul'], corect: 'primarul', bine: 'Bravo! Primarul și consiliul local sunt aleși de locuitori.', rau: 'Comuna este condusă de primar, împreună cu consiliul local.' }, s: { obiecte: cu(CONDUC, 'c1', { lumina: true }) } },

  // Așezările și numele lor
  { cap: 3, c: 'B', poza: 'arata', t: 'Oamenii nu s-au așezat la întâmplare. Și-au făcut satele lângă ape, unde aveau apă de băut, pe pământ bun de arat, aproape de păduri, de unde luau lemne, și lângă drumuri, pe unde treceau negustorii.', s: { obiecte: ALES } },
  { c: 'B', q: { text: 'De ce își făceau oamenii satele lângă un râu?', var: ['aveau apă pentru ei și pentru animale', 'le plăcea zgomotul apei', 'nu era voie altundeva'], corect: 'aveau apă pentru ei și pentru animale', bine: 'Corect! Apa era primul lucru de care aveau nevoie.', rau: 'Fără apă nu se poate trăi. Lângă râu aveau apă pentru ei, pentru animale și pentru grădini.' }, s: { obiecte: cu(ALES, 'a1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Orașele au crescut, de obicei, în jurul unui târg, unde se vindeau și se cumpărau mărfuri, în jurul unei cetăți sau al unui port, la Dunăre sau la mare.', s: { obiecte: ORASE } },
  { c: 'B', poza: 'arata', t: 'Numele locurilor ne spun uneori povestea lor. Târgu Jiu și Târgu Mureș amintesc de târgurile de pe malul acestor râuri. Baia Mare amintește de mine, pentru că pe vremuri cuvântul baie însemna mină. Câmpulung înseamnă chiar câmp lung.', s: { obiecte: NUME } },
  { c: 'B', q: { text: 'Ce ne spune numele orașului Târgu Mureș?', var: ['acolo era un târg, pe Mureș', 'acolo erau multe mine', 'acolo era un câmp lung'], corect: 'acolo era un târg, pe Mureș', bine: 'Bravo! Orașul a crescut în jurul unui târg de pe malul Mureșului.', rau: 'Cuvântul târg arată că acolo se făcea un târg, pe malul râului Mureș.' }, s: { obiecte: cu(NUME, 'n1', { lumina: true }) } },

  // Locuințele de altădată
  { cap: 4, c: 'B', poza: 'arata', t: 'Casa țărănească avea, de obicei, o prispă în față, sub streașină. Intrai în tindă, o încăpere mică, apoi în odaia unde se locuia, cu soba sau vatra. Multe case aveau și o cameră bună, păstrată pentru sărbători și oaspeți.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Casele se făceau din materialele locului: din lemn și șindrilă la munte, cu acoperiș de stuf în Deltă, din chirpici la câmpie. Chirpiciul este un amestec de lut și paie, uscat la soare. În unele zone, oamenii locuiau demult în bordeie, case săpate pe jumătate în pământ.', s: { obiecte: CASE } },
  { c: 'B', q: { text: 'De ce se făceau multe case din chirpici la câmpie?', var: ['acolo erau puține păduri, dar mult lut', 'chirpiciul era cel mai scump', 'așa cerea primarul'], corect: 'acolo erau puține păduri, dar mult lut', bine: 'Corect! Oamenii foloseau ce găseau în jur: la câmpie, lutul.', rau: 'La câmpie sunt puține păduri, dar mult lut. Oamenii construiau din materialele locului.' }, s: { obiecte: cu(CASE, ['h3', 'h6'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Casa făcea parte dintr-o gospodărie. În curte erau grajdul pentru animale, pătulul pentru porumb, fântâna și cuptorul de pâine, iar în spate, grădina și livada.', s: { obiecte: GOSP } },
  { c: 'B', poza: 'arata', t: 'La oraș, casele vechi erau din piatră sau cărămidă, adesea cu etaj. Negustorii și meșteșugarii aveau prăvălia sau atelierul la parter și locuiau deasupra.', s: { obiecte: ORAS } },
  { c: 'B', q: { text: 'O casă din bârne groase, cu acoperiș de șindrilă, este de la:', var: ['munte', 'Delta Dunării', 'câmpie'], corect: 'munte', bine: 'Bravo! La munte sunt multe păduri, deci mult lemn.', rau: 'Lemnul și șindrila vin din păduri. Casa a fost construită la munte.' }, s: { obiecte: cu(CASE, ['h1', 'h4'], { lumina: true }) } },

  // Viața de zi cu zi
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum o sută de ani, cei mai mulți oameni de la sat lucrau pământul și creșteau animale. Ziua începea devreme, odată cu răsăritul soarelui, iar copiii ajutau la treburile gospodăriei.', s: { obiecte: [tabel(IERI, 5)] } },
  { c: 'B', poza: 'arata', t: 'Meșteșugarii lucrau pentru tot satul: fierarul potcovea caii și făcea unelte, olarul făcea oale de lut, tâmplarul făcea mobilă, iar morarul măcina grâul și porumbul.', s: { obiecte: MESTESUGARI } },
  { c: 'B', q: { text: 'Cine făcea oale și ulcele de lut?', var: ['olarul', 'fierarul', 'morarul'], corect: 'olarul', bine: 'Corect! Olarul lucra lutul la roata olarului și îl ardea în cuptor.', rau: 'Fierarul lucra fierul, iar morarul măcina grâul. Oalele de lut le făcea olarul.' }, s: { obiecte: cu(MESTESUGARI, 'm2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O dată pe săptămână, oamenii mergeau la târg. Acolo vindeau ce produceau și cumpărau ce nu puteau face singuri: sare, unelte, haine. La târg aflau și veștile.', s: { obiecte: [tabel(IERI, 4)] } },
  { c: 'B', poza: 'arata', t: 'Compară acum, rând cu rând: lumina, apa, căldura, drumul și cumpărăturile, atunci și azi.', s: { obiecte: [tabel(IERI)] } },
  { c: 'B', q: { text: 'Acum o sută de ani, la sat, cum se încălzea casa iarna?', var: ['cu soba cu lemne', 'cu calorifere', 'cu aer condiționat'], corect: 'cu soba cu lemne', bine: 'Bravo! Soba cu lemne încălzea odaia, iar pe ea se și gătea.', rau: 'Caloriferele și aerul condiționat au apărut mai târziu. Atunci, casa se încălzea cu soba cu lemne.' }, s: { obiecte: [tabel(IERI, 2)] } },

  // Comunitatea națională
  { cap: 6, c: 'B', poza: 'arata', t: 'Toți cetățenii României formează comunitatea națională. Țara are o limbă oficială, limba română, și o capitală, Bucureștiul. În țară trăiesc în jur de nouăsprezece milioane de oameni. Ziua Națională este întâi decembrie.', s: { obiecte: NATIONAL } },
  { c: 'B', poza: 'arata', t: 'Comunitatea națională are simbolurile ei: drapelul tricolor, roșu, galben și albastru, stema țării și imnul național, Deșteaptă-te, române!', s: { obiecte: SIMBOLURI } },
  { c: 'B', q: { text: 'Care sunt culorile drapelului României?', var: ['roșu, galben, albastru', 'roșu, alb, verde', 'albastru, alb, roșu'], corect: 'roșu, galben, albastru', bine: 'Corect! Drapelul tricolor are trei benzi verticale: roșu, galben și albastru.', rau: 'Drapelul României are trei culori: roșu, galben și albastru.' }, s: { obiecte: cu(SIMBOLURI, 's1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Comunitatea națională nu e formată doar din români. Alături de ei trăiesc maghiari, romi, germani, ucraineni, turci, tătari, ruși lipoveni și alții. Toți sunt cetățeni ai României.', s: { obiecte: ETNII } },
  { c: 'B', q: { text: 'Cine face parte din comunitatea națională?', var: ['toți cetățenii României', 'doar cei din capitală', 'doar cei care vorbesc o singură limbă'], corect: 'toți cetățenii României', bine: 'Bravo! Oricare le-ar fi limba sau originea, toți sunt cetățeni ai țării.', rau: 'Comunitatea națională îi cuprinde pe toți cetățenii României, oricare le-ar fi limba sau originea.' }, s: { obiecte: cu(ETNII, 'e9', { lumina: true }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: comunitatea nu înseamnă clădirile, ci oamenii. Dacă toți oamenii ar pleca dintr-un sat, ar rămâne casele, dar comunitatea n-ar mai fi acolo.', s: { obiecte: OAMENI } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: satul și comuna nu sunt același lucru. Comuna este mai mare: cuprinde unul sau mai multe sate și are o primărie.', s: { obiecte: COMUNA } },
  { c: 'B', q: { text: 'Care propoziție este corectă?', var: ['o comună poate avea mai multe sate', 'un sat are mai multe comune', 'satul și comuna sunt același lucru'], corect: 'o comună poate avea mai multe sate', bine: 'Corect! Satele unei comune au aceeași primărie.', rau: 'Comuna e mai mare decât satul: cuprinde unul sau mai multe sate.' }, s: { obiecte: COMUNA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să credem că oamenii de demult trăiau peste tot la fel. Un sat de munte nu semăna cu unul de la câmpie sau din Deltă. Casele vechi erau potrivite locului și vremii.', s: { obiecte: CASE } },

  // Cercetăm localitatea
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum cercetezi localitatea ta, în patru pași. Afli dacă e sat, comună, oraș sau municipiu și în ce județ este. Cauți cea mai veche clădire. Întrebi o persoană în vârstă cum arăta strada odinioară. Și faci un tabel: atunci și acum.', s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Poți vizita și un muzeu în aer liber: Muzeul Național al Satului din București, înființat în anul o mie nouă sute treizeci și șase, sau muzeul din Dumbrava Sibiului. Acolo intri chiar în casele de altădată.', s: { obiecte: MUZEE } },
  { c: 'C', poza: 'bucuros', t: 'Un vecin are o casă de peste o sută de ani. O să-l rog, împreună cu mama, să ne povestească despre ea!' },
  { c: 'B', q: { text: 'Afli că pe locul blocului de azi era, acum o sută de ani, o livadă. Ce ai descoperit?', var: ['cum s-a schimbat locul în timp', 'vremea de mâine', 'cine va locui acolo'], corect: 'cum s-a schimbat locul în timp', bine: 'Bravo! Ai comparat trecutul cu prezentul, ca un istoric adevărat.', rau: 'Ai aflat ce era acolo în trecut și ce este azi, adică cum s-a schimbat locul în timp.' }, s: { obiecte: cu(PASII, 'f4', { lumina: true }) } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre comunitatea locală și națională.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Comunitatea: oameni din același loc, cu reguli și griji comune.', 'Sat, comună (cu primar), oraș, municipiu, județ, țară.', 'România: 41 de județe și municipiul București, capitala.', 'Satele: lângă apă, pământ bun, pădure și drumuri.', 'Casa veche: prispă, tindă, odaie; din materialele locului.', 'Altădată: muncă la câmp, meșteșugari, târgul săptămânal.', 'Comunitatea națională: toți cetățenii; drapel, stemă, imn.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['comunitate: oameni care trăiesc împreună într-un loc', 'comună: unul sau mai multe sate, cu primărie', 'municipiu: oraș mare și important', 'chirpici: lut amestecat cu paie, uscat la soare', 'tindă: încăperea de la intrarea casei', 'gospodărie: casa, curtea și tot ce ține de ele'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Comunitatea: oamenii care trăiesc în același loc, au reguli, griji și locuri comune și se ajută.',
    'Teritoriul: sat, comună (unul sau mai multe sate, cu primar), oraș, municipiu, județ, țară.',
    'România are 41 de județe și municipiul București, capitala.',
    'Oamenii și-au făcut satele lângă apă, pe pământ bun, lângă păduri și drumuri.',
    'Casa țărănească: prispa, tinda, odaia, camera bună; din lemn, stuf sau chirpici, după loc.',
    'Altădată: muncă la câmp, meșteșugari (fierar, olar, tâmplar, morar), târgul săptămânal.',
    'Comunitatea națională: toți cetățenii României; simboluri: drapelul, stema, imnul.',
  ],
  cuvinte: [
    { cuvant: 'comunitate', sens: 'oameni care trăiesc în același loc și au griji comune' },
    { cuvant: 'comună', sens: 'unul sau mai multe sate, cu o primărie' },
    { cuvant: 'municipiu', sens: 'oraș mare și important' },
    { cuvant: 'chirpici', sens: 'amestec de lut și paie, uscat la soare' },
    { cuvant: 'tindă', sens: 'încăperea mică de la intrarea casei' },
    { cuvant: 'gospodărie', sens: 'casa, curtea și tot ce ține de ele' },
  ],
  intrebari: [
    { q: 'Ce este o comună?', r: 'Unul sau mai multe sate, cu o primărie condusă de un primar.' },
    { q: 'Din ce se făceau casele la munte și la câmpie?', r: 'La munte din lemn și șindrilă; la câmpie din chirpici.' },
    { q: 'Care sunt simbolurile României?', r: 'Drapelul (roșu, galben, albastru), stema și imnul „Deșteaptă-te, române!”.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Sat, comună, oraș, municipiu, județ, țară: de la mic la mare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cine conduce o comună?', null, 'primarul', ['învățătorul', 'poștașul'], 'Comuna e condusă de primar, împreună cu consiliul local.'),
    e('Care este capitala României?', null, 'București', ['Cluj-Napoca', 'Iași'], 'Bucureștiul este capitala țării.'),
    e('Ce făcea fierarul?', null, 'potcoave și unelte', ['oale de lut', 'făină'], 'Fierarul lucra fierul: potcovea caii și făcea unelte.'),
    e('Care este imnul României?', null, '„Deșteaptă-te, române!”', ['„Hora Unirii”', '„Mulți ani trăiască!”'], 'Imnul național este „Deșteaptă-te, române!”.'),
    // mediu
    e('Câte județe are România?', 'Câte județe are România?', 41, [40, 31], 'România are patruzeci și unu de județe și municipiul București.'),
    e('Cum se numea încăperea mică de la intrarea în casa țărănească?', null, 'tinda', ['pivnița', 'podul'], 'Intrai în tindă, apoi în odaie.'),
    e('Din ce se face chirpiciul?', null, 'lut amestecat cu paie', ['piatră și fier', 'sticlă'], 'Chirpiciul este lut cu paie, uscat la soare.'),
    e('Acoperișul de stuf este specific caselor din:', null, 'Delta Dunării', ['munții înalți', 'orașele mari'], 'În Deltă crește mult stuf, pe malul apelor.'),
    e('În ce oraș este Muzeul Național al Satului?', null, 'București', ['Constanța', 'Suceava'], 'Muzeul Satului din București a fost înființat în o mie nouă sute treizeci și șase.'),
    e('Ce însemna, pe vremuri, cuvântul „baie” din numele Baia Mare?', null, 'mină', ['lac', 'pod'], 'Baia Mare amintește de minele din zonă.'),
    // de gândire
    e('Dacă toți oamenii ar pleca dintr-un sat, ce n-ar mai fi acolo?', null, 'comunitatea', ['casele', 'drumurile'], 'Comunitatea înseamnă oamenii, nu clădirile.'),
    e('De ce satele vechi erau, de obicei, lângă un râu?', null, 'pentru apă', ['pentru zgomot', 'pentru că era interzis altundeva'], 'Apa era primul lucru de care aveau nevoie oamenii și animalele.'),
    e('Ce cuprinde comunitatea națională?', null, 'toți cetățenii României', ['doar locuitorii capitalei', 'doar copiii'], 'Toți cetățenii, oricare le-ar fi originea sau limba.'),
    e('Ce afli comparând strada de acum o sută de ani cu cea de azi?', null, 'cum s-a schimbat în timp', ['vremea de mâine', 'cine va locui acolo'], 'Comparăm trecutul cu prezentul, ca istoricii.'),
  ];
}
