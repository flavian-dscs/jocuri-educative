// Educație fizică, clasa a IV-a (varianta Integrală): Igiena personală și colectivă — toată lecția, spusă concis.
// Ce știm deja (trusa de igienă, igiena înainte și după efort). Ce este igiena; igiena personală și igiena colectivă;
// cum circulă microbii. Regulile igienei colective: sala, vestiarul, dușurile și toaletele, când suntem bolnavi.
// Semnele deteriorării igienei personale și colective. Măsurile: spălarea mâinilor (când și cum), îngrijirea corpului,
// igienizarea spațiilor, instalațiilor și aparatelor (de către adulți) și cum ajutăm noi. Trusa de igienă alcătuită și
// folosită constant; igienizarea echipamentului după fiecare activitate. Capcane. Aplicăm: echipa de ordine, vestiarul.
// Varianta De bază: cl4-sport-igiena-personala-colectiva. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-igiena-personala-colectiva-integral', baza: 'cl4-sport-igiena-personala-colectiva', titlu: 'Igiena personală și colectivă: semne de alarmă și măsuri', icon: '🧼', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-educatie-fizica-igiena-personala-colectiva'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Personală și colectivă', 'Regulile igienei colective', 'Semnele de alarmă', 'Măsurile de igienă', 'Trusa și echipamentul', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 130, m = 70) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const rnd = (items, y = 130, m = 70) => items.map(([k, e, l], i) => ob(k, e, l, Math.round((624 * (i + 1)) / (items.length + 1)), y, m));

// ---------- tabla ----------
const START = [ob('s1', '🧼', null, 220, 130, 100), ob('s2', '🏫', null, 404, 130, 100), et('s3', 'Igiena mea și igiena tuturor', 312, 280, '#fde68a', 26)];
const STIM = [
  et('w0', 'Din clasa a III-a', 312, 40, '#bbf7d0', 24),
  et('w1', '🎒 trusa de igienă: doar a mea', 312, 110, '#ffffff', 20),
  et('w2', '💧 înainte de oră: apă, gustare la timp', 312, 170, '#ffffff', 20),
  et('w3', '🧼 după oră: ne spălăm, haine uscate', 312, 230, '#ffffff', 20),
  et('w4', '🚫 prosopul, pieptenele, sticla: nu se împrumută', 312, 290, '#ffffff', 19),
];
const DOUA = [
  ob('d1', '🙋', null, 160, 100, 80), ob('d2', '👥', null, 464, 100, 80),
  et('d3', 'PERSONALĂ', 160, 200, '#bbf7d0', 24), et('d4', 'COLECTIVĂ', 464, 200, '#bfdbfe', 24),
  et('d5', 'corpul, hainele, obiectele mele', 160, 270, '#ffffff', 17), et('d6', 'locurile folosite de toți', 464, 270, '#ffffff', 17),
];
const DRUM = [
  ...rnd([['u1', '✋', 'mâinile'], ['u2', '🏐', 'obiectele comune'], ['u3', '🤧', 'picăturile din strănut']], 120),
  et('u4', 'pe aici trec microbii de la unul la altul', 312, 290, '#fecaca', 20),
];
const SALA = coloanaCuv([['r1', '👟 în sală, doar cu pantofi de sală'], ['r2', '🗑️ gunoiul și sticlele goale, la coș'], ['r3', '🏐 materialele, la locul lor'], ['r4', '🍎 nu mâncăm pe saltele și în sală']], 70, { m: 21, bg: '#bfdbfe' }, 68);
const VESTIAR = coloanaCuv([['v1', '🧥 hainele, pe cuier sau în sac'], ['v2', '🩴 la duș, cu papucii mei'], ['v3', '🚽 toaleta, lăsată curată'], ['v4', '🧼 mâinile, spălate după toaletă']], 70, { m: 21, bg: '#bfdbfe' }, 68);
const BOLNAV = [
  ...rnd([['b1', '💪', 'strănut în cot'], ['b2', '🤧', 'batistă de hârtie, la coș'], ['b3', '🏠', 'cu febră, acasă']], 120),
  et('b4', 'ca să nu-i îmbolnăvim pe ceilalți', 312, 290, '#fde68a', 20),
];
const SEMNE_P = coloanaCuv([['p1', 'miros neplăcut de transpirație'], ['p2', 'păr nespălat, unghii lungi și murdare'], ['p3', 'haine și echipament pătate, transpirate'], ['p4', 'mâncărimi ale pielii, între degete']], 70, { m: 20, bg: '#fecdd3' }, 70);
const SEMNE_C = coloanaCuv([['c1', 'aer greu, miros de umezeală, mucegai'], ['c2', 'praf pe saltele, gunoaie pe jos'], ['c3', 'toalete fără săpun sau hârtie'], ['c4', 'mulți colegi bolnavi deodată']], 70, { m: 20, bg: '#fecdd3' }, 70);
const CAND = [
  et('m0', 'Când ne spălăm pe mâini?', 312, 40, '#bbf7d0', 22),
  ...rnd([['m1', '🍽️', 'înainte de masă'], ['m2', '🚽', 'după toaletă'], ['m3', '🏃', 'după sport'], ['m4', '🤧', 'după strănut']], 150),
];
const MAINI = coloanaCuv([['h1', '1. udăm mâinile, punem săpun'], ['h2', '2. frecăm palmele și dosul palmelor'], ['h3', '3. între degete și sub unghii'], ['h4', '4. încheieturile; clătim bine'], ['h5', '5. ne ștergem cu prosopul nostru']], 55, { m: 20, bg: '#bbf7d0' }, 62);
const CORP = rnd([['k1', '🚿', 'duș după efort'], ['k2', '✂️', 'unghii scurte'], ['k3', '🪮', 'părul spălat, prins'], ['k4', '👕', 'haine curate zilnic']]);
const IGIENIZARE = [
  ...rnd([['a1', '🪟', 'aerisire'], ['a2', '🧽', 'curățenie umedă'], ['a3', '🧴', 'dezinfectare'], ['a4', '🗑️', 'coșuri golite']], 110),
  et('a5', 'saltele, aparate, mingi, mânere, dușuri, toalete', 312, 240, '#ffffff', 18),
  et('a6', 'produsele de curățenie: doar adulții', 312, 310, '#fecaca', 20),
];
const AJUTAM = coloanaCuv([['j1', 'strângem mingile, corzile, jaloanele'], ['j2', 'deschidem geamurile când ne cere profesorul'], ['j3', 'nu lăsăm nimic pe jos'], ['j4', 'anunțăm: lipsește săpunul, ceva e stricat']], 75, { m: 20, bg: '#bbf7d0' }, 66);
const TRUSA = coloanaCuv([['t1', '🧻 prosop mic'], ['t2', '🧼 săpun sau șervețele umede'], ['t3', '🪮 pieptene'], ['t4', '🧦 tricou și șosete de schimb'], ['t5', '💧 sticla mea cu apă'], ['t6', '🛍️ punga pentru hainele transpirate']], 45, { m: 20, bg: '#fef9c3' }, 58);
const FOLOSIRE = [
  et('f0', 'Trusa, folosită constant', 312, 50, '#fde68a', 22),
  et('f1', 'seara: verific și completez trusa', 312, 130, '#ffffff', 20),
  et('f2', 'la oră: o folosesc, nu doar o port', 312, 200, '#ffffff', 20),
  et('f3', 'acasă: spăl ce s-a folosit', 312, 270, '#ffffff', 20),
];
const ECHIP = coloanaCuv([['e1', 'la școală: hainele ude, în pungă'], ['e2', 'acasă: hainele, la spălat'], ['e3', 'pantofii, la aerisit, cu branțul scos'], ['e4', 'sticla, spălată; prosopul, la spălat'], ['e5', 'mingea sau coarda mea, ștearsă']], 55, { m: 20, bg: '#fef9c3' }, 64);
const CAPCANE = coloanaCuv([['k1', 'parfumul în loc de spălare'], ['k2', '„nu se vede, deci e curat”'], ['k3', 'prosopul sau sticla, împrumutate'], ['k4', 'venim la oră cu febră'], ['k5', 'mâncare și ambalaje în vestiar']], 55, { m: 21, bg: '#fecdd3' }, 64);
const LISTA = [
  et('l0', '✅ Lista echipei de ordine', 312, 40, '#fde68a', 22),
  et('l1', 'geamurile deschise în pauză?', 312, 100, '#ffffff', 20),
  et('l2', 'mingile și corzile, la locul lor?', 312, 155, '#ffffff', 20),
  et('l3', 'nicio sticlă sau hârtie pe jos?', 312, 210, '#ffffff', 20),
  et('l4', 'săpun și hârtie la toaletă?', 312, 265, '#ffffff', 20),
  et('l5', 'ceva lipsește sau e stricat? → profesorul', 312, 320, '#bfdbfe', 19),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm toată lecția despre igiena personală și igiena colectivă: regulile, semnele de alarmă și măsurile pe care le luăm, la sport și oriunde.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Igiena colectivă? Adică ne spălăm toți deodată?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'bucuros', t: 'Nu chiar! Îți explic imediat. Întâi, ce știi deja. Ai o trusă de igienă doar a ta. Înainte de oră bei apă și mănânci gustarea la timp. După oră te speli și te schimbi în haine uscate.', s: { obiecte: STIM } },
  { c: 'B', poza: 'arata', t: 'Mai știi că prosopul, pieptenele și sticla de apă nu se împrumută. Azi aflăm de ce, și ce putem face împreună, ca toată clasa să rămână sănătoasă.', s: { obiecte: cu(STIM, 'w4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce obiect din trusă NU se împrumută?', var: ['pieptenele', 'mingea clasei', 'saltelele'], corect: 'pieptenele', bine: 'Corect! Pieptenele, prosopul și sticla sunt obiecte personale.', rau: 'Mingea și saltelele sunt ale tuturor. Pieptenele e personal și nu se împrumută.' }, s: { obiecte: STIM } },

  // Personală și colectivă
  { cap: 2, c: 'B', poza: 'arata', t: 'Igiena înseamnă tot ce facem ca să ne păstrăm sănătoși prin curățenie. Are două părți. Igiena personală este grija pentru corpul tău, pentru hainele și pentru obiectele tale.', s: { obiecte: cu(DOUA, ['d1', 'd3', 'd5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Igiena colectivă cuprinde regulile pe care le respectăm toți, ca locurile folosite de mulți să rămână curate: sala de sport, vestiarul, dușurile, toaletele, clasa, terenul.', s: { obiecte: cu(DOUA, ['d2', 'd4', 'd6'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'De ce trebuie reguli pentru toți? Eu am grijă de mine și gata.' },
  { c: 'B', poza: 'arata', t: 'Pentru că microbii trec de la unul la altul pe trei drumuri: prin mâini, prin obiectele folosite de mulți, ca mingile și mânerele, și prin picăturile din tuse și strănut. Dacă unul nu respectă regulile, se pot îmbolnăvi mai mulți.', s: { obiecte: DRUM } },
  { c: 'B', q: { text: 'Lași vestiarul în ordine după oră. Ce fel de igienă este?', var: ['colectivă', 'personală'], corect: 'colectivă', bine: 'Bravo! Vestiarul e folosit de toți: e igienă colectivă.', rau: 'Vestiarul e al tuturor claselor. Ordinea din el ține de igiena colectivă.' }, s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Pe ce drum trec microbii de la un coleg la altul?', var: ['prin mâinile nespălate', 'prin geamul deschis', 'prin pantofii de sală curați'], corect: 'prin mâinile nespălate', bine: 'Corect! Mâinile ating mingi, mânere, fața. De aceea le spălăm des.', rau: 'Geamul deschis aerisește, iar pantofii curați de sală ne ajută. Microbii trec mai ales prin mâinile nespălate.' }, s: { obiecte: DRUM } },

  // Regulile igienei colective
  { cap: 3, c: 'B', poza: 'arata', t: 'Regulile igienei colective, în sală: intrăm doar cu pantofi de sală, gunoiul și sticlele goale merg la coș, materialele le punem la locul lor, iar pe saltele și în sală nu mâncăm.', s: { obiecte: SALA } },
  { c: 'B', poza: 'arata', t: 'În vestiar, hainele stau pe cuier sau în sac, nu aruncate pe jos. La duș purtăm papucii noștri. Toaleta o lăsăm curată, iar după ea ne spălăm pe mâini.', s: { obiecte: VESTIAR } },
  { c: 'B', poza: 'arata', t: 'Și când suntem răciți avem reguli: strănutăm și tușim în cot sau într-o batistă de hârtie, pe care o aruncăm la coș. Cu febră, rămânem acasă și ne vindecăm, cum hotărăsc părinții și medicul.', s: { obiecte: BOLNAV } },
  { c: 'B', q: { text: 'De ce nu intrăm în sală cu pantofii de stradă?', var: ['aduc noroi și praf pe saltele', 'sunt prea grei', 'fac zgomot'], corect: 'aduc noroi și praf pe saltele', bine: 'Bravo! Pe saltele stăm cu mâinile și cu fața. Trebuie să fie curate.', rau: 'Problema e murdăria: pantofii de afară aduc noroi și praf pe saltele, unde stăm cu mâinile și cu fața.' }, s: { obiecte: SALA } },
  { c: 'B', q: { text: 'Ai strănutat într-o batistă de hârtie. Unde o pui?', var: ['la coș', 'înapoi în buzunar', 'pe bancă'], corect: 'la coș', bine: 'Corect! Batista de hârtie se folosește o dată și se aruncă. Apoi ne spălăm pe mâini.', rau: 'Batista folosită e plină de microbi. O aruncăm la coș și ne spălăm pe mâini.' }, s: { obiecte: BOLNAV } },

  // Semnele de alarmă
  { cap: 4, c: 'B', poza: 'arata', t: 'Unele semne ne arată că igiena personală nu mai e bună: miros neplăcut de transpirație, păr nespălat, unghii lungi și murdare, haine pătate sau mâncărimi ale pielii, mai ales între degetele de la picioare.', s: { obiecte: SEMNE_P } },
  { c: 'B', poza: 'arata', t: 'Și igiena colectivă are semne de alarmă: aer greu și miros de umezeală sau de mucegai, praf pe saltele, gunoaie pe jos, toalete fără săpun sau hârtie, mulți colegi bolnavi în același timp.', s: { obiecte: SEMNE_C } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă observ că un coleg miroase urât? Îi spun în fața tuturor?' },
  { c: 'B', poza: 'arata', t: 'Nu în fața clasei, ca să nu-l faci de rușine. Poate a uitat schimburile. Îi spui blând, între voi doi, sau îi spui profesorului. Fără porecle și fără râsete.' },
  { c: 'B', q: { text: 'Care este un semn de alarmă pentru igiena colectivă?', var: ['praf pe saltele', 'un coleg cu părul prins', 'geamuri deschise în pauză'], corect: 'praf pe saltele', bine: 'Bravo! Saltelele trebuie să fie curate. Anunțăm un adult.', rau: 'Părul prins și geamurile deschise sunt semne bune. Praful pe saltele e un semn de alarmă.' }, s: { obiecte: SEMNE_C } },
  { c: 'B', q: { text: 'Care este un semn de alarmă pentru igiena personală?', var: ['echipamentul pătat și transpirat', 'șosetele curate', 'unghiile scurte'], corect: 'echipamentul pătat și transpirat', bine: 'Corect! Echipamentul se spală după fiecare oră.', rau: 'Șosetele curate și unghiile scurte sunt semne bune. Echipamentul pătat e un semn de alarmă.' }, s: { obiecte: SEMNE_P } },

  // Măsurile de igienă
  { cap: 5, c: 'B', poza: 'arata', t: 'Fiecare semn de alarmă cere o măsură. Prima măsură e spălatul pe mâini: înainte de masă, după toaletă, după ora de sport și după ce strănutăm sau tușim.', s: { obiecte: CAND } },
  { c: 'B', poza: 'arata', t: 'Și cum? Cu apă și săpun. Frecăm palmele, dosul palmelor, între degete, sub unghii și încheieturile, cât numărăm încet până la douăzeci. Clătim și ne ștergem cu prosopul nostru.', s: { obiecte: MAINI } },
  { c: 'B', poza: 'arata', t: 'Pentru corp: duș sau spălat după efort, unghii tăiate scurt, părul spălat și prins, haine curate în fiecare zi. Dacă o mâncărime a pielii nu trece, mergem cu părinții la medic.', s: { obiecte: CORP } },
  { c: 'B', q: { text: 'Când ne spălăm pe mâini?', var: ['înainte de masă și după toaletă', 'doar seara', 'doar când se văd murdare'], corect: 'înainte de masă și după toaletă', bine: 'Bravo! Și după sport, și după ce strănutăm.', rau: 'Microbii nu se văd. Ne spălăm înainte de masă, după toaletă, după sport și după strănut.' }, s: { obiecte: CAND } },
  { c: 'B', poza: 'arata', t: 'Spațiile, instalațiile și aparatele se igienizează și ele. Sala se aerisește înainte și după oră. Personalul școlii face curățenie umedă, golește coșurile și dezinfectează saltelele, aparatele, mingile, mânerele, dușurile și toaletele.', s: { obiecte: IGIENIZARE } },
  { c: 'C', poza: 'gandeste', t: 'Pot să dezinfectez și eu saltelele, ca să ajut?' },
  { c: 'B', poza: 'arata', t: 'Nu. Produsele de curățenie pot irita pielea și ochii, așa că le folosesc doar adulții. Tu ajuți altfel: strângi materialele, deschizi geamurile când îți cere profesorul, nu lași nimic pe jos și anunți ce lipsește sau ce e stricat.', s: { obiecte: AJUTAM } },
  { c: 'B', q: { text: 'Cum ajuți tu la igiena sălii?', var: ['strâng materialele și anunț ce e murdar', 'folosesc singur dezinfectantul', 'nu e treaba mea'], corect: 'strâng materialele și anunț ce e murdar', bine: 'Corect! Ordinea și anunțul la timp sunt partea ta.', rau: 'Dezinfectantul e doar pentru adulți, dar igiena sălii e și treaba ta: strângi materialele și anunți ce e murdar.' }, s: { obiecte: AJUTAM } },

  // Trusa și echipamentul
  { cap: 6, c: 'B', poza: 'arata', t: 'Trusa de igienă o alcătuiești tu: prosop mic, săpun sau șervețele umede, pieptene, tricou și șosete de schimb, sticla ta cu apă și o pungă pentru hainele transpirate.', s: { obiecte: TRUSA } },
  { c: 'B', poza: 'arata', t: 'Trusa se folosește constant, la fiecare oră. Seara dinaintea orei o verifici și o completezi. La oră o folosești, nu doar o porți în sac. Acasă speli ce s-a folosit.', s: { obiecte: FOLOSIRE } },
  { c: 'B', poza: 'arata', t: 'Echipamentul se igienizează după fiecare activitate. La școală, hainele ude intră în pungă. Acasă merg la spălat. Pantofii stau la aerisit, cu branțul scos. Sticla se spală, prosopul merge la spălat, iar mingea sau coarda ta se șterge.', s: { obiecte: ECHIP } },
  { c: 'B', q: { text: 'De ce ai în trusă o pungă separată?', var: ['pentru hainele transpirate', 'pentru gustări', 'pentru mingea clasei'], corect: 'pentru hainele transpirate', bine: 'Bravo! Hainele ude stau separat de cele curate.', rau: 'Punga e pentru hainele transpirate, ca să nu le amestecăm cu cele curate.' }, s: { obiecte: TRUSA } },
  { c: 'B', q: { text: 'Ce faci cu pantofii de sport când ajungi acasă?', var: ['îi pun la aerisit, cu branțul scos', 'îi las închiși în sac', 'îi spăl cu dezinfectant'], corect: 'îi pun la aerisit, cu branțul scos', bine: 'Corect! Pantoful uscat nu miroase și nu adună microbi.', rau: 'Închiși în sac rămân umezi și miros urât. Îi punem la aerisit, cu branțul scos.' }, s: { obiecte: ECHIP } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum capcanele. Prima: parfumul în loc de spălare. Parfumul doar acoperă mirosul; transpirația și microbii rămân. A doua: nu se vede, deci e curat. Transpirația și microbii nu se văd.', s: { obiecte: cu(CAPCANE, ['k1', 'k2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: prosopul, pieptenele sau sticla împrumutate. A patra: venim la școală cu febră. A cincea: mâncarea și ambalajele lăsate în vestiar, care atrag insecte și miros urât.', s: { obiecte: cu(CAPCANE, ['k3', 'k4', 'k5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg spune: Nu mai fac duș, mă dau cu parfum. Ce îi răspunzi?', var: ['parfumul doar acoperă mirosul', 'are dreptate', 'parfumul spală pielea'], corect: 'parfumul doar acoperă mirosul', bine: 'Bravo! Doar apa și săpunul îndepărtează transpirația.', rau: 'Parfumul nu curăță. Transpirația rămâne pe piele. Doar apa și săpunul o îndepărtează.' }, s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'Ți-ai uitat prosopul. Ce e mai bine?', var: ['folosesc șervețele de hârtie', 'iau prosopul colegului', 'mă șterg pe tricoul transpirat'], corect: 'folosesc șervețele de hârtie', bine: 'Corect! Șervețelul de hârtie se folosește o dată și se aruncă.', rau: 'Prosopul altcuiva și tricoul transpirat duc microbii mai departe. Folosim un șervețel de hârtie.' }, s: { obiecte: CAPCANE } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Aplicăm! Clasa ta face o echipă de ordine pentru sala de sport. La sfârșitul orei, echipa verifică o listă: geamurile, materialele, gunoiul și toaleta.', s: { obiecte: LISTA } },
  { c: 'B', q: { text: 'Echipa vede că săpunul de la toaletă s-a terminat. Ce face?', var: ['anunță profesorul', 'aduce săpun de acasă pe ascuns', 'nu face nimic'], corect: 'anunță profesorul', bine: 'Bravo! Profesorul anunță personalul școlii, iar săpunul se pune la loc.', rau: 'Treaba echipei e să observe și să anunțe. Profesorul se ocupă de rest.' }, s: { obiecte: cu(LISTA, 'l5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum la vestiar, după oră. Te speli pe mâini și pe față, te ștergi cu prosopul tău, te schimbi în haine uscate, pui hainele ude în pungă și verifici că nu ai lăsat nimic pe bancă sau pe jos.' },
  { c: 'B', q: { text: 'Care e ordinea bună la vestiar, după oră?', var: ['mă spăl, mă șterg, mă schimb', 'mă schimb, apoi mă spăl', 'mă dau cu parfum și plec'], corect: 'mă spăl, mă șterg, mă schimb', bine: 'Corect! Hainele curate se pun pe pielea curată și uscată.', rau: 'Hainele curate nu se pun peste transpirație. Întâi ne spălăm și ne ștergem, apoi ne schimbăm.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Igiena personală e grija pentru mine, iar igiena colectivă e grija pentru toți.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Igiena personală: grija pentru corpul, hainele și obiectele mele.', 'Igiena colectivă: regulile respectate de toți în locurile comune.', 'Microbii trec prin mâini, obiecte comune și picăturile din strănut.', 'Semne de alarmă: miros, murdărie, mâncărimi, aer greu, praf, săpun lipsă.', 'Măsuri: spălare, aerisire, ordine; un adult anunțat la timp.', 'Spațiile și aparatele le igienizează adulții; noi ajutăm cu ordinea.', 'Trusa o folosesc la fiecare oră; echipamentul, igienizat după fiecare oră.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['igienă: curățenia care ne păstrează sănătoși', 'igienă colectivă: reguli pentru locurile folosite de toți', 'a igieniza: a curăța și a face sănătos un loc sau un obiect', 'a dezinfecta: a distruge microbii cu produse speciale', 'a aerisi: a lăsa aer proaspăt într-o încăpere'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Igiena personală este grija pentru corpul, hainele și obiectele mele.',
    'Igiena colectivă cuprinde regulile pe care le respectăm toți, ca locurile comune (sala, vestiarul, dușurile, toaletele) să fie curate.',
    'Microbii trec de la unul la altul prin mâini, prin obiectele folosite de mulți și prin picăturile din tuse și strănut.',
    'Semne de alarmă personale: miros de transpirație, păr nespălat, unghii murdare, echipament pătat, mâncărimi ale pielii.',
    'Semne de alarmă colective: aer greu, miros de umezeală, praf pe saltele, gunoaie, toalete fără săpun, mulți colegi bolnavi.',
    'Măsuri: ne spălăm pe mâini (înainte de masă, după toaletă, după sport, după strănut), aerisim, facem ordine, anunțăm un adult.',
    'Sala, aparatele, dușurile și toaletele le igienizează adulții; produsele de curățenie nu sunt pentru copii.',
    'Trusa de igienă o folosim la fiecare oră, iar echipamentul îl igienizăm după fiecare activitate.',
  ],
  cuvinte: [
    { cuvant: 'igienă', sens: 'curățenia și obiceiurile care ne păstrează sănătoși' },
    { cuvant: 'igienă personală', sens: 'grija pentru propriul corp, haine și obiecte' },
    { cuvant: 'igienă colectivă', sens: 'regulile pentru locurile folosite de mulți' },
    { cuvant: 'a igieniza', sens: 'a curăța un loc sau un obiect, ca să nu ne îmbolnăvească' },
    { cuvant: 'a dezinfecta', sens: 'a distruge microbii cu produse speciale (o fac adulții)' },
    { cuvant: 'a aerisi', sens: 'a lăsa aer proaspăt într-o încăpere' },
  ],
  intrebari: [
    { q: 'Dă un exemplu de regulă de igienă colectivă la ora de sport.', r: 'În sală intrăm doar cu pantofi de sală (sau: aruncăm gunoiul la coș, lăsăm vestiarul în ordine).' },
    { q: 'Numește două semne că igiena unei săli de sport nu e bună.', r: 'Aerul greu, cu miros de umezeală; praful pe saltele (sau gunoaie pe jos, toalete fără săpun).' },
    { q: 'Ce faci cu echipamentul de sport după oră?', r: 'Hainele ude în pungă, apoi la spălat; pantofii la aerisit, cu branțul scos; sticla spălată.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Igiena personală e grija pentru mine. Igiena colectivă e grija pentru locurile tuturor. Semnele de alarmă cer măsuri: spălare, aerisire, ordine și un adult anunțat.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Spălatul pe dinți și pe mâini ține de igiena...', null, 'personală', ['colectivă'], 'E grija pentru propriul corp: igiena personală.'),
    e('Aerisirea sălii ține de igiena...', null, 'colectivă', ['personală'], 'Sala e a tuturor: aerisirea ține de igiena colectivă.'),
    e('🩴 La dușul de la sală purtăm...', 'Ce purtăm la dușul de la sală?', 'papucii noștri', ['papucii colegului', 'nimic în picioare'], 'Papucii proprii ne feresc tălpile de microbi.'),
    e('Unde aruncăm batista de hârtie folosită?', null, 'la coș', ['în buzunar', 'pe jos'], 'Batista de hârtie se folosește o dată și se aruncă la coș.'),
    // mediu
    e('Care e un semn de alarmă pentru igiena personală?', null, 'unghii lungi și murdare', ['păr prins cu elastic', 'tricou curat'], 'Unghiile lungi și murdare adună microbi. Le tăiem scurt.'),
    e('Care e un semn de alarmă pentru igiena colectivă?', null, 'toaleta fără săpun', ['geamuri deschise în pauză', 'mingi strânse în coș'], 'Fără săpun nu ne putem spăla pe mâini. Anunțăm un adult.'),
    e('Cine dezinfectează saltelele și aparatele?', null, 'personalul școlii', ['elevii, singuri', 'nimeni'], 'Produsele de curățenie le folosesc doar adulții.'),
    e('Cât timp ne frecăm mâinile cu săpun?', null, 'cât numărăm încet până la douăzeci', ['o clipă', 'o oră'], 'Frecăm palmele, dosul palmelor, între degete, sub unghii și încheieturile.'),
    e('Ce faci seara dinaintea orei de sport?', null, 'verific și completez trusa', ['spăl saltelele', 'nimic'], 'Trusa se folosește constant: o verificăm și o completăm înainte de fiecare oră.'),
    // de gândire
    e('De ce nu e bine să venim la școală cu febră?', null, 'îi putem îmbolnăvi pe colegi', ['ne obosim mai repede', 'nu avem voie să alergăm'], 'Bolile care se iau trec ușor de la unul la altul. Ne vindecăm acasă.'),
    e('De ce parfumul nu înlocuiește dușul?', null, 'doar acoperă mirosul', ['e prea scump', 'miroase prea tare'], 'Transpirația și microbii rămân pe piele. Doar apa și săpunul îi îndepărtează.'),
    e('Te mănâncă de câteva zile pielea dintre degete. Ce faci?', null, 'le spun părinților, mergem la medic', ['împrumut papucii unui coleg', 'aștept să treacă'], 'O mâncărime care nu trece e un semn de alarmă. Medicul spune ce tratament trebuie.'),
    e('Un coleg miroase a transpirație. Ce e mai frumos?', null, 'îi spun blând, între noi', ['râd de el în clasă', 'îi pun o poreclă'], 'Îi spunem blând, între noi, sau îi spunem profesorului. Fără porecle.'),
  ];
}
