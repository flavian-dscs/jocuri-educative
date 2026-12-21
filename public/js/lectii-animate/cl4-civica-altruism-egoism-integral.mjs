// Educație civică, clasa a IV-a (varianta Integrală): lecția întreagă despre altruism și egoism – ce știm deja (binele și
// răul, perechile de valori; „Fata babei și fata moșneagului”, de Ion Creangă); egoismul (mă gândesc doar la mine, nu-mi
// pasă de ceilalți; latinescul ego = eu; ce pierde egoistul); altruismul (mă gândesc și la ceilalți, îi ajut fără să aștept
// ceva în schimb, chiar renunțând la ceva al meu; latinescul alter = celălalt; generozitatea); empatia, de unde pornește
// altruismul; voluntariatul; exersăm: sortăm fapte; capcane: grija de mine nu e egoism, să vrei să câștigi corect sau să
// spui „nu” nu e egoism, altruismul nu înseamnă să faci temele altuia, ajutorul pentru laude și schimbul nu sunt altruism;
// aplicăm: pe rând sau împreună, un proiect de voluntariat al clasei. Programa: „Valori morale: altruism/egoism”
// (competența 2.1). Întâmplare originală: „Cutia cu creioane”, de Bali. Variantele De bază și Completă:
// cl4-civica-altruism-egoism(-complet). Profesor: Bali.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-altruism-egoism-integral', baza: 'cl4-civica-altruism-egoism', titlu: 'Altruismul și egoismul', icon: '🤲', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-altruism-egoism'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este egoismul', 'Ce este altruismul', 'Empatia și voluntariatul', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 14 ? { cls: 'ingust' } : {}), x, y, m });

const CREIOANE = [ob('cr', '🖍️', 'cutia nouă a Sofiei', 150, 140, 100), ob('so', '👧', 'Sofia', 330, 140, 90), ob('ra', '🧒', 'Radu, fără creioane', 500, 140, 90)];
const PERECHI = [et('p0', 'Perechi de valori opuse', 312, 50, '#e5e7eb', 22), et('p1', 'binele – răul', 312, 125, '#dcfce7', 22), et('p2', 'cinstea – necinstea', 312, 190, '#dcfce7', 22), et('p3', 'altruismul – egoismul', 312, 255, '#bbf7d0', 24)];
const BASM = [ob('m1', '🐕', 'o cățelușă bolnavă', 110, 110, 70), ob('m2', '🍐', 'un păr cu omizi', 250, 110, 70), ob('m3', '⛲', 'o fântână', 390, 110, 70), ob('m4', '🔥', 'un cuptor', 530, 110, 70),
  et('m5', 'Fata moșneagului: ajută pe toți.', 312, 240, '#bbf7d0', 21), et('m6', 'Fata babei: trece pe lângă toți.', 312, 305, '#fecaca', 21)];
const EGO = [et('eg', 'EGOISMUL', 312, 45, '#fecaca', 26), et('e1', 'mă gândesc doar la mine', 312, 120, '#fee2e2', 21), et('e2', 'vreau totul pentru mine', 312, 180, '#fee2e2', 21), et('e3', 'nu-mi pasă de ceilalți', 312, 240, '#fee2e2', 21),
  et('e4', 'ego = eu (în latină)', 312, 315, '#e5e7eb', 18)];
const SEMNE_EGO = rand([['x1', '🍕', 'cea mai mare felie'], ['x2', '⚽', 'nu dă mingea'], ['x3', '🥇', 'mereu primul'], ['x4', '🧹', 'nu ajută']], 140, { m: 75, cls: 'ingust' });
const ALTRU = [et('al', 'ALTRUISMUL', 312, 45, '#bbf7d0', 26), et('a1', 'mă gândesc și la ceilalți', 312, 120, '#dcfce7', 21), et('a2', 'ajut fără să cer ceva în schimb', 312, 180, '#dcfce7', 21), et('a3', 'renunț uneori la ceva al meu', 312, 240, '#dcfce7', 21),
  et('a4', 'alter = celălalt (în latină)', 312, 315, '#e5e7eb', 18)];
const EXEMPLE = rand([['x1', '🧸', 'donez jucării'], ['x2', '💺', 'cedez locul'], ['x3', '📘', 'explic lecția'], ['x4', '🍎', 'împart gustarea']], 140, { m: 75, cls: 'ingust' });
const EMPATIE = [ob('m1', '👀', 'observ', 130, 130, 90), ob('m2', '💗', 'simt ce simte', 312, 130, 90), ob('m3', '🤲', 'ajut', 494, 130, 90), et('m4', 'Empatia: mă pun în locul celuilalt.', 312, 270, '#bbf7d0', 21)];
const VOLUNTAR = [ob('v1', '📚', 'cărți pentru o bibliotecă', 130, 120, 85), ob('v2', '🌳', 'curățenie în parc', 312, 120, 85), ob('v3', '🐾', 'hrană la adăpost', 494, 120, 85),
  et('v4', 'Voluntariat: de bunăvoie, fără plată.', 312, 280, '#fde68a', 21)];
const SORT = [
  et('f1', 'Îi țin prietenului loc la coadă.', 312, 60, '#e5e7eb', 19),
  et('f2', 'Îi dau colegului jumătate din plastilină.', 312, 125, '#e5e7eb', 19),
  et('f3', 'Iau trei felii de pizza, deși alții n-au.', 312, 190, '#e5e7eb', 19),
  et('f4', 'Îl învăț pe frățior să-și lege șireturile.', 312, 255, '#e5e7eb', 19),
  et('f5', 'Ajut la strânsul mesei, deși voiam joacă.', 312, 320, '#e5e7eb', 19),
];
const SORTAT = cu(cu(SORT, ['f2', 'f4', 'f5'], { bg: '#bbf7d0' }), ['f1', 'f3'], { bg: '#fecaca' });
const GRIJA = [ob('g1', '🛌', 'mă odihnesc', 130, 130, 80), ob('g2', '📒', 'îmi fac temele', 312, 130, 80), ob('g3', '🥗', 'mănânc sănătos', 494, 130, 80),
  et('g4', 'Grija de mine nu e egoism.', 312, 270, '#bbf7d0', 22)];
const CASTIG = [ob('cs1', '🏆', 'vreau să câștig', 170, 130, 100), ob('cs2', '🙅', 'spun nu la ce e rău', 454, 130, 100), et('cs3', 'Nici acestea nu sunt egoism.', 312, 280, '#bbf7d0', 22)];
const TEME = [{ ...et('t1', 'Îți fac eu tema!', 312, 110, '#fecaca', 26), tai: true }, et('t2', 'Hai să-ți explic cum se face.', 312, 230, '#bbf7d0', 26)];
const FALS = [{ ...et('l1', 'Ajut ca să fiu lăudat.', 312, 100, '#fecaca', 24), tai: true }, { ...et('l2', 'Dau doar cui îmi dă și mie.', 312, 190, '#fecaca', 24), tai: true }, et('l3', 'Altruistul nu cere nimic înapoi.', 312, 290, '#bbf7d0', 22)];
const RAND = [ob('r1', '🎠', 'un singur leagăn', 140, 140, 90), ob('r2', '⏱️', 'pe rând', 312, 140, 90), ob('r3', '🤝', 'împreună', 484, 140, 90)];
const PLAN = ['1. Strângem cărți citite, în stare bună.', '2. Le sortăm pe vârste.', '3. Scriem o scrisoare pentru cititori.', '4. Le trimitem unei școli dintr-un sat.'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi învățăm toată lecția despre altruism și egoism: ce înseamnă, de unde vin cuvintele, ce este empatia și ce este voluntariatul.', s: { obiecte: [ob('in', '🤲', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Sofia a primit o cutie nouă cu creioane colorate. La ora de desen, Radu și-a uitat creioanele acasă și i-a cerut unul. Sofia a strâns cutia la piept: Sunt noi, nu le dau nimănui!', s: { obiecte: CREIOANE } },
  { c: 'C', poza: 'gandeste', t: 'Creioanele erau ale ei. Dar Radu a rămas fără să deseneze toată ora?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Aflăm imediat. Întâi, ce știi deja. Binele ajută și nu rănește, iar valorile morale au perechi opuse: binele și răul, cinstea și necinstea. Azi învățăm încă o pereche: altruismul și egoismul.', s: { obiecte: PERECHI } },
  { c: 'B', poza: 'arata', t: 'Le-ai întâlnit în povestea lui Ion Creangă, Fata babei și fata moșneagului. Pe drum, fata moșneagului a îngrijit o cățelușă bolnavă, a curățat un păr de omizi, a curățat o fântână și a lipit un cuptor. Fata babei a trecut pe lângă toate, grăbită să ia răsplata.', s: { obiecte: BASM } },
  { c: 'B', q: { text: 'Cum s-a purtat fata moșneagului pe drum?', var: ['i-a ajutat pe toți cei care aveau nevoie', 'a trecut grăbită pe lângă ei', 'a cerut plată pentru ajutor'], corect: 'i-a ajutat pe toți cei care aveau nevoie', bine: 'Corect! Ea a ajutat fără să ceară nimic în schimb.', rau: 'Grăbită a fost fata babei. Fata moșneagului i-a ajutat pe toți, fără să ceară ceva.' }, s: { obiecte: BASM } },
  { c: 'B', q: { text: 'La ce se gândea fata babei?', var: ['doar la ea și la răsplată', 'la cățelușa bolnavă', 'la fântâna părăsită'], corect: 'doar la ea și la răsplată', bine: 'Exact! Ea se gândea doar la ea însăși.', rau: 'Fata babei nu s-a oprit la cățelușă sau la fântână. Se gândea doar la ea și la răsplată.' } },

  // Ce este egoismul
  { cap: 2, c: 'B', poza: 'arata', t: 'Egoismul înseamnă să te gândești doar la tine, la ce vrei tu, fără să-ți pese de ceilalți. Cuvântul vine din latinescul ego, care înseamnă eu.', s: { obiecte: EGO } },
  { c: 'B', poza: 'arata', t: 'Egoismul se vede des: cine ia mereu cea mai mare felie, cine nu dă nimănui mingea, cine vrea să fie mereu primul, cine nu ajută la curățenie, dar vrea camera curată.', s: { obiecte: SEMNE_EGO } },
  { c: 'B', poza: 'arata', t: 'Egoistul pare că are mai mult, dar pierde ceva important: prietenii se îndepărtează de el și nu mai au încredere în el. Iar când are și el nevoie, nimeni nu se grăbește să-l ajute.', s: { obiecte: cu(EGO, 'e3', { lumina: true }) } },
  { c: 'B', q: { text: 'Care faptă arată egoism?', var: ['iau toate creioanele doar pentru mine', 'împart creioanele cu colegul', 'îi împrumut o carioca'], corect: 'iau toate creioanele doar pentru mine', bine: 'Corect! Cine ia tot pentru el nu se gândește că și ceilalți vor să coloreze.', rau: 'Să împarți și să împrumuți sunt fapte frumoase. Să iei totul doar pentru tine e egoism.' }, s: { obiecte: SEMNE_EGO } },
  { c: 'B', q: { text: 'Ce înseamnă cuvântul latinesc ego?', var: ['eu', 'celălalt', 'prieten'], corect: 'eu', bine: 'Bravo! Egoistul spune mereu: eu, eu, eu.', rau: 'Alter înseamnă celălalt. Ego înseamnă eu. De aici vine egoismul.' }, s: { obiecte: EGO } },

  // Ce este altruismul
  { cap: 3, c: 'B', poza: 'arata', t: 'Opusul egoismului este altruismul: să te gândești și la ceilalți și să-i ajuți fără să aștepți ceva în schimb, chiar dacă renunți la ceva al tău. Cuvântul vine din latinescul alter, adică celălalt.', s: { obiecte: ALTRU } },
  { c: 'B', poza: 'arata', t: 'Exemple de altruism: donezi jucăriile cu care nu te mai joci, cedezi locul în autobuz unui om în vârstă, îi explici lecția unui coleg, împarți gustarea cu cine și-a uitat-o pe a lui.', s: { obiecte: EXEMPLE } },
  { c: 'B', poza: 'arata', t: 'Un cuvânt înrudit este generozitatea: să dai cu drag din ce ai: lucruri, timp sau ajutor. Omul generos se bucură când îi poate bucura pe alții.', s: { obiecte: cu(EXEMPLE, 'x4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă altruismul?', var: ['să-i ajut pe alții fără să cer ceva în schimb', 'să mă gândesc doar la mine', 'să ajut doar pe bani'], corect: 'să-i ajut pe alții fără să cer ceva în schimb', bine: 'Bravo! Altruistul se gândește și la ceilalți.', rau: 'Să te gândești doar la tine este egoism, iar ajutorul pe bani este un târg. Altruismul înseamnă să ajuți fără să ceri ceva în schimb.' }, s: { obiecte: ALTRU } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă ajut pe cineva, iar el îmi spune mulțumesc? Mai este altruism?' },
  { c: 'B', poza: 'arata', t: 'Da! Un mulțumesc nu este o plată. Altruistul nu ajută ca să primească ceva. Dacă primește totuși o bucurie, aceasta e un dar, nu o răsplată cerută.', s: { obiecte: ALTRU } },
  { c: 'B', q: { text: 'Care faptă este altruistă?', var: ['cedez locul unui bunic în autobuz', 'mă așez repede pe ultimul loc liber', 'împing ca să urc primul'], corect: 'cedez locul unui bunic în autobuz', bine: 'Corect! Renunți la ceva al tău ca să-l ajuți pe altul.', rau: 'Să te grăbești spre loc sau să împingi înseamnă să te gândești doar la tine. Altruist este să cedezi locul.' } },

  // Empatia și voluntariatul
  { cap: 4, c: 'B', poza: 'arata', t: 'De unde pornește altruismul? Din empatie. Empatia înseamnă să te pui în locul celuilalt: observi că are nevoie, simți ce simte el, apoi faci ceva.', s: { obiecte: EMPATIE } },
  { c: 'B', poza: 'arata', t: 'Așa s-a întâmplat cu Sofia. L-a văzut pe Radu stând trist, cu foaia goală. Și-a amintit cum s-a simțit ea când își uitase penarul. Atunci i-a întins cutia: Ia ce culori vrei!', s: { obiecte: cu(CREIOANE, 'ra', { lumina: true }) } },
  { c: 'B', q: { text: 'De unde pornește altruismul?', var: ['din empatie', 'din dorința de laude', 'din frică'], corect: 'din empatie', bine: 'Corect! Când simți ce simte celălalt, vrei să-l ajuți.', rau: 'Laudele și frica nu sunt altruism. Altruismul pornește din empatie: simți ce simte celălalt.' }, s: { obiecte: EMPATIE } },
  { c: 'B', q: { text: 'Un coleg plânge pentru că a pierdut la un concurs. Ce faci, dacă te pui în locul lui?', var: ['înțeleg cum se simte și îl încurajez', 'îi spun că nu e mare lucru', 'râd că a pierdut'], corect: 'înțeleg cum se simte și îl încurajez', bine: 'Bravo! Te-ai pus în locul lui.', rau: 'Dacă râzi sau spui că nu e mare lucru, nu te pui în locul lui. Empatia înseamnă să înțelegi cum se simte și să-l încurajezi.' }, s: { obiecte: EMPATIE } },
  { c: 'B', poza: 'arata', t: 'O formă de altruism este voluntariatul: muncă făcută de bunăvoie, fără plată, pentru alții. Cel care o face se numește voluntar.', s: { obiecte: VOLUNTAR } },
  { c: 'B', poza: 'arata', t: 'Și copiii pot fi voluntari, cu știrea părinților: strâng cărți pentru o bibliotecă, fac curățenie în parc, duc hrană la un adăpost de animale sau ajută o vecină în vârstă la cumpărături.', s: { obiecte: cu(VOLUNTAR, ['v1', 'v2', 'v3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este voluntariatul?', var: ['muncă de bunăvoie, fără plată, pentru alții', 'muncă pe bani mulți', 'o temă obligatorie'], corect: 'muncă de bunăvoie, fără plată, pentru alții', bine: 'Bravo! Voluntarul ajută pentru că îi pasă.', rau: 'Voluntarul nu primește bani și nu e obligat. El muncește de bunăvoie pentru alții.' }, s: { obiecte: VOLUNTAR } },

  // Exersăm împreună
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt cinci fapte. Care sunt altruiste și care sunt egoiste?', s: { obiecte: SORT } },
  { c: 'C', poza: 'gandeste', t: 'Plastilina, șireturile și strânsul mesei sunt altruiste. Pizza e egoistă. Iar locul la coadă e frumos față de prieten!' },
  { c: 'B', poza: 'arata', t: 'Ai sortat bine patru fapte. Locul la coadă e frumos față de prieten, dar nedrept față de cei care așteaptă de mult. Este tot egoism, doar împărțit cu un prieten.', s: { obiecte: cu(SORTAT, 'f1', { lumina: true }) } },
  { c: 'B', q: { text: 'Mai e o singură felie de tort, iar tu și sora ta o vreți. Ce e altruist?', var: ['o împărțim în două', 'o iau eu, repede', 'o ascund pentru mai târziu'], corect: 'o împărțim în două', bine: 'Bravo! Vă bucurați amândoi.', rau: 'Dacă o iei sau o ascunzi, te gândești doar la tine. O împărțiți și vă bucurați amândoi.' } },

  // Capcane
  { cap: 6, c: 'C', poza: 'gandeste', t: 'Atunci, ca să nu mă gândesc doar la mine, trebuie să dau tot ce am?' },
  { c: 'B', poza: 'arata', t: 'Nu! Prima capcană: să crezi că grija de tine e egoism. Să mănânci, să te odihnești, să-ți faci temele sunt nevoile tale. Altruismul înseamnă să nu-i uiți pe ceilalți, nu să te uiți pe tine.', s: { obiecte: GRIJA } },
  { c: 'B', q: { text: 'Ai obosit și vrei să te odihnești după teme. Este egoism?', var: ['nu, e grijă de mine', 'da, e egoism'], corect: 'nu, e grijă de mine', bine: 'Corect! Odihna e o nevoie, nu egoism.', rau: 'Să te odihnești când ai nevoie nu e egoism. Egoismul înseamnă să nu-ți pese deloc de alții.' }, s: { obiecte: GRIJA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să crezi că e egoist să vrei să câștigi sau să spui nu. E firesc să vrei să ajungi primul, dacă joci corect. Și e corect să spui nu când cineva îți cere ceva rău.', s: { obiecte: CASTIG } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să crezi că altruismul înseamnă să faci temele altuia. Dacă i le faci, colegul nu învață nimic. Îl ajuți cu adevărat când îi explici.', s: { obiecte: TEME } },
  { c: 'B', q: { text: 'Un coleg îți cere să-i faci tema. Cum îl ajuți cu adevărat?', var: ['îi explic exercițiile', 'îi scriu eu tema', 'îi dau caietul meu'], corect: 'îi explic exercițiile', bine: 'Corect! Așa se descurcă și singur data viitoare.', rau: 'Dacă îi scrii tema sau îi dai caietul, nu învață nimic. Îl ajuți cu adevărat când îi explici.' }, s: { obiecte: TEME } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: ajutorul făcut doar ca să te laude alții. Cine ajută ca să fie văzut se gândește tot la el. Și a cincea: împart doar cu cine îmi dă și mie. Asta e un schimb, nu altruism.', s: { obiecte: FALS } },
  { c: 'B', q: { text: 'Ilinca împarte bomboane doar cu cine îi dă și ei ceva. Este altruism?', var: ['nu, este un schimb', 'da, este altruism'], corect: 'nu, este un schimb', bine: 'Bravo! Altruistul nu așteaptă nimic în schimb.', rau: 'Ilinca așteaptă ceva înapoi, deci face un schimb. Altruismul nu cere nimic în schimb.' }, s: { obiecte: FALS } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum aplici. Când e un singur lucru pentru mai mulți, îl folosim pe rând sau inventăm un joc în care încăpem toți.', s: { obiecte: RAND } },
  { c: 'B', q: { text: 'E un singur leagăn în parc și sunteți trei copii. Ce e corect?', var: ['ne dăm pe rând', 'stau eu toată ziua', 'îi împing pe ceilalți'], corect: 'ne dăm pe rând', bine: 'Bravo! Așa se bucură toți.', rau: 'Dacă stai toată ziua sau îi împingi pe alții, doar tu te bucuri. Pe rând, se bucură toți.' }, s: { obiecte: RAND } },
  { c: 'B', poza: 'arata', t: 'Clasa poate face și un mic proiect de voluntariat. Iată un plan: cărți pentru școala dintr-un sat.', s: { obiecte: [ob('pl', '📦', '', 312, 60, 70)], creta: PLAN, cretaY: 120 } },
  { c: 'B', q: { text: 'Ce cărți dăm la proiect?', var: ['cărți în stare bună, pe care le-am citit', 'cărți rupte, de aruncat', 'cărțile colegilor, fără să-i întrebăm'], corect: 'cărți în stare bună, pe care le-am citit', bine: 'Corect! Altruismul înseamnă să dai ceva bun, ca pentru un prieten.', rau: 'Cărțile rupte nu ajută pe nimeni, iar pe ale colegilor nu le luăm fără să-i întrebăm. Dăm cărți în stare bună.' }, s: { obiecte: [ob('cr', '📚', '', 312, 150, 120)], creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Și Sofia? La sfârșitul orei, desenele ei și ale lui Radu au fost puse amândouă pe panou. Sofia n-a cerut nimic în schimb, dar a simțit că o bucurie împărțită e o bucurie dublă.', s: { obiecte: CREIOANE } },
  { c: 'C', poza: 'bucuros', t: 'Mâine îl chem în joc pe colegul nou. Pentru el poate fi cea mai frumoasă clipă a zilei!' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Egoismul: mă gândesc doar la mine (ego = eu).', 'Altruismul: mă gândesc și la ceilalți și îi ajut fără răsplată (alter = celălalt).', 'Altruismul pornește din empatie: simt ce simte celălalt.', 'Voluntariatul: ajut de bunăvoie, fără plată.', 'Grija de mine, câștigul corect și un nu spus la ce e rău nu sunt egoism.', 'Ajutorul pentru laude și schimbul nu sunt altruism.', 'Ce e pentru mai mulți folosim pe rând sau împreună.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Egoism: grija doar pentru mine.', 'Altruism: grija și pentru ceilalți, fără răsplată.', 'Empatie: mă pun în locul celuilalt.', 'Generozitate: dau cu drag din ce am.', 'Voluntariat: muncă de bunăvoie, fără plată.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Egoismul înseamnă să te gândești doar la tine, fără să-ți pese de ceilalți (latinescul ego = eu).',
    'Altruismul înseamnă să te gândești și la ceilalți și să-i ajuți fără să aștepți ceva în schimb (latinescul alter = celălalt).',
    'Altruismul pornește din empatie: mă pun în locul celuilalt și simt ce simte el.',
    'Voluntariatul este munca făcută de bunăvoie, fără plată, pentru alții.',
    'Grija de mine (odihnă, teme, hrană) nu este egoism. Nici să vreau să câștig corect sau să spun „nu” la ce e rău.',
    'Ajutorul dat doar ca să fiu lăudat și împărțitul doar cu cine îmi dă și mie nu sunt altruism.',
    'Când e un singur lucru pentru mai mulți, îl folosim pe rând sau împreună.',
  ],
  cuvinte: [
    { cuvant: 'egoism', sens: 'grija doar pentru tine, fără să-ți pese de alții' },
    { cuvant: 'altruism', sens: 'grija și pentru ceilalți, ajutor fără răsplată' },
    { cuvant: 'empatie', sens: 'să te pui în locul celuilalt și să simți ce simte el' },
    { cuvant: 'generozitate', sens: 'să dai cu drag din ce ai' },
    { cuvant: 'voluntariat', sens: 'muncă făcută de bunăvoie, fără plată, pentru alții' },
  ],
  intrebari: [
    { q: 'Ce este altruismul? Dă un exemplu.', r: 'Să-i ajuți pe alții fără să aștepți ceva în schimb. Exemplu: cedez locul unui om în vârstă.' },
    { q: 'Este egoism să te odihnești după teme?', r: 'Nu. Grija de mine nu este egoism.' },
    { q: 'Ce este voluntariatul?', r: 'Muncă făcută de bunăvoie, fără plată, pentru alții.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Egoistul se gândește doar la el. Altruistul se gândește și la ceilalți și îi ajută fără să ceară ceva în schimb.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Egoismul înseamnă să te gândești...', null, 'doar la tine', ['și la ceilalți', 'la natură']),
    e('Altruismul înseamnă să-i ajuți pe alții...', null, 'fără să ceri ceva în schimb', ['doar pe bani', 'doar dacă te laudă']),
    e('Care faptă este altruistă?', null, 'îi explic lecția unui coleg', ['iau cea mai mare felie', 'nu dau nimănui mingea']),
    e('Care faptă este egoistă?', null, 'nu las pe nimeni să se joace cu mingea', ['împart gustarea', 'donez jucării']),
    e('Ce înseamnă cuvântul latinesc alter?', null, 'celălalt', ['eu', 'câștig'], 'De aici vine altruismul: grija pentru celălalt.'),
    // mediu
    e('De unde pornește altruismul?', null, 'din empatie', ['din frică', 'din dorința de laude'], 'Empatia: mă pun în locul celuilalt.'),
    e('Ce este voluntariatul?', null, 'muncă de bunăvoie, fără plată', ['o meserie bine plătită', 'o temă obligatorie'], 'Voluntarul ajută pentru că îi pasă.'),
    e('În povestea lui Creangă, cine i-a ajutat pe toți pe drum?', null, 'fata moșneagului', ['fata babei', 'niciuna'], 'Fata babei se gândea doar la răsplată.'),
    e('E un singur leagăn pentru trei copii. Ce e corect?', null, 'ne dăm pe rând', ['stă cel mai mare toată ziua', 'cine ajunge primul nu mai pleacă'], 'Ce e pentru mai mulți folosim pe rând sau împreună.'),
    e('Să-ți faci temele în loc să te joci cu prietenii e egoism?', null, 'nu, e grija de mine', ['da, e egoism'], 'Grija de tine nu e egoism.'),
    // de gândire
    e('Ilinca împarte doar cu cine îi dă și ei. Ce face?', null, 'un schimb', ['altruism', 'voluntariat'], 'Altruismul nu cere nimic în schimb.'),
    e('Un coleg îți cere să-i faci tema. Cum îl ajuți cu adevărat?', null, 'îi explic cum se face', ['îi scriu eu tema', 'îi dau caietul meu'], 'Dacă îi faci tema, nu învață nimic.'),
    e('De ce e egoist să-i ții prietenului locul la coadă?', null, 'e nedrept față de cei care așteaptă', ['pentru că prietenul e egoist', 'nu e egoist deloc'], 'Altruismul adevărat nu face rău altora ca să-i ajute pe ai tăi.'),
    e('Cineva ajută doar când îl vede învățătoarea, ca să fie lăudat. E altruism?', null, 'nu, se gândește tot la el', ['da, e altruism'], 'Altruistul ajută și când nu-l vede nimeni.'),
  ];
}
