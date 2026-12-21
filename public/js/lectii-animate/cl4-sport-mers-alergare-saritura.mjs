// Educație fizică, clasa a IV-a: mersul combinat cu alte acțiuni și cu schimbări de direcție; deplasarea în echilibru
// pe suprafețe înguste, înălțate progresiv (cu obiecte, cu întoarceri de 90°, 180°, 360°, cu pășire peste obiecte), doar
// la sală, cu profesorul; alergarea laterală cu pas încrucișat, în tempo uniform, variabil și accelerat, cu schimbări de
// direcție, cu partener și adversar; săritura în adâncime de pe suprafețe înălțate (aterizarea amortizată, pe saltea,
// cu profesorul) și săritura la coardă. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-mers-alergare-saritura', titlu: 'Mers cu schimbări de direcție, deplasări în echilibru, alergare și săritură în adâncime', icon: '🦘', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/sotron/', programa: ['4-educatie-fizica-mers-alergare-saritura'] };
export const CAPITOLE = ['Pornim', 'Mersul și echilibrul', 'Alergarea', 'Săritura', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const START = [...rand([['s1', '🚶', 'mersul'], ['s2', '🏃', 'alergarea'], ['s3', '🦘', 'săritura']], 130, { m: 90 }), et('s4', 'azi: direcții, echilibru, săritura în adâncime', 312, 290, '#fde68a', 20)];
const MERS = [
  ...rand([['m1', '👏', 'mers cu bătăi din palme'], ['m2', '⚽', 'mers cu mingea în mâini'], ['m3', '↪️', 'mers cu schimbarea direcției']], 120, { m: 76, cls: 'ingust' }),
  et('m4', 'la schimbare: întâi privirea, apoi corpul', 312, 290, '#bbf7d0', 21),
];
const ECHILIBRU = coloanaCuv([
  ['e1', '1. o linie pe sol'],
  ['e2', '2. banca de gimnastică'],
  ['e3', '3. banca întoarsă, mai îngustă'],
  ['e4', 'cu săculeț pe cap · cu întoarceri · peste obiecte'],
  ['e5', 'doar la sală, cu profesorul alături'],
], 50, { m: 21, bg: '#bfdbfe' }, 62);
const TEHNICA = [
  ...rand([['t1', '👀', 'privirea pe un punct din față'], ['t2', '🤸', 'brațele lateral'], ['t3', '👣', 'pas cu pas, vârful înainte']], 130, { m: 76, cls: 'ingust' }),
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
  ['p4', 'cu partener: în același ritm, cot la cot'],
], 70, { m: 21, bg: '#bfdbfe' }, 70);
const ADANCIME = coloanaCuv([
  ['a1', '1. pe marginea băncii, genunchii îndoiți'],
  ['a2', '2. desprinderea: pe ambele picioare sau pe unul'],
  ['a3', '3. zborul: brațele înainte-sus'],
  ['a4', '4. aterizarea: pe ambele, genunchii îndoiți'],
], 70, { m: 20, bg: '#fde68a' }, 70);
const SIGURANTA = [
  ob('g1', '🟦', 'saltea la aterizare', 110, 120, 76), ob('g2', '🪵', 'bancă joasă, la sală', 312, 120, 76), ob('g3', '🧑‍🏫', 'profesorul alături', 514, 120, 76),
  et('g4', 'acasă: nu de pe pat, scaun, scări', 312, 290, '#fecdd3', 21),
];
const COARDA = [
  ob('c1', '🪢', 'calci la mijloc: mânerele la subraț', 130, 130, 84),
  et('c2', 'rotesc din încheieturi, coatele lângă corp', 400, 90, '#bbf7d0', 18),
  et('c3', 'sărituri mici, pe pingele', 400, 150, '#bbf7d0', 18),
  et('c4', 'pe ambele · alternativ · pe un picior', 400, 210, '#bbf7d0', 18),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu și ador să țopăi. Știi deja mersul corect, faza de zbor a alergării și fazele săriturii. Azi mergem mai departe: schimbăm direcția, mergem în echilibru, alergăm lateral și învățăm săritura în adâncime.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Săritura în adâncime? Adică în apă?' },
  { c: 'B', poza: 'arata', t: 'Nu! Adică de sus în jos: de pe o bancă joasă sau de pe o ladă de gimnastică, pe saltea. O facem doar la sală, cu profesorul alături.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mersul îl combinăm cu alte acțiuni: mergem și batem din palme, mergem cu mingea în mâini sau o aruncăm și o prindem din mers. Și schimbăm direcția la semnal sau pe după jaloane: întâi privirea, apoi corpul.', s: { obiecte: MERS } },
  { c: 'B', poza: 'arata', t: 'Deplasarea în echilibru o facem pe suprafețe înguste, tot mai înalte: o linie pe sol, apoi banca de gimnastică, apoi banca întoarsă, mai îngustă. Uneori cu un săculeț pe cap, cu întoarceri sau pășind peste obiecte. Pe bancă, doar la sală, cu profesorul alături.', s: { obiecte: ECHILIBRU } },
  { c: 'B', poza: 'arata', t: 'Cum mergi pe bancă: privirea înainte, pe un punct de la capătul ei, nu la picioare. Brațele lateral, ca la echilibristul de pe sârmă. Pas cu pas, cu vârful piciorului înainte.', s: { obiecte: TEHNICA } },
  { c: 'B', q: { text: 'Mergi pe banca de gimnastică. Unde privești?', var: ['înainte, pe un punct de la capăt', 'la picioare', 'la colegii din spate'], corect: 'înainte, pe un punct de la capăt', bine: 'Corect! Privirea înainte ține corpul drept și echilibrat.', rau: 'Când privești la picioare, corpul se apleacă și pierzi echilibrul. Privești înainte, pe un punct fix.' }, s: { obiecte: cu(TEHNICA, 't1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe bancă ne putem și întoarce. O întoarcere de nouăzeci de grade e un sfert de tură. Una de o sută optzeci de grade e o jumătate: ajungi cu fața în partea opusă. Una de trei sute șaizeci de grade e o tură întreagă.', s: { obiecte: INTOARCERI } },
  { c: 'B', q: { text: 'Te întorci 180°. Încotro privești acum?', rostit: 'Te întorci o sută optzeci de grade. Încotro privești acum?', var: ['în partea opusă', 'tot înainte', 'spre dreapta'], corect: 'în partea opusă', bine: 'Bravo! O jumătate de tură te întoarce cu fața în partea opusă.', rau: 'O sută optzeci de grade e o jumătate de tură, deci ajungi cu fața în partea opusă.' }, s: { obiecte: cu(INTOARCERI, 'i2', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Alergarea laterală cu pas încrucișat: te deplasezi într-o parte, cu umerii spre înainte. Când mergi spre dreapta, piciorul stâng trece o dată prin fața dreptului, o dată prin spatele lui, iar dreptul pășește mereu lateral.', s: { obiecte: LATERAL } },
  { c: 'B', poza: 'arata', t: 'Alergăm și în tempouri diferite. Uniform moderat: aceeași viteză, ușoară. Variabil: încet, apoi repede, apoi iar încet. Accelerat: tot mai repede. Iar cu un partener alergăm în același ritm, cot la cot, sau ne ferim de un adversar.', s: { obiecte: TEMPO } },
  { c: 'B', q: { text: 'Pornești încet și alergi tot mai repede, până la linie. Ce tempo este?', var: ['accelerat', 'uniform', 'variabil'], corect: 'accelerat', bine: 'Corect! Viteza crește treptat: tempo accelerat.', rau: 'Uniform înseamnă aceeași viteză; variabil, schimbată de mai multe ori. Tot mai repede înseamnă accelerat.' }, s: { obiecte: cu(TEMPO, 'p3', { lumina: true }) } },
  { c: 'B', q: { text: 'La pasul încrucișat spre dreapta, piciorul stâng trece...', var: ['prin față și prin spate, pe rând', 'doar prin față', 'pe lângă, fără să încrucișeze'], corect: 'prin față și prin spate, pe rând', bine: 'Bravo! O dată prin față, o dată prin spate.', rau: 'La pasul încrucișat piciorul trece pe rând: o dată prin fața celuilalt, o dată prin spatele lui.' }, s: { obiecte: LATERAL } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Săritura în adâncime. Stai pe marginea băncii, cu genunchii ușor îndoiți. Te desprinzi de pe ambele picioare sau de pe unul, zbori cu brațele înainte și sus și aterizezi pe saltea.', s: { obiecte: ADANCIME } },
  { c: 'B', poza: 'arata', t: 'Cea mai importantă e aterizarea. Pe ambele picioare, întâi pe vârfuri, apoi pe toată talpa. Genunchii se îndoaie ca un arc și merg spre vârfuri. Brațele înainte, ca să nu cazi pe spate. Niciodată cu picioarele drepte.', s: { obiecte: cu(ADANCIME, 'a4', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum aterizezi după săritura în adâncime?', var: ['pe ambele picioare, cu genunchii îndoiți', 'cu picioarele drepte', 'pe călcâie, țepeni'], corect: 'pe ambele picioare, cu genunchii îndoiți', bine: 'Corect! Genunchii îndoiți amortizează aterizarea, ca un arc.', rau: 'Cu picioarele drepte, șocul ajunge în genunchi și în spate. Aterizăm pe ambele, cu genunchii îndoiți.' }, s: { obiecte: ADANCIME } },
  { c: 'B', poza: 'arata', t: 'Siguranța: săritura în adâncime se face doar la sală, de pe o bancă joasă sau o ladă joasă, pe saltea, cu profesorul alături. Acasă nu sărim de pe pat, de pe scaun sau de pe scări.', s: { obiecte: SIGURANTA } },
  { c: 'B', poza: 'arata', t: 'Și săritura la coardă. Coarda potrivită: calci la mijlocul ei, iar mânerele ajung la subraț. O rotești din încheieturi, cu coatele lângă corp. Sari mic, pe pingele: pe ambele picioare, alternativ sau pe un picior.', s: { obiecte: COARDA } },
  { c: 'B', q: { text: 'Unde faci săritura în adâncime de pe bancă?', var: ['la sală, pe saltea, cu profesorul', 'acasă, de pe pat', 'în parc, de pe un zid'], corect: 'la sală, pe saltea, cu profesorul', bine: 'Bravo! Banca e joasă, salteaua te protejează, iar profesorul e alături.', rau: 'Patul și zidurile nu sunt locuri sigure. Săritura în adâncime se face la sală, pe saltea, cu profesorul.' }, s: { obiecte: SIGURANTA } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi despre mers, alergare și săritură.', s: { obiecte: [], card: { titlu: '⭐ Mers, alergare, săritură', randuri: ['La schimbarea direcției: întâi privirea, apoi corpul.', 'Pe bancă: privirea înainte, brațele lateral; doar la sală.', 'Întoarceri: un sfert de tură, o jumătate, o tură întreagă.', 'Pas încrucișat: piciorul trece prin față, apoi prin spate.', 'Tempo uniform, variabil, accelerat.', 'Aterizarea: pe ambele picioare, genunchii îndoiți, pe saltea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pe bancă privim înainte, cu brațele lateral. La pasul încrucișat piciorul trece prin față și prin spate. Aterizăm pe ambele picioare, cu genunchii îndoiți, pe saltea, la sală.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce întorci întâi când schimbi direcția din mers?', null, 'privirea', ['picioarele', 'nimic'], 'Privești încotro vei merge, ca să nu te ciocnești.'),
    e('Cum ții brațele când mergi pe banca de gimnastică?', null, 'lateral', ['lipite de corp', 'la spate'], 'Brațele lateral te ajută ca prăjina echilibristului.'),
    e('O întoarcere de 360° înseamnă...', 'O întoarcere de trei sute șaizeci de grade înseamnă...', 'o tură întreagă', ['un sfert de tură', 'o jumătate de tură'], 'Trei sute șaizeci de grade înseamnă că revii cu fața unde erai.'),
    e('Alergi tot timpul cu aceeași viteză, ușor. Ce tempo este?', null, 'uniform moderat', ['accelerat', 'variabil'], 'Aceeași viteză înseamnă tempo uniform.'),
    e('La aterizare, genunchii merg...', null, 'spre vârfurile picioarelor', ['spre interior', 'întinși, drepți'], 'Genunchii îndoiți, pe direcția vârfurilor, protejează încheieturile.'),
    e('Cum știi că o coardă are lungimea potrivită?', null, 'calci la mijloc, mânerele ajung la subraț', ['atinge tavanul', 'mânerele ajung la genunchi'], 'Mânerele la subraț: coarda nu e nici prea lungă, nici prea scurtă.'),
    e('De pe ce ai voie să faci săritura în adâncime?', null, 'de pe o bancă joasă, la sală', ['de pe pat', 'de pe scări'], 'Doar la sală, pe saltea, cu profesorul alături.'),
  ];
}
