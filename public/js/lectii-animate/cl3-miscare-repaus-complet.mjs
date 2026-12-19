// Științe ale naturii, clasa a III-a (varianta Completă): Mișcare și repaus – reperul, mișcarea este relativă;
// traiectoria (dreaptă, curbă); distanța (cm, m, km; rigla, ruleta) și durata (ore, minute, secunde; ceasul,
// cronometrul); rapiditatea: același drum în mai puțin timp sau mai mult drum în același timp; viteza ca distanța
// parcursă într-o oră sau într-un minut (vitezometrul); exersăm: pescarul din barcă, drumul pe jos și cu bicicleta, trenul;
// capcanele (nimic nu e în repaus față de orice reper, cine merge mai mult nu e neapărat mai rapid, comparăm doar măsuri
// de același fel, mișcările foarte lente); aplicăm: cât durează drumul la bunici, de ce o mașină rapidă frânează greu.
// Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-miscare-repaus-complet', baza: 'cl3-miscare-repaus', titlu: 'Mișcare și repaus: distanță, durată, rapiditate', icon: '🚆', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-miscare-repaus'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['s1', '🚗', 'mașina'], ['s2', '🐦', 'pasărea'], ['s3', '☁️', 'norul'], ['s4', '🕐', 'acul ceasului']], 150, { m: 80 });
const REPER = [et('d1', 'REPERUL: corpul față de care comparăm', 312, 80, '#fde68a', 22), et('d2', 'MIȘCARE: își schimbă poziția față de reper', 312, 180, '#bbf7d0', 22), et('d3', 'REPAUS: nu își schimbă poziția față de reper', 312, 280, '#bfdbfe', 22)];
const TREN = [ob('tr', '🚆', '', 220, 140, 140), ob('c1', '🧒', 'tu', 170, 260, 54), ob('c2', '👧', 'colega', 270, 260, 54), ob('cp1', '🌳', '', 470, 110, 70), ob('cp2', '🌳', '', 560, 110, 70), et('r1', 'față de colegă: repaus', 480, 220, '#bfdbfe', 20), et('r2', 'față de copaci: mișcare', 480, 290, '#bbf7d0', 20), et('rel', 'mișcarea este relativă', 312, 365, '#fde68a', 22)];
const TRAIECT = [ob('bi', '🎳', 'bila: traiectorie dreaptă', 170, 130, 80), { k: 'ld', w: '━━━━━━', x: 170, y: 220, m: 30, c: '#2563eb' }, ob('mi', '🏀', 'mingea: traiectorie curbă', 454, 130, 80), { k: 'lc', w: '⌒', x: 454, y: 230, m: 90, c: '#2563eb' }, et('def', 'TRAIECTORIA: drumul descris de corp', 312, 340, '#fde68a', 22)];
const DISTANTA = [ob('ic', '📏', 'rigla, ruleta', 312, 90, 80), et('d1', 'DISTANȚA: lungimea drumului parcurs', 312, 200, '#bfdbfe', 22), et('d2', '1 m = 100 cm      1 km = 1000 m', 312, 270, '#bbf7d0', 24), et('d3', '1 km ≈ 10 terenuri de fotbal', 312, 340, '#f8fafc', 20)];
const DURATA = [ob('ic', '⏱️', 'ceasul, cronometrul', 312, 90, 80), et('d1', 'DURATA: cât timp ține mișcarea', 312, 200, '#bfdbfe', 22), et('d2', '1 h = 60 min      1 min = 60 s', 312, 270, '#bbf7d0', 24)];
const RAPID = [
  et('r1', 'Același drum, mai puțin timp → mai rapid', 312, 90, '#bbf7d0', 22),
  et('r2', 'Același timp, mai mult drum → mai rapid', 312, 170, '#bbf7d0', 22),
  et('v', 'VITEZA: drumul parcurs într-o oră, într-un minut', 312, 260, '#fde68a', 20),
  ob('vm', '🚘', 'vitezometrul: km pe oră', 312, 340, 50),
];
const BARCA = [ob('rau', '🌊', '', 312, 220, 150), ob('bc', '🛶', '', 312, 170, 90), ob('ps', '🎣', 'pescarul', 312, 100, 60), ob('mal', '🌳', 'malul', 560, 120, 70)];
const DRUM = [
  et('h1', 'Cine', 120, 60, '#bfdbfe', 24), et('h2', 'Distanța', 312, 60, '#bfdbfe', 24), et('h3', 'Durata', 504, 60, '#bfdbfe', 24),
  et('a1', '🚶 Ioana', 120, 130, '#f8fafc', 24), et('a2', '600 m', 312, 130, '#f8fafc', 24), et('a3', '10 min', 504, 130, '#f8fafc', 24),
  et('b1', '🚲 fratele', 120, 200, '#f8fafc', 24), et('b2', '600 m', 312, 200, '#f8fafc', 24), et('b3', '3 min', 504, 200, '#bbf7d0', 24),
];
const DRUM_CALC = { obiecte: DRUM, creta: ['Ioana: 600 : 10 = 60 m pe minut', 'fratele: 600 : 3 = 200 m pe minut'], cretaY: 290 };
const SOARE = [ob('ca', '🏠', 'casa', 140, 150, 80), ob('pm', '🌍', 'Pământul', 330, 150, 100), ob('so', '☀️', 'Soarele', 520, 150, 100), et('t', 'Față de Soare, casa se mișcă odată cu Pământul.', 312, 300, '#fde68a', 20)];
const BUNICI = { obiecte: [ob('ms', '🚗', '', 120, 100, 80), { k: 'dr', w: '━━━━━━━━━━━━', x: 330, y: 100, m: 30, c: '#64748b' }, ob('bn', '🏡', 'bunicii', 540, 100, 80), et('dt', '180 km, 60 km pe oră', 312, 190, '#bfdbfe', 24)], creta: ['180 : 60 = 3 ore'], cretaY: 290 };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. În jurul nostru se mișcă mașini, păsări, nori și chiar acele ceasului. Azi învățăm să spunem precis dacă un corp se mișcă, cât drum face, cât timp îi ia și cât de rapid este.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Dar de ce ne trebuie atâtea măsurători? Văd cu ochii mei dacă ceva se mișcă!' },
  { c: 'B', poza: 'arata', t: 'Uneori ochii ne păcălesc, vei vedea. Iar măsurătorile ne folosesc zilnic: să știm când ajungem la bunici, cine câștigă o cursă sau cât de repede are voie o mașină să meargă pe stradă.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca să spunem dacă un corp se mișcă, îl comparăm cu alt corp, ales de noi, numit reper. Un corp este în mișcare dacă își schimbă poziția față de reper. Este în repaus dacă nu și-o schimbă.', s: { obiecte: REPER } },
  { c: 'B', poza: 'arata', t: 'Stai în tren, pe scaun. Față de colega de lângă tine, ești în repaus. Față de copacii de afară, ești în mișcare. Răspunsul depinde de reper: spunem că mișcarea este relativă.', s: { obiecte: TREN } },
  { c: 'B', q: { text: 'Un pasager doarme în trenul care merge. Față de gară, pasagerul este:', var: ['în mișcare', 'în repaus'], corect: 'în mișcare', bine: 'Bravo! Chiar dacă doarme, pasagerul se îndepărtează de gară odată cu trenul.', rau: 'Pasagerul stă pe scaun, dar trenul îl duce departe de gară. Față de gară, își schimbă poziția: e în mișcare.' }, s: { obiecte: TREN } },
  { c: 'B', poza: 'arata', t: 'Drumul pe care îl desenează un corp când se mișcă se numește traiectorie. O bilă care se rostogolește drept are o traiectorie dreaptă. Mingea aruncată la coș urcă și apoi coboară: are o traiectorie curbă.', s: { obiecte: TRAIECT } },
  { c: 'B', q: { text: 'Ce traiectorie are o minge aruncată la coș?', var: ['curbă', 'dreaptă', 'în zigzag'], corect: 'curbă', bine: 'Corect! Mingea urcă, apoi coboară, desenând o linie curbă.', rau: 'Mingea urcă și apoi coboară spre coș. Drumul ei este o linie curbă.' }, s: { obiecte: TRAIECT } },
  { c: 'B', poza: 'arata', t: 'Lungimea drumului parcurs se numește distanță. Distanțele mici le măsurăm cu rigla sau cu ruleta, în centimetri și metri. Pe cele mari le măsurăm în kilometri. Un kilometru are o mie de metri, cam cât zece terenuri de fotbal puse cap la cap.', s: { obiecte: DISTANTA } },
  { c: 'B', poza: 'arata', t: 'Timpul cât ține o mișcare se numește durată. O măsurăm cu ceasul sau cu cronometrul. O oră are șaizeci de minute, iar un minut are șaizeci de secunde.', s: { obiecte: DURATA } },
  { c: 'B', q: { text: 'Câte secunde are un minut?', var: [60, 100, 30], corect: 60, bine: 'Bravo! Un minut are șaizeci de secunde, iar o oră are șaizeci de minute.', rau: 'Un minut are șaizeci de secunde. Și o oră are tot șaizeci, dar de minute.' }, s: { obiecte: DURATA } },
  { c: 'B', poza: 'arata', t: 'Rapiditatea ne spune cât de repede se mișcă un corp. Dacă două corpuri parcurg aceeași distanță, mai rapid este cel care are nevoie de mai puțin timp. Dacă se mișcă același timp, mai rapid este cel care parcurge o distanță mai mare.', s: { obiecte: RAPID.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Ca să comparăm ușor, aflăm ce distanță parcurge corpul într-o oră sau într-un minut. Aceasta se numește viteză. O mașină care merge cu cincizeci de kilometri pe oră face cincizeci de kilometri într-o oră. Viteza mașinii se citește pe vitezometru.', s: { obiecte: RAPID } },
  { c: 'B', q: { text: 'O mașină merge cu 60 de kilometri pe oră. Câți kilometri parcurge într-o oră?', rostit: 'O mașină merge cu șaizeci de kilometri pe oră. Câți kilometri parcurge într-o oră?', var: [60, 30, 120], corect: 60, bine: 'Corect! Șaizeci de kilometri pe oră înseamnă exact atât: șaizeci de kilometri în fiecare oră.', rau: 'Viteza ne spune drumul făcut într-o oră. Șaizeci de kilometri pe oră înseamnă șaizeci de kilometri într-o oră.' }, s: { obiecte: RAPID } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum judeci tu. Pe un râu plutește o barcă, iar în ea stă un pescar. Malul rămâne pe loc. Ce poți spune despre pescar?', s: { obiecte: BARCA } },
  { c: 'C', poza: 'gandeste', t: 'Față de barcă, pescarul este în repaus, pentru că stă în ea. Față de mal, e în mișcare, pentru că se îndepărtează odată cu barca.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai ales reperul înainte să răspunzi. Acum o comparație: Ioana merge pe jos până la parc, șase sute de metri, în zece minute. Fratele ei face același drum cu bicicleta în trei minute.', s: { obiecte: DRUM } },
  { c: 'C', poza: 'gandeste', t: 'Aceeași distanță, iar fratele are nevoie de mai puțin timp. Deci el este mai rapid.' },
  { c: 'B', poza: 'arata', t: 'Corect! Putem afla și cât parcurge fiecare într-un minut. Ioana: șase sute împărțit la zece fac șaizeci de metri pe minut. Fratele: șase sute împărțit la trei fac două sute de metri pe minut.', s: DRUM_CALC },
  { c: 'B', q: { text: 'Un tren parcurge 240 km în 3 ore, mereu la fel de repede. Câți kilometri parcurge într-o oră?', rostit: 'Un tren parcurge două sute patruzeci de kilometri în trei ore, mereu la fel de repede. Câți kilometri parcurge într-o oră?', var: [80, 60, 120], corect: 80, bine: 'Bravo! Două sute patruzeci împărțit la trei fac optzeci. Trenul merge cu optzeci de kilometri pe oră.', rau: 'Împărțim drumul la numărul de ore: două sute patruzeci împărțit la trei fac optzeci de kilometri.' }, s: { obiecte: [], creta: ['240 km în 3 ore', '240 : 3 = ?'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nimic nu este în repaus față de orice reper. Casa ta stă pe loc față de stradă. Dar Pământul se învârte și înconjoară Soarele, iar casa se mișcă odată cu el. Față de Soare, și casa, și tu sunteți mereu în mișcare.', s: { obiecte: SOARE, creta: [] } },
  { c: 'B', q: { text: 'Față de Soare, o casă este:', var: ['în mișcare', 'în repaus'], corect: 'în mișcare', bine: 'Bravo! Casa se mișcă odată cu Pământul, care se învârte și înconjoară Soarele.', rau: 'Față de stradă casa e în repaus, dar față de Soare se mișcă odată cu Pământul.' }, s: { obiecte: SOARE } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cine a mers mai mult nu e neapărat mai rapid. Un biciclist care pedalează cinci ore poate face mai mult drum decât o mașină care merge doar zece minute. Ca să comparăm corect, ne uităm și la distanță, și la timp.', s: { obiecte: [ob('bi', '🚴', '5 ore: 75 km', 200, 150, 100), ob('ms', '🚗', '10 minute: 10 km', 424, 150, 100), et('t', 'Mașina e mai rapidă, deși a mers mai puțin!', 312, 300, '#fde68a', 22)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: comparăm doar măsuri de același fel. Ana termină cursa într-un minut, iar Dan aceeași cursă în cincizeci de secunde. Mai întâi transformăm: un minut are șaizeci de secunde. Deci Dan, cu cincizeci de secunde, este mai rapid.', s: { obiecte: [], creta: ['Ana: 1 min = 60 s', 'Dan: 50 s', '50 s mai puțin decât 60 s'], cretaY: 120 } },
  { c: 'B', q: { text: 'Aceeași cursă: Mihai termină în 1 minut și 10 secunde, Sara în 65 de secunde. Cine e mai rapid?', rostit: 'Aceeași cursă: Mihai termină într-un minut și zece secunde, iar Sara în șaizeci și cinci de secunde. Cine este mai rapid?', var: ['Sara', 'Mihai', 'sunt la fel'], corect: 'Sara', bine: 'Corect! Un minut și zece secunde înseamnă șaptezeci de secunde. Sara are nevoie de mai puțin timp.', rau: 'Transformă întâi: un minut și zece secunde fac șaptezeci de secunde. Șaizeci și cinci e mai puțin, deci Sara e mai rapidă.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: unele mișcări sunt atât de lente încât par repaus. Acul orelor, umbra unui copac sau un melc se mișcă, dar observăm asta doar dacă așteptăm și comparăm cu un reper.', s: { creta: [], obiecte: rand([['l1', '🕐', 'acul orelor'], ['l2', '🌳', 'umbra'], ['l3', '🐌', 'melcul']], 150, { m: 90 }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă de drum. Familia lui Andrei pleacă la bunici. Drumul are o sută optzeci de kilometri, iar mașina merge cu șaizeci de kilometri pe oră. Cât durează călătoria?', s: { obiecte: BUNICI.obiecte } },
  { c: 'C', poza: 'gandeste', t: 'În fiecare oră face șaizeci de kilometri. O sută optzeci împărțit la șaizeci fac trei. Călătoria durează trei ore!', s: BUNICI },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Dacă pleacă la ora nouă, ajung la ora douăsprezece. Pe drum, șoferul respectă viteza scrisă pe indicatoare. O mașină rapidă are nevoie de o distanță mai mare ca să se oprească.' },
  { c: 'B', q: { text: 'De ce este periculoasă o mașină rapidă lângă trecerea de pietoni?', var: ['se oprește mai greu', 'face mai mult zgomot', 'este mai mare'], corect: 'se oprește mai greu', bine: 'Corect! Cu cât merge mai repede, cu atât mașina are nevoie de mai mult drum ca să frâneze. De aceea traversăm doar când mașinile au oprit.', rau: 'O mașină rapidă nu se poate opri pe loc: îi trebuie o distanță mai mare. De aceea traversăm doar când mașinile au oprit.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Aleg un reper, măsor distanța și durata, apoi compar cine e mai rapid.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum descriem o mișcare.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Mișcare și repaus', randuri: ['Reperul este corpul față de care comparăm. Mișcarea este relativă.', 'Mișcare: corpul își schimbă poziția față de reper. Repaus: nu și-o schimbă.', 'Traiectoria este drumul descris de corp: dreaptă sau curbă.', 'Distanța: în metri și kilometri. Durata: în ore, minute și secunde.', 'Mai rapid: același drum în mai puțin timp. Viteza: drumul făcut într-o oră.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Mișcarea se judecă față de un reper. Mai rapid este cel care face același drum în mai puțin timp.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește drumul descris de un corp în mișcare?', null, 'traiectorie', ['durată', 'reper'], 'Traiectoria este drumul pe care îl desenează corpul când se mișcă.'),
    b('Câte minute are o oră?', null, 60, [100, 30], 'O oră are șaizeci de minute, iar un minut are șaizeci de secunde.'),
    b('Ce arată viteza unei mașini?', null, 'vitezometrul', ['cronometrul', 'termometrul'], 'Vitezometrul din mașină arată câți kilometri pe oră face mașina.'),
    // mediu
    e('Un copil stă pe calul unui carusel care se învârte. Față de calul vecin este:', null, 'în repaus', ['în mișcare'], 'Copilul și calul vecin se învârt împreună, deci poziția lui față de cal nu se schimbă.'),
    e('Un biciclist face 30 km în 2 ore, mereu la fel. Câți kilometri face într-o oră?', 'Un biciclist face treizeci de kilometri în două ore, mereu la fel de repede. Câți kilometri face într-o oră?', 15, [60, 28], 'Împărțim drumul la numărul de ore: treizeci împărțit la doi fac cincisprezece.'),
    e('Aceeași distanță: Vlad o aleargă în 2 minute, Ilinca în 100 de secunde. Cine e mai rapid?', 'Aceeași distanță: Vlad o aleargă în două minute, iar Ilinca în exact o sută de secunde. Cine este mai rapid?', 'Ilinca', ['Vlad', 'sunt la fel'], 'Transformă întâi: două minute fac o sută douăzeci de secunde. Ilinca are nevoie de mai puțin timp.'),
    // de gândire
    e('Un autobuz merge 3 ore cu 50 de kilometri pe oră. Câți kilometri parcurge?', 'Un autobuz merge trei ore cu cincizeci de kilometri pe oră. Câți kilometri parcurge?', 150, [53, 100], 'În fiecare oră face cincizeci de kilometri. Trei ori cincizeci fac o sută cincizeci.'),
    e('Două mașini merg o oră. Prima parcurge 70 km, a doua 90 km. Care e mai rapidă?', 'Două mașini merg o oră. Prima parcurge șaptezeci de kilometri, iar a doua nouăzeci de kilometri. Care este mai rapidă?', 'a doua', ['prima', 'sunt la fel'], 'În același timp, mai rapidă este mașina care parcurge o distanță mai mare.'),
  ];
}
