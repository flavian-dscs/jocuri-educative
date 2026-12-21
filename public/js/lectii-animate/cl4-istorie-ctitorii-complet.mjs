// Istorie, clasa a IV-a (varianta Completă): Construcții religioase și ctitorii lor, pe larg. Ctitorul, ctitoria, tabloul
// votiv, pisania; ctitorul hotărăște și plătește, meșterii construiesc. Țara Românească: Mircea cel Bătrân – Cozia (1388);
// Neagoe Basarab – Mănăstirea Curtea de Argeș (1517), Învățăturile către fiul său; Antim Ivireanu – venit din Georgia,
// tipograf, Mănăstirea Antim (București); Constantin Brâncoveanu – Hurezi (1690), Palatul Mogoșoaia, stilul brâncovenesc.
// Moldova: Ștefan cel Mare – Putna, Voroneț (1488, ridicată în trei luni și trei săptămâni); Petru Rareș, fiul lui Ștefan –
// Moldovița (1532), Probota, bisericile pictate pe dinafară. Exersăm: potrivim ctitor–ctitorie, ordonăm în timp, calculăm.
// Capcane: ctitorul nu e meșterul; Petru Rareș nu e Ștefan; „brâncovenesc” vine de la un nume. Aplicăm: fișa unei biserici
// vechi din localitate. Clădirile sunt prezentate ca monumente de istorie și artă.
// Varianta De bază: cl4-istorie-ctitorii. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-ctitorii-complet', baza: 'cl4-istorie-ctitorii', titlu: 'Construcții religioase și ctitorii lor', icon: '⛪', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-ctitorii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

// Pornim
const START = [ob('s1', '⛪', 'biserici vechi', 200, 140, 100), ob('s2', '👑', 'cine le-a ridicat?', 430, 140, 100), et('s3', 'monumente de istorie și artă', 312, 290, '#fde68a', 22)];

// Descoperim
const CTITOR = [ob('c1', '👑', 'CTITORUL: hotărăște și plătește', 112, 130, 80), ob('c2', '👷', 'meșterii: construiesc', 312, 130, 80), ob('c3', '⛪', 'CTITORIA: clădirea', 512, 130, 80), et('c4', 'ctitor, meșteri, ctitorie', 312, 290, '#fffbea', 22)];
const SURSE = [ob('v1', '🖼️', 'tabloul votiv: ctitorul cu biserica în mâini', 170, 130, 90), ob('v2', '🪨', 'pisania: cine și când', 460, 130, 90), et('v3', 'așa aflăm cine a ridicat-o', 312, 290, '#bbf7d0', 22)];
const MIRCEA = [ob('a1', '⛪', 'Mircea cel Bătrân: Cozia, 1388', 170, 130, 90), ob('a2', '⛪', 'Neagoe Basarab: Curtea de Argeș, 1517', 460, 130, 90), et('a3', 'Țara Românească', 312, 290, '#fde68a', 23)];
const BRANCO = [ob('b1', '⛪', 'Mănăstirea Hurezi, 1690', 112, 130, 80), ob('b2', '🏛️', 'Palatul Mogoșoaia', 312, 130, 80), ob('b3', '🌿', 'coloane, arcade, flori sculptate', 512, 130, 80), et('b4', 'Constantin Brâncoveanu: stilul brâncovenesc', 312, 290, '#bbf7d0', 20)];
const ANTIM = [ob('n1', '🗺️', 'venit din Georgia', 112, 130, 80), ob('n2', '📚', 'tipograf: cărți în română', 312, 130, 80), ob('n3', '⛪', 'Mănăstirea Antim, București', 512, 130, 80), et('n4', 'Antim Ivireanu', 312, 290, '#fde68a', 23)];
const STEFAN = [ob('m1', '⛪', 'Putna', 170, 130, 90), ob('m2', '💙', 'Voroneț, 1488', 460, 130, 90), et('m3', 'Ștefan cel Mare: zeci de ctitorii', 312, 290, '#bfdbfe', 22)];
const RARES = [ob('r1', '👦', 'Petru Rareș: fiul lui Ștefan', 112, 130, 80), ob('r2', '⛪', 'Moldovița și Probota', 312, 130, 80), ob('r3', '🎨', 'biserici pictate pe dinafară', 512, 130, 80), et('r4', 'Moldova, în vremea lui Petru Rareș', 312, 290, '#bfdbfe', 21)];

// Exersăm
const POTRIV = [et('x1', 'Mircea cel Bătrân', 160, 50, '#ffffff', 18), et('x2', 'Neagoe Basarab', 160, 110, '#ffffff', 18), et('x3', 'Constantin Brâncoveanu', 160, 170, '#ffffff', 18), et('x4', 'Petru Rareș', 160, 230, '#ffffff', 18), et('y1', 'Hurezi', 464, 50, '#fde68a', 18), et('y2', 'Moldovița', 464, 110, '#fde68a', 18), et('y3', 'Cozia', 464, 170, '#fde68a', 18), et('y4', 'Curtea de Argeș', 464, 230, '#fde68a', 18), et('x5', 'potrivim ctitorul cu ctitoria', 312, 310, '#bbf7d0', 21)];
const ORDINE = [et('o1', 'Cozia: 1388', 112, 90, '#ffffff', 19), et('o2', 'Voroneț: 1488', 312, 90, '#ffffff', 19), et('o3', 'Curtea de Argeș: 1517', 512, 90, '#ffffff', 19), et('o4', 'Hurezi: 1690', 312, 170, '#ffffff', 19), et('o5', 'de la cea mai veche la cea mai nouă', 312, 290, '#bbf7d0', 21)];

// Capcane
const CAPCANA = [ob('k1', '👑', 'ctitorul: hotărăște și plătește', 170, 130, 90), ob('k2', '🔨', 'meșterul: construiește', 460, 130, 90), et('k3', 'ctitorul nu e meșterul', 312, 290, '#fecaca', 23)];

// Aplicăm
const FISA = [et('f1', '📋 Biserica veche din localitatea mea', 312, 40, '#fde68a', 21), et('f2', 'Cine este ctitorul?', 312, 100, '#ffffff', 19), et('f3', 'Ce scrie pe pisanie?', 312, 150, '#ffffff', 19), et('f4', 'Este pictat un tablou votiv?', 312, 200, '#ffffff', 19), et('f5', 'Din ce e construită?', 312, 250, '#ffffff', 19), et('f6', 'observ cu respect și notez', 312, 320, '#bbf7d0', 21)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi vizităm biserici și mănăstiri vechi, adevărate monumente de istorie și de artă. Și aflăm cine le-a ridicat și cum știm asta.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Le-au construit chiar domnitorii, cu mâinile lor?' },
  { c: 'B', poza: 'arata', t: 'Nu chiar! Domnitorul sau boierul hotăra să ridice o biserică și plătea pentru ea. El se numea ctitor, iar clădirea era ctitoria lui. Construcția o făceau meșterii: zidari, pietrari, tâmplari și pictori.', s: { obiecte: CTITOR } },
  { c: 'B', q: { text: 'Cine construia efectiv zidurile unei ctitorii?', var: ['meșterii', 'ctitorul, singur', 'cronicarii'], corect: 'meșterii', bine: 'Corect! Ctitorul hotăra și plătea, iar meșterii construiau.', rau: 'Ctitorul hotăra și plătea. Zidurile le construiau meșterii.' }, s: { obiecte: CTITOR } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Cum aflăm cine e ctitorul? Din două surse. Pe un perete din interior este pictat tabloul votiv: ctitorul ține în mâini o biserică mică, chiar ctitoria lui. Iar deasupra ușii, pisania, o piatră cu scris, spune cine a ridicat biserica și când.', s: { obiecte: SURSE } },
  { c: 'B', poza: 'arata', t: 'În Țara Românească, Mircea cel Bătrân a ridicat Mănăstirea Cozia, pe malul Oltului, în anul o mie trei sute optzeci și opt. Neagoe Basarab a construit Mănăstirea Curtea de Argeș, terminată în o mie cinci sute șaptesprezece, cu ziduri sculptate ca o dantelă de piatră. El a scris și o carte de învățături pentru fiul său.', s: { obiecte: MIRCEA } },
  { c: 'B', poza: 'arata', t: 'Antim Ivireanu a venit din Georgia, o țară îndepărtată de lângă Munții Caucaz. A învățat aici limba română și a ajuns un mare om al bisericii. A fost tipograf: a tipărit multe cărți în limba română, dar și în alte limbi. A ridicat Mănăstirea Antim, din București.', s: { obiecte: ANTIM } },
  { c: 'B', q: { text: 'Ce meserie a avut Antim Ivireanu, pe lângă cea de om al bisericii?', var: ['tipograf', 'corăbier', 'arheolog'], corect: 'tipograf', bine: 'Bravo! A tipărit multe cărți în limba română.', rau: 'Antim Ivireanu a fost tipograf: a tipărit cărți.' }, s: { obiecte: ANTIM } },
  { c: 'B', poza: 'arata', t: 'Constantin Brâncoveanu a ridicat biserici și palate într-un stil nou, numit după el stilul brâncovenesc: coloane de piatră, arcade luminoase și flori sculptate. Cea mai mare ctitorie a lui este Mănăstirea Hurezi, începută în o mie șase sute nouăzeci. A ridicat și Palatul Mogoșoaia, lângă București.', s: { obiecte: BRANCO } },
  { c: 'B', q: { text: 'Ce găsim într-o construcție în stil brâncovenesc?', var: ['coloane, arcade și flori sculptate', 'ziduri dacice', 'turnuri de sticlă'], corect: 'coloane, arcade și flori sculptate', bine: 'Corect! Ca la Hurezi și la Mogoșoaia.', rau: 'Stilul brâncovenesc are coloane de piatră, arcade și flori sculptate.' }, s: { obiecte: BRANCO } },
  { c: 'B', poza: 'arata', t: 'În Moldova, Ștefan cel Mare a ridicat zeci de biserici și mănăstiri, printre ele Putna și Voroneț. Pisania de la Voroneț spune că biserica a fost ridicată în anul o mie patru sute optzeci și opt, în doar trei luni și trei săptămâni!', s: { obiecte: STEFAN } },
  { c: 'C', poza: 'bucuros', t: 'Trei luni și trei săptămâni! Meșterii aceia lucrau foarte repede!' },
  { c: 'B', poza: 'arata', t: 'Fiul lui Ștefan, Petru Rareș, a ridicat mănăstirile Moldovița și Probota. Pe vremea lui, multe biserici din Moldova au fost pictate și pe dinafară, ca o carte cu imagini pe ziduri. La Voroneț, pictura de afară are un albastru atât de frumos, încât i se spune albastrul de Voroneț.', s: { obiecte: RARES } },
  { c: 'B', q: { text: 'Cât timp a durat construirea bisericii Voroneț, după pisanie?', var: ['trei luni și trei săptămâni', 'trei ani', 'trei zile'], corect: 'trei luni și trei săptămâni', bine: 'Bravo! Pisania e o sursă scrisă care ne spune asta.', rau: 'Pisania de la Voroneț spune: trei luni și trei săptămâni.' }, s: { obiecte: STEFAN } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum potrivim fiecare ctitor cu ctitoria lui.', s: { obiecte: POTRIV } },
  { c: 'C', poza: 'gandeste', t: 'Mircea, Cozia. Neagoe, Curtea de Argeș. Brâncoveanu, Hurezi. Petru Rareș, Moldovița.' },
  { c: 'B', q: { text: 'Care este ctitoria lui Neagoe Basarab?', var: ['Curtea de Argeș', 'Hurezi', 'Moldovița'], corect: 'Curtea de Argeș', bine: 'Corect! Cu zidurile ei ca o dantelă de piatră.', rau: 'Neagoe Basarab a construit Mănăstirea Curtea de Argeș.' }, s: { obiecte: cu(POTRIV, ['x2', 'y4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum le așezăm în timp, de la cea mai veche la cea mai nouă: Cozia, Voroneț, Curtea de Argeș, Hurezi.', s: { obiecte: ORDINE } },
  { c: 'B', q: { text: 'Câți ani au trecut de la ridicarea Coziei (1388) până la Voroneț (1488)?', rostit: 'Câți ani au trecut de la ridicarea Coziei, în o mie trei sute optzeci și opt, până la Voroneț, în o mie patru sute optzeci și opt?', var: [100, 10, 1000], corect: 100, bine: 'Bravo! O sută de ani, adică un secol.', rau: 'Scădem: o mie patru sute optzeci și opt minus o mie trei sute optzeci și opt fac o sută de ani.' }, s: { obiecte: ORDINE } },
  { c: 'B', q: { text: 'Care este cea mai nouă dintre aceste patru ctitorii?', var: ['Hurezi', 'Cozia', 'Voroneț'], corect: 'Hurezi', bine: 'Corect! Hurezi a fost începută în o mie șase sute nouăzeci.', rau: 'Hurezi are anul cel mai mare, o mie șase sute nouăzeci: este cea mai nouă.' }, s: { obiecte: cu(ORDINE, 'o4', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ctitorul nu este meșterul. Ștefan cel Mare nu a pus cu mâna lui cărămizile la Voroneț. El a hotărât și a plătit, iar meșterii au construit.', s: { obiecte: CAPCANA } },
  { c: 'B', q: { text: 'Ștefan cel Mare este ctitorul Voronețului. Asta înseamnă că:', var: ['a hotărât și a plătit construcția', 'a zidit singur biserica'], corect: 'a hotărât și a plătit construcția', bine: 'Bravo! Ctitorul nu e meșterul.', rau: 'Ctitorul hotărăște și plătește. Meșterii construiesc.' }, s: { obiecte: CAPCANA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Petru Rareș nu este același om cu Ștefan cel Mare. Este fiul lui și a domnit mai târziu. Moldovița este ctitoria lui Petru Rareș, nu a lui Ștefan.', s: { obiecte: RARES } },
  { c: 'B', q: { text: 'Cine a ridicat Mănăstirea Moldovița?', var: ['Petru Rareș', 'Ștefan cel Mare', 'Mircea cel Bătrân'], corect: 'Petru Rareș', bine: 'Corect! Fiul lui Ștefan cel Mare.', rau: 'Moldovița este ctitoria lui Petru Rareș, fiul lui Ștefan cel Mare.' }, s: { obiecte: RARES } },
  { c: 'B', poza: 'arata', t: 'Și a treia: Mănăstirea Antim și stilul brâncovenesc au nume de oameni. Mănăstirea Antim poartă numele ctitorului ei, Antim Ivireanu, iar stilul brâncovenesc, numele lui Constantin Brâncoveanu.', s: { obiecte: cu(ANTIM, 'n3', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Mergi, cu familia sau cu clasa, la o biserică veche din localitatea ta. Caută pisania și tabloul votiv și completează fișa: cine e ctitorul, ce scrie pe pisanie și din ce e construită.', s: { obiecte: FISA } },
  { c: 'C', poza: 'bucuros', t: 'Pe pisania bisericii din satul bunicilor scrie un an foarte vechi. O să-l notez și o să calculez câți ani are biserica!' },
  { c: 'B', q: { text: 'Unde cauți, de obicei, pisania unei biserici?', var: ['deasupra ușii de la intrare', 'în clopotniță, sub clopot', 'pe acoperiș'], corect: 'deasupra ușii de la intrare', bine: 'Foarte bine! Pisania stă de obicei deasupra intrării.', rau: 'Pisania este, de obicei, deasupra ușii de la intrare.' }, s: { obiecte: FISA } },
  { c: 'B', poza: 'arata', t: 'Într-o biserică veche intri liniștit și cu respect, pentru oamenii care se roagă acolo. Nu atingi picturile și întrebi înainte să faci fotografii.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre construcțiile religioase și ctitorii lor.', s: { obiecte: [], card: { titlu: '⭐ Construcții religioase și ctitorii lor', randuri: ['Ctitorul hotărăște și plătește; meșterii construiesc.', 'Tabloul votiv și pisania ne spun cine a ridicat biserica.', 'Mircea: Cozia. Neagoe Basarab: Curtea de Argeș. Brâncoveanu: Hurezi.', 'Antim Ivireanu: venit din Georgia, tipograf, Mănăstirea Antim.', 'Ștefan cel Mare: Putna, Voroneț. Petru Rareș: Moldovița, Probota.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ctitorii au lăsat biserici și mănăstiri care sunt azi monumente de istorie și artă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește cel care ridică o biserică sau o mănăstire?', null, 'ctitor', ['cronicar', 'tipograf'], 'Cel care ridică o biserică se numește ctitor.'),
    b('Cine a ridicat Mănăstirea Cozia?', null, 'Mircea cel Bătrân', ['Petru Rareș', 'Antim Ivireanu'], 'Cozia este ctitoria lui Mircea cel Bătrân.'),
    b('Cine a ridicat Mănăstirea Putna?', null, 'Ștefan cel Mare', ['Neagoe Basarab', 'Constantin Brâncoveanu'], 'Putna este ctitoria lui Ștefan cel Mare.'),
    // mediu
    e('Ce palat a ridicat Constantin Brâncoveanu lângă București?', null, 'Palatul Mogoșoaia', ['Castelul Bran', 'Castelul Peleș'], 'Palatul Mogoșoaia este în stil brâncovenesc.'),
    e('Ce a scris Neagoe Basarab pentru fiul său?', null, 'o carte de învățături', ['o hartă', 'o cronică a Moldovei'], 'Neagoe Basarab a scris învățături pentru fiul său.'),
    e('Ce culoare a făcut faimoasă biserica Voroneț?', null, 'albastrul', ['verdele', 'galbenul'], 'I se spune albastrul de Voroneț.'),
    // de gândire
    e('Pisania spune că o biserică a fost ridicată în 1700. Câți ani avea în 1800?', 'Pisania spune că o biserică a fost ridicată în o mie șapte sute. Câți ani avea în o mie opt sute?', 100, [10, 1000], 'O mie opt sute minus o mie șapte sute fac o sută de ani.'),
    e('De ce se numește stilul „brâncovenesc”?', null, 'după Constantin Brâncoveanu', ['după un râu', 'după un oraș din Italia'], 'Stilul poartă numele lui Constantin Brâncoveanu.'),
  ];
}
