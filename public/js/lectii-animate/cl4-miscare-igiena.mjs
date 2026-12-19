// Științe ale naturii, clasa a IV-a: Omul – menținerea stării de sănătate: mișcarea și regulile de igienă – mișcarea
// zilnică (cam o oră în total, adunată din mai multe bucăți; ce face pentru inimă, plămâni, mușchi, oase, somn și atenție;
// grija în timpul efortului), somnul; igiena corpului (când și cum ne spălăm pe mâini, dinții, dușul, hainele curate,
// obiectele personale); igiena la școală (aerisirea, strănutul în cot, banca și toaleta), postura în bancă și ghiozdanul,
// timpul la ecrane. Ton încurajator, fără sfaturi medicale. Profesor: Labo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-miscare-igiena', titlu: 'Mișcarea și regulile de igienă pentru o viață sănătoasă', icon: '🏃', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-miscare-igiena'] };
export const CAPITOLE = ['Pornim', 'Mișcarea și somnul', 'Igiena corpului', 'La școală și la ecrane', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '🏃', 'mișcarea', 140, 140, 96), ob('s2', '😴', 'odihna', 312, 140, 96), ob('s3', '🧼', 'igiena', 484, 140, 96)];
const ORA = [ob('o1', '🚶', 'drumul spre școală', 120, 110, 80), ob('o2', '⚽', 'joacă în curte', 312, 110, 80), ob('o3', '🚲', 'bicicletă', 504, 110, 80)];
const ORA_SUMA = { obiecte: ORA, creta: ['15 min + 20 min + 25 min = 60 min', '60 de minute = o oră'], cretaY: 230 };
const FOLOS = [
  ob('b0', '🏃', '', 312, 60, 70),
  ...coloanaCuv([['b1', '❤️ inima și plămânii devin mai puternici'], ['b2', '💪 mușchii și oasele se întăresc'], ['b3', '😴 dormim mai bine'], ['b4', '🙂 suntem atenți și bine dispuși']], 140, { m: 21, bg: '#bbf7d0' }, 62),
];
const GRIJA = coloanaCuv([['g1', '🔥 ne încălzim înainte de efort'], ['g2', '💧 bem apă'], ['g3', '✋ ne oprim dacă ne doare ceva'], ['g4', '🗣️ spunem unui adult']], 80, { m: 22, bg: '#fde68a' }, 72);
const SOMN = [ob('z1', '🛌', '', 312, 90, 110), et('z2', 'cam 10 ore de somn pe noapte', 312, 230, '#bfdbfe', 24), et('z3', 'culcare și trezire la ore cam aceleași', 312, 310, '#f8fafc', 20)];
const MICROBI = [ob('m1', '🦠', 'microbi: nu-i vedem', 160, 130, 90), ob('m2', '🤲', 'pe mâini', 312, 130, 80), ob('m3', '👄', 'ajung în gură, nas, ochi', 470, 130, 80), et('m4', 'Igiena: grija pentru curățenia corpului și a lucrurilor noastre', 312, 300, '#bbf7d0', 18)];
const MAINI = [
  et('h0', 'Ne spălăm pe mâini:', 312, 40, '#bfdbfe', 22),
  ...coloanaCuv([['h1', '🍽️ înainte de masă'], ['h2', '🚽 după toaletă'], ['h3', '🌳 după joaca afară sau cu animalele'], ['h4', '🤧 după ce ne suflăm nasul']], 105, { m: 21, bg: '#f8fafc' }, 55),
  et('h5', 'apă + săpun, cam 20 de secunde', 312, 340, '#bbf7d0', 22),
];
const DINTI = [ob('d1', '🪥', '', 140, 140, 100), et('d2', 'de 2 ori pe zi', 400, 70, '#bbf7d0', 22), et('d3', 'cam 2 minute', 400, 140, '#bbf7d0', 22), et('d4', 'toate fețele dinților', 400, 210, '#bbf7d0', 22), et('d5', '🦷 la dentist, regulat', 312, 320, '#bfdbfe', 22)];
const CORP = [ob('c1', '🚿', 'duș sau baie', 140, 130, 90), ob('c2', '👕', 'haine curate', 312, 130, 90), ob('c3', '🧦', 'șosete schimbate zilnic', 484, 130, 90), et('c4', 'după sport: duș și tricou curat', 312, 300, '#bbf7d0', 22)];
const PERSONALE = [ob('q1', '🪥', 'periuța', 110, 140, 80), ob('q2', '🧴', 'prosopul', 250, 140, 80), ob('q3', '🪮', 'pieptenele', 390, 140, 80), ob('q4', '🍶', 'sticla de apă', 520, 140, 80), et('q5', 'doar ale mele: nu le împrumut', 312, 300, '#fecdd3', 22)];
const SCOALA = coloanaCuv([['w1', '🪟 aerisim clasa în pauze'], ['w2', '💪 strănutăm și tușim în cot'], ['w3', '🧽 ținem banca curată'], ['w4', '🚻 lăsăm toaleta curată']], 70, { m: 22, bg: '#bbf7d0' }, 75);
const POSTURA = [ob('p1', '🪑', 'spatele sprijinit, tălpile pe podea', 170, 120, 90), ob('p2', '🎒', 'pe ambii umeri, doar ce trebuie', 454, 120, 90), et('p3', 'Postura: felul în care ne ținem corpul', 312, 300, '#bfdbfe', 22)];
const ECRAN = [ob('e1', '📱', '', 170, 120, 90), et('e2', 'joaca pe ecran: cel mult cam 2 ore pe zi', 400, 90, '#fde68a', 18), et('e3', 'pauze cu mișcare', 400, 160, '#bbf7d0', 18), et('e4', 'seara: fără ecran, cu o oră înainte de somn', 312, 300, '#bfdbfe', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi vorbim despre trei obiceiuri care ne țin sănătoși: mișcarea, odihna și igiena. Nu sunt reguli grele, ci lucruri mici pe care le facem în fiecare zi.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu fac sport la ora de educație fizică. Asta e destul?' },
  { c: 'B', poza: 'arata', t: 'E un început foarte bun! Copiii au nevoie de mișcare în fiecare zi, cam o oră în total. Nu trebuie făcută deodată: se adună din drumul pe jos, joaca în curte, bicicletă sau dans.', s: { obiecte: ORA } },
  { c: 'B', poza: 'arata', t: 'Uite: cincisprezece minute de mers pe jos, douăzeci de minute de joacă în curte și douăzeci și cinci de minute pe bicicletă. Adunate, fac șaizeci de minute, adică o oră.', s: ORA_SUMA },
  { c: 'B', q: { text: 'Cât timp de mișcare îi trebuie zilnic unui copil, în total?', var: ['cam o oră', 'cinci minute', 'o oră pe lună'], corect: 'cam o oră', bine: 'Bravo! Cam o oră pe zi, adunată din mai multe bucăți de joacă și mișcare.', rau: 'Copiii au nevoie de cam o oră de mișcare în fiecare zi. Se poate aduna din bucăți mai mici.' }, s: ORA_SUMA },

  // Mișcarea și somnul
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce face mișcarea pentru noi? Inima și plămânii devin mai puternici, iar mușchii și oasele se întăresc. În plus, dormim mai bine, suntem mai atenți la ore și mai bine dispuși.', s: { obiecte: FOLOS, creta: [] } },
  { c: 'B', q: { text: 'Ce face mișcarea zilnică pentru corp?', var: ['întărește inima și oasele', 'ne strică somnul', 'nu schimbă nimic'], corect: 'întărește inima și oasele', bine: 'Corect! Mișcarea întărește inima, plămânii, mușchii și oasele. Și ne ajută să dormim bine.', rau: 'Mișcarea face bine întregului corp: întărește inima, plămânii, mușchii și oasele, iar somnul vine mai ușor.' }, s: { obiecte: FOLOS } },
  { c: 'B', poza: 'arata', t: 'Când ne mișcăm mult, avem grijă de noi. Ne încălzim înainte de efort și bem apă. Dacă ne doare ceva sau respirăm foarte greu, ne oprim și spunem unui adult.', s: { obiecte: GRIJA } },
  { c: 'B', poza: 'arata', t: 'Mișcarea și odihna merg mână în mână. În somn, corpul se reface după o zi plină. La vârsta ta ai nevoie de cam zece ore de somn pe noapte, cu culcarea și trezirea la ore cam aceleași.', s: { obiecte: SOMN } },

  // Igiena corpului
  { cap: 2, c: 'B', poza: 'arata', t: 'Igiena înseamnă grija pentru curățenia corpului și a lucrurilor noastre. Pe mâini ajung microbi, viețuitoare atât de mici încât nu le vedem. De pe mâini, ei pot ajunge în gură, în nas sau în ochi.', s: { obiecte: MICROBI } },
  { c: 'B', poza: 'arata', t: 'De aceea ne spălăm pe mâini înainte de masă, după toaletă, după joaca afară sau cu animalele și după ce ne suflăm nasul. Folosim apă și săpun și frecăm cam douăzeci de secunde, și printre degete, și la unghii.', s: { obiecte: MAINI } },
  { c: 'B', q: { text: 'Cât timp frecăm mâinile cu săpun?', var: ['cam douăzeci de secunde', 'o secundă', 'zece minute'], corect: 'cam douăzeci de secunde', bine: 'Bravo! Cam douăzeci de secunde, cât să numeri încet până la douăzeci. Săpunul are nevoie de timp ca să ia microbii.', rau: 'O secundă e prea puțin ca săpunul să ia microbii. Frecăm cam douăzeci de secunde.' }, s: { obiecte: MAINI } },
  { c: 'B', poza: 'arata', t: 'Dinții îi periem de două ori pe zi, dimineața și seara, cam două minute, cu puțină pastă. Periem toate fețele dinților. La dentist mergem regulat, chiar dacă nu ne doare nimic.', s: { obiecte: DINTI } },
  { c: 'B', poza: 'arata', t: 'Corpul îl spălăm des, la duș sau în cadă, și mereu după ce am transpirat la sport. Pe măsură ce creștem, transpirăm mai mult, așa că dușul și hainele curate devin și mai importante.', s: { obiecte: CORP } },
  { c: 'B', poza: 'arata', t: 'Unele obiecte sunt doar ale noastre: periuța de dinți, prosopul, pieptenele, sticla de apă. Nu le împrumutăm, pentru că odată cu ele trec și microbii de la unul la altul.', s: { obiecte: PERSONALE } },
  { c: 'B', q: { text: 'Ce obiect nu se împrumută?', var: ['periuța de dinți', 'o carte', 'o minge'], corect: 'periuța de dinți', bine: 'Corect! Periuța de dinți e un obiect personal: e doar a ta. Cărțile și mingile le putem împărți.', rau: 'Cartea și mingea se pot împărți. Periuța de dinți e obiect personal și nu se împrumută.' }, s: { obiecte: PERSONALE } },

  // La școală și la ecrane
  { cap: 3, c: 'B', poza: 'arata', t: 'La școală suntem mulți, așa că igiena e treaba tuturor. Aerisim clasa în pauze, strănutăm și tușim în cot sau într-un șervețel, ținem banca curată și lăsăm toaleta așa cum am vrea s-o găsim.', s: { obiecte: SCOALA } },
  { c: 'B', q: { text: 'Îți vine să strănuți în clasă. Ce faci?', var: ['strănut în cot', 'strănut în palmă', 'strănut spre colegi'], corect: 'strănut în cot', bine: 'Bravo! În cot, microbii nu ajung pe mâini și nici pe colegi.', rau: 'Din palmă, microbii ajung pe tot ce atingi. Strănutăm în cot sau într-un șervețel.' }, s: { obiecte: SCOALA } },
  { c: 'B', poza: 'arata', t: 'Postura este felul în care ne ținem corpul. În bancă, stăm cu spatele sprijinit și cu tălpile pe podea. Ghiozdanul îl purtăm pe ambii umeri și punem în el doar ce ne trebuie în ziua aceea.', s: { obiecte: POSTURA } },
  { c: 'B', poza: 'arata', t: 'La ecrane stăm nemișcați multă vreme. Pentru joaca pe ecran, e bine să nu trecem de cam două ore pe zi și să facem pauze cu mișcare. Seara, cu o oră înainte de somn, lăsăm ecranele deoparte.', s: { obiecte: ECRAN } },
  { c: 'C', poza: 'bucuros', t: 'Atunci, după o oră de joc pe tabletă, ies afară cu mingea. Așa am și mișcare, și pauză pentru ochi!' },
  { c: 'B', q: { text: 'Ai stat o oră la tabletă. Ce faci acum?', var: ['o pauză cu mișcare', 'încă o oră', 'un film lung'], corect: 'o pauză cu mișcare', bine: 'Corect! O pauză cu mișcare odihnește ochii și pune corpul în funcțiune.', rau: 'După o oră la ecran, ochii și corpul au nevoie de o pauză. Cea mai bună e una cu mișcare.' }, s: { obiecte: ECRAN } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte obiceiurile care ne țin sănătoși în fiecare zi.', s: { obiecte: [], card: { titlu: '⭐ Mișcare și igienă', randuri: ['Mișcare în fiecare zi: cam o oră, adunată din joacă.', 'Cam zece ore de somn, la ore cam aceleași.', 'Mâinile: apă, săpun, cam douăzeci de secunde.', 'Dinții: de două ori pe zi, cam două minute.', 'Strănutăm în cot; ecranele, cu măsură și cu pauze.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Ne mișcăm zilnic, dormim destul, ne spălăm pe mâini și pe dinți și folosim ecranele cu măsură.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cât timp de mișcare are nevoie zilnic un copil?', 'cam o oră', ['cinci minute', 'o oră pe lună'], 'Cam o oră pe zi, adunată din mai multe bucăți.'),
    e('De câte ori pe zi ne periem dinții?', 'de două ori', ['o dată pe săptămână', 'doar când ne dor'], 'Dimineața și seara, cam două minute.'),
    e('Cu ce ne spălăm pe mâini?', 'apă și săpun', ['doar apă', 'doar cu prosopul'], 'Săpunul ia microbii de pe mâini; apa singură nu ajunge.'),
    e('Unde strănutăm?', 'în cot', ['în palmă', 'spre colegi'], 'În cot sau într-un șervețel, ca microbii să nu ajungă pe mâini.'),
    e('Cum purtăm ghiozdanul?', 'pe ambii umeri', ['pe un singur umăr', 'târât pe jos'], 'Pe ambii umeri, greutatea se împarte și spatele stă drept.'),
    e('Când lăsăm ecranele deoparte seara?', 'cu o oră înainte', ['chiar în pat', 'după miezul nopții'], 'Lumina ecranelor ne ține treji, așa că le lăsăm cu o oră înainte de somn.'),
  ];
}
