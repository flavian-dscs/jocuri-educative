// Educație fizică, clasa a IV-a: aruncări azvârlite la țintă fixă și mobilă, la distanță și la partener (și în fața
// colegului care aleargă); aruncarea cu ricoșare; prinderea cu două mâini și cu o mână, cu ambele mâini pe rând;
// transportul obiectelor în perechi și în grup; lovirea cu racheta, paleta și crosa, în siguranță. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-aruncare-prindere-lovire', titlu: 'Aruncări la țintă și la partener, prinderea și lovirea cu racheta, paleta sau crosa', icon: '🎯', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-aruncare-prindere-lovire'] };
export const CAPITOLE = ['Pornim', 'Aruncăm și ricoșăm', 'Prindem și transportăm', 'Lovim cu obiecte', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const DOUA = [
  et('p', 'PROPULSIE: trimit obiectul', 312, 80, '#fde68a', 22),
  { k: 'm', e: '🏐', m: 60, x: 312, y: 165 },
  et('a', 'ABSORBȚIE: primesc obiectul', 312, 250, '#bbf7d0', 22),
];
const TINTE = [
  { k: 't1', e: '🎯', l: 'țintă fixă', m: 80, x: 160, y: 120 },
  { k: 't2', e: '🏃', l: 'țintă mobilă', m: 80, x: 464, y: 120 },
  et('t3', 'privesc ținta până pleacă mingea', 160, 260, '#fef9c3', 18),
  et('t4', 'arunc în fața ei, unde va ajunge', 464, 260, '#fef9c3', 18),
];
const RICOS = [
  { k: 'r1', e: '🧍', m: 80, x: 110, y: 150 },
  { k: 'r2', e: '🏀', m: 44, x: 380, y: 260 },
  { k: 'r3', e: '🧍', m: 80, x: 514, y: 150 },
  et('r4', 'mingea atinge podeaua mai aproape de coleg', 312, 330, '#bfdbfe', 19),
];
const PRINDERE = coloanaCuv([['p1', 'ochii pe minge până în palme'], ['p2', 'degetele răsfirate, ca o cupă'], ['p3', 'brațele cedează spre piept'], ['p4', 'cu o mână: mâna se retrage cu mingea']], 80, { m: 21, bg: '#bbf7d0' }, 66);
const TRANSPORT = [
  ...rand([['c1', '🧍', ''], ['s', '🟦', 'saltea'], ['c2', '🧍', '']], 120, { m: 70 }),
  et('c3', 'genunchii îndoiți, spatele drept', 312, 240, '#fef9c3', 21),
  et('c4', 'ridicăm toți la comanda „Sus!”', 312, 305, '#fef9c3', 21),
];
const OBIECTE = rand([['o1', '🏸', 'racheta'], ['o2', '🏓', 'paleta'], ['o3', '🏑', 'crosa']], 110, { m: 90 });
const LOVIRE = [
  ...OBIECTE,
  et('l1', 'priza: ca o strângere de mână', 312, 230, '#bbf7d0', 21),
  et('l2', 'crosa rămâne jos, sub talie', 312, 300, '#fecdd3', 21),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja că mișcările prin care trimitem mingea se numesc de propulsie, iar cele prin care o primim, de absorbție. Azi aruncăm la ținte care se mișcă, pasăm cu ricoșare și lovim cu racheta, paleta și crosa.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Înainte de aruncări ne încălzim încheieturile, degetele și umerii. Folosim mingi moi, potrivite clasei noastre, și aruncăm doar după ce colegul ne vede.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Aruncarea azvârlită la țintă: privești ținta, piciorul opus mâinii care aruncă stă în față, brațul trece pe deasupra umărului. La o țintă fixă, ca un cerc pe perete, ochii rămân pe țintă până pleacă mingea.', s: { obiecte: cu(TINTE, ['t1', 't3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La o țintă mobilă, care se mișcă, arunci puțin în fața ei, acolo unde va ajunge. La Ratele și vânătorii folosim o minge moale și țintim picioarele, niciodată capul.', s: { obiecte: cu(TINTE, ['t2', 't4'], { lumina: true }) } },
  { c: 'B', q: { text: 'La Ratele și vânătorii, unde țintești colegul?', var: ['la picioare', 'la cap', 'la față'], corect: 'la picioare', bine: 'Corect! Mingea joasă nu lovește capul și e mai greu de prins.', rau: 'Spre cap nu aruncăm niciodată. Țintim picioarele, cu o minge moale.' }, s: { obiecte: TINTE } },
  { c: 'B', poza: 'arata', t: 'Pasa la partener: întâi îl strigi și te asiguri că te vede. Pe loc, trimiți mingea spre pieptul lui. Dacă aleargă, o trimiți puțin în fața lui, ca s-o prindă din mers.' },
  { c: 'B', poza: 'arata', t: 'Aruncarea cu ricoșare este nouă: mingea atinge o dată podeaua și sare spre coleg. Locul unde atinge podeaua e mai aproape de coleg decât de tine. Putem ricoșa mingea și din perete, apoi o prindem la întoarcere.', s: { obiecte: RICOS } },
  { c: 'B', q: { text: 'La pasa cu ricoșare, unde atinge mingea podeaua?', var: ['mai aproape de coleg', 'chiar lângă mine', 'nu atinge podeaua'], corect: 'mai aproape de coleg', bine: 'Bravo! Așa sare drept în mâinile lui.', rau: 'Mingea atinge podeaua mai aproape de coleg, ca să sară în mâinile lui, nu la picioarele lui.' }, s: { obiecte: RICOS } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Prinderea cu două mâini o știi: ochii pe minge, degetele răsfirate, ca o cupă, iar brațele cedează spre piept. Mingile mici le prindem și cu o mână: mâna merge spre minge, apoi se retrage odată cu ea.', s: { obiecte: PRINDERE } },
  { c: 'C', poza: 'gandeste', t: 'De ce să exersez și cu mâna stângă, dacă eu scriu cu dreapta?' },
  { c: 'B', poza: 'arata', t: 'În joc, mingea vine din toate părțile. Dacă ambele mâini sunt îndemânatice, o prinzi oricum ar veni. De aceea exersăm aruncarea și prinderea cu fiecare mână, pe rând.' },
  { c: 'B', q: { text: 'Mingea ajunge în palme. Ce fac brațele?', var: ['cedează spre piept', 'împing înainte', 'stau țepene'], corect: 'cedează spre piept', bine: 'Corect! Așa amortizăm mingea și nu ne sare din mâini.', rau: 'Brațele cedează și trag mingea spre piept. Brațele țepene o fac să sară.' }, s: { obiecte: cu(PRINDERE, 'p3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Transportul în perechi sau în grup: o minge medicinală ușoară o duc doi copii, o saltea o duc patru. Ne ghemuim cu genunchii îndoiți și spatele drept, apucăm mânerele și ridicăm toți deodată, la comanda unuia dintre noi.', s: { obiecte: TRANSPORT } },
  { c: 'B', q: { text: 'Cum ridicați salteaua împreună?', var: ['toți deodată, la comandă', 'fiecare când vrea', 'o târâm pe jos'], corect: 'toți deodată, la comandă', bine: 'Bravo! Ridicată deodată, salteaua stă dreaptă și nimeni nu duce tot greul.', rau: 'Salteaua o ridicăm toți deodată, la comandă, cu genunchii îndoiți și spatele drept.' }, s: { obiecte: TRANSPORT } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum lovim cu obiecte: cu racheta, la badminton și tenis, cu paleta, la tenisul de masă, și cu crosa, la hochei.', s: { obiecte: OBIECTE } },
  { c: 'B', poza: 'arata', t: 'Racheta și paleta le ținem ca la o strângere de mână: ferm, dar fără să strângem tare. Privim mingea, o lovim în fața corpului, iar brațul își continuă mișcarea după lovitură.', s: { obiecte: cu(LOVIRE, 'l1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Crosa o ținem cu ambele mâini: una sus, la capătul mânerului, cealaltă mai jos. Crosa rămâne jos, lângă podea, și lovim mingea pe jos. Nu ridicăm crosa peste talie.', s: { obiecte: cu(LOVIRE, 'l2', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să mă joc cu racheta în clasă, în pauză?' },
  { c: 'B', poza: 'arata', t: 'Nu. Rachetele și crosele le folosim pe teren, cu loc liber în jur, și lovim doar după semnalul profesorului. Când cineva lovește, ceilalți stau la distanță.' },
  { c: 'B', q: { text: 'Cum ții racheta?', var: ['ca la o strângere de mână', 'cu pumnul încleștat', 'de capătul cu sita'], corect: 'ca la o strângere de mână', bine: 'Corect! Ferm, dar fără să strângi tare.', rau: 'Mânerul îl ținem ca la o strângere de mână, ferm, dar relaxat.' }, s: { obiecte: LOVIRE } },
  { c: 'B', q: { text: 'Unde rămâne crosa când lovești mingea?', var: ['jos, lângă podea', 'sus, deasupra capului', 'pe umăr'], corect: 'jos, lângă podea', bine: 'Bravo! Crosa jos nu lovește pe nimeni.', rau: 'Crosa rămâne jos, sub talie. Ridicată, poate lovi un coleg.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum trimitem, primim și lovim obiectele.', s: { obiecte: [], card: { titlu: '⭐ Aruncăm, prindem, lovim', randuri: ['Țintă fixă: privesc ținta. Țintă mobilă: arunc în fața ei.', 'Pasa: întâi colegul mă vede; la ricoșare, podeaua aproape de el.', 'Prind cu două mâini sau cu o mână; brațele cedează.', 'Transportăm în grup: genunchii îndoiți, ridicăm la comandă.', 'Racheta, paleta: ca o strângere de mână. Crosa: jos.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La ținta mobilă aruncăm în fața ei. La ricoșare, mingea atinge podeaua aproape de coleg. Prindem cu degetele ca o cupă și brațele cedează. Racheta o ținem ca la o strângere de mână, crosa rămâne jos.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Prinderea mingii este o mișcare de...', null, 'absorbție', ['propulsie', 'echilibru'], 'Când primim obiectul, facem absorbție.'),
    e('Colegul aleargă. Unde îi trimiți pasa?', null, 'puțin în fața lui', ['în spatele lui', 'la picioarele tale'], 'Trimitem mingea acolo unde va ajunge colegul.'),
    e('Paleta se folosește la...', null, 'tenisul de masă', ['hochei', 'fotbal'], 'Paleta e la tenisul de masă, crosa la hochei, racheta la badminton și tenis.'),
    e('O saltea grea o transportăm...', null, 'patru copii, deodată', ['unul singur, târând-o', 'aruncând-o'], 'Salteaua o duc mai mulți copii, ridicând-o la comandă.'),
    e('🏑 Crosa se ține...', 'Crosa se ține...', 'cu ambele mâini, jos', ['cu o mână, sus', 'pe umăr'], 'O mână sus pe mâner, cealaltă mai jos, iar crosa rămâne lângă podea.'),
    e('Mingea aruncată atinge întâi podeaua, apoi ajunge la coleg. E o aruncare cu...', null, 'ricoșare', ['rostogolire', 'boltă înaltă'], 'Când mingea sare din podea sau din perete, spunem că ricoșează.'),
    e('Colegul nu se uită spre tine. Ce faci înainte de pasă?', null, 'îl strig pe nume', ['arunc tare', 'arunc oricum'], 'Pasăm doar când colegul ne vede.'),
  ];
}
