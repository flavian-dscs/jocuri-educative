// Științe ale naturii, clasa a III-a (varianta Completă): Cum reacționează plantele la schimbările mediului – factorii
// de mediu (lumina, apa, căldura, aerul, solul) și ce parte a plantei îi simte; lumina (creșterea spre lumină,
// clorofila care se formează doar la lumină, florile care se deschid și se închid, floarea-soarelui, plante de soare
// și plante de umbră); apa (ofilirea, rădăcinile care caută apa, cactusul și nufărul); căldura și anotimpurile
// (mugurii, ghiocelul cu bulb, culorile frunzelor toamna, bradul mereu verde, repausul de iarnă); atingerea (mimoza,
// plantele agățătoare); solul (afânat, cu humus); exersăm (mușcata ofilită, ghiveciul rotit); capcanele (prea multă
// apă putrezește rădăcinile, planta lungă din întuneric e slabă, copacul golaș iarna e viu); aplicăm: experimentul
// sigur cu fasolea în cutia cu o gaură (predicție, un singur lucru schimbat, concluzie). Profesor: Labo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-plantele-reactioneaza-complet', baza: 'cl3-plantele-reactioneaza', titlu: 'Cum reacționează plantele: lumină, apă, sol', icon: '🌻', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-reactii-plante'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const SIMTURI = [
  ob('s0', '🌱', '', 200, 200, 190),
  et('s1', 'frunzele, vârful: simt lumina', 460, 80, '#fef3c7', 20),
  et('s2', 'mugurii: simt căldura și frigul', 460, 180, '#fecdd3', 20),
  et('s3', 'rădăcinile: simt apa și solul', 460, 280, '#e7d3b5', 20),
];
const FACTORI = [
  et('fm', 'Factorii de mediu', 312, 45, '#bbf7d0', 26),
  ...rand([['f1', '☀️', 'lumina'], ['f2', '💧', 'apa'], ['f3', '🌡️', 'căldura'], ['f4', '💨', 'aerul'], ['f5', '🟫', 'solul']], 170, { m: 64 }),
  et('fr', 'se schimbă unul → planta reacționează', 312, 310, '#f8fafc', 20),
];
const FEREASTRA = [
  ob('fe', '🪟', '', 500, 140, 110), ob('so', '☀️', '', 565, 50, 54),
  ob('gh', '🪴', 'se apleacă spre lumină', 230, 170, 110), { k: 'sg', w: '➜', x: 370, y: 150, m: 54, c: '#16a34a' },
];
const FASOLE = [
  ob('a1', '🌱', '', 170, 120, 100), et('a1t', 'la lumină: verde, puternică', 170, 240, '#bbf7d0', 20),
  ob('a2', '🌱', '', 454, 120, 100), et('a2t', 'în întuneric: galbenă, lungă', 454, 240, '#e5e7eb', 20),
  et('a3', 'clorofila, substanța verde: doar la lumină', 312, 320, '#dcfce7', 20),
];
const FLORI = rand([['l1', '🌼', 'păpădia: se închide seara'], ['l2', '🌻', 'floarea-soarelui tânără'], ['l3', '🌷', 'laleaua: se deschide la soare']], 150, { m: 84 });
const UMBRA = [
  et('u0', 'plante de soare', 170, 60, '#fef3c7', 22), ob('u1', '🌻', 'floarea-soarelui', 120, 180, 70), ob('u2', '🍅', 'roșia', 230, 180, 70),
  et('u3', 'plante de umbră', 454, 60, '#d1fae5', 22), ob('u4', '🌿', 'feriga', 400, 180, 70), et('u5', 'mușchiul', 510, 180, '#bbf7d0', 22),
];
const APA = [
  ob('w1', '🌳', '', 200, 130, 130),
  et('w2', 'frunzele: apa iese ca abur', 450, 70, '#e0f2fe', 20),
  et('w3', 'tulpina: apa urcă', 450, 160, '#e0f2fe', 20),
  et('w4', 'rădăcinile: caută solul umed', 450, 250, '#e7d3b5', 20),
  ob('w5', '🥀', 'sol uscat: se ofilește', 200, 320, 50),
];
const USCAT_UD = [ob('c1', '🌵', 'cactusul: apă în tulpină, țepi', 170, 150, 110), ob('c2', '🪷', 'nufărul: frunze care plutesc', 454, 150, 110)];
const ANOTIMPURI = rand([['t1', '🌸', 'primăvara: muguri'], ['t2', '🍂', 'toamna: frunze galbene'], ['t3', '🌲', 'bradul: verde iarna']], 150, { m: 84 });
const ATINGERE = [ob('m1', '🌿', 'mimoza își strânge frunzele', 170, 150, 110), ob('m2', '🍇', 'vița se răsucește pe sprijin', 454, 150, 110)];
const SOL = [
  ob('o1', '🌿', 'sol afânat, cu humus', 170, 150, 110),
  ob('o2', '🍂', 'sol tasat, sărac', 454, 150, 110),
  et('o3', 'humus = frunze și resturi putrezite', 312, 300, '#e7d3b5', 20),
];
const MUSCATA = [ob('x1', '🥀', 'mușcata: frunze moi, atârnate', 200, 150, 110), et('x2', 'pământ uscat, crăpat', 454, 150, '#e7d3b5', 22)];
const UDARE = [
  et('y1', 'prea puțină apă: se ofilește', 312, 90, '#fde68a', 22),
  et('y2', 'cât îi trebuie: crește frumos', 312, 170, '#bbf7d0', 22),
  et('y3', 'prea multă apă: rădăcinile putrezesc', 312, 250, '#fecdd3', 22),
];
const CUTIE = [
  ob('b1', '📦', '', 260, 200, 200), et('b2', 'gaura', 400, 120, '#fef3c7', 18), ob('b3', '☀️', 'fereastra', 540, 110, 60),
  ob('b4', '🌱', 'fasolea', 230, 230, 60),
];
const REZULTAT = [
  ob('b1', '📦', '', 260, 200, 200), et('b2', 'gaura', 400, 120, '#fef3c7', 18), ob('b3', '☀️', 'fereastra', 540, 110, 60),
  { ...ob('b4', '🌱', 'tulpina iese pe gaură', 400, 170, 60), lumina: true },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Știi deja că plantele simt schimbările din jur. Azi le cercetăm pe larg, ca niște botaniști, adică cercetători ai plantelor.' },
  { c: 'C', poza: 'gandeste', t: 'Dar plantele nu au ochi și nici urechi. Cum simt ele ce se întâmplă?' },
  { c: 'B', poza: 'arata', t: 'Nu au ochi, dar fiecare parte a plantei simte ceva. Frunzele și vârful tulpinii simt lumina. Rădăcinile simt apa și solul, iar mugurii simt căldura și frigul.', s: { obiecte: SIMTURI } },
  { c: 'B', poza: 'arata', t: 'Lumina, apa, căldura, aerul și solul se numesc factori de mediu. Când unul dintre ei se schimbă, planta răspunde: se apleacă, se ofilește sau își schimbă frunzele. Spunem că reacționează.', s: { obiecte: FACTORI } },
  { c: 'B', q: { text: 'Ce parte a plantei simte apa din sol?', var: ['rădăcina', 'floarea', 'frunza'], corect: 'rădăcina', bine: 'Bravo! Rădăcinile stau în sol, simt unde e umed și cresc într-acolo.', rau: 'Floarea și frunza stau în aer. Rădăcina stă în sol și simte apa din el.' }, s: { obiecte: cu(SIMTURI, 's3', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Începem cu lumina. Planta își face hrana în frunze, cu ajutorul luminii. De aceea tulpina crește spre lumină, iar frunzele se întorc ca să prindă cât mai multă.', s: { obiecte: FEREASTRA } },
  { c: 'B', poza: 'arata', t: 'Fasolea crescută în întuneric e galbenă, lungă și subțire. Îi lipsește substanța verde din frunze, numită clorofilă, care se formează doar la lumină. Scoasă la lumină, în câteva zile se înverzește.', s: { obiecte: FASOLE } },
  { c: 'B', q: { text: 'Cum se numește substanța verde care se formează în frunze doar la lumină?', var: ['clorofila', 'seva', 'polenul'], corect: 'clorofila', bine: 'Corect! Clorofila dă culoarea verde și ajută planta să-și facă hrana cu ajutorul luminii.', rau: 'Substanța verde din frunze este clorofila. Ea se formează doar la lumină, de aceea planta din întuneric e galbenă.' }, s: { obiecte: cu(FASOLE, 'a3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și florile simt lumina. Păpădia și laleaua se deschid la soare și se închid seara sau pe vreme înnorată. Floarea-soarelui tânără se întoarce după soare, iar când crește mare rămâne cu fața spre răsărit.', s: { obiecte: FLORI } },
  { c: 'B', poza: 'arata', t: 'Nu toate plantele vor la fel de multă lumină. Floarea-soarelui și roșia cresc bine în plin soare. Feriga și mușchiul preferă umbra pădurii, iar la soare puternic se usucă.', s: { obiecte: UMBRA } },
  { c: 'B', poza: 'arata', t: 'Acum apa. Rădăcinile o iau din sol și cresc spre locurile umede. Apa urcă prin tulpină până în frunze, iar o parte iese în aer, ca abur. Dacă solul se usucă, planta pierde mai multă apă decât primește și se ofilește.', s: { obiecte: APA } },
  { c: 'B', poza: 'arata', t: 'Plantele din locuri uscate păstrează apa. Cactusul o ține în tulpina groasă, iar frunzele lui s-au transformat în țepi. Nufărul, care trăiește în apă, are frunze late, care plutesc.', s: { obiecte: USCAT_UD } },
  { c: 'B', q: { text: 'De ce are cactusul țepi în loc de frunze late?', var: ['pierde mai puțină apă', 'crește mai repede', 'face mai multe flori'], corect: 'pierde mai puțină apă', bine: 'Bravo! Prin frunzele late iese multă apă. Prin țepi, cactusul pierde foarte puțină, iar asta îl ajută în locurile uscate.', rau: 'Prin frunze, planta pierde apă. Țepii cactusului pierd foarte puțină apă, iar în locurile uscate asta contează.' }, s: { obiecte: cu(USCAT_UD, 'c1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Plantele simt și căldura. Primăvara, când se încălzește, mugurii se deschid și cresc frunze noi. Ghiocelul înflorește când încă mai e zăpadă, pentru că are hrană strânsă în bulb, sub pământ.', s: { obiecte: cu(ANOTIMPURI, 't1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Toamna, zilele se scurtează și se răcește. Frunzele nu mai fac clorofilă, iar verdele dispare. Atunci se văd galbenul și portocaliul, care erau ascunse sub verde. Apoi frunzele cad.', s: { obiecte: cu(ANOTIMPURI, 't2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Bradul și molidul rămân verzi toată iarna. Frunzele lor sunt ace subțiri, acoperite cu un strat ca de ceară. Prin ele pierd foarte puțină apă, iar zăpada alunecă ușor de pe ramuri.', s: { obiecte: cu(ANOTIMPURI, 't3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Unele plante reacționează chiar la atingere. Mimoza își strânge frunzele imediat ce o atingi, iar după un timp le deschide la loc. Vița-de-vie și fasolea urcătoare se răsucesc în jurul unui sprijin, când îl ating.', s: { obiecte: ATINGERE } },
  { c: 'B', q: { text: 'Ce face mimoza când o atingi?', var: ['își strânge frunzele', 'înflorește', 'își pierde frunzele'], corect: 'își strânge frunzele', bine: 'Corect! Mimoza își strânge frunzele la atingere și le deschide din nou după un timp.', rau: 'Mimoza reacționează la atingere: își strânge frunzele, apoi le deschide la loc.' }, s: { obiecte: ATINGERE } },
  { c: 'B', poza: 'arata', t: 'Și solul contează. Un sol bun e afânat, adică are aer printre bucățele, și conține humus, făcut din frunze și resturi putrezite, care hrănesc planta. Într-un sol tasat sau sărac, planta rămâne mică și se îngălbenește.', s: { obiecte: SOL } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Mușcata de pe pervaz are frunzele moi și atârnate, iar pământul din ghiveci e uscat și crăpat. Ce s-a întâmplat și ce facem?', s: { obiecte: MUSCATA } },
  { c: 'C', poza: 'gandeste', t: 'S-a ofilit, pentru că nu a primit apă. O udăm imediat și apoi din nou în fiecare oră, ca să-și revină repede!' },
  { c: 'B', poza: 'arata', t: 'Prima parte e corectă: s-a ofilit de sete. Dar o udăm o singură dată, bine, și așteptăm câteva ore. Dacă o udăm prea des, apa umple tot pământul, iar rădăcinile nu mai primesc aer.', s: { obiecte: UDARE } },
  { c: 'B', q: { text: 'Ce se întâmplă cu rădăcinile dacă udăm planta prea des?', var: ['putrezesc', 'cresc mai lungi', 'se înverzesc'], corect: 'putrezesc', bine: 'Bravo! Fără aer, rădăcinile putrezesc, iar frunzele se îngălbenesc, chiar dacă pământul e ud.', rau: 'Rădăcinile au nevoie și de aer. Când pământul e plin de apă tot timpul, ele putrezesc.' }, s: { obiecte: cu(UDARE, 'y3', { lumina: true }) } },
  { c: 'B', q: { text: 'Rotim ghiveciul, iar planta ajunge aplecată spre perete. Ce face în câteva zile?', var: ['se întoarce spre fereastră', 'rămâne spre perete', 'se ofilește'], corect: 'se întoarce spre fereastră', bine: 'Corect! Planta simte de unde vine lumina și crește din nou spre ea.', rau: 'Lumina vine tot de la fereastră. În câteva zile, planta se întoarce din nou spre ea.' }, s: { obiecte: FEREASTRA } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: mai multă apă nu înseamnă mereu mai bine. Fiecare plantă are nevoie de cât îi trebuie ei. Cactusul are nevoie de foarte puțină apă, iar orezul crește chiar în câmpuri inundate.', s: { obiecte: [ob('k1', '🌵', 'puțină apă', 170, 150, 100), ob('k2', '🌾', 'orezul: multă apă', 454, 150, 100)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: fasolea din întuneric e mai înaltă, dar nu a crescut mai bine. S-a lungit căutând lumina, iar tulpina ei e slabă și se rupe ușor.', s: { obiecte: FASOLE.slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: copacul golaș iarna nu e mort. Mugurii lui sunt închiși și apărați de solzi mici. Copacul e în repaus: trăiește mai încet, ca să treacă de frig, iar primăvara înfrunzește.', s: { obiecte: [ob('k3', '🌳', 'vara', 170, 150, 100), ob('k4', '🪵', 'iarna: în repaus', 454, 150, 100)] } },
  { c: 'B', q: { text: 'Un măr nu are nicio frunză în luna ianuarie. Ce putem spune despre el?', var: ['e viu, în repaus', 'e mort', 'e bolnav'], corect: 'e viu, în repaus', bine: 'Bravo! Mărul își pierde frunzele toamna și stă în repaus peste iarnă. Primăvara, mugurii lui se deschid.', rau: 'Iarna, mulți copaci stau fără frunze. Mărul e viu, în repaus, iar primăvara înfrunzește din nou.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem un experiment adevărat, cu o fasole încolțită într-un ghiveci mic. Un adult taie cu foarfeca o gaură într-o parte a unei cutii de pantofi. Punem ghiveciul în cutie, închidem capacul și așezăm cutia cu gaura spre fereastră.', s: { obiecte: CUTIE } },
  { c: 'B', poza: 'arata', t: 'Udăm fasolea puțin, o dată la două zile, și închidem repede capacul la loc. Întrebarea noastră este: încotro va crește tulpina? Spune-mi ce crezi.', s: { obiecte: cu(CUTIE, 'b2', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Eu cred că va crește drept în sus, pentru că așa cresc plantele.' },
  { c: 'B', poza: 'arata', t: 'Ce ai spus se numește predicție. După o săptămână sau două deschidem cutia. Tulpina s-a aplecat spre gaură, iar vârful ei a ieșit chiar afară, la lumină!', s: { obiecte: REZULTAT } },
  { c: 'B', q: { text: 'Ce concluzie tragem din experiment?', var: ['planta crește spre lumină', 'planta crește doar în sus', 'planta nu vrea lumină'], corect: 'planta crește spre lumină', bine: 'Bravo! Predicția nu s-a potrivit, iar asta e în regulă: cercetătorii învață și din asta. Planta a găsit drumul spre lumină.', rau: 'Tulpina a ieșit pe gaură, spre fereastră. Concluzia: planta crește spre lumină.' }, s: { obiecte: REZULTAT } },
  { c: 'B', poza: 'bucuros', t: 'Un sfat de cercetător: am schimbat un singur lucru, locul de unde vine lumina. Apa, solul și căldura au rămas la fel. Doar așa știm sigur ce a făcut planta să se aplece.', s: { obiecte: coloanaCuv([['e1', 'schimbat: locul luminii'], ['e2', 'la fel: apa, solul, căldura'], ['e3', 'concluzia: crește spre lumină']], 110, { m: 24, bg: '#f8fafc' }, 80) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum reacționează plantele la schimbările din jur.', s: { obiecte: [], card: { titlu: '⭐ Plantele reacționează', randuri: ['Plantele reacționează la lumină, apă, căldură, sol și atingere.', 'Cresc spre lumină; la întuneric se îngălbenesc, fără clorofilă.', 'Fără apă se ofilesc; cu prea multă apă, rădăcinile putrezesc.', 'Toamna, mulți copaci își pierd frunzele și stau în repaus.', 'Cactusul păstrează apa; bradul rămâne verde toată iarna.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Plantele cresc spre lumină, se ofilesc fără apă, își pierd frunzele toamna și rămân mici într-un sol sărac.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește substanța verde din frunze?', null, 'clorofila', ['seva', 'humusul'], 'Clorofila dă culoarea verde și se formează doar la lumină.'),
    b('Ce plantă își strânge frunzele când o atingi?', null, 'mimoza', ['cactusul', 'bradul'], 'Mimoza reacționează la atingere.'),
    b('Ce copac rămâne verde toată iarna?', null, 'bradul', ['mărul', 'teiul'], 'Bradul are ace acoperite cu un strat ca de ceară și rămâne verde.'),
    // mediu
    e('Ce este humusul?', null, 'resturi putrezite din sol', ['un fel de piatră', 'o boală a plantei'], 'Humusul se face din frunze și resturi putrezite și hrănește plantele.'),
    e('De ce se îngălbenesc frunzele toamna?', null, 'nu mai fac clorofilă', ['le udă ploaia', 'primesc prea multă lumină'], 'Toamna verdele dispare, iar galbenul ascuns se vede.'),
    e('Ce plantă preferă umbra pădurii?', null, 'feriga', ['floarea-soarelui', 'roșia'], 'Feriga și mușchiul cresc la umbră. Floarea-soarelui și roșia vor mult soare.'),
    // de gândire
    e('Două fasole stau la aceeași fereastră, în același sol. Doar una este udată. Ce cercetăm?', null, 'rolul apei', ['rolul luminii', 'rolul solului'], 'Am schimbat un singur lucru, apa. Deci aflăm cât contează apa.'),
    e('Ghiocelul înflorește când încă e zăpadă. De unde are hrană?', null, 'din bulb', ['din zăpadă', 'din flori'], 'Ghiocelul își strânge hrana în bulb, sub pământ.'),
  ];
}
