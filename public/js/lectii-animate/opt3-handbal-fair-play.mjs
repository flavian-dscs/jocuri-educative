// Minihandbal (opțional), clasa a III-a: fair-play – comportamentul în lecție, în afara lecției și în întreceri;
// responsabilitățile în echipă; comunicarea verbală și nonverbală cu partenerii; respectul față de adversari,
// arbitri și spectatori; rolurile de arbitru și de căpitan de echipă. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-handbal-fair-play', titlu: 'Fair-play în minihandbal', icon: '🤝', clasa: 3, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minihandbal-fair-play'] };
export const CAPITOLE = ['Pornim', 'Comportamentul', 'Echipa și comunicarea', 'Arbitru și căpitan', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['resp', '🤝', 'respect'], ['echipa', '👫', 'echipă'], ['vorba', '🗣️', 'comunicare'], ['rol', '🧢', 'roluri']], 170, { m: 80 });
const LOCURI = [
  et('l1', 'în lecție: ascult, aștept rândul, am grijă de materiale', 312, 100, '#bfdbfe', 18),
  et('l2', 'în afara lecției: vestiar în ordine, igienă, salut', 312, 180, '#eff6ff', 18),
  et('l3', 'în întreceri: joc corect, accept rezultatul', 312, 260, '#fde68a', 18),
];
const RESPECT = rand([['adv', '🤾', 'adversarii'], ['arb', '🧑‍⚖️', 'arbitrii'], ['spec', '👏', 'spectatorii']], 170, { m: 90 });
const COMUNICARE = [
  et('v', 'cu vorbe: Aici! Al meu! Bravo! Nu-i nimic!', 312, 100, '#bbf7d0', 19),
  et('n', 'fără vorbe: privirea, mâna ridicată, 👍', 312, 180, '#bfdbfe', 19),
  et('nu', 'fără porecle, fără strigăte urâte', 312, 260, '#fecaca', 19),
];
const ROLURI = [
  { k: 'cap', e: '🧢', m: 90, x: 170, y: 150, l: 'căpitanul' },
  { k: 'arb', e: '🧑‍⚖️', m: 90, x: 454, y: 150, l: 'arbitrul' },
  et('c1', 'încurajează, vorbește calm', 170, 290, '#fde68a', 18),
  et('a1', 'corect, neutru, clar', 454, 290, '#bfdbfe', 18),
];
const RESPONS = coloanaCuv([['r1', 'îmi țin postul și mă repliez'], ['r2', 'pasez și colegilor mai puțin buni'], ['r3', 'ajut la adusul și strânsul materialelor']], 110, { m: 21, bg: '#bbf7d0' }, 85);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Fair-play înseamnă joc corect. Un jucător fair-play respectă regulile, colegii, adversarii și arbitrii, și se poartă frumos și când câștigă, și când pierde.', s: { obiecte: START } },
  { c: 'B', q: { text: 'Ce înseamnă fair-play?', var: ['joc corect și respect', 'să câștigi oricum', 'să joci doar cu prietenii'], corect: 'joc corect și respect', bine: 'Corect! Joc corect, cu respect pentru toți.', rau: 'Fair-play înseamnă joc corect, cu respect pentru reguli și pentru oameni.' } },

  // Comportamentul
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne purtăm frumos peste tot. În lecție ascultăm profesorul, ne așteptăm rândul și avem grijă de mingi și de porți. În afara lecției, în vestiar, păstrăm ordinea, ne spălăm pe mâini după joc și ne salutăm.', s: { obiecte: cu(LOCURI, ['l1', 'l2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În întreceri jucăm corect, chiar dacă arbitrul nu vede. La final, strângem mâna adversarilor, oricare ar fi rezultatul. Când câștigăm, nu râdem de cei care au pierdut. Când pierdem, îi felicităm pe câștigători.', s: { obiecte: cu(LOCURI, 'l3', { lumina: true }) } },
  { c: 'B', q: { text: 'Echipa ta a pierdut meciul. Ce faci?', var: ['îi felicit pe câștigători', 'plec supărat fără să salut', 'arunc mingea de supărare'], corect: 'îi felicit pe câștigători', bine: 'Bravo! Așa face un jucător fair-play.', rau: 'Și când pierdem, strângem mâna adversarilor și îi felicităm.' } },
  { c: 'B', poza: 'arata', t: 'Respectăm adversarii, pentru că fără ei nu există meci. Respectăm arbitrii, chiar și când nu suntem de acord cu ei. Respectăm spectatorii, iar noi, când suntem spectatori, încurajăm frumos, fără să jignim pe nimeni.', s: { obiecte: RESPECT } },
  { c: 'B', q: { text: 'Ești spectator la un meci. Cum încurajezi?', var: ['frumos, fără să jignesc pe nimeni', 'strigând porecle adversarilor', 'fluierând la arbitru'], corect: 'frumos, fără să jignesc pe nimeni', bine: 'Corect! Încurajăm echipa noastră, nu jignim pe nimeni.', rau: 'Spectatorii încurajează frumos și nu jignesc jucătorii sau arbitrii.' } },

  // Echipa și comunicarea
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare are responsabilități în echipă: își ține postul, se întoarce în apărare, pasează și colegilor care se descurcă mai greu și ajută la adusul și strânsul materialelor.', s: { obiecte: RESPONS } },
  { c: 'B', q: { text: 'Un coleg se descurcă mai greu cu mingea. Ce faci?', var: ['îi pasez și lui și îl încurajez', 'nu-i dau niciodată mingea', 'râd când o scapă'], corect: 'îi pasez și lui și îl încurajez', bine: 'Bravo! Așa învață și el, iar echipa crește.', rau: 'Îi pasăm și lui și îl încurajăm. Fiecare coleg face parte din echipă.' }, s: { obiecte: cu(RESPONS, 'r2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Comunicăm cu colegii prin vorbe scurte și clare: Aici!, Al meu!, Bravo!, Nu-i nimic! Comunicăm și fără vorbe: cu privirea, cu mâna ridicată, cu degetul mare ridicat.', s: { obiecte: COMUNICARE } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un coleg greșește o pasă, pot să-l cert?' },
  { c: 'B', poza: 'bucuros', t: 'Nu, {nume}. Îi spui: Nu-i nimic, data viitoare! Un cuvânt bun îl ajută mai mult decât o ceartă. Și noi greșim uneori.', s: { obiecte: cu(COMUNICARE, 'v', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum îi arăți unui coleg că ești liber, fără să vorbești?', var: ['ridic mâna și îl privesc', 'mă întorc cu spatele', 'mă ascund după un adversar'], corect: 'ridic mâna și îl privesc', bine: 'Corect! Comunicarea nonverbală.', rau: 'Ridicăm mâna și căutăm privirea colegului. Așa comunicăm fără vorbe.' } },

  // Arbitru și căpitan
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori primim un rol. Căpitanul de echipă își încurajează colegii, vorbește calm cu arbitrul în numele echipei și salută primul echipa adversă. Arbitrul trebuie să fie corect, să nu țină cu nicio echipă și să-și arate clar deciziile.', s: { obiecte: ROLURI } },
  { c: 'B', q: { text: 'Ce face un căpitan bun?', var: ['își încurajează colegii și vorbește calm', 'se ceartă cu arbitrul', 'dă ordine răstit'], corect: 'își încurajează colegii și vorbește calm', bine: 'Bravo! Căpitanul e un exemplu pentru echipă.', rau: 'Căpitanul își încurajează colegii și vorbește calm cu arbitrul.' }, s: { obiecte: cu(ROLURI, ['cap', 'c1'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ești arbitru la un meci al colegilor. Cum trebuie să fii?', var: ['corect cu ambele echipe', 'mai bun cu prietenii mei', 'atent doar la o echipă'], corect: 'corect cu ambele echipe', bine: 'Corect! Arbitrul e neutru.', rau: 'Arbitrul este corect cu ambele echipe și nu ține cu nimeni.' }, s: { obiecte: cu(ROLURI, ['arb', 'a1'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un gest fair-play: dacă un adversar cade, oprim jocul sau îl ajutăm să se ridice și chemăm profesorul dacă îl doare. Când greșim față de cineva, ne cerem scuze.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce înseamnă fair-play.', s: { obiecte: [], card: { titlu: '⭐ Fair-play în minihandbal', randuri: ['Jucăm corect și respectăm regulile', 'Respectăm adversarii, arbitrii și spectatorii', 'Comunicăm frumos: cu vorbe și cu gesturi', 'Căpitanul încurajează; arbitrul e corect', 'La final, strângem mâna adversarilor'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fair-play înseamnă joc corect și respect pentru colegi, adversari, arbitri și spectatori. Comunicăm cu vorbe scurte și cu gesturi, fără jigniri. Căpitanul încurajează și vorbește calm; arbitrul e corect cu ambele echipe. La final, strângem mâna adversarilor.' });
  return [
    e('🤝 La finalul meciului...', 'Ce facem la finalul meciului?', 'strângem mâna adversarilor', ['plecăm fără să salutăm', 'ne certăm cu arbitrii']),
    e('Un coleg a greșit o pasă. Îi spun...', null, 'Nu-i nimic, data viitoare!', ['Ești cel mai slab!', 'Nu mai joc cu tine!']),
    e('Mâna ridicată spre un coleg este comunicare...', null, 'nonverbală', ['verbală', 'scrisă']),
    e('Căpitanul vorbește cu arbitrul...', null, 'calm', ['țipând', 'jignind']),
    e('Arbitrul trebuie să fie...', null, 'corect cu ambele echipe', ['de partea prietenilor', 'cât mai supărat']),
    e('După joc, în vestiar...', null, 'păstrăm ordinea', ['aruncăm hainele pe jos', 'lovim ușile']),
  ];
}
