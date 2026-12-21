// Educație fizică, clasa a IV-a (varianta Completă / integrală): toată lecția despre mers, alergare și săritură. Ce știm
// deja (mersul corect, faza de zbor, cele patru faze ale săriturii, piciorul de bătaie). Mersul combinat cu alte acțiuni
// și mersul cu schimbarea direcției (la semnal, pe după jaloane; întâi privirea). Deplasarea în echilibru pe suprafețe
// înguste și înălțate progresiv (linie, bancă, bancă întoarsă), cu purtare de obiecte, cu pășire peste obiecte și cu
// întoarceri de 90°, 180°, 360°, doar la sală, cu profesorul. Alergarea laterală cu pas încrucișat; tempo uniform
// moderat, variabil, accelerat; schimbările de direcție; alergarea cu partener și cu adversar. Săritura în adâncime de pe
// suprafețe înălțate (fazele, desprinderea pe unul sau pe ambele picioare, aterizarea amortizată pe saltea). Săritura la
// coardă (lungimea corzii, tehnica, variantele, coarda lungă). Capcane; aplicăm: parcursul aplicativ și Șotronul; fișa.
// Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-mers-alergare-saritura-integral', baza: 'cl4-sport-mers-alergare-saritura', titlu: 'Mers cu schimbări de direcție, deplasări în echilibru, alergare și săritură în adâncime', icon: '🦘', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/sotron/', programa: ['4-educatie-fizica-mers-alergare-saritura'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Mersul combinat și schimbarea direcției', 'Deplasarea în echilibru', 'Alergarea: laterală, tempo, partener', 'Săritura în adâncime', 'Săritura la coardă', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const START = [...rand([['s1', '🚶', 'mersul'], ['s2', '🏃', 'alergarea'], ['s3', '🦘', 'săritura']], 130, { m: 90 }), et('s4', 'azi: direcții, echilibru, săritura în adâncime', 312, 290, '#fde68a', 20)];
const STIUTE = [
  et('k0', 'mers corect: călcâi ➜ vârf, brațele opus picioarelor', 312, 50, '#bfdbfe', 19),
  et('k1', 'mers: mereu un picior pe sol', 312, 115, '#bfdbfe', 21),
  et('k2', 'alergare: are fază de zbor', 312, 180, '#bfdbfe', 21),
  et('k3', 'săritura: elan · bătaie · zbor · aterizare', 312, 260, '#fde68a', 21),
  et('k4', 'piciorul de bătaie: cel de pe care mă desprind', 312, 320, '#ffffff', 19),
];
const MERS = [
  ...rand([['m1', '👏', 'mers cu bătăi din palme'], ['m2', '⚽', 'mers cu aruncare și prindere'], ['m3', '📦', 'mers cu un obiect purtat']], 120, { m: 76, cls: 'ingust' }),
  et('m4', 'mersul combinat: mers + încă o acțiune', 312, 290, '#fde68a', 21),
];
const DIRECTIE = [
  ...rand([['d1', '📣', 'la semnal'], ['d2', '🔺', 'pe după jaloane'], ['d3', '〰️', 'în zigzag, în cerc']], 120, { m: 76 }),
  et('d4', 'întâi privirea și umerii, apoi pașii', 312, 260, '#bbf7d0', 21),
  et('d5', 'încetinesc puțin înainte de întoarcere', 312, 320, '#bbf7d0', 21),
];
const ECHILIBRU = coloanaCuv([
  ['e1', '1. o linie pe sol'],
  ['e2', '2. banca de gimnastică'],
  ['e3', '3. banca întoarsă, mai îngustă'],
  ['e4', 'înălțate progresiv: treaptă cu treaptă'],
  ['e5', 'doar la sală, cu profesorul alături'],
], 50, { m: 21, bg: '#bfdbfe' }, 64);
const TEHNICA = [
  ...rand([['t1', '👀', 'privirea pe un punct din față'], ['t2', '🤸', 'brațele lateral'], ['t3', '👣', 'pas cu pas, vârful înainte']], 130, { m: 76, cls: 'ingust' }),
  et('t4', 'mă dezechilibrez: cobor cu un pas, pe saltea', 312, 300, '#fecdd3', 20),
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
  et('z4', 'amortizarea: corpul se înmoaie ca un arc', 312, 290, '#bbf7d0', 21),
];
const SIGURANTA = [
  ob('g1', '🟦', 'saltea la aterizare', 110, 120, 76), ob('g2', '🪵', 'bancă joasă, la sală', 312, 120, 76), ob('g3', '🧑‍🏫', 'profesorul alături', 514, 120, 76),
  et('g4', 'câte unul, după ce colegul a plecat de pe saltea', 312, 260, '#bbf7d0', 19),
  et('g5', 'acasă: nu de pe pat, scaun, scări', 312, 320, '#fecdd3', 21),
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu și ador să țopăi. Azi facem toată lecția despre mers, alergare și săritură: schimbăm direcția, mergem în echilibru pe bancă, alergăm lateral și în tempouri diferite, învățăm săritura în adâncime și săritura la coardă.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Săritura în adâncime? Adică în apă?' },
  { c: 'B', poza: 'arata', t: 'Nu! Adică de sus în jos: de pe o bancă joasă sau de pe o ladă de gimnastică, pe saltea. O facem doar la sală, cu profesorul alături.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce știm deja? La mersul corect, talpa se așază de pe călcâi pe vârf, iar brațele se mișcă opus picioarelor. La mers, un picior atinge mereu solul. La alergare există faza de zbor, când niciun picior nu atinge solul.', s: { obiecte: cu(STIUTE, ['k0', 'k1', 'k2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Săritura are patru faze: elanul, bătaia, zborul și aterizarea. Piciorul de pe care ne desprindem se numește piciorul de bătaie.', s: { obiecte: cu(STIUTE, ['k3', 'k4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce are alergarea, dar mersul nu are?', var: ['faza de zbor', 'brațele în mișcare', 'privirea înainte'], corect: 'faza de zbor', bine: 'Corect! O clipă, niciun picior nu atinge solul.', rau: 'Și la mers mișcăm brațele și privim înainte. Doar alergarea are faza de zbor.' }, s: { obiecte: STIUTE } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra mergem mai departe: mersul combinat și cu schimbări de direcție, echilibrul pe suprafețe tot mai înalte, alergări noi, săritura în adâncime și săritura la coardă.' },

  // Mersul combinat și schimbarea direcției
  { cap: 2, c: 'B', poza: 'arata', t: 'Mersul combinat înseamnă mers plus încă o acțiune: mergem și batem din palme, mergem și aruncăm mingea în sus și o prindem, mergem purtând un obiect. Picioarele își păstrează ritmul, iar mâinile fac altceva.', s: { obiecte: MERS } },
  { c: 'B', poza: 'arata', t: 'Mersul cu schimbarea direcției: la semnal, pe după jaloane, în zigzag sau în cerc. Încetinești puțin, întorci întâi privirea și umerii, apoi pașii.', s: { obiecte: DIRECTIE } },
  { c: 'C', poza: 'gandeste', t: 'De ce trebuie să întorc întâi privirea?' },
  { c: 'B', poza: 'arata', t: 'Ca să vezi încotro mergi și să nu te ciocnești de un coleg. Corpul urmează privirea, așa că întoarcerea iese mai lină.', s: { obiecte: cu(DIRECTIE, 'd4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce întorci întâi când schimbi direcția din mers?', var: ['privirea', 'picioarele', 'nimic'], corect: 'privirea', bine: 'Bravo! Privirea arată drumul, corpul o urmează.', rau: 'Dacă întorci întâi picioarele, nu vezi încotro mergi. Întorci întâi privirea.' }, s: { obiecte: DIRECTIE } },

  // Deplasarea în echilibru
  { cap: 3, c: 'B', poza: 'arata', t: 'Deplasarea în echilibru o facem pe suprafețe înguste, înălțate progresiv, adică treaptă cu treaptă: o linie pe sol, apoi banca de gimnastică, apoi banca întoarsă, care e mai îngustă. Treci mai departe doar când treapta de dinainte îți iese sigur.', s: { obiecte: ECHILIBRU } },
  { c: 'B', poza: 'arata', t: 'Pe bancă mergem doar la sală, câte unul, cu profesorul alături și cu saltele pe lângă. Acasă exersăm doar pe o linie de pe podea.', s: { obiecte: cu(ECHILIBRU, 'e5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cum mergi pe bancă: privirea înainte, pe un punct de la capătul ei, nu la picioare. Brațele lateral, ca la echilibristul de pe sârmă. Pas cu pas, cu vârful piciorului înainte. Dacă te dezechilibrezi, cobori cu un pas pe saltea.', s: { obiecte: TEHNICA } },
  { c: 'B', q: { text: 'Mergi pe banca de gimnastică. Unde privești?', var: ['înainte, pe un punct de la capăt', 'la picioare', 'la colegii din spate'], corect: 'înainte, pe un punct de la capăt', bine: 'Corect! Privirea înainte ține corpul drept și echilibrat.', rau: 'Când privești la picioare, corpul se apleacă și pierzi echilibrul. Privești înainte, pe un punct fix.' }, s: { obiecte: cu(TEHNICA, 't1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe bancă mergem și cu obiecte: un săculeț pe cap, care ne ține capul drept, sau mingea în mâini. Când pășim peste un obiect, ca un cub de burete, îl privim din timp și ridicăm genunchiul mai sus.', s: { obiecte: OBIECTE } },
  { c: 'B', poza: 'arata', t: 'Și ne întoarcem. Nouăzeci de grade înseamnă un sfert de tură. O sută optzeci de grade, o jumătate: ajungi cu fața în partea opusă. Trei sute șaizeci de grade, o tură întreagă: revii cu fața unde erai.', s: { obiecte: INTOARCERI } },
  { c: 'B', poza: 'arata', t: 'Ne întoarcem pe vârfurile ambelor picioare, cu brațele lateral, apoi fixăm iar privirea în față, înainte de primul pas.', s: { obiecte: cu(INTOARCERI, 'i4', { lumina: true }) } },
  { c: 'B', q: { text: 'Te întorci 180°. Încotro privești acum?', rostit: 'Te întorci o sută optzeci de grade. Încotro privești acum?', var: ['în partea opusă', 'tot înainte', 'spre dreapta'], corect: 'în partea opusă', bine: 'Bravo! O jumătate de tură te întoarce cu fața în partea opusă.', rau: 'O sută optzeci de grade e o jumătate de tură, deci ajungi cu fața în partea opusă.' }, s: { obiecte: cu(INTOARCERI, 'i2', { lumina: true }) } },
  { c: 'B', q: { text: 'Câte întoarceri de 90° fac o tură întreagă, de 360°?', rostit: 'Câte întoarceri de nouăzeci de grade fac o tură întreagă, de trei sute șaizeci de grade?', var: [4, 2, 3], corect: 4, bine: 'Corect! Patru sferturi fac o tură întreagă.', rau: 'Nouăzeci de grade e un sfert de tură. Patru sferturi fac o tură.' }, s: { obiecte: INTOARCERI } },

  // Alergarea: laterală, tempo, partener
  { cap: 4, c: 'B', poza: 'arata', t: 'Alergarea laterală cu pas încrucișat: te deplasezi într-o parte, cu umerii spre înainte. Când mergi spre dreapta, piciorul stâng trece o dată prin fața dreptului, o dată prin spatele lui, iar dreptul pășește mereu lateral.', s: { obiecte: LATERAL } },
  { c: 'B', poza: 'arata', t: 'Ridică-te, cu loc liber în jur, și încearcă încet, la pas: patru pași spre dreapta, apoi patru spre stânga. Spune în gând: prin față, lateral, prin spate, lateral.', s: { obiecte: LATERAL } },
  { c: 'C', poza: 'gandeste', t: 'Spre stânga m-am încurcat: nu mai știam care picior trece.' },
  { c: 'B', poza: 'arata', t: 'Spre stânga se schimbă rolurile: piciorul drept încrucișează, iar stângul pășește lateral. Încet întâi, apoi tot mai iute.' },
  { c: 'B', poza: 'arata', t: 'Alergăm în tempouri diferite. Uniform moderat: aceeași viteză, ușoară, ca la alergarea de durată. Variabil: încet, apoi repede, apoi iar încet. Accelerat: pornim încet și alergăm tot mai repede.', s: { obiecte: TEMPO } },
  { c: 'B', q: { text: 'Pornești încet și alergi tot mai repede, până la linie. Ce tempo este?', var: ['accelerat', 'uniform', 'variabil'], corect: 'accelerat', bine: 'Corect! Viteza crește treptat: tempo accelerat.', rau: 'Uniform înseamnă aceeași viteză; variabil, schimbată de mai multe ori. Tot mai repede înseamnă accelerat.' }, s: { obiecte: cu(TEMPO, 'p3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Alergăm și cu alții. Cu un partener, cot la cot, în același ritm. Cu un adversar, în jocuri de urmărire, ne ferim schimbând direcția. Înainte de schimbare facem pași mărunți și coborâm puțin, cu genunchii îndoiți.', s: { obiecte: PARTENER } },
  { c: 'B', q: { text: 'Alergi cot la cot cu un partener. Ce e important?', var: ['să păstrăm același ritm', 'să-l depășesc mereu', 'să-l împing'], corect: 'să păstrăm același ritm', bine: 'Bravo! Împreună, în același ritm, ca o echipă.', rau: 'Alergarea în pereche cere potrivirea ritmului. Nu ne întrecem și nu ne împingem.' }, s: { obiecte: cu(PARTENER, 'r1', { lumina: true }) } },

  // Săritura în adâncime
  { cap: 5, c: 'B', poza: 'arata', t: 'Săritura în adâncime se face de pe o suprafață înălțată, de pe banca de gimnastică sau de pe o ladă joasă, pe saltea. Ea ne învață să aterizăm corect, lucru de folos în multe jocuri.', s: { obiecte: SIGURANTA } },
  { c: 'B', poza: 'arata', t: 'Fazele ei: stai pe marginea băncii, cu genunchii ușor îndoiți. Te desprinzi de pe ambele picioare sau de pe unul. Zbori cu brațele înainte și sus. Aterizezi pe saltea, pe ambele picioare.', s: { obiecte: ADANCIME } },
  { c: 'B', poza: 'arata', t: 'Aterizarea e cea mai importantă. Atingi întâi cu vârfurile, apoi cu toată talpa. Genunchii se îndoaie ca un arc, pe direcția vârfurilor. Brațele înainte, ca să nu cazi pe spate. Asta se numește amortizare.', s: { obiecte: ATERIZARE } },
  { c: 'B', q: { text: 'Cum aterizezi după săritura în adâncime?', var: ['pe ambele picioare, cu genunchii îndoiți', 'cu picioarele drepte', 'pe călcâie, țepeni'], corect: 'pe ambele picioare, cu genunchii îndoiți', bine: 'Corect! Genunchii îndoiți amortizează aterizarea, ca un arc.', rau: 'Cu picioarele drepte, șocul ajunge în genunchi și în spate. Aterizăm pe ambele, cu genunchii îndoiți.' }, s: { obiecte: ATERIZARE } },
  { c: 'B', poza: 'arata', t: 'Acum, fără să sari, arată poziția de aterizare: picioarele depărtate cât umerii, genunchii îndoiți spre vârfuri, brațele înainte, privirea înainte. Ține-o cât numeri rar până la cinci.', s: { obiecte: cu(ATERIZARE, 'z4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Siguranța: săritura în adâncime se face doar la sală, de pe o bancă joasă sau o ladă joasă, pe saltea, cu profesorul alături. Sărim câte unul, după ce colegul a plecat de pe saltea. Acasă nu sărim de pe pat, de pe scaun sau de pe scări.', s: { obiecte: SIGURANTA } },
  { c: 'B', q: { text: 'Când sari de pe bancă, la rândul tău?', var: ['după ce colegul a plecat de pe saltea', 'imediat după el, ca să câștigăm timp', 'deodată cu el'], corect: 'după ce colegul a plecat de pe saltea', bine: 'Bravo! Salteaua trebuie să fie liberă.', rau: 'Dacă sari când colegul e încă pe saltea, puteți cădea unul peste altul. Aștepți să plece.' }, s: { obiecte: cu(SIGURANTA, 'g4', { lumina: true }) } },

  // Săritura la coardă
  { cap: 6, c: 'B', poza: 'arata', t: 'Săritura la coardă. Întâi alegem coarda potrivită: calci la mijlocul ei, iar mânerele ajung la subraț. Coarda prea lungă se târăște și se încurcă, cea prea scurtă se agață de picioare.', s: { obiecte: cu(COARDA, 'c1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O rotești din încheieturi, cu coatele lângă corp. Sari mic, pe pingele, cu genunchii ușor îndoiți: doar cât să treacă coarda. Sari pe ambele picioare, alternativ, ca în pas alergător, sau pe un picior.', s: { obiecte: cu(COARDA, ['c2', 'c3', 'c4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La coarda lungă, doi colegi o rotesc în același ritm. Intri imediat după ce coarda atinge solul, sari în ritmul ei, apoi ieși, tot în ritmul ei.', s: { obiecte: cu(COARDA, 'c5', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum știi că o coardă are lungimea potrivită?', var: ['calci la mijloc, mânerele ajung la subraț', 'atinge tavanul', 'mânerele ajung la genunchi'], corect: 'calci la mijloc, mânerele ajung la subraț', bine: 'Corect! Nici prea lungă, nici prea scurtă.', rau: 'Măsurăm coarda așa: călcăm la mijloc și ridicăm mânerele. Ele trebuie să ajungă la subraț.' }, s: { obiecte: COARDA } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum capcanele. Pe bancă: privim la picioare și corpul se apleacă după privire; ținem brațele lipite de corp. La aterizare: picioarele drepte, iar șocul ajunge în genunchi și în spate.', s: { obiecte: cu(CAPCANE, ['x1', 'x2', 'x3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi: genunchii se strâng spre interior la aterizare. Sărim acasă de pe pat, de pe scaun sau de pe scări. Și alegem o coardă prea lungă sau sărim prea sus, iar asta ne obosește repede.', s: { obiecte: cu(CAPCANE, ['x4', 'x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Fratele tău mic vrea să sară de pe pat, ca la sport. Ce îi spui?', var: ['săritura în adâncime se face la sală, pe saltea', 'să sară de mai sus', 'să sară cu picioarele drepte'], corect: 'săritura în adâncime se face la sală, pe saltea', bine: 'Corect! Acolo e salteaua și e profesorul alături.', rau: 'Patul nu e un loc sigur pentru sărituri. Ele se fac la sală, pe saltea, cu profesorul.' }, s: { obiecte: cu(CAPCANE, 'x5', { lumina: true }) } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Aplicăm! La ora de sport, după încălzire, profesorul a pregătit un parcurs aplicativ. Îl citim pas cu pas.', s: { obiecte: PARCURS } },
  { c: 'B', q: { text: 'La stația a doua, pe bancă, pășești peste un cub. Ce faci?', var: ['privesc din timp și ridic genunchiul', 'sar peste cub', 'închid ochii'], corect: 'privesc din timp și ridic genunchiul', bine: 'Bravo! Pășești peste el liniștit, în echilibru.', rau: 'Pe bancă nu sărim. Privim obstacolul din timp și ridicăm genunchiul mai sus.' }, s: { obiecte: cu(PARCURS, 'q2', { lumina: true }) } },
  { c: 'B', q: { text: 'La stația cu alergarea laterală spre dreapta, ce face piciorul stâng?', var: ['trece prin față și prin spate, pe rând', 'stă pe loc', 'pășește doar lateral'], corect: 'trece prin față și prin spate, pe rând', bine: 'Corect! Asta e pasul încrucișat.', rau: 'Spre dreapta, piciorul stâng încrucișează: o dată prin față, o dată prin spate.' }, s: { obiecte: cu(PARCURS, 'q4', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și în jocul de șotron folosim ce am învățat?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Sari pe un picior în căsuțele simple și pe ambele în cele duble, cu aterizare elastică, și te întorci la capăt cu o jumătate de tură. Pe teren drept, departe de mașini. Iar după efort: apă și câteva minute de mers liniștit.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Mersul combinat: mers plus încă o acțiune; la schimbarea direcției, întâi privirea.', 'Pe bancă: privirea înainte, brațele lateral, pas cu pas; doar la sală.', 'Întoarceri: un sfert de tură, o jumătate, o tură întreagă.', 'Pas încrucișat: piciorul trece prin față, apoi prin spate.', 'Tempo uniform, variabil, accelerat; cu partenerul, în același ritm.', 'Săritura în adâncime: pe saltea; aterizare pe vârfuri, apoi pe talpă, genunchii îndoiți.', 'Coarda: mânerele la subraț, rotită din încheieturi, sărituri mici.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['înălțat progresiv: tot mai sus, treaptă cu treaptă', 'pas încrucișat: un picior trece prin fața și prin spatele celuilalt', 'tempo: viteza cu care alergăm', 'săritura în adâncime: de sus în jos, pe saltea', 'amortizare: aterizare moale, cu genunchii îndoiți'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Mersul combinat înseamnă mers plus încă o acțiune (bătăi din palme, aruncare și prindere, purtarea unui obiect).',
    'La schimbarea direcției încetinim, întoarcem întâi privirea și umerii, apoi pașii.',
    'Pe bancă: privirea înainte, pe un punct fix, brațele lateral, pas cu pas. Pe bancă mergem doar la sală, cu profesorul.',
    'Întoarceri: 90° = un sfert de tură, 180° = o jumătate (cu fața în partea opusă), 360° = o tură întreagă.',
    'Pasul încrucișat: spre dreapta, piciorul stâng trece prin fața și prin spatele dreptului, iar dreptul pășește lateral.',
    'Tempo uniform moderat (aceeași viteză), variabil (se schimbă), accelerat (tot mai repede).',
    'Săritura în adâncime: de pe o bancă joasă, pe saltea; aterizare pe ambele picioare, pe vârfuri apoi pe talpă, cu genunchii îndoiți spre vârfuri.',
    'Coarda potrivită: călcăm la mijloc, mânerele ajung la subraț; o rotim din încheieturi și sărim mic, pe pingele.',
  ],
  cuvinte: [
    { cuvant: 'înălțat progresiv', sens: 'tot mai sus, treaptă cu treaptă' },
    { cuvant: 'pas încrucișat', sens: 'pas lateral în care un picior trece pe rând prin fața și prin spatele celuilalt' },
    { cuvant: 'tempo', sens: 'viteza cu care facem mișcarea (de exemplu, alergarea)' },
    { cuvant: 'săritura în adâncime', sens: 'săritura de sus în jos, de pe o suprafață înălțată, pe saltea' },
    { cuvant: 'amortizare', sens: 'aterizare moale: vârfuri, apoi talpă, genunchii se îndoaie ca un arc' },
  ],
  intrebari: [
    { q: 'Unde privești când mergi pe banca de gimnastică?', r: 'Înainte, pe un punct de la capătul băncii, nu la picioare.' },
    { q: 'Cum aterizezi după săritura în adâncime?', r: 'Pe ambele picioare, întâi pe vârfuri apoi pe toată talpa, cu genunchii îndoiți spre vârfuri și brațele înainte.' },
    { q: 'Cum alegi coarda potrivită?', r: 'Calc la mijlocul ei; mânerele trebuie să ajungă la subraț.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pe bancă privim înainte, cu brațele lateral. La pasul încrucișat piciorul trece prin față și prin spate. Aterizăm pe ambele picioare, cu genunchii îndoiți, pe saltea, la sală.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cum ții brațele când mergi pe banca de gimnastică?', null, 'lateral', ['lipite de corp', 'la spate'], 'Brațele lateral te ajută ca prăjina echilibristului.'),
    e('Alergi tot timpul cu aceeași viteză, ușor. Ce tempo este?', null, 'uniform moderat', ['accelerat', 'variabil'], 'Aceeași viteză înseamnă tempo uniform.'),
    e('Unde aterizezi la săritura în adâncime?', null, 'pe saltea', ['pe podeaua goală', 'pe bancă'], 'Salteaua face aterizarea sigură.'),
    e('Mergi și arunci mingea în sus și o prinzi. Ce fel de mers este?', null, 'mers combinat', ['alergare', 'săritură'], 'Mers plus încă o acțiune: mers combinat.'),
    // mediu
    e('O întoarcere de 90° înseamnă...', 'O întoarcere de nouăzeci de grade înseamnă...', 'un sfert de tură', ['o jumătate de tură', 'o tură întreagă'], 'Nouăzeci de grade e un sfert dintr-o tură.'),
    e('Încet, repede, apoi iar încet. Ce tempo este?', null, 'variabil', ['uniform', 'accelerat'], 'Viteza se schimbă de mai multe ori: tempo variabil.'),
    e('La aterizare atingi solul întâi cu...', null, 'vârfurile, apoi toată talpa', ['călcâiele', 'genunchii'], 'Vârfurile, apoi talpa, iar genunchii se îndoaie: aterizare amortizată.'),
    e('Cum știi că o coardă are lungimea potrivită?', null, 'calci la mijloc, mânerele ajung la subraț', ['atinge tavanul', 'mânerele ajung la genunchi'], 'Mânerele la subraț: coarda nu e nici prea lungă, nici prea scurtă.'),
    e('Coarda o rotești mai ales din...', null, 'încheieturile mâinilor', ['umeri, cu brațele întinse', 'genunchi'], 'Coatele stau lângă corp, iar încheieturile rotesc coarda.'),
    e('Ce faci dacă te dezechilibrezi pe bancă?', null, 'cobor cu un pas, pe saltea', ['mă agăț de un coleg', 'sar departe'], 'Un pas jos, pe saltea, apoi reiei.'),
    // de gândire
    e('Faci două întoarceri de 180°, una după alta. Încotro privești?', 'Faci două întoarceri de o sută optzeci de grade, una după alta. Încotro privești?', 'tot înainte, ca la început', ['în partea opusă', 'spre dreapta'], 'Două jumătăți fac o tură întreagă: revii cu fața unde erai.'),
    e('La pasul încrucișat spre stânga, care picior trece prin față și prin spate?', null, 'dreptul', ['stângul', 'niciunul'], 'Spre stânga, piciorul drept încrucișează, iar stângul pășește lateral.'),
    e('Ana aterizează cu genunchii strânși spre interior. Ce îi spui?', null, 'genunchii spre vârfurile picioarelor', ['e bine așa', 'picioarele drepte'], 'Genunchii merg pe direcția vârfurilor, ca să fie stabili.'),
    e('Colegul e încă pe saltea. Tu ești pe bancă, gata de săritură. Ce faci?', null, 'aștept să plece de pe saltea', ['sar imediat', 'sar lângă el'], 'Sărim câte unul, pe saltea liberă.'),
  ];
}
