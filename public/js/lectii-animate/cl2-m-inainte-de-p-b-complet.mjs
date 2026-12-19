// Comunicare în limba română, clasa a II-a (varianta Completă): m înainte de p și b – de ce (buzele se lipesc la m, p, b,
// dar nu la n); m înainte de p și b oriunde în cuvânt (lampă, pompier, bomboană); în silabe m încheie silaba (îm-pă-rat,
// um-bre-lă); m rămâne în familia cuvântului (câmp, câmpie); capcane: f și v cer n (înflorește, învăț), n înainte de m
// (înmulțire), cuvintele separate (în parc, un pom); aplicăm: corectăm biletul lui Tudor (septembrie, umbrelă, împreună).
// Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-m-inainte-de-p-b-complet', baza: 'cl2-m-inainte-de-p-b', titlu: 'm înainte de p și b', icon: '☂️', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-m-inainte-de-p-b'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', ALBASTRU = '#bfdbfe';
// un rând de cuvinte pe cartonașe, cu perechea de litere scrisă mic dedesubt
const cuvinte = (lista, y, bg, m = 28) => lista.map(([w, l], i) => ({ k: `w${i}`, w, l, box: true, bg, m, x: Math.round((624 * (i + 1)) / (lista.length + 1)), y }));
const cuvant = (e, w) => [{ k: 'qe', e, x: 312, y: 110, m: 100 }, { k: 'qw', w, box: true, m: 36, x: 312, y: 260 }];
// greșit (tăiat) în stânga, corect în dreapta
const corectare = (e, gresit, corect) => [
  { k: 'qe', e, x: 312, y: 90, m: 90 },
  { k: 'gr', w: gresit, box: true, bg: ROSU, m: 32, x: 190, y: 260, tai: true },
  { k: 'gb', w: corect, box: true, bg: VERDE, m: 32, x: 434, y: 260 },
];
const BUZE = [{ k: 'gura', e: '👄', x: 312, y: 80, m: 80 }, ...randCuv([['lm', 'M m'], ['lp', 'P p'], ['lb', 'B b']], 230, { m: 46, bg: VERDE })];
// biletul lui Tudor, cu trei greșeli
const BILET = [
  { k: 'b0', w: 'Dragă bunico,', m: 24, c: GALBEN, x: 312, y: 50 },
  ...coloanaCuv([
    ['b1', 'Septenbrie a venit și a început școala.'],
    ['b2', 'Am un ghiozdan nou și o unbrelă verde.'],
    ['b3', 'Hai să ne plimbăm înpreună prin parc!'],
  ], 120, { m: 21 }, 70),
  { k: 'b4', w: 'Tudor', m: 24, c: GALBEN, x: 480, y: 340 },
];
const B1 = { w: 'Septembrie a venit și a început școala.', bg: VERDE };
const B2 = { w: 'Am un ghiozdan nou și o umbrelă verde.', bg: VERDE };
const B3 = { w: 'Hai să ne plimbăm împreună prin parc!', bg: VERDE };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi aflăm totul despre litera m pusă înainte de p și de b. La final, vom corecta un bilet, ca niște adevărați corectori.' },
  { c: 'C', poza: 'gandeste', t: 'Știu regula: înainte de p și de b scriem m. Mai e ceva de aflat?', s: { obiecte: [{ k: 'ue', e: '☂️', x: 312, y: 100, m: 100 }, { k: 'ub', w: 'umbrelă', box: true, bg: VERDE, m: 32, x: 200, y: 260 }, { k: 'ur', w: 'unbrelă', box: true, bg: ROSU, m: 32, x: 424, y: 260, tai: true }] } },
  { c: 'B', poza: 'bucuros', t: 'Da, mai sunt multe! Aflăm de ce e așa, unde se ascunde regula și ce capcane are. Hai să începem cu buzele.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Spune încet sunetul m, apoi sunetul p, apoi sunetul b. Simți? De fiecare dată, buzele se lipesc una de alta.', s: { obiecte: BUZE } },
  { c: 'B', poza: 'arata', t: 'Acum spune sunetul n. Buzele rămân deschise, iar vârful limbii se lipește sus, în spatele dinților. Sunetul n nu se face cu buzele.', s: { obiecte: [{ k: 'gura', e: '👅', x: 312, y: 80, m: 80 }, { k: 'ln', w: 'N n', box: true, bg: ALBASTRU, m: 46, x: 312, y: 230, l: 'buzele deschise' }] } },
  { c: 'B', poza: 'arata', t: 'Când trecem de la m la p sau la b, buzele rămân lipite. E ușor și firesc. De aceea scriem m: împărat, umbrelă, câmp.', s: { obiecte: cuvinte([['împărat', 'm + p'], ['umbrelă', 'm + b'], ['câmp', 'm + p']], 200, VERDE) } },
  { c: 'B', q: { text: 'De ce scriem m înainte de p și de b?', rostit: null, var: ['buzele se lipesc', 'arată mai frumos', 'așa vrem noi'], corect: 'buzele se lipesc', bine: 'Bravo! La m, la p și la b, buzele se lipesc. Literele se potrivesc între ele.', rau: 'Fă din nou testul: m, p și b se rostesc toate cu buzele lipite. De aceea stau bine împreună.' }, s: { obiecte: BUZE } },
  { c: 'B', poza: 'arata', t: 'Regula nu ține doar după litera î. Litera m stă înainte de p și de b oriunde în cuvânt: lampă, pompier, bomboană, tâmplar.', s: { obiecte: [{ k: 'qe', e: '💡🧑‍🚒🍬🪚', x: 312, y: 70, m: 56 }, ...cuvinte([['lampă', 'm + p'], ['pompier', 'm + p'], ['bomboană', 'm + b'], ['tâmplar', 'm + p']], 220, VERDE, 24)] } },
  { c: 'B', poza: 'arata', t: 'Când despărțim în silabe, m încheie o silabă, iar p sau b începe silaba următoare: îm-pă-rat, um-bre-lă, tâm-plar.', s: { obiecte: coloanaCuv([['s1', 'îm-pă-rat'], ['s2', 'um-bre-lă'], ['s3', 'tâm-plar']], 80, { m: 36, bg: GALBEN }, 110) } },
  { c: 'B', q: { text: 'Care este despărțirea corectă în silabe a cuvântului „lampă”?', rostit: 'Care este despărțirea corectă în silabe a cuvântului lampă?', var: ['lam-pă', 'la-mpă', 'lamp-ă'], corect: 'lam-pă', bine: 'Corect! Litera m încheie prima silabă, iar p începe a doua: lam-pă.', rau: 'Litera m rămâne în prima silabă, iar p începe silaba a doua. Corect este lam-pă.' }, s: { obiecte: cuvant('💡', 'lampă') } },
  { c: 'B', poza: 'arata', t: 'Și în familia unui cuvânt, m rămâne la locul lui. Câmp, câmpuri, câmpie. Timp, timpuri. Umbră, umbros.', s: { obiecte: coloanaCuv([['f1', 'câmp, câmpuri, câmpie'], ['f2', 'timp, timpuri'], ['f3', 'umbră, umbros']], 90, { m: 30, bg: VERDE }, 100) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Dimineața, înainte de școală, ne punem hainele. Ce literă pui în golul de pe tablă?', s: { obiecte: cuvant('👕', 'î_brac') } },
  { c: 'C', poza: 'gandeste', t: 'După gol vine b. Deci scriu m: îmbrac!' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Acum altul: pantofii și ghetele sunt încălțămintea noastră. Ce literă pui de data asta în gol?', s: { obiecte: cuvant('👟', 'î_călțăminte') } },
  { c: 'C', poza: 'gandeste', t: 'Tot cu m, ca la îmbrac: îmcălțăminte!' },
  { c: 'B', poza: 'arata', t: 'Aici te-ai grăbit. Uită-te la litera de după gol: este c, nu p sau b. Deci scriem n: încălțăminte.', s: { obiecte: corectare('👟', 'îmcălțăminte', 'încălțăminte') } },
  { c: 'B', q: { text: 'Care propoziție este scrisă corect?', rostit: null, var: ['Ne îmbrăcăm repede.', 'Ne înbrăcăm repede.'], corect: 'Ne îmbrăcăm repede.', bine: 'Bravo! După gol vine b, deci îmbrăcăm, cu m.', rau: 'În cuvântul îmbrăcăm, după m vine b. Înainte de b scriem m.' }, s: { obiecte: [{ k: 'qe', e: '🧥', x: 312, y: 160, m: 130 }] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: literele f și v. La ele, buza de jos atinge doar dinții de sus. Buzele nu se lipesc, deci scriem n: înflorește, învăț, înveliș.', s: { obiecte: cuvinte([['înflorește', 'n + f'], ['învăț', 'n + v'], ['înveliș', 'n + v']], 200, ALBASTRU) } },
  { c: 'B', q: { text: '👩‍🏫 Ce literă lipsește? î_vățătoare', rostit: 'Ce literă lipsește din cuvântul învățătoare?', var: ['m', 'n'], corect: 'n', bine: 'Corect! După gol vine v. Doar p și b cer m, deci scriem n: învățătoare.', rau: 'După gol vine v, nu p sau b. La v buzele nu se lipesc, deci scriem n: învățătoare.' }, s: { obiecte: cuvant('👩‍🏫', 'î_vățătoare') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: litera m. La matematică învățăm înmulțirea. Aici scriem n, apoi m: în-mul-ți-re. Regula cere m doar înainte de p și de b.', s: { obiecte: [{ k: 'qe', e: '✖️', x: 312, y: 100, m: 90 }, { k: 'qw', w: 'înmulțire', l: 'n + m', box: true, bg: ALBASTRU, m: 36, x: 312, y: 260 }] } },
  { c: 'B', q: { text: 'Care cuvânt este scris corect?', rostit: null, var: ['îmmulțire', 'înmulțire'], corect: 'înmulțire', bine: 'Bravo! După gol vine m, nu p sau b. Scriem n: înmulțire.', rau: 'După primul sunet vine m, nu p sau b. Regula nu se aplică, deci scriem înmulțire, cu n.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: cuvintele separate. Regula ține doar în interiorul aceluiași cuvânt. Când în sau un stau singure, rămân cu n: în parc, în pădure, un pom, un băiat.', s: { obiecte: cuvinte([['în parc', 'două cuvinte'], ['un pom', 'două cuvinte'], ['un băiat', 'două cuvinte']], 200, GALBEN) } },
  { c: 'B', q: { text: 'Cum scriem corect?', rostit: null, var: ['în parc', 'îm parc'], corect: 'în parc', bine: 'Corect! În și parc sunt două cuvinte separate. Regula nu trece de la un cuvânt la altul.', rau: 'În și parc sunt două cuvinte. Regula ține doar în interiorul unui cuvânt, deci scriem în parc.' }, s: { obiecte: [{ k: 'qe', e: '🌳', x: 312, y: 160, m: 130 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum avem o misiune de corectori. Tudor i-a scris bunicii un bilet, dar a făcut trei greșeli. Citește-l cu atenție.', s: { obiecte: BILET } },
  { c: 'C', poza: 'gandeste', t: 'Prima greșeală e în primul rând. Se scrie septembrie, cu m, pentru că urmează b.', s: { obiecte: cu(BILET, 'b1', B1) } },
  { c: 'B', q: { text: 'Ce cuvânt trebuie corectat în al doilea rând?', rostit: null, var: ['unbrelă', 'ghiozdan', 'verde'], corect: 'unbrelă', bine: 'Bravo! Urmează b, deci scriem umbrelă, cu m.', rau: 'Uită-te la cuvântul cu n înainte de b. Unbrelă e greșit: se scrie umbrelă.' }, s: { obiecte: cu(cu(BILET, 'b1', B1), 'b2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce cuvânt trebuie corectat în ultimul rând?', rostit: null, var: ['plimbăm', 'înpreună', 'parc'], corect: 'înpreună', bine: 'Corect! Împreună se scrie cu m. Iar plimbăm e scris bine: are tot m înainte de b.', rau: 'Plimbăm e scris bine, cu m înainte de b. Greșit este înpreună: se scrie împreună.' }, s: { obiecte: cu(cu(cu(BILET, 'b1', B1), 'b2', B2), 'b3', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Misiune îndeplinită! Biletul e corect acum. Ai observat? Cuvintele septembrie și plimbăm ascund și ele regula.', s: { obiecte: cu(cu(cu(BILET, 'b1', B1), 'b2', B2), 'b3', B3) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regula și capcanele ei.', s: { obiecte: [], card: { titlu: '⭐ m înainte de p și b', randuri: ['Înainte de p și b scriem m: împărat, umbrelă, câmp.', 'La m, p și b buzele se lipesc.', 'În silabe: îm-pă-rat, um-bre-lă, tâm-plar.', 'Înainte de alte litere scriem n: încet, învăț, înmulțire.', 'Cuvintele separate rămân cu n: în parc, un pom.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Uită-te la litera de după: înainte de p și b scriem m, altfel n.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🧑‍🚒 Ce literă lipsește? po_pier', 'Ce literă lipsește din cuvântul pompier?', 'm', ['n']),
    b('🍬 Ce literă lipsește? bo_boană', 'Ce literă lipsește din cuvântul bomboană?', 'm', ['n']),
    b('🌸 Ce literă lipsește? î_florește', 'Ce literă lipsește din cuvântul înflorește?', 'n', ['m'], 'După gol vine f. Doar p și b cer m.'),
    // mediu
    e('Cum despărțim în silabe cuvântul umbrelă?', null, 'um-bre-lă', ['u-mbre-lă', 'umb-re-lă'], 'Litera m încheie prima silabă: um.'),
    e('Care cuvânt este scris corect?', null, 'învățător', ['îmvățător'], 'După gol vine v. La v buzele nu se lipesc, deci scriem n.'),
    e('Câte greșeli sunt aici? Tânplarul aprinde lanpa.', null, 'două', ['una', 'trei']),
    // de gândire
    e('Care propoziție este scrisă corect?', null, 'Ne plimbăm în parc.', ['Ne plinbăm în parc.', 'Ne plimbăm îm parc.'], 'Regula ține doar în interiorul unui cuvânt: în parc, plimbăm.'),
    e('În care cuvânt scriem n, nu m?', null, 'înmulțire', ['împărțire', 'îmbrăcat'], 'Caută cuvântul în care după gol nu vine p sau b.'),
  ];
}
