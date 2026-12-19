// Comunicare în limba română, clasa a II-a (varianta Completă): textul liric – titlul și autorul; versul și strofa
// (strofele se numără după rândurile libere); rima (aceleași sunete la sfârșitul versurilor) și rima împerecheată;
// imaginile din poezie (ce vedem, ce auzim); sentimentul transmis (bucurie, drag, dor); capcane: rima nu e doar
// ultima literă, versul nu e mereu o propoziție întreagă, același conținut în proză nu e poezie; aplicăm: recităm
// cu pauze și cu glasul potrivit sentimentului, completăm un vers cu rimă.
// Poezii originale: „În livada bunicii” și „Dor de vară”, de Bipo. Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-textul-liric-complet', baza: 'cl2-textul-liric', titlu: 'Textul liric: poezii despre copilărie', icon: '🎈', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-textul-liric'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', ALBASTRU = '#bfdbfe';
const VERSURI = [
  'La bunica, în livadă,',
  'Merii sunt ca de zăpadă,',
  'Iar pe-o creangă, lângă nuc,',
  'Cântă vesel câte-un cuc.',
  'Seara, luna, la fereastră,',
  'Strălucește-n noaptea-albastră,',
  'Și bunica-mi spune-o poveste,',
  'Cea mai dulce care este.',
];
// poezia pe tablă: titlul, autorul, apoi două strofe, cu un rând liber între ele
const POEZIA = [
  { k: 'titlu', w: 'În livada bunicii', x: 312, y: 28, m: 28, c: GALBEN },
  { k: 'autor', w: 'de Bipo', x: 312, y: 62, m: 18, c: '#e2e8f0' },
  ...VERSURI.map((w, i) => ({ k: `v${i}`, w, x: 312, y: 100 + i * 36 + (i > 3 ? 22 : 0), m: 21, c: '#fff' })),
];
const STROFA1 = ['v0', 'v1', 'v2', 'v3'];
const STROFA2 = ['v4', 'v5', 'v6', 'v7'];
const lumina = (chei, alt = {}) => cu(POEZIA, chei, { lumina: true, c: GALBEN, ...alt });
// o pereche de cuvinte care rimează (sau nu)
const pereche = (k, a, b, y, bg = GALBEN, semn = '~', tai = false) => [
  { k: `${k}a`, w: a, box: true, bg, m: 28, x: 180, y, tai },
  { k: `${k}s`, w: semn, m: 34, c: '#fff', x: 312, y },
  { k: `${k}b`, w: b, box: true, bg, m: 28, x: 444, y, tai },
];
const RIME = [...pereche('r1', 'livadă', 'zăpadă', 70), ...pereche('r2', 'nuc', 'cuc', 145), ...pereche('r3', 'fereastră', 'albastră', 220), ...pereche('r4', 'poveste', 'este', 295)];
// a doua poezie: o singură strofă, cu un sentiment de dor
const DOR = [
  { k: 'titlu', w: 'Dor de vară', x: 312, y: 50, m: 28, c: GALBEN },
  { k: 'autor', w: 'de Bipo', x: 312, y: 88, m: 18, c: '#e2e8f0' },
  ...['Rândunelele-au plecat,', 'Cuibul lor e gol, uitat.', 'Mi-e un dor de vara mare', 'Și de zilele cu soare.'].map((w, i) => ({ k: `d${i}`, w, x: 312, y: 150 + i * 44, m: 24, c: '#fff' })),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi intrăm mai adânc în lumea poeziei. Aflăm cum este făcută o poezie, ce simte cel care a scris-o și cum o recităm frumos.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că poezia are versuri și rimă. Mai e ceva de aflat?' },
  { c: 'B', poza: 'arata', t: 'Destule lucruri! Ascultă o poezie nouă, scrisă de mine: În livada bunicii. La bunica, în livadă, merii sunt ca de zăpadă, iar pe-o creangă, lângă nuc, cântă vesel câte-un cuc.', s: { obiecte: lumina(STROFA1) } },
  { c: 'B', poza: 'arata', t: 'Seara, luna, la fereastră, strălucește-n noaptea-albastră, și bunica-mi spune-o poveste, cea mai dulce care este.', s: { obiecte: lumina(STROFA2) } },
  { c: 'C', poza: 'bucuros', t: 'Parcă văd și eu luna la fereastră!', s: { obiecte: POEZIA } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Să începem de sus. Titlul ne spune despre ce este poezia. Sub titlu, sau la sfârșit, găsim numele autorului, adică al celui care a scris-o. Aici, autorul sunt eu.', s: { obiecte: cu(POEZIA, ['titlu', 'autor'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare rând al poeziei se numește vers. De obicei, versul începe cu literă mare. Poezia noastră are opt versuri.', s: { obiecte: lumina([...STROFA1, ...STROFA2], { c: '#fff' }) } },
  { c: 'B', poza: 'arata', t: 'Versurile se adună în grupuri, numite strofe. Între două strofe lăsăm un rând liber. Prima strofă ne duce în livadă, ziua. A doua ne duce în casă.', s: { obiecte: lumina(STROFA1) } },
  { c: 'B', q: { text: 'În ce moment al zilei ne duce a doua strofă?', rostit: null, var: ['seara', 'dimineața', 'la prânz'], corect: 'seara', bine: 'Bravo! Primul cuvânt al strofei este seara. Fiecare strofă are ideea ei: întâi livada, apoi seara în casă.', rau: 'A doua strofă începe cu cuvântul seara: luna strălucește la fereastră. Fiecare strofă are ideea ei.' }, s: { obiecte: lumina(STROFA2) } },
  { c: 'B', poza: 'arata', t: 'Acum, rima. Două versuri rimează când se termină cu aceleași sunete. Livadă și zăpadă se termină amândouă cu adă. Nuc și cuc se termină cu uc.', s: { obiecte: RIME.filter((o) => /^r[12]/.test(o.k)) } },
  { c: 'B', poza: 'arata', t: 'În poezia noastră, versurile rimează două câte două: primul cu al doilea, al treilea cu al patrulea. Această rimă se numește rimă împerecheată, adică rimă în perechi.', s: { obiecte: RIME } },
  { c: 'B', q: { text: 'Cu ce cuvânt din poezie rimează „fereastră”?', rostit: 'Cu ce cuvânt din poezie rimează cuvântul fereastră?', var: ['albastră', 'seara', 'luna'], corect: 'albastră', bine: 'Corect! Fereastră și albastră se termină la fel, cu astră. Sunt versurile cinci și șase, o pereche.', rau: 'Ascultă sfârșitul: fereastră, albastră. Amândouă se termină cu astră, deci rimează.' }, s: { obiecte: lumina(['v4', 'v5']) } },
  { c: 'B', poza: 'arata', t: 'Poezia ne pune imagini în minte. Vedem merii albi, ca de zăpadă, și luna la fereastră. Auzim cucul care cântă. Parcă suntem și noi acolo!', s: { obiecte: [{ k: 'i1', e: '🌸', l: 'vedem', x: 156, y: 160, m: 100 }, { k: 'i2', e: '🐦', l: 'auzim', x: 312, y: 160, m: 100 }, { k: 'i3', e: '🌙', l: 'vedem', x: 468, y: 160, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'O poezie ca aceasta este un text liric. Ea nu povestește o întâmplare lungă, ci ne arată ce simte autorul. Aici, copilul simte bucurie, liniște și drag de bunica.', s: { obiecte: POEZIA } },
  { c: 'B', q: { text: 'Ce simte copilul din poezie?', rostit: null, var: ['drag și liniște', 'frică', 'supărare'], corect: 'drag și liniște', bine: 'Bravo! Livada înflorită, cucul vesel și povestea bunicii ne arată un copil liniștit și plin de drag.', rau: 'Copilul ascultă cucul și povestea cea mai dulce a bunicii. Simte drag și liniște, nu frică.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună, pe o poezie mai scurtă: Dor de vară. Rândunelele-au plecat, cuibul lor e gol, uitat. Mi-e un dor de vara mare și de zilele cu soare.', s: { obiecte: DOR } },
  { c: 'B', poza: 'arata', t: 'Spune-mi tu: câte strofe și câte versuri are poezia?' },
  { c: 'C', poza: 'gandeste', t: 'Are patru versuri și două strofe.' },
  { c: 'B', poza: 'arata', t: 'Versurile le-ai numărat bine: sunt patru. Dar între ele nu este niciun rând liber, deci avem o singură strofă. Strofele le numărăm după rândurile libere.', s: { obiecte: cu(DOR, ['d0', 'd1', 'd2', 'd3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce sentiment transmite poezia „Dor de vară”?', rostit: 'Ce sentiment transmite poezia Dor de vară?', var: ['dor', 'bucurie mare', 'furie'], corect: 'dor', bine: 'Corect! Cuibul gol și vara plecată ne arată dorul. O poezie poate fi și puțin tristă, nu doar veselă.', rau: 'Rândunelele au plecat, iar copilului îi lipsește vara. Poezia transmite dor. Nu toate poeziile sunt vesele.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: rima nu înseamnă doar aceeași ultimă literă. Floare și soare rimează, pentru că se termină amândouă cu oare. Floare și pește se termină cu litera e, dar nu rimează.', s: { obiecte: [...pereche('c1', 'floare', 'soare', 120, VERDE), ...pereche('c2', 'floare', 'pește', 250, ROSU, '≠', true)] } },
  { c: 'B', q: { text: 'Care pereche de cuvinte rimează?', rostit: null, var: ['nuc, cuc', 'nuc, nas', 'nuc, cal'], corect: 'nuc, cuc', bine: 'Bravo! Nuc și cuc se termină cu uc. Rima se aude la sfârșitul cuvintelor, nu la început.', rau: 'Nuc și nas încep la fel, dar rima se aude la sfârșit. Nuc și cuc se termină amândouă cu uc.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: un vers nu este mereu o propoziție întreagă. Uneori, propoziția continuă pe versul următor. De aceea numărăm versurile după rânduri, nu după puncte.', s: { obiecte: lumina(['v0', 'v1']) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: dacă scriem aceleași idei pe rânduri lungi, cu alineat, nu mai avem o poezie. Rândunelele au plecat și cuibul lor a rămas gol. Acesta este un text obișnuit, în proză: nu are versuri, strofe și rimă.', s: { obiecte: [{ k: 'pr', w: '    Rândunelele au plecat și cuibul lor a rămas gol.', box: true, bg: ALBASTRU, m: 19, x: 312, y: 110 }, { k: 'pr2', w: 'Mi-e dor de vară și de zilele cu soare.', box: true, bg: ALBASTRU, m: 19, x: 312, y: 160 }, { k: 'prl', w: 'text în proză: rânduri lungi, alineat', m: 20, c: '#e2e8f0', x: 312, y: 250 }] } },
  { c: 'B', q: { text: 'Cum recunoști o poezie pe pagină?', rostit: null, var: ['are versuri și strofe', 'are rânduri lungi', 'are doar un titlu'], corect: 'are versuri și strofe', bine: 'Corect! Poezia este scrisă în versuri, adunate în strofe, iar de multe ori are și rimă.', rau: 'Rândurile lungi, cu alineat, sunt ale unui text în proză. Poezia se recunoaște după versuri și strofe.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum recităm. Spunem rar și clar. Facem o pauză mică la sfârșitul fiecărui vers și o pauză mai mare după fiecare strofă. Pe tablă, o bară arată pauza mică, iar două bare, pauza mare.', s: { obiecte: [{ k: 'mic', e: '🎤', x: 312, y: 70, m: 70 }, ...['La bunica, în livadă,  /', 'Merii sunt ca de zăpadă,  /', 'Iar pe-o creangă, lângă nuc,  /', 'Cântă vesel câte-un cuc.  //'].map((w, i) => ({ k: `p${i}`, w, x: 312, y: 160 + i * 52, m: 24, c: '#fff' }))] } },
  { c: 'B', poza: 'arata', t: 'Glasul arată și sentimentul. În livada bunicii o spunem cu voioșie și căldură. Dor de vară o spunem mai încet, cu dor.' },
  { c: 'B', q: { text: 'Cum recităm poezia „Dor de vară”?', rostit: 'Cum recităm poezia Dor de vară?', var: ['mai încet, cu dor', 'tare și repede', 'strigând vesel'], corect: 'mai încet, cu dor', bine: 'Bravo! Glasul nostru trebuie să se potrivească sentimentului din poezie.', rau: 'Poezia transmite dor, deci o spunem mai încet și cu blândețe, nu strigând.' } },
  { c: 'B', q: { text: 'Completează cu un cuvânt care rimează: „Iarna vine cu zăpadă, / Facem oameni în …”', rostit: 'Iarna vine cu zăpadă, facem oameni în ce? Alege cuvântul care rimează.', var: ['ogradă', 'casă', 'pădure'], corect: 'ogradă', bine: 'Minunat! Zăpadă și ogradă se termină cu adă. Ai scris două versuri cu rimă împerecheată!', rau: 'Căutăm un cuvânt care se termină ca zăpadă, cu adă. Acesta este ogradă.' }, s: { obiecte: [{ k: 'om', e: '⛄', x: 312, y: 90, m: 100 }, { k: 'n1', w: 'Iarna vine cu zăpadă,', m: 26, c: '#fff', x: 312, y: 220 }, { k: 'n2', w: 'Facem oameni în …', m: 26, c: GALBEN, x: 312, y: 270 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am scris primele mele versuri! Le dau titlul Iarna în ogradă.', s: { obiecte: [{ k: 'om', e: '⛄', x: 312, y: 70, m: 80 }, { k: 'nt', w: 'Iarna în ogradă', m: 28, c: GALBEN, x: 312, y: 170 }, { k: 'n1', w: 'Iarna vine cu zăpadă,', m: 26, c: '#fff', x: 312, y: 230 }, { k: 'n2', w: 'Facem oameni în ogradă.', m: 26, c: '#fff', x: 312, y: 280 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce știi acum despre poezie.', s: { obiecte: [], card: { titlu: '⭐ Textul liric', randuri: ['Titlul spune despre ce e poezia, iar autorul a scris-o.', 'Versul este un rând, iar strofa este un grup de versuri.', 'Rima: versurile se termină cu aceleași sunete.', 'Poezia ne arată ce simte autorul: bucurie, drag, dor.', 'Recităm rar, cu pauze după vers și după strofă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Versul este un rând, strofa este un grup de versuri, iar rima înseamnă aceleași sunete la sfârșit.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce este versul?', null, 'un rând din poezie', ['un grup de rânduri', 'titlul poeziei']),
    b('Ce desparte două strofe?', null, 'un rând liber', ['o virgulă', 'titlul']),
    b('Ce cuvânt rimează cu „stea”?', 'Ce cuvânt rimează cu stea?', 'mea', ['stele', 'cer']),
    // mediu
    e('O poezie are trei strofe a câte patru versuri. Câte versuri are în total?', null, 'douăsprezece', ['șapte', 'zece'], 'Adună câte patru versuri pentru fiecare strofă.'),
    e('Care pereche de cuvinte NU rimează?', 'Care pereche de cuvinte nu rimează?', 'carte, mare', ['carte, departe', 'mare, sare'], 'Rima înseamnă aceleași sunete la sfârșit, nu doar ultima literă.'),
    e('Unde găsim numele celui care a scris poezia?', null, 'sub titlu sau la final', ['în prima strofă', 'în ultimul vers'], 'Numele autorului stă lângă titlu sau la sfârșitul poeziei.'),
    // de gândire
    e('„Ninge lin peste câmpie, / Fulgii zboară-n veselie.” Ce sentiment transmit versurile?', 'Ninge lin peste câmpie, fulgii zboară-n veselie. Ce sentiment transmit versurile?', 'bucurie', ['frică', 'furie'], 'Caută cuvintele care arată ce simte autorul.'),
    e('Un text are rânduri lungi, cu alineat, fără rimă. Ce fel de text este?', null, 'un text în proză', ['o poezie', 'o strofă'], 'Poezia are versuri și strofe. Rândurile lungi, cu alineat, sunt proză.'),
  ];
}
