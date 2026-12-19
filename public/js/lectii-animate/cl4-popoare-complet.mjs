// Istorie, clasa a IV-a (varianta Completă): Popoare de ieri și de astăzi, pe larg. Popor și minoritate națională; harta
// simplificată a Europei și punctele cardinale; popoare din Antichitate: dacii, grecii (Jocurile Olimpice, cetățile de la
// Marea Neagră), romanii (legenda lui Romulus și Remus, drumuri, apeducte, latina, Saturnaliile), galii (și francezii);
// slavii, ungurii (Câmpia Panonică), turcii (Constantinopol – Istanbul, 1453); exersăm: direcții pe hartă, familii de limbi
// (romanice, slave, maghiara), alfabetul chirilic; capcane (stereotipul, popor și țară, popoarele de ieri și urmașii lor,
// „ciudat” față de „diferit” – Slava sârbilor); aplicăm: fișa unui popor (bulgarii), cuvinte împrumutate în română (slave,
// turcești, maghiare, germane, franceze), bradul de Crăciun. Varianta De bază: cl4-popoare. Profesor: Clepsi.
import { FINAL, cu, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-popoare-complet', baza: 'cl4-popoare', titlu: 'Popoare de ieri și de astăzi', icon: '🌍', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-popoare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

// harta simplificată a Europei (fundal): uscat, Oceanul Atlantic, Marea Mediterană, Marea Neagră
const svg = (corp) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 380" preserveAspectRatio="none">${corp}</svg>`)}`;
const FUND = {
  k: 'harta', m: 600, h: 380, x: 312, y: 202,
  img: svg('<rect width="600" height="380" rx="14" fill="#fef3c7"/>'
    + '<path d="M0 0 H55 L35 120 L70 230 L25 380 H0 Z" fill="#bfdbfe"/>'
    + '<path d="M60 380 L120 345 L200 360 L250 332 L300 350 L330 342 L360 362 L420 350 L470 360 L600 362 V380 Z" fill="#bfdbfe"/>'
    + '<ellipse cx="535" cy="215" rx="48" ry="30" fill="#93c5fd"/>'
    + '<text x="535" y="220" font-size="13" font-family="Arial" text-anchor="middle" fill="#1e3a8a">Marea Neagră</text>'
    + '<text x="22" y="250" font-size="12" font-family="Arial" fill="#1e3a8a" transform="rotate(-90 22 250)">Oceanul Atlantic</text>'
    + '<text x="250" y="374" font-size="12" font-family="Arial" fill="#1e3a8a">Marea Mediterană</text>'),
};
const NORD = { k: 'nord', w: 'N ⬆', x: 592, y: 40, m: 18, c: '#1e3a8a' };
const tara = (k, w, x, y, bg = '#ffffff') => et(k, w, x, y, bg, 16);
const HARTA = [
  FUND, NORD,
  tara('fr', 'Franța', 110, 170), tara('de', 'Germania', 230, 105), tara('it', 'Italia', 235, 285), tara('hu', 'Ungaria', 320, 150),
  tara('ro', 'România', 440, 180, '#fde68a'), tara('rs', 'Serbia', 335, 240), tara('bg', 'Bulgaria', 450, 265), tara('gr', 'Grecia', 380, 330),
  tara('tr', 'Turcia', 548, 305), tara('ru', 'Rusia', 510, 60),
];
const PUNCTE = [
  ...HARTA,
  et('pc1', 'N: sus', 312, 30, '#e5e7eb', 14), et('pc2', 'S: jos', 160, 365, '#e5e7eb', 14), et('pc3', 'V: stânga', 70, 90, '#e5e7eb', 14), et('pc4', 'E: dreapta', 575, 140, '#e5e7eb', 14),
];
const START = [ob('p0', '🌍', 'Europa', 312, 150, 140)];
const VECINI = [ob('v1', '🧒', 'colega: vorbește maghiara acasă', 180, 150, 90), ob('v2', '🧑', 'vecinul: venit din Bulgaria', 440, 150, 90)];
const POPOR = [
  ob('po1', '🗣️', 'limbă', 90, 130, 70), ob('po2', '📜', 'istorie', 240, 130, 70), ob('po3', '🎉', 'tradiții', 390, 130, 70), ob('po4', '⛪', 'credințe', 540, 130, 70),
  et('po5', 'POPOR: oameni legați prin limbă, istorie, tradiții', 312, 300, '#fde68a', 18),
];
const MINORITATE = [
  et('mi0', 'MINORITATE NAȚIONALĂ', 312, 60, '#fde68a', 24),
  et('mi1', 'maghiarii, romii, germanii, turcii din România', 312, 150, '#ffffff', 18),
  et('mi2', 'românii din Serbia sau din Ungaria', 312, 220, '#ffffff', 18),
  et('mi3', 'cetățeni ai țării în care trăiesc', 312, 310, '#bbf7d0', 19),
];
const DACI = [ob('d1', '🌾', 'agricultori', 112, 140, 84), ob('d2', '🐑', 'păstori', 312, 140, 84), ob('d3', '⚒️', 'meșteri: fier, aur, argint', 512, 140, 84), et('d4', 'DACII: zeul lor, Zalmoxis', 312, 300, '#fde68a', 20)];
const GRECI = [
  ob('g1', '⛵', 'corăbieri, negustori', 112, 130, 80), ob('g2', '🏺', 'olari', 312, 130, 80), ob('g3', '🏅', 'Jocurile Olimpice, la Olimpia', 512, 130, 80),
  et('g4', 'la Marea Neagră: Histria, Tomis, Callatis', 312, 300, '#bfdbfe', 18),
];
const LEGENDA = [
  ob('lg1', '🐺', 'lupoaica', 200, 140, 100), ob('lg2', '👶', 'Romulus și Remus', 420, 150, 80),
  et('lg3', 'LEGENDĂ: Roma, întemeiată în 753 î.Hr.', 312, 300, '#fecaca', 19),
];
const ROMANI = [
  ob('r1', '🛣️', 'drumuri', 90, 130, 70), ob('r2', '🌉', 'poduri', 240, 130, 70), ob('r3', '💧', 'apeducte', 390, 130, 70), ob('r4', '🎁', 'Saturnaliile, în decembrie', 540, 130, 70),
  et('r5', 'limba romanilor: LATINA', 312, 300, '#fde68a', 20),
];
const GALI = [
  ob('l1', '🌾', 'agricultori', 150, 130, 80), ob('l2', '⚒️', 'meșteri în metale', 312, 130, 80), ob('l3', '🏛️', 'cuceriți de Iulius Cezar', 474, 130, 80),
  et('l4', 'gali + romani + franci ➜ francezii', 312, 300, '#fde68a', 19),
];
const MISCARI = [
  et('mm1', 'SLAVII: din răsăritul Europei, și la sud de Dunăre', 312, 80, '#ffffff', 17),
  et('mm2', 'secolele al VI-lea și al VII-lea', 312, 130, '#e5e7eb', 16),
  et('mm3', 'UNGURII: din răsărit, în Câmpia Panonică', 312, 220, '#ffffff', 17),
  et('mm4', 'acum peste 1 100 de ani', 312, 270, '#e5e7eb', 16),
];
const TURCI = [ob('tc1', '🧭', 'strămoșii: din Asia', 170, 140, 90), ob('tc2', '🕌', 'Istanbul, fostul Constantinopol', 450, 140, 90), et('tc3', '1453: turcii otomani cuceresc Constantinopolul', 312, 300, '#fde68a', 18)];
const LIMBI = [
  et('lb1', 'ROMANICE: română, italiană, franceză, spaniolă, portugheză', 312, 70, '#fde68a', 16),
  et('lb2', 'SLAVE: rusă, ucraineană, poloneză, sârbă, bulgară', 312, 160, '#bfdbfe', 16),
  et('lb3', 'MAGHIARA: altă familie de limbi', 312, 250, '#bbf7d0', 16),
  et('lb4', 'limbile se grupează în familii', 312, 340, '#e5e7eb', 18),
];
const CHIRILIC = [
  et('ch1', 'София = Sofia', 312, 70, '#ffffff', 24), et('ch2', 'Москва = Moscova', 312, 150, '#ffffff', 24), et('ch3', 'Београд = Belgrad', 312, 230, '#ffffff', 24),
  et('ch4', 'alfabetul chirilic', 312, 320, '#fde68a', 22),
];
const STEREOTIP = [
  { ...et('st1', '„Toți cei din poporul X sunt...”', 312, 70, '#fecaca', 20), tai: true },
  ob('st2', '👧', '', 200, 180, 70), ob('st3', '🧑', '', 312, 180, 70), ob('st4', '👦', '', 424, 180, 70),
  et('st5', 'fiecare om este diferit', 312, 310, '#bbf7d0', 22),
];
const TARA = [
  et('ta1', 'românii: în România, în Republica Moldova', 312, 80, '#fde68a', 18), et('ta2', 'și în multe alte țări ale lumii', 312, 140, '#fde68a', 18),
  et('ta3', 'în România: oameni din multe popoare', 312, 240, '#bbf7d0', 18), et('ta4', 'cetățeni ai aceleiași țări', 312, 300, '#bbf7d0', 18),
];
const URMASI = [
  et('um1', 'daci + romani ➜ românii', 312, 100, '#fde68a', 22), et('um2', 'gali + romani + franci ➜ francezii', 312, 180, '#fde68a', 22),
  et('um3', 'ne-au lăsat: limba, obiceiuri, locuri', 312, 300, '#bbf7d0', 20),
];
const SLAVA = [ob('sl1', '🕯️', 'Slava: sfântul ocrotitor al familiei', 180, 140, 90), ob('sl2', '🌟', 'colindul, la noi', 440, 140, 90), et('sl3', 'nu „ciudat”, ci diferit și interesant', 312, 300, '#bbf7d0', 19)];
const FISA_GOL = coloanaCuv([['f1', 'Unde trăiește?'], ['f2', 'Ce limbă vorbește?'], ['f3', 'Ce ocupații are?'], ['f4', 'Ce tradiții și sărbători are?']], 70, { m: 20, bg: '#fffbea' }, 75);
const FISA = [
  et('ft', 'FIȘA: BULGARII', 312, 35, '#fde68a', 20),
  ...coloanaCuv([['f1', 'Bulgaria, la sud de Dunăre; capitala Sofia'], ['f2', 'bulgara: limbă slavă, alfabet chirilic'], ['f3', 'ca la orice popor: tot felul de meserii'], ['f4', '1 martie: martenița, ca mărțișorul nostru']], 100, { m: 17, bg: '#ffffff' }, 72),
];
const CUVINTE = [
  et('cv1', 'din slavă: prieten, a iubi', 312, 55, '#ffffff', 18), et('cv2', 'din turcă: cafea, ciorbă', 312, 120, '#ffffff', 18),
  et('cv3', 'din maghiară: oraș', 312, 185, '#ffffff', 18), et('cv4', 'din germană: cartof, chelner', 312, 250, '#ffffff', 18), et('cv5', 'din franceză: birou, șofer', 312, 315, '#ffffff', 18),
];
const BRAD = [ob('b1', '🎄', 'bradul împodobit', 200, 140, 100), ob('b2', '🌍', 'răspândit în toată lumea', 430, 140, 100), et('b3', 'obiceiul vine din ținuturile germane', 312, 300, '#fde68a', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi și țin minte trecutul. Azi facem un tur al Europei prin timp: cunoaștem popoare de demult și popoare de azi, aflăm unde trăiesc, cu ce se ocupă și cum sărbătoresc.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Colega mea de bancă vorbește acasă maghiara, iar vecinul nostru a venit din Bulgaria. Suntem din popoare diferite?', s: { obiecte: VECINI } },
  { c: 'B', poza: 'arata', t: 'Se poate! Un popor este o comunitate mare de oameni legați prin limbă, istorie, tradiții și, adesea, credințe. Oameni din popoare diferite pot fi colegi, vecini și prieteni buni.', s: { obiecte: POPOR } },
  { c: 'B', poza: 'arata', t: 'În România trăiesc românii, dar și maghiari, romi, ucraineni, germani, turci, tătari, sârbi, bulgari și alții. Ei formează minorități naționale. La fel, românii care trăiesc în Serbia sau în Ungaria sunt acolo o minoritate. Toți sunt cetățeni ai țării în care trăiesc.', s: { obiecte: MINORITATE } },
  { c: 'B', q: { text: 'Ce îi leagă, de obicei, pe oamenii unui popor?', var: ['limba și istoria', 'culoarea ochilor', 'înălțimea'], corect: 'limba și istoria', bine: 'Corect! Limba, istoria și tradițiile îi leagă pe oamenii unui popor, nu felul în care arată.', rau: 'Felul în care arată oamenii nu contează. Un popor e legat prin limbă, istorie și tradiții.' }, s: { obiecte: cu(POPOR, ['po1', 'po2'], { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca să așezăm popoarele pe hartă, folosim punctele cardinale. Nordul este sus, sudul jos, vestul la stânga, estul la dreapta. România se află în sud-estul Europei și are ieșire la Marea Neagră.', s: { obiecte: PUNCTE } },
  { c: 'B', poza: 'arata', t: 'Pornim în Antichitate. Pe pământul de azi al României trăiau dacii: agricultori, păstori și meșteri pricepuți în lucrul fierului, al aurului și al argintului. Zeul lor cel mai important era Zalmoxis.', s: { obiecte: DACI } },
  { c: 'B', poza: 'arata', t: 'La sud, grecii antici erau corăbieri, negustori și olari. La Olimpia, în cinstea zeului Zeus, organizau Jocurile Olimpice. Pe țărmul Mării Negre au întemeiat orașele Histria, Tomis, azi Constanța, și Callatis, azi Mangalia.', s: { obiecte: GRECI } },
  { c: 'B', poza: 'arata', t: 'Romanii au pornit din orașul Roma. O legendă spune că Roma a fost întemeiată de doi frați gemeni, Romulus și Remus, crescuți de o lupoaică, în anul șapte sute cincizeci și trei înainte de Hristos. Este o legendă, nu un fapt dovedit.', s: { obiecte: LEGENDA } },
  { c: 'B', poza: 'arata', t: 'Romanii au fost constructori iscusiți de drumuri, poduri și apeducte, adică poduri pe care curgea apa spre orașe. Limba lor, latina, s-a răspândit în tot imperiul. În decembrie sărbătoreau Saturnaliile, cu ospețe și daruri.', s: { obiecte: ROMANI } },
  { c: 'B', poza: 'arata', t: 'În vest, pe teritoriul Franței de azi, trăiau galii, agricultori și meșteri în lucrul metalelor. Au fost cuceriți de romanii conduși de Iulius Cezar. Din galii, romanii și, mai târziu, francii, s-a format poporul francez.', s: { obiecte: GALI } },
  { c: 'B', q: { text: 'Care poveste despre Roma este o legendă?', var: ['lupoaica și gemenii', 'drumurile romane', 'limba latină'], corect: 'lupoaica și gemenii', bine: 'Bravo! Drumurile și limba latină sunt fapte dovedite. Povestea lupoaicei este o legendă.', rau: 'Drumurile romane se văd și azi, iar latina e scrisă în multe documente. Povestea gemenilor crescuți de lupoaică este o legendă.' }, s: { obiecte: cu(LEGENDA, 'lg3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai târziu, popoarele s-au mișcat mult prin Europa. Slavii, veniți din răsăritul Europei, s-au așezat și la sud de Dunăre, în secolele al șaselea și al șaptelea. Ungurii au venit din răsărit și s-au așezat în Câmpia Panonică, acum mai bine de o mie o sută de ani.', s: { obiecte: MISCARI } },
  { c: 'B', poza: 'arata', t: 'Strămoșii turcilor au venit din Asia. Turcii otomani au întemeiat un imperiu mare, iar în anul o mie patru sute cincizeci și trei au cucerit orașul Constantinopol. Azi, orașul se numește Istanbul.', s: { obiecte: TURCI } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum le așezi tu pe hartă. Privește unde e România, apoi unde e Franța. În ce direcție se află Franța față de noi?', s: { obiecte: cu(HARTA, 'fr', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'La vest! E în stânga hărții, departe, lângă ocean.' },
  { c: 'B', poza: 'bucuros', t: 'Corect! Rusia, cea mai întinsă țară din lume, este la nord-est de noi. Ungaria este la vest, iar Turcia, la sud de Marea Neagră.', s: { obiecte: cu(HARTA, ['ru', 'hu', 'tr'], { lumina: true }) } },
  { c: 'B', q: { text: 'În ce direcție se află Bulgaria față de România?', var: ['la sud', 'la nord', 'la vest'], corect: 'la sud', bine: 'Bravo! Bulgaria este la sud, iar Dunărea curge între cele două țări.', rau: 'Pe hartă, Bulgaria este sub România, deci la sud. Dunărea le desparte.' }, s: { obiecte: cu(HARTA, ['bg', 'ro'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și limbile se grupează în familii. Româna, italiana, franceza, spaniola și portugheza vin din latină: sunt limbi romanice. Rusa, ucraineana, poloneza, sârba și bulgara sunt limbi slave. Maghiara face parte din altă familie.', s: { obiecte: LIMBI } },
  { c: 'B', q: { text: 'Care limbă este romanică, la fel ca româna?', var: ['italiana', 'rusa', 'maghiara'], corect: 'italiana', bine: 'Corect! Italiana vine tot din latină, ca și româna.', rau: 'Rusa e o limbă slavă, iar maghiara face parte din altă familie. Italiana vine din latină, ca româna.' }, s: { obiecte: cu(LIMBI, 'lb1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Rușii și bulgarii scriu cu alfabetul chirilic, cu alte litere decât ale noastre, iar sârbii folosesc și alfabetul chirilic, și pe cel latin. Acum mai bine de o sută cincizeci de ani, și limba română se scria cu litere chirilice.', s: { obiecte: CHIRILIC } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană este stereotipul. Un stereotip este o idee grăbită despre un popor întreg: toți cei de acolo sunt așa sau altfel. Nu este adevărat. În orice popor, fiecare om este diferit.', s: { obiecte: STEREOTIP } },
  { c: 'B', q: { text: 'Care propoziție este corectă?', var: ['fiecare om e diferit', 'toți sunt la fel', 'un popor e mai bun'], corect: 'fiecare om e diferit', bine: 'Bravo! Nu judecăm un om după poporul din care face parte.', rau: 'Oamenii unui popor nu sunt toți la fel, iar niciun popor nu e mai bun decât altul. Fiecare om este diferit.' }, s: { obiecte: cu(STEREOTIP, 'st5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să credem că un popor trăiește doar într-o singură țară. Românii trăiesc în România, în Republica Moldova, unde limba oficială este tot româna, și în multe alte țări. Iar în România trăiesc oameni din multe popoare, cetățeni ai aceleiași țări.', s: { obiecte: TARA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să credem că popoarele de ieri au dispărut fără urmă. Dacii și romanii nu mai există azi ca popoare, dar din ei s-a format poporul român. Ne-au lăsat limba, obiceiuri și locuri pe care le putem vizita.', s: { obiecte: URMASI } },
  { c: 'B', q: { text: 'Ce ne-au lăsat nouă romanii?', var: ['baza limbii române', 'Jocurile Olimpice', 'alfabetul chirilic'], corect: 'baza limbii române', bine: 'Corect! Limba română vine din latina romanilor. Jocurile Olimpice sunt o moștenire a grecilor.', rau: 'Jocurile Olimpice vin de la greci, iar alfabetul chirilic de la slavi. Romanii ne-au lăsat latina, din care vine româna.' }, s: { obiecte: cu(URMASI, 'um1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: să spunem că tradiția altui popor e ciudată. Pentru un copil sârb, Slava, ziua sfântului ocrotitor al familiei, e la fel de firească precum e pentru tine colindul. Nu spunem ciudat, spunem diferit și interesant.', s: { obiecte: SLAVA } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum faci fișa unui popor, ca un adevărat istoric. Fișa are patru rubrici: unde trăiește poporul, ce limbă vorbește, ce ocupații are și ce tradiții și sărbători are.', s: { obiecte: FISA_GOL } },
  { c: 'B', poza: 'arata', t: 'Iată fișa bulgarilor. Trăiesc în Bulgaria, la sud de Dunăre, iar capitala lor este Sofia. Vorbesc bulgara, o limbă slavă scrisă cu litere chirilice. Ca și noi, pe întâi martie dăruiesc martenițe, iar ca meserii, au de toate, ca orice popor de azi.', s: { obiecte: FISA } },
  { c: 'B', q: { text: 'Cum se numește capitala Bulgariei?', var: ['Sofia', 'Budapesta', 'Belgrad'], corect: 'Sofia', bine: 'Bravo! Sofia este capitala Bulgariei. Budapesta e capitala Ungariei, iar Belgrad, a Serbiei.', rau: 'Capitala Bulgariei este Sofia. Budapesta este capitala Ungariei, iar Belgrad, a Serbiei.' }, s: { obiecte: cu(FISA, 'f1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Popoarele cu care am trăit aproape au lăsat urme chiar în limba noastră. De la slavi avem cuvinte ca prieten și a iubi, de la turci cafea și ciorbă, de la maghiari oraș, de la germani cartof și chelner, iar de la francezi birou și șofer.', s: { obiecte: CUVINTE } },
  { c: 'B', q: { text: 'Din ce limbă am împrumutat cuvântul „cafea”?', rostit: 'Din ce limbă am împrumutat cuvântul cafea?', var: ['din turcă', 'din franceză', 'din latină'], corect: 'din turcă', bine: 'Corect! Cuvântul cafea a venit în română din limba turcă, la fel ca ciorbă.', rau: 'Cafea și ciorbă sunt cuvinte venite în română din limba turcă.' }, s: { obiecte: cu(CUVINTE, 'cv2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și obiceiurile călătoresc. Bradul de Crăciun împodobit s-a răspândit din ținuturile germane în toată lumea, inclusiv la noi. Așa se îmbogățesc popoarele unele pe altele.', s: { obiecte: BRAD } },
  { c: 'C', poza: 'bucuros', t: 'Atunci, la serbarea clasei, fiecare poate prezenta câte o tradiție a altui popor!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre popoarele de ieri și de astăzi.', s: { obiecte: [], card: { titlu: '⭐ Popoare de ieri și de astăzi', randuri: ['Popor: oameni legați prin limbă, istorie, tradiții.', 'Ieri: dacii, grecii, romanii, galii, slavii.', 'Limbi romanice: româna, italiana, franceza.', 'Popoarele își împrumută cuvinte și obiceiuri.', 'Fără stereotipuri: fiecare om e diferit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Un popor are o limbă, o istorie și tradiții comune. Le privim pe toate cu respect, fără stereotipuri.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numea limba romanilor?', null, 'latina', ['greaca', 'maghiara'], 'Romanii vorbeau latina. Din ea vine limba română.'),
    b('Unde se află Franța față de România?', null, 'la vest', ['la est', 'la sud'], 'Pe hartă, Franța este în stânga, adică la vest de România.'),
    b('Ce tradiție au în comun românii și bulgarii?', null, 'mărțișorul', ['Bairamul', 'Slava'], 'Pe întâi martie, românii și bulgarii dăruiesc șnurul alb și roșu.'),
    // mediu
    e('Vechiul oraș grecesc Tomis se numește azi:', null, 'Constanța', ['Mangalia', 'Tulcea'], 'Tomis este Constanța de azi, iar Callatis este Mangalia.'),
    e('Care dintre acestea este o limbă slavă?', null, 'bulgara', ['franceza', 'maghiara'], 'Bulgara, sârba și rusa sunt limbi slave.'),
    e('Cine sunt, după legendă, întemeietorii Romei?', null, 'Romulus și Remus', ['Burebista și Decebal', 'Zeus și Zalmoxis'], 'Legenda spune că frații gemeni Romulus și Remus au fost crescuți de o lupoaică.'),
    // de gândire
    e('Cineva spune: toți cei din poporul acela sunt la fel. Ce greșeală face?', null, 'un stereotip', ['o legendă', 'un împrumut'], 'Stereotipul este o idee grăbită despre un popor întreg. Fiecare om este diferit.'),
    e('Cuvântul „oraș” l-am împrumutat de la:', 'Cuvântul oraș l-am împrumutat de la:', 'maghiari', ['francezi', 'romani'], 'Cuvântul oraș a venit în română din limba maghiară.'),
  ];
}
