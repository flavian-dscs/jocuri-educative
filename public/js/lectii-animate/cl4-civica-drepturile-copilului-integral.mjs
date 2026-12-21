// Educație civică, clasa a IV-a (varianta Integrală): Drepturile universale ale copilului și responsabilitățile mele —
// toată lecția de la școală, spusă concis. Ce știm deja: grupurile din care facem parte, regulile, valorile; nevoile
// și dorințele. Ce este un drept; drepturile omului și drepturile copilului. Convenția ONU cu privire la drepturile
// copilului (adoptată la 20 noiembrie 1989, 54 de articole; România a ratificat-o în 1990); copilul = orice persoană sub
// 18 ani; UNICEF. Drepturile sunt universale (fără nicio deosebire) și la fel de importante; drepturile pe rând (viață și
// dezvoltare, nume și cetățenie, familie, educație, sănătate, joacă și odihnă, protecție, opinie și informare, îngrijire
// specială pentru copiii cu dizabilități). Cine apără drepturile: familia, școala, statul prin legi, comunitatea, UNICEF;
// 20 noiembrie și 1 iunie. Drepturi și responsabilități (perechile; dreptul meu se oprește unde începe dreptul altuia).
// Capcane: drept sau dorință, drepturile nu sunt premii, opinia nu înseamnă că hotărăsc singur. Aplicăm: afișul clasei.
// Variantele De bază și Completă: cl4-civica-drepturile-copilului(-complet). Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-drepturile-copilului-integral', baza: 'cl4-civica-drepturile-copilului', titlu: 'Drepturile universale ale copilului și responsabilitățile mele', icon: '🧒', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-drepturile-copilului'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este un drept', 'Convenția ONU', 'Drepturile copilului', 'Cine apără drepturile', 'Drepturi și responsabilități', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });

const LUME = [ob('glob', '🌍', '', 312, 130, 130), ...rand([['c1', '👧', 'la munte'], ['c2', '🧒', 'la mare'], ['c3', '👦', 'în deșert'], ['c4', '👧', 'la oraș']], 290, { m: 60 })];
const GRUPURI = rand([['f', '👨‍👩‍👧', 'familia'], ['cl', '🏫', 'clasa'], ['loc', '🏘️', 'localitatea'], ['t', '🇷🇴', 'țara']], 150, { m: 70 });
const NEVOI = [
  et('n', 'NEVOI', 160, 50, '#bbf7d0'), et('d', 'DORINȚE', 464, 50, '#fde68a'),
  ...coloanaCuv([['n1', '🍞 hrană și apă'], ['n2', '🏠 o casă'], ['n3', '📚 școală'], ['n4', '🩺 îngrijire']], 120, { m: 20, bg: '#dcfce7' }, 60, 160),
  ...coloanaCuv([['d1', '📱 un telefon nou'], ['d2', '🍦 înghețată zilnic'], ['d3', '🎮 un joc nou'], ['d4', '👟 pantofi de firmă']], 120, { m: 20, bg: '#fef9c3' }, 60, 464),
];
const DREPT = [et('d', 'Drept: ceva ce mi se cuvine.', 312, 90, '#bbf7d0', 28), et('d2', 'Este scris în lege.', 312, 180, '#bfdbfe', 26), et('d3', 'Nimeni nu are voie să mi-l ia.', 312, 270, '#fde68a', 26)];
const CONV = [
  et('c', '📜 Convenția ONU cu privire la drepturile copilului', 312, 50, '#fde68a', 20),
  et('a', '20 noiembrie 1989: adoptată de ONU', 312, 125, '#bfdbfe', 23),
  et('art', '54 de articole', 312, 190, '#fffbea', 23),
  et('r', '1990: ratificată de România', 312, 255, '#bbf7d0', 23),
  { k: 'n', w: 'Copil: orice persoană sub 18 ani.', m: 20, x: 312, y: 325, c: '#ffffff' },
];
const FARA = [
  et('t', 'Universale: ale tuturor copiilor, fără deosebire de', 312, 45, '#bbf7d0', 19),
  ...rand([['f1', '🌍', 'țară'], ['f2', '🗣️', 'limbă'], ['f3', '🎨', 'culoarea pielii'], ['f4', '👫', 'fată sau băiat']], 160, { m: 58, cls: 'ingust' }),
  ...rand([['f5', '🙏', 'religie'], ['f6', '💰', 'bogat sau sărac'], ['f7', '🦽', 'dizabilitate']], 290, { m: 54, cls: 'ingust' }),
];
const DREPTURI = [
  ...rand([['d1', '🪪', 'nume și cetățenie'], ['d2', '👨‍👩‍👧', 'familie'], ['d3', '📚', 'educație'], ['d4', '🩺', 'sănătate']], 100, { m: 62, cls: 'ingust' }),
  ...rand([['d5', '⚽', 'joacă și odihnă'], ['d6', '🛡️', 'protecție'], ['d7', '💬', 'opinie']], 250, { m: 62, cls: 'ingust' }),
];
const CINE = [
  ...rand([['f', '👨‍👩‍👧', 'familia'], ['s', '🏫', 'școala'], ['st', '🏛️', 'statul, prin legi']], 110, { m: 74, cls: 'ingust' }),
  ...rand([['com', '🧑‍⚕️', 'medicul, polițistul'], ['u', '🌐', 'UNICEF']], 270, { m: 64, cls: 'ingust' }),
];
const PERECHI = coloanaCuv([
  ['p1', '📚 educație ➜ învăț, am grijă de manuale'],
  ['p2', '🩺 sănătate ➜ mă spăl, mănânc sănătos'],
  ['p3', '💬 opinie ➜ îi ascult și pe alții'],
  ['p4', '🛡️ protecție ➜ nu fac rău nimănui'],
  ['p5', '🪪 nume ➜ nu pun porecle'],
  ['p6', '⚽ joacă ➜ las și pe alții să se joace'],
], 40, { m: 19, bg: '#dcfce7' }, 56);
const AFIS = [et('t', '📜 Drepturile și responsabilitățile noastre', 312, 45, '#fde68a', 22), ...coloanaCuv([['a1', 'Avem dreptul la joacă ➜ ne jucăm cu toții.'], ['a2', 'Avem dreptul la opinie ➜ vorbim pe rând.'], ['a3', 'Avem dreptul la educație ➜ ne ajutăm la lecții.'], ['a4', 'Avem dreptul la nume ➜ ne strigăm pe nume.']], 120, { m: 19, bg: '#fffbea' }, 60)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi învățăm toată lecția despre drepturile copilului: ce este un drept, ce document le apără, care sunt, cine are grijă de ele și ce responsabilități avem noi.', s: { obiecte: [ob('c', '🧒', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Gândește-te la copii din toată lumea: unul trăiește la munte, altul la mare, altul în deșert, altul într-un oraș mare. Vorbesc limbi diferite. De ce au nevoie toți ca să crească bine?', s: { obiecte: LUME } },
  { c: 'C', poza: 'gandeste', t: 'De o familie care să-i iubească. De mâncare, de o școală, de un medic. Și de timp de joacă!' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai învățat că facem parte din mai multe grupuri: familia, clasa, localitatea, țara. Fiecare grup are reguli, ca oamenii să trăiască bine împreună. Ai învățat și valori: respectul, cinstea, toleranța.', s: { obiecte: GRUPURI } },
  { c: 'B', poza: 'arata', t: 'Acum, o diferență importantă. Nevoile sunt lucrurile fără de care nu putem crește sănătoși: hrană, o casă, școală, îngrijire. Dorințele sunt lucruri care ne-ar plăcea, dar putem trăi și fără ele.', s: { obiecte: NEVOI } },
  { c: 'B', q: { text: 'Care dintre acestea este o nevoie, nu o dorință?', var: ['apa de băut', 'o tabletă nouă', 'o bicicletă de curse'], corect: 'apa de băut', bine: 'Corect! Fără apă nu putem trăi. Tableta și bicicleta sunt dorințe.', rau: 'Tableta și bicicleta ne-ar plăcea, dar putem trăi fără ele: sunt dorințe. Apa de băut este o nevoie.' }, s: { obiecte: NEVOI } },

  // Ce este un drept
  { cap: 2, c: 'B', poza: 'arata', t: 'Nevoile cele mai importante ale oamenilor au fost scrise în legi, ca să fie apărate. Așa au devenit drepturi. Un drept este ceva ce ți se cuvine, este scris în lege și nimeni nu are voie să ți-l ia.', s: { obiecte: DREPT } },
  { c: 'B', poza: 'arata', t: 'Toți oamenii au drepturi: ele se numesc drepturile omului. Dar copiii sunt mai mici, mai fragili și depind de adulți. De aceea, au primit și drepturi speciale: drepturile copilului.', s: { obiecte: [ob('a', '🧑', 'drepturile omului', 200, 150, 110), ob('c', '🧒', 'drepturile copilului', 430, 170, 80)] } },
  { c: 'C', poza: 'gandeste', t: 'Și de ce au nevoie copiii de drepturi speciale?' },
  { c: 'B', poza: 'arata', t: 'Pentru că un copil nu se poate apăra singur și nu se poate îngriji singur. Adulții trebuie să-l protejeze și să-l ajute să crească. Drepturile copilului le spun adulților ce datorii au față de copii.', s: { obiecte: [ob('m', '🤲', 'protejăm copiii', 312, 160, 130)] } },
  { c: 'B', q: { text: 'Ce este un drept?', var: ['ceva ce mi se cuvine și nimeni nu mi-l poate lua', 'orice lucru pe care mi-l doresc', 'un premiu pentru note bune'], corect: 'ceva ce mi se cuvine și nimeni nu mi-l poate lua', bine: 'Bravo! Un drept ți se cuvine și este apărat de lege.', rau: 'Un drept nu e o dorință și nici un premiu. Este ceva ce ți se cuvine și nimeni nu ți-l poate lua.' }, s: { obiecte: DREPT } },

  // Convenția ONU
  { cap: 3, c: 'B', poza: 'arata', t: 'Țările lumii lucrează împreună în Organizația Națiunilor Unite, pe scurt ONU. La douăzeci noiembrie o mie nouă sute optzeci și nouă, ONU a adoptat Convenția cu privire la drepturile copilului.', s: { obiecte: cu(CONV, ['c', 'a'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O convenție este o înțelegere scrisă între mai multe țări. Convenția are cincizeci și patru de articole, adică de părți. Țările care o acceptă se obligă să o respecte.', s: { obiecte: cu(CONV, 'art', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'România a ratificat Convenția în o mie nouă sute nouăzeci. A ratifica înseamnă a aproba oficial, prin lege. Din acel moment, România s-a obligat să respecte drepturile copilului.', s: { obiecte: cu(CONV, 'r', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Convenția spune și cine este copil: orice persoană care nu a împlinit optsprezece ani. Deci și tu, și fratele tău mic, și vărul tău de la liceu.', s: { obiecte: cu(CONV, 'n', { c: '#fde68a' }) } },
  { c: 'B', q: { text: 'În ce an a adoptat ONU Convenția cu privire la drepturile copilului?', var: ['1989', '1990', '1918'], corect: '1989', bine: 'Corect! În o mie nouă sute optzeci și nouă. Iar România a ratificat-o un an mai târziu.', rau: 'Convenția a fost adoptată în o mie nouă sute optzeci și nouă. O mie nouă sute nouăzeci este anul în care a ratificat-o România.' }, s: { obiecte: CONV } },
  { c: 'B', q: { text: 'După Convenție, cine este copil?', var: ['orice persoană sub 18 ani', 'doar copiii până la 10 ani', 'doar elevii de școală primară'], corect: 'orice persoană sub 18 ani', bine: 'Corect! Toți cei care n-au împlinit optsprezece ani sunt copii.', rau: 'Convenția spune: este copil orice persoană care nu a împlinit optsprezece ani.' } },

  // Drepturile copilului
  { cap: 4, c: 'B', poza: 'arata', t: 'Drepturile copilului sunt universale: sunt ale tuturor copiilor, fără nicio deosebire. Nu contează țara, limba, culoarea pielii, dacă e fată sau băiat, religia familiei, dacă e bogat sau sărac ori dacă are o dizabilitate.', s: { obiecte: FARA } },
  { c: 'B', q: { text: 'Amira s-a mutat în România din altă țară și vorbește altă limbă acasă. Are aceleași drepturi ca ceilalți copii?', var: ['da, drepturile sunt universale', 'nu, doar după ce învață limba', 'doar o parte din ele'], corect: 'da, drepturile sunt universale', bine: 'Corect! Drepturile copilului sunt ale tuturor copiilor, fără nicio deosebire.', rau: 'Țara de unde vine sau limba pe care o vorbește nu contează. Drepturile sunt universale: le are și Amira, pe toate.' }, s: { obiecte: FARA } },
  { c: 'B', poza: 'arata', t: 'Primul drept este dreptul la viață: fiecare copil are dreptul să trăiască și să crească sănătos. Apoi, dreptul la nume și cetățenie. La naștere, copilul primește un nume, scris în certificatul de naștere, și devine cetățean al unei țări.', s: { obiecte: cu(DREPTURI, 'd1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dreptul la familie: copilul are dreptul să crească alături de părinți și să păstreze legătura cu ei. Dreptul la educație: să meargă la școală. Școala primară este obligatorie și gratuită.', s: { obiecte: cu(DREPTURI, ['d2', 'd3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dreptul la sănătate: să fie îngrijit de medic, să aibă hrană și apă curată. Dreptul la joacă și odihnă: să aibă timp liber, să se joace, să citească, să meargă la un spectacol.', s: { obiecte: cu(DREPTURI, ['d4', 'd5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dreptul la protecție: nimeni nu are voie să-l lovească, să-l jignească, să-l lase neîngrijit sau să-l pună la munci grele. Dreptul la opinie: să-și spună părerea despre lucrurile care îl privesc, să fie ascultat și să se informeze.', s: { obiecte: cu(DREPTURI, ['d6', 'd7'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Copiii cu dizabilități au dreptul la îngrijire și la ajutor special, ca să învețe și să participe la viața comunității, alături de ceilalți. Și ține minte: toate drepturile sunt la fel de importante.', s: { obiecte: [ob('r', '🦽', 'ajutor special', 200, 150, 100), ob('e', '🤝', 'împreună cu ceilalți', 430, 150, 100)] } },
  { c: 'B', q: { text: 'Un copil nu e pus să muncească greu, ca un adult. Ce drept este respectat?', var: ['dreptul la protecție', 'dreptul la nume', 'dreptul la cetățenie'], corect: 'dreptul la protecție', bine: 'Corect! Copilul e ferit de muncile grele, ca să poată învăța și să se joace.', rau: 'Când un copil e ferit de rău și de munci grele, este respectat dreptul la protecție.' }, s: { obiecte: cu(DREPTURI, 'd6', { lumina: true }) } },
  { c: 'B', q: { text: 'Clasa hotărăște unde merge în excursie, iar fiecare copil își poate spune părerea. Ce drept este respectat?', var: ['dreptul la opinie', 'dreptul la sănătate', 'dreptul la familie'], corect: 'dreptul la opinie', bine: 'Bravo! Copiii își spun părerea și sunt ascultați.', rau: 'Când copiii își spun părerea și sunt ascultați, este respectat dreptul la opinie.' }, s: { obiecte: cu(DREPTURI, 'd7', { lumina: true }) } },
  { c: 'B', q: { text: 'Matei primește certificatul de naștere. Ce drept îi este respectat?', var: ['dreptul la nume și cetățenie', 'dreptul la joacă', 'dreptul la opinie'], corect: 'dreptul la nume și cetățenie', bine: 'Corect! În certificat sunt scrise numele lui și țara al cărei cetățean este.', rau: 'Certificatul de naștere arată numele copilului și cetățenia lui. Este respectat dreptul la nume și cetățenie.' }, s: { obiecte: cu(DREPTURI, 'd1', { lumina: true }) } },

  // Cine apără drepturile
  { cap: 5, c: 'B', poza: 'arata', t: 'Cine are grijă ca drepturile tale să fie respectate? Întâi, familia: părinții sunt primii care te îngrijesc. Apoi școala. Apoi statul, prin legi și prin oameni care lucrează pentru protecția copiilor.', s: { obiecte: cu(CINE, ['f', 's', 'st'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ajută și oamenii din comunitate, ca medicul sau polițistul. În toată lumea, pentru copii lucrează și UNICEF, Fondul Națiunilor Unite pentru Copii. El ajută copiii din țările sărace sau lovite de dezastre.', s: { obiecte: cu(CINE, ['com', 'u'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ziua în care a fost adoptată Convenția, douăzeci noiembrie, este Ziua Internațională a Drepturilor Copilului. Iar întâi iunie este Ziua Copilului, sărbătorită și la noi.', s: { obiecte: [et('z1', '20 noiembrie: Ziua Drepturilor Copilului', 312, 120, '#fde68a', 22), et('z2', '1 iunie: Ziua Copilului', 312, 220, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Cine are primul grijă de drepturile unui copil?', var: ['familia', 'vecinii de bloc', 'colegii de bancă'], corect: 'familia', bine: 'Corect! Părinții sunt primii care îl îngrijesc și îl apără. Apoi școala și statul.', rau: 'Primii care au grijă de copil sunt cei din familie, părinții. Apoi ajută școala și statul.' }, s: { obiecte: CINE } },

  // Drepturi și responsabilități
  { cap: 6, c: 'B', poza: 'arata', t: 'Drepturile vin împreună cu responsabilități. O responsabilitate este ceva ce ai tu de făcut, o datorie a ta. Ai dreptul la educație, deci înveți și ai grijă de manuale. Ai dreptul la sănătate, deci te speli și mănânci sănătos.', s: { obiecte: cu(PERECHI, ['p1', 'p2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ai dreptul la opinie, deci îi asculți și pe alții. Ai dreptul la protecție, deci nici tu nu faci rău nimănui. Ai dreptul la nume, deci nu pui porecle. Ai dreptul la joacă, deci îi lași și pe alții să se joace.', s: { obiecte: cu(PERECHI, ['p3', 'p4', 'p5', 'p6'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Adică fiecare drept are o pereche? Ca o monedă cu două fețe?' },
  { c: 'B', poza: 'arata', t: 'Frumos spus! Și cum toți copiii au aceleași drepturi, dreptul meu se oprește acolo unde începe dreptul altuia. Am dreptul la joacă, dar nu la miezul nopții, când fratele meu are dreptul la odihnă.', s: { obiecte: [ob('m', '🪙', 'drept ⇄ responsabilitate', 312, 70, 80), ob('j', '🥁', 'joaca mea', 200, 230, 80), ob('s', '😴', 'somnul fratelui', 430, 230, 80)] } },
  { c: 'B', q: { text: 'Ai dreptul să-ți spui părerea. Ce responsabilitate vine odată cu el?', var: ['îi ascult și pe ceilalți', 'vorbesc doar eu', 'strig ca să fiu auzit'], corect: 'îi ascult și pe ceilalți', bine: 'Bravo! Și ceilalți au același drept, deci îi asculți.', rau: 'Toți copiii au dreptul la opinie. Responsabilitatea ta e să-i asculți și pe ceilalți.' }, s: { obiecte: PERECHI } },
  { c: 'B', q: { text: 'Vrei să cânți la tobă, dar fratele mic doarme. Ce faci?', var: ['cânt după ce se trezește', 'cânt tare, am dreptul la joacă', 'îl trezesc să asculte'], corect: 'cânt după ce se trezește', bine: 'Corect! Și el are dreptul la odihnă. Drepturile tuturor se respectă împreună.', rau: 'Dreptul tău la joacă nu calcă dreptul fratelui la odihnă. Cânți după ce se trezește.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: să confunzi un drept cu o dorință. Ai dreptul la joacă și odihnă. Asta nu înseamnă dreptul la o tabletă nouă sau la jocuri pe ecran cât vrei.', s: { obiecte: [et('d', 'Drept: timp liber de joacă.', 312, 120, '#bbf7d0', 26), et('o', 'Dorință: o tabletă nouă.', 312, 220, '#fde68a', 26)] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: să crezi că drepturile se câștigă cu note bune sau se pierd cu o greșeală. Un copil care a luat o notă mică are tot dreptul la educație. Drepturile nu sunt premii.', s: { obiecte: [ob('n', '🏅', 'drepturile nu sunt premii', 312, 160, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Dacă am dreptul la opinie, înseamnă că eu hotărăsc ce mâncăm la cină?' },
  { c: 'B', poza: 'arata', t: 'A treia capcană, chiar asta! Îți spui părerea și ești ascultat, iar părinții țin seama de ea. Dar la lucrurile importante, cum sunt sănătatea și siguranța, hotărăsc adulții, pentru binele tău.', s: { obiecte: [et('o', 'Îmi spun părerea. Sunt ascultat.', 312, 120, '#bbf7d0', 24), et('h', 'Pentru siguranță, hotărăsc adulții.', 312, 220, '#bfdbfe', 24)] } },
  { c: 'B', q: { text: 'Care dintre acestea este un drept, nu doar o dorință?', var: ['să merg la școală', 'să am cea mai nouă bicicletă', 'să mănânc înghețată zilnic'], corect: 'să merg la școală', bine: 'Corect! Educația e un drept. Bicicleta și înghețata sunt dorințe.', rau: 'Bicicleta nouă și înghețata zilnică sunt dorințe. Dreptul este să mergi la școală.' } },
  { c: 'B', q: { text: 'Radu a luat o notă mică la matematică. Mai are dreptul la educație?', var: ['da, drepturile nu se pierd prin note', 'nu, l-a pierdut', 'doar dacă își cere iertare'], corect: 'da, drepturile nu se pierd prin note', bine: 'Corect! Drepturile nu sunt premii. Radu învață mai departe, iar doamna învățătoare îl ajută.', rau: 'Drepturile nu se câștigă și nu se pierd prin note. Radu are tot dreptul la educație.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum facem un afiș pentru clasă: drepturile și responsabilitățile noastre. Fiecare drept primește o pereche: ce facem noi ca să-l respectăm.', s: { obiecte: AFIS } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș adăuga: avem dreptul la protecție, deci nu ne jignim și ne apărăm unii pe alții!' },
  { c: 'B', q: { text: 'De ce scriem pe afiș și responsabilitățile, nu doar drepturile?', var: ['ca drepturile tuturor să fie respectate', 'ca să avem mai mult de scris', 'pentru că așa cere un joc'], corect: 'ca drepturile tuturor să fie respectate', bine: 'Bravo! Când fiecare își face partea, drepturile tuturor sunt respectate.', rau: 'Responsabilitățile ne arată ce facem noi, ca drepturile tuturor să fie respectate.' }, s: { obiecte: AFIS } },
  { c: 'B', poza: 'bucuros', t: 'Data viitoare vedem ce se întâmplă când drepturile copilului nu sunt respectate, ce poate face un copil atunci și cum își aleg copiii reprezentanții.', s: { obiecte: [ob('c', '🧒', '', 312, 160, 150)] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Un drept este ceva ce mi se cuvine; e scris în lege.', 'Convenția ONU cu privire la drepturile copilului: 20 noiembrie 1989. România a ratificat-o în 1990.', 'Copil: orice persoană sub 18 ani.', 'Drepturile sunt universale: ale tuturor copiilor, fără deosebire.', 'Viață, nume și cetățenie, familie, educație, sănătate, joacă și odihnă, protecție, opinie.', 'Le apără familia, școala, statul și UNICEF.', 'Fiecare drept vine cu o responsabilitate.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Drept: ceva ce mi se cuvine.', 'Convenție: înțelegere scrisă între țări.', 'A ratifica: a aproba oficial, prin lege.', 'Universal: al tuturor.', 'Responsabilitate: o datorie a mea.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Un drept este ceva ce mi se cuvine, este scris în lege și nimeni nu are voie să mi-l ia.',
    'Convenția ONU cu privire la drepturile copilului a fost adoptată la 20 noiembrie 1989. România a ratificat-o în 1990.',
    'Este copil orice persoană care nu a împlinit 18 ani.',
    'Drepturile copilului sunt universale: le au toți copiii, fără nicio deosebire. Toate sunt la fel de importante.',
    'Drepturi: la viață, la nume și cetățenie, la familie, la educație, la sănătate, la joacă și odihnă, la protecție, la opinie.',
    'Drepturile sunt apărate de familie, școală, stat (prin legi) și, în lume, de UNICEF.',
    'Fiecare drept vine cu o responsabilitate. Dreptul meu se oprește unde începe dreptul altuia.',
    '20 noiembrie: Ziua Internațională a Drepturilor Copilului. 1 iunie: Ziua Copilului.',
  ],
  cuvinte: [
    { cuvant: 'drept', sens: 'ceva ce mi se cuvine și este apărat de lege' },
    { cuvant: 'convenție', sens: 'înțelegere scrisă între mai multe țări' },
    { cuvant: 'a ratifica', sens: 'a aproba oficial, prin lege' },
    { cuvant: 'universal', sens: 'al tuturor, fără deosebire' },
    { cuvant: 'responsabilitate', sens: 'o datorie a mea, ceva ce am de făcut' },
    { cuvant: 'UNICEF', sens: 'Fondul Națiunilor Unite pentru Copii' },
  ],
  intrebari: [
    { q: 'Ce document apără drepturile copilului în toată lumea?', r: 'Convenția ONU cu privire la drepturile copilului (1989).' },
    { q: 'Ce înseamnă că drepturile copilului sunt universale?', r: 'Le au toți copiii, oriunde ar trăi, fără nicio deosebire.' },
    { q: 'Ai dreptul la educație. Care este responsabilitatea ta?', r: 'Să învăț, să vin la școală și să am grijă de manuale.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Drepturile copilului sunt universale: le are fiecare copil, oriunde ar trăi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cine a adoptat Convenția cu privire la drepturile copilului?', null, 'ONU', ['o școală', 'un singur oraș'], 'ONU înseamnă Organizația Națiunilor Unite.'),
    e('Universal înseamnă:', null, 'al tuturor', ['al câtorva', 'al nimănui'], 'Drepturile copilului sunt ale tuturor copiilor.'),
    e('Mersul la școală ține de dreptul la:', null, 'educație', ['joacă', 'nume'], 'Fiecare copil are dreptul să învețe.'),
    e('Timpul liber ține de dreptul la:', null, 'joacă și odihnă', ['nume', 'cetățenie'], 'Fiecare copil are dreptul la joacă și odihnă.'),
    // mediu
    e('Până la ce vârstă ești copil, după Convenție?', null, 'până la 18 ani', ['până la 10 ani', 'până la 14 ani'], 'Este copil orice persoană care nu a împlinit optsprezece ani.'),
    e('În ce an a ratificat România Convenția?', null, 1990, [1989, 1918], 'Convenția a fost adoptată în o mie nouă sute optzeci și nouă, iar România a ratificat-o în o mie nouă sute nouăzeci.'),
    e('Ce înseamnă că România a ratificat Convenția?', null, 'a aprobat-o oficial și s-a obligat s-o respecte', ['a scris-o singură', 'a refuzat-o'], 'A ratifica înseamnă a aproba oficial, prin lege.'),
    e('Ziua Internațională a Drepturilor Copilului este pe:', null, '20 noiembrie', ['1 decembrie', '9 mai'], 'Este ziua în care a fost adoptată Convenția.'),
    e('Ce este UNICEF?', null, 'Fondul Națiunilor Unite pentru Copii', ['o școală din București', 'un joc pentru copii'], 'UNICEF ajută copiii din toată lumea.'),
    e('Ai dreptul la protecție. Responsabilitatea ta este:', null, 'să nu fac rău nimănui', ['să fac ce vreau', 'să nu am nicio grijă'], 'Fiecare drept vine cu o responsabilitate.'),
    // de gândire
    e('O tabletă nouă este:', null, 'o dorință', ['un drept', 'o nevoie'], 'Dreptul este ceva de care ai nevoie ca să crești bine.'),
    e('Un copil a luat o notă mică. Mai are dreptul la educație?', null, 'da, drepturile nu sunt premii', ['nu, l-a pierdut'], 'Drepturile nu se câștigă și nu se pierd prin note.'),
    e('Ai dreptul la opinie. Înseamnă că hotărăști singur totul?', null, 'nu, îmi spun părerea și sunt ascultat', ['da, hotărăsc doar eu'], 'La lucrurile importante pentru siguranța ta hotărăsc adulții, după ce te ascultă.'),
    e('Care propoziție este adevărată?', null, 'Dreptul meu se oprește unde începe dreptul altuia.', ['Dreptul meu e mai important decât al altora.', 'Drepturile sunt doar pentru copiii cuminți.'], 'Toți copiii au aceleași drepturi.'),
  ];
}
