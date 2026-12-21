// Istorie, clasa a IV-a (varianta Integrală): Popoare de ieri și de astăzi — toată lecția de la școală, spusă concis.
// Ce știm deja: popor, ocupație, tradiție, obicei, sărbătoare; harta Europei și punctele cardinale; popoare de ieri și
// popoare de azi. Popoare din Antichitate: dacii (Sarmizegetusa, Zalmoxis), grecii (Jocurile Olimpice; Histria, Tomis,
// Callatis), romanii (legenda lui Romulus și Remus, drumuri, apeducte, latina, Traian), galii (Iulius Cezar). Popoare
// venite mai târziu: slavii (secolele VI – VII), ungurii (Câmpia Panonică), turcii (Constantinopol – Istanbul, 1453).
// Popoare de azi: bulgarii (martenița), sârbii (Slava), ungurii (ceardașul), rușii (matrioșka), germanii (bradul de
// Crăciun), francezii (din gali, romani și franci), turcii (Ankara). Românii și minoritățile naționale (sașii, șvabii).
// Exersăm: direcții pe hartă, familii de limbi, cuvinte împrumutate. Capcane: stereotipul, popor și țară, popoarele de
// ieri și urmașii lor, „ciudat” față de „diferit”. Varianta De bază: cl4-popoare. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-popoare-integral', baza: 'cl4-popoare', titlu: 'Popoare de ieri și de astăzi', icon: '🌍', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-popoare'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Popoare din Antichitate', 'Popoare venite mai târziu', 'Vecinii noștri de azi', 'Alte popoare ale Europei', 'Românii și minoritățile', 'Exersăm împreună', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri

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

// Pornim și Ce știm deja
const VECINI = [ob('v1', '🧒', 'colega: vorbește maghiara acasă', 160, 150, 90), ob('v2', '🧑', 'vecinul: venit din Bulgaria', 464, 150, 90)];
const POPOR = [
  ob('po1', '🗣️', 'limbă', 90, 130, 70), ob('po2', '📜', 'istorie', 240, 130, 70), ob('po3', '🎉', 'tradiții', 390, 130, 70), ob('po4', '🏠', 'un loc al lor', 540, 130, 70),
  et('po5', 'POPOR: oameni legați prin limbă, istorie, tradiții', 312, 300, '#fde68a', 18),
];
const CUVINTE_LECTIE = [
  et('cl1', 'OCUPAȚIE: munca oamenilor (agricultură, negoț...)', 312, 60, '#ffffff', 17),
  et('cl2', 'OBICEI: ce se face mereu la fel, la un anumit moment', 312, 140, '#ffffff', 17),
  et('cl3', 'TRADIȚIE: obicei transmis din generație în generație', 312, 220, '#ffffff', 17),
  et('cl4', 'SĂRBĂTOARE: zi deosebită, cu obiceiuri speciale', 312, 300, '#bbf7d0', 17),
];
const IERI_AZI = [et('ia1', 'IERI: dacii, grecii antici, romanii, galii', 312, 100, '#fde68a', 19), et('ia2', 'AZI: românii, bulgarii, francezii, germanii...', 312, 180, '#bbf7d0', 19), et('ia3', 'unele popoare de azi s-au format din cele de ieri', 312, 290, '#fffbea', 17)];

// Popoare din Antichitate
const DACI = [ob('d1', '🌾', 'agricultori', 112, 130, 80), ob('d2', '🐑', 'păstori', 312, 130, 80), ob('d3', '⚒️', 'meșteri: fier, aur, argint', 512, 130, 80), et('d4', 'DACII: capitala Sarmizegetusa; zeul Zalmoxis', 312, 300, '#fde68a', 18)];
const GRECI = [
  ob('g1', '⛵', 'corăbieri, negustori', 112, 130, 80), ob('g2', '🫒', 'măslini și viță-de-vie', 312, 130, 80), ob('g3', '🏅', 'Jocurile Olimpice, la Olimpia', 512, 130, 80),
  et('g4', 'la Marea Neagră: Histria, Tomis, Callatis', 312, 300, '#bfdbfe', 18),
];
const LEGENDA = [ob('lg1', '🐺', 'lupoaica', 200, 140, 100), ob('lg2', '👶', 'Romulus și Remus', 420, 150, 80), et('lg3', 'LEGENDA întemeierii Romei', 312, 300, '#fecaca', 20)];
const ROMANI = [
  ob('r1', '🛣️', 'drumuri', 90, 130, 70), ob('r2', '🌉', 'poduri', 240, 130, 70), ob('r3', '💧', 'apeducte', 390, 130, 70), ob('r4', '🏛️', 'Traian cucerește Dacia', 540, 130, 70),
  et('r5', 'limba romanilor: LATINA', 312, 300, '#fde68a', 20),
];
const GALI = [ob('l1', '🌾', 'agricultori', 112, 130, 80), ob('l2', '⚒️', 'meșteri în metale', 312, 130, 80), ob('l3', '🏛️', 'cuceriți de Iulius Cezar', 512, 130, 80), et('l4', 'GALII: pe teritoriul Franței de azi', 312, 300, '#fde68a', 19)];

// Popoare venite mai târziu
const SLAVI = [et('sl1', 'SLAVII: din răsăritul Europei', 312, 70, '#ffffff', 19), et('sl2', 'și la sud de Dunăre: secolele al VI-lea – al VII-lea', 312, 140, '#e5e7eb', 16), ob('sl3', '🌾', 'agricultori', 200, 240, 70), ob('sl4', '🐄', 'crescători de animale', 424, 240, 70)];
const UNGURI = [ob('u1', '🐎', 'călăreți, crescători de cai', 160, 130, 90), ob('u2', '🌾', 'Câmpia Panonică', 464, 130, 90), et('u3', 'UNGURII: din răsărit, acum peste 1 100 de ani', 312, 300, '#fde68a', 18)];
const TURCI = [ob('tc1', '🧭', 'strămoșii: din Asia', 160, 140, 90), ob('tc2', '🕌', 'Istanbul, fostul Constantinopol', 464, 140, 90), et('tc3', '1453: turcii otomani cuceresc Constantinopolul', 312, 300, '#fde68a', 18)];

// Vecinii noștri de azi
const BULGARI = [ob('b1', '🇧🇬', 'Bulgaria, la sud', 112, 130, 76), ob('b2', '🏙️', 'capitala: Sofia', 312, 130, 76), ob('b3', '🧶', 'martenița, 1 martie', 512, 130, 76), et('b4', 'bulgara: limbă slavă, alfabet chirilic', 312, 290, '#fde68a', 19)];
const SARBI = [ob('sr1', '🇷🇸', 'Serbia, la sud-vest', 112, 130, 76), ob('sr2', '🏙️', 'capitala: Belgrad', 312, 130, 76), ob('sr3', '🕯️', 'Slava familiei', 512, 130, 76), et('sr4', 'sârba: limbă slavă', 312, 290, '#fde68a', 19)];
const UNGARIA = [ob('h1', '🇭🇺', 'Ungaria, la vest', 112, 130, 76), ob('h2', '🏙️', 'capitala: Budapesta', 312, 130, 76), ob('h3', '💃', 'dansul ceardaș', 512, 130, 76), et('h4', 'maghiara: altă familie de limbi', 312, 290, '#fde68a', 19)];

// Alte popoare ale Europei
const RUSI = [ob('ru1', '🇷🇺', 'cea mai întinsă țară', 112, 130, 76), ob('ru2', '🏙️', 'capitala: Moscova', 312, 130, 76), ob('ru3', '🪆', 'păpușile matrioșka', 512, 130, 76), et('ru4', 'rusa: limbă slavă, alfabet chirilic', 312, 290, '#fde68a', 19)];
const GERMANI = [ob('ge1', '🇩🇪', 'Germania', 112, 130, 76), ob('ge2', '🏙️', 'capitala: Berlin', 312, 130, 76), ob('ge3', '🎄', 'bradul de Crăciun', 512, 130, 76), et('ge4', 'bradul împodobit: din ținuturile germane', 312, 290, '#fde68a', 19)];
const FRANCEZI = [ob('fr1', '🇫🇷', 'Franța, la vest', 112, 130, 76), ob('fr2', '🏙️', 'capitala: Paris', 312, 130, 76), ob('fr3', '🎆', 'ziua națională: 14 iulie', 512, 130, 76), et('fr4', 'gali + romani + franci ➜ francezii', 312, 290, '#fde68a', 19)];
const TURCIA = [ob('tu1', '🇹🇷', 'Turcia, la sud de Marea Neagră', 160, 130, 90), ob('tu2', '🏙️', 'capitala: Ankara', 464, 130, 90), et('tu3', 'cel mai mare oraș: Istanbul', 312, 290, '#fde68a', 19)];

// Românii și minoritățile
const ROMANII = [
  ob('ro1', '🏙️', 'capitala: București', 90, 130, 66), ob('ro2', '🧶', 'mărțișorul', 240, 130, 66), ob('ro3', '👚', 'ia', 390, 130, 66), ob('ro4', '💃', 'hora', 540, 130, 66),
  et('ro5', 'daci + romani ➜ românii; limba română, din latină', 312, 260, '#fde68a', 17), et('ro6', '1 Decembrie: Ziua Națională a României', 312, 315, '#bbf7d0', 17),
];
const MINORITATE = [
  et('mi0', 'MINORITĂȚI NAȚIONALE în România', 312, 50, '#fde68a', 21),
  et('mi1', 'maghiari, romi, ucraineni, germani, turci,', 312, 120, '#ffffff', 17), et('mi2', 'tătari, sârbi, bulgari, ruși-lipoveni și alții', 312, 165, '#ffffff', 17),
  et('mi3', 'toți: cetățeni ai României', 312, 240, '#bbf7d0', 19), et('mi4', 'românii din Serbia sau Ungaria: minoritate acolo', 312, 310, '#fffbea', 17),
];
const SASI = [ob('sa1', '🏰', 'sașii: Transilvania', 160, 130, 90), ob('sa2', '🌾', 'șvabii: Banat', 464, 130, 90), et('sa3', 'orașe vechi: Sibiu, Brașov, Sighișoara', 312, 290, '#fde68a', 19)];

// Exersăm
const LIMBI = [
  et('lb1', 'ROMANICE: română, italiană, franceză, spaniolă, portugheză', 312, 70, '#fde68a', 16),
  et('lb2', 'SLAVE: rusă, ucraineană, poloneză, sârbă, bulgară', 312, 160, '#bfdbfe', 16),
  et('lb3', 'MAGHIARA: altă familie de limbi', 312, 250, '#bbf7d0', 16),
  et('lb4', 'chirilic: София = Sofia, Москва = Moscova', 312, 335, '#e5e7eb', 17),
];
const CUVINTE = [
  et('cv1', 'din slavă: prieten, a iubi', 312, 55, '#ffffff', 18), et('cv2', 'din turcă: cafea, ciorbă', 312, 120, '#ffffff', 18),
  et('cv3', 'din maghiară: oraș', 312, 185, '#ffffff', 18), et('cv4', 'din germană: cartof, chelner', 312, 250, '#ffffff', 18), et('cv5', 'din franceză: birou, șofer', 312, 315, '#ffffff', 18),
];

// Capcane
const STEREOTIP = [
  { ...et('st1', '„Toți cei din poporul X sunt...”', 312, 70, '#fecaca', 20), tai: true },
  ob('st2', '👧', '', 200, 180, 70), ob('st3', '🧑', '', 312, 180, 70), ob('st4', '👦', '', 424, 180, 70),
  et('st5', 'fiecare om este diferit', 312, 310, '#bbf7d0', 22),
];
const URMASI = [
  et('um1', 'românii: în România, în Republica Moldova și în alte țări', 312, 70, '#fde68a', 17),
  et('um2', 'daci + romani ➜ românii', 312, 150, '#fffbea', 20), et('um3', 'gali + romani + franci ➜ francezii', 312, 210, '#fffbea', 20),
  et('um4', 'ne-au lăsat: limba, obiceiuri, locuri', 312, 300, '#bbf7d0', 20),
];
const DIFERIT = [ob('df1', '🕯️', 'Slava, la sârbi', 160, 140, 90), ob('df2', '🌟', 'colindul, la noi', 464, 140, 90), et('df3', 'nu „ciudat”, ci diferit și interesant', 312, 300, '#bbf7d0', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre popoare de ieri și de astăzi: unde trăiesc, cu ce se ocupă, ce tradiții, obiceiuri și sărbători au.' },
  { c: 'C', poza: 'gandeste', t: 'Colega mea de bancă vorbește acasă maghiara, iar vecinul nostru a venit din Bulgaria. Suntem din popoare diferite?', s: { obiecte: VECINI } },
  { c: 'B', poza: 'arata', t: 'Se poate! Un popor este o comunitate mare de oameni legați prin limbă, istorie și tradiții, care trăiesc, de obicei, pe un teritoriu al lor. Oameni din popoare diferite pot fi colegi, vecini și prieteni buni.', s: { obiecte: POPOR } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Câteva cuvinte de care avem nevoie. Ocupația este munca oamenilor, de exemplu agricultura sau negoțul. Obiceiul este ceva ce oamenii fac mereu la fel, la un anumit moment. Tradiția este un obicei transmis din generație în generație. Sărbătoarea este o zi deosebită, cu obiceiuri speciale.', s: { obiecte: CUVINTE_LECTIE } },
  { c: 'B', q: { text: 'Ce îi leagă, de obicei, pe oamenii unui popor?', var: ['limba, istoria și tradițiile', 'culoarea ochilor', 'înălțimea'], corect: 'limba, istoria și tradițiile', bine: 'Corect! Limba, istoria și tradițiile îi leagă pe oamenii unui popor, nu felul în care arată.', rau: 'Felul în care arată oamenii nu contează. Un popor e legat prin limbă, istorie și tradiții.' }, s: { obiecte: cu(POPOR, ['po1', 'po2', 'po3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ca să așezăm popoarele pe hartă, folosim punctele cardinale. Nordul este sus, sudul jos, vestul la stânga, estul la dreapta. România se află în sud-estul Europei, la Marea Neagră.', s: { obiecte: PUNCTE } },
  { c: 'B', q: { text: 'Pe hartă, vestul se află:', var: ['la stânga', 'la dreapta', 'sus'], corect: 'la stânga', bine: 'Bravo! Vestul este la stânga, iar estul la dreapta.', rau: 'Sus este nordul, la dreapta estul. Vestul este la stânga.' }, s: { obiecte: cu(PUNCTE, 'pc3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Popoarele de ieri au trăit demult, cum au fost dacii sau romanii. Popoarele de azi trăiesc astăzi: românii, bulgarii, francezii și multe altele. Unele popoare de azi s-au format din cele de ieri.', s: { obiecte: IERI_AZI } },

  // Popoare din Antichitate
  { cap: 2, c: 'B', poza: 'arata', t: 'Pornim în Antichitate. Pe pământul de azi al României trăiau dacii: agricultori, păstori și meșteri pricepuți la lucrul fierului, al aurului și al argintului. Capitala lor era Sarmizegetusa, în munți, iar zeul lor cel mai important era Zalmoxis.', s: { obiecte: DACI } },
  { c: 'B', poza: 'arata', t: 'La sud, grecii antici erau corăbieri, negustori și olari și cultivau măslinul și vița-de-vie. La Olimpia organizau Jocurile Olimpice. Pe țărmul Mării Negre au întemeiat orașele Histria, Tomis, azi Constanța, și Callatis, azi Mangalia.', s: { obiecte: GRECI } },
  { c: 'B', q: { text: 'Ce oraș de azi a fost cetatea grecească Tomis?', var: ['Constanța', 'Mangalia', 'Tulcea'], corect: 'Constanța', bine: 'Corect! Tomis este Constanța de azi, iar Callatis este Mangalia.', rau: 'Callatis este Mangalia. Tomis este Constanța de azi.' }, s: { obiecte: cu(GRECI, 'g4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Romanii au pornit din orașul Roma, în Italia de azi. O legendă spune că Roma a fost întemeiată de doi frați gemeni, Romulus și Remus, crescuți de o lupoaică. Este o legendă, nu un fapt dovedit.', s: { obiecte: LEGENDA } },
  { c: 'B', poza: 'arata', t: 'Romanii au construit drumuri, poduri și apeducte, adică poduri pe care curgea apa spre orașe. Limba lor era latina. Sub împăratul Traian au cucerit o mare parte din Dacia. Din dacii și romanii care au trăit împreună s-a format, în timp, poporul român.', s: { obiecte: ROMANI } },
  { c: 'B', poza: 'arata', t: 'În vest, pe teritoriul Franței de azi, trăiau galii, agricultori și meșteri în lucrul metalelor. Au fost cuceriți de romanii conduși de Iulius Cezar.', s: { obiecte: GALI } },
  { c: 'B', q: { text: 'Ce limbă vorbeau romanii?', var: ['latina', 'greaca', 'maghiara'], corect: 'latina', bine: 'Bravo! Din latină vine și limba română.', rau: 'Greaca era limba grecilor. Romanii vorbeau latina, din care vine limba română.' }, s: { obiecte: cu(ROMANI, 'r5', { lumina: true }) } },
  { c: 'B', q: { text: 'Care poveste despre Roma este o legendă?', var: ['lupoaica și gemenii', 'drumurile romane', 'limba latină'], corect: 'lupoaica și gemenii', bine: 'Corect! Drumurile și limba latină sunt fapte dovedite. Povestea lupoaicei este o legendă.', rau: 'Drumurile romane se văd și azi, iar latina e scrisă în multe documente. Povestea gemenilor crescuți de lupoaică este o legendă.' }, s: { obiecte: cu(LEGENDA, 'lg3', { lumina: true }) } },

  // Popoare venite mai târziu
  { cap: 3, c: 'B', poza: 'arata', t: 'După Antichitate, multe popoare s-au mutat prin Europa. Slavii au venit din răsăritul Europei și s-au așezat și la sud de Dunăre, în secolele al șaselea și al șaptelea. Erau mai ales agricultori și crescători de animale.', s: { obiecte: SLAVI } },
  { c: 'B', poza: 'arata', t: 'Ungurii, numiți și maghiari, au venit din răsărit, călări, și s-au așezat în Câmpia Panonică, acum mai bine de o mie o sută de ani. La început erau mai ales crescători de cai și de vite.', s: { obiecte: UNGURI } },
  { c: 'B', poza: 'arata', t: 'Strămoșii turcilor au venit din Asia. Turcii otomani au întemeiat un imperiu mare, iar în anul o mie patru sute cincizeci și trei au cucerit orașul Constantinopol. Azi, orașul se numește Istanbul.', s: { obiecte: TURCI } },
  { c: 'B', q: { text: 'Unde s-au așezat ungurii, veniți din răsărit?', var: ['în Câmpia Panonică', 'pe țărmul Mării Negre', 'în Italia'], corect: 'în Câmpia Panonică', bine: 'Bravo! În Câmpia Panonică se află azi Ungaria.', rau: 'Ungurii s-au așezat în Câmpia Panonică, acolo unde se află azi Ungaria.' }, s: { obiecte: UNGURI } },
  { c: 'B', q: { text: 'Cum se numește azi orașul Constantinopol?', var: ['Istanbul', 'Ankara', 'Atena'], corect: 'Istanbul', bine: 'Corect! După o mie patru sute cincizeci și trei, Constantinopolul a devenit Istanbul.', rau: 'Ankara este capitala Turciei, iar Atena a Greciei. Constantinopolul se numește azi Istanbul.' }, s: { obiecte: cu(TURCI, 'tc2', { lumina: true }) } },

  // Vecinii noștri de azi
  { cap: 4, c: 'B', poza: 'arata', t: 'Trecem la popoarele de azi. La sud, peste Dunăre, trăiesc bulgarii, cu capitala la Sofia. Vorbesc bulgara, o limbă slavă, scrisă cu alfabetul chirilic. Pe întâi martie, ca și noi, dăruiesc martenițe, un șnur alb cu roșu.', s: { obiecte: BULGARI } },
  { c: 'B', poza: 'arata', t: 'La sud-vest trăiesc sârbii, cu capitala la Belgrad. Și sârba este o limbă slavă. O tradiție a lor este Slava, sărbătoarea sfântului ocrotitor al familiei.', s: { obiecte: SARBI } },
  { c: 'B', poza: 'arata', t: 'La vest trăiesc ungurii, cu capitala la Budapesta. Limba maghiară face parte din altă familie decât limbile vecinilor. Un dans popular cunoscut al lor este ceardașul.', s: { obiecte: UNGARIA } },
  { c: 'B', q: { text: 'Ce tradiție au în comun românii și bulgarii?', var: ['mărțișorul, pe întâi martie', 'Slava familiei', 'dansul ceardaș'], corect: 'mărțișorul, pe întâi martie', bine: 'Bravo! Românii dăruiesc mărțișoare, iar bulgarii martenițe.', rau: 'Slava este a sârbilor, iar ceardașul al ungurilor. Românii și bulgarii au în comun mărțișorul.' }, s: { obiecte: cu(BULGARI, 'b3', { lumina: true }) } },
  { c: 'B', q: { text: 'Care este capitala Ungariei?', var: ['Budapesta', 'Sofia', 'Belgrad'], corect: 'Budapesta', bine: 'Corect! Sofia este capitala Bulgariei, iar Belgrad, a Serbiei.', rau: 'Sofia este capitala Bulgariei, iar Belgrad, a Serbiei. Capitala Ungariei este Budapesta.' }, s: { obiecte: cu(UNGARIA, 'h2', { lumina: true }) } },

  // Alte popoare ale Europei
  { cap: 5, c: 'B', poza: 'arata', t: 'Rușii trăiesc în Rusia, cea mai întinsă țară din lume, la nord-est de noi. Capitala este Moscova. Vorbesc rusa, tot o limbă slavă, cu alfabet chirilic. Păpușile matrioșka, care se închid una în alta, sunt o jucărie tradițională rusească.', s: { obiecte: RUSI } },
  { c: 'B', poza: 'arata', t: 'Germanii trăiesc în Germania, cu capitala la Berlin. Obiceiul bradului de Crăciun împodobit s-a răspândit din ținuturile germane în toată lumea, și la noi.', s: { obiecte: GERMANI } },
  { c: 'B', poza: 'arata', t: 'Francezii trăiesc în Franța, cu capitala la Paris. S-au format din gali, romani și, mai târziu, franci. Franceza este o limbă romanică, la fel ca româna. Ziua lor națională este pe paisprezece iulie.', s: { obiecte: FRANCEZI } },
  { c: 'B', poza: 'arata', t: 'Turcii de azi trăiesc în Turcia, la sud de Marea Neagră. Capitala este Ankara, iar cel mai mare oraș este Istanbul.', s: { obiecte: TURCIA } },
  { c: 'B', q: { text: 'Ce obicei s-a răspândit din ținuturile germane în toată lumea?', var: ['bradul de Crăciun împodobit', 'martenița', 'Jocurile Olimpice'], corect: 'bradul de Crăciun împodobit', bine: 'Bravo! Bradul împodobit a venit din ținuturile germane.', rau: 'Martenița e a bulgarilor, iar Jocurile Olimpice vin de la greci. Bradul de Crăciun a venit din ținuturile germane.' }, s: { obiecte: cu(GERMANI, 'ge3', { lumina: true }) } },
  { c: 'B', q: { text: 'Care este cea mai întinsă țară din lume?', var: ['Rusia', 'Franța', 'Germania'], corect: 'Rusia', bine: 'Corect! Rusia se întinde în Europa și în Asia.', rau: 'Franța și Germania sunt mult mai mici. Cea mai întinsă țară din lume este Rusia.' }, s: { obiecte: cu(RUSI, 'ru1', { lumina: true }) } },

  // Românii și minoritățile
  { cap: 6, c: 'B', poza: 'arata', t: 'Și noi, românii, suntem un popor. Trăim în România, cu capitala la București, dar și în Republica Moldova și în multe alte țări. Limba română vine din latină. Avem tradiții ca mărțișorul, colindele, hora și ia, cămașa cu broderii a portului popular. Ziua Națională a României este pe întâi decembrie.', s: { obiecte: ROMANII } },
  { c: 'B', poza: 'arata', t: 'În România trăiesc și maghiari, romi, ucraineni, germani, turci, tătari, sârbi, bulgari, ruși-lipoveni și alții. Ei formează minoritățile naționale și sunt cetățeni ai României. La fel, românii care trăiesc în Serbia sau în Ungaria sunt acolo o minoritate.', s: { obiecte: MINORITATE } },
  { c: 'B', poza: 'arata', t: 'Germanii din România au venit aici demult: sașii, în Transilvania, unde au ridicat orașe ca Sibiul, Brașovul și Sighișoara, și șvabii, în Banat, mai ales agricultori.', s: { obiecte: SASI } },
  { c: 'B', q: { text: 'Ce este o minoritate națională?', var: ['oameni dintr-un alt popor, care trăiesc în țara noastră', 'un oraș mic', 'o sărbătoare de iarnă'], corect: 'oameni dintr-un alt popor, care trăiesc în țara noastră', bine: 'Corect! Maghiarii sau sârbii din România sunt minorități naționale și sunt cetățeni ai României.', rau: 'Minoritatea națională este formată din oameni dintr-un alt popor, care trăiesc în țara noastră și sunt cetățenii ei.' }, s: { obiecte: cu(MINORITATE, 'mi3', { lumina: true }) } },
  { c: 'B', q: { text: 'Când este Ziua Națională a României?', var: ['pe întâi decembrie', 'pe paisprezece iulie', 'pe întâi iunie'], corect: 'pe întâi decembrie', bine: 'Bravo! Paisprezece iulie este ziua națională a Franței.', rau: 'Paisprezece iulie e ziua națională a Franței, iar întâi iunie e Ziua Copilului. Ziua Națională a României este pe întâi decembrie.' }, s: { obiecte: cu(ROMANII, 'ro6', { lumina: true }) } },

  // Exersăm împreună
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum le așezi tu pe hartă. Privește unde e România, apoi unde e Franța. În ce direcție se află Franța față de noi?', s: { obiecte: cu(HARTA, ['fr', 'ro'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'La vest! E în stânga hărții, lângă ocean. Iar Rusia e la nord-est.', s: { obiecte: cu(HARTA, ['fr', 'ru'], { lumina: true }) } },
  { c: 'B', q: { text: 'În ce direcție se află Bulgaria față de România?', var: ['la sud', 'la nord', 'la vest'], corect: 'la sud', bine: 'Bravo! Bulgaria este la sud, iar Dunărea curge între cele două țări.', rau: 'Pe hartă, Bulgaria este sub România, deci la sud. Dunărea le desparte.' }, s: { obiecte: cu(HARTA, ['bg', 'ro'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Limbile se grupează în familii. Româna, italiana, franceza, spaniola și portugheza vin din latină: sunt limbi romanice. Rusa, ucraineana, poloneza, sârba și bulgara sunt limbi slave. Rușii și bulgarii scriu cu alfabetul chirilic. Maghiara face parte din altă familie.', s: { obiecte: LIMBI } },
  { c: 'B', q: { text: 'Care limbă este romanică, la fel ca româna?', var: ['italiana', 'rusa', 'maghiara'], corect: 'italiana', bine: 'Corect! Italiana vine tot din latină, ca și româna.', rau: 'Rusa e o limbă slavă, iar maghiara face parte din altă familie. Italiana vine din latină, ca româna.' }, s: { obiecte: cu(LIMBI, 'lb1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Popoarele cu care am trăit aproape au lăsat urme chiar în limba noastră. De la slavi avem cuvinte ca prieten și a iubi, de la turci cafea și ciorbă, de la maghiari oraș, de la germani cartof și chelner, iar de la francezi birou și șofer.', s: { obiecte: CUVINTE } },
  { c: 'B', q: { text: 'Din ce limbă am împrumutat cuvântul „cafea”?', rostit: 'Din ce limbă am împrumutat cuvântul cafea?', var: ['din turcă', 'din franceză', 'din latină'], corect: 'din turcă', bine: 'Corect! Cuvântul cafea a venit în română din limba turcă, la fel ca ciorbă.', rau: 'Cafea și ciorbă sunt cuvinte venite în română din limba turcă.' }, s: { obiecte: cu(CUVINTE, 'cv2', { lumina: true }) } },

  // Capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Prima capcană este stereotipul: o idee grăbită despre un popor întreg, de felul: toți cei de acolo sunt așa. Nu este adevărat. În orice popor, fiecare om este diferit, iar niciun popor nu este mai bun decât altul.', s: { obiecte: STEREOTIP } },
  { c: 'B', q: { text: 'Care propoziție este corectă?', var: ['fiecare om e diferit', 'toți oamenii unui popor sunt la fel', 'un popor e mai bun decât altele'], corect: 'fiecare om e diferit', bine: 'Bravo! Nu judecăm un om după poporul din care face parte.', rau: 'Oamenii unui popor nu sunt toți la fel, iar niciun popor nu e mai bun decât altul. Fiecare om este diferit.' }, s: { obiecte: cu(STEREOTIP, 'st5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: popor nu înseamnă același lucru cu țară. Românii trăiesc și în afara României, iar în România trăiesc oameni din multe popoare. A treia capcană: popoarele de ieri nu au dispărut fără urmă. Dacii și romanii ne-au lăsat limba, obiceiuri și locuri pe care le putem vizita.', s: { obiecte: URMASI } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: să spunem că tradiția altui popor e ciudată. Pentru un copil sârb, Slava e la fel de firească precum e pentru tine colindul. Nu spunem ciudat, spunem diferit și interesant.', s: { obiecte: DIFERIT } },
  { c: 'B', q: { text: 'Ce ne-au lăsat nouă romanii?', var: ['baza limbii române', 'Jocurile Olimpice', 'alfabetul chirilic'], corect: 'baza limbii române', bine: 'Corect! Limba română vine din latina romanilor. Jocurile Olimpice sunt o moștenire a grecilor.', rau: 'Jocurile Olimpice vin de la greci, iar alfabetul chirilic îl folosesc popoare slave. Romanii ne-au lăsat latina, din care vine româna.' }, s: { obiecte: cu(URMASI, 'um2', { lumina: true }) } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre popoarele de ieri și de astăzi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Popor: oameni legați prin limbă, istorie, tradiții.', 'Ieri: dacii, grecii (Jocurile Olimpice), romanii (latina), galii.', 'Mai târziu: slavii, ungurii (Câmpia Panonică), turcii (Istanbul, 1453).', 'Azi: bulgarii (Sofia), sârbii (Belgrad), ungurii (Budapesta), rușii (Moscova).', 'Germanii (Berlin, bradul de Crăciun), francezii (Paris), turcii (Ankara).', 'Românii: limbă romanică; 1 Decembrie. În România trăiesc și minorități naționale.', 'Fără stereotipuri: fiecare om e diferit; tradițiile sunt diferite, nu ciudate.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['popor: oameni cu aceeași limbă, istorie și tradiții', 'ocupație: munca de care se ocupă oamenii', 'tradiție: obicei transmis din generație în generație', 'minoritate națională: oameni din alt popor, cetățeni ai țării', 'stereotip: idee grăbită despre un popor întreg'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Un popor este o comunitate mare de oameni legați prin limbă, istorie și tradiții.',
    'Popoare de ieri: dacii (Sarmizegetusa), grecii (Jocurile Olimpice; Tomis = Constanța), romanii (latina; Traian), galii.',
    'Mai târziu au venit slavii (secolele VI – VII), ungurii (Câmpia Panonică) și turcii (Constantinopol – Istanbul, 1453).',
    'Bulgarii (Sofia, martenița), sârbii (Belgrad, Slava), ungurii (Budapesta) și rușii (Moscova) sunt popoare de azi.',
    'Germanii (Berlin, bradul de Crăciun), francezii (Paris, 14 iulie) și turcii (Ankara) trăiesc tot în Europa.',
    'Românii s-au format din daci și romani; vorbesc o limbă romanică. În România trăiesc și minorități naționale.',
    'Limbile se grupează în familii: romanice, slave; maghiara face parte din altă familie.',
    'Fără stereotipuri: fiecare om este diferit, iar tradițiile altora sunt diferite, nu ciudate.',
  ],
  cuvinte: [
    { cuvant: 'popor', sens: 'oameni legați prin limbă, istorie și tradiții' },
    { cuvant: 'ocupație', sens: 'munca de care se ocupă oamenii' },
    { cuvant: 'tradiție', sens: 'obicei transmis din generație în generație' },
    { cuvant: 'minoritate națională', sens: 'oameni dintr-un alt popor, cetățeni ai țării în care trăiesc' },
    { cuvant: 'stereotip', sens: 'idee grăbită și greșită despre un popor întreg' },
    { cuvant: 'alfabet chirilic', sens: 'alfabetul folosit de ruși, bulgari și sârbi' },
  ],
  intrebari: [
    { q: 'Din ce popoare s-a format poporul român?', r: 'Din daci și romani.' },
    { q: 'Ce tradiție au în comun românii și bulgarii?', r: 'Mărțișorul (martenița), pe 1 martie.' },
    { q: 'Ce este un stereotip?', r: 'O idee grăbită despre un popor întreg; nu e adevărată, fiecare om e diferit.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Un popor are o limbă, o istorie și tradiții comune. Le privim pe toate cu respect, fără stereotipuri.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cum se numea limba romanilor?', null, 'latina', ['greaca', 'maghiara'], 'Romanii vorbeau latina. Din ea vine limba română.'),
    e('Unde se află Franța față de România?', null, 'la vest', ['la est', 'la sud'], 'Pe hartă, Franța este în stânga, adică la vest de România.'),
    e('Ce tradiție au în comun românii și bulgarii?', null, 'mărțișorul', ['Slava', 'ceardașul'], 'Pe întâi martie, românii și bulgarii dăruiesc șnurul alb și roșu.'),
    e('Care este capitala Bulgariei?', null, 'Sofia', ['Budapesta', 'Belgrad'], 'Sofia este capitala Bulgariei.'),
    // mediu
    e('Vechiul oraș grecesc Tomis se numește azi:', null, 'Constanța', ['Mangalia', 'Tulcea'], 'Tomis este Constanța de azi, iar Callatis este Mangalia.'),
    e('Care dintre acestea este o limbă slavă?', null, 'bulgara', ['franceza', 'maghiara'], 'Bulgara, sârba și rusa sunt limbi slave.'),
    e('Cine sunt, după legendă, întemeietorii Romei?', null, 'Romulus și Remus', ['Burebista și Decebal', 'Traian și Cezar'], 'Legenda spune că frații gemeni Romulus și Remus au fost crescuți de o lupoaică.'),
    e('Unde s-au așezat ungurii, veniți din răsărit?', null, 'în Câmpia Panonică', ['pe malul mării', 'în munții Alpi'], 'Ungurii s-au așezat în Câmpia Panonică, unde e azi Ungaria.'),
    e('De unde vine obiceiul bradului de Crăciun?', null, 'din ținuturile germane', ['din Grecia antică', 'din Rusia'], 'Bradul împodobit s-a răspândit din ținuturile germane în toată lumea.'),
    e('Cine erau sașii?', null, 'germani din Transilvania', ['greci de la mare', 'turci din Dobrogea'], 'Sașii sunt germani așezați demult în Transilvania.'),
    // de gândire
    e('Cineva spune: toți cei din poporul acela sunt la fel. Ce greșeală face?', null, 'un stereotip', ['o legendă', 'un împrumut'], 'Stereotipul este o idee grăbită despre un popor întreg. Fiecare om este diferit.'),
    e('Cuvântul „oraș” l-am împrumutat de la:', 'Cuvântul oraș l-am împrumutat de la:', 'maghiari', ['francezi', 'romani'], 'Cuvântul oraș a venit în română din limba maghiară.'),
    e('De ce româna seamănă cu italiana?', null, 'amândouă vin din latină', ['amândouă sunt limbi slave', 'au același alfabet chirilic'], 'Româna și italiana sunt limbi romanice: vin din latina romanilor.'),
    e('Constantinopolul a fost cucerit în 1453. În ce secol?', 'Constantinopolul a fost cucerit în o mie patru sute cincizeci și trei. În ce secol?', 'al XV-lea', ['al XIV-lea', 'al XVI-lea'], 'Tăiem ultimele două cifre: rămâne paisprezece. Adunăm unu: secolul al cincisprezecelea.'),
  ];
}
