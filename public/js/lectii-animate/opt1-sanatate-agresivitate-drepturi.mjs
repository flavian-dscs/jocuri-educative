// Educație pentru sănătate (opțional), clasa I: Fără violență la școală – drepturile mele și ale colegilor. Profesor: Trusi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-agresivitate-drepturi', titlu: 'Fără violență la școală: drepturile mele și ale colegilor', icon: '🕊️', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-agresivitate-drepturi'] };
export const CAPITOLE = ['Pornim', 'Agresivitatea', 'Ce fac', 'Drepturile noastre', 'Regula'];

const STOP = { k: 'stop', w: 'Stop! Nu-mi place!', box: true, bg: '#d32f2f', c: '#fff', x: 312, y: 160, m: 40 };
const DREPTURI = rand([['invat', '📚', 'să învăț'], ['joaca', '⚽', 'să mă joc'], ['sigur', '🛡️', 'să fiu în siguranță'], ['parere', '🗣️', 'să fiu ascultat']], 160, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi. Azi vorbim despre cum ne purtăm unii cu alții la școală, ca toți copiii să fie în siguranță.', s: { obiecte: [{ k: 'porumbel', e: '🕊️', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ieri, un coleg m-a împins în pauză. Nu mi-a plăcut deloc.' },
  { c: 'B', poza: 'arata', t: 'Îmi pare rău că s-a întâmplat. Împinsul este o formă de agresivitate. Hai să vedem ce înseamnă și ce putem face.', s: { obiecte: [{ k: 'inima', e: '💛', x: 312, y: 160, m: 130 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Agresivitatea înseamnă să-i faci rău altcuiva, cu intenție. Poate fi cu mâinile: lovit, împins, pus piedică sau luat lucrurile cu forța.', s: { obiecte: rand([['lovit', '👊', 'lovit'], ['impins', '🙅', 'împins'], ['luat', '🎒', 'luat lucrurile']], 160, { m: 90, tai: true }) } },
  { c: 'B', poza: 'arata', t: 'Poate fi și cu vorbe: porecle urâte, jigniri, amenințări sau râs de cineva. Și vorbele urâte îi întristează pe ceilalți.', s: { obiecte: rand([['porecla', '💬', 'porecle'], ['ras', '😂', 'râs de cineva'], ['amenintare', '😡', 'amenințări']], 160, { m: 90, tai: true }) } },
  { c: 'B', poza: 'arata', t: 'Și mai este un fel: să lași mereu pe cineva deoparte, să nu-l primești în joc sau să le spui altora să nu se joace cu el.', s: { obiecte: [{ k: 'grup', e: '👫', x: 220, y: 160, m: 110 }, { k: 'singur', e: '🧒', x: 470, y: 160, m: 90 }] } },
  { c: 'B', q: { text: 'Care dintre acestea este agresivitate?', var: ['să-i spui cuiva o poreclă urâtă', 'să-l saluți', 'să-i împrumuți creionul'], corect: 'să-i spui cuiva o poreclă urâtă', bine: 'Corect! Poreclele urâte sunt agresivitate cu vorbe.', rau: 'Salutul și împrumutul sunt gesturi frumoase. Porecla urâtă este agresivitate cu vorbe.' }, s: { obiecte: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Dacă cineva se poartă urât cu tine, spune cu voce fermă, privindu-l în ochi: „Stop! Nu-mi place!”. Apoi pleacă de lângă el.', s: { obiecte: [STOP] } },
  { c: 'B', poza: 'arata', t: 'Nu răspunzi lovind sau jignind. Răul adus înapoi face doar mai mult rău. Mai bine ceri ajutor.', s: { obiecte: [{ k: 'lovit', e: '👊', x: 312, y: 160, m: 120, tai: true }] } },
  { c: 'B', poza: 'arata', t: 'Spune-i învățătorului, unui alt adult de la școală sau unui părinte. Când ceri ajutor ca să oprești răul, nu pârăști. Te aperi pe tine sau pe un coleg.', s: { obiecte: rand([['invatator', '🧑‍🏫', 'învățătorul'], ['parinte', '👩', 'părintele']], 160, { m: 110 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă văd că un coleg e necăjit de alții?' },
  { c: 'B', poza: 'arata', t: 'Nu râzi și nu te alături lor. Stai lângă el, îl iei cu tine și chemi un adult. Așa ești un prieten adevărat.', s: { obiecte: [{ k: 'prieteni', e: '🤝', x: 200, y: 160, m: 110 }, { k: 'adult', e: '🧑‍🏫', x: 424, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Un coleg îți spune o poreclă urâtă. Ce faci?', var: ['spun „Stop! Nu-mi place!” și cer ajutor', 'îl lovesc', 'îi spun și eu o poreclă'], corect: 'spun „Stop! Nu-mi place!” și cer ajutor', bine: 'Bravo! Ai oprit răul fără să faci rău.', rau: 'Răul adus înapoi face doar mai mult rău. Spunem ferm „Stop! Nu-mi place!” și cerem ajutor unui adult.' }, s: { obiecte: [STOP] } },
  { c: 'B', q: { text: 'Vezi că un coleg este împins mereu în pauză. Ce faci?', var: ['stau lângă el și chem un adult', 'râd și eu', 'nu spun nimănui nimic'], corect: 'stau lângă el și chem un adult', bine: 'Minunat! Așa îl ajuți pe colegul tău.', rau: 'Colegul are nevoie de ajutor. Stăm lângă el și chemăm un adult.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Fiecare copil are drepturi. Ele sunt scrise într-o înțelegere făcută de țările lumii, ca să-i ocrotească pe toți copiii.', s: { obiecte: [{ k: 'lume', e: '🌍', x: 200, y: 160, m: 110 }, { k: 'document', e: '📜', x: 424, y: 160, m: 110 }], creta: ['!drepturile copilului'], cretaY: 30 } },
  { c: 'B', poza: 'arata', t: 'Ai dreptul să înveți, să te joci, să fii în siguranță și să nu fii lovit. Ai dreptul să fii ascultat și să-ți spui părerea.', s: { obiecte: DREPTURI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Colegii tăi au exact aceleași drepturi. Dreptul tău de a te juca nu înseamnă că poți strica jocul altuia.', s: { obiecte: DREPTURI.map((o) => ({ ...o, lumina: true })) } },
  { c: 'B', poza: 'arata', t: 'De aceea, drepturile vin împreună cu îndatoriri: să-i respectăm pe ceilalți, să-i ascultăm și să nu le facem rău.', s: { obiecte: [{ k: 'drepturi', w: 'drepturi', box: true, bg: '#1e88e5', c: '#fff', x: 200, y: 160, m: 34 }, { k: 'si', w: '+', x: 312, y: 160, m: 50, c: '#fef9c3' }, { k: 'indatoriri', w: 'îndatoriri', box: true, bg: '#43a047', c: '#fff', x: 434, y: 160, m: 34 }] } },
  { c: 'B', q: { text: 'Ce drept are fiecare copil?', var: ['să fie în siguranță și să învețe', 'să-i lovească pe alții', 'să ia lucrurile altora'], corect: 'să fie în siguranță și să învețe', bine: 'Corect! Fiecare copil are dreptul la siguranță și la învățătură.', rau: 'Nimeni nu are dreptul să lovească sau să ia lucrurile altora. Toți copiii au dreptul să fie în siguranță și să învețe.' }, s: { obiecte: DREPTURI } },
  { c: 'B', q: { text: 'Colegii tăi au aceleași drepturi ca tine?', var: ['da, toți copiii au aceleași drepturi', 'nu, doar eu am drepturi'], corect: 'da, toți copiii au aceleași drepturi', bine: 'Exact! Toți copiii au aceleași drepturi.', rau: 'Toți copiii au aceleași drepturi. De aceea ne respectăm unii pe alții.' }, s: { obiecte: DREPTURI } },
  { c: 'B', poza: 'arata', t: 'Activitate: exersează cu un coleg sau cu cineva de acasă. Spune cu voce fermă, privind în ochi: „Stop! Nu-mi place!”. Apoi faceți împreună un afiș cu regulile clasei.', s: { obiecte: [{ ...STOP, y: 110 }, { k: 'afis', e: '📋', x: 312, y: 260, m: 90 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am spus „Stop! Nu-mi place!” tare și clar. Acum știu ce am de făcut!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regula clasei fără violență!', s: { obiecte: [], card: { titlu: '⭐ Fără violență', randuri: ['Nu lovesc, nu jignesc, nu las pe nimeni deoparte', 'Spun ferm: „Stop! Nu-mi place!”', 'Cer ajutor unui adult', 'Am drepturi – și colegii mei la fel'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Spun ferm „Stop! Nu-mi place!” și cer ajutor unui adult. Toți copiii au aceleași drepturi.' });
  return [
    e('Împinsul și lovitul sunt...', 'agresivitate', ['joc frumos', 'ajutor']),
    e('Poreclele urâte sunt...', 'agresivitate cu vorbe', ['glume bune', 'complimente']),
    e('Cineva te necăjește. Ce spui?', '„Stop! Nu-mi place!”', ['nimic, niciodată', 'o vorbă urâtă']),
    e('Când ceri ajutor ca să oprești răul...', 'te aperi, nu pârăști', ['ești pârâcios', 'faci ceva greșit']),
    e('Un coleg e lăsat mereu deoparte. Ce faci?', 'îl chem la joacă', ['râd de el', 'îl ignor']),
    e('📚 Fiecare copil are dreptul...', 'să învețe', ['să lovească', 'să strice jocul altora']),
    e('Colegii mei au...', 'aceleași drepturi ca mine', ['mai puține drepturi', 'niciun drept']),
    e('Drepturile vin împreună cu...', 'îndatoriri, ca respectul', ['pedepse', 'nimic']),
  ];
}
