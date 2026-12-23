// Opțional „Educație prin minibaschet”, clasa a III-a: protecția individuală: de ce ne încălzim și cum (alergare
// ușoară, rotiri de la cap la glezne, exerciții cu mingea); atenuarea șocurilor (aterizarea pe vârfuri, cu genunchii
// îndoiți; căderea „moale”); respirația de refacere după efort; ajutorul și sprijinul reciproc între colegi; anunțăm
// profesorul când ne doare ceva. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-baschet-incalzire-siguranta', titlu: 'Încălzirea, respirația și siguranța', icon: '🔥', clasa: 3, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minibaschet-incalzirea-si-siguranta'] };
export const CAPITOLE = ['Încălzirea', 'Aterizăm și cădem moale', 'Respirația de refacere', 'Ne ajutăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['inc', '🔥', 'încălzirea'], ['ate', '🦘', 'aterizarea'], ['res', '🌬️', 'respirația'], ['aj', '🤝', 'ajutorul']], 170, { m: 80 });
const ORDINE = coloanaCuv([['o1', '1. alergare ușoară, 2–3 ture'], ['o2', '2. rotiri: cap, umeri, brațe, șold, genunchi, glezne'], ['o3', '3. exerciții ușoare cu mingea']], 100, { m: 21, bg: '#fee2e2' }, 90);
const DE_CE = [
  { k: 'mus', e: '💪', l: 'mușchii se încălzesc', m: 70, x: 120, y: 160 },
  { k: 'art', e: '🦵', l: 'articulațiile se pregătesc', m: 70, x: 312, y: 160 },
  { k: 'ini', e: '❤️', l: 'inima pornește încet', m: 70, x: 504, y: 160 },
  et('mai', 'ne lovim și ne întindem mai rar', 312, 320, '#bbf7d0', 21),
];
const ATERIZARE = [
  { k: 'sus', e: '🦘', m: 80, x: 140, y: 140 },
  et('a1', 'pe vârfuri, apoi pe toată talpa', 400, 100, '#bfdbfe', 21),
  et('a2', 'genunchii se îndoaie: aterizare moale', 400, 180, '#dbeafe', 21),
  et('a3', 'pe ambele picioare, depărtate', 400, 260, '#eff6ff', 21),
];
const CADERE = [
  { k: 'cad', e: '🤸', l: 'mă las moale și mă rostogolesc', m: 90, x: 170, y: 170 },
  { k: 'cap', e: '🙆', l: 'îmi feresc capul', m: 90, x: 454, y: 170 },
  et('nu', 'nu împing și nu pun piedică: așa nu cade nimeni', 312, 320, '#fee2e2', 20),
];
const RESPIRATIE = [
  { k: 'nas', e: '👃', l: 'inspir adânc pe nas', m: 80, x: 170, y: 150 },
  { k: 'gura', e: '🌬️', l: 'expir lung pe gură', m: 80, x: 454, y: 150 },
  et('mers', 'merg ușor, nu mă așez brusc', 312, 300, '#dcfce7', 22),
];
const AJUTOR = [
  { k: 'tin', e: '🤝', l: 'țin colegul de mână la exerciții', m: 80, x: 120, y: 160 },
  { k: 'rid', e: '🙋', l: 'îl ajut să se ridice', m: 80, x: 312, y: 160 },
  { k: 'prof', e: '🧑‍🏫', l: 'anunț profesorul', m: 80, x: 504, y: 160 },
  et('doare', 'Mă doare ceva? Spun imediat!', 312, 320, '#fef3c7', 22),
];

export const PASI = [
  // Încălzirea
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Înainte de minge, învățăm să ne protejăm: cum ne încălzim, cum aterizăm, cum respirăm după efort și cum ne ajutăm colegii.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Încălzirea pregătește corpul pentru joc. Mușchii se încălzesc, articulațiile se pregătesc, iar inima pornește încet, nu deodată. Așa ne lovim și ne întindem mai rar.', s: { obiecte: DE_CE } },
  { c: 'B', poza: 'arata', t: 'Ordinea încălzirii: întâi alergare ușoară. Apoi rotiri, de sus în jos: capul, umerii, brațele, șoldurile, genunchii și gleznele. La final, exerciții ușoare cu mingea.', s: { obiecte: ORDINE } },
  { c: 'B', q: { text: 'De ce ne încălzim înainte de joc?', var: ['ca să ne pregătim mușchii și articulațiile', 'ca să obosim înainte de joc', 'ca să nu mai jucăm'], corect: 'ca să ne pregătim mușchii și articulațiile', bine: 'Corect! Un corp încălzit se mișcă mai bine și mai în siguranță.', rau: 'Încălzirea pregătește mușchii și articulațiile, ca să ne lovim mai rar.' } },
  { c: 'B', q: { text: 'Cu ce începe încălzirea?', var: ['cu alergare ușoară', 'cu aruncări puternice la coș', 'cu sprinturi cât mai rapide'], corect: 'cu alergare ușoară', bine: 'Bravo! Pornim ușor, apoi creștem ritmul.', rau: 'Încălzirea începe cu alergare ușoară; efortul crește treptat.' } },

  // Aterizăm și cădem moale
  { cap: 1, c: 'B', poza: 'arata', t: 'În minibaschet sărim des: după minge, la aruncare, la recuperare. Ca să atenuăm șocul, aterizăm întâi pe vârfuri, apoi pe toată talpa, cu genunchii îndoiți, pe ambele picioare.', s: { obiecte: ATERIZARE } },
  { c: 'C', poza: 'gandeste', t: 'Adică genunchii mei sunt ca niște arcuri care se strâng ușor!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Genunchii îndoiți iau șocul. Dacă aterizăm cu picioarele întinse, ne putem lovi și ne doare.' },
  { c: 'B', q: { text: 'Cum aterizăm după o săritură?', var: ['pe vârfuri, cu genunchii îndoiți', 'pe călcâie, cu picioarele întinse', 'pe un singur picior, țeapăn'], corect: 'pe vârfuri, cu genunchii îndoiți', bine: 'Corect! Aterizarea moale ne protejează genunchii și gleznele.', rau: 'Aterizăm pe vârfuri, apoi pe toată talpa, cu genunchii îndoiți.' } },
  { c: 'B', poza: 'arata', t: 'Uneori ne dezechilibrăm. Atunci ne lăsăm moale și ne rostogolim, ne ferim capul și nu ne încordăm. Și, ca nimeni să nu cadă, nu împingem și nu punem piedică.', s: { obiecte: CADERE } },
  { c: 'B', q: { text: 'Ce facem ca să nu cadă colegii în joc?', var: ['nu împingem și nu punem piedică', 'alergăm cu ochii închiși', 'ne agățăm de tricoul lor'], corect: 'nu împingem și nu punem piedică', bine: 'Bravo! Jocul curat e și un joc sigur.', rau: 'Ca nimeni să nu cadă, nu împingem și nu punem piedică.' } },

  // Respirația de refacere
  { cap: 2, c: 'B', poza: 'arata', t: 'După un efort mare, respirăm ca să ne refacem: inspirăm adânc pe nas și expirăm lung pe gură. Mergem ușor câțiva pași, nu ne așezăm brusc pe jos.', s: { obiecte: RESPIRATIE } },
  { c: 'B', poza: 'arata', t: 'Respirația de refacere liniștește inima și ne ajută să revenim repede în joc. O facem după sprinturi, în pauze și la sfârșitul orei.' },
  { c: 'B', q: { text: 'Cum respirăm ca să ne refacem după efort?', var: ['inspir pe nas, expir lung pe gură', 'îmi țin respirația mult', 'respir foarte repede, scurt'], corect: 'inspir pe nas, expir lung pe gură', bine: 'Corect! Respirația adâncă și lungă ne liniștește.', rau: 'Inspirăm adânc pe nas și expirăm lung pe gură.' } },

  // Ne ajutăm
  { cap: 3, c: 'B', poza: 'arata', t: 'La unele exerciții ne ajutăm în perechi: îl țin pe coleg de mână sau de umăr ca să nu se dezechilibreze. Dacă un coleg cade, îl ajut să se ridice, cu grijă.', s: { obiecte: cu(AJUTOR, ['tin', 'rid'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă te doare ceva sau un coleg s-a lovit, anunți imediat profesorul. Nu ascundem durerea și nu mutăm singuri un coleg care s-a lovit.', s: { obiecte: cu(AJUTOR, ['prof', 'doare'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg s-a lovit la gleznă și îl doare. Ce faci?', var: ['anunț imediat profesorul', 'îi spun să continue', 'râd și plec'], corect: 'anunț imediat profesorul', bine: 'Corect! Profesorul știe cum să-l ajute.', rau: 'Când cineva s-a lovit, anunțăm imediat profesorul.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne protejăm la minibaschet.', s: { obiecte: [], card: { titlu: '⭐ În siguranță la minibaschet', randuri: ['Ne încălzim: alergare, rotiri, mingea', 'Aterizăm pe vârfuri, cu genunchii îndoiți', 'Nu împingem, nu punem piedică', 'Respirăm: pe nas, apoi lung pe gură', 'Ne ajutăm și anunțăm profesorul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ne încălzim treptat, aterizăm moale, cu genunchii îndoiți, respirăm adânc după efort, ne ajutăm colegii și anunțăm profesorul când ne doare ceva.' });
  return [
    e('Încălzirea se face...', null, 'înainte de joc', ['doar după joc', 'niciodată']),
    e('Rotirile din încălzire le facem de la...', null, 'cap spre glezne', ['glezne spre unghii', 'minge spre coș']),
    e('La aterizare, genunchii sunt...', null, 'îndoiți', ['întinși, țepeni', 'lipiți de piept']),
    e('După un sprint, ne refacem...', null, 'mergând ușor și respirând adânc', ['așezându-ne brusc pe jos', 'ținându-ne respirația']),
    e('Dacă ne doare ceva, anunțăm...', null, 'profesorul', ['doar mingea', 'pe nimeni']),
    e('Un coleg a căzut. Îl ajutăm...', null, 'să se ridice, cu grijă', ['trăgându-l brusc de braț', 'râzând de el']),
  ];
}
