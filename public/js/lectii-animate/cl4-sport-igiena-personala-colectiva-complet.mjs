// Educație fizică, clasa a IV-a (varianta Aprofundată): igiena personală și igiena colectivă; cum circulă microbii
// (mâini, obiecte comune, picături); spălarea corectă a mâinilor; regulile igienei colective în sală, vestiar, la
// dușuri și toalete; cine igienizează spațiile și aparatele (adulții) și cum ajutăm noi; semnele de alarmă personale
// și colective și măsurile; exersăm: personal sau colectiv, trusa folosită constant, igienizarea echipamentului după
// fiecare activitate; capcane (parfumul în loc de spălare, „nu se vede”, prosopul comun, venim bolnavi, mâncarea în
// vestiar); aplicăm: echipa de ordine și lista de verificare a sălii. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-igiena-personala-colectiva-complet', baza: 'cl4-sport-igiena-personala-colectiva', titlu: 'Igiena personală și colectivă: semne de alarmă și măsuri', icon: '🧼', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-educatie-fizica-igiena-personala-colectiva'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 130, m = 70) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const rnd = (items, y = 130, m = 70) => items.map(([k, e, l], i) => ob(k, e, l, Math.round((624 * (i + 1)) / (items.length + 1)), y, m));

const START = [ob('s1', '🧼', null, 220, 130, 100), ob('s2', '🏫', null, 404, 130, 100), et('s3', 'Igiena mea și igiena tuturor', 312, 280, '#fde68a', 26)];
const DOUA = [
  ob('d1', '🙋', null, 160, 100, 80), ob('d2', '👥', null, 464, 100, 80),
  et('d3', 'PERSONALĂ', 160, 200, '#bbf7d0', 24), et('d4', 'COLECTIVĂ', 464, 200, '#bfdbfe', 24),
  et('d5', 'corpul, hainele, obiectele mele', 160, 270, '#ffffff', 17), et('d6', 'locurile folosite de toți', 464, 270, '#ffffff', 17),
];
const DRUM = [
  ...rnd([['u1', '✋', 'mâinile'], ['u2', '🏐', 'obiectele comune'], ['u3', '🤧', 'picăturile din strănut']], 120),
  et('u4', 'pe aici trec microbii de la unul la altul', 312, 290, '#fecaca', 20),
];
const MAINI = coloanaCuv([['h1', '1. udăm mâinile, punem săpun'], ['h2', '2. frecăm palmele și dosul palmelor'], ['h3', '3. între degete și sub unghii'], ['h4', '4. încheieturile; clătim bine'], ['h5', '5. ne ștergem cu prosopul nostru']], 55, { m: 20, bg: '#bbf7d0' }, 62);
const REGULI = coloanaCuv([['r1', '👟 în sală, doar cu pantofi de sală'], ['r2', '🗑️ gunoiul și sticlele goale, la coș'], ['r3', '🧥 vestiarul lăsat în ordine'], ['r4', '🩴 la duș, cu papucii mei'], ['r5', '🚽 toaleta lăsată curată, mâinile spălate']], 60, { m: 20, bg: '#bfdbfe' }, 62);
const SALA = [
  ...rnd([['a1', '🪟', 'aerisim sala'], ['a2', '🧽', 'curățenie umedă'], ['a3', '🧴', 'saltele dezinfectate'], ['a4', '🏀', 'mingi șterse']], 120),
  et('a5', 'produsele de curățenie: doar adulții', 312, 260, '#fecaca', 20),
  et('a6', 'noi: strângem materialele, anunțăm', 312, 320, '#bbf7d0', 20),
];
const SEMNE_P = coloanaCuv([['p1', 'miros neplăcut de transpirație'], ['p2', 'păr nespălat, unghii lungi și murdare'], ['p3', 'echipament pătat sau transpirat'], ['p4', 'mâncărimi ale pielii, între degete']], 70, { m: 20, bg: '#fecdd3' }, 70);
const SEMNE_C = coloanaCuv([['c1', 'aer greu, miros de umezeală'], ['c2', 'praf pe saltele, gunoaie pe jos'], ['c3', 'toalete fără săpun sau hârtie'], ['c4', 'mulți colegi bolnavi deodată']], 70, { m: 20, bg: '#fecdd3' }, 70);
const MASURI = [
  et('n0', 'SEMN DE ALARMĂ → MĂSURĂ', 312, 50, '#fde68a', 22),
  et('n1', 'la mine: mă spăl, haine curate, unghii tăiate', 312, 120, '#bbf7d0', 19),
  et('n2', 'mâncărimea nu trece: la medic, cu părinții', 312, 185, '#bbf7d0', 19),
  et('n3', 'în sală: aerisim, facem ordine', 312, 250, '#bfdbfe', 19),
  et('n4', 'ceva murdar sau stricat: anunțăm un adult', 312, 315, '#bfdbfe', 19),
];
const SORT = [et('o1', 'PERSONALĂ', 160, 50, '#bbf7d0', 24), et('o2', 'COLECTIVĂ', 464, 50, '#bfdbfe', 24)];
const SORT2 = [...SORT, et('o3', 'îmi tai unghiile', 160, 130, '#ffffff', 20), et('o4', 'aerisim sala', 464, 130, '#ffffff', 20), et('o5', 'îmi spăl tricoul', 160, 200, '#ffffff', 20), et('o6', 'gunoiul, la coș', 464, 200, '#ffffff', 20)];
const ECHIP = coloanaCuv([['e1', 'la școală: hainele ude, în pungă'], ['e2', 'acasă: hainele, la spălat'], ['e3', 'pantofii, la aerisit, cu branțul scos'], ['e4', 'sticla, spălată; prosopul, la spălat'], ['e5', 'trusa, completată pentru ora următoare']], 55, { m: 20, bg: '#fef9c3' }, 64);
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut ți-ai făcut trusa de igienă și ai învățat ce facem înainte și după ora de sport. Azi mergem mai departe: igiena personală și igiena colectivă, semnele de alarmă și măsurile pe care le luăm.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Igiena înseamnă tot ce facem ca să ne păstrăm sănătoși prin curățenie. Mai ales la sport, unde transpirăm și folosim aceleași mingi, saltele și vestiare.' },
  { c: 'C', poza: 'gandeste', t: 'Dar microbii nu se văd. De unde știu că sunt acolo?' },
  { c: 'B', poza: 'arata', t: 'Nu se văd, dar trec de la unul la altul pe trei drumuri: prin mâini, prin obiectele folosite de mulți și prin picăturile din tuse și strănut.', s: { obiecte: DRUM } },
  { c: 'B', q: { text: 'Pe ce drum NU trec microbii de la un coleg la altul?', var: ['prin geamul deschis, la aerisire', 'prin mâini', 'prin strănut'], corect: 'prin geamul deschis, la aerisire', bine: 'Corect! Aerisirea chiar ne ajută: aerul proaspăt alungă aerul greu din sală.', rau: 'Mâinile și strănutul duc microbii mai departe. Aerisirea, din contră, ne ajută.' }, s: { obiecte: DRUM } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Igiena personală este grija pentru corpul tău, pentru hainele și pentru obiectele tale. Igiena colectivă cuprinde regulile pe care le respectăm toți, ca locurile folosite de mulți să rămână curate și sănătoase.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Prima măsură de igienă personală este spălarea corectă a mâinilor. Săpun, apoi frecăm palmele, dosul palmelor, între degete, sub unghii și încheieturile, cât timp numărăm încet până la douăzeci. Clătim și ne ștergem cu prosopul nostru.', s: { obiecte: MAINI } },
  { c: 'B', q: { text: 'Ce parte a mâinii uităm des la spălat?', var: ['locul dintre degete', 'palma', 'nicio parte'], corect: 'locul dintre degete', bine: 'Bravo! Între degete și sub unghii se ascund mulți microbi.', rau: 'Palma o spălăm mereu. Uităm des locul dintre degete și de sub unghii.' }, s: { obiecte: MAINI } },
  { c: 'B', poza: 'arata', t: 'Igiena colectivă are regulile ei. În sală intrăm doar cu pantofi de sală. Gunoiul și sticlele goale merg la coș. Vestiarul îl lăsăm în ordine. La duș purtăm papucii noștri, iar toaleta o lăsăm curată.', s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'Spațiile și aparatele se igienizează. Sala se aerisește înainte și după oră. Personalul școlii face curățenie umedă și dezinfectează saltelele, aparatele, mingile și mânerele. Produsele de curățenie le folosesc doar adulții. Noi strângem materialele și anunțăm ce e murdar.', s: { obiecte: SALA } },
  { c: 'B', q: { text: 'Cu ce încălțăminte intrăm în sala de sport?', var: ['cu pantofi doar de sală', 'cu pantofii de stradă', 'cu cizmele de ploaie'], corect: 'cu pantofi doar de sală', bine: 'Corect! Pantofii de stradă aduc noroi și praf pe saltele.', rau: 'Pantofii de afară aduc noroi și praf, iar pe saltele stăm cu fața și cu mâinile. În sală, doar pantofi de sală.' }, s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'Semnele de alarmă pentru igiena personală: miros neplăcut de transpirație, păr nespălat, unghii lungi și murdare, echipament pătat sau mâncărimi ale pielii, mai ales între degetele de la picioare.', s: { obiecte: SEMNE_P } },
  { c: 'B', poza: 'arata', t: 'Semnele de alarmă pentru igiena colectivă: aer greu și miros de umezeală, praf pe saltele, gunoaie pe jos, toalete fără săpun sau hârtie, mulți colegi bolnavi deodată.', s: { obiecte: SEMNE_C } },
  { c: 'B', q: { text: 'Care este un semn de alarmă pentru igiena colectivă?', var: ['toaleta fără săpun', 'un coleg cu tricou curat', 'geamurile deschise în pauză'], corect: 'toaleta fără săpun', bine: 'Bravo! Fără săpun nu ne putem spăla pe mâini. Anunțăm un adult.', rau: 'Tricoul curat și geamurile deschise sunt semne bune. Toaleta fără săpun e un semn de alarmă.' }, s: { obiecte: SEMNE_C } },
  { c: 'B', poza: 'arata', t: 'Fiecare semn de alarmă cere o măsură. La noi: ne spălăm, ne schimbăm în haine curate, ne tăiem unghiile. O mâncărime care nu trece o vede medicul, cu părinții. În sală: aerisim, facem ordine și anunțăm un adult.', s: { obiecte: MASURI } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă văd că un coleg miroase urât? Îi spun în fața tuturor?' },
  { c: 'B', poza: 'arata', t: 'Nu în fața clasei, ca să nu-l faci de rușine. Poate a uitat schimburile. Îi poți spune blând, între voi doi, sau îi spui profesorului. Fără porecle și fără râsete.' },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să sortăm. Este o măsură de igienă personală sau colectivă? Îmi tai unghiile: personală. Aerisim sala: colectivă.', s: { obiecte: SORT2.slice(0, 4) } },
  { c: 'B', q: { text: 'Arunci sticla goală la coș, nu o lași pe bancă. Ce fel de igienă este?', var: ['colectivă', 'personală'], corect: 'colectivă', bine: 'Corect! Sala e a tuturor, iar coșul o păstrează curată.', rau: 'Sticla lăsată în sală îi încurcă pe toți. Când o arunci la coș, ai grijă de igiena colectivă.' }, s: { obiecte: SORT2 } },
  { c: 'B', q: { text: 'Îți speli tricoul de sport după oră. Ce fel de igienă este?', var: ['personală', 'colectivă'], corect: 'personală', bine: 'Bravo! Tricoul e al tău: e igiena ta personală.', rau: 'Tricoul e obiectul tău. Spălarea lui ține de igiena personală.' }, s: { obiecte: SORT2 } },
  { c: 'B', poza: 'arata', t: 'Acum igienizarea echipamentului după fiecare activitate. La școală, hainele ude intră în pungă. Acasă, merg la spălat. Pantofii stau la aerisit, cu branțul scos. Sticla se spală, prosopul merge la spălat, iar trusa se completează.', s: { obiecte: ECHIP } },
  { c: 'C', poza: 'bucuros', t: 'Eu am lipit în sac o listă cu ce trebuie să am în trusă. Bifez în fiecare seară dinaintea orei de sport.' },
  { c: 'B', q: { text: 'De ce scoatem branțul din pantofii de sport acasă?', var: ['ca pantoful să se usuce bine', 'ca să-l aruncăm', 'ca pantoful să fie mai ușor'], corect: 'ca pantoful să se usuce bine', bine: 'Corect! Pantoful uscat nu miroase și nu adună microbi.', rau: 'Branțul ud ține umezeala în pantof. Îl scoatem ca totul să se usuce bine.' }, s: { obiecte: ECHIP } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele. Prima: parfumul în loc de spălare. Parfumul doar acoperă mirosul, dar transpirația și microbii rămân. A doua: nu se vede, deci e curat. Transpirația și microbii nu se văd.', s: { obiecte: cu(CAPCANE, ['k1', 'k2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: prosopul, pieptenele sau sticla împrumutate. Sunt obiecte personale. A patra: venim la școală cu febră. Ne vindecăm acasă, ca să nu-i îmbolnăvim pe ceilalți.', s: { obiecte: cu(CAPCANE, ['k3', 'k4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A cincea: mâncarea și ambalajele lăsate în vestiar. Firimiturile și resturile atrag insecte și miros urât. Mâncăm în locul potrivit și aruncăm ambalajul la coș.', s: { obiecte: cu(CAPCANE, 'k5', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg spune: Nu mai fac duș, mă dau cu parfum. Ce îi răspunzi?', var: ['parfumul doar acoperă mirosul', 'are dreptate', 'parfumul omoară microbii'], corect: 'parfumul doar acoperă mirosul', bine: 'Bravo! Doar apa și săpunul îndepărtează transpirația.', rau: 'Parfumul nu curăță. Transpirația rămâne pe piele. Doar apa și săpunul o îndepărtează.' }, s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'Ți-ai uitat prosopul. Ce e mai bine?', var: ['folosesc șervețele de hârtie', 'iau prosopul colegului', 'mă șterg pe tricou'], corect: 'folosesc șervețele de hârtie', bine: 'Corect! Șervețelul de hârtie se folosește o dată și se aruncă.', rau: 'Prosopul altcuiva și tricoul transpirat duc microbii mai departe. Folosim un șervețel de hârtie.' }, s: { obiecte: CAPCANE } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm! Clasa ta face o echipă de ordine pentru sala de sport. La sfârșitul orei, echipa verifică o listă. Iată ce scrie pe ea.', s: { obiecte: LISTA } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă găsim săpunul terminat la toaletă? Îl cumpărăm noi?' },
  { c: 'B', poza: 'arata', t: 'Nu e nevoie. Echipa anunță profesorul, iar el anunță personalul școlii. Treaba voastră este să observați și să anunțați la timp.', s: { obiecte: cu(LISTA, 'l5', { lumina: true }) } },
  { c: 'B', q: { text: 'Echipa vede o saltea ruptă și murdară. Ce face?', var: ['anunță profesorul', 'o curăță cu dezinfectant', 'o ascunde în colț'], corect: 'anunță profesorul', bine: 'Bravo! Adulții o repară sau o schimbă. Copiii nu folosesc dezinfectanți.', rau: 'Dezinfectantul îl folosesc doar adulții, iar salteaua ascunsă rămâne murdară. Anunțăm profesorul.' }, s: { obiecte: LISTA } },
  { c: 'B', poza: 'arata', t: 'Acum la vestiar, după oră. Te speli pe mâini și pe față, te ștergi cu prosopul tău, te schimbi în haine uscate, pui hainele ude în pungă și verifici că nu ai lăsat nimic pe bancă sau pe jos.' },
  { c: 'B', q: { text: 'Ce faci ultimul lucru înainte să pleci din vestiar?', var: ['verific că n-am lăsat nimic', 'las tricoul ud pe bancă', 'arunc șosetele sub bancă'], corect: 'verific că n-am lăsat nimic', bine: 'Corect! Vestiarul rămâne curat pentru clasa următoare.', rau: 'Lucrurile uitate încurcă și miros urât. Verificăm că n-am lăsat nimic.' } },
  { c: 'C', poza: 'bucuros', t: 'Deci igiena e și grija pentru mine, și grija pentru colegii mei!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: am grijă de mine, am grijă de locurile tuturor, recunosc semnele de alarmă și iau măsuri la timp.', s: { obiecte: [], card: { titlu: '⭐ Igiena personală și colectivă', randuri: ['Personală: corpul, hainele și obiectele mele, curate.', 'Colectivă: pantofi de sală, gunoiul la coș, vestiarul în ordine.', 'Microbii trec prin mâini, obiecte comune și strănut.', 'Semne de alarmă: miros, murdărie, mâncărimi, aer greu, praf.', 'Măsuri: spălare, aerisire, ordine; anunțăm un adult.', 'Echipamentul, igienizat după fiecare activitate.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Igiena personală e grija pentru corpul și lucrurile mele. Igiena colectivă e grija pentru locurile folosite de toți. Semnele de alarmă cer măsuri: spălare, aerisire, ordine și un adult anunțat.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Aerisirea sălii ține de igiena...', null, 'colectivă', ['personală'], 'Sala e a tuturor: aerisirea ține de igiena colectivă.'),
    b('Cu ce ne ștergem după spălare?', null, 'cu prosopul nostru', ['cu prosopul colegului', 'cu tricoul transpirat'], 'Prosopul e un obiect personal.'),
    b('🩴 La dușul de la sală purtăm...', 'Ce purtăm la dușul de la sală?', 'papucii noștri', ['papucii colegului', 'nimic în picioare'], 'Papucii proprii ne feresc tălpile de microbi.'),
    // mediu
    e('Care este un semn de alarmă pentru igiena personală?', null, 'unghii lungi și murdare', ['păr prins cu elastic', 'tricou curat'], 'Unghiile lungi și murdare adună microbi. Le tăiem scurt.'),
    e('Cine folosește produsele de curățenie din sală?', null, 'doar adulții', ['elevii mai mari', 'oricine'], 'Produsele de curățenie pot fi periculoase. Le folosesc adulții.'),
    e('Cât timp ne frecăm mâinile cu săpun?', null, 'cât numărăm încet până la douăzeci', ['o clipă', 'o oră'], 'Frecăm palmele, dosul palmelor, între degete, sub unghii și încheieturile.'),
    // de gândire
    e('De ce nu e bine să venim la școală cu febră?', null, 'îi putem îmbolnăvi pe colegi', ['ne obosim mai repede', 'nu avem voie să alergăm'], 'Bolile care se iau trec ușor de la unul la altul. Ne vindecăm acasă.'),
    e('Un coleg miroase a transpirație. Ce e mai frumos?', null, 'îi spun blând, între noi', ['râd de el în clasă', 'îi pun o poreclă'], 'Îi spunem blând, între noi, sau îi spunem profesorului. Fără porecle.'),
  ];
}
