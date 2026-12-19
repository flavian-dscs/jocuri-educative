// Educație fizică, clasa a II-a (varianta Completă): parcursul aplicativ, pe larg – ce este un parcurs aplicativ
// (stații cu mișcări folositoare în viață); regula sălii (aparate verificate, saltele, profesorul lângă noi,
// încălzirea); echilibrul pe bancă (pe vârfuri, genunchii sus, întoarcerea; punctul fix, brațele lateral);
// escaladarea lăzii pe pași și aterizarea cu genunchii îndoiți; cățărarea pe scara fixă (prinderea cu toată palma,
// regula celor trei puncte de sprijin, urcăm doar cât arată profesorul, coborâm cu fața spre scară); tracțiunea și
// împingerea (definiții, banca, perechile, Stop); exersăm cu corecturi; capcane (graba la rând, prinderea cu vârful
// degetelor, săritura cu genunchii întinși, mobila și ușile acasă; oprirea la durere, colegul căzut nu se mută);
// aplicăm: copiii împărțiți la stații (numărare pe grupe de câte cinci, împărțire), ordinea la parcurs și un
// mini-parcurs sigur acasă, fără aparate. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-parcurs-aplicativ-complet', baza: 'cl2-sport-parcurs-aplicativ', titlu: 'Parcursul aplicativ: tragem și împingem', icon: '🧗', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['2-educatie-fizica-parcurs-aplicativ'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
// obiecte de numărat, în grupe de câte 5: după al cincilea lăsăm un spațiu mai mare
const grupe = (p, e, n, y, m = 40) => {
  const pas = m + 10, gol = 30;
  const lat = n * pas - 10 + Math.floor((n - 1) / 5) * gol;
  return Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, m, y, x: Math.round(312 - lat / 2 + m / 2 + i * pas + Math.floor(i / 5) * gol) }));
};

const STATII = rand([['ech', '🤸', 'echilibru'], ['esc', '📦', 'escaladare'], ['cat', '🪜', 'cățărare'], ['tra', '💪', 'tragem, împingem']], 170, { m: 80 });
const SALA = rand([['sala', '🏫', 'doar la sală'], ['salt', '🟦', 'saltele'], ['prof', '🧑‍🏫', 'profesorul lângă noi'], ['inc', '🔥', 'întâi încălzirea']], 170, { m: 70 });
const ECHILIBRU = coloanaCuv([['e1', 'Pe vârfuri'], ['e2', 'Cu genunchii sus'], ['e3', 'Cu întoarcere la capăt']], 110, { m: 26 }, 80);
const LADA = coloanaCuv([['l1', '1. palmele pe ladă'], ['l2', '2. urc cu un genunchi'], ['l3', '3. aduc celălalt picior'], ['l4', '4. cobor pe saltea, genunchii îndoiți']], 80, { m: 23, bg: '#bbf7d0' }, 75);
const TREI = coloanaCuv([['t1', 'Două mâini și un picior'], ['t2', 'sau'], ['t3', 'Două picioare și o mână']], 110, { m: 26 }, 80);
const TRAG = [et('tr', 'TRACȚIUNE: trag spre mine', 312, 110, '#e0f2fe', 26), et('im', 'ÎMPINGERE: depărtez de mine', 312, 230, '#fef9c3', 26)];
const GRESELI = coloanaCuv([['x1', '❌ ne grăbim și ne împingem la rând'], ['x2', '❌ prindem șipca doar cu vârful degetelor'], ['x3', '❌ sărim de pe ladă cu genunchii întinși'], ['x4', '❌ ne cățărăm pe mobilă sau pe garduri'], ['x5', '❌ ne atârnăm de uși']], 60, { m: 21, bg: '#fee2e2' }, 70);
const ACASA = rand([['fl', '🦩', 'într-un picior, lângă perete'], ['ln', '🚶', 'pe o linie, călcâi lângă vârf'], ['pp', '🙌', '5 împingeri la perete']], 170, { m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi trecem pe larg printr-un parcurs aplicativ. Parcursul aplicativ este un traseu cu mai multe stații, iar la fiecare stație facem o mișcare folositoare în viață.', s: { obiecte: STATII } },
  { c: 'C', poza: 'gandeste', t: 'Folositoare în viață? Cum adică?' },
  { c: 'B', poza: 'arata', t: 'Echilibrul ne ajută să mergem pe un drum cu pietre fără să cădem. Cu escaladarea trecem peste un obstacol, iar cățărarea ne ajută la scări. Tragem și împingem când deschidem o ușă grea sau mutăm un scaun.' },
  { c: 'B', poza: 'arata', t: 'Parcursul cu aparate se face doar la sală, pe aparate verificate de profesor, cu saltele dedesubt și cu profesorul lângă noi. Și, ca la orice oră de sport, începem cu încălzirea.', s: { obiecte: SALA } },
  { c: 'B', q: { text: 'Unde trecem prin parcursul cu ladă și scară fixă?', var: ['la sală, cu profesorul', 'acasă, pe dulap', 'în parc, singuri'], corect: 'la sală, cu profesorul', bine: 'Corect! La sală avem aparate verificate, saltele și profesorul lângă noi.', rau: 'Parcursul cu aparate îl facem doar la sală, cu saltele și cu profesorul lângă noi.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima stație: echilibrul. Pe banca de gimnastică mergem acum mai greu: pe vârfuri, cu genunchii sus sau cu o întoarcere la capătul băncii.', s: { obiecte: ECHILIBRU } },
  { c: 'B', poza: 'arata', t: 'Secretul echilibrului: privim un punct fix în față, nu la picioare. Brațele stau lateral, ca aripile unui avion. Mergem încet, pas cu pas.', s: { obiecte: [{ k: 'avion', e: '✈️', x: 200, y: 160, m: 100, l: 'brațele lateral' }, { k: 'ochi', e: '👀', l: 'un punct fix în față', x: 430, y: 160, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'A doua stație: escaladarea lăzii. Punem palmele pe ladă, urcăm cu un genunchi, apoi aducem și celălalt picior. Coborâm pe saltea și aterizăm pe ambele picioare, cu genunchii îndoiți.', s: { obiecte: LADA } },
  { c: 'B', q: { text: 'Cum aterizăm când coborâm de pe ladă?', var: ['cu genunchii îndoiți', 'cu genunchii întinși', 'cu capul înainte'], corect: 'cu genunchii îndoiți', bine: 'Bravo! Genunchii îndoiți fac aterizarea moale și ne feresc de lovituri.', rau: 'Aterizăm pe saltea, pe ambele picioare, cu genunchii îndoiți. Așa aterizarea e moale.' }, s: { obiecte: cu(LADA, 'l4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia stație: cățărarea pe scara fixă. Prindem șipca cu toată palma, cu degetele în jurul ei. Și folosim regula celor trei puncte de sprijin.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Pe scară avem mereu trei puncte de sprijin: două mâini și un picior, sau două picioare și o mână. De aceea mutăm o singură mână sau un singur picior odată.', s: { obiecte: cu(TREI, ['t1', 't3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Urcăm doar până unde ne arată profesorul. Coborâm tot cu fața spre scară, încet, șipcă cu șipcă. De pe scară nu sărim niciodată.', s: { obiecte: [{ k: 'sc', e: '🪜', m: 130, x: 220, y: 170 }, et('cob', 'cobor cu fața spre scară', 440, 170, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Câte puncte de sprijin păstrăm mereu pe scara fixă?', var: ['trei', 'unul', 'niciunul'], corect: 'trei', bine: 'Bravo! Mutăm doar o mână sau un picior odată, iar celelalte trei ne țin.', rau: 'Păstrăm mereu trei puncte de sprijin: două mâini și un picior, sau două picioare și o mână.' } },
  { c: 'B', poza: 'arata', t: 'A patra stație: tracțiunea și împingerea. Tracțiunea înseamnă să tragem ceva spre noi. Culcați cu burta pe banca de gimnastică, ne tragem înainte cu brațele.', s: { obiecte: cu(TRAG, 'tr', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Împingerea înseamnă să depărtăm ceva de noi. În perechi, palmă în palmă, ne împingem ușor, doar la semnalul profesorului. Când partenerul spune Stop, ne oprim imediat.', s: { obiecte: cu(TRAG, 'im', { lumina: true }) } },
  { c: 'B', q: { text: 'Ne tragem cu brațele pe bancă. Ce mișcare este?', var: ['tracțiune', 'împingere', 'săritură'], corect: 'tracțiune', bine: 'Corect! Brațele trag corpul înainte, pe bancă. Asta e tracțiunea.', rau: 'Când tragem ceva spre noi, mișcarea se numește tracțiune. Împingerea depărtează.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Matei urcă pe scara fixă și mută ambele mâini deodată. Ce îi spui?', s: { obiecte: [{ k: 'mt', e: '🧗', m: 110, x: 210, y: 170, l: 'Matei' }, et('gr', 'mută ambele mâini deodată', 440, 170, '#fee2e2', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Să mute doar o mână odată, ca să-i rămână trei puncte de sprijin!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! O mână rămâne mereu prinsă de scară. Iar profesorul stă lângă scară, cu saltelele dedesubt.', s: { obiecte: [{ k: 'mt', e: '🧗', m: 110, x: 210, y: 170, l: 'Matei' }, et('gr', 'o singură mână odată', 440, 170, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'arata', t: 'Încă una. Ioana merge pe bancă și se uită la picioare. Se clatină. Ce o ajută?', s: { obiecte: [{ k: 'io', e: '🚶', m: 100, x: 210, y: 150, l: 'Ioana' }, et('banca', 'banca de gimnastică', 210, 260, '#d6c4a8', 20), et('gi', 'privește la picioare', 450, 160, '#fee2e2', 22)] } },
  { c: 'C', poza: 'bucuros', t: 'Să privească un punct fix în față și să țină brațele lateral!', s: { obiecte: [{ k: 'io', e: '🚶', m: 100, x: 210, y: 150, l: 'Ioana' }, et('banca', 'banca de gimnastică', 210, 260, '#d6c4a8', 20), et('gi', 'privește un punct fix', 450, 160, '#bbf7d0', 22)] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: ne grăbim și ne împingem la rând. A doua: prindem șipca doar cu vârful degetelor, iar mâna alunecă. Prindem cu toată palma.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: sărim de pe ladă cu genunchii întinși. A patra și a cincea: acasă ne cățărăm pe mobilă sau ne atârnăm de uși. Mobila se poate răsturna peste noi. Cățărarea se face doar la sală, cu profesorul.', s: { obiecte: cu(GRESELI, ['x3', 'x4', 'x5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Vrei să exersezi cățărarea. Ce faci?', var: ['aștept ora de sport', 'urc pe dulap', 'mă atârn de ușă'], corect: 'aștept ora de sport', bine: 'Bravo! La sală ai scara fixă, saltele și profesorul lângă tine.', rau: 'Acasă nu ne cățărăm pe mobilă și nu ne atârnăm de uși. Așteptăm ora de sport, la sală.' } },
  { c: 'B', poza: 'arata', t: 'Și încă ceva. Dacă ne doare ceva sau ni se învârte capul pe un aparat, ne oprim, coborâm încet și îi spunem imediat profesorului. Dacă un coleg cade și nu se ridică, nu-l mutăm: anunțăm imediat un adult.', s: { obiecte: rand([['st', '✋', 'mă opresc'], ['cb', '⬇️', 'cobor încet'], ['sp', '🧑‍🏫', 'spun unui adult']], 170, { m: 80 }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm. La sală sunt doisprezece copii și patru stații. Profesorul îi împarte în mod egal la stații. Numără copiii pe grupe de câte cinci.', s: { obiecte: grupe('cp', '🧒', 12, 130, 36), creta: ['12 copii, 4 stații', 'câți copii la o stație?'], cretaY: 250 } },
  { c: 'B', q: { text: '12 : 4 = ?', rostit: 'Doisprezece copii, împărțiți în mod egal la patru stații. Câți copii sunt la fiecare stație?', var: [3, 4, 8], corect: 3, bine: 'Bravo! Doisprezece împărțit la patru fac trei. La fiecare stație lucrează trei copii, pe rând.', rau: 'Împărțim: doisprezece împărțit la patru fac trei, pentru că trei ori patru fac doisprezece.' } },
  { c: 'B', poza: 'arata', t: 'La stație lucrăm pe rând. Următorul copil pornește doar la semnal, iar cine a terminat se întoarce pe lângă traseu, nu prin el.', s: { obiecte: STATII, creta: [] } },
  { c: 'B', q: { text: 'Colegul din față n-a terminat stația. Ce faci?', var: ['aștept semnalul', 'îl împing', 'îl depășesc'], corect: 'aștept semnalul', bine: 'Corect! Pornești doar la semnal, când stația e liberă.', rau: 'Nu împingem și nu depășim. Așteptăm semnalul, până când stația e liberă.' } },
  { c: 'B', poza: 'bucuros', t: 'Acasă îți faci un mini-parcurs sigur, fără aparate. Stai într-un picior lângă un perete, cât numeri până la zece. Mergi pe o linie dreaptă, cu călcâiul lângă vârful celuilalt picior. Apoi faci cinci împingeri la un perete liber.', s: { obiecte: ACASA } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile parcursului aplicativ.', s: { obiecte: [], card: { titlu: '⭐ Parcursul aplicativ', randuri: ['Doar la sală, cu saltele și cu profesorul', 'Echilibru: privesc un punct fix', 'Scara fixă: 3 puncte de sprijin', 'Tracțiune: trag. Împingere: împing.', 'Pe rând, la semnal, fără grabă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pe bancă privim un punct fix. De pe ladă aterizăm cu genunchii îndoiți. Pe scara fixă păstrăm trei puncte de sprijin și urcăm doar la sală, cu profesorul. Tracțiune înseamnă să tragem, împingere înseamnă să împingem.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Pe banca de gimnastică privim...', null, 'un punct fix în față', ['la picioare', 'în tavan']),
    b('Ne cățărăm pe scara fixă doar...', null, 'la sală, cu profesorul', ['pe dulap', 'pe ușă']),
    b('Tragem ceva spre noi. Mișcarea se numește...', null, 'tracțiune', ['împingere', 'săritură'], 'Tracțiunea aduce spre noi, împingerea depărtează de noi.'),
    // mediu
    e('📦 De pe ladă coborâm pe saltea cu genunchii...', 'De pe ladă coborâm pe saltea. Cum ținem genunchii?', 'îndoiți', ['întinși', 'țepeni'], 'Genunchii îndoiți fac aterizarea moale.'),
    e('🪜 Pe scara fixă coborâm cu fața...', 'Pe scara fixă, cum coborâm?', 'spre scară', ['spre colegi', 'spre ușă'], 'Coborâm încet, cu fața spre scară, șipcă cu șipcă.'),
    e('Un traseu cu stații și mișcări folositoare în viață se numește...', null, 'parcurs aplicativ', ['joc de masă', 'dans'], 'Parcursul aplicativ are stații: echilibru, escaladare, cățărare, tracțiune și împingere.'),
    // de gândire
    e('Acasă exersăm echilibrul...', null, 'lângă un perete', ['pe un scaun', 'pe pervaz'], 'Acasă facem doar exerciții sigure, fără aparate: echilibrul îl exersăm lângă un perete.'),
    e('🧒 20 de copii, 5 stații, în mod egal. Câți copii la o stație?', 'Douăzeci de copii, cinci stații, împărțiți în mod egal. Câți copii sunt la o stație?', 4, [5, 15], 'Împărțim: douăzeci împărțit la cinci.'),
  ];
}
