// Educație fizică, clasa a IV-a (varianta Aprofundată): îndemânarea în acțiuni tot mai complexe. Coordonarea
// segmentelor, de la simplu la complex (de pe loc în deplasare, încet apoi repede, o mișcare apoi mai multe, singur apoi
// cu partener și adversar); coordonarea cu partenerul (ritmul comun, strigarea, pasa în fața colegului care aleargă) și
// cu adversarul (observarea, fenta, protejarea mingii, fără contact dur); mânuirea obiectelor (mingea, coarda, racheta,
// paleta, crosa); ambidextria (driblingul cu mâna dinspre partea opusă adversarului); coordonarea ochi–mână; echilibrul în
// condiții mai grele; îndemânarea cu viteză, forță și rezistență. Exersăm (prinderea cu bătăi din palme, brațele în
// sensuri opuse); capcane; aplicăm: parcursul de îndemânare și jocul Elasticul. Profesor: Iepu.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-indemanarea-complet', baza: 'cl4-sport-indemanarea', titlu: 'Îndemânarea în acțiuni tot mai complexe, cu partener și adversar', icon: '🤹', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/elasticul/', programa: ['4-educatie-fizica-indemanarea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const TREI = [
  ...randCuv([['t1', 'coordonarea'], ['t2', 'ambidextria'], ['t3', 'echilibrul']], 90, { m: 22, bg: '#fde68a' }),
  ...rand([['u1', '⚽', 'prinzi și pasezi'], ['u2', '🏸', 'lovești cu racheta'], ['u3', '🛡️', 'te ferești de adversar']], 240, { m: 70, cls: 'ingust' }),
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
const PASA = [
  ob('a1', '🧒', 'eu', 110, 150, 80), ob('a2', '⚽', null, 312, 110, 50), ob('a3', '🏃', 'colegul aleargă', 514, 150, 80),
  et('a4', 'îl privesc, îl strig, pasez în fața lui', 312, 280, '#bbf7d0', 21),
];
const ADVERSAR = coloanaCuv([
  ['d1', '👀 îl urmăresc cu privirea'],
  ['d2', '↔️ fenta: arăt o parte, plec în cealaltă'],
  ['d3', '🛡️ țin corpul între minge și el'],
  ['d4', '🚫 fără împins, fără ținut, fără lovit'],
], 70, { m: 21, bg: '#bfdbfe' }, 72);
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
  ob('c2', '🔄', 'echilibrul după întoarceri', 330, 120, 80),
  ob('c3', '🪵', 'banca: doar la sală, cu profesorul', 520, 120, 80),
  et('c4', 'privirea fixată pe un punct din față', 312, 290, '#bfdbfe', 21),
];
const COMBIN = [
  ob('k1', '⚡', 'cu viteza: slalom rapid cu mingea', 110, 120, 76),
  ob('k2', '💪', 'cu forța: aruncare precisă, departe', 312, 120, 76),
  ob('k3', '🔄', 'cu rezistența: precis și când obosești', 514, 120, 76),
];
const SOSETE = [ob('s1', '🧦', 'minge din șosete', 200, 140, 90), et('s2', 'arunc ➜ bat din palme ➜ prind', 400, 140, '#bbf7d0', 20), et('s3', 'apoi: două bătăi · mâna cealaltă', 312, 290, '#fde68a', 21)];
const BRATE = [ob('b1', '🔄', 'brațul drept: înainte', 200, 140, 90), ob('b2', '🔃', 'brațul stâng: înapoi', 424, 140, 90), et('b3', 'încet întâi, apoi mai repede', 312, 300, '#bfdbfe', 21)];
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

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, iepurașul cel iute. Știi deja că îndemânarea are trei părți: coordonarea, ambidextria și echilibrul. Azi le folosim în acțiuni tot mai complexe, cu obiecte, cu un partener și cu un adversar.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'La ce-mi folosește îndemânarea, în afară de ora de sport?' },
  { c: 'B', poza: 'arata', t: 'Peste tot! Când treci printr-un loc aglomerat și te ferești de oameni. Când duci o tavă și deschizi ușa cu cealaltă mână. Sau când prinzi din zbor cheile aruncate de un prieten.' },
  { c: 'B', q: { text: 'Care sunt cele trei părți ale îndemânării, învățate în clasa a treia?', var: ['coordonarea, ambidextria, echilibrul', 'viteza, forța, rezistența', 'mersul, alergarea, săritura'], corect: 'coordonarea, ambidextria, echilibrul', bine: 'Corect! Pe ele le folosim azi în situații mai grele.', rau: 'Viteza, forța și rezistența sunt alte calități motrice. Îndemânarea are coordonarea, ambidextria și echilibrul.' }, s: { obiecte: TREI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Coordonarea înseamnă că părțile corpului lucrează împreună, în ordinea și în ritmul potrivit. La clasa a patra o facem tot mai grea, pas cu pas: de pe loc, apoi în deplasare; încet, apoi repede; o mișcare, apoi mai multe legate; singur, apoi cu partener și cu adversar.', s: { obiecte: TREPTE } },
  { c: 'B', poza: 'arata', t: 'Uite driblingul în patru trepte. Întâi pe loc, cu o mână. Apoi în mers, schimbând mâna. Apoi în alergare, printre jaloane. La sfârșit, cu un adversar alături. Trecem la treapta următoare doar când cea de dinainte iese bine.', s: { obiecte: DRIBLING } },
  { c: 'B', q: { text: 'Care dintre aceste exerciții este cel mai complex?', var: ['dribling în alergare, printre jaloane', 'dribling pe loc, cu o mână'], corect: 'dribling în alergare, printre jaloane', bine: 'Bravo! Ai deplasare, viteză și ocolirea jaloanelor, toate deodată.', rau: 'Pe loc, cu o mână, e treapta cea mai ușoară. În alergare, printre jaloane, legi mai multe mișcări.' }, s: { obiecte: cu(DRIBLING, 'r3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu un partener, mișcările tale se potrivesc cu ale lui. Îl privești, îl strigi pe nume și trimiți mingea spre pieptul lui. Dacă el aleargă, pasezi puțin în fața lui, acolo unde va ajunge.', s: { obiecte: PASA } },
  { c: 'B', poza: 'arata', t: 'Partenerii își potrivesc și ritmul. La pasele în doi, arunci doar când colegul e gata. La coarda lungă, cei doi care o rotesc se mișcă la fel, ca să intre colegii la săritură.' },
  { c: 'B', q: { text: 'Colegul tău aleargă. Unde trimiți pasa?', var: ['puțin în fața lui', 'exact unde e acum', 'în spatele lui'], corect: 'puțin în fața lui', bine: 'Bravo! Mingea și colegul se întâlnesc exact unde ajunge el.', rau: 'Până ajunge mingea, colegul s-a mutat. Pasăm puțin în fața lui.' }, s: { obiecte: PASA } },
  { c: 'B', poza: 'arata', t: 'Cu un adversar, îl urmărești cu privirea și îi ghicești intenția. Îl poți păcăli cu o fentă: arăți că pleci într-o parte și pleci în cealaltă. Iar mingea o protejezi, ținând corpul între ea și adversar.', s: { obiecte: ADVERSAR } },
  { c: 'B', poza: 'arata', t: 'Totul fără împins, fără ținut de tricou și fără lovit. Adversarul din joc e colegul tău, iar regulile ne țin pe toți în siguranță.', s: { obiecte: cu(ADVERSAR, 'd4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Îndemânarea o folosim când mânuim obiecte. Mingea o împingi cu degetele și privești înainte. La racheta și paleta privești mingea până o lovești. Crosa o ții jos, aproape de sol, ca să nu atingă pe nimeni.', s: { obiecte: OBIECTE } },
  { c: 'B', q: { text: 'La dribling, unde privești?', var: ['înainte, la colegi', 'mereu la minge', 'în tavan'], corect: 'înainte, la colegi', bine: 'Bravo! Mingea o simți cu degetele, iar ochii văd jocul.', rau: 'Dacă te uiți la minge, nu vezi colegii și adversarii. Privești înainte și simți mingea cu degetele.' }, s: { obiecte: cu(OBIECTE, 'o6', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ambidextria devine o armă. Dacă adversarul e în stânga ta, driblezi cu mâna dreaptă, iar corpul tău apără mingea. Dacă vine din dreapta, schimbi pe mâna stângă. Pentru asta, ai nevoie de ambele mâini.', s: { obiecte: AMBI } },
  { c: 'B', q: { text: 'Adversarul e în stânga ta. Cu ce mână driblezi?', var: ['cu mâna dreaptă', 'cu mâna stângă'], corect: 'cu mâna dreaptă', bine: 'Corect! Mingea e pe partea liberă, iar corpul tău o apără.', rau: 'Cu mâna stângă, mingea ar fi chiar lângă adversar. Driblezi cu mâna dinspre partea liberă, adică dreapta.' }, s: { obiecte: AMBI } },
  { c: 'B', poza: 'arata', t: 'Ochii conduc mâinile și picioarele: urmărești mingea în zbor sau după ce sare din perete. Echilibrul îl lucrăm în condiții mai grele: după întoarceri, cu un obiect în mâini, pe banca de gimnastică. Pe bancă, doar la sală, cu profesorul alături.', s: { obiecte: OCHI } },
  { c: 'B', poza: 'arata', t: 'Îndemânarea se combină cu celelalte calități. Cu viteza, la slalomul rapid cu mingea. Cu forța, la aruncarea departe și precis. Cu rezistența, când rămâi precis chiar și obosit, la finalul jocului.', s: { obiecte: COMBIN } },
  { c: 'B', q: { text: 'Slalomul rapid printre jaloane, cu mingea, combină îndemânarea cu...', var: ['viteza', 'mobilitatea', 'forța'], corect: 'viteza', bine: 'Bravo! Controlezi mingea și alergi repede.', rau: 'Cuvântul „rapid” ne arată calitatea: îndemânarea se combină aici cu viteza.' }, s: { obiecte: cu(COMBIN, 'k1', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Ridică-te și încearcă, într-un loc liber. Fă o minge din șosete. Arunc-o puțin în sus, bate o dată din palme și prinde-o cu ambele mâini.', s: { obiecte: SOSETE } },
  { c: 'C', poza: 'bucuros', t: 'Am reușit cu o bătaie! Pot să încerc cu două?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Două bătăi, apoi prinzi doar cu mâna dreaptă, apoi doar cu stânga. Așa crește complexitatea, pas cu pas. Ochii urmăresc mingea până ajunge în palmă.', s: { obiecte: cu(SOSETE, 's3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai prins mingea de 6 ori din 10 cu mâna stângă. După o săptămână, de 9 ori din 10. Cu câte prinderi ai reușit mai mult?', rostit: 'Ai prins mingea de șase ori din zece cu mâna stângă. După o săptămână, de nouă ori din zece. Cu câte prinderi ai reușit mai mult?', var: [3, 15, 1], corect: 3, bine: 'Corect! Nouă minus șase fac trei. Mâna nedominantă progresează!', rau: 'Scădem: nouă minus șase fac trei prinderi în plus.' } },
  { c: 'B', poza: 'arata', t: 'Acum o provocare de coordonare: rotește brațul drept înainte și brațul stâng înapoi, în același timp. Fiecare braț face altceva.', s: { obiecte: BRATE } },
  { c: 'C', poza: 'gandeste', t: 'Brațele mele vor să se rotească la fel!' },
  { c: 'B', poza: 'arata', t: 'E normal. Începe foarte încet, cu cercuri mici, și numără cu voce tare. După câteva încercări, creierul învață mișcarea și o poți face mai repede.', s: { obiecte: cu(BRATE, 'b3', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele. Prima: privim doar mingea și nu vedem colegii. A doua: folosim doar mâna sau piciorul „bun”, iar adversarul ne închide ușor.', s: { obiecte: cu(CAPCANE, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: pasăm unde e colegul acum, nu unde va ajunge. A patra: ne grăbim înainte să știm mișcarea și greșim mereu.', s: { obiecte: cu(CAPCANE, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Matei scapă mingea de fiecare dată când driblează în alergare. Ce îi spui?', var: ['să revină la driblingul în mers', 'să alerge și mai repede', 'să nu mai joace'], corect: 'să revină la driblingul în mers', bine: 'Bravo! Coboară o treaptă, până mișcarea iese bine, apoi urcă din nou.', rau: 'Graba nu ajută. Coborâm o treaptă, la driblingul în mers, până iese corect.' } },
  { c: 'B', poza: 'arata', t: 'A cincea: împingem sau ținem adversarul, în loc să-l păcălim cu o fentă. A șasea: ridicăm racheta sau crosa lângă colegi. Așa putem lovi pe cineva.', s: { obiecte: cu(CAPCANE, ['x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Adversarul are mingea. Ce ai voie să faci?', var: ['să-i iau mingea fără să-l ating', 'să-l țin de tricou', 'să-l împing'], corect: 'să-i iau mingea fără să-l ating', bine: 'Corect! Îndemânarea, nu forța, câștigă mingea.', rau: 'Ținutul și împinsul sunt greșeli și pot răni. Luăm mingea cu îndemânare, fără să-l atingem.' }, s: { obiecte: CAPCANE } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm! La ora de sport, profesorul a pregătit un parcurs de îndemânare. Îl citim pas cu pas și vedem ce antrenează fiecare stație.', s: { obiecte: PARCURS } },
  { c: 'B', q: { text: 'Ce antrenează stația a patra, pe bancă, cu săculețul pe cap?', var: ['echilibrul', 'forța', 'viteza de reacție'], corect: 'echilibrul', bine: 'Bravo! Mergi pe o suprafață îngustă și ții capul drept: echilibru.', rau: 'Pe banca îngustă, cu săculețul pe cap, lucrează echilibrul. Și doar cu profesorul alături.' }, s: { obiecte: cu(PARCURS, 'q4', { lumina: true }) } },
  { c: 'B', q: { text: 'La lovitura cu paleta în perete, ce lucrează mai ales?', var: ['ochii și mâna, împreună', 'doar picioarele', 'urechea'], corect: 'ochii și mâna, împreună', bine: 'Corect! Ochii urmăresc mingea, mâna o lovește la timp.', rau: 'Mingea vine înapoi din perete: ochii o urmăresc, iar mâna cu paleta o lovește. E coordonarea ochi–mână.' }, s: { obiecte: cu(PARCURS, 'q3', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și în jocul Elasticul folosim îndemânarea?' },
  { c: 'B', poza: 'bucuros', t: 'Din plin! Picioarele sar în ritm, după o ordine de pași, iar elasticul urcă tot mai sus. Și te potrivești cu colegii care îl țin. E coordonare, ritm și echilibru, toate deodată!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum devine îndemânarea tot mai bogată.', s: { obiecte: [], card: { titlu: '⭐ Îndemânarea', randuri: ['Pas cu pas: de la simplu la complex, întâi corect, apoi repede.', 'Cu partenerul: îl privesc, îl strig, pasez în fața lui.', 'Cu adversarul: fente și mingea protejată, fără împins.', 'Obiectele: mingea cu degetele, racheta cu ochii pe minge, crosa jos.', 'Ambele mâini: driblez cu mâna dinspre partea liberă.', 'Echilibrul pe bancă doar la sală, cu profesorul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Îndemânarea crește de la simplu la complex. Pasăm în fața colegului care aleargă. Cu adversarul folosim fente, fără împins. Exersăm mai mult partea nedominantă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Îndemânarea este o calitate...', null, 'motrică', ['muzicală', 'de vorbire'], 'Calitățile motrice sunt viteza, forța, rezistența, mobilitatea și îndemânarea.'),
    b('Cu ce împingi mingea la dribling?', null, 'cu degetele', ['cu pumnul', 'cu palma, lovind-o'], 'Degetele simt mingea și o controlează.'),
    b('Păcăleala cu corpul în fața adversarului se numește...', null, 'fentă', ['pasă', 'aterizare'], 'Arăți o direcție și pleci în cealaltă: asta e fenta.'),
    // mediu
    e('Ce obiect ținem jos, aproape de sol?', null, 'crosa', ['mingea de baschet', 'coarda'], 'Crosa ridicată sus poate lovi un coleg.'),
    e('La lovirea cu paleta, până când privești mingea?', null, 'până o lovesc', ['până pleacă de la coleg', 'deloc'], 'Ochii urmăresc mingea până la lovitură.'),
    e('Cum îți protejezi mingea de adversar?', null, 'țin corpul între minge și el', ['îl împing', 'țin mingea spre el'], 'Corpul tău e scutul mingii, fără să-l atingi pe adversar.'),
    e('Aruncarea departe și precis combină îndemânarea cu...', null, 'forța', ['viteza de reacție', 'mobilitatea'], 'Departe înseamnă putere, adică forță; precis înseamnă îndemânare.'),
    // de gândire
    e('Adversarul vine din dreapta ta. Cu ce mână driblezi?', null, 'cu mâna stângă', ['cu mâna dreaptă'], 'Driblăm cu mâna dinspre partea liberă, departe de adversar.'),
    e('Ai prins mingea de 5 ori din 10, apoi de 8 ori din 10. Cu câte prinderi ai progresat?', 'Ai prins mingea de cinci ori din zece, apoi de opt ori din zece. Cu câte prinderi ai progresat?', 3, [13, 2], 'Scădem: opt minus cinci.'),
    e('Ioana nu reușește driblingul printre jaloane. Ce face?', null, 'revine o treaptă, la mers', ['aleargă mai repede', 'renunță'], 'Coborâm o treaptă până mișcarea iese corect, apoi urcăm din nou.'),
  ];
}
