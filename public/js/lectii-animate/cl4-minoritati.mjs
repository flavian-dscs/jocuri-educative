// Istorie, clasa a IV-a: Comunități ale minorităților pe teritoriul de azi al României. Minoritatea națională (cetățeni
// români cu altă origine, limbă maternă și tradiții), majoritatea; cam unul din zece locuitori face parte dintr-o
// minoritate; dreptul la școală în limba maternă; unde trăiesc: maghiarii (aproximativ un milion, Transilvania, Harghita
// și Covasna), germanii (sașii – de peste opt sute de ani, Sibiu, Brașov, Sighișoara; șvabii din Banat), turcii și tătarii
// (Dobrogea), rușii lipoveni (Delta Dunării), ucrainenii (Maramureș, Bucovina), romii (în toată țara, originari din India);
// tradiții și contribuții (biserici fortificate, porți secuiești, lăutari, ouă încondeiate, Hanuka); 18 decembrie – Ziua
// Minorităților Naționale; respectul. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-minoritati', titlu: 'Comunități ale minorităților pe teritoriul de azi al României', icon: '🤝', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-minoritati'] };
export const CAPITOLE = ['Pornim', 'Ce este o minoritate', 'Unde trăiesc', 'Tradiții și contribuții', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '🗺️', 'România', 200, 150, 120), ob('s2', '🤝', 'comunități care trăiesc împreună', 440, 150, 100)];
// zece buline, în grupe de câte cinci: nouă albastre și una portocalie
const ZECE = [
  ...[0, 1, 2, 3, 4].map((i) => ob('z' + i, '🔵', '', 140 + i * 50, 110, 40)),
  ...[5, 6, 7, 8, 9].map((i) => ob('z' + i, i === 9 ? '🟠' : '🔵', '', 140 + (i - 5) * 50, 180, 40)),
  et('zm', 'majoritatea: românii', 490, 110, '#bfdbfe', 18), et('zn', 'cam 1 din 10: minorități', 490, 180, '#fed7aa', 18),
];
const DEFINITIE = [
  et('d1', 'MINORITATE NAȚIONALĂ', 312, 60, '#fde68a', 22),
  ob('d2', '🌳', 'altă origine', 112, 170, 70), ob('d3', '🗣️', 'altă limbă maternă', 312, 170, 70), ob('d4', '🎎', 'alte tradiții', 512, 170, 70),
  et('d5', 'dar sunt cetățeni români, cu aceleași drepturi', 312, 310, '#bbf7d0', 19),
];
const LIMBA = [ob('lm1', '🏠', 'acasă: limba maternă', 180, 150, 100), ob('lm2', '🏫', 'la școală: și limba română', 440, 150, 100), et('lm3', 'limba maternă = prima limbă învățată acasă', 312, 300, '#fde68a', 19)];
const SCOALA = [ob('sc1', '📚', 'școala în limba maternă', 170, 150, 100), ob('sc2', '📍', 'nume în două limbi', 450, 150, 100)];
// o hartă schematică: regiunile istorice, așezate aproximativ ca pe hartă
const reg = (k, w, x, y, bg = '#e5e7eb') => et(k, w, x, y, bg, 17);
const HARTA = [
  reg('hMM', 'Maramureș', 250, 50), reg('hBU', 'Bucovina', 420, 50),
  reg('hTR', 'Transilvania', 280, 150), reg('hMO', 'Moldova', 470, 150),
  reg('hBA', 'Banat', 80, 210), reg('hOL', 'Oltenia', 200, 290), reg('hMU', 'Muntenia', 360, 290),
  reg('hDO', 'Dobrogea', 540, 270), reg('hDE', 'Delta Dunării', 540, 340),
];
const HMAG = [...cu(HARTA, 'hTR', { bg: '#fed7aa', lumina: true }), et('hx', 'maghiarii: mai ales în Transilvania', 312, 380, '#fde68a', 17)];
const HGER = [...cu(HARTA, ['hTR', 'hBA'], { bg: '#bbf7d0', lumina: true }), et('hx', 'germanii: sașii în Transilvania, șvabii în Banat', 312, 380, '#fde68a', 17)];
const HEST = [...cu(HARTA, ['hDO', 'hDE', 'hMM', 'hBU'], { bg: '#bfdbfe', lumina: true }), et('hx', 'turci, tătari, lipoveni, ucraineni', 312, 380, '#fde68a', 17)];
const HROM = [...HARTA.map((o) => ({ ...o, bg: '#fecdd3' })), et('hx', 'romii: în toată țara', 312, 380, '#fde68a', 17)];
const LISTA = [
  et('li0', 'în jur de 20 de minorități naționale', 312, 50, '#fde68a', 20),
  ...['maghiari', 'romi', 'ucraineni', 'germani', 'turci', 'tătari', 'ruși lipoveni', 'sârbi', 'slovaci', 'bulgari', 'evrei', 'armeni', 'greci', 'și alții']
    .map((w, i) => et('li' + (i + 1), w, 87 + (i % 4) * 150, 120 + Math.floor(i / 4) * 68, '#e5e7eb', 18)),
];
const SASI = [ob('sa1', '🏰', 'biserici fortificate', 110, 150, 90), ob('sa2', '🏘️', 'orașe săsești', 312, 150, 90), et('sa3', 'sașii: în Transilvania de peste 800 de ani', 312, 300, '#bbf7d0', 18), ob('sa4', '🚪', 'porțile secuiești', 514, 150, 90)];
const ROMI = [ob('ro1', '🎻', 'lăutari', 112, 150, 80), ob('ro2', '🔨', 'meșteșugari', 312, 150, 80), ob('ro3', '🩺', 'azi: tot felul de meserii', 512, 150, 80), et('ro4', 'limba romani', 312, 300, '#fecdd3', 19)];
const SARBATORI = [ob('sb1', '🥚', 'ouă încondeiate', 112, 140, 80), ob('sb2', '🕌', 'Bayramul', 312, 140, 80), ob('sb3', '🕎', 'Hanuka', 512, 140, 80), et('sb4', 'Hanuka: sărbătoarea luminilor, opt zile', 312, 300, '#fde68a', 19)];
const ZIUA = [ob('zi1', '🤝', 'respect', 200, 150, 100), ob('zi2', '🗓️', '18 decembrie', 430, 150, 100), et('zi3', 'Ziua Minorităților Naționale din România', 312, 300, '#fde68a', 19)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi descoperim că România este casa mai multor comunități, cu limbi, obiceiuri și povești diferite, care trăiesc aici de sute de ani.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Colega mea de bancă vorbește acasă limba maghiară, iar bunicul unui prieten vorbește germana. Ei sunt tot români?' },
  { c: 'B', poza: 'arata', t: 'Sunt cetățeni ai României, la fel ca tine, cu aceleași drepturi. Dar fac parte dintr-o minoritate națională: o comunitate cu altă origine, altă limbă maternă și alte tradiții decât ale majorității.', s: { obiecte: DEFINITIE } },

  // Ce este o minoritate
  { cap: 1, c: 'B', poza: 'arata', t: 'Majoritatea este grupul cel mai numeros. În România, cei mai mulți locuitori sunt români. Cam unul din zece locuitori face parte dintr-o minoritate națională.', s: { obiecte: ZECE } },
  { c: 'B', poza: 'arata', t: 'Limba maternă este prima limbă pe care o înveți acasă, de la părinți. Un copil maghiar are ca limbă maternă maghiara. La școală învață și limba română, limba oficială a țării.', s: { obiecte: LIMBA } },
  { c: 'B', q: { text: 'Ce este limba maternă?', var: ['prima limbă învățată acasă', 'o limbă străină de la școală', 'limba cărților vechi'], corect: 'prima limbă învățată acasă', bine: 'Corect! Limba maternă o înveți de mic, de la părinți.', rau: 'Limba maternă este prima limbă pe care o învață un copil, acasă, de la părinți.' }, s: { obiecte: cu(LIMBA, 'lm1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Copiii din minorități pot învăța la școală în limba lor maternă. Iar în localitățile unde trăiesc mulți oameni dintr-o minoritate, numele localității se scrie în două limbi.', s: { obiecte: SCOALA } },
  { c: 'B', poza: 'arata', t: 'În România sunt recunoscute în jur de douăzeci de minorități naționale. Cele mai numeroase sunt maghiarii și romii. Mai sunt ucraineni, germani, turci, tătari, ruși lipoveni, sârbi, slovaci, bulgari, evrei, armeni, greci și alții.', s: { obiecte: LISTA } },

  // Unde trăiesc
  { cap: 2, c: 'B', poza: 'arata', t: 'Maghiarii sunt cea mai mare minoritate, aproximativ un milion de oameni. Trăiesc mai ales în Transilvania. În județele Harghita și Covasna, ei sunt chiar cei mai mulți locuitori.', s: { obiecte: HMAG } },
  { c: 'B', q: { text: 'Care este cea mai numeroasă minoritate din România?', var: ['maghiarii', 'germanii', 'grecii'], corect: 'maghiarii', bine: 'Bravo! Maghiarii sunt aproximativ un milion și trăiesc mai ales în Transilvania.', rau: 'Cea mai numeroasă minoritate sunt maghiarii, aproximativ un milion de oameni.' } },
  { c: 'B', poza: 'arata', t: 'Germanii au venit în Transilvania acum mai bine de opt sute de ani. Ei sunt sașii, care au clădit orașe ca Sibiu, Brașov și Sighișoara. Mai târziu, alți germani, numiți șvabi, s-au așezat în Banat.', s: { obiecte: HGER } },
  { c: 'B', poza: 'arata', t: 'În Dobrogea trăiesc de câteva sute de ani turci și tătari, cei mai mulți musulmani. În Delta Dunării trăiesc rușii lipoveni, mulți dintre ei pescari pricepuți. Ucrainenii trăiesc mai ales în Maramureș și în Bucovina.', s: { obiecte: HEST } },
  { c: 'B', q: { text: 'În ce regiune trăiesc mai ales turcii și tătarii?', var: ['în Dobrogea', 'în Maramureș', 'în Banat'], corect: 'în Dobrogea', bine: 'Corect! În Dobrogea, lângă Marea Neagră, sunt și moschei vechi ale lor.', rau: 'Turcii și tătarii trăiesc mai ales în Dobrogea, lângă Marea Neagră.' }, s: { obiecte: cu(HEST, 'hDO', { bg: '#fde68a' }) } },
  { c: 'B', poza: 'arata', t: 'Romii trăiesc în toată țara. Strămoșii lor au venit, acum foarte mult timp, din India. Pe pământul țării noastre, ei sunt pomeniți în documente de mai bine de șase sute de ani, iar mulți vorbesc limba romani.', s: { obiecte: HROM } },

  // Tradiții și contribuții
  { cap: 3, c: 'B', poza: 'arata', t: 'Fiecare comunitate a adus ceva frumos țării. Sașii au ridicat biserici fortificate, iar unele dintre ele sunt în patrimoniul UNESCO. Secuii, o comunitate a maghiarilor, sunt cunoscuți pentru porțile mari din lemn sculptat.', s: { obiecte: SASI } },
  { c: 'B', q: { text: 'Cine a ridicat bisericile fortificate din Transilvania?', var: ['sașii', 'tătarii', 'lipovenii'], corect: 'sașii', bine: 'Bravo! Sașii au ridicat biserici înconjurate de ziduri groase, ca să se poată apăra.', rau: 'Bisericile fortificate din Transilvania au fost ridicate de sași, germanii veniți acolo acum peste opt sute de ani.' }, s: { obiecte: cu(SASI, 'sa1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Lăutarii romi au cântat de sute de ani la nunți și la sărbători și au păstrat multe melodii populare. Meșteșugarii romi lucrau fierul, arama sau lemnul. Astăzi, romii au tot felul de meserii, ca oamenii din orice comunitate.', s: { obiecte: ROMI } },
  { c: 'B', poza: 'arata', t: 'Ucrainenii din Bucovina încondeiază ouă de Paște cu modele minunate, la fel ca vecinii lor români. Turcii și tătarii sărbătoresc Bayramul. Evreii sărbătoresc Hanuka, sărbătoarea luminilor, aprinzând timp de opt seri câte o lumânare în plus.', s: { obiecte: SARBATORI } },
  { c: 'B', q: { text: 'Ce este Hanuka?', var: ['sărbătoarea luminilor', 'un dans popular', 'un oraș săsesc'], corect: 'sărbătoarea luminilor', bine: 'Corect! Hanuka este sărbătoarea luminilor la evrei și ține opt zile.', rau: 'Hanuka este sărbătoarea luminilor la evrei. Timp de opt seri se aprinde câte o lumânare în plus.' }, s: { obiecte: cu(SARBATORI, ['sb3', 'sb4'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Deci, când vizitez Sibiul sau Constanța, văd urmele mai multor comunități!' },
  { c: 'B', poza: 'arata', t: 'Exact! Pe optsprezece decembrie sărbătorim Ziua Minorităților Naționale din România. Diversitatea face țara mai bogată, iar respectul ne ajută să trăim bine împreună.', s: { obiecte: ZIUA } },
  { c: 'B', q: { text: 'Un coleg vorbește acasă altă limbă. Cum ne purtăm cu el?', var: ['cu respect și curiozitate', 'râdem de accentul lui', 'nu ne jucăm cu el'], corect: 'cu respect și curiozitate', bine: 'Bravo! Poți chiar să-l rogi să te învețe câteva cuvinte în limba lui.', rau: 'Ne purtăm cu respect. Limba lui e o bogăție, iar tu poți învăța de la el câteva cuvinte noi.' }, s: { obiecte: cu(ZIUA, 'zi1', { lumina: true }) } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cine sunt minoritățile și cum trăim împreună.', s: { obiecte: [], card: { titlu: '⭐ Minoritățile din România', randuri: ['Minoritate națională: altă origine, limbă și tradiții.', 'Sunt cetățeni români, cu aceleași drepturi.', 'Cele mai numeroase: maghiarii, apoi romii.', 'Fiecare comunitate a adus tradiții frumoase.', '18 decembrie: Ziua Minorităților Naționale.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor) => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce are o minoritate națională diferit de majoritate?', null, 'originea, limba, tradițiile', ['drepturile', 'cetățenia'], 'Membrii minorităților au altă origine, limbă și alte tradiții, dar sunt cetățeni români, cu aceleași drepturi.'),
    e('Cea mai numeroasă minoritate din România:', null, 'maghiarii', ['grecii', 'armenii'], 'Maghiarii sunt aproximativ un milion și trăiesc mai ales în Transilvania.'),
    e('Unde trăiesc mai ales rușii lipoveni?', null, 'în Delta Dunării', ['în Maramureș', 'în Banat'], 'Rușii lipoveni trăiesc mai ales în Delta Dunării, unde mulți sunt pescari.'),
    e('Ce au ridicat sașii în Transilvania?', null, 'biserici fortificate', ['moschei', 'piramide'], 'Sașii au ridicat biserici fortificate și orașe ca Sibiu, Brașov și Sighișoara.'),
    e('Când este Ziua Minorităților Naționale?', null, 'optsprezece decembrie', ['întâi decembrie', 'întâi iunie'], 'Ziua Minorităților Naționale din România este pe optsprezece decembrie.'),
    e('Limba maternă este:', null, 'prima limbă învățată acasă', ['o limbă străină', 'limba cărților vechi'], 'Limba maternă este prima limbă pe care o învață un copil, acasă.'),
  ];
}
