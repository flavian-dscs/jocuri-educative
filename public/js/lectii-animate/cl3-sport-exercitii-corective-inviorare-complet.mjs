// Educație fizică, clasa a III-a (varianta Completă): exercițiile corective (definiție, atitudinea corectă a corpului,
// abaterile și exercițiul potrivit fiecăreia: avionul, îngerul la perete, nuca între omoplați, bărbia trasă înapoi,
// mersul pe vârfuri și pe călcâie, omida cu prosopul; regulile: lent, ținut, simetric, zilnic, fără durere);
// numărarea în timpi (calcul); gimnastica de înviorare (când, unde, cum, ordinea de sus în jos); capcane (rotirea
// gâtului, grabă, o singură parte, după masă, în șosete, durerea); aplicăm: complexul propriu și minutul de mișcare. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-exercitii-corective-inviorare-complet', baza: 'cl3-sport-exercitii-corective-inviorare', titlu: 'Exerciții corective și înviorarea de fiecare zi', icon: '🌅', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-exercitii-corective-inviorare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const STIUTE = rand([['s1', '✈️', 'avionul'], ['s2', '🌰', 'nuca între omoplați'], ['s3', '📘', 'cartea pe cap']], 140, { m: 80 });
const PLANTA = [
  { k: 'pl1', e: '🌱', l: 'udată puțin, zilnic: crește', m: 90, x: 170, y: 150 },
  { k: 'pl2', e: '🥀', l: 'o găleată, o dată pe lună', m: 90, x: 454, y: 150 },
  et('pl3', 'Puțin, dar în fiecare zi.', 312, 320, '#bbf7d0', 26),
];
const ABATERI = [
  et('ab0', 'abaterea → exercițiul care ajută', 312, 45, '#ffffff', 22),
  ...coloanaCuv([
    ['ab1', 'spatele rotund → avionul'],
    ['ab2', 'umerii aduși înainte → nuca, îngerul la perete'],
    ['ab3', 'capul aplecat înainte → bărbia trasă înapoi'],
    ['ab4', 'talpa turtită → vârfuri, călcâie, omida'],
  ], 110, { m: 20, bg: '#bfdbfe' }, 70),
  et('ab5', 'Abaterile le stabilește medicul.', 312, 370, '#fef9c3', 20),
];
const PRINCIPII = coloanaCuv([
  ['p1', 'lent și controlat'],
  ['p2', 'poziția ținută câteva secunde'],
  ['p3', 'pe ambele părți la fel'],
  ['p4', 'respirăm liniștit'],
  ['p5', 'în fiecare zi, fără durere'],
], 60, { m: 23, bg: '#bbf7d0' }, 70);
const SPATE = [
  { k: 'avion', e: '✈️', l: 'avionul: culcat facial', m: 76, x: 170, y: 110 },
  { k: 'inger', e: '🧱', l: 'îngerul la perete', m: 76, x: 454, y: 110 },
  et('sp1', 'avionul: ridicăm ușor capul, pieptul, brațele', 312, 250, '#bfdbfe', 20),
  et('sp2', 'îngerul: brațele în W alunecă pe perete', 312, 320, '#bfdbfe', 20),
];
const CAP = [
  { k: 'cap', e: '🙂', l: 'bărbia trasă înapoi', m: 90, x: 312, y: 110 },
  ...coloanaCuv([['b1', 'stăm drept, privirea înainte'], ['b2', 'tragem ușor bărbia înapoi'], ['b3', 'ținem 3 secunde, revenim']], 230, { m: 21, bg: '#bbf7d0' }, 60),
];
const TALPI = [
  ...rand([['t1', '🦶', 'pe vârfuri'], ['t2', '👣', 'pe călcâie'], ['t3', '🐛', 'omida cu prosopul']], 120, { m: 76 }),
  et('t4', 'degetele strâng prosopul spre noi', 312, 290, '#fde68a', 22),
];
const OM = [{ k: 'om', e: '🙆', m: 90, x: 312, y: 80 }];
const INV = coloanaCuv([
  ['i1', 'dimineața, înainte de micul dejun'],
  ['i2', 'camera aerisită'],
  ['i3', 'haine lejere'],
  ['i4', 'desculț sau în teniși, nu în șosete'],
  ['i5', 'cam 10 minute'],
], 60, { m: 22, bg: '#bfdbfe' }, 70);
const ORDINE = coloanaCuv([
  ['o1', 'mers pe loc'],
  ['o2', 'gâtul: înclinări lente'],
  ['o3', 'brațele și umerii'],
  ['o4', 'trunchiul'],
  ['o5', 'picioarele'],
  ['o6', 'exercițiul corectiv'],
  ['o7', 'respirații adânci'],
], 40, { m: 20, bg: '#fef9c3' }, 53);
const NUCA = [{ k: 'nuca', e: '🌰', m: 80, x: 312, y: 75 }];
const SIMETRIE = [
  { k: 'stg', e: '🤸', l: 'spre stânga: de 4 ori', m: 80, x: 170, y: 150 },
  { k: 'dr', e: '🤸', l: 'spre dreapta: de 4 ori', m: 80, x: 454, y: 150 },
  et('sim', 'La fel pe ambele părți', 312, 310, '#bbf7d0', 26),
];
const CAPCANE = coloanaCuv([
  ['c1', 'rotim gâtul repede, în cerc'],
  ['c2', 'ne grăbim sau ne ținem respirația'],
  ['c3', 'lucrăm doar o parte a corpului'],
  ['c4', 'după o masă mare, în șosete pe parchet'],
  ['c5', 'continuăm deși doare'],
], 60, { m: 21, bg: '#fecdd3' }, 70);
const COMPLEX = (n, corect = true) => coloanaCuv([
  ['x1', '1. mers pe loc'],
  ['x2', '2. înclinări ale capului'],
  ['x3', '3. cercuri cu brațele'],
  ['x4', corect ? '4. aplecări laterale' : '4. nuca între omoplați'],
  ['x5', corect ? '5. genuflexiuni' : '5. aplecări laterale'],
  ['x6', corect ? '6. nuca între omoplați' : '6. genuflexiuni'],
  ['x7', '7. mers pe vârfuri și pe călcâie'],
  ['x8', '8. respirații adânci'],
].slice(0, n), 36, { m: 18, bg: '#fef9c3' }, 47);
const PAUZA = [
  et('m0', 'Minutul de mișcare, între ore', 312, 50, '#ffffff', 22),
  ...rand([['m1', '🙌', 'brațele sus'], ['m2', '🔄', 'rotări de umeri'], ['m3', '🌰', 'nuca între omoplați']], 180, { m: 70 }),
  et('m4', 'Spatele se odihnește după bancă.', 312, 320, '#bbf7d0', 22),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja câteva exerciții corective, ca avionul și nuca între omoplați. Azi aflăm ce corectează fiecare, cum numărăm timpii unui exercițiu și cum ne construim propriul complex de înviorare.', s: { obiecte: STIUTE } },
  { c: 'C', poza: 'gandeste', t: 'De ce trebuie să le fac în fiecare zi? Nu ajunge o dată pe săptămână?' },
  { c: 'B', poza: 'arata', t: 'Mușchii care țin spatele drept se întăresc încet, ca o plantă care crește. Planta crește frumos dacă o uzi puțin în fiecare zi, nu dacă îi torni o găleată de apă o dată pe lună.', s: { obiecte: PLANTA } },
  { c: 'B', q: { text: 'Cât de des facem exercițiile corective?', var: ['în fiecare zi', 'o dată pe lună', 'doar când ne doare'], corect: 'în fiecare zi', bine: 'Corect! Câteva minute zilnic întăresc mușchii spatelui și ai tălpilor.', rau: 'Exercițiile corective ajută doar dacă le facem regulat, în fiecare zi.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Exercițiile corective ne ajută să avem o atitudine corectă a corpului și previn abaterile: spatele rotund, umerii aduși înainte, capul aplecat sau talpa turtită. Dacă o abatere există deja, medicul ne spune ce exerciții facem.', s: { obiecte: ABATERI } },
  { c: 'B', poza: 'arata', t: 'Le facem după câteva reguli. Lent și controlat, cu poziția ținută câteva secunde. La fel pe ambele părți ale corpului, respirând liniștit. Și niciodată până la durere.', s: { obiecte: PRINCIPII } },
  { c: 'B', poza: 'arata', t: 'Pentru spatele rotund avem avionul, culcat facial, pe saltea sau pe covor. Pentru umerii aduși înainte, pe lângă nuca între omoplați, avem îngerul la perete. Stăm lipiți de perete, cu brațele îndoite ca litera W, și le alunecăm încet în sus și în jos.', s: { obiecte: SPATE } },
  { c: 'B', poza: 'arata', t: 'Pentru capul aplecat înainte, bărbia trasă înapoi. Stând drept, cu privirea înainte, tragem ușor bărbia înapoi, ca și cum am face o bărbie dublă. Ținem trei secunde și revenim.', s: { obiecte: CAP } },
  { c: 'B', q: { text: 'Umerii fug mereu înainte. Ce exercițiu ajută?', var: ['îngerul la perete', 'mersul pe călcâie', 'genuflexiunile'], corect: 'îngerul la perete', bine: 'Bravo! Îngerul la perete și nuca între omoplați trag umerii înapoi, la locul lor.', rau: 'Pentru umerii aduși înainte facem îngerul la perete și nuca între omoplați.' }, s: { obiecte: ABATERI } },
  { c: 'B', poza: 'arata', t: 'Bolta tălpii se întărește prin mers pe vârfuri, pe călcâie și pe marginea din afară a tălpii. Un exercițiu nou este omida: așezat pe scaun, cu talpa pe un prosop, strângem prosopul spre noi doar cu degetele de la picioare.', s: { obiecte: TALPI } },
  { c: 'B', q: { text: 'La exercițiul omida, ce mișcă prosopul?', var: ['degetele de la picioare', 'călcâiele', 'mâinile'], corect: 'degetele de la picioare', bine: 'Corect! Degetele care trag prosopul întăresc mușchii bolții tălpii.', rau: 'La omidă lucrează doar degetele de la picioare. Ele strâng prosopul spre noi.' } },
  { c: 'B', poza: 'arata', t: 'Exercițiile de înviorare se numără în timpi. Fiecare timp este o mișcare. Din stând: la timpul unu, brațele lateral. La doi, brațele sus. La trei, brațele lateral. La patru, revenim.', s: { obiecte: OM, creta: ['T1: brațele lateral', 'T2: brațele sus', 'T3: brațele lateral', 'T4: revenim'], cretaY: 150 } },
  { c: 'B', q: { text: 'Un exercițiu are 4 timpi și îl repetăm de 8 ori. Câți timpi numărăm în total?', rostit: 'Un exercițiu are patru timpi și îl repetăm de opt ori. Câți timpi numărăm în total?', var: [32, 12, 48], corect: 32, bine: 'Corect! Patru ori opt fac treizeci și doi de timpi.', rau: 'Înmulțim: patru timpi ori opt repetări fac treizeci și doi.' } },
  { c: 'B', poza: 'arata', t: 'Gimnastica de înviorare se face dimineața, după ce ne trezim și mergem la baie, înainte de micul dejun. Aerisim camera, purtăm haine lejere și lucrăm desculți sau în teniși, nu în șosete. Durează cam zece minute.', s: { obiecte: INV, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Exercițiile urmează o ordine, de sus în jos. Întâi mers pe loc, apoi gâtul, brațele și umerii, trunchiul și picioarele. Exercițiul corectiv vine când corpul e încălzit, iar la final facem respirații adânci.', s: { obiecte: ORDINE } },
  { c: 'B', q: { text: 'Cu ce începe complexul de înviorare?', var: ['mers pe loc', 'respirații adânci', 'avionul'], corect: 'mers pe loc', bine: 'Bravo! Mersul pe loc trezește ușor tot corpul.', rau: 'Pornim ușor, cu mers pe loc. Respirațiile adânci vin la final.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să facem împreună nuca între omoplați, numărând timpii. La unu, ridicăm coatele îndoite la înălțimea umerilor. La doi, ducem coatele înapoi. La trei, ținem. La patru, relaxăm.', s: { obiecte: NUCA, creta: ['T1: coatele la înălțimea umerilor', 'T2: coatele înapoi, strângem omoplații', 'T3: ținem și respirăm', 'T4: relaxăm'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Am dus coatele înapoi foarte repede, de multe ori, ca un fluture!' },
  { c: 'B', poza: 'arata', t: 'Ai muncit, dar la exercițiile corective viteza nu ajută. Mișcarea lentă și poziția ținută întăresc mușchii spatelui. Mai încearcă o dată, rar, și la timpul trei numără în gând până la trei.' },
  { c: 'B', q: { text: 'Cum facem mișcările corective?', var: ['lent, cu poziția ținută', 'repede, cu arcuiri', 'cu ochii închiși'], corect: 'lent, cu poziția ținută', bine: 'Corect! Mușchii lucrează cel mai bine când țin poziția, nu când zboară.', rau: 'Arcuirile rapide nu întăresc spatele. Lucrăm lent și ținem poziția.' } },
  { c: 'B', poza: 'arata', t: 'Când un exercițiu se face spre o parte, îl facem la fel și spre cealaltă. La aplecarea laterală: de patru ori spre stânga și de patru ori spre dreapta. Așa corpul crește echilibrat.', s: { obiecte: SIMETRIE, creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: rotim gâtul repede, în cerc complet. Gâtul este delicat, așa că facem doar înclinări lente, înainte și lateral.', s: { obiecte: cu(CAPCANE, 'c1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua: ne grăbim sau ne ținem respirația. A treia: lucrăm doar o parte a corpului. Corpul are nevoie de mișcări rare, cu respirație liniștită, pe ambele părți.', s: { obiecte: cu(CAPCANE, ['c2', 'c3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce mișcare facem pentru gât la înviorare?', var: ['înclinări lente', 'rotiri rapide', 'smucituri'], corect: 'înclinări lente', bine: 'Bravo! Înclinările lente pregătesc gâtul fără să-l forțeze.', rau: 'Rotirile rapide și smuciturile pot răni gâtul. Facem înclinări lente.' } },
  { c: 'B', poza: 'arata', t: 'A patra: facem înviorarea imediat după o masă mare sau în șosete, pe o podea alunecoasă. A cincea: continuăm deși ne doare. Durerea sau amețeala înseamnă oprire și un adult anunțat.', s: { obiecte: cu(CAPCANE, ['c4', 'c5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum ești încălțat la înviorarea de acasă?', var: ['desculț sau în teniși', 'în șosete pe parchet', 'în papuci largi'], corect: 'desculț sau în teniși', bine: 'Corect! Așa tălpile nu alunecă, iar exercițiile se fac în siguranță.', rau: 'Șosetele și papucii largi alunecă. Lucrăm desculți sau în teniși.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm! Construiește-ți propriul complex de înviorare, cu opt exerciții, de sus în jos. Eu scriu pe tablă ce alegi.', s: { obiecte: COMPLEX(0) } },
  { c: 'C', poza: 'bucuros', t: 'Mers pe loc, înclinări ale capului, cercuri cu brațele. Apoi nuca între omoplați, aplecări laterale și genuflexiuni. La final, mers pe vârfuri și pe călcâie și respirații adânci.', s: { obiecte: COMPLEX(8, false) } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Mutăm doar nuca între omoplați după genuflexiuni, când tot corpul e încălzit. Restul ordinii e perfect: de sus în jos, cu respirațiile la final.', s: { obiecte: cu(COMPLEX(8), 'x6', { lumina: true }) } },
  { c: 'B', q: { text: 'Faci înviorarea câte zece minute, în fiecare zi a săptămânii. Câte minute faci într-o săptămână?', var: [70, 17, 60], corect: 70, bine: 'Bravo! Zece minute ori șapte zile fac șaptezeci de minute de mișcare.', rau: 'O săptămână are șapte zile. Zece ori șapte fac șaptezeci de minute.' } },
  { c: 'B', poza: 'arata', t: 'La școală, între ore, facem un minut de mișcare: brațele sus, rotări de umeri și nuca între omoplați. Iar dacă medicul ți-a dat exerciții speciale, pe acelea le faci cu prioritate.', s: { obiecte: PAUZA } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum ne îngrijim postura în fiecare zi.', s: { obiecte: [], card: { titlu: '⭐ Corective și înviorare', randuri: ['Exercițiile corective ne ajută să avem o atitudine corectă a corpului.', 'Spatele: avionul. Umerii: nuca și îngerul la perete. Tălpile: vârfuri, călcâie, omida.', 'Le facem lent, cu poziția ținută, pe ambele părți, zilnic, fără durere.', 'Înviorarea: dimineața, cam zece minute, de sus în jos, numărând timpii.', 'Corectivul vine după încălzire, iar la final facem respirații adânci.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Exercițiile corective se fac lent, cu poziția ținută, pe ambele părți și în fiecare zi. Înviorarea se face dimineața, de sus în jos, cam zece minute. Dacă doare, ne oprim.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Avionul întărește mai ales mușchii...', null, 'spatelui', ['tălpilor', 'gâtului'], 'La avion, culcați facial, ridicăm ușor capul, pieptul și brațele. Lucrează mușchii spatelui.'),
    b('Exercițiile corective le facem...', null, 'lent, în fiecare zi', ['repede, o dată pe lună', 'doar la școală'], 'Mușchii se întăresc încet, cu mișcări lente, repetate zilnic.'),
    b('Când facem gimnastica de înviorare?', null, 'dimineața', ['seara, în pat', 'după cină'], 'Înviorarea ne trezește corpul dimineața, înainte de micul dejun.'),
    // mediu
    e('Ce exercițiu întărește bolta tălpii?', null, 'omida cu prosopul', ['nuca între omoplați', 'bărbia trasă înapoi'], 'Omida, mersul pe vârfuri și pe călcâie lucrează mușchii tălpii.'),
    e('Faci aplecarea laterală de patru ori spre stânga. Spre dreapta o faci...', null, 'tot de patru ori', ['niciodată', 'o singură dată'], 'Exercițiile se fac la fel pe ambele părți, ca să crească echilibrat corpul.'),
    e('Capul îți fuge înainte când citești. Ce exercițiu ajută?', null, 'bărbia trasă înapoi', ['mersul pe vârfuri', 'genuflexiunile'], 'Bărbia trasă ușor înapoi lungește ceafa și aduce capul la locul lui.'),
    // de gândire
    e('Un exercițiu are 4 timpi și se repetă de 6 ori. Câți timpi numărăm?', 'Un exercițiu are patru timpi și se repetă de șase ori. Câți timpi numărăm?', 24, [10, 46], 'Înmulțim numărul de timpi cu numărul de repetări: patru ori șase.'),
    e('Radu face înviorarea în șosete, pe parchet. Ce îi spui?', null, 'desculț sau în teniși', ['mai repede', 'e foarte bine'], 'Șosetele alunecă pe parchet. Desculț sau în teniși ești în siguranță.'),
  ];
}
