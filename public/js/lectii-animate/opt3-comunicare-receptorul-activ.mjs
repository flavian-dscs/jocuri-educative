// Opțional „Comunicare relațională”, clasa a III-a: Cum să ascult cu adevărat? Receptorul activ;
// contextul disponibilității (cei trei piloni ai ascultării: timp, atenție, deschidere);
// cele trei registre ale ascultării (cuvintele, vocea, corpul). Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-comunicare-receptorul-activ', titlu: 'Cum să ascult cu adevărat? Receptorul activ', icon: '👂', clasa: 3, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-comunicare-relationala-cum-ascult'] };
export const CAPITOLE = ['Pornim', 'Receptorul activ', 'Sunt disponibil', 'Trei registre', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ACTIV = coloanaCuv([['priv', '👀 mă întorc spre el și îl privesc'], ['tac', '🤐 nu îl întrerup'], ['intreb', '❓ pun întrebări'], ['repet', '🔁 spun cu vorbele mele ce am înțeles']], 80, { m: 22, bg: '#bfdbfe' }, 70);
const PILONI = [
  { k: 'acoperis', w: 'SUNT DISPONIBIL', box: true, bg: '#fde68a', m: 26, x: 312, y: 70 },
  { k: 'timp', e: '⏳', l: 'timp', x: 156, y: 200, m: 90 },
  { k: 'atentie', e: '🎯', l: 'atenție', x: 312, y: 200, m: 90 },
  { k: 'deschidere', e: '💗', l: 'deschidere', x: 468, y: 200, m: 90 },
];
const REG = coloanaCuv([['cuv', '💬 cuvintele: CE spune'], ['voce', '🎵 vocea: CUM spune'], ['corp', '🙂 corpul: fața, privirea, gesturile']], 100, { m: 24, bg: '#bbf7d0' }, 80);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi învățăm ceva ce pare ușor, dar este o adevărată artă: să ascultăm cu adevărat.', s: { obiecte: [{ k: 'ureche', e: '👂', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar eu aud tot ce mi se spune. Nu e de ajuns?' },
  { c: 'B', poza: 'arata', t: 'A auzi nu este totuna cu a asculta. Auzim cu urechile, chiar și fără să vrem. Ascultăm cu urechile, cu ochii, cu mintea și cu inima.', s: { obiecte: [et('auz', '👂 a auzi = cu urechile', 312, 110, '#e5e7eb', 26), et('asc', '👂👀🧠💗 a asculta = cu tot ce sunt', 312, 230, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Ce înseamnă să asculți cu adevărat?', var: ['să fii atent la celălalt', 'doar să auzi sunetele', 'să aștepți să vorbești tu'], corect: 'să fii atent la celălalt', bine: 'Corect! Ascultăm cu atenție, cu ochii, cu mintea și cu inima.', rau: 'A auzi e doar cu urechile. A asculta înseamnă să fii atent la celălalt.' } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cel care primește mesajul se numește receptor. Un receptor activ nu doar aude. El lucrează: este atent, înțelege și îi arată celuilalt că l-a înțeles.', s: { obiecte: rand([['em', '🧒', 'vorbește'], ['msg', '💬', 'mesajul'], ['rec', '👧', 'receptorul activ']], 150, { m: 96 }) } },
  { c: 'B', poza: 'arata', t: 'Receptorul activ se întoarce spre cel care vorbește și îl privește. Nu îl întrerupe și îl lasă să termine ce are de spus.', s: { obiecte: cu(ACTIV, ['priv', 'tac'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când nu înțelege ceva, pune întrebări. De exemplu: Ce s-a întâmplat apoi? Cum te-ai simțit?', s: { obiecte: cu(ACTIV, 'intreb', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La final, spune pe scurt, cu vorbele lui, ce a înțeles: Deci, tu spui că... Așa, celălalt știe sigur că a fost ascultat.', s: { obiecte: cu(ACTIV, 'repet', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Ieri, Ana îmi povestea despre cățelul ei, iar eu mă gândeam la jocul meu.' },
  { c: 'B', poza: 'arata', t: 'Atunci mintea ta era în altă parte. Se întâmplă tuturor! Când observi asta, te întorci cu atenția la ce spune Ana.' },
  { c: 'B', q: { text: 'Ana îți spune: „Am fost la bunici și am cules cireșe.” Ce răspunde un receptor activ?', rostit: 'Ana îți spune: Am fost la bunici și am cules cireșe. Ce răspunde un receptor activ?', var: ['Ce bine! Ai cules multe?', 'Și eu am o bicicletă nouă.', 'Gata, nu mai vreau să aud.'], corect: 'Ce bine! Ai cules multe?', bine: 'Bravo! Ai rămas la povestea Anei și ai pus o întrebare. Ea simte că o asculți.', rau: 'Când schimbăm vorba sau o oprim, Ana simte că nu e ascultată. O întrebare despre povestea ei o ajută.' }, s: { obiecte: ACTIV } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să pot asculta, trebuie să fiu disponibil. Disponibilitatea stă pe trei piloni, ca un acoperiș pe trei stâlpi: timpul, atenția și deschiderea.', s: { obiecte: PILONI } },
  { c: 'B', poza: 'arata', t: 'Primul pilon este timpul. Am timp acum să ascult? Dacă tocmai plec pe ușă, îmi este greu să ascult o poveste lungă.', s: { obiecte: cu(PILONI, 'timp', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea pilon este atenția. Las jos ce am în mână, opresc jocul sau televizorul și mă uit la cel care vorbește.', s: { obiecte: cu(PILONI, 'atentie', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al treilea pilon este deschiderea. Vreau să aflu ce simte și ce gândește celălalt, fără să-l judec și fără să-mi pregătesc răspunsul cât timp vorbește.', s: { obiecte: cu(PILONI, 'deschidere', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă nu am timp chiar atunci?' },
  { c: 'B', poza: 'arata', t: 'Spui cinstit: Acum nu pot să te ascult bine. Te ascult după ce termin. Apoi te ții de cuvânt!', s: { obiecte: [et('cinstit', '⏳ Acum nu pot. Te ascult după ce termin.', 312, 150, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Fratele tău vrea să-ți povestească ceva, dar tu tocmai termini tema. Ce faci?', var: ['îi spun că îl ascult după temă', 'îi spun că nu mă interesează', 'mă prefac că ascult'], corect: 'îi spun că îl ascult după temă', bine: 'Perfect! Ești cinstit, iar după temă îi dai tot timpul și toată atenția ta.', rau: 'Când nu avem timp, spunem cinstit și stabilim un moment. Apoi ascultăm cu adevărat.' }, s: { obiecte: PILONI } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când ascultăm, primim mesajul pe trei căi. Le spunem cele trei registre ale ascultării.', s: { obiecte: REG } },
  { c: 'B', poza: 'arata', t: 'Primul registru sunt cuvintele. Ascult ce s-a întâmplat și ce îmi spune celălalt.', s: { obiecte: cu(REG, 'cuv', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea registru este vocea. Este tare sau încet? Repede sau rar? Veselă sau tristă? Vocea spune și ea multe.', s: { obiecte: cu(REG, 'voce', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al treilea registru este corpul. Fața, privirea și gesturile arată adesea ce simte cel care vorbește.', s: { obiecte: cu(REG, 'corp', { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul spune „Sunt bine”, dar are vocea stinsă și privește în jos. Ce observi?', rostit: 'Colegul spune: Sunt bine, dar are vocea stinsă și privește în jos. Ce observi?', var: ['poate nu e chiar bine', 'e foarte vesel', 'nu observ nimic'], corect: 'poate nu e chiar bine', bine: 'Bravo! Vocea și corpul spun și ele ceva. Îl poți întreba blând: Vrei să-mi povestești?', rau: 'Ascultăm și vocea, și corpul. Vocea stinsă și privirea în jos ne arată că poate nu e chiar bine.' }, s: { obiecte: REG } },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă jocul ecoului. Cineva din familie îți povestește ceva, cam un minut. Tu asculți, fără să întrerupi. Apoi spui: Am înțeles că... și întrebi dacă ai prins bine.', s: { obiecte: rand([['j1', '🗣️', 'povestește'], ['j2', '👂', 'asculți'], ['j3', '🔁', 'Am înțeles că...']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Îl încerc diseară cu bunica! Ea are cele mai frumoase povești.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ascultarea adevărată este un dar pe care îl facem celuilalt.', s: { obiecte: [], card: { titlu: '⭐ Receptorul activ', randuri: ['👀 Privesc, nu întrerup, pun întrebări', '🔁 Spun cu vorbele mele ce am înțeles', '⏳ Am timp, atenție și deschidere', '🎵 Ascult cuvintele, vocea și corpul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Receptorul activ privește, nu întrerupe, întreabă și spune ce a înțeles. Ascultă cuvintele, vocea și corpul.' });
  return [
    e('Cel care primește mesajul se numește...', 'receptor', ['emițător', 'pilon']),
    e('Ce face un receptor activ cât vorbește celălalt?', 'nu îl întrerupe', ['vorbește peste el', 'se joacă']),
    e('Cum îi arăți că l-ai înțeles?', 'spun cu vorbele mele ce a zis', ['schimb subiectul', 'plec']),
    e('Care sunt cei trei piloni ai disponibilității?', 'timp, atenție, deschidere', ['grabă, telefon, glume', 'zgomot, ceartă, somn']),
    e('Nu ai timp să asculți acum. Ce faci?', 'spun cinstit și ascult mai târziu', ['mă prefac că ascult', 'îl opresc supărat']),
    e('Ce înseamnă deschiderea când ascult?', 'vreau să aflu, fără să judec', ['îmi pregătesc răspunsul', 'mă uit la televizor']),
    e('Care NU este un registru al ascultării?', 'culoarea hainelor', ['cuvintele', 'vocea', 'corpul']),
    e('Vocea tristă și privirea în jos țin de...', 'voce și corp', ['cuvinte', 'nimic']),
    e('A auzi și a asculta sunt...', 'lucruri diferite', ['exact același lucru', 'lucruri rele']),
  ];
}
