// Educație fizică, clasa a III-a (varianta Completă): de ce transpirăm și de ce ne spălăm după efort; înainte de oră:
// gustarea la timp, a fi hidratat, unghiile scurte, spunem dacă nu ne simțim bine; în timpul orei: apa simplă în
// înghițituri, semnele că ne lipsește apa, prosopul nostru, strănutul în cot, materialele purtate cu grijă; după oră:
// revenirea, ordinea la vestiar (mâinile cu săpun, fața, ștersul, haine și pantofi uscați), dușul și spălatul
// echipamentului acasă; capcane (apa cu gheață, răcirea bruscă, obiectele împrumutate, sala în dezordine);
// aplicăm: planul pentru o zi cu sport afară, toamna. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-igiena-inainte-dupa-efort-complet', baza: 'cl3-sport-igiena-inainte-dupa-efort', titlu: 'Igiena înainte, în timpul și după ora de sport', icon: '🧼', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-igiena-inainte-dupa-efort'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const TRANSP = rand([['t1', '🔥', 'efortul ne încălzește'], ['t2', '💦', 'pielea transpiră'], ['t3', '😌', 'transpirația ne răcorește']], 140, { m: 76 });
const DE_CE = [
  { k: 'd1', e: '👕', l: 'tricoul ud ne răcește', m: 80, x: 170, y: 130 },
  { k: 'd2', e: '🦠', l: 'praf, microbi, miros', m: 80, x: 454, y: 130 },
  et('d3', 'De aceea ne spălăm și ne schimbăm.', 312, 300, '#fef9c3', 22),
];
const INAINTE = [
  et('ti', 'ÎNAINTE DE ORĂ', 312, 40, '#bfdbfe', 24),
  ...coloanaCuv([['i1', 'gustare ușoară, cu 1–2 ore înainte'], ['i2', 'câteva guri de apă: suntem hidratați'], ['i3', 'unghiile tăiate scurt'], ['i4', 'toaleta, mâinile spălate, vestiarul'], ['i5', 'spunem dacă nu ne simțim bine']], 110, { m: 20, bg: '#ffffff' }, 62),
];
const IN_TIMPUL = [
  et('tt', 'ÎN TIMPUL OREI', 312, 40, '#fde68a', 24),
  ...coloanaCuv([['m1', 'apă simplă, câteva înghițituri, în pauze'], ['m2', 'prosopul nostru pentru frunte'], ['m3', 'strănutăm și tușim în cot'], ['m4', 'mâinile departe de ochi și de gură'], ['m5', 'materialele: doar la semnal, cu grijă']], 110, { m: 20, bg: '#ffffff' }, 62),
];
const SETE = rand([['s1', '🥵', 'sete mare'], ['s2', '👄', 'gura uscată'], ['s3', '🤕', 'durere de cap, amețeală']], 130, { m: 72 }).concat([et('s4', 'pauză, bem puțin, spunem profesorului', 312, 300, '#bbf7d0', 21)]);
const BAUTURI = [
  { k: 'b1', e: '💧', l: 'apă simplă: DA', m: 80, x: 130, y: 140 },
  { k: 'b2', e: '🥤', l: 'acidulate, foarte dulci: NU', m: 80, x: 312, y: 140, tai: true },
  { k: 'b3', e: '🧊', l: 'apă cu gheață: NU', m: 80, x: 494, y: 140, tai: true },
];
const VESTIAR = coloanaCuv([['v1', '1. mâinile, cu săpun'], ['v2', '2. fața și gâtul'], ['v3', '3. ne ștergem cu prosopul nostru'], ['v4', '4. tricou și șosete uscate'], ['v5', '5. pantofii de stradă, pieptenele']], 60, { m: 21, bg: '#bbf7d0' }, 68);
const CAPCANE = coloanaCuv([['c1', 'apă cu gheață, toată sticla deodată'], ['c2', 'jos pe beton, afară cu tricoul ud'], ['c3', 'sticla sau prosopul împrumutate'], ['c4', 'același tricou toată ziua']], 70, { m: 21, bg: '#fecdd3' }, 80);
const MARTI = (n) => [
  et('zi', 'Marți: sport afară, a doua oră', 312, 40, '#ffffff', 22),
  ...[['z1', 'înainte: mic dejun ușor, apă'], ['z2', 'în timpul orei: înghițituri în pauze'], ['z3', 'după: spălat, tricou uscat, bluza'], ['z4', 'materialele strânse în cutie']].slice(0, n).map(([k, w], i) => et(k, w, 312, 115 + i * 75, ['#bfdbfe', '#fde68a', '#bbf7d0', '#fef9c3'][i], 21)),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja planul în trei părți: înainte, în timpul și după ora de sport. Azi aflăm de ce contează fiecare regulă și adăugăm câteva reguli noi.' },
  { c: 'B', poza: 'arata', t: 'Să începem cu transpirația. La efort, corpul se încălzește. Ca să se răcorească, pielea scoate apă sărată, adică transpirația. Când ea se evaporă, ne răcorim.', s: { obiecte: TRANSP } },
  { c: 'C', poza: 'gandeste', t: 'Dacă transpirația ne ajută, de ce trebuie să ne spălăm după oră?' },
  { c: 'B', poza: 'arata', t: 'Transpirația rămasă pe piele și în tricou adună praf și microbi și începe să miroasă. Iar tricoul ud ne răcește repede, mai ales iarna, și putem răci.', s: { obiecte: DE_CE } },
  { c: 'B', q: { text: 'De ce transpirăm la efort?', var: ['ca să ne răcorim', 'ca să bem apă', 'ca să ne murdărim'], corect: 'ca să ne răcorim', bine: 'Corect! Transpirația e răcoritorul natural al corpului.', rau: 'Corpul se încălzește la efort. Transpirația îl răcorește când se evaporă.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Înainte de oră, corpul are nevoie de energie și de apă. Mâncăm ceva ușor cu o oră sau două înainte și bem câteva guri de apă. Așa începem ora hidratați.', s: { obiecte: cu(INAINTE, ['i1', 'i2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă să fii hidratat?', var: ['destulă apă în corp', 'ești ud de ploaie', 'ți-e foame'], corect: 'destulă apă în corp', bine: 'Bravo! Un corp hidratat are destulă apă și face efort mai ușor.', rau: 'Hidratat nu înseamnă ud pe haine. Înseamnă că în corp este destulă apă.' } },
  { c: 'B', poza: 'arata', t: 'Tot înainte: unghiile tăiate scurt, ca să nu zgâriem pe nimeni la jocurile cu mingea. Mergem la toaletă, ne spălăm pe mâini și ne schimbăm la vestiar.', s: { obiecte: cu(INAINTE, ['i3', 'i4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă nu ne simțim bine, avem febră sau ne doare ceva, îi spunem profesorului înainte de oră. El hotărăște ce efort putem face în ziua aceea.', s: { obiecte: cu(INAINTE, 'i5', { lumina: true }) } },
  { c: 'B', q: { text: 'Te doare burta înainte de ora de sport. Ce faci?', var: ['îi spun profesorului', 'nu spun nimic', 'alerg ca să treacă'], corect: 'îi spun profesorului', bine: 'Corect! Profesorul trebuie să știe, ca să hotărască ce efort e potrivit azi.', rau: 'Nu ascundem durerea și nu forțăm. Îi spunem profesorului înainte de oră.' } },
  { c: 'B', poza: 'arata', t: 'În timpul orei bem apă în pauze, câteva înghițituri, din sticla noastră. Apa simplă e cea mai bună. Băuturile acidulate, cele foarte dulci și apa cu gheață nu se potrivesc la efort.', s: { obiecte: BAUTURI } },
  { c: 'B', poza: 'arata', t: 'Semnele că ne lipsește apa sunt setea mare, gura uscată, uneori durerea de cap sau amețeala. Atunci luăm o pauză, bem puțin și îi spunem profesorului.', s: { obiecte: SETE } },
  { c: 'B', q: { text: 'Ce băutură alegem la ora de sport?', var: ['apă simplă', 'suc acidulat', 'apă cu gheață'], corect: 'apă simplă', bine: 'Bravo! Apa simplă potolește setea și nu ne îngreunează stomacul.', rau: 'Sucul acidulat și apa cu gheață nu se potrivesc la efort. Alegem apă simplă.' } },
  { c: 'B', poza: 'arata', t: 'Ne ștergem fruntea cu prosopul nostru și strănutăm în cot. Nu ne frecăm la ochi și nu ducem mâinile la gură după ce am atins mingea sau saltelele.', s: { obiecte: cu(IN_TIMPUL, ['m2', 'm3', 'm4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Materialele le luăm doar la semnalul profesorului. Saltelele le cărăm câte doi sau câte patru, ținând de mânere, și nu călcăm pe ele cu pantofii de afară.', s: { obiecte: cu(IN_TIMPUL, 'm5', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'După oră, întâi facem revenirea: câteva minute de mers și respirații adânci. Abia apoi mergem la vestiar. Spune-mi tu ce faci acolo, în ordine.', s: { obiecte: VESTIAR.map((o) => ({ ...o, w: '?' })) } },
  { c: 'C', poza: 'gandeste', t: 'Îmi schimb tricoul, apoi mă spăl pe mâini.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Întâi ne spălăm: mâinile cu săpun, apoi fața și gâtul. Ne ștergem bine cu prosopul nostru. Abia pe pielea curată și uscată punem tricoul uscat.', s: { obiecte: VESTIAR } },
  { c: 'B', q: { text: 'Cât timp ne frecăm mâinile cu săpun?', var: ['cam douăzeci de secunde', 'o clipă', 'zece minute'], corect: 'cam douăzeci de secunde', bine: 'Corect! Numără încet până la douăzeci și freacă și între degete.', rau: 'O clipă nu ajunge. Ne frecăm mâinile cu săpun cam douăzeci de secunde, și între degete.' }, s: { obiecte: cu(VESTIAR, 'v1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Schimbăm și încălțămintea: pantofii de sală rămân în sac, iar noi plecăm cu cei de stradă. După oră bem din nou apă, iar dacă ne e foame, mâncăm o gustare ușoară.', s: { obiecte: cu(VESTIAR, ['v4', 'v5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acasă, în ziua cu sport, facem un duș, iar echipamentul transpirat merge direct la spălat. Nu rămâne închis în sac până la ora următoare.', s: { obiecte: rand([['a1', '🚿', 'duș'], ['a2', '🧺', 'echipamentul la spălat'], ['a3', '🎒', 'sacul aerisit']], 150, { m: 80 }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele. Prima: bem apă cu gheață sau toată sticla deodată, imediat după efort. Bem încet, câteva înghițituri, apă care nu e rece ca gheața.', s: { obiecte: cu(CAPCANE, 'c1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua: ne așezăm direct pe betonul rece sau ieșim iarna afară cu tricoul ud. Corpul încins se răcește prea repede.', s: { obiecte: cu(CAPCANE, 'c2', { lumina: true }) } },
  { c: 'B', q: { text: 'E iarnă și ai transpirat la oră. Ce faci înainte să ieși afară?', var: ['îmi pun haine uscate', 'ies cu tricoul ud', 'îmi scot geaca'], corect: 'îmi pun haine uscate', bine: 'Bravo! Hainele uscate și geaca te feresc de răceală.', rau: 'Tricoul ud te răcește repede pe frig. Îți pui haine uscate și geaca.' } },
  { c: 'B', poza: 'arata', t: 'A treia: împrumutăm sticla de apă sau prosopul. A patra: păstrăm același tricou transpirat toată ziua. Pe ele trec microbii și mirosul.', s: { obiecte: cu(CAPCANE, ['c3', 'c4'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă la final se grăbesc toți și lasă mingile pe jos?' },
  { c: 'B', poza: 'arata', t: 'Atunci echipa strânge împreună. O sală în dezordine e periculoasă, pentru că cineva se poate împiedica de o minge. Fiecare are grijă de ce a folosit.' },
  { c: 'B', q: { text: 'De ce e periculoasă o minge lăsată pe jos în sală?', var: ['ne putem împiedica', 'se murdărește', 'se dezumflă'], corect: 'ne putem împiedica', bine: 'Corect! O minge uitată pe jos poate face pe cineva să cadă.', rau: 'Mingea se poate și murdări, dar mai grav e că ne putem împiedica de ea.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm! Marți e toamnă, ora de sport e a doua și se ține afară. După ea urmează limba română. Fă tu planul pentru marți.', s: { obiecte: MARTI(0) } },
  { c: 'C', poza: 'bucuros', t: 'La micul dejun mănânc ceva ușor și beau apă. La oră beau câteva înghițituri în pauze. După oră mă spăl, îmi pun tricoul uscat și bluza, ca să nu răcesc.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Și nu uita de materiale: afară strângem jaloanele și mingile în cutie. Când ora e în sală, la final deschidem și geamurile, ca să intre aer curat.', s: { obiecte: MARTI(4) } },
  { c: 'B', q: { text: 'Sportul începe la ora zece. Când mănânci gustarea ușoară?', var: ['la opt sau nouă', 'la zece fără cinci', 'deloc'], corect: 'la opt sau nouă', bine: 'Bravo! Cu una sau două ore înainte, ca să ai energie, dar stomacul să fie ușor.', rau: 'Chiar înainte de oră stomacul e plin, iar fără mâncare ne lipsește puterea. Mâncăm cu una sau două ore înainte.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile de igienă pentru ora de sport.', s: { obiecte: [], card: { titlu: '⭐ Igiena la ora de sport', randuri: ['Înainte: gustare ușoară la timp, apă, unghii scurte; spunem dacă nu ne simțim bine.', 'În timpul orei: apă simplă în înghițituri, prosopul nostru, strănutăm în cot.', 'După: revenirea, ne spălăm, apoi haine și pantofi uscați.', 'Transpirația ne răcorește, dar trebuie spălată.', 'Sala: materialele strânse, geamurile deschise.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Înainte de oră mâncăm ușor și la timp și bem apă. În timpul orei bem apă simplă în înghițituri. După oră ne spălăm și ne schimbăm în haine uscate.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce gustare e potrivită cu o oră înainte de sport?', null, 'o banană', ['o pizza mare', 'multe prăjituri'], 'Gustarea dinaintea sportului e mică și ușoară.'),
    b('Unde strănuți la ora de sport?', null, 'în cot', ['în palmă', 'spre colegi'], 'În cot, ca microbii să nu ajungă pe mâini și pe minge.'),
    b('💧 Ce bem în pauzele de la sport?', 'Ce bem în pauzele de la sport?', 'apă simplă', ['suc acidulat', 'băutură energizantă'], 'Apa simplă e cea mai bună băutură la efort.'),
    // mediu
    e('Ce facem întâi la vestiar, după oră?', null, 'ne spălăm', ['punem tricoul uscat', 'ne pieptănăm'], 'Întâi ne spălăm și ne ștergem, abia apoi punem haine uscate.'),
    e('La oră ai sete mare și gura uscată. Ce faci?', null, 'pauză și puțină apă', ['alerg mai repede', 'aștept finalul orei'], 'Setea mare e un semn că ne lipsește apa. Bem puțin și îi spunem profesorului.'),
    e('De ce tăiem unghiile scurt înainte de sport?', null, 'ca să nu zgâriem', ['ca să alergăm repede', 'ca să sărim sus'], 'La jocurile cu mingea, unghiile lungi pot zgâria un coleg.'),
    // de gândire
    e('Sportul e la ora 12. Când mănânci gustarea ușoară?', 'Sportul începe la ora douăsprezece. Când mănânci gustarea ușoară?', 'la zece sau unsprezece', ['la douăsprezece fără cinci', 'deloc'], 'Gustarea ușoară o mâncăm cu una sau două ore înainte de efort.'),
    e('Radu iese iarna afară cu tricoul ud de la sport. Ce riscă?', null, 'să răcească', ['să se încălzească', 'nimic'], 'Tricoul ud răcește repede corpul încins. Ne schimbăm în haine uscate.'),
  ];
}
