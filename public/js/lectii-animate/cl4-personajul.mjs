// Limba și literatura română, clasa a IV-a: personajul privit prin trei întrebări – ce face (faptele și motivul lor),
// ce simte (aflăm din gesturi, privire, tăcere, vorbe; sentimentele se schimbă pe parcursul poveștii) și cum este
// (trăsăturile); diferența dintre o stare, care trece, și o trăsătură, care rămâne; un personaj are mai multe
// trăsături; părerea despre personaj, cu dovadă din text („Cred că…, pentru că…”). Merge mai departe de
// cl3-personajele și cl3-daca-as-fi-personajul. Text original: „Banca din spate”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-personajul', titlu: 'Personajul: ce face, ce simte, cum este', icon: '🎭', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-personajul'] };
export const CAPITOLE = ['Pornim', 'Ce face', 'Ce simte', 'Cum este', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'Banca din spate', x: 312, y: 36, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Luca era nou în clasă și stătea singur, în ultima bancă.'],
    ['r1', 'În prima oră, a privit pe fereastră și n-a scos o vorbă.'],
    ['r2', 'În pauză, Sofiei i-a căzut penarul, iar creioanele s-au risipit.'],
    ['r3', 'Luca s-a aplecat imediat și le-a adunat pe toate.'],
    ['r4', '– Mulțumesc! Vrei să stăm în aceeași bancă? a zâmbit Sofia.'],
    ['r5', 'Luca a roșit, apoi a dat din cap că da.'],
    ['r6', 'A doua zi, a ajuns primul la școală.'],
  ], 82, { m: 16 }, 44),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const TREI = [
  { k: 'i1', e: '🏃', x: 110, y: 110, m: 80 }, { k: 'i2', e: '💗', x: 312, y: 110, m: 80 }, { k: 'i3', e: '🌟', x: 514, y: 110, m: 80 },
  { k: 'w1', w: 'Ce face?', box: true, bg: '#bfdbfe', m: 24, x: 110, y: 240 },
  { k: 'w2', w: 'Ce simte?', box: true, bg: '#fbcfe8', m: 24, x: 312, y: 240 },
  { k: 'w3', w: 'Cum este?', box: true, bg: '#bbf7d0', m: 24, x: 514, y: 240 },
];
const SEMNE = [
  { k: 'ts', w: 'Cum aflăm ce simte?', box: true, bg: '#fbcfe8', m: 24, x: 312, y: 50 },
  { k: 's1', e: '👀', l: 'privirea', x: 110, y: 160, m: 60 },
  { k: 's2', e: '🤐', l: 'tăcerea', x: 250, y: 160, m: 60 },
  { k: 's3', e: '😳', l: 'gesturile', x: 390, y: 160, m: 60 },
  { k: 's4', e: '💬', l: 'vorbele', x: 530, y: 160, m: 60 },
  { k: 'sw', w: 'Rar ne spune textul direct.', box: true, m: 20, x: 312, y: 300 },
];
const LINIE = [
  { k: 'lt', w: 'Ce simte Luca, de la început la final', box: true, bg: '#fbcfe8', m: 22, x: 312, y: 50 },
  { k: 'l1', e: '😟', l: 'singur, emoționat', x: 110, y: 170, m: 70 },
  { k: 'l2', e: '😊', l: 'jenat, dar bucuros', x: 312, y: 170, m: 70 },
  { k: 'l3', e: '🤩', l: 'nerăbdător', x: 514, y: 170, m: 70 },
  { k: 'la1', e: '➡️', x: 211, y: 170, m: 34 }, { k: 'la2', e: '➡️', x: 413, y: 170, m: 34 },
];
const STARE = [
  { k: 'h1', w: 'Ce simte: o stare', l: 'trece', box: true, bg: '#fbcfe8', m: 22, x: 160, y: 70 },
  { k: 'h2', w: 'Cum este: o trăsătură', l: 'rămâne', box: true, bg: '#bbf7d0', m: 22, x: 464, y: 70 },
  ...coloanaCuv([['a1', 'singur'], ['a2', 'emoționat'], ['a3', 'bucuros']], 170, { m: 20 }, 66, 160),
  ...coloanaCuv([['b1', 'săritor'], ['b2', 'timid'], ['b3', 'prietenos']], 170, { m: 20 }, 66, 464),
];
const DOVADA = [
  { k: 'p1', w: 'Cred că Luca este săritor,', box: true, bg: '#fde68a', m: 24, x: 312, y: 130 },
  { k: 'p2', w: 'pentru că a adunat creioanele fără să i se ceară.', box: true, bg: '#bbf7d0', m: 19, x: 312, y: 230 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi privim un personaj cu trei întrebări: ce face, ce simte și cum este. Răspunsurile se ajută unele pe altele.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Ce simte și cum este nu înseamnă același lucru?' },
  { c: 'B', poza: 'arata', t: 'Nu chiar, și azi afli de ce. Ascultă povestea Banca din spate. Luca era nou în clasă și stătea singur, în ultima bancă. În prima oră, a privit pe fereastră și n-a scos o vorbă.', s: { obiecte: lumina(['r0', 'r1']) } },
  { c: 'B', poza: 'arata', t: 'În pauză, Sofiei i-a căzut penarul, iar creioanele s-au risipit. Luca s-a aplecat imediat și le-a adunat pe toate. Mulțumesc! Vrei să stăm în aceeași bancă? a zâmbit Sofia.', s: { obiecte: lumina(['r2', 'r3', 'r4']) } },
  { c: 'B', poza: 'arata', t: 'Luca a roșit, apoi a dat din cap că da. A doua zi, a ajuns primul la școală.', s: { obiecte: lumina(['r5', 'r6']) } },
  { c: 'C', poza: 'bucuros', t: 'Câteva creioane căzute i-au adus lui Luca o prietenă!' },

  // Ce face
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima întrebare: ce face personajul? Faptele sunt acțiunile lui. Luca stă singur, adună creioanele, acceptă invitația și vine primul la școală.', s: { obiecte: lumina(['r0', 'r3', 'r5', 'r6']) } },
  { c: 'B', poza: 'arata', t: 'Acum mergem un pas mai departe și ne întrebăm: de ce face asta? Nimeni nu i-a cerut lui Luca să adune creioanele. S-a aplecat imediat, pentru că a vrut să ajute.', s: { obiecte: lumina('r3') } },
  { c: 'C', poza: 'gandeste', t: 'Deci contează și motivul, nu doar fapta.' },
  { c: 'B', q: { text: 'Care faptă a lui Luca schimbă toată povestea?', rostit: null, var: ['adună creioanele Sofiei', 'privește pe fereastră', 'stă în ultima bancă'], corect: 'adună creioanele Sofiei', bine: 'Corect! Datorită acestei fapte, Sofia îl observă și îl invită în banca ei.', rau: 'Privitul pe fereastră nu schimbă nimic. Fapta care schimbă povestea este ajutorul: Luca adună creioanele Sofiei.' } },

  // Ce simte
  { cap: 2, c: 'B', poza: 'arata', t: 'A doua întrebare: ce simte personajul? Rar ne spune textul direct. De obicei, sentimentele se văd din privire, din tăcere, din gesturi și din vorbe.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'Luca privește pe fereastră și nu scoate o vorbă. Ce simte?', rostit: null, var: ['se simte singur și emoționat', 'e foarte vesel', 'e furios'], corect: 'se simte singur și emoționat', bine: 'Bravo! E prima zi într-o clasă nouă și nu cunoaște pe nimeni. Privirea pierdută și tăcerea ne spun ce simte.', rau: 'Gândește-te: e nou și stă singur în bancă. Privirea pe fereastră și tăcerea arată că se simte singur și emoționat.' }, s: { obiecte: lumina(['r0', 'r1']) } },
  { c: 'B', poza: 'arata', t: 'Sentimentele se schimbă pe parcursul poveștii. La început, Luca se simte singur. Când Sofia îl invită, roșește: e jenat, dar și bucuros. A doua zi vine primul: e nerăbdător.', s: { obiecte: LINIE } },
  { c: 'B', q: { text: 'De ce ajunge Luca primul la școală a doua zi?', rostit: null, var: ['abia așteaptă să stea cu Sofia', 'vrea să fie premiant', 'a greșit ora'], corect: 'abia așteaptă să stea cu Sofia', bine: 'Corect! Acum are o colegă de bancă și se bucură de școală. Fapta ne arată ce simte.', rau: 'Leagă faptele: ieri a primit o invitație în bancă, iar azi vine primul. Abia așteaptă să stea cu Sofia.' }, s: { obiecte: lumina(['r4', 'r6']) } },

  // Cum este
  { cap: 3, c: 'B', poza: 'arata', t: 'A treia întrebare: cum este personajul? Acum căutăm trăsăturile lui, adică felul lui de a fi, care rămâne la fel de la o zi la alta.', s: { obiecte: TREI.map((o) => (['i3', 'w3'].includes(o.k) ? { ...o, lumina: true } : o)) } },
  { c: 'B', poza: 'arata', t: 'Fii {atent} la diferență. Ce simte este o stare și trece: azi Luca e singur, mâine e bucuros. Cum este rămâne: Luca e săritor și azi, și mâine.', s: { obiecte: STARE } },
  { c: 'B', q: { text: 'Care cuvânt arată cum este Luca, nu ce simte acum?', rostit: null, var: ['săritor', 'emoționat', 'bucuros'], corect: 'săritor', bine: 'Bravo! Săritor este o trăsătură: Luca ajută și azi, și mâine. Emoția și bucuria trec.', rau: 'Emoționat și bucuros sunt stări care trec. Săritor este o trăsătură: arată felul lui de a fi.' }, s: { obiecte: STARE } },
  { c: 'B', poza: 'arata', t: 'Un personaj are de obicei mai multe trăsături. Luca ajută fără să i se ceară, deci e săritor. Vorbește puțin și roșește repede, deci e timid. Timid nu înseamnă rău: e doar felul lui.', s: { obiecte: cu(STARE, ['b1', 'b2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când spunem cum este un personaj, aducem dovada din text. Cred că Luca este săritor, pentru că a adunat creioanele fără să i se ceară.', s: { obiecte: DOVADA } },
  { c: 'B', q: { text: 'Ce dovadă arată că Sofia este prietenoasă?', rostit: null, var: ['îl invită pe Luca în bancă', 'îi cade penarul', 'iese în pauză'], corect: 'îl invită pe Luca în bancă', bine: 'Corect! Sofia îi mulțumește colegului nou și îl invită lângă ea. Asta arată că e prietenoasă.', rau: 'Penarul căzut și pauza nu arată nimic despre felul ei. Dovada este fapta: îl invită pe Luca în banca ei.' }, s: { obiecte: lumina('r4') } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum privim un personaj.', s: { obiecte: [], card: { titlu: '⭐ Personajul', randuri: ['Ce face: faptele lui și de ce le face.', 'Ce simte: din privire, gesturi, tăcere, vorbe.', 'Sentimentele se schimbă, trăsăturile rămân.', 'Cum este: trăsăturile lui, de obicei mai multe.', 'Spun cum este și aduc dovada din text.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ce face: faptele. Ce simte: o stare care trece. Cum este: o trăsătură care rămâne.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Dan a rămas după ore să-l ajute pe un coleg la matematică. Cum este Dan?', null, 'săritor', ['leneș', 'lăudăros'], 'Fapta arată trăsătura: Dan ajută fără să fie obligat.'),
    e('Ioana își strânge pumnii și tremură înainte de serbare. Ce simte?', null, 'e emoționată', ['e plictisită', 'e furioasă'], 'Gesturile ne arată ce simte personajul.'),
    e('Care cuvânt numește o stare, nu o trăsătură?', null, 'speriat', ['cinstit', 'harnic']),
    e('Care cuvânt numește o trăsătură?', null, 'generos', ['obosit', 'supărat']),
    e('Cum aflăm, de obicei, ce simte un personaj?', null, 'din gesturi și vorbe', ['din numărul paginii', 'din titlul cărții']),
    e('Ce dovadă arată că Mara este curajoasă?', null, 'a spus adevărul, deși îi era frică', ['are părul lung', 'îi place înghețata'], 'Dovada este o faptă din text, nu cum arată personajul.'),
  ];
}
