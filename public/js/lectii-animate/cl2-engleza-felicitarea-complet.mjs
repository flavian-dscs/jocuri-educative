// Limba modernă 1 (engleză), clasa a II-a, varianta Completă: felicitarea – potrivim urarea cu imaginea de pe
// felicitare (tort – Happy Birthday, brad – Merry Christmas, ou – Happy Easter, artificii – Happy New Year, baloane –
// Happy Children’s Day); a birthday card, a Christmas card; cele trei părți (Dear…, urarea, Love…), Dear Dad,
// Dear Grandpa, rânduri în plus (Have a great day! Have fun! I love you!); citim o felicitare (pentru cine, de la cine);
// capcanele: Merry doar cu Christmas, virgula după Dear Mia și după Love, semnătura este numele celui care scrie;
// aplicăm: o felicitare colaj de Ziua Copilului, din cartonașe lipite în ordine. Profesor: Feni.
import { rand, randCuv, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-engleza-felicitarea-complet', baza: 'cl2-engleza-felicitarea', titlu: 'Happy Birthday! Scriem o felicitare', icon: '💌', clasa: 2, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['2-limba-moderna-felicitarea'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Dear Mum, Dear Dad, Dear Granny', 'Dear Leo, Happy Children’s Day', 'Dear Grandpa, Merry Christmas', 'Dear Dad, Happy Birthday', 'Dear Mum, Happy Birthday', 'Happy Children’s Day', 'a Christmas card', 'Have a great day', 'a birthday card', 'Christmas Merry', 'Merry Christmas', 'Birthday Happy', 'Happy Birthday', 'Happy New Year', 'Merry Birthday', 'Dear Grandpa', 'Happy Easter', 'I love you', 'Christmas', 'Love, Ana', 'Love, Dad', 'Love, Leo', 'Love, Mia', 'Love, Tom', 'Very good', 'Well done', 'Children', 'Dear Ana', 'Dear Dad', 'Dear Leo', 'Dear Mia', 'Have fun', 'grandpa', 'Happy', 'Hello', 'Merry', 'Dear', 'Love', 'Dad', 'Yes'];
export const CAPITOLE = ['Pornim', 'Urări și imagini', 'Cele trei părți', 'Capcane', 'Facem un colaj', 'Regula'];

const mare = (k, e, alt = {}) => ({ k, e, x: 312, y: 140, m: 120, ...alt });
// o felicitare pe tablă: imaginea în colț și rândurile scrise cu creta
const POZA = (e) => ({ k: 'poza', e, x: 560, y: 80, m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre felicitări. Potrivim urarea cu imaginea, citim felicitări și facem una din cartonașe lipite, ca un colaj.', s: { obiecte: [mare('plic', '💌')], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Happy Birthday! Merry Christmas! Happy Easter! Pe acestea le știu deja.', s: { obiecte: rand([['tort', '🎂', 'Happy Birthday!'], ['brad', '🎄', 'Merry Christmas!'], ['ou', '🥚', 'Happy Easter!']], 140, { m: 90 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! O felicitare îi arată cuiva că ne gândim la el. De ziua cuiva trimitem a birthday card. De Crăciun trimitem a Christmas card.', s: { obiecte: rand([['tort', '🎂', 'a birthday card'], ['brad', '🎄', 'a Christmas card']], 140, { m: 100 }), creta: [] } },

  // Urări și imagini
  { cap: 1, c: 'B', poza: 'arata', t: 'Pe fiecare felicitare e o imagine. Imaginea ne spune ce urare scriem. Tortul cu lumânări: Happy Birthday! Bradul împodobit: Merry Christmas!', s: { obiecte: rand([['tort', '🎂', 'Happy Birthday!'], ['brad', '🎄', 'Merry Christmas!']], 140, { m: 110 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Oul pictat și iepurașul: Happy Easter! Artificiile de la miezul nopții: Happy New Year!', s: { obiecte: rand([['ou', '🐣', 'Happy Easter!'], ['artificii', '🎆', 'Happy New Year!']], 140, { m: 110 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și o urare nouă! Pe întâi iunie e Ziua Copilului. Urăm: Happy Children’s Day! Adică: La mulți ani, de Ziua Copilului!', s: { obiecte: [mare('baloane', '🎈', { y: 110 })], creta: ["Happy Children's Day!", '1 iunie'], cretaY: 250 } },
  { c: 'B', q: { text: '🎈 Felicitare cu baloane și copii veseli, pe 1 iunie. Ce scrie pe ea?', rostit: 'O felicitare cu baloane și copii veseli, pe întâi iunie. Ce scrie pe ea?', var: ['Happy Children’s Day!', 'Happy Easter!', 'Merry Christmas!'], corect: 'Happy Children’s Day!', bine: 'Very good! Pe întâi iunie urăm Happy Children’s Day! Children înseamnă copii.', rau: 'Pe întâi iunie e Ziua Copilului. Urăm Happy Children’s Day!' }, s: { obiecte: rand([['baloane', '🎈', ''], ['copii', '🧒👧', '']], 140, { m: 100 }), creta: [] } },
  { c: 'B', q: { text: '🎂 Pe felicitare e un tort cu lumânări. Ce urare se potrivește?', rostit: 'Pe felicitare e un tort cu lumânări. Ce urare se potrivește?', var: ['Happy Birthday!', 'Happy New Year!', 'Happy Easter!'], corect: 'Happy Birthday!', bine: 'Well done! Tortul cu lumânări înseamnă o zi de naștere: Happy Birthday!', rau: 'Tortul cu lumânări e pentru ziua de naștere. Urăm Happy Birthday!' }, s: { obiecte: [mare('tort', '🎂')], creta: [] } },

  // Cele trei părți
  { cap: 2, c: 'B', poza: 'arata', t: 'Îți amintești cele trei părți ale felicitării? Sus: Dear și numele. La mijloc: urarea. Jos: Love și numele nostru.', s: { obiecte: coloanaCuv([['p1', 'Dear Mia,'], ['p2', 'Happy Birthday!'], ['p3', 'Love, Tom']], 80, { m: 34 }, 100), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Dear înseamnă dragă sau dragul meu. Scriem Dear Mum, Dear Dad, Dear Granny sau Dear Grandpa. Dad înseamnă tata, iar grandpa înseamnă bunicul.', s: { obiecte: rand([['mama', '👩', 'Dear Mum,'], ['tata', '👨', 'Dear Dad,'], ['bunica', '👵', 'Dear Granny,'], ['bunicul', '👴', 'Dear Grandpa,']], 140, { m: 80 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'După urare, putem adăuga un rând frumos. Have a great day! O zi minunată! Have fun! Distrează-te! Sau: I love you! Te iubesc!', s: { obiecte: randCuv([['r1', 'Have a great day!'], ['r2', 'Have fun!'], ['r3', 'I love you!']], 150, { m: 26 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Hai să citim felicitarea Anei: Dear Dad, Happy Birthday! Have fun! Love, Ana.', s: { obiecte: [POZA('🎂')], creta: ['Dear Dad,', 'Happy Birthday!', 'Have fun!', 'Love, Ana'], cretaY: 70 } },
  { c: 'B', q: { text: 'Pentru cine este felicitarea?', var: ['pentru tata', 'pentru Ana', 'pentru bunica'], corect: 'pentru tata', bine: 'Yes! Sus scrie Dear Dad, deci felicitarea este pentru tata.', rau: 'Primul rând ne spune cine primește felicitarea: Dear Dad, adică pentru tata.' } },
  { c: 'B', q: { text: 'Cine a scris felicitarea?', var: ['Ana', 'tata', 'bunica'], corect: 'Ana', bine: 'Very good! Jos, după Love, scrie numele celui care trimite felicitarea.', rau: 'Ultimul rând este semnătura: Love, Ana. Deci Ana a scris felicitarea.' } },
  { c: 'C', poza: 'bucuros', t: 'Pot să încerc? Pentru bunicul: Dear Grandpa, Merry Christmas! I love you!', s: { obiecte: [POZA('🎄')], creta: ['Dear Grandpa,', 'Merry Christmas!', 'I love you!'], cretaY: 70 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: Merry merge doar cu Christmas. Nu scriem Merry Birthday! Celelalte urări încep cu Happy, adică fericit.', s: { obiecte: [{ k: 'u1', w: 'Merry Christmas!', box: true, bg: '#bbf7d0', m: 30, x: 312, y: 70 }, { k: 'u2', w: 'Merry Birthday!', box: true, tai: true, m: 30, x: 312, y: 160 }, { k: 'u3', w: 'Happy Birthday!', box: true, bg: '#bbf7d0', m: 30, x: 312, y: 250 }], creta: [] } },
  { c: 'B', q: { text: 'Care urare este scrisă corect?', var: ['Happy Birthday!', 'Merry Birthday!', 'Birthday Happy!'], corect: 'Happy Birthday!', bine: 'Well done! Happy stă la început, iar Merry merge doar cu Christmas.', rau: 'Corect este Happy Birthday! Merry merge doar cu Christmas, iar Happy stă la început.' }, s: { obiecte: [mare('tort', '🎂')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: virgula. După Dear și nume punem virgulă: Dear Mia. Și după Love punem virgulă, apoi numele: Love, Tom. Numele încep cu literă mare.', s: { obiecte: [POZA('✏️')], creta: ['Dear Mia,', 'Happy Birthday!', 'Love, Tom'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: jos, după Love, nu scriem numele celui care primește felicitarea. Scriem numele nostru, al celui care o trimite. Tom scrie pentru Mia, deci semnează Love, Tom.', s: { obiecte: [{ k: 'u1', w: 'Love, Mia', box: true, tai: true, m: 34, x: 170, y: 150 }, { k: 'u2', w: 'Love, Tom', box: true, bg: '#bbf7d0', m: 34, x: 454, y: 150 }], creta: ['Tom ✉️ → Mia'], cretaY: 280 } },
  { c: 'B', q: { text: 'Mia scrie o felicitare pentru Leo. Cum se semnează jos?', var: ['Love, Mia', 'Love, Leo', 'Dear Mia'], corect: 'Love, Mia', bine: 'Very good! Mia trimite felicitarea, deci jos scrie Love, Mia.', rau: 'Jos semnează cel care scrie felicitarea. Mia scrie, deci: Love, Mia.' }, s: { obiecte: [{ k: 'mia', e: '👧', l: 'Mia', x: 170, y: 140, m: 90 }, { k: 'leo', e: '👦', l: 'Leo', x: 454, y: 140, m: 90 }], creta: [] } },

  // Facem un colaj
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem o felicitare colaj, de Ziua Copilului. Ne trebuie o foaie îndoită, lipici, o foarfecă cu vârf rotund și un adult lângă noi.', s: { obiecte: rand([['foaie', '📄', 'o foaie'], ['lipici', '🧴', 'lipici'], ['foarfeca', '✂️', 'foarfecă'], ['adult', '🧑', 'un adult']], 140, { m: 80 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Mia face o felicitare pentru Leo. Pe masă are trei cartonașe amestecate: Love, Mia. Happy Children’s Day! Dear Leo. Le lipește în ordine.', s: { obiecte: [{ k: 'c3', w: 'Love, Mia', box: true, m: 28, x: 150, y: 90 }, { k: 'c2', w: "Happy Children's Day!", box: true, m: 28, x: 400, y: 170 }, { k: 'c1', w: 'Dear Leo,', box: true, m: 28, x: 180, y: 260 }], creta: [] } },
  { c: 'B', q: { text: 'Ce cartonaș lipește Mia sus, primul?', var: ['Dear Leo', 'Love, Mia', 'Happy Children’s Day!'], corect: 'Dear Leo', bine: 'Yes! Felicitarea începe cu Dear și numele celui care o primește: Dear Leo.', rau: 'Sus lipim întâi Dear și numele: Dear Leo. Love, Mia stă jos, la final.' } },
  { c: 'B', poza: 'arata', t: 'Bravo! La mijloc vine urarea, iar jos semnătura. Mia lipește și baloane. Iată felicitarea: Dear Leo, Happy Children’s Day! Have fun! Love, Mia.', s: { obiecte: [{ k: 'c1', w: 'Dear Leo,', box: true, m: 28, x: 250, y: 60 }, { k: 'c2', w: "Happy Children's Day!", box: true, m: 28, x: 250, y: 140 }, { k: 'c4', w: 'Have fun!', box: true, m: 28, x: 250, y: 220 }, { k: 'c3', w: 'Love, Mia', box: true, m: 28, x: 250, y: 300 }, { k: 'balon', e: '🎈🎈', x: 530, y: 150, m: 70 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu fac una pentru mama, de ziua ei: Dear Mum, Happy Birthday! I love you!', s: { obiecte: [POZA('🎂')], creta: ['Dear Mum,', 'Happy Birthday!', 'I love you!'], cretaY: 70 } },
  { c: 'B', q: { text: 'Pe felicitare scrii Merry Christmas! Ce desen lipești?', var: ['un brad împodobit', 'un ou pictat', 'un tort'], corect: 'un brad împodobit', bine: 'Well done! Imaginea și urarea se potrivesc: brad împodobit și Merry Christmas.', rau: 'Merry Christmas este urarea de Crăciun, deci lipim un brad împodobit.' }, s: { obiecte: [{ k: 'u1', w: 'Merry Christmas!', box: true, m: 34, x: 312, y: 140 }], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte, {nume}: imaginea și urarea se potrivesc, iar felicitarea are trei părți. Fă o felicitare pentru cineva drag!', s: { obiecte: [], creta: [], card: { titlu: '⭐ Felicitarea', randuri: ['Sus: Dear Mia,', 'La mijloc: Happy Birthday! Have fun!', 'Jos: Love, Tom', 'Merry Christmas, dar Happy Easter și Happy New Year', 'Happy Children’s Day! de întâi iunie'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Tort: Happy Birthday. Brad: Merry Christmas. Ou: Happy Easter. Baloane, întâi iunie: Happy Children’s Day. Sus: Dear și numele, jos: Love și numele celui care scrie.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🎄 Brad împodobit. Ce urare scrii?', 'Pe felicitare e un brad împodobit. Ce urare scrii?', 'Merry Christmas!', ['Happy Birthday!', 'Happy Easter!']),
    b('Dear Dad înseamnă...', 'Ce înseamnă Dear Dad?', 'Dragă tată', ['Cu drag, tata', 'La mulți ani, tata']),
    b('Grandpa înseamnă...', 'Ce înseamnă grandpa?', 'bunicul', ['bunica', 'tata']),
    // mediu
    e('Happy Children’s Day! urăm...', 'Când urăm Happy Children’s Day?', 'de Ziua Copilului', ['de Anul Nou', 'de Paște'], 'Children înseamnă copii. Ziua Copilului este pe întâi iunie.'),
    e('Have fun! înseamnă...', 'Ce înseamnă Have fun?', 'Distrează-te!', ['Te iubesc!', 'Pe curând!'], 'Have fun înseamnă distrează-te, iar I love you înseamnă te iubesc.'),
    e('Care urare este scrisă corect?', null, 'Merry Christmas!', ['Merry Birthday!', 'Christmas Merry!'], 'Merry merge doar cu Christmas și stă la început.'),
    // de gândire
    e('Ana scrie o felicitare pentru tata. Cum se semnează jos?', null, 'Love, Ana', ['Love, Dad', 'Dear Ana'], 'Jos semnează cel care scrie felicitarea, după Love.'),
    e('În ce ordine scriem felicitarea?', null, 'Dear, urarea, Love', ['Love, urarea, Dear', 'urarea, Dear, Love'], 'Sus Dear și numele, la mijloc urarea, jos Love și semnătura.'),
  ];
}
