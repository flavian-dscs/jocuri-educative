// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre predicții – ce știm deja
// (textul literar și textul informativ, fragmentul, presupunerile din viața de zi cu zi); ce este o predicție și ce
// este un indiciu (cititorul-detectiv și ghicitorul); cum spunem predicția („Cred că…, pentru că…”, „Presupun că…”,
// „Probabil că…”); unde găsim indicii (titlul, imaginea, cuvintele-cheie, întâmplările, felul de a fi al
// personajelor, ce știm din viață, felul textului – basmul); predicțiile înainte de lectură, la fiecare oprire și
// după lectură; predicția se confirmă sau se infirmă; tabelul predicțiilor; predicții la textul informativ;
// capcane (ghicitul, repovestirea, predicția care uită faptele din text, ținutul morțiș); aplicăm pe un fragment nou.
// Programa: CS 1.1 „formularea unor predicții, pe baza unor fragmente de text audiate”.
// Texte originale: „Zmeul Irinei”, „Cum își construiesc castorii casa?” și „Autobuzul pierdut”, de Bipo.
// Variantele De bază și Completă: cl4-predictii(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-predictii-integral', baza: 'cl4-predictii', titlu: 'Ce se va întâmpla mai departe? Facem predicții', icon: '🔮', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-predictii'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este o predicție', 'Unde găsim indicii', 'Predicții în timpul lecturii', 'Confirmăm sau infirmăm', 'La textul informativ', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const C_G = '#fde68a', C_V = '#bbf7d0', C_A = '#bfdbfe', C_R = '#fecdd3', C_C = '#e0f2fe';
const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: C_G });
const em = (e, x = 312, y = 110, m = 90, k = 'em') => ({ k, e, x, y, m });
const box = (k, w, y, bg = C_G, m = 22, x = 312, l) => ({ k, w, box: true, bg, m, x, y, ...(l ? { l } : {}) });
const titlu = (w, k = 'tt') => ({ k, w, x: 312, y: 36, m: 26, c: C_G });
const text = (w, linii, y = 100, dy = 58) => [titlu(w), ...coloanaCuv(linii, y, { m: 17 }, dy)];

const PROGNOZA = [em('🌦️', 170, 120, 100, 'e1'), em('📖', 454, 120, 100, 'e2'), box('a', 'nori, vânt → ploaie', 260, C_A, 20, 170), box('b', 'indicii → ce va urma', 260, C_V, 20, 454)];
const STIM = [
  box('s1', 'textul literar: o întâmplare, personaje', 90, C_A, 21),
  box('s2', 'textul informativ: informații despre lume', 170, C_V, 21),
  box('s3', 'fragmentul: o parte dintr-un text', 250, C_G, 21),
];
const DEF = [em('🔍', 312, 100, 90, 'lupa'), box('d1', 'Predicția: ce cred că va urma,', 230, C_G, 24), box('d2', 'pe baza indiciilor din text.', 290, C_G, 24)];
const DETECTIV = [
  em('🕵️', 160, 110, 90, 'det'), em('🎲', 464, 110, 90, 'zar'),
  box('dt', 'detectivul: caută indicii', 250, C_V, 20, 160), box('gh', 'ghicitorul: la noroc', 250, C_R, 20, 464),
];
const FORMULA = [
  box('f1', 'Cred că …', 80, C_G, 30, 312, 'ce va urma'),
  em('➕', 312, 155, 36, 'pl'),
  box('f2', 'pentru că …', 230, C_V, 30, 312, 'indiciul din text'),
  box('f3', 'Presupun că… • Probabil că… • Mă aștept ca…', 325, C_C, 18),
];
const INDICII = coloanaCuv([
  ['i1', '🖼️ titlul și imaginile'],
  ['i2', '🔑 cuvintele-cheie'],
  ['i3', '📜 întâmplările de până acum'],
  ['i4', '🧒 felul de a fi al personajelor'],
  ['i5', '🌍 ce știm din viață'],
  ['i6', '📚 felul textului (basm, poveste…)'],
], 45, { m: 19, bg: C_C }, 54);
const CHEIE = [em('🔑', 312, 70, 60, 'ch'), ...[['k1', 'pădure', 160, 160], ['k2', 'ceață', 312, 160], ['k3', 'potecă pierdută', 464, 160], ['k4', 'lătrat', 220, 250], ['k5', 'felinar', 404, 250]].map(([k, w, x, y]) => box(k, w, y, C_A, 22, x))];
const MOMENTE = [
  box('mo1', 'înainte de lectură', 110, C_A, 19, 110, 'titlul, imaginea'),
  box('mo2', 'în timpul lecturii', 110, C_G, 19, 312, 'la fiecare oprire'),
  box('mo3', 'după lectură', 110, C_V, 19, 514, 'ce ar putea urma'),
  em('📕', 110, 260, 70, 'ce1'), em('📖', 312, 260, 70, 'ce2'), em('💭', 514, 260, 70, 'ce3'),
];
const COPERTA = [em('🌳', 230, 120, 100, 'nuc'), em('🪁', 400, 100, 80, 'zm'), box('tt', 'Zmeul Irinei', 270, C_A, 32)];
const Z = 'Zmeul Irinei';
const Z1 = text(Z, [
  ['z0', 'Irina și-a făcut un zmeu din hârtie roșie'],
  ['z1', 'și din bețe subțiri.'],
  ['z2', 'A legat de el o sfoară lungă și a urcat pe deal.'],
  ['z3', 'Vântul bătea tare.'],
]);
const Z2 = text(Z, [
  ['z4', 'Zmeul s-a ridicat repede, tot mai sus.'],
  ['z5', 'Deodată, o pală de vânt l-a smucit,'],
  ['z6', 'iar sfoara i-a scăpat Irinei din mână.'],
  ['z7', 'Zmeul a zburat spre nucul de la marginea dealului.'],
]);
const Z3 = text(Z, [
  ['z8', 'Zmeul s-a prins între crengile nucului, prea sus.'],
  ['z9', 'Pe drum trecea moș Ilie, paznicul livezii,'],
  ['z10', 'cu o scară lungă pe umăr.'],
], 110, 64);
const Z4 = text(Z, [
  ['z11', 'Moș Ilie a sprijinit scara de nuc'],
  ['z12', 'și a coborât zmeul cu grijă.'],
  ['z13', 'O bucată din coada zmeului se rupsese.'],
  ['z14', 'Irina i-a mulțumit și a dus zmeul acasă.'],
]);
const CONF = [
  box('c1', '✅ se confirmă', 110, C_V, 28, 160, 'textul îmi dă dreptate'),
  box('c2', '❌ se infirmă', 110, C_R, 28, 464, 'textul arată altceva'),
  box('c3', 'Amândouă sunt în regulă, dacă am avut un indiciu.', 270, C_G, 18),
];
const cel = (k, w, x, y, bg) => ({ k, w, box: true, m: 16, x, y, ...(bg ? { bg } : {}) });
const TABEL = [
  box('h1', 'Ce cred', 60, C_A, 20, 110), box('h2', 'De ce cred', 60, C_A, 20, 312), box('h3', 'Ce s-a întâmplat', 60, C_A, 20, 514),
  cel('a1', 'zmeul se va înălța', 110, 140), cel('a2', 'vântul bate tare', 312, 140), cel('a3', '✅ s-a înălțat', 514, 140, C_V),
  cel('b1', 'se va prinde în nuc', 110, 220), cel('b2', 'nucul de pe copertă', 312, 220), cel('b3', '✅ s-a prins', 514, 220, C_V),
  cel('d1', 'Irina va urca în nuc', 110, 300), cel('d2', 'vrea zmeul înapoi', 312, 300), cel('d3', '❌ a ajutat moș Ilie', 514, 300, C_R),
];
const T_C = 'Cum își construiesc castorii casa?';
const CASTOR_T = [em('🦫', 230, 120, 90, 'cs'), em('🌊', 394, 120, 90, 'ap'), box('tt', T_C, 270, C_V, 24)];
const CASTOR = [{ ...titlu(T_C), m: 22 }, ...coloanaCuv([
  ['k0', 'Castorii taie copaci cu dinții lor puternici.'],
  ['k1', 'Din crengi, pietre și nămol fac baraje pe râuri.'],
  ['k2', 'În spatele barajului, apa se adună ca într-un lac.'],
  ['k3', 'Acolo își fac adăpostul, cu intrarea sub apă.'],
], 100, { m: 17 }, 58), em('🦫', 312, 335, 50, 'cs')];
const capcana = (e, w, bg = C_R) => [em(e, 312, 110, 90, 'cpe'), box('cpw', w, 260, bg, 20)];
const A = 'Autobuzul pierdut';
const BOG = [...text(A, [
  ['b0', 'Bogdan s-a trezit târziu.'],
  ['b1', 'Pe fereastră, a văzut autobuzul școlii plecând.'],
  ['b2', 'Școala era la capătul celălalt al satului.'],
  ['b3', 'În curte stătea bicicleta lui, cu roțile umflate.'],
]), em('🚲', 312, 335, 50, 'bic')];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre predicții: ce sunt, pe ce se sprijină, când le facem și cum le verificăm.', s: { obiecte: [em('🔮', 312, 170, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Predicții? Sună ca prognoza meteo de la televizor.' },
  { c: 'B', poza: 'arata', t: 'Chiar așa! Cine anunță vremea se uită la nori, la vânt și la temperatură. La fel, noi ne uităm la indiciile din text și spunem ce va urma.', s: { obiecte: PROGNOZA } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Textul literar spune o întâmplare, cu personaje. Textul informativ ne dă informații adevărate despre lume. Fragmentul este o parte dintr-un text.', s: { obiecte: STIM } },
  { c: 'B', poza: 'arata', t: 'Mai știi că facem presupuneri în fiecare zi. Vezi nori negri și auzi tunete: spui că va ploua. Auzi soneria de la intrare: spui că a venit cineva.', s: { obiecte: [em('⛈️', 200, 150, 100, 'e1'), em('🔔', 424, 150, 100, 'e2')] } },
  { c: 'B', q: { text: 'Mihai își pune ghetele, căciula și mănușile. Ce vrea probabil să facă?', var: ['să iasă afară, la frig', 'să se culce', 'să facă baie'], corect: 'să iasă afară, la frig', bine: 'Bravo! Ghetele, căciula și mănușile sunt indicii: Mihai se pregătește să iasă în frig.', rau: 'Uită-te la indicii: ghete, căciulă, mănuși. Cu ele ieșim afară, la frig.' }, s: { obiecte: [em('🧤', 312, 160, 100)] } },
  { c: 'B', q: { text: 'Ce este un fragment?', var: ['o parte dintr-un text', 'titlul textului', 'numele autorului'], corect: 'o parte dintr-un text', bine: 'Corect! La predicții, ascultăm textul pe fragmente și ne oprim între ele.', rau: 'Fragmentul este o parte dintr-un text. Titlul și autorul stau deasupra textului.' }, s: { obiecte: cu(STIM, 's3', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci și la o poveste putem ști ce urmează, înainte s-o citim?' },

  // Ce este o predicție
  { cap: 2, c: 'B', poza: 'arata', t: 'Nu putem ști sigur, dar putem presupune. O predicție este o presupunere despre ce se va întâmpla mai departe într-un text, făcută pe baza indiciilor.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Indiciul este un semn, o informație din text care ne ajută să ne dăm seama de ceva. Cititorul bun e ca un detectiv: caută indicii. Ghicitorul spune la noroc ce-i trece prin minte.', s: { obiecte: DETECTIV } },
  { c: 'B', poza: 'arata', t: 'Predicția are două părți. Întâi: cred că, și ce va urma. Apoi: pentru că, și indiciul. Putem începe și cu presupun că, probabil că sau mă aștept ca.', s: { obiecte: FORMULA } },
  { c: 'B', q: { text: 'Care este o predicție bine făcută?', var: ['Cred că va ninge, pentru că e ger și cerul e plumburiu.', 'Cred că va ninge.', 'Ieri a nins.'], corect: 'Cred că va ninge, pentru că e ger și cerul e plumburiu.', bine: 'Bravo! Spune ce va urma și spune de ce, cu indicii.', rau: 'Fără pentru că, predicția e doar ghicit. Ieri a nins spune ce s-a întâmplat deja.' }, s: { obiecte: FORMULA } },
  { c: 'B', q: { text: 'Ce este un indiciu?', var: ['o informație care ne ajută să ne dăm seama', 'un cuvânt inventat de mine', 'o greșeală din text'], corect: 'o informație care ne ajută să ne dăm seama', bine: 'Corect! Indiciul este semnul pe care îl caută cititorul-detectiv.', rau: 'Indiciul nu e inventat. Este o informație, un semn din text, care ne ajută să ne dăm seama de ceva.' }, s: { obiecte: DETECTIV } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles: fără pentru că, e doar ghicit!' },

  // Unde găsim indicii
  { cap: 3, c: 'B', poza: 'arata', t: 'Unde căutăm indicii? În titlu și în imagini. În cuvintele-cheie. În întâmplările de până acum. În felul de a fi al personajelor. Și în ce știm noi din viață.', s: { obiecte: INDICII } },
  { c: 'B', poza: 'arata', t: 'Ne ajută și felul textului. În basme, de obicei, binele învinge, iar eroul trece prin mai multe probe, adesea trei. Cine știe asta poate prezice ce urmează.', s: { obiecte: lumina(INDICII, 'i6') } },
  { c: 'B', q: { text: 'Într-un basm, eroul a trecut de prima probă grea. Ce urmează probabil?', var: ['o nouă probă', 'basmul se termină imediat', 'eroul renunță'], corect: 'o nouă probă', bine: 'Bravo! Ai folosit ce știi despre basme: eroul trece, de obicei, prin mai multe probe.', rau: 'În basme, eroul trece de obicei prin mai multe probe. După prima, urmează probabil o nouă probă.' }, s: { obiecte: [em('🏰', 312, 160, 110)] } },
  { c: 'B', poza: 'arata', t: 'Uneori primim, înainte de lectură, câteva cuvinte-cheie din text. Ascultă-le: pădure, ceață, potecă pierdută, lătrat, felinar.', s: { obiecte: CHEIE } },
  { c: 'B', q: { text: 'Ce poveste prezici din aceste cuvinte-cheie?', var: ['cineva se rătăcește și e găsit', 'o zi la plajă', 'o oră de matematică'], corect: 'cineva se rătăcește și e găsit', bine: 'Excelent! Ceața și poteca pierdută arată rătăcirea. Lătratul și felinarul arată că cineva vine să ajute.', rau: 'Pădurea, ceața și poteca pierdută arată că cineva s-a rătăcit. Lătratul și felinarul arată că cineva îl caută.' }, s: { obiecte: CHEIE } },
  { c: 'B', q: { text: 'Ana este foarte curioasă și deschide orice ușă. Găsește o cutie încuiată. Ce va face probabil?', var: ['va căuta cheia', 'va pleca fără să se uite', 'va adormi lângă cutie'], corect: 'va căuta cheia', bine: 'Bravo! Ai folosit felul de a fi al Anei. Un copil curios vrea să afle ce e în cutie.', rau: 'Indiciul este felul de a fi al Anei: e foarte curioasă. Probabil va căuta cheia.' }, s: { obiecte: lumina(INDICII, 'i4') } },

  // Predicții în timpul lecturii
  { cap: 4, c: 'B', poza: 'arata', t: 'Facem predicții în trei momente: înainte de lectură, în timpul lecturii, la fiecare oprire, și după lectură. Le încercăm pe toate pe o poveste nouă.', s: { obiecte: MOMENTE } },
  { c: 'B', poza: 'arata', t: 'Înainte de lectură. Titlul este Zmeul Irinei. Pe copertă se văd un nuc înalt și un zmeu roșu. Ce crezi că se va întâmpla?', s: { obiecte: COPERTA } },
  { c: 'C', poza: 'gandeste', t: 'Cred că zmeul se va agăța în nuc, pentru că pe copertă e un copac înalt.' },
  { c: 'B', poza: 'bucuros', t: 'O predicție cu indiciu! Prima oprire. Irina și-a făcut un zmeu din hârtie roșie și din bețe subțiri. A legat de el o sfoară lungă și a urcat pe deal. Vântul bătea tare.', s: { obiecte: lumina(Z1, ['z0', 'z1', 'z2', 'z3']) } },
  { c: 'B', q: { text: 'Ce crezi că se va întâmpla cu zmeul?', var: ['se va înălța repede', 'va rămâne pe pământ', 'se va face albastru'], corect: 'se va înălța repede', bine: 'Bună predicție! Vântul tare este indiciul: zmeul are nevoie de vânt ca să zboare.', rau: 'Indiciul este vântul tare. Cu vânt, zmeul se înalță repede.' }, s: { obiecte: lumina(Z1, 'z3') } },
  { c: 'B', poza: 'arata', t: 'A doua oprire. Zmeul s-a ridicat repede, tot mai sus. Deodată, o pală de vânt l-a smucit, iar sfoara i-a scăpat Irinei din mână. Zmeul a zburat spre nucul de la marginea dealului.', s: { obiecte: lumina(Z2, ['z4', 'z5', 'z6', 'z7']) } },
  { c: 'B', q: { text: 'Ce crezi că se va întâmpla acum?', var: ['zmeul se va prinde în nuc', 'zmeul va ateriza în mâna Irinei', 'Irina îl va trage înapoi de sfoară'], corect: 'zmeul se va prinde în nuc', bine: 'Bravo! Ai legat indiciile: zmeul zboară spre nuc, iar sfoara a scăpat.', rau: 'Sfoara i-a scăpat Irinei, deci nu mai poate trage de ea. Zmeul zboară spre nuc: probabil se va prinde acolo.' }, s: { obiecte: lumina(Z2, ['z6', 'z7']) } },
  { c: 'B', poza: 'arata', t: 'A treia oprire. Zmeul s-a prins între crengile nucului, prea sus pentru Irina. Pe drum trecea moș Ilie, paznicul livezii, cu o scară lungă pe umăr.', s: { obiecte: lumina(Z3, ['z8', 'z9', 'z10']) } },
  { c: 'B', q: { text: 'Ce va urma probabil?', var: ['moș Ilie o va ajuta cu scara', 'Irina va zbura după zmeu', 'nucul va cădea'], corect: 'moș Ilie o va ajuta cu scara', bine: 'Excelent! Scara lungă apare chiar când zmeul e prea sus. Este un indiciu pus de autor.', rau: 'Uită-te la indiciu: moș Ilie are o scară lungă, iar zmeul e prea sus pentru Irina.' }, s: { obiecte: lumina(Z3, 'z10') } },

  // Confirmăm sau infirmăm
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată finalul. Moș Ilie a sprijinit scara de nuc și a coborât zmeul cu grijă. O bucată din coada zmeului se rupsese. Irina i-a mulțumit și a dus zmeul acasă.', s: { obiecte: lumina(Z4, ['z11', 'z12', 'z13', 'z14']) } },
  { c: 'B', poza: 'arata', t: 'Când textul ne dă dreptate, spunem că predicția s-a confirmat. Când textul arată altceva, spunem că s-a infirmat. Amândouă sunt în regulă, dacă am avut un indiciu.', s: { obiecte: CONF } },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că Irina va urca singură în nuc. Am greșit?' },
  { c: 'B', poza: 'arata', t: 'Predicția ta s-a infirmat, dar nu e o greșeală. Aveai un motiv: Irina voia zmeul înapoi. Textul ne-a surprins. Ascultăm indiciile noi și mergem mai departe.' },
  { c: 'B', poza: 'arata', t: 'Predicțiile le putem nota într-un tabel cu trei coloane: Ce cred, De ce cred și Ce s-a întâmplat. Dintr-o privire vedem care s-au confirmat și care nu.', s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Ce înseamnă că o predicție s-a confirmat?', var: ['textul îmi dă dreptate', 'textul arată altceva', 'n-am citit textul'], corect: 'textul îmi dă dreptate', bine: 'Corect! A confirma înseamnă a da dreptate. Opusul este a infirma.', rau: 'A confirma înseamnă a da dreptate. Când textul arată altceva, predicția s-a infirmat.' }, s: { obiecte: CONF } },
  { c: 'B', q: { text: 'Povestea s-a terminat. Ce predicție de după lectură poți face?', var: ['Irina va repara coada zmeului', 'Irina nu va mai vrea zmeul', 'nucul va zbura'], corect: 'Irina va repara coada zmeului', bine: 'Bravo! Coada s-a rupt, iar Irina a dus zmeul acasă. Probabil îl va repara și îl va înălța din nou.', rau: 'Irina ține la zmeu: l-a dus acasă. Coada e ruptă, deci probabil o va repara.' }, s: { obiecte: lumina(Z4, ['z13', 'z14']) } },

  // La textul informativ
  { cap: 6, c: 'B', poza: 'arata', t: 'Facem predicții și la textele informative. Acolo prezicem ce informații vom afla. Titlul: Cum își construiesc castorii casa? Ce crezi că vom afla?', s: { obiecte: CASTOR_T } },
  { c: 'C', poza: 'gandeste', t: 'Cred că vom afla că își fac casa din lemn, pentru că am văzut într-o carte că rod copacii.' },
  { c: 'B', poza: 'arata', t: 'Ascultă. Castorii taie copaci cu dinții lor puternici. Din crengi, pietre și nămol fac baraje pe râuri. În spatele barajului, apa se adună ca într-un lac. Acolo își fac adăpostul, cu intrarea sub apă.', s: { obiecte: lumina(CASTOR, ['k0', 'k1', 'k2', 'k3']) } },
  { c: 'B', q: { text: 'S-a confirmat predicția colegului?', var: ['da, își fac casa din crengi', 'nu, castorii stau în copaci', 'nu, castorii nu construiesc nimic'], corect: 'da, își fac casa din crengi', bine: 'Corect! Predicția s-a confirmat. Ba am aflat și ceva nou: intrarea în adăpost este sub apă.', rau: 'Textul spune că taie copaci și construiesc din crengi, pietre și nămol. Deci predicția s-a confirmat.' }, s: { obiecte: lumina(CASTOR, ['k1', 'k3']) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: predicția fără indiciu. Cred că în poveste va apărea un extraterestru. De ce? Nu știu. Asta e ghicit la noroc, nu predicție.', s: { obiecte: capcana('👽', 'Cred că va apărea un extraterestru. De ce? Nu știu.') } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: repovestirea. Zmeul s-a prins în nuc spune ce s-a întâmplat deja. Predicția privește mereu ce urmează.', s: { obiecte: capcana('🌳', 'Zmeul s-a prins în nuc.', C_G) } },
  { c: 'B', q: { text: 'Care dintre acestea este o predicție?', var: ['Irina va înălța din nou zmeul.', 'Irina a urcat pe deal.', 'Vântul bătea tare.'], corect: 'Irina va înălța din nou zmeul.', bine: 'Bravo! Doar aceasta privește ce va urma. Celelalte spun ce s-a întâmplat deja.', rau: 'Irina a urcat pe deal și vântul bătea tare s-au întâmplat deja. Predicția privește viitorul.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: predicția care uită ce scrie în text. Sfoara i-a scăpat Irinei, deci nu putem spune că va trage zmeul înapoi de sfoară. Predicția trebuie să se potrivească cu toate faptele.', s: { obiecte: capcana('🪁', 'Sfoara i-a scăpat din mână.', C_A) } },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană: să ții morțiș la predicția ta. Când apar indicii noi, cititorul bun își schimbă predicția. Nu pierde nimic, ci gândește mai bine.' },
  { c: 'B', q: { text: 'Ai prezis că pisica va prinde vrabia. Textul spune că vrabia a zburat pe acoperiș. Ce faci?', var: ['fac o predicție nouă', 'țin la prima predicție', 'mă opresc din citit'], corect: 'fac o predicție nouă', bine: 'Corect! Cu indicii noi, cititorul bun face o predicție nouă.', rau: 'Textul a adus un indiciu nou: vrabia a scăpat. Facem o predicție nouă.' }, s: { obiecte: [em('🐈', 230, 160, 90, 'e1'), em('🐦', 400, 120, 70, 'e2')] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum lucrezi singur. Ascultă fragmentul Autobuzul pierdut. Bogdan s-a trezit târziu. Pe fereastră, a văzut autobuzul școlii plecând. Școala era la capătul celălalt al satului. În curte stătea bicicleta lui, cu roțile umflate.', s: { obiecte: lumina(BOG, ['b0', 'b1', 'b2', 'b3']) } },
  { c: 'B', q: { text: 'Ce va face probabil Bogdan?', var: ['va merge la școală cu bicicleta', 'va rămâne acasă la joacă', 'va aștepta autobuzul de mâine'], corect: 'va merge la școală cu bicicleta', bine: 'Bravo! A pierdut autobuzul, școala e departe, iar bicicleta e pregătită.', rau: 'Leagă indiciile: autobuzul a plecat, școala e departe, iar bicicleta are roțile umflate.' }, s: { obiecte: lumina(BOG, ['b1', 'b3']) } },
  { c: 'B', q: { text: 'Care este cel mai puternic indiciu pentru predicția ta?', var: ['bicicleta pregătită în curte', 'fereastra camerei', 'numele lui Bogdan'], corect: 'bicicleta pregătită în curte', bine: 'Corect! Ai arătat în text indiciul pe care te sprijini.', rau: 'Fereastra și numele nu spun nimic despre ce va urma. Bicicleta pregătită este indiciul cel mai puternic.' }, s: { obiecte: lumina(BOG, 'b3') } },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai spus ce va urma, ai spus de ce și ai arătat indiciul în text. Exact așa lucrează un cititor bun.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Predicția: o presupunere despre ce va urma în text.', 'O sprijin pe indicii: titlu, imagini, cuvinte-cheie, întâmplări, personaje.', 'Spun ce cred și de ce: Cred că…, pentru că…', 'Fac predicții înainte de lectură, la fiecare oprire și după lectură.', 'Citind mai departe, predicția se confirmă sau se infirmă.', 'Cu indicii noi, fac o predicție nouă.', 'Predicția privește ce urmează, nu ce s-a întâmplat deja.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Predicția: ce presupun că va urma.', 'Indiciul: semnul din text pe care mă sprijin.', 'A confirma: textul îmi dă dreptate.', 'A infirma: textul arată altceva.', 'Cuvinte-cheie: cuvintele importante ale unui text.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Predicția este o presupunere despre ce se va întâmpla mai departe într-un text, făcută pe baza indiciilor.',
    'Indiciile le găsim în titlu, în imagini, în cuvintele-cheie, în întâmplările de până acum și în felul de a fi al personajelor.',
    'Spunem predicția în două părți: „Cred că… (ce va urma), pentru că… (indiciul)”.',
    'Facem predicții înainte de lectură, în timpul lecturii (la fiecare oprire) și după lectură.',
    'Citind mai departe, predicția se confirmă (textul ne dă dreptate) sau se infirmă (textul arată altceva).',
    'O predicție infirmată este tot bună, dacă are un indiciu. Cu indicii noi, facem o predicție nouă.',
    'La textul informativ prezicem ce informații vom afla.',
  ],
  cuvinte: [
    { cuvant: 'predicție', sens: 'presupunere despre ce va urma într-un text' },
    { cuvant: 'indiciu', sens: 'semn, informație din text care ne ajută să ne dăm seama de ceva' },
    { cuvant: 'a confirma', sens: 'a da dreptate' },
    { cuvant: 'a infirma', sens: 'a arăta că nu e așa' },
    { cuvant: 'cuvinte-cheie', sens: 'cuvintele cele mai importante dintr-un text' },
    { cuvant: 'fragment', sens: 'parte dintr-un text' },
  ],
  intrebari: [
    { q: 'Cum începem o predicție și ce adăugăm ca să nu fie ghicit?', r: '„Cred că…” și apoi „pentru că…”, cu indiciul din text.' },
    { q: 'Un text se numește „Cățelul rătăcit”. Ce predicție poți face?', r: 'De exemplu: Cred că cățelul își va găsi drumul spre casă, pentru că titlul spune că s-a rătăcit.' },
    { q: 'Ce faci când textul îți infirmă predicția?', r: 'Ascult indiciile noi și fac o predicție nouă.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Predicția spune ce va urma și se sprijină pe indiciile din text.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce este o predicție?', null, 'ce presupun că va urma', ['ce s-a întâmplat deja', 'titlul textului']),
    e('Pe ce se sprijină o predicție bună?', null, 'pe indicii din text', ['pe noroc', 'pe ce îmi doresc']),
    e('Cu ce cuvinte putem începe o predicție?', null, 'Cred că…', ['A fost odată…', 'La sfârșit…'], 'Predicția spune ce credem că va urma.'),
    e('Textul îmi dă dreptate. Ce s-a întâmplat cu predicția mea?', null, 's-a confirmat', ['s-a infirmat', 's-a pierdut'], 'A confirma înseamnă a da dreptate.'),
    // mediu
    e('Când facem predicții după titlu și imagine?', null, 'înainte de lectură', ['după lectură', 'niciodată'], 'Titlul și imaginea le vedem înainte să citim.'),
    e('Care dintre acestea NU este o predicție?', null, 'Ana a fost în parc.', ['Cred că va ploua.', 'Ana va alerga acasă.'], 'Predicția privește ce urmează, nu ce s-a întâmplat deja.'),
    e('Cartea se numește „Puiul de vulpe rătăcit”. Ce vom afla probabil?', 'Cartea se numește Puiul de vulpe rătăcit. Ce vom afla probabil?', 'cum ajunge puiul acasă', ['cum se coace pâinea', 'cum crește grâul'], 'Titlul este primul indiciu.'),
    e('Cuvintele-cheie sunt: zăpadă, sanie, deal, râsete. Despre ce va fi textul?', null, 'o joacă de iarnă cu sania', ['o zi de vară la mare', 'o lecție de istorie'], 'Pune cuvintele-cheie cap la cap.'),
    e('Cerul s-a întunecat, iar vântul îndoaie copacii. Ana e în parc, fără umbrelă. Ce urmează probabil?', null, 'Ana se va grăbi acasă', ['Ana va face plajă', 'Ana va face un om de zăpadă'], 'Norii și vântul anunță furtuna.'),
    // de gândire
    e('Radu e mereu grăbit și nu citește instrucțiunile. Primește un joc de construit. Ce se va întâmpla probabil?', null, 'va greși la montaj', ['va citi totul de trei ori', 'va construi totul perfect'], 'Felul de a fi al personajului este și el un indiciu.'),
    e('Într-un basm, mezinul a trecut de două probe. Ce urmează probabil?', null, 'încă o probă, apoi biruința', ['basmul se oprește la jumătate', 'mezinul pierde totul'], 'În basme, eroul trece de obicei prin mai multe probe, iar binele învinge.'),
    e('Ai prezis că șoarecele va fi prins, dar textul spune că a intrat în gaură. Ce faci?', null, 'fac o predicție nouă', ['țin la prima predicție', 'nu mai citesc'], 'Cu indicii noi, cititorul bun face o predicție nouă.'),
    e('Titlul unui text informativ: „Unde merg berzele iarna?”. Ce vom afla probabil?', 'Titlul unui text informativ: Unde merg berzele iarna? Ce vom afla probabil?', 'în ce țări calde pleacă berzele', ['cum se face un cuib de rândunică', 'cum se joacă fotbal'], 'La textul informativ prezicem ce informații vom afla.'),
    e('Sfoara zmeului i-a scăpat Irinei din mână. Care predicție NU se potrivește cu textul?', null, 'Irina va trage zmeul de sfoară', ['zmeul va zbura departe', 'Irina va alerga după zmeu'], 'Predicția trebuie să se potrivească cu toate faptele din text.'),
  ];
}
