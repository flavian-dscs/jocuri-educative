// Educație civică, clasa a IV-a: Cum ne comportăm în familie și la școală – comportamentul (ce facem și ce spunem);
// în familie: respect față de părinți, bunici și frați, ajutorul la treburile casei, cerem voie și anunțăm unde mergem,
// vorbim despre ce simțim, rezolvăm certurile prin vorbă; la școală: punctualitate, salut, ascultăm și ridicăm mâna,
// grija pentru bunurile școlii, colegialitate, respect pentru toți adulții din școală. Întâmplare originală: „O zi
// cu Sebi”. Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-comportament-familie-scoala', titlu: 'Cum ne comportăm în familie și la școală', icon: '🏠', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-comportament-familie-scoala'] };
export const CAPITOLE = ['Pornim', 'În familie', 'La școală', 'Exersăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const DIMINEATA = [ob('sebi', '🧒', 'Sebi', 130, 150, 100), ob('sora', '👧', 'sora mică', 290, 150, 70), ob('ceas', '⏰', 'toți se grăbesc', 440, 110, 60), ob('mic', '🥣', 'micul dejun', 440, 250, 60)];
const FAMILIE = coloanaCuv([['f1', '🙂 vorbesc frumos cu toți'], ['f2', '🧺 ajut la treburile casei'], ['f3', '🚪 cer voie, spun unde merg'], ['f4', '💬 spun ce simt'], ['f5', '🤝 rezolv certurile prin vorbă']], 50, { m: 22, bg: '#dcfce7' }, 62);
const SCOALA = coloanaCuv([['s1', '⏰ ajung la timp și salut'], ['s2', '✋ ascult și ridic mâna'], ['s3', '🪑 am grijă de bunurile școlii'], ['s4', '🤝 îi ajut pe colegi'], ['s5', '👋 respect toți adulții din școală']], 50, { m: 22, bg: '#dcfce7' }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre comportament, adică despre felul în care ne purtăm: ce facem și ce spunem. Ne uităm la două locuri importante: familia și școala.', s: { obiecte: rand([['casa', '🏠', 'familia'], ['scoala', '🏫', 'școala']], 160, { m: 130 }) } },
  { c: 'B', poza: 'arata', t: 'Hai să petrecem o zi cu Sebi. Dimineața, acasă, toți se grăbesc. Mama caută cheile, tata pregătește micul dejun, iar sora lui mică nu-și găsește un pantof.', s: { obiecte: DIMINEATA } },
  { c: 'B', poza: 'arata', t: 'Sebi și-a pregătit ghiozdanul de cu seară. Așa că are timp să-și ajute sora să-și găsească pantoful. Apoi pune cănile în chiuvetă și spune: Mulțumesc pentru micul dejun!', s: { obiecte: cu(DIMINEATA, 'sebi', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'La noi dimineața e mereu agitație. Nici nu mă gândeam că pot să ajut și eu.' },

  // În familie
  { cap: 1, c: 'B', poza: 'arata', t: 'În familie, fiecare are grijă de ceilalți. Vorbim frumos cu toți. Ajutăm la treburile casei. Cerem voie și spunem unde mergem. Spunem ce simțim. Iar certurile le rezolvăm prin vorbă, nu prin țipete.', s: { obiecte: FAMILIE } },
  { c: 'B', poza: 'arata', t: 'De ce spunem unde mergem? Nu pentru că părinții vor să ne controleze, ci pentru că le pasă de noi. Dacă știu unde suntem, sunt liniștiți și ne pot ajuta la nevoie.', s: { obiecte: cu(FAMILIE, 'f3', { lumina: true }) } },
  { c: 'B', q: { text: 'Vrei să mergi la un prieten din alt bloc. Ce faci?', var: ['îi spun mamei și cer voie', 'plec fără să spun', 'las un bilet după ce plec'], corect: 'îi spun mamei și cer voie', bine: 'Corect! Părinții trebuie să știe unde ești. Așa sunt liniștiți și te pot ajuta la nevoie.', rau: 'Dacă pleci fără să spui, părinții se îngrijorează. Ceri voie înainte și spui unde mergi.' } },
  { c: 'B', poza: 'arata', t: 'Și cu frații ne mai certăm, e firesc. Dar alegem vorba, nu țipetele. Fiecare spune ce vrea, apoi căutăm o soluție: pe rând, împreună sau cu ajutorul unui părinte.', s: { obiecte: [ob('f1', '👦', '', 200, 150, 90), ob('t', '🎮', 'același joc', 312, 150, 70), ob('f2', '👧', '', 424, 150, 90), et('sol', 'pe rând · împreună · cerem ajutor', 312, 290, '#bbf7d0', 21)] } },
  { c: 'B', q: { text: 'Tu și fratele tău vreți același joc în același timp. Ce e potrivit?', var: ['ne înțelegem să jucăm pe rând', 'îl smulg din mâna lui', 'țip până cedează'], corect: 'ne înțelegem să jucăm pe rând', bine: 'Bravo! Prin vorbă găsiți o soluție bună pentru amândoi.', rau: 'Smulsul și țipatul fac cearta mai mare. Vă înțelegeți să jucați pe rând.' } },

  // La școală
  { cap: 2, c: 'B', poza: 'arata', t: 'Sebi ajunge la școală la timp. Pe hol, îl salută pe paznic și pe îngrijitoare. La oră, ascultă și ridică mâna când vrea să vorbească.', s: { obiecte: SCOALA } },
  { c: 'B', poza: 'arata', t: 'La școală respectăm toți adulții: doamna învățătoare, dar și paznicul, bucătăreasa, îngrijitoarea, doamna de la bibliotecă. Fiecare are grijă de noi în felul lui.', s: { obiecte: cu(SCOALA, 's5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Avem grijă și de bunurile școlii: băncile, manualele, mingile, calculatoarele. Le-au folosit alți copii înaintea noastră și le vor folosi alții după noi.', s: { obiecte: rand([['b', '🪑', 'băncile'], ['m', '📚', 'manualele'], ['mi', '🏀', 'mingile'], ['c', '💻', 'calculatoarele']], 160, { m: 75 }) } },
  { c: 'B', q: { text: 'Vrei să răspunzi la o întrebare, dar vorbește un coleg. Ce faci?', var: ['ridic mâna și aștept', 'strig răspunsul peste el', 'îl întrerup'], corect: 'ridic mâna și aștept', bine: 'Corect! Așa fiecare e ascultat pe rând.', rau: 'Dacă strigi sau întrerupi, nu se mai înțelege nimeni. Ridici mâna și aștepți.' } },
  { c: 'C', poza: 'gandeste', t: 'Acasă mă port bine, că mă vede mama. La școală mă port bine, că mă vede doamna. Dar dacă nu mă vede nimeni?' },
  { c: 'B', poza: 'arata', t: 'Un comportament bun nu e pentru ochii altora. Sebi strânge hârtia de pe jos și când holul e gol. Ne purtăm frumos pentru că așa e bine și pentru că ne pasă de cei din jur.' },

  // Exersăm
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încerci tu. Îți spun două situații, una de acasă și una de la școală. Alege ce ai face.', s: { obiecte: rand([['casa', '🏠', 'acasă'], ['scoala', '🏫', 'la școală']], 160, { m: 110 }) } },
  { c: 'B', q: { text: 'Mama vine obosită de la serviciu. Ce poți face?', var: ['pun masa fără să mi se ceară', 'îi cer imediat ceva', 'dau muzica mai tare'], corect: 'pun masa fără să mi se ceară', bine: 'Bravo! Când ajuți fără să ți se ceară, arăți că îți pasă.', rau: 'Mama e obosită și are nevoie de ajutor, nu de cereri sau zgomot. Poți pune masa fără să ți se ceară.' } },
  { c: 'B', q: { text: 'Un coleg nou nu știe unde e sala de sport. Ce faci?', var: ['îl conduc până acolo', 'râd că s-a rătăcit', 'îl las să se descurce'], corect: 'îl conduc până acolo', bine: 'Corect! Un coleg bun îl ajută pe cel nou să se simtă binevenit.', rau: 'Să râzi sau să-l lași singur nu-l ajută. Îl conduci până la sala de sport.' } },
  { c: 'B', poza: 'bucuros', t: 'Seara, Sebi le povestește părinților ce a învățat. Ei îl ascultă, apoi el îi ascultă pe ei. Și așa se încheie o zi în care s-a purtat frumos și acasă, și la școală.', s: { obiecte: [ob('fam', '👨‍👩‍👧‍👦', 'povestim la cină', 312, 160, 140)] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne comportăm în familie și la școală.', s: { obiecte: [], card: { titlu: '⭐ Comportamentul în familie și la școală', randuri: ['Acasă: vorbesc frumos, ajut, cer voie, spun unde merg.', 'Certurile le rezolv prin vorbă, nu prin țipete.', 'La școală: ajung la timp, salut, ascult, ridic mâna.', 'Respect toți adulții din școală și am grijă de bunurile ei.', 'Mă port frumos și când nu mă vede nimeni.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne purtăm frumos acasă și la școală, pentru că ne pasă de cei din jur.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Comportamentul înseamnă:', null, 'felul în care ne purtăm', ['ce haine purtăm', 'câți prieteni avem'], 'Comportamentul este ce facem și ce spunem.'),
    e('De ce le spunem părinților unde mergem?', null, 'ca să fie liniștiți', ['ca să ne certe', 'nu e nevoie'], 'Părinții care știu unde suntem ne pot ajuta la nevoie.'),
    e('Cum rezolvăm o ceartă cu fratele?', null, 'prin vorbă', ['prin țipete', 'prin îmbrânceli'], 'Fiecare spune ce vrea, apoi căutăm o soluție.'),
    e('La oră vrei să vorbești. Ce faci?', null, 'ridic mâna', ['strig', 'vorbesc peste ceilalți'], 'Ridici mâna și aștepți să-ți vină rândul.'),
    e('Pe cine salutăm la școală?', null, 'pe toți adulții din școală', ['doar pe învățătoare', 'pe nimeni'], 'Paznicul, bucătăreasa și îngrijitoarea au și ei grijă de noi.'),
    e('Când ne purtăm frumos?', null, 'și când nu ne vede nimeni', ['doar când ne vede doamna', 'doar acasă'], 'Comportamentul bun nu e pentru ochii altora.'),
  ];
}
