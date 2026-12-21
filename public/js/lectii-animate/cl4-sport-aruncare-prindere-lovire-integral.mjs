// Educație fizică, clasa a IV-a (varianta Completă / integrală): toată lecția despre deprinderile de manipulare. Ce
// știm deja (propulsie și absorbție, cele trei aruncări, prinderea cu degetele ca o cupă). Aruncarea azvârlită la
// distanță și la țintă fixă și mobilă (în siguranță, când ținta e un coleg); pasa la partener, pe loc și în mișcare; aruncarea cu
// ricoșare din podea și din perete; prinderea cu două mâini și cu o mână, din deplasare, cu ambele mâini pe rând;
// transportul obiectelor în perechi și în grup; lovirea cu mâna și cu piciorul; lovirea cu racheta, paleta și crosa.
// Capcane; aplicăm (parcursul cu stații, acasă în siguranță); fișa. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-aruncare-prindere-lovire-integral', baza: 'cl4-sport-aruncare-prindere-lovire', titlu: 'Aruncări la țintă și la partener, prinderea și lovirea cu racheta, paleta sau crosa', icon: '🎯', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-aruncare-prindere-lovire'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Aruncări la țintă și la distanță', 'Pasa și ricoșarea', 'Prinderea', 'Transportul în grup', 'Lovirea mingii', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const START = rand([['s1', '🎯', 'arunc'], ['s2', '🤲', 'prind'], ['s3', '🏸', 'lovesc']], 140, { m: 90 });
const SPORTURI = rand([['j1', '🏀', 'baschet'], ['j2', '🤾', 'handbal'], ['j3', '⚽', 'fotbal'], ['j4', '🏸', 'badminton']], 150, { m: 76 });
const DOUA = [
  et('p', 'PROPULSIE: trimit obiectul', 312, 60, '#fde68a', 22),
  ...coloanaCuv([['a1', 'azvârlită: pe deasupra umărului'], ['a2', 'lansată: de jos, prin balansare'], ['a3', 'prin împingere: de la piept']], 130, { m: 20, bg: '#fef9c3' }, 50),
  et('ab', 'ABSORBȚIE: primesc obiectul', 312, 300, '#bbf7d0', 22),
];
const INCALZ = coloanaCuv([['i1', 'rotiri de încheieturi și degete'], ['i2', 'rotiri de umeri și brațe'], ['i3', 'rotiri de glezne'], ['i4', 'pase ușoare, de aproape'], ['i5', 'mingi moi, potrivite clasei']], 60, { m: 21, bg: '#fef9c3' }, 64);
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
const PRINDERE = coloanaCuv([['p1', 'mingea sus: degetele mari aproape'], ['p2', 'mingea jos: degetele mici aproape'], ['p3', 'degetele răsfirate, ca o cupă'], ['p4', 'brațele cedează spre piept'], ['p5', 'cu o mână: merg spre minge și mă retrag']], 60, { m: 20, bg: '#bbf7d0' }, 64);
const FELURI = rand([['f1', '🙆', 'din autoaruncări'], ['f2', '🤾', 'de la partener'], ['f3', '🏃', 'din deplasare']], 150, { m: 80, cls: 'ingust' });
const TRANSPORT = coloanaCuv([['c1', '⚪ minge medicinală ușoară: în perechi'], ['c2', '🟦 saltea: patru copii, de mânere'], ['c3', '🪵 banca: doi sau patru, de capete'], ['c4', 'genunchii îndoiți, spatele drept'], ['c5', 'ridicăm și lăsăm jos la comandă']], 60, { m: 20, bg: '#fef9c3' }, 64);
const LOV = [
  { k: 'mana', e: '✋', m: 80, x: 160, y: 110 },
  et('lm', 'palma fermă, ochii pe minge', 160, 220, '#e0f2fe', 18),
  { k: 'picior', e: '🦶', m: 80, x: 464, y: 110 },
  et('lp1', 'interiorul: pasă precisă', 464, 210, '#bbf7d0', 18),
  et('lp2', 'șiretul: lovitură puternică', 464, 270, '#fde68a', 18),
  et('lp3', 'piciorul de sprijin lângă minge', 312, 330, '#fef9c3', 19),
];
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
const PARCURS = coloanaCuv([['s1', '1. mingea medicinală, în perechi'], ['s2', '2. aruncare la cercul rostogolit'], ['s3', '3. pasă cu ricoșare la coleg'], ['s4', '4. paleta: săltăm mingea pe paletă'], ['s5', '5. crosa: mingea pe jos, în poarta mică']], 60, { m: 20, bg: '#e0f2fe' }, 64);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi facem toată lecția despre cum trimitem, primim și lovim obiectele: aruncări la ținte fixe și mobile, pase la partener, ricoșări, prinderi, transport în grup și lovituri cu racheta, paleta și crosa.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Unde folosim toate astea?' },
  { c: 'B', poza: 'arata', t: 'În aproape toate jocurile sportive: la baschet, handbal, fotbal, oină, badminton. Și acasă: prinzi cheile aruncate de cineva din familie sau duci o masă împreună cu un adult.', s: { obiecte: SPORTURI } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce știm deja? Aruncarea, lovirea și prinderea sunt deprinderi de manipulare. Mișcările prin care trimitem un obiect sunt de propulsie, iar cele prin care îl primim sunt de absorbție. Aruncarea poate fi azvârlită, lansată sau prin împingere.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Mai știm să prindem: degetele răsfirate, ca o cupă, iar brațele cedează spre piept. Și să lovim cu piciorul: cu interiorul labei pentru precizie, cu șiretul pentru putere.' },
  { c: 'B', q: { text: 'Mingea pleacă de jos, prin balansarea brațului, ca la popice. Ce aruncare este?', var: ['lansată', 'azvârlită', 'prin împingere'], corect: 'lansată', bine: 'Corect! La aruncarea lansată brațul vine de jos înainte.', rau: 'Când brațul se balansează de jos înainte, aruncarea e lansată. Azvârlită e pe deasupra umărului.' }, s: { obiecte: lum(DOUA, 'a2') } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra mergem mai departe: ținte care se mișcă, pase la colegi în mișcare, ricoșări, prinderi cu o mână, transport în grup și lovituri cu obiecte.' },

  // Aruncări la țintă și la distanță
  { cap: 2, c: 'B', poza: 'arata', t: 'Înainte de aruncări ne încălzim: rotim încheieturile, degetele, umerii și gleznele, apoi facem pase ușoare, de aproape. Folosim mingi moi, potrivite clasei noastre.', s: { obiecte: INCALZ } },
  { c: 'B', poza: 'arata', t: 'Aruncarea azvârlită: corpul e ușor întors lateral, piciorul opus mâinii care aruncă stă în față, iar brațul îndoit trece pe deasupra umărului și se întinde ca un bici.', s: { obiecte: lum(AZV, ['z1', 'z2', 'z3']) } },
  { c: 'B', poza: 'arata', t: 'La distanță folosim tot corpul: picioarele împing, trunchiul se răsucește, iar mingea pleacă înainte și în sus. La țintă contează precizia: privim ținta și punem mai puțină forță.', s: { obiecte: lum(AZV, ['z4', 'z5']) } },
  { c: 'B', q: { text: 'Arunci cu mâna dreaptă. Ce picior pui în față?', var: ['piciorul stâng', 'piciorul drept', 'ambele, unul lângă altul'], corect: 'piciorul stâng', bine: 'Bravo! Piciorul opus mâinii care aruncă stă în față.', rau: 'Piciorul din față e opus mâinii care aruncă. Cu dreapta, piciorul stâng e în față.' }, s: { obiecte: lum(AZV, 'z2') } },
  { c: 'B', poza: 'arata', t: 'Ținta fixă stă pe loc: un cerc pe perete, un coș, niște popice. Ochii rămân pe țintă până pleacă mingea. Ținta mobilă se mișcă: un cerc rostogolit sau un coleg care fuge. Atunci arunci puțin în fața ei, acolo unde va ajunge.', s: { obiecte: lum(TINTE, ['t1', 't2', 't3', 't4']) } },
  { c: 'B', poza: 'arata', t: 'Când ținta e un coleg, ca la Ratele și vânătorii, aruncăm doar o minge moale, sub talie, spre picioare. Niciodată spre cap.', s: { obiecte: lum(TINTE, 't5') } },
  { c: 'B', q: { text: 'Un cerc se rostogolește prin fața ta. Unde arunci mingea?', var: ['puțin în fața cercului', 'în spatele cercului', 'unde e acum cercul'], corect: 'puțin în fața cercului', bine: 'Corect! Până ajunge mingea, cercul înaintează.', rau: 'Cercul se mișcă. Aruncăm acolo unde va ajunge, adică puțin în fața lui.' }, s: { obiecte: TINTE } },
  { c: 'B', q: { text: 'Vrei să arunci mingea de oină cât mai departe. Ce faci?', var: ['folosesc tot corpul, înainte și în sus', 'arunc doar din încheietură', 'arunc drept în jos'], corect: 'folosesc tot corpul, înainte și în sus', bine: 'Bravo! Picioarele, trunchiul și brațul lucrează împreună.', rau: 'La distanță lucrează tot corpul, iar mingea pleacă înainte și în sus.' }, s: { obiecte: lum(AZV, 'z4') } },

  // Pasa și ricoșarea
  { cap: 3, c: 'B', poza: 'arata', t: 'Pasa la partener are trei pași: îl strigi pe nume, aștepți să te vadă, apoi pasezi. Pe loc, trimiți mingea spre pieptul lui, unde o prinde cel mai ușor.', s: { obiecte: lum(PASA, ['q1', 'q3']) } },
  { c: 'B', poza: 'arata', t: 'Dacă partenerul aleargă, trimiți mingea puțin în fața lui, acolo unde va ajunge. Așa o prinde din mers, fără să se oprească.', s: { obiecte: lum(PASA, 'q2') } },
  { c: 'B', q: { text: 'Colegul aleargă spre poartă. Unde îi trimiți pasa?', var: ['puțin în fața lui', 'în spatele lui', 'drept în sus'], corect: 'puțin în fața lui', bine: 'Corect! Mingea și colegul se întâlnesc din mers.', rau: 'Când colegul aleargă, pasăm acolo unde va ajunge, adică puțin în fața lui.' }, s: { obiecte: PASA } },
  { c: 'B', poza: 'arata', t: 'Aruncarea cu ricoșare: mingea atinge o dată podeaua și sare spre coleg. Locul unde atinge podeaua e mai aproape de coleg decât de tine, ca mingea să sară în mâinile lui.', s: { obiecte: lum(RICOS, 'r4') } },
  { c: 'B', poza: 'arata', t: 'Mingea poate ricoșa și din perete. O aruncăm spre perete și o prindem când se întoarce. Așa poți exersa și singur aruncarea și prinderea.', s: { obiecte: lum(RICOS, 'r5') } },
  { c: 'C', poza: 'gandeste', t: 'De ce să pasez cu ricoșare, dacă pot arunca direct?' },
  { c: 'B', poza: 'arata', t: 'Când un adversar ține brațele sus, mingea ricoșată trece pe jos, pe lângă el. La baschet și handbal e o pasă des folosită.' },
  { c: 'B', q: { text: 'La pasa cu ricoșare, unde atinge mingea podeaua?', var: ['mai aproape de coleg', 'chiar lângă mine', 'nu atinge podeaua'], corect: 'mai aproape de coleg', bine: 'Bravo! Așa sare drept în mâinile lui.', rau: 'Dacă mingea atinge podeaua lângă tine, sare pe lângă coleg. Ea atinge podeaua mai aproape de el.' }, s: { obiecte: RICOS } },

  // Prinderea
  { cap: 4, c: 'B', poza: 'arata', t: 'Prinderea cu două mâini: dacă mingea vine sus, degetele mari se apropie; dacă vine jos, sub talie, se apropie degetele mici. Degetele sunt răsfirate, ca o cupă, iar brațele cedează spre piept și amortizează mingea.', s: { obiecte: lum(PRINDERE, ['p1', 'p2', 'p3', 'p4']) } },
  { c: 'B', poza: 'arata', t: 'Prinderea cu o mână e pentru mingi mici, ca mingea de oină sau de tenis. Mâna merge spre minge, o cuprinde și se retrage odată cu ea.', s: { obiecte: lum(PRINDERE, 'p5') } },
  { c: 'C', poza: 'gandeste', t: 'Eu scriu cu dreapta. De ce să exersez și cu stânga?' },
  { c: 'B', poza: 'arata', t: 'În joc, mingea vine din toate părțile. Dacă ambele mâini sunt îndemânatice, o prinzi oricum ar veni. De aceea exersăm cu fiecare mână, pe rând. Prindem din autoaruncări, de la partener și din deplasare.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Mingea vine spre tine, sus, la nivelul feței. Ce degete se apropie?', var: ['degetele mari', 'degetele mici', 'arătătoarele'], corect: 'degetele mari', bine: 'Corect! Sus se apropie degetele mari, jos degetele mici.', rau: 'Pentru mingea venită sus, se apropie degetele mari. Degetele mici se apropie când mingea vine jos.' }, s: { obiecte: lum(PRINDERE, 'p1') } },
  { c: 'B', q: { text: 'Ce minge prinzi mai ușor cu o singură mână?', var: ['mingea de tenis', 'mingea medicinală', 'mingea de baschet'], corect: 'mingea de tenis', bine: 'Bravo! Mingile mici încap în palmă.', rau: 'Cu o mână prindem mingi mici, ca mingea de tenis sau de oină. Cele mari și grele le prindem cu două mâini.' } },

  // Transportul în grup
  { cap: 5, c: 'B', poza: 'arata', t: 'Și transportul obiectelor face parte din manipulare. Obiectele mari sau grele le ducem în perechi sau în grup: mingea medicinală ușoară, doi copii; salteaua, patru, de mânere; banca de gimnastică, doi sau patru, de capete.', s: { obiecte: lum(TRANSPORT, ['c1', 'c2', 'c3']) } },
  { c: 'B', poza: 'arata', t: 'Ne ghemuim cu genunchii îndoiți și spatele drept, apucăm bine, apoi unul dintre noi dă comanda, de exemplu: Sus! Ridicăm toți deodată, mergem cu pași potriviți și lăsăm jos tot la comandă.', s: { obiecte: lum(TRANSPORT, ['c4', 'c5']) } },
  { c: 'B', q: { text: 'Cum ridicați banca de gimnastică?', var: ['de capete, toți deodată, la comandă', 'de mijloc, fiecare când vrea', 'o târâm pe podea'], corect: 'de capete, toți deodată, la comandă', bine: 'Corect! Banca stă dreaptă și nimeni nu duce tot greul.', rau: 'Banca o ridicăm de capete, toți deodată, la comandă, cu genunchii îndoiți.' }, s: { obiecte: TRANSPORT } },
  { c: 'B', q: { text: 'Cu ce parte a corpului ridicăm obiectul greu?', var: ['cu picioarele, spatele drept', 'cu spatele aplecat', 'doar cu brațele întinse'], corect: 'cu picioarele, spatele drept', bine: 'Bravo! Picioarele sunt puternice, iar spatele drept rămâne ferit.', rau: 'Ridicăm îndoind genunchii, cu spatele drept. Spatele aplecat se poate răni.' } },

  // Lovirea mingii
  { cap: 6, c: 'B', poza: 'arata', t: 'Lovirea mingii. Cu mâna, lovim cu palma fermă, privind mingea până o atingem. Când lovim cu piciorul, cel de sprijin stă lângă minge, iar privirea rămâne pe ea. Exersăm cu fiecare picior, pe rând.', s: { obiecte: LOV } },
  { c: 'B', poza: 'arata', t: 'Lovim și cu obiecte: cu racheta, la badminton și tenis, cu paleta, la tenisul de masă, cu crosa, la hochei.', s: { obiecte: OBIECTE } },
  { c: 'B', poza: 'arata', t: 'Racheta și paleta le ținem ca la o strângere de mână: ferm, dar fără să strângem tare. Privim mingea, o lovim în fața corpului, iar brațul își continuă mișcarea după lovitură.', s: { obiecte: RACHETA } },
  { c: 'B', poza: 'arata', t: 'Crosa o ținem cu ambele mâini: una sus, la capătul mânerului, cealaltă mai jos. Crosa rămâne jos, lângă podea, și conducem sau lovim mingea pe jos. Nu o ridicăm peste talie.', s: { obiecte: CROSA } },
  { c: 'C', poza: 'gandeste', t: 'Pot să lovesc cu racheta oriunde, dacă e o minge moale?' },
  { c: 'B', poza: 'arata', t: 'Doar pe teren, cu loc liber în jur și după semnalul profesorului. Întinde brațul cu racheta și rotește-te: dacă nu atingi pe nimeni, ai loc. Cei care așteaptă stau în spatele liniei.' },
  { c: 'B', q: { text: 'Lovești cu paleta. Unde întâlnește paleta mingea?', var: ['în fața corpului', 'în spatele meu', 'lângă picioare, mereu'], corect: 'în fața corpului', bine: 'Corect! În fața corpului vezi mingea și o controlezi.', rau: 'Lovim mingea în fața corpului, unde o vedem bine.' }, s: { obiecte: lum(RACHETA, 'k2') } },
  { c: 'B', q: { text: 'Unde rămâne crosa când lovești mingea?', var: ['jos, lângă podea', 'sus, deasupra capului', 'pe umăr'], corect: 'jos, lângă podea', bine: 'Bravo! Crosa jos nu lovește pe nimeni.', rau: 'Crosa rămâne jos, sub talie. Ridicată, poate lovi un coleg.' }, s: { obiecte: lum(CROSA, ['cr3', 'cr4']) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Capcanele aruncării: aruncăm fără să ne vadă colegul, țintim capul colegului la jocurile cu mingea sau ricoșăm mingea chiar lângă noi.', s: { obiecte: lum(CAPC, ['g1', 'g2', 'g3']) } },
  { c: 'B', q: { text: 'La Ratele și vânătorii, colegul aruncă spre umeri, cât poate de tare. Ce îi spui?', var: ['să țintească sub talie', 'să arunce și mai tare', 'e bine așa'], corect: 'să țintească sub talie', bine: 'Corect! Mingea spre umeri poate sări la cap.', rau: 'Când ținta e un coleg, aruncăm sub talie, cu forță potrivită. Spre umeri, mingea poate ajunge la cap.' }, s: { obiecte: lum(CAPC, 'g2') } },
  { c: 'B', poza: 'arata', t: 'Capcanele prinderii, lovirii și transportului: întindem degetele drept spre minge, iar mingea ne lovește vârfurile degetelor, ridicăm crosa sus la lovitură sau ridicăm salteaua cu spatele îndoit. Iar dacă ne doare un deget, ne oprim și spunem profesorului.', s: { obiecte: lum(CAPC, ['g4', 'g5', 'g6']) } },
  { c: 'B', q: { text: 'Mingea te lovește în vârful degetelor. Ce ai greșit, probabil?', var: ['am întins degetele drept spre minge', 'am făcut o cupă', 'am privit mingea'], corect: 'am întins degetele drept spre minge', bine: 'Bravo! Degetele răsfirate, ca o cupă, nu se lovesc.', rau: 'Când degetele sunt întinse spre minge, ea le lovește în vârf. Facem o cupă cu degetele răsfirate.' }, s: { obiecte: lum(CAPC, 'g4') } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Aplicăm! La ora de sport, profesorul a pregătit un parcurs cu cinci stații, câte una pentru fiecare parte a lecției.', s: { obiecte: PARCURS } },
  { c: 'B', q: { text: 'La stația a doua, profesorul rostogolește un cerc. Ce fel de țintă e?', var: ['mobilă', 'fixă'], corect: 'mobilă', bine: 'Corect! Cercul se mișcă, deci arunci puțin în fața lui.', rau: 'Cercul rostogolit se mișcă, deci e o țintă mobilă. Aruncăm în fața lui.' }, s: { obiecte: lum(PARCURS, 's2') } },
  { c: 'B', poza: 'arata', t: 'Acasă exersezi cu o minge moale sau cu un ghem de șosete, departe de geamuri și lămpi: autoaruncări și prinderi, cu două mâini, apoi cu fiecare mână. Ricoșarea din perete și loviturile cu racheta le faci afară, cu un adult.', s: { obiecte: [{ k: 'g', e: '🧦', m: 90, l: 'ghem de șosete', x: 200, y: 160 }, { k: 'af', e: '🏞️', m: 90, l: 'racheta doar afară', x: 430, y: 160 }] } },
  { c: 'C', poza: 'bucuros', t: 'Număr câte prinderi fac la rând cu mâna stângă și încerc să-mi bat recordul!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Propulsie: trimit obiectul. Absorbție: îl primesc.', 'Țintă fixă: privesc ținta. Țintă mobilă: arunc în fața ei.', 'Ținta e un coleg: minge moale, sub talie, nu la cap.', 'Pasa: întâi mă vede; la ricoșare, podeaua aproape de coleg.', 'Prind cu două mâini sau cu o mână; brațele cedează.', 'Transport în grup: genunchii îndoiți, ridicăm la comandă.', 'Racheta, paleta: ca o strângere de mână. Crosa: jos.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['propulsie: mișcarea prin care trimit un obiect', 'absorbție: mișcarea prin care primesc un obiect', 'țintă mobilă: o țintă care se mișcă', 'ricoșare: mingea sare din podea sau din perete', 'paleta: obiectul cu care lovim la tenisul de masă', 'crosa: bățul cu care lovim mingea la hochei'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Aruncarea, prinderea, lovirea și transportul obiectelor sunt deprinderi de manipulare.',
    'Propulsia: trimitem obiectul (aruncare, lovire). Absorbția: primim obiectul (prindere).',
    'La ținta fixă privim ținta până pleacă mingea; la ținta mobilă aruncăm puțin în fața ei.',
    'Pasa: îl strigăm pe coleg, așteptăm să ne vadă; dacă aleargă, pasăm în fața lui. La ricoșare, mingea atinge podeaua mai aproape de coleg.',
    'Prindem cu degetele ca o cupă, iar brațele cedează spre piept. Mingile mici le prindem și cu o mână. Exersăm cu ambele mâini.',
    'Obiectele grele le ducem în perechi sau în grup: genunchii îndoiți, spatele drept, ridicăm la comandă.',
    'Racheta și paleta se țin ca la o strângere de mână; lovim în fața corpului. Crosa se ține cu ambele mâini și rămâne jos.',
    'Când ținta e un coleg, aruncăm doar o minge moale, sub talie, niciodată la cap.',
  ],
  cuvinte: [
    { cuvant: 'propulsie', sens: 'mișcarea prin care trimitem un obiect' },
    { cuvant: 'absorbție', sens: 'mișcarea prin care primim un obiect' },
    { cuvant: 'țintă mobilă', sens: 'o țintă care se mișcă' },
    { cuvant: 'ricoșare', sens: 'mingea sare din podea sau din perete' },
    { cuvant: 'paletă', sens: 'obiectul cu care lovim mingea la tenisul de masă' },
    { cuvant: 'crosă', sens: 'bățul cu care lovim mingea la hochei' },
  ],
  intrebari: [
    { q: 'Unde arunci mingea când ținta se mișcă?', r: 'Puțin în fața ei, acolo unde va ajunge.' },
    { q: 'Unde atinge podeaua mingea la pasa cu ricoșare?', r: 'Mai aproape de coleg decât de mine.' },
    { q: 'Cum ții crosa?', r: 'Cu ambele mâini, o mână sus și una mai jos; crosa rămâne jos, sub talie.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La ținta mobilă aruncăm în fața ei. La ricoșare, mingea atinge podeaua aproape de coleg. Prindem cu degetele ca o cupă și brațele cedează. Racheta o ținem ca la o strângere de mână, crosa rămâne jos.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Prinderea mingii este o mișcare de...', null, 'absorbție', ['propulsie', 'echilibru'], 'Când primim obiectul, facem absorbție.'),
    e('Aruncarea mingii este o mișcare de...', null, 'propulsie', ['absorbție', 'târâre'], 'Când trimitem obiectul, facem propulsie.'),
    e('Paleta se folosește la...', null, 'tenisul de masă', ['hochei', 'fotbal'], 'Paleta e la tenisul de masă, crosa la hochei.'),
    e('Crosa se folosește la...', null, 'hochei', ['badminton', 'baschet'], 'Crosa este bățul de la hochei.'),
    // mediu
    e('Colegul aleargă. Unde îi trimiți pasa?', null, 'puțin în fața lui', ['în spatele lui', 'la picioarele mele'], 'Trimitem mingea acolo unde va ajunge colegul.'),
    e('Mingea vine sub talie. Ce degete se apropie?', null, 'degetele mici', ['degetele mari', 'arătătoarele'], 'Jos se apropie degetele mici, sus degetele mari.'),
    e('Cum ții racheta?', null, 'ca la o strângere de mână', ['cu pumnul încleștat', 'de sită'], 'Ferm, dar fără să strângi tare.'),
    e('Mingea atinge întâi podeaua, apoi ajunge la coleg. E o pasă cu...', null, 'ricoșare', ['boltă înaltă', 'rostogolire'], 'Mingea care sare din podea sau din perete ricoșează.'),
    e('O saltea grea o transportăm...', null, 'patru copii, ridicând deodată', ['unul singur, târând-o', 'aruncând-o'], 'Salteaua o duc mai mulți copii, la comandă.'),
    e('La aruncarea la distanță, mingea pleacă...', null, 'înainte și în sus', ['drept în jos', 'înapoi'], 'Înainte și în sus, cu tot corpul.'),
    // de gândire
    e('Elena aruncă la ținta mobilă exact unde o vede. Ratează. De ce?', null, 'ținta a înaintat', ['mingea e prea moale', 'a aruncat cu stânga'], 'Până ajunge mingea, ținta se mută. Aruncăm în fața ei.'),
    e('Mihai ridică crosa peste umăr ca să lovească tare. Ce îi spui?', null, 'crosa rămâne jos', ['să lovească și mai tare', 'să o țină cu o mână'], 'Crosa ridicată poate lovi un coleg.'),
    e('Adversarul ține brațele sus, între tine și coleg. Ce pasă alegi?', null, 'cu ricoșare, pe jos', ['pe sus, peste el', 'drept în brațele lui'], 'Mingea ricoșată trece pe jos, pe lângă brațele ridicate.'),
    e('Ce exersezi acasă, în cameră?', null, 'autoaruncări cu un ghem de șosete', ['lovituri cu racheta', 'aruncări tari la perete'], 'În casă folosim doar o minge moale, departe de geamuri. Racheta, doar afară, cu un adult.'),
  ];
}
