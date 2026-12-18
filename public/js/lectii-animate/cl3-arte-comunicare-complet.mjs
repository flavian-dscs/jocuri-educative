// Arte vizuale și abilități practice, clasa a III-a (varianta Completă): comunicăm prin imagini – cine trimite
// mesajul, mesajul și publicul; afișul (titlu, imagine, ce, când, unde, cine organizează), ordinea importanței
// (ce e mai important e mai mare), contrastul (culori complementare, deschis pe închis), textul lizibil și spațiul
// liber; pliantul împăturit în trei (șase fețe, macheta pliantului); logo-ul și sloganul (exemple inventate);
// reclama și felurile în care ne convinge (exagerarea, personajul îndrăgit, toți au, doar azi), fapt și părere;
// capcane (prea multe culori și litere, informația lipsă, reclamele din jocuri); aplicăm: campania clasei pentru
// sacoșa de pânză (logo, slogan, afiș, pliant). Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-comunicare-complet', baza: 'cl3-arte-comunicare', titlu: 'Afișe, pliante și reclame', icon: '🪧', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-comunicare-prin-imagine'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const MESAJ = [
  { k: 'em', w: 'cine trimite', box: true, bg: '#fde68a', m: 24, x: 110, y: 150 },
  { k: 's1', w: '➜', m: 36, x: 215, y: 150 },
  { k: 'ms', w: 'mesajul', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 150 },
  { k: 's2', w: '➜', m: 36, x: 405, y: 150 },
  { k: 'pb', w: 'publicul', box: true, bg: '#bfdbfe', m: 24, x: 510, y: 150 },
  { k: 'intr', w: 'Ce vreau să spun? Și cui?', m: 24, x: 312, y: 290, c: '#fde68a' },
];
const PUBLIC = rand([['copii', '🧒', 'pentru copii'], ['bunici', '👵', 'pentru bunici']], 160, { m: 100 });
const AFIS = [
  { k: 'titlu', w: 'TÂRGUL DE JUCĂRII', box: true, bg: '#7c3aed', c: '#facc15', m: 34, x: 312, y: 50 },
  { k: 'img', e: '🧸', x: 312, y: 140, m: 80 },
  { k: 'ce', w: 'Schimbăm jucăriile, nu le aruncăm', box: true, m: 20, x: 312, y: 225 },
  { k: 'cand', w: 'joi, ora 16', box: true, m: 20, x: 170, y: 285 },
  { k: 'unde', w: 'sala de sport', box: true, m: 20, x: 454, y: 285 },
  { k: 'cine', w: 'organizează: clasa a III-a B', m: 18, x: 312, y: 350, c: '#e5e7eb' },
];
const CONTRAST = [
  { k: 'gv', w: 'GALBEN PE VIOLET', l: 'se vede de departe', box: true, bg: '#5b21b6', c: '#facc15', m: 22, x: 312, y: 70 },
  { k: 'ao', w: 'ALBASTRU PE PORTOCALIU', l: 'se vede de departe', box: true, bg: '#fb923c', c: '#1e3a8a', m: 22, x: 312, y: 175 },
  { k: 'ga', w: 'GALBEN PE ALB', l: 'se pierde', box: true, bg: '#ffffff', c: '#fde68a', m: 22, x: 312, y: 280 },
];
const LIZIBIL = coloanaCuv([['z1', 'litere simple și groase'], ['z2', 'puține cuvinte'], ['z3', 'spațiu liber în jur'], ['z4', 'lizibil: se citește ușor']], 80, { m: 24, bg: '#e0f2fe' }, 78);
const PLIANT = [
  { k: 'f1', w: 'coperta', l: 'titlu, imagine', box: true, bg: '#fde68a', m: 24, x: 110, y: 120 },
  { k: 'f2', w: 'interiorul', l: 'informații', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 120 },
  { k: 'f3', w: 'spatele', l: 'unde ne găsești', box: true, bg: '#bfdbfe', m: 24, x: 514, y: 120 },
];
const LOGO = [
  { k: 'lg', e: '🌱', l: 'logo inventat', x: 170, y: 120, m: 110 },
  { k: 'lgn', w: 'Clubul Micilor Grădinari', box: true, bg: '#16a34a', c: '#ffffff', m: 20, x: 170, y: 250 },
  { k: 'sl', w: 'Udăm azi, culegem mâine!', box: true, bg: '#fde68a', m: 20, x: 454, y: 120 },
  { k: 'sll', w: 'sloganul: scurt, ușor de ținut minte', m: 17, x: 454, y: 180, c: '#fde68a' },
];
const TEHNICI = coloanaCuv([['t1', 'exagerarea: super, cel mai bun'], ['t2', 'un personaj îndrăgit'], ['t3', 'toți copiii au asta'], ['t4', 'doar azi, grăbește-te'], ['t5', 'un cadou în cutie']], 60, { m: 22, bg: '#fee2e2' }, 70);
const FAPT = [
  { k: 'fp', w: 'fapt: cutia are 12 creioane', l: 'se poate verifica', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 110 },
  { k: 'pr', w: 'părere: cele mai frumoase creioane', l: 'nu se poate verifica', box: true, bg: '#fde68a', m: 22, x: 312, y: 250 },
];
const AFIS_PLIN = [
  { k: 'plin', w: 'SERBAREA + tot programul + 28 de nume + 9 cântece', box: true, bg: '#f3f4f6', c: '#6b7280', m: 15, x: 312, y: 100, tai: true },
  { k: 'bun', w: 'SERBAREA DE IARNĂ', l: 'ce, când, unde', box: true, bg: '#1e3a8a', c: '#ffffff', m: 30, x: 312, y: 230 },
];
const TITLURI = [
  { k: 'tslab', w: 'SERBARE', l: 'galben deschis pe alb', box: true, bg: '#ffffff', c: '#fef08a', m: 30, x: 170, y: 140, tai: true },
  { k: 'tbun', w: 'SERBARE', l: 'galben pe violet închis', box: true, bg: '#4c1d95', c: '#facc15', m: 30, x: 454, y: 140 },
];
const CAPCANE = coloanaCuv([['cp1', 'prea multe culori și litere'], ['cp2', 'lipsește o informație'], ['cp3', 'reclamele din jocuri']], 100, { m: 24, bg: '#fee2e2' }, 90);
const CAMPANIE = [
  { k: 'cmt', w: 'Săptămâna sacoșei de pânză', box: true, bg: '#16a34a', c: '#ffffff', m: 26, x: 312, y: 50 },
  ...rand([['clg', '👜', 'logo'], ['csl', '💬', 'slogan'], ['caf', '🪧', 'afiș'], ['cpl', '📄', 'pliant']], 190, { m: 70 }),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Anul trecut ai aflat că semnele și pictogramele ne dau mesaje practice. Azi aflăm pe larg cum comunicăm prin imagini: cu afișe, pliante, reclame și logo-uri.' },
  { c: 'B', poza: 'arata', t: 'Orice mesaj are trei părți: cine îl trimite, mesajul și cine îl primește, adică publicul. Înainte să facem un afiș, ne întrebăm: ce vreau să spun și cui?', s: { obiecte: MESAJ } },
  { c: 'C', poza: 'gandeste', t: 'Adică un afiș pentru copii arată altfel decât unul pentru bunici?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Pentru copii alegem culori vii și desene vesele. Pentru bunici scriem cu litere mari, ușor de citit. Mesajul se potrivește cu publicul.', s: { obiecte: PUBLIC } },
  { c: 'B', q: { text: 'Clasa face un afiș pentru o seară de povești cu bunicii. Ce contează cel mai mult?', var: ['litere mari și clare', 'multe desene mici', 'text lung, mărunt'], corect: 'litere mari și clare', bine: 'Corect! Bunicii citesc mai ușor literele mari. Ne-am gândit la public.', rau: 'Afișul e pentru bunici, deci are litere mari și clare, ușor de citit.' }, s: { obiecte: cu(PUBLIC, 'bunici', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Afișul se citește din mers, în câteva clipe. Are un titlu, o imagine principală și informațiile importante: ce se întâmplă, când, unde și cine organizează. Evenimentul de pe tablă e inventat de noi.', s: { obiecte: AFIS } },
  { c: 'B', poza: 'arata', t: 'Pe afiș, cel mai important element este și cel mai mare. Ochiul vede întâi titlul, apoi imaginea, apoi detaliile. Așa așezăm elementele în ordinea importanței.', s: { obiecte: cu(AFIS, 'titlu', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe afiș, ce scriem cel mai mare?', var: ['titlul', 'ora', 'organizatorul'], corect: 'titlul', bine: 'Bravo! Titlul e cel mai important, deci e cel mai mare și se vede primul.', rau: 'Titlul e elementul cel mai important, așa că îl scriem cel mai mare. Ora și organizatorul sunt detalii.' } },
  { c: 'B', poza: 'arata', t: 'Contrastul face afișul să se vadă de departe. Culorile complementare stau față în față în cercul culorilor: galben și violet, albastru și portocaliu. Puse alături, se scot în evidență una pe alta.', s: { obiecte: CONTRAST } },
  { c: 'B', poza: 'arata', t: 'Textul trebuie să fie lizibil, adică să se citească ușor. Alegem litere simple și groase, nu înflorite, și puține cuvinte. Lăsăm și spațiu liber în jurul lor, ca afișul să respire.', s: { obiecte: LIZIBIL } },
  { c: 'B', q: { text: 'Un text care se citește ușor, de departe, este un text...', var: ['lizibil', 'înflorit', 'mărunt'], corect: 'lizibil', bine: 'Corect! Lizibil înseamnă ușor de citit: litere simple, groase și puține cuvinte.', rau: 'Un text ușor de citit se numește lizibil. Literele înflorite și mărunte se citesc greu.' }, s: { obiecte: cu(LIZIBIL, 'z4', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', poza: 'arata', t: 'Pliantul este o foaie împăturită, pe care o luăm acasă și o citim pe îndelete. Cel mai des o împăturim în trei. Coperta are titlul și o imagine, interiorul are informațiile, iar spatele spune unde ne găsești.', s: { obiecte: PLIANT } },
  { c: 'B', q: { text: 'O foaie împăturită în trei are trei fețe în față și trei pe spate. Câte fețe are în total?', var: ['șase', 'trei', 'patru'], corect: 'șase', bine: 'Bravo! Trei și cu trei fac șase fețe, iar fiecare are rolul ei.', rau: 'Sunt trei fețe pe o parte și trei pe cealaltă. În total, șase fețe.' }, s: { obiecte: PLIANT, creta: ['3 fețe în față + 3 fețe pe spate = 6 fețe'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Logo-ul este semnul grafic al unui club, al unei școli sau al unei firme. E simplu, are puține culori și se recunoaște ușor, chiar și foarte mic. Logo-ul de pe tablă e inventat, pentru un club de grădinărit.', s: { obiecte: LOGO, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Lângă logo apare adesea un slogan: o propoziție scurtă, ușor de ținut minte, uneori cu rimă. Pentru clubul nostru inventat, sloganul este: Udăm azi, culegem mâine!', s: { obiecte: cu(LOGO, 'sl', { lumina: true }) } },
  { c: 'B', q: { text: 'Care ar fi un logo bun pentru clubul de șah al școlii?', var: ['un cal de șah simplu', 'o poză cu toată sala', 'un text lung'], corect: 'un cal de șah simplu', bine: 'Corect! O formă simplă, ușor de recunoscut, e cea mai bună pentru un logo.', rau: 'Logo-ul trebuie să fie simplu și ușor de recunoscut. Un cal de șah desenat simplu e potrivit.' } },
  { c: 'B', poza: 'arata', t: 'Reclama vrea să ne convingă să cumpărăm ceva. Folosește trucuri: exagerează, aduce un personaj îndrăgit, spune că toți copiii au acel lucru sau că oferta e doar azi. Uneori pune și un cadou în cutie.', s: { obiecte: TEHNICI } },
  { c: 'B', poza: 'arata', t: 'Învățăm să deosebim un fapt de o părere. Faptul se poate verifica: cutia are douăsprezece creioane. Părerea nu se poate verifica: cele mai frumoase creioane. Reclamele folosesc multe păreri.', s: { obiecte: FAPT } },
  { c: 'B', q: { text: 'O reclamă spune: Doar azi! Grăbește-te! Ce încearcă?', var: ['să ne grăbească', 'să ne informeze', 'să ne învețe ceva'], corect: 'să ne grăbească', bine: 'Bravo! Când ne grăbim, nu mai avem timp să ne gândim dacă avem nevoie de acel lucru.', rau: 'Reclama vrea să ne grăbească, ca să cumpărăm fără să ne gândim. Noi ne oprim și ne întrebăm dacă avem nevoie.' }, s: { obiecte: cu(TEHNICI, 't4', { lumina: true, bg: '#fde68a' }) } },

  // Exersăm împreună
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Am făcut un afiș pentru serbare. Am scris tot programul, numele tuturor colegilor și toate cântecele.' },
  { c: 'B', poza: 'arata', t: 'Trecătorul nu se oprește să citească atât de mult. Pe afiș păstrăm doar titlul, ce, când și unde. Programul întreg îl punem în pliant, iar pliantul îl dăm părinților.', s: { obiecte: AFIS_PLIN } },
  { c: 'C', poza: 'gandeste', t: 'Pentru titlu am ales litere galben deschis, pe o foaie albă.' },
  { c: 'B', poza: 'arata', t: 'Contrastul e prea slab: galbenul deschis se pierde pe alb. Alege galben pe violet închis sau alb pe albastru închis. Apoi lipește afișul pe perete și privește-l de la capătul holului.', s: { obiecte: TITLURI } },
  { c: 'B', q: { text: 'Titlul cu litere galbene se vede cel mai bine pe fond...', var: ['violet închis', 'alb', 'galben deschis'], corect: 'violet închis', bine: 'Corect! Galbenul și violetul sunt complementare, iar deschisul pe închis se vede de departe.', rau: 'Galbenul se pierde pe alb sau pe galben. Pe violet închis, care îi este complementar, iese în evidență.' }, s: { obiecte: cu(TITLURI, 'tbun', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: prea multe culori și prea multe feluri de litere. Afișul devine pestriț și obosește ochiul. Alegem două sau trei culori și cel mult două feluri de litere.', s: { obiecte: cu(CAPCANE, 'cp1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: lipsește o informație. Un afiș frumos, dar fără loc sau fără oră, nu-și face treaba. Înainte să-l lipim, îl verificăm cu întrebările: ce, când, unde?', s: { obiecte: cu(CAPCANE, 'cp2', { lumina: true }) } },
  { c: 'B', q: { text: 'Afișul spune doar: Concert de toamnă, joi seara. Ce lipsește?', var: ['locul', 'titlul', 'ziua'], corect: 'locul', bine: 'Bravo! Știm ce și când, dar nu știm unde. Fără loc, nimeni nu ajunge la concert.', rau: 'Titlul și ziua sunt scrise. Lipsește locul, adică răspunsul la întrebarea unde.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: reclamele din jocuri și din filmulețe. Unele arată ca un premiu sau ca un buton din joc. Nu apăsăm pe ele și nu dăm nicio informație despre noi. Întrebăm un adult.', s: { obiecte: cu(CAPCANE, 'cp3', { lumina: true }) } },
  { c: 'B', q: { text: 'În timpul unui joc apare un buton: Ai câștigat un premiu! Apasă aici! Ce faci?', var: ['întreb un adult', 'apăs repede', 'scriu numele meu'], corect: 'întreb un adult', bine: 'Corect! Asemenea butoane sunt de obicei reclame. Un adult te ajută să le închizi.', rau: 'Butonul cu premiu e de obicei o reclamă. Nu apăsăm și nu scriem nimic despre noi, ci întrebăm un adult.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum clasa pornește o campanie inventată de noi: Săptămâna sacoșei de pânză. Vrem să-i convingem pe colegi să folosească sacoșe de pânză. Ne trebuie un logo, un slogan, un afiș și un pliant.', s: { obiecte: CAMPANIE } },
  { c: 'C', poza: 'bucuros', t: 'Logo-ul nostru e o sacoșă verde, cu o inimă pe ea. Iar sloganul: Cu sacoșa de-acasă, natura e voioasă!', s: { obiecte: cu(CAMPANIE, ['clg', 'csl'], { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Pe afiș punem titlul mare, sacoșa în centru, ce, când și unde. Literele le decupăm din hârtie colorată, cu foarfeca cu vârf rotunjit, și le lipim cu lipici netoxic. În pliant explicăm de ce e bine și cum decorăm o sacoșă veche.', s: { obiecte: cu(CAMPANIE, ['caf', 'cpl'], { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre comunicarea prin imagini.', s: { obiecte: [], card: { titlu: '⭐ Comunicăm prin imagini', randuri: ['Ne întrebăm ce vrem să spunem și cui.', 'Afișul: titlu mare, imagine, ce, când și unde.', 'Contrastul și literele lizibile se văd de departe.', 'Pliantul se împăturește și explică mai mult.', 'Logo-ul e un semn simplu, reclama vrea să ne convingă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Afișul anunță pe scurt, pliantul explică mai mult, logo-ul se recunoaște ușor, iar reclama vrea să ne convingă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Pe un afiș, ce scriem cel mai mare?', null, 'titlul', ['adresa', 'ora'], 'Cel mai important element e cel mai mare.'),
    b('Un pliant este o foaie...', null, 'împăturită', ['ruptă', 'lipită pe zid'], 'Pliantul se împăturește și se ia acasă.'),
    b('Semnul grafic simplu al unui club se numește...', null, 'logo', ['pliant', 'afiș'], 'Logo-ul e simplu și se recunoaște ușor.'),
    // mediu
    e('Galben și violet, puse alături, fac un...', null, 'contrast puternic', ['contrast slab', 'gri murdar'], 'Galbenul și violetul sunt culori complementare.'),
    e('Propoziția scurtă, ușor de ținut minte, a unei campanii este...', null, 'sloganul', ['titlul mic', 'pliantul'], 'Sloganul e scurt și are uneori rimă.'),
    e('📺 Reclama spune: Cel mai gustos suc din lume! Este...', 'Reclama spune: cel mai gustos suc din lume. Este un fapt sau o părere?', 'o părere', ['un fapt', 'o regulă'], 'Faptul se poate verifica, părerea nu.'),
    // de gândire
    e('Afișul tău spune ce și când. Ce mai trebuie neapărat?', null, 'unde', ['cine l-a pictat', 'cât a costat'], 'Un afiș răspunde la întrebările ce, când și unde.'),
    e('📱 Pe tabletă apare: Descarcă gratis, doar azi! Ce faci?', 'Pe tabletă apare: descarcă gratis, doar azi! Ce faci?', 'întreb un adult', ['apăs imediat', 'scriu adresa mea'], 'Nu apăsăm pe reclame și nu dăm date despre noi.'),
  ];
}
