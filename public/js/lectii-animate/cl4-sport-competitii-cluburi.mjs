// Educație fizică, clasa a IV-a: Competițiile sportive școlare și cluburile din apropiere. Ce este o competiție;
// competițiile școlii și etapele lor (școală, localitate, județ, uneori etapa națională); calendarul competițiilor și
// al serbărilor; marile competiții (campionate, Jocurile Olimpice și Paralimpice); de unde aflăm informațiile sportive
// și cum comentăm un eveniment (fapte și păreri); cluburile și sălile din apropiere: cum afli, cu părinții, ce oferă și
// ce trebuie pentru înscriere. Programa: 4-educatie-fizica-competitii-cluburi. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-competitii-cluburi', titlu: 'Competiții sportive școlare și cluburile din apropiere', icon: '🏆', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-competitii-cluburi'] };
export const CAPITOLE = ['Pornim', 'Competițiile școlare', 'Marile competiții', 'Cluburile din apropiere', 'Regula'];

const ob = (k, e, l, x, y, m = 80) => ({ k, e, l, x, y, m, cls: 'ingust' });
const ETAPE = coloanaCuv([['e1', '🏫 etapa pe școală'], ['e2', '🏘️ etapa locală'], ['e3', '🗺️ etapa județeană'], ['e4', '🏅 etapa națională']], 70, { m: 22, bg: '#e0f2fe' }, 70);
const SURSE = [ob('tv', '📺', 'emisiuni sportive', 104, 120), ob('ra', '📻', 'radio', 208, 240), ob('zi', '📰', 'ziare', 312, 120), ob('av', '📌', 'avizierul școlii', 416, 240), ob('in', '💻', 'internet, cu părinții', 520, 120)];
const LOCURI = [ob('cl', '🏅', 'clubul sportiv școlar', 130, 110), ob('pa', '🎨', 'palatul copiilor', 312, 110), ob('ba', '🏊', 'bazinul', 494, 110), ob('pt', '⛸️', 'patinoarul', 208, 250), ob('sa', '🏀', 'sala de sport', 416, 250)];
const INTREB = coloanaCuv([['i1', 'Ce sporturi au?'], ['i2', 'De la ce vârstă primesc copii?'], ['i3', 'În ce zile și la ce oră?'], ['i4', 'Ce acte și ce echipament trebuie?']], 80, { m: 22, bg: '#fef9c3' }, 66);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja multe sporturi și te-ai întrecut cu colegii la ora de sport. Azi aflăm ce competiții sportive au școlile, cum urmărim marile competiții și cum găsești un club unde să faci sportul tău preferat.', s: { obiecte: [ob('cupa', '🏆', '', 312, 160, 120)] } },

  // Competițiile școlare
  { cap: 1, c: 'B', poza: 'arata', t: 'O competiție este o întrecere organizată. Are reguli scrise, numite regulament, are arbitri, un clasament și, la final, premii.' },
  { c: 'B', poza: 'arata', t: 'Competițiile școlare încep în școala ta, de exemplu cu o cupă a școlii la minifotbal sau cu un cros. Cei mai buni merg mai departe, la etapa locală, apoi la cea județeană și, uneori, la etapa națională.', s: { obiecte: ETAPE } },
  { c: 'B', q: { text: 'După etapa pe școală, care este etapa următoare?', var: ['etapa locală', 'etapa națională', 'etapa județeană'], corect: 'etapa locală', bine: 'Corect! Întâi școala, apoi localitatea, apoi județul și, uneori, țara.', rau: 'Etapele merg pas cu pas: școala, localitatea, județul, apoi uneori etapa națională.' } },
  { c: 'B', poza: 'arata', t: 'Calendarul competițiilor spune când are loc fiecare întrecere și ce sport este. Îl afli de la profesorul de sport sau de la avizierul școlii. Tot acolo afli și de serbările școlii, unde poți prezenta un dans sau un exercițiu de gimnastică.', s: { obiecte: [ob('cal', '📅', 'calendarul competițiilor', 312, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Pot participa toți copiii la competiții?' },
  { c: 'B', poza: 'arata', t: 'La întrecerile clasei și ale școlii, da. La etapele mai mari merg echipele alese. Dar oricine se antrenează poate încerca. Și participarea e un câștig!' },
  { c: 'B', q: { text: 'De unde afli când are loc cupa școlii?', var: ['de la profesorul de sport și de la avizier', 'de la vecinul de bancă, ghicind', 'nu se poate afla'], corect: 'de la profesorul de sport și de la avizier', bine: 'Bravo! Profesorul și avizierul școlii au calendarul competițiilor.', rau: 'Calendarul competițiilor îl afli sigur de la profesorul de sport sau de la avizierul școlii.' } },

  // Marile competiții
  { cap: 2, c: 'B', poza: 'arata', t: 'Există și competiții mari: campionate ale orașului, naționale, europene și mondiale. Cele mai cunoscute sunt Jocurile Olimpice, de vară și de iarnă. Fiecare are loc o dată la patru ani. Apoi urmează Jocurile Paralimpice, pentru sportivii cu dizabilități.', s: { obiecte: [ob('med', '🏅', 'Jocurile Olimpice', 200, 150, 110), ob('par', '♿', 'Jocurile Paralimpice', 424, 150, 110)] } },
  { c: 'B', poza: 'arata', t: 'Informațiile sportive le găsești la emisiunile sportive de la televizor și de la radio, în ziare, pe avizierul școlii și pe internet, împreună cu părinții. Afli rezultate, clasamente și programul competițiilor.', s: { obiecte: SURSE } },
  { c: 'B', q: { text: 'Cât de des au loc Jocurile Olimpice de vară?', var: ['o dată la patru ani', 'în fiecare an', 'o dată la zece ani'], corect: 'o dată la patru ani', bine: 'Corect! Și cele de iarnă au loc tot o dată la patru ani.', rau: 'Jocurile Olimpice de vară au loc o dată la patru ani. La fel și cele de iarnă.' } },
  { c: 'B', poza: 'arata', t: 'Când povestești un meci, îl comentezi. Spui întâi faptele: cine a jucat și care a fost scorul. Apoi spui părerea ta, cu respect pentru ambele echipe.', s: { obiecte: [], creta: ['fapt: Clasa a IV-a B a câștigat cu 3 – 2.', 'părere: A fost un meci frumos!'], cretaY: 150 } },
  { c: 'B', q: { text: 'Care propoziție este un fapt, nu o părere?', var: ['Meciul s-a terminat 2 – 1.', 'A fost cel mai frumos meci.', 'Portarul a fost minunat.'], corect: 'Meciul s-a terminat 2 – 1.', bine: 'Bravo! Scorul se poate verifica: e un fapt.', rau: 'Un fapt se poate verifica, ca scorul. Frumos și minunat sunt păreri.' } },

  // Cluburile din apropiere
  { cap: 3, c: 'B', poza: 'arata', t: 'Ca să faci sport și după școală, poți merge la un club sportiv școlar, la palatul copiilor, la un bazin, la un patinoar sau la o sală de sport din orașul tău. Acolo te antrenezi regulat, cu un antrenor.', s: { creta: [], obiecte: LOCURI } },
  { c: 'B', poza: 'arata', t: 'Cum afli ce cluburi sunt aproape de tine? Întrebi profesorul de sport, citești avizierul școlii sau cauți împreună cu părinții. Multe cluburi au și zile în care poți veni să încerci.', s: { obiecte: cu(LOCURI, ['cl', 'pa'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu părinții, întrebați: ce sporturi au, de la ce vârstă primesc copii, în ce zile sunt antrenamentele și ce trebuie. De obicei trebuie acordul părinților și o adeverință de la medic că poți face sport.', s: { obiecte: INTREB } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mă înscriu, iar sportul acela nu-mi place?' },
  { c: 'B', poza: 'bucuros', t: 'Îi dai o șansă câteva săptămâni, apoi vorbești cu părinții. Poți încerca alt sport. Important e să-ți placă și să te miști regulat.' },
  { c: 'B', q: { text: 'Ce trebuie de obicei ca să te înscrii la un club sportiv?', var: ['acordul părinților și adeverința medicului', 'doar să vrei tu', 'o medalie câștigată'], corect: 'acordul părinților și adeverința medicului', bine: 'Corect! Părinții sunt de acord, iar medicul confirmă că poți face sport.', rau: 'Ca să te înscrii, ai nevoie de acordul părinților și, de obicei, de o adeverință de la medic.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre competiții și cluburi.', s: { obiecte: [], card: { titlu: '⭐ Competiții și cluburi', randuri: ['Competiția: regulament, arbitri, clasament, premii', 'Etape: școală, localitate, județ, uneori țara', 'Calendarul: la profesor și la avizier', 'Jocurile Olimpice: o dată la patru ani', 'Comentăm: întâi faptele, apoi părerea', 'Clubul îl alegem împreună cu părinții'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Competițiile școlare au etape: școala, localitatea, județul și uneori țara. Calendarul îl afli de la profesor și de la avizier. Clubul îl alegi împreună cu părinții.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Regulile scrise ale unei competiții formează...', null, 'regulamentul', ['clasamentul', 'calendarul']),
    e('Ce ne spune calendarul competițiilor?', null, 'când are loc fiecare întrecere', ['cine va câștiga', 'cât costă mingea']),
    e('Etapa județeană vine după etapa...', null, 'locală', ['națională', 'olimpică']),
    e('Jocurile Paralimpice sunt pentru...', null, 'sportivii cu dizabilități', ['copiii sub zece ani', 'arbitri']),
    e('Cu cine cauți un club sportiv?', null, 'cu părinții', ['singur, pe internet', 'cu un necunoscut']),
    e('„Scorul a fost 4 – 4.” Este...', 'Scorul a fost patru la patru. Este un fapt sau o părere?', 'un fapt', ['o părere'], 'Faptele se pot verifica, ca scorul. Părerile spun ce credem noi.'),
    e('„Meciul a fost plictisitor.” Este...', 'Meciul a fost plictisitor. Este un fapt sau o părere?', 'o părere', ['un fapt'], 'Plictisitor spune ce simțim noi, deci e o părere.'),
    e('Unde găsești antrenamente de înot?', null, 'la bazin', ['la patinoar', 'la avizier']),
  ];
}
