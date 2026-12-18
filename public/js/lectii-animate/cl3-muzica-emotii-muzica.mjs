// Muzică și mișcare, clasa a III-a: Ce simțim când ascultăm muzică: emoțiile pe care le trezește muzica (bucurie, liniște,
// tristețe, curaj, teamă), de unde vin (tempo, nuanță, înălțime), cum le arătăm (cuvinte, desen, mișcare, jurnal de ascultare),
// respectul pentru ce simte celălalt. Exemple din domeniul public: Anotimpurile, de Vivaldi. Profesor: Noti.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-muzica-emotii-muzica', titlu: 'Ce simțim când ascultăm muzică', icon: '💗', clasa: 3, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['3-muzica-emotii-muzica'] };
export const CAPITOLE = ['Pornim', 'Muzica și emoțiile', 'De unde vin', 'Arătăm ce simțim', 'Regula'];

const EMOTII = [['e1', '😄', 'bucurie'], ['e2', '😌', 'liniște'], ['e3', '😢', 'tristețe'], ['e4', '💪', 'curaj'], ['e5', '😨', 'teamă']];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Muzica nu se aude doar cu urechile, se simte și în inimă. Azi vorbim despre ce simțim când ascultăm muzică.', s: { obiecte: [{ k: 'inima', e: '💗', m: 110, x: 220, y: 170 }, { k: 'note', e: '🎶', m: 100, x: 410, y: 170 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu, când aud un cântec vesel, încep să bat din picior fără să-mi dau seama!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru că muzica ne trezește emoții: bucurie, liniște, tristețe, curaj sau chiar puțină teamă. Uneori, aceeași piesă ne trezește mai multe emoții, una după alta.', s: { obiecte: rand(EMOTII, 170, { m: 70 }) } },
  { c: 'B', poza: 'arata', t: 'Compozitorul Antonio Vivaldi a scris, acum aproximativ trei sute de ani, patru concerte numite Anotimpurile. În Primăvara, viorile imită ciripitul păsărilor, iar muzica e luminoasă și veselă.', s: { obiecte: rand([['pr', '🌸', 'Primăvara'], ['va', '☀️', 'Vara'], ['to', '🍂', 'Toamna'], ['ia', '❄️', 'Iarna']], 170, { m: 70 }) } },
  { c: 'B', q: { text: 'Ce emoție ne poate trezi o muzică luminoasă, cu ciripit de păsări?', var: ['bucurie', 'teamă', 'furie'], corect: 'bucurie', bine: 'Corect! Muzica luminoasă și săltăreață ne înveselește.', rau: 'O muzică luminoasă, cu ciripit de păsări, ne trezește de obicei bucurie.' }, s: { obiecte: [{ k: 'pr', e: '🌸', m: 90, x: 230, y: 170 }, { k: 'pas', e: '🐦', m: 90, x: 400, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Două persoane pot simți lucruri diferite la aceeași muzică. Nu există emoție greșită! Important este să putem spune ce am simțit și de ce.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Emoția vine din felul în care e făcută muzica. Un tempo rapid și sunete săltărețe ne înveselesc. Un tempo lent, cu nuanța piano, ne liniștește sau ne întristează.', s: { obiecte: coloanaCuv([['d1', 'rapid și săltăreț ➜ bucurie'], ['d2', 'lent și piano ➜ liniște, tristețe'], ['d3', 'jos, încet, apăsat ➜ mister']], 110, { m: 24 }, 85) } },
  { c: 'B', poza: 'arata', t: 'Sunetele joase, cântate încet și apăsat, pot da o senzație de mister sau de teamă. De aceea, în filme, muzica ne spune dinainte că urmează ceva palpitant.', s: { obiecte: [...coloanaCuv([['d1', 'rapid și săltăreț ➜ bucurie'], ['d2', 'lent și piano ➜ liniște, tristețe'], ['d3', 'jos, încet, apăsat ➜ mister']], 110, { m: 24 }, 85).map((o) => (o.k === 'd3' ? { ...o, lumina: true } : o))] } },
  { c: 'C', poza: 'bucuros', t: 'Așa e! În desenele animate, muzica se schimbă exact când apare personajul rău!' },
  { c: 'B', q: { text: 'Muzica e lentă, încetă, cu sunete legate. Ce emoție ne trezește cel mai des?', var: ['liniște', 'nerăbdare', 'furie'], corect: 'liniște', bine: 'Corect! Muzica lentă și încetă ne liniștește, ca un cântec de leagăn.', rau: 'Tempoul lent și nuanța piano ne trezesc de obicei liniște.' } },
  { c: 'B', q: { text: 'Sunete joase, încete și apăsate, ca într-un film cu mister. Ce putem simți?', var: ['mister și teamă', 'veselie', 'plictiseală'], corect: 'mister și teamă', bine: 'Bravo! Sunetele joase și apăsate ne pregătesc pentru ceva palpitant.', rau: 'Sunetele joase, încete și apăsate creează de obicei mister și puțină teamă.' }, s: { obiecte: [{ k: 'film', e: '🎬', m: 110, x: 312, y: 170 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ce simțim putem arăta în multe feluri. Putem spune în cuvinte, folosind numele emoțiilor: bucurie, liniște, nerăbdare. Putem desena ce ne-a trezit muzica, alegând culori potrivite.', s: { obiecte: rand([['a1', '💬', 'spunem'], ['a2', '🎨', 'desenăm'], ['a3', '💃', 'dansăm']], 170, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Putem și să ne mișcăm: la o muzică veselă sărim ușor, la una liniștită ne legănăm ca o frunză, iar la una solemnă pășim rar și drept.' },
  { c: 'B', poza: 'arata', t: 'Încearcă un jurnal de ascultare. După fiecare piesă scrii titlul, emoția și motivul. De exemplu: Primăvara, bucurie, pentru că viorile ciripesc vesel.', s: { obiecte: coloanaCuv([['j1', 'Piesa: Primăvara, de Vivaldi'], ['j2', 'Ce am simțit: bucurie'], ['j3', 'De ce: viorile ciripesc vesel']], 110, { m: 24, bg: '#fde68a' }, 85) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un coleg simte altceva decât mine la aceeași piesă?' },
  { c: 'B', poza: 'bucuros', t: 'Atunci ascultăm cu respect ce spune și aflăm ce a auzit în muzică. Așa descoperim că o piesă are multe fețe.' },
  { c: 'B', q: { text: 'Un coleg simte tristețe la o piesă care pe tine te liniștește. Ce facem?', var: ['îl ascultăm cu respect', 'râdem de el', 'îi spunem că greșește'], corect: 'îl ascultăm cu respect', bine: 'Corect! Fiecare simte în felul lui, iar din ce spune colegul aflăm ceva nou.', rau: 'Nu există emoție greșită. Îl ascultăm cu respect și aflăm ce a auzit în muzică.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: muzica ne trezește emoții, iar noi putem spune, desena sau dansa ce simțim.', s: { obiecte: [], card: { titlu: '⭐ Muzica și emoțiile', randuri: ['Muzica ne trezește emoții: bucurie, liniște, tristețe, teamă', 'Emoția vine din tempo, nuanță și înălțimea sunetelor', 'Spunem, desenăm sau dansăm ce simțim', 'Fiecare poate simți altceva: ascultăm cu respect'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Tempoul rapid înveselește, cel lent liniștește, sunetele joase și apăsate creează mister. Fiecare poate simți altceva.' });
  return [
    e('Un tempo rapid și sunete săltărețe ne fac să simțim...', null, 'bucurie', ['tristețe', 'teamă']),
    e('În Primăvara, de Vivaldi, viorile imită...', null, 'ciripitul păsărilor', ['tunetul', 'pașii ursului']),
    e('Doi colegi simt lucruri diferite la aceeași muzică. Este...', null, 'în regulă', ['o greșeală', 'interzis']),
    e('O muzică lentă și încetă ne poate...', null, 'liniști', ['speria tare', 'grăbi']),
    e('În jurnalul de ascultare scriem titlul, emoția și...', null, 'motivul', ['prețul', 'ora de culcare']),
    e('Sunetele joase, încete și apăsate pot crea...', null, 'mister', ['veselie', 'plictiseală']),
  ];
}
