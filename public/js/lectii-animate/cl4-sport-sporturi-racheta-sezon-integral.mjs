// Educație fizică, clasa a IV-a (varianta Completă / integrală): toată lecția despre sporturile cu racheta și sporturile
// de sezon. Ce știm deja (priza, poziția de așteptare, loviturile, serviciul, echipamentul de protecție). Badminton
// (punctajul, setul și meciul, careul de serviciu după scor, greșelile, loviturile). Tenis de masă (paleta, serviciul,
// săritura pe partea proprie, mâna liberă, fileul la serviciu și în schimb, schimbarea serviciului, setul și meciul).
// Tenis (scorul, egalitatea, avantajul, setul, serviciul și dubla greșeală, voleul, minitenisul). Sporturile de iarnă
// (regulile pârtiei, poziția, plugul, soarele pe zăpadă, sania, patinajul pe gheață și pe role). Înot (regulile
// bazinului, procedeele, respirația), șah (tabla, piesele, piesa atinsă, șah, șah-mat, pat), rugby (pasa, eseul, mingea
// scăpată înainte, varianta cu panglici). Capcane; aplicăm (turneul de tenis de masă, planul pe anotimpuri); fișa.
// Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-sporturi-racheta-sezon-integral', baza: 'cl4-sport-sporturi-racheta-sezon', titlu: 'Badminton, tenis, tenis de masă și sporturile de sezon', icon: '🏸', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-sporturi-racheta-sezon'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Badminton', 'Tenis de masă', 'Tenis', 'Sporturile de iarnă', 'Înot, șah și rugby', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const START = [
  ...rand([['bad', '🏸', 'badminton'], ['tm', '🏓', 'tenis de masă'], ['ten', '🎾', 'tenis']], 100, { m: 76 }),
  ...rand([['sc', '⛷️', 'schi'], ['sa', '🛷', 'sanie'], ['pa', '⛸️', 'patinaj'], ['in', '🏊', 'înot'], ['sh', '♟️', 'șah'], ['ru', '🏉', 'rugby']], 260, { m: 56 }),
];
const STIM = coloanaCuv([['k1', 'priza: ca o strângere de mână'], ['k2', 'așteptare: genunchii îndoiți, racheta în față'], ['k3', 'lovitura de dreapta și de stânga'], ['k4', 'iarna: cască; la apă: salvamar, un adult'], ['k5', 'pe lacul înghețat nu intrăm']], 60, { m: 20, bg: '#fef9c3' }, 62);
const BAD = coloanaCuv([['b1', 'fiecare schimb: un punct'], ['b2', 'setul: 21, cu 2 diferență, cel mult 30'], ['b3', 'meciul: 2 seturi câștigate'], ['b4', 'scor par: servesc din dreapta'], ['b5', 'scor impar: servesc din stânga']], 60, { m: 20, bg: '#e0f2fe' }, 62);
const GRES_B = coloanaCuv([['g1', '✖ fluturașul cade afară'], ['g2', '✖ nu trece fileul'], ['g3', '✖ ating fileul cu racheta sau corpul'], ['g4', '✖ lovesc de două ori'], ['g5', '✔ fluturașul pe linie e bun']], 60, { m: 20, bg: '#fee2e2' }, 62);
const LOV = [
  { k: 'l1', e: '⬆️', m: 70, l: 'înaltă, în fundul terenului', x: 110, y: 130, cls: 'ingust' },
  { k: 'l2', e: '🪶', m: 70, l: 'scurtă, lângă fileu', x: 312, y: 130, cls: 'ingust' },
  { k: 'l3', e: '⚡', m: 70, l: 'de atac, de sus în jos', x: 514, y: 130, cls: 'ingust' },
];
const TM_SERV = coloanaCuv([['s1', 'mingea pe palma deschisă'], ['s2', 'o arunc drept în sus'], ['s3', 'o lovesc când coboară'], ['s4', 'sare întâi pe partea mea, apoi pe a lui']], 80, { m: 20, bg: '#fde68a' }, 66);
const TM = coloanaCuv([['m1', 'mingea sare o dată pe partea mea'], ['m2', 'mâna liberă nu atinge masa'], ['m3', 'serviciul atinge fileul și intră: se repetă'], ['m4', 'în schimb, fileul și intră: e bună'], ['m5', 'serviciul se schimbă la 2 puncte'], ['m6', 'setul: 11 puncte, cu 2 diferență']], 50, { m: 19, bg: '#fde68a' }, 56);
const TEN = [
  et('n1', '0 · 15 · 30 · 40 · ghem', 312, 60, '#bbf7d0', 24),
  et('n2', '40 – 40 = egalitate', 312, 130, '#dcfce7', 21),
  et('n3', 'câștig punctul → avantaj', 312, 185, '#dcfce7', 21),
  et('n4', 'încă un punct → ghem', 312, 240, '#dcfce7', 21),
  et('n5', 'setul: 6 ghemuri, cu 2 diferență', 312, 310, '#fef9c3', 20),
];
const SERV = coloanaCuv([['v1', 'servesc din spatele liniei de fund'], ['v2', 'în careul din diagonală'], ['v3', 'două încercări'], ['v4', 'dublă greșeală: pierd punctul'], ['v5', 'voleul: lovitura din zbor, permisă']], 60, { m: 20, bg: '#bbf7d0' }, 62);
const SCHI = coloanaCuv([['s1', 'cel din față are prioritate'], ['s2', 'mă opresc pe marginea pârtiei'], ['s3', 'genunchii îndoiți, greutatea în față'], ['s4', 'plugul: vârfurile aproape, cozile depărtate'], ['s5', 'soare pe zăpadă: ochelari și cremă']], 60, { m: 20, bg: '#e0f2fe' }, 62);
const GHEATA = coloanaCuv([['p1', 'sania: așezat, cu picioarele înainte'], ['p2', 'frânez cu tălpile, urc pe margine'], ['p3', 'patinoar: toți în aceeași direcție'], ['p4', 'cad pe o parte, mă ridic din genunchi'], ['p5', 'role: frâna de la călcâi, protecții']], 60, { m: 20, bg: '#e0f2fe' }, 62);
const INOT = [
  ...coloanaCuv([['i1', 'duș și cască de baie'], ['i2', 'nu alerg pe margine, nu împing'], ['i3', 'expir în apă, inspir când ies']], 50, { m: 20, bg: '#bfdbfe' }, 56),
  ...rand([['c1', '🏊', 'craul'], ['c2', '🛟', 'spate'], ['c3', '🐸', 'bras'], ['c4', '🦋', 'fluture']], 280, { m: 60 }),
];
const PIESE = coloanaCuv([['q1', '♚ regele: un pătrat, în orice direcție'], ['q2', '♛ regina: oricât, în orice direcție'], ['q3', '♜ turnul: oricât, drept'], ['q4', '♝ nebunul: oricât, pe diagonală'], ['q5', '♞ calul: în L, sare peste piese'], ['q6', '♟ pionul: înainte; ia pe diagonală']], 50, { m: 19, bg: '#fef9c3' }, 56);
const SAH = coloanaCuv([['h1', 'piesa atinsă se mută'], ['h2', 'șah: regele e atacat'], ['h3', 'șah-mat: regele nu mai scapă'], ['h4', 'pat: nu poți muta, dar nu e șah: remiză']], 80, { m: 20, bg: '#fef9c3' }, 66);
const RUGBY = coloanaCuv([['r1', 'pasa cu mâna: doar înapoi sau lateral'], ['r2', 'eseul: mingea jos în terenul de țintă'], ['r3', 'mingea scăpată înainte: trece la adversari'], ['r4', 'la clasă: panglici, fără placaje']], 80, { m: 19, bg: '#fde68a' }, 66);
const CAPC = coloanaCuv([['x1', '✖ la tenisul de masă lovesc din zbor'], ['x2', '✖ „40 – 40, am câștigat!”'], ['x3', '✖ mă opresc în mijlocul pârtiei'], ['x4', '✖ ating o piesă de șah „doar să văd”'], ['x5', '✖ la rugby pasez înainte'], ['x6', '✖ alerg pe marginea bazinului']], 50, { m: 20, bg: '#fee2e2' }, 56);
const PLAN = coloanaCuv([['a1', 'iarna: schi sau sanie, cu cască, cu un adult'], ['a2', 'primăvara: role, cu protecții, în parc'], ['a3', 'vara: înot, unde e salvamar'], ['a4', 'toamna: badminton și tenis'], ['a5', 'tot anul: șah și tenis de masă']], 60, { m: 19, bg: '#bbf7d0' }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi facem toată lecția despre sporturile cu racheta, badminton, tenis de masă și tenis, și despre sporturile de sezon: schi, sanie, patinaj, înot, șah și rugby. Pentru fiecare aflăm regulile de bază.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'De ce să învăț reguli la schi sau la sanie? Acolo nu e arbitru.' },
  { c: 'B', poza: 'arata', t: 'Tocmai de aceea: pe pârtie, pe patinoar sau la piscină, regulile le respectă fiecare singur. Ele ne feresc de ciocniri și de accidente. Iar la sporturile cu racheta, cine știe regulile își poate număra singur scorul.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce știm deja? Racheta o ținem ca la o strângere de mână. În poziția de așteptare, genunchii sunt ușor îndoiți, iar racheta stă în față. Mingea din partea mâinii cu racheta o lovim de dreapta, iar pe cealaltă, de stânga.', s: { obiecte: lum(STIM, ['k1', 'k2', 'k3']) } },
  { c: 'B', poza: 'arata', t: 'Mai știm echipamentul: iarna purtăm cască la schi, la sanie și la patinaj, iar în apă intrăm doar unde e salvamar, cu un adult. Pe gheața lacurilor nu intrăm niciodată.', s: { obiecte: lum(STIM, ['k4', 'k5']) } },
  { c: 'B', q: { text: 'Mingea vine în partea opusă mâinii cu racheta. Ce lovitură faci?', var: ['lovitura de stânga', 'lovitura de dreapta', 'serviciul'], corect: 'lovitura de stânga', bine: 'Corect! Cu dosul palmei spre minge.', rau: 'Mingea venită în partea opusă mâinii cu racheta se lovește cu lovitura de stânga.' }, s: { obiecte: lum(STIM, 'k3') } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra mergem mai departe: cum se numără punctele, ce greșeli pierd punctul și regulile pe care le respectăm la fiecare sport de sezon.' },

  // Badminton
  { cap: 2, c: 'B', poza: 'arata', t: 'Înainte de joc ne încălzim încheieturile, umerii și gleznele. Lăsăm loc liber în jur, iar cei care așteaptă stau în spatele liniei, departe de cine lovește.' },
  { c: 'B', poza: 'arata', t: 'La badminton, fiecare schimb aduce un punct, indiferent cine a servit. Setul se câștigă la douăzeci și unu de puncte, cu două puncte diferență, dar cel mult până la treizeci. Meciul îl câștigă cine ia două seturi.', s: { obiecte: lum(BAD, ['b1', 'b2', 'b3']) } },
  { c: 'B', poza: 'arata', t: 'Serviciul se face de jos, în diagonală. La simplu, careul din care servești depinde de scorul tău: cu un număr par de puncte servești din dreapta, cu un număr impar, din stânga.', s: { obiecte: lum(BAD, ['b4', 'b5']) } },
  { c: 'B', q: { text: 'Ai 7 puncte și servești la simplu. Din ce parte servești?', rostit: 'Ai șapte puncte și servești la simplu. Din ce parte servești?', var: ['din stânga', 'din dreapta', 'de la fileu'], corect: 'din stânga', bine: 'Corect! Șapte e număr impar, deci servești din stânga.', rau: 'Șapte e număr impar. Cu scor impar servești din stânga, cu scor par din dreapta.' }, s: { obiecte: lum(BAD, 'b5') } },
  { c: 'B', poza: 'arata', t: 'Pierzi punctul dacă fluturașul cade în afara terenului, dacă nu trece fileul, dacă atingi fileul cu racheta sau cu corpul ori dacă lovești fluturașul de două ori. Fluturașul căzut pe linie este bun.', s: { obiecte: GRES_B } },
  { c: 'B', poza: 'arata', t: 'Loviturile: lovitura înaltă trimite fluturașul în fundul terenului. Lovitura scurtă îl lasă să cadă lângă fileu. Lovitura de atac vine de sus în jos, repede, spre podea.', s: { obiecte: LOV } },
  { c: 'B', q: { text: 'Adversarul a venit lângă fileu. Ce lovitură alegi?', var: ['lovitura înaltă, în fundul terenului', 'lovitura scurtă, lângă fileu', 'una direct în racheta lui'], corect: 'lovitura înaltă, în fundul terenului', bine: 'Bravo! Trimiți fluturașul acolo unde adversarul nu este.', rau: 'Adversarul e lângă fileu, deci fundul terenului e liber. Lovitura înaltă îl trimite acolo.' }, s: { obiecte: lum(LOV, 'l1') } },

  // Tenis de masă
  { cap: 3, c: 'B', poza: 'arata', t: 'La tenisul de masă, serviciul se face așa: ținem mingea pe palma deschisă, o aruncăm drept în sus și o lovim când coboară. Mingea sare întâi pe partea noastră, apoi pe partea adversarului.', s: { obiecte: TM_SERV } },
  { c: 'B', poza: 'arata', t: 'În timpul jocului, mingea trebuie să sară o dată pe partea ta înainte s-o lovești: nu o lovești din zbor. Mâna liberă nu atinge masa, iar masa nu se mișcă. Dacă la serviciu mingea atinge fileul și apoi cade corect, serviciul se repetă. În timpul schimbului însă, mingea care atinge fileul și cade pe masă e bună.', s: { obiecte: lum(TM, ['m1', 'm2', 'm3', 'm4']) } },
  { c: 'B', q: { text: 'La serviciu, mingea atinge fileul și apoi cade corect pe partea adversarului. Ce urmează?', var: ['se repetă serviciul', 'câștig punctul', 'pierd punctul'], corect: 'se repetă serviciul', bine: 'Corect! Serviciul atins de fileu se repetă.', rau: 'Când serviciul atinge fileul și cade corect, nu se dă punct: serviciul se repetă.' }, s: { obiecte: lum(TM, 'm3') } },
  { c: 'B', poza: 'arata', t: 'Serviciul trece la celălalt jucător după fiecare două puncte. Setul se câștigă la unsprezece puncte, cu două puncte diferență, iar la zece egal serviciul se schimbă după fiecare punct. Meciul se joacă de obicei din trei sau din cinci seturi.', s: { obiecte: lum(TM, ['m5', 'm6']) } },
  { c: 'B', q: { text: 'La tenisul de masă, sprijini mâna liberă pe masă ca să ajungi la minge. Ce se întâmplă?', var: ['pierd punctul', 'câștig punctul', 'nu contează'], corect: 'pierd punctul', bine: 'Corect! Mâna liberă nu are voie să atingă masa.', rau: 'Atingerea mesei cu mâna liberă este greșeală: pierzi punctul.' }, s: { obiecte: lum(TM, 'm2') } },

  // Tenis
  { cap: 4, c: 'B', poza: 'arata', t: 'La tenis, scorul e special: zero, cincisprezece, treizeci, patruzeci, ghem. Dacă amândoi au patruzeci, e egalitate. Cine câștigă punctul următor are avantaj; dacă îl câștigă și pe următorul, ia ghemul. Dacă îl pierde, revine egalitatea.', s: { obiecte: TEN } },
  { c: 'B', q: { text: 'La tenis ești în avantaj și câștigi punctul. Ce urmează?', var: ['câștig ghemul', 'egalitate', 'pierd ghemul'], corect: 'câștig ghemul', bine: 'Bravo! Două puncte la rând după egalitate aduc ghemul.', rau: 'Din avantaj, dacă mai câștigi un punct, câștigi ghemul.' }, s: { obiecte: lum(TEN, 'n4') } },
  { c: 'B', poza: 'arata', t: 'Setul îl câștigă cine ajunge primul la șase ghemuri, cu două diferență. Serviciul se face din spatele liniei de fund, în careul din diagonală, și ai două încercări. Dacă le greșești pe amândouă, e dublă greșeală și pierzi punctul.', s: { obiecte: lum(SERV, ['v1', 'v2', 'v3', 'v4']) } },
  { c: 'C', poza: 'gandeste', t: 'La tenis am voie să lovesc mingea înainte să sară?' },
  { c: 'B', poza: 'arata', t: 'Da. Lovitura din zbor se numește voleu și se face mai ales lângă fileu. Mingea poate sări cel mult o dată pe partea ta. Iar copiii încep cu minitenisul: teren mai mic, rachete mai scurte și mingi mai moi.', s: { obiecte: lum(SERV, 'v5') } },
  { c: 'B', q: { text: 'La tenis greșești ambele servicii. Ce se întâmplă?', var: ['pierd punctul', 'mai am o încercare', 'se repetă ghemul'], corect: 'pierd punctul', bine: 'Corect! Două servicii greșite fac o dublă greșeală.', rau: 'Ai doar două încercări. Dacă le greșești pe amândouă, e dublă greșeală și pierzi punctul.' }, s: { obiecte: lum(SERV, 'v4') } },

  // Sporturile de iarnă
  { cap: 5, c: 'B', poza: 'arata', t: 'La schi, cel care coboară din spate îl ocolește pe cel din față, care are prioritate. Ne oprim doar pe marginea pârtiei, unde ne văd ceilalți, și urcăm tot pe margine. Începătorii schiază doar pe pârtii ușoare, cu un instructor sau cu un adult.', s: { obiecte: lum(SCHI, ['s1', 's2']) } },
  { c: 'B', poza: 'arata', t: 'Pe schiuri stăm cu genunchii îndoiți și greutatea în față. Frânăm cu plugul: vârfurile schiurilor apropiate, cozile depărtate. Iar soarele, reflectat de zăpadă, e puternic: purtăm ochelari și cremă de protecție solară.', s: { obiecte: lum(SCHI, ['s3', 's4', 's5']) } },
  { c: 'B', q: { text: 'Pe pârtie, un schior mai lent coboară în fața ta. Ce faci?', var: ['îl ocolesc, cu loc între noi', 'strig să se dea la o parte', 'trec foarte aproape de el'], corect: 'îl ocolesc, cu loc între noi', bine: 'Bravo! Cel din față are prioritate, iar tu îl ocolești de la distanță.', rau: 'Cel din față are prioritate. Tu, care vii din spate, îl ocolești, lăsând loc între voi.' }, s: { obiecte: lum(SCHI, 's1') } },
  { c: 'B', poza: 'arata', t: 'Pe sanie stăm așezați, cu picioarele înainte, niciodată cu capul înainte. Frânăm cu tălpile, iar după oprire ne ridicăm repede și urcăm pe marginea pantei.', s: { obiecte: lum(GHEATA, ['p1', 'p2']) } },
  { c: 'B', poza: 'arata', t: 'Pe patinoar, toți patinează în aceeași direcție. Când simți că pierzi echilibrul, îndoi genunchii și cazi pe o parte. Te ridici întâi în genunchi, apoi pui un picior, apoi pe celălalt. Pe role purtăm protecții, iar multe role au o frână la călcâi.', s: { obiecte: lum(GHEATA, ['p3', 'p4', 'p5']) } },
  { c: 'B', q: { text: 'Patinezi și simți că pierzi echilibrul. Ce faci?', var: ['îndoi genunchii și cad pe o parte', 'întind brațele țepene în față', 'mă las pe spate'], corect: 'îndoi genunchii și cad pe o parte', bine: 'Corect! Căderea controlată, pe o parte, e cea mai sigură.', rau: 'Când pierzi echilibrul, îndoi genunchii și cazi pe o parte. Brațele țepene sau căderea pe spate pot răni.' }, s: { obiecte: lum(GHEATA, 'p4') } },

  // Înot, șah și rugby
  { cap: 6, c: 'B', poza: 'arata', t: 'La piscină facem duș înainte, purtăm cască de baie, nu alergăm pe margine și nu împingem pe nimeni în apă. Procedeele de înot sunt patru: craul, spate, bras și fluture. Expirăm în apă și inspirăm pe gură când fața iese din apă.', s: { obiecte: INOT } },
  { c: 'B', q: { text: 'Care NU este un procedeu de înot?', var: ['plugul', 'brasul', 'craulul'], corect: 'plugul', bine: 'Bravo! Plugul e frânarea de la schi.', rau: 'Craul, spate, bras și fluture sunt procedee de înot. Plugul e frânarea de la schi.' }, s: { obiecte: lum(INOT, ['c1', 'c2', 'c3', 'c4']) } },
  { c: 'B', poza: 'arata', t: 'Șahul se joacă pe o tablă așezată cu pătratul alb în colțul din dreapta jos. Albul mută primul. Fiecare piesă se mută în felul ei, iar calul e singurul care sare peste alte piese.', s: { obiecte: PIESE } },
  { c: 'B', poza: 'arata', t: 'Piesa atinsă trebuie mutată. Când regele este atacat, se spune șah, iar regele trebuie scos din atac. Dacă nu mai poate scăpa, e șah-mat. Dacă un jucător nu mai are nicio mutare, dar nu e în șah, e pat: partida se termină egal, adică remiză. La final ne strângem mâna.', s: { obiecte: SAH } },
  { c: 'B', q: { text: 'Regele tău e atacat și nu mai are nicio scăpare. Cum se numește?', var: ['șah-mat', 'pat', 'remiză'], corect: 'șah-mat', bine: 'Corect! Șah-matul încheie partida.', rau: 'Când regele e atacat și nu mai poate scăpa, e șah-mat. Pat înseamnă că nu poți muta, dar nu ești atacat.' }, s: { obiecte: lum(SAH, 'h3') } },
  { c: 'B', poza: 'arata', t: 'La rugby, mingea e ovală, iar pasa cu mâna merge doar înapoi sau lateral. Eseul înseamnă să pui mingea jos, în terenul de țintă al adversarilor. Dacă scapi mingea înainte, ea trece la adversari. La clasă jucăm fără placaje: în loc să-l oprești pe adversar, îi iei o panglică prinsă la talie.', s: { obiecte: RUGBY } },
  { c: 'B', q: { text: 'La rugby, cum înaintezi spre terenul de țintă, dacă pasa nu merge înainte?', var: ['alerg cu mingea', 'pasez înainte', 'arunc mingea peste toți'], corect: 'alerg cu mingea', bine: 'Bravo! Înaintăm alergând cu mingea, iar pasele merg înapoi sau lateral.', rau: 'Pasa cu mâna nu merge înainte. Înaintăm alergând cu mingea.' }, s: { obiecte: lum(RUGBY, 'r1') } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Iată capcanele. La tenis poți lovi mingea din zbor, dar la tenisul de masă nu. La tenis, patruzeci egal nu e ghem, ci egalitate. Pe pârtie, nu ne oprim în mijloc, unde nu ne văd cei care vin din spate.', s: { obiecte: lum(CAPC, ['x1', 'x2', 'x3']) } },
  { c: 'B', q: { text: 'La tenisul de masă, lovești mingea înainte să sară pe masa ta. Ce se întâmplă?', var: ['pierzi punctul', 'e un voleu bun', 'se repetă'], corect: 'pierzi punctul', bine: 'Corect! Voleul e permis la tenis, nu la tenisul de masă.', rau: 'La tenisul de masă, mingea trebuie să sară întâi pe partea ta. Lovită din zbor, pierzi punctul.' }, s: { obiecte: lum(CAPC, 'x1') } },
  { c: 'B', poza: 'arata', t: 'La șah nu atingem piesele doar ca să ne gândim. La rugby, pasa înainte e greșeală. Iar la piscină, marginea e udă și alunecoasă: mergem încet.', s: { obiecte: lum(CAPC, ['x4', 'x5', 'x6']) } },
  { c: 'B', q: { text: 'La tenis, scorul e 40 – 40. Colegul strigă că a câștigat ghemul. Are dreptate?', rostit: 'La tenis, scorul e patruzeci la patruzeci. Colegul strigă că a câștigat ghemul. Are dreptate?', var: ['nu, e egalitate', 'da, a câștigat', 'da, dacă a servit'], corect: 'nu, e egalitate', bine: 'Bravo! De la egalitate mai trebuie două puncte la rând.', rau: 'Patruzeci la patruzeci înseamnă egalitate. Ghemul se câștigă cu două puncte la rând.' }, s: { obiecte: lum(CAPC, 'x2') } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Aplicăm! Clasa face un turneu de tenis de masă. Fiecare meci are un set până la unsprezece. Un coleg ține scorul și anunță cine servește.', s: { obiecte: [{ k: 'tm', e: '🏓', m: 100, l: 'turneul clasei', x: 312, y: 160 }] } },
  { c: 'B', q: { text: 'În turneu, scorul e 10 – 10. Jucătorul A câștigă punctul. A câștigat setul?', rostit: 'În turneu, scorul e zece la zece. Jucătorul A câștigă punctul. A câștigat setul?', var: ['nu, îi mai trebuie un punct', 'da, are unsprezece', 'nu, se joacă până la douăzeci și unu'], corect: 'nu, îi mai trebuie un punct', bine: 'Corect! Unsprezece la zece nu are două puncte diferență.', rau: 'Setul se câștigă cu două puncte diferență. La unsprezece la zece, mai trebuie un punct.' } },
  { c: 'B', poza: 'arata', t: 'Apoi facem un plan de sport pentru tot anul, cu regulile și echipamentul fiecărui sport. Sporturile de iarnă și înotul le facem doar cu un adult.', s: { obiecte: PLAN } },
  { c: 'C', poza: 'bucuros', t: 'Iarna merg la sanie cu cască și cu familia, iar în serile lungi joc șah cu bunicul!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Badminton: setul la 21; scor par, servesc din dreapta', 'Tenis de masă: setul la 11; nu lovesc din zbor', 'Tenis: egalitate, avantaj, ghem; setul are 6 ghemuri', 'Schi: cel din față are prioritate; frânez cu plugul', 'Sanie: cu picioarele înainte; patinaj: cad pe o parte', 'Înot: craul, spate, bras, fluture', 'Șah: piesa atinsă se mută; rugby: pasa înapoi'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['ghem: o parte a setului, la tenis', 'egalitate: patruzeci la patruzeci, la tenis', 'voleu: lovitura mingii din zbor', 'plug: frânarea la schi, cu vârfurile apropiate', 'eseu: mingea pusă jos în terenul de țintă, la rugby', 'pat: la șah, partidă egală, fără mutări posibile'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Badminton: fiecare schimb aduce un punct; setul la 21 (cu 2 diferență, cel mult 30); cu scor par servești din dreapta, cu scor impar din stânga.',
    'Badminton: pierzi punctul dacă fluturașul cade afară, nu trece fileul, atingi fileul sau lovești de două ori; pe linie e bun.',
    'Tenis de masă: mingea sare o dată pe partea ta (nu lovești din zbor); mâna liberă nu atinge masa; setul la 11, cu 2 diferență.',
    'Tenis: 0, 15, 30, 40, ghem; la 40–40 egalitate, apoi avantaj și ghem; setul are 6 ghemuri câștigate, cu 2 diferență.',
    'Schi: cel din față are prioritate; te oprești pe marginea pârtiei; frânezi cu plugul.',
    'Sania: așezat, cu picioarele înainte. Patinaj: toți în aceeași direcție; la cădere, pe o parte.',
    'Înot: duș, cască de baie, nu alergi pe margine; procedee: craul, spate, bras, fluture.',
    'Șah: piesa atinsă se mută; șah-matul câștigă partida. Rugby: pasa cu mâna doar înapoi sau lateral.',
  ],
  cuvinte: [
    { cuvant: 'ghem', sens: 'o parte a setului la tenis' },
    { cuvant: 'egalitate', sens: 'scorul de 40–40 la tenis' },
    { cuvant: 'voleu', sens: 'lovitura mingii din zbor, înainte să sară' },
    { cuvant: 'plug', sens: 'frânarea la schi, cu vârfurile schiurilor apropiate' },
    { cuvant: 'eseu', sens: 'mingea pusă jos în terenul de țintă al adversarilor, la rugby' },
    { cuvant: 'pat', sens: 'la șah: jucătorul nu poate muta, dar nu e în șah; partidă egală' },
  ],
  intrebari: [
    { q: 'La câte puncte se câștigă un set la badminton și la tenisul de masă?', r: 'La badminton la 21, la tenisul de masă la 11, cu 2 puncte diferență.' },
    { q: 'Ce urmează la tenis după egalitate?', r: 'Avantajul; cine mai câștigă un punct ia ghemul, altfel revine egalitatea.' },
    { q: 'Cine are prioritate pe pârtia de schi?', r: 'Schiorul din față; cel care vine din spate îl ocolește.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La badminton setul e la douăzeci și unu, iar cu scor par servești din dreapta. La tenisul de masă setul e la unsprezece și nu lovești din zbor. La tenis, după egalitate urmează avantajul, apoi ghemul. La schi, cel din față are prioritate.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('🏸 La câte puncte se câștigă un set la badminton?', 'La câte puncte se câștigă un set la badminton?', 'douăzeci și unu', ['unsprezece', 'patruzeci'], 'Setul la badminton: douăzeci și unu de puncte.'),
    e('La tenis, după 30 urmează...', 'La tenis, după treizeci urmează...', '40', ['45', '35'], 'Zero, cincisprezece, treizeci, patruzeci, ghem.'),
    e('Pe sanie stăm...', null, 'așezați, cu picioarele înainte', ['culcați, cu capul înainte', 'în picioare'], 'Cu picioarele înainte, frânăm cu tălpile.'),
    e('Câte procedee de înot învățăm?', null, 'patru', ['două', 'șapte'], 'Craul, spate, bras și fluture.'),
    // mediu
    e('🏸 Ai 4 puncte la badminton. Servești din...', 'La badminton ai patru puncte. Din ce parte servești?', 'dreapta', ['stânga'], 'Patru e număr par.'),
    e('La tenisul de masă, mâna liberă...', null, 'nu atinge masa', ['se sprijină pe masă', 'ține fileul'], 'Atingerea mesei cu mâna liberă pierde punctul.'),
    e('Lovitura mingii din zbor, la tenis, se numește...', null, 'voleu', ['serviciu', 'ghem'], 'Voleul e permis la tenis.'),
    e('Frânarea la schi, cu vârfurile apropiate, se numește...', null, 'plugul', ['slalomul', 'săritura'], 'Plugul: vârfurile aproape, cozile depărtate.'),
    e('La șah, singura piesă care sare peste altele este...', null, 'calul', ['regina', 'turnul'], 'Calul se mută în formă de L și sare peste piese.'),
    e('La rugby, mingea pusă jos în terenul de țintă se numește...', null, 'eseu', ['gol', 'coș'], 'Eseul e punctul specific rugbiului.'),
    // de gândire
    e('La tenis, ambele servicii greșite înseamnă...', null, 'dublă greșeală, pierd punctul', ['egalitate', 'se repetă ghemul'], 'Ai două încercări; dacă le greșești, pierzi punctul.'),
    e('Nu poți muta nicio piesă, dar regele nu e atacat. Este...', null, 'pat, adică remiză', ['șah-mat', 'șah'], 'Patul înseamnă partidă egală.'),
    e('La tenisul de masă, în timpul schimbului, mingea atinge fileul și cade pe masă. Este...', null, 'bună, jocul continuă', ['se repetă', 'punct pierdut'], 'Doar la serviciu se repetă. În schimb, mingea e bună.'),
    e('Pe pârtie vrei să te odihnești. Unde te oprești?', null, 'pe marginea pârtiei', ['în mijlocul pârtiei', 'după o cotitură'], 'Pe margine, unde te văd cei care vin din spate.'),
  ];
}
