// Joc și mișcare, clasa a IV-a (varianta Integrală): comunicarea asertivă în jocurile de mișcare — toată lecția,
// spusă concis. Ce știm deja: comunicarea verbală (cuvintele) și nonverbală (gesturi, mimică, privire, poziția corpului).
// Trei feluri de a reacționa: pasiv, agresiv, asertiv. Mesajul asertiv: vocea, privirea, corpul; mesajul cu eu (Eu
// simt… când… te rog…); vorbim despre fapte, nu despre persoane; spunem nu, calm. Ascultarea opiniilor celorlalți
// (privesc, nu întrerup, repet ideea, apoi răspund) și hotărârea luată împreună. Exprimarea deschisă a aprobării și a
// dezaprobării, inclusiv față de rezultatul întrecerii (felicitările, discuția de după joc, decizia arbitrului).
// Comunicarea elev–elev în echipă: încurajarea, sprijinirea, stimularea, semnalarea; semnalele fără cuvinte stabilite
// dinainte. Capcane (tăcerea supărată, strigătul, ironia, toți deodată, lauda doar pentru cei buni, cearta cu arbitrul).
// Aplicăm: Mingea vorbitoare (joc de clasă), situații din curte și de acasă. Varianta De bază:
// cl4-joc-comunicare-asertiva. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-comunicare-asertiva-integral', baza: 'cl4-joc-comunicare-asertiva', titlu: 'Comunicare asertivă în joc: ascult, încurajez, semnalez', icon: '🗣️', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-joc-miscare-comunicare-asertiva'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Pasiv, agresiv, asertiv', 'Mesajul asertiv', 'Ascultăm opiniile celorlalți', 'Aprobăm și dezaprobăm deschis', 'Comunicarea în echipă', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['as', '👂', 'ascult'], ['sp', '🗣️', 'spun calm'], ['inc', '👏', 'încurajez'], ['sem', '🙋', 'semnalez']], 170, { m: 80 });
const DOUA = [
  et('v', '🗣️ VERBAL: cu cuvinte', 170, 70, '#bfdbfe', 22), et('n', '🙌 NONVERBAL: fără cuvinte', 454, 70, '#bbf7d0', 22),
  ob('v1', '💬', 'Sunt liber!', 170, 200, 60), ob('n1', '👍', 'gest', 380, 200, 50), ob('n2', '🙂', 'mimică', 470, 200, 50), ob('n3', '👀', 'privire', 560, 200, 50),
];
const TREI = [
  et('pa', '🤐 PASIV: tac, deși nu sunt de acord', 312, 90, '#e5e7eb', 21),
  et('ag', '😡 AGRESIV: strig, jignesc, împing', 312, 175, '#fecaca', 21),
  et('as', '🙂 ASERTIV: spun calm și clar, ascult', 312, 260, '#bbf7d0', 21),
];
const CORP = rand([['v', '🔉', 'vocea: calmă, clară'], ['p', '👀', 'privirea: spre coleg'], ['c', '🧍', 'corpul: drept, liniștit']], 170, { m: 80 });
const EU = coloanaCuv([['e1', 'Eu simt…'], ['e2', 'când…'], ['e3', 'Te rog…']], 100, { m: 28, bg: '#bfdbfe' }, 76);
const FAPTE = [et('f1', '✅ Pasa a fost prea lungă.', 312, 120, '#bbf7d0', 24), et('f2', '❌ Ești cel mai slab din echipă.', 312, 210, '#fecaca', 24)];
const ASCULT = coloanaCuv([['a1', '👀 îl privesc'], ['a2', '🤫 nu îl întrerup'], ['a3', '🔁 repet pe scurt ideea lui'], ['a4', '💬 apoi spun ce cred']], 80, { m: 24, bg: '#bfdbfe' }, 66);
const APROB = [
  et('a', '👍 APROB: Sunt de acord! Bună idee!', 312, 100, '#bbf7d0', 22),
  et('d', '✋ DEZAPROB: Nu sunt de acord, pentru că…', 312, 190, '#fecaca', 22),
  et('r', 'calm, deschis, cu un motiv', 312, 280, '#fde68a', 22),
];
const DUPA = [et('pl', '👍 Mi-a plăcut că…', 312, 110, '#bbf7d0', 24), et('np', '👎 Nu mi-a plăcut că…', 312, 190, '#fecaca', 24), et('dv', '💡 Data viitoare putem…', 312, 270, '#bfdbfe', 24)];
const COMUN = coloanaCuv([['c1', 'Încurajez: Hai, poți!'], ['c2', 'Sprijin: Nu-i nimic, data viitoare!'], ['c3', 'Stimulez: Mai avem puțin!'], ['c4', 'Semnalez: Sunt liber! Atenție!']], 80, { m: 23, bg: '#fde68a' }, 66);
const GESTURI = rand([['g1', '🙋', 'sunt liber'], ['g2', '👍', 'pasă bună'], ['g3', '👉', 'aleargă acolo'], ['g4', '🙌', 'mulțumesc pentru joc']], 170, { m: 80, cls: 'ingust' });
const MINGEA = [
  ...Array.from({ length: 8 }, (_, i) => ({ k: `e${i}`, e: i % 2 ? '👧' : '🧒', m: 42, x: Math.round(312 + 200 * Math.cos((2 * Math.PI * i) / 8)), y: Math.round(200 + 120 * Math.sin((2 * Math.PI * i) / 8)) })),
  ob('minge', '🏐', 'cine are mingea, vorbește', 312, 200, 44),
];
const GRESELI = coloanaCuv([['x1', '❌ tac și mă supăr în gând'], ['x2', '❌ strig la coleg'], ['x3', '❌ Bravo, campionule! (ironic)'], ['x4', '❌ vorbim toți deodată'], ['x5', '❌ laud doar pe cei buni'], ['x6', '❌ mă cert cu arbitrul']], 55, { m: 21, bg: '#fee2e2' }, 52);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Într-un joc pe echipe nu lucrează doar picioarele, ci și cuvintele! Azi învățăm toată lecția despre comunicarea asertivă: cum spunem ce gândim, cum ascultăm și cum ne ajutăm colegii prin vorbe și gesturi.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Asertivă? N-am mai auzit cuvântul ăsta. E ceva greu?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu e greu deloc. Întâi ne amintim: a comunica înseamnă a transmite cuiva un mesaj. Comunicăm verbal, prin cuvinte, și nonverbal, fără cuvinte: prin gesturi, prin mimica feței, prin privire și prin poziția corpului.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Știm și regulile de fair-play: respectăm regulile jocului, colegii, adversarii și arbitrul. Comunicarea asertivă ne ajută tocmai să ne purtăm așa și atunci când nu suntem de acord.' },
  { c: 'B', q: { text: 'Care este un mesaj nonverbal?', var: ['ridic mâna ca să arăt că sunt liber', 'strig: Pasează-mi!', 'spun: Bună idee!'], corect: 'ridic mâna ca să arăt că sunt liber', bine: 'Corect! Gestul transmite mesajul fără niciun cuvânt.', rau: 'Când strigăm sau spunem ceva, folosim cuvinte, deci comunicăm verbal. Mâna ridicată e un mesaj fără cuvinte.' }, s: { obiecte: cu(DOUA, ['n', 'n1'], { lumina: true }) } },
  { c: 'B', q: { text: 'Mimica înseamnă...', var: ['mișcările feței: zâmbetul, încruntarea', 'cuvintele pe care le spun', 'locul unde stau pe teren'], corect: 'mișcările feței: zâmbetul, încruntarea', bine: 'Bravo! Fața noastră spune multe, chiar și când tăcem.', rau: 'Mimica e felul în care se mișcă fața: zâmbim, ne încruntăm, ridicăm sprâncenele.' } },

  // Pasiv, agresiv, asertiv
  { cap: 2, c: 'B', poza: 'arata', t: 'Imaginează-ți: la Mingea la căpitan, un coleg spune că mingea a ieșit din teren, iar tu crezi că nu. Poți reacționa în trei feluri.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Pasiv: tac, deși nu sunt de acord, și mă supăr în gând. Agresiv: strig, jignesc sau împing. Asertiv: spun calm și clar ce cred și îl ascult și pe celălalt.', s: { obiecte: cu(TREI, ['pa', 'ag', 'as'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Deci a fi asertiv înseamnă să-ți spui părerea și să-ți aperi drepturile, cu respect pentru ceilalți. Nu lași pe nimeni să te calce în picioare, dar nici nu calci tu pe nimeni.', s: { obiecte: cu(TREI, 'as', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și de ce nu e bine să tac? Măcar nu mă cert cu nimeni.' },
  { c: 'B', poza: 'arata', t: 'Pentru că problema rămâne, iar supărarea crește în tine. Iar strigătul o face și mai mare. Doar mesajul calm și clar rezolvă ceva.' },
  { c: 'B', q: { text: 'Matei nu e de acord cu o regulă, dar nu spune nimic și se supără. Cum reacționează?', var: ['pasiv', 'asertiv', 'agresiv'], corect: 'pasiv', bine: 'Corect! Tace, deși nu e de acord. Supărarea rămâne în el.', rau: 'Când tăcem, deși nu suntem de acord, reacționăm pasiv. Problema nu se rezolvă.' }, s: { obiecte: cu(TREI, 'pa', { lumina: true }) } },
  { c: 'B', q: { text: 'Care mesaj este asertiv?', var: ['Cred că a fost în teren. Hai să-l întrebăm pe arbitru!', 'Ești orb? A fost în teren!', 'Tac, deși nu sunt de acord.'], corect: 'Cred că a fost în teren. Hai să-l întrebăm pe arbitru!', bine: 'Corect! Spui calm ce crezi și propui o soluție.', rau: 'Jignirea e agresivă, iar tăcerea e pasivă. Asertiv înseamnă să spui calm ce crezi și să cauți o soluție.' } },

  // Mesajul asertiv
  { cap: 3, c: 'B', poza: 'arata', t: 'Mesajul asertiv se vede și se aude. Vocea e calmă și clară: nu țipăm și nu șoptim. Îl privim pe coleg. Stăm drept și liniștit, fără să ne agităm brațele spre el.', s: { obiecte: CORP } },
  { c: 'B', poza: 'arata', t: 'Un ajutor bun este mesajul cu eu. Spun ce simt, când se întâmplă și ce cer. De exemplu: Eu mă supăr când nu primesc nicio pasă. Te rog să mă cauți și pe mine.', s: { obiecte: EU } },
  { c: 'B', poza: 'arata', t: 'Când nu suntem de acord, vorbim despre fapte, nu despre persoane. Spunem: Pasa a fost prea lungă. Nu spunem: Ești cel mai slab din echipă. Faptul se poate repara, jignirea doar rănește.', s: { obiecte: FAPTE } },
  { c: 'B', poza: 'arata', t: 'Tot asertiv spunem și nu. Dacă un coleg îmi cere să încalc o regulă, răspund calm: Nu, așa nu e cinstit. Hai să jucăm după reguli. Nu trebuie să strig ca să fiu luat în serios.' },
  { c: 'B', q: { text: 'Care este un mesaj cu eu?', var: ['Mă supăr când strigi la mine. Te rog să-mi vorbești calm.', 'Tu strigi mereu, ești cel mai rău!', 'Lasă, nu contează.'], corect: 'Mă supăr când strigi la mine. Te rog să-mi vorbești calm.', bine: 'Bravo! Spui ce simți, când se întâmplă și ce ceri, fără să jignești.', rau: 'Mesajul cu eu spune ce simt, când și ce cer. Nu jignește și nici nu ascunde problema.' }, s: { obiecte: EU } },
  { c: 'B', q: { text: 'Colegul a ratat ținta. Ce spui?', var: ['Ai aruncat puțin prea sus. Încearcă mai jos!', 'Nu știi să arunci deloc!', 'Nu mai arunca tu.'], corect: 'Ai aruncat puțin prea sus. Încearcă mai jos!', bine: 'Corect! Vorbești despre aruncare, nu despre el, și îi dai o idee.', rau: 'Vorbim despre fapt, nu despre persoană: aruncarea a fost prea sus. Așa colegul știe ce să schimbe.' } },

  // Ascultăm opiniile celorlalți
  { cap: 4, c: 'B', poza: 'arata', t: 'Asertiv înseamnă și să ascult. Ascultarea are patru pași: îl privesc pe coleg, nu îl întrerup, repet pe scurt ce a spus, ca să văd dacă am înțeles, și abia apoi spun ce cred eu.', s: { obiecte: ASCULT } },
  { c: 'B', poza: 'arata', t: 'Uneori descopăr că el are dreptate! Atunci spun simplu: Ai dreptate, nu mă gândisem la asta. A-ți schimba părerea după ce ai ascultat nu e o rușine.' },
  { c: 'B', poza: 'arata', t: 'Când în echipă sunt mai multe idei, le ascultăm pe toate, pe rând. Apoi hotărâm împreună: căpitanul alege cu ajutorul tuturor sau votăm. Hotărârea luată o respectăm toți, chiar dacă nu a fost ideea noastră.' },
  { c: 'B', q: { text: 'Un coleg îți explică o idee pentru echipă. Ce faci?', var: ['îl ascult până termină', 'îl întrerup', 'mă uit în altă parte'], corect: 'îl ascult până termină', bine: 'Corect! Abia după ce l-ai ascultat, poți spune ce crezi tu.', rau: 'Dacă îl întrerupem, nu aflăm ideea lui. Îl privim și îl ascultăm până termină.' }, s: { obiecte: ASCULT } },
  { c: 'B', q: { text: 'De ce repet pe scurt ce a spus colegul?', var: ['ca să văd dacă am înțeles bine', 'ca să râd de el', 'ca să vorbesc mai mult decât el'], corect: 'ca să văd dacă am înțeles bine', bine: 'Bravo! Iar colegul simte că l-ai ascultat cu adevărat.', rau: 'Repetăm ideea ca să verificăm că am înțeles-o. Așa evităm certurile din neînțelegere.' }, s: { obiecte: cu(ASCULT, 'a3', { lumina: true }) } },

  // Aprobăm și dezaprobăm deschis
  { cap: 5, c: 'B', poza: 'arata', t: 'Învățăm să spunem deschis și când suntem de acord, și când nu. Aprob: Sunt de acord! Bună idee! Dezaprob: Nu sunt de acord, pentru că… Le spunem pe amândouă calm, deschis și cu un motiv.', s: { obiecte: APROB } },
  { c: 'B', poza: 'arata', t: 'La fel primim și rezultatul întrecerii. Dacă am pierdut: Nu mă bucură rezultatul, dar ați jucat bine. Felicitări! Dacă am câștigat: Ne bucurăm, iar voi ați fost greu de învins. Nimeni nu râde de nimeni.' },
  { c: 'B', poza: 'arata', t: 'La final, cele două echipe își strâng mâna sau bat palma. Apoi discutăm jocul: Mi-a plăcut că… Nu mi-a plăcut că… Data viitoare putem… Așa învățăm din fiecare joc.', s: { obiecte: DUPA } },
  { c: 'B', poza: 'arata', t: 'Și cu arbitrul vorbim asertiv. Dacă nu suntem de acord cu o decizie, îi spunem calm ce am văzut. Apoi respectăm decizia lui, chiar dacă nu ne place.' },
  { c: 'B', q: { text: 'Echipa ta a pierdut. Ce e asertiv?', var: ['Felicitări! Data viitoare ne pregătim mai bine.', 'Ați trișat!', 'Nu mai joc niciodată.'], corect: 'Felicitări! Data viitoare ne pregătim mai bine.', bine: 'Bravo! Recunoști rezultatul și te gândești cum să faci mai bine.', rau: 'Acuzația și supărarea nu ajută pe nimeni. Felicităm adversarii și ne pregătim pentru data viitoare.' } },
  { c: 'B', q: { text: 'Arbitrul a dat o decizie cu care nu ești de acord. Ce faci?', var: ['îi spun calm ce am văzut și respect decizia', 'țip la el', 'părăsesc jocul'], corect: 'îi spun calm ce am văzut și respect decizia', bine: 'Bravo! Ți-ai spus părerea, iar jocul continuă.', rau: 'Țipatul și plecarea strică jocul pentru toți. Spunem calm ce am văzut, apoi respectăm decizia.' } },

  // Comunicarea în echipă
  { cap: 6, c: 'B', poza: 'arata', t: 'În timpul întrecerii, colegii își vorbesc tot timpul. Sunt patru feluri de mesaje. Încurajăm, ca să-i dăm curaj colegului: Hai, poți! Sprijinim pe cine a greșit: Nu-i nimic, data viitoare!', s: { obiecte: cu(COMUN, ['c1', 'c2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Stimulăm echipa când obosește, ca să nu renunțe: Mai avem puțin, nu ne oprim! Și semnalăm: dăm de știre ceva important. Sunt liber! Atenție, în spate! Semnalul e scurt și începe cu numele colegului.', s: { obiecte: cu(COMUN, ['c3', 'c4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Comunicăm și fără cuvinte: mâna ridicată înseamnă sunt liber, degetul mare spune pasă bună, mâna întinsă arată unde să alerge colegul, iar palmele bătute la final spun mulțumesc pentru joc.', s: { obiecte: GESTURI } },
  { c: 'B', poza: 'arata', t: 'Gesturile ajută mai ales când e gălăgie în sală. De aceea echipa își stabilește semnalele înainte de joc, ca toți să le înțeleagă la fel.' },
  { c: 'C', poza: 'bucuros', t: 'Un coleg a scăpat mingea și s-a supărat. Eu îi spun: Nu-i nimic, la următoarea!' },
  { c: 'B', q: { text: 'Care este o vorbă de sprijin?', var: ['Nu-i nimic, data viitoare!', 'Din cauza ta am pierdut!', 'Mai bine stai deoparte.'], corect: 'Nu-i nimic, data viitoare!', bine: 'Bravo! Colegul prinde curaj și joacă mai bine.', rau: 'Vorbele care dau vina sau dau la o parte rănesc. Sprijinul sună așa: Nu-i nimic, data viitoare!' }, s: { obiecte: COMUN } },
  { c: 'B', q: { text: 'Vezi un adversar care vine din spate spre colegul tău cu mingea. Ce faci?', var: ['îi strig numele: Andrei, în spate!', 'tac', 'strig: Ești lent!'], corect: 'îi strig numele: Andrei, în spate!', bine: 'Bravo! Un semnal scurt, cu numele colegului.', rau: 'Un semnal bun e scurt și începe cu numele colegului: Andrei, în spate!' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: tac și mă supăr în gând. A doua: strig la un coleg care a greșit, iar el se sperie și greșește și mai tare.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia, ironia: Bravo, campionule! spus cuiva care a scăpat mingea. Pare o laudă, dar e o glumă care rănește. A patra: vorbim toți deodată și nimeni nu mai înțelege nimic.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A cincea: laud doar colegii care joacă bine. Și cei care se străduiesc merită încurajare. A șasea: mă cert cu arbitrul, în loc să-i spun calm ce am văzut.', s: { obiecte: cu(GRESELI, ['x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce nu e bine să spui ironic: Bravo, campionule?', var: ['pentru că rănește, chiar dacă pare glumă', 'pentru că e prea lung', 'e bine, e doar o glumă'], corect: 'pentru că rănește, chiar dacă pare glumă', bine: 'Corect! Colegul simte că râdem de el.', rau: 'Ironia pare glumă, dar colegul simte că râdem de el. Mai bine spunem: Nu-i nimic, data viitoare!' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Un joc de clasă: Mingea vorbitoare. Stăm în cerc. Cine are mingea o pasează unui coleg, îi spune numele și o încurajare adevărată: Ioana, ai alergat foarte bine azi! Doar cine are mingea vorbește, iar ceilalți ascultă.', s: { obiecte: MINGEA } },
  { c: 'B', poza: 'arata', t: 'Pasăm fiecărui coleg o dată, ca nimeni să nu rămână fără încurajare. Cine primește mingea spune: Mulțumesc! și o dă mai departe.', s: { obiecte: cu(MINGEA, 'minge', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Asertivitatea te ajută și în afara orei de sport. În curte, un grup de copii nu te primește la fotbal. Poți spune: Aș vrea să joc și eu. Pot intra în echipa care are mai puțini jucători?', s: { obiecte: [ob('curte', '⚽', 'în curte', 200, 170, 90), ob('acasa', '🏠', 'acasă', 424, 170, 90)] } },
  { c: 'B', q: { text: 'Acasă, fratele tău îți ia mingea fără să întrebe. Ce spui?', var: ['Mă supăr când îmi iei mingea. Te rog să mă întrebi data viitoare.', 'Ești un hoț!', 'Nimic, plec fără un cuvânt și mă supăr.'], corect: 'Mă supăr când îmi iei mingea. Te rog să mă întrebi data viitoare.', bine: 'Corect! Un mesaj cu eu: ce simți, când și ce ceri.', rau: 'Jignirea e agresivă, iar tăcerea supărată e pasivă. Mesajul cu eu spune ce simți și ce ceri, calm.' } },
  { c: 'B', q: { text: 'Copiii din curte nu te primesc în joc. Ce e asertiv?', var: ['Aș vrea să joc și eu. Pot intra la echipa mai mică?', 'Atunci vă stric jocul!', 'Plec acasă fără să spun nimic.'], corect: 'Aș vrea să joc și eu. Pot intra la echipa mai mică?', bine: 'Corect! Spui clar ce vrei și propui o soluție corectă pentru toți.', rau: 'Amenințarea e agresivă, iar plecarea tăcută e pasivă. Spunem calm ce vrem și propunem o soluție.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre comunicarea asertivă în joc.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Comunicăm verbal (cuvinte) și nonverbal (gesturi, mimică, privire)', 'Pasiv: tac. Agresiv: strig, jignesc. Asertiv: calm, clar, cu respect', 'Mesajul cu eu: Eu simt… când… te rog…', 'Vorbim despre fapte, nu despre persoane', 'Ascult: privesc, nu întrerup, repet, apoi răspund', 'Aprob și dezaprob deschis, cu un motiv; felicit adversarii', 'În echipă: încurajez, sprijin, stimulez, semnalez'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['asertiv: spune calm și clar ce crede, cu respect', 'pasiv: tace, deși nu e de acord', 'agresiv: strigă, jignește, împinge', 'nonverbal: fără cuvinte (gest, mimică, privire)', 'a dezaproba: a spune că nu ești de acord', 'a semnala: a da de știre ceva important'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Comunicăm verbal, prin cuvinte, și nonverbal, prin gesturi, mimică, privire și poziția corpului.',
    'Pasiv: tac, deși nu sunt de acord. Agresiv: strig, jignesc, împing. Asertiv: spun calm și clar ce cred și îi ascult pe ceilalți.',
    'Mesajul asertiv: voce calmă, privirea spre coleg, corpul liniștit; mesajul cu eu: Eu simt… când… te rog…',
    'Când nu suntem de acord, vorbim despre fapte, nu despre persoane.',
    'Ascultarea: îl privesc pe coleg, nu îl întrerup, repet pe scurt ideea lui, apoi spun ce cred.',
    'Aprobarea și dezaprobarea le spunem deschis, calm, cu un motiv. După întrecere felicităm adversarii, câștigători sau învinși, și respectăm decizia arbitrului.',
    'În echipă: încurajăm (Hai, poți!), sprijinim (Nu-i nimic!), stimulăm (Mai avem puțin!), semnalăm (Sunt liber! Atenție!).',
  ],
  cuvinte: [
    { cuvant: 'asertiv', sens: 'care își spune calm și clar părerea, cu respect pentru ceilalți' },
    { cuvant: 'pasiv', sens: 'care tace, deși nu este de acord' },
    { cuvant: 'agresiv', sens: 'care strigă, jignește sau împinge' },
    { cuvant: 'nonverbal', sens: 'fără cuvinte: prin gesturi, mimică, privire' },
    { cuvant: 'a dezaproba', sens: 'a spune că nu ești de acord' },
    { cuvant: 'a semnala', sens: 'a da de știre ceva important, scurt și clar' },
  ],
  intrebari: [
    { q: 'Ce înseamnă să comunici asertiv?', r: 'Să spui calm și clar ce crezi, fără să jignești, și să-i asculți pe ceilalți.' },
    { q: 'Care sunt pașii ascultării?', r: 'Privesc colegul, nu îl întrerup, repet pe scurt ideea lui, apoi spun ce cred.' },
    { q: 'Numește cele patru feluri de mesaje dintre colegi în timpul întrecerii.', r: 'Încurajarea, sprijinirea, stimularea și semnalarea.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Asertiv înseamnă să spui calm și clar ce crezi, despre fapte, nu despre persoane, și să asculți până la capăt. Mesajul cu eu spune ce simt, când și ce cer. În echipă încurajăm, sprijinim, stimulăm și semnalăm.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Strig și jignesc. Sunt...', null, 'agresiv', ['asertiv', 'pasiv']),
    e('Tac, deși nu sunt de acord. Sunt...', null, 'pasiv', ['asertiv', 'agresiv']),
    e('Spun calm ce cred și ascult. Sunt...', null, 'asertiv', ['agresiv', 'pasiv']),
    e('🙋 Mâna ridicată în joc înseamnă...', 'Ce înseamnă mâna ridicată în joc?', 'sunt liber', ['m-am supărat', 'ies din joc'], 'Mâna ridicată e un semnal fără cuvinte: sunt liber, pasează-mi!'),
    e('Zâmbetul și încruntarea țin de...', null, 'mimică', ['cuvinte', 'regulile jocului'], 'Mimica înseamnă mișcările feței.'),
    // mediu
    e('Mesajul cu eu începe cu...', null, 'Eu simt…', ['Tu mereu…', 'Voi niciodată…'], 'Mesajul cu eu spune ce simt eu, nu ce greșește celălalt.'),
    e('Când nu sunt de acord, vorbesc despre...', null, 'fapte', ['defectele colegului', 'altceva'], 'Faptul se poate repara: Pasa a fost prea lungă. Jignirea doar rănește.'),
    e('Al treilea pas al ascultării este...', null, 'repet pe scurt ideea colegului', ['îl întrerup', 'plec'], 'Privesc, nu întrerup, repet pe scurt ideea, apoi răspund.'),
    e('„Mai avem puțin, nu ne oprim!” este o vorbă de...', 'Mai avem puțin, nu ne oprim! Ce fel de vorbă este?', 'stimulare', ['jignire', 'semnalare a unui pericol'], 'Stimulăm echipa când obosește, ca să nu renunțe.'),
    e('Dezaprobarea o spunem...', null, 'calm, deschis, cu un motiv', ['strigând', 'în gând, fără să spunem nimic'], 'Nu sunt de acord, pentru că… spus calm și deschis.'),
    // de gândire
    e('„Bravo, campionule!” spus cuiva care a scăpat mingea este...', 'Bravo, campionule! spus cuiva care a scăpat mingea. Ce este?', 'o ironie care rănește', ['o laudă sinceră', 'un semnal de joc'], 'Ironia pare glumă, dar colegul simte că râdem de el.'),
    e('Echipa ta a pierdut la un punct. Ce spui adversarilor?', null, 'Felicitări, ați jucat bine!', ['Ați avut noroc, nu contează.', 'Nimic, plec.'], 'Felicităm adversarii, chiar dacă nu ne bucură rezultatul.'),
    e('La Mingea vorbitoare sunt 10 copii și fiecare primește o încurajare. Câte încurajări se spun?', 'La Mingea vorbitoare sunt zece copii și fiecare primește o încurajare. Câte încurajări se spun?', 10, [9, 20], 'Fiecare dintre cei zece copii primește câte o încurajare: zece încurajări.'),
    e('În echipă sunt trei idei diferite. Ce facem?', null, 'le ascultăm pe toate și hotărâm împreună', ['alege cel care strigă mai tare', 'nu mai jucăm'], 'Ascultăm toate ideile, apoi hotărâm împreună și respectăm hotărârea.'),
  ];
}
