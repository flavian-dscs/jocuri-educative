// Științe ale naturii, clasa a IV-a (varianta Completă): Ardere, ruginire, putrezire, alterare, coacere, pe larg. Semnele
// unui material nou (culoare, miros, fum, lumină, nu se mai întoarce); transformări fizice și chimice (doar numite);
// arderea și oxigenul din aer, triunghiul focului și cum sting pompierii; lumânările sub pahar mic și borcan mare (doar
// demonstrate de un adult); regulile focului și numărul de urgență; ruginirea (oxigen și apă; apa sărată o grăbește);
// putrezirea (ciuperci și bacterii, căldură, umezeală, aer; ce putrezește și ce nu); alterarea și păstrarea alimentelor
// (frigider, congelator, uscare, borcane închise); coacerea la cuptor (bulele din aluat) și a fructelor (merele grăbesc
// coacerea); exersăm: lopata ruginită, alterare sau putrezire; capcanele (rugina nu e murdărie, cuiul ruginit și
// siguranța, uleiul aprins nu se stinge cu apă); aplicăm: experimentul celor trei cuie, frunzele nu se ard.
// Varianta De bază: cl4-ardere-ruginire. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-ardere-ruginire-complet', baza: 'cl4-ardere-ruginire', titlu: 'Ardere, ruginire, putrezire, alterare, coacere', icon: '🔥', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-ardere-ruginire-putrezire'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sag = (k, x, y, w = '➜') => ({ k, w, x, y, m: 36, c: '#16a34a' });

const CINCI = [['c1', '🔥', 'ardere'], ['c2', '🔩', 'ruginire'], ['c3', '🍂', 'putrezire'], ['c4', '🍞', 'alterare'], ['c5', '🥧', 'coacere']].map(([k, e, l], i) => ob(k, e, l, 72 + i * 120, 150, 70));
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
const FRUNZE = [{ ...ob('fz1', '🔥', 'frunze arse: fum, pericol de incendiu', 170, 130, 100), tai: true }, ob('fz2', '🟫', 'frunze la compost: pământ hrănitor', 454, 130, 100)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi descoperim cinci transformări în care se nasc materiale noi: arderea, ruginirea, putrezirea, alterarea și coacerea. Le găsim în bucătărie, în grădină, în garaj și în pădure.', s: { obiecte: CINCI } },
  { c: 'C', poza: 'gandeste', t: 'Și cum îmi dau seama că a apărut un material nou?' },
  { c: 'B', poza: 'arata', t: 'Urmărim semnele: se schimbă culoarea, apare un miros nou, apar lumină, fum sau bule, iar transformarea nu se mai întoarce. Apa înghețată redevine apă. Hârtia arsă nu mai redevine hârtie.', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Oamenii de știință au nume pentru ele. Când materialul rămâne același, ca la topire sau la dizolvare, transformarea este fizică. Când apare un material nou, transformarea este chimică. Le vei studia pe larg în clasele mari.', s: { obiecte: FIZIC } },
  { c: 'B', q: { text: 'Care schimbare dă un material nou?', var: ['hârtia arsă', 'gheața topită', 'sarea dizolvată'], corect: 'hârtia arsă', bine: 'Corect! Hârtia a devenit cenușă și fum, iar acestea nu mai pot redeveni hârtie. Gheața și sarea au rămas aceleași materiale.', rau: 'Gheața topită e tot apă, iar sarea dizolvată e tot sare. Hârtia arsă a devenit cenușă și fum: un material nou.' }, s: { obiecte: FIZIC } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Arderea. Când lemnul arde, el se unește cu o parte a aerului, numită oxigen. Apar flacăra, căldura și lumina, iar din lemn rămân cenușă, fum și gaze nevăzute. De aceea un buștean mare lasă doar un pumn de cenușă.', s: { obiecte: OXIGEN } },
  { c: 'B', poza: 'arata', t: 'Focul are nevoie de trei lucruri, ca laturile unui triunghi: un material care arde, căldură și oxigen. Pompierii îl sting luându-i unul: cu apa îl răcesc, iar cu spuma sau cu o pătură specială îi taie aerul.', s: { obiecte: TRIUNGHI } },
  { c: 'B', poza: 'arata', t: 'Un adult face o demonstrație, iar noi privim de la cel puțin doi pași. Aprinde două lumânări la fel și le acoperă în același timp: una cu un pahar mic, alta cu un borcan mare. Sub paharul mic, flacăra se stinge prima.', s: { obiecte: LUMANARI } },
  { c: 'B', q: { text: 'De ce arde mai mult lumânarea de sub borcanul mare?', var: ['are mai mult aer', 'borcanul e mai rece', 'sticla e mai groasă'], corect: 'are mai mult aer', bine: 'Bravo! În borcanul mare încape mai mult aer, deci mai mult oxigen pentru ardere.', rau: 'Arderea folosește oxigenul din aer. Borcanul mare are mai mult aer decât paharul mic, așa că flacăra ține mai mult.' }, s: { obiecte: cu(LUMANARI, 'lm2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Regula de aur: copiii nu aprind focul. Nu folosesc chibrituri, brichete, artificii sau aragazul. Dacă vezi fum sau foc, ieși imediat din încăpere, anunți un adult și, dacă e nevoie, suni la numărul de urgență unu, unu, doi.', s: { obiecte: REGULI_FOC } },
  { c: 'B', poza: 'arata', t: 'Ruginirea. Fierul se unește încet cu oxigenul din aer, dar numai dacă are și apă. Apare rugina, un material nou, maro-roșcat și sfărâmicios, care nu mai are tăria fierului. Apa sărată grăbește ruginirea.', s: { obiecte: RUGINA } },
  { c: 'B', q: { text: 'De ce ruginesc mai repede mașinile iarna?', var: ['din cauza sării de pe drum', 'din cauza frigului', 'din cauza zăpezii albe'], corect: 'din cauza sării de pe drum', bine: 'Corect! Sarea împrăștiată pe drumuri se dizolvă în apă, iar apa sărată grăbește ruginirea. La fel pățesc bărcile de fier, la mare.', rau: 'Frigul nu grăbește ruginirea. Sarea de pe drumuri se dizolvă în apă, iar apa sărată face fierul să ruginească mai repede.' }, s: { obiecte: SARE } },
  { c: 'B', poza: 'arata', t: 'Putrezirea. Resturile de plante și de animale sunt descompuse de ciuperci și de bacterii, viețuitoare pe care le vedem doar la microscop. Ele lucrează mai repede la căldură, cu umezeală și cu aer. Așa se face compostul.', s: { obiecte: PUTREZIRE } },
  { c: 'B', poza: 'arata', t: 'Materialele din natură putrezesc: coaja de banană în câteva săptămâni, frunzele în câteva luni. Plasticul, sticla și metalul nu putrezesc așa. O sticlă de plastic poate rămâne în natură sute de ani, de aceea o colectăm separat, pentru reciclare.', s: { obiecte: CE_PUTREZESTE } },
  { c: 'B', poza: 'arata', t: 'Alterarea este stricarea alimentelor. Bacteriile și mucegaiurile se hrănesc cu mâncarea noastră și o schimbă: laptele se acrește, pâinea face mucegai, carnea capătă miros urât. Alimentele alterate ne pot îmbolnăvi.', s: { obiecte: ALTERARE } },
  { c: 'B', poza: 'arata', t: 'Ca să încetinim alterarea, le luăm micilor viețuitoare ce le trebuie. Frigiderul și congelatorul le iau căldura. Uscarea le ia apa, ca la stafide și la prune uscate. Borcanele cu zacuscă sau cu dulceață sunt fierte și închise bine de adulți.', s: { obiecte: PASTRARE } },
  { c: 'B', q: { text: 'De ce strugurii uscați, adică stafidele, se păstrează mult timp?', rostit: 'De ce se păstrează mult timp strugurii uscați, adică stafidele?', var: ['au foarte puțină apă', 'sunt mai dulci la gust', 'sunt mai mici'], corect: 'au foarte puțină apă', bine: 'Bravo! Cu foarte puțină apă, bacteriile și mucegaiurile abia mai pot lucra, deci alterarea e foarte lentă.', rau: 'Micile viețuitoare care strică alimentele au nevoie de apă. Stafidele au foarte puțină apă, deci se strică foarte încet.' }, s: { obiecte: cu(PASTRARE, 'ps3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Coacerea la cuptor. Drojdia sau praful de copt fac bule de gaz, care umflă aluatul. Căldura cuptorului îl întărește, iar coaja se rumenește și capătă gust și miros nou. Prăjitura coaptă nu mai redevine ouă, făină și zahăr.', s: { obiecte: CUPTOR } },
  { c: 'B', poza: 'arata', t: 'Coacerea fructelor. În banana verde e mult amidon, o substanță făinoasă. Când se coace, amidonul se schimbă în zahăr, de aceea banana coaptă e dulce. Merele coapte dau un gaz care grăbește coacerea fructelor de lângă ele.', s: { obiecte: FRUCTE } },
  { c: 'B', q: { text: 'Cum grăbim coacerea unor banane verzi?', var: ['le punem lângă mere coapte', 'le punem la congelator', 'le punem în apă'], corect: 'le punem lângă mere coapte', bine: 'Corect! Merele coapte dau un gaz care grăbește coacerea. La congelator, coacerea aproape se oprește.', rau: 'Frigul încetinește coacerea. Merele coapte dau un gaz care o grăbește, așa că punem bananele lângă ele.' }, s: { obiecte: cu(FRUCTE, 'fr4', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Pentru fiecare întâmplare spui numele transformării și ce material nou apare. Prima: o lopată de fier uitată toată iarna în grădină.', s: { obiecte: CAZ('⛏️', 'lopata uitată afară') } },
  { c: 'C', poza: 'gandeste', t: 'Este ruginire. Pe lopată apare rugina, pentru că a stat în ploaie și în zăpadă, adică în apă și aer.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! A doua: un măr căzut sub frunze, în livadă, care stă acolo până primăvara.', s: { obiecte: CAZ('🍎', 'mărul uitat în livadă') } },
  { c: 'C', poza: 'gandeste', t: 'S-a alterat sau a putrezit? Amândouă par la fel!' },
  { c: 'B', poza: 'arata', t: 'Bună întrebare! Sunt rude apropiate. Spunem alterare când alimentele noastre nu mai sunt bune de mâncat. Spunem putrezire când resturile se descompun în natură și devin încet pământ. Mărul din livadă putrezește.', s: { obiecte: RUDE } },
  { c: 'B', q: { text: 'Laptele uitat pe masă s-a acrit. Ce transformare este?', var: ['alterare', 'ruginire', 'coacere'], corect: 'alterare', bine: 'Bravo! Laptele e un aliment care s-a stricat: este alterare. Materialul nou îi dă gustul acru.', rau: 'Ruginirea e la fier, iar coacerea la aluat și fructe. Un aliment care se strică se alterează.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: rugina nu este o murdărie care se spală. Este chiar fierul, transformat. Fierul s-a unit cu oxigenul și cu apa, așa că un cui ruginit cântărește puțin mai mult decât cântărea înainte să ruginească. Iar dacă te zgârii într-un cui ruginit, spui imediat unui adult.', s: { obiecte: CUI } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: apa nu stinge orice foc. Pe uleiul aprins în tigaie nu se aruncă niciodată apă, pentru că ar împroșca ulei aprins în jur. Adultul oprește aragazul și pune capacul: focul rămâne fără aer.', s: { obiecte: TIGAIE } },
  { c: 'B', q: { text: 'Uleiul din tigaie a luat foc. Ce face adultul?', var: ['pune capacul', 'aruncă apă', 'suflă în foc'], corect: 'pune capacul', bine: 'Corect! Capacul îi taie focului aerul, iar fără oxigen arderea se oprește.', rau: 'Apa ar împroșca ulei aprins, iar suflatul aduce aer nou. Capacul îi taie focului aerul și îl stinge.' }, s: { obiecte: cu(TIGAIE, 'tg2', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Facem un experiment de o săptămână, cu trei cuie de fier la fel. Primul stă într-un borcan uscat și închis. Al doilea stă sub apă fiartă și răcită, acoperită cu un strat de ulei, ca aerul să nu ajungă la el. Al treilea stă pe jumătate în apă, la aer.', s: { obiecte: CUIE } },
  { c: 'C', poza: 'gandeste', t: 'Predicția mea: ruginește doar al treilea cui, pentru că doar el are și apă, și aer.' },
  { c: 'B', poza: 'bucuros', t: 'Observația, după o săptămână: al treilea cui e plin de rugină, mai ales acolo unde se întâlnesc apa și aerul. Primele două au rămas aproape curate. Concluzia: fierul are nevoie și de apă, și de aer ca să ruginească.', s: { obiecte: CUIE_GATA } },
  { c: 'B', q: { text: 'Ce am păstrat la fel la toate cele trei borcane?', var: ['cuiele, de același fel', 'apa din borcan', 'aerul din jur'], corect: 'cuiele, de același fel', bine: 'Bravo! Cuiele, borcanele, locul și timpul au fost aceleași. Diferite au fost doar apa și aerul din jurul cuiului.', rau: 'Am schimbat ce primea fiecare cui: apă, aer sau amândouă. Cuiele au fost la fel, ca să putem compara.' }, s: { obiecte: CUIE_GATA } },
  { c: 'B', poza: 'arata', t: 'Ultima aplicație, în grădină. Toamna, frunzele căzute nu se ard: fumul ne îmbolnăvește, iar focul poate scăpa și poate porni un incendiu. Le punem la compost, unde putrezesc și devin pământ hrănitor.', s: { obiecte: FRUNZE } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cele cinci transformări chimice și regulile lor.', s: { obiecte: [], card: { titlu: '⭐ Transformări cu materiale noi', randuri: ['Arderea are nevoie de material, căldură și oxigen; copiii nu aprind focul.', 'Fierul, cu oxigen și apă, devine rugină; vopseaua și uleiul îl apără.', 'Putrezirea întoarce resturile în pământ; alterarea strică alimentele.', 'Frigiderul, uscarea și borcanele închise încetinesc alterarea.', 'Coacerea: aluatul devine pâine, fructele devin dulci.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'În ardere, ruginire, putrezire, alterare și coacere apar materiale noi, care nu se mai întorc.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce îi trebuie focului ca să ardă?', null, 'material, căldură și aer', ['doar apă', 'doar lumină'], 'Focul are nevoie de un material care arde, de căldură și de oxigenul din aer.'),
    b('Cine are voie să aprindă chibriturile?', null, 'doar un adult', ['orice copil', 'colegul mai mare'], 'Copiii nu aprind focul. Chibriturile și brichetele sunt doar pentru adulți.'),
    b('Frunzele căzute devin pământ hrănitor prin:', null, 'putrezire', ['ruginire', 'ardere'], 'Ciupercile și bacteriile descompun frunzele, care putrezesc și devin compost.'),
    // mediu
    e('Cine strică alimentele uitate pe masă?', null, 'bacteriile și mucegaiurile', ['râmele', 'furnicile'], 'Bacteriile și mucegaiurile se hrănesc cu mâncarea și o alterează.'),
    e('Banana verde devine galbenă și dulce. Ce transformare este?', null, 'coacere', ['alterare', 'ardere'], 'Fructul se coace: amidonul se schimbă în zahăr.'),
    e('Care este o transformare fizică, fără material nou?', null, 'topirea gheții', ['arderea hârtiei', 'ruginirea cuiului'], 'La topire, materialul rămâne același: gheața e tot apă.'),
    // de gândire
    e('Care cui ruginește: în borcan uscat, sub apă cu ulei sau pe jumătate în apă?', null, 'pe jumătate în apă', ['în borcanul uscat', 'sub apă cu ulei'], 'Fierul ruginește doar când are și apă, și aer.'),
    e('De ce nu ardem frunzele căzute?', null, 'fumul ne îmbolnăvește', ['frunzele nu ard', 'cenușa e prea grea'], 'Fumul e dăunător, iar focul poate porni un incendiu. Frunzele se pun la compost.'),
  ];
}
