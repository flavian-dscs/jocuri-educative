// Educație fizică, clasa a IV-a (varianta Aprofundată): sporturile cu racheta — badminton (punctajul, setul la
// douăzeci și unu, cu cel mult treizeci, careul de serviciu după scor, greșelile, loviturile), tenis de masă (fără
// lovituri din zbor, mâna liberă, serviciul repetat, schimbarea serviciului, setul la unsprezece), tenis (scorul,
// egalitatea și avantajul, setul, serviciul cu două încercări, minitenisul); sporturile de sezon — schi (prioritatea,
// oprirea, poziția, plugul), sanie, patinaj (căderea și ridicarea), înot (regulile bazinului, procedeele, respirația),
// șah (piesa atinsă, șah, șah-mat, pat), rugby (pasa înapoi, eseul, mingea scăpată înainte); capcane; aplicăm: un turneu
// de tenis de masă în clasă și un plan de sport pe anotimpuri. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-sporturi-racheta-sezon-complet', baza: 'cl4-sport-sporturi-racheta-sezon', titlu: 'Badminton, tenis, tenis de masă și sporturile de sezon', icon: '🏸', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-sporturi-racheta-sezon'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const RACHETE = rand([['bad', '🏸', 'badminton'], ['tm', '🏓', 'tenis de masă'], ['ten', '🎾', 'tenis']], 150, { m: 90 });
const BAD = coloanaCuv([['b1', 'fiecare schimb: un punct'], ['b2', 'setul: 21, cu 2 diferență, cel mult 30'], ['b3', 'meciul: 2 seturi câștigate'], ['b4', 'scor par: servesc din dreapta'], ['b5', 'scor impar: servesc din stânga']], 60, { m: 20, bg: '#e0f2fe' }, 62);
const GRES_B = coloanaCuv([['g1', '✖ fluturașul cade afară'], ['g2', '✖ nu trece fileul'], ['g3', '✖ ating fileul cu racheta sau corpul'], ['g4', '✖ lovesc de două ori'], ['g5', '✔ fluturașul pe linie e bun']], 60, { m: 20, bg: '#fee2e2' }, 62);
const LOV = [
  { k: 'l1', e: '⬆️', m: 70, l: 'înaltă, în fundul terenului', x: 110, y: 130, cls: 'ingust' },
  { k: 'l2', e: '🪶', m: 70, l: 'scurtă, lângă fileu', x: 312, y: 130, cls: 'ingust' },
  { k: 'l3', e: '⚡', m: 70, l: 'de atac, de sus în jos', x: 514, y: 130, cls: 'ingust' },
];
const TM = coloanaCuv([['m1', 'mingea sare o dată pe partea mea'], ['m2', 'mâna liberă nu atinge masa'], ['m3', 'serviciul atinge fileul și intră: se repetă'], ['m4', 'serviciul se schimbă la 2 puncte'], ['m5', 'setul: 11 puncte, cu 2 diferență']], 60, { m: 19, bg: '#fde68a' }, 62);
const TEN = [
  et('n1', '0 · 15 · 30 · 40 · ghem', 312, 60, '#bbf7d0', 24),
  et('n2', '40 – 40 = egalitate', 312, 130, '#dcfce7', 21),
  et('n3', 'câștig punctul → avantaj', 312, 185, '#dcfce7', 21),
  et('n4', 'încă un punct → ghem', 312, 240, '#dcfce7', 21),
  et('n5', 'setul: 6 ghemuri, cu 2 diferență', 312, 310, '#fef9c3', 20),
];
const SERV = coloanaCuv([['v1', 'servesc din spatele liniei de fund'], ['v2', 'în careul din diagonală'], ['v3', 'două încercări'], ['v4', 'dublă greșeală: pierd punctul']], 80, { m: 20, bg: '#bbf7d0' }, 66);
const SCHI = coloanaCuv([['s1', 'cel din față are prioritate'], ['s2', 'mă opresc pe marginea pârtiei'], ['s3', 'genunchii îndoiți, greutatea în față'], ['s4', 'plugul: vârfurile aproape, cozile depărtate']], 80, { m: 20, bg: '#e0f2fe' }, 66);
const GHEATA = coloanaCuv([['p1', 'sania: așezat, cu picioarele înainte'], ['p2', 'urc pe marginea pantei'], ['p3', 'patinoar: toți în aceeași direcție'], ['p4', 'cad pe o parte, mă ridic din genunchi']], 80, { m: 20, bg: '#e0f2fe' }, 66);
const INOT = [
  ...coloanaCuv([['i1', 'duș și cască de baie'], ['i2', 'nu alerg pe margine, nu împing']], 60, { m: 20, bg: '#bfdbfe' }, 60),
  ...rand([['c1', '🏊', 'craul'], ['c2', '🛟', 'spate'], ['c3', '🐸', 'bras'], ['c4', '🦋', 'fluture']], 260, { m: 64 }),
];
const SAH = coloanaCuv([['h1', 'piesa atinsă se mută'], ['h2', 'șah: regele e atacat'], ['h3', 'șah-mat: regele nu mai scapă'], ['h4', 'pat: nu poți muta, dar nu e șah: remiză']], 80, { m: 20, bg: '#fef9c3' }, 66);
const RUGBY = coloanaCuv([['r1', 'pasa cu mâna: doar înapoi sau lateral'], ['r2', 'eseul: mingea jos în terenul de țintă'], ['r3', 'mingea scăpată înainte: trece la adversari'], ['r4', 'la clasă: panglici, fără placaje']], 80, { m: 19, bg: '#fde68a' }, 66);
const CAPC = coloanaCuv([['x1', '✖ la tenisul de masă lovesc din zbor'], ['x2', '✖ „40 – 40, am câștigat!”'], ['x3', '✖ ating o piesă de șah „doar să văd”'], ['x4', '✖ la rugby pasez înainte'], ['x5', '✖ alerg pe marginea bazinului']], 60, { m: 20, bg: '#fee2e2' }, 62);
const PLAN = coloanaCuv([['a1', 'iarna: schi sau sanie, cu cască, cu un adult'], ['a2', 'primăvara: role, cu protecții, în parc'], ['a3', 'vara: înot, unde e salvamar'], ['a4', 'toamna: badminton și tenis'], ['a5', 'tot anul: șah și tenis de masă']], 60, { m: 19, bg: '#bbf7d0' }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi priza, poziția de așteptare, loviturile de dreapta și de stânga și echipamentul pentru fiecare anotimp. Azi aflăm cum se numără punctele la sporturile cu racheta, ce greșeli pierd punctul și regulile de bază ale sporturilor de sezon.', s: { obiecte: RACHETE } },
  { c: 'C', poza: 'gandeste', t: 'De ce să învăț reguli la schi sau la sanie? Acolo nu e arbitru.' },
  { c: 'B', poza: 'arata', t: 'Tocmai de aceea: pe pârtie, pe patinoar sau la piscină, regulile le respectă fiecare singur. Ele ne feresc de ciocniri și de accidente. Iar la sporturile cu racheta, cine știe regulile își poate număra singur scorul.' },
  { c: 'B', poza: 'arata', t: 'Înainte de joc ne încălzim încheieturile, umerii și gleznele. Lăsăm loc liber în jur, iar cei care așteaptă stau în spatele liniei, departe de cine lovește.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'La badminton, fiecare schimb aduce un punct, indiferent cine a servit. Setul se câștigă la douăzeci și unu de puncte, cu două puncte diferență, dar cel mult până la treizeci. Meciul îl câștigă cine ia două seturi.', s: { obiecte: lum(BAD, ['b1', 'b2', 'b3']) } },
  { c: 'B', poza: 'arata', t: 'La simplu, careul din care servești depinde de scorul tău. Când ai un număr par de puncte, servești din dreapta. Când ai un număr impar, servești din stânga. Serviciul se face de jos, în diagonală.', s: { obiecte: lum(BAD, ['b4', 'b5']) } },
  { c: 'B', q: { text: 'Ai 7 puncte și servești la simplu. Din ce parte servești?', rostit: 'Ai șapte puncte și servești la simplu. Din ce parte servești?', var: ['din stânga', 'din dreapta', 'de la fileu'], corect: 'din stânga', bine: 'Corect! Șapte e număr impar, deci servești din stânga.', rau: 'Șapte e număr impar. Cu scor impar servești din stânga, cu scor par din dreapta.' }, s: { obiecte: lum(BAD, 'b5') } },
  { c: 'B', poza: 'arata', t: 'Pierzi punctul dacă fluturașul cade în afara terenului, dacă nu trece fileul, dacă atingi fileul cu racheta sau cu corpul ori dacă lovești fluturașul de două ori. Fluturașul căzut pe linie este bun.', s: { obiecte: GRES_B } },
  { c: 'B', poza: 'arata', t: 'Loviturile: lovitura înaltă trimite fluturașul în fundul terenului. Lovitura scurtă îl lasă să cadă lângă fileu. Lovitura de atac vine de sus în jos, repede, spre podea.', s: { obiecte: LOV } },
  { c: 'B', q: { text: 'Adversarul a venit lângă fileu. Ce lovitură alegi?', var: ['lovitura înaltă, în fundul terenului', 'lovitura scurtă, lângă fileu', 'una direct în racheta lui'], corect: 'lovitura înaltă, în fundul terenului', bine: 'Bravo! Trimiți fluturașul acolo unde adversarul nu este.', rau: 'Adversarul e lângă fileu, deci fundul terenului e liber. Lovitura înaltă îl trimite acolo.' }, s: { obiecte: lum(LOV, 'l1') } },
  { c: 'B', poza: 'arata', t: 'La tenisul de masă, mingea trebuie să sară o dată pe partea ta înainte s-o lovești. Mâna liberă nu atinge masa. Dacă la serviciu mingea atinge fileul și apoi cade corect, serviciul se repetă. Serviciul trece la celălalt jucător după fiecare două puncte.', s: { obiecte: lum(TM, ['m1', 'm2', 'm3', 'm4']) } },
  { c: 'B', poza: 'arata', t: 'Setul se câștigă la unsprezece puncte, cu două puncte diferență. La zece egal, serviciul se schimbă după fiecare punct. Meciul se joacă de obicei din trei sau din cinci seturi.', s: { obiecte: lum(TM, 'm5') } },
  { c: 'B', q: { text: 'La tenisul de masă, sprijini mâna liberă pe masă ca să ajungi la minge. Ce se întâmplă?', var: ['pierd punctul', 'câștig punctul', 'nu contează'], corect: 'pierd punctul', bine: 'Corect! Mâna liberă nu are voie să atingă masa.', rau: 'Atingerea mesei cu mâna liberă este greșeală: pierzi punctul.' }, s: { obiecte: lum(TM, 'm2') } },
  { c: 'B', poza: 'arata', t: 'La tenis, scorul e special: zero, cincisprezece, treizeci, patruzeci, ghem. Dacă amândoi au patruzeci, e egalitate. Cine câștigă punctul următor are avantaj; dacă îl câștigă și pe următorul, ia ghemul. Dacă îl pierde, revine egalitatea.', s: { obiecte: TEN } },
  { c: 'B', poza: 'arata', t: 'Setul îl câștigă cine ajunge primul la șase ghemuri, cu două diferență. Serviciul se face din spatele liniei de fund, în careul din diagonală, și ai două încercări. Dacă le greșești pe amândouă, e dublă greșeală și pierzi punctul.', s: { obiecte: SERV } },
  { c: 'B', q: { text: 'La tenis greșești ambele servicii. Ce se întâmplă?', var: ['pierd punctul', 'mai am o încercare', 'se repetă ghemul'], corect: 'pierd punctul', bine: 'Corect! Două servicii greșite fac o dublă greșeală.', rau: 'Ai doar două încercări. Dacă le greșești pe amândouă, e dublă greșeală și pierzi punctul.' }, s: { obiecte: lum(SERV, 'v4') } },
  { c: 'B', poza: 'arata', t: 'Copiii încep cu minitenisul: teren mai mic, rachete mai scurte și mingi mai moi, care sar mai încet. Regulile de scor sunt aceleași.', s: { obiecte: [{ k: 'mini', e: '🎾', m: 100, l: 'minitenis', x: 312, y: 160 }] } },
  { c: 'B', poza: 'arata', t: 'Acum, sporturile de sezon. La schi, cel care coboară din spate îl ocolește pe cel din față, care are prioritate. Ne oprim doar pe marginea pârtiei, unde ne văd ceilalți. Stăm cu genunchii îndoiți și greutatea în față, iar începătorii frânează cu plugul: vârfurile schiurilor apropiate, cozile depărtate.', s: { obiecte: SCHI } },
  { c: 'B', poza: 'arata', t: 'Pe sanie stăm așezați, cu picioarele înainte, frânăm cu tălpile și urcăm pe marginea pantei. Pe patinoar, toți patinează în aceeași direcție. Când simți că pierzi echilibrul, îndoi genunchii și cazi pe o parte. Te ridici întâi în genunchi, apoi pui un picior, apoi pe celălalt.', s: { obiecte: GHEATA } },
  { c: 'B', q: { text: 'Pe pârtie, un schior mai lent coboară în fața ta. Ce faci?', var: ['îl ocolesc, cu loc între noi', 'strig să se dea la o parte', 'trec foarte aproape de el'], corect: 'îl ocolesc, cu loc între noi', bine: 'Bravo! Cel din față are prioritate, iar tu îl ocolești de la distanță.', rau: 'Cel din față are prioritate. Tu, care vii din spate, îl ocolești, lăsând loc între voi.' }, s: { obiecte: lum(SCHI, 's1') } },
  { c: 'B', poza: 'arata', t: 'La piscină facem duș înainte, purtăm cască de baie, nu alergăm pe margine și nu împingem pe nimeni în apă. Procedeele de înot sunt patru: craul, spate, bras și fluture. Expirăm în apă și inspirăm pe gură când fața iese din apă.', s: { obiecte: INOT } },
  { c: 'B', poza: 'arata', t: 'La șah, piesa atinsă trebuie mutată. Când regele este atacat, se spune șah, iar regele trebuie scos din atac. Dacă nu mai poate scăpa, e șah-mat, iar partida s-a terminat. Dacă un jucător nu mai are nicio mutare, dar nu e în șah, e pat: partida e egală, adică remiză.', s: { obiecte: SAH } },
  { c: 'B', q: { text: 'Regele tău e atacat și nu mai are nicio scăpare. Cum se numește?', var: ['șah-mat', 'pat', 'remiză'], corect: 'șah-mat', bine: 'Corect! Șah-matul încheie partida.', rau: 'Când regele e atacat și nu mai poate scăpa, e șah-mat. Pat înseamnă că nu poți muta, dar nu ești atacat.' }, s: { obiecte: lum(SAH, 'h3') } },
  { c: 'B', poza: 'arata', t: 'La rugby, pasa cu mâna merge doar înapoi sau lateral. Eseul înseamnă să pui mingea jos, în terenul de țintă al adversarilor. Dacă scapi mingea înainte, ea trece la adversari. La clasă jucăm fără placaje: în loc să-l oprești pe adversar, îi iei o panglică prinsă la talie.', s: { obiecte: RUGBY } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău să ții scorul la tenis. Ana are patruzeci, Dan are treizeci. Dan câștigă punctul. Apoi Ana câștigă punctul. Cum e scorul acum?', s: { obiecte: [], creta: ['Ana 40 – Dan 30', 'Dan câștigă → 40 – 40', 'Ana câștigă → ?'], cretaY: 110 } },
  { c: 'C', poza: 'bucuros', t: 'Întâi e egalitate, apoi Ana are avantaj!' },
  { c: 'B', q: { text: 'Ana are avantaj și pierde punctul. Ce scor e acum?', var: ['egalitate', 'ghem pentru Ana', 'ghem pentru Dan'], corect: 'egalitate', bine: 'Bravo! Din avantaj pierdut, scorul revine la egalitate.', rau: 'Dacă cel cu avantaj pierde punctul, scorul revine la egalitate.' } },
  { c: 'B', q: { text: 'La badminton, ai 12 puncte și servești la simplu. Din ce parte servești?', rostit: 'La badminton, ai douăsprezece puncte și servești la simplu. Din ce parte servești?', var: ['din dreapta', 'din stânga'], corect: 'din dreapta', bine: 'Corect! Douăsprezece e număr par, deci servești din dreapta.', rau: 'Douăsprezece e număr par. Cu scor par servești din dreapta.' }, s: { creta: [] } },
  { c: 'B', q: { text: 'La tenisul de masă e zece la zece. Când se schimbă serviciul?', var: ['după fiecare punct', 'după două puncte', 'nu se mai schimbă'], corect: 'după fiecare punct', bine: 'Bravo! La zece egal, fiecare servește câte o dată.', rau: 'Până la zece egal, serviciul se schimbă la două puncte. De la zece egal, după fiecare punct.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată capcanele. La tenis poți lovi mingea din zbor, dar la tenisul de masă nu: acolo mingea trebuie să sară întâi pe partea ta. Iar la tenis, patruzeci egal nu e ghem, ci egalitate.', s: { obiecte: lum(CAPC, ['x1', 'x2']) } },
  { c: 'B', q: { text: 'La tenisul de masă, lovești mingea înainte să sară pe masa ta. Ce se întâmplă?', var: ['pierzi punctul', 'e o lovitură bună', 'se repetă'], corect: 'pierzi punctul', bine: 'Corect! La tenisul de masă nu lovim mingea din zbor.', rau: 'La tenisul de masă, mingea trebuie să sară întâi pe partea ta. Lovită din zbor, pierzi punctul.' }, s: { obiecte: lum(CAPC, 'x1') } },
  { c: 'B', poza: 'arata', t: 'La șah, nu atingem piesele doar ca să ne gândim. La rugby, pasa înainte e greșeală. Iar la piscină, marginea e udă și alunecoasă: mergem încet.', s: { obiecte: lum(CAPC, ['x3', 'x4', 'x5']) } },
  { c: 'B', q: { text: 'La rugby, colegul e în fața ta, mai aproape de țintă. Îi poți pasa cu mâna?', var: ['nu, doar înapoi sau lateral', 'da, oricând', 'da, dacă strig'], corect: 'nu, doar înapoi sau lateral', bine: 'Bravo! La rugby, pasa cu mâna nu merge înainte.', rau: 'La rugby, pasa cu mâna se dă doar înapoi sau lateral. Ca să înaintezi, alergi cu mingea.' }, s: { obiecte: lum(CAPC, 'x4') } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm! Clasa face un turneu de tenis de masă. Fiecare meci are un set până la unsprezece. Un coleg ține scorul și anunță cine servește.', s: { obiecte: [{ k: 'tm', e: '🏓', m: 100, l: 'turneul clasei', x: 312, y: 160 }] } },
  { c: 'B', q: { text: 'În turneu, scorul e 10 – 8. Jucătorul cu 10 câștigă punctul. Ce se întâmplă?', rostit: 'În turneu, scorul e zece la opt. Jucătorul cu zece câștigă punctul. Ce se întâmplă?', var: ['câștigă setul', 'mai joacă până la cincisprezece', 'e egalitate'], corect: 'câștigă setul', bine: 'Corect! Are unsprezece puncte și două puncte diferență.', rau: 'Unsprezece la opt: are unsprezece puncte și cel puțin două diferență, deci câștigă setul.' } },
  { c: 'B', poza: 'arata', t: 'Apoi facem un plan de sport pentru tot anul, cu regulile și echipamentul fiecărui sport. Sporturile de iarnă și înotul le facem doar cu un adult.', s: { obiecte: PLAN } },
  { c: 'C', poza: 'bucuros', t: 'Iarna merg la sanie cu cască și cu tata, iar în serile lungi joc șah cu bunicul!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile fiecărui sport.', s: { obiecte: [], card: { titlu: '⭐ Racheta și sporturile de sezon', randuri: ['Badminton: setul la 21; scor par, servesc din dreapta', 'Tenis de masă: setul la 11; nu lovesc din zbor', 'Tenis: egalitate, avantaj, ghem; setul are 6 ghemuri', 'Schi: cel din față are prioritate; frânez cu plugul', 'Înot: craul, spate, bras, fluture; nu alerg pe margine', 'Șah: piesa atinsă se mută; rugby: pasa înapoi'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La badminton setul e la douăzeci și unu, iar cu scor par servești din dreapta. La tenisul de masă setul e la unsprezece și nu lovești din zbor. La tenis, după egalitate urmează avantajul, apoi ghemul. La schi, cel din față are prioritate.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('La tenis, după 30 urmează...', 'La tenis, după treizeci urmează...', '40', ['45', '35'], 'Scorul: zero, cincisprezece, treizeci, patruzeci, ghem.'),
    b('La tenisul de masă, mâna liberă...', null, 'nu atinge masa', ['se sprijină pe masă', 'ține fileul'], 'Atingerea mesei cu mâna liberă pierde punctul.'),
    b('Câte procedee de înot învățăm?', null, 'patru', ['două', 'șapte'], 'Craul, spate, bras și fluture.'),
    // mediu
    e('🏸 Ai 4 puncte la badminton. Servești din...', 'La badminton ai patru puncte. Din ce parte servești?', 'dreapta', ['stânga'], 'Patru e număr par, deci servești din dreapta.'),
    e('La tenis, ambele servicii greșite înseamnă...', null, 'dublă greșeală', ['egalitate', 'avantaj'], 'Dubla greșeală pierde punctul.'),
    e('Frânarea la schi, cu vârfurile apropiate, se numește...', null, 'plugul', ['slalomul', 'săritura'], 'Plugul: vârfurile aproape, cozile depărtate.'),
    e('Nu poți muta nicio piesă, dar regele nu e atacat. Este...', null, 'pat', ['șah-mat', 'șah'], 'Patul înseamnă remiză.'),
    e('La rugby, mingea scăpată înainte...', null, 'trece la adversari', ['aduce un eseu', 'nu contează'], 'Mingea scăpată înainte e greșeală.'),
    // de gândire
    e('La tenisul de masă e 10 – 10. Câte puncte trebuie să câștigi la rând?', 'La tenisul de masă e zece la zece. Câte puncte trebuie să câștigi la rând ca să iei setul?', 'două', ['unul', 'unsprezece'], 'Setul se câștigă cu două puncte diferență.'),
    e('Patinezi și simți că pierzi echilibrul. Ce faci?', null, 'îndoi genunchii, cad pe o parte', ['întind brațele în față', 'mă arunc pe spate'], 'Cădem controlat, pe o parte, cu genunchii îndoiți.'),
    e('La tenis, 40 – 40 și câștigi două puncte la rând. Ce câștigi?', 'La tenis, patruzeci la patruzeci, și câștigi două puncte la rând. Ce câștigi?', 'ghemul', ['setul', 'meciul'], 'Avantaj, apoi ghem.'),
  ];
}
