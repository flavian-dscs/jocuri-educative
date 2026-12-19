// Educație fizică, clasa a III-a (varianta Completă): sporturile cu racheta (badminton, tenis de masă, tenis): priza,
// poziția de așteptare, regulile de bază (serviciul, punctul, setul, scorul la tenis); sporturile de sezon (schi, sanie,
// patinaj pe gheață și pe role, înot, rugby în variantă fără placaje, șah) și echipamentul necesar fiecăruia (cască,
// protecții, vestă de salvare, supravegherea unui adult); informații sportive (Jocurile Olimpice); un plan de sport
// pe anotimpuri; exerciții sigure acasă. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-racheta-si-sezon-complet', baza: 'cl3-sport-racheta-si-sezon', titlu: 'Racheta în mână și sporturile de sezon', icon: '🏸', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-sporturi-racheta-sezon'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const RACHETE = [
  { k: 'bad', e: '🏸', m: 80, l: 'badminton', x: 120, y: 130 },
  { k: 'tm', e: '🏓', m: 80, l: 'tenis de masă', x: 312, y: 130 },
  { k: 'ten', e: '🎾', m: 80, l: 'tenis', x: 504, y: 130 },
];
const BAD = coloanaCuv([['b1', 'fluturașul nu are voie să atingă solul'], ['b2', 'serviciul: de jos, în diagonală'], ['b3', 'setul oficial: 21 de puncte']], 230, { m: 19, bg: '#e0f2fe' }, 58);
const TM = coloanaCuv([['m1', 'serviciul: întâi pe partea mea'], ['m2', 'în schimb: direct pe partea lui'], ['m3', 'setul: 11 puncte, cu 2 diferență'], ['m4', 'serviciul se schimbă la 2 puncte']], 90, { m: 19, bg: '#fde68a' }, 66);
const TEN = coloanaCuv([['n1', 'mingea sare cel mult o dată'], ['n2', 'serviciul: în careul din diagonală'], ['n3', 'două încercări la serviciu'], ['n4', 'scorul: 15, 30, 40, ghem']], 90, { m: 19, bg: '#bbf7d0' }, 66);
const SEZON = [
  { k: 'iarna', e: '⛷️', m: 70, l: 'iarna: schi, sanie, patinaj', x: 160, y: 100 },
  { k: 'vara', e: '🏊', m: 70, l: 'vara: înot', x: 464, y: 100 },
  { k: 'prim', e: '🛼', m: 70, l: 'primăvara, toamna: role, rugby', x: 160, y: 250 },
  { k: 'tot', e: '♟️', m: 70, l: 'tot anul: șah', x: 464, y: 250 },
];
const IARNA = coloanaCuv([['i1', 'cască'], ['i2', 'ochelari de schi, mănuși'], ['i3', 'haine în straturi'], ['i4', 'pârtie pentru începători'], ['i5', 'un adult sau un instructor']], 80, { m: 21, bg: '#e0f2fe' }, 62);
const APA = coloanaCuv([['a1', 'doar unde este salvamar'], ['a2', 'un adult mă privește tot timpul'], ['a3', 'vestă de salvare pe barcă'], ['a4', 'nu sar în apă necunoscută']], 90, { m: 20, bg: '#bfdbfe' }, 68);
const ROLE = [{ k: 'rol', e: '🛼', m: 80, x: 140, y: 160 }, ...coloanaCuv([['r1', 'cască'], ['r2', 'cotiere și genunchiere'], ['r3', 'apărători pentru încheieturi'], ['r4', 'în parc, nu pe stradă']], 90, { m: 20, bg: '#fef9c3' }, 66, 410)];
const GRESELI = coloanaCuv([['x1', '❌ căciulă în loc de cască'], ['x2', '❌ înot fără un adult'], ['x3', '❌ strâng racheta prea tare'], ['x4', '❌ sar peste încălzire pe frig']], 80, { m: 21, bg: '#fee2e2' }, 72);
const PLAN = coloanaCuv([['p1', 'iarna: patinoar, cu cască și mănuși'], ['p2', 'primăvara: role, cu protecții, în parc'], ['p3', 'vara: înot la piscină, cu un adult'], ['p4', 'toamna: badminton și drumeții'], ['p5', 'tot anul: șah și tenis de masă']], 80, { m: 19, bg: '#bbf7d0' }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi aflăm regulile de bază la badminton, tenis de masă și tenis. Apoi alegem sporturi pentru fiecare anotimp și echipamentul care ne ține în siguranță.', s: { obiecte: [{ k: 'd', e: '🏸', x: 312, y: 160, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'La ce îmi folosește să știu atâtea sporturi?' },
  { c: 'B', poza: 'arata', t: 'Ca să-l găsești pe cel care îți place și să faci mișcare tot anul. Și ca să știi ce echipament îți trebuie. Unele sporturi sunt sigure doar cu cască, cu protecții și cu un adult lângă tine.' },
  { c: 'B', poza: 'arata', t: 'Înainte de joc ne încălzim încheieturile, umerii și gleznele. Lăsăm spațiu liber în jurul nostru și nu ne apropiem de cineva care lovește cu racheta.', s: { obiecte: [{ k: 'inc', e: '🤸', m: 90, l: 'încălzire', x: 200, y: 160 }, { k: 'loc', e: '↔️', m: 80, l: 'spațiu liber', x: 430, y: 160 }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Sporturile cu racheta seamănă: o rachetă sau o paletă, o minge sau un fluturaș și un fileu la mijloc. Priza este ca o strângere de mână, iar după fiecare lovitură revenim în poziția de așteptare.', s: { obiecte: RACHETE } },
  { c: 'B', poza: 'arata', t: 'La badminton, fluturașul nu are voie să atingă solul în terenul nostru. Serviciul se face de jos, cu fluturașul lovit sub nivelul taliei, în diagonală, în terenul adversarului. În concursuri, un set se joacă până la douăzeci și unu de puncte.', s: { obiecte: [...cu(RACHETE, 'bad', { lumina: true }), ...BAD] } },
  { c: 'B', q: { text: 'La badminton, cum se face serviciul?', var: ['de jos, în diagonală', 'de sus, foarte tare', 'oricum'], corect: 'de jos, în diagonală', bine: 'Corect! Fluturașul se lovește jos, sub talie, și zboară în diagonală, în terenul adversarului.', rau: 'La badminton servim de jos, sub talie, în diagonală. Loviturile puternice de sus vin abia în timpul jocului.' } },
  { c: 'B', poza: 'arata', t: 'La tenisul de masă, la serviciu aruncăm mingea de pe palma deschisă drept în sus, cel puțin șaisprezece centimetri. Mingea sare întâi pe partea noastră, apoi pe partea adversarului. Setul se câștigă la unsprezece puncte, cu cel puțin două puncte diferență.', s: { obiecte: TM } },
  { c: 'B', q: { text: 'În timpul schimbului, la tenisul de masă, unde trebuie să sară mingea pe care o lovești?', var: ['direct pe partea lui', 'întâi pe partea mea', 'pe jos'], corect: 'direct pe partea lui', bine: 'Bravo! Doar la serviciu mingea sare întâi pe partea ta. În schimb, o trimiți direct pe partea adversarului.', rau: 'Atenție la diferență: la serviciu sare întâi pe partea ta, dar în timpul schimbului o trimiți direct pe partea adversarului.' }, s: { obiecte: cu(TM, ['m1', 'm2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La tenis, mingea poate sări cel mult o dată în terenul nostru, sau o lovim din zbor. Serviciul trimite mingea în careul de serviciu din diagonală și avem două încercări. Scorul e special: cincisprezece, treizeci, patruzeci, apoi ghem.', s: { obiecte: TEN } },
  { c: 'B', q: { text: 'La tenis, primul serviciu a ajuns în fileu. Ce urmează?', var: ['mai am o încercare', 'adversarul câștigă setul', 'jocul se oprește'], corect: 'mai am o încercare', bine: 'Corect! La tenis ai două încercări la serviciu. Dacă le greșești pe amândouă, punctul e al adversarului.', rau: 'La tenis ai două încercări. Abia dacă le greșești pe amândouă, punctul trece la adversar.' }, s: { obiecte: cu(TEN, 'n3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Sporturile de sezon le alegem după anotimp. Iarna: schi, sanie și patinaj pe gheață, iar vara, înot. Primăvara și toamna: patinaj pe role și rugby. Iar șahul, sportul minții, îl jucăm tot anul.', s: { obiecte: SEZON } },
  { c: 'B', poza: 'arata', t: 'Iarna, la schi, la sanie și la patinaj, purtăm cască, nu doar căciulă. La schi adăugăm ochelari și mănuși, iar hainele le punem în straturi. Coborâm doar pe pârtii pentru începători, cu un adult sau cu un instructor.', s: { obiecte: IARNA } },
  { c: 'B', poza: 'arata', t: 'Cu sania coborâm pe rând, pe o pantă fără drum, fără copaci și fără ape la capăt, și urcăm pe margine. Patinăm doar pe patinoare amenajate. Pe gheața lacurilor și a râurilor nu intrăm niciodată, oricât de groasă pare.', s: { obiecte: cu(IARNA, ['i1', 'i5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce îți pui obligatoriu pe cap la schi și la sanie?', var: ['casca', 'o șapcă', 'gluga'], corect: 'casca', bine: 'Bravo! Casca îți apără capul la o cădere sau la o lovitură. Sub ea poți purta o cagulă subțire.', rau: 'La schi și la sanie purtăm cască. Căciula ține de cald, dar nu apără capul la lovituri.' } },
  { c: 'B', poza: 'arata', t: 'Pe apă, siguranța e la fel de importantă. Înotăm doar la piscină sau pe plaje amenajate, unde este salvamar, iar un adult ne privește tot timpul. Pe barcă sau pe caiac purtăm vestă de salvare. Nu sărim niciodată în apă necunoscută.', s: { obiecte: APA } },
  { c: 'B', poza: 'arata', t: 'La patinajul pe role purtăm cască, cotiere, genunchiere și apărători pentru încheieturi. Mergem în parc sau pe aleile pentru role, cu un adult, nu pe stradă printre mașini.', s: { obiecte: ROLE } },
  { c: 'B', q: { text: 'Patinezi pe role în parc. Ce echipament porți?', var: ['cască și apărători', 'doar mănuși', 'doar o șapcă'], corect: 'cască și apărători', bine: 'Corect! Casca, cotierele, genunchierele și apărătorile pentru încheieturi te protejează când cazi.', rau: 'Pe role purtăm cască, cotiere, genunchiere și apărători pentru încheieturi, pentru că la început cădem des.' }, s: { obiecte: cu(ROLE, ['r1', 'r2', 'r3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La rugby, mingea e ovală, iar pasa cu mâna se dă doar înapoi sau lateral, niciodată înainte. În jocul adevărat există placaje. La clasă jucăm o variantă simplificată, fără placaje: în loc să-l oprești pe adversar, îi iei o panglică prinsă la talie.', s: { obiecte: [{ k: 'rug', e: '🏉', m: 90, x: 200, y: 160 }, { k: 'pang', e: '🎀', m: 80, l: 'panglica de la talie', x: 430, y: 160 }], creta: ['rugby la clasă: variantă fără placaje'], cretaY: 300 } },
  { c: 'B', q: { text: 'La rugby, în ce direcție pasezi mingea cu mâna?', var: ['înapoi sau lateral', 'doar înainte', 'spre tribună'], corect: 'înapoi sau lateral', bine: 'Bravo! La rugby, pasa cu mâna nu are voie să meargă înainte.', rau: 'Regula de bază a rugbiului: pasa cu mâna se dă înapoi sau lateral, niciodată înainte.' } },
  { c: 'B', poza: 'arata', t: 'Șahul se joacă pe o tablă cu șaizeci și patru de pătrățele, iar albul mută primul. Câștigă cine îi dă șah mat regelui advers. Iar sportivii cei mai buni din lume se întâlnesc la Jocurile Olimpice, de vară și de iarnă, care au loc o dată la patru ani.', s: { obiecte: [{ k: 'sah', e: '♟️', m: 90, l: 'șahul', x: 200, y: 160 }, { k: 'jo', e: '🏅', m: 90, l: 'Jocurile Olimpice', x: 430, y: 160 }], creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'O sportivă româncă, Nadia Comăneci, a primit prima notă zece din istoria gimnasticii la Jocurile Olimpice, în anul o mie nouă sute șaptezeci și șase. Și ea a început ca un copil care se antrena cu răbdare, zi de zi.' },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Mergi la sanie cu familia. Spune-mi ce iei cu tine și unde te dai cu sania.', s: { obiecte: [{ k: 'sanie', e: '🛷', m: 100, x: 312, y: 170 }], creta: ['iarna, la sanie'], cretaY: 40 } },
  { c: 'C', poza: 'gandeste', t: 'Iau sania, mănuși și o căciulă groasă. Mă dau pe dealul de lângă drum, că e cel mai aproape.' },
  { c: 'B', poza: 'arata', t: 'Mănușile sunt bune, dar pe cap îți pui casca, iar căciula subțire stă sub ea. Și alegem altă pantă: una fără drum la capăt, unde nu pot trece mașini. Un adult stă cu tine tot timpul.', s: { obiecte: cu(IARNA, ['i1', 'i5'], { lumina: true }), creta: [] } },
  { c: 'B', q: { text: 'Un prieten vrea să patineze pe lacul înghețat din parc. Ce îi spui?', var: ['doar pe patinoar', 'e în regulă', 'doar pe margine'], corect: 'doar pe patinoar', bine: 'Corect! Gheața de pe lacuri se poate rupe oricând. Patinăm doar pe patinoare amenajate.', rau: 'Nu intrăm pe gheața lacurilor, nici măcar pe margine: se poate rupe. Patinăm doar pe patinoare amenajate.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată capcanele sporturilor cu racheta și ale sporturilor de sezon. Unele par mărunte, dar pot duce la accidente.', s: { obiecte: GRESELI } },
  { c: 'B', poza: 'arata', t: 'Dacă strângi racheta prea tare, încheietura obosește și lovitura iese țeapănă. Dacă o ții prea moale, îți scapă din mână. O ții ferm, ca la o strângere de mână prietenoasă.', s: { obiecte: cu(GRESELI, 'x3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe frig ne încălzim mai mult, ca mușchii să nu se întindă greu. Vara evităm efortul la amiază, purtăm pălărie și cremă de protecție solară și bem apă des.', s: { obiecte: cu(GRESELI, 'x4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ești la mare și vrei să intri în apă. Când intri?', var: ['cu un adult, unde e salvamar', 'oricând, fără nimeni', 'seara, pe întuneric'], corect: 'cu un adult, unde e salvamar', bine: 'Bravo! În apă intrăm doar pe plaje supravegheate, cu un adult care ne privește tot timpul.', rau: 'Intrăm în apă doar unde este salvamar și doar cu un adult lângă noi.' }, s: { obiecte: cu(GRESELI, 'x2', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem un plan de sport pentru tot anul. Pentru fiecare anotimp alegem un sport, locul potrivit și echipamentul de care avem nevoie.', s: { obiecte: PLAN } },
  { c: 'C', poza: 'bucuros', t: 'Iarna merg la patinoar cu cască, vara înot la piscină cu un adult din familie, iar seara joc șah!' },
  { c: 'B', poza: 'arata', t: 'Acasă poți exersa cu paleta: ții mingea de ping-pong pe paletă și o lovești ușor în sus de multe ori, fără s-o scapi. Apoi schimbi fața paletei la fiecare lovitură. Numără loviturile și încearcă să-ți bați propriul record.', s: { obiecte: [{ k: 'pal', e: '🏓', m: 100, l: 'sus, jos, fără s-o scap', x: 312, y: 170 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile și echipamentul fiecărui sport.', s: { obiecte: [], card: { titlu: '⭐ Racheta și anotimpurile', randuri: ['Badminton: serviciul de jos, în diagonală', 'Tenis de masă: la serviciu întâi pe partea mea', 'Tenis: două încercări la serviciu', 'Iarna: cască, pârtie pentru începători, un adult', 'Apa: salvamar, vestă de salvare, un adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Racheta o ținem ca la o strângere de mână. La badminton servim de jos, în diagonală, la tenisul de masă mingea sare întâi pe partea noastră, iar la tenis avem două încercări. Iarna purtăm cască, iar în apă intrăm doar cu un adult, unde este salvamar.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cu ce se joacă badmintonul?', null, 'cu un fluturaș', ['cu o minge ovală', 'cu un puc'], 'La badminton lovim cu racheta un fluturaș.'),
    b('Ce sport îl putem juca tot anul, chiar și în casă?', null, 'șahul', ['schiul', 'sania'], 'Șahul e sportul minții și se joacă oricând, la masă.'),
    b('La schi și la sanie purtăm pe cap...', null, 'casca', ['o șapcă', 'o bentiță'], 'Casca ne apără capul la căderi și lovituri.'),
    // mediu
    e('La câte puncte se câștigă un set la tenisul de masă?', null, 'unsprezece', ['cinci', 'treizeci'], 'Setul se câștigă la unsprezece puncte, cu cel puțin două puncte diferență.'),
    e('La tenis, după cincisprezece și treizeci urmează...', null, 'patruzeci', ['patruzeci și cinci', 'șaizeci'], 'Scorul la tenis este cincisprezece, treizeci, patruzeci, apoi ghem.'),
    e('Pe barcă sau pe caiac purtăm...', null, 'vestă de salvare', ['geacă de iarnă', 'cască de schi'], 'Pe apă purtăm vestă de salvare și suntem mereu cu un adult.'),
    // de gândire
    e('La rugby, un coleg e în fața ta, mai aproape de țintă. Îi poți pasa cu mâna?', null, 'nu, doar înapoi sau lateral', ['da, oricând', 'da, dacă strig'], 'La rugby pasa cu mâna nu merge niciodată înainte, doar înapoi sau lateral.'),
    e('Gheața de pe lac pare groasă. Patinezi pe ea?', null, 'nu, merg la patinoar', ['da, pe margine', 'da, dacă e soare'], 'Gheața de pe lacuri și râuri se poate rupe oricând. Patinăm doar pe patinoare amenajate.'),
  ];
}
