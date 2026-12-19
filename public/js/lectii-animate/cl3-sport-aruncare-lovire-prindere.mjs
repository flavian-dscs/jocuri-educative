// Educație fizică, clasa a III-a: Aruncarea, lovirea și prinderea: ținta fixă și ținta mobilă (anticiparea), pasele cu două mâini (de la piept, cu pământ, de deasupra capului), prinderea din deplasare și oprirea mingii cu talpa. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-aruncare-lovire-prindere', titlu: 'Aruncăm, pasăm, prindem, oprim', icon: '🏀', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-aruncare-prindere'] };
export const CAPITOLE = ['Pornim', 'La țintă', 'Pasele', 'Prindem și oprim', 'Regula'];

const ACASA = rand([['moale', '🟡', 'minge moale'], ['ghem', '🧦', 'ghem de șosete'], ['cos', '🧺', 'coș de rufe']], 140, { m: 90 });
const PASA = coloanaCuv([['p1', '1. Mingea la piept'], ['p2', '2. Pas spre coleg'], ['p3', '3. Întind brațele']], 110);
const ALEG = coloanaCuv([['a1', 'Drum liber: pasa de la piept'], ['a2', 'Brațele lui sus: pasa cu pământ'], ['a3', 'Brațele lui jos: pasa pe sus']], 110, { m: 24 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Până acum ai rostogolit mingea, ai aruncat-o la țintă, ai prins-o cu o mână și ai voleibolat-o. Azi învățăm pasele cu două mâini, aruncarea la o țintă care se mișcă și oprirea mingii cu talpa.', s: { obiecte: [{ k: 'd', e: '🏀', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Mai întâi, siguranța. Acasă folosim o minge moale sau un ghem de șosete, iar partenerul de joacă e un adult sau un frate mai mare. Aruncările tari și loviturile cu piciorul le facem afară sau la sală.', s: { obiecte: ACASA } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ținta fixă stă pe loc: un coș, un cerc desenat pe perete, un popic. Privim ținta, ducem brațul înapoi și aruncăm. Piciorul opus mâinii care aruncă stă în față.', s: { obiecte: [{ k: 'tinta', e: '🎯', x: 180, y: 150, m: 100, l: 'ținta fixă' }, { k: 'eu', e: '🧍', x: 470, y: 150, m: 100, l: 'eu' }] } },
  { c: 'B', poza: 'arata', t: 'Ținta mobilă se mișcă, de exemplu o minge mare rostogolită de un coleg. Dacă aruncăm direct în ea, ajungem prea târziu, pentru că ea a plecat deja! Aruncăm puțin în fața ei, acolo unde va ajunge.', s: { obiecte: [{ k: 'tinta', e: '⚽', x: 120, y: 150, m: 90, l: 'ținta mobilă' }, { k: 'loc', e: '❌', x: 280, y: 150, m: 60, l: 'arunc aici', lumina: true }, { k: 'eu', e: '🧍', x: 470, y: 150, m: 100, l: 'eu' }] } },
  { c: 'C', poza: 'bucuros', t: 'Ca la fotbal, când pasez unui coleg care aleargă: îi dau mingea în fața lui, nu în spate!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Asta se numește anticipare: ghicim unde va fi ținta peste o clipă. La fel facem și când pasăm unui coechipier care aleargă.', s: { obiecte: [], creta: ['anticipare = arunc unde VA FI ținta'], cretaY: 200 } },
  { c: 'B', q: { text: 'Ținta se mișcă spre dreapta. Unde aruncăm?', var: ['puțin în fața ei', 'direct în ea', 'în spatele ei'], corect: 'puțin în fața ei', bine: 'Corect! Aruncăm acolo unde va ajunge ținta.', rau: 'Ținta se mișcă, așa că aruncăm puțin în fața ei, acolo unde va ajunge.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pasa de la piept: ținem mingea cu ambele mâini, pe părțile laterale, cu degetele mari în spatele ei. Facem un pas spre coleg și întindem brațele. La final, palmele privesc în afară.', s: { creta: [], obiecte: PASA } },
  { c: 'B', poza: 'arata', t: 'Pasa cu pământ: mingea sare o dată în podea înainte să ajungă la coleg. Locul în care sare e mai aproape de coleg decât de noi. Așa mingea urcă exact la mâinile lui.', s: { obiecte: [{ k: 'eu', e: '🧍', x: 110, y: 160, m: 90, l: 'eu' }, { k: 'sare', e: '🏀', x: 380, y: 250, m: 50, l: 'aici sare', lumina: true }, { k: 'coleg', e: '🧍', x: 510, y: 160, m: 90, l: 'colegul' }] } },
  { c: 'B', q: { text: 'La pasa cu pământ, unde atinge mingea podeaua?', var: ['mai aproape de coleg', 'chiar lângă mine', 'nu atinge podeaua'], corect: 'mai aproape de coleg', bine: 'Bravo! Așa mingea urcă bine, la mâinile colegului.', rau: 'Mingea sare mai aproape de coleg decât de noi, ca să urce la mâinile lui.' } },
  { c: 'B', poza: 'arata', t: 'Pasa de deasupra capului: ducem mingea cu ambele mâini în spatele capului și o trimitem înainte, întinzând brațele. La fotbal, tot așa repunem mingea din aut.', s: { obiecte: [{ k: 'sus', e: '🙆', x: 312, y: 150, m: 120, l: 'mingea deasupra capului' }] } },
  { c: 'C', poza: 'gandeste', t: 'Și pe care pasă o aleg în joc?' },
  { c: 'B', poza: 'arata', t: 'Dacă drumul e liber, pasa de la piept, care e cea mai rapidă. Dacă adversarul ține brațele sus, pasa cu pământ, pe sub ele. Dacă le ține jos, pasa de deasupra capului.', s: { obiecte: ALEG } },
  { c: 'B', q: { text: 'Adversarul ține brațele sus. Ce pasă alegem?', var: ['pasa cu pământ', 'pasa pe sus', 'nicio pasă'], corect: 'pasa cu pământ', bine: 'Corect! Mingea trece pe sub brațele lui.', rau: 'Când adversarul ține brațele sus, mingea trece mai ușor pe jos: pasa cu pământ.' }, s: { obiecte: cu(ALEG, 'a2', { lumina: true }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Prinderea din deplasare: alergăm spre minge, întindem brațele spre ea, cu palmele ca o pâlnie, și o tragem spre piept. Apoi facem doi pași mici ca să ne oprim în echilibru.', s: { obiecte: [{ k: 'prind', e: '🙌', x: 312, y: 150, m: 120, l: 'palmele ca o pâlnie' }] } },
  { c: 'B', poza: 'arata', t: 'Oprirea mingii cu talpa: când mingea vine pe jos, ridicăm puțin vârful piciorului și punem talpa deasupra ei, ușor, fără s-o călcăm cu toată greutatea. Mingea se oprește lângă noi.', s: { obiecte: [{ k: 'talpa', e: '🦶', x: 312, y: 120, m: 90, l: 'talpa, ușor deasupra' }, { k: 'minge', e: '⚽', x: 312, y: 250, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'O putem opri și cu partea dinăuntru a labei piciorului: când mingea atinge piciorul, îl tragem puțin înapoi, ca s-o amortizăm. Exersăm cu ambele picioare, pe rând.' },
  { c: 'C', poza: 'bucuros', t: 'Ca la prinderea cu o mână: și acolo trăgeam mâna înapoi!' },
  { c: 'B', q: { text: 'Cum oprim mingea cu talpa?', var: ['talpa ușor deasupra', 'sărim pe ea', 'o lovim tare'], corect: 'talpa ușor deasupra', bine: 'Bravo! Talpa stă ușor deasupra mingii, fără greutatea corpului.', rau: 'Punem talpa ușor deasupra mingii. Dacă sărim pe ea, putem aluneca și cădea.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: la ținta mobilă aruncăm în fața ei, alegem pasa după cum stă adversarul, iar mingea o oprim ușor, cu talpa sau cu piciorul tras înapoi.', s: { obiecte: [], card: { titlu: '⭐ Aruncăm, pasăm, prindem', randuri: ['Ținta mobilă: arunc în fața ei', 'Pasa de la piept: pas și brațe întinse', 'Pasa cu pământ: sare lângă coleg', 'Opresc mingea ușor, cu talpa', 'Exersez cu ambele mâini și picioare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La ținta mobilă aruncăm în fața ei. Pasa cu pământ trece pe sub brațele adversarului, iar mingea care vine pe jos o oprim ușor cu talpa.' });
  return [
    e('Ținta se mișcă. Aruncăm...', null, 'în fața ei', ['în spatele ei', 'cu ochii închiși']),
    e('Ghicim unde va fi ținta. Asta se numește...', null, 'anticipare', ['amortizare', 'ricoșeu']),
    e('La pasa de la piept, la final palmele privesc...', null, 'în afară', ['spre mine', 'în jos']),
    e('Adversarul are brațele sus. Pasez...', null, 'cu pământ', ['pe sus', 'deloc']),
    e('⚽ Mingea vine pe jos. O opresc cu...', 'Mingea vine pe jos. Cu ce o opresc?', 'talpa', ['genunchiul', 'capul']),
    e('La fotbal, mingea din aut o repunem cu pasa...', null, 'de deasupra capului', ['cu pământ', 'cu piciorul']),
  ];
}
