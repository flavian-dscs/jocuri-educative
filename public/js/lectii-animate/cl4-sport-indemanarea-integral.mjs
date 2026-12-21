// Educație fizică, clasa a IV-a (varianta Completă / integrală): toată lecția despre îndemânare. Ce știm deja
// (îndemânarea, calitate motrică; coordonarea, ochi–mână și ochi–picior; ambidextria, partea dominantă și nedominantă;
// echilibrul static și dinamic, baza de sprijin, cele trei ajutoare). Coordonarea segmentelor în acțiuni de complexitate
// crescândă (de pe loc în deplasare, încet apoi repede, o mișcare apoi mai multe, singur apoi cu partener și adversar;
// mișcări simultane diferite); coordonarea cu partenerul (ritmul comun, comunicarea, pasa în fața colegului) și cu
// adversarul (observarea, anticiparea, fenta, protejarea mingii, fără contact dur); mânuirea obiectelor (mingea, coarda,
// racheta, paleta, crosa) și ambidextria (driblingul cu mâna dinspre partea liberă); coordonarea ochi–mână în sarcini
// complexe și echilibrul în condiții grele; îndemânarea cu viteza, forța și rezistența. Capcane și siguranță; aplicăm:
// parcursul de îndemânare, exersarea sigură acasă, jocul Elasticul; fișa. Profesor: Iepu.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-indemanarea-integral', baza: 'cl4-sport-indemanarea', titlu: 'Îndemânarea în acțiuni tot mai complexe, cu partener și adversar', icon: '🤹', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/elasticul/', programa: ['4-educatie-fizica-indemanarea'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Coordonarea, de la simplu la complex', 'Cu partener și cu adversar', 'Obiectele și ambidextria', 'Ochii și echilibrul', 'Îndemânarea cu alte calități', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const START = [ob('s1', '🤹', null, 200, 140, 120), ob('s2', '🐇', 'Iepu, cel iute', 430, 140, 110)];
const CALITATI = [
  et('d1', 'Îndemânarea: mișcări precise, ușoare, la timp', 312, 50, '#ffffff', 21),
  et('d2', 'calitățile motrice', 312, 108, '#fde68a', 24),
  ...coloanaCuv([['q1', 'viteza'], ['q2', 'îndemânarea'], ['q3', 'forța'], ['q4', 'rezistența'], ['q5', 'mobilitatea']], 160, { m: 20, bg: '#bfdbfe' }, 46),
];
const STIUTE = [
  ...randCuv([['t1', 'coordonarea'], ['t2', 'ambidextria'], ['t3', 'echilibrul']], 60, { m: 22, bg: '#fde68a' }),
  et('t4', 'ochi–mână, ochi–picior', 104, 140, '#ffffff', 16),
  et('t5', 'dominantă / nedominantă', 312, 140, '#ffffff', 16),
  et('t6', 'static / dinamic', 520, 140, '#ffffff', 16),
  et('t7', 'baza de sprijin mare și corpul jos: mai stabil', 312, 240, '#bbf7d0', 20),
  et('t8', 'ajutoare: ochii, urechea internă, mușchii', 312, 300, '#bbf7d0', 20),
];
const TREPTE = coloanaCuv([
  ['p1', 'de pe loc ➜ în mers ➜ în alergare'],
  ['p2', 'încet ➜ tot mai repede'],
  ['p3', 'o mișcare ➜ mai multe, legate'],
  ['p4', 'singur ➜ cu partener ➜ cu adversar'],
], 70, { m: 22, bg: '#bbf7d0' }, 70);
const DRIBLING = coloanaCuv([
  ['r1', '1. dribling pe loc, cu o mână'],
  ['r2', '2. dribling în mers, schimbând mâna'],
  ['r3', '3. dribling în alergare, printre jaloane'],
  ['r4', '4. dribling cu un adversar alături'],
], 70, { m: 21, bg: '#fde68a' }, 70);
const BRATE = [ob('b1', '🔄', 'brațul drept: înainte', 200, 140, 90), ob('b2', '🔃', 'brațul stâng: înapoi', 424, 140, 90), et('b3', 'încet întâi, apoi mai repede', 312, 300, '#bfdbfe', 21)];
const PARTENER = coloanaCuv([
  ['a1', '👀 îl privesc'],
  ['a2', '🗣️ îl strig pe nume'],
  ['a3', '🎯 pasez spre pieptul lui'],
  ['a4', '🏃 dacă aleargă: puțin în fața lui'],
], 70, { m: 22, bg: '#bbf7d0' }, 70);
const ADVERSAR = coloanaCuv([
  ['d1', '👀 îl urmăresc cu privirea'],
  ['d2', '🧠 îi ghicesc intenția'],
  ['d3', '↔️ fenta: arăt o parte, plec în cealaltă'],
  ['d4', '🛡️ țin corpul între minge și el'],
  ['d5', '🚫 fără împins, ținut sau lovit'],
], 50, { m: 21, bg: '#bfdbfe' }, 64);
const OBIECTE = [
  ...rand([['o1', '🏀', 'mingea'], ['o2', '🪢', 'coarda'], ['o3', '🏸', 'racheta'], ['o4', '🏓', 'paleta'], ['o5', '🏑', 'crosa']], 100, { m: 60 }),
  et('o6', 'mingea: o împing cu degetele, privesc înainte', 312, 225, '#fde68a', 20),
  et('o7', 'racheta, paleta: privesc mingea până o lovesc', 312, 280, '#fde68a', 20),
  et('o8', 'crosa: jos, aproape de sol', 312, 335, '#fecdd3', 20),
];
const AMBI = [
  ob('m1', '🧍', 'adversarul, în stânga', 150, 140, 80), ob('m2', '⛹️', 'eu', 312, 140, 80), ob('m3', '🏀', 'mingea, în dreapta', 474, 140, 70),
  et('m4', 'driblez cu mâna dinspre partea liberă', 312, 290, '#bbf7d0', 21),
];
const OCHI = [
  ob('c1', '👀', 'urmăresc mingea în zbor', 140, 120, 80),
  ob('c2', '🧱', 'mingea care sare din perete', 330, 120, 80),
  ob('c3', '🎯', 'la țintă, de aproape, apoi de departe', 520, 120, 80),
];
const ECHILIBRU = coloanaCuv([
  ['e1', 'pe o suprafață îngustă: banca'],
  ['e2', 'după întoarceri și rotiri'],
  ['e3', 'cu un obiect în mâini sau pe cap'],
  ['e4', 'privirea fixată pe un punct din față'],
  ['e5', 'pe bancă: doar la sală, cu profesorul'],
], 50, { m: 21, bg: '#bfdbfe' }, 64);
const COMBIN = [
  ob('k1', '⚡', 'cu viteza: slalom rapid cu mingea', 110, 120, 76),
  ob('k2', '💪', 'cu forța: aruncare precisă, departe', 312, 120, 76),
  ob('k3', '🔄', 'cu rezistența: precis și când obosești', 514, 120, 76),
];
const CAPCANE = coloanaCuv([
  ['x1', 'privesc doar mingea'],
  ['x2', 'folosesc doar mâna „bună”'],
  ['x3', 'pasez unde e colegul acum'],
  ['x4', 'repede, înainte să știu mișcarea'],
  ['x5', 'împing sau țin adversarul'],
  ['x6', 'ridic racheta, crosa lângă colegi'],
], 45, { m: 21, bg: '#fecdd3' }, 54);
const PARCURS = [
  et('pc', 'Parcursul de îndemânare', 312, 30, '#ffffff', 22),
  ...coloanaCuv([
    ['q1', '1. dribling printre jaloane, schimbând mâna'],
    ['q2', '2. pase în doi, din mers'],
    ['q3', '3. lovituri cu paleta, la perete'],
    ['q4', '4. pe banca de gimnastică, cu săculețul pe cap'],
    ['q5', '5. aruncare la țintă, cu mâna nedominantă'],
  ], 85, { m: 19, bg: '#fde68a' }, 54),
];
const SOSETE = [ob('s1', '🧦', 'minge din șosete', 200, 140, 90), et('s2', 'arunc ➜ bat din palme ➜ prind', 400, 140, '#bbf7d0', 20), et('s3', 'apoi: două bătăi · mâna cealaltă', 312, 290, '#fde68a', 21)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, iepurașul cel iute. Azi facem toată lecția despre îndemânare: cum legăm mișcări tot mai complexe, cum jucăm cu un partener și cu un adversar, cum mânuim obiectele și cum ne păstrăm echilibrul.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'La ce-mi folosește îndemânarea, în afară de ora de sport?' },
  { c: 'B', poza: 'arata', t: 'Peste tot! Când treci printr-un loc aglomerat și te ferești de oameni. Când duci o tavă și deschizi ușa cu cealaltă mână. Sau când prinzi din zbor cheile aruncate de un prieten.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce știm deja? Îndemânarea e o calitate motrică, alături de viteză, forță, rezistență și mobilitate. Un copil îndemânatic face mișcările precis, ușor și la momentul potrivit și învață repede o mișcare nouă.', s: { obiecte: cu(CALITATI, 'q2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Are trei părți. Coordonarea: părțile corpului lucrează împreună, ca ochii și mâinile la prindere. Ambidextria: folosim bine ambele mâini și ambele picioare. Partea cu care lucrăm mai ușor e dominantă, cealaltă e nedominantă.', s: { obiecte: STIUTE } },
  { c: 'B', poza: 'arata', t: 'Și echilibrul: static, când stăm pe loc, și dinamic, când ne mișcăm. O bază de sprijin mare și corpul mai jos ne fac mai stabili. Ne ajută ochii, urechea internă și mușchii.', s: { obiecte: cu(STIUTE, ['t3', 't6', 't7', 't8'], { lumina: true }) } },
  { c: 'B', q: { text: 'Mergi pe o linie fără să cazi. Ce fel de echilibru folosești?', var: ['dinamic', 'static'], corect: 'dinamic', bine: 'Corect! Te miști și nu cazi: echilibru dinamic.', rau: 'Echilibrul static e pe loc. Când mergi, echilibrul e dinamic.' }, s: { obiecte: STIUTE } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra mergem mai departe: mișcări tot mai complexe, cu partener și cu adversar, cu obiecte din jocurile sportive și împreună cu celelalte calități.' },

  // Coordonarea, de la simplu la complex
  { cap: 2, c: 'B', poza: 'arata', t: 'Coordonarea segmentelor înseamnă că brațele, picioarele, trunchiul și capul lucrează împreună. O facem tot mai grea, pas cu pas: de pe loc, apoi în deplasare; încet, apoi repede; o mișcare, apoi mai multe legate; singur, apoi cu partener și cu adversar.', s: { obiecte: TREPTE } },
  { c: 'B', poza: 'arata', t: 'Uite driblingul în patru trepte. Pe loc, cu o mână. În mers, schimbând mâna. În alergare, printre jaloane. Apoi cu un adversar alături. Trecem la treapta următoare doar când cea de dinainte iese bine.', s: { obiecte: DRIBLING } },
  { c: 'B', poza: 'arata', t: 'Cel mai greu e când părțile corpului fac lucruri diferite în același timp. Ridică-te și încearcă, cu loc liber în jur: rotește brațul drept înainte și brațul stâng înapoi.', s: { obiecte: BRATE } },
  { c: 'C', poza: 'gandeste', t: 'Brațele mele vor să se rotească la fel!' },
  { c: 'B', poza: 'arata', t: 'E normal. Începe foarte încet, cu cercuri mici, și numără cu voce tare. După câteva încercări, creierul învață mișcarea. Întâi corect și încet, apoi tot mai repede.', s: { obiecte: cu(BRATE, 'b3', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum facem o mișcare de îndemânare tot mai grea?', var: ['de la simplu la complex', 'direct cea mai grea', 'doar foarte repede'], corect: 'de la simplu la complex', bine: 'Corect! Adăugăm câte ceva: deplasarea, viteza, partenerul, adversarul.', rau: 'Dacă începem cu cea mai grea, greșim mereu. Mergem pas cu pas, de la simplu la complex.' }, s: { obiecte: TREPTE } },
  { c: 'B', q: { text: 'Care dintre aceste exerciții este cel mai complex?', var: ['dribling în alergare, printre jaloane', 'dribling pe loc, cu o mână'], corect: 'dribling în alergare, printre jaloane', bine: 'Bravo! Ai deplasare, viteză și ocolirea jaloanelor, toate deodată.', rau: 'Pe loc, cu o mână, e treapta cea mai ușoară. În alergare, printre jaloane, legi mai multe mișcări.' }, s: { obiecte: cu(DRIBLING, 'r3', { lumina: true }) } },

  // Cu partener și cu adversar
  { cap: 3, c: 'B', poza: 'arata', t: 'Cu un partener, mișcările tale se potrivesc cu ale lui. Îl privești, îl strigi pe nume și trimiți mingea spre pieptul lui. Dacă el aleargă, pasezi puțin în fața lui, acolo unde va ajunge.', s: { obiecte: PARTENER } },
  { c: 'B', poza: 'arata', t: 'Partenerii își potrivesc și ritmul. La pasele în doi, arunci doar când colegul e gata. La coarda lungă, cei doi care o rotesc se mișcă la fel. La transportul unui obiect în doi, pășiți în același ritm.' },
  { c: 'B', q: { text: 'Colegul tău aleargă. Unde trimiți pasa?', var: ['puțin în fața lui', 'exact unde e acum', 'în spatele lui'], corect: 'puțin în fața lui', bine: 'Bravo! Mingea și colegul se întâlnesc exact unde ajunge el.', rau: 'Până ajunge mingea, colegul s-a mutat. Pasăm puțin în fața lui.' }, s: { obiecte: cu(PARTENER, 'a4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu un adversar e altfel. Îl urmărești cu privirea și îi ghicești intenția: încotro privește, încotro se apleacă. Asta se numește anticipare.', s: { obiecte: cu(ADVERSAR, ['d1', 'd2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Îl poți păcăli cu o fentă: arăți că pleci într-o parte și pleci în cealaltă. Iar mingea o protejezi, ținând corpul între ea și adversar.', s: { obiecte: cu(ADVERSAR, ['d3', 'd4'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă adversarul mă împinge?' },
  { c: 'B', poza: 'arata', t: 'Nu-l împingi și tu. Spui arbitrului sau profesorului, care aplică regula. Împinsul, ținutul și lovitul sunt greșeli în orice joc. Adversarul din joc e colegul tău.', s: { obiecte: cu(ADVERSAR, 'd5', { lumina: true }) } },
  { c: 'B', q: { text: 'Arăți că pleci la dreapta și pleci la stânga. Cum se numește?', var: ['fentă', 'pasă', 'dribling'], corect: 'fentă', bine: 'Corect! Fenta îl păcălește pe adversar, fără să-l atingi.', rau: 'Pasa trimite mingea la coleg, driblingul o conduce. Păcăleala cu corpul se numește fentă.' }, s: { obiecte: ADVERSAR } },
  { c: 'B', q: { text: 'Cum îți protejezi mingea de adversar?', var: ['țin corpul între minge și el', 'îl împing', 'țin mingea spre el'], corect: 'țin corpul între minge și el', bine: 'Bravo! Corpul tău e scutul mingii.', rau: 'Împinsul e greșeală, iar mingea ținută spre el e ușor de luat. Corpul stă între minge și adversar.' }, s: { obiecte: ADVERSAR } },

  // Obiectele și ambidextria
  { cap: 4, c: 'B', poza: 'arata', t: 'Îndemânarea o folosim când mânuim obiectele din jocurile sportive. Mingea de baschet o împingi cu degetele, nu o lovești cu palma, și privești înainte. La racheta și paleta privești mingea până o lovești.', s: { obiecte: OBIECTE } },
  { c: 'B', poza: 'arata', t: 'Coarda o rotești din încheieturile mâinilor, cu coatele lângă corp. Crosa o ții cu ambele mâini și jos, aproape de sol, ca să nu atingă pe nimeni.', s: { obiecte: cu(OBIECTE, ['o2', 'o5', 'o8'], { lumina: true }) } },
  { c: 'B', q: { text: 'La dribling, unde privești?', var: ['înainte, la colegi', 'mereu la minge', 'în tavan'], corect: 'înainte, la colegi', bine: 'Bravo! Mingea o simți cu degetele, iar ochii văd jocul.', rau: 'Dacă te uiți la minge, nu vezi colegii și adversarii. Privești înainte și simți mingea cu degetele.' }, s: { obiecte: cu(OBIECTE, 'o6', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ambidextria devine acum o armă. Dacă adversarul e în stânga ta, driblezi cu mâna dreaptă, iar corpul tău apără mingea. Dacă vine din dreapta, schimbi pe mâna stângă. De aceea exersăm mai mult cu partea nedominantă.', s: { obiecte: AMBI } },
  { c: 'B', q: { text: 'Adversarul e în stânga ta. Cu ce mână driblezi?', var: ['cu mâna dreaptă', 'cu mâna stângă'], corect: 'cu mâna dreaptă', bine: 'Corect! Mingea e pe partea liberă, iar corpul tău o apără.', rau: 'Cu mâna stângă, mingea ar fi chiar lângă adversar. Driblezi cu mâna dinspre partea liberă, adică dreapta.' }, s: { obiecte: AMBI } },

  // Ochii și echilibrul
  { cap: 5, c: 'B', poza: 'arata', t: 'Coordonarea ochi–mână și ochi–picior devine mai grea: urmărești mingea în zbor, prinzi mingea care sare din perete, arunci la o țintă tot mai îndepărtată. Ochii văd unde va ajunge mingea, iar mâna sau piciorul ajung acolo la timp.', s: { obiecte: OCHI } },
  { c: 'B', poza: 'arata', t: 'Echilibrul îl lucrăm în condiții mai grele: pe o suprafață îngustă, după întoarceri, cu un obiect în mâini sau pe cap. Ne ajută privirea fixată pe un punct din față și brațele întinse lateral.', s: { obiecte: ECHILIBRU } },
  { c: 'B', poza: 'arata', t: 'Pe banca de gimnastică mergem doar la sală, câte unul, cu profesorul alături și cu saltele pe lângă. Acasă exersăm echilibrul doar pe podea, lângă un perete.', s: { obiecte: cu(ECHILIBRU, 'e5', { lumina: true }) } },
  { c: 'B', q: { text: 'Te-ai rotit și simți că pierzi echilibrul. Ce te ajută?', var: ['privirea pe un punct fix din față', 'să închid ochii', 'să mă ridic pe vârfuri'], corect: 'privirea pe un punct fix din față', bine: 'Corect! Ochii fixați pe un punct îți dau echilibrul înapoi.', rau: 'Cu ochii închiși sau pe vârfuri e și mai greu. Fixăm privirea pe un punct din față.' }, s: { obiecte: cu(ECHILIBRU, 'e4', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde exersezi mersul pe banca de gimnastică?', var: ['la sală, cu profesorul', 'acasă, pe scaune', 'singur, în parc'], corect: 'la sală, cu profesorul', bine: 'Bravo! Profesorul te asigură, iar saltelele te protejează.', rau: 'Echilibrul pe înălțime se lucrează doar la sală, cu profesorul alături.' }, s: { obiecte: ECHILIBRU } },

  // Îndemânarea cu alte calități
  { cap: 6, c: 'B', poza: 'arata', t: 'În joc, îndemânarea lucrează împreună cu celelalte calități. Cu viteza, la slalomul rapid cu mingea. Cu forța, la aruncarea departe și precis. Cu rezistența, când rămâi precis chiar și obosit, la finalul jocului.', s: { obiecte: COMBIN } },
  { c: 'C', poza: 'gandeste', t: 'De ce greșesc mai des pasele la sfârșitul jocului?' },
  { c: 'B', poza: 'arata', t: 'Pentru că mușchii obosiți ascultă mai greu de creier. De aceea, mișcările noi le învățăm la începutul orei, odihniți. Apoi le repetăm des, până ies bine și când suntem obosiți.', s: { obiecte: cu(COMBIN, 'k3', { lumina: true }) } },
  { c: 'B', q: { text: 'Slalomul rapid printre jaloane, cu mingea, combină îndemânarea cu...', var: ['viteza', 'mobilitatea', 'forța'], corect: 'viteza', bine: 'Bravo! Controlezi mingea și alergi repede.', rau: 'Cuvântul „rapid” ne arată calitatea: îndemânarea se combină aici cu viteza.' }, s: { obiecte: cu(COMBIN, 'k1', { lumina: true }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum capcanele. Prima: privim doar mingea și nu vedem colegii. A doua: folosim doar mâna „bună”. A treia: pasăm unde e colegul acum, nu unde va ajunge.', s: { obiecte: cu(CAPCANE, ['x1', 'x2', 'x3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra: ne grăbim înainte să știm mișcarea. A cincea: împingem sau ținem adversarul. A șasea: ridicăm racheta sau crosa lângă colegi. Între perechi lăsăm loc liber și nu aruncăm spre fața nimănui.', s: { obiecte: cu(CAPCANE, ['x4', 'x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Matei scapă mingea de fiecare dată când driblează în alergare. Ce îi spui?', var: ['să revină la driblingul în mers', 'să alerge și mai repede', 'să nu mai joace'], corect: 'să revină la driblingul în mers', bine: 'Bravo! Coboară o treaptă, până mișcarea iese bine, apoi urcă din nou.', rau: 'Graba nu ajută. Coborâm o treaptă, la driblingul în mers, până iese corect.' }, s: { obiecte: CAPCANE } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Aplicăm! La ora de sport, profesorul a pregătit un parcurs de îndemânare. Îl citim pas cu pas și vedem ce antrenează fiecare stație.', s: { obiecte: PARCURS } },
  { c: 'B', q: { text: 'Ce antrenează stația cu banca și săculețul pe cap?', var: ['echilibrul', 'forța', 'viteza de reacție'], corect: 'echilibrul', bine: 'Bravo! Mergi pe o suprafață îngustă și ții capul drept: echilibru.', rau: 'Pe banca îngustă, cu săculețul pe cap, lucrează echilibrul.' }, s: { obiecte: cu(PARCURS, 'q4', { lumina: true }) } },
  { c: 'B', q: { text: 'La ultima stație arunci cu mâna nedominantă. Ce antrenezi?', var: ['ambidextria', 'rezistența', 'mobilitatea'], corect: 'ambidextria', bine: 'Corect! Partea mai slabă primește antrenament în plus.', rau: 'Mâna nedominantă e partea slabă. Când o exersăm, antrenăm ambidextria.' }, s: { obiecte: cu(PARCURS, 'q5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acasă poți exersa în siguranță, într-un loc liber: fă o minge din șosete, arunc-o puțin în sus, bate din palme și prinde-o. Apoi două bătăi, apoi doar cu mâna nedominantă.', s: { obiecte: SOSETE } },
  { c: 'C', poza: 'bucuros', t: 'Am prins-o de șase ori din zece cu stânga! Mâine încerc să ajung la opt.' },
  { c: 'B', poza: 'bucuros', t: 'Așa se face! Te compari cu tine de ieri. Iar în jocul Elasticul sari în ritm, după o ordine de pași, și te potrivești cu colegii care îl țin: coordonare, ritm și echilibru, toate deodată!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Îndemânarea: mișcări precise, ușoare, la momentul potrivit.', 'Creștem pas cu pas, de la simplu la complex: întâi corect, apoi repede.', 'Partenerul: îl privesc, îl strig, pasez în fața lui.', 'Adversarul: anticipez, fac fente, protejez mingea, fără împins.', 'Obiectele: mingea cu degetele, racheta cu ochii pe minge, crosa jos.', 'Ambidextria: driblez cu mâna dinspre partea liberă.', 'Echilibrul: privirea pe un punct; pe bancă doar la sală, cu profesorul.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['coordonare: părțile corpului lucrează împreună', 'anticipare: ghicesc dinainte ce face celălalt', 'fentă: arăt o direcție și plec în cealaltă', 'dribling: conduc mingea, care sare de sol', 'ambidextrie: folosesc bine ambele părți'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Îndemânarea este calitatea motrică de a face mișcările precis, ușor și la momentul potrivit.',
    'O facem tot mai grea pas cu pas: de pe loc în deplasare, încet apoi repede, singur apoi cu partener și adversar.',
    'Cu partenerul: îl privesc, îl strig pe nume, pasez spre pieptul lui sau puțin în fața lui, dacă aleargă.',
    'Cu adversarul: îl urmăresc, îi anticipez mișcarea, fac fente și țin corpul între minge și el, fără împins.',
    'Mingea o driblez cu degetele, privind înainte; la rachetă și paletă privesc mingea până o lovesc; crosa o țin jos.',
    'Ambidextria: driblez cu mâna dinspre partea liberă, departe de adversar; exersez mai mult partea nedominantă.',
    'Echilibrul în condiții grele: privirea pe un punct fix, brațele lateral; pe bancă doar la sală, cu profesorul.',
    'Îndemânarea se combină cu viteza, forța și rezistența. Mișcările noi le învățăm odihniți.',
  ],
  cuvinte: [
    { cuvant: 'coordonare', sens: 'părțile corpului lucrează împreună, în ordinea și ritmul potrivit' },
    { cuvant: 'anticipare', sens: 'ghicești dinainte ce va face partenerul sau adversarul' },
    { cuvant: 'fentă', sens: 'arăți o direcție și pleci în cealaltă, ca să păcălești adversarul' },
    { cuvant: 'dribling', sens: 'conducerea mingii: o împing cu mâna să sară de sol sau o duc cu piciorul' },
    { cuvant: 'ambidextrie', sens: 'folosirea la fel de bună a ambelor mâini și a ambelor picioare' },
  ],
  intrebari: [
    { q: 'Unde trimiți pasa când colegul aleargă?', r: 'Puțin în fața lui, acolo unde va ajunge.' },
    { q: 'Cum îți protejezi mingea de adversar?', r: 'Țin corpul între minge și adversar și driblez cu mâna dinspre partea liberă.' },
    { q: 'Unde exersezi mersul pe banca de gimnastică?', r: 'Doar la sală, cu profesorul alături și cu saltele pe lângă.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Îndemânarea crește de la simplu la complex. Pasăm în fața colegului care aleargă. Cu adversarul folosim fente, fără împins. Exersăm mai mult partea nedominantă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Îndemânarea este o calitate...', null, 'motrică', ['muzicală', 'de vorbire'], 'Calitățile motrice sunt viteza, forța, rezistența, mobilitatea și îndemânarea.'),
    e('Stai într-un picior, nemișcat. Ce echilibru folosești?', null, 'static', ['dinamic'], 'Pe loc, echilibrul e static.'),
    e('Cu ce împingi mingea la dribling?', null, 'cu degetele', ['cu pumnul', 'cu palma, lovind-o'], 'Degetele simt mingea și o controlează.'),
    e('Păcăleala cu corpul în fața adversarului se numește...', null, 'fentă', ['pasă', 'aterizare'], 'Arăți o direcție și pleci în cealaltă: asta e fenta.'),
    // mediu
    e('Ce obiect ținem jos, aproape de sol?', null, 'crosa', ['mingea de baschet', 'coarda'], 'Crosa ridicată sus poate lovi un coleg.'),
    e('La lovirea cu paleta, până când privești mingea?', null, 'până o lovesc', ['până pleacă de la coleg', 'deloc'], 'Ochii urmăresc mingea până la lovitură.'),
    e('Ghicești încotro va pleca adversarul. Cum se numește?', null, 'anticipare', ['ambidextrie', 'aterizare'], 'Anticipare înseamnă să ghicești dinainte mișcarea celuilalt.'),
    e('Coarda o rotești mai ales din...', null, 'încheieturile mâinilor', ['umeri, cu brațele întinse', 'genunchi'], 'Coatele stau lângă corp, iar încheieturile rotesc coarda.'),
    e('Aruncarea departe și precis combină îndemânarea cu...', null, 'forța', ['viteza de reacție', 'mobilitatea'], 'Departe înseamnă putere, adică forță; precis înseamnă îndemânare.'),
    // de gândire
    e('Adversarul vine din dreapta ta. Cu ce mână driblezi?', null, 'cu mâna stângă', ['cu mâna dreaptă'], 'Driblăm cu mâna dinspre partea liberă, departe de adversar.'),
    e('Ai prins mingea de 5 ori din 10, apoi de 8 ori din 10. Cu câte prinderi ai progresat?', 'Ai prins mingea de cinci ori din zece, apoi de opt ori din zece. Cu câte prinderi ai progresat?', 3, [13, 2], 'Scădem: opt minus cinci.'),
    e('Ioana nu reușește driblingul printre jaloane. Ce face?', null, 'revine o treaptă, la mers', ['aleargă mai repede', 'renunță'], 'Coborâm o treaptă până mișcarea iese corect, apoi urcăm din nou.'),
    e('Un adversar te împinge în joc. Ce faci?', null, 'spun arbitrului sau profesorului', ['îl împing și eu', 'părăsesc terenul supărat'], 'Arbitrul aplică regula; noi rămânem corecți.'),
    e('De ce învățăm mișcările noi la începutul orei?', null, 'suntem odihniți și atenți', ['e mai cald', 'avem mai puțin timp'], 'Obosiți, mușchii ascultă mai greu de creier.'),
  ];
}
