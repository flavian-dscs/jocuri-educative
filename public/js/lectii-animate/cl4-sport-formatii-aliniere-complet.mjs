// Educație fizică, clasa a IV-a (varianta Aprofundată): adunarea în linie pe un rând (după înălțime, de la flancul
// drept); numărătoarea pe doi; trecerea în linie pe două rânduri, în trei timpi, și revenirea pe un rând; numărul
// impar de copii; alinierea în linie la intervale de o palmă, un braț, două brațe (flancul drept rămâne pe loc) și în
// coloană la distanțe de un braț sau de câțiva pași (capul coloanei rămâne pe loc); coloana de gimnastică: formarea
// din linie (numărătoare pe trei, pași înainte) și din coloana câte trei (depărtare laterală și față-spate), strângerea;
// capcane; aplicații în sala de sport și în curte. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-formatii-aliniere-complet', baza: 'cl4-sport-formatii-aliniere', titlu: 'Formații pe unul și pe două rânduri, intervale și distanțe', icon: '📏', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-formatii-aliniere'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
// linia pe un rând, privită din față: flancul drept al copiilor e în stânga tablei
const INALT = [64, 60, 56, 52, 48, 46];
const X = (i) => 100 + i * 85;
const nr = (i) => (i % 2 ? 'nr. 2' : 'nr. 1');
const FLANC = et('fd', 'flancul drept', 100, 330);
const PROF = { k: 'prof', e: '🧑‍🏫', l: 'profesorul', m: 50, x: 540, y: 60 };
const ADUNARE = [...INALT.map((m, i) => ({ k: `c${i}`, e: '🧍', m, x: X(i), y: 220 })), FLANC, PROF];
const LINIE = [...INALT.map((m, i) => ({ k: `c${i}`, e: '🧍', m, l: nr(i), x: X(i), y: 220 })), FLANC];
const doua = (t) => [...INALT.map((m, i) => ({ k: `c${i}`, e: '🧍', m, l: nr(i), x: i % 2 && t >= 2 ? X(i - 1) : X(i), y: i % 2 && t ? 120 : 220 })), FLANC];
// linia cu număr impar de copii (cinci): ultimul număr unu rămâne singur
const IMPAR = [...INALT.slice(0, 5).map((m, i) => ({ k: `c${i}`, e: '🧍', m, l: nr(i), x: i % 2 ? X(i - 1) : X(i), y: i % 2 ? 120 : 220 })), FLANC, et('im', 'număr impar: e în regulă', 470, 320, '#bbf7d0', 18)];
const rInt = (y, pas, w, k) => [...[0, 1, 2, 3].map((i) => ({ k: `${k}${i}`, e: '🧍', m: 40, x: 60 + i * pas, y })), et(`${k}t`, w, 530, y, '#bbf7d0', 18)];
const INTERVALE = [...rInt(80, 50, 'o palmă', 'a'), ...rInt(190, 85, 'un braț', 'b'), ...rInt(300, 115, 'două brațe', 'c')];
const DISTANTE = [
  ...[0, 1, 2, 3].map((i) => ({ k: `d${i}`, e: '🧍', m: 40, x: 180, y: 50 + i * 58 })), et('dt', 'un braț', 180, 315, '#bfdbfe', 18),
  ...[0, 1, 2].map((i) => ({ k: `e${i}`, e: '🧍', m: 40, x: 440, y: 50 + i * 95 })), et('et', 'doi pași', 440, 315, '#bfdbfe', 18),
];
const gim = (gata) => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ k: `g${i}`, e: '🧍', m: 38, l: String((i % 3) + 1), x: 60 + i * 63, y: gata ? 90 + (i % 3) * 100 : 90 }));
const PASI_GIM = et('pg', 'nr. 1: pe loc · nr. 2: 2 pași · nr. 3: 4 pași', 312, 364, '#fef9c3', 18);
// coloana câte trei, apoi depărtată lateral și față-spate (capul coloanei sus)
const trei = (lat, fs) => [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => ({ k: `t${r}${c}`, e: '🧍', m: 38, x: 312 + (c - 1) * lat, y: 70 + r * fs })));
const GRESELI = coloanaCuv([['x1', '❌ numărul doi pleacă spre stânga'], ['x2', '❌ flancul drept se mută la aliniere'], ['x3', '❌ brațele rămân sus după Drepți'], ['x4', '❌ la strângere, alt număr de pași']], 80, { m: 20, bg: '#fee2e2' }, 72);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut ai învățat linia, coloana, intervalul și distanța. Azi le ducem mai departe: linia pe două rânduri, intervale și distanțe diferite și două feluri de a forma coloana de gimnastică.', s: { obiecte: [{ k: 'sala', e: '🏫', m: 110, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar o linie e o linie. Ce poate fi greu?' },
  { c: 'B', poza: 'arata', t: 'Gândește-te la o clasă mare într-o sală mică. O linie lungă nu încape, așa că trecem pe două rânduri. Iar la exerciții cu brațele, avem nevoie de loc mult între noi.' },
  { c: 'B', q: { text: 'Mai ții minte? Spațiul lateral dintre doi colegi se numește...', rostit: 'Mai ții minte? Cum se numește spațiul lateral dintre doi colegi?', var: ['interval', 'distanță', 'front'], corect: 'interval', bine: 'Corect! Lateral avem intervalul, iar față-spate avem distanța.', rau: 'Spațiul lateral, dintre doi colegi așezați unul lângă altul, se numește interval.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Totul începe cu adunarea. La comanda Clasa, în linie pe un rând, adunarea, profesorul arată locul liniei. Cel mai înalt se așază primul, la flancul drept, iar ceilalți vin repede, după înălțime.', s: { obiecte: ADUNARE } },
  { c: 'B', poza: 'arata', t: 'La comanda Pe doi, numărați, numărăm de la flancul drept spre cel stâng. Fiecare spune tare unu sau doi și întoarce scurt capul spre colegul din stânga, apoi privește iar înainte.', s: { obiecte: LINIE } },
  { c: 'B', q: { text: 'Ești al cincilea copil de la flancul drept. Ce număr spui?', rostit: 'Ești al cincilea copil de la flancul drept. Ce număr spui la numărătoarea pe doi?', var: ['unu', 'doi', 'cinci'], corect: 'unu', bine: 'Bravo! Unu, doi, unu, doi, unu: al cincilea spune unu.', rau: 'Numărăm pe doi: unu, doi, unu, doi, unu. Al cincilea copil spune unu.' } },
  { c: 'B', poza: 'arata', t: 'La comanda Pe două rânduri, marș, numerele unu rămân pe loc. Numerele doi lucrează în trei timpi. Timpul unu: un pas înapoi cu piciorul stâng.', s: { obiecte: doua(1), creta: ['Pe două rânduri... marș!'], cretaY: 20 } },
  { c: 'B', poza: 'arata', t: 'Timpul doi: un pas spre dreapta cu piciorul drept, exact în spatele numărului unu. Timpul trei: alipim piciorul stâng. Rândul al doilea stă cam la un pas în spatele primului.', s: { obiecte: doua(2) } },
  { c: 'C', poza: 'gandeste', t: 'De ce trebuie să numărăm timpii? N-ar fi mai repede să ne ducem fiecare cum vrem?' },
  { c: 'B', poza: 'bucuros', t: 'Când toți fac aceiași pași, în același timp, nimeni nu se ciocnește și formația iese perfectă dintr-odată. Arată și foarte frumos!' },
  { c: 'B', poza: 'arata', t: 'La comanda Pe un rând, marș, numerele doi fac drumul invers, tot în trei timpi: un pas spre stânga, un pas înainte și alipirea. Linia pe un rând se reface.', s: { obiecte: LINIE, creta: ['Pe un rând... marș!'], cretaY: 20 } },
  { c: 'B', poza: 'arata', t: 'Dacă suntem un număr impar de copii, ultimul număr unu nu are pe nimeni în spate. Nu e nicio problemă: el rămâne la locul lui.', s: { obiecte: IMPAR, creta: [] } },
  { c: 'B', q: { text: 'În ce parte face numărul doi pasul al doilea?', var: ['spre dreapta', 'spre stânga', 'înainte'], corect: 'spre dreapta', bine: 'Corect! Numărul unu e în dreapta lui, așa că pasul se face spre dreapta.', rau: 'Am numărat de la flancul drept, deci numărul unu stă în dreapta numărului doi. Pasul al doilea se face spre dreapta.' }, s: { obiecte: doua(2) } },
  { c: 'B', poza: 'arata', t: 'Acum intervalele. Cel obișnuit e cât o palmă. Pentru exerciții, profesorul poate cere interval de un braț sau de două brațe.', s: { obiecte: INTERVALE } },
  { c: 'B', poza: 'arata', t: 'La comanda Cu interval de un braț, la dreapta, aliniați, fiecare ridică brațul stâng lateral și întoarce capul spre dreapta. Te depărtezi spre stânga până când degetele colegului din dreapta îți ating umărul. Flancul drept rămâne pe loc.', s: { obiecte: cu(INTERVALE, ['b0', 'b1', 'b2', 'b3', 'bt'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La interval de două brațe, ridicăm ambele brațe lateral, iar vârfurile degetelor ating degetele colegilor. La comanda Drepți, coborâm brațele și privim înainte.', s: { obiecte: cu(INTERVALE, ['c0', 'c1', 'c2', 'c3', 'ct'], { lumina: true }) } },
  { c: 'B', q: { text: 'La alinierea „Cu interval de un braț, la dreapta”, cine nu se mișcă?', rostit: 'La alinierea cu interval de un braț, la dreapta, cine nu se mișcă?', var: ['flancul drept', 'flancul stâng', 'nimeni'], corect: 'flancul drept', bine: 'Bravo! Ne aliniem după flancul drept, deci el rămâne pe loc, iar ceilalți se depărtează spre stânga.', rau: 'Ne aliniem la dreapta, adică după flancul drept. El rămâne pe loc, iar ceilalți se depărtează spre stânga.' } },
  { c: 'B', poza: 'arata', t: 'În coloană, distanța obișnuită e de un braț. Profesorul poate cere și doi sau trei pași. Capul coloanei rămâne pe loc, iar ceilalți se depărtează înapoi, numărând pașii, și privesc ceafa colegului din față.', s: { obiecte: DISTANTE } },
  { c: 'B', poza: 'arata', t: 'Coloana de gimnastică are mai multe rânduri, așezate în șah, cu loc mare între copii. Primul fel de a o forma: din linia pe un rând, aliniată cu interval de un braț. Numărăm pe trei.', s: { obiecte: gim(false) } },
  { c: 'B', poza: 'arata', t: 'Apoi fiecare face pași înainte, după numărul spus. De exemplu: numerele unu rămân pe loc, numerele doi fac doi pași, iar numerele trei fac patru pași. Rândurile ies singure în șah.', s: { obiecte: [...gim(true), PASI_GIM] } },
  { c: 'B', poza: 'arata', t: 'Al doilea fel: din coloana câte trei. Coloana din mijloc rămâne pe loc. Cea din dreapta se depărtează spre dreapta, iar cea din stânga spre stânga, cu pași laterali.', s: { obiecte: trei(150, 60) } },
  { c: 'B', poza: 'arata', t: 'Apoi rândurile se depărtează față-spate: primul rând rămâne pe loc, iar celelalte fac pași înapoi, numărați. Acum fiecare are loc de jur împrejur.', s: { obiecte: trei(190, 110) } },
  { c: 'B', poza: 'arata', t: 'La strângerea coloanei de gimnastică facem drumul invers: fiecare face înapoi exact pașii pe care i-a făcut, în sens opus. Revenim în formația de la început.', s: { obiecte: gim(false) } },
  { c: 'B', q: { text: 'Numerele doi au făcut doi pași înainte. Ce fac la strângere?', var: ['doi pași înapoi', 'patru pași înapoi', 'rămân pe loc'], corect: 'doi pași înapoi', bine: 'Corect! Câți pași înainte, atâția înapoi.', rau: 'La strângere facem drumul invers, cu același număr de pași: doi pași înapoi.' }, s: { obiecte: [...gim(true), PASI_GIM] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să exersăm! Tu ești numărul doi, iar profesorul spune Pe două rânduri, marș. Ce faci?', s: { obiecte: LINIE } },
  { c: 'C', poza: 'gandeste', t: 'Fac un pas înapoi cu dreptul, apoi un pas spre stânga, în spatele colegului din stânga.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Pasul înapoi se face cu piciorul stâng. Apoi mergi spre dreapta, în spatele numărului unu de lângă tine. Ultimul timp: alipești stângul.', s: { obiecte: doua(2), creta: ['1: înapoi cu stângul', '2: spre dreapta cu dreptul', '3: alipim stângul'], cretaY: 20 } },
  { c: 'B', q: { text: 'O linie de 24 de copii trece pe două rânduri. Câți copii sunt în rândul al doilea?', rostit: 'O linie de douăzeci și patru de copii trece pe două rânduri. Câți copii sunt în rândul al doilea?', var: ['12', '24', '6'], corect: '12', bine: 'Bravo! Jumătate sunt numere doi: douăsprezece din douăzeci și patru.', rau: 'Numerele unu și doi se succed, deci jumătate dintre copii sunt numere doi: douăsprezece.' }, s: { creta: [] } },
  { c: 'B', q: { text: 'O linie numără pe trei, apoi formează coloana de gimnastică. Câte rânduri are coloana?', var: ['trei', 'două', 'șase'], corect: 'trei', bine: 'Corect! Fiecare număr formează un rând: unu, doi și trei.', rau: 'Numerele unu, doi și trei fac fiecare câte un rând. Deci coloana are trei rânduri.' }, s: { obiecte: [...gim(true), PASI_GIM] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum câteva capcane. Prima: numărul doi pleacă spre stânga și ajunge în spatele colegului greșit. Ține minte: numărul unu al tău e în dreapta ta.', s: { obiecte: cu(GRESELI, 'x1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua: la alinierea la dreapta, se mută și flancul drept, iar linia începe să alunece. Flancul drept stă pe loc, iar ceilalți se potrivesc după el.', s: { obiecte: cu(GRESELI, 'x2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: după comanda Drepți, unii rămân cu brațele ridicate. A patra: la strângere, unii fac alt număr de pași și linia iese strâmbă.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Te-ai aliniat cu interval de două brațe. Ce faci la comanda „Drepți!”?', rostit: 'Te-ai aliniat cu interval de două brațe. Ce faci la comanda Drepți?', var: ['cobor brațele, privesc înainte', 'țin brațele sus', 'mă apropii de colegi'], corect: 'cobor brațele, privesc înainte', bine: 'Bravo! Intervalul rămâne, dar brațele coboară lângă corp.', rau: 'La Drepți coborâm brațele și privim înainte. Intervalul rămâne așa cum l-am făcut.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'În sala de sport, o clasă mare nu încape pe un rând. Profesorul cere linie pe două rânduri, iar toată clasa se vede și se aude mai bine.', s: { obiecte: doua(2), creta: [] } },
  { c: 'B', poza: 'arata', t: 'În curte, pentru încălzire, formăm coloana de gimnastică. Fiecare verifică locul: întinde brațele lateral și înainte. Dacă nu atinge pe nimeni, locul e bun.', s: { obiecte: [...gim(true), et('ok', 'verificăm: brațele lateral și înainte', 312, 364, '#bbf7d0', 18)] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă în dreptul meu e un stâlp sau o bancă?' },
  { c: 'B', poza: 'bucuros', t: 'Spui imediat profesorului. El mută formația sau îți arată alt loc. Siguranța e mai importantă decât o linie perfectă.' },
  { c: 'B', q: { text: 'Urmează exerciții cu săritura pe loc și brațele lateral. Ce formație e potrivită?', var: ['coloana de gimnastică', 'linia lipită, fără interval', 'coloana câte unul, la un braț'], corect: 'coloana de gimnastică', bine: 'Corect! În coloana de gimnastică fiecare are loc de jur împrejur.', rau: 'La exerciții cu brațele lateral avem nevoie de loc în toate părțile. Coloana de gimnastică ne dă acest loc.' } },
  { c: 'B', poza: 'bucuros', t: 'Acasă, cu familia, pe un hol liber, puteți exersa numărătoarea pe doi și trecerea pe două rânduri. Cine dă comanda verifică timpii.', s: { obiecte: [{ k: 'fam', e: '👨‍👩‍👧‍👦', l: 'formații în familie', m: 110, x: 312, y: 170 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile formațiilor și ale alinierii.', s: { obiecte: [], card: { titlu: '⭐ Formații, intervale, distanțe', randuri: ['Adunarea în linie: după înălțime, de la flancul drept', 'Pe două rânduri: numerele doi, în trei timpi, în spatele numerelor unu', 'Intervalul, lateral: o palmă, un braț, două brațe; flancul drept stă pe loc', 'Distanța, față-spate: un braț sau câțiva pași; capul coloanei stă pe loc', 'Coloana de gimnastică: rânduri în șah; la strângere, aceiași pași înapoi'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Numărăm de la flancul drept. Numerele doi trec în spatele numerelor unu, în trei timpi. Intervalul e lateral, distanța e față-spate. La strângerea coloanei de gimnastică facem înapoi aceiași pași.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('La adunarea în linie, primul se așază...', null, 'cel mai înalt, la flancul drept', ['cel mai scund', 'oricine'], 'Linia de adunare se face după înălțime, începând cu cel mai înalt, la flancul drept.'),
    b('Cine trece în rândul al doilea?', null, 'numerele doi', ['numerele unu', 'cei mai înalți']),
    b('În câți timpi trec numerele doi pe rândul al doilea?', null, 'trei', ['doi', 'patru']),
    // mediu
    e('Primul timp al trecerii pe două rânduri este...', null, 'un pas înapoi cu stângul', ['un pas înapoi cu dreptul', 'un pas înainte']),
    e('La interval de un braț, ce braț ridici când ne aliniem la dreapta?', null, 'stângul', ['dreptul', 'amândouă'], 'Flancul drept stă pe loc. Fiecare ridică brațul stâng, spre colegul care se depărtează spre stânga.'),
    e('Când mărim distanța în coloană, cine rămâne pe loc?', null, 'capul coloanei', ['coada coloanei', 'toți']),
    e('Din coloana câte trei, ce coloană rămâne pe loc la depărtare?', null, 'cea din mijloc', ['cea din dreapta', 'cea din stânga'], 'Coloana din mijloc stă pe loc; cele din margini se depărtează lateral.'),
    // de gândire
    e('O linie de 30 de copii trece pe două rânduri. Câți rămân în primul rând?', 'O linie de treizeci de copii trece pe două rânduri. Câți rămân în primul rând?', '15', ['30', '10'], 'Numerele unu rămân pe loc: jumătate dintre copii, adică cincisprezece.'),
    e('Linia are 7 copii. Ce face ultimul număr unu?', 'Linia are șapte copii. Ce face ultimul număr unu?', 'rămâne singur pe loc', ['pleacă din linie', 'trece și el în spate'], 'La un număr impar de copii, ultimul număr unu nu are pe nimeni în spate. Rămâne la locul lui.'),
  ];
}
