// Educație civică, clasa a IV-a (varianta Integrală): Tradiții locale — toată lecția de la școală, spusă concis.
// Ce știm deja: localitatea și locuitorii ei. Tradiția: obicei transmis din generație în generație; generația; tradiția și
// moda; tradițiile locale diferă de la o zonă la alta. Portul popular (ia, fota sau catrința, cămașa, brâul, opincile,
// cojocul) și meșteșugurile (meșterul popular; ceramica de Horezu, ouăle încondeiate din Bucovina, porțile sculptate din
// Maramureș, covoarele țesute; UNESCO). Obiceiurile de peste an: colindul, Steaua, Plugușorul, Sorcova, Capra și Ursul;
// Mărțișorul; sărbătoarea satului, nedeile, culesul viei. Folclorul: cântece, dansuri (hora, sârba, călușul), doina,
// povești, proverbe, ghicitori. De ce sunt importante tradițiile și cum le păstrăm (bunicii, sărbătorile, Muzeul Satului);
// tradițiile altor comunități. Capcane: nu sunt doar la sat, nu sunt demodate, nicio tradiție nu e „mai bună”; copiii
// care locuiesc în altă țară. Varianta De bază: cl4-civica-traditii-locale. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-traditii-locale-integral', baza: 'cl4-civica-traditii-locale', titlu: 'Tradiții locale', icon: '🧺', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-traditii-locale'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este tradiția', 'Portul și meșteșugurile', 'Obiceiurile de peste an', 'Folclorul', 'De ce și cum le păstrăm', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri
const sag = (k, x, y = 130) => ({ k, w: '➜', m: 40, x, y });

// Pornim și Ce știm deja
const START = [ob('s1', '🧺', 'tradițiile', 160, 150, 110), ob('s2', '💃', 'hora', 312, 150, 100), ob('s3', '🥚', 'ouă încondeiate', 464, 150, 100)];
const LOC = [ob('l1', '🏘️', 'localitatea mea', 160, 140, 100), ob('l2', '👨‍👩‍👧‍👦', 'oamenii ei', 464, 140, 100), et('l3', 'Fiecare localitate are obiceiurile ei.', 312, 290, '#fde68a', 21)];

// Ce este tradiția
const LANT = [ob('g1', '👵', 'bunica', 90, 130, 80), sag('g2', 200), ob('g3', '👩', 'mama', 312, 130, 80), sag('g4', 424), ob('g5', '🧒', 'copilul', 534, 130, 80),
  et('g6', 'TRADIȚIA: obicei transmis din generație în generație', 312, 270, '#fde68a', 17), et('g7', 'GENERAȚIA: oamenii de aceeași vârstă', 312, 320, '#fffbea', 18)];
const MODA = [et('m1', 'MODA', 160, 60, '#fecaca', 26), et('m2', 'TRADIȚIA', 464, 60, '#bbf7d0', 26),
  ob('m3', '👟', 'vine și trece repede', 160, 170, 90), ob('m4', '🏺', 'rămâne sute de ani', 464, 170, 90)];
const ZONE = [et('z1', 'Maramureș', 160, 70, '#fffbea', 22), et('z2', 'Bucovina', 464, 70, '#fffbea', 22), et('z3', 'Oltenia', 160, 150, '#fffbea', 22), et('z4', 'Dobrogea', 464, 150, '#fffbea', 22),
  et('z5', 'Fiecare zonă are tradițiile ei.', 312, 260, '#bbf7d0', 22)];

// Portul și meșteșugurile
const PORT = [ob('p1', '👚', 'ia', 90, 110, 70), ob('p2', '🧵', 'fota, catrința', 240, 110, 70), ob('p3', '🎗️', 'brâul', 390, 110, 70), ob('p4', '🥿', 'opincile', 540, 110, 70),
  et('p5', 'PORTUL POPULAR: îmbrăcămintea tradițională', 312, 260, '#fde68a', 19), et('p6', 'iarna: cojocul și căciula', 312, 315, '#fffbea', 18)];
const MESTER = [ob('ms1', '🧑‍🎨', 'meșterul popular', 160, 140, 100), ob('ms2', '🤲', 'lucru făcut cu mâna', 464, 140, 100),
  et('ms3', 'MEȘTEȘUG: lucru făcut cu pricepere, după tehnici vechi', 312, 290, '#fde68a', 17)];
const MESTESUGURI = [ob('e1', '🏺', 'ceramica de Horezu', 90, 120, 70), ob('e2', '🥚', 'ouă din Bucovina', 240, 120, 70), ob('e3', '🚪', 'porți din Maramureș', 390, 120, 70), ob('e4', '🧶', 'covoare țesute', 540, 120, 70),
  et('e5', 'UNESCO ocrotește comorile culturii lumii', 312, 290, '#bfdbfe', 19)];

// Obiceiurile de peste an
const IARNA = [ob('i1', '🎶', 'colindul', 90, 110, 70), ob('i2', '⭐', 'Steaua', 240, 110, 70), ob('i3', '🔔', 'Plugușorul', 390, 110, 70), ob('i4', '🌸', 'Sorcova', 540, 110, 70),
  et('i5', '31 decembrie: Plugușorul · 1 ianuarie: Sorcova', 312, 255, '#bfdbfe', 18), et('i6', 'Capra și Ursul, cu măști și tobe', 312, 310, '#fffbea', 19)];
const PRIMAVARA = [ob('pr1', '🎀', 'Mărțișorul', 160, 130, 100), ob('pr2', '🥚', 'ouă încondeiate', 464, 130, 100),
  et('pr3', '1 martie: șnurul alb-roșu, semn al primăverii', 312, 280, '#bbf7d0', 18)];
const VARA = [ob('v1', '🎪', 'sărbătoarea satului', 110, 130, 76), ob('v2', '⛰️', 'nedeile, la munte', 260, 130, 76), ob('v3', '🍇', 'culesul viei', 400, 130, 76), ob('v4', '🌾', 'sărbătoarea recoltei', 540, 130, 76),
  et('v5', 'cu horă, muzică și târg', 312, 285, '#fde68a', 21)];
const AN = [et('a1', '❄️ iarna: colindul, Plugușorul, Sorcova, Capra', 312, 60, '#bfdbfe', 18), et('a2', '🌱 primăvara: Mărțișorul, ouăle încondeiate', 312, 130, '#bbf7d0', 18),
  et('a3', '☀️ vara: sărbătoarea satului, nedeile', 312, 200, '#fde68a', 18), et('a4', '🍂 toamna: culesul viei, recolta', 312, 270, '#fed7aa', 18)];

// Folclorul
const FOLCLOR = [ob('f1', '🎵', 'cântece', 90, 110, 66), ob('f2', '💃', 'dansuri', 240, 110, 66), ob('f3', '📖', 'povești', 390, 110, 66), ob('f4', '❓', 'ghicitori, proverbe', 540, 110, 66),
  et('f5', 'FOLCLORUL: creațiile poporului', 312, 255, '#fde68a', 21), et('f6', 'transmise din gură în gură', 312, 310, '#fffbea', 19)];
const DANS = [ob('d1', '💃', 'hora: în cerc, prinși de mână', 130, 130, 90), ob('d2', '🕺', 'sârba, călușul', 312, 130, 90), ob('d3', '🎶', 'doina: cântec de dor', 494, 130, 90),
  et('d4', 'Călușul și doina: și ele, pe lista UNESCO', 312, 290, '#bfdbfe', 19)];

// De ce și cum le păstrăm
const DECE = [ob('c1', '🌳', 'ne arată de unde venim', 130, 130, 84), ob('c2', '🏡', 'ne simțim acasă', 312, 130, 84), ob('c3', '🤝', 'adună oamenii', 494, 130, 84),
  et('c4', 'COMUNITATEA: oamenii care trăiesc împreună', 312, 290, '#fde68a', 19)];
const PASTRAM = [ob('k1', '👵', 'ascult bunicii', 90, 120, 70), ob('k2', '🎉', 'merg la sărbători', 240, 120, 70), ob('k3', '🏛️', 'Muzeul Satului', 390, 120, 70), ob('k4', '🪡', 'învăț un meșteșug', 540, 120, 70),
  et('k5', 'O tradiție trăiește cât timp o ducem mai departe.', 312, 285, '#bbf7d0', 19)];
const COMUNITATI = [et('o1', 'români, maghiari, romi, germani,', 312, 70, '#fffbea', 20), et('o2', 'ucraineni, turci, tătari, lipoveni și alții', 312, 125, '#fffbea', 20),
  et('o3', 'Fiecare comunitate are tradiții frumoase.', 312, 215, '#fde68a', 21), et('o4', 'Le respectăm pe toate.', 312, 280, '#bbf7d0', 23)];

// Capcane
const ORAS = [ob('r1', '🏙️', 'zilele orașului', 130, 140, 90), ob('r2', '🛍️', 'târguri de meșteșuguri', 312, 140, 90), ob('r3', '🎻', 'festivaluri de folclor', 494, 140, 90),
  et('r4', 'Și orașele au tradiții!', 312, 290, '#fde68a', 22)];
const VECHI = [ob('v1', '👚', 'ia, purtată cu drag', 160, 140, 100), ob('v2', '🏺', 'ceramica, cumpărată în lume', 464, 140, 100), et('v3', 'Vechi nu înseamnă demodat.', 312, 290, '#bbf7d0', 22)];
const RESPECT = [ob('rs1', '🤔', 'mi se pare ciudat', 160, 130, 90), ob('rs2', '🙋', 'întreb ce înseamnă', 464, 130, 90),
  { ...et('rs3', 'Tradiția mea e mai bună!', 312, 260, '#fecaca', 22), tai: true }, et('rs4', 'Nicio tradiție nu e mai bună.', 312, 320, '#bbf7d0', 21)];
const DOUA = [ob('du1', '🏡', 'tradițiile familiei', 160, 140, 100), ob('du2', '🌍', 'tradițiile locului nou', 464, 140, 100), et('du3', 'Două comori, nu una!', 312, 290, '#fde68a', 24)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi parcurgem toată lecția despre tradițiile locale: ce sunt, cum arată portul popular și meșteșugurile, ce obiceiuri avem de-a lungul anului și cum le păstrăm.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Tradițiile sunt lucruri vechi, de pe vremea bunicilor?' },
  { c: 'B', poza: 'arata', t: 'Multe sunt vechi, dar sunt vii și azi. Le vezi la serbări, la sărbătorile de iarnă, la târguri și chiar în casa bunicilor.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai învățat despre localitate: satul sau orașul în care trăim, cu oamenii lui. Fiecare localitate are și obiceiurile ei, care îi adună pe oameni la un loc.', s: { obiecte: LOC } },
  { c: 'B', q: { text: 'Cum se numesc oamenii care locuiesc în același sat?', var: ['consăteni', 'concitadini', 'străini'], corect: 'consăteni', bine: 'Corect! Consătenii se întâlnesc des la sărbătorile satului.', rau: 'Concitadinii sunt din același oraș. Oamenii din același sat se numesc consăteni.' } },

  // Ce este tradiția
  { cap: 2, c: 'B', poza: 'arata', t: 'O tradiție este un obicei păstrat și transmis din generație în generație. O generație înseamnă oamenii de aceeași vârstă: bunicii sunt o generație, părinții alta, copiii alta.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'Bunica o învață pe mama să încondeieze ouă. Mama îl învață pe copil. Peste ani, copilul îi va învăța pe copiii lui. Așa trăiește o tradiție: cât timp cineva o duce mai departe.', s: { obiecte: cu(LANT, ['g1', 'g3', 'g5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este o tradiție?', var: ['un obicei transmis din generație în generație', 'o jucărie nouă', 'o regulă a jocului din parc'], corect: 'un obicei transmis din generație în generație', bine: 'Bravo! Tradiția trece de la bunici la părinți și de la părinți la copii.', rau: 'O tradiție este un obicei vechi, transmis din generație în generație.' }, s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'Tradiția nu e același lucru cu moda. Moda vine și trece repede: un fel de haine, un joc nou. Tradiția rămâne zeci și sute de ani, pentru că oamenii o prețuiesc.', s: { obiecte: MODA } },
  { c: 'B', poza: 'arata', t: 'Tradițiile locale sunt cele ale unei localități sau ale unei zone. În Maramureș, în Bucovina, în Oltenia sau în Dobrogea, același obicei se face puțin altfel, cu alte cântece și alte haine.', s: { obiecte: ZONE } },
  { c: 'B', q: { text: 'Prin ce se deosebește tradiția de modă?', var: ['tradiția se păstrează mulți ani', 'tradiția ține doar o lună', 'nu se deosebesc deloc'], corect: 'tradiția se păstrează mulți ani', bine: 'Corect! Moda trece repede, tradiția rămâne.', rau: 'Moda vine și trece repede. Tradiția se păstrează zeci și sute de ani.' }, s: { obiecte: MODA } },

  // Portul și meșteșugurile
  { cap: 3, c: 'B', poza: 'arata', t: 'Portul popular este îmbrăcămintea tradițională. Femeile purtau ie, cu cusături colorate, și fotă sau catrință. Bărbații purtau cămașă albă și brâu, iar în picioare, opinci. Iarna se purtau cojocul și căciula.', s: { obiecte: PORT } },
  { c: 'B', poza: 'arata', t: 'Fiecare zonă își recunoaște portul după culori și modele. Azi, portul popular se poartă mai ales la sărbători, la serbări și la festivaluri.' },
  { c: 'B', q: { text: 'Ce este ia?', var: ['o cămașă tradițională, cusută cu modele', 'un dans popular', 'un fel de mâncare'], corect: 'o cămașă tradițională, cusută cu modele', bine: 'Bravo! Ia face parte din portul popular.', rau: 'Ia nu este un dans și nici o mâncare. Este o cămașă tradițională, cusută cu modele.' }, s: { obiecte: cu(PORT, 'p1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Meșteșugurile sunt lucrurile făcute cu mâna, cu pricepere, după tehnici vechi. Cei care le fac se numesc meșteri populari.', s: { obiecte: MESTER } },
  { c: 'B', poza: 'arata', t: 'La Horezu se face ceramică pictată de mână. În Bucovina se încondeiază ouă cu modele fine. În Maramureș, meșterii sculptează porți mari de lemn. Iar în multe sate se țes covoare și se cos ii.', s: { obiecte: MESTESUGURI } },
  { c: 'C', poza: 'gandeste', t: 'Bunicul meu cioplește lingurițe din lemn. Și asta e un meșteșug?' },
  { c: 'B', poza: 'arata', t: 'Sigur! Prelucrarea lemnului e un meșteșug vechi. Iar ceramica de Horezu e atât de prețuită, încât UNESCO, o organizație care ocrotește comorile culturii lumii, a trecut-o pe lista comorilor omenirii.', s: { obiecte: cu(MESTESUGURI, ['e1', 'e5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pentru ce este cunoscut Maramureșul?', var: ['porțile de lemn sculptat', 'ceramica de Horezu', 'plajele de la mare'], corect: 'porțile de lemn sculptat', bine: 'Corect! Porțile maramureșene sunt sculptate de meșteri pricepuți.', rau: 'Ceramica este de la Horezu. Maramureșul este cunoscut pentru porțile de lemn sculptat.' }, s: { obiecte: MESTESUGURI } },
  { c: 'B', q: { text: 'Cum se numește omul care face cu mâna obiecte tradiționale?', var: ['meșter popular', 'turist', 'vânzător de jucării'], corect: 'meșter popular', bine: 'Bravo! Meșterii populari păstrează meșteșugurile vechi.', rau: 'Cel care face obiecte tradiționale cu mâna, după tehnici vechi, este un meșter popular.' }, s: { obiecte: MESTER } },

  // Obiceiurile de peste an
  { cap: 4, c: 'B', poza: 'arata', t: 'Multe tradiții sunt legate de anotimpuri și de sărbători. Le numim obiceiuri de peste an. Iarna, copiii merg cu colindul și cu Steaua. În ultima seară a anului se merge cu Plugușorul, iar în prima zi a anului nou, cu Sorcova.', s: { obiecte: IARNA } },
  { c: 'B', poza: 'arata', t: 'Prin multe sate umblă și Capra sau Ursul, cu măști colorate, cu fluiere și tobe. Se spune că zgomotul și voia bună alungă răul anului vechi.', s: { obiecte: cu(IARNA, 'i6', { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce obicei se merge pe 1 ianuarie?', rostit: 'Cu ce obicei se merge pe întâi ianuarie?', var: ['cu Sorcova', 'cu Mărțișorul', 'cu culesul viei'], corect: 'cu Sorcova', bine: 'Corect! Pe întâi ianuarie, copiii merg cu Sorcova și urează un an bun.', rau: 'Mărțișorul este primăvara, culesul viei toamna. Pe întâi ianuarie se merge cu Sorcova.' }, s: { obiecte: IARNA } },
  { c: 'B', poza: 'arata', t: 'Primăvara, pe întâi martie, dăruim Mărțișorul, un șnur alb cu roșu, cu un mic obiect, ca semn al venirii primăverii. Și Mărțișorul este pe lista UNESCO. Tot primăvara, de Paști, se încondeiază ouă.', s: { obiecte: PRIMAVARA } },
  { c: 'B', poza: 'arata', t: 'Vara și toamna au și ele obiceiurile lor: sărbătoarea satului, cu horă și târg, nedeile, adică sărbătorile de la munte, culesul viei și sărbătoarea recoltei.', s: { obiecte: VARA } },
  { c: 'B', q: { text: 'Ce dăruim pe 1 martie?', rostit: 'Ce dăruim pe întâi martie?', var: ['Mărțișorul', 'Sorcova', 'Plugușorul'], corect: 'Mărțișorul', bine: 'Bravo! Mărțișorul vestește venirea primăverii.', rau: 'Sorcova și Plugușorul sunt obiceiuri de iarnă. Pe întâi martie dăruim Mărțișorul.' }, s: { obiecte: AN } },
  { c: 'B', q: { text: 'Care obicei este de iarnă?', var: ['mersul cu Capra', 'culesul viei', 'dăruitul Mărțișorului'], corect: 'mersul cu Capra', bine: 'Corect! Capra și Ursul umblă iarna, la sfârșitul anului.', rau: 'Culesul viei este toamna, iar Mărțișorul, primăvara. Capra umblă iarna.' }, s: { obiecte: AN } },

  // Folclorul
  { cap: 5, c: 'B', poza: 'arata', t: 'Cântecele, dansurile, poveștile, ghicitorile și proverbele create de popor și transmise din gură în gură formează folclorul. Nu știm cine le-a creat primul: sunt ale tuturor.', s: { obiecte: FOLCLOR } },
  { c: 'B', poza: 'arata', t: 'Cel mai cunoscut dans popular este hora: oamenii se prind de mână, în cerc, și dansează împreună. Mai sunt sârba și călușul. Doina este un cântec popular de dor. Și călușul, și doina sunt pe lista UNESCO.', s: { obiecte: DANS } },
  { c: 'C', poza: 'bucuros', t: 'La serbare am dansat hora toată clasa! Ne-am prins toți de mână.' },
  { c: 'B', q: { text: 'Ce este folclorul?', var: ['creațiile poporului: cântece, dansuri, povești', 'o modă nouă', 'o carte scrisă de un singur om'], corect: 'creațiile poporului: cântece, dansuri, povești', bine: 'Corect! Folclorul trece din gură în gură și este al tuturor.', rau: 'Folclorul nu are un singur autor. Sunt creațiile poporului: cântece, dansuri, povești, ghicitori, proverbe.' }, s: { obiecte: FOLCLOR } },
  { c: 'B', q: { text: 'Cum se dansează hora?', var: ['în cerc, prinși de mână', 'fiecare singur, într-un colț', 'doar de un singur om, pe scenă'], corect: 'în cerc, prinși de mână', bine: 'Bravo! Hora îi adună pe toți în același cerc.', rau: 'Hora se dansează împreună, în cerc, cu mâinile prinse.' }, s: { obiecte: DANS } },

  // De ce și cum le păstrăm
  { cap: 6, c: 'B', poza: 'arata', t: 'De ce sunt importante tradițiile? Ne arată de unde venim, ne fac să ne simțim acasă și îi adună pe oameni. La horă sau la colind, vecinii se întâlnesc și se simt o comunitate.', s: { obiecte: DECE } },
  { c: 'B', poza: 'arata', t: 'Le păstrăm simplu: îi ascultăm pe bunici, mergem la sărbătorile locului, vizităm muzee, ca Muzeul Satului din București, unde sunt case vechi din toată țara, și învățăm un meșteșug.', s: { obiecte: PASTRAM } },
  { c: 'B', poza: 'arata', t: 'În țara noastră trăiesc și maghiari, romi, germani, ucraineni, turci, tătari, lipoveni și oameni din alte comunități. Fiecare are tradiții frumoase. Le respectăm, așa cum dorim să fie respectate și ale noastre.', s: { obiecte: COMUNITATI } },
  { c: 'B', q: { text: 'Cum ajuți o tradiție să nu se piardă?', var: ['o învăț și o arăt altora', 'o uit, că e veche', 'o păstrez doar pentru mine'], corect: 'o învăț și o arăt altora', bine: 'Corect! Așa devii și tu o verigă din lanțul generațiilor.', rau: 'O tradiție se pierde când nimeni n-o mai duce mai departe. O înveți și o arăți altora.' }, s: { obiecte: PASTRAM } },
  { c: 'B', q: { text: 'O colegă nouă are alt obicei de Anul Nou. Ce faci?', var: ['o rog să ne povestească despre el', 'râd de obiceiul ei', 'îi spun că al meu e mai bun'], corect: 'o rog să ne povestească despre el', bine: 'Bravo! Așa afli ceva nou și o faci să se simtă bine primită.', rau: 'Fiecare obicei e drag celui care îl ține. O rogi să povestească despre el și afli ceva nou.' }, s: { obiecte: COMUNITATI } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: să crezi că tradițiile sunt doar la sat. Și orașele au tradițiile lor: zilele orașului, târguri de meșteșuguri, festivaluri de folclor.', s: { obiecte: ORAS } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să crezi că tradițiile sunt demodate. Iile sunt purtate cu drag și azi, iar ceramica tradițională e cumpărată și de oameni din alte țări. Vechi nu înseamnă demodat.', s: { obiecte: VECHI } },
  { c: 'B', q: { text: 'Tradițiile există...', var: ['și la sat, și la oraș', 'doar la sat', 'doar în muzee'], corect: 'și la sat, și la oraș', bine: 'Corect! Orașele au și ele zilele lor, târguri și festivaluri.', rau: 'Tradițiile nu sunt doar la sat sau doar în muzee. Le găsim și la sat, și la oraș.' }, s: { obiecte: ORAS } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să crezi că tradiția ta e mai bună decât a altora. Nicio tradiție nu e mai bună. Dacă un obicei ți se pare ciudat, întrebi ce înseamnă, fără să râzi.', s: { obiecte: RESPECT } },
  { c: 'B', q: { text: 'Un coleg dansează un dans tradițional pe care nu-l știi. Ce faci?', var: ['îl rog să mă învețe', 'râd de el', 'spun că dansul meu e mai bun'], corect: 'îl rog să mă învețe', bine: 'Bravo! Așa înveți un dans nou și câștigi un prieten.', rau: 'Dansul acela e drag colegului tău. În loc să râzi, îl rogi să te învețe.' }, s: { obiecte: RESPECT } },
  { c: 'B', poza: 'arata', t: 'Iar dacă locuiești în altă țară, păstrezi tradițiile familiei și le cunoști și pe ale locului unde trăiești acum. Ai astfel două comori, nu una.', s: { obiecte: DOUA } },
  { c: 'C', poza: 'bucuros', t: 'Duminică o rog pe bunica să mă învețe un cântec vechi din satul ei!' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre tradițiile locale.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Tradiția: obicei transmis din generație în generație.', 'Fiecare localitate și fiecare zonă are tradițiile ei.', 'Portul popular: ia, fota, brâul, opincile, cojocul.', 'Meșteșuguri: ceramica de Horezu, ouăle din Bucovina, porțile din Maramureș.', 'Iarna: colindul, Plugușorul, Sorcova, Capra. Primăvara: Mărțișorul.', 'Folclorul: cântece, dansuri (hora), povești, ghicitori, proverbe.', 'Le păstrăm învățând de la bunici și participând la sărbători.', 'Respectăm tradițiile tuturor comunităților.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['generație: oamenii de aceeași vârstă', 'port popular: îmbrăcămintea tradițională', 'meșteșug: lucru făcut cu mâna, după tehnici vechi', 'folclor: cântecele, dansurile și poveștile poporului', 'nedeie: sărbătoare populară de la munte', 'comunitate: oamenii care trăiesc împreună'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Tradiția este un obicei păstrat și transmis din generație în generație.',
    'Tradițiile locale sunt ale unei localități sau ale unei zone; fiecare zonă le are pe ale ei.',
    'Portul popular: ia, fota sau catrința, cămașa, brâul, opincile, cojocul și căciula.',
    'Meșteșuguri: ceramica de Horezu, ouăle încondeiate din Bucovina, porțile sculptate din Maramureș, covoarele țesute.',
    'Obiceiuri de peste an: colindul, Steaua, Plugușorul (31 decembrie), Sorcova (1 ianuarie), Capra; Mărțișorul (1 martie).',
    'Folclorul: cântecele, dansurile (hora, sârba, călușul), doinele, poveștile, ghicitorile și proverbele poporului.',
    'Tradițiile ne arată de unde venim și ne adună; le păstrăm învățându-le și ducându-le mai departe.',
    'Respectăm tradițiile tuturor comunităților; nicio tradiție nu e mai bună decât alta.',
  ],
  cuvinte: [
    { cuvant: 'generație', sens: 'oamenii de aceeași vârstă (bunicii, părinții, copiii)' },
    { cuvant: 'port popular', sens: 'îmbrăcămintea tradițională a unei zone' },
    { cuvant: 'meșteșug', sens: 'lucru făcut cu mâna, cu pricepere, după tehnici vechi' },
    { cuvant: 'folclor', sens: 'creațiile poporului, transmise din gură în gură' },
    { cuvant: 'nedeie', sens: 'sărbătoare populară de vară, la munte' },
    { cuvant: 'comunitate', sens: 'oamenii care trăiesc împreună și se simt legați' },
  ],
  intrebari: [
    { q: 'Ce este o tradiție?', r: 'Un obicei păstrat și transmis din generație în generație.' },
    { q: 'Numește două obiceiuri de iarnă.', r: 'De exemplu: colindul și Sorcova (sau Plugușorul, Capra, Steaua).' },
    { q: 'Cum poți ajuta o tradiție să nu se piardă?', r: 'O înveți de la cei mai în vârstă și o arăți altora.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O tradiție este un obicei transmis din generație în generație.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('O tradiție se transmite...', null, 'din generație în generație', ['doar la televizor', 'o singură dată'], 'De la bunici la părinți, de la părinți la copii.'),
    e('Care este un dans popular?', null, 'hora', ['un joc pe calculator', 'o cursă de mașini'], 'Hora se dansează în cerc, cu mâinile prinse.'),
    e('Ce dăruim la începutul primăverii?', null, 'Mărțișorul', ['Sorcova', 'Plugușorul'], 'Pe întâi martie dăruim Mărțișorul.'),
    e('Ce este ia?', null, 'o cămașă tradițională', ['un instrument muzical', 'o mâncare'], 'Ia face parte din portul popular.'),
    // mediu
    e('Unde se face ceramica pictată de mână, ocrotită de UNESCO?', null, 'la Horezu', ['în Dobrogea', 'la Constanța'], 'Ceramica de Horezu e pe lista comorilor omenirii.'),
    e('Unde se încondeiază ouă cu modele fine?', null, 'în Bucovina', ['la mare', 'în Delta Dunării'], 'Ouăle încondeiate din Bucovina sunt foarte cunoscute.'),
    e('Cu ce obicei se merge în ultima seară a anului?', null, 'cu Plugușorul', ['cu Mărțișorul', 'cu culesul viei'], 'Plugușorul se face în ajunul Anului Nou.'),
    e('Cântecele, dansurile și poveștile poporului formează...', null, 'folclorul', ['moda', 'meteorologia'], 'Folclorul trece din gură în gură.'),
    e('Prin ce se deosebește moda de tradiție?', null, 'moda trece repede', ['moda ține sute de ani', 'nu se deosebesc'], 'Tradiția rămâne mulți ani, moda vine și trece.'),
    // de gândire
    e('Care dintre acestea este o tradiție a orașelor?', null, 'zilele orașului', ['un magazin nou', 'o stradă asfaltată'], 'Și orașele au tradiții: zilele orașului, târgurile.'),
    e('Un obicei al unui coleg ți se pare ciudat. Ce faci?', null, 'întreb ce înseamnă', ['râd de el', 'îi spun să renunțe la el'], 'Fiecare obicei e drag celui care îl ține.'),
    e('O tradiție se pierde atunci când...', null, 'nimeni n-o mai duce mai departe', ['o învață copiii', 'se face la sărbători'], 'Tradiția trăiește cât timp o ducem mai departe.'),
    e('Un copil care locuiește în altă țară poate...', null, 'să păstreze tradițiile familiei și să le cunoască pe ale locului', ['să nu mai aibă nicio tradiție', 'să râdă de tradițiile locului'], 'Are astfel două comori, nu una.'),
  ];
}
