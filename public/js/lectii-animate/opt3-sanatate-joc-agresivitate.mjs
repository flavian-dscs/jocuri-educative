// Educație pentru sănătate (opțional), clasa a III-a: Jocul – între dinamism și agresivitate; răspunsul la agresivitatea celorlalți. Profesor: Trusi.
import { rand, randCuv, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-sanatate-joc-agresivitate', titlu: 'Jocul: între dinamism și agresivitate; cum răspund agresivității', icon: '🤸', clasa: 3, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-sanatate-joc-si-agresivitate'] };
export const CAPITOLE = ['Pornim', 'Jocul dinamic', 'Când jocul devine agresiv', 'Cum răspund', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const DINAMIC = rand([['pr', '🏃', 'de-a prinsa'], ['fo', '⚽', 'fotbal'], ['sf', '🪢', 'sfoara'], ['as', '🙈', 'de-a v-ați ascunselea']], 150, { m: 80 });
const SEMNE = [
  et('j0', '🙂 joc dinamic', 170, 50, '#bbf7d0', 24), et('a0', '😣 agresivitate', 454, 50, '#fecdd3', 24),
  et('j1', 'toți se distrează', 170, 130, '#ffffff'), et('a1', 'cineva suferă', 454, 130, '#ffffff'),
  et('j2', 'respectăm regulile', 170, 200, '#ffffff'), et('a2', 'regulile sunt încălcate', 454, 200, '#ffffff'),
  et('j3', 'ne oprim la „stop”', 170, 270, '#ffffff'), et('a3', 'nu se oprește', 454, 270, '#ffffff'),
];
const RASPUNS = coloanaCuv([['r1', '😮‍💨 Respir adânc, mă calmez'], ['r2', '✋ Spun ferm: „Stop! Nu-mi place!”'], ['r3', '🚶 Mă îndepărtez'], ['r4', '🧑‍🏫 Cer ajutorul unui adult']], 70, { m: 22, bg: '#bfdbfe' }, 70);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi. Azi vorbim despre joacă. Cum ne jucăm cu energie, dar fără să rănim pe nimeni? Și ce facem când cineva e agresiv cu noi?' },
  { c: 'C', poza: 'gandeste', t: 'În pauză ne jucăm de-a prinsa. Uneori cineva împinge, iar pe urmă ne certăm. Când e joacă și când nu mai e?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Jocul dinamic înseamnă joacă cu multă mișcare și energie: alergăm, sărim, ne prindem, dăm cu mingea. Este sănătos și ne face să râdem.', s: { obiecte: DINAMIC } },
  { c: 'B', poza: 'arata', t: 'Într-un joc dinamic bun, toți se distrează, toți respectă regulile și oricine poate spune „stop” când nu mai vrea. Atunci jocul se oprește.', s: { obiecte: cu(SEMNE, ['j0', 'j1', 'j2', 'j3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face ca un joc dinamic să fie bun?', var: ['toți se distrează și respectă regulile', 'câștigă cel mai puternic', 'unii plâng, alții râd'], corect: 'toți se distrează și respectă regulile', bine: 'Corect! Un joc e bun când e bun pentru toți.', rau: 'Dacă unii suferă, nu mai e un joc bun. Un joc bun e plăcut pentru toți și are reguli respectate.' }, s: { obiecte: SEMNE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Jocul devine agresiv atunci când cineva este rănit, speriat sau umilit, când regulile sunt încălcate sau când cineva nu se oprește la „stop”.', s: { obiecte: cu(SEMNE, ['a0', 'a1', 'a2', 'a3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Agresivitatea poate fi cu mâinile: lovit, împins, pus piedică. Poate fi cu vorbe: porecle, jigniri, amenințări. Sau poate fi să lași mereu pe cineva pe dinafară.', s: { obiecte: rand([['ma', '👊', 'cu mâinile'], ['vo', '💬', 'cu vorbe'], ['ex', '🚪', 'lăsat deoparte']], 150, { m: 90, tai: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă eu doar m-am jucat și colegul s-a supărat?' },
  { c: 'B', poza: 'arata', t: 'Atunci te oprești, îl întrebi dacă e bine și îți ceri scuze. Contează și cum se simte celălalt, nu doar ce ai vrut tu.', s: { obiecte: randCuv([['op', '✋ mă opresc'], ['in', '❓ întreb'], ['sc', '🙏 îmi cer scuze']], 160, { m: 26, bg: '#bbf7d0' }) } },
  { c: 'B', q: { text: 'În timpul jocului, un coleg strigă „Stop!”. Ce faci?', var: ['mă opresc imediat', 'continui, e doar joacă', 'îl împing mai tare'], corect: 'mă opresc imediat', bine: 'Bravo! „Stop” înseamnă că jocul s-a oprit pentru el.', rau: 'Când cineva spune „stop”, nu mai e joacă pentru el. Ne oprim imediat.' } },
  { c: 'B', q: { text: 'Care dintre acestea este agresivitate?', var: ['să-i pui cuiva piedică intenționat', 'să alergi în joacă de-a prinsa', 'să dai pasă cu mingea'], corect: 'să-i pui cuiva piedică intenționat', bine: 'Corect! Piedica pusă intenționat îl poate răni pe celălalt.', rau: 'Alergatul și pasele sunt joc dinamic. Piedica pusă intenționat este agresivitate.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ce faci când cineva e agresiv cu tine? Uite patru pași.', s: { obiecte: RASPUNS } },
  { c: 'B', poza: 'arata', t: 'Întâi respiri adânc de câteva ori, ca să te calmezi. Furia ne îndeamnă să lovim înapoi, dar lovitul aduce doar mai mult rău.', s: { obiecte: cu(RASPUNS, 'r1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi spui ferm, privindu-l în ochi: „Stop! Nu-mi place!”. Poți spune și ce simți: „Mă supăr când mă împingi.” Apoi te îndepărtezi.', s: { obiecte: cu(RASPUNS, ['r2', 'r3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă se repetă, ceri ajutorul unui adult: învățătorul, profesorul de serviciu sau părinții. Când ceri ajutor ca să oprești răul, nu pârăști. Te protejezi.', s: { obiecte: cu(RASPUNS, 'r4', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg te împinge în pauză. Care e primul lucru bun de făcut?', var: ['respir adânc și mă calmez', 'îl împing și eu', 'îl jignesc'], corect: 'respir adânc și mă calmez', bine: 'Perfect! Cu mintea limpede, poți alege ce e mai bine de făcut.', rau: 'Răspunsul cu împins sau jigniri face cearta mai mare. Întâi ne calmăm, apoi spunem ferm „Stop!”.' }, s: { obiecte: RASPUNS } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă văd că altcuiva i se întâmplă asta, nu mie?' },
  { c: 'B', poza: 'arata', t: 'Dacă vezi că un coleg e necăjit, nu râzi și nu te alături. Stai lângă el, spune „Lasă-l în pace!” și cheamă un adult. Așa ești un coleg bun.', s: { obiecte: [{ k: 'pr', e: '🤝', x: 200, y: 150, m: 110 }, { k: 'ad', e: '🧑‍🏫', x: 424, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Vezi că un coleg e batjocorit mereu de alții. Ce faci?', var: ['îl sprijin și chem un adult', 'râd și eu', 'mă prefac că nu văd'], corect: 'îl sprijin și chem un adult', bine: 'Bravo! Colegul tău are nevoie de sprijin.', rau: 'Colegul se simte singur și trist. Îl sprijinim și chemăm un adult.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: împreună cu colegii, scrieți pe o foaie mare regulile jocului din pauză. De exemplu: ne oprim la „stop”, nu împingem, primim pe oricine în joc. Lipiți foaia în clasă.', s: { obiecte: [{ k: 'af', e: '📋', x: 312, y: 130, m: 120 }, et('re', 'regulile jocului nostru', 312, 280, '#bbf7d0', 26)] } },
  { c: 'C', poza: 'bucuros', t: 'Noi am scris cinci reguli! Acum jocul de-a prinsa e mai frumos și nimeni nu mai e lăsat deoparte.' },
  { c: 'B', poza: 'arata', t: 'Ce frumos! Și ține minte: dacă simți furie, poți să respiri adânc, să alergi, să desenezi sau să vorbești cu cineva. Furia trece fără să rănim pe nimeni.', s: { obiecte: rand([['re', '😮‍💨', 'respir'], ['al', '🏃', 'alerg'], ['de', '🎨', 'desenez'], ['vo', '💬', 'vorbesc']], 150, { m: 80 }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile jocului fără agresivitate!', s: { obiecte: [], card: { titlu: '⭐ Joc, nu agresivitate', randuri: ['Joc dinamic: toți se distrează, respectăm regulile', 'La „stop”, mă opresc imediat', 'Mă calmez, spun ferm „Stop! Nu-mi place!”', 'Mă îndepărtez și cer ajutorul unui adult', 'Nu răspund cu lovituri sau jigniri'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Jocul e bun când toți se distrează. La agresivitate: mă calmez, spun ferm „Stop!”, plec și cer ajutor.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Jocul cu multă mișcare și energie se numește...', 'joc dinamic', ['joc agresiv', 'joc trist']),
    e('Un joc devine agresiv când...', 'cineva este rănit sau speriat', ['toți râd', 'respectăm regulile']),
    e('Cineva spune „Stop!” în joc. Tu...', 'te oprești imediat', ['continui', 'râzi de el']),
    e('Porecla urâtă este agresivitate...', 'cu vorbe', ['cu mingea', 'cu desene']),
    e('Primul pas când cineva e agresiv cu tine:', 'mă calmez', ['lovesc înapoi', 'strig la toți'], 'Respir adânc de câteva ori ca să mă calmez.'),
    e('Ce spui ferm când nu-ți place ce face cineva?', '„Stop! Nu-mi place!”', ['„Mai fă o dată!”', 'nimic']),
    e('Când ceri ajutorul unui adult ca să oprești răul...', 'te protejezi', ['pârăști', 'faci ceva greșit']),
    e('Dacă un coleg s-a supărat din cauza jocului tău...', 'îmi cer scuze', ['râd', 'plec fără o vorbă']),
    e('Când simți furie, poți...', 'să respiri adânc', ['să lovești', 'să strici lucruri'], 'Respirația, mișcarea și vorba bună ne ajută să trecem peste furie.'),
    e('Când vezi un coleg necăjit de alții...', 'îl sprijini și chemi un adult', ['te alături', 'râzi']),
  ];
}
