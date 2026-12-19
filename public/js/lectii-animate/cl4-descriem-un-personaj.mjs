// Limba și literatura română, clasa a IV-a: descriem oral un personaj din carte, din film sau imaginar, după un set de
// repere – cine este (numele, cartea sau filmul, lumea lui), cum arată (înfățișarea și semnul special), cum este
// (trăsăturile, dovedite cu o faptă), ce îl face deosebit, ce cred eu despre el (părerea, cu motiv); descrierea nu e o
// repovestire și nu dezvăluie finalul; cum vorbim în fața colegilor (privim colegii, rar și clar, cuvinte de legătură).
// Merge mai departe de cl3-descrierea-fiintei (o ființă reală) și de cl4-personajul (personajul citit, nu prezentat
// de noi). Personaj din carte: Pinocchio, din cartea lui Carlo Collodi (domeniul public); personaj imaginar original:
// robotul Zumzi. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-descriem-un-personaj', titlu: 'Descriem un personaj din carte, din film sau imaginar', icon: '🧙', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-descriem-un-personaj'] };
export const CAPITOLE = ['Pornim', 'Planul descrierii', 'Un personaj din carte', 'Un personaj imaginar', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const TREI = [
  { k: 'i1', e: '📚', l: 'din carte', x: 110, y: 150, m: 90 },
  { k: 'i2', e: '🎬', l: 'din film', x: 312, y: 150, m: 90 },
  { k: 'i3', e: '💭', l: 'imaginar', x: 514, y: 150, m: 90 },
];
const REPERE = [
  { k: 'rt', w: 'Reperele descrierii', x: 312, y: 34, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r1', 'Cine este? numele, cartea sau filmul, lumea lui'],
    ['r2', 'Cum arată? înfățișarea și semnul special'],
    ['r3', 'Cum este? trăsăturile, dovedite cu fapte'],
    ['r4', 'Ce îl face deosebit? un obicei, o putere, un dor'],
    ['r5', 'Ce cred eu? părerea mea și motivul'],
  ], 95, { m: 19, bg: '#e0f2fe' }, 66),
];
const PINO = [
  { k: 'pe', e: '🤥', x: 70, y: 200, m: 90 },
  ...coloanaCuv([
    ['p1', 'Pinocchio, din cartea lui Carlo Collodi'],
    ['p2', 'o marionetă de lemn, cioplită de Geppetto'],
    ['p3', 'tot din lemn, sprinten; nasul crește când minte'],
    ['p4', 'neascultător, dar cu inimă bună'],
    ['p5', 'vrea să devină un băiat adevărat'],
    ['p6', 'Îmi place: greșește, dar învață din greșeli.'],
  ], 50, { m: 18, bg: '#f8fafc' }, 60, 360),
];
const pino = (chei) => {
  const vazute = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'].slice(0, Math.max(...[].concat(chei).map((k) => Number(k.slice(1)))));
  return lumina(PINO.filter((o) => o.k === 'pe' || vazute.includes(o.k)), chei);
};
const NU = [
  { k: 'nu1', w: 'Mai întâi..., apoi..., apoi... și la final...', l: 'repovestire', box: true, bg: '#fecaca', m: 20, x: 312, y: 110, tai: true },
  { k: 'nu2', w: 'Trăsăturile, cu o faptă sau două', l: 'descriere', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 230 },
  { k: 'nu3', e: '🤫', l: 'finalul rămâne surpriză', x: 312, y: 335, m: 50 },
];
const ZUMZI = [
  { k: 'ze', e: '🤖', x: 70, y: 200, m: 90 },
  ...coloanaCuv([
    ['z1', 'Zumzi, un robot-grădinar cât o cană'],
    ['z2', 'trăiește în parcul de lângă școală'],
    ['z3', 'verde, pe roți, cu nasul-stropitoare'],
    ['z4', 'semnul special: un bec pe creștet, când e vesel'],
    ['z5', 'udă florile în fiecare dimineață'],
    ['z6', 'Îmi place: nu uită niciodată de nimeni.'],
  ], 50, { m: 18, bg: '#f8fafc' }, 60, 360),
];
const zumzi = (pana, chei = []) => lumina(ZUMZI.filter((o) => o.k === 'ze' || Number(o.k.slice(1)) <= pana), chei);
const VORBIM = [
  { k: 'v1', e: '👀', l: 'privesc colegii', x: 110, y: 110, m: 70 },
  { k: 'v2', e: '🗣️', l: 'rar și clar', x: 312, y: 110, m: 70 },
  { k: 'v3', e: '🔗', l: 'cuvinte de legătură', x: 514, y: 110, m: 70 },
  ...coloanaCuv([['vl', 'mai întâi · apoi · în plus · în încheiere']], 280, { m: 22, bg: '#fef3c7' }),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm să descriem cu voce tare un personaj: dintr-o carte, dintr-un film sau inventat chiar de noi. Colegii care ne ascultă trebuie să-l vadă cu ochii minții.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Adică să-l recunoască fără să-l vadă? Dar de unde încep?' },

  // Planul descrierii
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca să nu sărim de la una la alta, urmăm un plan cu repere. Reperele sunt întrebările la care răspundem, una după alta. Sunt cinci.', s: { obiecte: REPERE } },
  { c: 'B', poza: 'arata', t: 'Primul reper: cine este? Spunem numele personajului, din ce carte sau din ce film vine și în ce lume trăiește. Al doilea: cum arată? Începem cu înfățișarea întreagă și ne oprim la semnul lui special.', s: { obiecte: lumina(REPERE, ['r1', 'r2']) } },
  { c: 'B', poza: 'arata', t: 'Al treilea: cum este? Numim trăsăturile lui și le dovedim cu o faptă. Al patrulea: ce îl face deosebit, de exemplu un obicei, o putere sau o dorință mare. Al cincilea: ce cred eu despre el și de ce.', s: { obiecte: lumina(REPERE, ['r3', 'r4', 'r5']) } },
  { c: 'B', q: { text: 'La ce reper spunem dacă personajul e curajos sau fricos?', rostit: null, var: ['Cum este?', 'Cum arată?', 'Cine este?'], corect: 'Cum este?', bine: 'Corect! Curajul și frica țin de felul lui de a fi, adică de trăsăturile lui.', rau: 'Cum arată ne spune înfățișarea, iar Cine este, numele. Curajos sau fricos răspunde la întrebarea Cum este?' }, s: { obiecte: lumina(REPERE, 'r3') } },

  // Un personaj din carte
  { cap: 2, c: 'B', poza: 'arata', t: 'Descriem împreună un personaj din carte: Pinocchio, din cartea scriitorului italian Carlo Collodi. Poate l-ai văzut și în filme. Cine este? O marionetă de lemn, cioplită dintr-o bucată de lemn de bătrânul Geppetto.', s: { obiecte: pino(['p1', 'p2']) } },
  { c: 'B', poza: 'arata', t: 'Cum arată? Pinocchio e făcut în întregime din lemn și se mișcă sprinten, ca un copil adevărat. Are însă un semn special: când spune o minciună, nasul i se lungește.', s: { obiecte: pino('p3') } },
  { c: 'B', q: { text: 'Care este semnul special după care îl recunoaștem pe Pinocchio?', rostit: null, var: ['nasul care se lungește', 'ochelarii rotunzi', 'aripile de fluture'], corect: 'nasul care se lungește', bine: 'Bravo! Semnul special e un detaliu doar al lui. Cum auzi de nasul care crește, știi despre cine e vorba.', rau: 'Pinocchio nu are ochelari sau aripi. Semnul lui special este nasul care se lungește când minte.' } },
  { c: 'B', poza: 'arata', t: 'Cum este? Pinocchio e neascultător: în loc să meargă la școală, își vinde abecedarul ca să intre la teatrul de păpuși. Dar are inimă bună și îl iubește pe Geppetto: când află că bătrânul a plecat să-l caute, pornește și el după el.', s: { obiecte: pino('p4') } },
  { c: 'B', q: { text: 'Ce faptă arată că Pinocchio este neascultător?', rostit: null, var: ['își vinde abecedarul', 'pornește după Geppetto', 'e făcut din lemn'], corect: 'își vinde abecedarul', bine: 'Corect! Abecedarul era pentru școală, iar el l-a dat pe un bilet la teatru.', rau: 'Plecarea după Geppetto arată inima lui bună, iar lemnul ține de cum arată. Neascultarea se vede când își vinde abecedarul.' } },
  { c: 'B', poza: 'arata', t: 'Ce îl face deosebit? Pinocchio își dorește din tot sufletul să devină un băiat adevărat. Și ce cred eu? Îmi place de el, pentru că greșește ca oricare dintre noi, dar învață din greșeli.', s: { obiecte: pino(['p5', 'p6']) } },
  { c: 'C', poza: 'bucuros', t: 'Ai descris tot personajul fără să povestești toată cartea!' },
  { c: 'B', poza: 'arata', t: 'Așa e, și e foarte important. O descriere nu e o repovestire. Alegem doar faptele care arată cum este personajul, iar finalul îl păstrăm surpriză pentru cine vrea să citească.', s: { obiecte: NU } },

  // Un personaj imaginar
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum inventăm un personaj. Reperele rămân aceleași, doar că răspunsurile le luăm din imaginație. Încearcă tu: cine este personajul tău?', s: { obiecte: zumzi(0) } },
  { c: 'C', poza: 'gandeste', t: 'Se numește Zumzi. E un robot-grădinar cât o cană și trăiește în parcul de lângă școală.', s: { obiecte: zumzi(2, ['z1', 'z2']) } },
  { c: 'B', poza: 'bucuros', t: 'Un început foarte bun! Acum spune-ne cum arată și care e semnul lui special.' },
  { c: 'C', poza: 'gandeste', t: 'E verde, merge pe roți și are o stropitoare în loc de nas. Când e vesel, i se aprinde un bec pe creștet.', s: { obiecte: zumzi(4, ['z3', 'z4']) } },
  { c: 'B', poza: 'arata', t: 'Becul care se aprinde e un semn special minunat! Mai departe: cum este Zumzi? Nu spune doar un cuvânt, ci arată-ne o faptă.' },
  { c: 'C', poza: 'gandeste', t: 'În fiecare dimineață udă toate florile din parc, chiar și pe cele mici de lângă gard, pe care nu le vede nimeni.', s: { obiecte: zumzi(5, 'z5') } },
  { c: 'B', q: { text: 'Ce trăsături arată fapta lui Zumzi?', rostit: null, var: ['harnic și grijuliu', 'leneș și uituc', 'fricos și grăbit'], corect: 'harnic și grijuliu', bine: 'Bravo! Muncește în fiecare dimineață, deci e harnic, și nu uită nici florile mici, deci e grijuliu.', rau: 'Cine udă florile în fiecare dimineață e harnic, iar cine are grijă și de florile mici e grijuliu.' } },
  { c: 'C', poza: 'bucuros', t: 'Și părerea mea: îmi place Zumzi, pentru că nu uită niciodată de nimeni, nici de cei mai mici.', s: { obiecte: zumzi(6, 'z6') } },
  { c: 'B', poza: 'arata', t: 'Când îți prezinți personajul în fața colegilor, privește-i, vorbește rar și destul de tare. Leagă reperele cu cuvinte ca mai întâi, apoi, în plus și în încheiere.', s: { obiecte: VORBIM } },
  { c: 'B', q: { text: 'Ce nu facem când descriem un personaj?', rostit: null, var: ['povestim toată cartea', 'spunem cum arată', 'spunem ce credem despre el'], corect: 'povestim toată cartea', bine: 'Corect! Alegem doar o faptă sau două care arată cum este personajul.', rau: 'Cum arată și ce credem sunt repere ale descrierii. Nu povestim însă toată cartea: aceea ar fi o repovestire.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum descriem un personaj.', s: { obiecte: [], card: { titlu: '⭐ Descriem un personaj', randuri: ['Cine este: numele, cartea sau filmul, lumea lui.', 'Cum arată: înfățișarea și semnul special.', 'Cum este: trăsăturile, dovedite cu fapte.', 'Ce îl face deosebit și ce cred eu despre el.', 'Nu povestim toată cartea și păstrăm finalul surpriză.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Reperele: cine este, cum arată, cum este, ce îl face deosebit, ce cred eu.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce reper urmează după Cine este?', null, 'Cum arată?', ['Ce cred eu?', 'Cum se termină?']),
    e('Ce este semnul special al unui personaj?', null, 'un detaliu doar al lui', ['numărul paginii', 'numele autorului'], 'Semnul special ne ajută să-l recunoaștem imediat.'),
    e('Cum arătăm că un personaj este curajos?', null, 'spunem o faptă curajoasă', ['spunem doar că e curajos', 'spunem ce culoare are'], 'O trăsătură o dovedim cu o faptă.'),
    e('De unde luăm răspunsurile pentru un personaj imaginar?', null, 'din imaginația noastră', ['din dicționar', 'de la colegul de bancă']),
    e('Ce cuvinte leagă bine reperele?', null, 'mai întâi, apoi, în plus', ['și, și, și', 'ăăă, deci, ăăă'], 'Cuvintele de legătură ne duc lin de la un reper la altul.'),
    e('Cum vorbim în fața colegilor?', null, 'rar, clar, privindu-i', ['repede, cu ochii în foaie', 'în șoaptă'], 'Colegii ne înțeleg când vorbim rar și clar și îi privim.'),
  ];
}
