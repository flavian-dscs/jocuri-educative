// Educație pentru sănătate (opțional), clasa a III-a: Când mi-e teamă (reacții la teamă: față de învățător, părinți, note/calificative; cum ne liniștim și cui cerem ajutor). Profesor: Trusi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-sanatate-teama', titlu: 'Când mi-e teamă: de învățător, de părinți, de note', icon: '💛', clasa: 3, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-sanatate-teama'] };
export const CAPITOLE = ['Pornim', 'Ce este teama', 'Teama de note', 'Învățătorul și părinții', 'Ne liniștim', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const SEMNE = rand([['i', '💓', 'inima bate tare'], ['b', '🌀', 'burta strânsă'], ['m', '💦', 'mâini transpirate'], ['f', '🏃', 'vrem să fugim']], 150, { m: 80 });
const CALM = coloanaCuv([['c1', '🎈 respirația balonului'], ['c2', '🗣️ spun cuiva ce simt'], ['c3', '📚 mă pregătesc din timp'], ['c4', '💭 îmi spun: pot să încerc']], 70, { m: 26, bg: '#bbf7d0' }, 70);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi vorbim despre o emoție pe care o simțim toți, copii și adulți: teama.' },
  { c: 'C', poza: 'gandeste', t: 'Mâine avem test la matematică. Mi-e teamă că o să iau un calificativ mic și că se vor supăra părinții.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'E normal să-ți fie teamă uneori. Teama ne ajută să fim atenți în fața unui pericol. Dar, uneori, teama e mai mare decât lucrul de care ne temem.', s: { obiecte: [{ k: 't', e: '😟', x: 312, y: 150, m: 150 }] } },
  { c: 'B', q: { text: 'Este normal să-ți fie teamă uneori?', var: ['da, toți simțim teamă uneori', 'nu, doar copiii mici se tem', 'nu, e o rușine'], corect: 'da, toți simțim teamă uneori', bine: 'Bravo! Teama e o emoție firească, la orice vârstă.', rau: 'Toți oamenii, copii și adulți, simt teamă uneori. Nu e nicio rușine.' } },
  { c: 'B', poza: 'arata', t: 'Corpul ne arată când ne e teamă. Inima bate tare, burta se strânge, mâinile transpiră, iar uneori vrem să fugim sau să ne ascundem.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'Care este un semn că ne e teamă?', var: ['inima bate tare', 'ne e foame', 'ne crește părul'], corect: 'inima bate tare', bine: 'Corect! Corpul ne spune că ne e teamă.', rau: 'Când ne e teamă, inima bate tare, burta se strânge și mâinile transpiră.' }, s: { obiecte: SEMNE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Mulți copii se tem de note și de calificative. Dar un calificativ nu spune cât valorezi tu ca om. El arată doar ce ai învățat până acum și ce mai ai de exersat.', s: { obiecte: [et('n1', '📋 calificativul arată ce am învățat', 312, 110, '#bfdbfe', 24), et('n2', '❤️ nu arată cât valorez eu', 312, 210, '#bbf7d0', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Și ce pot face ca să-mi fie mai puțin teamă de test?' },
  { c: 'B', poza: 'arata', t: 'Cea mai bună armă împotriva fricii de test este pregătirea. Învață puțin în fiecare zi, nu totul în ultima seară. Și dormi bine înainte de test.', s: { obiecte: rand([['z', '📚', 'puțin, zilnic'], ['s', '😴', 'somn bun'], ['m', '🍎', 'mic dejun']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ai primit un calificativ mai mic decât voiai. Ce înseamnă?', var: ['că mai am ceva de exersat', 'că nu sunt bun de nimic', 'că nu mai trebuie să învăț'], corect: 'că mai am ceva de exersat', bine: 'Bravo! Calificativul îți arată drumul, nu cine ești.', rau: 'Un calificativ mic nu spune că nu ești bun. Îți arată doar ce mai ai de exersat.' } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Uneori mi-e teamă să ridic mâna la ore. Dacă spun ceva greșit?' },
  { c: 'B', poza: 'arata', t: 'Învățătorul este acolo ca să te ajute să înveți. Greșelile fac parte din învățare. Când întrebi ce nu ai înțeles, înveți tu și învață și colegii care nu au îndrăznit să întrebe.', s: { obiecte: [{ k: 'i', e: '🧑‍🏫', x: 200, y: 150, m: 120 }, { k: 'm', e: '🙋', x: 430, y: 150, m: 120, l: 'întreb' }] } },
  { c: 'B', q: { text: 'Nu ai înțeles un exercițiu. Ce faci?', var: ['ridic mâna și întreb', 'tac și ghicesc', 'copiez de la colegul de bancă'], corect: 'ridic mâna și întreb', bine: 'Perfect! O întrebare e un pas spre înțelegere.', rau: 'Dacă tăcem, rămânem cu nelămurirea. Învățătorul se bucură când întrebăm.' } },
  { c: 'B', poza: 'arata', t: 'Uneori ne e teamă că se supără părinții. E firesc. Dar e mai bine să le spunem adevărul. Ascunderea face teama tot mai mare, iar adevărul o face mai mică.', s: { obiecte: [et('a1', '🙈 ascund → teama crește', 312, 110, '#fecdd3', 26), et('a2', '🗣️ spun adevărul → teama scade', 312, 210, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'Poți începe așa: Mi-e teamă să vă spun ceva, dar vreau să vă spun adevărul. Părinții te iubesc și când greșești. Împreună puteți găsi o soluție.', s: { obiecte: [{ k: 'f', e: '👨‍👩‍👧', x: 312, y: 150, m: 150 }] } },
  { c: 'B', q: { text: 'Ai greșit la test și ți-e teamă de părinți. Ce faci?', var: ['le spun adevărul', 'ascund testul', 'spun că s-a pierdut'], corect: 'le spun adevărul', bine: 'Corect! Adevărul ușurează teama și aduce ajutor.', rau: 'Când ascundem, teama crește. Când spunem adevărul, părinții ne pot ajuta.' } },
  { c: 'B', poza: 'arata', t: 'Dacă teama ta e foarte mare, dacă te doare burta în fiecare dimineață sau dacă acasă ori la școală nu te simți în siguranță, vorbește cu un adult de încredere. Poate fi învățătorul, un părinte sau consilierul școlii.', s: { obiecte: rand([['i', '🧑‍🏫', 'învățătorul'], ['p', '👩', 'un părinte'], ['c', '🧑‍💼', 'consilierul']], 150, { m: 90 }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Avem și unelte ca să ne liniștim. Prima este respirația balonului. Inspiri pe nas și umfli burta ca pe un balon. Apoi expiri încet pe gură, ca și cum ai sufla într-o lumânare fără să o stingi.', s: { obiecte: cu(CALM, 'c1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai poți spune cuiva ce simți. Te poți pregăti din timp. Și poți să-ți spui în gând: Pot să încerc. Nu trebuie să fie perfect.', s: { obiecte: cu(CALM, ['c2', 'c3', 'c4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum faci respirația balonului?', var: ['inspir pe nas, umflu burta, expir încet', 'îmi țin respirația cât pot', 'respir foarte repede'], corect: 'inspir pe nas, umflu burta, expir încet', bine: 'Bravo! Respirația lentă liniștește inima.', rau: 'Respirația balonului e lentă: inspiri pe nas, umfli burta și expiri încet pe gură.' }, s: { obiecte: CALM } },
  { c: 'B', poza: 'arata', t: 'Activitate: fă acum respirația balonului de cinci ori. Apoi scrie pe un bilețel de ce ți-e teamă uneori și cine sunt adulții cu care poți vorbi. Păstrează bilețelul în penar.', s: { obiecte: [{ k: 'b', e: '🎈', x: 200, y: 140, m: 120, l: 'de cinci ori' }, { k: 'bl', e: '📝', x: 430, y: 140, m: 120, l: 'bilețelul meu' }] } },
  { c: 'C', poza: 'bucuros', t: 'Am respirat ca un balon și mi s-a liniștit inima. Diseară le spun părinților de test și învățăm împreună.' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: teama e normală, iar tu știi acum ce poți face cu ea.', s: { obiecte: [], card: { titlu: '⭐ Când mi-e teamă', randuri: ['Teama e normală, toți o simțim', 'Calificativul arată ce mai am de exersat', 'Întreb la ore și spun adevărul acasă', 'Respirația balonului și un adult de încredere'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Teama e normală. Ne liniștim respirând lent, vorbim cu un adult de încredere și ne pregătim din timp.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Teama este...', 'o emoție pe care o simțim toți', ['o boală', 'o rușine']),
    e('Când ne e teamă, inima...', 'bate tare', ['se oprește', 'cântă']),
    e('Un calificativ arată...', 'ce am învățat și ce mai am de exersat', ['cât valorez ca om', 'dacă mă iubesc părinții']),
    e('Înainte de test ne ajută...', 'să învățăm puțin în fiecare zi', ['să învățăm totul în ultima seară', 'să nu dormim']),
    e('La ore nu ai înțeles ceva. Tu...', 'întrebi învățătorul', ['taci', 'ghicești']),
    e('Ascunsul unui test...', 'face teama mai mare', ['face teama să dispară', 'e o idee bună']),
    e('🎈 Respirația balonului înseamnă...', 'inspir pe nas, expir încet', ['respir foarte repede', 'nu respir deloc']),
    e('Dacă teama e foarte mare, vorbesc cu...', 'un adult de încredere', ['nimeni', 'un necunoscut pe internet']),
    e('Greșelile la școală...', 'fac parte din învățare', ['sunt o rușine', 'trebuie ascunse']),
    e('Ce îți poți spune în gând?', 'Pot să încerc.', ['Sigur greșesc.', 'Nu sunt în stare.']),
  ];
}
