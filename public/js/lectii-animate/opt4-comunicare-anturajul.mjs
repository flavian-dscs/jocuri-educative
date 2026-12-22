// Opțional „Comunicare relațională”, clasa a IV-a: Restituirea comportamentelor negative (nu iau asupra mea
// și nu dau mai departe vorba sau fapta urâtă); poziționarea în raport cu anturajul și comportamentele nocive. Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-comunicare-anturajul', titlu: 'Restitui comportamentele negative. Anturajul și comportamentele nocive', icon: '🧭', clasa: 4, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-comunicare-relationala-anturajul'] };
export const CAPITOLE = ['Pornim', 'Restitui', 'Anturajul', 'Spun nu', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const PACHET = [
  { k: 'el', e: '🧒', l: 'cel care jignește', x: 130, y: 140, m: 90 },
  { k: 'pac', e: '📦', l: 'vorba urâtă', x: 312, y: 140, m: 80 },
  { k: 'eu', e: '🧒', l: 'eu', x: 494, y: 140, m: 90 },
];
const ALEGERI = [
  et('a1', '🎒 o iau cu mine toată ziua', 312, 70, '#fecdd3', 22),
  et('a2', '➡️ o dau mai departe altcuiva', 312, 150, '#fecdd3', 22),
  et('a3', '↩️ o restitui: Nu accept vorba asta.', 312, 240, '#bbf7d0', 22),
];
const BUN = coloanaCuv([['b1', '✅ te respectă și te ascultă'], ['b2', '✅ se bucură pentru tine'], ['b3', '✅ te lasă să spui nu']], 90, { m: 24, bg: '#bbf7d0' }, 80);
const NOCIV = coloanaCuv([['n1', '🚫 râd de un coleg, îl lasă pe dinafară'], ['n2', '🚫 iau lucruri fără voie'], ['n3', '🚫 chiulesc de la ore'], ['n4', '🚫 fac provocări periculoase']], 60, { m: 22, bg: '#fecdd3' }, 70);
const NU = rand([['spun', '✋', 'spun nu'], ['propun', '💡', 'propun altceva'], ['plec', '🚶', 'plec'], ['adult', '🧑‍🏫', 'spun unui adult']], 150, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi vorbim despre vorbele și faptele urâte ale altora și despre cum le dăm înapoi, fără să le luăm cu noi. Și vorbim despre anturaj.' },
  { c: 'C', poza: 'gandeste', t: 'Ce e anturajul?' },
  { c: 'B', poza: 'arata', t: 'Anturajul sunt oamenii cu care îți petreci timpul: prietenii, colegii de joacă, grupul tău. Ei ne influențează, iar noi îi influențăm pe ei.', s: { obiecte: [{ k: 'gr', e: '🧑‍🤝‍🧑', x: 312, y: 150, m: 150 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uneori, cineva ne aruncă o vorbă urâtă, o poreclă sau o glumă care doare. E ca și cum ne-ar da un pachet urât. Avem de ales: îl luăm sau nu?', s: { obiecte: PACHET } },
  { c: 'B', poza: 'arata', t: 'Dacă îl iau, îl duc cu mine toată ziua. Sau îl dau mai departe și jignesc și eu pe altcineva. Așa, comportamentul negativ se înmulțește.', s: { obiecte: cu(ALEGERI, ['a1', 'a2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A restitui înseamnă a da înapoi. Îi întorc celuilalt pachetul, calm: Vorba asta nu mi se potrivește. Nu o accept. Comportamentul lui rămâne al lui.', s: { obiecte: cu(ALEGERI, 'a3', { lumina: true }) } },
  { c: 'B', q: { text: 'Cineva îți spune o poreclă urâtă. Ce înseamnă să restitui comportamentul?', var: ['spun calm că nu o accept și nu o duc mai departe', 'îi spun și eu o poreclă', 'o spun și altor colegi'], corect: 'spun calm că nu o accept și nu o duc mai departe', bine: 'Corect! Vorba urâtă rămâne la cel care a spus-o.', rau: 'Dacă răspund cu o poreclă sau o duc mai departe, răul se înmulțește. O restitui calm: nu o accept.' }, s: { obiecte: ALEGERI } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă tot mă doare?' },
  { c: 'B', poza: 'arata', t: 'E firesc. Vorbește cu cineva drag și amintește-ți ce știi tu despre tine. Vorba altcuiva nu spune cine ești tu.' },
  { c: 'B', q: { text: 'Ce se întâmplă dacă dai mai departe o jignire?', var: ['comportamentul negativ se înmulțește', 'jignirea dispare', 'devine o glumă bună'], corect: 'comportamentul negativ se înmulțește', bine: 'Bravo! Răul dat mai departe crește. Restituit, se oprește.', rau: 'Jignirea dată mai departe nu dispare. Ea ajunge la încă un om.' }, s: { obiecte: ALEGERI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, anturajul. Un anturaj bun te respectă, te ascultă, se bucură pentru tine și te lasă să spui nu. Cu el te simți în siguranță.', s: { obiecte: BUN } },
  { c: 'B', poza: 'arata', t: 'Uneori, un grup face lucruri nocive, adică lucruri care fac rău: râde de un coleg, îl lasă pe dinafară, ia lucruri fără voie, chiulește sau face provocări periculoase.', s: { obiecte: NOCIV } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă ceilalți spun că, dacă nu fac ca ei, nu mai fac parte din grup?' },
  { c: 'B', poza: 'arata', t: 'Asta se numește presiunea grupului. E greu, dar un grup care îți cere să faci rău nu e un grup bun pentru tine. Meriți prieteni care te plac așa cum ești.' },
  { c: 'B', q: { text: 'Care este semnul unui anturaj bun?', var: ['te lasă să spui nu', 'te obligă să faci ce vrea', 'râde de cei din jur'], corect: 'te lasă să spui nu', bine: 'Perfect! Prietenii adevărați îți respectă alegerile.', rau: 'Un grup care obligă sau râde de alții nu e un anturaj bun. Cel bun te lasă să spui nu.' }, s: { obiecte: BUN } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cum mă poziționez? Spun nu, clar și scurt: Nu, eu nu fac asta. Nu trebuie să dau multe explicații.', s: { obiecte: cu(NU, 'spun', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pot propune altceva: Hai mai bine la fotbal. Pot pleca din situație. Și pot căuta prieteni care fac lucruri bune.', s: { obiecte: cu(NU, ['propun', 'plec'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă cineva e în pericol sau ți se cere ceva care te sperie, spune unui adult de încredere: părinților, învățătoarei, consilierului școlar. Așa ai grijă de tine și de ceilalți.', s: { obiecte: cu(NU, 'adult', { lumina: true }) } },
  { c: 'B', q: { text: 'Grupul vrea să ascundă ghiozdanul unui coleg, în glumă. Ce faci?', var: ['spun nu și propun altceva', 'ajut să-l ascundem', 'filmez ce se întâmplă'], corect: 'spun nu și propun altceva', bine: 'Minunat! Ai spus nu unei glume care rănește.', rau: 'O glumă care îl supără pe altul nu e o glumă. Spun nu și propun altceva.' }, s: { obiecte: NU } },
  { c: 'B', q: { text: 'Cineva te provoacă să sari de pe un zid înalt. Ce faci?', var: ['refuz și plec', 'sar, ca să nu râdă de mine', 'îl provoc și eu pe altul'], corect: 'refuz și plec', bine: 'Bravo! Siguranța ta e mai importantă decât orice provocare.', rau: 'Provocările periculoase pot face mult rău. Refuz și plec.' }, s: { obiecte: NU } },
  { c: 'B', poza: 'arata', t: 'Activitate: desenează două cercuri. În primul, scrie ce faci bine împreună cu prietenii tăi. În al doilea, scrie lucrurile la care spui nu, oricine ți le-ar cere.', s: { obiecte: [{ k: 'c1', e: '🟢', l: 'facem împreună', x: 200, y: 150, m: 110 }, { k: 'c2', e: '🔴', l: 'spun nu', x: 424, y: 150, m: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'În cercul cu nu scriu: nu râd de alții și nu fac provocări periculoase!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: vorba urâtă o dau înapoi, iar prietenii mi-i aleg cu grijă.', s: { obiecte: [], card: { titlu: '⭐ Restitui și aleg', randuri: ['↩️ Restitui vorba urâtă: nu o iau, nu o dau mai departe', '🧭 Aleg un anturaj care mă respectă', '✋ Spun nu clar, propun altceva sau plec', '🧑‍🏫 Când e pericol, spun unui adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Restitui vorba urâtă, nu o duc mai departe. Aleg un anturaj care mă respectă și spun nu comportamentelor nocive.' });
  return [
    e('A restitui înseamnă...', 'a da înapoi', ['a păstra', 'a da mai departe']),
    e('Anturajul sunt...', 'oamenii cu care îmi petrec timpul', ['jucăriile mele', 'cărțile de pe raft']),
    e('Comportamentele nocive sunt cele care...', 'fac rău', ['fac bine', 'nu contează']),
    e('O jignire dată mai departe...', 'se înmulțește', ['dispare', 'devine laudă']),
    e('Un anturaj bun...', 'mă respectă', ['mă obligă', 'râde de mine']),
    e('Presiunea grupului înseamnă că grupul...', 'te împinge să faci ca el', ['te lasă să alegi', 'te laudă']),
    e('Grupul vrea să chiulească. Ce faci?', 'spun nu', ['merg cu ei', 'tac și îi urmez']),
    e('Ce poți face când un grup face ceva rău?', 'propun altceva sau plec', ['mă alătur', 'filmez']),
    e('Cuiva i se poate întâmpla ceva rău. Cui spui?', 'unui adult de încredere', ['nimănui', 'unui străin']),
  ];
}
