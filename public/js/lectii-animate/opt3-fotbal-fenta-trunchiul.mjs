// Ora de fotbal (opțional), clasa a III-a: mișcarea înșelătoare (fenta) cu trunchiul, din poziție statică. Ce este
// fenta (arătăm o direcție și plecăm în cealaltă); pașii fentei cu trunchiul (mingea lângă picior, aplecarea trunchiului
// și a umărului într-o parte, adversarul se mută, plecarea rapidă cu mingea în partea opusă, cu exteriorul sau
// interiorul labei); distanța potrivită; greșeli; fenta e regulamentară, simularea nu.
// Programa: 3-ora-de-fotbal-fenta-cu-trunchiul. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-fotbal-fenta-trunchiul', titlu: 'Fenta cu trunchiul', icon: '↔️', clasa: 3, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-ora-de-fotbal-fenta-cu-trunchiul'] };
export const CAPITOLE = ['Pornim', 'Ce este fenta', 'Pas cu pas', 'Când reușește', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const FATA_IN_FATA = [ob('a', '🔴', 'eu, cu mingea', 200, 200, 90), ob('m', '⚽', '', 250, 250, 36), ob('f', '🔵', 'adversarul', 430, 200, 90)];
const IDEE = [
  ob('s', '⬅️', 'arăt spre stânga', 170, 150, 80), ob('d', '➡️', 'plec spre dreapta', 454, 150, 80),
  et('n', 'fentă = mișcare înșelătoare', 312, 300, '#e0f2fe', 22),
];
const PASI_FENTA = coloanaCuv([['p1', '1. mingea lângă picior, eu stau pe loc'], ['p2', '2. aplec trunchiul și umărul într-o parte'], ['p3', '3. adversarul se mută în partea aceea'], ['p4', '4. plec repede cu mingea în partea cealaltă']], 80, { m: 20, bg: '#dcfce7' }, 68);
const DISTANTA = [
  et('a', 'prea aproape: îmi ia mingea', 312, 90, '#fee2e2', 21),
  et('b', 'la 1–2 pași: aici fac fenta', 312, 170, '#dcfce7', 21),
  et('c', 'prea departe: are timp să revină', 312, 250, '#fee2e2', 21),
];
const GRESELI = coloanaCuv([['g1', '❌ fenta prea mică: nu crede nimeni'], ['g2', '❌ uit mingea în urmă'], ['g3', '❌ după fentă plec încet'], ['g4', '❌ fac fenta mereu în aceeași parte']], 80, { m: 21, bg: '#fee2e2' }, 66);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Ai mingea, iar în fața ta stă un adversar. Cum treci de el? Azi învățăm un truc cinstit: fenta cu trunchiul.', s: { obiecte: FATA_IN_FATA } },
  { c: 'C', poza: 'gandeste', t: 'Un truc? E voie la fotbal?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Fenta este o mișcare a jocului, permisă de regulament. Nu atingem adversarul, doar îl facem să ghicească greșit.' },

  // Ce este fenta
  { cap: 1, c: 'B', poza: 'arata', t: 'Fenta este o mișcare înșelătoare: arătăm că plecăm într-o parte, iar adversarul se mută acolo. Apoi plecăm repede în partea cealaltă, unde a rămas drum liber.', s: { obiecte: IDEE } },
  { c: 'B', poza: 'arata', t: 'Fenta cu trunchiul o facem din poziție statică, adică pornind de pe loc, cu mingea lângă picior. Nu ne mișcăm picioarele mult: „vorbește” trunchiul, adică umerii și pieptul.', s: { obiecte: FATA_IN_FATA } },
  { c: 'B', q: { text: 'Ce este o fentă?', var: ['o mișcare înșelătoare', 'un fault', 'o pasă înapoi'], corect: 'o mișcare înșelătoare', bine: 'Corect! Arătăm o direcție și plecăm în alta.', rau: 'Fenta este o mișcare înșelătoare, permisă de regulament.' } },

  // Pas cu pas
  { cap: 2, c: 'B', poza: 'arata', t: 'Pasul 1: stăm pe loc, cu mingea lângă picior și genunchii ușor îndoiți. Pasul 2: aplecăm hotărât trunchiul și umărul spre stânga, ca și cum am pleca în partea aceea.', s: { obiecte: cu(PASI_FENTA, ['p1', 'p2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pasul 3: adversarul crede mișcarea și se mută spre stânga. Pasul 4: ne îndreptăm repede și plecăm cu mingea spre dreapta, cu exteriorul piciorului drept sau cu interiorul celui stâng.', s: { obiecte: cu(PASI_FENTA, ['p3', 'p4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ai aplecat trunchiul spre stânga. Încotro pleci cu mingea?', var: ['spre dreapta', 'tot spre stânga', 'înapoi'], corect: 'spre dreapta', bine: 'Bravo! Pleci în partea opusă celei arătate.', rau: 'Fenta arată o parte, iar noi plecăm în partea opusă: spre dreapta.' } },
  { c: 'B', q: { text: 'Ce parte a corpului face mișcarea înșelătoare la fenta cu trunchiul?', var: ['trunchiul și umărul', 'doar degetele', 'capul, ridicat spre cer'], corect: 'trunchiul și umărul', bine: 'Corect! De aici îi vine și numele.', rau: 'La fenta cu trunchiul, aplecăm trunchiul și umărul într-o parte.' } },

  // Când reușește
  { cap: 3, c: 'B', poza: 'arata', t: 'Distanța contează. Prea aproape, adversarul ne ia mingea. Prea departe, are timp să revină. Fenta o facem când el e la unul-doi pași de noi.', s: { obiecte: DISTANTA } },
  { c: 'B', poza: 'arata', t: 'Fenta trebuie să fie convingătoare, adică destul de mare ca adversarul s-o creadă. După fentă, plecăm cât mai repede: diferența de viteză ne duce pe lângă el.', s: { obiecte: cu(DISTANTA, 'b', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Greșeli de evitat: fenta prea mică, mingea uitată în urmă, plecarea înceată și fenta făcută mereu în aceeași parte. Exersăm spre ambele părți, întâi cu un jalon, apoi cu un coleg.', s: { obiecte: GRESELI } },
  { c: 'B', q: { text: 'La ce distanță de adversar facem fenta?', var: ['la unul-doi pași', 'lipiți de el', 'de la jumătatea terenului'], corect: 'la unul-doi pași', bine: 'Corect! Nici prea aproape, nici prea departe.', rau: 'Fenta reușește când adversarul e la unul-doi pași de noi.' } },
  { c: 'B', q: { text: 'Ce faci imediat după fentă?', var: ['plec repede cu mingea', 'mă opresc să văd ce face', 'las mingea pe loc'], corect: 'plec repede cu mingea', bine: 'Bravo! Viteza după fentă e secretul.', rau: 'După fentă pleci repede cu mingea, ca adversarul să nu mai poată reveni.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mă prefac că am căzut, e tot o fentă?' },
  { c: 'B', poza: 'arata', t: 'Nu! Aceea se numește simulare și nu e fair-play: încerci să păcălești arbitrul. Fenta păcălește adversarul în joc, cinstit, cu mingea la picior.' },
  { c: 'B', q: { text: 'Care dintre acestea este fair-play?', var: ['fenta cu trunchiul', 'prefăcutul că ai fost lovit', 'ținutul de tricou'], corect: 'fenta cu trunchiul', bine: 'Corect! Fenta e o mișcare cinstită a jocului.', rau: 'Simularea și ținutul de tricou nu sunt fair-play. Fenta este o mișcare cinstită.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte pașii fentei cu trunchiul.', s: { obiecte: [], card: { titlu: '⭐ Fenta cu trunchiul', randuri: ['Fentă = mișcare înșelătoare, permisă', 'Pornesc de pe loc, cu mingea lângă picior', 'Aplec trunchiul într-o parte, plec în cealaltă', 'La unul-doi pași de adversar, apoi repede', 'Fenta e cinstită; simularea nu e fair-play'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La fenta cu trunchiul aplecăm trunchiul și umărul într-o parte, iar adversarul se mută acolo. Plecăm repede cu mingea în partea opusă, de la unul-doi pași de el.' });
  return [
    e('Fenta din poziție statică pornește...', null, 'de pe loc', ['din fugă mare', 'din tribună']),
    e('După ce aplecăm trunchiul spre dreapta, plecăm spre...', null, 'stânga', ['dreapta', 'poarta noastră']),
    e('O fentă prea mică...', null, 'nu păcălește adversarul', ['e mereu cea mai bună', 'e fault']),
    e('Fenta o exersăm spre...', null, 'ambele părți', ['o singură parte', 'nicio parte']),
    e('Prefăcutul că ai fost lovit se numește...', null, 'simulare', ['fentă', 'deposedare']),
    e('La fentă, mingea rămâne...', null, 'lângă piciorul nostru', ['în urmă, uitată', 'la adversar']),
  ];
}
