// Joc și mișcare, clasa a IV-a (varianta Integrală): sărituri în lungime, înălțime și adâncime – toată lecția, spusă
// concis. Ce știm deja: încălzirea, fazele săriturii (elanul, desprinderea, zborul, aterizarea) și aterizarea moale.
// Lungimea: desprinderea de pe ambele picioare (de pe loc, balansul brațelor) și de pe piciorul de bătaie (cu elan, din
// zona de bătaie); măsurarea până la urma cea mai apropiată de linie. Înălțimea: de pe loc, cu genunchii la piept, și
// procedeul foarfecă peste elastic (elan din lateral, desprindere de pe piciorul mai depărtat). Adâncimea: de pe bancă
// pe saltea, rândul la saltea, doar la sală. Coarda: lungimea potrivită, rotirea din încheieturi, sărituri pe ambele
// picioare, alternativ și pe un picior; coarda mare rotită de doi colegi. Jocurile din programă: Șotronul, Elasticul,
// Cercurile zburătoare (ca ștafetă cu sărituri, fără eliminare). Capcane; aplicăm: jurnalul săriturii (calcul în
// centimetri), cea mai bună din trei încercări, un șotron într-un loc sigur. Programa: 4-joc-miscare-sarituri (1.1).
// Variantele De bază și Completă: cl4-joc-sarituri(-complet). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-sarituri-integral', baza: 'cl4-joc-sarituri', titlu: 'Sărituri în lungime, înălțime și adâncime', icon: '🦘', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/sotron/', programa: ['4-joc-miscare-sarituri'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Săritura în lungime', 'Săritura în înălțime', 'Săritura în adâncime', 'Sărituri cu coarda', 'Jocurile cu sărituri', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['lu', '➡️', 'în lungime'], ['in', '⬆️', 'în înălțime'], ['ad', '⬇️', 'în adâncime']], 170, { m: 90 });
const INCALZIRE = coloanaCuv([['i1', 'Alergare ușoară'], ['i2', 'Rotiri de glezne și genunchi'], ['i3', 'Pendulări ale picioarelor'], ['i4', 'Sărituri mici, pe loc']], 80, { m: 24, bg: '#dcfce7' }, 66);
const FAZE = coloanaCuv([['f1', '1. Elanul: câțiva pași de alergare'], ['f2', '2. Desprinderea (bătaia)'], ['f3', '3. Zborul'], ['f4', '4. Aterizarea']], 80, { m: 23, bg: '#bfdbfe' }, 66);
const ATERIZARE = coloanaCuv([['a1', 'Pe vârfuri, apoi pe toată talpa'], ['a2', 'Genunchii îndoiți, ca un arc'], ['a3', 'Brațele înainte, pentru echilibru']], 110, { m: 24, bg: '#bbf7d0' }, 76);
const DESPR = [
  et('amb', 'de pe ambele picioare', 160, 80, '#bfdbfe', 23), ob('ea', '🧍', 'de pe loc', 160, 200, 80),
  et('unu', 'de pe piciorul de bătaie', 464, 80, '#bbf7d0', 23), ob('eu', '🏃', 'cu elan', 464, 200, 80),
];
const LUNGIME = [
  { k: 'linie', w: '┃', c: '#f59e0b', m: 90, x: 140, y: 200, l: 'linia de plecare' },
  ob('om', '🧍', '', 90, 200, 90),
  ob('urma', '👣', 'urma cea mai apropiată', 420, 230, 60),
  { k: 'sg', w: '⟵ se măsoară ⟶', c: '#ffffff', m: 22, x: 280, y: 120 },
];
const ELAN = [
  ob('al', '🏃', 'elanul', 110, 200, 70),
  et('zona', 'zona de bătaie', 300, 270, '#fde68a', 20), { k: 'z', w: '▮', c: '#f59e0b', m: 50, x: 300, y: 210 },
  { k: 'nisip', w: '▬▬▬▬▬', c: '#fcd34d', m: 50, x: 500, y: 230, l: 'groapa cu nisip' },
];
const FOARFECA = coloanaCuv([['f1', '1. Elan din lateral, câțiva pași'], ['f2', '2. Desprindere de pe piciorul mai depărtat'], ['f3', '3. Picioarele trec pe rând, ca o foarfecă'], ['f4', '4. Aterizare pe picioare, pe saltea']], 80, { m: 22, bg: '#bbf7d0' }, 66);
const ADANCIME = [
  ob('banca', '🪑', 'banca', 170, 170, 80),
  ob('sar', '🤸', '', 290, 120, 70),
  { k: 'saltea', w: '▬▬▬▬▬', c: '#60a5fa', m: 50, x: 430, y: 270, l: 'salteaua' },
  ob('astept', '🧍', 'aștept rândul', 80, 290, 50),
];
const COARDA = [
  ob('c', '🪢', 'coarda', 150, 160, 100),
  et('l1', 'călcăm pe mijlocul ei', 430, 90, '#fde68a', 20), et('l2', 'mânerele ajung la subsuori', 430, 160, '#fde68a', 20), et('l3', 'rotim din încheieturi', 430, 230, '#bbf7d0', 20), et('l4', 'sărim mic, pe vârfuri', 430, 300, '#bbf7d0', 20),
];
const COARDA_MARE = [
  ob('r1', '🧍', 'rotește', 80, 200, 70), ob('r2', '🧍', 'rotește', 544, 200, 70),
  { k: 'cm', w: '◠◠◠◠◠◠◠◠◠', c: '#db2777', m: 30, x: 312, y: 150 },
  ob('sar', '🤸', '', 312, 220, 70),
  et('t', 'intru imediat după ce coarda lovește pământul', 312, 330, '#fde68a', 18),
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
  et('h', 'glezne → genunchi → coapse → talie', 312, 60, '#bbf7d0', 20),
];
const CERCURI = [
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `c${i}`, e: '⭕', m: 54, x: 150 + i * 90, y: i % 2 ? 230 : 170 })),
  ob('sar', '🤸', '', 70, 260, 60),
  et('t', 'dus: pe ambele picioare · întors: pe un picior', 312, 50, '#bbf7d0', 19),
];
const GRESELI = coloanaCuv([['x1', '❌ aterizez țeapăn'], ['x2', '❌ cad pe spate la lungime'], ['x3', '❌ calc peste linie'], ['x4', '❌ sar de pe garduri și ziduri'], ['x5', '❌ sar peste obiecte tari'], ['x6', '❌ sar pe salteaua ocupată']], 55, { m: 21, bg: '#fee2e2' }, 52);
const JURNAL = [et('j0', 'Jurnalul Ilincăi: săritura în lungime de pe loc', 312, 45, '#fde68a', 20), ob('il', '👧', '', 570, 60, 50)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, iar săriturile sunt specialitatea mea! Azi învățăm toată lecția despre sărituri: în lungime, în înălțime, în adâncime și cu coarda. Apoi le folosim la Șotron, la Elasticul și la Cercurile zburătoare.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu sar mereu la fel. Contează chiar așa de mult cum sar?' },
  { c: 'B', poza: 'arata', t: 'Contează! Fiecare săritură are secretul ei. Dar toate au câteva lucruri comune. Să ne amintim ce știm deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice lecție cu sărituri începe cu încălzirea: alergare ușoară, rotiri de glezne și de genunchi, pendulări ale picioarelor și câteva sărituri mici, pe loc. Gleznele încălzite se răsucesc mai greu.', s: { obiecte: INCALZIRE } },
  { c: 'B', poza: 'arata', t: 'O săritură are părți, numite faze. Elanul: câțiva pași de alergare, dacă săritura îl are. Desprinderea, numită și bătaie: momentul când ne împingem de pe sol. Zborul. Și aterizarea.', s: { obiecte: FAZE } },
  { c: 'B', poza: 'arata', t: 'Aterizarea trebuie să fie moale: întâi pe vârfuri, apoi pe toată talpa, cu genunchii îndoiți, ca un arc, și cu brațele înainte. Așa genunchii și spatele nu primesc toată lovitura.', s: { obiecte: ATERIZARE } },
  { c: 'B', q: { text: 'Care fază vine imediat după desprindere?', var: ['zborul', 'elanul', 'aterizarea'], corect: 'zborul', bine: 'Corect! Elan, desprindere, zbor, aterizare.', rau: 'Ordinea fazelor este: elanul, desprinderea, zborul, aterizarea. După desprindere urmează zborul.' }, s: { obiecte: FAZE } },
  { c: 'B', q: { text: 'Cum aterizăm corect?', var: ['pe vârfuri, cu genunchii îndoiți', 'pe călcâie, cu picioarele întinse', 'pe mâini'], corect: 'pe vârfuri, cu genunchii îndoiți', bine: 'Bravo! Genunchii îndoiți amortizează aterizarea.', rau: 'Cu picioarele întinse, lovitura ajunge în genunchi și în spate. Aterizăm pe vârfuri, cu genunchii îndoiți.' }, s: { obiecte: ATERIZARE } },

  // Săritura în lungime
  { cap: 2, c: 'B', poza: 'arata', t: 'Ne putem desprinde în două feluri. De pe ambele picioare, când sărim de pe loc. Sau de pe un singur picior, numit piciorul de bătaie, când sărim după câțiva pași de elan.', s: { obiecte: DESPR } },
  { c: 'B', poza: 'arata', t: 'Săritura în lungime de pe loc: picioarele depărtate cât umerii, în spatele liniei. Îndoim genunchii și balansăm brațele înapoi, apoi le aruncăm înainte și în sus și ne împingem puternic din picioare.', s: { obiecte: LUNGIME } },
  { c: 'B', poza: 'arata', t: 'Săritura se măsoară de la linie până la urma lăsată cel mai aproape de linie. Dacă la aterizare ne sprijinim cu o mână în spate, se măsoară până la mână. De aceea ducem corpul și brațele înainte.', s: { obiecte: cu(LUNGIME, 'urma', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai aterizat departe, dar ai pus o mână pe jos în spate. Până unde se măsoară?', var: ['până la mâna din spate', 'până la vârful picioarelor', 'până la urma cea mai departe'], corect: 'până la mâna din spate', bine: 'Corect! Se măsoară până la urma cea mai apropiată de linie, chiar dacă e a mâinii.', rau: 'Se măsoară până la urma cea mai apropiată de linie. Aici, aceasta este urma mâinii din spate.' } },
  { c: 'B', poza: 'arata', t: 'Săritura în lungime cu elan: alergăm câțiva pași și ne desprindem de pe piciorul de bătaie dintr-o zonă marcată, numită zona de bătaie. Celălalt picior și brațele se avântă înainte, apoi aterizăm pe ambele picioare, în nisip sau pe saltea.', s: { obiecte: ELAN } },
  { c: 'C', poza: 'gandeste', t: 'De unde știu care e piciorul meu de bătaie?' },
  { c: 'B', poza: 'arata', t: 'Încearcă să sari peste o băltoacă imaginară, după câțiva pași de alergare. Piciorul de pe care pleci singur, fără să te gândești, este piciorul tău de bătaie. La unii copii e dreptul, la alții stângul.', s: { obiecte: cu(ELAN, 'zona', { lumina: true }) } },
  { c: 'B', q: { text: 'La săritura în lungime cu elan, ne desprindem de pe...', var: ['un picior, piciorul de bătaie', 'ambele picioare', 'mâini'], corect: 'un picior, piciorul de bătaie', bine: 'Bravo! Cu elan, ne desprindem de pe un singur picior.', rau: 'De pe ambele picioare sărim de pe loc. Cu elan, ne desprindem de pe un picior, cel de bătaie.' } },

  // Săritura în înălțime
  { cap: 3, c: 'B', poza: 'arata', t: 'Săritura în înălțime de pe loc: ne desprindem de pe ambele picioare, balansăm brațele în sus și strângem genunchii spre piept. Așa trecem peste un elastic jos.' },
  { c: 'B', poza: 'arata', t: 'Pentru un elastic mai sus folosim procedeul foarfecă. Venim cu elan din lateral și ne desprindem de pe piciorul mai depărtat de elastic. Piciorul apropiat trece primul, apoi celălalt, ca lamele unei foarfece.', s: { obiecte: FOARFECA } },
  { c: 'B', q: { text: 'La foarfecă, de pe ce picior ne desprindem?', var: ['de pe piciorul mai depărtat de elastic', 'de pe piciorul apropiat de elastic', 'de pe ambele picioare'], corect: 'de pe piciorul mai depărtat de elastic', bine: 'Bravo! Piciorul apropiat e liber să treacă primul peste elastic.', rau: 'Ne desprindem de pe piciorul mai depărtat. Piciorul apropiat trece primul, apoi celălalt, ca o foarfecă.' }, s: { obiecte: cu(FOARFECA, 'f2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La înălțime sărim doar peste ceva care cedează: un elastic ținut lejer sau o sfoară pusă pe suporturi, care cade când o atingem. Fiecare alege înălțimea la care se simte sigur și urcă treptat.' },
  { c: 'B', q: { text: 'De ce sărim în înălțime peste elastic, nu peste o bancă?', var: ['elasticul cedează dacă îl atingem', 'banca e prea joasă', 'elasticul e mai frumos'], corect: 'elasticul cedează dacă îl atingem', bine: 'Corect! Dacă agățăm elasticul, el cedează și noi nu cădem.', rau: 'Un obiect tare ne oprește piciorul și cădem. Elasticul ținut lejer cedează când îl atingem.' } },

  // Săritura în adâncime
  { cap: 4, c: 'B', poza: 'arata', t: 'Săritura în adâncime: stăm pe marginea băncii de gimnastică, cu genunchii îndoiți. Balansăm brațele, sărim ușor înainte, de pe ambele picioare, și aterizăm pe saltea, moale, cu brațele înainte.', s: { obiecte: ADANCIME } },
  { c: 'B', poza: 'arata', t: 'Următorul coleg sare doar după ce primul a ieșit de pe saltea. Iar sărituri în adâncime facem numai la sală, pe saltea, cu profesorul de față.', s: { obiecte: cu(ADANCIME, 'astept', { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul tău încă se ridică de pe saltea. Ce faci?', var: ['aștept să iasă', 'sar lângă el', 'îl grăbesc să iasă'], corect: 'aștept să iasă', bine: 'Corect! Salteaua trebuie să fie liberă înainte de fiecare săritură.', rau: 'Am putea ateriza peste el. Așteptăm până iese de pe saltea și abia apoi sărim.' } },
  { c: 'C', poza: 'gandeste', t: 'Deci săritura în adâncime nu e despre cât de sus urc, ci despre cât de moale aterizez!' },

  // Sărituri cu coarda
  { cap: 5, c: 'B', poza: 'arata', t: 'Coarda trebuie să aibă lungimea potrivită: călcăm cu ambele picioare pe mijlocul ei, iar mânerele ajung până la subsuori. Coarda o rotim din încheieturi, cu coatele lângă corp, nu din tot brațul.', s: { obiecte: cu(COARDA, ['l1', 'l2', 'l3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Sărim mic, pe vârfuri, doar cât să treacă coarda. Întâi pe ambele picioare, apoi alternativ, ca la alergarea pe loc, apoi pe un singur picior. Aici exersăm ambele feluri de desprindere.', s: { obiecte: cu(COARDA, 'l4', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum verifici dacă o coardă are lungimea potrivită?', var: ['calc pe mijlocul ei și mânerele ajung la subsuori', 'o înfășor pe mână', 'o măsor cu pasul'], corect: 'calc pe mijlocul ei și mânerele ajung la subsuori', bine: 'Corect! Prea lungă, se agață; prea scurtă, ne lovește capul.', rau: 'Călcăm pe mijlocul corzii. Dacă mânerele ajung la subsuori, lungimea e potrivită.' }, s: { obiecte: COARDA } },
  { c: 'B', poza: 'arata', t: 'Coarda mare o rotesc doi colegi. Cel care sare intră alergând imediat după ce coarda lovește pământul, sare de fiecare dată când ea ajunge la picioare, apoi iese în partea cealaltă. Cei care rotesc păstrează același ritm.', s: { obiecte: COARDA_MARE } },
  { c: 'B', q: { text: 'Din ce rotim coarda individuală?', var: ['din încheieturi', 'din tot brațul, larg', 'din umeri, foarte repede'], corect: 'din încheieturi', bine: 'Bravo! Coatele stau lângă corp, iar încheieturile fac rotirea.', rau: 'Rotirea din tot brațul ne obosește și strică ritmul. Rotim din încheieturi, cu coatele lângă corp.' } },

  // Jocurile cu sărituri
  { cap: 6, c: 'B', poza: 'arata', t: 'Șotronul: aruncăm piatra în pătratul unu și sărim prin toate pătratele, fără cel cu piatra. În pătratele singure sărim pe un picior, în cele duble aterizăm cu câte un picior în fiecare pătrat.', s: { obiecte: SOTRON } },
  { c: 'B', poza: 'arata', t: 'La capăt ne întoarcem cu o săritură, iar la întoarcere ridicăm piatra stând pe un picior. Pierdem rândul dacă piatra sau piciorul nostru ajung pe linie. Data următoare aruncăm piatra în pătratul următor.', s: { obiecte: cu(SOTRON, ['s3', 'piatra'], { lumina: true }) } },
  { c: 'B', q: { text: 'Piatra ta e în pătratul 3. Ce faci cu acest pătrat?', rostit: 'Piatra ta e în pătratul trei. Ce faci cu acest pătrat?', var: ['îl sar', 'calc în el', 'îl ocolesc pe afară'], corect: 'îl sar', bine: 'Corect! Sari din pătratul doi direct în pătratele patru și cinci.', rau: 'În pătratul cu piatra nu călcăm. Îl sărim, ca pe o băltoacă.' }, s: { obiecte: cu(SOTRON, 's3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Elasticul: doi colegi țin elasticul pe picioare, iar al treilea sare figuri: în interior, în afară, pe elastic. Elasticul urcă treptat: la glezne, la genunchi, la coapse, apoi la talie.', s: { obiecte: ELASTIC } },
  { c: 'B', poza: 'arata', t: 'La înălțimile mari folosim foarfeca: venim din lateral și trecem peste elastic un picior după altul. Cine greșește o figură trece la ținut elasticul, iar colegul vine la sărit. Așa toți sar pe rând.', s: { obiecte: cu(ELASTIC, 'h', { lumina: true }) } },
  { c: 'B', q: { text: 'La Elasticul, ce procedeu folosim când elasticul e la talie?', var: ['foarfeca', 'săritura în adâncime', 'mersul lateral'], corect: 'foarfeca', bine: 'Corect! Foarfeca e săritura în înălțime pe care o știm.', rau: 'Elasticul sus cere o săritură în înălțime. O facem cu procedeul foarfecă.' } },
  { c: 'B', poza: 'arata', t: 'Cercurile zburătoare, în varianta noastră: cercurile stau pe jos, în zigzag. Ștafeta: dus sărim din cerc în cerc pe ambele picioare, întors pe un picior. Cine atinge marginea unui cerc repetă săritura, fără să iasă din joc.', s: { obiecte: CERCURI } },
  { c: 'B', q: { text: 'La Cercurile zburătoare ai atins marginea unui cerc. Ce faci?', var: ['repet săritura', 'ies din joc', 'mut cercul mai aproape'], corect: 'repet săritura', bine: 'Corect! Repeți săritura și mergi mai departe. Nimeni nu e eliminat.', rau: 'Nu ieșim din joc și nu mutăm cercul. Repetăm săritura, cinstit.' }, s: { obiecte: CERCURI } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: aterizăm țepeni, cu picioarele întinse. A doua: la săritura în lungime cădem pe spate și pierdem centimetri. A treia: la săritura de pe loc călcăm peste linie, iar săritura nu se socotește.', s: { obiecte: cu(GRESELI, ['x1', 'x2', 'x3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra, cea mai periculoasă: sărim în adâncime de pe garduri, ziduri sau copaci. Acolo nu e saltea și nici profesor. A cincea: sărim peste obiecte tari. A șasea: sar pe saltea când colegul încă e pe ea.', s: { obiecte: cu(GRESELI, ['x4', 'x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un prieten te provoacă să sari de pe un zid înalt. Ce faci?', var: ['refuz, nu e un loc sigur', 'sar, ca să nu râdă de mine', 'sar, dar pe un picior'], corect: 'refuz, nu e un loc sigur', bine: 'Bravo! A refuza un pericol e un semn de curaj, nu de frică.', rau: 'De pe ziduri înalte ne putem lovi grav. Refuzăm calm: sărituri în adâncime facem doar la sală, pe saltea.' } },
  { c: 'B', poza: 'arata', t: 'Și încă un lucru: dacă după o săritură te doare glezna sau genunchiul, te oprești și îi spui profesorului. Nu continui jocul cu durere.' },
  { c: 'B', q: { text: 'Ai călcat peste linie la săritura de pe loc. Ce urmează?', var: ['repet săritura', 'se socotește oricum', 'ies din joc'], corect: 'repet săritura', bine: 'Corect! Săritura cu linia călcată nu se socotește, așa că o repetăm.', rau: 'Săritura cu linia călcată nu se socotește, dar nu ieșim din joc. O repetăm.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Ilinca își notează săritura în lungime de pe loc. În septembrie a sărit un metru și optsprezece centimetri. În decembrie a sărit un metru și treizeci și cinci de centimetri.', s: { obiecte: JURNAL, creta: ['septembrie: 1 m 18 cm', 'decembrie: 1 m 35 cm'], cretaY: 140 } },
  { c: 'B', q: { text: 'Cu câți centimetri a progresat Ilinca?', rostit: 'De la un metru și optsprezece centimetri la un metru și treizeci și cinci de centimetri. Cu câți centimetri a progresat Ilinca?', var: [17, 23, 35], corect: 17, bine: 'Corect! O sută treizeci și cinci minus o sută optsprezece fac șaptesprezece centimetri.', rau: 'Transformăm în centimetri: o sută treizeci și cinci minus o sută optsprezece fac șaptesprezece centimetri.' }, s: { creta: ['septembrie: 118 cm', 'decembrie: 135 cm', '135 cm − 118 cm = ?'] } },
  { c: 'B', q: { text: 'Din trei încercări, contează cea mai bună. Andrei a sărit 124 cm, 131 cm și 127 cm. Ce rezultat are?', rostit: 'Din trei încercări, contează cea mai bună. Andrei a sărit o sută douăzeci și patru, o sută treizeci și unu și o sută douăzeci și șapte de centimetri. Ce rezultat are?', var: ['131 cm', '124 cm', '127 cm'], corect: '131 cm', bine: 'Bravo! Cea mai lungă săritură este de o sută treizeci și unu de centimetri.', rau: 'Comparăm cele trei sărituri și o alegem pe cea mai lungă: o sută treizeci și unu de centimetri.' }, s: { creta: ['124 cm', '131 cm', '127 cm'] } },
  { c: 'C', poza: 'bucuros', t: 'Și fiecare se compară doar cu el însuși. Nu contează cât sare colegul!', s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acasă poți desena un șotron cu creta, dar numai într-un loc sigur: în curte sau pe un teren de joacă, departe de stradă și de parcări, pe asfalt uscat. Iar pe drum, o treaptă se coboară, nu se sare.', s: { obiecte: [ob('curte', '🏡', 'în curte', 200, 170, 90), ob('creta', '🖍️', 'creta', 424, 170, 80)] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Fazele săriturii: elanul, desprinderea, zborul, aterizarea.', 'Aterizăm moale: pe vârfuri, cu genunchii îndoiți, brațele înainte.', 'Lungimea: de pe loc, de pe ambele picioare; cu elan, de pe piciorul de bătaie.', 'Măsurăm de la linie până la urma cea mai apropiată de linie.', 'Înălțimea: foarfeca, cu desprindere de pe piciorul mai depărtat.', 'Adâncimea: de pe bancă pe saltea, doar la sală, pe rând.', 'Coarda: mânerele la subsuori, rotită din încheieturi.'] } } },
  { c: 'B', poza: 'arata', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Elan: alergarea dinaintea săriturii.', 'Bătaie: desprinderea de pe sol.', 'Piciorul de bătaie: piciorul de pe care ne desprindem.', 'Foarfeca: săritura în înălțime cu picioarele trecute pe rând.', 'A amortiza: a face aterizarea moale, îndoind genunchii.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'O săritură are patru faze: elanul (dacă există), desprinderea (bătaia), zborul și aterizarea.',
    'Aterizăm moale: întâi pe vârfuri, apoi pe toată talpa, cu genunchii îndoiți și brațele înainte.',
    'De pe loc ne desprindem de pe ambele picioare; după elan, de pe un picior (piciorul de bătaie).',
    'Săritura în lungime se măsoară de la linie până la urma cea mai apropiată de linie.',
    'Înălțimea: procedeul foarfecă – elan din lateral, desprindere de pe piciorul mai depărtat de elastic.',
    'Adâncimea: de pe bancă pe saltea, numai la sală, cu profesorul de față, câte unul.',
    'Coarda potrivită: călcăm pe mijloc, mânerele ajung la subsuori; o rotim din încheieturi.',
    'Jocuri: Șotronul, Elasticul, Cercurile zburătoare.',
  ],
  cuvinte: [
    { cuvant: 'elan', sens: 'alergarea de dinaintea săriturii' },
    { cuvant: 'bătaie', sens: 'desprinderea de pe sol' },
    { cuvant: 'piciorul de bătaie', sens: 'piciorul de pe care ne desprindem' },
    { cuvant: 'foarfeca', sens: 'săritură în înălțime în care picioarele trec pe rând' },
    { cuvant: 'a amortiza', sens: 'a face aterizarea moale, îndoind genunchii' },
  ],
  intrebari: [
    { q: 'Până unde se măsoară săritura în lungime?', r: 'până la urma cea mai apropiată de linie' },
    { q: 'De pe ce picior ne desprindem la foarfecă?', r: 'de pe piciorul mai depărtat de elastic' },
    { q: 'Ai sărit 1 m 27 cm. Câți centimetri sunt?', r: '127 cm' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'În lungime măsurăm până la urma cea mai apropiată de linie. În înălțime folosim foarfeca, cu desprindere de pe piciorul mai depărtat de elastic. În adâncime sărim de pe bancă pe saltea, doar la sală. Aterizăm moale, cu genunchii îndoiți.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Săritura de pe bancă pe saltea este în...', null, 'adâncime', ['lungime', 'înălțime']),
    e('La aterizare, genunchii sunt...', null, 'îndoiți', ['întinși', 'lipiți']),
    e('Alergarea dinaintea săriturii se numește...', null, 'elan', ['aterizare', 'zbor'], 'Elanul sunt pașii de alergare dinaintea desprinderii.'),
    e('La săritura în lungime de pe loc ne desprindem de pe...', null, 'ambele picioare', ['un picior', 'mâini']),
    // mediu
    e('Procedeul foarfecă îl folosim la săritura în...', null, 'înălțime', ['adâncime', 'lungime'], 'La foarfecă, picioarele trec pe rând peste elastic.'),
    e('La foarfecă, elanul vine...', null, 'din lateral', ['din spatele elasticului', 'de nicăieri, sărim de pe loc'], 'Venim cu câțiva pași de elan din lateral, oblic față de elastic.'),
    e('Coarda individuală o rotim din...', null, 'încheieturi', ['umeri', 'genunchi'], 'Coatele stau lângă corp, iar încheieturile rotesc coarda.'),
    e('La Șotron, în pătratele duble aterizăm...', null, 'cu câte un picior în fiecare pătrat', ['pe un singur picior', 'cu ambele picioare într-un pătrat'], 'În pătratele singure sărim pe un picior, în cele duble punem câte un picior în fiecare.'),
    e('La coarda mare, intrăm...', null, 'imediat după ce coarda lovește pământul', ['când coarda e sus, deasupra capului', 'oricând, fără să privim'], 'Intrăm imediat după ce coarda a lovit pământul, ca să avem timp până la următoarea săritură.'),
    // de gândire
    e('Ai sărit 1 m 32 cm. Câți centimetri înseamnă?', 'Ai sărit un metru și treizeci și doi de centimetri. Câți centimetri înseamnă?', 132, [32, 1032], 'Un metru are o sută de centimetri. O sută plus treizeci și doi fac o sută treizeci și doi.'),
    e('Ana a sărit 118 cm, apoi 131 cm. Cu cât a progresat?', 'Ana a sărit o sută optsprezece centimetri, apoi o sută treizeci și unu de centimetri. Cu câți centimetri a progresat?', 13, [23, 249], 'O sută treizeci și unu minus o sută optsprezece fac treisprezece centimetri.'),
    e('La Șotron, piatra e în pătratul 6. Calci în pătratul 6?', 'La Șotron, piatra e în pătratul șase. Calci în pătratul șase?', 'nu, îl sar', ['da, cu ambele picioare', 'da, pe un picior'], 'În pătratul cu piatra nu călcăm: îl sărim.'),
    e('Trei încercări: 115 cm, 109 cm, 112 cm. Ce rezultat se notează?', 'Trei încercări: o sută cincisprezece, o sută nouă și o sută doisprezece centimetri. Ce rezultat se notează?', '115 cm', ['109 cm', '336 cm'], 'Din trei încercări contează cea mai bună, adică cea mai lungă.'),
  ];
}
