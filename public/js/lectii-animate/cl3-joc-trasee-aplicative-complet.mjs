// Joc și mișcare, clasa a III-a (varianta Completă): trasee aplicative – deprinderile utilitar-aplicative (folositoare
// în viața de zi cu zi); tracțiunea (aducem spre noi) și împingerea (îndepărtăm de noi); cățărarea și coborârea cu
// fața spre aparat și regula celor trei puncte de sprijin; Roaba în perechi (ținut de genunchi); alternarea
// eforturilor între stații; traseul în circuit, pe grupe (calculul duratei, cu schimbările); ștafeta cu eforturi
// diferite și regula stației; capcane (aparatul fără profesor, coborârea cu capul înainte, frânghia înfășurată,
// colegul scăpat la Roaba, graba); aplicăm: grupe formate prin numărare și un punctaj de clasă în care siguranța
// contează. Doar la sală, pe saltele, cu profesorul de față. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-joc-trasee-aplicative-complet', baza: 'cl3-joc-trasee-aplicative', titlu: 'Trasee aplicative: Derdelușul și Toboganul', icon: '🛷', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-joc-miscare-trasee-aplicative'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const STATII = rand([['d', '🛷', 'Derdelușul'], ['t', '🛝', 'Toboganul'], ['m', '⚫', 'mingea medicinală'], ['f', '🪢', 'frânghia']], 170, { m: 80 });
const VIATA = rand([['usa', '🚪', 'tragem o ușă'], ['car', '🛒', 'împingem un cărucior'], ['sc', '🪜', 'urcăm o scară']], 170, { m: 90 });
const TI = [
  et('tr', 'TRACȚIUNE: aduc spre mine', 312, 90, '#bbf7d0', 26),
  { k: 'etr', e: '🪢', m: 60, x: 312, y: 160 },
  et('imp', 'ÎMPINGERE: îndepărtez de mine', 312, 250, '#bfdbfe', 26),
  { k: 'eimp', e: '⚫', m: 60, x: 312, y: 320 },
];
const SPALIER = [
  { k: 'sp', w: '☰', c: '#a16207', m: 220, x: 220, y: 200, l: 'spalierul' },
  { k: 'om', e: '🧗', m: 80, x: 230, y: 190 },
  ...coloanaCuv([['p1', 'Mut un singur membru'], ['p2', 'Trei rămân prinse'], ['p3', 'Cobor cu fața spre aparat']], 110, { m: 22, bg: '#fef9c3' }, 80, 450),
  { k: 'saltea', w: 'SALTEA', box: true, bg: '#bfdbfe', m: 20, x: 220, y: 370 },
];
const ROABA = [
  { k: 'a', e: '🤸', m: 80, x: 250, y: 220, l: 'merge pe palme' },
  { k: 'b', e: '🧍', m: 90, x: 390, y: 200, l: 'ține de genunchi' },
  et('r1', 'Spatele drept', 160, 70, '#bbf7d0', 22),
  et('r2', 'Distanță scurtă', 464, 70, '#bbf7d0', 22),
];
const TRASEU = coloanaCuv([['s1', '1. Derdelușul: tracțiune, brațe'], ['s2', '2. Slalom în alergare: picioare'], ['s3', '3. Roaba: împingere, brațe'], ['s4', '4. Mers pe bancă: echilibru'], ['s5', '5. Toboganul: cățărare și coborâre']], 70, { m: 22 }, 66);
const CIRCUIT = [
  ...[['g1', 'Stația 1', 312, 70], ['g2', 'Stația 2', 520, 160], ['g3', 'Stația 3', 450, 320], ['g4', 'Stația 4', 174, 320], ['g5', 'Stația 5', 104, 160]].map(([k, w, x, y]) => et(k, w, x, y, '#fef3c7', 20)),
  { k: 'sens', e: '🔁', m: 70, x: 312, y: 200, l: 'la fluier, toți mai departe' },
];
const STAFETA = [
  ...[0, 1, 2].map((i) => ({ k: `e${i}`, e: i === 1 ? '👧' : '🧒', m: 44, x: 50, y: 140 + i * 60 })),
  et('c1', 'târâre pe sub coardă', 210, 110, '#bbf7d0', 18),
  et('c2', 'împing mingea cu ambele palme', 430, 200, '#bfdbfe', 18),
  et('c3', 'alerg înapoi și bat palma', 250, 300, '#fde68a', 18),
  { k: 'mm', e: '⚫', m: 40, x: 560, y: 200 },
];
const GRESELI = coloanaCuv([['x1', '❌ urc pe aparat fără profesor'], ['x2', '❌ cobor pe tobogan cu capul înainte'], ['x3', '❌ înfășor frânghia pe mână'], ['x4', '❌ las brusc picioarele colegului'], ['x5', '❌ mă grăbesc și împing colegul']], 70, { m: 22, bg: '#fee2e2' }, 66);
const PUNCT = coloanaCuv([['u1', 'Stație făcută corect: 2 puncte'], ['u2', 'Greșeală de siguranță: minus 3 puncte']], 90, { m: 24, bg: '#f1f5f9' }, 70);
const REZ = [
  ...PUNCT,
  et('v', 'Verzii: 5 stații corecte, 1 greșeală de siguranță', 312, 240, '#bbf7d0', 20),
  et('g', 'Galbenii: 4 stații corecte, nicio greșeală de siguranță', 312, 300, '#fef08a', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja Derdelușul, Toboganul, mingea medicinală și frânghia. Azi aflăm ce este o deprindere utilitar-aplicativă, cum alternăm stațiile grele cu cele ușoare și cum organizăm un traseu pe grupe, corect pentru toți.', s: { obiecte: STATII } },
  { c: 'C', poza: 'gandeste', t: 'Utilitar-aplicativă? Sună complicat!' },
  { c: 'B', poza: 'arata', t: 'Înseamnă o mișcare folositoare în viața de zi cu zi. Tragem o ușă grea, împingem un cărucior, urcăm pe o scară. La sală le exersăm în joc, ca să le facem ușor și în siguranță oriunde.', s: { obiecte: VIATA } },
  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Tracțiunea înseamnă să aducem ceva spre noi sau să ne tragem corpul spre un loc de prindere. Împingerea e invers: îndepărtăm ceva de noi sau ne împingem corpul de la un sprijin. Adesea lucrează împreună: la frânghie, brațele trag, iar picioarele împing în podea.', s: { obiecte: TI } },
  { c: 'B', q: { text: 'Deschizi o ușă trăgând de clanță. Ce deprindere folosești?', var: ['tracțiunea', 'împingerea', 'cățărarea'], corect: 'tracțiunea', bine: 'Corect! Aduci ușa spre tine, deci folosești tracțiunea.', rau: 'Când aducem ceva spre noi, folosim tracțiunea. Împingerea îndepărtează.' } },
  { c: 'B', poza: 'arata', t: 'Cățărarea înseamnă să urcăm folosind și mâinile, și picioarele, de exemplu pe spalier sau pe banca înclinată. Coborârea se face la fel de atent, cu fața spre aparat, pas cu pas, până pe saltea.', s: { obiecte: SPALIER } },
  { c: 'B', poza: 'arata', t: 'Regula celor trei puncte de sprijin: când urcăm sau coborâm, mutăm un singur membru odată. Celelalte trei rămân prinse: două mâini și un picior, sau două picioare și o mână. Pe spalier urcăm doar cu profesorul lângă noi.', s: { obiecte: cu(SPALIER, ['p1', 'p2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe spalier, câte mâini sau picioare mutăm deodată?', var: ['una singură', 'două', 'toate patru'], corect: 'una singură', bine: 'Bravo! Mutăm doar o mână sau doar un picior, iar celelalte trei ne țin în siguranță.', rau: 'Mutăm câte un singur membru. Trei puncte de sprijin rămân mereu prinse.' } },
  { c: 'B', poza: 'arata', t: 'O stație nouă: Roaba, în perechi. Un copil se sprijină pe palme, cu corpul întins, iar colegul îl ține de genunchi, nu de glezne. Cel din față merge pe palme, cu spatele drept, pe o distanță scurtă.', s: { obiecte: ROABA } },
  { c: 'B', poza: 'arata', t: 'Roaba e o împingere: la fiecare pas, brațele împing corpul de la podea. Ritmul îl dă cel care merge pe palme, iar colegul din spate îl urmează încet. La Stop, colegul îi lasă picioarele jos, încet.', s: { obiecte: cu(ROABA, 'a', { lumina: true }) } },
  { c: 'B', q: { text: 'La Roaba, de unde îl ține colegul?', var: ['de genunchi', 'de glezne', 'de mâini'], corect: 'de genunchi', bine: 'Corect! Ținut de genunchi, corpul stă drept, iar spatele nu se arcuiește.', rau: 'Colegul ne ține de genunchi. Ținut de glezne, spatele se arcuiește și brațele obosesc prea tare.' } },
  { c: 'B', poza: 'arata', t: 'Un traseu bun alternează eforturile. După o stație grea pentru brațe urmează una pentru picioare sau una de echilibru. Așa mușchii se odihnesc pe rând, iar noi nu ne epuizăm.', s: { obiecte: TRASEU } },
  { c: 'B', q: { text: 'Ce urmează, de obicei, după o stație grea pentru brațe?', var: ['una pentru picioare', 'tot una de brațe', 'trei de brațe'], corect: 'una pentru picioare', bine: 'Bravo! Alternăm: brațele se odihnesc cât lucrează picioarele.', rau: 'Alternăm eforturile. După brațe vine o stație pentru picioare sau una de echilibru.' }, s: { obiecte: cu(TRASEU, ['s1', 's2'], { lumina: true }) } },
  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Traseul îl facem în circuit: fiecare grupă pornește de la altă stație, iar la fiecare fluier trecem toți la stația de alături, în același sens. Avem cinci stații și stăm câte două minute la fiecare. Încearcă tu: câte minute lucrăm?', s: { obiecte: CIRCUIT, creta: ['5 stații × 2 minute = ?'], cretaY: 200 } },
  { c: 'C', poza: 'gandeste', t: 'Cinci ori doi fac zece. Zece minute de lucru!', s: { obiecte: CIRCUIT, creta: ['5 stații × 2 minute = 10 minute'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Corect. Mai adăugăm câte un minut la fiecare schimbare de stație, ca să bem apă și să ne așezăm. Cele cinci stații au între ele patru schimbări.', s: { obiecte: [], creta: ['5 × 2 = 10 minute de lucru', '4 schimbări × 1 minut = 4 minute', '10 + 4 = ?'], cretaY: 130 } },
  { c: 'B', q: { text: 'Cât durează tot traseul, cu schimbările?', rostit: 'Zece minute de lucru și patru minute pentru schimbări. Cât durează tot traseul?', var: [14, 10, 15], corect: 14, bine: 'Corect! Zece plus patru fac paisprezece minute.', rau: 'Adunăm: zece minute de lucru plus patru minute de schimbări fac paisprezece minute.' } },
  { c: 'B', poza: 'arata', t: 'Acum o ștafetă cu eforturi diferite. Fiecare copil se târăște pe sub o coardă joasă, împinge mingea medicinală cu ambele palme până la linie, aleargă înapoi și bate palma cu următorul.', s: { obiecte: STAFETA, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Pot să împing mingea cu piciorul, ca să merg mai repede?' },
  { c: 'B', poza: 'arata', t: 'Nu, regula stației spune: cu ambele palme. Dacă schimbăm mișcarea, nu mai exersăm împingerea și nu mai e corect față de celelalte echipe. Cine greșește o stație o reia, iar colegii nu se ceartă cu el.', s: { obiecte: cu(STAFETA, 'c2', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg din echipa ta a sărit peste o stație. Ce e cinstit?', var: ['o reia', 'nu spunem nimic', 'îl certăm'], corect: 'o reia', bine: 'Bravo! Stația sărită se reia. O victorie cinstită are toate stațiile făcute.', rau: 'Cinstit e ca stația sărită să fie reluată, fără ceartă. Altfel echipa câștigă pe nedrept.' } },
  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: urcăm pe spalier sau pe ladă fără profesorul lângă noi. A doua: coborâm pe tobogan cu capul înainte. Amândouă pot duce la căzături grele.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Alte două: înfășurăm frânghia pe mână, iar ea ne strânge degetele. Sau îi dăm drumul brusc colegului de la Roaba, iar el cade cu fața în jos.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'La Roaba, colegul tău obosește. Ce faci?', var: ['îi las încet picioarele', 'îi dau drumul repede', 'îl trag înainte'], corect: 'îi las încet picioarele', bine: 'Corect! Îi lași picioarele jos încet, iar el se odihnește în siguranță.', rau: 'Nu îi dăm drumul brusc. Îi lăsăm picioarele jos încet, ca să nu cadă.' } },
  { c: 'B', poza: 'arata', t: 'Ultima: graba. Ca să câștigăm, împingem colegul din față sau urcăm pe tobogan înainte să coboare el. Așteptăm până când cel din față a ajuns pe saltea. Siguranța vine înaintea vitezei.', s: { obiecte: cu(GRESELI, 'x5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă te dor mâinile, amețești sau nu-ți mai ajunge aerul, te oprești și îi spui profesorului. Durerea e un semnal al corpului, nu o slăbiciune. Între stații bem apă.', s: { obiecte: [{ k: 'stop', e: '🛑', m: 100, x: 312, y: 160, l: 'mă opresc și spun unui adult' }] } },
  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Să organizăm traseul clasei. Suntem douăzeci și cinci de copii și avem cinci stații. Formăm grupele prin numărare: unu, doi, trei, patru, cinci. Toți cei cu același număr formează o grupă.', s: { obiecte: [{ k: 'cl', e: '🧒👧🧒👧🧒', m: 50, x: 312, y: 290 }], creta: ['25 de copii, 5 stații', '25 : 5 = ?'], cretaY: 90 } },
  { c: 'C', poza: 'bucuros', t: 'Douăzeci și cinci împărțit la cinci fac cinci. Cinci copii în fiecare grupă! Și grupele ies amestecate, nu după prieteni.', s: { obiecte: [{ k: 'cl', e: '🧒👧🧒👧🧒', m: 50, x: 312, y: 290 }], creta: ['25 de copii, 5 stații', '25 : 5 = 5'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'La final, o ștafetă pe grupe, cu punctajul stabilit de noi pentru clasă. O stație făcută corect aduce două puncte. O greșeală de siguranță, ca împingerea unui coleg, scade trei puncte.', s: { obiecte: PUNCT, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Rezultatele: Verzii au făcut corect toate cele cinci stații, dar un copil l-a împins pe cel din față. Galbenii au făcut corect patru stații, iar la a cincea au greșit mișcarea, dar fără nicio greșeală de siguranță.', s: { obiecte: REZ } },
  { c: 'B', q: { text: 'Care grupă câștigă?', var: ['Galbenii', 'Verzii', 'egalitate'], corect: 'Galbenii', bine: 'Corect! Galbenii au patru ori două, adică opt puncte. Verzii au zece minus trei, adică șapte. Siguranța a făcut diferența.', rau: 'Să calculăm. Verzii: cinci ori două fac zece, minus trei, rămân șapte. Galbenii: patru ori două fac opt. Câștigă Galbenii.' } },
  { c: 'C', poza: 'gandeste', t: 'Verzii au fost mai rapizi, dar împingerea i-a costat. Cu un traseu fără greșeli de siguranță ar fi câștigat!', s: { obiecte: REZ, creta: ['Verzii: 5 × 2 − 3 = 7', 'Galbenii: 4 × 2 = 8'], cretaY: 360 } },
  { c: 'B', poza: 'bucuros', t: 'Exact. Verzii îi felicită pe Galbeni, iar data viitoare își propun zero greșeli de siguranță. Acasă poți face împingeri cu palmele într-un perete liber, de zece ori, cu corpul drept, ca o scândură.', s: { obiecte: [{ k: 'mana', e: '🤝', m: 120, x: 312, y: 170 }], creta: [] } },
  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte deprinderile din traseu și regulile lui.', s: { obiecte: [], card: { titlu: '⭐ Trasee aplicative', randuri: ['Tracțiunea aduce spre mine, împingerea îndepărtează', 'Cățărarea: trei puncte de sprijin, cu profesorul lângă mine', 'Roaba: colegul mă ține de genunchi', 'Alternăm stațiile grele cu cele ușoare', 'Siguranța și corectitudinea înaintea vitezei'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Tracțiunea aduce ceva spre noi, împingerea îl îndepărtează. La cățărare păstrăm trei puncte de sprijin și urcăm doar cu profesorul lângă noi. La Roaba colegul ne ține de genunchi. Alternăm stațiile grele cu cele ușoare, iar siguranța vine înaintea vitezei.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Când tragem de frânghie folosim...', null, 'tracțiunea', ['împingerea', 'cățărarea']),
    b('Pe spalier urcăm doar cu ... lângă noi.', null, 'profesorul', ['un coleg', 'nimeni']),
    b('Când împingem mingea medicinală, mingea...', null, 'se îndepărtează', ['vine spre noi', 'stă pe loc']),
    // mediu
    e('Regula celor trei puncte de sprijin: mutăm deodată...', null, 'un singur membru', ['ambele mâini', 'ambele picioare'], 'Mutăm o singură mână sau un singur picior. Celelalte trei rămân prinse.'),
    e('La Roaba, colegul ne ține de...', null, 'genunchi', ['glezne', 'mâini'], 'Ținut de genunchi, corpul stă drept, iar spatele nu se arcuiește.'),
    e('După o stație grea pentru brațe urmează...', null, 'una pentru picioare', ['tot una de brațe', 'trei de brațe'], 'Alternăm eforturile, ca mușchii să se odihnească pe rând.'),
    // de gândire
    e('6 stații câte 3 minute, plus 5 schimbări de câte 1 minut. Câte minute durează traseul?', 'Șase stații a câte trei minute, plus cinci schimbări de câte un minut. Câte minute durează traseul?', 23, [18, 24], 'Șase ori trei fac optsprezece minute de lucru. Plus cinci minute de schimbări fac douăzeci și trei de minute.'),
    e('O stație corectă aduce 2 puncte, o greșeală de siguranță scade 3. O grupă are 5 stații corecte și 1 greșeală. Câte puncte are?', 'O stație corectă aduce două puncte, o greșeală de siguranță scade trei. O grupă are cinci stații corecte și o greșeală. Câte puncte are?', 7, [10, 13], 'Cinci ori două fac zece puncte. Zece minus trei fac șapte puncte.'),
  ];
}
