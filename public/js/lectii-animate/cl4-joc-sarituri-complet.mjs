// Joc și mișcare, clasa a IV-a (varianta Completă): sărituri în lungime, înălțime și adâncime – încălzirea și
// aterizarea moale; desprinderea de pe ambele picioare (de pe loc, balansul brațelor) și de pe piciorul de bătaie
// (cu elan, din zona de bătaie); măsurarea până la urma cea mai apropiată de linie; săritura în înălțime „foarfecă”
// peste elastic (elan din lateral, desprindere de pe piciorul mai depărtat); săritura în adâncime de pe bancă pe saltea
// (rândul la saltea); Șotronul (sărituri pe un picior și pe ambele), Elasticul cu foarfeca și Cercurile zburătoare ca
// ștafetă cu sărituri, fără eliminare; capcane (aterizarea țeapănă, căderea pe spate, depășirea liniei, săriturile de
// pe garduri, obiectele tari, salteaua aglomerată); aplicăm: jurnalul săriturii în lungime (calcul în centimetri) și
// un șotron desenat într-un loc sigur. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-sarituri-complet', baza: 'cl4-joc-sarituri', titlu: 'Sărituri în lungime, înălțime și adâncime', icon: '🦘', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/sotron/', programa: ['4-joc-miscare-sarituri'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['lu', '➡️', 'în lungime'], ['in', '⬆️', 'în înălțime'], ['ad', '⬇️', 'în adâncime']], 170, { m: 90 });
const INCALZIRE = coloanaCuv([['i1', 'Alergare ușoară'], ['i2', 'Rotiri de glezne și genunchi'], ['i3', 'Pendulări ale picioarelor'], ['i4', 'Sărituri mici, pe loc']], 80, { m: 24, bg: '#dcfce7' }, 66);
const DESPR = [
  et('amb', 'de pe ambele picioare', 160, 80, '#bfdbfe', 23),
  ob('ea', '🧍', 'de pe loc', 160, 200, 80),
  et('unu', 'de pe piciorul de bătaie', 464, 80, '#bbf7d0', 23),
  ob('eu', '🏃', 'cu elan', 464, 200, 80),
];
const LUNGIME = [
  { k: 'linie', w: '┃', c: '#f59e0b', m: 90, x: 140, y: 200, l: 'linia de plecare' },
  ob('om', '🧍', '', 90, 200, 90),
  ob('urma', '👣', 'urma cea mai apropiată', 420, 230, 60),
  { k: 'sg', w: '⟵ se măsoară ⟶', c: '#ffffff', m: 22, x: 280, y: 120 },
];
const FOARFECA = coloanaCuv([['f1', '1. Elan din lateral, câțiva pași'], ['f2', '2. Desprindere de pe piciorul mai depărtat'], ['f3', '3. Picioarele trec pe rând, ca o foarfecă'], ['f4', '4. Aterizare pe picioare, pe saltea']], 80, { m: 22, bg: '#bbf7d0' }, 66);
const ADANCIME = [
  ob('banca', '🪑', 'banca', 170, 170, 80),
  ob('sar', '🤸', '', 290, 120, 70),
  { k: 'saltea', w: '▬▬▬▬▬', c: '#60a5fa', m: 50, x: 430, y: 270, l: 'salteaua' },
  ob('astept', '🧍', 'aștept rândul', 80, 290, 50),
];
const SOTRON = [
  et('s1', '1', 312, 325, '#fef3c7', 26), et('s2', '2', 312, 270, '#fef3c7', 26), et('s3', '3', 312, 215, '#fef3c7', 26),
  et('s4', '4', 280, 160, '#fef3c7', 26), et('s5', '5', 344, 160, '#fef3c7', 26), et('s6', '6', 312, 105, '#fef3c7', 26),
  et('s7', '7', 280, 50, '#fef3c7', 26), et('s8', '8', 344, 50, '#fef3c7', 26),
  ob('piatra', '🪨', 'piatra', 420, 215, 40),
  ob('copil', '🧒', '', 150, 300, 70),
];
const ELASTIC = [
  ob('t1', '🧍', '', 90, 200, 80),
  { k: 'el', w: '══════════════', c: '#db2777', m: 28, x: 312, y: 230 },
  ob('t2', '🧍', '', 534, 200, 80),
  ob('sar', '🏃', 'elan din lateral', 230, 320, 60),
];
const CERCURI = [
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `c${i}`, e: '⭕', m: 54, x: 150 + i * 90, y: i % 2 ? 230 : 170 })),
  ob('sar', '🤸', '', 70, 260, 60),
  et('t', 'dus: pe ambele picioare · întors: pe un picior', 312, 50, '#bbf7d0', 19),
];
const GRESELI = coloanaCuv([['x1', '❌ aterizez țeapăn'], ['x2', '❌ cad pe spate la lungime'], ['x3', '❌ calc peste linie'], ['x4', '❌ sar de pe garduri'], ['x5', '❌ sar peste obiecte tari'], ['x6', '❌ sar pe salteaua ocupată']], 55, { m: 21, bg: '#fee2e2' }, 52);
const JURNAL = [et('j0', 'Jurnalul lui Matei: săritura în lungime de pe loc', 312, 45, '#fde68a', 20), ob('mat', '🧒', '', 570, 60, 50)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, iar săriturile sunt specialitatea mea! Azi învățăm pe larg trei feluri de sărituri: în lungime, în înălțime și în adâncime. Le exersăm la Șotron, la Elasticul și la Cercurile zburătoare.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu sar mereu la fel. Contează chiar așa de mult cum sar?' },
  { c: 'B', poza: 'arata', t: 'Contează! Fiecare săritură are secretul ei. Dar toate încep la fel, cu încălzirea: alergare ușoară, rotiri de glezne și de genunchi, pendulări ale picioarelor și câteva sărituri mici, pe loc.', s: { obiecte: INCALZIRE } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice săritură începe cu desprinderea. Ne desprindem de pe ambele picioare când sărim de pe loc. Ne desprindem de pe un picior, piciorul de bătaie, când sărim după câțiva pași de elan.', s: { obiecte: DESPR } },
  { c: 'B', poza: 'arata', t: 'Săritura în lungime de pe loc: picioarele depărtate cât umerii, în spatele liniei. Îndoim genunchii și balansăm brațele înapoi, apoi le aruncăm înainte și în sus și ne împingem puternic din picioare.', s: { obiecte: LUNGIME } },
  { c: 'B', poza: 'arata', t: 'Săritura se măsoară de la linie până la urma lăsată cel mai aproape de linie. Dacă la aterizare ne sprijinim cu o mână în spate, se măsoară până la mână. De aceea ducem corpul și brațele înainte.', s: { obiecte: cu(LUNGIME, 'urma', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai aterizat departe, dar ai pus o mână pe jos în spate. Până unde se măsoară?', var: ['până la mâna din spate', 'până la vârful picioarelor', 'până la urma cea mai departe'], corect: 'până la mâna din spate', bine: 'Corect! Se măsoară până la urma cea mai apropiată de linie, chiar dacă e a mâinii.', rau: 'Se măsoară până la urma cea mai apropiată de linie. Aici, aceasta este urma mâinii din spate.' } },
  { c: 'B', poza: 'arata', t: 'Săritura în lungime cu elan: alergăm câțiva pași și ne desprindem de pe piciorul de bătaie dintr-o zonă marcată, numită zona de bătaie. Celălalt picior și brațele se avântă înainte, apoi aterizăm pe ambele picioare, în nisip sau pe saltea.', s: { obiecte: cu(DESPR, ['unu', 'eu'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Săritura în înălțime o facem peste un elastic, cu procedeul foarfecă. Venim cu elan din lateral și ne desprindem de pe piciorul mai depărtat de elastic. Piciorul apropiat trece primul, apoi celălalt, ca lamele unei foarfece.', s: { obiecte: FOARFECA } },
  { c: 'B', q: { text: 'La foarfecă, de pe ce picior ne desprindem?', var: ['de pe piciorul mai depărtat de elastic', 'de pe piciorul apropiat de elastic', 'de pe ambele picioare'], corect: 'de pe piciorul mai depărtat de elastic', bine: 'Bravo! Piciorul apropiat e liber să treacă primul peste elastic.', rau: 'Ne desprindem de pe piciorul mai depărtat. Piciorul apropiat trece primul, apoi celălalt, ca o foarfecă.' }, s: { obiecte: cu(FOARFECA, 'f2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Săritura în adâncime: stăm pe marginea băncii, cu genunchii îndoiți. Balansăm brațele, sărim ușor înainte și aterizăm pe saltea, pe ambele picioare, cu genunchii îndoiți și brațele înainte.', s: { obiecte: ADANCIME } },
  { c: 'B', poza: 'arata', t: 'Următorul coleg sare doar după ce primul a ieșit de pe saltea. Iar sărituri în adâncime facem numai la sală, pe saltea, cu profesorul de față.', s: { obiecte: cu(ADANCIME, 'astept', { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul tău încă se ridică de pe saltea. Ce faci?', var: ['aștept să iasă', 'sar lângă el', 'îl împing să se grăbească'], corect: 'aștept să iasă', bine: 'Corect! Salteaua trebuie să fie liberă înainte de fiecare săritură.', rau: 'Am putea ateriza peste el. Așteptăm până iese de pe saltea și abia apoi sărim.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum exersăm în joc. Șotronul: aruncăm piatra în pătratul unu și sărim prin toate pătratele, fără cel cu piatra. În pătratele singure sărim pe un picior, în cele duble aterizăm cu câte un picior în fiecare pătrat.', s: { obiecte: SOTRON } },
  { c: 'B', poza: 'arata', t: 'Peste pătratul cu piatra sărim în lungime, pe un picior. La capăt ne întoarcem cu o săritură, iar la întoarcere ridicăm piatra stând pe un picior. Pierdem rândul dacă piatra sau piciorul nostru ajung pe linie.', s: { obiecte: cu(SOTRON, ['s3', 'piatra'], { lumina: true }) } },
  { c: 'B', q: { text: 'Piatra ta e în pătratul 3. Ce faci cu acest pătrat?', rostit: 'Piatra ta e în pătratul trei. Ce faci cu acest pătrat?', var: ['îl sar', 'calc în el', 'îl ocolesc pe afară'], corect: 'îl sar', bine: 'Corect! Sari din pătratul doi direct în pătratele patru și cinci.', rau: 'În pătratul cu piatra nu călcăm. Îl sărim, ca pe o băltoacă.' } },
  { c: 'B', poza: 'arata', t: 'La Elasticul, în clasa a patra elasticul urcă la coapse și chiar la talie. La înălțimile mari folosim foarfeca: venim din lateral, cu câțiva pași de elan, și trecem peste elastic un picior după altul.', s: { obiecte: ELASTIC } },
  { c: 'B', poza: 'arata', t: 'Cei care țin elasticul îl țin nemișcat și lejer, ca să cedeze dacă săritorul îl atinge. Fiecare săritor alege înălțimea la care se simte sigur. Nu ne grăbim să urcăm.' },
  { c: 'B', poza: 'arata', t: 'Cercurile zburătoare, varianta cu sărituri: cercurile stau pe jos, în zigzag. Ștafeta: dus sărim din cerc în cerc pe ambele picioare, întors pe un picior. Cine atinge marginea unui cerc repetă săritura, fără să iasă din joc.', s: { obiecte: CERCURI } },
  { c: 'C', poza: 'gandeste', t: 'Și pot schimba piciorul la întoarcere, dacă obosesc?' },
  { c: 'B', poza: 'arata', t: 'În varianta noastră, da: o singură dată, în cercul din mijloc. Regula o anunțăm tuturor înainte de start, ca toate echipele să joace la fel.', s: { obiecte: cu(CERCURI, 'c2', { lumina: true }) } },
  { c: 'B', q: { text: 'La Cercurile zburătoare ai atins marginea unui cerc. Ce faci?', var: ['repet săritura', 'ies din joc', 'mut cercul mai aproape'], corect: 'repet săritura', bine: 'Corect! Repeți săritura și mergi mai departe. Nimeni nu e eliminat.', rau: 'Nu ieșim din joc și nu mutăm cercul. Repetăm săritura, cinstit.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: aterizăm țepeni, cu picioarele întinse, iar genunchii primesc toată lovitura. A doua: la săritura în lungime cădem pe spate și pierdem centimetri prețioși.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: la săritura de pe loc călcăm peste linie. Săritura nu se socotește, iar noi o repetăm. A patra, cea mai periculoasă: sărim în adâncime de pe garduri, ziduri sau copaci. Acolo nu e saltea și nici profesor.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un prieten te provoacă să sari de pe un zid înalt. Ce faci?', var: ['refuz, nu e loc sigur', 'sar, ca să nu râdă de mine', 'sar, dar pe un picior'], corect: 'refuz, nu e loc sigur', bine: 'Bravo! A refuza un pericol e un semn de curaj, nu de frică.', rau: 'De pe ziduri înalte ne putem lovi grav. Refuzăm calm: sărituri în adâncime facem doar la sală, pe saltea.' } },
  { c: 'B', poza: 'arata', t: 'A cincea capcană: sărim peste obiecte tari, ca o bancă sau o sfoară legată strâns. Dacă le atingem, cădem. La înălțime sărim doar peste ceva care cedează, ca elasticul ținut lejer.', s: { obiecte: cu(GRESELI, 'x5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și ultima: sar pe saltea când colegul încă e pe ea. Așteptăm mereu rândul. Dacă după o săritură te doare glezna sau genunchiul, te oprești și îi spui profesorului.', s: { obiecte: cu(GRESELI, 'x6', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Matei își notează săritura în lungime de pe loc. În septembrie a sărit un metru și douăzeci și cinci de centimetri. În decembrie a sărit un metru și patruzeci de centimetri.', s: { obiecte: JURNAL, creta: ['septembrie: 1 m 25 cm', 'decembrie: 1 m 40 cm'], cretaY: 140 } },
  { c: 'B', q: { text: 'Cu câți centimetri a progresat Matei?', rostit: 'De la un metru și douăzeci și cinci de centimetri la un metru și patruzeci de centimetri. Cu câți centimetri a progresat Matei?', var: [15, 25, 40], corect: 15, bine: 'Corect! O sută patruzeci minus o sută douăzeci și cinci fac cincisprezece centimetri.', rau: 'Transformăm în centimetri: o sută patruzeci minus o sută douăzeci și cinci fac cincisprezece centimetri.' } },
  { c: 'C', poza: 'bucuros', t: 'Și el se compară doar cu el însuși. Nu contează cât sare colegul lui!', s: { creta: ['septembrie: 125 cm', 'decembrie: 140 cm', '140 cm − 125 cm = 15 cm'] } },
  { c: 'B', poza: 'arata', t: 'Acasă poți desena un șotron cu creta, dar numai într-un loc sigur: în curte sau pe un teren de joacă, departe de stradă și de parcări. Asfaltul trebuie să fie uscat, fără nisip sau frunze ude.', s: { obiecte: [ob('curte', '🏡', 'în curte', 200, 170, 90), ob('creta', '🖍️', 'creta', 424, 170, 80)], creta: [] } },
  { c: 'B', q: { text: 'Unde desenezi un șotron?', var: ['în curte, departe de stradă', 'pe trotuarul de lângă stradă', 'în parcarea blocului'], corect: 'în curte, departe de stradă', bine: 'Corect! Acolo te joci liniștit, fără mașini în jur.', rau: 'Lângă stradă sau în parcare trec mașini. Desenăm șotronul în curte sau pe un teren de joacă.' } },
  { c: 'B', poza: 'arata', t: 'Pe drum spre școală poți exersa în gând: o băltoacă se sare cu elan, de pe un picior, o treaptă se coboară, nu se sare. Săriturile corecte te ajută peste tot.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum sărim departe, sus și în siguranță.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Sărituri în lungime, înălțime, adâncime', randuri: ['Lungime: măsurăm până la urma cea mai apropiată de linie', 'Înălțime: foarfeca, de pe piciorul mai depărtat', 'Adâncime: de pe bancă pe saltea, doar la sală', 'Aterizăm moale, pe vârfuri, cu genunchii îndoiți', 'Așteptăm rândul; cine greșește repetă', 'Ne comparăm doar cu noi înșine'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'În lungime măsurăm până la urma cea mai apropiată de linie. În înălțime folosim foarfeca, cu desprindere de pe piciorul mai depărtat de elastic. În adâncime sărim de pe bancă pe saltea, doar la sală. Aterizăm moale, cu genunchii îndoiți.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Săritura de pe bancă pe saltea este în...', null, 'adâncime', ['lungime', 'înălțime']),
    b('La aterizare, genunchii sunt...', null, 'ușor îndoiți', ['întinși', 'lipiți']),
    b('La săritura în lungime de pe loc ne desprindem de pe...', null, 'ambele picioare', ['un picior', 'mâini']),
    // mediu
    e('Procedeul foarfecă îl folosim la săritura în...', null, 'înălțime', ['adâncime', 'lungime'], 'Foarfeca e un procedeu de săritură în înălțime: picioarele trec pe rând peste elastic.'),
    e('La foarfecă, elanul vine...', null, 'din lateral', ['din spatele elasticului', 'de nicăieri, sărim de pe loc'], 'Venim cu câțiva pași de elan din lateral, oblic față de elastic.'),
    e('Ai călcat peste linie la săritura de pe loc. Ce urmează?', null, 'repet săritura', ['se socotește oricum', 'ies din joc'], 'Săritura cu linia călcată nu se socotește. O repetăm.'),
    // de gândire
    e('Ai sărit 1 m 32 cm. Câți centimetri înseamnă?', 'Ai sărit un metru și treizeci și doi de centimetri. Câți centimetri înseamnă?', 132, [32, 1032], 'Un metru are o sută de centimetri. O sută plus treizeci și doi fac o sută treizeci și doi.'),
    e('Ana a sărit 118 cm, apoi 131 cm. Cu cât a progresat?', 'Ana a sărit o sută optsprezece centimetri, apoi o sută treizeci și unu de centimetri. Cu câți centimetri a progresat?', 13, [23, 249], 'O sută treizeci și unu minus o sută optsprezece fac treisprezece centimetri.'),
    e('La șotron, piatra e în pătratul 6. Calci în pătratul 6?', 'La șotron, piatra e în pătratul șase. Calci în pătratul șase?', 'nu, îl sar', ['da, cu ambele picioare', 'da, pe un picior'], 'În pătratul cu piatra nu călcăm: îl sărim.'),
  ];
}
