// Opțional Minihandbal, clasa a IV-a: driblingul pe loc și din deplasare; regula „dublului dribling”;
// proba: dribling printre jaloane pe 30 m, cu respectarea regulii dublului dribling. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-handbal-driblingul', titlu: 'Driblingul pe loc și din deplasare. Dublul dribling', icon: '🤾', clasa: 4, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minihandbal-driblingul'] };
export const CAPITOLE = ['Pornim', 'Driblingul pe loc și din deplasare', 'Dublul dribling', 'Proba de 30 m', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['loc', '🧍', 'pe loc'], ['dep', '🏃', 'din deplasare'], ['dd', '🚫', 'dublul dribling']], 170, { m: 90 });
const PELOC = [
  ob('cop', '🤾', '', 150, 180, 100),
  et('a', 'o mână împinge mingea, din încheietură', 400, 80, '#bfdbfe', 20),
  et('b', 'degetele răsfirate, nu palma lovește', 400, 145, '#bfdbfe', 20),
  et('c', 'mingea urcă până la șold', 400, 210, '#bfdbfe', 20),
  et('d', 'capul sus: privesc jocul, nu mingea', 400, 275, '#bfdbfe', 20),
];
const DEPLASARE = [
  ob('cop', '🏃', '', 140, 200, 90), ob('minge', '🤾', '', 250, 250, 40),
  et('a', 'mingea împinsă puțin înainte și în lateral', 420, 110, '#bbf7d0', 20),
  et('b', 'mâna dinspre exterior, departe de apărător', 420, 180, '#bbf7d0', 20),
  et('c', 'pe loc mai jos, în viteză mai sus', 420, 250, '#bbf7d0', 20),
];
const DUBLU = [
  et('1', '1. driblez', 110, 120, '#bbf7d0', 22), et('2', '2. prind mingea', 312, 120, '#fde68a', 22), et('3', '3. driblez iar ✖', 514, 120, '#fecaca', 22),
  { k: 's', w: '→                       →', c: '#ffffff', m: 22, x: 312, y: 120 },
  et('ok', 'după ce am prins mingea: pasez sau arunc la poartă', 312, 230, '#bfdbfe', 19),
  et('fl', 'dublu dribling = aruncare liberă pentru adversari', 312, 300, '#fecaca', 19),
];
const PROBA = [
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `j${i}`, e: '🔺', m: 40, x: 120 + i * 95, y: i % 2 ? 230 : 170 })),
  { k: 'start', w: 'START', box: true, bg: '#bbf7d0', m: 18, x: 50, y: 200 }, { k: 'sos', w: '30 m', box: true, bg: '#fecaca', m: 18, x: 584, y: 200 },
  et('cr', 'criteriul: fără dublu dribling', 312, 320, '#fde68a', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Cu mingea în mână avem voie doar trei pași. Ca să mergem mai departe cu ea, o driblăm: o batem de podea cu o mână. Azi învățăm driblingul pe loc, din deplasare și o regulă importantă: dublul dribling.', s: { obiecte: START } },

  // Driblingul pe loc
  { cap: 1, c: 'B', poza: 'arata', t: 'La handbal driblăm cu o singură mână. Mingea nu se lovește cu palma, ci se împinge spre podea cu degetele răsfirate, din încheietură. Când urcă, mâna o întâmpină și o împinge din nou.', s: { obiecte: cu(PELOC, ['a', 'b'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe loc, stăm cu genunchii puțin îndoiți. Mingea urcă până la șold, nu mai sus. Și cel mai greu: ținem capul sus și privim jocul, nu mingea. Mâna o simte, ochii caută colegii.', s: { obiecte: cu(PELOC, ['c', 'd'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce împingem mingea la dribling?', var: ['cu degetele, din încheietură', 'cu pumnul strâns', 'cu ambele palme deodată'], corect: 'cu degetele, din încheietură', bine: 'Corect! Degetele simt și conduc mingea.', rau: 'Mingea se împinge cu degetele răsfirate, din încheietură, cu o singură mână.' } },
  { c: 'B', q: { text: 'Unde privim când driblăm?', var: ['la joc și la colegi', 'doar la minge', 'la podea'], corect: 'la joc și la colegi', bine: 'Bravo! Așa vezi cui să pasezi.', rau: 'Privim jocul și colegii, nu mingea. Mâna o simte singură.' } },

  // Driblingul din deplasare
  { c: 'B', poza: 'arata', t: 'Din deplasare, împingem mingea puțin înainte și în lateral, ca să nu ne lovim de ea cu picioarele. Cu cât alergăm mai repede, cu atât mingea merge mai înainte și urcă puțin mai sus.', s: { obiecte: cu(DEPLASARE, 'a', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când un apărător e aproape, driblăm cu mâna dinspre exterior, mai departe de el, iar corpul ne apără mingea. Lângă apărător mingea urcă mai jos, ca să fie mai greu de luat.', s: { obiecte: cu(DEPLASARE, ['b', 'c'], { lumina: true }) } },
  { c: 'B', q: { text: 'Apărătorul vine din stânga ta. Cu ce mână driblezi?', var: ['cu dreapta', 'cu stânga', 'cu amândouă'], corect: 'cu dreapta', bine: 'Corect! Mingea rămâne departe de el, apărată de corpul tău.', rau: 'Driblăm cu mâna mai departe de apărător. Dacă el vine din stânga, driblăm cu dreapta.' } },
  { c: 'B', poza: 'arata', t: 'Avem voie: trei pași cu mingea în mână, apoi driblingul, apoi, după ce prindem mingea, încă trei pași. Dar după ce am prins mingea, cel mult trei secunde o ținem: apoi pasăm sau aruncăm la poartă.' },

  // Dublul dribling
  { cap: 2, c: 'B', poza: 'arata', t: 'Dublul dribling: driblezi, prinzi mingea cu una sau cu ambele mâini, apoi începi din nou să driblezi. Asta nu e voie! După ce ai prins mingea, ai terminat driblingul: acum o pasezi sau arunci la poartă.', s: { obiecte: cu(DUBLU, ['1', '2', '3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Tot greșeală e să atingi mingea cu ambele mâini deodată în timpul driblingului. Pentru dublu dribling, arbitrul fluieră și dă o aruncare liberă echipei adverse.', s: { obiecte: cu(DUBLU, ['ok', 'fl'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci, dacă am prins mingea și colegii sunt acoperiți, nu mai pot dribla. Trebuie să mă gândesc dinainte!' },
  { c: 'B', q: { text: 'Ai driblat, ai prins mingea și vrei să driblezi din nou. Ai voie?', var: ['nu, e dublu dribling', 'da, oricând', 'da, dacă alerg'], corect: 'nu, e dublu dribling', bine: 'Corect! Acum pasezi sau arunci la poartă.', rau: 'Nu ai voie. Driblingul, prinderea și iar driblingul înseamnă dublu dribling.' } },
  { c: 'B', q: { text: 'Ce primește echipa adversă după un dublu dribling?', var: ['o aruncare liberă', 'un gol', 'nimic'], corect: 'o aruncare liberă', bine: 'Bravo! Mingea trece la adversari.', rau: 'Pentru dublu dribling, arbitrul dă o aruncare liberă echipei adverse.' } },

  // Proba de 30 m
  { cap: 3, c: 'B', poza: 'arata', t: 'Proba: driblăm printre jaloane, pe 30 de metri, ocolind fiecare jalon. Contează viteza, dar criteriul cel mai important este să nu facem dublu dribling.', s: { obiecte: PROBA } },
  { c: 'B', poza: 'arata', t: 'Sfaturi: schimbăm mâna la fiecare jalon, ca mingea să fie mereu pe partea dinspre exterior. Dacă mingea ne scapă, o recuperăm și continuăm, fără să o prindem cu ambele mâini și să pornim din nou driblingul.', s: { obiecte: cu(PROBA, 'cr', { lumina: true }) } },
  { c: 'B', q: { text: 'Care este criteriul probei de dribling printre jaloane?', var: ['să nu facem dublu dribling', 'să atingem toate jaloanele', 'să mergem încet'], corect: 'să nu facem dublu dribling', bine: 'Corect! Driblăm până la capăt fără să prindem mingea.', rau: 'La această probă urmărim respectarea regulii dublului dribling.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte driblingul la minihandbal.', s: { obiecte: [], card: { titlu: '⭐ Driblingul', randuri: ['O mână, degetele răsfirate, împing din încheietură', 'Mingea până la șold; capul sus', 'În deplasare: mingea înainte și în lateral', 'Mâna dinspre exterior, departe de apărător', 'Dribling – prind – dribling = dublu dribling, nu e voie'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Driblăm cu o mână, împingând mingea cu degetele, din încheietură. Mingea urcă până la șold și privim jocul. Driblăm cu mâna departe de apărător. După ce prindem mingea, nu mai avem voie să driblăm: ar fi dublu dribling.' });
  return [
    e('La handbal driblăm cu...', null, 'o mână', ['ambele mâini deodată', 'piciorul']),
    e('La dribling, mingea urcă până la...', null, 'șold', ['cap', 'tavan']),
    e('Dribling, prindere, iar dribling se numește...', null, 'dublu dribling', ['pasă', 'gol']),
    e('După ce am prins mingea, o putem ține cel mult...', null, 'trei secunde', ['un minut', 'cât vrem']),
    e('🔺 Proba de dribling printre jaloane are...', 'Ce lungime are proba de dribling printre jaloane?', '30 de metri', ['3 metri', '300 de metri']),
    e('Apărătorul e în dreapta mea. Driblez cu mâna...', null, 'stângă', ['dreaptă', 'amândouă']),
  ];
}
