// Educație fizică, clasa a IV-a: Formațiile de adunare pe unul și pe două rânduri (numărătoarea pe doi, trecerea
// numerelor doi în spatele numerelor unu, în trei timpi, și revenirea pe un rând); alinierea în linie și în coloană la
// diferite intervale (o palmă, un braț, două brațe) și distanțe (un braț, câțiva pași); formarea coloanei de gimnastică
// din linie, prin numărătoare și pași înainte, și strângerea ei. Pornește de la lecția de clasa a III-a. Profesor: Iepu.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-formatii-aliniere', titlu: 'Formații pe unul și pe două rânduri, intervale și distanțe', icon: '📏', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-formatii-aliniere'] };
export const CAPITOLE = ['Pornim', 'Linia pe două rânduri', 'Intervale și distanțe', 'Coloana de gimnastică', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
// linia pe un rând, privită din față: flancul drept al copiilor e în stânga tablei
const INALT = [64, 60, 56, 52, 48, 46];
const X = (i) => 100 + i * 85;
const nr = (i) => (i % 2 ? 'nr. 2' : 'nr. 1');
const FLANC = et('fd', 'flancul drept', 100, 330);
const LINIE = [...INALT.map((m, i) => ({ k: `c${i}`, e: '🧍', m, l: nr(i), x: X(i), y: 220 })), FLANC];
// trecerea pe două rânduri: t = 1 (pas înapoi), t = 2 (pas spre dreapta, în spatele numărului unu)
const doua = (t) => [...INALT.map((m, i) => ({ k: `c${i}`, e: '🧍', m, l: nr(i), x: i % 2 && t >= 2 ? X(i - 1) : X(i), y: i % 2 && t ? 120 : 220 })), FLANC];
// intervalele, în linie
const rInt = (y, pas, w, k) => [...[0, 1, 2, 3].map((i) => ({ k: `${k}${i}`, e: '🧍', m: 40, x: 60 + i * pas, y })), et(`${k}t`, w, 530, y, '#bbf7d0', 18)];
const INTERVALE = [...rInt(80, 50, 'o palmă', 'a'), ...rInt(190, 85, 'un braț', 'b'), ...rInt(300, 115, 'două brațe', 'c')];
// distanțele, în coloană (capul coloanei sus)
const DISTANTE = [
  ...[0, 1, 2, 3].map((i) => ({ k: `d${i}`, e: '🧍', m: 40, x: 180, y: 50 + i * 58 })), et('dt', 'un braț', 180, 315, '#bfdbfe', 18),
  ...[0, 1, 2].map((i) => ({ k: `e${i}`, e: '🧍', m: 40, x: 440, y: 50 + i * 95 })), et('et', 'doi pași', 440, 315, '#bfdbfe', 18),
];
// coloana de gimnastică: linia de nouă copii numără pe trei, apoi numerele fac pași înainte (spre profesor, în jos pe tablă)
const gim = (gata) => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ k: `g${i}`, e: '🧍', m: 38, l: String((i % 3) + 1), x: 60 + i * 63, y: gata ? 90 + (i % 3) * 100 : 90 }));
const PASI_GIM = et('pg', 'nr. 1: pe loc · nr. 2: 2 pași · nr. 3: 4 pași', 312, 364, '#fef9c3', 18);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut am învățat linia și coloana, intervalul cât o palmă și distanța de un braț. Azi mergem mai departe: linia pe două rânduri, intervale și distanțe mai mari și coloana de gimnastică.', s: { obiecte: [{ k: 'sala', e: '🏫', m: 110, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce ne trebuie atâtea feluri de a ne așeza?' },
  { c: 'B', poza: 'arata', t: 'Fiecare formație are rostul ei. Pe două rânduri, clasa ocupă mai puțin loc în lățime. Cu intervale mari avem loc de exerciții. Iar în coloana de gimnastică, toți îl văd pe profesor.' },

  // Linia pe două rânduri
  { cap: 1, c: 'B', poza: 'arata', t: 'Pornim de la linia pe un rând, după înălțime, cu cel mai înalt la flancul drept. La comanda Pe doi, numărați, fiecare spune pe rând unu sau doi, începând de la flancul drept.', s: { obiecte: LINIE } },
  { c: 'B', poza: 'arata', t: 'La comanda Pe două rânduri, marș, numerele unu rămân pe loc. Numerele doi trec în spatele lor, în trei timpi. Timpul unu: un pas înapoi cu piciorul stâng.', s: { obiecte: doua(1), creta: ['Pe două rânduri... marș!'], cretaY: 20 } },
  { c: 'B', poza: 'arata', t: 'Timpul doi: un pas spre dreapta cu piciorul drept, exact în spatele colegului cu numărul unu. Timpul trei: alipim piciorul stâng. Gata, avem o linie pe două rânduri!', s: { obiecte: doua(2) } },
  { c: 'C', poza: 'gandeste', t: 'Și cum ne întoarcem pe un rând?' },
  { c: 'B', poza: 'bucuros', t: 'La comanda Pe un rând, marș, numerele doi fac drumul invers, tot în trei timpi: un pas spre stânga, un pas înainte și alipirea. Linia se reface ca la început.', s: { obiecte: LINIE, creta: ['Pe un rând... marș!'], cretaY: 20 } },
  { c: 'B', q: { text: 'Cine trece în rândul al doilea?', var: ['numerele doi', 'numerele unu', 'cei mai înalți'], corect: 'numerele doi', bine: 'Corect! Numerele unu rămân pe loc, iar numerele doi trec în spatele lor.', rau: 'Numerele unu nu se mișcă. În rândul al doilea trec numerele doi.' } },
  { c: 'B', q: { text: 'Numărul doi ajunge în spatele colegului...', rostit: 'Numărul doi ajunge în spatele cărui coleg?', var: ['din dreapta lui', 'din stânga lui', 'de la capătul liniei'], corect: 'din dreapta lui', bine: 'Bravo! Numărătoarea pornește din dreapta, așa că numărul unu e chiar în dreapta lui. De aceea pasul se face spre dreapta.', rau: 'Am numărat de la flancul drept, deci numărul unu stă în dreapta numărului doi. Pasul se face spre dreapta.' }, s: { obiecte: doua(2), creta: [] } },

  // Intervale și distanțe
  { cap: 2, c: 'B', poza: 'arata', t: 'Intervalul nu e mereu cât o palmă. Când avem nevoie de loc pentru exerciții, profesorul cere interval de un braț sau de două brațe.', s: { obiecte: INTERVALE } },
  { c: 'B', poza: 'arata', t: 'La comanda Cu interval de un braț, la dreapta, aliniați, fiecare ridică brațul stâng lateral. Te depărtezi spre stânga până când degetele colegului din dreapta îți ating umărul. Flancul drept rămâne pe loc.', s: { obiecte: cu(INTERVALE, ['b0', 'b1', 'b2', 'b3', 'bt'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La interval de două brațe, ridicăm ambele brațe lateral, iar vârfurile degetelor ating degetele colegilor. La comanda Drepți, coborâm brațele și privim înainte.', s: { obiecte: cu(INTERVALE, ['c0', 'c1', 'c2', 'c3', 'ct'], { lumina: true }) } },
  { c: 'B', q: { text: 'Urmează exerciții cu brațele întinse lateral. Ce interval e potrivit?', var: ['de două brațe', 'cât o palmă', 'fără interval'], corect: 'de două brațe', bine: 'Corect! Cu interval de două brațe, nimeni nu-și lovește colegul.', rau: 'Cu interval mic, brațele s-ar lovi. Pentru brațe întinse lateral alegem intervalul de două brațe.' } },
  { c: 'B', poza: 'arata', t: 'În coloană, distanța poate fi de un braț sau mai mare, de doi sau de trei pași. Capul coloanei rămâne pe loc, iar ceilalți se depărtează înapoi, numărând pașii.', s: { obiecte: DISTANTE } },
  { c: 'B', q: { text: 'Cum se numește spațiul dintre tine și colegul din fața ta, în coloană?', var: ['distanță', 'interval', 'flanc'], corect: 'distanță', bine: 'Bravo! Față-spate avem distanța. Intervalul e lateral, între colegii de lângă noi.', rau: 'Intervalul e lateral, unul lângă altul. Între cel din față și cel din spate avem distanța.' } },

  // Coloana de gimnastică
  { cap: 3, c: 'B', poza: 'arata', t: 'Coloana de gimnastică are mai multe rânduri, cu loc mare între copii. Iată un fel de a o forma, din linia pe un rând. Întâi ne aliniem cu interval de un braț. Apoi numărăm pe trei.', s: { obiecte: gim(false) } },
  { c: 'B', poza: 'arata', t: 'Apoi fiecare face pași înainte, după numărul spus. De exemplu: numerele unu rămân pe loc, numerele doi fac doi pași, iar numerele trei fac patru pași. Rândurile ies singure în șah!', s: { obiecte: [...gim(true), PASI_GIM] } },
  { c: 'C', poza: 'gandeste', t: 'Și la sfârșit, cum strângem coloana?' },
  { c: 'B', poza: 'bucuros', t: 'Fiecare face înapoi exact câți pași a făcut înainte. Așa revenim în linia de la început. Asta este strângerea coloanei de gimnastică.', s: { obiecte: gim(false) } },
  { c: 'B', q: { text: 'Numerele trei au făcut patru pași înainte. La strângere, câți pași fac înapoi?', var: ['patru', 'doi', 'niciunul'], corect: 'patru', bine: 'Corect! Câți pași înainte, atâția înapoi. Așa linia iese dreaptă.', rau: 'La strângere facem drumul invers: câți pași am făcut înainte, atâția facem înapoi. Deci patru.' }, s: { obiecte: [...gim(true), PASI_GIM] } },
  { c: 'B', poza: 'bucuros', t: 'Acasă, cu familia, puteți exersa linia pe două rânduri pe un hol liber, fără obiecte pe jos. Unul dă comanda, ceilalți numără și trec pe două rânduri.', s: { obiecte: [{ k: 'fam', e: '👨‍👩‍👧‍👦', l: 'formații în familie', m: 110, x: 312, y: 170 }] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte formațiile și alinierea de azi.', s: { obiecte: [], card: { titlu: '⭐ Formații, intervale, distanțe', randuri: ['Numărăm pe doi de la flancul drept', 'Pe două rânduri: numerele doi trec în spatele numerelor unu, în trei timpi', 'Intervalul, lateral: o palmă, un braț sau două brațe', 'Distanța, față-spate: un braț sau câțiva pași', 'Coloana de gimnastică: rânduri în șah; la strângere, aceiași pași înapoi'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Numărăm de la flancul drept. Numerele doi trec în spatele numerelor unu, în trei timpi. Intervalul e lateral, distanța e față-spate. La strângerea coloanei de gimnastică facem înapoi aceiași pași.' });
  return [
    e('La „Pe doi... numărați!” începem de la...', 'La comanda Pe doi, numărați, de unde începem?', 'flancul drept', ['flancul stâng', 'mijlocul liniei']),
    e('În câți timpi trec numerele doi pe rândul al doilea?', null, 'trei', ['doi', 'cinci']),
    e('Primul timp al trecerii pe două rânduri este...', null, 'un pas înapoi cu stângul', ['un pas înainte', 'o săritură']),
    e('La interval de două brațe, brațele stau...', null, 'lateral, amândouă', ['înainte', 'pe șolduri']),
    e('Când mărim distanța în coloană, cine rămâne pe loc?', null, 'capul coloanei', ['coada coloanei', 'toți']),
    e('Rândurile coloanei de gimnastică stau...', null, 'în șah', ['lipite', 'unul lângă altul, fără loc']),
    e('Numerele doi au făcut doi pași înainte. La strângere fac...', null, 'doi pași înapoi', ['patru pași înapoi', 'un pas lateral']),
  ];
}
