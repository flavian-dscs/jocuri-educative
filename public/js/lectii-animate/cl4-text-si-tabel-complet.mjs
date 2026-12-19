// Limba și literatura română, clasa a IV-a (varianta Completă): din text în tabel și din tabel în text, pe larg –
// termenii tabelului (titlul, capul de tabel, rândul, coloana, celula); cei cinci pași de la text la tabel (rândurile
// = despre cine este vorba, coloanele = ce aflăm despre fiecare); informațiile împrăștiate în text, în altă ordine;
// de la tabel la text: propoziția de început, câte o propoziție pentru fiecare rând, cuvintele de legătură pentru
// timp (mai întâi, apoi, după aceea, la final), propoziția de încheiere; capcane: propoziția întreagă în celulă,
// celula fără răspuns în text (liniuța, nu ghicim), textul telegrafic, rândul uitat; proba (refacem tabelul din text);
// aplicăm: textul pentru avizier, ordonat după zile, cu o concluzie trasă din coloana numerelor.
// Varianta De bază: cl4-text-si-tabel. Texte originale: „Cercurile școlii noastre” și programul „Excursia de sâmbătă”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-text-si-tabel-complet', baza: 'cl4-text-si-tabel', titlu: 'Din text în tabel și din tabel în text', icon: '📋', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-text-si-tabel'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });

const TERMENI = coloanaCuv([
  ['m1', 'titlul: spune despre ce este tabelul'],
  ['m2', 'capul de tabel: primul rând, cu numele coloanelor'],
  ['m3', 'rândul: merge de la stânga la dreapta'],
  ['m4', 'coloana: merge de sus în jos'],
  ['m5', 'celula: căsuța unde se întâlnesc rândul și coloana'],
], 70, { m: 18, bg: '#e0f2fe' }, 66);
const PASI5 = [
  { k: 'ph', w: 'Din text în tabel', m: 24, c: '#fde68a', x: 312, y: 40 },
  ...coloanaCuv([
    ['s1', 'Citesc tot textul, cu atenție.'],
    ['s2', 'Despre cine sau ce este vorba? Acestea sunt rândurile.'],
    ['s3', 'Ce aflu despre fiecare? Acestea sunt coloanele.'],
    ['s4', 'Caut cuvintele-cheie și completez celulele.'],
    ['s5', 'Dau un titlu tabelului.'],
  ], 100, { m: 17, bg: '#bbf7d0' }, 62),
];

// textul despre cercuri
const titluC = { k: 'tt', w: 'Cercurile școlii noastre', x: 312, y: 40, m: 24, c: '#fde68a' };
const TEXT = [titluC, ...coloanaCuv([
  ['r0', 'La școala noastră sunt mai multe cercuri.'],
  ['r1', 'Cel mai căutat este cercul de robotică, cu 18 copii.'],
  ['r2', 'Ei se întâlnesc joia, în laboratorul de informatică.'],
  ['r3', 'Marțea, în sala de festivități, repetă cei 12 copii de la teatru.'],
  ['r4', 'Lunea, în bibliotecă, se adună cei 9 copii de la șah.'],
], 100, { m: 16 }, 62)];

// tabelul cercurilor
const XS = [85, 225, 390, 550];
const YT = (i) => 100 + i * 58;
const CAP = ['cercul', 'ziua', 'locul', 'copii'];
const DATE = [
  ['ro', 'robotică', 'joia', 'laboratorul', '18'],
  ['te', 'teatru', 'marțea', 'sala de festivități', '12'],
  ['sa', 'șah', 'lunea', 'biblioteca', '9'],
];
const PICTURA = ['pi', 'pictură', '–', 'atelierul de arte', '–'];
// plin: completat sau doar cu rândurile și coloanele; gol: celulele cu semn de întrebare
const tabel = ({ plin = true, gol = [], pictura = false } = {}) => [
  { k: 'tit', w: plin ? 'Cercurile școlii' : '…', m: 22, c: '#fde68a', x: 312, y: 40 },
  ...CAP.map((w, i) => ({ k: `h${i}`, w, box: true, bg: '#fde68a', m: 16, x: XS[i], y: YT(0) })),
  ...[...DATE, ...(pictura ? [PICTURA] : [])].flatMap(([k, ...val], r) => val.map((w, i) => {
    const cheie = `${k}${i}`;
    const intrebare = gol.includes(cheie);
    return { k: cheie, w: intrebare ? '?' : i === 0 || plin ? w : '…', box: true, ...(i === 0 ? { bg: '#e0f2fe' } : intrebare ? { bg: '#fecdd3' } : {}), m: 16, x: XS[i], y: YT(r + 1) };
  })),
];
const TABEL = tabel();

// programul excursiei
const X3 = [110, 300, 500];
const CAPE = ['ora', 'ce facem', 'unde'];
const PROGRAM = [
  ['ea', '8:00', 'ne adunăm', 'în fața școlii'],
  ['eb', '10:00', 'vizităm cetatea', 'pe deal'],
  ['ec', '12:00', 'luăm prânzul', 'în parc'],
  ['ed', '14:00', 'ne întoarcem', 'la școală'],
];
const EXC = [
  { k: 'te', w: 'Excursia de sâmbătă', m: 22, c: '#fde68a', x: 312, y: 40 },
  ...CAPE.map((w, i) => ({ k: `e${i}`, w, box: true, bg: '#bfdbfe', m: 16, x: X3[i], y: 95 })),
  ...PROGRAM.flatMap(([k, ...val], r) => val.map((w, i) => ({ k: `${k}${i}`, w, box: true, ...(i === 0 ? { bg: '#e0f2fe' } : {}), m: 16, x: X3[i], y: 148 + r * 50 }))),
];
const LEG = randCuv([['l1', 'mai întâi'], ['l2', 'apoi'], ['l3', 'după aceea'], ['l4', 'la final']], 360, { m: 18, bg: '#bbf7d0' });
const prop = (w, bg = '#bbf7d0') => ({ k: 'prop', w, box: true, bg, m: 17, x: 312, y: 360 });
const EXC_TEXT = [
  { k: 'te', w: 'Excursia de sâmbătă', m: 22, c: '#fde68a', x: 312, y: 40 },
  ...coloanaCuv([
    ['x0', 'Dragi părinți, sâmbătă mergem în excursie.'],
    ['x1', 'Mai întâi, la ora 8, ne adunăm în fața școlii.'],
    ['x2', 'Apoi, la ora 10, vizităm cetatea de pe deal.'],
    ['x3', 'După aceea, la ora 12, luăm prânzul în parc.'],
    ['x4', 'La final, la ora 14, ne întoarcem la școală.'],
    ['x5', 'Va fi o zi frumoasă!'],
  ], 90, { m: 17, bg: '#e0f2fe' }, 54),
];
const capcana = (rau, bine) => [
  { k: 'cr', w: rau, box: true, tai: true, bg: '#fecdd3', m: 18, x: 312, y: 130 },
  { k: 'cs', e: '⬇️', x: 312, y: 200, m: 40 },
  { k: 'cb', w: bine, box: true, bg: '#bbf7d0', m: 24, x: 312, y: 270 },
];
const COLEG = [
  { k: 'te', w: 'Textul unui coleg', m: 22, c: '#fde68a', x: 312, y: 40 },
  ...coloanaCuv([
    ['g1', 'Mai întâi, la ora 8, ne adunăm în fața școlii.'],
    ['g2', 'Apoi vizităm cetatea de pe deal.'],
    ['g3', 'La final, la ora 14, ne întoarcem la școală.'],
  ], 120, { m: 18, bg: '#fef3c7' }, 70),
  { k: 'lupa', e: '🔍', x: 312, y: 340, m: 60 },
];
const TABEL_P = tabel({ pictura: true });
const AVIZIER = [
  { k: 'av', w: 'Cercurile școlii noastre', m: 24, c: '#fde68a', x: 312, y: 40 },
  ...coloanaCuv([
    ['a1', 'Lunea, cei 9 copii de la șah se adună în bibliotecă.'],
    ['a2', 'Marțea, 12 copii repetă la teatru, în sala de festivități.'],
    ['a3', 'Joia, cei 18 copii de la robotică lucrează în laborator.'],
    ['a4', 'Nou: cercul de pictură, în atelierul de arte.'],
    ['a5', 'Cel mai căutat este cercul de robotică.'],
  ], 100, { m: 16, bg: '#e0f2fe' }, 60),
  { k: 'pin', e: '📌', x: 590, y: 40, m: 40 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să mutăm informațiile dintr-un text într-un tabel și dintr-un tabel într-un text. Le întâlnești peste tot: orarul clasei, meniul cantinei, programul unei excursii.' },
  { c: 'C', poza: 'gandeste', t: 'Orarul e un tabel! Dar când îi spun mamei ce ore am mâine, îl spun în propoziții.' },
  { c: 'B', poza: 'arata', t: 'Exact asta vom exersa, în ambele sensuri. Întâi, numele părților. Titlul spune despre ce este tabelul, iar primul rând se numește capul de tabel. Rândurile merg culcat, coloanele în picioare, iar căsuța unde se întâlnesc este celula.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Ce ne spune capul de tabel?', rostit: null, var: ['ce scriem în fiecare coloană', 'cine a făcut tabelul', 'câte rânduri are'], corect: 'ce scriem în fiecare coloană', bine: 'Corect! Capul de tabel este primul rând. El dă nume coloanelor, de exemplu ziua sau locul.', rau: 'Capul de tabel este primul rând al tabelului. El ne spune ce scriem în fiecare coloană.' }, s: { obiecte: lumina(TERMENI, 'm2') } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Din text în tabel lucrăm în cinci pași. Despre cine este vorba ne dă rândurile, iar ce aflăm despre fiecare ne dă coloanele. La sfârșit completăm celulele și dăm tabelului un titlu.', s: { obiecte: PASI5 } },
  { c: 'B', poza: 'arata', t: 'Iată textul. La școala noastră sunt mai multe cercuri. Cel mai căutat este cercul de robotică, cu optsprezece copii. Ei se întâlnesc joia, în laboratorul de informatică.', s: { obiecte: lumina(TEXT, ['r0', 'r1', 'r2']) } },
  { c: 'B', poza: 'arata', t: 'Marțea, în sala de festivități, repetă cei doisprezece copii de la teatru. Lunea, în bibliotecă, se adună cei nouă copii de la șah.', s: { obiecte: lumina(TEXT, ['r3', 'r4']) } },
  { c: 'B', poza: 'arata', t: 'Despre cine este vorba? Despre trei cercuri: robotică, teatru și șah. Ele sunt rândurile. Ce aflăm despre fiecare? Ziua, locul și câți copii are. Acestea sunt coloanele.', s: { obiecte: lumina(tabel({ plin: false }), ['h1', 'h2', 'h3', 'ro0', 'te0', 'sa0']) } },
  { c: 'B', poza: 'arata', t: 'Fii {atent} la o capcană a textului: informațiile nu vin mereu în aceeași ordine. La robotică, textul spune întâi câți copii sunt și apoi ziua. La teatru și la șah, ziua vine prima. Tabelul le așază pe toate la fel.', s: { obiecte: lumina(TEXT, ['r1', 'r3']) } },
  { c: 'B', q: { text: 'În ce zi se întâlnesc copiii de la șah?', rostit: null, var: ['lunea', 'marțea', 'joia'], corect: 'lunea', bine: 'Bravo! Propoziția despre șah începe chiar cu ziua: Lunea, în bibliotecă. Ziua merge în coloana ziua.', rau: 'Caută propoziția despre șah: Lunea, în bibliotecă, se adună cei nouă copii. Ziua este lunea.' }, s: { obiecte: lumina(TEXT, 'r4') } },
  { c: 'B', poza: 'arata', t: 'Iată tabelul completat, cu titlul deasupra. Observă că în celule am scris doar cuvinte-cheie: joia, laboratorul, optsprezece. Restul propoziției a rămas în text.', s: { obiecte: lumina(TABEL, ['ro1', 'ro2', 'ro3']) } },
  { c: 'B', q: { text: 'Ce scriem pe rândul teatru, în coloana locul?', rostit: null, var: ['sala de festivități', 'biblioteca', 'laboratorul'], corect: 'sala de festivități', bine: 'Corect! Copiii de la teatru repetă în sala de festivități. Ai mers pe rândul teatrului până sub coloana locul.', rau: 'Textul spune: Marțea, în sala de festivități, repetă copiii de la teatru. Deci locul este sala de festivități.' }, s: { obiecte: tabel({ gol: ['te2'] }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum drumul invers. Iată programul excursiei de sâmbătă, iar din el scriem un text pentru părinți. Textul are trei părți: o propoziție de început, câte o propoziție pentru fiecare rând și o propoziție de încheiere.', s: { obiecte: EXC } },
  { c: 'B', poza: 'arata', t: 'Rândurile programului au o ordine, ordinea orelor. De aceea, între propoziții folosim cuvinte de legătură pentru timp: mai întâi, apoi, după aceea, la final.', s: { obiecte: [...EXC, ...LEG] } },
  { c: 'C', poza: 'bucuros', t: 'Pot să încep eu? Mai întâi, la ora opt, ne adunăm în fața școlii.', s: { obiecte: [...lumina(EXC, ['ea0', 'ea1', 'ea2']), prop('Mai întâi, la ora 8, ne adunăm în fața școlii.')] } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai pus toate cele trei celule ale rândului într-o propoziție întreagă. Continui eu: Apoi, la ora zece, vizităm cetatea de pe deal.', s: { obiecte: [...lumina(EXC, ['eb0', 'eb1', 'eb2']), prop('Apoi, la ora 10, vizităm cetatea de pe deal.')] } },
  { c: 'B', q: { text: 'Cu ce cuvinte de legătură începi propoziția pentru ultimul rând?', rostit: null, var: ['La final', 'Mai întâi', 'Deodată'], corect: 'La final', bine: 'Bravo! Întoarcerea la școală este ultimul lucru din program, deci începem cu la final.', rau: 'Mai întâi arată începutul. Pentru ultimul rând, întoarcerea la școală, folosim la final.' }, s: { obiecte: lumina(EXC, ['ed0', 'ed1', 'ed2']) } },
  { c: 'B', poza: 'arata', t: 'Iată textul întreg. Prima propoziție îi spune cititorului despre ce este vorba, iar ultima încheie textul. Ele nu aduc informații noi, așa că nu schimbă nimic din program.', s: { obiecte: lumina(EXC_TEXT, ['x0', 'x5']) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: copiem în celulă toată propoziția. Nu scriem acolo: Cel mai căutat este cercul de robotică, cu optsprezece copii. În coloana copii scriem doar numărul.', s: { obiecte: capcana('Cel mai căutat este cercul de robotică, cu 18 copii.', '18') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: celula pentru care textul nu are răspuns. Textul mai spune: Anul acesta s-a deschis și cercul de pictură, în atelierul de arte. Dar nu spune nici ziua, nici câți copii are.', s: { obiecte: lumina(tabel({ pictura: true, gol: ['pi1', 'pi3'] }), ['pi0', 'pi2']) } },
  { c: 'B', q: { text: 'Textul nu spune câți copii are cercul de pictură. Ce scriem în celulă?', rostit: null, var: ['o liniuță', 'un număr ghicit', 'tot nouă'], corect: 'o liniuță', bine: 'Bravo! Liniuța arată că textul nu spune. Un tabel corect nu ghicește și nu copiază de la alt rând.', rau: 'Nu ghicim și nu copiem de la alt rând. Punem o liniuță, care arată că textul nu ne spune.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană apare la drumul invers: textul telegrafic. Ora douăsprezece, prânz, parc sunt doar cuvintele din celule, puse unul lângă altul. Le facem propoziție: La ora douăsprezece luăm prânzul în parc.', s: { obiecte: capcana('Ora 12. Prânz. Parc.', 'La ora 12 luăm prânzul în parc.') } },
  { c: 'B', q: { text: 'Care este o propoziție întreagă, făcută din rândul de la ora zece?', rostit: null, var: ['La zece vizităm cetatea.', 'Zece, cetate, deal.', 'Cetatea de zece.'], corect: 'La zece vizităm cetatea.', bine: 'Corect! Are cine face, ce face și când: noi vizităm cetatea la ora zece. Celelalte sunt doar cuvinte înșirate.', rau: 'O propoziție întreagă spune ce facem: La zece vizităm cetatea. Cuvintele înșirate nu formează o propoziție.' }, s: { obiecte: lumina(EXC, ['eb0', 'eb1', 'eb2']) } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: uităm un rând sau o celulă. Ca să ne verificăm, facem proba. Din textul scris refacem tabelul. Dacă iese la fel ca tabelul dat, textul este complet.', s: { obiecte: COLEG } },
  { c: 'B', q: { text: 'Facem proba pe textul colegului. Ce lipsește?', rostit: null, var: ['prânzul și ora zece', 'adunarea de la școală', 'întoarcerea'], corect: 'prânzul și ora zece', bine: 'Bravo! Din textul colegului nu putem reface rândul prânzului și nici ora vizitei la cetate. Proba ne arată exact ce lipsește.', rau: 'Refă tabelul din text: adunarea și întoarcerea sunt acolo. Lipsesc rândul prânzului și ora zece de la cetate.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplici totul. Scriem pentru avizierul școlii un text din tabelul cercurilor. Ca să fie ușor de urmărit, așezăm cercurile în ordinea zilelor: lunea, marțea, joia.', s: { obiecte: lumina(TABEL_P, ['h1', 'sa1', 'te1', 'ro1']) } },
  { c: 'C', poza: 'bucuros', t: 'Lunea, cei nouă copii de la șah se adună în bibliotecă. Marțea, doisprezece copii repetă la teatru, în sala de festivități.', s: { obiecte: lumina(TABEL_P, ['sa0', 'sa1', 'sa2', 'sa3', 'te0', 'te1', 'te2', 'te3']) } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Tabelul ne ajută și să tragem o concluzie. Citim coloana copii: optsprezece, doisprezece, nouă. Putem scrie: Cel mai căutat este cercul de robotică.', s: { obiecte: lumina(TABEL_P, ['h3', 'ro3', 'te3', 'sa3']) } },
  { c: 'B', q: { text: 'Care cerc are mai mulți copii decât teatrul?', rostit: null, var: ['robotica', 'șahul', 'pictura'], corect: 'robotica', bine: 'Corect! Robotica are optsprezece copii, mai mulți decât cei doisprezece de la teatru. La pictură e o liniuță, deci nu știm.', rau: 'Teatrul are doisprezece copii. Doar robotica are mai mulți, optsprezece. La pictură nu știm, pentru că e o liniuță.' }, s: { obiecte: TABEL_P } },
  { c: 'B', poza: 'arata', t: 'Iată textul pentru avizier. Are titlu, câte o propoziție pentru fiecare rând și o concluzie la sfârșit. Despre pictură spunem doar ce știm: că este nou și unde are loc.', s: { obiecte: AVIZIER } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte drumul în ambele sensuri.', s: { obiecte: [], card: { titlu: '⭐ Din text în tabel și din tabel în text', randuri: ['Din text: rândurile spun despre cine e vorba, coloanele ce aflăm.', 'În celule: cuvinte-cheie sau o liniuță, dacă textul nu spune.', 'Din tabel: fiecare rând devine o propoziție întreagă.', 'Textul are început, cuvinte de legătură și încheiere.', 'Proba: refac tabelul din text și compar.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Din text în tabel: cuvinte-cheie în celule. Din tabel în text: o propoziție întreagă pentru fiecare rând.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește căsuța unde se întâlnesc un rând și o coloană?', null, 'celula', ['capul de tabel', 'titlul'], 'Rândul și coloana se întâlnesc într-o celulă.'),
    b('Ce cuvinte de legătură arată ce facem primul?', null, 'mai întâi', ['la final', 'după aceea'], 'Mai întâi deschide șirul întâmplărilor, la final îl închide.'),
    b('Joia, în laborator, se întâlnesc copiii de la robotică. În ce coloană scrii joia?', null, 'ziua', ['locul', 'cercul'], 'Joia răspunde la întrebarea: în ce zi?'),
    // mediu
    e('Textul nu spune în ce zi are loc cercul de pictură. Ce scrii în celulă?', null, 'o liniuță', ['lunea', 'o zi la noroc'], 'Nu ghicim: liniuța arată că textul nu spune.'),
    e('Care dintre acestea este o propoziție întreagă?', null, 'Sâmbătă mergem la munte.', ['Sâmbătă, munte.', 'Munte, ora opt.'], 'Propoziția spune cine face și ce face.'),
    e('Ce facem la probă?', null, 'refacem tabelul din text', ['citim doar titlul', 'ștergem tabelul'], 'Dacă tabelul refăcut iese la fel, textul este complet.'),
    // de gândire
    e('Robotica: 18 copii. Teatrul: 12. Șahul: 9. Care cerc are cei mai puțini copii?', 'Robotica are optsprezece copii, teatrul doisprezece, iar șahul nouă. Care cerc are cei mai puțini copii?', 'șahul', ['teatrul', 'robotica'], 'Citește coloana copii și caută numărul cel mai mic.'),
    e('Un text spune: Luni plouă, iar marți e soare. Ce scrii la marți, în coloana vremea?', null, 'soare', ['ploaie', 'nori'], 'Caută în text propoziția despre marți.'),
  ];
}
