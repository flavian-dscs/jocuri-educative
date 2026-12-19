// Comunicare în limba română, clasa a II-a (varianta Completă): cuvinte care se scriu la fel, dar înseamnă altceva
// (fără terminologie) – somn, corn, coadă, pană, cer, toc, port, lac; un înțeles poate fi un lucru, iar celălalt o
// acțiune (cerul și eu cer voie); cuvintele din jur ne arată înțelesul; folosim dicționarul: cuvintele stau în
// ordine alfabetică, iar înțelesurile sunt numerotate; capcane: nu le încurcăm cu sinonimele, pluralul ne ajută
// (coarne, cornuri), un cuvânt singur nu ne spune care înțeles e; aplicăm pe o poveste originală, Duminică la lac.
// Continuă cl2-aceeasi-forma (lună, sare, leu, mare, ac, bancă). Profesor: Bipo.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-aceeasi-forma-complet', baza: 'cl2-aceeasi-forma', titlu: 'Același cuvânt, alt înțeles', icon: '🌙', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/spanzuratoarea/', programa: ['2-romana-aceeasi-forma'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ALBASTRU = '#bfdbfe';
// cuvântul sus, iar dedesubt cele două lucruri pe care le numește
const doua = (cuv, [e1, l1], [e2, l2], lumina = null) => [
  { k: 'cuv', w: cuv, box: true, bg: GALBEN, m: 40, x: 312, y: 55 },
  { k: 'st', e: e1, l: l1, x: 170, y: 185, m: 90, lumina: lumina === 0 },
  { k: 'dr', e: e2, l: l2, x: 454, y: 185, m: 90, lumina: lumina === 1 },
];
const prop = (w, bg) => ({ k: 'prop', w, box: true, m: 24, x: 312, y: 340, ...(bg ? { bg } : {}) });
const SOMN = doua('somn', ['🐟', 'peștele'], ['😴', 'odihna']);
const CORN = doua('corn', ['🦌', 'al cerbului'], ['🥐', 'de mâncat']);
const COADA = doua('coadă', ['🐈', 'a pisicii'], ['🧍🧍🧍', 'șirul de oameni']);
const PANA = doua('pană', ['🪶', 'a păsării'], ['🚗', 'roata spartă']);
const CER = doua('cer', ['☁️', 'deasupra noastră'], ['🙋', 'eu cer voie']);
// o pagină de dicționar: cuvântul și înțelesurile lui, numerotate
const DICT = [
  { k: 'dic', e: '📕', x: 80, y: 60, m: 60 },
  { k: 'dt', w: 'DICȚIONAR', m: 26, c: GALBEN, x: 312, y: 60 },
  { k: 'dw', w: 'LAC', box: true, bg: GALBEN, m: 30, x: 312, y: 140 },
  { k: 'd1', w: '1. apă multă, cu uscat de jur împrejur', box: true, bg: ALBASTRU, m: 20, x: 312, y: 225 },
  { k: 'd2', w: '2. vopsea lucioasă, de exemplu pentru unghii', box: true, bg: ALBASTRU, m: 20, x: 312, y: 300 },
];
const POVESTE = [
  { k: 'titlu', w: 'Duminică, la lac', m: 26, c: GALBEN, x: 312, y: 40 },
  ...coloanaCuv([
    ['r0', 'Duminică, Radu a mers cu tata la lac.'],
    ['r1', 'Tata a prins un somn mare.'],
    ['r2', 'Pe drum înapoi, mașina a făcut pană.'],
    ['r3', 'Seara, Radu a mâncat un corn'],
    ['r4', 'și a tras un somn lung.'],
  ], 105, { m: 21 }, 62),
];
const luminaPoveste = (chei) => POVESTE.map((o) => ([].concat(chei).includes(o.k) ? { ...o, bg: GALBEN, lumina: true } : o));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi căutăm cuvinte cu două fețe: se scriu la fel, dar înseamnă lucruri diferite. Și învățăm să folosim un ajutor de nădejde, dicționarul.' },
  { c: 'C', poza: 'gandeste', t: 'Știu deja câteva: lună, sare, leu. Mai sunt și altele?' },
  { c: 'B', poza: 'arata', t: 'Sunt multe! Ascultă o glumă: Un somn a tras un somn lung pe fundul lacului.', s: { obiecte: [{ k: 'gl', e: '🐟💤', x: 312, y: 140, m: 110 }, prop('Un somn a tras un somn lung pe fundul lacului.')] } },
  { c: 'B', q: { text: 'Ce înseamnă primul somn din glumă?', rostit: null, var: ['un pește', 'odihna'], corect: 'un pește', bine: 'Corect! Somnul este un pește mare de apă dulce. Al doilea somn este odihna, ca atunci când dormi.', rau: 'Pe fundul lacului înoată un pește: somnul. Abia al doilea somn înseamnă odihna.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Cuvântul somn are aceleași litere, dar două înțelesuri. Ne dăm seama care este din cuvintele din jur: fundul lacului ne spune că e vorba de pește.', s: { obiecte: [...doua('somn', ['🐟', 'peștele'], ['😴', 'odihna'], 0), prop('Un somn a tras un somn lung pe fundul lacului.')] } },
  { c: 'B', poza: 'arata', t: 'Cuvântul corn. Cerbul are coarne pe cap. Dar la brutărie cumpărăm un corn cu ciocolată.', s: { obiecte: CORN } },
  { c: 'B', poza: 'arata', t: 'Cuvântul coadă. Pisica are o coadă lungă. Dar și la magazin stăm la coadă, unul după altul.', s: { obiecte: COADA } },
  { c: 'B', q: { text: 'La casa de bilete era o coadă lungă. Care coadă?', rostit: 'La casa de bilete era o coadă lungă. Despre ce coadă este vorba?', var: ['șirul de oameni', 'a pisicii'], corect: 'șirul de oameni', bine: 'Bravo! La casa de bilete oamenii stau la rând, unul după altul.', rau: 'Casa de bilete ne dă indiciul: acolo oamenii stau la coadă, adică la rând.' }, s: { obiecte: [...COADA, prop('La casa de bilete era o coadă lungă.')] } },
  { c: 'B', poza: 'arata', t: 'Cuvântul pană. Pasărea are pene moi. Dar și mașina poate face pană, când i se sparge o roată.', s: { obiecte: PANA } },
  { c: 'B', poza: 'arata', t: 'Uneori un înțeles este un lucru, iar celălalt este o acțiune. Cerul este albastru. Dar eu cer voie să ies afară, adică întreb dacă am voie.', s: { obiecte: CER } },
  { c: 'B', q: { text: 'Îi cer mamei un pahar cu apă. Ce înseamnă cer?', rostit: null, var: ['rog', 'cerul de sus'], corect: 'rog', bine: 'Corect! Aici cer este o acțiune: o rog pe mama să-mi dea apă.', rau: 'În propoziție cineva face ceva: cere apă. Deci cer înseamnă rog, nu cerul albastru.' }, s: { obiecte: [...CER, prop('Îi cer mamei un pahar cu apă.')] } },
  { c: 'B', poza: 'arata', t: 'Când nu știm ce înseamnă un cuvânt, deschidem dicționarul. În el, cuvintele stau în ordine alfabetică, iar lângă fiecare scrie ce înseamnă.', s: { obiecte: [{ k: 'dic', e: '📕', x: 312, y: 100, m: 110 }, ...coloanaCuv([['o1', 'lac'], ['o2', 'lapte'], ['o3', 'leu']], 210, { m: 26, bg: ALBASTRU }, 60)] } },
  { c: 'B', poza: 'arata', t: 'Cum îl găsim repede? Ne uităm la prima literă. Cuvântul lac îl căutăm la litera L. Acolo găsim lac, apoi lapte, apoi leu.' },
  { c: 'B', poza: 'arata', t: 'Un cuvânt cu mai multe înțelesuri are în dicționar mai multe explicații, numerotate: prima, a doua. Uite cuvântul lac. Prima explicație: apă multă, cu uscat de jur împrejur. A doua: vopsea lucioasă, de exemplu pentru unghii.', s: { obiecte: DICT } },
  { c: 'B', q: { text: 'Mama își dă cu lac pe unghii. Care explicație din dicționar se potrivește?', rostit: null, var: ['a doua', 'prima'], corect: 'a doua', bine: 'Bravo! Pe unghii punem vopsea lucioasă, deci se potrivește a doua explicație.', rau: 'Pe unghii nu punem apă! Se potrivește a doua explicație: vopsea lucioasă.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Citește propoziția și spune-mi ce înseamnă cuvântul toc: Tocul ușii s-a crăpat.', s: { obiecte: [{ k: 'cuv', w: 'toc', box: true, bg: GALBEN, m: 40, x: 312, y: 55 }, { k: 'st', e: '🚪', x: 312, y: 185, m: 110 }, prop('Tocul ușii s-a crăpat.')] } },
  { c: 'C', poza: 'gandeste', t: 'Tocul ușii? Adică ușa purta pantofi cu toc?' },
  { c: 'B', poza: 'bucuros', t: 'Ce imagine haioasă! Dar nu. Tocul ușii este rama de lemn în care stă ușa. Cuvintele din jur, ușa sau pantoful, ne arată despre ce toc e vorba.', s: { obiecte: [...doua('toc', ['👠', 'al pantofului'], ['🚪', 'al ușii'], 1), prop('Tocul ușii s-a crăpat.')] } },
  { c: 'B', q: { text: 'Iarna port o geacă groasă. Ce înseamnă port?', rostit: null, var: ['îmbrac', 'locul pentru vapoare'], corect: 'îmbrac', bine: 'Corect! Aici port este o acțiune: îmbrac geaca. Portul cu vapoare este altceva.', rau: 'O geacă se poartă pe tine. Port înseamnă aici îmbrac, nu locul unde opresc vapoarele.' }, s: { obiecte: [...doua('port', ['🧥', 'îmbrac'], ['🚢', 'pentru vapoare']), prop('Iarna port o geacă groasă.')] } },
  { c: 'C', poza: 'bucuros', t: 'Am găsit și eu unul: masa! Masa din bucătărie și masa de prânz, când mâncăm toți împreună.', s: { obiecte: doua('masă', ['🪑', 'mobila'], ['🍲', 'mâncarea']) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: să nu le încurcăm cu sinonimele. Sinonimele sunt cuvinte diferite, cu același înțeles: zăpadă și nea. Aici e invers: același cuvânt, cu înțelesuri diferite.', s: { obiecte: [{ k: 'c1', w: 'zăpadă = nea', box: true, bg: ALBASTRU, m: 30, x: 312, y: 110, l: 'cuvinte diferite, același înțeles' }, { k: 'c2', w: 'corn și corn', box: true, bg: GALBEN, m: 30, x: 312, y: 270, l: 'același cuvânt, înțelesuri diferite' }] } },
  { c: 'B', q: { text: 'În care pereche avem același cuvânt cu două înțelesuri?', rostit: null, var: ['somn și somn', 'drum și cale', 'sus și jos'], corect: 'somn și somn', bine: 'Bravo! Somnul pește și somnul odihnă. Drum și cale sunt sinonime, iar sus și jos sunt opuse.', rau: 'Drum și cale sunt sinonime, sus și jos sunt opuse. Doar somn și somn sunt același cuvânt, cu două înțelesuri.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: la plural, unele cuvinte se schimbă diferit. Cerbul are două coarne, dar la brutărie cumpărăm două cornuri. Pluralul ne ajută să știm despre ce corn e vorba.', s: { obiecte: [...CORN, { k: 'pl1', w: 'două coarne', box: true, bg: VERDE, m: 24, x: 170, y: 320 }, { k: 'pl2', w: 'două cornuri', box: true, bg: VERDE, m: 24, x: 454, y: 320 }] } },
  { c: 'B', q: { text: 'Am cumpărat trei cornuri calde. Despre ce corn este vorba?', rostit: null, var: ['de mâncat', 'al cerbului'], corect: 'de mâncat', bine: 'Corect! Cornuri spunem la cele de mâncat, iar coarne la cele ale cerbului.', rau: 'Cornuri calde se cumpără de la brutărie. Cerbul are coarne, nu cornuri.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: un cuvânt singur nu ne spune ce înțeles are. Pană poate fi pana păsării sau pana mașinii. Avem nevoie de propoziție sau de dicționar.', s: { obiecte: [{ k: 'cuv', w: 'pană', box: true, bg: GALBEN, m: 40, x: 312, y: 55 }, { k: 'st', e: '❓', x: 312, y: 190, m: 110 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum citim o poveste scrisă de mine. Atenție la cuvintele cu două fețe! Duminică, Radu a mers cu tata la lac. Tata a prins un somn mare. Pe drum înapoi, mașina a făcut pană. Seara, Radu a mâncat un corn și a tras un somn lung.', s: { obiecte: POVESTE } },
  { c: 'B', q: { text: 'Ce înseamnă pană în poveste?', rostit: null, var: ['roata spartă', 'pana păsării'], corect: 'roata spartă', bine: 'Bravo! Mașina a făcut pană: i s-a spart o roată pe drum.', rau: 'Propoziția vorbește despre mașină. Mașina face pană când i se sparge o roată.' }, s: { obiecte: luminaPoveste('r2') } },
  { c: 'C', poza: 'bucuros', t: 'Și somn apare de două ori! Primul e peștele prins de tata, iar al doilea e odihna lui Radu, după o zi lungă.', s: { obiecte: luminaPoveste(['r1', 'r4']) } },
  { c: 'B', poza: 'arata', t: 'Când dai de un cuvânt cu două fețe, fă ca un detectiv. Citești toată propoziția, te uiți la cuvintele din jur, iar dacă tot nu știi, cauți în dicționar.', s: { obiecte: [{ k: 'det', e: '🕵️', x: 312, y: 70, m: 80 }, ...coloanaCuv([['p1', 'Citesc toată propoziția.'], ['p2', 'Mă uit la cuvintele din jur.'], ['p3', 'Caut în dicționar.']], 170, { m: 26, bg: VERDE }, 75)] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre cuvintele cu două fețe.', s: { obiecte: [], card: { titlu: '⭐ Același cuvânt, alt înțeles', randuri: ['Unele cuvinte se scriu la fel, dar înseamnă lucruri diferite.', 'Somn: peștele sau odihna. Corn: al cerbului sau de mâncat.', 'Cuvintele din jur ne arată înțelesul potrivit.', 'Dicționarul dă toate înțelesurile, unul după altul.', 'Sinonimele sunt altceva: cuvinte diferite, cu același înțeles.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Citește toată propoziția: cuvintele din jur îți arată înțelesul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Pisica și-a lins coada. Care coadă?', 'Pisica și-a lins coada. Despre ce coadă este vorba?', 'a pisicii', ['șirul de oameni']),
    b('Cerbul are coarne mari. Care corn?', 'Cerbul are coarne mari. Despre ce corn este vorba?', 'al cerbului', ['de mâncat']),
    b('Bicicleta a făcut pană. Care pană?', 'Bicicleta a făcut pană. Despre ce pană este vorba?', 'roata spartă', ['pana păsării']),
    // mediu
    e('Îți cer iertare. Ce înseamnă cer?', null, 'rog', ['cerul de sus'], 'Uită-te dacă e vorba de un lucru sau de o acțiune.'),
    e('Unghiile au lac roșu. Ce înseamnă lac?', null, 'vopsea lucioasă', ['apă multă'], 'Gândește-te ce se poate pune pe unghii.'),
    e('În dicționar, ce cuvânt găsim primul?', null, 'lac', ['leu', 'lapte'], 'Cuvintele din dicționar stau în ordine alfabetică.'),
    // de gândire
    e('În care pereche avem același cuvânt cu înțelesuri diferite?', null, 'toc și toc', ['zăpadă și nea', 'cald și rece'], 'Sinonimele și opusele sunt cuvinte diferite.'),
    e('Cum spunem corect despre cerb?', null, 'are două coarne', ['are două cornuri'], 'La cerb spunem coarne, iar la brutărie spunem cornuri.'),
  ];
}
