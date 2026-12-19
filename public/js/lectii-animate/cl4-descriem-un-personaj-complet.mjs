// Limba și literatura română, clasa a IV-a (varianta Completă): descriem oral un personaj, pe larg – termenii
// (descrierea, un tablou din cuvinte; reperele; trăsăturile fizice și morale; semnul distinctiv; lumea personajului);
// planul cu cinci repere; personajul din carte (titlul și autorul; nu inventăm ce nu scrie în carte, decât dacă spunem
// că așa ni-l închipuim); personajul din film (glasul, mersul, hainele, vorba lui preferată); personajul imaginar,
// care trebuie să fie credibil; fișa cu cuvinte-cheie; cuvintele de legătură; capcane: repovestirea, finalul
// dezvăluit, cuvintele prea generale (frumos, bun, drăguț), personajul care se contrazice; aplicăm: prezentarea în
// fața clasei, emoțiile, întrebările colegilor și părerea dată cu blândețe. Varianta De bază: cl4-descriem-un-personaj.
// Personaj din carte: Prâslea, din „Prâslea cel voinic și merele de aur”, basm cules de Petre Ispirescu (domeniul
// public); personaje imaginare originale: vrăjitoarea Ciufulina și bufnița Tictac, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-descriem-un-personaj-complet', baza: 'cl4-descriem-un-personaj', titlu: 'Descriem un personaj din carte, din film sau imaginar', icon: '🧙', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-descriem-un-personaj'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const TABLOU = [
  { k: 'tb', e: '🖼️', x: 312, y: 120, m: 110 },
  { k: 'tw', w: 'Descrierea: un tablou făcut din cuvinte', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 270 },
  { k: 'tl', w: 'arată cum este cineva, nu ce s-a întâmplat', box: true, bg: '#f8fafc', m: 18, x: 312, y: 335 },
];
const TERMENI = coloanaCuv([
  ['t1', 'trăsăturile fizice: cum arată personajul'],
  ['t2', 'trăsăturile morale: cum este, felul lui de a fi'],
  ['t3', 'semnul distinctiv: un detaliu doar al lui'],
  ['t4', 'lumea personajului: unde și când trăiește'],
], 80, { m: 20, bg: '#e0f2fe' }, 76);
const PLAN = [
  { k: 'pt', w: 'Planul cu cinci repere', x: 312, y: 34, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r1', '1. Cine este? nume · de unde vine · lumea lui'],
    ['r2', '2. Cum arată? întregul · amănuntele · semnul distinctiv'],
    ['r3', '3. Cum este? trăsături morale + fapte ca dovadă'],
    ['r4', '4. Ce îl face deosebit? o putere, un obicei, o dorință'],
    ['r5', '5. Ce cred eu? părerea + motivul'],
  ], 95, { m: 18, bg: '#e0f2fe' }, 66),
];
const PRASLEA = [
  { k: 'pe', e: '🍎', x: 70, y: 200, m: 80 },
  ...coloanaCuv([
    ['p1', 'Prâslea cel voinic și merele de aur'],
    ['p2', 'basm cules de Petre Ispirescu'],
    ['p3', 'mezinul celor trei fii ai unui împărat'],
    ['p4', 'lumea basmului: zmei, mere de aur'],
    ['p5', 'tânăr; cum arată? basmul spune puțin'],
    ['p6', 'răbdător și hotărât: veghează toată noaptea'],
  ], 50, { m: 18, bg: '#f8fafc' }, 60, 360),
];
const prasl = (pana, chei = []) => lumina(PRASLEA.filter((o) => o.k === 'pe' || Number(o.k.slice(1)) <= pana), chei);
const FILM = [
  { k: 'fe', e: '🎬', x: 312, y: 90, m: 90 },
  { k: 'f1', e: '🗣️', l: 'glasul', x: 110, y: 240, m: 60 },
  { k: 'f2', e: '🚶', l: 'mersul', x: 250, y: 240, m: 60 },
  { k: 'f3', e: '👗', l: 'hainele', x: 390, y: 240, m: 60 },
  { k: 'f4', e: '💬', l: 'vorba lui preferată', x: 530, y: 240, m: 60 },
  { k: 'fw', w: 'Spunem și titlul filmului.', box: true, bg: '#fef3c7', m: 18, x: 312, y: 345 },
];
const CIUF = [
  { k: 'ce', e: '🧙‍♀️', x: 70, y: 200, m: 80 },
  ...coloanaCuv([
    ['c1', 'Ciufulina, o vrăjitoare mică'],
    ['c2', 'locuiește într-un ceainic, la marginea pădurii'],
    ['c3', 'cât un ghiocel; părul ciufulit ca un cuib'],
    ['c4', 'semnul distinctiv: pălăria cu clopoțel'],
    ['c5', 'nu știe să zboare, dar încearcă zilnic'],
    ['c6', 'vrăji mici și bune: umbrelă pentru o furnică'],
  ], 50, { m: 18, bg: '#f8fafc' }, 60, 360),
];
const FISA = [
  { k: 'ft', w: '📝 Fișa mea: Tictac', box: true, bg: '#fde68a', m: 22, x: 312, y: 40 },
  ...coloanaCuv([
    ['k1', 'bufniță · ceasornicar · turnul orașului'],
    ['k2', 'pene cenușii · ochelari rotunzi'],
    ['k3', 'harnică · urcă noaptea în turn'],
    ['k4', 'aude orice ceas care rămâne în urmă'],
    ['k5', 'de încredere · tot orașul se bazează pe ea'],
  ], 105, { m: 19, bg: '#f8fafc' }, 62),
];
const LEGATURA = [
  { k: 'lt', w: 'Cuvinte de legătură', x: 312, y: 40, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['l1', 'În primul rând, ...'],
    ['l2', 'Pe lângă asta, ...'],
    ['l3', 'De exemplu, ...'],
    ['l4', 'În încheiere, ...'],
  ], 110, { m: 22, bg: '#e0f2fe' }, 66),
];
const capcana = (e, gresit, bine) => [
  { k: 'cpe', e, x: 312, y: 80, m: 80 },
  { k: 'cpr', w: gresit, box: true, bg: '#fecaca', m: 19, x: 312, y: 210, tai: true },
  { k: 'cpb', w: bine, box: true, bg: '#bbf7d0', m: 19, x: 312, y: 310 },
];
const EMOTII = [
  { k: 'em1', e: '🌬️', l: 'respir adânc', x: 110, y: 130, m: 70 },
  { k: 'em2', e: '📝', l: 'privesc fișa', x: 312, y: 130, m: 70 },
  { k: 'em3', e: '⏸️', l: 'pauză scurtă, apoi continui', x: 514, y: 130, m: 70 },
  { k: 'emw', w: 'Emoțiile sunt normale.', box: true, bg: '#fef3c7', m: 22, x: 312, y: 300 },
];
const PARERE = [
  { k: 'pa1', w: 'Mi-a plăcut semnul distinctiv: ochelarii!', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 110 },
  { k: 'pa2', w: 'Aș adăuga o faptă care arată că e curajoasă.', box: true, bg: '#bfdbfe', m: 20, x: 312, y: 200 },
  { k: 'pa3', w: 'A fost plictisitor.', box: true, bg: '#fecaca', m: 20, x: 312, y: 300, tai: true },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să descriem oral un personaj, pentru colegi care poate nu l-au întâlnit niciodată. Poate fi dintr-o carte, dintr-un film sau inventat chiar de noi.' },
  { c: 'C', poza: 'gandeste', t: 'Și cum fac să-l vadă și ei, dacă nu le arăt nicio poză?' },
  { c: 'B', poza: 'arata', t: 'Cu vorbe bine alese. Descrierea este ca un tablou făcut din cuvinte: arată cum este cineva, nu ce s-a întâmplat. Ca să nu uităm nimic, ne sprijinim pe repere, adică pe întrebările unui plan.', s: { obiecte: TABLOU } },
  { c: 'B', poza: 'arata', t: 'Iată termenii lecției. Trăsăturile fizice arată cum arată personajul. Trăsăturile morale arată cum este, felul lui de a fi. Semnul distinctiv este un detaliu doar al lui. Iar lumea personajului înseamnă locul și vremea în care trăiește.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Care este o trăsătură morală?', rostit: null, var: ['răbdător', 'înalt', 'cu ochii verzi'], corect: 'răbdător', bine: 'Corect! Răbdarea nu se vede cu ochii: ține de felul de a fi al personajului.', rau: 'Înalt și ochii verzi se văd: sunt trăsături fizice. Răbdător arată felul de a fi, deci e o trăsătură morală.' }, s: { obiecte: lumina(TERMENI, 't2') } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Planul are cinci repere. Cine este personajul. Cum arată, de la întreg la amănunte. Cum este, cu fapte ca dovadă. Ce îl face deosebit. Și, la final, ce cred eu despre el.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Încercăm planul pe un personaj din basmele noastre: Prâslea, din basmul Prâslea cel voinic și merele de aur, cules de Petre Ispirescu. Pentru un personaj din carte, spunem întotdeauna titlul și autorul.', s: { obiecte: prasl(2, ['p1', 'p2']) } },
  { c: 'B', poza: 'arata', t: 'Cine este? Prâslea este mezinul, adică cel mai mic dintre cei trei fii ai unui împărat. Lumea lui este lumea basmului, cu zmei și cu un măr care face mere de aur.', s: { obiecte: prasl(4, ['p3', 'p4']) } },
  { c: 'B', poza: 'arata', t: 'Cum arată? Aici, basmul ne spune puțin: știm doar că e tânăr. Nu inventăm detalii ca și cum ar fi scrise în carte. Dacă adăugăm ceva, spunem cinstit: așa mi-l închipui eu.', s: { obiecte: prasl(5, 'p5') } },
  { c: 'B', poza: 'arata', t: 'Cum este? Frații lui mai mari adorm când păzesc mărul. Prâslea, cel mai mic, rămâne treaz toată noaptea și îl pândește pe hoț. Din această faptă aflăm că e răbdător și hotărât.', s: { obiecte: prasl(6, 'p6') } },
  { c: 'B', q: { text: 'Ce dovadă arată că Prâslea este răbdător?', rostit: null, var: ['veghează toată noaptea', 'e cel mai mic frate', 'trăiește într-un basm'], corect: 'veghează toată noaptea', bine: 'Bravo! Să stai treaz o noapte întreagă, așteptând, cere multă răbdare. Fapta dovedește trăsătura.', rau: 'Că e mezinul și că trăiește într-un basm spun cine este. Răbdarea se vede din faptă: veghează toată noaptea.' } },
  { c: 'B', poza: 'arata', t: 'Personajele din film le vedem și le auzim. De aceea, la ele putem descrie și glasul, mersul, hainele sau o vorbă pe care o spun des. Spunem și titlul filmului, ca și colegii să-l poată găsi.', s: { obiecte: FILM } },
  { c: 'B', q: { text: 'Ce putem descrie în plus la un personaj din film?', rostit: null, var: ['glasul și mersul lui', 'numărul de pagini', 'coperta cărții'], corect: 'glasul și mersul lui', bine: 'Corect! În film personajul se mișcă și vorbește, așa că putem descrie ce vedem și ce auzim.', rau: 'Paginile și coperta țin de carte. La un film descriem și ce auzim și vedem în mișcare: glasul și mersul.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'La un personaj imaginar, toate răspunsurile vin din mintea noastră. Ascultă-l pe al meu. Ea este Ciufulina, o vrăjitoare mică ce locuiește într-un ceainic, la marginea pădurii.', s: { obiecte: lumina(CIUF.filter((o) => ['ce', 'c1', 'c2'].includes(o.k)), ['c1', 'c2']) } },
  { c: 'B', poza: 'arata', t: 'Ciufulina e cât un ghiocel, are părul ciufulit ca un cuib de vrăbii și o pălărie cu un clopoțel, care sună de fiecare dată când îi vine o idee. Acesta e semnul ei distinctiv.', s: { obiecte: lumina(CIUF.filter((o) => ['ce', 'c1', 'c2', 'c3', 'c4'].includes(o.k)), ['c3', 'c4']) } },
  { c: 'B', poza: 'arata', t: 'Ciufulina nu știe să zboare pe mătură, dar nu se lasă: încearcă din nou în fiecare zi. Vrăjile ei nu fac minuni mari, ci lucruri mici și bune, ca o umbrelă pentru o furnică. Mie îmi place, pentru că nu renunță.', s: { obiecte: lumina(CIUF, ['c5', 'c6']) } },
  { c: 'B', q: { text: 'Ciufulina încearcă să zboare în fiecare zi. Ce trăsătură arată asta?', rostit: null, var: ['perseverentă', 'leneșă', 'grăbită'], corect: 'perseverentă', bine: 'Bravo! Perseverent înseamnă că nu renunți când nu-ți iese din prima. Fapta ei o dovedește.', rau: 'Cine încearcă din nou în fiecare zi nu e leneș. Este perseverent, adică nu renunță ușor.' }, s: { obiecte: lumina(CIUF, 'c5') } },
  { c: 'B', poza: 'arata', t: 'Acum e rândul tău. Pentru prezentare nu scrii un text întreg, ci o fișă cu cuvinte-cheie, câte un rând pentru fiecare reper. Te uiți pe ea doar ca să-ți amintești, apoi privești colegii.', s: { obiecte: cu(FISA, ['k1', 'k2', 'k3', 'k4', 'k5'], { w: '...' }) } },
  { c: 'C', poza: 'gandeste', t: 'Personajul meu este Tictac, o bufniță ceasornicar care repară ceasurile din turnul orașului. Are pene cenușii și niște ochelari rotunzi, mereu alunecați pe cioc.', s: { obiecte: lumina(cu(FISA, ['k3', 'k4', 'k5'], { w: '...' }), ['k1', 'k2']) } },
  { c: 'B', poza: 'bucuros', t: 'Ai început bine, cu cine este și cum arată. Ochelarii alunecați pot fi chiar semnul ei distinctiv. Acum, cum este Tictac? Nu spune doar un cuvânt: arată-ne o faptă.' },
  { c: 'C', poza: 'gandeste', t: 'E harnică: urcă în fiecare noapte în turn și ascultă fiecare ceas, iar dacă unul rămâne în urmă, îl aude imediat. Cred că e un personaj de încredere, pentru că tot orașul se bazează pe ea.', s: { obiecte: lumina(FISA, ['k3', 'k4', 'k5']) } },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai dovedit trăsătura cu o faptă și ți-ai spus părerea cu un motiv. Ca să treci lin de la un reper la altul, folosește cuvinte de legătură: în primul rând, pe lângă asta, de exemplu, în încheiere.', s: { obiecte: LEGATURA } },
  { c: 'B', q: { text: 'Cu ce cuvinte începi părerea ta, la finalul prezentării?', rostit: null, var: ['În încheiere', 'În primul rând', 'De exemplu'], corect: 'În încheiere', bine: 'Corect! În încheiere le arată colegilor că ajungi la final și îți spui părerea.', rau: 'În primul rând deschide prezentarea, iar De exemplu aduce o dovadă. La final spunem: În încheiere.' }, s: { obiecte: lumina(LEGATURA, 'l4') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: repovestim toată acțiunea. Dacă spunem tot ce face personajul de la început până la sfârșit, facem o povestire, nu o descriere. Alegem doar una sau două fapte, care arată cum este.', s: { obiecte: capcana('📜', 'Mai întâi..., apoi..., apoi..., apoi...', 'O faptă care arată cum este personajul') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: dezvăluim finalul. Poate colegii vor să citească și ei cartea sau să vadă filmul. Descriem personajul fără să le stricăm surpriza de la sfârșit.', s: { obiecte: capcana('🤫', 'La final, el câștigă cursa și primește cupa.', 'El aleargă cel mai repede din pădure.') } },
  { c: 'B', q: { text: 'Care propoziție strică surpriza celor care n-au citit cartea?', rostit: null, var: ['La final, el câștigă cursa.', 'El aleargă repede.', 'Are o bicicletă roșie.'], corect: 'La final, el câștigă cursa.', bine: 'Bravo! Cine n-a citit cartea află deja sfârșitul. Celelalte două doar descriu personajul.', rau: 'Viteza și bicicleta descriu personajul. Propoziția care dezvăluie sfârșitul este: La final, el câștigă cursa.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: cuvintele prea generale. Frumos, bun sau drăguț nu ne ajută să vedem personajul. Căutăm cuvinte precise și, dacă se potrivește, o comparație: ochii verzi și strălucitori ca două frunze ude.', s: { obiecte: capcana('🔍', 'Are ochi frumoși.', 'Are ochii verzi, strălucitori ca două frunze ude.') } },
  { c: 'B', q: { text: 'Care descriere te ajută să vezi personajul?', rostit: null, var: ['o mantie lungă, albastră ca noaptea', 'e foarte frumos', 'arată bine'], corect: 'o mantie lungă, albastră ca noaptea', bine: 'Corect! Cuvintele precise și comparația îți pun imaginea în minte.', rau: 'Frumos și bine nu spun nimic precis. Mantia lungă, albastră ca noaptea se vede imediat cu ochii minții.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: personajul imaginar care se contrazice. Dacă spunem că dragonul nostru e fricos, dar apoi zboară primul prin furtună, fără nicio teamă, colegii nu mai înțeleg cum este. Faptele trebuie să se potrivească cu trăsăturile.', s: { obiecte: capcana('🐉', 'Dragonul e fricos. Zboară primul prin furtună.', 'Dragonul e fricos. Se ascunde când tună.') } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplici tot. La ziua personajelor, fiecare elev își prezintă personajul preferat în fața clasei. Tu îl prezinți pe Tictac.', s: { obiecte: FISA } },
  { c: 'C', poza: 'gandeste', t: 'Mi-am scris fișa, dar mi-e teamă că o să mă încurc în fața tuturor.' },
  { c: 'B', poza: 'arata', t: 'E normal să ai emoții, le au și cei mari. Respiră adânc înainte să începi și uită-te la primul rând din fișă. Dacă te încurci, faci o pauză scurtă și continui de unde ai rămas.', s: { obiecte: EMOTII } },
  { c: 'B', poza: 'arata', t: 'După prezentare, colegii pot pune întrebări. Le răspundem politicos și în acord cu ce am spus deja. Iar când un coleg își prezintă personajul, îi spunem întâi ce ne-a plăcut, apoi ce ar putea adăuga.', s: { obiecte: PARERE } },
  { c: 'B', q: { text: 'Cum îi spui unui coleg ce ar putea face mai bine?', rostit: null, var: ['Mi-a plăcut; aș adăuga o faptă.', 'A fost plictisitor.', 'Nu știi să descrii.'], corect: 'Mi-a plăcut; aș adăuga o faptă.', bine: 'Bravo! Începi cu ce a fost bun și dai o idee pe care colegul o poate folosi data viitoare.', rau: 'Vorbele care jignesc nu ajută pe nimeni. Spunem întâi ce ne-a plăcut, apoi ce s-ar putea adăuga.' }, s: { obiecte: PARERE } },
  { c: 'C', poza: 'bucuros', t: 'Cine este, cum arată, cum este, ce îl face deosebit și ce cred eu. Cu fișa în mână, pot prezenta orice personaj!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum descriem un personaj.', s: { obiecte: [], card: { titlu: '⭐ Descriem un personaj', randuri: ['Cine este: numele, cartea sau filmul, autorul, lumea lui.', 'Cum arată: de la întreg la semnul distinctiv.', 'Cum este: trăsături morale, dovedite cu fapte.', 'Ce îl face deosebit și ce cred eu, cu un motiv.', 'Fără repovestire, fără final dezvăluit, cu cuvinte precise.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Descrierea arată cum este personajul, după cele cinci repere.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce arată descrierea unui personaj?', null, 'cum este personajul', ['cum se termină cartea', 'câte pagini are cartea']),
    b('Care este o trăsătură fizică?', null, 'are părul ciufulit', ['e răbdător', 'e cinstit'], 'Trăsăturile fizice se văd cu ochii.'),
    b('Ce spunem la primul reper, pentru un personaj din carte?', null, 'numele, cartea și autorul', ['finalul cărții', 'prețul cărții']),
    // mediu
    e('Ce este semnul distinctiv?', null, 'un detaliu doar al lui', ['numele autorului', 'o trăsătură a tuturor'], 'Semnul distinctiv ne ajută să recunoaștem imediat personajul.'),
    e('Ce scriem pe fișa pentru prezentare?', null, 'cuvinte-cheie', ['tot textul', 'nimic'], 'Fișa ne amintește reperele; restul spunem cu vorbele noastre.'),
    e('Care este cea mai precisă descriere?', null, 'o coadă stufoasă, roșcată', ['o coadă frumoasă', 'o coadă drăguță'], 'Cuvintele precise ne ajută să vedem personajul.'),
    // de gândire
    e('Un personaj imaginar este zgârcit. Ce faptă se potrivește cu el?', null, 'nu împarte nimic cu nimeni', ['dăruiește tot ce are', 'ajută pe toată lumea'], 'Faptele trebuie să se potrivească cu trăsăturile.'),
    e('Ce nu spunem când descriem un personaj dintr-un film?', null, 'cum se termină filmul', ['cum arată', 'cum vorbește'], 'Păstrăm finalul surpriză pentru cei care nu au văzut filmul.'),
  ];
}
