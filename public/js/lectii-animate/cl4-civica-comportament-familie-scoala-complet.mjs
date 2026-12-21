// Educație civică, clasa a IV-a (varianta Completă): Cum ne comportăm în familie și la școală – viața morală de zi cu zi;
// comportamentul (fapte și vorbe); familia ca echipă (drepturi și îndatoriri ale fiecărui membru); comportamentul față de
// părinți, bunici și frați; treburile casei; cerem voie și anunțăm unde mergem; vorbim despre ce simțim („sunt supărat
// pentru că...”); certurile cu frații; la școală: punctualitate, salut, la oră, în pauză, la cantină și la bibliotecă,
// față de toți adulții din școală, față de colegi, bunurile școlii, regulamentul; exersăm: sortăm comportamente;
// capcane: „acasă pot fi oricum”, „ajut doar când mi se cere”, cele două fețe (mă port frumos doar când mă vede doamna),
// „treburile casei sunt ale părinților”; aplicăm: dimineața fără grabă, sfatul familiei. Întâmplare originală: „O zi
// cu Sebi”. Varianta De bază: cl4-civica-comportament-familie-scoala. Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-comportament-familie-scoala-complet', baza: 'cl4-civica-comportament-familie-scoala', titlu: 'Cum ne comportăm în familie și la școală', icon: '🏠', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-comportament-familie-scoala'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const DIMINEATA = [ob('sebi', '🧒', 'Sebi', 130, 150, 100), ob('sora', '👧', 'Ilinca, sora mică', 290, 150, 70), ob('ceas', '⏰', 'toți se grăbesc', 440, 110, 60), ob('mic', '🥣', 'micul dejun', 440, 250, 60)];
const ECHIPA = [
  ob('fam', '👨‍👩‍👧‍👦', 'familia: o echipă', 312, 110, 120),
  et('dr', 'Drepturi: grijă, iubire, ajutor', 312, 240, '#bbf7d0', 22),
  et('in', 'Îndatoriri: fiecare face partea lui', 312, 300, '#fde68a', 22),
];
const FAMILIE = coloanaCuv([['f1', '👵 părinți, bunici: vorbesc politicos'], ['f2', '👧 frați: împart, îl apăr pe cel mic'], ['f3', '🧺 treburi: fiecare face partea lui'], ['f4', '🚪 cer voie, spun unde merg'], ['f5', '💬 spun ce simt, fără țipete']], 50, { m: 21, bg: '#dcfce7' }, 62);
const SIMT = [et('s1', 'Sunt supărat pentru că...', 312, 110, '#bfdbfe', 26), et('s2', 'Aș vrea să...', 312, 190, '#bfdbfe', 26), { k: 's3', w: 'Spun ce simt, nu jignesc.', m: 20, x: 312, y: 290, c: '#ffffff' }];
const LOCURI = [
  ...[['l1', '📖 la oră', 104], ['l2', '⚽ în pauză', 312], ['l3', '🍽️ la cantină', 520]].map(([k, w, x]) => et(k, w, x, 50, '#bbf7d0', 20)),
  ...coloanaCuv([['a1', 'ascult'], ['a2', 'ridic mâna'], ['a3', 'lucrez']], 120, { m: 19, bg: '#dcfce7' }, 58, 104),
  ...coloanaCuv([['b1', 'joc în siguranță'], ['b2', 'nu alerg pe scări'], ['b3', 'chem pe toți']], 120, { m: 19, bg: '#dcfce7' }, 58, 312),
  ...coloanaCuv([['c1', 'aștept la rând'], ['c2', 'vorbesc încet'], ['c3', 'las curat']], 120, { m: 19, bg: '#dcfce7' }, 58, 520),
];
const ADULTI = rand([['inv', '👩‍🏫', 'învățătoarea'], ['paz', '💂', 'paznicul'], ['buc', '🧑‍🍳', 'bucătăreasa'], ['ingr', '🧹', 'îngrijitoarea'], ['bib', '📚', 'bibliotecara']], 160, { m: 64 });
const SORTARE = coloanaCuv([
  ['s1', 'Îi spun bunicii: Ce frumos povestești!'],
  ['s2', 'Trântesc ușa când sunt supărat.'],
  ['s3', 'Îi țin locul la rând colegului plecat la toaletă.'],
  ['s4', 'Strâng farfuriile de pe masă după cină.'],
], 70, { m: 20 }, 75);
const PLAN = coloanaCuv([['p1', '🎒 Ghiozdanul, de cu seară.'], ['p2', '👕 Hainele, pregătite pe scaun.'], ['p3', '⏰ Alarma, cu zece minute mai devreme.'], ['p4', '🤝 Ajut pe cine rămâne în urmă.']], 70, { m: 21, bg: '#fffbea' }, 66);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre comportament, adică despre felul în care ne purtăm: ce facem și ce spunem. Ne uităm la cele două locuri în care petreci cel mai mult timp: familia și școala.', s: { obiecte: rand([['casa', '🏠', 'familia'], ['scoala', '🏫', 'școala']], 160, { m: 130 }) } },
  { c: 'B', poza: 'arata', t: 'Hai să petrecem o zi cu Sebi. Dimineața, acasă, toți se grăbesc. Mama caută cheile, tata pregătește micul dejun, iar Ilinca, sora lui mică, nu-și găsește un pantof.', s: { obiecte: DIMINEATA } },
  { c: 'B', poza: 'arata', t: 'Sebi n-a apucat să-și facă ghiozdanul de cu seară. Acum caută caietul de română. Când Ilinca îl roagă s-o ajute, el strigă: Ești mereu ultima! Lasă-mă în pace! Ilinca începe să plângă.', s: { obiecte: cu(DIMINEATA, 'sora', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Sebi era grăbit și nervos. Nu e chiar vina lui. Sau este?' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Revenim la întrebarea ta. Întâi, familia. Familia este ca o echipă. Fiecare membru are drepturi: să primească grijă, iubire și ajutor. Și are îndatoriri: să-și facă partea lui.', s: { obiecte: ECHIPA } },
  { c: 'B', poza: 'arata', t: 'În familie, vorbim politicos cu părinții și bunicii și le ascultăm sfaturile. Cu frații împărțim și îl apărăm pe cel mic. La treburile casei, fiecare face partea lui. Cerem voie și spunem unde mergem. Și spunem ce simțim, fără țipete.', s: { obiecte: FAMILIE } },
  { c: 'B', poza: 'arata', t: 'Acum, răspunsul. E firesc să fii grăbit și nervos. Dar felul în care ne purtăm îl alegem noi. Sebi putea să spună: Sunt supărat pentru că nu-mi găsesc caietul. Te ajut imediat ce îl găsesc.', s: { obiecte: SIMT } },
  { c: 'B', q: { text: 'Ești supărat pe fratele tău. Ce e potrivit să spui?', var: ['Sunt supărat pentru că mi-ai luat cartea.', 'Ești cel mai rău frate!', 'Nu mai vorbesc cu tine niciodată!'], corect: 'Sunt supărat pentru că mi-ai luat cartea.', bine: 'Corect! Spui ce simți și de ce, fără să jignești. Așa fratele înțelege și puteți vorbi.', rau: 'Jignirile și amenințările fac cearta mai mare. Spui ce simți și de ce: Sunt supărat pentru că...' } },
  { c: 'B', poza: 'arata', t: 'De ce cerem voie și spunem unde mergem? Nu pentru că părinții vor să ne controleze, ci pentru că le pasă de noi. Dacă știu unde suntem, sunt liniștiți și ne pot ajuta la nevoie.', s: { obiecte: cu(FAMILIE, 'f4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ești la un prieten și vrei să rămâi mai mult decât ați stabilit. Ce faci?', var: ['îi sun pe părinți și cer voie', 'rămân fără să spun', 'spun după ce ajung acasă'], corect: 'îi sun pe părinți și cer voie', bine: 'Corect! Părinții știu unde ești și nu se îngrijorează.', rau: 'Dacă rămâi fără să spui, părinții se îngrijorează. Îi suni și ceri voie.' } },
  { c: 'B', poza: 'arata', t: 'Acum, școala. Sebi ajunge la timp și salută. La oră ascultă, ridică mâna și lucrează. În pauză se joacă în siguranță și nu aleargă pe scări. La cantină așteaptă la rând, vorbește încet și lasă curat.', s: { obiecte: LOCURI } },
  { c: 'B', poza: 'arata', t: 'La școală respectăm toți adulții: învățătoarea, dar și paznicul, bucătăreasa, îngrijitoarea, bibliotecara. Fiecare are grijă de noi în felul lui și merită un salut și un mulțumesc.', s: { obiecte: ADULTI } },
  { c: 'B', poza: 'arata', t: 'Avem grijă de bunurile școlii: bănci, manuale, mingi, calculatoare. Și respectăm regulamentul școlii, adică regulile scrise pe care trebuie să le respecte toți elevii.', s: { obiecte: rand([['b', '🪑', 'băncile'], ['m', '📚', 'manualele'], ['mi', '🏀', 'mingile'], ['reg', '📜', 'regulamentul']], 160, { m: 75 }) } },
  { c: 'B', q: { text: 'În pauză, colegii aleargă pe scări. Ce faci?', var: ['cobor pe scări încet', 'alerg și eu, e mai repede', 'îi împing ca să trec'], corect: 'cobor pe scări încet', bine: 'Corect! Pe scări se poate cădea ușor. Te joci în siguranță în curte sau în clasă.', rau: 'Alergatul și împinsul pe scări sunt periculoase. Cobori încet.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt patru comportamente. Care sunt potrivite și care nu?', s: { obiecte: SORTARE } },
  { c: 'C', poza: 'gandeste', t: 'Prima, a treia și a patra sunt potrivite. A doua nu: ușa trântită sperie pe toată lumea.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Când ești supărat, poți să te retragi în camera ta, dar fără să trântești ușa. Spui: Am nevoie de puțin timp singur. Apoi vorbiți.', s: { obiecte: cu(SORTARE, ['s1', 's3', 's4'], { bg: '#bbf7d0' }).map((o) => (o.k === 's2' ? { ...o, bg: '#fecaca' } : o)) } },
  { c: 'B', q: { text: 'Bunicul îți povestește pentru a treia oară aceeași întâmplare. Ce faci?', var: ['îl ascult cu drag', 'îi spun că m-am plictisit', 'mă uit pe tabletă'], corect: 'îl ascult cu drag', bine: 'Bravo! Bunicului îi face plăcere să povestească, iar ție îți arată respect și răbdare.', rau: 'Plictiseala spusă pe față sau tableta îl rănesc. Îl asculți cu drag, poate chiar îi pui o întrebare.' } },
  { c: 'B', q: { text: 'Un coleg a uitat acasă pensulele la ora de desen. Ce faci?', var: ['îi împrumut din ale mele', 'râd de el', 'spun că nu e treaba mea'], corect: 'îi împrumut din ale mele', bine: 'Corect! Un coleg bun ajută. Mâine poate vei uita tu ceva.', rau: 'Râsul și nepăsarea nu-l ajută. Îi împrumuți pensulele tale.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: Acasă pot fi oricum, nu mă notează nimeni. Tocmai cei din familie, pe care îi iubim cel mai mult, merită cel mai frumos comportament.', s: { obiecte: [et('n1', 'Acasă pot fi oricum!', 312, 110, '#fee2e2', 28), et('n2', 'Familia merită ce am mai bun.', 312, 220, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Ajut doar când mi se cere. Un membru bun al echipei vede singur ce e de făcut. Pui masa, duci gunoiul, strângi jucăriile, fără să aștepți să ți se spună de trei ori.', s: { obiecte: rand([['m', '🍽️', 'pun masa'], ['g', '🗑️', 'duc gunoiul'], ['j', '🧸', 'strâng jucăriile']], 160, { m: 85 }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: cele două fețe. Unii copii sunt foarte cuminți când îi vede doamna învățătoare, iar când iese din clasă, se poartă cu totul altfel. Comportamentul bun nu e un spectacol pentru alții.', s: { obiecte: [ob('f1', '😇', 'când mă vede doamna', 200, 150, 90), ob('f2', '😈', 'când nu mă vede', 430, 150, 90), et('x', 'O singură față: aceeași mereu.', 312, 290, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Doamna iese din clasă cinci minute. Ce faci?', var: ['continui să lucrez', 'mă urc pe bancă', 'arunc cu gume'], corect: 'continui să lucrez', bine: 'Corect! Te porți la fel și când doamna nu e în clasă.', rau: 'Comportamentul bun nu e doar pentru ochii doamnei. Continui să lucrezi.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: Treburile casei sunt ale părinților. Casa e a tuturor celor care locuiesc în ea. Când toți ajută, treaba se termină repede și rămâne timp pentru joacă împreună.', s: { obiecte: [ob('casa', '🏠', 'casa e a tuturor', 312, 160, 120)] } },
  { c: 'B', q: { text: 'A cui e treaba să facă ordine în camera ta?', var: ['a mea', 'doar a mamei', 'a nimănui'], corect: 'a mea', bine: 'Corect! Camera ta e responsabilitatea ta. Părinții te pot ajuta, dar tu faci partea ta.', rau: 'Camera ta e treaba ta. Așa îți faci partea în echipa familiei.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ce a hotărât Sebi după acea dimineață? Și-a făcut un plan pentru dimineți fără grabă. Uite-l pe tablă.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Iar familia lui a hotărât să țină, duminică seara, sfatul familiei. Fiecare spune ce i-a plăcut în săptămâna care a trecut și ce ar vrea să schimbe. Toți vorbesc pe rând, iar ceilalți ascultă.', s: { obiecte: [ob('fam', '👨‍👩‍👧‍👦', 'sfatul familiei', 312, 140, 130), et('r', 'Vorbim pe rând. Ascultăm.', 312, 290, '#bbf7d0', 24)] } },
  { c: 'C', poza: 'bucuros', t: 'La sfatul familiei, eu aș spune că vreau mai mult timp de joacă cu tata.' },
  { c: 'B', q: { text: 'La sfatul familiei, sora ta vorbește. Ce faci?', var: ['o ascult până termină', 'o întrerup', 'râd de ce spune'], corect: 'o ascult până termină', bine: 'Bravo! La sfatul familiei, fiecare are rândul lui să vorbească.', rau: 'Dacă întrerupi sau râzi, sora ta nu mai vrea să vorbească. O asculți până termină.' } },
  { c: 'B', poza: 'bucuros', t: 'Și Ilinca? Seara, Sebi i-a spus: Îmi pare rău că am țipat la tine azi-dimineață. Mâine te ajut eu cu pantofii. Ilinca l-a îmbrățișat. O zi începută prost se poate termina frumos.', s: { obiecte: [ob('s', '🧒', 'Sebi', 220, 160, 100), ob('i', '👧', 'Ilinca', 400, 160, 100), ob('h', '🫂', '', 312, 290, 60)] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum ne comportăm în familie și la școală.', s: { obiecte: [], card: { titlu: '⭐ Comportamentul în familie și la școală', randuri: ['Familia e o echipă: fiecare face partea lui.', 'Spun ce simt fără să jignesc: Sunt supărat pentru că...', 'Cer voie și spun unde merg.', 'La școală: la timp, atent, politicos cu toți adulții și colegii.', 'O singură față: mă port la fel și când nu mă vede nimeni.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne purtăm frumos acasă și la școală, pentru că ne pasă de cei din jur.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Comportamentul înseamnă:', null, 'felul în care ne purtăm', ['ce haine purtăm', 'câți prieteni avem']),
    b('La oră vrei să vorbești. Ce faci?', null, 'ridic mâna', ['strig', 'vorbesc peste ceilalți']),
    b('Pe cine salutăm la școală?', null, 'pe toți adulții din școală', ['doar pe învățătoare', 'pe nimeni']),
    // mediu
    e('Familia seamănă cu:', null, 'o echipă', ['o întrecere', 'un magazin'], 'În echipa familiei, fiecare își face partea lui.'),
    e('Ești supărat. Cum spui fără să jignești?', null, 'Sunt supărat pentru că...', ['Ești cel mai rău!', 'Pleacă de aici!'], 'Spui ce simți și de ce.'),
    e('Regulile scrise ale școlii formează:', null, 'regulamentul școlii', ['un proverb', 'o poveste'], 'Regulamentul școlii îl respectă toți elevii.'),
    // de gândire
    e('Un copil e cuminte doar când îl vede doamna. Ce greșește?', null, 'are două fețe', ['nimic', 'învață prea mult'], 'Comportamentul bun e același și când nu ne vede nimeni.'),
    e('Ai țipat la sora ta dimineața. Ce faci seara?', null, 'îmi cer iertare', ['aștept să uite', 'țip din nou'], 'O zi începută prost se poate termina frumos.'),
  ];
}
