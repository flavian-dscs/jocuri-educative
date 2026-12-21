// Istorie, clasa a IV-a (varianta Integrală): Copilăria de ieri și de azi în comunitatea locală — toată lecția de la
// școală, spusă concis. Ce știm deja: sursele istorice (orale, scrise, imagini, obiecte), generațiile pe axa timpului,
// secolul trecut. Jocuri și jucării de altădată (făcute în casă, jocuri de afară). Școala de altădată (tăblița cu
// condei, tocul cu peniță și călimara, o sală pentru mai multe clase, uniforma). Viața de zi cu zi (munca copiilor, lampa
// cu gaz, scrisorile, telefonul fix, hainele, sărbătorile, sănătatea). Copilăria de azi (Convenția cu privire la
// drepturile copilului, 1989; Ziua Copilului). Cum cercetăm trecutul în comunitatea locală (interviul, Ion Creangă –
// „Amintiri din copilărie”, muzeul, Muzeul Național al Satului). Exersăm: tabelul ieri – azi – la fel. Capcane:
// fotografiile alb-negru, anacronismul, amintirile înfrumusețate, sat și oraș. Varianta De bază: cl4-copilaria-ieri-azi.
// Profesor: Clepsi.
import { FINAL, cu, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-copilaria-ieri-azi-integral', baza: 'cl4-copilaria-ieri-azi', titlu: 'Copilăria de ieri și de azi', icon: '🪀', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-copilaria'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Jocuri și jucării', 'Școala de altădată', 'Viața de zi cu zi', 'Copilăria de azi', 'Cum cercetăm trecutul', 'Exersăm împreună', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri

// Pornim și Ce știm deja
const CUTIE = [ob('cu1', '🖼️', 'fotografii vechi', 130, 150, 84), ob('cu2', '📒', 'un caiet îngălbenit', 312, 150, 84), ob('cu3', '🧵', 'o păpușă din cârpe', 494, 150, 84), et('cu4', 'COMUNITATEA LOCALĂ: satul sau orașul nostru', 312, 300, '#bbf7d0', 18)];
const SURSE = [
  et('s1', 'ORALE: amintiri povestite', 312, 60, '#fde68a', 19), et('s2', 'SCRISE: caiete, scrisori, cărți', 312, 140, '#bfdbfe', 19),
  et('s3', 'IMAGINI: fotografii, desene', 312, 220, '#bbf7d0', 19), et('s4', 'OBIECTE: jucării, haine, unelte', 312, 300, '#fecaca', 19),
];
const AXA = [
  { k: 'ax', w: '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', x: 312, y: 170, m: 22, c: '#ffffff' },
  ob('g1', '🧓', 'străbunicii', 90, 95, 56), ob('g2', '👵', 'bunicii', 240, 95, 56), ob('g3', '👩', 'părinții', 390, 95, 56), ob('g4', '🧒', 'tu', 540, 95, 56),
  et('a1', 'acum 80 de ani', 90, 215, '#fde68a', 15), et('a2', 'acum 50 de ani', 240, 215, '#fde68a', 15), et('a3', 'acum 30 de ani', 390, 215, '#fde68a', 15), et('a4', 'azi', 540, 215, '#bbf7d0', 15),
  et('a5', 'GENERAȚIE: cam 25 – 30 de ani', 312, 275, '#fffbea', 17),
  et('a6', 'secolul al XX-lea (trecut)', 190, 330, '#e5e7eb', 16), et('a7', 'secolul al XXI-lea, din 2001', 470, 330, '#bbf7d0', 16),
];

// Jocuri și jucării
const JUCARII = [
  ob('j1', '🧵', 'păpuși din cârpe', 90, 130, 66), ob('j2', '🌽', 'păpuși din foi de porumb', 240, 130, 66), ob('j3', '🌿', 'fluiere de salcie', 390, 130, 66), ob('j4', '🪵', 'căruțe de lemn', 540, 130, 66),
  et('j5', 'mingea: un ghem de cârpe cusute strâns', 312, 300, '#fde68a', 18),
];
const DE_CE = [ob('dc1', '🪙', 'bani puțini', 160, 140, 90), ob('dc2', '🏪', 'magazine departe, la oraș', 464, 140, 90), et('dc3', 'lemn, lână, cârpe, foi de porumb', 312, 300, '#bbf7d0', 19)];
const AFARA = [
  et('f1', 'țurca', 100, 60, '#bbf7d0', 19), et('f2', 'arșicele', 250, 60, '#bbf7d0', 19), et('f3', 'șotronul', 400, 60, '#bbf7d0', 19), et('f4', 'coarda', 530, 60, '#bbf7d0', 19),
  et('f5', 'leapșa', 120, 130, '#bbf7d0', 19), et('f6', 'de-a v-ați ascunselea', 330, 130, '#bbf7d0', 19), et('f7', 'elasticul', 530, 130, '#bbf7d0', 19),
  ob('f8', '⚽', 'fotbal pe maidan', 312, 240, 60), et('f9', 'afară, în grupuri mari', 312, 330, '#fde68a', 19),
];

// Școala de altădată
const TABLITA = [
  ob('tb1', '🔲', 'tăblița și condeiul', 130, 140, 80), ob('tb2', '🖋️', 'tocul cu peniță', 312, 140, 80), ob('tb3', '🖊️', 'pixul: mult mai târziu', 494, 140, 80),
  et('tb4', 'întâi tăblița, apoi tocul, apoi pixul', 312, 300, '#fde68a', 19),
];
const SCOALA = [
  ob('sc1', '🏫', 'o sală, mai multe clase', 112, 130, 80), ob('sc2', '🥾', 'pe jos, kilometri întregi', 312, 130, 80), ob('sc3', '👕', 'uniforma, pe vremea bunicilor', 512, 130, 80),
  et('sc4', 'un singur învățător pentru mai multe clase', 312, 300, '#fffbea', 18),
];

// Viața de zi cu zi
const MUNCA = [
  ob('m1', '🪣', 'apă de la fântână', 90, 130, 70), ob('m2', '🐑', 'păzeau animalele', 240, 130, 70), ob('m3', '🌾', 'strângeau fânul', 390, 130, 70), ob('m4', '🏚️', 'puțini ani de școală', 540, 130, 70),
  et('m5', 'copilăria nu era doar joacă', 312, 300, '#fecaca', 20),
];
const ACASA = [ob('ac1', '🪔', 'lampa cu gaz', 112, 130, 80), ob('ac2', '🔥', 'soba cu lemne', 312, 130, 80), ob('ac3', '📺', 'televizorul alb-negru', 512, 130, 80), et('ac4', 'multe sate: încă fără curent electric', 312, 300, '#fffbea', 18)];
const COMUNICARE = [ob('co1', '✉️', 'scrisori', 112, 130, 80), ob('co2', '☎️', 'telefonul fix, cu fir', 312, 130, 80), ob('co3', '📻', 'radioul', 512, 130, 80), et('co4', 'răspunsul venea după zile întregi', 312, 300, '#fffbea', 18)];
const SARBATORI = [
  ob('sb1', '🧶', 'haine cusute în casă', 112, 120, 76), ob('sb2', '👞', 'opinci', 312, 120, 76), ob('sb3', '⭐', 'colindul, Steaua', 512, 120, 76),
  et('sb4', 'Plugușorul, Sorcova: obiceiuri de iarnă', 312, 290, '#bbf7d0', 18),
];
const SANATATE = [ob('sn1', '🩺', 'medici puțini, la sat', 160, 150, 90), ob('sn2', '💉', 'azi: vaccinuri și spitale', 464, 150, 90)];

// Copilăria de azi
const AZI = [ob('z1', '📱', 'telefoane, tablete', 112, 130, 80), ob('z2', '💻', 'calculatoare la școală', 312, 130, 80), ob('z3', '📞', 'apel video cu bunicii', 512, 130, 80), et('z4', 'dar și: prea mult timp în fața ecranelor', 312, 300, '#fecaca', 18)];
const DREPTURI = [
  et('dr0', 'Convenția cu privire la drepturile copilului, 1989', 312, 50, '#bfdbfe', 17),
  ob('dr1', '🏫', 'educație', 90, 160, 64), ob('dr2', '🩺', 'sănătate', 230, 160, 64), ob('dr3', '⚽', 'joacă', 370, 160, 64), ob('dr4', '🛡️', 'fără muncă grea', 515, 160, 64),
  et('dr5', '1 iunie: Ziua Copilului', 312, 320, '#fde68a', 20),
];
const LA_FEL = [ob('lf1', '🤝', 'prietenii', 112, 140, 80), ob('lf2', '🎲', 'joaca', 312, 140, 80), ob('lf3', '⭐', 'colindul', 512, 140, 80), et('lf4', 'ce a rămas la fel', 312, 300, '#bbf7d0', 22)];

// Cum cercetăm trecutul
const INTREBARI = coloanaCuv([['q1', 'Ce jocuri jucai?'], ['q2', 'Cum arăta școala ta?'], ['q3', 'Ce treburi aveai acasă?'], ['q4', 'Cum sărbătoreați Crăciunul?']], 70, { m: 20, bg: '#fffbea' }, 70);
const INTERVIU = [ob('iv1', '📝', 'notezi', 130, 150, 80), ob('iv2', '📷', 'fotografiezi, cu voie', 312, 150, 80), ob('iv3', '🙏', 'mulțumești', 494, 150, 80), et('iv4', 'INTERVIU: întrebări puse unei persoane', 312, 300, '#fde68a', 19)];
const CREANGA = [
  ob('cr1', '📖', '„Amintiri din copilărie”', 160, 140, 100), ob('cr2', '🏡', 'Humulești, județul Neamț', 464, 140, 100),
  et('cr3', 'Ion Creangă: copilăria lui Nică', 312, 300, '#fde68a', 19),
];
const MUZEU = [
  ob('mu1', '🏛️', 'muzeul orașului', 112, 130, 80), ob('mu2', '🗂️', 'colțul muzeal al școlii', 312, 130, 80), ob('mu3', '🏘️', 'Muzeul Satului, București', 512, 130, 80),
  et('mu4', '„Dimitrie Gusti”: case aduse din toată țara', 312, 300, '#bbf7d0', 18),
];

// Exersăm: tabelul cu trei coloane; cartonașele pornesc jos și se mută în coloane
const CAP3 = [et('h1', 'IERI', 110, 50, '#fde68a', 22), et('h2', 'AZI', 312, 50, '#bbf7d0', 22), et('h3', 'LA FEL', 514, 50, '#bfdbfe', 22)];
const POZ = {
  jos: { lampa: [130, 290], tableta: [312, 290], colind: [494, 290], tablita: [200, 350], prieteni: [430, 350] },
  sus: { lampa: [110, 120], tablita: [110, 180], tableta: [312, 120], colind: [514, 120], prieteni: [514, 180] },
};
const TXT = { lampa: 'lampa cu gaz', tableta: 'tableta', colind: 'colindul', tablita: 'tăblița cu condei', prieteni: 'jocul cu prietenii' };
const tabel3 = (sus = [], lum = []) => [
  ...CAP3,
  ...Object.keys(TXT).map((k) => {
    const [x, y] = (sus.includes(k) ? POZ.sus : POZ.jos)[k];
    return { ...et('x' + k, TXT[k], x, y, sus.includes(k) ? '#ffffff' : '#e5e7eb', 17), ...(lum.includes(k) ? { lumina: true } : {}) };
  }),
];

// Capcane
const FOTO = [ob('fo1', '🖼️', 'fotografie alb-negru', 160, 150, 100), ob('fo2', '🌈', 'dar lumea avea culori', 464, 150, 100)];
const ANACRONISM = [
  ob('an1', '👦', 'bunicul, copil', 200, 140, 100), { ...ob('an2', '📱', 'telefon mobil?', 420, 140, 80), tai: true },
  et('an3', 'ANACRONISM: amestecăm epocile', 312, 300, '#fecaca', 20),
];
const MARTURII = [
  ob('mr1', '🏡', 'copilărie la sat', 112, 130, 80), ob('mr2', '🏙️', 'copilărie la oraș', 312, 130, 80), ob('mr3', '👵', 'amintiri: mai frumoase?', 512, 130, 80),
  et('mr4', 'comparăm mai multe mărturii', 312, 300, '#bbf7d0', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre copilăria de ieri și de azi: cum se jucau, cum învățau și cum trăiau copiii de altădată, ce s-a schimbat și ce a rămas la fel.' },
  { c: 'C', poza: 'gandeste', t: 'În podul bunicilor am găsit o cutie cu fotografii vechi, un caiet îngălbenit și o păpușă din cârpe. Sunt lucruri de istorie?', s: { obiecte: CUTIE.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Sigur că da! Copilăria de altădată o putem cerceta chiar în familie și în comunitatea locală, adică în satul sau în orașul în care trăim.', s: { obiecte: cu(CUTIE, 'cu4', { lumina: true }) } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Să ne amintim: tot ce ne ajută să aflăm cum era viața în trecut se numește sursă istorică. Sursele pot fi orale, adică amintiri povestite, scrise, ca scrisorile și caietele, imagini, ca fotografiile, și obiecte, ca jucăriile sau hainele vechi.', s: { obiecte: SURSE } },
  { c: 'B', q: { text: 'Păpușa din cârpe a străbunicii este o sursă:', var: ['obiect', 'orală', 'scrisă'], corect: 'obiect', bine: 'Corect! Păpușa este un obiect rămas din trecut.', rau: 'Păpușa nu este povestită și nici scrisă. Este un obiect, o urmă rămasă din copilăria străbunicii.' }, s: { obiecte: cu(SURSE, 's4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum așezăm generațiile pe axa timpului. O generație înseamnă cam douăzeci și cinci sau treizeci de ani: atât e, de obicei, între părinți și copiii lor. Părinții tăi au fost copii acum cam treizeci de ani, bunicii acum cam cincizeci, iar străbunicii acum cam optzeci.', s: { obiecte: AXA.slice(0, 10) } },
  { c: 'B', poza: 'arata', t: 'Secolul nostru, al douăzeci și unulea, a început în anul două mii unu. Bunicii și străbunicii au fost copii în secolul trecut, al douăzecilea.', s: { obiecte: AXA } },
  { c: 'B', q: { text: 'Bunica a fost copil acum cam 50 de ani. În ce secol a fost asta?', rostit: 'Bunica a fost copil acum cam cincizeci de ani. În ce secol a fost asta?', var: ['în secolul trecut, al XX-lea', 'în secolul nostru, al XXI-lea', 'în Antichitate'], corect: 'în secolul trecut, al XX-lea', bine: 'Corect! Secolul nostru a început în anul două mii unu. Copilăria bunicii a fost înainte, în secolul al douăzecilea.', rau: 'Secolul nostru a început în anul două mii unu. Acum cincizeci de ani era încă secolul trecut, al douăzecilea.' }, s: { obiecte: cu(AXA, ['g2', 'a2', 'a6'], { lumina: true }) } },

  // Jocuri și jucării
  { cap: 2, c: 'B', poza: 'arata', t: 'Copiii de altădată își făceau singuri multe jucării, uneori cu ajutorul părinților: păpuși din cârpe sau din foi de porumb, fluiere din ramuri de salcie, căruțe de lemn. Mingea era adesea un ghem de cârpe cusute strâns.', s: { obiecte: JUCARII } },
  { c: 'C', poza: 'gandeste', t: 'De ce nu-și cumpărau jucării de la magazin?' },
  { c: 'B', poza: 'arata', t: 'Mai ales la sat, banii erau puțini, iar magazinele erau departe, la oraș. Așa că foloseau ce găseau în jur: lemn, lână, cârpe și foi de porumb.', s: { obiecte: DE_CE } },
  { c: 'B', poza: 'arata', t: 'Se jucau mult afară, în grupuri mari: țurca, arșicele, șotronul, coarda, leapșa, de-a v-ați ascunselea. Pe vremea bunicilor, copiii săreau elasticul și jucau fotbal pe maidan, cu porțile făcute din două pietre.', s: { obiecte: AFARA } },
  { c: 'B', q: { text: 'Din ce era făcută adesea mingea copiilor de demult?', var: ['din cârpe cusute strâns', 'din plastic', 'din cauciuc colorat'], corect: 'din cârpe cusute strâns', bine: 'Bravo! Copiii își făceau mingea dintr-un ghem de cârpe.', rau: 'Mingile de plastic sau de cauciuc erau rare și scumpe. Copiii își făceau mingea din cârpe cusute strâns.' }, s: { obiecte: cu(JUCARII, 'j5', { lumina: true }) } },
  { c: 'B', q: { text: 'Care joc se juca de demult și se joacă și azi?', var: ['șotronul', 'jocul pe tabletă', 'jocul pe calculator'], corect: 'șotronul', bine: 'Corect! Șotronul, coarda și de-a v-ați ascunselea au rămas până azi.', rau: 'Tabletele și calculatoarele nu existau pe vremea bunicilor. Șotronul, în schimb, se juca și atunci, și acum.' }, s: { obiecte: cu(AFARA, 'f3', { lumina: true }) } },

  // Școala de altădată
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum mai bine de o sută de ani, mulți elevi scriau pe o tăbliță, cu un condei, și o ștergeau după lecție. Caietele erau scumpe. Mai târziu, caietele au ajuns la toți elevii, iar ei scriau cu tocul cu peniță, pe care îl înmuiau în călimara cu cerneală. Pixul a ajuns în școli mult mai târziu.', s: { obiecte: TABLITA } },
  { c: 'C', poza: 'gandeste', t: 'Cu tocul cu peniță nu se făceau pete de cerneală?' },
  { c: 'B', poza: 'arata', t: 'Ba da! De aceea elevii scriau încet și foarte atent. La sat, școala era adesea o clădire mică, iar un singur învățător preda uneori la mai multe clase deodată, în aceeași sală. Mulți copii mergeau pe jos kilometri întregi, pe ploaie sau pe zăpadă.', s: { obiecte: cu(SCOALA, ['sc1', 'sc2', 'sc4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe vremea bunicilor, elevii purtau uniformă la școală, la fel în toată țara. Bunicii îți pot povesti cum arăta uniforma lor.', s: { obiecte: cu(SCOALA, 'sc3', { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce scriau elevii pe tăbliță?', var: ['cu un condei', 'cu un pix', 'cu o tastatură'], corect: 'cu un condei', bine: 'Bravo! Scriau pe tăbliță cu un condei și o ștergeau după lecție.', rau: 'Pixul a venit mult mai târziu, iar tastatura e de azi. Pe tăbliță se scria cu un condei.' }, s: { obiecte: cu(TABLITA, 'tb1', { lumina: true }) } },
  { c: 'B', q: { text: 'În ce ordine au apărut în școli?', var: ['tăblița, tocul cu peniță, pixul', 'pixul, tăblița, tocul cu peniță', 'tocul cu peniță, pixul, tăblița'], corect: 'tăblița, tocul cu peniță, pixul', bine: 'Corect! Întâi tăblița, apoi tocul cu peniță și, mult mai târziu, pixul.', rau: 'Cel mai vechi este tăblița, apoi a venit tocul cu peniță, iar pixul a ajuns în școli cel mai târziu.' }, s: { obiecte: cu(TABLITA, 'tb4', { lumina: true }) } },

  // Viața de zi cu zi
  { cap: 4, c: 'B', poza: 'arata', t: 'Copilăria de atunci nu era doar joacă. La sat, copiii aduceau apă de la fântână, păzeau animalele, ajutau la câmp și la strânsul fânului. Mulți au mers la școală doar câțiva ani, pentru că familia avea nevoie de ajutorul lor.', s: { obiecte: MUNCA } },
  { c: 'C', poza: 'gandeste', t: 'Și seara se uitau la televizor?' },
  { c: 'B', poza: 'arata', t: 'Pe vremea străbunicilor, în multe sate nu era încă curent electric. Casele erau luminate cu lampa cu gaz și încălzite cu soba cu lemne. Televizorul a ajuns în case abia pe vremea bunicilor, la început alb-negru și cu puține emisiuni.', s: { obiecte: ACASA } },
  { c: 'B', poza: 'arata', t: 'Ca să vorbească cu rudele plecate departe, oamenii scriau scrisori și așteptau zile întregi răspunsul. Știrile le aflau la radio. Mai târziu a apărut telefonul fix, legat cu fir, dar nu îl avea toată lumea.', s: { obiecte: COMUNICARE } },
  { c: 'B', q: { text: 'Cum vorbeau străbunicii cu rudele plecate departe?', var: ['prin scrisori', 'prin mesaje pe telefonul mobil', 'prin apel video'], corect: 'prin scrisori', bine: 'Corect! Scriau scrisori și așteptau zile întregi răspunsul.', rau: 'Telefonul mobil și apelul video sunt de azi. Străbunicii scriau scrisori.' }, s: { obiecte: cu(COMUNICARE, 'co1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Hainele erau adesea cusute în casă. La sat, oamenii purtau portul popular, iar copiii purtau opinci sau umblau desculți vara. Iarna, copiii mergeau cu colindul, cu Steaua, cu Plugușorul și cu Sorcova.', s: { obiecte: SARBATORI } },
  { c: 'B', poza: 'arata', t: 'Medicii erau puțini, mai ales la sat, iar unele boli care azi se tratează ușor erau atunci greu de vindecat. Vaccinurile, medicii și spitalele de azi au schimbat mult viața copiilor.', s: { obiecte: SANATATE } },
  { c: 'B', q: { text: 'Cu ce se luminau multe case de la sat pe vremea străbunicilor?', var: ['cu lampa cu gaz', 'cu becuri electrice', 'cu lanterna telefonului'], corect: 'cu lampa cu gaz', bine: 'Bravo! În multe sate nu era încă curent electric, așa că se folosea lampa cu gaz.', rau: 'În multe sate nu era încă curent electric. Casele erau luminate cu lampa cu gaz.' }, s: { obiecte: cu(ACASA, 'ac1', { lumina: true }) } },

  // Copilăria de azi
  { cap: 5, c: 'B', poza: 'arata', t: 'Azi, mulți copii au jucării cumpărate, telefoane și tablete. Învață în școli cu calculatoare și pot vorbi oricând cu bunicii, chiar și prin apel video. Dar stăm adesea prea mult în fața ecranelor și ne jucăm mai puțin afară.', s: { obiecte: AZI } },
  { c: 'B', poza: 'arata', t: 'Copiii de azi au drepturi scrise într-o înțelegere între țările lumii: Convenția cu privire la drepturile copilului, din anul o mie nouă sute optzeci și nouă. Orice copil are dreptul la educație, la sănătate, la joacă și să fie ocrotit de munca grea. Pe întâi iunie sărbătorim Ziua Copilului.', s: { obiecte: DREPTURI } },
  { c: 'C', poza: 'gandeste', t: 'Atunci s-a schimbat totul față de copilăria bunicilor?' },
  { c: 'B', poza: 'arata', t: 'Nu chiar totul! Ca și bunicii, ne jucăm cu prietenii, ne bucurăm de sărbători și mergem cu colindul. Când comparăm, căutăm și deosebirile, și asemănările.', s: { obiecte: LA_FEL } },
  { c: 'B', q: { text: 'Ce drept au azi toți copiii?', var: ['dreptul la educație și la joacă', 'să muncească greu', 'să nu meargă la școală'], corect: 'dreptul la educație și la joacă', bine: 'Corect! Educația, sănătatea și joaca sunt drepturi ale fiecărui copil.', rau: 'Copiii au dreptul la educație, la sănătate și la joacă, și sunt ocrotiți de munca grea.' }, s: { obiecte: cu(DREPTURI, ['dr1', 'dr3'], { lumina: true }) } },
  { c: 'B', q: { text: 'În ce zi sărbătorim Ziua Copilului?', var: ['întâi iunie', 'întâi decembrie', 'întâi martie'], corect: 'întâi iunie', bine: 'Bravo! Pe întâi iunie este Ziua Copilului.', rau: 'Întâi decembrie e Ziua Națională, iar întâi martie e ziua mărțișorului. Ziua Copilului este pe întâi iunie.' }, s: { obiecte: cu(DREPTURI, 'dr5', { lumina: true }) } },

  // Cum cercetăm trecutul
  { cap: 6, c: 'B', poza: 'arata', t: 'Cum aflăm toate acestea? Cel mai simplu e un interviu cu un bunic, o bunică sau un vecin în vârstă. Interviul înseamnă întrebări puse unei persoane. Le pregătim dinainte și le scriem pe o foaie.', s: { obiecte: INTREBARI } },
  { c: 'B', q: { text: 'Care este o întrebare bună pentru interviul cu bunica?', var: ['Cum era școala ta?', 'Ce culoare îmi place mie?', 'Cât este ceasul?'], corect: 'Cum era școala ta?', bine: 'Bravo! Întrebarea te ajută să afli cum era copilăria ei.', rau: 'La interviu întrebăm despre trecutul celui intervievat. O întrebare bună este: cum era școala ta?' }, s: { obiecte: cu(INTREBARI, 'q2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La interviu asculți cu atenție și notezi răspunsurile. Dacă primești voie, fotografiezi un obiect din copilăria celui intervievat. La final, îi mulțumești pentru timpul și amintirile lui.', s: { obiecte: INTERVIU } },
  { c: 'B', poza: 'arata', t: 'Avem și surse scrise. Ion Creangă și-a povestit copilăria în cartea Amintiri din copilărie. A crescut în satul Humulești, acum aproape două sute de ani. Prin ochii lui Nică, aflăm cum mergea la școală, cum fugea la scăldat și ce pozne făcea.', s: { obiecte: CREANGA } },
  { c: 'B', poza: 'arata', t: 'În comunitatea locală putem vizita muzeul orașului sau colțul muzeal al școlii, cu obiecte și fotografii vechi. Iar la București, Muzeul Național al Satului Dimitrie Gusti are case adevărate, aduse din toată țara.', s: { obiecte: MUZEU } },
  { c: 'B', q: { text: 'Pentru un istoric, cartea „Amintiri din copilărie” este:', rostit: 'Pentru un istoric, cartea Amintiri din copilărie, de Ion Creangă, este:', var: ['o sursă scrisă', 'o sursă orală', 'un obiect de joacă'], corect: 'o sursă scrisă', bine: 'Corect! Creangă și-a pus amintirile pe hârtie: este o sursă scrisă.', rau: 'O amintire povestită cu glas tare e o sursă orală. Cartea lui Creangă e scrisă, deci e o sursă scrisă.' }, s: { obiecte: cu(CREANGA, 'cr1', { lumina: true }) } },

  // Exersăm împreună
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum compari tu. Pe tablă e un tabel cu trei coloane: ieri, azi și ce a rămas la fel. Jos ai cinci cartonașe. Unde punem colindul?', s: { obiecte: tabel3([], ['colind']) } },
  { c: 'C', poza: 'bucuros', t: 'La coloana la fel! Și bunicii mergeau cu colindul, și noi mergem. Tot acolo pun și jocul cu prietenii.', s: { obiecte: tabel3(['colind', 'prieteni'], ['prieteni']) } },
  { c: 'B', q: { text: 'Lampa cu gaz: în ce coloană o punem?', var: ['ieri', 'azi', 'la fel'], corect: 'ieri', bine: 'Corect! Azi casele au curent electric, iar lampa cu gaz a rămas în trecut.', rau: 'Lampa cu gaz lumina casele pe vremea străbunicilor. Azi avem curent electric, deci o punem la ieri.' }, s: { obiecte: tabel3(['colind', 'prieteni'], ['lampa']) } },
  { c: 'B', q: { text: 'Tableta: în ce coloană o punem?', var: ['azi', 'ieri', 'la fel'], corect: 'azi', bine: 'Bravo! Tableta ține de copilăria de azi. Bunicii nu au avut așa ceva.', rau: 'Bunicii nu au avut tablete când erau copii. Tableta ține de copilăria de azi.' }, s: { obiecte: tabel3(['colind', 'prieteni', 'lampa'], ['tableta']) } },
  { c: 'B', poza: 'arata', t: 'Iar tăblița cu condei merge la ieri. Un istoric bun nu spune doar ce s-a schimbat, ci și ce a rămas la fel.', s: { obiecte: tabel3(['colind', 'prieteni', 'lampa', 'tableta', 'tablita'], ['tablita']) } },

  // Capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Prima capcană: fotografiile vechi sunt alb-negru, dar lumea de atunci avea culori, ca azi! Multă vreme, aparatele de fotografiat nu puteau prinde culorile, iar fotografiile color erau rare.', s: { obiecte: FOTO } },
  { c: 'B', q: { text: 'De ce sunt alb-negru multe fotografii vechi?', var: ['așa fotografiau aparatele de atunci', 'lumea nu avea culori', 'oamenii nu vedeau culorile'], corect: 'așa fotografiau aparatele de atunci', bine: 'Corect! Lumea era colorată, dar aparatele fotografiau, de obicei, doar în alb și negru.', rau: 'Lumea avea culori și atunci. Aparatele de fotografiat de demult prindeau, de obicei, doar albul și negrul.' }, s: { obiecte: cu(FOTO, 'fo2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să amestecăm epocile. Dacă într-un desen bunicul, copil fiind, vorbește la telefonul mobil, desenul greșește. O astfel de greșeală se numește anacronism.', s: { obiecte: ANACRONISM } },
  { c: 'B', q: { text: 'Care obiect NU putea fi în copilăria străbunicilor?', rostit: 'Care obiect nu putea fi în copilăria străbunicilor?', var: ['tableta', 'tăblița cu condei', 'lampa cu gaz'], corect: 'tableta', bine: 'Bravo! Tableta a apărut abia în zilele noastre. Ar fi fost un anacronism.', rau: 'Tăblița cu condei și lampa cu gaz erau chiar obiecte din vremea străbunicilor. Tableta e de azi.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: amintirile nu sunt fotografii exacte. Unii bunici își amintesc mai ales lucrurile frumoase, alții mai ales greutățile. Iar copilăria nu era la fel pentru toți: la sat și la oraș, în familii bogate și în familii sărace, era foarte diferită. De aceea, istoricul compară mai multe mărturii.', s: { obiecte: MARTURII } },
  { c: 'B', q: { text: 'Bunicul spune: „Pe vremea mea era totul mai bine.” Ce face un istoric?', rostit: 'Bunicul spune: pe vremea mea era totul mai bine. Ce face un istoric?', var: ['ascultă și alte mărturii', 'îl crede pe loc', 'nu-l ascultă deloc'], corect: 'ascultă și alte mărturii', bine: 'Corect! Ascultă cu respect, apoi compară cu alte mărturii și surse.', rau: 'Amintirile pot fi înfrumusețate. Istoricul ascultă cu respect, dar compară mai multe mărturii.' }, s: { obiecte: cu(MARTURII, 'mr4', { lumina: true }) } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre copilăria de ieri și de azi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Surse: orale, scrise, imagini, obiecte.', 'Generații: părinții, bunicii, străbunicii; secolul trecut, al XX-lea.', 'Ieri: jucării făcute în casă, jocuri afară, în grupuri mari.', 'Școala: tăblița, tocul cu peniță, o sală pentru mai multe clase.', 'Acasă: muncă, lampa cu gaz, scrisori, puțini medici.', 'Azi: drepturile copilului (1989); Ziua Copilului, pe 1 iunie.', 'La fel: joaca, prietenii, colindul. Comparăm mai multe mărturii.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['generație: cam 25 – 30 de ani, de la părinți la copii', 'comunitate locală: satul sau orașul în care trăim', 'interviu: întrebări puse unei persoane', 'călimară: vas mic cu cerneală', 'anacronism: greșeala de a amesteca epocile'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Copilăria de altădată o cercetăm din surse orale, scrise, imagini și obiecte, în familie și în comunitatea locală.',
    'O generație are cam 25 – 30 de ani. Bunicii și străbunicii au fost copii în secolul al XX-lea.',
    'Copiii de altădată își făceau jucăriile în casă și se jucau mult afară: țurca, șotronul, coarda, de-a v-ați ascunselea.',
    'La școală se scria pe tăbliță cu condeiul, apoi cu tocul cu peniță; la sat, un învățător avea uneori mai multe clase în aceeași sală.',
    'Mulți copii munceau alături de părinți; casele aveau lampă cu gaz și sobă, iar oamenii comunicau prin scrisori.',
    'Azi, copiii au drepturi (Convenția cu privire la drepturile copilului, 1989): educație, sănătate, joacă, ocrotire de munca grea.',
    'Unele lucruri au rămas la fel: joaca, prietenii, colindul. Comparăm deosebirile și asemănările.',
    'Fără anacronisme și fără o singură mărturie: istoricul compară mai multe surse.',
  ],
  cuvinte: [
    { cuvant: 'generație', sens: 'oamenii de aceeași vârstă; cam 25 – 30 de ani între părinți și copii' },
    { cuvant: 'comunitate locală', sens: 'oamenii din satul sau orașul în care trăim' },
    { cuvant: 'interviu', sens: 'întrebări puse unei persoane, ale cărei răspunsuri le notăm' },
    { cuvant: 'călimară', sens: 'vas mic cu cerneală, în care se înmuia tocul cu peniță' },
    { cuvant: 'anacronism', sens: 'greșeala de a pune un lucru în altă epocă decât a lui' },
  ],
  intrebari: [
    { q: 'Numește două jucării făcute în casă de copiii de altădată.', r: 'Păpuși din cârpe sau din foi de porumb, fluiere de salcie, căruțe de lemn.' },
    { q: 'Cu ce scriau elevii la școală acum mai bine de o sută de ani?', r: 'Pe o tăbliță, cu un condei; mai târziu, cu tocul cu peniță.' },
    { q: 'Ce a rămas la fel în copilăria de ieri și de azi?', r: 'Joaca, prietenii, colindul și bucuria sărbătorilor.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Comparăm copilăria de ieri cu cea de azi din mai multe surse: povești, scrieri, fotografii și obiecte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce fel de sursă sunt amintirile povestite de bunici?', null, 'o sursă orală', ['o sursă scrisă', 'un obiect'], 'Amintirile spuse cu glas tare sunt surse orale.'),
    e('Pe ce scriau mulți elevi, acum mai bine de o sută de ani?', null, 'pe o tăbliță', ['pe o tabletă', 'pe calculator'], 'Elevii scriau pe o tăbliță, cu un condei, și o ștergeau după lecție.'),
    e('Ce obicei al copiilor s-a păstrat de demult până azi?', null, 'colindul', ['lampa cu gaz', 'tocul cu peniță'], 'Colindul, Steaua și Plugușorul se păstrează și azi.'),
    e('Din ce își făceau copiii de altădată păpușile?', null, 'din cârpe sau foi de porumb', ['din plastic', 'din sticlă'], 'Păpușile erau făcute în casă, din cârpe sau din foi de porumb.'),
    // mediu
    e('Unde a copilărit scriitorul Ion Creangă?', null, 'în Humulești', ['în București', 'la Constanța'], 'Ion Creangă a crescut în satul Humulești, din județul Neamț.'),
    e('În ce zi sărbătorim Ziua Copilului?', null, 'întâi iunie', ['întâi decembrie', 'întâi martie'], 'Ziua Copilului este pe întâi iunie.'),
    e('Ce era călimara?', null, 'un vas mic cu cerneală', ['o jucărie de lemn', 'un fel de minge'], 'Elevii înmuiau tocul cu peniță în călimara cu cerneală.'),
    e('Cum comunicau străbunicii cu rudele de departe?', null, 'prin scrisori', ['prin mesaje pe mobil', 'prin internet'], 'Scriau scrisori și așteptau zile întregi răspunsul.'),
    e('Ce înseamnă un interviu?', null, 'întrebări puse unei persoane', ['o fotografie veche', 'un joc de afară'], 'La interviu pui întrebări pregătite dinainte și notezi răspunsurile.'),
    // de gândire
    e('Un desen arată un copil din anul 1930 cu o tabletă. Ce greșeală este?', 'Un desen arată un copil din anul o mie nouă sute treizeci cu o tabletă. Ce greșeală este?', 'un anacronism', ['o sursă orală', 'o tradiție'], 'Anacronismul amestecă epocile: tableta nu exista pe atunci.'),
    e('De ce mulți copii de la sat mergeau puțini ani la școală?', null, 'familia avea nevoie de ajutorul lor', ['nu le plăcea să învețe', 'școlile erau închise mereu'], 'Copiii ajutau la treburile casei și la câmp.'),
    e('Bunicul spune: pe vremea mea era totul mai bine. Ce face un istoric?', null, 'ascultă și alte mărturii', ['îl crede pe loc', 'nu-l ascultă deloc'], 'Amintirile pot fi înfrumusețate, așa că istoricul compară mai multe mărturii.'),
    e('Un copil de la sat și unul de la oraș, acum optzeci de ani. Copilăria lor era:', null, 'diferită', ['la fel', 'fără nicio joacă'], 'Viața la sat și viața la oraș erau foarte diferite, deci și copilăria.'),
  ];
}
