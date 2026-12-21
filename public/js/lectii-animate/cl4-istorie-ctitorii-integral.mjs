// Istorie, clasa a IV-a (varianta Integrală): Construcții religioase și ctitorii lor — toată lecția de la școală, spusă
// concis. Ce știm deja: voievozii (Mircea cel Bătrân, Ștefan cel Mare), pisania, monumentele istorice. Ctitor și ctitorie:
// ctitorul hotărăște și plătește (domn, boier, sau sătenii împreună), meșterii construiesc (zidari, pietrari, tâmplari,
// zugravi); de ce ridicau ctitorii (credință, mulțumire, amintire); mănăstirile – locuri de învățătură (școli, cărți copiate
// și tipărite). Cum aflăm ctitorul: pisania, tabloul votiv, documentele de danie. Țara Românească: Mircea cel Bătrân – Cozia
// (1388, pe Olt); Neagoe Basarab – Mănăstirea Curtea de Argeș (1517), Învățăturile către fiul său; legenda Meșterului
// Manole; Constantin Brâncoveanu – Hurezi (1690), Palatul Mogoșoaia, stilul brâncovenesc; Antim Ivireanu – din Georgia,
// tipograf, Mănăstirea Antim (București). Moldova: Ștefan cel Mare – Putna (prima mare ctitorie), Voroneț (1488, trei luni
// și trei săptămâni); Petru Rareș, fiul lui – Probota, Moldovița (1532), bisericile pictate pe dinafară; boieri ctitori
// (Humor). Exersăm: potrivim, ordonăm în timp, calculăm. Capcane: ctitorul nu e meșterul; Petru Rareș nu e Ștefan; Manole e
// o legendă; „brâncovenesc” vine de la un nume. Aplicăm: fișa bisericii vechi din localitate; cum ne purtăm. Clădirile
// sunt prezentate ca monumente de istorie și artă. Varianta De bază: cl4-istorie-ctitorii. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-ctitorii-integral', baza: 'cl4-istorie-ctitorii', titlu: 'Construcții religioase și ctitorii lor', icon: '⛪', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-ctitorii'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ctitor și ctitorie', 'Cum aflăm cine e ctitorul', 'Ctitori din Țara Românească', 'Ctitori din Moldova', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

// Pornim și Ce știm deja
const START = [ob('s1', '⛪', 'biserici și mănăstiri vechi', 200, 140, 100), ob('s2', '👑', 'cine le-a ridicat?', 430, 140, 100), et('s3', 'monumente de istorie și artă', 312, 290, '#fde68a', 22)];
const STIM = [ob('w1', '👑', 'Mircea cel Bătrân', 112, 130, 80), ob('w2', '👑', 'Ștefan cel Mare', 312, 130, 80), ob('w3', '🪨', 'pisania', 512, 130, 80), et('w4', 'ce știm deja', 312, 290, '#fffbea', 22)];

// Ctitor și ctitorie
const CTITOR = [ob('c1', '👑', 'CTITORUL: hotărăște și plătește', 112, 130, 80), ob('c2', '👷', 'meșterii: construiesc', 312, 130, 80), ob('c3', '⛪', 'CTITORIA: clădirea', 512, 130, 80), et('c4', 'ctitor, meșteri, ctitorie', 312, 290, '#fffbea', 22)];
const MESTERI = [ob('m1', '🧱', 'zidari', 90, 130, 70), ob('m2', '🪨', 'pietrari', 236, 130, 70), ob('m3', '🪵', 'tâmplari', 388, 130, 70), ob('m4', '🎨', 'zugravi: pictori', 535, 130, 70), et('m5', 'meșterii unei ctitorii', 312, 290, '#fde68a', 22)];
const DECE = [ob('d1', '🙏', 'din credință', 112, 130, 80), ob('d2', '🏆', 'mulțumire după o victorie', 312, 130, 80), ob('d3', '📜', 'ca să fie pomenit', 512, 130, 80), et('d4', 'de ce ridicau ctitorii biserici', 312, 290, '#fffbea', 21)];
const CULTURA = [ob('u1', '📚', 'școli', 112, 130, 80), ob('u2', '✍️', 'cărți copiate de mână', 312, 130, 80), ob('u3', '🖨️', 'tipografii', 512, 130, 80), et('u4', 'mănăstirile: locuri de învățătură', 312, 290, '#bbf7d0', 21)];

// Cum aflăm cine e ctitorul
const SURSE = [ob('v1', '🪨', 'pisania: cine și când', 112, 130, 80), ob('v2', '🖼️', 'tabloul votiv', 312, 130, 80), ob('v3', '📜', 'documente de danie', 512, 130, 80), et('v4', 'așa aflăm cine a ridicat biserica', 312, 290, '#bbf7d0', 21)];
const VOTIV = [ob('t1', '👑', 'ctitorul și familia lui', 170, 130, 90), ob('t2', '⛪', 'biserica mică, ținută în mâini', 460, 130, 90), et('t3', 'TABLOUL VOTIV: pictat pe un perete din interior', 312, 290, '#fde68a', 19)];

// Țara Românească
const MIRCEA = [ob('a1', '⛪', 'Mircea cel Bătrân: Cozia, 1388', 170, 130, 90), ob('a2', '⛪', 'Neagoe Basarab: Curtea de Argeș, 1517', 460, 130, 90), et('a3', 'Țara Românească', 312, 290, '#fde68a', 23)];
const NEAGOE = [ob('g1', '🪨', 'ziduri ca o dantelă de piatră', 112, 130, 80), ob('g2', '📖', 'învățături pentru fiul său', 312, 130, 80), ob('g3', '🎭', 'legenda Meșterului Manole', 512, 130, 80), et('g4', 'Neagoe Basarab și Mănăstirea Curtea de Argeș', 312, 290, '#fffbea', 19)];
const BRANCO = [ob('b1', '⛪', 'Mănăstirea Hurezi, 1690', 112, 130, 80), ob('b2', '🏛️', 'Palatul Mogoșoaia', 312, 130, 80), ob('b3', '🌿', 'coloane, arcade, flori sculptate', 512, 130, 80), et('b4', 'Constantin Brâncoveanu: stilul brâncovenesc', 312, 290, '#bbf7d0', 20)];
const ANTIM = [ob('n1', '🗺️', 'venit din Georgia', 112, 130, 80), ob('n2', '📚', 'tipograf: cărți în română', 312, 130, 80), ob('n3', '⛪', 'Mănăstirea Antim, București', 512, 130, 80), et('n4', 'Antim Ivireanu', 312, 290, '#fde68a', 23)];

// Moldova
const STEFAN = [ob('p1', '⛪', 'Putna: prima mare ctitorie', 170, 130, 90), ob('p2', '💙', 'Voroneț, 1488', 460, 130, 90), et('p3', 'Ștefan cel Mare: zeci de ctitorii', 312, 290, '#bfdbfe', 22)];
const RARES = [ob('r1', '👦', 'Petru Rareș: fiul lui Ștefan', 112, 130, 80), ob('r2', '⛪', 'Probota și Moldovița', 312, 130, 80), ob('r3', '🎨', 'biserici pictate pe dinafară', 512, 130, 80), et('r4', 'Moldova, în vremea lui Petru Rareș', 312, 290, '#bfdbfe', 21)];
const BOIERI = [ob('h1', '⛪', 'Humor: ridicată de un boier', 170, 130, 90), ob('h2', '🏘️', 'biserica satului: ridicată de săteni', 460, 130, 90), et('h3', 'ctitori au fost și boierii, și sătenii', 312, 290, '#fffbea', 20)];

// Exersăm
const POTRIV = [et('x1', 'Mircea cel Bătrân', 160, 50, '#ffffff', 18), et('x2', 'Neagoe Basarab', 160, 110, '#ffffff', 18), et('x3', 'Constantin Brâncoveanu', 160, 170, '#ffffff', 18), et('x4', 'Petru Rareș', 160, 230, '#ffffff', 18), et('y1', 'Hurezi', 464, 50, '#fde68a', 18), et('y2', 'Moldovița', 464, 110, '#fde68a', 18), et('y3', 'Cozia', 464, 170, '#fde68a', 18), et('y4', 'Curtea de Argeș', 464, 230, '#fde68a', 18), et('x5', 'potrivim ctitorul cu ctitoria', 312, 310, '#bbf7d0', 21)];
const ORDINE = [et('o1', 'Cozia: 1388', 112, 70, '#ffffff', 19), et('o2', 'Voroneț: 1488', 312, 70, '#ffffff', 19), et('o3', 'Curtea de Argeș: 1517', 512, 70, '#ffffff', 19), et('o4', 'Moldovița: 1532', 200, 150, '#ffffff', 19), et('o5', 'Hurezi: 1690', 424, 150, '#ffffff', 19), et('o6', 'de la cea mai veche la cea mai nouă', 312, 290, '#bbf7d0', 21)];

// Capcane și Aplicăm
const CAPCANA = [ob('k1', '👑', 'ctitorul: hotărăște și plătește', 170, 130, 90), ob('k2', '🔨', 'meșterul: construiește', 460, 130, 90), et('k3', 'ctitorul nu e meșterul', 312, 290, '#fecaca', 23)];
const LEGENDA = [ob('l1', '🎭', 'Meșterul Manole: legendă', 170, 130, 90), ob('l2', '📜', 'Neagoe Basarab: ctitor adevărat', 460, 130, 90), et('l3', 'legenda nu e istorie', 312, 290, '#fecaca', 23)];
const FISA_B = [et('f1', '📋 Biserica veche din localitatea mea', 312, 40, '#fde68a', 21), et('f2', 'Cine este ctitorul?', 312, 100, '#ffffff', 19), et('f3', 'Ce scrie pe pisanie?', 312, 150, '#ffffff', 19), et('f4', 'Este pictat un tablou votiv?', 312, 200, '#ffffff', 19), et('f5', 'Din ce e construită?', 312, 250, '#ffffff', 19), et('f6', 'observ cu respect și notez', 312, 320, '#bbf7d0', 21)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre construcțiile religioase și ctitorii lor. Vizităm biserici și mănăstiri vechi, adevărate monumente de istorie și de artă, și aflăm cine le-a ridicat și cum știm asta.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Le-au construit chiar domnitorii, cu mâinile lor?' },
  { c: 'B', poza: 'arata', t: 'Vom vedea că nu chiar! Dar mai întâi ne amintim câteva lucruri pe care le știm deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Am învățat despre voievozi, cum au fost Mircea cel Bătrân, în Țara Românească, și Ștefan cel Mare, în Moldova. Știm și că deasupra ușii multor biserici vechi este o piatră cu scris, numită pisanie.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Ce este pisania?', var: ['o piatră cu scris deasupra ușii bisericii', 'un fel de clopot', 'o carte de povești'], corect: 'o piatră cu scris deasupra ușii bisericii', bine: 'Corect! Pisania este o sursă scrisă, săpată în piatră.', rau: 'Pisania este piatra cu scris de deasupra ușii unei biserici vechi.' }, s: { obiecte: cu(STIM, 'w3', { lumina: true }) } },

  // Ctitor și ctitorie
  { cap: 2, c: 'B', poza: 'arata', t: 'Cel care hotăra să ridice o biserică sau o mănăstire și plătea pentru ea se numea ctitor. Clădirea ridicată era ctitoria lui. Ctitorii erau domni, boieri sau chiar toți oamenii unui sat, împreună.', s: { obiecte: CTITOR } },
  { c: 'B', poza: 'arata', t: 'Construcția o făceau meșterii: zidarii, pietrarii care sculptau piatra, tâmplarii și zugravii, adică pictorii care acopereau pereții cu picturi.', s: { obiecte: MESTERI } },
  { c: 'B', q: { text: 'Cine construia efectiv zidurile unei ctitorii?', var: ['meșterii', 'ctitorul, singur', 'cronicarii'], corect: 'meșterii', bine: 'Corect! Ctitorul hotăra și plătea, iar meșterii construiau.', rau: 'Ctitorul hotăra și plătea. Zidurile le construiau meșterii.' }, s: { obiecte: CTITOR } },
  { c: 'B', poza: 'arata', t: 'De ce ridicau ctitorii biserici? Din credință, pentru a mulțumi după o victorie sau un necaz trecut, și ca numele lor să fie pomenit și după ce nu mai sunt. Mulți domni au fost așezați spre odihna de veci chiar în ctitoriile lor.', s: { obiecte: DECE } },
  { c: 'B', poza: 'arata', t: 'Mănăstirile erau și locuri de învățătură. Acolo erau școli, călugării copiau de mână cărți frumos împodobite, iar mai târziu s-au deschis tipografii, unde se tipăreau cărți.', s: { obiecte: CULTURA } },
  { c: 'B', q: { text: 'Ce se mai făcea, pe vremuri, în mănăstiri?', var: ['se copiau și se tipăreau cărți', 'se construiau corăbii', 'se băteau monede romane'], corect: 'se copiau și se tipăreau cărți', bine: 'Bravo! Mănăstirile erau locuri de cultură.', rau: 'În mănăstiri erau școli, se copiau cărți de mână și, mai târziu, se tipăreau cărți.' }, s: { obiecte: CULTURA } },

  // Cum aflăm cine e ctitorul
  { cap: 3, c: 'B', poza: 'arata', t: 'Cum aflăm cine e ctitorul? Din trei feluri de surse. Pisania spune cine a ridicat biserica și când. Tabloul votiv îl arată pe ctitor pictat. Iar documentele vechi arată ce sate sau pământuri a dăruit ctitorul mănăstirii.', s: { obiecte: SURSE } },
  { c: 'B', poza: 'arata', t: 'Tabloul votiv este pictat pe un perete din interior. Ctitorul apare acolo cu familia lui și ține în mâini o biserică mică, chiar ctitoria lui. Din el aflăm și cum se îmbrăcau domnii și doamnele de atunci.', s: { obiecte: VOTIV } },
  { c: 'B', q: { text: 'Unde este pictat tabloul votiv?', var: ['pe un perete din interiorul bisericii', 'pe acoperiș', 'pe o monedă'], corect: 'pe un perete din interiorul bisericii', bine: 'Corect! Îl cauți înăuntru, pe perete.', rau: 'Tabloul votiv este pictat pe un perete din interiorul bisericii.' }, s: { obiecte: VOTIV } },
  { c: 'B', q: { text: 'Ce ține ctitorul în mâini, în tabloul votiv?', var: ['o biserică mică, chiar ctitoria lui', 'o sabie', 'o hartă'], corect: 'o biserică mică, chiar ctitoria lui', bine: 'Corect! Așa recunoaștem ctitorul în pictură.', rau: 'În tabloul votiv, ctitorul ține în mâini o biserică mică: chiar ctitoria lui.' }, s: { obiecte: VOTIV } },

  // Ctitori din Țara Românească
  { cap: 4, c: 'B', poza: 'arata', t: 'În Țara Românească, Mircea cel Bătrân a ridicat Mănăstirea Cozia, pe malul Oltului, în anul o mie trei sute optzeci și opt. Acolo se află și mormântul lui.', s: { obiecte: MIRCEA } },
  { c: 'B', poza: 'arata', t: 'Neagoe Basarab a construit Mănăstirea Curtea de Argeș, terminată în o mie cinci sute șaptesprezece, cu ziduri sculptate ca o dantelă de piatră. El a scris și o carte de învățături pentru fiul său, despre cum să fie un conducător bun și drept.', s: { obiecte: NEAGOE } },
  { c: 'C', poza: 'gandeste', t: 'Am citit balada Monastirea Argeșului, cu Meșterul Manole! Deci el a construit-o?' },
  { c: 'B', poza: 'arata', t: 'Meșterul Manole este personajul unei legende, nu un om despre care avem documente. Legenda a fost inventată de popor, ca să arate cât de greu și de prețios a fost să se ridice o clădire atât de frumoasă.', s: { obiecte: LEGENDA } },
  { c: 'B', poza: 'arata', t: 'Constantin Brâncoveanu a ridicat biserici și palate într-un stil nou, numit după el stilul brâncovenesc: coloane de piatră, arcade luminoase și flori sculptate. Cea mai mare ctitorie a lui este Mănăstirea Hurezi, începută în o mie șase sute nouăzeci. A ridicat și Palatul Mogoșoaia, lângă București.', s: { obiecte: BRANCO } },
  { c: 'B', poza: 'arata', t: 'Antim Ivireanu a venit din Georgia, o țară îndepărtată de lângă Munții Caucaz. A învățat aici limba română și a ajuns un mare om al bisericii. A fost tipograf: a tipărit multe cărți în limba română, dar și în alte limbi. A ridicat Mănăstirea Antim, din București.', s: { obiecte: ANTIM } },
  { c: 'B', q: { text: 'Cine a ridicat Mănăstirea Cozia?', var: ['Mircea cel Bătrân', 'Petru Rareș', 'Antim Ivireanu'], corect: 'Mircea cel Bătrân', bine: 'Bravo! Cozia, pe malul Oltului, în o mie trei sute optzeci și opt.', rau: 'Cozia este ctitoria lui Mircea cel Bătrân.' }, s: { obiecte: MIRCEA } },
  { c: 'B', q: { text: 'Ce găsim într-o construcție în stil brâncovenesc?', var: ['coloane, arcade și flori sculptate', 'ziduri dacice', 'turnuri de sticlă'], corect: 'coloane, arcade și flori sculptate', bine: 'Corect! Ca la Hurezi și la Mogoșoaia.', rau: 'Stilul brâncovenesc are coloane de piatră, arcade și flori sculptate.' }, s: { obiecte: BRANCO } },
  { c: 'B', q: { text: 'Ce meserie a avut Antim Ivireanu, pe lângă cea de om al bisericii?', var: ['tipograf', 'corăbier', 'arheolog'], corect: 'tipograf', bine: 'Bravo! A tipărit multe cărți în limba română.', rau: 'Antim Ivireanu a fost tipograf: a tipărit cărți.' }, s: { obiecte: ANTIM } },

  // Ctitori din Moldova
  { cap: 5, c: 'B', poza: 'arata', t: 'În Moldova, Ștefan cel Mare a ridicat zeci de biserici și mănăstiri. Prima lui mare ctitorie este Mănăstirea Putna, unde se află și mormântul lui. Se spune că după multe dintre luptele câștigate a ridicat câte o biserică.', s: { obiecte: STEFAN } },
  { c: 'B', poza: 'arata', t: 'Pisania de la Voroneț spune că biserica a fost ridicată în anul o mie patru sute optzeci și opt, în doar trei luni și trei săptămâni!', s: { obiecte: cu(STEFAN, 'p2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Trei luni și trei săptămâni! Meșterii aceia lucrau foarte repede!' },
  { c: 'B', poza: 'arata', t: 'Fiul lui Ștefan, Petru Rareș, a ridicat mănăstirile Probota și Moldovița. În vremea lui, multe biserici din Moldova au fost pictate și pe dinafară, ca o carte cu imagini pe ziduri. La Voroneț, pictura de afară are un albastru atât de frumos, încât i se spune albastrul de Voroneț.', s: { obiecte: RARES } },
  { c: 'B', poza: 'arata', t: 'Nu doar domnii au fost ctitori. Mănăstirea Humor a fost ridicată de un mare boier al lui Petru Rareș. Iar multe biserici de sat au fost ridicate de săteni, împreună: toți erau ctitori.', s: { obiecte: BOIERI } },
  { c: 'B', q: { text: 'Cât timp a durat construirea bisericii Voroneț, după pisanie?', var: ['trei luni și trei săptămâni', 'trei ani', 'trei zile'], corect: 'trei luni și trei săptămâni', bine: 'Bravo! Pisania e o sursă scrisă care ne spune asta.', rau: 'Pisania de la Voroneț spune: trei luni și trei săptămâni.' }, s: { obiecte: STEFAN } },
  { c: 'B', q: { text: 'Ce au de deosebit multe biserici din Moldova, din vremea lui Petru Rareș?', var: ['sunt pictate și pe dinafară', 'sunt făcute din sticlă', 'nu au uși'], corect: 'sunt pictate și pe dinafară', bine: 'Corect! Ca o carte cu imagini pe ziduri.', rau: 'Multe biserici din Moldova sunt pictate și pe pereții de afară.' }, s: { obiecte: RARES } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum potrivim fiecare ctitor cu ctitoria lui.', s: { obiecte: POTRIV } },
  { c: 'C', poza: 'gandeste', t: 'Mircea, Cozia. Neagoe, Curtea de Argeș. Brâncoveanu, Hurezi. Petru Rareș, Moldovița.' },
  { c: 'B', q: { text: 'Care este ctitoria lui Neagoe Basarab?', var: ['Curtea de Argeș', 'Hurezi', 'Moldovița'], corect: 'Curtea de Argeș', bine: 'Corect! Cu zidurile ei ca o dantelă de piatră.', rau: 'Neagoe Basarab a construit Mănăstirea Curtea de Argeș.' }, s: { obiecte: cu(POTRIV, ['x2', 'y4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum le așezăm în timp, de la cea mai veche la cea mai nouă: Cozia, Voroneț, Curtea de Argeș, Moldovița, Hurezi.', s: { obiecte: ORDINE } },
  { c: 'B', q: { text: 'Câți ani au trecut de la ridicarea Coziei (1388) până la Voroneț (1488)?', rostit: 'Câți ani au trecut de la ridicarea Coziei, în o mie trei sute optzeci și opt, până la Voroneț, în o mie patru sute optzeci și opt?', var: [100, 10, 1000], corect: 100, bine: 'Bravo! O sută de ani, adică un secol.', rau: 'Scădem: o mie patru sute optzeci și opt minus o mie trei sute optzeci și opt fac o sută de ani.' }, s: { obiecte: ORDINE } },
  { c: 'B', q: { text: 'Care este cea mai nouă dintre aceste ctitorii?', var: ['Hurezi', 'Cozia', 'Voroneț'], corect: 'Hurezi', bine: 'Corect! Hurezi a fost începută în o mie șase sute nouăzeci.', rau: 'Hurezi are anul cel mai mare, o mie șase sute nouăzeci: este cea mai nouă.' }, s: { obiecte: cu(ORDINE, 'o5', { lumina: true }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: ctitorul nu este meșterul. Ștefan cel Mare nu a pus cu mâna lui pietrele la Voroneț. El a hotărât și a plătit, iar meșterii au construit.', s: { obiecte: CAPCANA } },
  { c: 'B', q: { text: 'Ștefan cel Mare este ctitorul Voronețului. Asta înseamnă că:', var: ['a hotărât și a plătit construcția', 'a zidit singur biserica'], corect: 'a hotărât și a plătit construcția', bine: 'Bravo! Ctitorul nu e meșterul.', rau: 'Ctitorul hotărăște și plătește. Meșterii construiesc.' }, s: { obiecte: CAPCANA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Petru Rareș nu este același om cu Ștefan cel Mare. Este fiul lui și a domnit mai târziu. Moldovița este ctitoria lui Petru Rareș, nu a lui Ștefan.', s: { obiecte: RARES } },
  { c: 'B', q: { text: 'Cine a ridicat Mănăstirea Moldovița?', var: ['Petru Rareș', 'Ștefan cel Mare', 'Mircea cel Bătrân'], corect: 'Petru Rareș', bine: 'Corect! Fiul lui Ștefan cel Mare.', rau: 'Moldovița este ctitoria lui Petru Rareș, fiul lui Ștefan cel Mare.' }, s: { obiecte: RARES } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Meșterul Manole este un personaj de legendă, iar ctitorul adevărat al Mănăstirii Curtea de Argeș este Neagoe Basarab. Și încă una: stilul brâncovenesc și Mănăstirea Antim poartă numele unor oameni, Constantin Brâncoveanu și Antim Ivireanu.', s: { obiecte: LEGENDA } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Mergi, cu familia sau cu clasa, la o biserică veche din localitatea ta. Caută pisania și tabloul votiv și completează fișa: cine e ctitorul, ce scrie pe pisanie și din ce e construită.', s: { obiecte: FISA_B } },
  { c: 'C', poza: 'bucuros', t: 'Pe pisania bisericii din satul bunicilor scrie un an foarte vechi. O să-l notez și o să calculez câți ani are biserica!' },
  { c: 'B', q: { text: 'Unde cauți, de obicei, pisania unei biserici?', var: ['deasupra ușii de la intrare', 'în clopotniță, sub clopot', 'pe acoperiș'], corect: 'deasupra ușii de la intrare', bine: 'Foarte bine! Pisania stă de obicei deasupra intrării.', rau: 'Pisania este, de obicei, deasupra ușii de la intrare.' }, s: { obiecte: FISA_B } },
  { c: 'B', poza: 'arata', t: 'Într-o biserică veche intri liniștit și cu respect, pentru oamenii care se roagă acolo. Nu atingi picturile și întrebi înainte să faci fotografii.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre construcțiile religioase și ctitorii lor.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Ctitorul hotărăște și plătește; meșterii construiesc; clădirea e ctitoria.', 'Pisania, tabloul votiv și documentele ne spun cine e ctitorul.', 'Mircea cel Bătrân: Cozia (1388). Neagoe Basarab: Curtea de Argeș (1517).', 'Brâncoveanu: Hurezi, Mogoșoaia, stilul brâncovenesc.', 'Antim Ivireanu: venit din Georgia, tipograf, Mănăstirea Antim.', 'Ștefan cel Mare: Putna, Voroneț (1488). Petru Rareș: Probota, Moldovița.', 'Mănăstirile erau și locuri de învățătură: școli și cărți.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['ctitor: cel care ridică și plătește o biserică', 'ctitorie: clădirea ridicată de ctitor', 'pisanie: piatra cu scris de deasupra ușii', 'tablou votiv: pictura cu ctitorul și biserica în mâini', 'zugrav: pictor de biserici', 'tipograf: cel care tipărește cărți'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Ctitorul este cel care hotărăște și plătește ridicarea unei biserici sau a unei mănăstiri; clădirea este ctitoria lui.',
    'Meșterii (zidari, pietrari, tâmplari, zugravi) construiau și împodobeau ctitoria.',
    'Aflăm cine e ctitorul din pisanie, din tabloul votiv și din documentele vechi.',
    'Țara Românească: Mircea cel Bătrân – Cozia; Neagoe Basarab – Curtea de Argeș; Constantin Brâncoveanu – Hurezi; Antim Ivireanu – Mănăstirea Antim.',
    'Moldova: Ștefan cel Mare – Putna, Voroneț; Petru Rareș – Probota, Moldovița, biserici pictate pe dinafară.',
    'Mănăstirile au fost și locuri de învățătură: școli, cărți copiate și tipărite.',
    'Bisericile vechi sunt monumente de istorie și artă; le vizităm cu respect.',
  ],
  cuvinte: [
    { cuvant: 'ctitor', sens: 'cel care ridică și plătește o biserică sau o mănăstire' },
    { cuvant: 'ctitorie', sens: 'biserica sau mănăstirea ridicată de un ctitor' },
    { cuvant: 'pisanie', sens: 'piatra cu scris de deasupra ușii unei biserici' },
    { cuvant: 'tablou votiv', sens: 'pictura în care ctitorul ține în mâini biserica' },
    { cuvant: 'zugrav', sens: 'pictor de biserici' },
    { cuvant: 'tipograf', sens: 'cel care tipărește cărți' },
  ],
  intrebari: [
    { q: 'Cine este ctitorul unei biserici?', r: 'Cel care a hotărât și a plătit ridicarea ei.' },
    { q: 'Ce ctitorii au ridicat Ștefan cel Mare și Petru Rareș?', r: 'Ștefan: Putna, Voroneț. Petru Rareș: Probota, Moldovița.' },
    { q: 'Ce este stilul brâncovenesc?', r: 'Stilul construcțiilor lui Constantin Brâncoveanu: coloane, arcade, flori sculptate.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ctitorii au lăsat biserici și mănăstiri care sunt azi monumente de istorie și artă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cum se numește cel care ridică o biserică sau o mănăstire?', null, 'ctitor', ['cronicar', 'tipograf'], 'Cel care ridică o biserică se numește ctitor.'),
    e('Cine a ridicat Mănăstirea Cozia?', null, 'Mircea cel Bătrân', ['Petru Rareș', 'Antim Ivireanu'], 'Cozia este ctitoria lui Mircea cel Bătrân.'),
    e('Cine a ridicat Mănăstirea Putna?', null, 'Ștefan cel Mare', ['Neagoe Basarab', 'Constantin Brâncoveanu'], 'Putna este ctitoria lui Ștefan cel Mare.'),
    e('Cum se numesc pictorii care pictau bisericile?', null, 'zugravi', ['pietrari', 'tâmplari'], 'Zugravii acopereau pereții cu picturi.'),
    // mediu
    e('Ce palat a ridicat Constantin Brâncoveanu lângă București?', null, 'Palatul Mogoșoaia', ['Castelul Bran', 'Castelul Peleș'], 'Palatul Mogoșoaia este în stil brâncovenesc.'),
    e('Ce a scris Neagoe Basarab pentru fiul său?', null, 'o carte de învățături', ['o hartă', 'o cronică a Moldovei'], 'Neagoe Basarab a scris învățături pentru fiul său.'),
    e('Ce culoare a făcut faimoasă biserica Voroneț?', null, 'albastrul', ['verdele', 'galbenul'], 'I se spune albastrul de Voroneț.'),
    e('Din ce țară a venit Antim Ivireanu?', null, 'Georgia', ['Grecia', 'Italia'], 'Antim Ivireanu a venit din Georgia, de lângă Munții Caucaz.'),
    e('Pe malul cărui râu se află Mănăstirea Cozia?', null, 'Olt', ['Prut', 'Siret'], 'Cozia este pe malul Oltului.'),
    e('În tabloul votiv, ctitorul ține în mâini:', null, 'o biserică mică', ['o sabie', 'o carte de joc'], 'Biserica mică din mâinile lui este chiar ctitoria.'),
    // de gândire
    e('Pisania spune că o biserică a fost ridicată în 1700. Câți ani avea în 1800?', 'Pisania spune că o biserică a fost ridicată în o mie șapte sute. Câți ani avea în o mie opt sute?', 100, [10, 1000], 'O mie opt sute minus o mie șapte sute fac o sută de ani.'),
    e('De ce se numește stilul „brâncovenesc”?', 'De ce se numește stilul brâncovenesc?', 'după Constantin Brâncoveanu', ['după un râu', 'după un oraș din Italia'], 'Stilul poartă numele lui Constantin Brâncoveanu.'),
    e('Meșterul Manole este:', null, 'un personaj de legendă', ['ctitorul Mănăstirii Curtea de Argeș', 'un domn al Moldovei'], 'Ctitorul Mănăstirii Curtea de Argeș este Neagoe Basarab.'),
    e('Care ctitorie e mai veche: Cozia sau Hurezi?', null, 'Cozia', ['Hurezi'], 'Cozia: o mie trei sute optzeci și opt. Hurezi: o mie șase sute nouăzeci.'),
  ];
}
