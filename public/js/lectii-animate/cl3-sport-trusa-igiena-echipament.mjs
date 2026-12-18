// Educație fizică, clasa a III-a: Echipamentul sportiv ales după loc și vreme, fără obiecte care rănesc,
// încălțămintea potrivită și trusa de igienă personală (obiecte care nu se împrumută). Profesor: Iepu.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-trusa-igiena-echipament', titlu: 'Echipamentul sportiv și trusa de igienă', icon: '🎒', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-trusa-igiena-echipament'] };
export const CAPITOLE = ['Pornim', 'Echipamentul potrivit', 'Încălțămintea', 'Trusa de igienă', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const HAINE = rand([['h1', '👕', 'tricou'], ['h2', '🩳', 'pantaloni lejeri'], ['h3', '🧦', 'șosete'], ['h4', '👟', 'încălțăminte sport']], 120, { m: 72 });
const LOC = [et('l1', 'în sală', 180, 70, '#bfdbfe', 26), et('l2', 'afară, când e răcoare', 450, 70, '#bbf7d0', 24), et('l3', 'tricou', 180, 150, '#ffffff'), et('l4', 'pantaloni scurți', 180, 220, '#ffffff'), et('l5', 'tricou și bluză subțire', 450, 150, '#ffffff'), et('l6', 'trening', 450, 220, '#ffffff'), et('l7', 'bluza se scoate când ne încălzim', 312, 330, '#fef9c3', 20)];
const FARA = rand([['b1', '⌚', 'ceas'], ['b2', '📿', 'brățări, lănțișoare'], ['b3', '🍬', 'gumă'], ['b4', '🎀', 'părul prins']], 150, { m: 70 });
const PANTOF = [{ k: 'p1', e: '👟', m: 140, x: 200, y: 160 }, ...coloanaCuv([['p2', 'talpa nu alunecă'], ['p3', 'se îndoaie ușor'], ['p4', 'loc cât un deget în față'], ['p5', 'șireturi cu nod dublu']], 80, { m: 20, bg: '#bbf7d0' }, 72, 440)];
const TRUSA = coloanaCuv([['t1', '🧻 prosop mic'], ['t2', '🧼 săpun sau șervețele umede'], ['t3', '🪮 pieptene'], ['t4', '🧦 șosete și tricou de schimb'], ['t5', '💧 sticla mea cu apă']], 60, { m: 22, bg: '#fef9c3' }, 66);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut ne-am pregătit sacul de sport. Azi alegem echipamentul ca niște sportivi adevărați și ne facem o trusă de igienă personală.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Echipamentul de sport e lejer și nu strânge. Tricoul și șosetele bune absorb transpirația și lasă pielea să respire.', s: { obiecte: HAINE } },
  { c: 'B', poza: 'arata', t: 'Echipamentul se alege și după loc. În sală ajung tricoul și pantalonii scurți. Afară, când e răcoare, purtăm trening și o bluză subțire, pe care o scoatem când ne încălzim.', s: { obiecte: LOC } },
  { c: 'C', poza: 'gandeste', t: 'Pot să vin la sport în blugi? Mie mi se par comozi.' },
  { c: 'B', poza: 'arata', t: 'Pentru sport, nu. Blugii sunt groși, strâng la genunchi și te încurcă la sărituri și la întinderi. La sport purtăm haine de sport.' },
  { c: 'B', q: { text: 'Ce face un tricou bun de sport?', var: ['absoarbe transpirația', 'strânge tare', 'ține foarte cald'], corect: 'absoarbe transpirația', bine: 'Corect! Tricoul bun absoarbe transpirația și lasă pielea să respire.', rau: 'Un tricou de sport bun e lejer și absoarbe transpirația.' } },
  { c: 'B', poza: 'arata', t: 'Înainte de oră scoatem ceasul, brățările și lănțișoarele. Guma de mestecat o aruncăm, iar părul lung îl prindem cu un elastic. Toate acestea ne pot răni în mișcare.', s: { obiecte: FARA } },
  { c: 'B', q: { text: 'De ce scoatem brățările la ora de sport?', var: ['ne pot răni', 'sunt urâte', 'se murdăresc'], corect: 'ne pot răni', bine: 'Bravo! O brățară se poate agăța și ne poate răni pe noi sau pe un coleg.', rau: 'Brățările și lănțișoarele se pot agăța și ne pot răni. De aceea le scoatem.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Încălțămintea de sport are talpa care nu alunecă și se îndoaie ușor. Pentru sală păstrăm o pereche curată, purtată doar acolo, ca să nu aducem noroi pe saltele.', s: { obiecte: PANTOF.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Și mărimea contează. În față, între degetul mare și vârful pantofului, rămâne loc cât un deget. Șireturile le legăm cu nod dublu, ca să nu se desfacă în alergare.', s: { obiecte: PANTOF } },
  { c: 'B', q: { text: 'Cum legăm șireturile ca să nu se desfacă?', var: ['cu nod dublu', 'le lăsăm libere', 'le băgăm în pantof'], corect: 'cu nod dublu', bine: 'Corect! Nodul dublu ține șiretul strâns toată ora.', rau: 'Un șiret liber te poate face să cazi. Îl legăm cu nod dublu.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Trusa de igienă e o borsetă mică, doar a ta. În ea pui un prosop mic, săpun sau șervețele umede, un pieptene, șosete și un tricou de schimb. Alături ai sticla ta cu apă.', s: { obiecte: TRUSA } },
  { c: 'C', poza: 'gandeste', t: 'Dacă am uitat prosopul, pot să-l împrumut pe al colegului?' },
  { c: 'B', poza: 'arata', t: 'Mai bine nu. Prosopul, pieptenele și sticla de apă sunt obiecte personale. Pe ele trec microbii de la un om la altul, așa că fiecare le folosește doar pe ale lui.', s: { obiecte: TRUSA.map((o) => (['t1', 't3', 't5'].includes(o.k) ? { ...o, lumina: true } : o)) } },
  { c: 'B', q: { text: 'Ce obiect nu îl împrumutăm nimănui?', var: ['pieptenele', 'mingea clasei', 'banca de gimnastică'], corect: 'pieptenele', bine: 'Bravo! Pieptenele, prosopul și sticla de apă sunt doar ale noastre.', rau: 'Mingea și banca sunt ale clasei. Pieptenele e personal și nu se împrumută.' } },
  { c: 'B', poza: 'arata', t: 'Acasă, echipamentul transpirat iese imediat din sac. Hainele merg la spălat, iar pantofii de sport stau la aerisit, cu limba trasă în afară. Apoi completăm trusa pentru ora următoare.', s: { obiecte: rand([['a1', '🧺', 'la spălat'], ['a2', '👟', 'la aerisit'], ['a3', '🎒', 'trusa completă']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Ce facem acasă cu pantofii de sport după oră?', var: ['îi lăsăm la aerisit', 'îi închidem în sac', 'îi băgăm sub pat'], corect: 'îi lăsăm la aerisit', bine: 'Corect! Aerul îi usucă și nu mai miros.', rau: 'Închiși în sac, pantofii rămân umezi și miros urât. Îi lăsăm la aerisit.' } },
  { c: 'C', poza: 'bucuros', t: 'Îmi fac o listă și o lipesc în interiorul sacului de sport!' },
  { c: 'B', poza: 'bucuros', t: 'Excelentă idee! Verifici lista cu o seară înainte de ora de sport și nu mai uiți nimic.', s: { obiecte: [et('li', 'lista mea: tricou, pantofi, trusă, apă', 312, 160, '#fef9c3', 24)] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: hainele de sport sunt lejere și alese după vreme, la oră nu purtăm obiecte care rănesc, iar trusa de igienă e doar a ta.', s: { obiecte: [], card: { titlu: '⭐ Echipamentul și trusa', randuri: ['Haine lejere, care absorb transpirația, alese după loc și vreme', 'Fără ceas, bijuterii sau gumă; părul lung prins', 'Pantofi cu talpă care nu alunecă, șireturi cu nod dublu', 'Trusa mea: prosop, săpun, pieptene, schimburi, apă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La sport purtăm haine lejere, fără bijuterii, cu pantofi care nu alunecă și șireturi legate dublu. Prosopul, pieptenele și sticla de apă sunt personale. Acasă hainele merg la spălat, iar pantofii la aerisit.' });
  return [
    e('Afară e răcoare. Ce adăugăm peste tricou?', null, 'o bluză subțire', ['o geacă groasă de iarnă', 'nimic']),
    e('Părul lung, la ora de sport, îl...', null, 'prindem cu elastic', ['lăsăm liber', 'ascundem sub căciulă']),
    e('Câte perechi de pantofi de sport e bine să avem pentru sală și pentru afară?', null, 'două', ['una', 'niciuna']),
    e('🧻 Ce obiect pui în trusa de igienă?', 'Ce obiect pui în trusa de igienă?', 'prosopul', ['ceasul', 'guma']),
    e('Colegul vrea să bea din sticla ta. Ce îi spui?', null, 'fiecare cu sticla lui', ['sigur, bea', 'bem pe rând']),
    e('În pantof, în fața degetului mare, rămâne loc cât...', null, 'un deget', ['o palmă', 'deloc']),
  ];
}
