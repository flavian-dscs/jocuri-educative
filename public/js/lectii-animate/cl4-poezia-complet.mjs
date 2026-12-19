// Limba și literatura română, clasa a IV-a (varianta Completă): citim și înțelegem o poezie, pe larg – titlul ca
// prim indiciu; planul de citire (ascult, recitesc rar, întreb, dezleg imaginile, caut mesajul); poezia care merge
// în ordinea timpului (fiecare strofă, un popas: iarna, primăvara, vara, masa); termenii tema (despre ce este) și
// mesajul sau ideea (ce gând, ce îndemn ne transmite); sensul propriu și sensul figurat (plapuma de nea); lucrurile
// care fac fapte de om (spicul cântă); versul greu, explicat cu vorbele noastre (Ai în tine soare, lună); repetiția
// care scoate în lumină un cuvânt; cine vorbește și cui (vorbește cu pâinea); fișa poeziei; capcane: citim totul
// la propriu, confundăm tema cu mesajul, judecăm după o singură strofă, credem că există un singur răspuns bun;
// aplicăm pe o poezie nouă; poezia populară (fără autor cunoscut, păstrată din gură în gură) și poeți români de
// căutat la bibliotecă. Varianta De bază: cl4-poezia.
// Poezii originale: „Drumul pâinii” (trei strofe, rimă împerecheată) și „Mâinile bunicii”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-poezia-complet', baza: 'cl4-poezia', titlu: 'Poezii scurte: citim și înțelegem o poezie', icon: '🍂', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-poezia'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const VERSURI = [
  'Sub o plapumă de nea',
  'Bobul mic de grâu dormea.',
  'Primăvara l-a trezit',
  'Și-n ogor a încolțit.',
  'Vara, spicul auriu',
  'A cântat în vânt, zglobiu.',
  'Mâini de om, cu grijă mare,',
  'L-au cules din lan, la soare.',
  'Pâine caldă, pâine bună,',
  'Ai în tine soare, lună.',
  'Ai fost bob, ai fost spic verde:',
  'Nicio coajă nu se pierde!',
];
// strofa întâi în stânga, a doua în dreapta, a treia jos, la mijloc
const POZ = (i) => (i < 4 ? [165, 100 + i * 32] : i < 8 ? [460, 100 + (i - 4) * 32] : [312, 255 + (i - 8) * 32]);
const POEZIA = [
  { k: 'titlu', w: 'Drumul pâinii', x: 312, y: 26, m: 26, c: '#fde68a' },
  { k: 'autor', w: 'de Bipo', x: 312, y: 56, m: 15, c: '#e2e8f0' },
  ...VERSURI.map((w, i) => ({ k: `v${i}`, w, x: POZ(i)[0], y: POZ(i)[1], m: 18, c: '#fff' })),
];
const S1 = ['v0', 'v1', 'v2', 'v3'];
const S2 = ['v4', 'v5', 'v6', 'v7'];
const S3 = ['v8', 'v9', 'v10', 'v11'];
const lumina = (chei) => cu(POEZIA, chei, { lumina: true, c: '#fde68a' });
const PLAN = coloanaCuv([
  ['p1', 'Ascult poezia.'],
  ['p2', 'O recitesc rar.'],
  ['p3', 'Despre ce este?'],
  ['p4', 'Ce înseamnă imaginile?'],
  ['p5', 'Ce vrea să-mi spună?'],
], 70, { m: 21, bg: '#e0f2fe' }, 64);
const TITLU = [
  { k: 'tg', e: '🌾', x: 230, y: 120, m: 90 }, { k: 'tp', e: '🍞', x: 394, y: 120, m: 90 },
  { k: 'tw', w: 'Drumul pâinii', box: true, bg: '#bfdbfe', m: 32, x: 312, y: 270 },
];
const AXA = [
  { k: 'x1', e: '❄️', x: 90, y: 110, m: 60 }, { k: 'x2', e: '🌱', x: 237, y: 110, m: 60 },
  { k: 'x3', e: '🌾', x: 387, y: 110, m: 60 }, { k: 'x4', e: '🍞', x: 534, y: 110, m: 60 },
  { k: 'y1', w: 'iarna', l: 'bobul doarme', box: true, bg: '#e0f2fe', m: 20, x: 90, y: 220 },
  { k: 'y2', w: 'primăvara', l: 'încolțește', box: true, bg: '#bbf7d0', m: 20, x: 237, y: 220 },
  { k: 'y3', w: 'vara', l: 'spicul, culesul', box: true, bg: '#fde68a', m: 20, x: 387, y: 220 },
  { k: 'y4', w: 'pe masă', l: 'pâinea caldă', box: true, bg: '#fed7aa', m: 20, x: 534, y: 220 },
  { k: 'ys', w: '➡️ ➡️ ➡️', m: 30, x: 312, y: 330 },
];
const TEMA = [
  { k: 'tm1', w: 'tema', l: 'despre ce este poezia', box: true, bg: '#bfdbfe', m: 28, x: 160, y: 110 },
  { k: 'tm2', w: 'mesajul (ideea)', l: 'ce gând sau îndemn ne transmite', box: true, bg: '#bbf7d0', m: 28, x: 464, y: 110 },
  { k: 'tm3', w: 'drumul pâinii', box: true, m: 22, x: 160, y: 260 },
  { k: 'tm4', w: '?', box: true, m: 30, x: 464, y: 260 },
];
const SENS = [
  { k: 'sn0', e: '🛏️', x: 160, y: 90, m: 70 }, { k: 'sn1', e: '❄️🌾', x: 464, y: 90, m: 60 },
  { k: 'sn2', w: 'sensul propriu', l: 'plapuma de pe pat', box: true, bg: '#e2e8f0', m: 22, x: 160, y: 220 },
  { k: 'sn3', w: 'sensul figurat', l: 'zăpada care acoperă grâul', box: true, bg: '#fde68a', m: 22, x: 464, y: 220 },
  { k: 'sn4', w: 'plapumă de nea', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 340 },
];
const FISA = [
  { k: 'fq0', w: 'Fișa poeziei', m: 24, c: '#fde68a', x: 312, y: 36 },
  ...coloanaCuv([['fq1', 'Tema'], ['fq2', 'Imagini'], ['fq3', 'Sentimentul'], ['fq4', 'Mesajul']], 100, { m: 20, bg: '#bfdbfe' }, 76, 120),
  ...coloanaCuv([['fa1', 'drumul pâinii, de la bob la masă'], ['fa2', 'plapuma de nea, spicul care cântă'], ['fa3', 'prețuire, recunoștință'], ['fa4', 'să prețuim pâinea și munca']], 100, { m: 18, bg: '#bbf7d0' }, 76, 400),
];
const capcana = (e, w, bg = '#fecdd3') => [{ k: 'cpe', e, x: 312, y: 110, m: 90 }, { k: 'cpw', w, box: true, bg, m: 20, x: 312, y: 260 }];
const BUNICA = [
  { k: 'bt', w: 'Mâinile bunicii', x: 312, y: 50, m: 26, c: '#fde68a' },
  { k: 'ba', w: 'de Bipo', x: 312, y: 82, m: 15, c: '#e2e8f0' },
  ...['Mâinile bunicii mele', 'Sunt ca două rândunele:', 'Zboară toată ziua-n casă', 'Și-adorm seara lângă masă.'].map((w, i) => ({ k: `b${i}`, w, x: 312, y: 140 + i * 44, m: 22, c: '#fff' })),
  { k: 'bp', e: '🕊️', x: 312, y: 345, m: 50 },
];
const bunica = (chei) => cu(BUNICA, chei, { lumina: true, c: '#fde68a' });
const CARTI = [
  { k: 'c0', e: '📚', x: 312, y: 90, m: 80 },
  ...coloanaCuv([['c1', 'poezii populare: colinde, doine, cântece de leagăn'], ['c2', 'Vasile Alecsandri, George Coșbuc, Mihai Eminescu']], 210, { m: 19, bg: '#e0f2fe' }, 80),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să înțelegem o poezie. Nu doar s-o citim frumos, ci să aflăm ce ascunde și ce vrea să ne spună.' },
  { c: 'C', poza: 'gandeste', t: 'Știu versul, strofa, rima și comparația. Mai e ceva de aflat?' },
  { c: 'B', poza: 'arata', t: 'Mult! Acelea sunt hainele poeziei. Azi ne uităm înăuntrul ei: la imagini, la sentiment și la mesaj. Avem un plan de citire în cinci pași.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Primul indiciu este chiar titlul. Poezia de azi se numește Drumul pâinii. Ce drum crezi că poate avea o pâine?', s: { obiecte: TITLU } },
  { c: 'C', poza: 'gandeste', t: 'Poate drumul de la brutărie până acasă?' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Să ascultăm. Sub o plapumă de nea bobul mic de grâu dormea. Primăvara l-a trezit și-n ogor a încolțit.', s: { obiecte: lumina(S1) } },
  { c: 'B', poza: 'arata', t: 'Vara, spicul auriu a cântat în vânt, zglobiu. Mâini de om, cu grijă mare, l-au cules din lan, la soare.', s: { obiecte: lumina(S2) } },
  { c: 'B', poza: 'arata', t: 'Pâine caldă, pâine bună, ai în tine soare, lună. Ai fost bob, ai fost spic verde: nicio coajă nu se pierde!', s: { obiecte: lumina(S3) } },
  { c: 'C', poza: 'bucuros', t: 'Acum înțeleg titlul! Drumul pâinii nu începe la brutărie, ci de la un bob de grâu.' },
  { c: 'B', poza: 'arata', t: 'Așa e. Fiecare strofă este un popas pe drum. Iarna bobul doarme, primăvara încolțește, vara spicul e cules, iar la sfârșit pâinea ajunge pe masă. Poezia merge în ordinea timpului.', s: { obiecte: AXA } },
  { c: 'B', q: { text: 'În ce anotimp încolțește grâul, în poezie?', rostit: null, var: ['primăvara', 'iarna', 'vara'], corect: 'primăvara', bine: 'Corect! Primăvara l-a trezit și-n ogor a încolțit. Iarna doar dormea sub zăpadă.', rau: 'Iarna bobul doarme, iar vara spicul e deja auriu. Primăvara l-a trezit și a încolțit.' }, s: { obiecte: cu(AXA, ['x2', 'y2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Iată doi termeni noi. Despre ce este poezia? Despre drumul pâinii: aceasta este tema. Dar poezia vrea să ne spună și un gând, un îndemn. Acesta este mesajul, sau ideea poeziei. Îl căutăm împreună.', s: { obiecte: TEMA } },
  { c: 'B', poza: 'arata', t: 'Acum dezlegăm imaginile. O plapumă adevărată stă pe pat. Aici, plapuma de nea este zăpada care acoperă grâul și îl ține la adăpost. Cuvântul plapumă are aici un sens figurat, adică un înțeles nou, poetic.', s: { obiecte: SENS } },
  { c: 'B', q: { text: 'Spicul a cântat în vânt. Ce se aude de fapt?', rostit: null, var: ['foșnetul spicelor', 'o vioară', 'un copil'], corect: 'foșnetul spicelor', bine: 'Bravo! Spicul nu cântă cu adevărat. Vântul îl leagănă, iar foșnetul lui sună ca un cântec. Poetul îi dă spicului o faptă de om.', rau: 'Spicul nu are glas. Vântul îl leagănă și se aude un foșnet. Poetul îl numește cântec, ca și cum spicul ar fi un om.' }, s: { obiecte: lumina(['v4', 'v5']) } },
  { c: 'B', poza: 'arata', t: 'Cel mai greu vers: Ai în tine soare, lună. În pâine nu e niciun soare! Ne gândim: grâul a crescut sub soare, zi de zi și noapte de noapte. Pâinea are în ea toate acele zile și nopți.', s: { obiecte: lumina(['v9']) } },
  { c: 'B', q: { text: 'Ce înseamnă versul Ai în tine soare, lună?', rostit: null, var: ['zile și nopți de creștere', 'pâinea strălucește', 'pâinea e rotundă'], corect: 'zile și nopți de creștere', bine: 'Corect! Soarele și luna stau aici în locul zilelor și nopților în care a crescut grâul.', rau: 'Pâinea nu strălucește. Soarele și luna ne amintesc de zilele și nopțile în care a crescut grâul.' }, s: { obiecte: lumina(['v9']) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Ai observat ce se repetă? Pâine caldă, pâine bună. Ai fost bob, ai fost spic verde. Când poetul repetă un cuvânt, vrea să-l auzim mai bine. Este un cuvânt important.', s: { obiecte: lumina(['v8', 'v10']) } },
  { c: 'B', q: { text: 'Ce cuvânt se repetă în versul Pâine caldă, pâine bună?', rostit: null, var: ['pâine', 'caldă', 'bună'], corect: 'pâine', bine: 'Bravo! Pâinea este eroina poeziei, iar repetiția o scoate în lumină.', rau: 'Ascultă din nou: pâine caldă, pâine bună. Cuvântul pâine apare de două ori.' }, s: { obiecte: lumina(['v8']) } },
  { c: 'B', poza: 'arata', t: 'Cine vorbește în ultima strofă? Cineva care stă la masă și vorbește direct cu pâinea, ca și cum ar fi o persoană: ai fost bob. Din vorbele lui simțim că o prețuiește.', s: { obiecte: lumina(S3) } },
  { c: 'C', poza: 'gandeste', t: 'Iar ultimul vers e ca o promisiune: nicio coajă nu se pierde. Adică nu aruncăm pâinea!', s: { obiecte: lumina(['v11']) } },
  { c: 'B', q: { text: 'Care este mesajul poeziei?', rostit: null, var: ['să prețuim pâinea', 'grâul doarme iarna', 'pâinea e caldă'], corect: 'să prețuim pâinea', bine: 'Corect! Pâinea are un drum lung și multă muncă în spate. De aceea o prețuim și nu o risipim.', rau: 'Grâul doarme iarna este doar o imagine. Mesajul se vede la sfârșit: nicio coajă nu se pierde. Să prețuim pâinea.' } },
  { c: 'B', poza: 'bucuros', t: 'Ca să nu uităm nimic, scriem totul în fișa poeziei: tema, imaginile, sentimentul și mesajul. Mesajul ne cere să prețuim pâinea și munca oamenilor.', s: { obiecte: FISA } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: citim totul la propriu. Dacă un vers pare ciudat, nu e o greșeală a poetului. E un semn că trebuie să căutăm sensul figurat.', s: { obiecte: capcana('🛏️', 'Grâul doarme sub o plapumă adevărată?') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: confundăm tema cu mesajul. Tema e scurtă și spune despre ce e poezia. Mesajul e un gând întreg: ce învățăm din ea.', s: { obiecte: cu(TEMA, 'tm4', { w: 'să prețuim pâinea', m: 20 }) } },
  { c: 'B', q: { text: 'Care este tema, nu mesajul?', rostit: null, var: ['drumul pâinii', 'să prețuim munca'], corect: 'drumul pâinii', bine: 'Bravo! Drumul pâinii spune despre ce e poezia. Să prețuim munca este un îndemn, deci ține de mesaj.', rau: 'Să prețuim munca este un îndemn: acela e mesajul. Tema e scurtă: drumul pâinii.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: judecăm poezia după o singură strofă. Prima strofă, singură, vorbește doar despre un bob care doarme. Mesajul se vede abia când citim până la capăt.', s: { obiecte: lumina(S1) } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: credem că există un singur răspuns bun. Fiecare cititor leagă poezia de viața lui. Contează să ne sprijinim pe cuvintele din poezie.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplici planul {singur}, pe o poezie scurtă: Mâinile bunicii. Mâinile bunicii mele sunt ca două rândunele: zboară toată ziua-n casă și-adorm seara lângă masă.', s: { obiecte: BUNICA } },
  { c: 'B', q: { text: 'De ce sunt mâinile comparate cu rândunelele?', rostit: null, var: ['se mișcă mereu, iuți', 'sunt negre', 'au pene'], corect: 'se mișcă mereu, iuți', bine: 'Bravo! Rândunelele zboară iute și fără oprire, ca mâinile bunicii care muncesc toată ziua.', rau: 'Rândunelele zboară iute, toată ziua. Așa se mișcă și mâinile bunicii prin casă.' }, s: { obiecte: bunica(['b1', 'b2']) } },
  { c: 'B', q: { text: 'Ce înseamnă că mâinile adorm seara?', rostit: null, var: ['se odihnesc', 'dorm în pat', 'dispar'], corect: 'se odihnesc', bine: 'Corect! Mâinile nu dorm cu adevărat: este un sens figurat. Seara, după atâta muncă, bunica se odihnește.', rau: 'Mâinile nu pot dormi. E un sens figurat: seara, bunica se oprește din treabă și se odihnește.' }, s: { obiecte: bunica(['b3']) } },
  { c: 'C', poza: 'bucuros', t: 'Îmi amintește de bunica mea, care face mereu ceva prin casă. Cred că mesajul e să prețuim munca bunicilor.' },
  { c: 'B', poza: 'arata', t: 'Ai legat poezia de viața ta și i-ai găsit mesajul. Află că unele poezii vin din folclor: colindele, doinele, cântecele de leagăn. Nu știm cine le-a scris, căci oamenii le-au păstrat din gură în gură.', s: { obiecte: CARTI } },
  { c: 'B', poza: 'bucuros', t: 'Iar la bibliotecă te așteaptă poezii despre natură și anotimpuri scrise de Vasile Alecsandri, George Coșbuc sau Mihai Eminescu. Alege una, citește-o după planul nostru și spune-o cuiva drag.', s: { obiecte: cu(CARTI, 'c2', { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum înțelegem o poezie.', s: { obiecte: [], card: { titlu: '⭐ Înțelegem o poezie', randuri: ['Tema: despre ce este poezia.', 'Mesajul: ce gând sau îndemn ne transmite.', 'Sensul figurat: un înțeles nou, poetic, al cuvântului.', 'Repetiția scoate în lumină un cuvânt important.', 'Citesc până la capăt și leg poezia de viața mea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Amintește-ți poezia Drumul pâinii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Cum numim ceea ce spune despre ce este o poezie?', null, 'tema', ['rima', 'strofa'], 'Tema spune, pe scurt, despre ce este poezia.'),
    b('În poezia Drumul pâinii, ce este plapuma de nea?', null, 'zăpada', ['o pătură', 'un nor']),
    b('Ce cuvânt se repetă în versul Pâine caldă, pâine bună?', null, 'pâine', ['caldă', 'bună'], 'Poetul repetă cuvântul cel mai important.'),
    // mediu
    e('Ce înseamnă că un cuvânt are sens figurat?', null, 'are un înțeles nou, poetic', ['are înțelesul obișnuit', 'e scris greșit'], 'Plapuma de nea nu e o plapumă adevărată.'),
    e('„Copacii își scutură pletele verzi.” Ce sunt pletele verzi?', 'Copacii își scutură pletele verzi. Ce sunt pletele verzi?', 'frunzele', ['părul', 'iarba'], 'La un copac, părul verde sunt frunzele.'),
    e('Care este un mesaj, nu o temă?', null, 'Să ocrotim natura.', ['pădurea', 'primăvara'], 'Mesajul este un gând întreg, un îndemn.'),
    // de gândire
    e('„Ceasul bătrân tușește la miezul nopții.” Ce se aude de fapt?', 'Ceasul bătrân tușește la miezul nopții. Ce se aude de fapt?', 'ceasul bate', ['un om tușește', 'un câine latră'], 'Ceasul primește o faptă de om, dar se aude doar bătaia lui.'),
    e('Un vers ți se pare ciudat. Ce faci?', null, 'caut sensul figurat', ['sar peste el', 'spun că e greșit'], 'Un vers ciudat e un semn că are un înțeles poetic.'),
  ];
}
