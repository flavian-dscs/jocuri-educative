// Educație fizică, clasa a IV-a (varianta Completă / Integrală): toată lecția despre formații și aliniere, spusă concis.
// Ce știm deja (linia, coloana, frontul, flancurile, intervalul, distanța, alinierea încheiată cu Drepți). Adunarea în
// linie pe un rând (după înălțime, de la flancul drept) și numărătoarea (pe doi, pe trei, de la dreapta spre stânga).
// Linia pe două rânduri: trecerea numerelor doi în trei timpi, revenirea pe un rând, numărul impar. Alinierea în linie
// la intervale de o palmă, un braț, două brațe (la dreapta și la stânga). Alinierea în coloană la distanța de un braț sau
// de câțiva pași. Coloana de gimnastică: rostul ei, formarea din linie (numărătoare și pași înainte) și din coloana
// câte trei (depărtare laterală și față-spate), strângerea. Capcane. Aplicăm. Variantele: cl4-sport-formatii-aliniere
// (De bază) și -complet (Aprofundată). Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-formatii-aliniere-integral', baza: 'cl4-sport-formatii-aliniere', titlu: 'Formații pe unul și pe două rânduri, intervale și distanțe', icon: '📏', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-formatii-aliniere'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Adunarea și numărătoarea', 'Linia pe două rânduri', 'Intervale în linie', 'Distanțe în coloană', 'Coloana de gimnastică', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
// linia pe un rând, privită din față: flancul drept al copiilor e în stânga tablei
const INALT = [64, 60, 56, 52, 48, 46];
const X = (i) => 100 + i * 85;
const nr = (i) => (i % 2 ? 'nr. 2' : 'nr. 1');
const FLANC = et('fd', 'flancul drept', 100, 330);
const PROF = { k: 'prof', e: '🧑‍🏫', l: 'profesorul', m: 50, x: 540, y: 60 };
const STIM = [...INALT.map((m, i) => ({ k: `c${i}`, e: '🧍', m, x: X(i), y: 200 })), FLANC, et('fs', 'flancul stâng', 525, 330), et('fr', 'frontul: privim spre tine', 312, 70, '#bbf7d0')];
const RECAP = [et('r1', 'interval: lateral', 160, 100, '#bbf7d0', 22), et('r2', 'distanță: față-spate', 464, 100, '#bfdbfe', 22), et('r3', 'La dreapta... aliniați! → capul spre flancul drept', 312, 200, '#fef9c3', 18), et('r4', 'în coloană: privim ceafa colegului', 312, 260, '#fef9c3', 18), et('r5', 'orice aliniere se încheie cu Drepți!', 312, 320, '#fde68a', 18)];
const ADUNARE = [...INALT.map((m, i) => ({ k: `c${i}`, e: '🧍', m, x: X(i), y: 220 })), FLANC, PROF];
const LINIE = [...INALT.map((m, i) => ({ k: `c${i}`, e: '🧍', m, l: nr(i), x: X(i), y: 220 })), FLANC];
const LINIE3 = [...INALT.map((m, i) => ({ k: `c${i}`, e: '🧍', m, l: `nr. ${(i % 3) + 1}`, x: X(i), y: 220 })), FLANC];
const doua = (t) => [...INALT.map((m, i) => ({ k: `c${i}`, e: '🧍', m, l: nr(i), x: i % 2 && t >= 2 ? X(i - 1) : X(i), y: i % 2 && t ? 120 : 220 })), FLANC];
const IMPAR = [...INALT.slice(0, 5).map((m, i) => ({ k: `c${i}`, e: '🧍', m, l: nr(i), x: i % 2 ? X(i - 1) : X(i), y: i % 2 ? 120 : 220 })), FLANC, et('im', 'număr impar: e în regulă', 470, 320, '#bbf7d0', 18)];
const rInt = (y, pas, w, k) => [...[0, 1, 2, 3].map((i) => ({ k: `${k}${i}`, e: '🧍', m: 40, x: 60 + i * pas, y })), et(`${k}t`, w, 530, y, '#bbf7d0', 18)];
const INTERVALE = [...rInt(80, 50, 'o palmă', 'a'), ...rInt(190, 85, 'un braț', 'b'), ...rInt(300, 115, 'două brațe', 'c')];
const DISTANTE = [
  ...[0, 1, 2, 3].map((i) => ({ k: `d${i}`, e: '🧍', m: 40, x: 180, y: 50 + i * 58 })), et('dt', 'un braț', 180, 315, '#bfdbfe', 18),
  ...[0, 1, 2].map((i) => ({ k: `e${i}`, e: '🧍', m: 40, x: 440, y: 50 + i * 95 })), et('et', 'doi pași', 440, 315, '#bfdbfe', 18),
];
const gim = (gata) => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ k: `g${i}`, e: '🧍', m: 38, l: String((i % 3) + 1), x: 60 + i * 63, y: gata ? 90 + (i % 3) * 100 : 90 }));
const PASI_GIM = et('pg', 'nr. 1: pe loc · nr. 2: 2 pași · nr. 3: 4 pași', 312, 364, '#fef9c3', 18);
const trei = (lat, fs) => [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => ({ k: `t${r}${c}`, e: '🧍', m: 38, x: 312 + (c - 1) * lat, y: 70 + r * fs })));
const GRESELI = coloanaCuv([['x1', '❌ numărul doi pleacă spre stânga'], ['x2', '❌ flancul drept se mută la aliniere'], ['x3', '❌ brațele rămân sus după Drepți'], ['x4', '❌ la strângere, alt număr de pași']], 80, { m: 20, bg: '#fee2e2' }, 72);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi parcurgem toată lecția despre formații și aliniere: adunarea pe unul și pe două rânduri, alinierea la intervale și distanțe diferite și coloana de gimnastică, cum o formăm și cum o strângem.', s: { obiecte: [{ k: 'sala', e: '🏫', m: 110, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'La ce ne folosesc atâtea formații?' },
  { c: 'B', poza: 'arata', t: 'Ne ajută să ne organizăm repede și în siguranță. Fiecare formație se potrivește cu un moment al orei: adunarea, explicațiile, încălzirea sau jocul.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Să ne amintim. În linie stăm unul lângă altul, în coloană unul în spatele altuia. Partea spre care privește linia este frontul, iar capetele ei sunt flancul drept și flancul stâng.', s: { obiecte: STIM } },
  { c: 'B', poza: 'arata', t: 'Intervalul este spațiul lateral, iar distanța este spațiul față-spate. La aliniere întoarcem capul spre flancul după care ne aliniem, iar în coloană privim ceafa colegului. Orice aliniere se încheie cu Drepți.', s: { obiecte: RECAP } },
  { c: 'B', q: { text: 'Stai în coloană. Cum se numește spațiul dintre tine și colegul din față?', var: ['distanța', 'intervalul', 'frontul'], corect: 'distanța', bine: 'Corect! Față-spate avem distanța, iar lateral avem intervalul.', rau: 'Intervalul e lateral, între colegii de lângă noi. Între cel din față și cel din spate avem distanța.' } },
  { c: 'B', q: { text: 'Copiii din linie privesc spre tine. Flancul lor drept e în partea ta...', rostit: 'Copiii din linie privesc spre tine. Flancul lor drept e în partea ta stângă sau în cea dreaptă?', var: ['stângă', 'dreaptă'], corect: 'stângă', bine: 'Bravo! Față în față, dreapta lor e în stânga ta. De aceea pe tablă flancul drept apare în stânga.', rau: 'Când stai față în față cu cineva, dreapta lui e în stânga ta. Flancul drept al liniei e în stânga ta.' }, s: { obiecte: STIM } },

  // Adunarea și numărătoarea
  { cap: 2, c: 'B', poza: 'arata', t: 'Ora începe cu adunarea. La comanda Clasa, în linie pe un rând, adunarea, profesorul arată locul liniei. Cel mai înalt se așază primul, la flancul drept, iar ceilalți vin repede și în liniște, după înălțime, cu interval cât o palmă.', s: { obiecte: ADUNARE } },
  { c: 'B', poza: 'arata', t: 'Pentru formațiile noi numărăm. La comanda Pe doi, numărați, numărăm de la flancul drept spre cel stâng. Fiecare spune tare numărul și întoarce scurt capul spre colegul din stânga. La fel numărăm pe trei sau pe patru.', s: { obiecte: LINIE } },
  { c: 'C', poza: 'gandeste', t: 'De ce întoarcem capul spre stânga când spunem numărul?' },
  { c: 'B', poza: 'bucuros', t: 'Ca să te audă bine colegul din stânga, care spune numărul următor. Apoi privești iar înainte și ții minte numărul tău.' },
  { c: 'B', q: { text: 'Numărăm pe doi. Ești al cincilea copil de la flancul drept. Ce număr spui?', var: ['unu', 'doi', 'cinci'], corect: 'unu', bine: 'Bravo! Unu, doi, unu, doi, unu: al cincilea spune unu.', rau: 'Pe doi numărăm așa: unu, doi, unu, doi, unu. Al cincilea copil spune unu.' } },
  { c: 'B', q: { text: 'Numărăm pe trei. Ești al șaselea copil de la flancul drept. Ce număr spui?', var: ['trei', 'unu', 'șase'], corect: 'trei', bine: 'Corect! Unu, doi, trei, unu, doi, trei: al șaselea spune trei.', rau: 'Pe trei numărăm: unu, doi, trei, apoi din nou unu, doi, trei. Al șaselea spune trei.' }, s: { obiecte: LINIE3 } },

  // Linia pe două rânduri
  { cap: 3, c: 'B', poza: 'arata', t: 'Când clasa e mare sau sala e mică, trecem în linie pe două rânduri. Întâi numărăm pe doi. La comanda Pe două rânduri, marș, numerele unu rămân pe loc, iar numerele doi lucrează în trei timpi.', s: { obiecte: LINIE } },
  { c: 'B', poza: 'arata', t: 'Timpul unu: un pas înapoi cu piciorul stâng.', s: { obiecte: doua(1), creta: ['Pe două rânduri... marș!'], cretaY: 20 } },
  { c: 'B', poza: 'arata', t: 'Timpul doi: un pas spre dreapta cu piciorul drept, exact în spatele numărului unu. Timpul trei: alipim piciorul stâng. Rândul al doilea stă cam la un pas în spatele primului.', s: { obiecte: doua(2), creta: ['1: înapoi cu stângul', '2: spre dreapta cu dreptul', '3: alipim stângul'] } },
  { c: 'B', poza: 'arata', t: 'La comanda Pe un rând, marș, numerele doi fac drumul invers, tot în trei timpi: un pas spre stânga, un pas înainte și alipirea. Linia pe un rând se reface.', s: { obiecte: LINIE, creta: ['Pe un rând... marș!'] } },
  { c: 'B', poza: 'arata', t: 'Dacă suntem un număr impar de copii, ultimul număr unu nu are pe nimeni în spate. El rămâne la locul lui, și e în regulă.', s: { obiecte: IMPAR, creta: [] } },
  { c: 'B', q: { text: 'La comanda „Pe două rânduri... marș!”, cine rămâne pe loc?', rostit: 'La comanda Pe două rânduri, marș, cine rămâne pe loc?', var: ['numerele unu', 'numerele doi', 'nimeni'], corect: 'numerele unu', bine: 'Corect! Numerele unu stau pe loc, iar numerele doi trec în spatele lor.', rau: 'Numerele doi se mișcă. Numerele unu rămân pe loc și formează primul rând.' } },
  { c: 'B', q: { text: 'În ce parte face numărul doi pasul al doilea?', var: ['spre dreapta', 'spre stânga', 'înainte'], corect: 'spre dreapta', bine: 'Bravo! Numărul unu e în dreapta lui, așa că pasul se face spre dreapta.', rau: 'Am numărat de la flancul drept, deci numărul unu stă în dreapta numărului doi. Pasul se face spre dreapta.' }, s: { obiecte: doua(2) } },

  // Intervale în linie
  { cap: 4, c: 'B', poza: 'arata', t: 'Intervalul obișnuit e cât o palmă. Pentru exerciții avem nevoie de mai mult loc, așa că profesorul cere interval de un braț sau de două brațe.', s: { obiecte: INTERVALE } },
  { c: 'B', poza: 'arata', t: 'La comanda Cu interval de un braț, la dreapta, aliniați, fiecare ridică brațul stâng lateral și întoarce capul spre dreapta. Te depărtezi spre stânga până când degetele colegului din dreapta îți ating umărul. Flancul drept rămâne pe loc.', s: { obiecte: cu(INTERVALE, ['b0', 'b1', 'b2', 'b3', 'bt'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La interval de două brațe ridicăm ambele brațe lateral, iar vârfurile degetelor ating degetele colegilor. La comanda Drepți, coborâm brațele și privim înainte. Intervalul rămâne.', s: { obiecte: cu(INTERVALE, ['c0', 'c1', 'c2', 'c3', 'ct'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Ne putem alinia și la stânga, cu interval?' },
  { c: 'B', poza: 'bucuros', t: 'Da, totul în oglindă. Atunci flancul stâng rămâne pe loc, întoarcem capul spre stânga, ridicăm brațul drept și ne depărtăm spre dreapta.' },
  { c: 'B', q: { text: 'La alinierea cu interval de un braț, la dreapta, cine nu se mișcă?', var: ['flancul drept', 'flancul stâng', 'nimeni'], corect: 'flancul drept', bine: 'Corect! Ne aliniem după flancul drept, deci el rămâne pe loc.', rau: 'Ne aliniem la dreapta, adică după flancul drept. El rămâne pe loc, iar ceilalți se depărtează spre stânga.' }, s: { obiecte: INTERVALE } },
  { c: 'B', q: { text: 'Urmează exerciții cu brațele întinse lateral. Ce interval alegem?', var: ['de două brațe', 'cât o palmă', 'fără interval'], corect: 'de două brațe', bine: 'Bravo! Cu interval de două brațe, nimeni nu-și lovește colegul.', rau: 'Cu interval mic, brațele s-ar lovi. Pentru brațe întinse lateral alegem intervalul de două brațe.' } },

  // Distanțe în coloană
  { cap: 5, c: 'B', poza: 'arata', t: 'În coloană ne aliniem din față: privim ceafa colegului din fața noastră. Distanța obișnuită e de un braț: brațul întins înainte abia atinge umărul colegului.', s: { obiecte: cu(DISTANTE, ['d0', 'd1', 'd2', 'd3', 'dt'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Profesorul poate cere o distanță mai mare, de doi sau de trei pași. Capul coloanei rămâne pe loc, iar ceilalți se depărtează înapoi, unul după altul, numărând pașii.', s: { obiecte: cu(DISTANTE, ['e0', 'e1', 'e2', 'et'], { lumina: true }) } },
  { c: 'B', q: { text: 'Mărim distanța în coloană. Cine rămâne pe loc?', var: ['capul coloanei', 'coada coloanei', 'toți'], corect: 'capul coloanei', bine: 'Corect! Primul din coloană stă pe loc, iar ceilalți se depărtează înapoi.', rau: 'Ne aliniem din față, deci capul coloanei rămâne pe loc. Ceilalți se depărtează înapoi.' } },
  { c: 'B', q: { text: 'În coloană, vezi doi colegi în fața ta, nu doar unul. Ce faci?', var: ['mă mut lateral, până văd doar o ceafă', 'rămân așa', 'mă mut în față'], corect: 'mă mut lateral, până văd doar o ceafă', bine: 'Bravo! Când vezi doar ceafa colegului din față, coloana e dreaptă.', rau: 'Dacă vezi mai mulți colegi, ai ieșit din coloană. Te muți puțin lateral, până vezi doar ceafa celui din față.' } },

  // Coloana de gimnastică
  { cap: 6, c: 'B', poza: 'arata', t: 'Pentru încălzire și pentru exerciții libere folosim coloana de gimnastică. Are mai multe rânduri, așezate în șah, cu loc mare între copii. Așa fiecare are loc de jur împrejur și toți îl văd pe profesor.', s: { obiecte: [...gim(true)] } },
  { c: 'B', poza: 'arata', t: 'Primul fel de a o forma: din linia pe un rând. Ne aliniem cu interval de un braț și numărăm pe trei.', s: { obiecte: gim(false) } },
  { c: 'B', poza: 'arata', t: 'Apoi fiecare face pași înainte, după numărul spus, cât cere profesorul. De exemplu: numerele unu rămân pe loc, numerele doi fac doi pași, iar numerele trei fac patru pași. Rândurile ies singure în șah.', s: { obiecte: [...gim(true), PASI_GIM] } },
  { c: 'B', poza: 'arata', t: 'Al doilea fel: din coloana câte trei. Coloana din mijloc rămâne pe loc. Cea din dreapta se depărtează spre dreapta, iar cea din stânga spre stânga, cu pași laterali.', s: { obiecte: trei(150, 60) } },
  { c: 'B', poza: 'arata', t: 'Apoi rândurile se depărtează față-spate: primul rând rămâne pe loc, iar celelalte fac pași înapoi, numărați.', s: { obiecte: trei(190, 110) } },
  { c: 'B', poza: 'arata', t: 'La sfârșit urmează strângerea coloanei. Fiecare face exact aceiași pași, dar în sens opus. Revenim în formația de la început, apoi ne aliniem.', s: { obiecte: gim(false) } },
  { c: 'B', q: { text: 'Numerele trei au făcut patru pași înainte. La strângere, ce fac?', var: ['patru pași înapoi', 'doi pași înapoi', 'rămân pe loc'], corect: 'patru pași înapoi', bine: 'Corect! Câți pași înainte, atâția înapoi.', rau: 'La strângere facem drumul invers, cu același număr de pași: patru pași înapoi.' }, s: { obiecte: [...gim(true), PASI_GIM] } },
  { c: 'B', q: { text: 'De ce stau rândurile coloanei de gimnastică în șah?', var: ['ca toți să-l vadă pe profesor', 'ca să ocupe mai puțin loc', 'ca să putem vorbi'], corect: 'ca toți să-l vadă pe profesor', bine: 'Bravo! Fiecare privește prin golul dintre doi colegi din față și îl vede pe profesor.', rau: 'În șah, fiecare copil stă în dreptul golului dintre doi colegi din rândul din față. Așa toți îl văd pe profesor.' } },
  { c: 'B', q: { text: 'Din coloana câte trei, ce coloană rămâne pe loc la depărtarea laterală?', var: ['cea din mijloc', 'cea din dreapta', 'cea din stânga'], corect: 'cea din mijloc', bine: 'Corect! Coloana din mijloc stă pe loc, iar cele din margini se depărtează.', rau: 'Coloanele din margini se depărtează spre dreapta și spre stânga. Cea din mijloc rămâne pe loc.' }, s: { obiecte: trei(190, 110) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum capcanele. Prima: numărul doi pleacă spre stânga și ajunge în spatele colegului greșit. A doua: la alinierea la dreapta se mută și flancul drept, iar linia alunecă.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: după Drepți, unii rămân cu brațele ridicate. A patra: la strângere, unii fac alt număr de pași, iar linia iese strâmbă.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Te-ai aliniat cu interval de două brațe. Ce faci la comanda „Drepți!”?', rostit: 'Te-ai aliniat cu interval de două brațe. Ce faci la comanda Drepți?', var: ['cobor brațele, privesc înainte', 'țin brațele sus', 'mă apropii de colegi'], corect: 'cobor brațele, privesc înainte', bine: 'Bravo! Intervalul rămâne, dar brațele coboară lângă corp.', rau: 'La Drepți coborâm brațele și privim înainte. Intervalul rămâne așa cum l-am făcut.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'În sala de sport, o clasă mare nu încape pe un rând. Profesorul cere linie pe două rânduri, iar toată clasa se vede și se aude mai bine.', s: { obiecte: doua(2) } },
  { c: 'B', q: { text: 'O linie de 24 de copii trece pe două rânduri. Câți copii sunt în rândul al doilea?', rostit: 'O linie de douăzeci și patru de copii trece pe două rânduri. Câți copii sunt în rândul al doilea?', var: ['12', '24', '6'], corect: '12', bine: 'Corect! Jumătate sunt numere doi: douăsprezece din douăzeci și patru.', rau: 'Numerele unu și doi se succed, deci jumătate dintre copii sunt numere doi: douăsprezece.' } },
  { c: 'B', poza: 'arata', t: 'În curte, pentru încălzire, formăm coloana de gimnastică. Fiecare verifică locul întinzând brațele lateral și înainte. Dacă în dreptul tău e un stâlp, o bancă sau o groapă, spui imediat profesorului.', s: { obiecte: [...gim(true), et('ok', 'verificăm: brațele lateral și înainte', 312, 364, '#bbf7d0', 18)] } },
  { c: 'B', q: { text: 'Urmează sărituri pe loc, cu brațele lateral. Ce formație e cea mai potrivită?', var: ['coloana de gimnastică', 'linia fără interval', 'coloana câte unul, la un braț'], corect: 'coloana de gimnastică', bine: 'Bravo! În coloana de gimnastică fiecare are loc de jur împrejur.', rau: 'La exerciții cu brațele lateral avem nevoie de loc în toate părțile. Coloana de gimnastică ne dă acest loc.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată, ca să ții minte tot.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Adunarea în linie: după înălțime, de la flancul drept.', 'Numărăm de la flancul drept, cu capul întors scurt spre stânga.', 'Pe două rânduri: numerele doi, în trei timpi, în spatele numerelor unu.', 'Intervalul, lateral: o palmă, un braț, două brațe; flancul după care ne aliniem stă pe loc.', 'Distanța, față-spate: un braț sau câțiva pași; capul coloanei stă pe loc.', 'Coloana de gimnastică: rânduri în șah; o formăm din linie sau din coloana câte trei.', 'Strângerea: aceiași pași, în sens opus.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele de ținut minte.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['flancul: capătul liniei, drept sau stâng', 'intervalul: spațiul lateral dintre doi colegi', 'distanța: spațiul dintre cel din față și cel din spate', 'coloana de gimnastică: rânduri în șah, cu loc mare', 'strângerea: revenirea în formația de la început'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'La adunare ne așezăm în linie pe un rând, după înălțime: cel mai înalt stă la flancul drept.',
    'Numărătoarea pe doi (sau pe trei) începe de la flancul drept.',
    'Linia pe două rânduri: numerele 2 trec în spatele numerelor 1, în 3 timpi (pas înapoi cu stângul, pas spre dreapta cu dreptul, alipim stângul).',
    'Intervalul (lateral) poate fi de o palmă, de un braț sau de două brațe. La alinierea la dreapta, flancul drept stă pe loc.',
    'Distanța (față-spate) poate fi de un braț sau de câțiva pași. Capul coloanei stă pe loc.',
    'Coloana de gimnastică are rânduri în șah, cu loc mare. O formăm din linie (numărătoare și pași înainte) sau din coloana câte trei.',
    'La strângerea coloanei facem aceiași pași, în sens opus.',
  ],
  cuvinte: [
    { cuvant: 'flanc', sens: 'capătul unei linii (flancul drept, flancul stâng)' },
    { cuvant: 'interval', sens: 'spațiul lateral dintre doi colegi așezați unul lângă altul' },
    { cuvant: 'distanță', sens: 'spațiul dintre cel din față și cel din spate, în coloană' },
    { cuvant: 'coloana de gimnastică', sens: 'formație pe mai multe rânduri, în șah, cu loc mare între copii' },
    { cuvant: 'strângerea coloanei', sens: 'revenirea în formația de la început' },
  ],
  intrebari: [
    { q: 'Cum trec numerele 2 pe rândul al doilea?', r: 'În 3 timpi: pas înapoi cu stângul, pas spre dreapta cu dreptul, alipim stângul.' },
    { q: 'Care este diferența dintre interval și distanță?', r: 'Intervalul e spațiul lateral; distanța e spațiul față-spate.' },
    { q: 'Cum se strânge coloana de gimnastică?', r: 'Fiecare face aceiași pași pe care i-a făcut, dar în sens opus.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Numărăm de la flancul drept. Numerele doi trec în spatele numerelor unu, în trei timpi. Intervalul e lateral, distanța e față-spate. La strângerea coloanei de gimnastică facem aceiași pași, în sens opus.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Copiii așezați unul în spatele altuia formează...', null, 'o coloană', ['o linie', 'un front'], 'În linie stăm unul lângă altul, în coloană unul în spatele altuia.'),
    b('La adunarea în linie, primul se așază...', null, 'cel mai înalt, la flancul drept', ['cel mai scund', 'oricine']),
    b('Numărătoarea pe doi începe de la...', null, 'flancul drept', ['flancul stâng', 'mijlocul liniei']),
    b('Cine trece în rândul al doilea?', null, 'numerele doi', ['numerele unu', 'cei mai scunzi']),
    // mediu
    e('Primul timp al trecerii pe două rânduri este...', null, 'un pas înapoi cu stângul', ['un pas înapoi cu dreptul', 'un pas înainte']),
    e('Intervalul este spațiul...', null, 'lateral, dintre colegii de lângă noi', ['față-spate', 'dintre profesor și clasă']),
    e('La interval de un braț, ce braț ridici când ne aliniem la dreapta?', null, 'stângul', ['dreptul', 'amândouă'], 'Flancul drept stă pe loc. Fiecare ridică brațul stâng, iar colegul din stânga se depărtează până îl atinge.'),
    e('Când mărim distanța în coloană, cine rămâne pe loc?', null, 'capul coloanei', ['coada coloanei', 'toți']),
    e('Rândurile coloanei de gimnastică stau...', null, 'în șah', ['lipite', 'unul în spatele altuia, exact']),
    // de gândire
    e('Ne aliniem cu interval de un braț, la stânga. Cine rămâne pe loc?', null, 'flancul stâng', ['flancul drept', 'mijlocul'], 'Ne aliniem după flancul stâng, deci el rămâne pe loc, iar ceilalți se depărtează spre dreapta.'),
    e('O linie de 30 de copii trece pe două rânduri. Câți rămân în primul rând?', 'O linie de treizeci de copii trece pe două rânduri. Câți rămân în primul rând?', '15', ['30', '10'], 'Numerele unu rămân pe loc: jumătate dintre copii, adică cincisprezece.'),
    e('O linie de 18 copii numără pe trei și formează coloana de gimnastică. Câți copii are fiecare rând?', 'O linie de optsprezece copii numără pe trei și formează coloana de gimnastică. Câți copii are fiecare rând?', '6', ['3', '9'], 'Fiecare număr formează un rând. Optsprezece copii împărțiți în trei rânduri fac câte șase.'),
    e('Numerele doi au făcut doi pași înainte. La strângere fac...', null, 'doi pași înapoi', ['patru pași înapoi', 'un pas lateral']),
    e('Linia are 7 copii și trece pe două rânduri. Ce face ultimul număr unu?', 'Linia are șapte copii și trece pe două rânduri. Ce face ultimul număr unu?', 'rămâne singur pe loc', ['pleacă din linie', 'trece și el în spate'], 'La un număr impar de copii, ultimul număr unu nu are pe nimeni în spate. Rămâne la locul lui.'),
  ];
}
