// Educație fizică, clasa a IV-a (varianta Aprofundată): ce știm (faza de zbor, fazele săriturii); mersul combinat cu
// alte acțiuni și mersul cu schimbarea direcției (întâi privirea); deplasarea în echilibru pe suprafețe înguste, înălțate
// progresiv (linie, bancă, bancă întoarsă), cu purtare de obiecte, cu pășire peste obiecte și cu întoarceri de 90°, 180°,
// 360°, doar la sală, cu profesorul; alergarea laterală cu pas încrucișat, tempo uniform moderat, variabil și accelerat,
// schimbările de direcție, alergarea cu partener și adversar; săritura în adâncime (fazele, desprinderea pe unul sau pe
// ambele picioare, aterizarea amortizată, pe saltea); săritura la coardă (lungimea corzii, tehnica, variantele).
// Exersăm pe loc (pasul încrucișat lent, poziția de aterizare, fără sărituri); capcane; aplicăm: parcursul aplicativ
// de la ora de sport și jocul Șotron. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-mers-alergare-saritura-complet', baza: 'cl4-sport-mers-alergare-saritura', titlu: 'Mers cu schimbări de direcție, deplasări în echilibru, alergare și săritură în adâncime', icon: '🦘', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/sotron/', programa: ['4-educatie-fizica-mers-alergare-saritura'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const START = [...rand([['s1', '🚶', 'mersul'], ['s2', '🏃', 'alergarea'], ['s3', '🦘', 'săritura']], 130, { m: 90 }), et('s4', 'azi: direcții, echilibru, săritura în adâncime', 312, 290, '#fde68a', 20)];
const STIUTE = [
  et('k1', 'mers: mereu un picior pe sol', 312, 70, '#bfdbfe', 21),
  et('k2', 'alergare: are fază de zbor', 312, 140, '#bfdbfe', 21),
  et('k3', 'săritura: elan · bătaie · zbor · aterizare', 312, 230, '#fde68a', 21),
];
const MERS = [
  ...rand([['m1', '👏', 'mers cu bătăi din palme'], ['m2', '⚽', 'mers cu aruncare și prindere'], ['m3', '↪️', 'mers cu schimbarea direcției']], 120, { m: 76, cls: 'ingust' }),
  et('m4', 'la schimbare: întâi privirea, apoi corpul', 312, 290, '#bbf7d0', 21),
];
const ECHILIBRU = coloanaCuv([
  ['e1', '1. o linie pe sol'],
  ['e2', '2. banca de gimnastică'],
  ['e3', '3. banca întoarsă, mai îngustă'],
  ['e4', 'doar la sală, cu profesorul alături'],
], 70, { m: 22, bg: '#bfdbfe' }, 70);
const TEHNICA = [
  ...rand([['t1', '👀', 'privirea pe un punct din față'], ['t2', '🤸', 'brațele lateral'], ['t3', '👣', 'pas cu pas, vârful înainte']], 130, { m: 76, cls: 'ingust' }),
];
const OBIECTE = [
  ob('o1', '🎒', 'săculeț pe cap', 140, 120, 80), ob('o2', '🏐', 'mingea în mâini', 312, 120, 80), ob('o3', '🧱', 'pășesc peste un cub', 484, 120, 80),
  et('o4', 'peste obiect: ridic genunchiul, privesc din timp', 312, 290, '#bbf7d0', 20),
];
const INTOARCERI = [
  ...rand([['i1', '↱', '90°: un sfert'], ['i2', '↩️', '180°: o jumătate'], ['i3', '🔄', '360°: o tură']], 130, { m: 80 }),
  et('i4', 'pe vârfuri, brațele lateral, apoi privesc înainte', 312, 290, '#bbf7d0', 20),
];
const LATERAL = [
  ob('l1', '➡️', 'mă deplasez lateral', 130, 120, 80),
  et('l2', 'stângul trece prin față', 400, 90, '#fde68a', 20),
  et('l3', 'dreptul pășește lateral', 400, 150, '#ffffff', 20),
  et('l4', 'stângul trece prin spate', 400, 210, '#fde68a', 20),
  et('l5', 'pas încrucișat', 312, 300, '#bfdbfe', 24),
];
const TEMPO = coloanaCuv([
  ['p1', 'uniform moderat: aceeași viteză, ușor'],
  ['p2', 'variabil: încet ➜ repede ➜ încet'],
  ['p3', 'accelerat: tot mai repede'],
], 90, { m: 22, bg: '#bfdbfe' }, 80);
const PARTENER = [
  ob('r1', '🧑‍🤝‍🧑', 'cu partenerul: în același ritm', 170, 130, 84),
  ob('r2', '🏃', 'cu adversarul: urmărire, ferire', 454, 130, 84),
  et('r3', 'la schimbarea direcției: pași mărunți, genunchii îndoiți', 312, 290, '#bbf7d0', 18),
];
const ADANCIME = coloanaCuv([
  ['a1', '1. pe marginea băncii, genunchii îndoiți'],
  ['a2', '2. desprinderea: pe ambele picioare sau pe unul'],
  ['a3', '3. zborul: brațele înainte-sus'],
  ['a4', '4. aterizarea: pe ambele, genunchii îndoiți'],
], 70, { m: 20, bg: '#fde68a' }, 70);
const ATERIZARE = [
  ob('z1', '🦶', 'întâi vârfurile, apoi toată talpa', 110, 120, 76),
  ob('z2', '🦵', 'genunchii îndoiți, spre vârfuri', 312, 120, 76),
  ob('z3', '🙌', 'brațele înainte', 514, 120, 76),
  et('z4', 'pe saltea, la sală, cu profesorul', 312, 290, '#fecdd3', 21),
];
const COARDA = [
  ob('c1', '🪢', 'calci la mijloc: mânerele la subraț', 130, 130, 84),
  et('c2', 'rotesc din încheieturi, coatele lângă corp', 400, 90, '#bbf7d0', 18),
  et('c3', 'sărituri mici, pe pingele', 400, 150, '#bbf7d0', 18),
  et('c4', 'pe ambele · alternativ · pe un picior', 400, 210, '#bbf7d0', 18),
  et('c5', 'coarda lungă: rotită de doi colegi', 312, 300, '#bfdbfe', 20),
];
const CAPCANE = coloanaCuv([
  ['x1', 'pe bancă privesc la picioare'],
  ['x2', 'brațele lipite de corp'],
  ['x3', 'aterizez cu picioarele drepte'],
  ['x4', 'genunchii se strâng spre interior'],
  ['x5', 'sar de pe pat, scaun sau scări'],
  ['x6', 'coarda prea lungă, sărituri prea mari'],
], 45, { m: 21, bg: '#fecdd3' }, 54);
const PARCURS = [
  et('pc', 'Parcursul aplicativ, la ora de sport', 312, 30, '#ffffff', 21),
  ...coloanaCuv([
    ['q1', '1. mers în zigzag, cu mingea în mâini'],
    ['q2', '2. pe bancă: peste un cub, întoarcere 180°'],
    ['q3', '3. săritură în adâncime, pe saltea'],
    ['q4', '4. alergare laterală cu pas încrucișat'],
    ['q5', '5. zece sărituri la coardă'],
  ], 85, { m: 20, bg: '#fde68a' }, 54),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu și ador să țopăi. Azi mergem mai departe cu mersul, alergarea și săritura: schimbăm direcția, mergem în echilibru pe bancă, alergăm lateral și învățăm săritura în adâncime și la coardă.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Ne amintim: la mers, un picior atinge mereu solul. La alergare există faza de zbor, când niciun picior nu atinge solul. Săritura are patru faze: elanul, bătaia, zborul și aterizarea.', s: { obiecte: STIUTE } },
  { c: 'B', q: { text: 'Ce are alergarea, dar mersul nu are?', var: ['faza de zbor', 'brațele în mișcare', 'privirea înainte'], corect: 'faza de zbor', bine: 'Corect! O clipă, niciun picior nu atinge solul.', rau: 'Și la mers mișcăm brațele și privim înainte. Doar alergarea are faza de zbor.' }, s: { obiecte: cu(STIUTE, 'k2', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Săritura în adâncime? Adică în apă?' },
  { c: 'B', poza: 'arata', t: 'Nu! Adică de sus în jos: de pe o bancă joasă sau de pe o ladă de gimnastică, pe saltea. O facem doar la sală, cu profesorul alături.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Mersul îl combinăm cu alte acțiuni: mergem și batem din palme, mergem și aruncăm mingea în sus și o prindem. Mergem și cu schimbarea direcției, la semnal sau pe după jaloane. Întâi întorci privirea, apoi corpul, ca să nu te ciocnești de colegi.', s: { obiecte: MERS } },
  { c: 'B', poza: 'arata', t: 'Deplasarea în echilibru o facem pe suprafețe înguste, tot mai înalte: o linie pe sol, apoi banca de gimnastică, apoi banca întoarsă, care e mai îngustă. Treci la treapta următoare doar când cea de dinainte îți iese sigur.', s: { obiecte: ECHILIBRU } },
  { c: 'B', poza: 'arata', t: 'Cum mergi pe bancă: privirea înainte, pe un punct de la capătul ei, nu la picioare. Brațele lateral, ca la echilibristul de pe sârmă. Pas cu pas, cu vârful piciorului înainte.', s: { obiecte: TEHNICA } },
  { c: 'B', q: { text: 'Mergi pe banca de gimnastică. Unde privești?', var: ['înainte, pe un punct de la capăt', 'la picioare', 'la colegii din spate'], corect: 'înainte, pe un punct de la capăt', bine: 'Corect! Privirea înainte ține corpul drept și echilibrat.', rau: 'Când privești la picioare, corpul se apleacă și pierzi echilibrul. Privești înainte, pe un punct fix.' }, s: { obiecte: cu(TEHNICA, 't1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe bancă mergem și cu obiecte: un săculeț pe cap sau mingea în mâini. Când pășim peste un obiect, ca un cub de burete, îl privim din timp și ridicăm genunchiul mai sus.', s: { obiecte: OBIECTE } },
  { c: 'B', poza: 'arata', t: 'Și ne întoarcem. Nouăzeci de grade înseamnă un sfert de tură. O sută optzeci de grade, o jumătate: ajungi cu fața în partea opusă. Trei sute șaizeci de grade, o tură întreagă. Ne întoarcem pe vârfuri, cu brațele lateral, apoi privim iar înainte.', s: { obiecte: INTOARCERI } },
  { c: 'B', q: { text: 'Te întorci 180°. Încotro privești acum?', rostit: 'Te întorci o sută optzeci de grade. Încotro privești acum?', var: ['în partea opusă', 'tot înainte', 'spre dreapta'], corect: 'în partea opusă', bine: 'Bravo! O jumătate de tură te întoarce cu fața în partea opusă.', rau: 'O sută optzeci de grade e o jumătate de tură, deci ajungi cu fața în partea opusă.' }, s: { obiecte: cu(INTOARCERI, 'i2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Alergarea laterală cu pas încrucișat: te deplasezi într-o parte, cu umerii spre înainte. Când mergi spre dreapta, piciorul stâng trece o dată prin fața dreptului, o dată prin spatele lui, iar dreptul pășește mereu lateral.', s: { obiecte: LATERAL } },
  { c: 'B', poza: 'arata', t: 'Alergăm în tempouri diferite. Uniform moderat: aceeași viteză, ușoară, ca la alergarea de durată. Variabil: încet, apoi repede, apoi iar încet. Accelerat: pornim încet și alergăm tot mai repede.', s: { obiecte: TEMPO } },
  { c: 'B', q: { text: 'Pornești încet și alergi tot mai repede, până la linie. Ce tempo este?', var: ['accelerat', 'uniform', 'variabil'], corect: 'accelerat', bine: 'Corect! Viteza crește treptat: tempo accelerat.', rau: 'Uniform înseamnă aceeași viteză; variabil, schimbată de mai multe ori. Tot mai repede înseamnă accelerat.' }, s: { obiecte: cu(TEMPO, 'p3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Alergăm și cu alții. Cu un partener, cot la cot, în același ritm. Cu un adversar, în jocuri de urmărire, ne ferim schimbând direcția. Înainte de schimbare facem pași mărunți și coborâm puțin, cu genunchii îndoiți.', s: { obiecte: PARTENER } },
  { c: 'B', poza: 'arata', t: 'Săritura în adâncime: stai pe marginea băncii, cu genunchii ușor îndoiți. Te desprinzi de pe ambele picioare sau de pe unul, zbori cu brațele înainte și sus și aterizezi pe saltea, pe ambele picioare.', s: { obiecte: ADANCIME } },
  { c: 'B', poza: 'arata', t: 'Aterizarea e cea mai importantă. Atingi întâi cu vârfurile, apoi cu toată talpa. Genunchii se îndoaie ca un arc, pe direcția vârfurilor. Brațele înainte, ca să nu cazi pe spate. Asta se numește amortizare.', s: { obiecte: ATERIZARE } },
  { c: 'B', q: { text: 'Cum aterizezi după săritura în adâncime?', var: ['pe ambele picioare, cu genunchii îndoiți', 'cu picioarele drepte', 'pe călcâie, țepeni'], corect: 'pe ambele picioare, cu genunchii îndoiți', bine: 'Corect! Genunchii îndoiți amortizează aterizarea, ca un arc.', rau: 'Cu picioarele drepte, șocul ajunge în genunchi și în spate. Aterizăm pe ambele, cu genunchii îndoiți.' }, s: { obiecte: ATERIZARE } },
  { c: 'B', poza: 'arata', t: 'Săritura la coardă. Coarda potrivită: calci la mijlocul ei, iar mânerele ajung la subraț. O rotești din încheieturi, cu coatele lângă corp, și sari mic, pe pingele: pe ambele picioare, alternativ sau pe un picior. La coarda lungă, rotită de doi colegi, intri imediat după ce coarda atinge solul.', s: { obiecte: COARDA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Ridică-te, cu loc liber în jur, și încearcă pasul încrucișat, încet, la pas: patru pași spre dreapta, apoi patru spre stânga. Spune în gând: prin față, lateral, prin spate, lateral.', s: { obiecte: LATERAL } },
  { c: 'C', poza: 'gandeste', t: 'Spre stânga m-am încurcat: nu mai știam care picior trece.' },
  { c: 'B', poza: 'arata', t: 'Spre stânga se schimbă rolurile: piciorul drept trece prin față și prin spate, iar stângul pășește lateral. Încet întâi, apoi tot mai iute. Așa se învață orice mișcare nouă.' },
  { c: 'B', q: { text: 'Câte întoarceri de 90° fac o tură întreagă, de 360°?', rostit: 'Câte întoarceri de nouăzeci de grade fac o tură întreagă, de trei sute șaizeci de grade?', var: [4, 2, 3], corect: 4, bine: 'Corect! Patru sferturi fac o tură întreagă.', rau: 'Nouăzeci de grade e un sfert de tură. Patru sferturi fac o tură.' }, s: { obiecte: INTOARCERI } },
  { c: 'B', poza: 'arata', t: 'Acum, fără să sari, arată poziția de aterizare: picioarele depărtate cât umerii, genunchii îndoiți spre vârfuri, brațele înainte, privirea înainte. Ține-o cât numeri rar până la cinci.', s: { obiecte: ATERIZARE } },
  { c: 'C', poza: 'bucuros', t: 'Am stat ca un arc gata să se destindă!' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele. Pe bancă: prima, privim la picioare și corpul se apleacă după privire. A doua, ținem brațele lipite de corp, deși ele ne ajută la echilibru.', s: { obiecte: cu(CAPCANE, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La aterizare: a treia, aterizăm cu picioarele drepte, iar șocul ajunge în genunchi și în spate. A patra, genunchii se strâng spre interior. Ei merg mereu pe direcția vârfurilor.', s: { obiecte: cu(CAPCANE, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ana aterizează cu genunchii strânși unul spre celălalt. Ce îi spui?', var: ['genunchii spre vârfurile picioarelor', 'e bine așa', 'să aterizeze cu picioarele drepte'], corect: 'genunchii spre vârfurile picioarelor', bine: 'Bravo! Așa genunchii rămân stabili și protejați.', rau: 'Genunchii strânși spre interior se pot răsuci. Ei merg pe direcția vârfurilor, iar aterizarea cu picioarele drepte e și mai riscantă.' }, s: { obiecte: cu(CAPCANE, 'x4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A cincea: sărim acasă de pe pat, de pe scaun sau de pe scări. Săritura în adâncime se face doar la sală, pe saltea. A șasea: coarda prea lungă se agață, iar săriturile prea mari ne obosesc repede.', s: { obiecte: cu(CAPCANE, ['x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Fratele tău mic vrea să sară de pe pat, ca la sport. Ce îi spui?', var: ['săritura în adâncime se face la sală, pe saltea', 'să sară de mai sus', 'să sară cu picioarele drepte'], corect: 'săritura în adâncime se face la sală, pe saltea', bine: 'Corect! Acolo e salteaua și e profesorul alături.', rau: 'Patul nu e un loc sigur pentru sărituri. Ele se fac la sală, pe saltea, cu profesorul.' }, s: { obiecte: cu(CAPCANE, 'x5', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm! La ora de sport, profesorul a pregătit un parcurs aplicativ, după încălzire. Îl citim pas cu pas.', s: { obiecte: PARCURS } },
  { c: 'B', q: { text: 'La stația a doua, pe bancă, pășești peste un cub. Ce faci?', var: ['privesc din timp și ridic genunchiul', 'sar peste cub', 'închid ochii'], corect: 'privesc din timp și ridic genunchiul', bine: 'Bravo! Pășești peste el liniștit, în echilibru.', rau: 'Pe bancă nu sărim. Privim obstacolul din timp și ridicăm genunchiul mai sus.' }, s: { obiecte: cu(PARCURS, 'q2', { lumina: true }) } },
  { c: 'B', q: { text: 'La stația a treia, ce ai pe sol, unde aterizezi?', var: ['o saltea', 'podeaua goală', 'o minge'], corect: 'o saltea', bine: 'Corect! Salteaua face aterizarea mai moale și mai sigură.', rau: 'Săritura în adâncime se face mereu pe saltea.' }, s: { obiecte: cu(PARCURS, 'q3', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și în jocul de șotron folosim ce am învățat?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Sari pe un picior în căsuțele simple și pe ambele în cele duble, cu aterizare elastică. Te întorci la capăt, cu o jumătate de tură, și te uiți din timp unde e piatra. Pe teren drept, departe de mașini.' },
  { c: 'B', poza: 'arata', t: 'Și nu uita: înainte de sărituri, încălzirea. După efort, apă și câteva minute de mers liniștit. Dacă te doare ceva, te oprești și spui profesorului.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat despre mers, alergare și săritură.', s: { obiecte: [], card: { titlu: '⭐ Mers, alergare, săritură', randuri: ['La schimbarea direcției: întâi privirea, apoi corpul.', 'Pe bancă: privirea înainte, brațele lateral; doar la sală.', 'Întoarceri: un sfert de tură, o jumătate, o tură întreagă.', 'Pas încrucișat: piciorul trece prin față, apoi prin spate.', 'Tempo uniform, variabil, accelerat; cu partener, în același ritm.', 'Aterizarea: pe ambele, pe vârfuri apoi pe talpă, genunchii îndoiți.', 'Coarda: mânerele la subraț, sărituri mici, pe pingele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pe bancă privim înainte, cu brațele lateral. La pasul încrucișat piciorul trece prin față și prin spate. Aterizăm pe ambele picioare, cu genunchii îndoiți, pe saltea, la sală.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum ții brațele când mergi pe banca de gimnastică?', null, 'lateral', ['lipite de corp', 'la spate'], 'Brațele lateral te ajută ca prăjina echilibristului.'),
    b('Alergi tot timpul cu aceeași viteză, ușor. Ce tempo este?', null, 'uniform moderat', ['accelerat', 'variabil'], 'Aceeași viteză înseamnă tempo uniform.'),
    b('Unde aterizezi la săritura în adâncime?', null, 'pe saltea', ['pe podeaua goală', 'pe bancă'], 'Salteaua face aterizarea sigură.'),
    // mediu
    e('Ce întorci întâi când schimbi direcția din mers?', null, 'privirea', ['picioarele', 'nimic'], 'Privești încotro vei merge, ca să nu te ciocnești.'),
    e('O întoarcere de 90° înseamnă...', 'O întoarcere de nouăzeci de grade înseamnă...', 'un sfert de tură', ['o jumătate de tură', 'o tură întreagă'], 'Nouăzeci de grade e un sfert dintr-o tură.'),
    e('Încet, repede, apoi iar încet. Ce tempo este?', null, 'variabil', ['uniform', 'accelerat'], 'Viteza se schimbă de mai multe ori: tempo variabil.'),
    e('La aterizare atingi solul întâi cu...', null, 'vârfurile, apoi toată talpa', ['călcâiele', 'genunchii'], 'Vârfurile, apoi talpa, iar genunchii se îndoaie: aterizare amortizată.'),
    e('Cum știi că o coardă are lungimea potrivită?', null, 'calci la mijloc, mânerele ajung la subraț', ['atinge tavanul', 'mânerele ajung la genunchi'], 'Mânerele la subraț: coarda nu e nici prea lungă, nici prea scurtă.'),
    // de gândire
    e('Faci două întoarceri de 180°, una după alta. Încotro privești?', 'Faci două întoarceri de o sută optzeci de grade, una după alta. Încotro privești?', 'tot înainte, ca la început', ['în partea opusă', 'spre dreapta'], 'Două jumătăți fac o tură întreagă: revii cu fața unde erai.'),
    e('La pasul încrucișat spre stânga, care picior trece prin față și prin spate?', null, 'dreptul', ['stângul', 'niciunul'], 'Spre stânga, piciorul drept încrucișează, iar stângul pășește lateral.'),
  ];
}
