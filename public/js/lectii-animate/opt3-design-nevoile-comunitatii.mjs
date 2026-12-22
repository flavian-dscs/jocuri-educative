// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a III-a: Ce nevoi au școala și familia mea?
// Comunitatea apropiată (școala și familia); noțiunea de nevoie (față de dorință); nevoile elevilor
// și ale familiei; cum le aflăm: observăm, întrebăm, ascultăm. Profesor: Bufi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-design-nevoile-comunitatii', titlu: 'Ce nevoi au școala și familia mea?', icon: '🏡', clasa: 3, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-design-thinking-nevoile-comunitatii-apropiate'] };
export const CAPITOLE = ['Pornim', 'Comunitatea', 'Nevoi și dorințe', 'Școala și familia', 'Cum aflăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const CERCURI = [
  { k: 'eu', e: '🧒', l: 'eu', x: 312, y: 170, m: 90 },
  { k: 'fam', e: '🏠', l: 'familia', x: 140, y: 110, m: 90 },
  { k: 'sc', e: '🏫', l: 'școala', x: 484, y: 110, m: 90 },
  et('com', 'comunitatea apropiată', 312, 310, '#fde68a', 26),
];
const ELEVI = coloanaCuv([['e1', '🧹 o clasă curată și aerisită'], ['e2', '🛡️ să fie în siguranță'], ['e3', '👂 să fie ascultați'], ['e4', '🤝 prieteni și colegi buni']], 80, { m: 22, bg: '#bfdbfe' }, 70);
const FAMILIE = coloanaCuv([['f1', '⏳ timp petrecut împreună'], ['f2', '🧺 ajutor la treburile casei'], ['f3', '🤫 liniște când cineva se odihnește'], ['f4', '💬 să vorbim unii cu alții']], 80, { m: 22, bg: '#bbf7d0' }, 70);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi, bufnița care știe multe. Ca să faci o schimbare bună, trebuie întâi să afli de ce au nevoie oamenii din jurul tău. Azi pornim de aproape: de la școală și de la familie.' },
  { c: 'C', poza: 'gandeste', t: 'Nevoi? Eu am nevoie de o bicicletă nouă!' },
  { c: 'B', poza: 'bucuros', t: 'Hm, să vedem dacă bicicleta nouă este o nevoie sau o dorință. Ascultă până la capăt și vei afla.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'O comunitate este un grup de oameni care trăiesc, învață sau lucrează împreună și au grijă unii de alții. Cea mai apropiată comunitate a ta este formată din familie și din școală.', s: { obiecte: CERCURI } },
  { c: 'B', poza: 'arata', t: 'La școală, comunitatea înseamnă elevii, învățătorii, profesorii și toți cei care au grijă de clădire. Acasă, înseamnă părinții, frații, bunicii și toți cei care locuiesc cu tine.', s: { obiecte: cu(CERCURI, ['fam', 'sc'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care este comunitatea ta apropiată?', var: ['familia și școala', 'o țară îndepărtată', 'personajele din desene animate'], corect: 'familia și școala', bine: 'Corect! Familia și școala sunt cele mai apropiate de tine.', rau: 'Comunitatea apropiată înseamnă oamenii de lângă tine: familia și școala.' }, s: { obiecte: CERCURI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'O nevoie este ceva fără de care nu putem trăi, învăța sau crește bine. De exemplu: apă, hrană, somn, un loc cald și sigur, oameni care ne iubesc.', s: { obiecte: rand([['n1', '💧', 'apă'], ['n2', '🍎', 'hrană'], ['n3', '😴', 'somn'], ['n4', '🏠', 'un loc sigur'], ['n5', '💗', 'grijă']], 150, { m: 72 }) } },
  { c: 'B', poza: 'arata', t: 'O dorință este ceva ce ne-ar plăcea să avem, dar putem trăi bine și fără ea. O jucărie nouă sau o bicicletă nouă sunt dorințe, chiar dacă ne bucură mult.', s: { obiecte: [et('nev', '✅ NEVOIE: nu pot trăi bine fără ea', 312, 110, '#bbf7d0', 24), et('dor', '🎁 DORINȚĂ: mi-ar plăcea s-o am', 312, 230, '#fde68a', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci bicicleta mea nouă este o dorință. Dar mișcarea e o nevoie, nu?' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine gândit! Mișcarea este o nevoie. Iar ea se poate face și pe jos, cu mingea sau cu o coardă.' },
  { c: 'B', q: { text: 'Care dintre acestea este o nevoie?', var: ['apa de băut', 'un joc nou pe tabletă', 'o șapcă la modă'], corect: 'apa de băut', bine: 'Bravo! Fără apă nu putem trăi. Apa este o nevoie.', rau: 'Jocul nou și șapca sunt dorințe. Apa de băut este o nevoie, fără ea nu putem trăi.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ce nevoi au elevii la școală? O clasă curată și aerisită, siguranță, să fie ascultați și colegi care să-i ajute.', s: { obiecte: ELEVI } },
  { c: 'B', poza: 'arata', t: 'Și o familie are nevoi: timp petrecut împreună, ajutor la treburile casei, liniște când cineva se odihnește și să vorbească unii cu alții.', s: { obiecte: FAMILIE } },
  { c: 'C', poza: 'gandeste', t: 'Bunica mea are nevoie de liniște după-amiaza. Iar eu am nevoie să mă joc.' },
  { c: 'B', poza: 'arata', t: 'Uneori nevoile sunt diferite. Atunci căutăm o soluție bună pentru toți. De exemplu, cât se odihnește bunica, tu poți citi sau te poți juca afară.', s: { obiecte: cu(FAMILIE, 'f3', { lumina: true }) } },
  { c: 'B', q: { text: 'Mama vine obosită de la serviciu. De ce ar putea avea nevoie?', var: ['de puțină liniște și ajutor', 'de mai mult zgomot', 'de o jucărie nouă'], corect: 'de puțină liniște și ajutor', bine: 'Corect! Puțină liniște și o mână de ajutor o fac să se simtă mai bine.', rau: 'Când cineva e obosit, îi prind bine liniștea și ajutorul nostru.' }, s: { obiecte: FAMILIE } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Cum aflăm nevoile celorlalți? Nu ghicim! Observăm cu atenție, întrebăm frumos și ascultăm răspunsul până la capăt.', s: { obiecte: rand([['o', '👀', 'observăm'], ['i', '❓', 'întrebăm'], ['a', '👂', 'ascultăm']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Câteva întrebări bune: Ce te ajută să te simți bine aici? Ce ți-e greu? Ce ai schimba, dacă ai putea?', s: { obiecte: coloanaCuv([['q1', '❓ Ce te ajută să te simți bine aici?'], ['q2', '❓ Ce ți-e greu?'], ['q3', '❓ Ce ai schimba, dacă ai putea?']], 100, { m: 24, bg: '#bfdbfe' }, 80) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă cineva nu vrea să răspundă?' },
  { c: 'B', poza: 'arata', t: 'Îi mulțumim și îl lăsăm în pace. Nimeni nu e obligat să ne povestească. Respectăm ce simte fiecare.' },
  { c: 'B', q: { text: 'Vrei să afli de ce au nevoie colegii tăi. Ce faci?', var: ['îi întreb și îi ascult', 'ghicesc singur', 'hotărăsc eu pentru ei'], corect: 'îi întreb și îi ascult', bine: 'Perfect! Nevoile le aflăm întrebând și ascultând.', rau: 'Nu putem ghici ce simt alții. Îi întrebăm și îi ascultăm.' } },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă un mic interviu. Întreabă doi oameni din familie: De ce ai nevoie ca să te simți bine acasă? Notează răspunsurile și alege o nevoie la care poți ajuta chiar tu.', s: { obiecte: [{ k: 'carnet', e: '📒', x: 200, y: 150, m: 110 }, { k: 'fam2', e: '👨‍👩‍👧', x: 430, y: 150, m: 110 }, et('int', 'interviul meu', 312, 300, '#fde68a', 26)] } },
  { c: 'C', poza: 'bucuros', t: 'O întreb pe mama și pe bunica! Poate le ajut eu cu masa de seară.' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: o schimbare bună pornește de la nevoile adevărate ale oamenilor.', s: { obiecte: [], card: { titlu: '⭐ Nevoile comunității', randuri: ['Comunitatea mea apropiată: familia și școala', 'Nevoie = nu pot trăi bine fără ea; dorință = mi-ar plăcea', 'Nevoile le aflu: observ, întreb, ascult', 'Caut soluții bune pentru toți'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'O nevoie este ceva fără de care nu trăim bine. O dorință este ceva ce ne-ar plăcea. Nevoile le aflăm întrebând și ascultând.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Comunitatea ta apropiată este formată din...', 'familie și școală', ['vedetele de la televizor', 'oameni pe care nu îi cunosc'], 'Cei mai apropiați de tine sunt familia și școala.'),
    e('Care este o nevoie?', 'somnul', ['un tricou nou', 'un joc video']),
    e('Care este o dorință?', 'o jucărie nouă', ['hrana', 'apa']),
    e('O nevoie este ceva...', 'fără de care nu trăim bine', ['ce vedem în reclame', 'ce are colegul']),
    e('De ce au nevoie elevii într-o clasă?', 'curățenie și siguranță', ['gălăgie', 'ceartă']),
    e('De ce are nevoie o familie?', 'timp petrecut împreună', ['fiecare singur, mereu', 'certuri dese']),
    e('Cum afli nevoile celorlalți?', 'întreb și ascult', ['ghicesc', 'nu mă interesează']),
    e('Nevoile a doi oameni sunt diferite. Ce facem?', 'căutăm o soluție bună pentru amândoi', ['câștigă cel mai puternic', 'ne certăm']),
    e('Cine face parte din comunitatea școlii?', 'elevii, profesorii și personalul școlii', ['doar directorul', 'doar elevii']),
  ];
}
