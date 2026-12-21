// Joc și mișcare, clasa a IV-a (varianta Completă): comunicarea asertivă în jocurile de mișcare – pasiv, agresiv,
// asertiv, cu exemple din joc; vocea, privirea și poziția corpului; mesajul la persoana întâi (Eu simt… când… te rog…);
// ascultarea opiniilor celorlalți (privesc, nu întrerup, repet ideea, apoi răspund); aprobarea și dezaprobarea
// exprimate deschis, despre fapte, nu despre persoane, inclusiv față de rezultatul întrecerii; comunicarea verbală și
// nonverbală elev–elev: încurajarea, sprijinirea, stimularea, semnalarea; jocurile Sfatul echipei și Mingea vorbitoare
// (originale, pentru clasă); capcane (tăcerea supărată, strigătul, ironia, toți deodată, lauda doar pentru cei buni,
// cearta cu arbitrul); aplicăm: situații din curte și de acasă. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-comunicare-asertiva-complet', baza: 'cl4-joc-comunicare-asertiva', titlu: 'Comunicare asertivă în joc: ascult, încurajez, semnalez', icon: '🗣️', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-joc-miscare-comunicare-asertiva'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['as', '👂', 'ascult'], ['sp', '🗣️', 'spun calm'], ['inc', '👏', 'încurajez']], 170, { m: 90 });
const TREI = [
  et('pa', '🤐 PASIV: tac, deși nu sunt de acord', 312, 90, '#e5e7eb', 21),
  et('ag', '😡 AGRESIV: strig, jignesc, împing', 312, 175, '#fecaca', 21),
  et('as', '🙂 ASERTIV: spun calm și clar, ascult', 312, 260, '#bbf7d0', 21),
];
const CORP = rand([['v', '🔉', 'vocea: calmă, clară'], ['p', '👀', 'privirea: spre coleg'], ['c', '🧍', 'corpul: drept, liniștit']], 170, { m: 80 });
const EU = coloanaCuv([['e1', 'Eu simt…'], ['e2', 'când…'], ['e3', 'Te rog…']], 100, { m: 28, bg: '#bfdbfe' }, 76);
const ASCULT = coloanaCuv([['a1', '👀 îl privesc'], ['a2', '🤫 nu îl întrerup'], ['a3', '🔁 repet pe scurt ideea lui'], ['a4', '💬 apoi spun ce cred']], 80, { m: 24, bg: '#bfdbfe' }, 66);
const FAPTE = [et('f1', '✅ Pasa a fost prea lungă.', 312, 120, '#bbf7d0', 24), et('f2', '❌ Ești cel mai slab din echipă.', 312, 210, '#fecaca', 24)];
const COMUN = coloanaCuv([['c1', 'Încurajez: Hai, poți!'], ['c2', 'Sprijin: Nu-i nimic, data viitoare!'], ['c3', 'Stimulez: Mai avem puțin!'], ['c4', 'Semnalez: Sunt liber! Atenție!']], 80, { m: 23, bg: '#fde68a' }, 66);
const SFAT = [
  ...Array.from({ length: 6 }, (_, i) => ({ k: `e${i}`, e: i % 2 ? '👧' : '🧒', m: 46, x: Math.round(312 + 120 * Math.cos((2 * Math.PI * i) / 6)), y: Math.round(200 + 100 * Math.sin((2 * Math.PI * i) / 6)) })),
  et('t', 'Sfatul echipei: o idee de la fiecare', 312, 40, '#bbf7d0', 21),
];
const MINGEA = [
  ...Array.from({ length: 8 }, (_, i) => ({ k: `e${i}`, e: i % 2 ? '👧' : '🧒', m: 42, x: Math.round(312 + 200 * Math.cos((2 * Math.PI * i) / 8)), y: Math.round(200 + 120 * Math.sin((2 * Math.PI * i) / 8)) })),
  ob('minge', '🏐', 'cine are mingea, vorbește', 312, 200, 44),
];
const GRESELI = coloanaCuv([['x1', '❌ tac și mă supăr în gând'], ['x2', '❌ strig la coleg'], ['x3', '❌ Bravo, campionule! (ironic)'], ['x4', '❌ vorbim toți deodată'], ['x5', '❌ laud doar pe cei buni'], ['x6', '❌ mă cert cu arbitrul']], 55, { m: 21, bg: '#fee2e2' }, 52);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Într-un joc pe echipe nu lucrează doar picioarele, ci și cuvintele! Azi învățăm pe larg comunicarea asertivă: cum spunem ce gândim, cum ascultăm și cum ne ajutăm colegii prin vorbe și gesturi.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Imaginează-ți: la Mingea la căpitan, un coleg spune că mingea a ieșit din teren, iar tu crezi că nu. Poți să taci și să te superi în gând. Poți să strigi. Sau poți să spui calm ce crezi.' },
  { c: 'C', poza: 'gandeste', t: 'Eu aș striga, ca să mă audă toți. Dar apoi poate ne certăm și se oprește jocul.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai observat bine. Sunt trei feluri de a reacționa. Pasiv: tac, deși nu sunt de acord. Agresiv: strig, jignesc sau împing. Asertiv: spun calm și clar ce cred și îl ascult și pe celălalt.', s: { obiecte: TREI } },
  { c: 'B', q: { text: 'Matei nu e de acord cu o regulă, dar nu spune nimic și se supără. Cum reacționează?', var: ['pasiv', 'asertiv', 'agresiv'], corect: 'pasiv', bine: 'Corect! Tace, deși nu e de acord. Supărarea rămâne în el.', rau: 'Când tăcem, deși nu suntem de acord, reacționăm pasiv. Problema nu se rezolvă.' }, s: { obiecte: cu(TREI, 'pa', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Asertivitatea se vede și se aude. Vocea e calmă și clară, nu țipăm și nu șoptim. Privim colegul. Stăm drept și liniștit, fără să ne agităm brațele spre el.', s: { obiecte: CORP } },
  { c: 'B', poza: 'arata', t: 'Un ajutor bun este mesajul care începe cu eu. Eu simt, când, te rog. De exemplu: Eu mă supăr când nu primesc nicio pasă. Te rog să mă cauți și pe mine.', s: { obiecte: EU } },
  { c: 'B', q: { text: 'Care este un mesaj cu eu?', var: ['Mă supăr când strigi la mine. Te rog să-mi vorbești calm.', 'Tu strigi mereu, ești cel mai rău!', 'Lasă, nu contează.'], corect: 'Mă supăr când strigi la mine. Te rog să-mi vorbești calm.', bine: 'Bravo! Spui ce simți, când se întâmplă și ce ceri, fără să jignești.', rau: 'Mesajul cu eu spune ce simt, când și ce cer. Nu jignește și nici nu ascunde problema.' } },
  { c: 'B', poza: 'arata', t: 'Ascultarea are patru pași: îl privesc pe coleg, nu îl întrerup, repet pe scurt ce a spus, ca să văd dacă am înțeles, și abia apoi spun ce cred eu.', s: { obiecte: ASCULT } },
  { c: 'B', poza: 'arata', t: 'Când nu suntem de acord, vorbim despre fapte, nu despre persoane. Spunem: Pasa a fost prea lungă. Nu spunem: Ești cel mai slab din echipă. Faptul se poate repara, jignirea doar rănește.', s: { obiecte: FAPTE } },
  { c: 'B', q: { text: 'Colegul a ratat ținta. Ce spui?', var: ['Ai aruncat puțin prea sus. Încearcă mai jos!', 'Nu știi să arunci deloc!', 'Nu mai arunca tu.'], corect: 'Ai aruncat puțin prea sus. Încearcă mai jos!', bine: 'Corect! Vorbești despre aruncare, nu despre el, și îi dai o idee.', rau: 'Vorbim despre fapt, nu despre persoană: aruncarea a fost prea sus. Așa colegul știe ce să schimbe.' } },
  { c: 'B', poza: 'arata', t: 'La fel spunem deschis ce credem despre rezultat. Dacă am pierdut: Nu mă bucură rezultatul, dar ați jucat bine. Felicitări! Dacă am câștigat: Ne bucurăm, iar voi ați fost greu de învins. Nimeni nu râde de nimeni.' },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Primul joc: Sfatul echipei, un joc al nostru. Înainte de o întrecere, echipa se strânge în cerc. Fiecare spune o singură idee, pe rând, iar ceilalți ascultă. Apoi căpitanul alege, cu ajutorul tuturor, planul echipei.', s: { obiecte: SFAT } },
  { c: 'B', poza: 'arata', t: 'Regula sfatului: vorbește unul singur, ceilalți tac și îl privesc. Nu se râde de nicio idee. Dacă nu ești de acord, spui: Am altă idee. Și o spui calm.', s: { obiecte: cu(SFAT, 'e0', { lumina: true }) } },
  { c: 'B', q: { text: 'La Sfatul echipei, ideea colegului ți se pare ciudată. Ce spui?', var: ['Am altă idee. Pot s-o spun?', 'Ce idee proastă!', 'Nimic, mă uit în altă parte.'], corect: 'Am altă idee. Pot s-o spun?', bine: 'Corect! Îl respecți pe coleg și îți spui și tu părerea.', rau: 'Râsul jignește, iar tăcerea ascunde ideea ta. Spunem calm: Am altă idee.' } },
  { c: 'B', poza: 'arata', t: 'Al doilea joc: Mingea vorbitoare, tot al nostru. Stăm în cerc. Cine are mingea îi pasează unui coleg, îi spune numele și o încurajare adevărată: Ioana, ai alergat foarte bine azi! Doar cine are mingea vorbește.', s: { obiecte: MINGEA } },
  { c: 'B', poza: 'arata', t: 'Pasăm fiecărui coleg o dată, ca nimeni să nu rămână fără încurajare. Iar cel care primește mingea spune simplu: Mulțumesc! Și o pasează mai departe.', s: { obiecte: cu(MINGEA, 'minge', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Îmi place! Și e greu să găsești ceva adevărat de lăudat la fiecare, trebuie să-i urmărești pe colegi tot jocul.' },
  { c: 'B', poza: 'arata', t: 'Exact! Iar în jocurile cu mingea folosim cele patru feluri de mesaje. Încurajăm: Hai, poți! Sprijinim: Nu-i nimic! Stimulăm: Mai avem puțin! Semnalăm: Sunt liber! sau Atenție, în spate! Semnalele sunt scurte, cu numele colegului.', s: { obiecte: COMUN } },
  { c: 'B', poza: 'arata', t: 'Și fără cuvinte: mâna ridicată înseamnă sunt liber, degetul mare spune pasă bună, palmele bătute la final spun mulțumesc pentru joc. Gesturile ajută mai ales când e gălăgie.', s: { obiecte: rand([['g1', '🙋', 'sunt liber'], ['g2', '👍', 'pasă bună'], ['g3', '🙌', 'mulțumesc pentru joc']], 170, { m: 90 }) } },
  { c: 'B', q: { text: 'Vezi un adversar care vine din spate spre colegul tău cu mingea. Ce faci?', var: ['îi strig numele: Andrei, în spate!', 'tac', 'strig: Ești lent!'], corect: 'îi strig numele: Andrei, în spate!', bine: 'Bravo! Un semnal scurt, cu numele colegului.', rau: 'Un semnal bun e scurt și începe cu numele colegului: Andrei, în spate!' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: tac și mă supăr în gând, apoi nu mai am chef de joc. A doua: strig la un coleg care a greșit. El se sperie și greșește și mai tare.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia, ironia: Bravo, campionule! spus cuiva care a scăpat mingea. Pare o laudă, dar e o glumă care rănește. A patra: vorbim toți deodată și nimeni nu mai înțelege nimic.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce nu e bine să spui ironic: Bravo, campionule?', var: ['pentru că rănește, chiar dacă pare glumă', 'pentru că e prea lung', 'e bine, e doar o glumă'], corect: 'pentru că rănește, chiar dacă pare glumă', bine: 'Corect! Colegul simte că râdem de el.', rau: 'Ironia pare glumă, dar colegul simte că râdem de el. Mai bine spunem: Nu-i nimic, data viitoare!' } },
  { c: 'B', poza: 'arata', t: 'A cincea: laud doar colegii care joacă bine. Și cei care se străduiesc merită încurajare. A șasea: mă cert cu arbitrul. Îi pot spune calm ce am văzut, dar decizia lui o respectăm.', s: { obiecte: cu(GRESELI, ['x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Arbitrul a dat o decizie cu care nu ești de acord. Ce faci?', var: ['îi spun calm ce am văzut și respect decizia', 'țip la el', 'părăsesc jocul'], corect: 'îi spun calm ce am văzut și respect decizia', bine: 'Bravo! Ți-ai spus părerea, iar jocul continuă.', rau: 'Țipatul și plecarea strică jocul pentru toți. Spunem calm ce am văzut, apoi respectăm decizia.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Asertivitatea te ajută și în afara orei de sport. În curte, un grup de copii nu te primește la fotbal. Poți spune: Aș vrea să joc și eu. Pot intra în echipa care are mai puțini jucători?', s: { obiecte: [ob('curte', '⚽', 'în curte', 200, 170, 90), ob('acasa', '🏠', 'acasă', 424, 170, 90)] } },
  { c: 'B', q: { text: 'Copiii din curte nu te primesc în joc. Ce e asertiv?', var: ['Aș vrea să joc și eu. Pot intra la echipa mai mică?', 'Atunci vă stric jocul!', 'Plec acasă fără să spun nimic.'], corect: 'Aș vrea să joc și eu. Pot intra la echipa mai mică?', bine: 'Corect! Spui clar ce vrei și propui o soluție corectă pentru toți.', rau: 'Amenințarea e agresivă, iar plecarea tăcută e pasivă. Spunem calm ce vrem și propunem o soluție.' } },
  { c: 'B', poza: 'arata', t: 'Acasă, fratele tău ia mingea fără să întrebe. Un mesaj cu eu sună așa: Mă supăr când îmi iei mingea fără să mă întrebi. Te rog să mă întrebi data viitoare. Putem juca și împreună!' },
  { c: 'B', q: { text: 'Un coleg nou stă deoparte la ora de sport. Ce poți face?', var: ['îl invit: Vii în echipa noastră?', 'îl las, e treaba lui', 'râd că nu știe jocul'], corect: 'îl invit: Vii în echipa noastră?', bine: 'Bravo! O invitație caldă îl ajută să se simtă primit.', rau: 'Un coleg nou are nevoie de un pas din partea noastră. Îl invităm în echipă și îi explicăm regulile.' } },
  { c: 'C', poza: 'bucuros', t: 'Și dacă am greșit eu, spun: Scuze, am pasat prea tare. Data viitoare am grijă!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum comunicăm asertiv în joc și în viață.', s: { obiecte: [], card: { titlu: '⭐ Comunicarea asertivă', randuri: ['Nici pasiv, nici agresiv: calm, clar, cu respect', 'Vocea calmă, privirea spre coleg, corpul liniștit', 'Eu simt… când… te rog…', 'Ascult: privesc, nu întrerup, repet, răspund', 'Vorbim despre fapte, nu despre persoane', 'Încurajez, sprijin, stimulez, semnalez'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Asertiv înseamnă să spui calm și clar ce crezi, despre fapte, nu despre persoane, și să asculți până la capăt. Mesajul cu eu spune ce simt, când și ce cer. În echipă încurajăm, sprijinim, stimulăm și semnalăm.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Strig și jignesc. Sunt...', null, 'agresiv', ['asertiv', 'pasiv']),
    b('Tac, deși nu sunt de acord. Sunt...', null, 'pasiv', ['asertiv', 'agresiv']),
    b('🙋 Mâna ridicată în joc înseamnă...', 'Ce înseamnă mâna ridicată în joc?', 'sunt liber', ['m-am supărat', 'ies din joc']),
    // mediu
    e('Mesajul cu eu începe cu...', null, 'Eu simt…', ['Tu mereu…', 'Voi niciodată…'], 'Mesajul cu eu spune ce simt eu, nu ce greșește celălalt.'),
    e('Când nu sunt de acord, vorbesc despre...', null, 'fapte', ['defectele colegului', 'altceva'], 'Faptul se poate repara: Pasa a fost prea lungă. Jignirea doar rănește.'),
    e('Al treilea pas al ascultării este...', null, 'repet pe scurt ideea colegului', ['îl întrerup', 'plec'], 'Privesc, nu întrerup, repet pe scurt ideea, apoi răspund.'),
    // de gândire
    e('„Bravo, campionule!” spus cuiva care a scăpat mingea este...', 'Bravo, campionule! spus cuiva care a scăpat mingea. Ce este?', 'o ironie care rănește', ['o laudă sinceră', 'un semnal de joc'], 'Ironia pare glumă, dar colegul simte că râdem de el.'),
    e('La Mingea vorbitoare sunt 10 copii și fiecare primește o încurajare. Câte încurajări se spun?', 'La Mingea vorbitoare sunt zece copii și fiecare primește o încurajare. Câte încurajări se spun?', 10, [9, 20], 'Fiecare dintre cei zece copii primește câte o încurajare: zece încurajări.'),
    e('Arbitrul a hotărât altfel decât ai văzut tu. Ce faci?', null, 'spun calm ce am văzut și respect decizia', ['mă cert cu el', 'ies din joc'], 'Ne spunem părerea calm, apoi respectăm decizia arbitrului.'),
  ];
}
