// Comunicare în limba română, clasa a II-a (varianta Completă): ascultăm ca un detectiv (până la capăt, ne facem
// filmul în minte, căutăm indiciile); personajele (oameni sau animale), personajul principal și cele secundare;
// locul și timpul care se schimbă (în parc ➜ acasă ➜ la stâlp; după-amiaza ➜ seara ➜ a doua zi); ordinea
// întâmplărilor cu „la început, mai întâi, apoi, după aceea, până la urmă”; ordonăm imaginile; de ce s-a întâmplat
// ceva; capcane: un cuvânt de timp de la sfârșit nu arată începutul, nu inventăm („textul nu spune”).
// Varianta De bază: cl2-ascultam-textul. Text original: „O după-amiază cu ploaie”, de Bipo. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-ascultam-textul-complet', baza: 'cl2-ascultam-textul', titlu: 'Ascultăm un text: personaje, loc, timp, ordine', icon: '🏮', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-ascultam-textul'] };
export const CAPITOLE = ['Pornim', 'Povestea', 'Cine, unde, când', 'În ordine', 'Capcane', 'Regula'];

const TEXT = [
  { k: 'tit', w: 'O după-amiază cu ploaie', x: 312, y: 30, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Într-o după-amiază de toamnă, Sara mergea acasă cu bunicul.'],
    ['r1', 'Pe o bancă din parc, au văzut un cățel ud, care tremura.'],
    ['r2', 'Sara l-a învelit în fular, iar bunicul l-a luat în brațe.'],
    ['r3', 'Acasă, mama i-a dat mâncare, iar Sara i-a uscat blănița.'],
    ['r4', 'Seara, au lipit pe stâlpul din fața blocului un anunț.'],
    ['r5', 'A doua zi dimineață, un băiat, Victor, a sunat la ușă.'],
    ['r6', '– Bobi! a strigat el, iar cățelul i-a sărit în brațe.'],
    ['r7', 'Victor le-a mulțumit și i-a adus Sarei o cutie cu biscuiți.'],
  ], 72, { m: 16 }, 42),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const DETECTIV = rand([['d1', '👂', 'ascult tot'], ['d2', '🎬', 'îmi fac filmul'], ['d3', '🔍', 'caut indiciile']], 180, { m: 90 });
const PERS = rand([['sara', '👧', 'Sara'], ['bun', '👴', 'bunicul'], ['mama', '👩', 'mama'], ['vic', '👦', 'Victor'], ['bobi', '🐶', 'Bobi']], 170, { m: 70 });
const LOC = [
  { k: 'h1', w: 'Unde?', box: true, bg: '#bfdbfe', m: 28, x: 312, y: 60 },
  ...rand([['l1', '🌳', 'în parc'], ['l2', '🏠', 'acasă'], ['l3', '📄', 'la stâlp']], 200, { m: 90 }),
];
const TIMP = [
  { k: 'h1', w: 'Când?', box: true, bg: '#bfdbfe', m: 28, x: 312, y: 60 },
  ...rand([['c1', '🌦️', 'după-amiaza'], ['c2', '🌙', 'seara'], ['c3', '☀️', 'a doua zi']], 200, { m: 90 }),
];
const CUVINTE = [
  { k: 'tren', e: '🚂', x: 90, y: 200, m: 80 },
  ...coloanaCuv([['w1', 'la început'], ['w2', 'mai întâi'], ['w3', 'apoi'], ['w4', 'după aceea'], ['w5', 'până la urmă']], 80, { m: 24, bg: '#fde68a', x: 340 }, 62),
];
const ORDINE = coloanaCuv([
  ['o1', 'La început, Sara și bunicul găsesc un cățel ud.'],
  ['o2', 'Mai întâi, îl duc acasă și îl usucă.'],
  ['o3', 'Apoi, lipesc un anunț pe stâlp.'],
  ['o4', 'După aceea, Victor sună la ușă.'],
  ['o5', 'Până la urmă, Bobi ajunge acasă.'],
], 75, { m: 20, bg: '#bbf7d0' }, 62);
// imaginile poveștii: întâi amestecate, apoi în ordine (aceleași chei, deci se mută animat)
const IMG = { i1: ['🐶🌧️', 'cățelul ud'], i2: ['🏠', 'acasă'], i3: ['📄', 'anunțul'], i4: ['🚪👦', 'Victor la ușă'] };
const imagini = (ordine) => rand(ordine.map((k) => [k, ...IMG[k]]), 190, { m: 70 });
const AMESTEC = imagini(['i3', 'i1', 'i4', 'i2']);
const IN_ORDINE = imagini(['i1', 'i2', 'i3', 'i4']);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm să ascultăm ca un detectiv. Ascultăm o poveste nouă și căutăm indiciile: cine, unde, când și în ce ordine.' },
  { c: 'C', poza: 'gandeste', t: 'Ca un detectiv? Și ce face un detectiv când ascultă?' },
  { c: 'B', poza: 'arata', t: 'Ascultă până la capăt, fără să întrerupă. Își face filmul în minte. Și pândește cuvintele care arată locul, timpul și ordinea.', s: { obiecte: DETECTIV } },
  { c: 'C', poza: 'bucuros', t: 'Îmi iau lupa de detectiv. Te ascult!', s: { obiecte: cu(DETECTIV, 'd3', { lumina: true }) } },

  // Povestea
  { cap: 1, c: 'B', poza: 'arata', t: 'Povestea se numește O după-amiază cu ploaie. Într-o după-amiază de toamnă, Sara mergea acasă cu bunicul. Pe o bancă din parc, au văzut un cățel ud, care tremura.', s: { obiecte: lumina(['r0', 'r1']) } },
  { c: 'B', poza: 'arata', t: 'Sara l-a învelit în fular, iar bunicul l-a luat în brațe. Acasă, mama i-a dat mâncare, iar Sara i-a uscat blănița.', s: { obiecte: lumina(['r2', 'r3']) } },
  { c: 'B', poza: 'arata', t: 'Seara, au lipit pe stâlpul din fața blocului un anunț: Am găsit un cățel maro, cu zgardă verde.', s: { obiecte: lumina('r4') } },
  { c: 'B', poza: 'arata', t: 'A doua zi dimineață, un băiat, Victor, a sunat la ușă. Bobi! a strigat el, iar cățelul i-a sărit în brațe. Victor le-a mulțumit și i-a adus Sarei o cutie cu biscuiți.', s: { obiecte: lumina(['r5', 'r6', 'r7']) } },
  { c: 'B', q: { text: 'Ce au văzut Sara și bunicul pe banca din parc?', var: ['un cățel ud', 'o pisică', 'un fular'], corect: 'un cățel ud', bine: 'Bravo! Un cățel ud, care tremura. De aici pornește toată povestea.', rau: 'Ascultă din nou: pe o bancă din parc, au văzut un cățel ud, care tremura.' }, s: { obiecte: lumina('r1') } },

  // Cine, unde, când
  { cap: 2, c: 'B', poza: 'arata', t: 'Personajele sunt cei care iau parte la întâmplări: oameni sau animale. În povestea noastră sunt cinci personaje: Sara, bunicul, mama, Victor și cățelul Bobi.', s: { obiecte: PERS } },
  { c: 'B', poza: 'arata', t: 'Personajul principal ia parte la aproape toate întâmplările. Sara găsește cățelul, îl usucă și pune anunțul. Ceilalți sunt personaje secundare: apar doar în unele momente.', s: { obiecte: cu(PERS, 'sara', { lumina: true }) } },
  { c: 'B', q: { text: 'Cine este personajul principal?', var: ['Sara', 'Victor', 'bunicul'], corect: 'Sara', bine: 'Corect! Sara apare de la început până la sfârșit și face cele mai multe lucruri.', rau: 'Sara ia parte la aproape toate întâmplările. Ea este personajul principal, iar ceilalți sunt secundari.' }, s: { obiecte: PERS } },
  { c: 'B', q: { text: 'Ce personaj apare abia la sfârșitul poveștii?', var: ['Victor', 'bunicul', 'mama'], corect: 'Victor', bine: 'Bravo! Victor apare abia a doua zi. Este un personaj secundar, dar fără el Bobi nu ajungea acasă.', rau: 'Bunicul e cu Sara de la început, iar mama apare acasă. Victor vine abia a doua zi dimineață.' }, s: { obiecte: PERS } },
  { c: 'B', poza: 'arata', t: 'Locul se schimbă pe parcursul poveștii. Totul începe în parc, continuă acasă, la Sara, apoi lângă stâlpul din fața blocului.', s: { obiecte: LOC } },
  { c: 'B', poza: 'arata', t: 'Și timpul se schimbă. Povestea începe după-amiaza, continuă seara și se termină a doua zi dimineață. Cuvintele seara și a doua zi ne arată că timpul a trecut.', s: { obiecte: TIMP } },
  { c: 'B', q: { text: 'Când a sunat Victor la ușă?', var: ['a doua zi dimineață', 'în aceeași seară', 'după-amiaza'], corect: 'a doua zi dimineață', bine: 'Corect! Cuvintele a doua zi dimineață ne arată momentul.', rau: 'Victor a venit a doua zi dimineață, după ce Sara și bunicul puseseră anunțul.' }, s: { obiecte: cu(TIMP, 'c3', { lumina: true }) } },

  // În ordine
  { cap: 3, c: 'B', poza: 'arata', t: 'Când spunem ce am ascultat, folosim cuvinte care arată ordinea: la început, mai întâi, apoi, după aceea, până la urmă. Ele leagă întâmplările ca vagoanele unui tren.', s: { obiecte: CUVINTE } },
  { c: 'B', poza: 'arata', t: 'Ascultă povestea pe scurt. La început, Sara și bunicul găsesc un cățel ud. Mai întâi, îl duc acasă și îl usucă. Apoi, lipesc un anunț pe stâlp.', s: { obiecte: ORDINE.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'După aceea, Victor sună la ușă. Până la urmă, Bobi ajunge acasă, la stăpânul lui.', s: { obiecte: ORDINE } },
  { c: 'C', poza: 'gandeste', t: 'Pot să încerc cu imaginile? Mai întâi e anunțul, apoi cățelul ud din parc…', s: { obiecte: AMESTEC } },
  { c: 'B', poza: 'arata', t: 'Stai puțin! Putem scrie anunțul înainte să găsim cățelul? Nu. Ne întrebăm mereu: ce trebuie să se întâmple înainte? Întâi găsim cățelul, abia apoi punem anunțul.', s: { obiecte: cu(AMESTEC, ['i1', 'i3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce imagine vine după ce Sara usucă blănița cățelului?', var: ['anunțul', 'cățelul ud', 'Victor la ușă'], corect: 'anunțul', bine: 'Bravo! După aceea, Sara și bunicul pun anunțul pe stâlp.', rau: 'Mai întâi cățelul e găsit, apoi uscat acasă. După aceea vine anunțul, iar Victor abia la urmă.' }, s: { obiecte: cu(AMESTEC, 'i2', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce au pus Sara și bunicul un anunț?', var: ['ca să afle stăpânul', 'ca să-l vândă', 'era o temă'], corect: 'ca să afle stăpânul', bine: 'Corect! Anunțul l-a ajutat pe Victor să-și găsească cățelul. Un bun ascultător află și de ce se petrec lucrurile.', rau: 'Anunțul spunea: Am găsit un cățel. L-au pus ca să afle stăpânul lui unde este.' }, s: { obiecte: cu(IN_ORDINE, 'i3', { lumina: true }) } },

  // Capcane
  { cap: 4, c: 'B', poza: 'arata', t: 'Prima capcană: un cuvânt care arată timpul poate apărea oriunde în poveste. Ca să aflăm când începe povestea, ne uităm la primele propoziții, nu la ultimele.', s: { obiecte: lumina('r0') } },
  { c: 'B', q: { text: 'Când începe povestea?', var: ['după-amiaza', 'dimineața', 'noaptea'], corect: 'după-amiaza', bine: 'Bravo! Prima propoziție spune: într-o după-amiază de toamnă. Dimineața apare abia la sfârșit.', rau: 'Prima propoziție spune: într-o după-amiază de toamnă. Dimineața este doar sfârșitul poveștii.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu inventăm. Dacă povestea nu ne spune ceva, răspundem cinstit: textul nu spune. Un detectiv adevărat nu ghicește!', s: { obiecte: [{ k: 'lupa', e: '🔍', x: 312, y: 120, m: 110 }, { k: 'ns', w: 'Textul nu spune.', box: true, bg: '#fde68a', m: 30, x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'Ce culoare avea fularul Sarei?', var: ['textul nu spune', 'roșu', 'albastru'], corect: 'textul nu spune', bine: 'Bravo, ca un adevărat detectiv! Povestea ne spune doar culoarea zgărzii: verde.', rau: 'Povestea nu spune ce culoare avea fularul. Știm doar că zgarda cățelului era verde.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum ascultăm un text, ca un detectiv.', s: { obiecte: [], card: { titlu: '⭐ Ascultăm un text', randuri: ['Ascult până la capăt și îmi fac filmul în minte.', 'Personajul principal și personajele secundare.', 'Locul și timpul: unde și când, chiar dacă se schimbă.', 'Ordinea: la început, mai întâi, apoi, după aceea, până la urmă.', 'Spun doar ce am auzit. Dacă nu știu: textul nu spune.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Amintește-ți povestea O după-amiază cu ploaie.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Unde au găsit Sara și bunicul cățelul?', null, 'în parc', ['în pădure', 'la școală']),
    b('Cine l-a luat pe cățel în brațe?', null, 'bunicul', ['Victor', 'mama']),
    b('Ce cuvinte arată ordinea?', null, 'mai întâi, apoi', ['mare, frumos', 'cățel, parc'], 'Cuvintele de ordine sunt: la început, mai întâi, apoi, după aceea, până la urmă.'),
    // mediu
    e('Ce s-a întâmplat seara?', null, 'au pus un anunț', ['a venit Victor', 'au găsit cățelul']),
    e('Ce culoare avea zgarda lui Bobi?', null, 'verde', ['roșie', 'albastră']),
    e('Care este un personaj secundar?', null, 'mama', ['Sara'], 'Personajul principal ia parte la aproape toate întâmplările.'),
    // de gândire
    e('Cum a aflat Victor unde este Bobi?', null, 'din anunț', ['de la mama', 'din ziar'], 'Gândește-te de ce au pus Sara și bunicul anunțul pe stâlp.'),
    e('Ce culoare avea ghiozdanul Sarei?', null, 'textul nu spune', ['roșu', 'galben'], 'Spunem doar ce am auzit în text. Dacă nu se spune, nu ghicim.'),
  ];
}
