// Educație fizică, clasa a IV-a (varianta Completă / integrală): toată lecția despre viteză. Ce știm deja (cele trei
// fețe ale vitezei, testul riglei, reacția simplă și la alegere, lungimea și frecvența pașilor). Viteza de reacție la
// semnale vizuale, auditive și tactile, din poziții de plecare variate; viteza de execuție și de repetiție în acțiuni
// motrice complexe (întâi corect, apoi repede); viteza de deplasare pe distanțe scurte și direcții variate (înainte,
// lateral, înapoi la mers, zigzag, suveică), după repere și cu parteneri de întrecere; schimbarea direcției în siguranță;
// viteza în regimul celorlalte calități (forță, îndemânare, rezistență); cum antrenăm viteza și siguranța. Capcane;
// aplicăm: parcursul de viteză; fișa. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-viteza-integral', baza: 'cl4-sport-viteza', titlu: 'Viteza: reacție, execuție, deplasare și viteza combinată cu alte calități', icon: '⚡', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-viteza'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Viteza de reacție', 'Execuție și repetiție', 'Deplasarea pe direcții variate', 'Viteza cu alte calități', 'Cum antrenăm viteza', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const START = [ob('s1', '⚡', null, 200, 140, 120), ob('s2', '🐇', 'Iepu, cel iute', 430, 140, 110)];
const FETE = rand([['f1', '👀', 'de reacție'], ['f2', '👏', 'de execuție'], ['f3', '🏃', 'de deplasare']], 120, { m: 80 });
const STIUTE = [
  ...FETE,
  et('t1', 'testul riglei: numărul mic e mai bun', 312, 250, '#bfdbfe', 21),
  et('t2', 'pași potriviți, rapizi, pe pingea', 312, 310, '#bbf7d0', 21),
];
const CALITATI = [
  et('d1', 'Viteza: mișcări făcute cât mai repede', 312, 50, '#ffffff', 22),
  et('d2', 'calitățile motrice', 312, 108, '#fde68a', 24),
  ...coloanaCuv([['q1', 'viteza'], ['q2', 'îndemânarea'], ['q3', 'forța'], ['q4', 'rezistența'], ['q5', 'mobilitatea']], 160, { m: 20, bg: '#bfdbfe' }, 46),
];
const LANT = [
  ...rand([['l1', '👀', 'semnalul'], ['l2', '🧠', 'creierul'], ['l3', '💪', 'mușchii']], 130, { m: 80 }),
  et('l4', 'timpul de reacție: de la semnal la prima mișcare', 312, 290, '#fde68a', 20),
];
const SEMNALE = [
  ob('s1', '👀', 'vizual: îl vezi', 110, 110, 80), ob('s2', '👂', 'auditiv: îl auzi', 312, 110, 80), ob('s3', '🤚', 'tactil: îl simți', 514, 110, 80),
  et('s4', 'stegulețul · fluierul · atingerea pe umăr', 312, 280, '#fde68a', 21),
];
const REACTII = [
  et('r1', 'reacția simplă', 170, 70, '#bfdbfe', 24), et('r2', 'un semnal, o mișcare știută', 170, 130, '#ffffff', 18),
  et('r3', 'reacția la alegere', 454, 70, '#fde68a', 24), et('r4', 'semnalul îți spune ce faci', 454, 130, '#ffffff', 18),
  ob('r5', '🏁', 'la fluier: start', 170, 260, 70), ob('r6', '🟩', 'verde: dreapta', 390, 260, 64), ob('r7', '🟥', 'roșu: stânga', 530, 260, 64),
];
const POZITII = [
  ob('p1', '🧘', 'din șezând', 110, 120, 80), ob('p2', '🛌', 'din culcat', 312, 120, 80), ob('p3', '↩️', 'cu spatele spre sosire', 514, 120, 80),
  et('p4', 'pornim la semnal, din poziții diferite', 312, 290, '#bfdbfe', 21),
];
const EXEC = [
  et('e1', 'execuție: o mișcare, foarte iute', 312, 50, '#fde68a', 22),
  et('e2', 'repetiție: aceeași mișcare, de multe ori', 312, 110, '#fde68a', 22),
  ...rand([['e3', '🤾', 'prinzi și pasezi'], ['e4', '⛹️', 'dribling printre jaloane'], ['e5', '🦶', 'pași mărunți pe loc']], 230, { m: 70, cls: 'ingust' }),
];
const DIRECTII = [
  ob('d1', '⬆️', 'înainte', 90, 100, 60), ob('d2', '↔️', 'lateral', 240, 100, 60), ob('d3', '〰️', 'în zigzag', 390, 100, 60), ob('d4', '🔁', 'suveica', 530, 100, 60),
  et('d5', 'distanțe scurte, de câteva zeci de metri', 312, 230, '#fde68a', 21),
  et('d6', 'înapoi: doar la mers sau alergare ușoară', 312, 295, '#fecdd3', 20),
];
const REPERE = [
  ob('r1', '🔺', 'jaloane', 110, 110, 70), ob('r2', '➖', 'linii', 312, 110, 70), ob('r3', '🧑‍🤝‍🧑', 'partenerii', 514, 110, 70),
  et('r4', 'în perechi, cot la cot', 312, 240, '#bbf7d0', 21),
  et('r5', 'urmărire: prinde-l pe cel din față', 312, 300, '#bbf7d0', 21),
];
const SCHIMBARE = coloanaCuv([['c1', '1. frânez cu pași mărunți'], ['c2', '2. cobor puțin, genunchii îndoiți'], ['c3', '3. împing în noua direcție']], 90, { m: 23, bg: '#bbf7d0' }, 72);
const COMBINATII = [
  ob('k1', '💪', 'viteză + forță: săritura, aruncarea', 110, 120, 76),
  ob('k2', '🤹', 'viteză + îndemânare: zigzag cu mingea', 312, 120, 76),
  ob('k3', '🔄', 'viteză + rezistență: ștafete repetate', 514, 120, 76),
];
const ANTRENAMENT = coloanaCuv([
  ['a1', 'după încălzire, cât suntem odihniți'],
  ['a2', 'efort scurt, de câteva secunde'],
  ['a3', 'pauză cu mers, până ne refacem'],
  ['a4', 'puține repetări, sub formă de joc'],
], 70, { m: 22, bg: '#bbf7d0' }, 66);
const SIGURANTA = [
  ob('g1', '👟', 'încălțăminte sport, legată', 110, 110, 76), ob('g2', '🌧️', 'nu pe teren ud', 312, 110, 76), ob('g3', '🧱', 'loc de oprire, departe de pereți', 514, 110, 76),
  et('g4', 'fiecare pe culoarul lui', 312, 290, '#bfdbfe', 22),
];
const CAPCANE = coloanaCuv([
  ['x1', 'pornesc înainte de semnal'],
  ['x2', 'mă uit la vecin, nu la semnal'],
  ['x3', 'mă răsucesc pe un picior la întoarcere'],
  ['x4', 'repede, dar greșit'],
  ['x5', 'multe alergări, fără pauză'],
  ['x6', 'fără loc de oprire, spre perete'],
], 45, { m: 21, bg: '#fecdd3' }, 54);
const PARCURS = [
  et('pc', 'Parcursul de viteză', 312, 30, '#ffffff', 22),
  ...coloanaCuv([
    ['q1', '1. start din șezând, la atingerea pe umăr'],
    ['q2', '2. alergare înainte până la jalon'],
    ['q3', '3. zigzag printre jaloane, cu mingea'],
    ['q4', '4. suveica: până la linie și înapoi'],
    ['q5', '5. sprint scurt până la sosire'],
  ], 85, { m: 20, bg: '#fde68a' }, 54),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, cel mai iute iepuraș! Azi facem toată lecția despre viteză: cum reacționăm la semnale, cum facem mișcări complexe repede, cum alergăm pe direcții variate și cum se combină viteza cu celelalte calități.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'La ce-mi folosește viteza, în afară de alergări?' },
  { c: 'B', poza: 'arata', t: 'Peste tot! Prinzi o minge care vine spre tine, te ferești la Ratele și vânătorii, ajungi primul la minge. Și în viață: frânezi la timp cu bicicleta când apare ceva în față.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce știm deja? Viteza are trei fețe: de reacție, de execuție și de deplasare. Reacția o măsurăm cu testul riglei: cu cât numărul e mai mic, cu atât am reacționat mai repede.', s: { obiecte: STIUTE } },
  { c: 'B', poza: 'arata', t: 'Mai știm că la viteză alergăm pe pingea, cu pași potriviți și rapizi, cu brațele îndoite, mișcate înainte și înapoi. Și că antrenăm viteza doar după încălzire.', s: { obiecte: cu(STIUTE, 't2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai prins rigla o dată la 14 cm și o dată la 9 cm. Când ai reacționat mai repede?', rostit: 'Ai prins rigla o dată la paisprezece centimetri și o dată la nouă centimetri. Când ai reacționat mai repede?', var: ['la nouă centimetri', 'la paisprezece centimetri'], corect: 'la nouă centimetri', bine: 'Corect! Rigla a căzut mai puțin, deci ai prins-o mai repede.', rau: 'Numărul mai mic arată că rigla a căzut mai puțin. La nouă centimetri ai fost mai rapid.' } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra mergem mai departe: semnale de mai multe feluri, mișcări complexe, direcții variate și viteza împreună cu forța, îndemânarea și rezistența.' },

  // Viteza de reacție
  { cap: 2, c: 'B', poza: 'arata', t: 'Viteza este o calitate motrică, adică o însușire a corpului pe care o antrenăm la sport: capacitatea de a face mișcări cât mai repede. Celelalte calități motrice sunt îndemânarea, forța, rezistența și mobilitatea.', s: { obiecte: cu(CALITATI, 'q1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Viteza de reacție e timpul dintre semnal și prima mișcare. Simțurile primesc semnalul, creierul îl înțelege și trimite comanda mușchilor. Totul durează o clipă.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'Semnalele pot fi vizuale, pe care le vezi: un steguleț, un cartonaș. Auditive, pe care le auzi: fluierul, o bătaie din palme. Și tactile, pe care le simți: atingerea pe umăr a partenerului.', s: { obiecte: SEMNALE } },
  { c: 'B', q: { text: 'Partenerul te atinge pe umăr și pornești. Ce semnal a fost?', var: ['tactil', 'vizual', 'auditiv'], corect: 'tactil', bine: 'Corect! Atingerea o simți prin piele: e un semnal tactil.', rau: 'Atingerea nu o vezi și nu o auzi, o simți. E un semnal tactil.' }, s: { obiecte: cu(SEMNALE, 's3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La reacția simplă știm dinainte ce facem: la fluier, pornim. La reacția la alegere, semnalul ne spune ce facem: la verde fugim spre dreapta, la roșu spre stânga. Reacția la alegere durează mai mult, pentru că întâi alegem.', s: { obiecte: REACTII } },
  { c: 'B', poza: 'arata', t: 'Pornim și din poziții diferite: din șezând, din culcat sau cu spatele spre direcția de alergare. La semnal ne ridicăm sau ne întoarcem cât mai iute și fugim.', s: { obiecte: POZITII } },
  { c: 'C', poza: 'gandeste', t: 'Pot să-mi îmbunătățesc reacția?' },
  { c: 'B', poza: 'arata', t: 'Da, prin jocuri cu semnale, repetate des. Ajută mult atenția: privești sau asculți doar semnalul, nu pe colegi. Și ești gata de plecare: genunchii ușor îndoiți, greutatea pe pingele.' },
  { c: 'B', q: { text: 'La verde fugi spre dreapta, la roșu spre stânga. Ce reacție antrenezi?', var: ['reacția la alegere', 'reacția simplă'], corect: 'reacția la alegere', bine: 'Bravo! Semnalul îți spune ce mișcare faci, deci alegi pe loc.', rau: 'Când semnalul ne spune ce facem, avem o reacție la alegere. La start, unde știm dinainte, reacția e simplă.' }, s: { obiecte: REACTII } },

  // Execuție și repetiție
  { cap: 3, c: 'B', poza: 'arata', t: 'Viteza de execuție înseamnă o mișcare foarte iute, dar corectă, ca o pasă sau o aruncare. Viteza de repetiție înseamnă aceeași mișcare, repetată cât mai des, într-un timp scurt, ca pașii mărunți pe loc.', s: { obiecte: EXEC } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra le folosim în acțiuni complexe, adică din mai multe mișcări legate: prinzi mingea și o pasezi imediat, sau driblezi mingea printre jaloane.', s: { obiecte: cu(EXEC, ['e3', 'e4'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mă grăbesc și scap mingea?' },
  { c: 'B', poza: 'arata', t: 'Atunci încetinești puțin. Întâi învățăm mișcarea corect, încet, apoi o facem tot mai repede. Viteza fără o mișcare corectă nu ne ajută.' },
  { c: 'B', q: { text: 'Pași mărunți pe loc, cât mai mulți în zece secunde. Ce antrenezi?', var: ['viteza de repetiție', 'viteza de reacție', 'forța'], corect: 'viteza de repetiție', bine: 'Bravo! Aceeași mișcare, repetată cât mai des.', rau: 'Nu e niciun semnal de așteptat. Repeți aceeași mișcare cât mai des: e viteza de repetiție.' }, s: { obiecte: cu(EXEC, 'e5', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai făcut 18 pași mărunți pe loc în 10 secunde. După o lună, 23. Cu câți pași mai mulți?', rostit: 'Ai făcut optsprezece pași mărunți pe loc în zece secunde. După o lună, douăzeci și trei. Cu câți pași mai mulți?', var: [5, 41, 3], corect: 5, bine: 'Corect! Douăzeci și trei minus optsprezece fac cinci pași în plus.', rau: 'Scădem: douăzeci și trei minus optsprezece fac cinci.' } },

  // Deplasarea pe direcții variate
  { cap: 4, c: 'B', poza: 'arata', t: 'Viteza de deplasare o lucrăm pe distanțe scurte, de câteva zeci de metri, și pe direcții variate: înainte, lateral, în zigzag sau la suveică. Înapoi mergem doar la pas sau în alergare ușoară, ca să nu cădem.', s: { obiecte: DIRECTII } },
  { c: 'B', poza: 'arata', t: 'Suveica înseamnă să alergi până la o linie, s-o atingi cu piciorul sau cu mâna și să te întorci. De exemplu, între două linii aflate la zece metri. Dus și întors fac o tură.', s: { obiecte: [ob('l1', '🏁', 'start', 110, 140, 70), ob('l2', '➖', 'linia la 10 m', 514, 140, 70)], creta: ['o tură: 10 m dus + 10 m întors'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Ne ajută reperele: jaloanele, liniile, conurile ne arată pe unde alergăm. Și partenerii de întrecere: alergăm în perechi, cot la cot, sau încercăm să-l prindem pe colegul care pleacă puțin înaintea noastră.', s: { obiecte: REPERE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când schimbi direcția, frânezi cu pași mărunți, cobori puțin, cu genunchii îndoiți, apoi împingi în noua direcție. Nu te răsuci pe un singur picior.', s: { obiecte: SCHIMBARE } },
  { c: 'C', poza: 'gandeste', t: 'Dar așa nu pierd timp?' },
  { c: 'B', poza: 'arata', t: 'Pierzi o clipă, dar rămâi în echilibru și nu-ți răsucești genunchiul sau glezna. Cu exercițiu, întoarcerea devine tot mai iute.' },
  { c: 'B', q: { text: 'Cum schimbi direcția în siguranță?', var: ['frânez cu pași mărunți', 'mă răsucesc pe un picior', 'mă opresc brusc, drept'], corect: 'frânez cu pași mărunți', bine: 'Bravo! Pașii mărunți și genunchii îndoiți te țin în echilibru.', rau: 'Răsucirea pe un picior și oprirea bruscă pot răni genunchiul sau glezna. Frânăm cu pași mărunți.' }, s: { obiecte: SCHIMBARE } },
  { c: 'B', q: { text: 'Liniile sunt la 10 m. Faci 3 ture de suveică, dus și întors. Câți metri alergi?', rostit: 'Liniile sunt la zece metri. Faci trei ture de suveică, dus și întors. Câți metri alergi?', var: [60, 30, 13], corect: 60, bine: 'Corect! O tură are douăzeci de metri, iar trei ture fac șaizeci.', rau: 'Dus și întors fac douăzeci de metri. Douăzeci ori trei fac șaizeci de metri.' } },

  // Viteza cu alte calități
  { cap: 5, c: 'B', poza: 'arata', t: 'În sport, viteza apare rar singură. Ea lucrează împreună cu celelalte calități motrice. Spunem că viteza lucrează în regimul altor calități.', s: { obiecte: COMBINATII } },
  { c: 'B', poza: 'arata', t: 'Viteza cu forța: la săritura în lungime, după elan, împingi puternic din picior. La aruncarea mingii, brațul se mișcă iute și puternic. Mișcarea iute și puternică se numește explozivă.', s: { obiecte: cu(COMBINATII, 'k1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Viteza cu îndemânarea: alergi în zigzag și controlezi mingea. Viteza cu rezistența: repeți mai multe alergări scurte, ca la ștafete, și rămâi rapid până la ultima.', s: { obiecte: cu(COMBINATII, ['k2', 'k3'], { lumina: true }) } },
  { c: 'B', q: { text: 'O săritură în lungime, cu elan, combină viteza cu...', var: ['forța', 'îndemânarea', 'mobilitatea'], corect: 'forța', bine: 'Corect! Elanul aduce viteza, iar bătaia puternică aduce forța.', rau: 'La săritură împingi puternic din picior, după o alergare rapidă. Viteza se combină cu forța.' }, s: { obiecte: COMBINATII } },
  { c: 'B', q: { text: 'Alergi în zigzag și driblezi mingea. Viteza se combină cu...', var: ['îndemânarea', 'forța', 'rezistența'], corect: 'îndemânarea', bine: 'Bravo! Mingea și zigzagul cer îndemânare.', rau: 'Când alergi repede și controlezi mingea printre jaloane, folosești viteza și îndemânarea.' }, s: { obiecte: COMBINATII } },

  // Cum antrenăm viteza
  { cap: 6, c: 'B', poza: 'arata', t: 'Viteza o antrenăm la începutul părții principale a orei, după încălzire, cât suntem încă odihniți. Efortul e scurt, de câteva secunde, urmat de o pauză cu mers. Facem puține repetări, de preferat sub formă de joc sau de întrecere.', s: { obiecte: ANTRENAMENT } },
  { c: 'B', poza: 'arata', t: 'Siguranța: încălțăminte sport, cu șireturile legate. Nu alergăm pe teren ud sau alunecos. Fiecare rămâne pe culoarul lui, iar după sosire avem loc liber de oprire, departe de pereți.', s: { obiecte: SIGURANTA } },
  { c: 'B', poza: 'arata', t: 'Săriturile și alergările pe teren le facem la ora de sport, cu profesorul. Acasă putem exersa doar reacția, pe loc, cu un adult: la cartonașul verde un pas spre dreapta, la cel roșu spre stânga.', s: { obiecte: [ob('v', '🟩', 'dreapta', 200, 130, 90), ob('r', '🟥', 'stânga', 424, 130, 90)] } },
  { c: 'B', poza: 'arata', t: 'Dacă simți durere, amețeală sau ți se taie respirația, te oprești imediat și îi spui profesorului.' },
  { c: 'B', q: { text: 'În ce parte a orei antrenăm viteza?', var: ['după încălzire, odihniți', 'la final, obosiți', 'înainte de încălzire'], corect: 'după încălzire, odihniți', bine: 'Corect! Mușchii încălziți și odihniți sunt rapizi și nu se accidentează.', rau: 'Fără încălzire ne putem accidenta, iar obosiți nu mai suntem rapizi. Viteza vine după încălzire.' }, s: { obiecte: ANTRENAMENT } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum capcanele. Prima: pornim înainte de semnal, ghicindu-l. A doua: ne uităm la vecin, nu la semnal. A treia: ne răsucim pe un picior la întoarcere.', s: { obiecte: cu(CAPCANE, ['x1', 'x2', 'x3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra: facem repede, dar greșit. A cincea: multe alergări, fără pauză; obosiți, exercițiul nu mai antrenează viteza. A șasea: alergăm spre un perete, fără loc de oprire.', s: { obiecte: cu(CAPCANE, ['x4', 'x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pornești înainte de fluier, ca să câștigi. Ce se întâmplă?', var: ['e start greșit, se reia', 'ai câștigat', 'e reacție foarte bună'], corect: 'e start greșit, se reia', bine: 'Corect! Pornirea înainte de semnal nu e reacție, e ghicit. Plecarea se reia.', rau: 'Viteza de reacție începe de la semnal. Dacă pornești înainte, e start greșit și se reia.' }, s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'Ai făcut multe sprinturi și abia mai respiri. Ce faci?', var: ['pauză cu mers, până mă refac', 'încă un sprint', 'mă trântesc pe jos'], corect: 'pauză cu mers, până mă refac', bine: 'Bravo! Viteza se antrenează odihnit.', rau: 'Obosit nu mai alergi repede. Faci o pauză cu mers, iar dacă te doare ceva, spui profesorului.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Aplicăm! La ora de sport, profesorul a pregătit un parcurs de viteză. Îl citim pas cu pas și vedem ce antrenează fiecare parte.', s: { obiecte: PARCURS } },
  { c: 'B', q: { text: 'La primul pas pornești din șezând, la atingerea pe umăr. Ce reacție antrenezi?', var: ['la un semnal tactil', 'la un semnal vizual', 'la un semnal auditiv'], corect: 'la un semnal tactil', bine: 'Corect! Atingerea o simți: semnalul e tactil.', rau: 'Atingerea pe umăr nu o vezi și nu o auzi. E un semnal tactil.' }, s: { obiecte: cu(PARCURS, 'q1', { lumina: true }) } },
  { c: 'B', q: { text: 'La suveică ajungi la linie. Cum te întorci?', var: ['frânez cu pași mărunți și împing înapoi', 'mă răsucesc pe un picior', 'sar peste linie'], corect: 'frânez cu pași mărunți și împing înapoi', bine: 'Bravo! Atingi linia, cobori puțin și împingi în noua direcție.', rau: 'Răsucirea pe un picior e periculoasă. Frânăm cu pași mărunți, atingem linia și împingem înapoi.' }, s: { obiecte: cu(PARCURS, 'q4', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă facem parcursul de zece ori la rând?' },
  { c: 'B', poza: 'arata', t: 'Atunci ar lucra mai mult rezistența decât viteza. De aceea îl facem de câteva ori, cu pauze, imediat după încălzire.', s: { obiecte: PARCURS } },
  { c: 'B', poza: 'bucuros', t: 'Și jocul Ratele și vânătorii folosește tot: vezi mingea, alegi încotro te ferești și fugi iute, schimbând direcția. Viteza, îndemânarea și atenția, toate deodată!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Viteza: calitatea motrică de a face mișcări cât mai repede.', 'Reacția: la semnale vizuale, auditive, tactile; simplă sau la alegere.', 'Pornim din poziții diferite: șezând, culcat, cu spatele.', 'Execuția și repetiția: întâi corect, apoi tot mai repede.', 'Deplasarea: direcții variate, repere, parteneri; întoarcerea cu pași mărunți.', 'Viteza se combină cu forța, îndemânarea și rezistența.', 'După încălzire: efort scurt, pauze, loc de oprire.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['semnal vizual: îl vezi', 'semnal auditiv: îl auzi', 'semnal tactil: îl simți prin atingere', 'viteza de repetiție: aceeași mișcare, cât mai des', 'suveica: alergare până la o linie și înapoi', 'exploziv: iute și puternic'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Viteza este calitatea motrică de a face mișcări cât mai repede.',
    'Viteza de reacție: timpul de la semnal la prima mișcare. Semnalele pot fi vizuale, auditive sau tactile.',
    'Reacția simplă: știm dinainte ce facem. Reacția la alegere: semnalul ne spune ce facem.',
    'Viteza de execuție: o mișcare foarte iute. Viteza de repetiție: aceeași mișcare, cât mai des. Întâi corect, apoi repede.',
    'Viteza de deplasare: pe distanțe scurte și direcții variate (înainte, lateral, zigzag, suveică), după repere și cu parteneri.',
    'La schimbarea direcției: frânăm cu pași mărunți, cu genunchii îndoiți, apoi împingem în noua direcție.',
    'Viteza se combină cu forța (săritura, aruncarea), cu îndemânarea (zigzag cu mingea) și cu rezistența (ștafete repetate).',
    'O antrenăm după încălzire, odihniți: efort scurt, pauze cu mers, puține repetări, loc de oprire după sosire.',
  ],
  cuvinte: [
    { cuvant: 'semnal vizual', sens: 'semnal pe care îl vedem (stegulețul, cartonașul)' },
    { cuvant: 'semnal auditiv', sens: 'semnal pe care îl auzim (fluierul, bătaia din palme)' },
    { cuvant: 'semnal tactil', sens: 'semnal pe care îl simțim prin atingere' },
    { cuvant: 'viteza de repetiție', sens: 'aceeași mișcare, repetată cât mai des într-un timp scurt' },
    { cuvant: 'suveică', sens: 'alergare până la o linie și înapoi' },
    { cuvant: 'exploziv', sens: 'iute și puternic în același timp' },
  ],
  intrebari: [
    { q: 'Care sunt cele trei feluri de semnale la care reacționăm?', r: 'Vizuale (le vedem), auditive (le auzim), tactile (le simțim prin atingere).' },
    { q: 'Cum schimbi direcția în siguranță?', r: 'Frânez cu pași mărunți, cobor puțin, cu genunchii îndoiți, apoi împing în noua direcție.' },
    { q: 'Cu ce calități se combină viteza? Dă câte un exemplu.', r: 'Cu forța (săritura), cu îndemânarea (zigzag cu mingea), cu rezistența (ștafete repetate).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Semnalele pot fi vizuale, auditive sau tactile. Mișcările le facem întâi corect, apoi repede. Schimbăm direcția cu pași mărunți. Viteza se combină cu forța, îndemânarea și rezistența.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('O bătaie din palme este un semnal...', null, 'auditiv', ['vizual', 'tactil'], 'Bătaia din palme o auzim.'),
    e('🚩 Profesorul coboară stegulețul. Semnalul este...', 'Profesorul coboară stegulețul. Ce fel de semnal este?', 'vizual', ['auditiv', 'tactil'], 'Stegulețul îl vedem cu ochii.'),
    e('Atingerea pe umăr este un semnal...', null, 'tactil', ['vizual', 'auditiv'], 'Atingerea o simțim prin piele.'),
    e('Alergarea până la o linie și înapoi se numește...', null, 'suveică', ['zigzag', 'ștafetă'], 'La suveică alergăm până la o linie și ne întoarcem.'),
    // mediu
    e('La fluier pornești, ca de obicei. Ce reacție este?', null, 'simplă', ['la alegere'], 'Știi dinainte ce faci la fluier, deci reacția e simplă.'),
    e('Pași mărunți pe loc, cât mai mulți în zece secunde, antrenează viteza de...', null, 'repetiție', ['reacție', 'deplasare'], 'Aceeași mișcare, repetată cât mai des, arată viteza de repetiție.'),
    e('Cum frânezi înainte de o întoarcere?', null, 'cu pași mărunți, genunchii îndoiți', ['pe un singur picior', 'brusc, cu picioarele drepte'], 'Pașii mărunți și genunchii îndoiți te țin în echilibru.'),
    e('Mai multe alergări scurte, ca la ștafete, combină viteza cu...', null, 'rezistența', ['forța', 'mobilitatea'], 'Când repetăm alergările rapide, lucrează și rezistența.'),
    e('O aruncare iute și puternică este...', null, 'explozivă', ['lentă', 'de echilibru'], 'Iute și puternic înseamnă exploziv: viteza se combină cu forța.'),
    e('Când antrenăm viteza?', null, 'după încălzire, odihniți', ['la final, obosiți', 'fără încălzire'], 'Mușchii încălziți și odihniți sunt rapizi și nu se accidentează.'),
    // de gândire
    e('Liniile sunt la 15 m. Faci 2 ture de suveică, dus și întors. Câți metri alergi?', 'Liniile sunt la cincisprezece metri. Faci două ture de suveică, dus și întors. Câți metri alergi?', 60, [30, 17], 'O tură înseamnă dus și întors: cincisprezece plus cincisprezece. Apoi înmulțim cu două ture.'),
    e('Elena scapă mereu mingea la driblingul rapid. Ce îi spui?', null, 'să încetinească până iese corect', ['să alerge și mai repede', 'să renunțe la minge'], 'Întâi mișcarea corectă, apoi viteza.'),
    e('De ce reacția la alegere durează mai mult decât cea simplă?', null, 'întâi alegem ce facem', ['semnalul e mai slab', 'alergăm mai mult'], 'Creierul trebuie mai întâi să aleagă mișcarea potrivită semnalului.'),
    e('Faci parcursul de viteză de zece ori, fără pauză. Ce calitate lucrează mai mult?', null, 'rezistența', ['viteza de reacție', 'mobilitatea'], 'Obosiți, nu mai suntem rapizi; repetările multe lucrează rezistența.'),
  ];
}
