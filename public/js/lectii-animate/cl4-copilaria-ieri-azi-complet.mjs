// Istorie, clasa a IV-a (varianta Completă): Copilăria de ieri și de azi, pe larg. Generațiile pe axa timpului și secolul
// trecut; sursa istorică și felurile ei (orale, scrise, imagini, obiecte); jucării făcute în casă, jocuri de afară; școala
// de altădată (tăblița cu condei, tocul cu peniță, o sală pentru mai multe clase); munca copiilor și sănătatea, fără
// idealizare; Ion Creangă, „Amintiri din copilărie” (Humulești), ca sursă scrisă; exersăm: tabelul ieri – azi – la fel;
// capcane (fotografiile alb-negru, anacronismul, amintirile înfrumusețate, sat și oraș, mai multe mărturii); aplicăm:
// interviul cu bunicii, Convenția cu privire la drepturile copilului (1989), Ziua Copilului, Muzeul Național al Satului.
// Varianta De bază: cl4-copilaria-ieri-azi. Profesor: Clepsi.
import { FINAL, cu, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-copilaria-ieri-azi-complet', baza: 'cl4-copilaria-ieri-azi', titlu: 'Copilăria de ieri și de azi', icon: '🪀', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-copilaria'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const CUTIE = [ob('cu1', '🖼️', 'fotografii vechi', 130, 150, 84), ob('cu2', '📒', 'un caiet îngălbenit', 312, 150, 84), ob('cu3', '🧵', 'o păpușă din cârpe', 494, 150, 84)];
const AXA = [
  { k: 'ax', w: '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', x: 312, y: 190, m: 22, c: '#ffffff' },
  ob('g1', '🧓', 'străbunicii', 90, 110, 56), ob('g2', '👵', 'bunicii', 240, 110, 56), ob('g3', '👩', 'părinții', 390, 110, 56), ob('g4', '🧒', 'tu', 540, 110, 56),
  et('a1', 'acum 80 de ani', 90, 240, '#fde68a', 15), et('a2', 'acum 50 de ani', 240, 240, '#fde68a', 15), et('a3', 'acum 30 de ani', 390, 240, '#fde68a', 15), et('a4', 'azi', 540, 240, '#bbf7d0', 15),
  et('a5', 'secolul trecut: al XX-lea', 200, 320, '#e5e7eb', 17), et('a6', 'secolul al XXI-lea', 500, 320, '#bbf7d0', 17),
];
const SURSE = [
  et('s1', 'ORALE: amintiri povestite', 312, 60, '#fde68a', 19), et('s2', 'SCRISE: caiete, scrisori, cărți', 312, 140, '#bfdbfe', 19),
  et('s3', 'IMAGINI: fotografii, desene', 312, 220, '#bbf7d0', 19), et('s4', 'OBIECTE: jucării, haine, unelte', 312, 300, '#fecaca', 19),
];
const JUCARII = [
  ob('j1', '🧵', 'păpuși din cârpe', 90, 130, 66), ob('j2', '🌽', 'păpuși din foi de porumb', 240, 130, 66), ob('j3', '🌿', 'fluiere de salcie', 390, 130, 66), ob('j4', '🪵', 'căruțe de lemn', 540, 130, 66),
  et('j5', 'mingea: un ghem de cârpe cusute strâns', 312, 300, '#fde68a', 18),
];
const AFARA = [
  et('f1', 'țurca', 100, 70, '#bbf7d0', 19), et('f2', 'arșicele', 250, 70, '#bbf7d0', 19), et('f3', 'șotronul', 400, 70, '#bbf7d0', 19), et('f4', 'coarda', 530, 70, '#bbf7d0', 19),
  et('f5', 'de-a v-ați ascunselea', 170, 150, '#bbf7d0', 19), et('f6', 'elasticul', 440, 150, '#bbf7d0', 19),
  ob('f7', '⚽', 'fotbal pe maidan, cu porți din pietre', 312, 250, 60),
];
const TABLITA = [
  ob('tb1', '🔲', 'tăblița și condeiul', 130, 140, 80), ob('tb2', '🖋️', 'tocul cu peniță', 312, 140, 80), ob('tb3', '🖊️', 'pixul: mult mai târziu', 494, 140, 80),
  et('tb4', 'întâi tăblița, apoi tocul, apoi pixul', 312, 300, '#fde68a', 19),
];
const SCOALA = [ob('sc1', '🏫', 'o sală, mai multe clase', 170, 140, 100), ob('sc2', '👨‍🏫', 'un singur învățător', 450, 140, 100)];
const MUNCA = [
  ob('m1', '🪣', 'apă de la fântână', 90, 130, 70), ob('m2', '🐑', 'păzeau animalele', 240, 130, 70), ob('m3', '🌾', 'strângeau fânul', 390, 130, 70), ob('m4', '🏚️', 'puțini ani de școală', 540, 130, 70),
  et('m5', 'nu era doar joacă', 312, 300, '#fecaca', 20),
];
const SANATATE = [ob('sn1', '🩺', 'medici puțini, la sat', 170, 150, 90), ob('sn2', '💉', 'azi: vaccinuri și spitale', 450, 150, 90)];
const CREANGA = [
  ob('cr1', '📖', '„Amintiri din copilărie”', 180, 140, 100), ob('cr2', '🏡', 'Humulești, județul Neamț', 440, 140, 100),
  et('cr3', 'Ion Creangă și-a povestit copilăria', 312, 300, '#fde68a', 19),
];
// tabelul cu trei coloane; cartonașele pornesc jos și se mută în coloane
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
const FOTO = [ob('fo1', '🖼️', 'fotografie alb-negru', 180, 150, 100), ob('fo2', '🌈', 'dar lumea avea culori', 440, 150, 100)];
const ANACRONISM = [
  ob('an1', '👦', 'bunicul, copil', 200, 140, 100), { ...ob('an2', '📱', 'telefon mobil?', 400, 140, 80), tai: true },
  et('an3', 'ANACRONISM: amestecăm epocile', 312, 300, '#fecaca', 20),
];
const MARTURII = [
  ob('mr1', '👵', 'o mărturie', 130, 140, 80), ob('mr2', '👴', 'altă mărturie', 312, 140, 80), ob('mr3', '🧓', 'încă una', 494, 140, 80),
  et('mr4', 'comparăm mai multe mărturii', 312, 300, '#bbf7d0', 20),
];
const SAT_ORAS = [ob('so1', '🏡', 'copilărie la sat', 180, 150, 100), ob('so2', '🏙️', 'copilărie la oraș', 440, 150, 100), et('so3', 'copilării diferite', 312, 300, '#fde68a', 20)];
const INTREBARI = coloanaCuv([['q1', 'Ce jocuri jucai?'], ['q2', 'Cum arăta școala ta?'], ['q3', 'Ce treburi aveai acasă?'], ['q4', 'Cum sărbătoreați Crăciunul?']], 70, { m: 20, bg: '#fffbea' }, 70);
const INTERVIU = [ob('iv1', '📝', 'notezi', 130, 150, 80), ob('iv2', '📷', 'fotografiezi, cu voie', 312, 150, 80), ob('iv3', '🙏', 'mulțumești', 494, 150, 80)];
const DREPTURI = [
  et('dr0', 'Convenția cu privire la drepturile copilului, 1989', 312, 50, '#bfdbfe', 17),
  ob('dr1', '🏫', 'educație', 90, 160, 64), ob('dr2', '🩺', 'sănătate', 230, 160, 64), ob('dr3', '⚽', 'joacă', 370, 160, 64), ob('dr4', '🛡️', 'fără muncă grea', 515, 160, 64),
  et('dr5', '1 iunie: Ziua Copilului', 312, 320, '#fde68a', 20),
];
const MUZEU = [ob('mu1', '🏛️', 'Muzeul Național al Satului „Dimitrie Gusti”', 312, 140, 110), et('mu2', 'case adevărate, aduse din toată țara', 312, 300, '#bbf7d0', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi și țin minte trecutul. Azi cercetăm o perioadă foarte apropiată de noi: copilăria părinților, a bunicilor și a străbunicilor.' },
  { c: 'C', poza: 'gandeste', t: 'În podul bunicilor am găsit o cutie cu fotografii vechi, un caiet îngălbenit și o păpușă din cârpe. Sunt lucruri de istorie?', s: { obiecte: CUTIE } },
  { c: 'B', poza: 'arata', t: 'Sigur că da! Tot ce ne ajută să aflăm cum era viața în trecut se numește sursă istorică. Iar copilăria de altădată o putem cerceta chiar în familie și în comunitatea în care trăim.', s: { obiecte: cu(CUTIE, ['cu1', 'cu2', 'cu3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Să așezăm generațiile pe axa timpului. Părinții tăi au fost copii acum cam treizeci de ani, bunicii acum cam cincizeci, iar străbunicii acum cam optzeci de ani. Bunicii și străbunicii au fost copii în secolul trecut, secolul al douăzecilea.', s: { obiecte: AXA } },
  { c: 'B', q: { text: 'Bunica a fost copil acum cam 50 de ani. Când a fost asta?', rostit: 'Bunica a fost copil acum cam cincizeci de ani. Când a fost asta?', var: ['în secolul trecut', 'în secolul nostru', 'în Antichitate'], corect: 'în secolul trecut', bine: 'Corect! Secolul nostru, al douăzeci și unulea, a început în anul două mii unu. Copilăria bunicii a fost înainte, în secolul al douăzecilea.', rau: 'Secolul nostru a început în anul două mii unu. Acum cincizeci de ani era încă secolul trecut, al douăzecilea.' }, s: { obiecte: cu(AXA, ['g2', 'a2', 'a5'], { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Istoricii împart sursele în mai multe feluri. Sursele orale sunt amintirile povestite de oameni. Sursele scrise sunt caietele, scrisorile și cărțile. Mai avem imagini, ca fotografiile, și obiecte, ca jucăriile sau hainele vechi.', s: { obiecte: SURSE } },
  { c: 'B', q: { text: 'Bunicul îți povestește cum mergea la școală. Ce fel de sursă este?', var: ['o sursă orală', 'o sursă scrisă', 'un obiect'], corect: 'o sursă orală', bine: 'Bravo! Amintirea povestită cu glas tare este o sursă orală.', rau: 'Când cineva își povestește amintirile, avem o sursă orală. Dacă le-ar fi scris într-un caiet, ar fi fost o sursă scrisă.' }, s: { obiecte: cu(SURSE, 's1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ce aflăm din aceste surse? Copiii de altădată își făceau singuri multe jucării: păpuși din cârpe sau din foi de porumb, fluiere din ramuri de salcie, căruțe de lemn. Mingea era adesea un ghem de cârpe cusute strâns.', s: { obiecte: JUCARII } },
  { c: 'B', poza: 'arata', t: 'Se jucau mai ales afară, în grupuri mari: țurca, arșicele, șotronul, coarda, de-a v-ați ascunselea. Pe vremea bunicilor, copiii săreau elasticul și jucau fotbal pe maidan, cu porțile făcute din două pietre.', s: { obiecte: AFARA } },
  { c: 'B', poza: 'arata', t: 'La școală, acum mai bine de o sută de ani, mulți elevi scriau pe o tăbliță, cu un condei, și o ștergeau după lecție. Mai târziu au venit caietele și tocul cu peniță, înmuiat în călimara cu cerneală. Pixul a ajuns în școli mult mai târziu.', s: { obiecte: TABLITA } },
  { c: 'B', poza: 'arata', t: 'La sat, într-o școală mică, un singur învățător preda uneori la mai multe clase deodată, în aceeași sală. Mulți copii mergeau pe jos kilometri întregi, pe ploaie sau pe zăpadă.', s: { obiecte: SCOALA } },
  { c: 'B', poza: 'arata', t: 'Copilăria de atunci nu era doar joacă. La sat, copiii aduceau apă, păzeau animalele, ajutau la strânsul fânului. Mulți au mers la școală doar câțiva ani, pentru că familia avea nevoie de ajutorul lor.', s: { obiecte: MUNCA } },
  { c: 'B', poza: 'arata', t: 'Medicii erau puțini, mai ales la sat, iar unele boli care azi se tratează ușor erau atunci greu de vindecat. Vaccinurile, medicii și spitalele de azi au schimbat mult viața copiilor.', s: { obiecte: SANATATE } },
  { c: 'B', poza: 'arata', t: 'Un scriitor și-a povestit chiar el copilăria: Ion Creangă, în cartea Amintiri din copilărie. A crescut în satul Humulești, acum aproape două sute de ani. Ne povestește cum mergea la școală, cum fugea la scăldat și ce pozne făcea.', s: { obiecte: CREANGA } },
  { c: 'B', q: { text: 'Pentru un istoric, cartea „Amintiri din copilărie” este:', rostit: 'Pentru un istoric, cartea Amintiri din copilărie, de Ion Creangă, este:', var: ['o sursă scrisă', 'o fotografie', 'o jucărie'], corect: 'o sursă scrisă', bine: 'Corect! Este o sursă scrisă, în care autorul își povestește amintirile din copilărie.', rau: 'Cartea lui Creangă este o sursă scrisă: autorul și-a pus amintirile pe hârtie.' }, s: { obiecte: cu(CREANGA, 'cr1', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum compari tu. Pe tablă e un tabel cu trei coloane: ieri, azi și ce a rămas la fel. Jos ai cinci cartonașe. Unde punem colindul?', s: { obiecte: tabel3([], ['colind']) } },
  { c: 'C', poza: 'gandeste', t: 'La coloana la fel! Și bunicii mergeau cu colindul, și noi mergem.', s: { obiecte: tabel3(['colind']) } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Colindul, Steaua și Plugușorul sunt obiceiuri ale copiilor, păstrate de demult până azi. Tot acolo punem și jocul cu prietenii.', s: { obiecte: tabel3(['colind', 'prieteni'], ['prieteni']) } },
  { c: 'B', q: { text: 'Lampa cu gaz: în ce coloană o punem?', var: ['ieri', 'azi', 'la fel'], corect: 'ieri', bine: 'Corect! Astăzi casele au curent electric, iar lampa cu gaz a rămas în trecut.', rau: 'Lampa cu gaz lumina casele de la sat pe vremea străbunicilor. Azi avem curent electric, deci o punem la ieri.' }, s: { obiecte: tabel3(['colind', 'prieteni'], ['lampa']) } },
  { c: 'B', q: { text: 'Tableta: în ce coloană o punem?', var: ['azi', 'ieri', 'la fel'], corect: 'azi', bine: 'Bravo! Tableta e un obiect al copilăriei de azi. Bunicii nu au avut așa ceva.', rau: 'Bunicii nu au avut tablete când erau copii. Tableta ține de copilăria de azi.' }, s: { obiecte: tabel3(['colind', 'prieteni', 'lampa'], ['tableta']) } },
  { c: 'B', poza: 'arata', t: 'Iar tăblița cu condei merge la ieri. Ai observat? Când comparăm, căutăm și deosebirile, și asemănările. Un istoric bun nu spune doar ce s-a schimbat, ci și ce a rămas la fel.', s: { obiecte: tabel3(['colind', 'prieteni', 'lampa', 'tableta', 'tablita'], ['tablita']) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: fotografiile vechi sunt alb-negru, dar lumea de atunci avea culori, ca azi! Florile, hainele și cerul erau colorate. Doar că multă vreme aparatele de fotografiat nu puteau prinde culorile, iar fotografiile color erau rare.', s: { obiecte: FOTO } },
  { c: 'B', q: { text: 'De ce sunt alb-negru multe fotografii vechi?', var: ['așa fotografiau aparatele', 'lumea nu avea culori', 'oamenii nu vedeau culori'], corect: 'așa fotografiau aparatele', bine: 'Corect! Lumea era colorată, dar aparatele de atunci fotografiau, de obicei, doar în alb și negru.', rau: 'Lumea avea culori și atunci. Aparatele de fotografiat de demult, însă, prindeau de obicei doar albul și negrul.' }, s: { obiecte: cu(FOTO, 'fo2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să amestecăm epocile. Dacă într-un desen bunicul, copil fiind, vorbește la telefonul mobil, desenul greșește. O astfel de greșeală se numește anacronism. Telefonul mobil a ajuns la noi când bunicul era deja mare.', s: { obiecte: ANACRONISM } },
  { c: 'B', q: { text: 'Care obiect NU putea fi în copilăria străbunicilor?', rostit: 'Care obiect nu putea fi în copilăria străbunicilor?', var: ['tableta', 'tăblița cu condei', 'lampa cu gaz'], corect: 'tableta', bine: 'Bravo! Tableta a apărut abia în zilele noastre. Ar fi fost un anacronism.', rau: 'Tăblița cu condei și lampa cu gaz erau chiar obiecte din vremea străbunicilor. Tableta, în schimb, e de azi.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: amintirile nu sunt fotografii exacte. Unii bunici își amintesc mai ales lucrurile frumoase și spun: pe vremea mea era totul mai bine. Alții își amintesc mai ales greutățile. De aceea, istoricul ascultă mai multe mărturii și le compară.', s: { obiecte: MARTURII } },
  { c: 'B', poza: 'arata', t: 'Și ultima capcană: copilăria nu era la fel pentru toți. Un copil de la sat și unul de la oraș, unul dintr-o familie bogată și unul dintr-o familie săracă au avut copilării foarte diferite. O singură poveste nu vorbește despre toți copiii.', s: { obiecte: SAT_ORAS } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum ești tu istoricul. Proiectul tău este un interviu cu un bunic, o bunică sau un vecin în vârstă. Pregătești întrebările dinainte și le scrii pe o foaie.', s: { obiecte: INTREBARI } },
  { c: 'B', q: { text: 'Care este o întrebare bună pentru interviul cu bunica?', var: ['Cum era școala ta?', 'Ce culoare îmi place?', 'Cât este ceasul?'], corect: 'Cum era școala ta?', bine: 'Bravo! Întrebarea te ajută să afli cum era copilăria ei.', rau: 'La interviu întrebăm despre trecutul celui intervievat. O întrebare bună este: cum era școala ta?' }, s: { obiecte: cu(INTREBARI, 'q2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La interviu asculți cu atenție și notezi răspunsurile. Dacă primești voie, fotografiezi un obiect din copilăria celui intervievat. La final, îi mulțumești pentru timpul și amintirile lui.', s: { obiecte: INTERVIU } },
  { c: 'B', poza: 'arata', t: 'Azi, copiii au drepturi scrise într-o înțelegere între țările lumii: Convenția cu privire la drepturile copilului, din anul o mie nouă sute optzeci și nouă. Orice copil are dreptul la educație, la sănătate, la joacă și să fie ocrotit de munca grea.', s: { obiecte: DREPTURI } },
  { c: 'B', q: { text: 'Ce drept au azi toți copiii?', var: ['dreptul la joacă', 'să muncească greu', 'să lipsească de la școală'], corect: 'dreptul la joacă', bine: 'Corect! Joaca, educația și sănătatea sunt drepturi ale fiecărui copil.', rau: 'Copiii au dreptul la educație, la sănătate și la joacă, și sunt ocrotiți de munca grea.' }, s: { obiecte: cu(DREPTURI, 'dr3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'De aceea, pe întâi iunie sărbătorim Ziua Copilului. Iar ca să vezi cum trăiau copiii de demult, poți vizita un muzeu al satului, ca Muzeul Național al Satului Dimitrie Gusti din București, cu case adevărate aduse din toată țara.', s: { obiecte: MUZEU } },
  { c: 'C', poza: 'bucuros', t: 'Atunci fac interviul cu bunica, iar la școală aducem fiecare câte un obiect vechi pentru o expoziție a clasei!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum cercetăm copilăria de ieri și de azi.', s: { obiecte: [], card: { titlu: '⭐ Copilăria de ieri și de azi', randuri: ['Surse: orale, scrise, imagini, obiecte.', 'Ieri: jucării făcute în casă, multă muncă, scrisori.', 'Azi: drepturile copilului, școală pentru toți.', 'La fel: joaca, prietenii, colindul.', 'Comparăm mai multe mărturii, fără anacronisme.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Comparăm copilăria de ieri cu cea de azi din mai multe surse: povești, scrieri, fotografii și obiecte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce fel de sursă sunt amintirile povestite de bunici?', null, 'o sursă orală', ['o sursă scrisă', 'o imagine'], 'Amintirile spuse cu glas tare sunt surse orale.'),
    b('Pe ce scriau mulți elevi, acum mai bine de o sută de ani?', null, 'pe o tăbliță', ['pe o tabletă', 'pe calculator'], 'Elevii scriau pe o tăbliță, cu un condei, și o ștergeau după lecție.'),
    b('Ce obicei al copiilor s-a păstrat de demult până azi?', null, 'colindul', ['lampa cu gaz', 'tocul cu peniță'], 'Colindul, Steaua și Plugușorul se păstrează și azi.'),
    // mediu
    e('Unde a copilărit scriitorul Ion Creangă?', null, 'în Humulești', ['în București', 'la Constanța'], 'Ion Creangă a crescut în satul Humulești, din județul Neamț.'),
    e('În ce zi sărbătorim Ziua Copilului?', null, 'întâi iunie', ['întâi decembrie', 'întâi martie'], 'Ziua Copilului este pe întâi iunie.'),
    e('Un desen arată un copil din anul 1930 cu o tabletă. Ce greșeală este?', 'Un desen arată un copil din anul o mie nouă sute treizeci cu o tabletă. Ce greșeală este?', 'un anacronism', ['o sursă orală', 'o tradiție'], 'Anacronismul amestecă epocile: tableta nu exista pe atunci.'),
    // de gândire
    e('Bunicul spune: pe vremea mea era totul mai bine. Ce face un istoric?', null, 'ascultă și alte mărturii', ['îl crede pe loc', 'nu-l ascultă deloc'], 'Amintirile pot fi înfrumusețate, așa că istoricul compară mai multe mărturii.'),
    e('Un copil de la sat și unul de la oraș, acum optzeci de ani. Copilăria lor era:', null, 'diferită', ['la fel', 'fără nicio joacă'], 'Viața la sat și viața la oraș erau foarte diferite, deci și copilăria.'),
  ];
}
