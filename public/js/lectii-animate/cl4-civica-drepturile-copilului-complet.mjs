// Educație civică, clasa a IV-a (varianta Completă): Drepturile universale ale copilului și responsabilitățile mele –
// nevoile copiilor din toată lumea; ce este un drept; Convenția ONU cu privire la drepturile copilului (adoptată la
// 20 noiembrie 1989; România a ratificat-o în 1990); copilul (orice persoană sub 18 ani); universal: fără nicio
// deosebire; drepturile pe rând (nume și cetățenie, familie, educație, sănătate, joacă și odihnă, protecție, opinie);
// cine are grija lor (familia, școala, statul); 20 noiembrie, Ziua Internațională a Drepturilor Copilului; exersăm:
// potrivim situații cu drepturi, perechile drept–responsabilitate; capcane: dreptul nu e o dorință, drepturile nu se
// câștigă și nu se pierd prin note, dreptul la opinie nu înseamnă că hotărăsc singur, dreptul meu nu calcă dreptul
// altuia; aplicăm: afișul drepturilor și responsabilităților. Varianta De bază: cl4-civica-drepturile-copilului.
// Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-drepturile-copilului-complet', baza: 'cl4-civica-drepturile-copilului', titlu: 'Drepturile universale ale copilului și responsabilitățile mele', icon: '🧒', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-drepturile-copilului'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const LUME = [ob('glob', '🌍', '', 312, 130, 130), ...rand([['c1', '👧', 'la munte'], ['c2', '🧒', 'la mare'], ['c3', '👦', 'în deșert'], ['c4', '👧', 'la oraș']], 290, { m: 60 })];
const CONV = [
  et('c', '📜 Convenția ONU cu privire la drepturile copilului', 312, 60, '#fde68a', 20),
  et('a', '20 noiembrie 1989: adoptată de ONU', 312, 150, '#bfdbfe', 23),
  et('r', '1990: ratificată de România', 312, 220, '#bbf7d0', 23),
  { k: 'n', w: 'Copil: orice persoană sub 18 ani.', m: 20, x: 312, y: 310, c: '#ffffff' },
];
const FARA = [
  et('t', 'Universal: pentru toți copiii, fără deosebire de', 312, 50, '#bbf7d0', 20),
  ...rand([['f1', '🌍', 'țară'], ['f2', '🗣️', 'limbă'], ['f3', '🎨', 'culoarea pielii'], ['f4', '👫', 'fată sau băiat']], 160, { m: 60 }),
  ...rand([['f5', '🙏', 'religie'], ['f6', '💰', 'bogat sau sărac'], ['f7', '🦽', 'dizabilitate']], 290, { m: 54 }),
];
const DREPTURI = [
  ...rand([['d1', '🪪', 'nume și cetățenie'], ['d2', '👨‍👩‍👧', 'familie'], ['d3', '📚', 'educație'], ['d4', '🩺', 'sănătate']], 100, { m: 62 }),
  ...rand([['d5', '⚽', 'joacă și odihnă'], ['d6', '🛡️', 'protecție'], ['d7', '💬', 'opinie']], 250, { m: 62 }),
];
const CINE = rand([['f', '👨‍👩‍👧', 'familia'], ['s', '🏫', 'școala'], ['st', '🏛️', 'statul']], 160, { m: 90 });
const SITUATII = coloanaCuv([
  ['s1', 'La naștere, Matei primește certificatul de naștere.'],
  ['s2', 'Ana e dusă la medic când are febră.'],
  ['s3', 'Duminica, Radu are timp să meargă cu bicicleta.'],
  ['s4', 'Clasa e întrebată ce carte vrea să citească.'],
], 70, { m: 19 }, 75);
const PERECHI = coloanaCuv([['p1', '📚 educație ➜ învăț, am grijă de manuale'], ['p2', '🩺 sănătate ➜ mă spăl, mănânc sănătos'], ['p3', '💬 opinie ➜ îi ascult și pe alții'], ['p4', '🛡️ protecție ➜ nu fac rău nimănui'], ['p5', '🪪 nume ➜ nu pun porecle']], 50, { m: 20, bg: '#dcfce7' }, 62);
const AFIS = [et('t', '📜 Drepturile și responsabilitățile noastre', 312, 50, '#fde68a', 22), ...coloanaCuv([['a1', 'Avem dreptul la joacă ➜ ne jucăm cu toții.'], ['a2', 'Avem dreptul la opinie ➜ vorbim pe rând.'], ['a3', 'Avem dreptul la educație ➜ ne ajutăm la lecții.']], 140, { m: 20, bg: '#fffbea' }, 66)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre drepturile copilului: de unde vin, care sunt, cine le apără și ce responsabilități vin odată cu ele.', s: { obiecte: [ob('c', '🧒', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Gândește-te la copii din toată lumea: unul trăiește la munte, altul la mare, altul în deșert, altul într-un oraș mare. Vorbesc limbi diferite și au obiceiuri diferite. Dar de ce au nevoie toți ca să crească bine?', s: { obiecte: LUME } },
  { c: 'C', poza: 'gandeste', t: 'De o familie care să-i iubească. De mâncare, de o școală, de un medic. Și de timp de joacă!' },
  { c: 'B', poza: 'arata', t: 'Ai numit exact lucrurile pe care oamenii le-au scris într-un document foarte important. Când un lucru de care ai nevoie ți se cuvine și nimeni nu are voie să ți-l ia, el se numește drept.', s: { obiecte: [et('d', 'Drept: ceva ce mi se cuvine.', 312, 120, '#bbf7d0', 28), et('d2', 'Nimeni nu are voie să mi-l ia.', 312, 220, '#bbf7d0', 26)] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Organizația Națiunilor Unite, pe scurt ONU, a adoptat, la douăzeci noiembrie o mie nouă sute optzeci și nouă, Convenția cu privire la drepturile copilului. România a ratificat-o în o mie nouă sute nouăzeci, adică s-a obligat s-o respecte.', s: { obiecte: CONV } },
  { c: 'B', poza: 'arata', t: 'Convenția spune că este copil orice persoană care nu a împlinit optsprezece ani. Deci și tu, și fratele tău mic, și vărul tău de la liceu.', s: { obiecte: cu(CONV, 'n', { c: '#fde68a' }) } },
  { c: 'B', q: { text: 'După Convenție, cine este copil?', var: ['orice persoană sub 18 ani', 'doar copiii până la 10 ani', 'doar elevii de școală primară'], corect: 'orice persoană sub 18 ani', bine: 'Corect! Toți cei care n-au împlinit optsprezece ani sunt copii și au aceste drepturi.', rau: 'Convenția spune: este copil orice persoană care nu a împlinit optsprezece ani.' } },
  { c: 'B', poza: 'arata', t: 'Drepturile copilului sunt universale: sunt ale tuturor copiilor, fără nicio deosebire. Nu contează țara, limba, culoarea pielii, dacă e fată sau băiat, religia familiei, dacă e bogat sau sărac ori dacă are o dizabilitate.', s: { obiecte: FARA } },
  { c: 'B', q: { text: 'Amira s-a mutat în România din altă țară și vorbește altă limbă acasă. Are aceleași drepturi ca ceilalți copii?', var: ['da, drepturile sunt universale', 'nu, doar după ce învață limba', 'doar o parte din ele'], corect: 'da, drepturile sunt universale', bine: 'Corect! Drepturile copilului sunt ale tuturor copiilor, fără nicio deosebire.', rau: 'Țara de unde vine sau limba pe care o vorbește nu contează. Drepturile sunt universale: le are și Amira, toate.' } },
  { c: 'B', poza: 'arata', t: 'Iată drepturile pe care le învățăm azi: la nume și cetățenie, la familie, la educație, la sănătate, la joacă și odihnă, la protecție și dreptul de a-și spune părerea.', s: { obiecte: DREPTURI } },
  { c: 'B', poza: 'arata', t: 'La naștere, fiecare copil primește un nume și devine cetățean al unei țări. Are dreptul să crească în familie, alături de cei care îl iubesc. Și are dreptul să meargă la școală și să învețe.', s: { obiecte: cu(DREPTURI, ['d1', 'd2', 'd3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Are dreptul să fie îngrijit de medic. Are dreptul la timp liber, ca să se joace și să se odihnească. Are dreptul să fie protejat, adică nimeni să nu-l rănească, să nu-l jignească și să nu-l pună la munci grele. Și are dreptul să-și spună părerea și să fie ascultat.', s: { obiecte: cu(DREPTURI, ['d4', 'd5', 'd6', 'd7'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un copil nu e pus să muncească greu, ca un adult. Ce drept este respectat?', var: ['dreptul la protecție', 'dreptul la nume', 'dreptul la cetățenie'], corect: 'dreptul la protecție', bine: 'Corect! Copilul e protejat de muncile grele, ca să poată învăța și să se joace.', rau: 'Când un copil e ferit de rău și de munci grele, este respectat dreptul la protecție.' }, s: { obiecte: cu(DREPTURI, 'd6', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cine are grijă ca drepturile să fie respectate? Întâi, familia. Apoi școala. Și statul, prin legi și prin oameni care lucrează pentru protecția copiilor.', s: { obiecte: CINE } },
  { c: 'B', poza: 'arata', t: 'În multe țări, ziua în care a fost adoptată Convenția, douăzeci noiembrie, se sărbătorește ca Ziua Internațională a Drepturilor Copilului. Iar la noi, întâi iunie este Ziua Copilului.', s: { obiecte: [et('z1', '20 noiembrie: Ziua Internațională a Drepturilor Copilului', 312, 120, '#fde68a', 17), et('z2', '1 iunie: Ziua Copilului', 312, 220, '#bbf7d0', 24)] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt patru situații. Ce drept este respectat în fiecare?', s: { obiecte: SITUATII } },
  { c: 'C', poza: 'gandeste', t: 'Prima: dreptul la nume. A doua: la sănătate. A treia: la joacă și odihnă. A patra: la opinie!' },
  { c: 'B', poza: 'bucuros', t: 'Perfect, toate patru! Ai văzut că drepturile se respectă în lucruri obișnuite, de zi cu zi.', s: { obiecte: SITUATII.map((o) => ({ ...o, bg: '#bbf7d0' })) } },
  { c: 'B', poza: 'arata', t: 'Acum, perechile. Fiecare drept vine cu o responsabilitate. Am dreptul la educație, deci învăț și am grijă de manuale. Am dreptul la opinie, deci îi ascult și pe alții. Am dreptul la protecție, deci nici eu nu fac rău nimănui.', s: { obiecte: PERECHI } },
  { c: 'B', q: { text: 'Ai dreptul la protecție. Ce responsabilitate vine cu el?', var: ['nici eu nu fac rău nimănui', 'pot face ce vreau', 'nu am nicio responsabilitate'], corect: 'nici eu nu fac rău nimănui', bine: 'Corect! Toți copiii au dreptul la protecție, deci nici eu nu-i rănesc pe alții.', rau: 'Dacă eu am dreptul să fiu protejat, îl au și ceilalți. Responsabilitatea mea: nu fac rău nimănui.' }, s: { obiecte: cu(PERECHI, 'p4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai dreptul la educație. Care este responsabilitatea ta?', var: ['învăț și am grijă de manuale', 'lipsesc când vreau', 'îi încurc pe ceilalți la oră'], corect: 'învăț și am grijă de manuale', bine: 'Bravo! Școala e dreptul tău, iar învățatul e partea ta.', rau: 'Lipsa și gălăgia te încurcă pe tine și pe alții. Responsabilitatea ta: înveți și ai grijă de manuale.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: să confunzi un drept cu o dorință. Ai dreptul la joacă și odihnă. Asta nu înseamnă dreptul la o tabletă nouă sau la jocuri pe ecran cât vrei. O dorință e ceva ce ți-ar plăcea. Un drept e ceva de care ai nevoie ca să crești bine.', s: { obiecte: [et('d', 'Drept: timp liber de joacă.', 312, 120, '#bbf7d0', 26), et('o', 'Dorință: o tabletă nouă.', 312, 220, '#fde68a', 26)] } },
  { c: 'B', q: { text: 'Care dintre acestea este un drept, nu doar o dorință?', var: ['să merg la școală', 'să am cea mai nouă bicicletă', 'să mănânc înghețată zilnic'], corect: 'să merg la școală', bine: 'Corect! Educația e un drept. Bicicleta și înghețata sunt dorințe.', rau: 'Bicicleta nouă și înghețata zilnică sunt dorințe. Dreptul este să mergi la școală.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să crezi că drepturile se câștigă cu note bune sau se pierd cu o greșeală. Un copil care a luat o notă mică are tot dreptul la educație. Unul care a greșit are tot dreptul la protecție. Drepturile nu sunt premii.', s: { obiecte: [ob('n', '🏅', 'drepturile nu sunt premii', 312, 160, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Dacă am dreptul la opinie, înseamnă că eu hotărăsc ce mâncăm la cină?' },
  { c: 'B', poza: 'arata', t: 'A treia capcană, chiar asta! Dreptul la opinie înseamnă că îți spui părerea și ești ascultat. Părinții țin seama de ea. Dar la lucrurile importante, cum ar fi sănătatea și siguranța, hotărăsc adulții, pentru binele tău.', s: { obiecte: [et('o', 'Îmi spun părerea. Sunt ascultat.', 312, 120, '#bbf7d0', 24), et('h', 'Pentru siguranță, hotărăsc adulții.', 312, 220, '#bfdbfe', 24)] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: să crezi că dreptul tău calcă dreptul altuia. Ai dreptul la joacă, dar nu la miezul nopții, când fratele are dreptul la odihnă. Ai dreptul la opinie, dar nu țipând peste ceilalți.', s: { obiecte: [ob('j', '🥁', 'joaca mea', 200, 150, 90), ob('s', '😴', 'somnul fratelui', 430, 150, 90)] } },
  { c: 'B', q: { text: 'Vrei să cânți la tobă, dar fratele mic doarme. Ce faci?', var: ['cânt după ce se trezește', 'cânt tare, am dreptul la joacă', 'îl trezesc să asculte'], corect: 'cânt după ce se trezește', bine: 'Corect! Și el are dreptul la odihnă. Drepturile tuturor se respectă împreună.', rau: 'Dreptul tău la joacă nu calcă dreptul fratelui la odihnă. Cânți după ce se trezește.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, un afiș pentru clasa ta: drepturile și responsabilitățile noastre. Fiecare drept primește o pereche: ce facem noi ca să-l respectăm.', s: { obiecte: AFIS } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș adăuga: Avem dreptul la nume ➜ ne strigăm pe nume, nu prin porecle!' },
  { c: 'B', q: { text: 'De ce scriem pe afiș și responsabilitățile, nu doar drepturile?', var: ['ca drepturile tuturor să fie respectate', 'ca să avem mai mult de scris', 'pentru că așa ne cere un joc'], corect: 'ca drepturile tuturor să fie respectate', bine: 'Bravo! Când fiecare își face partea, drepturile tuturor sunt respectate.', rau: 'Responsabilitățile ne arată ce facem noi, ca drepturile tuturor să fie respectate.' } },
  { c: 'B', poza: 'bucuros', t: 'Data viitoare vom vedea ce se întâmplă când drepturile copilului nu sunt respectate și ce poate face un copil atunci. Și cum își pot spune copiii părerea prin reprezentanți aleși.', s: { obiecte: [ob('c', '🧒', '', 312, 160, 150)] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre drepturile copilului.', s: { obiecte: [], card: { titlu: '⭐ Drepturile copilului', randuri: ['Convenția ONU: 20 noiembrie 1989. România a ratificat-o în 1990.', 'Universale: ale tuturor copiilor, fără nicio deosebire.', 'Drepturi: nume, familie, educație, sănătate, joacă, protecție, opinie.', 'Drepturile nu sunt premii și nu sunt dorințe.', 'Fiecare drept vine cu o responsabilitate.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Drepturile copilului sunt universale: le are fiecare copil, oriunde ar trăi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cine a adoptat Convenția cu privire la drepturile copilului?', null, 'ONU', ['o școală', 'un singur oraș']),
    b('Universal înseamnă:', null, 'pentru toți', ['pentru câțiva', 'pentru nimeni']),
    b('Mersul la școală ține de dreptul la:', null, 'educație', ['joacă', 'nume']),
    // mediu
    e('România a ratificat Convenția în anul:', null, 1990, [1989, 1918], 'Convenția a fost adoptată în o mie nouă sute optzeci și nouă, iar România a ratificat-o în o mie nouă sute nouăzeci.'),
    e('Ce înseamnă că România a ratificat Convenția?', null, 's-a obligat s-o respecte', ['a scris-o singură', 'a refuzat-o'], 'A ratifica înseamnă a accepta și a te obliga să respecți.'),
    e('Ziua Internațională a Drepturilor Copilului este:', null, '20 noiembrie', ['1 decembrie', '9 mai'], 'Este ziua în care a fost adoptată Convenția.'),
    // de gândire
    e('O tabletă nouă este:', null, 'o dorință', ['un drept'], 'Dreptul este ceva de care ai nevoie ca să crești bine.'),
    e('Un copil a luat o notă mică. Mai are dreptul la educație?', null, 'da, drepturile nu sunt premii', ['nu, l-a pierdut'], 'Drepturile nu se câștigă și nu se pierd prin note.'),
  ];
}
