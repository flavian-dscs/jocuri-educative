// Educație civică, clasa a IV-a (varianta Integrală): Când sunt respectate și când sunt încălcate drepturile copilului.
// Consiliul copiilor — toată lecția de la școală, spusă concis. Ce știm deja: drepturile copilului, Convenția ONU (1989),
// drepturile sunt universale, drept și responsabilitate. Drept respectat și drept încălcat; felurile de încălcare
// (munca grea, violența, neglijarea, discriminarea, jignirile repetate între copii); și copiii pot
// încălca drepturile altor copii. Ce facem: spunem unui adult de încredere (părinți, învățător, consilierul școlii,
// medic), spunem altuia dacă nu suntem ascultați, nu e vina copilului, Telefonul Copilului (116 111, gratuit), la pericol
// adultul sună la 112; martorul nu râde, îl sprijină pe coleg și cere ajutor. Reprezentanții: ce este un reprezentant,
// cum e un reprezentant bun. Alegerile în clasă (simulare): candidați, propuneri, vot secret, buletin de vot și urnă,
// numărarea voturilor, majoritatea, un elev – un vot. Consiliul elevilor din școală; consiliul copiilor din unele
// localități (le spune adulților de la primărie părerea copiilor). Capcane: o limită pusă de părinți nu e o încălcare,
// secretul care te apasă, votul dat doar prietenului, promisiunile imposibile, respectăm rezultatul. Aplicăm: alegerile
// din clasa ta, cutia propunerilor. Variantele De bază și Completă: cl4-civica-respectarea-drepturilor(-complet).
// Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-respectarea-drepturilor-integral', baza: 'cl4-civica-respectarea-drepturilor', titlu: 'Când sunt respectate și când sunt încălcate drepturile copilului. Consiliul copiilor', icon: '🗳️', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-respectarea-drepturilor'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Drept respectat, drept încălcat', 'Ce facem când un drept e încălcat', 'Reprezentanții copiilor', 'Alegerile în clasă', 'Consiliul copiilor', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });

const DREPTURI = [
  ...rand([['d1', '🪪', 'nume'], ['d2', '👨‍👩‍👧', 'familie'], ['d3', '📚', 'educație'], ['d4', '🩺', 'sănătate']], 100, { m: 62 }),
  ...rand([['d5', '⚽', 'joacă și odihnă'], ['d6', '🛡️', 'protecție'], ['d7', '💬', 'opinie']], 250, { m: 62, cls: 'ingust' }),
];
const DEF = [et('r', 'Respectat: copilul primește ce i se cuvine.', 312, 120, '#bbf7d0', 22), et('i', 'Încălcat: dreptul îi e luat sau nu i se dă.', 312, 220, '#fecaca', 22)];
const DOUA = [
  et('r', 'RESPECTAT ✅', 160, 50, '#bbf7d0'), et('i', 'ÎNCĂLCAT ❌', 464, 50, '#fecaca'),
  ...coloanaCuv([['r1', 'merge la școală'], ['r2', 'e dus la medic'], ['r3', 'are timp de joacă'], ['r4', 'e ascultat']], 120, { m: 19, bg: '#dcfce7' }, 60, 160),
  ...coloanaCuv([['i1', 'e pus să muncească greu'], ['i2', 'e jignit sau lovit'], ['i3', 'e lăsat deoparte'], ['i4', 'nu e îngrijit']], 120, { m: 19, bg: '#fee2e2' }, 60, 464),
];
const FELURI = coloanaCuv([
  ['f1', '⛏️ munca grea, în loc de școală'],
  ['f2', '✋ lovirea, jignirea, amenințarea'],
  ['f3', '🍽️ neglijarea: nu e hrănit, nu e îngrijit'],
  ['f4', '🚫 discriminarea: e lăsat deoparte pentru că e altfel'],
], 70, { m: 19, bg: '#fee2e2' }, 70);
const ADULTI = rand([['p', '👨‍👩‍👧', 'părinții'], ['inv', '👩‍🏫', 'învățătoarea'], ['cons', '🧑‍💼', 'consilierul școlii'], ['med', '🧑‍⚕️', 'medicul']], 130, { m: 66, cls: 'ingust' });
const AJUTOR = [et('n', 'Nu e vina ta.', 312, 60, '#bbf7d0', 30), et('a', 'Nu te ascultă? Spune altui adult.', 312, 140, '#bfdbfe', 24), et('t', '📞 Telefonul Copilului: 116 111, gratuit', 312, 220, '#fde68a', 22), et('u', '⭐ Pericol: un adult sună la 112', 312, 300, '#fecaca', 24)];
const PASII_VOT = coloanaCuv([['v1', '1. 🙋 Candidații se anunță.'], ['v2', '2. 📢 Își spun propunerile.'], ['v3', '3. 🗳️ Votăm secret.'], ['v4', '4. 🔢 Numărăm voturile.'], ['v5', '5. 🏅 Câștigă cine are cele mai multe.']], 50, { m: 21, bg: '#fffbea' }, 62);
const CANDIDATI = [
  ...rand([['c1', '👧', 'Ana: raft cu cărți'], ['c2', '🧒', 'Luca: turneu de șah'], ['c3', '👧', 'Sara: flori în curte']], 110, { m: 70, cls: 'ingust' }),
  ob('bilet', '📝', 'buletinul de vot', 200, 270, 60, { cls: 'ingust' }), ob('urna', '🗳️', 'urna', 430, 270, 70),
];
const REZULTAT = [
  et('t', 'Rezultatul: 24 de voturi', 312, 50, '#fde68a', 24),
  et('a', 'Ana: 11', 312, 130, '#bbf7d0', 26), et('l', 'Luca: 9', 312, 200, '#fffbea', 26), et('s', 'Sara: 4', 312, 270, '#fffbea', 26),
];
const NIVELURI = rand([['cl', '🏫', 'reprezentantul clasei'], ['sc', '🏢', 'consiliul elevilor'], ['or', '🏛️', 'consiliul copiilor']], 150, { m: 80, cls: 'ingust' });
const SORTARE = coloanaCuv([
  ['s1', 'Mihai are timp liber după teme.'],
  ['s2', 'Colegii îi spun Iuliei mereu o poreclă urâtă.'],
  ['s3', 'Medicul îi explică Dariei tratamentul.'],
  ['s4', 'Lui Petru nu i se dă voie să joace pentru că e nou.'],
], 70, { m: 20 }, 75);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi învățăm toată lecția despre respectarea drepturilor copilului: când sunt respectate, când sunt încălcate, ce poate face un copil atunci și cum își aleg copiii reprezentanții.', s: { obiecte: [ob('v', '🗳️', '', 312, 160, 150)] } },
  { c: 'C', poza: 'gandeste', t: 'Reprezentanți? Adică vom face și alegeri, ca adulții?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Da, vom face! Dar întâi, ce știi deja. Copiii au drepturi: la nume și cetățenie, la familie, la educație, la sănătate, la joacă și odihnă, la protecție și la opinie.', s: { obiecte: DREPTURI } },
  { c: 'B', poza: 'arata', t: 'Drepturile sunt scrise în Convenția ONU cu privire la drepturile copilului, din o mie nouă sute optzeci și nouă. Sunt universale: ale tuturor copiilor. Și fiecare drept vine cu o responsabilitate.', s: { obiecte: [et('c', '📜 Convenția ONU, 1989', 312, 90, '#fde68a', 26), et('u', 'Universale: ale tuturor copiilor', 312, 180, '#bbf7d0', 24), et('r', 'drept ⇄ responsabilitate', 312, 270, '#bfdbfe', 24)] } },
  { c: 'B', q: { text: 'Care este responsabilitatea care vine cu dreptul la opinie?', var: ['să-i ascult și pe ceilalți', 'să vorbesc doar eu', 'să nu spun nimic niciodată'], corect: 'să-i ascult și pe ceilalți', bine: 'Corect! Toți au dreptul la opinie, deci ne ascultăm unii pe alții.', rau: 'Și ceilalți au dreptul să-și spună părerea. Responsabilitatea mea: să-i ascult și pe ei.' } },

  // Drept respectat, drept încălcat
  { cap: 2, c: 'B', poza: 'arata', t: 'Un drept este respectat când copilul primește ce i se cuvine. Este încălcat când cineva i-l ia sau nu i-l dă.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Exemple. Respectat: copilul merge la școală, e dus la medic când e bolnav, are timp de joacă și e ascultat. Încălcat: e pus să muncească greu, e jignit sau lovit, e lăsat deoparte, nu e îngrijit.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Felurile de încălcare au nume. Munca grea în loc de școală. Violența: lovirea, jignirea, amenințarea. Neglijarea: copilul nu e hrănit sau îngrijit. Discriminarea: e tratat mai rău pentru că e altfel.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Un copil nu e dus la medic, deși e bolnav de mai multe zile. Ce drept îi este încălcat?', var: ['dreptul la sănătate', 'dreptul la opinie', 'dreptul la nume'], corect: 'dreptul la sănătate', bine: 'Corect. Orice copil bolnav are dreptul să fie îngrijit.', rau: 'Când un copil bolnav nu e îngrijit, îi este încălcat dreptul la sănătate.' }, s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Un copil nu merge la școală, pentru că e pus să muncească toată ziua. Ce drept îi este încălcat?', var: ['dreptul la educație', 'dreptul la nume', 'dreptul la cetățenie'], corect: 'dreptul la educație', bine: 'Corect. Și dreptul la protecție: copilul trebuie ferit de muncile grele.', rau: 'Copilul care muncește în loc să învețe pierde școala. Îi este încălcat dreptul la educație.' } },
  { c: 'C', poza: 'gandeste', t: 'Doar adulții pot încălca drepturile unui copil?' },
  { c: 'B', poza: 'arata', t: 'Nu. Și copiii pot încălca drepturile altor copii. Cine jignește, lovește sau amenință mereu un coleg îi încalcă dreptul la protecție. Un grup care nu primește pe cineva pentru că e altfel îl discriminează.', s: { obiecte: cu(DOUA, ['i2', 'i3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Colegii nu-l cheamă pe Petru la jocurile lor pentru că se mișcă într-un scaun cu rotile. Ce se întâmplă cu drepturile lui?', var: ['sunt încălcate', 'sunt respectate', 'nu au legătură'], corect: 'sunt încălcate', bine: 'Corect. Petru e tratat mai rău pentru că e altfel: asta este discriminare.', rau: 'Când un copil e lăsat deoparte pentru că e altfel, drepturile lui sunt încălcate. Asta este discriminare.' } },

  // Ce facem când un drept e încălcat
  { cap: 3, c: 'B', poza: 'arata', t: 'Ce faci dacă simți că un drept al tău sau al altui copil e încălcat? Spui unui adult de încredere: părinților, doamnei învățătoare, consilierului școlii sau medicului. Ei știu cum să ajute.', s: { obiecte: ADULTI } },
  { c: 'B', poza: 'arata', t: 'Dacă primul adult nu te ascultă, spui altuia, până găsești ajutor. Copilul căruia îi e încălcat un drept nu e niciodată vinovat. Poți suna gratuit la Telefonul Copilului: unu-unu-șase, unu-unu-unu. Iar la un pericol mare, un adult sună la unu-unu-doi.', s: { obiecte: AJUTOR } },
  { c: 'B', poza: 'arata', t: 'Și dacă vezi că un coleg e jignit sau lovit? Nu râzi și nu te alături. Îl sprijini, îi spui că nu e singur și chemi un adult. Așa îi aperi dreptul la protecție.', s: { obiecte: [ob('a', '🙅', 'nu râd', 130, 150, 80), ob('b', '🤝', 'îl sprijin', 312, 150, 80), ob('c', '🧑‍🏫', 'chem un adult', 494, 150, 80)] } },
  { c: 'B', q: { text: 'Ai spus doamnei învățătoare că un coleg e lovit des, dar era grăbită și n-a reținut. Ce faci?', var: ['spun din nou sau altui adult', 'renunț', 'rezolv singur, cu forța'], corect: 'spun din nou sau altui adult', bine: 'Corect! Nu renunți. Spui din nou sau mergi la alt adult de încredere.', rau: 'Să renunți îl lasă pe coleg singur, iar forța face și mai mult rău. Spui din nou sau altui adult.' }, s: { obiecte: AJUTOR } },
  { c: 'B', q: { text: 'Un coleg îți spune că acasă e jignit mereu și îi e frică. Ce faci?', var: ['îl ajut să spună unui adult de încredere', 'îi spun să tacă', 'râd de el'], corect: 'îl ajut să spună unui adult de încredere', bine: 'Corect! Poți merge chiar tu cu el la doamna învățătoare sau la consilierul școlii.', rau: 'Colegul are nevoie de ajutor, nu de tăcere. Îl ajuți să spună unui adult de încredere.' } },

  // Reprezentanții copiilor
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, partea a doua. Ai dreptul să-ți spui părerea. Dar când într-o școală sunt sute de copii, cum îi asculți pe toți? Copiii aleg reprezentanți: colegi care vorbesc în numele lor.', s: { obiecte: [ob('m', '👥', 'mulți copii', 200, 150, 100), ob('r', '🙋', 'un reprezentant', 430, 150, 90)] } },
  { c: 'B', poza: 'arata', t: 'Un reprezentant bun îi ascultă pe toți colegii, nu doar pe prieteni. Este corect, harnic și își ține promisiunile. Duce mai departe propunerile clasei și le spune colegilor ce s-a hotărât.', s: { obiecte: rand([['a', '👂', 'ascultă'], ['d', '📨', 'duce propunerile'], ['s', '📣', 'spune ce s-a hotărât']], 160, { m: 80, cls: 'ingust' }) } },
  { c: 'B', q: { text: 'Ce face un reprezentant bun al clasei?', var: ['îi ascultă pe toți colegii', 'ascultă doar de prietenii lui', 'hotărăște singur totul'], corect: 'îi ascultă pe toți colegii', bine: 'Bravo! El vorbește în numele întregii clase.', rau: 'Reprezentantul vorbește în numele întregii clase, deci îi ascultă pe toți colegii.' } },

  // Alegerile în clasă
  { cap: 5, c: 'B', poza: 'arata', t: 'Reprezentantul se alege prin vot. Alegerile au cinci pași. Candidații se anunță. Își spun propunerile. Votăm secret. Numărăm voturile. Câștigă cel care are cele mai multe voturi.', s: { obiecte: PASII_VOT } },
  { c: 'B', poza: 'arata', t: 'Hai să simulăm alegerile în clasa Anei. Candidatul este colegul care vrea să fie ales. Trei colegi candidează. Ana propune un raft cu cărți în clasă. Luca, un turneu de șah. Sara, să plantăm flori în curte.', s: { obiecte: cu(CANDIDATI, ['c1', 'c2', 'c3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare elev primește un bilet, numit buletin de vot. Scrie pe el numele ales, fără să-l vadă ceilalți, și îl pune în urnă, o cutie închisă. Acesta este votul secret. Fiecare elev votează o singură dată.', s: { obiecte: cu(CANDIDATI, ['bilet', 'urna'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce este votul secret?', var: ['ca fiecare să voteze cum crede', 'ca să nu afle nimeni rezultatul', 'ca să câștige cel mai înalt'], corect: 'ca fiecare să voteze cum crede', bine: 'Corect! Nimeni nu te poate influența sau certa pentru votul tău.', rau: 'Rezultatul îl află toată lumea. Votul e secret ca fiecare să voteze cum crede, fără să fie influențat.' }, s: { obiecte: CANDIDATI } },
  { c: 'B', poza: 'arata', t: 'Doi colegi numără voturile cu voce tare, ca toți să vadă. Clasa are douăzeci și patru de elevi. Ana are unsprezece voturi, Luca nouă, iar Sara patru. Ana are cele mai multe voturi, adică majoritatea. Ea este reprezentanta clasei.', s: { obiecte: cu(REZULTAT, 'a', { lumina: true }) } },
  { c: 'B', q: { text: 'Luca are 9 voturi, iar Sara 4. Câte voturi are Luca mai mult decât Sara?', rostit: 'Luca are nouă voturi, iar Sara patru. Câte voturi are Luca mai mult decât Sara?', var: [5, 4, 13], corect: 5, bine: 'Corect! Nouă minus patru fac cinci.', rau: 'Scădem: nouă minus patru fac cinci voturi.' }, s: { obiecte: cu(REZULTAT, ['l', 's'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care este ordinea corectă la alegeri?', var: ['propuneri, vot, numărare', 'numărare, vot, propuneri', 'vot, propuneri, numărare'], corect: 'propuneri, vot, numărare', bine: 'Corect! Întâi auzim propunerile, apoi votăm, apoi numărăm.', rau: 'Ca să votezi bine, trebuie să auzi întâi propunerile. Apoi votezi, iar la sfârșit se numără.' }, s: { obiecte: PASII_VOT } },

  // Consiliul copiilor
  { cap: 6, c: 'B', poza: 'arata', t: 'Reprezentanții claselor pot duce propunerile mai departe, la consiliul elevilor din școală. Acolo, elevii aleși discută cu conducerea școlii despre lucrurile care îi privesc pe copii.', s: { obiecte: cu(NIVELURI, ['cl', 'sc'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În unele localități există și un consiliu al copiilor. Copiii aleși acolo le spun adulților de la primărie ce cred despre parcuri, terenuri de joacă sau școli. Așa, părerea copiilor ajunge la cei care iau hotărâri.', s: { obiecte: cu(NIVELURI, 'or', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Deci și un copil poate schimba ceva în orașul lui, dacă e ascultat!' },
  { c: 'B', q: { text: 'Ce face consiliul copiilor dintr-o localitate?', var: ['le spune adulților de la primărie părerea copiilor', 'face legile țării', 'pune note elevilor'], corect: 'le spune adulților de la primărie părerea copiilor', bine: 'Corect! Prin el, părerea copiilor ajunge la cei care iau hotărâri.', rau: 'Consiliul copiilor nu face legi și nu pune note. El duce părerea copiilor la adulții de la primărie.' }, s: { obiecte: NIVELURI } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: să crezi că orice limită îți încalcă drepturile. Când părinții îți limitează timpul la ecran sau te trimit la culcare, nu-ți încalcă niciun drept. Au grijă de sănătatea și de educația ta.', s: { obiecte: [ob('ec', '📵', 'o limită pentru binele meu', 312, 150, 110)] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: secretul care te apasă. Dacă cineva, chiar și un adult, îți cere să ții secret ceva care te sperie sau te face să te simți rău, acela nu e un secret bun. Îl poți spune unui adult de încredere.', s: { obiecte: [et('s1', 'Surpriza: te bucură. O păstrezi.', 312, 120, '#bbf7d0', 24), et('s2', 'Secretul care te apasă: îl spui.', 312, 220, '#fecaca', 24)] } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: să votezi doar cu prietenul tău, fără să asculți propunerile. A patra: promisiunile imposibile, ca: Nu mai avem teme niciodată! O propunere bună e una care chiar se poate face.', s: { obiecte: [et('p1', 'Nu mai avem teme niciodată! ❌', 312, 110, '#fee2e2', 24), et('p2', 'Un raft cu cărți în clasă. ✅', 312, 220, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Părinții îți spun să te culci devreme, ca să fii odihnit. Îți încalcă un drept?', var: ['nu, îmi respectă dreptul la odihnă', 'da, dreptul la joacă'], corect: 'nu, îmi respectă dreptul la odihnă', bine: 'Corect! Ora de culcare te ajută să crești sănătos.', rau: 'O oră de culcare nu încalcă nimic. Dimpotrivă, îți respectă dreptul la odihnă și la sănătate.' } },
  { c: 'B', q: { text: 'Care propunere a unui candidat se poate face cu adevărat?', var: ['un turneu de șah în pauze', 'vacanță tot anul', 'note de zece pentru toți'], corect: 'un turneu de șah în pauze', bine: 'Corect! Clasa îl poate organiza, cu ajutorul doamnei învățătoare.', rau: 'Vacanța tot anul și notele pentru toți nu țin de reprezentantul clasei. Turneul de șah se poate face.' } },
  { c: 'C', poza: 'gandeste', t: 'Și Luca și Sara, care au pierdut? Ideile lor se pierd?' },
  { c: 'B', poza: 'arata', t: 'Nu! A cincea capcană: să crezi că cine pierde nu mai contează. Respectăm rezultatul votului, fără supărare. Iar Ana poate duce mai departe și ideile lui Luca și ale Sarei.', s: { obiecte: rand([['r', '📚', 'raftul'], ['s', '♟️', 'turneul'], ['f', '🌷', 'florile']], 160, { m: 85 }) } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Încă un exercițiu: sortăm situațiile de pe tablă. În care sunt respectate drepturile și în care sunt încălcate?', s: { obiecte: SORTARE } },
  { c: 'C', poza: 'gandeste', t: 'Prima și a treia: respectate. A doua și a patra: încălcate. Porecla urâtă și jocul interzis pentru că e nou.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Acum, alegerile în clasa ta. Cu doamna învățătoare, stabiliți candidații. Fiecare spune o propunere care se poate face. Votați secret, apoi doi colegi numără voturile cu voce tare.', s: { obiecte: cu(SORTARE, ['s1', 's3'], { bg: '#bbf7d0' }).map((o) => (['s2', 's4'].includes(o.k) ? { ...o, bg: '#fecaca' } : o)) } },
  { c: 'B', q: { text: 'De ce numără voturile doi colegi, cu voce tare?', var: ['ca numărătoarea să fie corectă pentru toți', 'ca să termine mai repede', 'ca să aleagă ei câștigătorul'], corect: 'ca numărătoarea să fie corectă pentru toți', bine: 'Corect! Toată clasa vede și aude. Așa toți au încredere în rezultat.', rau: 'Ei nu aleg câștigătorul. Numără cu voce tare ca toată clasa să aibă încredere în rezultat.' }, s: { obiecte: PASII_VOT } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș candida! Aș propune o cutie în care colegii să lase idei pentru clasă.' },
  { c: 'B', poza: 'bucuros', t: 'Ce idee bună: o cutie a propunerilor! Așa reprezentantul îi poate asculta pe toți, chiar și pe cei mai timizi. Și se respectă dreptul la opinie al fiecărui copil.', s: { obiecte: [ob('cut', '📮', 'cutia propunerilor', 312, 160, 120)] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Respectat: copilul primește ce i se cuvine. Încălcat: i se ia sau nu i se dă.', 'Încălcări: munca grea, violența, neglijarea, discriminarea.', 'Și copiii pot încălca drepturile altor copii.', 'Încălcat? Spun unui adult de încredere. Nu e vina mea.', 'Telefonul Copilului, gratuit: unu-unu-șase, unu-unu-unu.', 'La pericol, un adult sună la 112.', 'Alegeri: candidați, propuneri, vot secret, numărare, majoritate.', 'Reprezentantul îi ascultă pe toți și duce propunerile mai departe.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Discriminare: a trata pe cineva mai rău pentru că e altfel.', 'Neglijare: a lăsa un copil neîngrijit.', 'Reprezentant: cel ales să vorbească în numele altora.', 'Candidat: cel care vrea să fie ales.', 'Vot secret: nimeni nu vede ce votezi.', 'Majoritate: cele mai multe voturi.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Un drept este respectat când copilul primește ce i se cuvine și încălcat când i se ia sau nu i se dă.',
    'Felurile de încălcare: munca grea, violența (lovirea, jignirea), neglijarea, discriminarea. Și copiii pot încălca drepturile altor copii.',
    'Când un drept e încălcat, spun unui adult de încredere. Dacă nu sunt ascultat, spun altuia. Nu e vina copilului.',
    'Telefonul Copilului: 116 111 (gratuit). La pericol, un adult sună la 112.',
    'Reprezentantul este ales să vorbească în numele colegilor; îi ascultă pe toți și duce propunerile mai departe.',
    'Alegerile: candidații se anunță, își spun propunerile, votăm secret, numărăm voturile, câștigă cine are cele mai multe.',
    'Consiliul elevilor (în școală) și consiliul copiilor (în unele localități) duc părerea copiilor la cei care iau hotărâri.',
    'Respectăm rezultatul votului. O propunere bună e una care se poate face.',
  ],
  cuvinte: [
    { cuvant: 'discriminare', sens: 'a trata pe cineva mai rău pentru că e altfel' },
    { cuvant: 'neglijare', sens: 'a lăsa un copil fără hrană, îngrijire sau atenție' },
    { cuvant: 'reprezentant', sens: 'persoana aleasă să vorbească în numele altora' },
    { cuvant: 'candidat', sens: 'persoana care vrea să fie aleasă' },
    { cuvant: 'urnă', sens: 'cutia închisă în care se pun voturile' },
    { cuvant: 'majoritate', sens: 'cele mai multe voturi' },
  ],
  intrebari: [
    { q: 'Ce faci dacă un drept al tău este încălcat?', r: 'Spun unui adult de încredere (părinți, învățătoare, consilierul școlii); dacă nu mă ascultă, spun altuia.' },
    { q: 'De ce votul pentru reprezentantul clasei este secret?', r: 'Ca fiecare să voteze cum crede, fără să fie influențat.' },
    { q: 'Ce face un reprezentant bun al clasei?', r: 'Îi ascultă pe toți colegii și duce propunerile lor mai departe.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Când un drept e încălcat, spunem unui adult de încredere. Părerea o spunem și prin reprezentanți aleși.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Un copil bolnav e dus la medic. Dreptul la sănătate este:', null, 'respectat', ['încălcat']),
    e('Cui spui dacă un drept îți este încălcat?', null, 'unui adult de încredere', ['nimănui', 'unui necunoscut de pe internet']),
    e('Cine câștigă alegerile?', null, 'cel cu cele mai multe voturi', ['cel care strigă mai tare', 'cel mai mare de vârstă']),
    e('În ce se pun buletinele de vot?', null, 'în urnă', ['în ghiozdan', 'pe tablă'], 'Urna este o cutie închisă.'),
    // mediu
    e('Un coleg e jignit mereu de alți copii. Ce drept îi este încălcat?', null, 'dreptul la protecție', ['dreptul la nume', 'dreptul la cetățenie'], 'Și copiii pot încălca drepturile altor copii.'),
    e('Un copil e tratat mai rău pentru că vorbește altă limbă. Cum se numește asta?', null, 'discriminare', ['responsabilitate', 'majoritate'], 'Discriminare înseamnă să tratezi pe cineva mai rău pentru că e altfel.'),
    e('Primul adult nu te-a ascultat. Ce faci?', null, 'spun altui adult', ['renunț', 'tac pentru totdeauna'], 'Spui până găsești pe cineva care te ajută.'),
    e('Votul secret înseamnă că:', null, 'nimeni nu vede ce votezi', ['nu se află rezultatul', 'votează doar unul'], 'Așa fiecare votează după cum crede.'),
    e('Unde poate suna gratuit un copil care are nevoie de ajutor?', null, 'la Telefonul Copilului', ['la un necunoscut dintr-un joc', 'nicăieri'], 'Telefonul Copilului ajută gratuit. La un pericol mare, un adult sună la 112.'),
    e('Ce duce mai departe consiliul copiilor dintr-o localitate?', null, 'părerea copiilor', ['notele elevilor', 'legile țării'], 'Copiii aleși le spun adulților de la primărie ce cred.'),
    // de gândire
    e('Telefonul stă închis la ore. Îți încalcă un drept?', null, 'nu, e o regulă pentru educația mea', ['da, dreptul la joacă'], 'O limită pusă pentru binele tău nu e o încălcare.'),
    e('Un candidat promite: Nu mai avem teme niciodată! Ce e greșit?', null, 'nu poate face asta', ['nimic, e o propunere bună'], 'O propunere bună e una care chiar se poate face.'),
    e('Vezi că un coleg e lovit în pauză. Ce faci?', null, 'îl sprijin și chem un adult', ['mă uit și râd', 'plec, nu e treaba mea'], 'Martorul îl sprijină pe coleg și cere ajutor.'),
    e('Prietenul tău a pierdut alegerile. Ce faceți?', null, 'respectăm rezultatul', ['cerem să se voteze până câștigă', 'nu mai vorbim cu reprezentantul'], 'Rezultatul votului se respectă, iar ideile bune pot fi duse mai departe.'),
  ];
}
