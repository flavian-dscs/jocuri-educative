// Educație civică, clasa a IV-a (varianta Completă): Solidaritatea și lipsa de solidaritate – valoarea morală și perechea
// ei; definiția (ne unim și ne sprijinim, mai ales la greu; problema ta devine și a mea); grupul solidar, strâns unit ca
// un zid; diferența dintre un ajutor dat o dată și solidaritate; cercurile solidarității (clasă, familie, vecini,
// comunitate, țări); lipsa de solidaritate (fiecare pentru el, nepăsarea, plecarea la greu); solidaritatea cu cel
// nedreptățit; exersăm: sortăm fapte, echipa cu un coleg bolnav; capcane: solidaritatea nu acoperă o faptă rea, nu
// mergem cu grupul când greșește, „sunt prea mic ca să contez”, solidari și cu necunoscuții; aplicăm: cutia cu cărți
// pentru biblioteca unei școli. Întâmplare originală: „Piciorul în ghips”. Varianta De bază: cl4-civica-solidaritate.
// Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-solidaritate-complet', baza: 'cl4-civica-solidaritate', titlu: 'Solidaritatea', icon: '🫂', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-solidaritate'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const MIHNEA = [ob('m', '🧒', 'Mihnea', 160, 150, 100), ob('g', '🦵', 'piciorul în ghips', 330, 150, 80), ob('c', '🏠', 'trei săptămâni acasă', 490, 150, 80)];
const CLASA = [
  ob('m', '🧒', 'Mihnea', 312, 150, 90),
  ob('t', '📒', 'temele, zilnic', 110, 90, 60), ob('l', '📞', 'lecția, explicată', 514, 90, 60),
  ob('f', '💌', 'o felicitare', 110, 260, 60), ob('r', '🎒', 'ghiozdanul, dus', 514, 260, 60),
];
const DEF = [
  et('d1', 'Solidaritatea: ne unim și ne sprijinim,', 312, 60, '#bbf7d0', 22),
  et('d2', 'mai ales când cineva are greutăți.', 312, 115, '#bbf7d0', 22),
  ob('zid', '🧱', 'un grup strâns unit, ca un zid', 312, 230, 100),
];
const CERCURI = coloanaCuv([['c1', '🏫 în clasă'], ['c2', '🏠 în familie'], ['c3', '🏘️ între vecini'], ['c4', '🏙️ în comunitate'], ['c5', '🌍 între țări']], 50, { m: 22, bg: '#dcfce7' }, 62);
const DOUA = [
  et('ts', 'SOLIDARITATE', 160, 50, '#bbf7d0'), et('tl', 'LIPSĂ DE SOLIDARITATE', 464, 50, '#fecaca', 20),
  ...coloanaCuv([['s1', 'ne unim'], ['s2', 'problema ta e și a mea'], ['s3', 'rămânem alături']], 130, { m: 19, bg: '#dcfce7' }, 64, 160),
  ...coloanaCuv([['l1', 'fiecare pentru el'], ['l2', 'nu e problema mea'], ['l3', 'plec când e greu']], 130, { m: 19, bg: '#fee2e2' }, 64, 464),
];
const FAPTE = coloanaCuv([
  ['f1', 'Ne împărțim partea colegului bolnav.'],
  ['f2', 'Mă mut de lângă copilul de care râd toți.'],
  ['f3', 'Strângem cărți pentru o școală dintr-un sat.'],
  ['f4', 'Nu e echipa mea, nu mă privește.'],
], 70, { m: 20 }, 75);
const CARTI = coloanaCuv([['p1', '1. Anunțăm colegii și părinții.'], ['p2', '2. Strângem cărți în stare bună.'], ['p3', '3. Le sortăm pe vârste.'], ['p4', '4. Le ducem împreună cu un adult.']], 70, { m: 21, bg: '#fffbea' }, 66);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre solidaritate și despre lipsa de solidaritate. Este o valoare morală care face dintr-un grup de oameni o echipă adevărată.', s: { obiecte: [ob('s', '🫂', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Mihnea și-a fracturat piciorul la schi. Medicul i-a pus piciorul în ghips și i-a spus să stea acasă trei săptămâni. Mihnea era trist: rămânea în urmă cu lecțiile și îi era dor de colegi.', s: { obiecte: MIHNEA } },
  { c: 'B', poza: 'arata', t: 'Clasa s-a sfătuit. În fiecare zi, un coleg din apropiere i-a dus temele. Seara, altul îi explica lecția la telefon. Toți au semnat o felicitare. Doar doi colegi au spus: Nu e prietenul nostru, nu ne privește.', s: { obiecte: CLASA } },
  { c: 'C', poza: 'gandeste', t: 'Cei doi nu i-au făcut niciun rău lui Mihnea. Atunci au greșit cu ceva?' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Bună întrebare, revenim la ea. Întâi, definiția. Solidaritatea înseamnă că oamenii unui grup se unesc și se sprijină unii pe alții, mai ales când cineva trece prin greutăți. Problema unuia devine problema tuturor.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Cuvântul seamănă cu solid. Un grup solidar e strâns unit, ca un zid din cărămizi bine lipite. Dacă o cărămidă se clatină, celelalte o țin. O vorbă cunoscută spune: Unul pentru toți și toți pentru unul!', s: { obiecte: [...DEF, { k: 'mot', w: 'Unul pentru toți și toți pentru unul!', m: 20, x: 312, y: 330, c: '#ffffff' }] } },
  { c: 'B', poza: 'arata', t: 'Care e diferența față de un simplu ajutor? Un ajutor îl poate da un singur om, o singură dată. Solidaritatea înseamnă un grup întreg care rămâne alături, cât timp durează greutatea.', s: { obiecte: [et('a1', 'Ajutor: un om, o dată.', 312, 120, '#bfdbfe', 26), et('a2', 'Solidaritate: un grup, cât e nevoie.', 312, 220, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Ce face un grup solidar?', var: ['rămâne alături cât e nevoie', 'ajută o dată și uită', 'fiecare își vede de el'], corect: 'rămâne alături cât e nevoie', bine: 'Corect! Clasa lui Mihnea l-a sprijinit toate cele trei săptămâni.', rau: 'Solidaritatea nu se termină după o zi și nu e fiecare pentru el. Grupul rămâne alături cât e nevoie.' } },
  { c: 'B', poza: 'arata', t: 'Solidaritatea are mai multe cercuri: în clasă, în familie, între vecini, în comunitatea orașului sau satului și chiar între țări. După un cutremur sau o inundație, țările își trimit unele altora salvatori și ajutoare.', s: { obiecte: CERCURI } },
  { c: 'B', q: { text: 'Bunica e bolnavă, iar fiecare din familie face câte ceva pentru ea. În ce cerc e această solidaritate?', var: ['în familie', 'între țări', 'în clasă'], corect: 'în familie', bine: 'Corect! Familia e primul loc în care învățăm să fim solidari.', rau: 'Bunica și cei care o ajută sunt o familie. Este solidaritate în familie.' }, s: { obiecte: cu(CERCURI, 'c2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Opusul este lipsa de solidaritate. Fiecare se gândește doar la el. Spune: Nu e problema mea. Sau pleacă exact când e mai greu.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Acum, răspunsul la întrebarea ta. Cei doi colegi n-au făcut rău, dar nici n-au fost alături. Și-au spus: nu ne privește. Asta e lipsa de solidaritate: nu rănește direct, dar lasă un om singur cu necazul lui.', s: { obiecte: cu(DOUA, 'l2', { lumina: true }) } },
  { c: 'B', q: { text: 'Cineva spune: Nu e prietenul meu, nu mă privește. Ce arată?', var: ['lipsă de solidaritate', 'solidaritate', 'curaj'], corect: 'lipsă de solidaritate', bine: 'Corect. Nu face rău, dar îl lasă singur. Solidaritatea nu e doar pentru prieteni.', rau: 'Când spui că nu te privește, lași omul singur cu necazul lui. Asta e lipsă de solidaritate.' } },
  { c: 'B', poza: 'arata', t: 'Mai e un fel de solidaritate: cu cel nedreptățit. Când cineva e jignit sau lăsat deoparte, grupul solidar nu râde. Stă lângă el și, dacă e nevoie, cere ajutorul unui adult.', s: { obiecte: [ob('sing', '🧍', 'cel jignit', 200, 150, 100), ob('lang', '🧑‍🤝‍🧑', 'nu e lăsat singur', 430, 150, 100)] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt patru fapte. Care arată solidaritate și care, lipsa ei?', s: { obiecte: FAPTE } },
  { c: 'C', poza: 'gandeste', t: 'Prima și a treia sunt solidaritate. A patra, sigur nu. Dar a doua? Dacă toți râd, mă mut și eu, ca să nu râdă și de mine.' },
  { c: 'B', poza: 'arata', t: 'E firesc să-ți fie teamă. Totuși, a doua este lipsă de solidaritate: copilul rămâne și mai singur. Poți să rămâi lângă el sau să-i spui unui adult. Și nu ești singur dacă mai convingi un coleg.', s: { obiecte: cu(FAPTE, ['f1', 'f3'], { bg: '#bbf7d0' }).map((o) => (['f2', 'f4'].includes(o.k) ? { ...o, bg: '#fecaca' } : o)) } },
  { c: 'B', q: { text: 'Toată clasa râde de Dora, care s-a împiedicat. Ce e solidar?', var: ['o ajut să se ridice', 'râd și eu', 'mă prefac că n-am văzut'], corect: 'o ajut să se ridice', bine: 'Bravo! Când tu nu râzi, și alții se opresc. Dora vede că nu e singură.', rau: 'Râsul o rănește, iar prefăcătoria o lasă singură. Solidar este s-o ajuți să se ridice.' } },
  { c: 'B', q: { text: 'Echipa a rămas în urmă, pentru că un coleg a fost bolnav. Ce e solidar?', var: ['ne împărțim partea lui', 'îl dăm afară din echipă', 'ne facem doar partea noastră'], corect: 'ne împărțim partea lui', bine: 'Corect! Echipa solidară își împarte greutatea. Data viitoare, poate tu vei avea nevoie de ea.', rau: 'Dacă fiecare face doar partea lui, proiectul iese pe jumătate. Solidar este să împărțim partea colegului.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: să crezi că solidaritate înseamnă să acoperi o faptă rea. Victor a spart geamul cu mingea și le cere colegilor să spună că n-a fost el. Asta nu e solidaritate.', s: { obiecte: [ob('geam', '🪟', 'geamul spart', 200, 150, 100), et('nu', 'Nu spuneți că am fost eu!', 430, 150, '#fecaca', 21)] } },
  { c: 'B', poza: 'arata', t: 'Solidar este să-l sprijini să spună adevărul: Hai, venim cu tine la doamna învățătoare. Îl ajuți să repare greșeala, nu s-o ascundă.', s: { obiecte: [ob('geam', '🪟', 'geamul spart', 200, 150, 100), et('da', 'Venim cu tine să spui adevărul.', 430, 150, '#bbf7d0', 20)] } },
  { c: 'B', q: { text: 'Un prieten a stricat ceva și îți cere să minți pentru el. Ce e cu adevărat solidar?', var: ['îl ajut să spună adevărul', 'mint pentru el', 'spun că am fost eu'], corect: 'îl ajut să spună adevărul', bine: 'Corect! Solidaritatea adevărată îl ajută să repare, nu să ascundă.', rau: 'Minciuna nu-l ajută, doar mută greutatea mai încolo. Solidar este să stai lângă el când spune adevărul.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să mergi cu grupul când grupul greșește. Dacă toți ai tăi râd de cineva, nu e solidaritate să râzi și tu. Solidaritatea se face pentru bine, nu pentru rău.' },
  { c: 'C', poza: 'gandeste', t: 'Deci solidaritatea nu înseamnă să fac orice face grupul meu. Înseamnă să fim împreună pentru bine.' },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Sunt prea mic, nu contez. Ba contezi! O carte, o felicitare, un telefon dat unui coleg bolnav. Fiecare faptă mică e o cărămidă în zid.', s: { obiecte: rand([['c1', '🧱', ''], ['c2', '🧱', ''], ['c3', '🧱', ''], ['c4', '🧱', ''], ['c5', '🧱', '']], 160, { m: 70 }) } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: să crezi că ești solidar doar cu prietenii. Oamenii din satul inundat nu ne sunt prieteni, poate nu-i vom cunoaște niciodată. Și totuși, îi sprijinim.' },
  { c: 'B', q: { text: 'De ce ajutăm oameni pe care nu-i cunoaștem?', var: ['pentru că trec prin greutăți', 'ca să ne laude', 'pentru că primim bani'], corect: 'pentru că trec prin greutăți', bine: 'Corect! Solidaritatea nu cere să fim prieteni. E de ajuns că cineva are nevoie.', rau: 'Nu pentru laude și nici pentru bani. Îi sprijinim pentru că trec prin greutăți.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, un proiect pentru clasa ta: cutia cu cărți. O școală dintr-un sat are o bibliotecă mică. Iată pașii.', s: { obiecte: CARTI } },
  { c: 'C', poza: 'bucuros', t: 'Eu am trei cărți de povești pe care le-am citit de câte cinci ori. Le dau cu drag!' },
  { c: 'B', q: { text: 'Ce cărți punem în cutie?', var: ['cărți întregi, curate', 'cărți rupte și mâzgălite', 'manualele școlii'], corect: 'cărți întregi, curate', bine: 'Bravo! Dăruim cărți pe care le-am citi și noi cu plăcere.', rau: 'Cărțile rupte nu ajută, iar manualele sunt ale școlii. Dăruim cărți întregi și curate.' } },
  { c: 'B', poza: 'bucuros', t: 'Și Mihnea? Când i s-a scos ghipsul, a adus la școală o prăjitură pentru toată clasa. Iar luna următoare, el a fost primul care a dus temele unei colege răcite.', s: { obiecte: [ob('m', '🧒', 'Mihnea', 220, 160, 100), ob('p', '🍰', 'pentru toți', 400, 160, 90)] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre solidaritate.', s: { obiecte: [], card: { titlu: '⭐ Solidaritatea', randuri: ['Ne unim și ne sprijinim, mai ales la greu.', 'Grupul solidar rămâne alături cât e nevoie.', 'Lipsa de solidaritate lasă un om singur cu necazul lui.', 'Solidaritatea e pentru bine: nu ascunde o faptă rea.', 'Fiecare faptă mică e o cărămidă în zid.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Solidaritatea înseamnă să ne unim și să ne sprijinim, mai ales când cineva are greutăți.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Solidaritatea înseamnă:', null, 'ne sprijinim unii pe alții', ['fiecare pentru el', 'câștigă cel mai tare']),
    b('Care vorbă arată lipsă de solidaritate?', null, 'Nu mă privește.', ['Suntem cu tine!', 'Hai să te ajutăm!']),
    b('Continuă vorba: Unul pentru toți și...', null, 'toți pentru unul', ['fiecare pentru el', 'nimeni pentru nimeni']),
    // mediu
    e('Prin ce se deosebește solidaritatea de un simplu ajutor?', null, 'grupul rămâne alături cât e nevoie', ['e mai scurtă', 'se face pe bani'], 'Un ajutor poate fi dat o dată. Solidaritatea durează cât greutatea.'),
    e('Toți râd de un copil. Ce e solidar?', null, 'rămân lângă el', ['râd și eu', 'mă mut departe'], 'Solidaritatea cu cel nedreptățit: nu-l lași singur și chemi un adult la nevoie.'),
    e('După o inundație, țări din lume trimit salvatori. Ce arată?', null, 'solidaritate între țări', ['competiție', 'lipsă de solidaritate'], 'Solidaritatea are mai multe cercuri, până la țări întregi.'),
    // de gândire
    e('Un coleg îți cere să minți ca să nu afle nimeni ce a stricat. E solidaritate?', null, 'nu, solidar e să-l ajut să spună adevărul', ['da, așa fac prietenii'], 'Solidaritatea se face pentru bine, nu ca să ascundem răul.'),
    e('Ești doar un copil. Contează ajutorul tău?', null, 'da, faptele mici se adună', ['nu, doar adulții contează', 'doar dacă dau mult'], 'Fiecare faptă mică e o cărămidă în zidul solidarității.'),
  ];
}
