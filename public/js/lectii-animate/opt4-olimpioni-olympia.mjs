// Opțional „Viitorii olimpioni”, clasa a IV-a: Grecia antică și Olympia – simbolul apartenenței grecilor la același
// neam; localizarea sanctuarului (Peloponez, Elida, râurile Alfeu și Cladeos); monumentele religioase (Templul lui Zeus,
// Templul Herei, tezaurele) și civice (Buleuterionul, Pritaneul, Leonidaionul); complexul atletic (stadionul,
// gimnaziul, palestra, hipodromul). Profesor: Iepu.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt4-olimpioni-olympia', titlu: 'Grecia antică și Olympia', icon: '🏛️', clasa: 4, materie: 'viitorii-olimpioni', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-viitorii-olimpioni-olympia'] };
export const CAPITOLE = ['Pornim', 'Unde e Olympia', 'Templele', 'Clădirile sportive', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const CETATI = [
  et('c1', 'Atena', 120, 80, '#bfdbfe', 22), et('c2', 'Sparta', 312, 80, '#fecaca', 22), et('c3', 'Corint', 504, 80, '#bbf7d0', 22),
  ob('olympia', '🏛️', 'Olympia: Jocurile tuturor grecilor', 312, 210, 100),
  et('ac', 'aceeași limbă · aceiași zei · aceleași Jocuri', 312, 330, '#fde68a', 20),
];
const HARTA = [
  ob('munte', '⛰️', 'dealul lui Cronos', 150, 100, 80),
  ob('olympia', '🏛️', 'Olympia', 312, 170, 90),
  ob('rau1', '🌊', 'râul Alfeu', 470, 250, 70),
  ob('rau2', '💧', 'râul Cladeos', 150, 260, 60),
  et('loc', 'Peloponez · ținutul Elida · sudul Greciei', 312, 350, '#bbf7d0', 20),
];
const TEMPLE = [
  ob('zeus', '🏛️', 'Templul lui Zeus', 150, 120, 90),
  ob('hera', '🏛️', 'Templul Herei', 470, 120, 70),
  ob('statuie', '🗿', 'statuia lui Zeus: o minune a lumii', 150, 270, 70),
  ob('tez', '🏠', 'tezaurele cetăților', 470, 270, 60),
];
const CIVICE = [
  ob('bul', '🏛️', 'Buleuterionul: jurământul', 120, 160, 70),
  ob('prit', '🔥', 'Pritaneul: focul și ospățul', 312, 160, 70),
  ob('leo', '🛏️', 'Leonidaionul: casa oaspeților', 504, 160, 70),
];
const SPORT = [
  ob('stad', '🏟️', 'stadionul: cca 192 m', 120, 110, 80),
  ob('tun', '🚪', 'tunelul de intrare', 312, 110, 70),
  ob('hipo', '🐎', 'hipodromul: cai și care', 504, 110, 70),
  ob('gim', '🏃', 'gimnaziul: alergare, aruncări', 200, 270, 70),
  ob('pal', '🤼', 'palestra: lupte, sărituri', 430, 270, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi vizităm Olympia, locul unde s-au născut Jocurile Olimpice. Hai să vedem unde se află și ce clădiri avea.', s: { obiecte: [ob('ol', '🏛️', 'Olympia', 312, 170, 130)] } },
  { c: 'B', poza: 'arata', t: 'În Grecia antică nu exista o singură țară, ci multe cetăți: Atena, Sparta, Corint și altele. Fiecare avea legile și conducătorii ei. Dar toți grecii vorbeau aceeași limbă, se rugau acelorași zei și veneau la aceleași Jocuri.', s: { obiecte: CETATI } },
  { c: 'B', poza: 'arata', t: 'De aceea, Olympia era un simbol: aici grecii din toate cetățile simțeau că fac parte din același neam. Se numeau pe ei înșiși eleni.', s: { obiecte: cu(CETATI, ['olympia', 'ac'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce era Olympia un simbol pentru toți grecii?', var: ['acolo se adunau grecii din toate cetățile', 'era capitala Greciei', 'acolo locuia regele tuturor grecilor'], corect: 'acolo se adunau grecii din toate cetățile', bine: 'Corect! La Olympia, toate cetățile se simțeau un singur neam.', rau: 'Grecia antică nu avea o capitală și nici un singur rege. La Olympia se adunau grecii din toate cetățile.' } },

  // Unde e Olympia
  { cap: 1, c: 'B', poza: 'arata', t: 'Olympia se află în sudul Greciei, în peninsula Peloponez, în ținutul numit Elida. Este o vale verde, la poalele dealului lui Cronos, acolo unde se întâlnesc două râuri: Alfeu și Cladeos.', s: { obiecte: HARTA } },
  { c: 'B', poza: 'arata', t: 'Olympia nu era un oraș cu case și străzi. Era un sanctuar, adică un loc sfânt, închinat zeilor. În mijloc se afla un crâng sacru, Altis, cu temple și altare.', s: { obiecte: cu(HARTA, 'olympia', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Un sanctuar... adică un loc pentru zei, nu pentru case!' },
  { c: 'B', q: { text: 'În ce parte a Greciei se află Olympia?', var: ['în sud, în Peloponez', 'în nord, lângă munții Olimp', 'pe o insulă din mijlocul mării'], corect: 'în sud, în Peloponez', bine: 'Bravo! Olympia e în sudul Greciei, în Peloponez.', rau: 'Atenție: muntele Olimp e în nord, dar Olympia e în sud, în peninsula Peloponez.' }, s: { obiecte: cu(HARTA, 'loc', { lumina: true }) } },

  // Templele
  { cap: 2, c: 'B', poza: 'arata', t: 'Cel mai mare monument era Templul lui Zeus. Înăuntru stătea o statuie uriașă a zeului, așezat pe tron, făcută de sculptorul Fidias din aur și fildeș. Era atât de frumoasă, încât a fost socotită una dintre cele șapte minuni ale lumii antice.', s: { obiecte: cu(TEMPLE, ['zeus', 'statuie'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai vechi este Templul Herei, soția lui Zeus. Astăzi, chiar în fața lui se aprinde flacăra olimpică pentru fiecare ediție a Jocurilor. Lângă el se înșiruiau tezaurele, mici clădiri ale cetăților, în care se păstrau darurile aduse zeilor.', s: { obiecte: cu(TEMPLE, ['hera', 'tez'], { lumina: true }) } },
  { c: 'B', q: { text: 'Statuia lui Zeus din Olympia era socotită...', var: ['una dintre cele șapte minuni ale lumii antice', 'cea mai mică statuie din Grecia', 'o statuie de lemn fără valoare'], corect: 'una dintre cele șapte minuni ale lumii antice', bine: 'Corect! Statuia de aur și fildeș era o minune a lumii.', rau: 'Statuia lui Zeus, de aur și fildeș, era una dintre cele șapte minuni ale lumii antice.' } },
  { c: 'B', q: { text: 'În fața cărui templu se aprinde astăzi flacăra olimpică?', var: ['Templul Herei', 'Templul lui Zeus', 'un templu din Atena'], corect: 'Templul Herei', bine: 'Bravo! Flacăra se aprinde în fața Templului Herei, la Olympia.', rau: 'Flacăra olimpică se aprinde la Olympia, în fața Templului Herei.' }, s: { obiecte: cu(TEMPLE, 'hera', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Erau și clădiri civice, pentru organizarea Jocurilor. În Buleuterion se aduna consiliul, iar sportivii jurau acolo, în fața statuii lui Zeus, că vor concura cinstit. În Pritaneu ardea un foc fără oprire, iar câștigătorii erau poftiți la un ospăț. Leonidaionul era casa oaspeților de seamă.', s: { obiecte: CIVICE } },

  // Clădirile sportive
  { cap: 3, c: 'B', poza: 'arata', t: 'Și acum, locurile sportive! Stadionul avea o pistă de pământ lungă de aproximativ 192 de metri. Spectatorii stăteau pe pantele de iarbă din jur, zeci de mii de oameni. Sportivii intrau printr-un tunel boltit, care se vede și azi.', s: { obiecte: cu(SPORT, ['stad', 'tun'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pentru antrenament erau gimnaziul, cu o pistă acoperită pentru alergare și loc pentru aruncarea discului și a suliței, și palestra, o curte pătrată pentru lupte și sărituri. Cursele de cai și de care se țineau la hipodrom.', s: { obiecte: SPORT } },
  { c: 'B', q: { text: 'Unde se antrenau luptătorii la Olympia?', var: ['în palestră', 'la hipodrom', 'în Templul Herei'], corect: 'în palestră', bine: 'Corect! Palestra era curtea pentru lupte și sărituri.', rau: 'Hipodromul era pentru cai, iar templele pentru zei. Luptătorii se antrenau în palestră.' }, s: { obiecte: cu(SPORT, 'pal', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și se mai vede ceva din toate acestea astăzi?' },
  { c: 'B', poza: 'arata', t: 'Da! Arheologii au scos la lumină ruinele: coloane, ziduri, tunelul și pista stadionului. Astăzi, Olympia este un complex arheologic ocrotit, din patrimoniul întregii lumi, și o vizitează oameni din toate țările.', s: { obiecte: [ob('col', '🏛️', 'coloane și ziduri', 170, 160, 90), ob('lume', '🌍', 'patrimoniul lumii', 450, 160, 90)] } },
  { c: 'B', q: { text: 'Ce era hipodromul de la Olympia?', var: ['locul curselor de cai și de care', 'casa oaspeților', 'un templu al lui Zeus'], corect: 'locul curselor de cai și de care', bine: 'Bravo! La hipodrom concurau caii și carele.', rau: 'Casa oaspeților era Leonidaionul. Hipodromul era locul curselor de cai și de care.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre Olympia.', s: { obiecte: [], card: { titlu: '⭐ Grecia antică și Olympia', randuri: ['Olympia: în sudul Greciei, în Peloponez, lângă râul Alfeu', 'Un sanctuar, nu un oraș: simbolul tuturor grecilor', 'Templul lui Zeus, cu statuia, minune a lumii', 'Flacăra se aprinde azi la Templul Herei', 'Stadionul, gimnaziul, palestra și hipodromul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Olympia e un sanctuar din sudul Greciei, în Peloponez. Avea Templul lui Zeus, Templul Herei, stadionul, gimnaziul, palestra și hipodromul.' });
  return [
    e('Olympia era...', 'un sanctuar, un loc sfânt', ['un oraș mare cu multe case', 'un port la mare']),
    e('Olympia se află în peninsula...', 'Peloponez', ['Balcanică', 'Italică']),
    e('Statuia lui Zeus era făcută din...', 'aur și fildeș', ['lemn și paie', 'plastic']),
    e('Lungimea stadionului de la Olympia era de aproximativ...', '192 de metri', ['20 de metri', '2 kilometri']),
    e('Unde jurau sportivii că vor concura cinstit?', 'în Buleuterion', ['la hipodrom', 'pe râul Alfeu']),
    e('Grecii din toate cetățile vorbeau...', 'aceeași limbă', ['limbi diferite, fără legătură', 'doar latina']),
  ];
}
