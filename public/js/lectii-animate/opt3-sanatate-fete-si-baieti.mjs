// Educație pentru sănătate (opțional), clasa a III-a: Fete și băieți – percepții reciproce ale băieților și fetelor (asemănări, prejudecăți, respect, colaborare). Profesor: Trusi.
import { rand, randCuv, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-sanatate-fete-si-baieti', titlu: 'Fete și băieți: cum ne vedem unii pe alții', icon: '👧', clasa: 3, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-sanatate-fete-si-baieti'] };
export const CAPITOLE = ['Pornim', 'Ce ne place', 'Păreri greșite', 'Respect și echipă', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const COPII = [{ k: 'fata', e: '👧', x: 180, y: 140, m: 120 }, { k: 'baiat', e: '👦', x: 444, y: 140, m: 120 }];
const PLACERI = rand([['ca', '📚', 'cărți'], ['fo', '⚽', 'fotbal'], ['de', '🎨', 'desen'], ['mu', '🎵', 'muzică'], ['ro', '🤖', 'roboți']], 150, { m: 72 });
const GRESITE = coloanaCuv([['g1', '„Băieții nu plâng.”'], ['g2', '„Fetele nu joacă fotbal.”'], ['g3', '„Băieții nu se joacă cu păpuși.”'], ['g4', '„Fetele nu se pricep la mașini.”']], 70, { m: 22, bg: '#fecdd3' }, 70);
const ADEVAR = coloanaCuv([['a1', '😢 Oricine poate plânge.'], ['a2', '⚽ Oricine poate juca fotbal.'], ['a3', '🧸 Oricine se poate juca cu ce îi place.'], ['a4', '🔧 Oricine poate învăța orice.']], 70, { m: 22, bg: '#bbf7d0' }, 70);
const MESERII = rand([['med', '🩺', 'medic'], ['pil', '✈️', 'pilot'], ['bu', '👩‍🍳', 'bucătar'], ['inv', '🧑‍🏫', 'învățător'], ['ing', '👷', 'inginer']], 150, { m: 72 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi. Azi vorbim despre fete și băieți: cum ne vedem unii pe alții și cum ne putem înțelege mai bine.', s: { obiecte: COPII } },
  { c: 'C', poza: 'gandeste', t: 'În pauză, fetele se joacă separat și băieții separat. Uneori ne tachinăm între noi. Oare chiar suntem atât de diferiți?' },
  { c: 'B', poza: 'arata', t: 'Fetele și băieții au unele diferențe ale corpului. Despre ele vom vorbi altă dată. Dar în multe lucruri importante suntem la fel.', s: { obiecte: [...COPII, et('la', 'în multe lucruri, la fel', 312, 290, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'Toți copiii simt bucurie, tristețe, frică sau supărare. Toți vor să aibă prieteni, să fie ascultați și să fie tratați frumos.', s: { obiecte: rand([['bu', '😄', 'bucurie'], ['tr', '😢', 'tristețe'], ['fr', '😨', 'frică'], ['pr', '🤝', 'prieteni']], 150, { m: 85 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce ne place nu depinde de faptul că suntem fată sau băiat. Unei fete îi pot plăcea fotbalul și roboții. Unui băiat îi pot plăcea dansul și desenul.', s: { obiecte: PLACERI } },
  { c: 'B', poza: 'arata', t: 'Fiecare copil e unic. Doi băieți pot fi foarte diferiți între ei, la fel și două fete. Ce contează e ce îi place fiecăruia și cum se poartă.', s: { obiecte: [{ k: 'u', e: '⭐', x: 312, y: 140, m: 120 }, et('un', 'fiecare copil e unic', 312, 290, '#bfdbfe', 26)] } },
  { c: 'B', q: { text: 'Cine poate să joace fotbal sau să danseze?', var: ['oricine vrea, fată sau băiat', 'doar băieții', 'doar fetele'], corect: 'oricine vrea, fată sau băiat', bine: 'Corect! Ce ne place nu depinde de faptul că suntem fată sau băiat.', rau: 'Jocurile și pasiunile sunt pentru toți. Oricine vrea poate juca fotbal sau dansa.' }, s: { obiecte: PLACERI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori auzim păreri greșite despre fete sau despre băieți. Le numim prejudecăți. Ascultă câteva.', s: { obiecte: GRESITE, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Pe unele le-am auzit și eu. Dar nu sunt adevărate?' },
  { c: 'B', poza: 'arata', t: 'Nu sunt adevărate. Oricine poate plânge când e trist, oricine poate juca fotbal și oricine poate învăța orice, dacă exersează.', s: { obiecte: ADEVAR } },
  { c: 'B', poza: 'arata', t: 'Prejudecățile ne pot opri să încercăm lucruri frumoase. Și pot răni: un copil se simte prost când e luat în râs pentru ce îi place.', s: { obiecte: cu(GRESITE, ['g1', 'g2', 'g3', 'g4'], { tai: true }) } },
  { c: 'B', q: { text: 'Un coleg spune: „Băieții nu plâng.” Ce este adevărat?', var: ['oricine poate plânge când e trist', 'băieții nu simt tristețe', 'doar fetele sunt triste'], corect: 'oricine poate plânge când e trist', bine: 'Bravo! Toți copiii au emoții și e firesc să le arate.', rau: 'Toți copiii simt tristețe. E firesc ca oricine, fată sau băiat, să plângă când e trist.' }, s: { obiecte: ADEVAR } },
  { c: 'B', poza: 'arata', t: 'Și meseriile sunt pentru toți. Femeile și bărbații pot fi medici, piloți, bucătari, învățători sau ingineri.', s: { obiecte: MESERII } },
  { c: 'B', q: { text: 'Cine poate deveni pilot sau medic?', var: ['oricine învață pentru asta', 'doar bărbații', 'doar femeile'], corect: 'oricine învață pentru asta', bine: 'Perfect! Meseria o alegem după ce ne place și după ce învățăm.', rau: 'Meseriile nu sunt doar pentru bărbați sau doar pentru femei. Oricine învață pentru o meserie o poate face.' }, s: { obiecte: MESERII } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Fetele și băieții se respectă unii pe alții. Nu ne batem joc de nimeni și nu spunem „ești ca o fată” sau „ești ca un băiat” ca să jignim.', s: { obiecte: [{ k: 'res', e: '🤝', x: 312, y: 140, m: 130 }, et('r1', 'ne respectăm', 312, 290, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'Respectăm și spațiul celorlalți. Dacă cineva spune „nu-mi place” sau „oprește-te”, ne oprim imediat. Asta e valabil pentru toți.', s: { obiecte: randCuv([['st', '✋ „Oprește-te!”'], ['ok', '👍 mă opresc']], 160, { m: 28, bg: '#bfdbfe' }) } },
  { c: 'B', q: { text: 'O colegă îți spune: „Nu-mi place gluma asta, oprește-te.” Ce faci?', var: ['mă opresc și îmi cer scuze', 'continui, că e doar o glumă', 'râd și mai tare'], corect: 'mă opresc și îmi cer scuze', bine: 'Corect! O glumă e frumoasă doar dacă râdem toți.', rau: 'Dacă cuiva nu-i place gluma, nu mai e glumă. Ne oprim și ne cerem scuze.' } },
  { c: 'B', poza: 'arata', t: 'Când lucrăm în echipe cu fete și băieți, avem mai multe idei. Fiecare vine cu ce știe mai bine, iar echipa iese câștigătoare.', s: { obiecte: [{ k: 'ech', e: '👫', x: 312, y: 140, m: 130 }, et('e1', 'mai multe idei', 180, 290, '#fde68a'), et('e2', 'echipă mai bună', 444, 290, '#fde68a')] } },
  { c: 'B', q: { text: 'Ce câștigă o echipă cu fete și băieți?', var: ['mai multe idei', 'mai multe certuri', 'nimic'], corect: 'mai multe idei', bine: 'Bravo! Fiecare aduce ceva bun în echipă.', rau: 'Când ne respectăm, nu ne certăm. Fiecare copil aduce idei noi, iar echipa e mai bună.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: lucrează în pereche cu un coleg sau o colegă. Fiecare scrie trei lucruri care îi plac. Apoi comparați listele. Găsiți măcar un lucru care vă place amândurora!', s: { obiecte: rand([['l1', '📝', 'lista mea'], ['cm', '🔍', 'comparăm'], ['co', '💛', 'ce ne place la amândoi']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am descoperit că și colegului meu de bancă îi plac desenele animate cu dinozauri, la fel ca mie! Mâine ne jucăm împreună în pauză.' },
  { c: 'B', poza: 'arata', t: 'Ce frumos! Dacă cineva te tachinează urât pentru ce îți place, spune-i unui adult: învățătorului sau părinților.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fete sau băieți, suntem diferiți și totuși la fel de importanți.', s: { obiecte: [], card: { titlu: '⭐ Fete și băieți', randuri: ['Toți avem emoții, vise și drepturi', 'Jocurile și meseriile sunt pentru toți', 'Nu cred prejudecățile', 'Ne respectăm și lucrăm împreună'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Fetele și băieții au aceleași emoții și drepturi. Ne respectăm și lucrăm împreună.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Emoții precum bucuria și tristețea au...', 'toți copiii', ['doar fetele', 'doar băieții']),
    e('Fotbalul este pentru...', 'oricine vrea să joace', ['doar băieți', 'doar fete'], 'Jocurile sunt pentru toți copiii.'),
    e('O părere greșită despre un grup de oameni se numește...', 'prejudecată', ['prietenie', 'regulă']),
    e('„Băieții nu plâng” este...', 'o prejudecată', ['un adevăr', 'o regulă a școlii'], 'Oricine poate plânge când e trist.'),
    e('Meseria de medic o poate face...', 'oricine învață pentru ea', ['doar un bărbat', 'doar o femeie']),
    e('Cineva îți spune „Oprește-te!”. Tu...', 'te oprești imediat', ['continui', 'râzi'], 'Respectăm dorința celuilalt și ne oprim.'),
    e('O echipă cu fete și băieți are...', 'mai multe idei', ['mai puține idei', 'doar certuri']),
    e('Să-i spui cuiva „ești ca o fată” ca să-l jignești este...', 'lipsă de respect', ['o glumă bună', 'un compliment'], 'Nu folosim „fată” sau „băiat” ca jignire.'),
    e('Fiecare copil este...', 'unic', ['la fel ca toți ceilalți', 'mai puțin important']),
    e('Dacă cineva te tachinează pentru ce îți place, poți...', 'să spui unui adult', ['să taci mereu', 'să tachinezi și tu'], 'Un adult de încredere te poate ajuta.'),
  ];
}
