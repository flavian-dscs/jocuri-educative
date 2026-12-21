// Joc și mișcare, clasa a IV-a: sărituri în lungime (de pe loc, măsurarea), în înălțime (peste un elastic care
// cedează) și în adâncime (de pe bancă pe saltea, doar la sală); aterizarea moale; săriturile din Șotron (pe un picior
// și pe ambele), Elasticul care urcă treptat și o variantă cu sărituri a Cercurilor zburătoare, ca ștafetă fără
// eliminare. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-sarituri', titlu: 'Sărituri în lungime, înălțime și adâncime', icon: '🦘', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/sotron/', programa: ['4-joc-miscare-sarituri'] };
export const CAPITOLE = ['Pornim', 'Trei feluri de sărituri', 'Șotronul', 'Elasticul și cercurile', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['lu', '➡️', 'în lungime'], ['in', '⬆️', 'în înălțime'], ['ad', '⬇️', 'în adâncime']], 170, { m: 90 });
const ATERIZARE = coloanaCuv([['a1', 'Pe vârfuri, apoi pe toată talpa'], ['a2', 'Genunchii ușor îndoiți'], ['a3', 'Brațele înainte, pentru echilibru']], 110, { m: 24, bg: '#dcfce7' }, 76);
const LUNGIME = [
  { k: 'linie', w: '┃', c: '#f59e0b', m: 90, x: 140, y: 200, l: 'linia de plecare' },
  ob('om', '🧍', '', 90, 200, 90),
  ob('urma', '👣', 'urma cea mai apropiată', 420, 230, 60),
  { k: 'sg', w: '⟵ se măsoară ⟶', c: '#ffffff', m: 22, x: 280, y: 120 },
];
const FELURI = [
  et('f1', '➡️ în lungime: cât mai departe', 312, 80, '#bfdbfe', 23),
  et('f2', '⬆️ în înălțime: peste elastic', 312, 170, '#bbf7d0', 23),
  et('f3', '⬇️ în adâncime: de pe bancă pe saltea', 312, 260, '#fde68a', 23),
];
const SOTRON = [
  et('s1', '1', 312, 325, '#fef3c7', 26), et('s2', '2', 312, 270, '#fef3c7', 26), et('s3', '3', 312, 215, '#fef3c7', 26),
  et('s4', '4', 280, 160, '#fef3c7', 26), et('s5', '5', 344, 160, '#fef3c7', 26), et('s6', '6', 312, 105, '#fef3c7', 26),
  et('s7', '7', 280, 50, '#fef3c7', 26), et('s8', '8', 344, 50, '#fef3c7', 26),
  ob('piatra', '🪨', 'piatra', 420, 215, 40),
  ob('copil', '🧒', '', 150, 300, 70),
];
const NIVELURI = coloanaCuv([['n4', 'Talie'], ['n3', 'Coapse'], ['n2', 'Genunchi'], ['n1', 'Glezne']], 70, { m: 26 }, 72);
const CERCURI = [
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `c${i}`, e: '⭕', m: 54, x: 150 + i * 90, y: i % 2 ? 230 : 170 })),
  ob('sar', '🤸', '', 70, 260, 60),
  et('t', 'dus: pe ambele picioare · întors: pe un picior', 312, 50, '#bbf7d0', 19),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, iar săriturile sunt specialitatea mea! Azi învățăm trei feluri de sărituri: în lungime, în înălțime și în adâncime. Apoi le folosim la Șotron, la Elasticul și la Cercurile zburătoare.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Orice săritură începe cu încălzirea și se termină cu o aterizare moale: pe vârfuri, apoi pe toată talpa, cu genunchii ușor îndoiți și brațele înainte.', s: { obiecte: ATERIZARE } },
  { c: 'B', q: { text: 'Cum arată o aterizare bună?', var: ['moale, cu genunchii îndoiți', 'țeapănă, cu picioarele întinse', 'pe un singur călcâi'], corect: 'moale, cu genunchii îndoiți', bine: 'Corect! Genunchii îndoiți primesc săritura ca un arc.', rau: 'Aterizarea țeapănă lovește genunchii și spatele. Aterizăm moale, cu genunchii îndoiți.' } },

  // Trei feluri de sărituri
  { cap: 1, c: 'B', poza: 'arata', t: 'La săritura în lungime vrem să ajungem cât mai departe. De pe loc, ne desprindem de pe ambele picioare: balansăm brațele înapoi, apoi le aruncăm înainte și sărim.', s: { obiecte: LUNGIME } },
  { c: 'B', poza: 'arata', t: 'Săritura se măsoară de la linia de plecare până la urma lăsată cel mai aproape de linie. De aceea, după aterizare ducem corpul înainte și nu cădem pe spate.', s: { obiecte: cu(LUNGIME, 'urma', { lumina: true }) } },
  { c: 'B', q: { text: 'Până unde se măsoară săritura în lungime?', var: ['până la urma cea mai apropiată de linie', 'până la vârful degetelor', 'până unde vrea săritorul'], corect: 'până la urma cea mai apropiată de linie', bine: 'Corect! De aceea ducem corpul înainte la aterizare.', rau: 'Se măsoară până la urma lăsată cel mai aproape de linie. Dacă ne sprijinim pe o mână în spate, se măsoară până la mână.' } },
  { c: 'B', poza: 'arata', t: 'La săritura în înălțime trecem peste ceva: un elastic sau o sfoară ținută lejer, care cedează dacă o atingem. Nu sărim peste garduri sau peste obiecte tari.', s: { obiecte: cu(FELURI, 'f2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La săritura în adâncime sărim de sus în jos: de pe o bancă de gimnastică pe o saltea. Doar la sală, cu profesorul de față. Niciodată de pe garduri, din copaci sau de pe scări.', s: { obiecte: cu(FELURI, 'f3', { lumina: true }) } },
  { c: 'B', q: { text: 'Sari de pe bancă pe saltea. Ce săritură este?', var: ['în adâncime', 'în lungime', 'în înălțime'], corect: 'în adâncime', bine: 'Bravo! De sus în jos înseamnă săritură în adâncime.', rau: 'Când sărim de sus în jos, de pe bancă pe saltea, facem o săritură în adâncime.' } },

  // Șotronul
  { cap: 2, c: 'B', poza: 'arata', t: 'Șotronul îl știi deja. Hai să vedem ce sărituri ascunde! În pătratele singure sărim pe un picior, iar în cele duble aterizăm pe ambele picioare, câte unul în fiecare pătrat.', s: { obiecte: SOTRON } },
  { c: 'B', poza: 'arata', t: 'Pătratul cu piatra nu îl călcăm, ci îl sărim. Așa săritura pe un picior devine și o săritură în lungime. Iată de ce șotronul ne întărește picioarele!', s: { obiecte: cu(SOTRON, ['s3', 'piatra'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci la șotron sar și de pe un picior, și de pe ambele picioare!' },
  { c: 'B', q: { text: 'La șotron, în pătratele duble aterizăm...', var: ['cu câte un picior în fiecare pătrat', 'pe un singur picior', 'în genunchi'], corect: 'cu câte un picior în fiecare pătrat', bine: 'Corect! În pătratele duble aterizăm pe ambele picioare.', rau: 'În pătratele duble punem câte un picior în fiecare pătrat. În cele singure sărim pe un picior.' }, s: { obiecte: cu(SOTRON, ['s4', 's5'], { lumina: true }) } },

  // Elasticul și cercurile
  { cap: 3, c: 'B', poza: 'arata', t: 'La Elasticul, săritura în înălțime crește treptat. Elasticul urcă de la glezne la genunchi, apoi la coapse. Cei mai buni săritori ajung chiar la talie. Fiecare încearcă la înălțimea la care se simte sigur.', s: { obiecte: cu(NIVELURI, 'n1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cercurile zburătoare le-ai jucat cu ritmul. Azi facem o variantă cu sărituri. Cercurile stau pe jos, în zigzag. Sărim din cerc în cerc, fără să atingem marginea.', s: { obiecte: CERCURI } },
  { c: 'B', poza: 'arata', t: 'Ca ștafetă: fiecare echipă are șirul ei de cercuri. Dus sărim pe ambele picioare, întors pe un picior, apoi batem palma cu următorul. Cine atinge un cerc nu e eliminat, ci repetă săritura.', s: { obiecte: cu(CERCURI, 't', { lumina: true }) } },
  { c: 'B', q: { text: 'La Cercurile zburătoare ai atins marginea unui cerc. Ce faci?', var: ['repet săritura', 'ies din joc', 'mut cercul'], corect: 'repet săritura', bine: 'Corect! Repeți săritura și mergi mai departe. Nimeni nu e eliminat.', rau: 'Nu ieșim din joc și nu mutăm cercul. Repetăm săritura, cinstit.' } },
  { c: 'B', poza: 'bucuros', t: 'Sărim doar pe teren care nu alunecă, în încălțări sport bine legate. Iar între săritori lăsăm loc liber, ca nimeni să nu aterizeze peste un coleg.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele trei feluri de sărituri și cum le facem în siguranță.', s: { obiecte: [], card: { titlu: '⭐ Sărituri', randuri: ['În lungime: cât mai departe, măsurăm până la urma cea mai apropiată', 'În înălțime: peste un elastic, niciodată peste obiecte tari', 'În adâncime: de pe bancă pe saltea, doar cu profesorul', 'Aterizăm moale, cu genunchii îndoiți', 'Cine greșește repetă, nu iese din joc'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În lungime sărim cât mai departe, în înălțime peste un elastic, iar în adâncime de sus în jos, de pe bancă pe saltea. Aterizăm moale, pe vârfuri, cu genunchii îndoiți. La șotron sărim pe un picior în pătratele singure și pe ambele în cele duble.' });
  return [
    e('Săritura de pe bancă pe saltea este o săritură în...', null, 'adâncime', ['lungime', 'înălțime']),
    e('Săritura peste elastic este o săritură în...', null, 'înălțime', ['adâncime', 'lungime']),
    e('La săritura în lungime de pe loc ne desprindem de pe...', null, 'ambele picioare', ['un picior', 'mâini']),
    e('La șotron, în pătratele singure sărim...', null, 'pe un picior', ['pe ambele picioare', 'în genunchi']),
    e('La Elasticul, după genunchi, elasticul urcă la...', null, 'coapse', ['glezne', 'cap']),
    e('Săriturile în adâncime le facem...', null, 'la sală, pe saltea', ['de pe garduri', 'din copaci']),
  ];
}
