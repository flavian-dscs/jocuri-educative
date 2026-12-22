// Opțional „Start în aventura cunoașterii Universului”, clasa I: Imponderabilitatea – ce este gravitația, de ce plutesc
// astronauții, cum se hrănesc în spațiu, gustul mâncării, cum se schimbă corpul în spațiu. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'opt1-univers-imponderabilitatea', titlu: 'Plutind în spațiu: imponderabilitatea și hrana astronauților', icon: '🧑‍🚀', clasa: 1, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-aventura-universului-imponderabilitatea'] };
export const CAPITOLE = ['Pornim', 'Gravitația', 'Plutim', 'Masa în spațiu', 'Corpul în spațiu', 'Regula'];

const PLUTESC = [
  { k: 'astro', e: '🧑‍🚀', x: 200, y: 140, m: 110, cls: 'pulseaza' },
  { k: 'creion', e: '✏️', x: 400, y: 90, m: 50 },
  { k: 'apa', e: '💧', x: 470, y: 200, m: 50 },
  { k: 'mar', e: '🍏', x: 340, y: 250, m: 50 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm cum e să plutești în spațiu și ce mănâncă astronauții.' },
  { c: 'C', poza: 'bucuros', t: 'Să plutesc ca un balon? Ce distractiv!', s: { obiecte: [{ k: 'astro', e: '🧑‍🚀', x: 312, y: 150, m: 130 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai întâi, un experiment simplu: ține o minge în mână și dă-i drumul. Ce se întâmplă?', s: { obiecte: [{ k: 'mana', e: '✋', x: 312, y: 70, m: 70 }, { k: 'minge', e: '⚽', x: 312, y: 140, m: 60 }] } },
  { c: 'C', poza: 'gandeste', t: 'Cade pe jos, bineînțeles!', s: { obiecte: [{ k: 'mana', e: '✋', x: 312, y: 70, m: 70 }, { k: 'minge', e: '⚽', x: 312, y: 300, m: 60 }] } },
  { c: 'B', poza: 'arata', t: 'Mingea cade pentru că Pământul trage totul spre el. Această putere nevăzută se numește gravitație.', s: { obiecte: [{ k: 'glob', e: '🌍', x: 312, y: 230, m: 150 }, { k: 'minge', e: '⚽', x: 312, y: 70, m: 50 }, { k: 'jos', w: '↓', x: 312, y: 130, m: 50, c: '#fef9c3' }], creta: ['gravitația'], cretaY: 20 } },
  { c: 'B', poza: 'arata', t: 'Gravitația ne ține cu picioarele pe pământ și face ploaia să cadă. Tot ea ține Luna pe drumul ei, în jurul Pământului.', s: { obiecte: rand([['picioare', '🧍'], ['ploaie', '🌧️'], ['luna', '🌙']], 160, { m: 90 }), creta: [] } },
  { c: 'B', q: { text: 'Cum se numește puterea care trage lucrurile spre Pământ?', var: ['gravitație', 'lumină', 'vânt'], corect: 'gravitație', bine: 'Corect! Gravitația trage totul spre Pământ.', rau: 'Lumina și vântul nu trag lucrurile în jos. Puterea aceasta se numește gravitație.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Astronauții din stația spațială plutesc. Ei nu își simt greutatea. Spunem că sunt în imponderabilitate.', s: { obiecte: PLUTESC, creta: ['imponderabilitate'], cretaY: 310 } },
  { c: 'B', poza: 'arata', t: 'De ce? Stația zboară foarte repede în jurul Pământului, iar astronauții cad mereu împreună cu ea, fără să ajungă jos. Așa că totul plutește.' },
  { c: 'B', poza: 'arata', t: 'Acolo, apa nu curge din pahar. Ea se adună în bile mici, care plutesc prin aer.', s: { obiecte: [{ k: 'b1', e: '💧', x: 220, y: 120, m: 50 }, { k: 'b2', e: '💧', x: 330, y: 190, m: 60 }, { k: 'b3', e: '💧', x: 430, y: 110, m: 44 }], creta: [] } },
  { c: 'B', q: { text: 'Ce se întâmplă cu un creion scăpat în stația spațială?', var: ['plutește', 'cade pe jos', 'se topește'], corect: 'plutește', bine: 'Bravo! În stație, creionul plutește, ca și astronauții.', rau: 'Pe Pământ, creionul ar cădea. În stația spațială, el plutește.' }, s: { obiecte: PLUTESC } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hrana astronauților vine în pungi și cutii bine închise, ca să nu zboare firimituri prin stație.', s: { obiecte: rand([['punga', '🥫', 'cutii'], ['tava', '🍱', 'tăviță'], ['pai', '🧃', 'apă cu pai']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'În loc de pâine, care face multe firimituri, ei mănâncă adesea lipii. Apa o beau cu un pai, dintr-o pungă specială.', s: { obiecte: rand([['paine', '🍞', 'pâine'], ['lipie', '🫓', 'lipie']], 160, { m: 100 }).map((o) => (o.k === 'paine' ? { ...o, tai: true } : o)) } },
  { c: 'B', poza: 'arata', t: 'Tăvița cu mâncare se prinde de masă, ca să nu plutească. Iar astronauții mănâncă încet, cu grijă!' },
  { c: 'B', q: { text: 'De ce are hrana astronauților pungi bine închise?', var: ['ca să nu plutească firimiturile', 'ca să fie mai grea', 'ca să fie mai rece'], corect: 'ca să nu plutească firimiturile', bine: 'Corect! Firimiturile care plutesc ar putea intra în aparate sau în ochi.', rau: 'Nu greutatea sau răceala contează. Pungile închise opresc firimiturile să plutească prin stație.' }, s: { obiecte: [] } },
  { c: 'C', poza: 'gandeste', t: 'Și mâncarea are același gust ca acasă?' },
  { c: 'B', poza: 'arata', t: 'Mulți astronauți spun că, în spațiu, mâncarea pare să aibă mai puțin gust. De aceea le plac mâncărurile cu sosuri gustoase.' },
  { c: 'B', poza: 'arata', t: 'Asta pentru că lichidele din corp urcă spre cap, iar nasul se înfundă puțin, ca atunci când ai guturai.', s: { obiecte: [{ k: 'nas', e: '👃', x: 312, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Încearcă: ține-te ușor de nas și mănâncă o felie de măr. Apoi dă drumul la nas. Simți cum gustul devine mai puternic?', s: { obiecte: [{ k: 'nas', e: '🤏', x: 200, y: 150, m: 90 }, { k: 'mar', e: '🍎', x: 420, y: 150, m: 100 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'În spațiu, corpul se schimbă puțin. Fața pare mai umflată, iar astronauții cresc puțin în înălțime.', s: { obiecte: [{ k: 'astro', e: '🧑‍🚀', x: 312, y: 160, m: 130 }, { k: 'sus', w: '↕', x: 440, y: 160, m: 80, c: '#fef9c3' }] } },
  { c: 'B', poza: 'arata', t: 'Mușchii și oasele lor muncesc mai puțin, așa că astronauții fac sport în fiecare zi, pe aparate speciale.', s: { obiecte: [{ k: 'astro', e: '🧑‍🚀', x: 220, y: 160, m: 110 }, { k: 'sport', e: '🏋️', x: 420, y: 160, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Ei dorm în saci de dormit prinși de perete, ca să nu plutească prin stație în timpul somnului.', s: { obiecte: [{ k: 'somn', e: '😴', x: 312, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'De ce fac astronauții sport în fiecare zi?', var: ['ca mușchii și oasele să rămână puternice', 'ca să se încălzească', 'ca să zboare mai repede'], corect: 'ca mușchii și oasele să rămână puternice', bine: 'Bravo! Sportul le ține corpul puternic, chiar și în spațiu.', rau: 'În spațiu, mușchii și oasele muncesc puțin. Sportul îi ajută să rămână puternici.' } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre viața în spațiu!', s: { obiecte: [], card: { titlu: '⭐ Plutind în spațiu', randuri: ['Gravitația trage lucrurile spre Pământ.', 'În stația spațială, totul plutește.', 'Hrana stă în pungi și cutii închise.', 'Astronauții fac sport în fiecare zi.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Gravitația trage totul spre Pământ. În stația spațială, astronauții plutesc: e imponderabilitate.' });
  return [
    e('De ce cade mingea pe jos?', 'din cauza gravitației', ['din cauza luminii', 'din cauza culorii']),
    e('Cum se numește plutirea din stația spațială?', 'imponderabilitate', ['gravitație', 'furtună']),
    e('În spațiu, apa se adună în...', 'bile care plutesc', ['bălți pe podea', 'nori de ploaie']),
    e('De ce nu mănâncă astronauții pâine obișnuită?', 'face multe firimituri', ['e prea grea', 'e prea dulce']),
    e('Cum beau astronauții apă?', 'cu un pai, dintr-o pungă', ['dintr-un pahar deschis', 'din palme']),
    e('Cum dorm astronauții?', 'în saci de dormit prinși de perete', ['în paturi cu arcuri', 'pe podea']),
    e('În spațiu, mâncarea li se pare astronauților...', 'cu mai puțin gust', ['mult mai dulce', 'fierbinte']),
    e('Ce ține Luna pe drumul ei în jurul Pământului?', 'gravitația', ['vântul', 'lumina']),
    e('În spațiu, astronauții devin puțin mai...', 'înalți', ['scunzi', 'mici']),
  ];
}
