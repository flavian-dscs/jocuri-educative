// Științe ale naturii, clasa a IV-a (varianta Integrală): Ardere, ruginire, putrezire, alterare, coacere — toată lecția de
// la școală, spusă concis. Ce știm deja: topirea, înghețarea, evaporarea, dizolvarea (materialul rămâne același); semnele
// unui material nou; transformări fizice și chimice (doar numite). Arderea: oxigenul din aer, ce rămâne (cenușă, fum, gaze),
// triunghiul focului, cum sting pompierii, lumânările sub pahar și borcan (demonstrate de un adult), regulile focului, 112.
// Ruginirea: fier + oxigen + apă, rugina sfărâmicioasă, apa sărată o grăbește, doar fierul și oțelul ruginesc, cum ferim
// fierul (vopsea, ulei, loc uscat). Putrezirea (ciuperci și bacterii, căldură, umezeală, aer; compostul; plasticul nu
// putrezește) și alterarea (semnele, frigiderul, congelatorul, uscarea, borcanele închise, data de pe ambalaj). Coacerea la
// cuptor (bulele de gaz din aluat) și a fructelor (amidonul devine zahăr; merele coapte o grăbesc). Exersăm: lopata,
// mărul din livadă, alterare sau putrezire. Capcane: rugina nu e murdărie, uleiul aprins nu se stinge cu apă, pâinea cu
// mucegai se aruncă toată. Aplicăm: experimentul celor trei cuie, frunzele la compost.
// Varianta De bază: cl4-ardere-ruginire. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-ardere-ruginire-integral', baza: 'cl4-ardere-ruginire', titlu: 'Ardere, ruginire, putrezire, alterare, coacere', icon: '🔥', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-ardere-ruginire-putrezire'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Arderea', 'Ruginirea', 'Putrezirea și alterarea', 'Coacerea', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri
const sag = (k, x, y, w = '➜') => ({ k, w, x, y, m: 36, c: '#16a34a' });

const CINCI = [['c1', '🔥', 'ardere'], ['c2', '🔩', 'ruginire'], ['c3', '🍂', 'putrezire'], ['c4', '🍞', 'alterare'], ['c5', '🥧', 'coacere']].map(([k, e, l], i) => ob(k, e, l, 72 + i * 120, 150, 70));
const DEJA = [
  ob('dj1', '🧊', 'gheața se topește', 90, 130, 64), ob('dj2', '💧', 'apa îngheață', 240, 130, 64), ob('dj3', '☁️', 'apa se evaporă', 390, 130, 64), ob('dj4', '🧂', 'sarea se dizolvă', 530, 130, 64),
  et('dj5', 'materialul rămâne același', 312, 300, '#bbf7d0', 24),
];
const SEMNE = [
  et('sm0', 'Semnele unui material nou', 312, 40, '#bfdbfe', 22),
  et('sm1', '🎨 se schimbă culoarea', 170, 120, '#f8fafc', 18), et('sm2', '👃 apare un miros nou', 454, 120, '#f8fafc', 18),
  et('sm3', '💡 apar lumină, fum sau bule', 170, 190, '#f8fafc', 18), et('sm4', '🔒 nu se mai întoarce', 454, 190, '#f8fafc', 18),
  et('sm5', 'gheață ⇄ apă: același material', 170, 300, '#bbf7d0', 17), et('sm6', 'hârtie ➜ cenușă: material nou', 454, 300, '#fecaca', 17),
];
const FIZIC = [
  et('fz1', 'TRANSFORMĂRI FIZICE', 170, 60, '#bbf7d0', 20), et('fz2', 'materialul rămâne același', 170, 120, '#f0fdf4', 17),
  et('fz3', 'topire, înghețare, dizolvare', 170, 180, '#f0fdf4', 17),
  et('ch1', 'TRANSFORMĂRI CHIMICE', 454, 60, '#fecaca', 20), et('ch2', 'apare un material nou', 454, 120, '#fff1f2', 17),
  et('ch3', 'ardere, ruginire, putrezire', 454, 180, '#fff1f2', 17), et('ch4', 'alterare, coacere', 454, 230, '#fff1f2', 17),
];
const OXIGEN = [ob('ox1', '🪵', 'lemnul', 110, 130, 80), sag('ox2', 211, 130, '+'), ob('ox3', '💨', 'oxigenul din aer', 312, 130, 80), sag('ox4', 413, 130), ob('ox5', '🌫️', 'cenușă, fum, gaze', 514, 130, 80), et('ox6', 'plus căldură și lumină', 312, 290, '#fde68a', 22)];
const TRIUNGHI = [
  ob('tr1', '🪵', 'material care arde', 312, 70, 70), ob('tr2', '🌡️', 'căldură', 140, 230, 70), ob('tr3', '💨', 'oxigen', 484, 230, 70),
  et('tr4', '🚒 apa răcește · 🧯 spuma și pătura opresc aerul', 312, 360, '#bfdbfe', 17),
];
const LUMANARI = [
  ob('lm1', '🫙', 'pahar mic: se stinge prima', 170, 130, 90), ob('lm2', '🫙', 'borcan mare: arde mai mult', 454, 130, 120),
  et('lm3', 'doar adultul aprinde · noi stăm la doi pași', 312, 300, '#fecaca', 19),
];
const REGULI_FOC = [
  { ...ob('rf1', '🔥', 'chibrituri, brichete', 110, 120, 70), tai: true }, { ...ob('rf2', '🎆', 'artificii', 312, 120, 70), tai: true }, { ...ob('rf3', '🍳', 'aragazul', 514, 120, 70), tai: true },
  et('rf4', 'fum sau foc? ieșim, anunțăm un adult', 312, 260, '#fecaca', 21), et('rf5', 'urgență: 112', 312, 330, '#fecaca', 26),
];
const RUGINA = [
  ob('ru1', '🔩', 'fierul', 110, 120, 76), sag('ru2', 211, 120, '+'), ob('ru3', '💨', 'oxigenul', 312, 120, 76), sag('ru4', 413, 120, '+'), ob('ru5', '💧', 'apa', 514, 120, 76),
  et('ru6', 'RUGINA: maro-roșcată, sfărâmicioasă, fără tăria fierului', 312, 260, '#fdba74', 18), et('ru7', 'apa sărată grăbește ruginirea', 312, 330, '#f8fafc', 20),
];
const CE_RUGINESTE = [
  ob('cr1', '🔩', 'fierul, oțelul: ruginesc', 170, 130, 90), ob('cr2', '🥫', 'aluminiul, cuprul: nu', 454, 130, 90),
  et('cr3', 'rugina apare doar la fier și oțel', 312, 300, '#fdba74', 22),
];
const PROTECTIE = [
  ob('pr1', '🖌️', 'vopsim gardul', 110, 130, 76), ob('pr2', '🛢️', 'ungem uneltele cu ulei', 312, 130, 76), ob('pr3', '🏠', 'le ținem la uscat', 514, 130, 76),
  et('pr4', 'oprim apa și aerul să ajungă la fier', 312, 290, '#bbf7d0', 21),
];
const SARE = [ob('sa1', '🚗', 'mașinile, iarna: sare pe drum', 170, 140, 100), ob('sa2', '⛵', 'bărcile de fier, la mare', 454, 140, 100)];
const PUTREZIRE = [
  ob('pu1', '🍂', 'resturi de plante', 110, 120, 70), ob('pu2', '🦠', 'bacterii', 260, 120, 70), ob('pu3', '🍄', 'ciuperci', 380, 120, 70), ob('pu4', '🟫', 'compost', 530, 120, 70),
  et('pu5', 'mai repede la căldură, cu umezeală și aer', 312, 270, '#e5e7eb', 20),
];
const CE_PUTREZESTE = [
  et('cp0', 'PUTREZESC', 170, 50, '#bbf7d0', 20), et('cp1', 'NU PUTREZESC', 454, 50, '#fecaca', 20),
  ob('cp2', '🍌', 'coaja de banană: săptămâni', 170, 140, 66), ob('cp3', '🍂', 'frunzele: luni', 170, 260, 66),
  ob('cp4', '🧴', 'plasticul: sute de ani', 454, 140, 66), ob('cp5', '🥫', 'metalul, sticla', 454, 260, 66),
];
const ALTERARE = [
  ob('al1', '🥛', 'laptele se acrește', 110, 120, 76), ob('al2', '🍞', 'pâinea face mucegai', 312, 120, 76), ob('al3', '🍖', 'carnea miroase urât', 514, 120, 76),
  et('al4', 'bacterii și mucegaiuri · ne pot îmbolnăvi', 312, 270, '#fecaca', 20),
];
const PASTRARE = [
  ob('ps1', '❄️', 'frigider', 90, 130, 66), ob('ps2', '🧊', 'congelator', 236, 130, 66), ob('ps3', '🍇', 'uscare: stafide, prune', 382, 130, 66), ob('ps4', '🫙', 'borcane închise', 530, 130, 66),
  et('ps5', 'încetinesc alterarea', 312, 280, '#bbf7d0', 22),
];
const SEMNE_ALT = [
  ob('sa1', '👃', 'miros urât', 90, 130, 64), ob('sa2', '😖', 'gust acru', 240, 130, 64), ob('sa3', '🟢', 'pete de mucegai', 390, 130, 64), ob('sa4', '📅', 'data de pe ambalaj', 530, 130, 64),
  et('sa5', 'avem o îndoială? întrebăm un adult, nu gustăm', 312, 290, '#fecaca', 20),
];
const CUPTOR = [
  ob('co1', '🥣', 'aluat cu drojdie', 110, 130, 76), sag('co2', 211, 130), ob('co3', '🔥', 'cuptorul: adultul', 312, 130, 76), sag('co4', 413, 130), ob('co5', '🎂', 'prăjitură pufoasă', 514, 130, 76),
  et('co6', 'bulele de gaz umflă aluatul · coaja se rumenește', 312, 280, '#fde68a', 18),
];
const FRUCTE = [
  ob('fr1', '🍌', 'banană verde: făinoasă', 110, 130, 76), sag('fr2', 211, 130), ob('fr3', '🍌', 'banană coaptă: dulce', 312, 130, 76), ob('fr4', '🍎', 'mărul copt grăbește coacerea', 514, 130, 76),
  et('fr5', 'amidonul se schimbă în zahăr', 312, 280, '#bbf7d0', 21),
];
const CAZ = (e, l) => [ob('cz', e, l, 312, 130, 120), et('cz1', 'ce transformare? ce material nou?', 312, 300, '#f8fafc', 21)];
const RUDE = [
  ob('rd1', '🍎', 'mărul din cămară: alterare', 170, 130, 100), ob('rd2', '🍂', 'mărul din livadă: putrezire', 454, 130, 100),
  et('rd3', 'alterare: alimentele noastre · putrezire: resturile din natură', 312, 290, '#f8fafc', 16),
];
const CUI = [
  ob('cu1', '🔩', 'cui nou', 170, 130, 100), ob('cu2', '🟤', 'cui ruginit: puțin mai greu', 454, 130, 100),
  et('cu3', 'rugina = fier + oxigen + apă', 312, 280, '#fdba74', 22), et('cu4', 'zgârietură de la un cui ruginit? spunem unui adult', 312, 350, '#fecaca', 17),
];
const TIGAIE = [{ ...ob('tg1', '💧', 'apă pe ulei aprins: NU!', 170, 130, 100), tai: true }, ob('tg2', '🍳', 'adultul pune capacul', 454, 130, 100), et('tg3', 'fără aer, focul se stinge', 312, 290, '#bbf7d0', 22)];
const MUCEGAI = [{ ...ob('mu1', '🔪', 'tăiem doar pata: NU', 170, 130, 90), tai: true }, ob('mu2', '🗑️', 'aruncăm toată pâinea', 454, 130, 90), et('mu3', 'mucegaiul se întinde și unde nu se vede', 312, 290, '#fecaca', 21)];
const CUIE = [
  et('ce0', 'Ce îi trebuie fierului ca să ruginească?', 312, 40, '#bfdbfe', 21),
  ob('ce1', '🫙', '1. borcan uscat, închis', 110, 150, 76), ob('ce2', '🫙', '2. sub apă fiartă și ulei', 312, 150, 76), ob('ce3', '🫙', '3. pe jumătate în apă', 514, 150, 76),
  et('ce4', 'fără apă', 110, 250, '#f8fafc', 18), et('ce5', 'fără aer', 312, 250, '#f8fafc', 18), et('ce6', 'apă și aer', 514, 250, '#f8fafc', 18),
  et('ce7', 'la fel: cuiele, borcanele, locul, o săptămână', 312, 330, '#fde68a', 19),
];
const CUIE_GATA = [
  ...CUIE.filter((o) => !['ce4', 'ce5', 'ce6'].includes(o.k)),
  et('ce4', 'aproape curat', 110, 250, '#bbf7d0', 18), et('ce5', 'aproape curat', 312, 250, '#bbf7d0', 18), et('ce6', 'ruginit!', 514, 250, '#fdba74', 20),
];
const FRUNZE = [{ ...ob('fz1', '🔥', 'frunze arse: fum, pericol', 170, 130, 100), tai: true }, ob('fz2', '🟫', 'frunze la compost: pământ', 454, 130, 100)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi parcurgem toată lecția despre cinci transformări: arderea, ruginirea, putrezirea, alterarea și coacerea. Le găsim în bucătărie, în grădină și în pădure.', s: { obiecte: CINCI } },
  { c: 'C', poza: 'gandeste', t: 'Ce au în comun focul din sobă și un cui ruginit?' },
  { c: 'B', poza: 'arata', t: 'În toate cinci apar materiale noi, care nu se mai pot întoarce la cele de la început. Hai să vedem cum le recunoaștem.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja că gheața se topește, apa îngheață și se evaporă, iar sarea se dizolvă. În toate acestea, materialul rămâne același. Gheața topită e tot apă, iar vaporii redevin apă când se răcesc.', s: { obiecte: DEJA } },
  { c: 'B', poza: 'arata', t: 'Când apare un material nou, vedem semne: se schimbă culoarea, apare un miros nou, apar lumină, fum sau bule, iar schimbarea nu se mai întoarce. Hârtia arsă nu mai redevine hârtie.', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Oamenii de știință le dau nume. Când materialul rămâne același, transformarea este fizică. Când apare un material nou, transformarea este chimică. Azi învățăm cinci transformări chimice.', s: { obiecte: FIZIC } },
  { c: 'B', q: { text: 'Care schimbare dă un material nou?', var: ['hârtia arsă', 'gheața topită', 'sarea dizolvată'], corect: 'hârtia arsă', bine: 'Corect! Hârtia a devenit cenușă și fum, care nu mai pot redeveni hârtie.', rau: 'Gheața topită e tot apă, iar sarea dizolvată e tot sare. Hârtia arsă a devenit cenușă și fum.' }, s: { obiecte: FIZIC } },
  { c: 'B', q: { text: 'Care este un semn că a apărut un material nou?', var: ['apare un miros nou', 'materialul se mută', 'materialul se udă'], corect: 'apare un miros nou', bine: 'Bravo! Mirosul nou, culoarea schimbată, fumul sau bulele arată un material nou.', rau: 'Mutarea sau udarea nu fac un material nou. Un miros nou, însă, este un semn.' }, s: { obiecte: SEMNE } },

  // Arderea
  { cap: 2, c: 'B', poza: 'arata', t: 'Arderea. Când lemnul arde, el se unește cu o parte a aerului, numită oxigen. Apar flacăra, căldura și lumina, iar din lemn rămân cenușă, fum și gaze nevăzute. De aceea un buștean mare lasă doar puțină cenușă.', s: { obiecte: OXIGEN } },
  { c: 'B', poza: 'arata', t: 'Focul are nevoie de trei lucruri, ca laturile unui triunghi: un material care arde, căldură și oxigen. Pompierii îl sting luându-i unul: cu apa îl răcesc, iar cu spuma sau cu o pătură specială îi taie aerul.', s: { obiecte: TRIUNGHI } },
  { c: 'B', poza: 'arata', t: 'Un adult face o demonstrație, iar noi privim de la doi pași. Aprinde două lumânări la fel și le acoperă deodată: una cu un pahar mic, alta cu un borcan mare. Sub paharul mic, flacăra se stinge prima.', s: { obiecte: LUMANARI } },
  { c: 'B', q: { text: 'De ce arde mai mult lumânarea de sub borcanul mare?', var: ['are mai mult aer', 'borcanul e mai rece', 'sticla e mai groasă'], corect: 'are mai mult aer', bine: 'Bravo! În borcanul mare încape mai mult aer, deci mai mult oxigen.', rau: 'Arderea folosește oxigenul din aer. Borcanul mare are mai mult aer, așa că flacăra ține mai mult.' }, s: { obiecte: cu(LUMANARI, 'lm2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Regula de aur: copiii nu aprind focul. Nu folosesc chibrituri, brichete, artificii sau aragazul. Dacă vezi fum sau foc, ieși imediat, anunți un adult și, dacă e nevoie, suni la unu-unu-doi.', s: { obiecte: REGULI_FOC } },
  { c: 'B', q: { text: 'Vezi fum ieșind dintr-o cameră. Ce faci?', var: ['ies și anunț un adult', 'mă ascund sub pat', 'intru să văd ce arde'], corect: 'ies și anunț un adult', bine: 'Corect! Ieșim repede și anunțăm un adult. Dacă e nevoie, sunăm la numărul de urgență.', rau: 'Nu ne ascundem și nu intrăm în fum. Ieșim imediat și anunțăm un adult.' }, s: { obiecte: REGULI_FOC } },
  { c: 'B', q: { text: 'Cum stinge pătura specială un foc mic?', var: ['îi taie aerul', 'îl răcește cu apă', 'îi ia lumina'], corect: 'îi taie aerul', bine: 'Bravo! Fără oxigen, focul nu mai poate arde.', rau: 'Pătura nu are apă. Ea acoperă focul și îi taie aerul, iar fără oxigen focul se stinge.' }, s: { obiecte: TRIUNGHI } },

  // Ruginirea
  { cap: 3, c: 'B', poza: 'arata', t: 'Ruginirea. Fierul se unește încet cu oxigenul din aer, dar numai dacă are și apă. Apare rugina, un material nou, maro-roșcat și sfărâmicios, care nu mai are tăria fierului. Apa sărată grăbește ruginirea.', s: { obiecte: RUGINA } },
  { c: 'C', poza: 'gandeste', t: 'Atunci de ce nu ruginește doza de aluminiu?' },
  { c: 'B', poza: 'arata', t: 'Pentru că rugina apare doar la fier și la oțel, care e făcut mai ales din fier. Aluminiul și cuprul nu ruginesc.', s: { obiecte: CE_RUGINESTE } },
  { c: 'B', poza: 'arata', t: 'Ca să ferim fierul de rugină, oprim apa și aerul să ajungă la el. Vopsim gardurile și podurile, ungem uneltele cu ulei și le păstrăm la loc uscat.', s: { obiecte: PROTECTIE } },
  { c: 'B', q: { text: 'De ce ruginesc mai repede mașinile iarna?', var: ['din cauza sării de pe drum', 'din cauza frigului', 'din cauza zăpezii albe'], corect: 'din cauza sării de pe drum', bine: 'Corect! Sarea de pe drum se dizolvă în apă, iar apa sărată grăbește ruginirea.', rau: 'Frigul nu grăbește ruginirea. Sarea de pe drumuri se dizolvă în apă, iar apa sărată grăbește ruginirea.' }, s: { obiecte: SARE } },
  { c: 'B', q: { text: 'Cum ferim de rugină un gard de fier?', var: ['îl vopsim', 'îl udăm des', 'îl presărăm cu sare'], corect: 'îl vopsim', bine: 'Bravo! Vopseaua nu lasă apa și aerul să ajungă la fier.', rau: 'Apa și sarea grăbesc ruginirea. Vopseaua oprește apa și aerul.' }, s: { obiecte: PROTECTIE } },

  // Putrezirea și alterarea
  { cap: 4, c: 'B', poza: 'arata', t: 'Putrezirea. Resturile de plante și de animale sunt descompuse de ciuperci și de bacterii, viețuitoare foarte mici. Ele lucrează mai repede la căldură, cu umezeală și cu aer. Așa se face compostul, un pământ hrănitor.', s: { obiecte: PUTREZIRE } },
  { c: 'B', poza: 'arata', t: 'Materialele din natură putrezesc: coaja de banană în câteva săptămâni, frunzele în câteva luni. Plasticul, sticla și metalul nu putrezesc așa. O sticlă de plastic poate rămâne în natură sute de ani, de aceea o ducem la reciclare.', s: { obiecte: CE_PUTREZESTE } },
  { c: 'B', poza: 'arata', t: 'Alterarea este stricarea alimentelor. Bacteriile și mucegaiurile se hrănesc cu mâncarea noastră și o schimbă: laptele se acrește, pâinea face mucegai, carnea capătă miros urât. Alimentele alterate ne pot îmbolnăvi.', s: { obiecte: ALTERARE } },
  { c: 'B', poza: 'arata', t: 'Ca să încetinim alterarea, le luăm micilor viețuitoare ce le trebuie. Frigiderul și congelatorul le iau căldura. Uscarea le ia apa, ca la stafide și la prunele uscate. Borcanele cu dulceață sunt fierte și închise bine de adulți.', s: { obiecte: PASTRARE } },
  { c: 'C', poza: 'gandeste', t: 'Și cum îmi dau seama că un aliment s-a alterat?' },
  { c: 'B', poza: 'arata', t: 'După miros urât, gust acru, pete de mucegai sau culoare schimbată. Ne uităm și la data de pe ambalaj. Dacă avem o îndoială, nu gustăm: întrebăm un adult.', s: { obiecte: SEMNE_ALT } },
  { c: 'B', q: { text: 'De ce se păstrează mult timp stafidele?', var: ['au foarte puțină apă', 'sunt mai dulci', 'sunt mai mici'], corect: 'au foarte puțină apă', bine: 'Bravo! Fără apă, bacteriile și mucegaiurile abia mai pot lucra.', rau: 'Micile viețuitoare care strică alimentele au nevoie de apă. Stafidele au foarte puțină.' }, s: { obiecte: cu(PASTRARE, 'ps3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce punem la compost, ca să putrezească?', var: ['coaja de cartof', 'punga de plastic', 'doza de metal'], corect: 'coaja de cartof', bine: 'Corect! Resturile de plante putrezesc și devin pământ hrănitor.', rau: 'Plasticul și metalul nu putrezesc: merg la reciclare. Coaja de cartof putrezește.' }, s: { obiecte: CE_PUTREZESTE } },

  // Coacerea
  { cap: 5, c: 'B', poza: 'arata', t: 'Coacerea la cuptor. Drojdia sau praful de copt fac bule de gaz, care umflă aluatul. Căldura cuptorului îl întărește, iar coaja se rumenește și capătă gust și miros nou. Prăjitura coaptă nu mai redevine ouă și făină.', s: { obiecte: CUPTOR } },
  { c: 'B', poza: 'arata', t: 'Coacerea fructelor. Banana verde are mult amidon, o substanță făinoasă. Când se coace, amidonul se schimbă în zahăr, de aceea banana coaptă e dulce. Merele coapte dau un gaz care grăbește coacerea fructelor de lângă ele.', s: { obiecte: FRUCTE } },
  { c: 'B', q: { text: 'De ce se umflă aluatul cu drojdie?', var: ['din cauza bulelor de gaz', 'pentru că îngheață', 'pentru că se usucă'], corect: 'din cauza bulelor de gaz', bine: 'Corect! Drojdia face bule de gaz, care umflă aluatul.', rau: 'Aluatul nu îngheață și nu se usucă. Drojdia face bule de gaz, care îl umflă.' }, s: { obiecte: CUPTOR } },
  { c: 'B', q: { text: 'Cum grăbim coacerea unor banane verzi?', var: ['le punem lângă mere coapte', 'le punem la congelator', 'le punem în apă'], corect: 'le punem lângă mere coapte', bine: 'Bravo! Merele coapte dau un gaz care grăbește coacerea.', rau: 'Frigul încetinește coacerea. Merele coapte dau un gaz care o grăbește.' }, s: { obiecte: cu(FRUCTE, 'fr4', { lumina: true }) } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Spui numele transformării și ce material nou apare. Prima: o lopată de fier uitată toată iarna în grădină.', s: { obiecte: CAZ('⛏️', 'lopata uitată afară') } },
  { c: 'C', poza: 'gandeste', t: 'Este ruginire. Pe lopată apare rugina, pentru că a stat în ploaie și în zăpadă, adică în apă și aer.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! A doua: un măr căzut sub frunze, în livadă, care stă acolo până primăvara.', s: { obiecte: CAZ('🍎', 'mărul uitat în livadă') } },
  { c: 'C', poza: 'gandeste', t: 'S-a alterat sau a putrezit? Amândouă par la fel!' },
  { c: 'B', poza: 'arata', t: 'Sunt rude apropiate. Spunem alterare când alimentele noastre nu mai sunt bune de mâncat. Spunem putrezire când resturile se descompun în natură și devin încet pământ. Mărul din livadă putrezește.', s: { obiecte: RUDE } },
  { c: 'B', q: { text: 'Laptele uitat pe masă s-a acrit. Ce transformare este?', var: ['alterare', 'ruginire', 'coacere'], corect: 'alterare', bine: 'Bravo! Un aliment care s-a stricat s-a alterat.', rau: 'Ruginirea e la fier, iar coacerea la aluat și fructe. Laptele acrit s-a alterat.' } },
  { c: 'B', q: { text: 'Pâinea scoasă din cuptor are coaja rumenă. Ce transformare a avut loc?', var: ['coacere', 'putrezire', 'ruginire'], corect: 'coacere', bine: 'Corect! Aluatul s-a copt și a devenit pâine, un material nou.', rau: 'Pâinea caldă nu e stricată și nu e de fier. Aluatul s-a copt.' }, s: { obiecte: CUPTOR } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: rugina nu e o murdărie care se spală. Este chiar fierul, transformat. Un cui ruginit cântărește chiar puțin mai mult, pentru că fierul s-a unit cu oxigenul și cu apa. Dacă te zgârii într-un cui ruginit, spui imediat unui adult.', s: { obiecte: CUI } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: apa nu stinge orice foc. Pe uleiul aprins în tigaie nu se aruncă niciodată apă, pentru că ar împroșca ulei aprins. Adultul oprește aragazul și pune capacul: focul rămâne fără aer.', s: { obiecte: TIGAIE } },
  { c: 'B', q: { text: 'Uleiul din tigaie a luat foc. Ce face adultul?', var: ['pune capacul', 'aruncă apă', 'suflă în foc'], corect: 'pune capacul', bine: 'Corect! Capacul îi taie focului aerul.', rau: 'Apa ar împroșca ulei aprins, iar suflatul aduce aer nou. Capacul stinge focul.' }, s: { obiecte: cu(TIGAIE, 'tg2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: pâinea cu o pată de mucegai nu se mai mănâncă, nici dacă tăiem pata. Mucegaiul se întinde și unde nu se vede, așa că aruncăm toată pâinea.', s: { obiecte: MUCEGAI } },
  { c: 'B', q: { text: 'Pe o felie de pâine a apărut o pată de mucegai. Ce facem?', var: ['o aruncăm toată', 'tăiem doar pata', 'o prăjim și o mâncăm'], corect: 'o aruncăm toată', bine: 'Bravo! Mucegaiul se întinde și acolo unde nu îl vedem.', rau: 'Mucegaiul nu stă doar în pată și nu dispare la prăjit. Aruncăm toată felia.' }, s: { obiecte: MUCEGAI } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Un experiment de o săptămână, cu trei cuie de fier la fel. Primul stă într-un borcan uscat și închis. Al doilea stă sub apă fiartă și răcită, acoperită cu ulei, ca aerul să nu ajungă la el. Al treilea stă pe jumătate în apă, la aer.', s: { obiecte: CUIE } },
  { c: 'C', poza: 'gandeste', t: 'Predicția mea: ruginește doar al treilea cui, pentru că doar el are și apă, și aer.' },
  { c: 'B', poza: 'bucuros', t: 'După o săptămână, al treilea cui e plin de rugină. Primele două au rămas aproape curate. Concluzia: fierul are nevoie și de apă, și de aer ca să ruginească.', s: { obiecte: CUIE_GATA } },
  { c: 'B', q: { text: 'Ce am păstrat la fel la toate cele trei borcane?', var: ['cuiele, de același fel', 'apa din borcan', 'aerul din jurul cuiului'], corect: 'cuiele, de același fel', bine: 'Bravo! Diferite au fost doar apa și aerul din jurul cuiului.', rau: 'Am schimbat ce primea fiecare cui: apă, aer sau amândouă. Cuiele au fost la fel.' }, s: { obiecte: CUIE_GATA } },
  { c: 'B', poza: 'arata', t: 'Ultima aplicație, în grădină. Toamna, frunzele căzute nu se ard: fumul ne face rău, iar focul poate porni un incendiu. Le punem la compost, unde putrezesc și devin pământ hrănitor.', s: { obiecte: FRUNZE } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['În ardere, ruginire, putrezire, alterare și coacere apar materiale noi.', 'Arderea are nevoie de material, căldură și oxigen. Copiii nu aprind focul.', 'Fierul, cu oxigen și apă, devine rugină. Vopseaua și uleiul îl apără.', 'Putrezirea: ciupercile și bacteriile întorc resturile în pământ.', 'Alterarea strică alimentele. Frigiderul, uscarea și borcanele o încetinesc.', 'Coacerea: aluatul devine pâine, fructele devin dulci.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['oxigen: partea din aer care întreține arderea', 'rugină: materialul nou format din fier', 'compost: pământ hrănitor din resturi putrezite', 'alterare: stricarea alimentelor', 'mucegai: ciupercă mică ce strică alimentele', 'amidon: substanță făinoasă din fructe și cereale'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'În ardere, ruginire, putrezire, alterare și coacere apar materiale noi, care nu se mai întorc (transformări chimice).',
    'Arderea are nevoie de un material care arde, de căldură și de oxigen. Copiii nu aprind focul; la urgență: 112.',
    'Ruginirea: fierul, cu oxigen și apă, devine rugină. Apa sărată o grăbește. Vopseaua și uleiul apără fierul.',
    'Putrezirea: ciupercile și bacteriile descompun resturile de plante și animale; se face compostul.',
    'Alterarea este stricarea alimentelor. Frigiderul, congelatorul, uscarea și borcanele închise o încetinesc.',
    'Coacerea: aluatul se umflă și devine pâine; fructele se coc, iar amidonul devine zahăr.',
    'Pe uleiul aprins nu se aruncă apă; pâinea cu mucegai se aruncă toată.',
  ],
  cuvinte: [
    { cuvant: 'oxigen', sens: 'partea din aer care întreține arderea și ruginirea' },
    { cuvant: 'rugină', sens: 'material nou, maro-roșcat, format din fier, oxigen și apă' },
    { cuvant: 'compost', sens: 'pământ hrănitor obținut din resturi de plante putrezite' },
    { cuvant: 'alterare', sens: 'stricarea alimentelor din cauza bacteriilor și mucegaiurilor' },
    { cuvant: 'mucegai', sens: 'ciupercă foarte mică ce crește pe alimente și le strică' },
    { cuvant: 'amidon', sens: 'substanță făinoasă din fructe necoapte, cartofi și cereale' },
  ],
  intrebari: [
    { q: 'De ce are nevoie focul ca să ardă?', r: 'De un material care arde, de căldură și de oxigen (aer).' },
    { q: 'Ce îi trebuie fierului ca să ruginească?', r: 'Oxigen din aer și apă.' },
    { q: 'Numește două moduri de a încetini alterarea alimentelor.', r: 'Frigiderul (sau congelatorul) și uscarea (sau borcanele închise).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'În ardere, ruginire, putrezire, alterare și coacere apar materiale noi, care nu se mai întorc.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce îi trebuie focului ca să ardă?', null, 'material, căldură și aer', ['doar apă', 'doar lumină'], 'Focul are nevoie de un material care arde, de căldură și de oxigenul din aer.'),
    e('Cine are voie să aprindă chibriturile?', null, 'doar un adult', ['orice copil', 'colegul mai mare'], 'Copiii nu aprind focul. Chibriturile și brichetele sunt doar pentru adulți.'),
    e('Frunzele căzute devin pământ hrănitor prin:', null, 'putrezire', ['ruginire', 'ardere'], 'Ciupercile și bacteriile descompun frunzele, care putrezesc și devin compost.'),
    e('Unde păstrăm laptele, ca să nu se strice repede?', null, 'în frigider', ['pe calorifer', 'la soare'], 'Frigul încetinește bacteriile care strică laptele.'),
    // mediu
    e('Cine strică alimentele uitate pe masă?', null, 'bacteriile și mucegaiurile', ['râmele', 'furnicile'], 'Bacteriile și mucegaiurile se hrănesc cu mâncarea și o alterează.'),
    e('Banana verde devine galbenă și dulce. Ce transformare este?', null, 'coacere', ['alterare', 'ardere'], 'Fructul se coace: amidonul se schimbă în zahăr.'),
    e('Care este o transformare fizică, fără material nou?', null, 'topirea gheții', ['arderea hârtiei', 'ruginirea cuiului'], 'La topire, materialul rămâne același: gheața e tot apă.'),
    e('Care obiect poate rugini?', null, 'cuiul de fier', ['doza de aluminiu', 'firul de cupru'], 'Rugina apare doar la fier și la oțel.'),
    e('Ce rămâne după ce lemnul arde în sobă?', null, 'cenușă', ['rugină', 'compost'], 'Din lemnul ars rămân cenușă, fum și gaze nevăzute.'),
    // de gândire
    e('Care cui ruginește: în borcan uscat, sub apă cu ulei sau pe jumătate în apă?', null, 'pe jumătate în apă', ['în borcanul uscat', 'sub apă cu ulei'], 'Fierul ruginește doar când are și apă, și aer.'),
    e('De ce nu ardem frunzele căzute?', null, 'fumul ne face rău', ['frunzele nu ard', 'cenușa e prea grea'], 'Fumul e dăunător, iar focul poate porni un incendiu. Frunzele se pun la compost.'),
    e('De ce ungem cu ulei uneltele de fier?', null, 'apa și aerul nu ajung la fier', ['ca să fie mai grele', 'ca să ruginească'], 'Stratul de ulei oprește apa și aerul, deci fierul nu ruginește.'),
    e('Lumânarea de sub paharul mic se stinge prima. De ce?', null, 'are mai puțin aer', ['paharul e mai cald', 'lumânarea e mai mică'], 'Sub paharul mic e mai puțin aer, deci mai puțin oxigen pentru ardere.'),
  ];
}
