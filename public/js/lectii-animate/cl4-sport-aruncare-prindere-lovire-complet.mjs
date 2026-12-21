// Educație fizică, clasa a IV-a (varianta Aprofundată): deprinderile de manipulare la clasa a IV-a. Ce știm (propulsie
// și absorbție, cele trei aruncări); aruncarea azvârlită la distanță și la țintă (fixă și mobilă, în siguranță);
// pasa la partener, pe loc și în mișcare; aruncarea cu ricoșare din podea și din perete; lovirea cu mâna și cu
// piciorul; prinderea cu două mâini și cu o mână, cu ambele mâini pe rând; transportul în perechi și în grup (mingea
// medicinală, salteaua, banca); lovirea cu racheta, paleta și crosa (priza, lovitura în fața corpului, însoțirea,
// crosa jos); exersăm cu corecturi; capcanele; aplicăm: parcursul cu stații și exersarea sigură acasă. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-aruncare-prindere-lovire-complet', baza: 'cl4-sport-aruncare-prindere-lovire', titlu: 'Aruncări la țintă și la partener, prinderea și lovirea cu racheta, paleta sau crosa', icon: '🎯', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-aruncare-prindere-lovire'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const DOUA = [
  et('p', 'PROPULSIE: trimit obiectul', 312, 60, '#fde68a', 22),
  ...coloanaCuv([['a1', 'azvârlită: pe deasupra umărului'], ['a2', 'lansată: de jos, prin balansare'], ['a3', 'prin împingere: de la piept']], 130, { m: 20, bg: '#fef9c3' }, 50),
  et('ab', 'ABSORBȚIE: primesc obiectul', 312, 300, '#bbf7d0', 22),
];
const AZV = coloanaCuv([['z1', 'corpul ușor întors lateral'], ['z2', 'piciorul opus mâinii, în față'], ['z3', 'brațul îndoit trece pe deasupra umărului'], ['z4', 'la distanță: tot corpul, înainte și în sus'], ['z5', 'la țintă: privesc ținta, mai puțină forță']], 60, { m: 20, bg: '#fde68a' }, 64);
const TINTE = [
  { k: 't1', e: '🎯', l: 'țintă fixă', m: 80, x: 160, y: 110 },
  { k: 't2', e: '🏃', l: 'țintă mobilă', m: 80, x: 464, y: 110 },
  et('t3', 'cerc pe perete, coș, popice', 160, 240, '#fef9c3', 18),
  et('t4', 'arunc în fața ei, unde va ajunge', 464, 240, '#fef9c3', 18),
  et('t5', 'minge moale, doar sub talie, niciodată la cap', 312, 320, '#fecdd3', 19),
];
const PASA = [
  { k: 'q1', e: '🧍', l: 'pe loc: spre piept', m: 80, x: 160, y: 130 },
  { k: 'q2', e: '🏃', l: 'în mișcare: în fața lui', m: 80, x: 464, y: 130 },
  et('q3', '1. îl strig  2. mă vede  3. pasez', 312, 290, '#bbf7d0', 21),
];
const RICOS = [
  { k: 'r1', e: '🧍', m: 80, x: 110, y: 130 },
  { k: 'r2', e: '🏀', m: 44, x: 380, y: 230 },
  { k: 'r3', e: '🧍', m: 80, x: 514, y: 130 },
  et('r4', 'din podea: atinge mai aproape de coleg', 312, 290, '#bfdbfe', 19),
  et('r5', 'din perete: prind mingea la întoarcere', 312, 340, '#bfdbfe', 19),
];
const LOV = [
  { k: 'mana', e: '✋', m: 80, x: 160, y: 110 },
  et('lm', 'palma fermă, ochii pe minge', 160, 220, '#e0f2fe', 18),
  { k: 'picior', e: '🦶', m: 80, x: 464, y: 110 },
  et('lp1', 'interiorul: pasă precisă', 464, 210, '#bbf7d0', 18),
  et('lp2', 'șiretul: lovitură puternică', 464, 270, '#fde68a', 18),
  et('lp3', 'piciorul de sprijin lângă minge', 312, 330, '#fef9c3', 19),
];
const PRINDERE = coloanaCuv([['p1', 'mingea sus: degetele mari aproape'], ['p2', 'mingea jos: degetele mici aproape'], ['p3', 'degetele răsfirate, ca o cupă'], ['p4', 'brațele cedează spre piept'], ['p5', 'cu o mână: merg spre minge și mă retrag']], 60, { m: 20, bg: '#bbf7d0' }, 64);
const TRANSPORT = coloanaCuv([['c1', '⚪ minge medicinală ușoară: în perechi'], ['c2', '🟦 saltea: patru copii, de mânere'], ['c3', '🪵 banca: doi sau patru, de capete'], ['c4', 'genunchii îndoiți, spatele drept'], ['c5', 'ridicăm și lăsăm jos la comandă']], 60, { m: 20, bg: '#fef9c3' }, 64);
const OBIECTE = rand([['o1', '🏸', 'racheta'], ['o2', '🏓', 'paleta'], ['o3', '🏑', 'crosa']], 90, { m: 80 });
const RACHETA = [
  ...OBIECTE,
  ...coloanaCuv([['k1', 'priza: ca o strângere de mână'], ['k2', 'lovesc în fața corpului'], ['k3', 'brațul continuă mișcarea']], 200, { m: 20, bg: '#bbf7d0' }, 56),
];
const CROSA = [
  { k: 'cr', e: '🏑', m: 110, x: 160, y: 160 },
  et('cr1', 'cu ambele mâini', 440, 80, '#e0f2fe', 21),
  et('cr2', 'o mână sus, alta mai jos', 440, 150, '#e0f2fe', 21),
  et('cr3', 'crosa jos, lângă podea', 440, 220, '#e0f2fe', 21),
  et('cr4', 'nu o ridic peste talie', 440, 290, '#fecdd3', 21),
];
const CAPC = coloanaCuv([['g1', '✖ arunc fără să mă vadă colegul'], ['g2', '✖ țintesc capul colegului'], ['g3', '✖ ricoșez mingea lângă mine'], ['g4', '✖ întind degetele drept spre minge'], ['g5', '✖ ridic crosa sus, la lovitură'], ['g6', '✖ ridic salteaua cu spatele îndoit']], 45, { m: 20, bg: '#fecdd3' }, 56);
const PARCURS = coloanaCuv([['s1', '1. mingea medicinală, în perechi'], ['s2', '2. aruncare la țintă: cercul de pe perete'], ['s3', '3. pasă cu ricoșare la coleg'], ['s4', '4. paleta: săltăm mingea pe paletă'], ['s5', '5. crosa: mingea pe jos, în poarta mică']], 60, { m: 20, bg: '#e0f2fe' }, 64);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm pe larg cum trimitem, primim și lovim obiectele: la ținte fixe și mobile, la partener, cu ricoșare, și cu racheta, paleta și crosa.', s: { obiecte: [{ k: 'd', e: '🎯', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Ce știm deja? Mișcările prin care trimitem un obiect se numesc de propulsie, iar cele prin care îl primim, de absorbție. Aruncarea poate fi azvârlită, lansată sau prin împingere.', s: { obiecte: DOUA } },
  { c: 'C', poza: 'gandeste', t: 'Atunci ce mai e nou?' },
  { c: 'B', poza: 'arata', t: 'Ținta care se mișcă, pasa cu ricoșare, prinderea cu o mână, transportul în grup și loviturile cu obiecte. Dar întâi ne încălzim încheieturile, degetele și umerii, iar mingile sunt moi, potrivite pentru noi.' },
  { c: 'B', q: { text: 'Pasa de la piept este o aruncare...', var: ['prin împingere', 'azvârlită', 'lansată'], corect: 'prin împingere', bine: 'Corect! Brațele împing mingea de la piept înainte.', rau: 'La pasa de la piept brațele împing mingea înainte, deci e o aruncare prin împingere.' }, s: { obiecte: lum(DOUA, 'a3') } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Aruncarea azvârlită: corpul e ușor întors lateral, piciorul opus mâinii care aruncă stă în față, iar brațul îndoit trece pe deasupra umărului. La distanță folosim tot corpul și trimitem mingea înainte și în sus. La țintă privim ținta și punem mai puțină forță.', s: { obiecte: AZV } },
  { c: 'B', poza: 'arata', t: 'Ținta fixă stă pe loc: un cerc pe perete, un coș, niște popice. Ochii rămân pe țintă până pleacă mingea. Ținta mobilă se mișcă: un cerc rostogolit sau un coleg care fuge. Atunci arunci puțin în fața ei, acolo unde va ajunge.', s: { obiecte: lum(TINTE, ['t1', 't2', 't3', 't4']) } },
  { c: 'B', poza: 'arata', t: 'Când ținta e un coleg, ca la Ratele și vânătorii, aruncăm doar o minge moale, sub talie, spre picioare. Niciodată spre cap.', s: { obiecte: lum(TINTE, 't5') } },
  { c: 'B', q: { text: 'Un cerc se rostogolește prin fața ta. Unde arunci mingea?', var: ['puțin în fața cercului', 'în spatele cercului', 'unde e acum cercul'], corect: 'puțin în fața cercului', bine: 'Bravo! Până ajunge mingea, cercul înaintează.', rau: 'Cercul se mișcă. Aruncăm acolo unde va ajunge, adică puțin în fața lui.' }, s: { obiecte: TINTE } },
  { c: 'B', poza: 'arata', t: 'Pasa la partener: îl strigi pe nume, aștepți să te vadă, apoi pasezi. Pe loc, trimiți mingea spre pieptul lui. Dacă aleargă, o trimiți puțin în fața lui, ca s-o prindă din mers.', s: { obiecte: PASA } },
  { c: 'B', poza: 'arata', t: 'Aruncarea cu ricoșare: mingea atinge o dată podeaua și sare spre coleg. Locul unde atinge podeaua e mai aproape de coleg decât de tine, ca mingea să sară în mâinile lui. Putem ricoșa mingea și din perete, apoi o prindem la întoarcere.', s: { obiecte: RICOS } },
  { c: 'B', q: { text: 'La pasa cu ricoșare, unde atinge mingea podeaua?', var: ['mai aproape de coleg', 'chiar lângă mine', 'exact la mijloc, mereu'], corect: 'mai aproape de coleg', bine: 'Corect! Așa sare drept în mâinile lui.', rau: 'Dacă mingea atinge podeaua lângă tine, sare pe lângă coleg. Ea trebuie să atingă podeaua mai aproape de el.' }, s: { obiecte: lum(RICOS, 'r4') } },
  { c: 'B', poza: 'arata', t: 'Și lovim mingea. Cu mâna, cu palma fermă, privind mingea. Cu piciorul, cu interiorul labei pentru o pasă precisă și cu șiretul pentru o lovitură puternică. Piciorul de sprijin stă lângă minge.', s: { obiecte: LOV } },
  { c: 'B', poza: 'arata', t: 'Prinderea cu două mâini: dacă mingea vine sus, degetele mari se apropie; dacă vine jos, degetele mici. Degetele sunt răsfirate, ca o cupă, iar brațele cedează spre piept.', s: { obiecte: lum(PRINDERE, ['p1', 'p2', 'p3', 'p4']) } },
  { c: 'B', poza: 'arata', t: 'Prinderea cu o mână e pentru mingi mici: mâna merge spre minge, o cuprinde și se retrage odată cu ea. Exersăm cu fiecare mână, pe rând, ca amândouă să devină îndemânatice.', s: { obiecte: lum(PRINDERE, 'p5') } },
  { c: 'B', q: { text: 'Mingea vine spre tine, sub talie. Ce degete se apropie?', var: ['degetele mici', 'degetele mari', 'arătătoarele'], corect: 'degetele mici', bine: 'Bravo! Jos se apropie degetele mici, sus degetele mari.', rau: 'Când mingea vine jos, se apropie degetele mici. Degetele mari se apropie când mingea vine sus.' }, s: { obiecte: lum(PRINDERE, 'p2') } },
  { c: 'B', poza: 'arata', t: 'Transportul în perechi și în grup: mingea medicinală ușoară o duc doi copii, salteaua patru, de mânere, iar banca de gimnastică doi sau patru, de capete. Ne ghemuim cu genunchii îndoiți și spatele drept. Ridicăm și lăsăm jos toți deodată, la comanda unuia dintre noi.', s: { obiecte: TRANSPORT } },
  { c: 'B', poza: 'arata', t: 'Lovirea cu obiecte: racheta, la badminton și tenis, paleta, la tenisul de masă, crosa, la hochei. Racheta și paleta le ținem ca la o strângere de mână. Lovim mingea în fața corpului, iar brațul își continuă mișcarea după lovitură.', s: { obiecte: RACHETA } },
  { c: 'B', poza: 'arata', t: 'Crosa o ținem cu ambele mâini: una sus, la capătul mânerului, cealaltă mai jos. Crosa rămâne jos, lângă podea, și conducem sau lovim mingea pe jos. Nu o ridicăm peste talie.', s: { obiecte: CROSA } },
  { c: 'B', q: { text: 'Lovești cu paleta. Unde întâlnește paleta mingea?', var: ['în fața corpului', 'în spatele meu', 'deasupra capului, mereu'], corect: 'în fața corpului', bine: 'Corect! În fața corpului vezi mingea și o controlezi.', rau: 'Lovim mingea în fața corpului, unde o vedem bine.' }, s: { obiecte: lum(RACHETA, 'k2') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu. Colegul stă la câțiva pași și vrei să-i dai o pasă cu ricoșare. Spune-mi cum faci.', s: { obiecte: RICOS } },
  { c: 'C', poza: 'gandeste', t: 'Arunc tare mingea în podea, chiar în fața mea, și ea sare la el.' },
  { c: 'B', poza: 'arata', t: 'Lângă tine, mingea sare prea sus sau pe lângă el. Trimite-o să atingă podeaua mai aproape de coleg, cam la două treimi din drum, și nu prea tare. Și strigă-l întâi pe nume.', s: { obiecte: lum(RICOS, 'r4') } },
  { c: 'C', poza: 'gandeste', t: 'Iar la Ratele și vânătorii arunc cât pot de tare, spre umeri.' },
  { c: 'B', poza: 'arata', t: 'Nu spre umeri: mingea poate sări la cap. Ținta e sub talie, iar forța e potrivită, nu maximă. Jocul e despre precizie.', s: { obiecte: lum(TINTE, 't5') } },
  { c: 'B', q: { text: 'Colegul aleargă spre poartă. Unde îi trimiți pasa?', var: ['puțin în fața lui', 'în spatele lui', 'drept în sus'], corect: 'puțin în fața lui', bine: 'Bravo! Așa o prinde din mers, fără să se oprească.', rau: 'Când colegul aleargă, pasăm acolo unde va ajunge, adică puțin în fața lui.' }, s: { obiecte: lum(PASA, 'q2') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Capcanele aruncării: aruncăm fără să ne vadă colegul, țintim capul colegului la jocurile cu mingea sau ricoșăm mingea chiar lângă noi.', s: { obiecte: lum(CAPC, ['g1', 'g2', 'g3']) } },
  { c: 'B', q: { text: 'Vrei să pasezi, dar colegul se uită în altă parte. Ce faci?', var: ['îl strig pe nume', 'arunc tare', 'arunc oricum'], corect: 'îl strig pe nume', bine: 'Corect! Pasăm doar când colegul ne vede și are mâinile pregătite.', rau: 'O minge neașteptată îl poate lovi. Îl strigăm întâi și așteptăm să se uite.' } },
  { c: 'B', poza: 'arata', t: 'Capcanele prinderii, lovirii și transportului: întindem degetele drept spre minge, iar mingea ne lovește vârfurile degetelor, ridicăm crosa sus la lovitură sau ridicăm salteaua cu spatele îndoit.', s: { obiecte: lum(CAPC, ['g4', 'g5', 'g6']) } },
  { c: 'B', q: { text: 'Colegul ridică salteaua cu spatele aplecat și picioarele întinse. Ce îi spui?', var: ['să îndoaie genunchii', 's-o ridice mai repede', 's-o târască'], corect: 'să îndoaie genunchii', bine: 'Bravo! Genunchii îndoiți și spatele drept apără spatele.', rau: 'Obiectele grele le ridicăm cu genunchii îndoiți și spatele drept, toți deodată.' }, s: { obiecte: lum(CAPC, 'g6') } },
  { c: 'B', poza: 'arata', t: 'Dacă mingea te lovește la un deget și te doare, te oprești și îi spui profesorului. Nu continuăm cu durere.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La ora de sport facem un parcurs cu cinci stații, câte una pentru fiecare lucru învățat azi.', s: { obiecte: PARCURS } },
  { c: 'B', q: { text: 'La stația a doua arunci la cercul de pe perete. Ce fel de țintă e?', var: ['fixă', 'mobilă'], corect: 'fixă', bine: 'Corect! Cercul stă pe loc, deci privești ținta până pleacă mingea.', rau: 'Cercul de pe perete nu se mișcă, deci e o țintă fixă.' }, s: { obiecte: lum(PARCURS, 's2') } },
  { c: 'B', q: { text: 'La ultima stație lovești mingea cu crosa. Cum ții crosa?', var: ['jos, cu ambele mâini', 'sus, cu o mână', 'pe umăr'], corect: 'jos, cu ambele mâini', bine: 'Bravo! Crosa jos, mingea pe jos, colegii în siguranță.', rau: 'Crosa o ținem cu ambele mâini și rămâne jos, lângă podea.' }, s: { obiecte: lum(PARCURS, 's5') } },
  { c: 'B', poza: 'arata', t: 'Acasă exersezi cu o minge moale sau cu un ghem de șosete, departe de geamuri și lămpi: autoaruncări și prinderi cu două mâini, apoi cu fiecare mână. Ricoșarea din perete și loviturile cu racheta le faci afară, cu un adult.', s: { obiecte: [{ k: 'g', e: '🧦', m: 90, l: 'ghem de șosete', x: 200, y: 160 }, { k: 'af', e: '🏞️', m: 90, l: 'racheta doar afară', x: 430, y: 160 }] } },
  { c: 'C', poza: 'bucuros', t: 'Număr câte prinderi fac la rând cu mâna stângă și încerc să-mi bat recordul!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum trimitem, primim, transportăm și lovim.', s: { obiecte: [], card: { titlu: '⭐ Aruncăm, prindem, lovim', randuri: ['Țintă fixă: privesc ținta. Țintă mobilă: arunc în fața ei.', 'Ținta e un coleg: minge moale, sub talie, nu la cap.', 'Pasa: întâi mă vede; la ricoșare, podeaua aproape de coleg.', 'Prind cu două mâini sau cu o mână; brațele cedează.', 'Transport în grup: genunchii îndoiți, ridicăm la comandă.', 'Racheta, paleta: ca o strângere de mână. Crosa: jos.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La ținta mobilă aruncăm în fața ei. La ricoșare, mingea atinge podeaua aproape de coleg. Prindem cu degetele ca o cupă și brațele cedează. Racheta o ținem ca la o strângere de mână, crosa rămâne jos.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Aruncarea și lovirea mingii sunt mișcări de...', null, 'propulsie', ['absorbție', 'echilibru'], 'Când trimitem obiectul, facem propulsie.'),
    b('Paleta se folosește la...', null, 'tenisul de masă', ['hochei', 'fotbal'], 'Paleta e la tenisul de masă, crosa la hochei.'),
    b('Mingea ajunge în palme. Brațele...', null, 'cedează spre piept', ['împing înainte', 'stau țepene'], 'Brațele cedează și amortizează mingea.'),
    // mediu
    e('Cu ce parte a piciorului dai o pasă precisă?', null, 'cu interiorul labei', ['cu vârful', 'cu călcâiul'], 'Interiorul labei are o suprafață mare și dreaptă.'),
    e('O bancă de gimnastică o transportăm...', null, 'de capete, doi sau patru copii', ['târâtă de unul', 'ridicată de mijloc de unul'], 'Banca o duc mai mulți copii, de capete, ridicând-o la comandă.'),
    e('Mingea se întoarce din perete și o prinzi. Ce ai exersat?', null, 'ricoșarea și prinderea', ['târârea', 'cățărarea'], 'Mingea care sare din perete sau din podea ricoșează.'),
    e('Prinderea cu o mână e potrivită pentru...', null, 'mingi mici', ['mingea medicinală', 'saltea'], 'Mingile mici le putem cuprinde cu o mână.'),
    // de gândire
    e('Elena aruncă la ținta mobilă exact unde o vede. Ratează. De ce?', null, 'ținta a înaintat', ['mingea e prea moale', 'a aruncat cu stânga'], 'Până ajunge mingea, ținta se mută. Aruncăm în fața ei.'),
    e('Mihai ridică crosa peste umăr ca să lovească tare. Ce îi spui?', null, 'crosa rămâne jos', ['să lovească și mai tare', 'să o țină cu o mână'], 'Crosa ridicată poate lovi un coleg. Ea rămâne jos, sub talie.'),
  ];
}
