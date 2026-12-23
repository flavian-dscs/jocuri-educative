// Opționalul Ora de fotbal, clasa a IV-a: reguli de comportament. Respectarea responsabilităților în cadrul grupei
// și al echipei (căpitanul, responsabilul cu materialele, fiecare jucător); comportamentul în lecție, în afara
// lecției și în întreceri; adoptarea unui comportament asertiv: spun calm și clar ce cred, refuz politicos
// provocările, ascult. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-fotbal-comportament', titlu: 'Comportamentul la fotbal și responsabilitățile în echipă', icon: '🤝', clasa: 4, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-ora-de-fotbal-comportament'] };
export const CAPITOLE = ['În lecție', 'Responsabilități în echipă', 'În afara lecției', 'În întreceri', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['le', '🏫', 'în lecție'], ['af', '🏡', 'în afara lecției'], ['in', '🏆', 'în întreceri']], 170, { m: 90 });
const LECTIA = coloanaCuv([['l1', '👂 ascult explicațiile profesorului'], ['l2', '👟 am echipamentul și apa mea'], ['l3', '⚽ folosesc mingile doar la exerciții'], ['l4', '🧺 ajut la strângerea materialelor']], 90, { m: 23, bg: '#bfdbfe' }, 70);
const ROLURI = coloanaCuv([['r1', '🧢 căpitanul: încurajează, vorbește politicos cu arbitrul'], ['r2', '🧺 responsabilul cu materialele: mingi, jaloane, veste'], ['r3', '👕 fiecare jucător: postul lui și ajutorul pentru colegi'], ['r4', '🔄 responsabilitățile se schimbă prin rotație']], 90, { m: 19, bg: '#fde68a' }, 70);
const AFARA = coloanaCuv([['a1', '🚗 nu jucăm mingea lângă stradă'], ['a2', '🧹 lăsăm vestiarul curat'], ['a3', '🙂 ne purtăm frumos și în pauză, și acasă'], ['a4', '🤝 respectăm vecinii și terenul de joacă']], 90, { m: 22, bg: '#bbf7d0' }, 70);
const INTRECERI = rand([['s', '🤝', 'salut adversarii'], ['r', '🧑‍⚖️', 'respect arbitrul'], ['f', '👏', 'felicit câștigătorii']], 150, { m: 80 });
const ASERTIV = [
  et('p', '🤐 tac și accept orice', 312, 90, '#e5e7eb', 21),
  et('g', '😡 strig, jignesc, împing', 312, 170, '#fecaca', 21),
  et('a', '🙂 spun calm și clar: Nu sunt de acord.', 312, 250, '#bbf7d0', 21),
];

export const PASI = [
  // În lecție
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un fotbalist adevărat se recunoaște nu doar după cum joacă, ci și după cum se poartă. Azi vorbim despre comportament: în lecție, în afara lecției și în întreceri.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'În lecție ascultăm explicațiile profesorului și nu lovim mingea cât timp el vorbește. Venim cu echipamentul potrivit și cu apa noastră. Folosim mingile doar la exerciții și ajutăm la final la strângerea materialelor.', s: { obiecte: LECTIA } },
  { c: 'B', q: { text: 'Profesorul explică un exercițiu. Ce faci cu mingea?', var: ['o țin liniștit la picior', 'o șutez spre perete', 'o arunc unui coleg'], corect: 'o țin liniștit la picior', bine: 'Corect! Așa auzi explicația și nu deranjezi pe nimeni.', rau: 'Dacă lovim mingea, nu auzim explicația și ne putem lovi colegii. O ținem liniștit la picior.' } },
  { c: 'B', poza: 'arata', t: 'Dacă ne lovim sau ne doare ceva, anunțăm imediat profesorul. Dacă un coleg a căzut, ne oprim din joc și îl ajutăm să se ridice.' },

  // Responsabilități în echipă
  { cap: 1, c: 'B', poza: 'arata', t: 'În echipă, fiecare are o responsabilitate. Căpitanul își încurajează colegii și este cel care vorbește politicos cu arbitrul. Responsabilul cu materialele are grijă de mingi, jaloane și veste. Fiecare jucător își ține postul și își ajută colegii.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Responsabilitățile se schimbă prin rotație, ca fiecare să le încerce pe toate. Când e rândul nostru, ne facem treaba până la capăt, chiar dacă nu ne place la fel de mult ca jocul.', s: { obiecte: cu(ROLURI, 'r4', { lumina: true }) } },
  { c: 'B', q: { text: 'Azi ești responsabil cu materialele. Ce faci la sfârșitul orei?', var: ['strâng mingile și jaloanele', 'plec primul acasă', 'îl las pe profesor să le strângă'], corect: 'strâng mingile și jaloanele', bine: 'Corect! Echipa se poate baza pe tine.', rau: 'O responsabilitate o duci până la capăt: la final strângi mingile și jaloanele.' } },
  { c: 'C', poza: 'gandeste', t: 'Dar eu aș vrea să fiu mereu căpitan!' },
  { c: 'B', poza: 'bucuros', t: 'Îți înțeleg dorința! Dar și colegii vor. Prin rotație, fiecare ajunge căpitan. Iar un jucător bun e de folos echipei în orice rol.' },

  // În afara lecției
  { cap: 2, c: 'B', poza: 'arata', t: 'Comportamentul bun nu se termină la ora de fotbal. În vestiar ne schimbăm repede și lăsăm totul curat. În pauză și acasă nu jucăm mingea lângă stradă și respectăm vecinii și terenul de joacă.', s: { obiecte: AFARA } },
  { c: 'B', q: { text: 'Mingea ți-a sărit pe stradă, după joacă. Ce faci?', var: ['rămân pe trotuar și chem un adult', 'fug repede după ea', 'o las și plec acasă'], corect: 'rămân pe trotuar și chem un adult', bine: 'Bravo! Siguranța ta e mai importantă decât orice minge.', rau: 'Pe stradă circulă mașini. Rămâi pe trotuar și chemi un adult.' } },
  { c: 'B', q: { text: 'Ce lași în urmă când pleci din vestiar?', var: ['un vestiar curat și ordonat', 'sticlele goale pe bancă', 'șosetele pe jos'], corect: 'un vestiar curat și ordonat', bine: 'Corect! Următoarea clasă îl găsește curat.', rau: 'Sticlele și hainele lăsate pe jos fac dezordine. Lăsăm vestiarul curat.' } },

  // În întreceri
  { cap: 3, c: 'B', poza: 'arata', t: 'În întreceri, salutăm adversarii înainte și după meci, respectăm deciziile arbitrului și felicităm câștigătorii. Dacă am câștigat, ne bucurăm fără să râdem de ceilalți. Dacă am pierdut, nu căutăm vinovați.', s: { obiecte: INTRECERI } },
  { c: 'B', poza: 'arata', t: 'Un comportament asertiv înseamnă să spunem calm și clar ce gândim, fără să tăcem de frică și fără să strigăm sau să jignim. De exemplu: Nu sunt de acord, cred că mingea a fost în teren. Hai să-l întrebăm pe arbitru!', s: { obiecte: ASERTIV } },
  { c: 'B', q: { text: 'Un adversar te jignește în timpul meciului. Ce e asertiv?', var: ['îi spun calm să se oprească și anunț arbitrul', 'îl jignesc și eu', 'îl împing'], corect: 'îi spun calm să se oprească și anunț arbitrul', bine: 'Corect! Rămâi calm și ceri ajutorul arbitrului.', rau: 'Dacă răspunzi cu jigniri sau îmbrânceli, greșești și tu. Spui calm să se oprească și anunți arbitrul.' } },
  { c: 'B', poza: 'arata', t: 'Asertiv înseamnă și să refuzăm politicos o provocare. Dacă un coleg ne îndeamnă să facem un fault intenționat, spunem: Nu, eu joc cinstit. Și îl ascultăm pe celălalt când ne spune părerea lui.' },
  { c: 'B', q: { text: 'Echipa ta a pierdut finala. Ce faci?', var: ['felicit câștigătorii', 'plec fără să salut', 'spun că arbitrul a fost de vină'], corect: 'felicit câștigătorii', bine: 'Bravo! Asta înseamnă fair-play.', rau: 'Plecatul fără salut și vina pusă pe arbitru nu sunt fair-play. Felicităm câștigătorii.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum se poartă un fotbalist adevărat.', s: { obiecte: [], card: { titlu: '⭐ Comportamentul la fotbal', randuri: ['În lecție: ascult, am echipament, ajut la materiale', 'În echipă: îmi fac responsabilitatea până la capăt', 'În afara lecției: departe de stradă, vestiar curat', 'În întreceri: salut, respect arbitrul, felicit', 'Asertiv: spun calm ce cred și refuz politicos'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În lecție ascultăm și ajutăm la materiale. În echipă ne facem responsabilitatea până la capăt. În întreceri salutăm, respectăm arbitrul și felicităm câștigătorii. Asertiv înseamnă să spunem calm ce gândim.' });
  return [
    e('Cu arbitrul vorbește politicos, pentru echipă...', null, 'căpitanul', ['toată echipa, deodată', 'spectatorii']),
    e('Responsabilitățile în echipă se schimbă...', null, 'prin rotație', ['niciodată', 'doar când vrea căpitanul']),
    e('Un coleg îți cere să faci un fault intenționat. Îi spui...', null, 'Nu, eu joc cinstit.', ['Bine, îl fac.', 'Fă-l tu!']),
    e('🤝 Înainte și după meci, adversarii...', 'Ce facem cu adversarii înainte și după meci?', 'îi salutăm', ['îi ignorăm', 'îi certăm']),
    e('Ai câștigat meciul. Te bucuri...', null, 'fără să râzi de ceilalți', ['râzând de adversari', 'strigând la ei']),
    e('Dacă te doare ceva în timpul orei, tu...', null, 'anunți imediat profesorul', ['continui fără să spui', 'pleci acasă singur']),
  ];
}
