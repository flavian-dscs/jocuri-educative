// Muzică și mișcare, clasa a II-a (varianta Completă): folclorul – creat de popor, fără autor cunoscut, transmis din
// om în om, cu variante; folclorul copiilor (numărători, frământări de limbă: „Capra calcă piatra”, jocuri cu cântec:
// „Podul de piatră”, „Melc, melc, codobelc”, „Ineluș, învârtecuș”); obiceiurile de iarnă, în ordinea calendarului:
// colindul copiilor în dimineața de Ajun („Bună dimineața la Moș Ajun”), colindele mari cu refren („Florile dalbe”;
// dalb = alb, curat), Steaua („Steaua sus răsare”), Plugușorul (urătură spusă ritmat, cu clopoței, bici și buhai,
// în ultima zi a anului), Sorcova (pe 1 ianuarie, dimineața); capcane (popular nu înseamnă „la modă”; urăturile se
// spun, nu se cântă; fiecare obicei are ziua lui); aplicăm: calendarul sărbătorilor, colindăm în clasă cu ceata.
// Doar titluri și începuturi populare, din domeniul public. Varianta De bază: cl2-muzica-folclor-colinde. Profesor: Noti.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-folclor-colinde-complet', baza: 'cl2-muzica-folclor-colinde', titlu: 'Folclorul copiilor și obiceiurile de iarnă', icon: '🌟', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-folclor-colinde'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const ROZ = '#fecdd3';

const vers = (k, w, y = 290, bg = GALBEN) => ({ k, w, box: true, bg, m: 28, x: 312, y });
const mare = (k, e, y = 120) => ({ k, e, x: 312, y, m: 110 });
const SEMNE = coloanaCuv([['s1', 'nu-i știm autorul'], ['s2', 'trece din om în om'], ['s3', 'are variante']], 110, { m: 28, bg: VERDE }, 90);
const FELURI = coloanaCuv([['f1', 'numărători: cine începe jocul'], ['f2', 'frământări de limbă: vorbim clar'], ['f3', 'jocuri cu cântec: vers, melodie, mișcare']], 110, { m: 24, bg: ALBASTRU }, 90);
const CALENDAR = coloanaCuv([
  ['z1', '24 decembrie, dimineața: Moș Ajun'],
  ['z2', '24–25 decembrie: colinde mari, Steaua'],
  ['z3', '31 decembrie: Plugușorul'],
  ['z4', '1 ianuarie, dimineața: Sorcova'],
], 80, { m: 24, bg: GALBEN }, 80);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi deja jocul Ineluș, învârtecuș și colindul de Moș Ajun. Azi deschidem toată lada cu comori: folclorul copiilor și obiceiurile de iarnă!', s: { obiecte: rand([['inel', '💍'], ['stea', '⭐'], ['clop', '🔔'], ['flori', '🌸']], 150, { m: 80 }), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Folclor? Ce înseamnă cuvântul acesta?' },
  { c: 'B', poza: 'bucuros', t: 'Folclorul înseamnă cântecele, jocurile, poveștile și obiceiurile create de popor, adică de oamenii de demult. Nimeni nu le-a scris pe hârtie. Au trecut din om în om, până la noi.', s: { obiecte: rand([['bunic', '👵', 'bunicii'], ['parinti', '🧑', 'părinții'], ['copil', '🧒', 'noi']], 150, { m: 90 }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Creațiile populare au trei semne. Nu le știm autorul. Le-am învățat din auzite, nu din cărți. Și au variante: în fiecare sat se cântă puțin altfel.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'Bunica ta cântă un colind puțin altfel decât tine. E o greșeală?', var: ['nu, e o variantă', 'da, e greșit'], corect: 'nu, e o variantă', bine: 'Corect! Cântecele populare au variante, pentru că au trecut din om în om, prin multe sate.', rau: 'Nu e o greșeală. Cântecele populare au trecut din om în om, așa că au mai multe variante.' }, s: { obiecte: cu(SEMNE, 's3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Folclorul copiilor are mai multe feluri. Cu numărătorile alegem cine începe jocul. Frământările de limbă ne învață să vorbim clar, ca aceasta: Capra calcă piatra, piatra crapă-n patru.', s: { obiecte: cu(FELURI, ['f1', 'f2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Iar jocurile cu cântec îmbină versul, melodia și mișcarea. Le știi deja: Podul de piatră, Melc, melc, codobelc sau Ineluș, învârtecuș.', s: { obiecte: cu(FELURI, 'f3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce folosim ca să alegem cine începe jocul?', var: ['o numărătoare', 'un colind', 'o frământare de limbă'], corect: 'o numărătoare', bine: 'Bravo! Numărătoarea alege, pe rând, cine începe sau cine iese din joc.', rau: 'Cine începe jocul alegem cu o numărătoare. Frământarea de limbă ne ajută să vorbim clar.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Iarna, folclorul are cele mai multe comori. Prima: în dimineața de Ajun, copiii colindă din casă în casă: Bună dimineața la Moș Ajun! Ne dați ori nu ne dați?', s: { obiecte: [mare('soare', '🌅'), vers('v1', 'Bună dimineața la Moș Ajun!')] } },
  { c: 'B', poza: 'arata', t: 'Colindătorii întreabă întâi gazdele: Primiți colindătorii? Apoi cântă, iar la plecare mulțumesc și urează sărbători fericite. Gazdele le dau colaci, nuci și mere.', s: { obiecte: rand([['colac', '🥯', 'colaci'], ['nuca', '🌰', 'nuci'], ['mar', '🍎', 'mere']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'În seara de Ajun și de Crăciun, cetele de colindători cântă colinde mari, rar și solemn. În multe dintre ele, după fiecare vers, ceata repetă un refren scurt: Florile dalbe!', s: { obiecte: [mare('flori', '🌸'), vers('v2', 'Florile dalbe!', 290, ALBASTRU)] } },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă dalbe?' },
  { c: 'B', poza: 'bucuros', t: 'Dalb este un cuvânt vechi. Înseamnă alb, curat și strălucitor. Florile dalbe sunt flori albe, ca florile de măr primăvara.' },
  { c: 'B', q: { text: 'Ce înseamnă cuvântul vechi dalbe?', var: ['albe, curate', 'mari', 'roșii'], corect: 'albe, curate', bine: 'Corect! Dalb înseamnă alb, curat, strălucitor.', rau: 'Dalbe e un cuvânt vechi pentru albe, curate, strălucitoare.' } },
  { c: 'B', poza: 'arata', t: 'Copiii merg și cu Steaua. Poartă o stea din hârtie colorată, prinsă de un băț, și cântă cântece de stea, ca Steaua sus răsare. Umblă cu steaua în zilele de Crăciun și până la Bobotează.', s: { obiecte: [{ ...mare('stea', '⭐'), lumina: true }, vers('v3', 'Steaua sus răsare')] } },
  { c: 'B', poza: 'arata', t: 'În ultima zi a anului, copiii merg cu Plugușorul. El nu se cântă, ci se spune ritmat, cu strigăte de Aho, aho! Se aud clopoței, pocnete de bici și buhaiul, o tobă care mugește gros, ca un taur.', s: { obiecte: [...rand([['clop', '🔔', 'clopoței'], ['bici', '🪢', 'bici'], ['buhai', '🪣', 'buhai']], 120, { m: 80 }), vers('v4', 'Aho, aho!', 290, ROZ)] } },
  { c: 'B', poza: 'arata', t: 'Pe întâi ianuarie, dimineața, copiii vin cu Sorcova: un băț împodobit cu flori colorate. Ating ușor gazdele cu ea și le urează: Să trăiți, să înfloriți! Plugușorul și Sorcova se numesc urături.', s: { obiecte: [mare('flori', '💐'), vers('v5', 'Sorcova, vesela!', 290, ROZ)] } },
  { c: 'B', q: { text: 'Cu ce obicei mergem în ultima zi a anului?', var: ['cu Plugușorul', 'cu Sorcova', 'cu Steaua'], corect: 'cu Plugușorul', bine: 'Bravo! Plugușorul se spune în ultima zi a anului, iar Sorcova a doua zi dimineața.', rau: 'În ultima zi a anului mergem cu Plugușorul. Sorcova vine pe întâi ianuarie.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cuvântul popular. Un cântec popular nu e un cântec la modă, pe care îl fredonează toată lumea. E un cântec creat de popor, fără autor cunoscut.', s: { obiecte: [...coloanaCuv([['p1', 'popular = creat de popor'], ['p2', 'nu = la modă']], 130, { m: 30 }, 110)].map((o, i) => ({ ...o, bg: i ? ROZ : VERDE })) } },
  { c: 'B', q: { text: 'Un cântec nou, cu autor cunoscut, se aude peste tot. Face parte din folclor?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! E cunoscut, dar are un autor. Creațiile din folclor n-au autor cunoscut.', rau: 'Nu face parte din folclor: are un autor cunoscut. Folclorul e creat de popor și trece din om în om.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu toate obiceiurile de iarnă se cântă. Colindele și cântecele de stea se cântă. Plugușorul și Sorcova sunt urături: se spun ritmat, ca o poezie.', s: { obiecte: [...coloanaCuv([['u1', 'se cântă: colinde, Steaua'], ['u2', 'se spun ritmat: Plugușorul, Sorcova']], 130, { m: 26 }, 110)].map((o, i) => ({ ...o, bg: i ? ROZ : ALBASTRU })) } },
  { c: 'B', q: { text: 'Cum se spune Plugușorul?', var: ['ritmat, ca o poezie', 'cântat rar', 'în șoaptă'], corect: 'ritmat, ca o poezie', bine: 'Corect! Plugușorul e o urătură: se spune ritmat, cu strigăte, clopoței și pocnete de bici.', rau: 'Plugușorul nu se cântă. E o urătură, spusă ritmat, ca o poezie.' } },
  { c: 'C', poza: 'gandeste', t: 'Pot să merg cu Sorcova și vara, la ziua bunicii?' },
  { c: 'B', poza: 'arata', t: 'Nu se obișnuiește. Fiecare obicei are ziua lui. Sorcova e o urare pentru anul cel nou, deci se spune pe întâi ianuarie. De aceea o așteptăm cu atâta drag!' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Să facem calendarul sărbătorilor de iarnă, în ordine. Întâi Moș Ajun, dimineața. Apoi colindele mari și Steaua. La sfârșit de an, Plugușorul. Pe întâi ianuarie, Sorcova.', s: { obiecte: CALENDAR } },
  { c: 'B', q: { text: 'În calendar, ce obicei vine imediat după Plugușor?', var: ['Sorcova', 'Moș Ajun', 'colindele mari'], corect: 'Sorcova', bine: 'Bravo! Plugușorul încheie anul, iar Sorcova îl deschide pe cel nou, chiar a doua zi dimineața.', rau: 'Plugușorul e în ultima zi a anului. A doua zi dimineața, pe întâi ianuarie, vine Sorcova.' }, s: { obiecte: cu(CALENDAR, ['z3', 'z4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum colindăm în clasă. Un copil conduce ceata și întreabă: Primiți colindătorii? Solistul cântă versurile, iar toată ceata răspunde cu refrenul: Florile dalbe!', s: { obiecte: [...rand([['cond', '🧒', 'conduce'], ['sol', '🎤', 'solistul'], ['ceata', '🧑‍🤝‍🧑', 'ceata: refrenul']], 130, { m: 80 }), vers('v2', 'Florile dalbe!', 300, ALBASTRU)] } },
  { c: 'C', poza: 'bucuros', t: 'Iar la sfârșit le mulțumim gazdelor și le urăm sărbători fericite!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte comorile din lada folclorului.', s: { obiecte: [], card: { titlu: '⭐ Folclorul și obiceiurile de iarnă', randuri: ['Folclor: creat de popor, din om în om', 'Fără autor cunoscut, cu variante', 'Moș Ajun, colindele, Steaua: se cântă', 'Plugușorul și Sorcova: se spun ritmat', 'Fiecare obicei are ziua lui'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Folclorul e creat de popor și trece din om în om. Colindele se cântă, iar Plugușorul și Sorcova se spun ritmat.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cântecele, jocurile și obiceiurile create de popor formează...', null, 'folclorul', ['orchestra', 'refrenul'], 'Folclorul e tot ce a creat poporul și a trecut din om în om.'),
    b('Ca să alegem cine începe jocul, folosim...', null, 'o numărătoare', ['un colind', 'o urătură'], 'Numărătoarea alege, pe rând, un copil.'),
    b('Colindătorilor, gazdele le dau...', null, 'colaci, nuci, mere', ['bilete', 'creioane'], 'Gazdele îi răsplătesc pe colindători cu bunătăți.'),
    // mediu
    e('Cuvântul vechi dalbe înseamnă...', null, 'albe, curate', ['mari', 'triste'], 'Florile dalbe sunt flori albe, ca florile de măr.'),
    e('💐 Cu Sorcova mergem...', 'Când mergem cu Sorcova?', 'pe întâi ianuarie', ['vara', 'în dimineața de Ajun'], 'Sorcova e o urare pentru anul cel nou.'),
    e('Plugușorul este o urătură. El se...', null, 'spune ritmat', ['cântă rar', 'dansează în cerc'], 'Urăturile se spun ritmat, ca o poezie.'),
    // de gândire
    e('Un cântec popular are...', null, 'autor necunoscut', ['un autor celebru', 'doar cuvinte noi'], 'Popular înseamnă creat de popor, fără autor cunoscut.'),
    e('Același colind se cântă puțin altfel în două sate. Spunem că are...', null, 'variante', ['greșeli', 'două titluri'], 'Trecând din om în om, cântecele populare s-au schimbat puțin de la un loc la altul.'),
  ];
}
