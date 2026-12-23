// Opțional „Educație prin minibaschet”, clasa a IV-a: protecția individuală: atenuarea șocurilor (aterizarea elastică,
// căderea controlată), importanța încălzirii, respirația de refacere și ajutorul dat reciproc colegilor la exerciții. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-baschet-incalzirea-siguranta', titlu: 'Încălzirea, respirația de refacere și ajutorul reciproc', icon: '🔥', clasa: 4, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minibaschet-incalzirea-si-siguranta'] };
export const CAPITOLE = ['Pornim', 'Încălzirea', 'Atenuăm șocurile', 'Respirăm și ne ajutăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['inc', '🔥', 'încălzirea'], ['ate', '🦘', 'aterizarea moale'], ['res', '🌬️', 'respirația'], ['aj', '🤝', 'ajutorul']], 170, { m: 80 });
const INCALZIRE = [
  et('i1', '1. alergare ușoară, câteva minute', 312, 70, '#fecaca', 21),
  et('i2', '2. rotiri: gât, umeri, coate, încheieturi', 312, 135, '#fde68a', 21),
  et('i3', '3. trunchi, șolduri, genunchi, glezne', 312, 200, '#bbf7d0', 21),
  et('i4', '4. exerciții cu mingea, tot mai repede', 312, 265, '#bfdbfe', 21),
];
const SOCURI = [
  et('s1', '🦘 aterizăm pe vârfuri, genunchii îndoiți', 312, 90, '#bbf7d0', 21),
  et('s2', '🔄 când cădem, ne rostogolim pe o parte', 312, 170, '#bfdbfe', 21),
  et('s3', '🙅 nu ne sprijinim pe o mână întinsă', 312, 250, '#fecaca', 21),
];
const RESPIRATIE = [
  { k: 'nas', e: '👃', l: 'inspirăm pe nas', x: 180, y: 160, m: 80 },
  { k: 'gura', e: '😮‍💨', l: 'expirăm lung, pe gură', x: 444, y: 160, m: 80 },
  et('mers', '🚶 mergem ușor, nu ne prăbușim pe jos', 312, 300, '#fde68a', 21),
];
const AJUTOR = rand([['tin', '🤲', 'țin picioarele colegului'], ['par', '🧍', 'stau aproape, gata să ajut'], ['spun', '🗣️', 'spun „gata”, „încă o dată”']], 180, { m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. La minibaschet alergăm, frânăm și sărim. Ca să ne bucurăm de joc fără să ne lovim, avem patru obiceiuri bune: încălzirea, aterizarea moale, respirația de refacere și ajutorul dat colegilor.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Toate fac parte din protecția individuală: ce face fiecare dintre noi ca să se ferească de lovituri și de întinderi ale mușchilor.' },
  { c: 'B', q: { text: 'Ce înseamnă protecția individuală la sport?', var: ['ce fac eu ca să nu mă lovesc', 'ce face doar arbitrul', 'un fel de echipament scump'], corect: 'ce fac eu ca să nu mă lovesc', bine: 'Corect! Fiecare are grijă de corpul lui și de colegi.', rau: 'Protecția individuală înseamnă ce facem noi înșine ca să nu ne lovim.' } },

  // Încălzirea
  { cap: 1, c: 'B', poza: 'arata', t: 'Încălzirea pregătește corpul pentru efort. Inima bate mai repede, mușchii se încălzesc și devin elastici, iar articulațiile se „ung” ca o ușă care nu mai scârțâie.', s: { obiecte: INCALZIRE } },
  { c: 'B', poza: 'arata', t: 'Începem cu alergare ușoară. Apoi rotim, de sus în jos: gâtul, umerii, coatele și încheieturile mâinilor. Urmează trunchiul, șoldurile, genunchii și gleznele.', s: { obiecte: cu(INCALZIRE, ['i1', 'i2', 'i3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La final ne încălzim cu mingea: pase ușoare, dribling pe loc, apoi în mers și în alergare. Mișcările merg de la ușor la mai greu, de la încet la mai repede.', s: { obiecte: cu(INCALZIRE, 'i4', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce ne încălzim înainte de joc?', var: ['mușchii devin elastici și nu ne lovim ușor', 'ca să obosim înainte de meci', 'ca să pierdem timpul'], corect: 'mușchii devin elastici și nu ne lovim ușor', bine: 'Bravo! Un mușchi încălzit se întinde fără să ne doară.', rau: 'Fără încălzire, mușchii reci se pot întinde dureros. Încălzirea îi face elastici.' } },
  { c: 'C', poza: 'gandeste', t: 'Deci nu încep direct cu sprinturi și sărituri la coș!' },

  // Atenuăm șocurile
  { cap: 2, c: 'B', poza: 'arata', t: 'Când aterizăm după o săritură, picioarele primesc un șoc. Îl atenuăm, adică îl facem mai mic: aterizăm pe vârfuri, apoi pe toată talpa, cu genunchii îndoiți, ca niște arcuri.', s: { obiecte: cu(SOCURI, 's1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă ne dezechilibrăm și cădem, nu ne sprijinim pe o mână întinsă și țeapănă. Ne strângem bărbia la piept, coborâm cât mai aproape de podea și ne rostogolim pe o parte.', s: { obiecte: cu(SOCURI, ['s2', 's3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum atenuăm șocul la aterizare?', var: ['pe vârfuri, cu genunchii îndoiți', 'pe călcâie, cu picioarele întinse', 'pe o singură mână'], corect: 'pe vârfuri, cu genunchii îndoiți', bine: 'Corect! Genunchii îndoiți preiau șocul.', rau: 'Picioarele întinse primesc tot șocul. Aterizăm pe vârfuri, cu genunchii îndoiți.' } },
  { c: 'B', poza: 'arata', t: 'Ne ajută și echipamentul: pantofi sport legați bine, fără bijuterii, unghii tăiate. Și păstrăm distanța: nu ne îmbulzim sub coș și nu împingem colegul care sare.', s: { obiecte: rand([['pan', '👟', 'pantofi legați'], ['bij', '🚫💍', 'fără bijuterii'], ['dist', '↔️', 'păstrăm distanța']], 180, { m: 80 }) } },
  { c: 'B', q: { text: 'Un coleg sare la coș. Ce faci?', var: ['îi las loc să aterizeze', 'îl împing ușor', 'mă pun sub el'], corect: 'îi las loc să aterizeze', bine: 'Bravo! Locul de aterizare trebuie să rămână liber.', rau: 'Dacă stăm sub cel care sare, ne putem lovi amândoi. Îi lăsăm loc să aterizeze.' } },

  // Respirăm și ne ajutăm
  { cap: 3, c: 'B', poza: 'arata', t: 'După un efort mare, folosim respirația de refacere: tragem aerul adânc pe nas și îl dăm afară lung, pe gură. Mergem ușor, nu ne prăbușim pe jos. Inima se liniștește încet.', s: { obiecte: RESPIRATIE } },
  { c: 'B', q: { text: 'Cum respirăm ca să ne refacem după efort?', var: ['inspirăm pe nas, expirăm lung pe gură', 'ne ținem respirația', 'respirăm foarte scurt și repede'], corect: 'inspirăm pe nas, expirăm lung pe gură', bine: 'Corect! Respirația adâncă aduce aerul de care are nevoie corpul.', rau: 'Ca să ne refacem, inspirăm adânc pe nas și expirăm lung pe gură.' } },
  { c: 'B', poza: 'arata', t: 'La unele exerciții ne ajutăm reciproc: un coleg ne ține picioarele la abdomene, altul stă aproape când mergem pe bancă. Cine ajută e atent, ține ferm, dar blând, și vorbește cu colegul.', s: { obiecte: AJUTOR } },
  { c: 'C', poza: 'bucuros', t: 'Când îl ajut pe Matei, îl întreb dacă e gata și îl țin bine.' },
  { c: 'B', q: { text: 'Cum îl ajuți pe colegul care face un exercițiu?', var: ['sunt atent și îl țin ferm, dar blând', 'râd de el dacă greșește', 'îl las singur și plec'], corect: 'sunt atent și îl țin ferm, dar blând', bine: 'Bravo! Așa se simte în siguranță.', rau: 'Ajutorul bun e atent, ferm și blând. Nu râdem și nu plecăm.' } },
  { c: 'B', poza: 'arata', t: 'Dacă ne lovim sau ne doare ceva, ne oprim imediat și anunțăm profesorul. Nu ascundem durerea și nu continuăm jocul.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne protejăm la minibaschet.', s: { obiecte: [], card: { titlu: '⭐ Ne protejăm la minibaschet', randuri: ['Ne încălzim de la ușor la greu, de sus în jos', 'Aterizăm pe vârfuri, cu genunchii îndoiți', 'La cădere ne rostogolim, nu punem mâna întinsă', 'Refacere: inspir pe nas, expir lung pe gură', 'Ne ajutăm colegii; dacă ne doare, anunțăm profesorul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Încălzirea face mușchii elastici. Aterizăm pe vârfuri, cu genunchii îndoiți. După efort inspirăm pe nas și expirăm lung pe gură. Colegul pe care îl ajutăm îl ținem ferm, dar blând.' });
  return [
    e('Încălzirea începe cu...', null, 'alergare ușoară', ['sprinturi', 'aruncări la coș']),
    e('La încălzire, mișcările merg de la ușor la...', null, 'mai greu', ['și mai ușor', 'oprire']),
    e('Când cădem, ne rostogolim pe o parte, nu ne sprijinim pe...', null, 'o mână întinsă', ['picioare', 'minge']),
    e('După efort, expirăm lung pe...', null, 'gură', ['urechi', 'nas, foarte scurt']),
    e('🤝 Colegul pe care îl ajutăm îl ținem...', 'Cum ținem colegul pe care îl ajutăm?', 'ferm, dar blând', ['cât mai tare', 'deloc']),
    e('Dacă ne doare ceva la sport...', null, 'ne oprim și anunțăm profesorul', ['continuăm mai tare', 'ascundem durerea']),
  ];
}
