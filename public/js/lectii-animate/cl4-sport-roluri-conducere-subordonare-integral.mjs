// Educație fizică, clasa a IV-a (varianta Completă / Integrală): toată lecția despre rolurile de conducere și de
// subordonare, spusă concis. Ce știm deja (rolurile din lecția de sport, echipele formate corect). Rolurile de
// conducere și sarcinile lor (căpitanul echipei, conducătorul încălzirii, responsabilul cu materialele, arbitrul și
// ajutoarele lui). Căpitanul în competiție: înainte, în timpul și după meci; calitățile unui conducător bun și limitele
// rolului. Rolurile de subordonare (coechipierul, componentul grupei, rezerva) și calitățile unui coechipier bun.
// Respectarea deciziilor: cine hotărăște ce, când și cum îți spui părerea. Rotația rolurilor, lucrul în grup, votul,
// comunicarea în echipă. Capcane. Aplicăm: o echipă de minifotbal cu rezerve. Variantele:
// cl4-sport-roluri-conducere-subordonare (De bază) și -complet (Aprofundată). Programa:
// 4-educatie-fizica-roluri-conducere-subordonare. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-roluri-conducere-subordonare-integral', baza: 'cl4-sport-roluri-conducere-subordonare', titlu: 'Pe rând conducător și coechipier', icon: '🎽', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-roluri-conducere-subordonare'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Rolurile de conducere', 'Căpitanul în competiție', 'Rolurile de subordonare', 'Respectăm deciziile', 'Rotația și lucrul în grup', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const STIM = rand([['cap', '🧢', 'căpitan'], ['st', '🏁', 'starter'], ['arb', '🧑‍⚖️', 'arbitru'], ['cr', '⏱️', 'cronometror']], 130, { m: 75 });
const ECHIPE = coloanaCuv([['e1', '🔢 numărătoarea: unu, doi, unu, doi'], ['e2', '🎟️ tragerea la sorți'], ['e3', '🧑‍🏫 profesorul face echipe echilibrate']], 110, { m: 22, bg: '#dcfce7' }, 80);
const DOUA = [
  et('tc', 'Roluri de conducere', 165, 60, '#fde68a', 22),
  ...coloanaCuv([['c1', '🧢 căpitanul echipei'], ['c2', '📣 conducătorul încălzirii'], ['c3', '⚽ responsabil materiale'], ['c4', '🧑‍⚖️ arbitrul']], 130, { m: 19, bg: '#fef9c3' }, 62, 165),
  et('ts', 'Roluri de subordonare', 460, 60, '#bfdbfe', 22),
  ...coloanaCuv([['s1', '🤝 coechipierul'], ['s2', '🧍 componentul grupei'], ['s3', '🪑 jucătorul de rezervă']], 130, { m: 19, bg: '#e0f2fe' }, 62, 460),
];
const GRUPA = [
  { k: 'lid', e: '🧑', m: 70, x: 312, y: 80, l: 'conducătorul, în față' },
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ k: `g${i}`, e: '🧍', m: 50, x: 162 + (i % 3) * 150, y: i > 2 ? 320 : 230 })),
];
const MATERIALE = rand([['min', '⚽', 'aduce'], ['num', '🔢', 'numără'], ['ver', '🔍', 'verifică'], ['str', '📦', 'strânge']], 150, { m: 75 });
const AJUTOARE = rand([['arb', '🧑‍⚖️', 'arbitrul'], ['cr', '⏱️', 'cronometrorul'], ['sc', '📋', 'cine ține scorul'], ['ms', '📏', 'cine măsoară']], 150, { m: 72, cls: 'ingust' });
const CAPITAN = [
  { k: 'cap', e: '🧢', m: 80, x: 312, y: 60 },
  ...coloanaCuv([['m1', 'Înainte: posturile, ordinea, tragerea la sorți'], ['m2', 'În joc: calm, încurajează, amintește planul'], ['m3', 'După: salutul, mulțumim arbitrului']], 160, { m: 21, bg: '#fef9c3' }, 70),
];
const CALITATI = coloanaCuv([['q1', '😌 rămâne calm'], ['q2', '⚖️ e corect cu toți'], ['q3', '👂 ascultă ideile colegilor'], ['q4', '⭐ dă exemplu'], ['q5', '🤝 spune: am pierdut împreună']], 70, { m: 22, bg: '#fef9c3' }, 58);
const COECHIPIER = coloanaCuv([['k1', '📏 disciplinat: respectă planul'], ['k2', '🔒 de încredere: își face sarcina'], ['k3', '🧩 cooperant: pasează, ajută'], ['k4', '📣 își încurajează colegii']], 90, { m: 22, bg: '#e0f2fe' }, 64);
const DECIZII = coloanaCuv([['d1', '📘 regulile: aceleași pentru toți'], ['d2', '🧑‍⚖️ arbitrul: fiecare fază'], ['d3', '🧢 căpitanul: planul echipei'], ['d4', '🧑‍🏫 profesorul: ultimul cuvânt']], 80, { m: 22, bg: '#f1f5f9' }, 64);
const ROTATIE = rand([['r1', '🧢', 'azi: căpitan'], ['r2', '🪑', 'apoi: rezervă'], ['r3', '🧑‍⚖️', 'apoi: arbitru'], ['r4', '🤝', 'apoi: coechipier']], 130, { m: 70, cls: 'ingust' });
const GRUP = coloanaCuv([['g1', '👂 ne ascultăm pe rând'], ['g2', '💡 fiecare idee contează'], ['g3', '🧩 ne împărțim sarcinile'], ['g4', '✋ dacă nu ne înțelegem, votăm']], 80, { m: 22, bg: '#dcfce7' }, 66);
const SEMNE = rand([['n1', '🗣️', 'pe nume'], ['n2', '✋', 'La mine!'], ['n3', '👍', 'Bună pasă!']], 150, { m: 80 });
const GRESELI = coloanaCuv([['x1', '❌ căpitanul poruncește și jignește'], ['x2', '❌ alege mereu doar prietenii'], ['x3', '❌ hotărăște fără să asculte'], ['x4', '❌ coechipierul ignoră planul'], ['x5', '❌ face pe căpitanul în locul lui'], ['x6', '❌ refuză să fie rezervă sau arbitru']], 50, { m: 20, bg: '#fee2e2' }, 58);
const TEREN = [
  { k: 'port', e: '🧤', m: 60, x: 90, y: 180, l: 'portar' },
  { k: 'a1', e: '🛡️', m: 55, x: 210, y: 110, l: 'apărător' },
  { k: 'a2', e: '🛡️', m: 55, x: 210, y: 250, l: 'apărător' },
  { k: 't1', e: '⚡', m: 55, x: 360, y: 110, l: 'atacant' },
  { k: 't2', e: '⚡', m: 55, x: 360, y: 250, l: 'atacant' },
  { k: 'r1', e: '🪑', m: 50, x: 520, y: 110, l: 'rezervă' },
  { k: 'r2', e: '🪑', m: 50, x: 520, y: 250, l: 'rezervă' },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi parcurgem toată lecția despre rolurile din echipă: cine conduce, cine execută, ce sarcini are fiecare, cum respectăm deciziile și cum ne schimbăm rolurile pe rând.', s: { obiecte: [{ k: 'tri', e: '🎽', m: 120, x: 312, y: 160 }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce să învăț să fiu coechipier? Eu vreau să conduc!' },
  { c: 'B', poza: 'arata', t: 'Ca să conduci bine, trebuie mai întâi să știi să asculți. Un conducător care a fost și coechipier își înțelege mai bine echipa.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Să ne amintim. Căpitanul conduce echipa. Starterul spune: Pe locuri! Atenție! Start! Arbitrul urmărește regulile, iar cronometrorul măsoară timpul. Conducătorul exercițiilor stă în fața grupei și lucrează ca o oglindă.', s: { obiecte: STIM } },
  { c: 'B', poza: 'arata', t: 'Știm și cum facem echipele corect: prin numărătoare, prin tragere la sorți sau prin împărțirea făcută de profesor, ca echipele să fie echilibrate.', s: { obiecte: ECHIPE } },
  { c: 'B', q: { text: 'Cine dă comenzile de start la o alergare?', var: ['starterul', 'cronometrorul', 'căpitanul'], corect: 'starterul', bine: 'Corect! Starterul dă startul, iar cronometrorul pornește atunci cronometrul.', rau: 'Cronometrorul măsoară timpul, iar căpitanul conduce echipa. Comenzile de start le dă starterul.' }, s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Care este un mod corect de a face echipele?', var: ['tragerea la sorți', 'doar prietenii împreună', 'cei mai rapizi împreună'], corect: 'tragerea la sorți', bine: 'Bravo! La tragerea la sorți hotărăște norocul, iar nimeni nu e ales ultimul.', rau: 'Dacă stau doar prietenii sau doar cei rapizi împreună, echipele nu sunt echilibrate. Tragerea la sorți e corectă.' }, s: { obiecte: ECHIPE } },

  // Rolurile de conducere
  { cap: 2, c: 'B', poza: 'arata', t: 'A conduce înseamnă a organiza, a lua decizii și a răspunde pentru un grup. Rolurile de conducere ale elevilor sunt: căpitanul echipei, conducătorul încălzirii, responsabilul cu materialele și arbitrul. Le primești de la profesor, pentru o oră sau pentru un joc.', s: { obiecte: cu(DOUA, ['tc', 'c1', 'c2', 'c3', 'c4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Conducătorul încălzirii stă în fața grupei, unde îl văd toți. Anunță exercițiul, numără timpii cu voce tare și urmărește dacă toți execută corect. Alege doar exerciții pe care grupa le cunoaște.', s: { obiecte: GRUPA } },
  { c: 'B', poza: 'arata', t: 'Responsabilul cu materialele aduce mingile, jaloanele și tricourile echipelor. Le numără și verifică dacă sunt în stare bună. La final le strânge, ca să nu rămână nimic pe jos.', s: { obiecte: MATERIALE } },
  { c: 'B', poza: 'arata', t: 'Arbitrul aplică regulile la fel pentru ambele echipe. Îl ajută cronometrorul și un coleg care ține scorul. La săritura în lungime, un elev citește distanța, iar altul o notează, sub privirea profesorului.', s: { obiecte: AJUTOARE } },
  { c: 'B', q: { text: 'O minge este dezumflată. Ce face responsabilul cu materialele?', var: ['anunță profesorul', 'o ascunde', 'o folosește oricum'], corect: 'anunță profesorul', bine: 'Corect! Materialele stricate se anunță, ca să nu încurce jocul sau să rănească pe cineva.', rau: 'O minge stricată nu se ascunde și nu se folosește. Responsabilul anunță profesorul.' }, s: { obiecte: cu(MATERIALE, 'ver', { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre acestea NU este un rol de conducere?', rostit: 'Care dintre acestea nu este un rol de conducere?', var: ['jucătorul de rezervă', 'arbitrul', 'conducătorul încălzirii'], corect: 'jucătorul de rezervă', bine: 'Bravo! Rezerva respectă deciziile, deci are un rol de subordonare.', rau: 'Arbitrul și conducătorul încălzirii iau decizii pentru alții. Jucătorul de rezervă nu conduce: el respectă deciziile.' }, s: { obiecte: DOUA } },

  // Căpitanul în competiție
  { cap: 3, c: 'B', poza: 'arata', t: 'Într-o întrecere, căpitanul are sarcini în trei momente. Înainte de meci, împarte posturile împreună cu echipa, ținând cont de ce face bine fiecare. La ștafetă stabilește ordinea alergătorilor. Tot el participă la tragerea la sorți.', s: { obiecte: cu(CAPITAN, 'm1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În timpul meciului, ține echipa calmă, își încurajează colegii și le amintește planul. Dacă ceva nu e clar, întreabă arbitrul, calm și politicos, în numele echipei.', s: { obiecte: cu(CAPITAN, 'm2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'După meci, conduce salutul și strângerea mâinilor cu adversarii și îi mulțumește arbitrului. Apoi adună echipa: ce a mers bine și ce exersăm data viitoare.', s: { obiecte: cu(CAPITAN, 'm3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un conducător bun rămâne calm, e corect cu toți, ascultă ideile colegilor și dă exemplu. Când echipa pierde, nu spune Ați pierdut voi, ci Am pierdut împreună.', s: { obiecte: CALITATI } },
  { c: 'C', poza: 'gandeste', t: 'Și căpitanul poate hotărî orice?' },
  { c: 'B', poza: 'arata', t: 'Nu. Căpitanul hotărăște planul echipei, dar respectă regulile, deciziile arbitrului și ale profesorului. Nu pedepsește pe nimeni și nu scoate pe nimeni din echipă.' },
  { c: 'B', q: { text: 'Echipa a pierdut. Ce spune un căpitan bun?', var: ['am pierdut împreună, exersăm', 'ați pierdut din cauza voastră', 'arbitrul e de vină'], corect: 'am pierdut împreună, exersăm', bine: 'Corect! Căpitanul ține echipa unită și se gândește la ce pot face mai bine.', rau: 'Vina aruncată pe colegi sau pe arbitru dezbină echipa. Căpitanul spune: Am pierdut împreună, exersăm.' }, s: { obiecte: cu(CALITATI, 'q5', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce poate hotărî căpitanul?', var: ['posturile din echipă', 'scorul meciului', 'cine e eliminat'], corect: 'posturile din echipă', bine: 'Bravo! Căpitanul hotărăște planul echipei, inclusiv posturile.', rau: 'Scorul și eliminările țin de reguli și de arbitru. Căpitanul hotărăște planul echipei, de exemplu posturile.' }, s: { obiecte: CAPITAN } },

  // Rolurile de subordonare
  { cap: 4, c: 'B', poza: 'arata', t: 'A fi subordonat înseamnă a respecta deciziile celui care conduce și a-ți face bine sarcina. Rolurile de subordonare sunt: coechipierul, componentul grupei și jucătorul de rezervă.', s: { obiecte: cu(DOUA, ['ts', 's1', 's2', 's3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Coechipierul joacă pe postul primit. Pasează, se demarcă, adică se mută într-un loc liber ca să primească mingea, și se întoarce în apărare. Nu joacă de unul singur.', s: { obiecte: cu(DOUA, 's1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Rezerva stă pe bancă pregătită. Urmărește jocul, își încurajează colegii și se încălzește ușor înainte să intre. Componentul grupei execută comenzile conducătorului încălzirii, chiar dacă acesta e colegul lui de bancă.', s: { obiecte: cu(DOUA, ['s2', 's3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un coechipier bun este disciplinat, de încredere, cooperant și își încurajează colegii. Pe un astfel de coechipier se poate baza orice căpitan.', s: { obiecte: COECHIPIER } },
  { c: 'B', q: { text: 'Ce face un coechipier bun?', var: ['pasează și se întoarce în apărare', 'ține mingea doar pentru el', 'așteaptă lângă poarta adversă'], corect: 'pasează și se întoarce în apărare', bine: 'Corect! Joacă pentru echipă, nu pentru el.', rau: 'Cine ține mingea doar pentru el sau nu mai apără uită de echipă. Coechipierul bun pasează și se întoarce în apărare.' }, s: { obiecte: COECHIPIER } },
  { c: 'B', q: { text: 'Colegul tău de bancă conduce azi încălzirea. Ce faci?', var: ['execut comenzile lui', 'fac alte exerciții', 'râd de el'], corect: 'execut comenzile lui', bine: 'Bravo! Azi el conduce, iar data viitoare poate vei conduce tu.', rau: 'Când un coleg are rolul de conducere, îi respectăm comenzile, așa cum am vrea să fim respectați noi.' }, s: { obiecte: cu(GRUPA, 'lid', { lumina: true }) } },

  // Respectăm deciziile
  { cap: 5, c: 'B', poza: 'arata', t: 'Cine hotărăște ce? Regulile jocului sunt aceleași pentru toți. Arbitrul hotărăște la fiecare fază. Căpitanul hotărăște planul echipei. Iar profesorul are ultimul cuvânt la oră, mai ales când e vorba de siguranță.', s: { obiecte: DECIZII } },
  { c: 'B', poza: 'arata', t: 'A respecta o decizie înseamnă să o execuți imediat, fără comentarii în timpul jocului, chiar dacă tu ai fi ales altfel.' },
  { c: 'C', poza: 'gandeste', t: 'Și dacă decizia mi se pare greșită?' },
  { c: 'B', poza: 'arata', t: 'Îți spui părerea la momentul potrivit: la pauză sau după meci. Vorbești calm, spui ce ai observat și ce propui. De exemplu: Aș vrea să încerc în atac, pentru că alerg repede. Apoi accepți ce hotărăște cel care conduce.', s: { obiecte: [], creta: ['când? la pauză sau după meci', 'cum? calm, cu o propunere', 'apoi? accept decizia'], cretaY: 140 } },
  { c: 'B', q: { text: 'Căpitanul a stabilit ordinea la ștafetă, iar tu alergi ultimul. Ce faci?', var: ['alerg ultimul, cât pot de bine', 'mă așez primul în coloană', 'refuz să alerg'], corect: 'alerg ultimul, cât pot de bine', bine: 'Corect! Respecți decizia și îți dai toată silința pentru echipă.', rau: 'Dacă îți schimbi singur locul sau refuzi, încurci toată echipa. Respecți ordinea și alergi cât poți de bine.' } },
  { c: 'B', q: { text: 'Cum îți spui corect părerea despre planul echipei?', var: ['la pauză, calm, cu o propunere', 'în timpul fazei, strigând', 'bombănind pe teren'], corect: 'la pauză, calm, cu o propunere', bine: 'Bravo! Așa căpitanul te poate asculta și poate hotărî.', rau: 'Strigătele și bombănitul în joc încurcă echipa. Părerea o spui la pauză, calm, cu o propunere.' } },

  // Rotația și lucrul în grup
  { cap: 6, c: 'B', poza: 'arata', t: 'Rotația înseamnă că rolurile trec pe rând de la un copil la altul. Azi ești căpitan, data viitoare rezervă, apoi arbitru. Așa toți învață să conducă și să asculte, iar nimeni nu stă mereu pe bancă.', s: { obiecte: ROTATIE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când treci de la conducere la subordonare, asculți la fel de bine cum ai vrut tu să fii ascultat. Iar când conduci, îți amintești cum e să fii rezervă.' },
  { c: 'B', poza: 'arata', t: 'În grup, ne ascultăm pe rând, fiecare idee contează și ne împărțim sarcinile. Dacă echipa nu se înțelege, putem vota prin ridicarea mâinii. Hotărăște majoritatea, iar toți respectă rezultatul.', s: { obiecte: GRUP } },
  { c: 'B', poza: 'arata', t: 'În joc comunicăm scurt. Strigăm numele colegului, spunem La mine! când suntem liberi și Bună pasă! când ne ajută. Îi pasăm și colegului care se descurcă mai greu și îl încurajăm.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'Echipa nu se înțelege asupra planului. Care soluție e corectă?', var: ['votăm și respectăm rezultatul', 'fiecare joacă după ideea lui', 'hotărăște cel mai înalt'], corect: 'votăm și respectăm rezultatul', bine: 'Corect! Votul e o cale dreaptă, iar după vot toată echipa urmează planul ales.', rau: 'Dacă fiecare joacă după ideea lui, echipa se destramă, iar înălțimea nu e un criteriu. Votăm și respectăm rezultatul.' }, s: { obiecte: cu(GRUP, 'g4', { lumina: true }) } },
  { c: 'B', q: { text: 'În grupă sunt 6 copii. Fiecare e căpitan pe rând, câte o oră. Ana a fost prima. La a câta oră va fi Ana din nou căpitan?', rostit: 'În grupă sunt șase copii. Fiecare e căpitan pe rând, câte o oră. Ana a fost prima. La a câta oră va fi Ana din nou căpitan?', var: ['la a șaptea oră', 'la a șasea oră', 'la a doua oră'], corect: 'la a șaptea oră', bine: 'Bravo! În primele șase ore au fost căpitani toți cei șase copii. La a șaptea oră vine din nou rândul Anei.', rau: 'Fiecare dintre cei șase copii e căpitan o oră, în primele șase ore. Abia la a șaptea oră vine din nou rândul Anei.' }, s: { obiecte: ROTATIE } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum capcanele rolurilor de conducere. Căpitanul care poruncește și jignește nu mai e ascultat. Cel care alege mereu doar prietenii nu e corect. Iar cel care hotărăște fără să asculte pierde încrederea echipei.', s: { obiecte: cu(GRESELI, ['x1', 'x2', 'x3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și capcanele rolurilor de subordonare. Coechipierul care ignoră planul lasă un gol în echipă. Cel care dă comenzi în locul căpitanului încurcă jocul. Iar cel care refuză să fie rezervă sau arbitru uită că rolurile se schimbă pentru toți.', s: { obiecte: cu(GRESELI, ['x4', 'x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ești arbitru, iar echipa prietenului tău face un fault. Ce faci?', var: ['fluier faultul', 'mă prefac că n-am văzut', 'opresc jocul de tot'], corect: 'fluier faultul', bine: 'Corect! Arbitrul e la fel de drept cu toate echipele.', rau: 'Arbitrul nu ține cu prietenii. Fluieră faultul, exact ca la cealaltă echipă.' } },
  { c: 'B', q: { text: 'Un coleg nu vrea să fie rezervă și pleacă supărat. Ce îi spui?', var: ['rezerva contează, iar data viitoare începi tu', 'pleacă, nu ne trebuie', 'nimic, îl las'], corect: 'rezerva contează, iar data viitoare începi tu', bine: 'Bravo! Îl ajuți să înțeleagă că și rolul lui e important.', rau: 'Un coleg supărat are nevoie de o vorbă bună. Îi spunem că rezerva contează și că, prin rotație, data viitoare începe el.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Hai să aplicăm. Ești căpitanul unei echipe de minifotbal. Echipa are șapte copii, iar pe teren joacă cinci: un portar, doi apărători și doi atacanți.', s: { obiecte: TEREN } },
  { c: 'B', q: { text: 'Echipa are 7 copii, iar pe teren joacă 5. Câți copii sunt rezerve?', rostit: 'Echipa are șapte copii, iar pe teren joacă cinci. Câți copii sunt rezerve?', var: ['2', '12', '5'], corect: '2', bine: 'Corect! Șapte minus cinci fac două rezerve.', rau: 'Scădem: șapte minus cinci fac doi. Sunt două rezerve.' }, s: { obiecte: cu(TEREN, ['r1', 'r2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Asculți echipa și împarți posturile. Portar e cine vrea și se descurcă, nu neapărat prietenul tău. La pauză, cele două rezerve intră în locul a doi colegi, ca să joace toți.', s: { obiecte: cu(TEREN, 'port', { lumina: true }) } },
  { c: 'B', q: { text: 'La pauză intră cele 2 rezerve în locul a 2 colegi. Câți copii au jucat în total în meci?', rostit: 'La pauză intră cele două rezerve în locul a doi colegi. Câți copii au jucat în total în meci?', var: ['7', '5', '9'], corect: '7', bine: 'Bravo! Cei cinci de la început și cele două rezerve: șapte copii, adică toată echipa.', rau: 'Au jucat cei cinci de la început și cele două rezerve: cinci plus doi fac șapte. Toată echipa a jucat.' } },
  { c: 'B', poza: 'bucuros', t: 'Acasă, joacă-te cu familia de-a Statuile, într-un loc liber, fără obiecte pe jos. Fiecare devine pe rând conducătorul care dă semnalul, iar ceilalți execută. Vezi cum e să conduci și cum e să asculți.', s: { obiecte: [{ k: 'fam', e: '👨‍👩‍👧‍👦', m: 110, x: 312, y: 160, l: 'pe rând conducător' }] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată, ca să ții minte tot.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Conducere: căpitan, conducătorul încălzirii, responsabil materiale, arbitru.', 'Subordonare: coechipier, component al grupei, rezervă.', 'Căpitanul: înainte, posturile; în joc, încurajează; după, salutul.', 'Conducătorul bun: calm, corect cu toți, ascultă, dă exemplu.', 'Respect decizia în joc; părerea o spun calm, la pauză.', 'Arbitrul hotărăște faza; profesorul are ultimul cuvânt.', 'Rolurile se schimbă prin rotație; la nevoie, votăm.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele de ținut minte.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['rol de conducere: organizezi și iei decizii pentru grup', 'rol de subordonare: respecți deciziile și îți faci sarcina', 'post: locul și sarcina unui jucător în echipă', 'rezervă: jucătorul care intră pe parcurs', 'rotație: rolurile trec pe rând de la unul la altul'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Rolurile de conducere: organizăm și luăm decizii pentru grup (căpitanul, conducătorul încălzirii, responsabilul cu materialele, arbitrul).',
    'Rolurile de subordonare: respectăm deciziile și ne facem bine sarcina (coechipierul, componentul grupei, rezerva).',
    'Căpitanul: înainte de meci împarte posturile; în joc încurajează și vorbește politicos cu arbitrul; după meci conduce salutul.',
    'Un conducător bun e calm, corect cu toți, ascultă ideile și dă exemplu. Nu alege după prietenie.',
    'În joc respectăm decizia. Părerea o spunem la pauză sau după meci, calm, cu o propunere.',
    'Arbitrul hotărăște fiecare fază, căpitanul planul echipei, iar profesorul are ultimul cuvânt la oră.',
    'Rolurile se schimbă prin rotație, ca toți să învețe să conducă și să asculte.',
    'În grup ne ascultăm pe rând, ne împărțim sarcinile și, dacă nu ne înțelegem, votăm și respectăm rezultatul.',
  ],
  cuvinte: [
    { cuvant: 'rol de conducere', sens: 'rol în care organizezi și iei decizii pentru grup' },
    { cuvant: 'rol de subordonare', sens: 'rol în care respecți deciziile celui care conduce' },
    { cuvant: 'post', sens: 'locul și sarcina unui jucător în echipă (portar, apărător, atacant)' },
    { cuvant: 'rezervă', sens: 'jucătorul care așteaptă pe bancă și intră pe parcursul jocului' },
    { cuvant: 'rotație', sens: 'schimbarea rolurilor pe rând, de la un copil la altul' },
    { cuvant: 'a se demarca', sens: 'a te muta într-un loc liber, ca să primești mingea' },
  ],
  intrebari: [
    { q: 'Numește două roluri de conducere și două de subordonare.', r: 'Conducere: căpitanul, arbitrul. Subordonare: coechipierul, rezerva.' },
    { q: 'Nu ești de acord cu planul căpitanului. Ce faci?', r: 'În joc respect planul; la pauză îmi spun părerea calm, cu o propunere.' },
    { q: 'De ce schimbăm rolurile prin rotație?', r: 'Ca toți să învețe să conducă și să asculte și ca nimeni să nu stea mereu pe bancă.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Căpitanul, conducătorul încălzirii, responsabilul cu materialele și arbitrul au roluri de conducere. Coechipierul, componentul grupei și rezerva respectă deciziile. În joc respectăm decizia, iar părerea o spunem calm, la pauză. Rolurile se schimbă prin rotație.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Arbitrul și căpitanul au roluri de...', null, 'conducere', ['subordonare']),
    b('Coechipierul și rezerva au roluri de...', null, 'subordonare', ['conducere']),
    b('Cine aduce, numără și strânge materialele?', null, 'responsabilul cu materialele', ['starterul', 'arbitrul'], 'Responsabilul cu materialele le aduce, le numără, le verifică și le strânge la final.'),
    b('Rolurile la ora de sport se schimbă prin...', null, 'rotație', ['ceartă', 'alegerea celui mai puternic'], 'Rotația înseamnă că rolurile trec pe rând de la un copil la altul.'),
    // mediu
    e('Înainte de meci, căpitanul...', null, 'împarte posturile cu echipa', ['fluieră faulturile', 'măsoară timpul'], 'Înainte de meci, căpitanul împarte posturile, stabilește ordinea la ștafetă și participă la tragerea la sorți.'),
    e('Cât stă pe bancă, rezerva...', null, 'urmărește jocul și încurajează', ['pleacă din sală', 'se supără'], 'Rezerva urmărește jocul, își încurajează colegii și se încălzește ușor înainte să intre.'),
    e('A te demarca înseamnă...', null, 'a te muta într-un loc liber', ['a ieși de pe teren', 'a ține mingea mult'], 'Te demarci ca să poți primi mingea: te muți acolo unde nu e niciun adversar.'),
    e('Cine are ultimul cuvânt la ora de sport?', null, 'profesorul', ['căpitanul', 'cel mai bun jucător'], 'Arbitrul hotărăște fazele, căpitanul planul, dar profesorul are ultimul cuvânt, mai ales la siguranță.'),
    e('Nu ești de acord cu planul. Îți spui părerea...', null, 'la pauză, calm', ['în timpul fazei', 'strigând de pe bancă'], 'Părerea o spunem la momentul potrivit, calm, cu o propunere. Apoi acceptăm decizia.'),
    // de gândire
    e('Echipa are 9 copii, pe teren joacă 5. Câte rezerve are?', 'Echipa are nouă copii, iar pe teren joacă cinci. Câte rezerve are?', '4', ['14', '5'], 'Scădem: nouă minus cinci fac patru rezerve.'),
    e('Echipa nu se înțelege asupra planului. Soluția corectă este...', null, 'votăm și respectăm rezultatul', ['fiecare joacă cum vrea', 'hotărăște cel mai înalt'], 'Votul prin ridicarea mâinii e o cale dreaptă. După vot, toți urmează planul ales.'),
    e('Ești arbitru. Echipa prietenului tău face fault. Tu...', null, 'fluieri faultul', ['taci', 'fluieri la cealaltă echipă'], 'Arbitrul aplică regulile la fel pentru ambele echipe.'),
    e('4 copii sunt căpitani pe rând, câte o oră. Primul a fost Dan. La a câta oră e Dan din nou căpitan?', 'Patru copii sunt căpitani pe rând, câte o oră. Primul a fost Dan. La a câta oră e Dan din nou căpitan?', 'la a cincea oră', ['la a patra oră', 'la a opta oră'], 'În primele patru ore sunt căpitani toți cei patru copii. La a cincea oră vine din nou rândul lui Dan.'),
  ];
}
