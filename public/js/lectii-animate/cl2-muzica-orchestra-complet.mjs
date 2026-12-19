// Muzică și mișcare, clasa a II-a (varianta Completă): Orchestra de jucării – jucăriile muzicale din natură, pe care le
// lovim sau le scuturăm (bețe, pietricele, coji de nucă; cutiuța cu ghinde, frunzele uscate); confecționăm castanieta
// (carton îndoit și două jumătăți de coajă de nucă; castanietele adevărate: instrument de percuție din lemn, iubit în
// Spania, numit după castană) și șiragul de nuci (un adult face găurile); acompaniamentul: bătaia egală față de ritmul
// cuvintelor, introducerea, percuția corporală, oprirea la semnul dirijorului; capcane (instrumentele acoperă vocile,
// instrumentul care sună în pauză, siguranța și alergia la nuci); aplicăm: concertul clasei pe un vers original
// („Bat bețele: toc, toc, toc”). Varianta De bază: cl2-muzica-orchestra. Profesor: Noti.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-orchestra-complet', baza: 'cl2-muzica-orchestra', titlu: 'Construim jucării muzicale și cântăm în orchestră', icon: '🌰', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-orchestra-jucarii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ALB = '#bfdbfe';
const VERDE = '#bbf7d0';
const GALBEN = '#fde68a';
const ROZ = '#fecdd3';

const NATURA = rand([['bete', '🪵', 'bețe'], ['piatra', '🪨', 'pietricele'], ['nuca', '🌰', 'coji de nucă'], ['cutie', '📦', 'cutiuță cu ghinde'], ['frunze', '🍂', 'frunze uscate']], 200, { m: 70 });
// Două grupe: jucăriile pe care le lovim și cele pe care le scuturăm.
const GRUPE = [
  { k: 'hlov', w: 'LOVIM', box: true, bg: GALBEN, m: 28, x: 170, y: 60 },
  { k: 'hscu', w: 'SCUTURĂM', box: true, bg: ALB, m: 28, x: 454, y: 60 },
  { k: 'bete', e: '🪵', l: 'bețe', m: 60, x: 110, y: 160 },
  { k: 'piatra', e: '🪨', l: 'pietricele', m: 60, x: 230, y: 160 },
  { k: 'nuca', e: '🌰', l: 'coji de nucă', m: 60, x: 170, y: 290 },
  { k: 'cutie', e: '📦', l: 'cutiuță cu ghinde', m: 60, x: 394, y: 160 },
  { k: 'frunze', e: '🍂', l: 'frunze uscate', m: 60, x: 514, y: 160 },
];
const CASTANIETA = coloanaCuv([['c1', '1. Îndoim un carton tare în două'], ['c2', '2. Un adult lipește câte o coajă de nucă'], ['c3', '3. Strângem cartonul: țac!']], 110, { m: 24, bg: GALBEN }, 80);
const SIRAG = [
  { k: 'sirag', w: '🌰🌰🌰🌰🌰', l: 'șiragul de nuci', m: 46, x: 312, y: 130 },
  { k: 's1', w: 'Un adult face găurile', box: true, bg: ROZ, m: 24, x: 312, y: 250 },
  { k: 's2', w: 'Tu înșiri nucile pe sfoară', box: true, bg: VERDE, m: 24, x: 312, y: 320 },
];
// Versul original pe care îl acompaniem.
const VERS = coloanaCuv([['v1', 'Bat bețele: toc, toc, toc,'], ['v2', 'nucile țăcăne-n joc,'], ['v3', 'frunza foșnește ușor,'], ['v4', 'cântă toată clasa-n cor!']], 70, { m: 26, bg: '#ffffff' }, 72);
const CINE = ['🪵 bețele: tot cântecul', '🌰 castanietele: versurile 1 și 2', '🍂 foșnitoarele: versul 3', '👏 toată orchestra: versul 4'];
const VERS_ST = VERS.map((o) => ({ ...o, x: 240 }));
const ORCHESTRA = coloanaCuv(CINE.map((w, i) => [`g${i}`, w]), 80, { m: 24 }, 72).map((o, i) => ({ ...o, bg: [GALBEN, ROZ, VERDE, ALB][i] }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi deja că bețele, pietricelele și cojile de nucă pot cânta. Azi ne construim singuri două jucării muzicale și cântăm cu ele în orchestra clasei.', s: { obiecte: NATURA } },
  { c: 'C', poza: 'gandeste', t: 'Pot să fac și eu un instrument adevărat?' },
  { c: 'B', poza: 'bucuros', t: 'Da, cu ajutorul unui adult! Întâi aflăm cum scoate fiecare jucărie sunetul. Apoi o construim și învățăm când să cântăm cu ea.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Jucăriile muzicale din natură sunt de două feluri. Pe unele le lovim: bețele, pietricelele, cojile de nucă. Pe altele le scuturăm: cutiuța cu ghinde, mănunchiul de frunze uscate.', s: { obiecte: GRUPE } },
  { c: 'B', poza: 'arata', t: 'Sunetul se schimbă după material. Lemnul sună înfundat: toc. Piatra sună ascuțit: tic. Ghindele din cutie și frunzele uscate foșnesc.', s: { obiecte: cu(GRUPE, ['bete', 'piatra'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cutiuța cu ghinde: cum o facem să sune?', var: ['o scuturăm', 'o lovim de bancă', 'o udăm'], corect: 'o scuturăm', bine: 'Corect! Scuturată, cutiuța foșnește, iar ghindele se lovesc de pereți.', rau: 'Cutiuța cu ghinde o scuturăm. Ghindele se lovesc de pereții ei și foșnesc.' }, s: { obiecte: cu(GRUPE, ['cutie'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum un instrument adevărat: castanietele. Sunt două bucăți mici de lemn, scobite și prinse cu un șnur. Le ții în palmă și le lovești una de alta. Sunt foarte iubite în Spania.', s: { obiecte: [{ k: 'cast', w: 'castaniete', box: true, bg: GALBEN, m: 34, x: 312, y: 120 }, { k: 'spania', e: '🇪🇸', l: 'Spania', m: 70, x: 312, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'Numele lor vine de la castană, pentru că seamănă cu două jumătăți de castană. Castanietele sunt instrumente de percuție, adică instrumente pe care le lovim.', s: { obiecte: [{ k: 'cast', w: 'castaniete', box: true, bg: GALBEN, m: 34, x: 312, y: 120 }, { k: 'spania', w: 'percuție: le lovim', box: true, bg: ROZ, m: 28, x: 312, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'Facem castanieta noastră. Îndoim în două o fâșie de carton tare. Un adult lipește, pe partea dinăuntru, câte o jumătate de coajă de nucă la fiecare capăt. Strângem cartonul între degete și cojile se lovesc: țac!', s: { obiecte: CASTANIETA } },
  { c: 'B', poza: 'arata', t: 'A doua jucărie este șiragul de nuci. Un adult face câte o gaură în fiecare nucă. Tu le înșiri pe o sfoară groasă și legi capetele. Când scuturi șiragul, nucile se ciocnesc și țăcăne.', s: { obiecte: SIRAG } },
  { c: 'B', q: { text: 'Ce instrument adevărat imită cartonul cu două coji de nucă?', var: ['castanietele', 'vioara', 'pianul'], corect: 'castanietele', bine: 'Bravo! Cojile se lovesc una de alta, ca lemnul castanietelor.', rau: 'Cartonul cu două coji de nucă imită castanietele: două bucăți care se lovesc una de alta.' }, s: { obiecte: CASTANIETA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Orchestra noastră acompaniază un cântec. A acompania înseamnă a însoți, așa cum mergi alături de un prieten. Instrumentele merg alături de voci, fără să le ia locul.', s: { obiecte: VERS } },
  { c: 'B', poza: 'arata', t: 'Uite un vers inventat de mine. Bețele bat bătaia egală, ca tic-tacul ceasului, tot cântecul. Castanietele bat ritmul cuvintelor: câte o lovitură pe fiecare silabă.', s: { obiecte: cu(VERS, ['v1', 'v2'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Am bătut cu castanieta pe nu-ci-le ță-că-ne-n joc, dar la sfârșit m-am grăbit și am încurcat loviturile.' },
  { c: 'B', poza: 'arata', t: 'Se întâmplă des. Spune versul în gând, rar și clar, și lovește odată cu fiecare silabă. Mâna merge după cuvinte, nu înaintea lor.', s: { obiecte: cu(VERS, ['v2'], { lumina: true, bg: ROZ }) } },
  { c: 'B', q: { text: 'Pe cuvintele toc, toc, toc, de câte ori lovește castanieta?', var: ['de trei ori', 'o dată', 'de două ori'], corect: 'de trei ori', bine: 'Corect! Trei silabe, trei lovituri: toc, toc, toc.', rau: 'Castanieta bate ritmul cuvintelor, câte o lovitură pe silabă. Toc, toc, toc are trei silabe, deci trei lovituri.' }, s: { obiecte: cu(VERS, ['v1'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Înainte să intre vocile, orchestra poate cânta singură câteva bătăi. Aceasta se numește introducere. Bețele bat patru bătăi egale, apoi începem toți să cântăm.', s: { obiecte: [{ k: 'intro', w: 'Introducerea: 🪵 toc, toc, toc, toc', box: true, bg: GALBEN, m: 26, x: 312, y: 130 }, { k: 'voci', w: 'Apoi intră vocile', box: true, bg: VERDE, m: 26, x: 312, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'Și corpul nostru e un instrument: palmele, genunchii, picioarele. Asta este percuția corporală. Cine nu are o jucărie muzicală cântă cu palmele, iar orchestra e completă.', s: { obiecte: rand([['palme', '👏', 'palme'], ['genunchi', '🦵', 'genunchi'], ['picior', '🦶', 'picior']], 170, { m: 80 }) } },
  { c: 'B', q: { text: 'Bețele bat patru bătăi, înainte să intre vocile. Cum se numește această parte?', var: ['introducerea', 'refrenul', 'finalul'], corect: 'introducerea', bine: 'Bravo! Introducerea pregătește cântecul și ne dă bătaia.', rau: 'Bătăile cântate înainte de voci se numesc introducere. Ele ne arată cât de repede cântăm.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: instrumentele cântă prea tare și acoperă vocile. Cântecul nu se mai înțelege! Lovim ușor și cântăm mai tare doar când ne arată dirijorul.', s: { obiecte: [{ k: 'k1', w: 'Instrumentele: mai încet ✔️', box: true, bg: VERDE, m: 26, x: 312, y: 110 }, { k: 'k2', w: 'Vocile: se aud clar', box: true, bg: VERDE, m: 26, x: 312, y: 220 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: instrumentul sună când grupa ta nu cântă. Șiragul clinchetește la cea mai mică mișcare! În pauză, ținem castanieta închisă și șiragul strâns în palmă, nemișcat.', s: { obiecte: [{ k: 'k1', w: 'Grupa nu cântă', box: true, bg: ALB, m: 26, x: 312, y: 110 }, { k: 'k2', w: 'Instrumentul stă nemișcat', box: true, bg: GALBEN, m: 26, x: 312, y: 220 }] } },
  { c: 'B', q: { text: 'Grupa ta are pauză. Ce faci cu șiragul de nuci?', var: ['îl țin nemișcat', 'îl scutur încet', 'îl arunc'], corect: 'îl țin nemișcat', bine: 'Corect! Ținut strâns în palmă, șiragul tace până îți vine rândul.', rau: 'În pauză ținem șiragul strâns în palmă, nemișcat. Altfel sună când nu trebuie și încurcă orchestra.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană e despre siguranță. Nimic nu punem în gură, în nas sau în ureche. Bețele sunt netede și nu le îndreptăm spre colegi. Lipiciul și găurile din nuci le face un adult.', s: { obiecte: [{ k: 'stop', e: '🚫', l: 'nimic în gură, nas sau ureche', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Unii copii au alergie la nuci. Pentru ei, facem șiragul din castane și castanieta din două capace de plastic. După joc, toți ne spălăm pe mâini.', s: { obiecte: rand([['castane', '🌰', 'castane în loc de nuci'], ['sapun', '🧼', 'ne spălăm pe mâini']], 170, { m: 90 }) } },
  { c: 'B', q: { text: 'Un coleg are alergie la nuci. Ce face el?', var: ['folosește castane', 'folosește tot nuci', 'nu cântă deloc'], corect: 'folosește castane', bine: 'Bravo! Schimbăm materialul și toată lumea cântă.', rau: 'Copilul cu alergie la nuci nu le atinge. Folosește castane sau capace de plastic și cântă cu noi.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum pregătim concertul clasei. Bețele bat tot cântecul. Castanietele cântă la primele două versuri. Frunzele, cutiuțele și șiragurile foșnesc la versul trei. La ultimul vers cântă toată orchestra, cu palmele cu tot.', s: { obiecte: ORCHESTRA } },
  { c: 'B', poza: 'arata', t: 'Dirijorul pornește introducerea. La sfârșit, el strânge palma, iar toată orchestra se oprește odată. Instrumentele rămân nemișcate până când dirijorul coboară mâinile.', s: { obiecte: [...VERS_ST, { k: 'dirijor', e: '🧑‍🏫', l: 'dirijorul', m: 80, x: 530, y: 180 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am cântat cu șiragul doar la versul trei, iar la pauză l-am ținut strâns. S-au auzit toate cuvintele!' },
  { c: 'B', q: { text: 'Cine cântă la versul frunza foșnește ușor?', var: ['bețele și foșnitoarele', 'doar castanietele', 'nimeni'], corect: 'bețele și foșnitoarele', bine: 'Corect! Bețele țin bătaia tot cântecul, iar foșnitoarele intră la versul trei.', rau: 'Bețele bat tot cântecul. La versul trei li se alătură foșnitoarele: frunzele, cutiuțele și șiragurile.' }, s: { obiecte: ORCHESTRA } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum cântă orchestra noastră.', s: { obiecte: [], card: { titlu: '⭐ Orchestra de jucării', randuri: ['Jucăriile: le lovim sau le scuturăm', 'Castanieta: carton și coji de nucă', 'Bețele: bătaia. Castanietele: silabele', 'Cântăm mai încet decât vocile', 'Nimic în gură, nas sau ureche'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Unele jucării le lovim, altele le scuturăm. Bețele țin bătaia egală, castanietele bat ritmul cuvintelor, iar instrumentele cântă mai încet decât vocile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('📦 Cutiuța cu ghinde sună dacă o...', 'Cutiuța cu ghinde sună dacă o...', 'scuturăm', ['udăm', 'ascundem'], 'Ghindele se lovesc de pereții cutiuței și foșnesc.'),
    b('Două bețe uscate le facem să sune dacă le...', null, 'lovim una de alta', ['scuturăm în cutie', 'udăm'], 'Bețele lovite una de alta fac toc, toc.'),
    b('Nucile, ghindele și pietricelele nu le punem...', null, 'în gură', ['în cutiuță', 'pe bancă'], 'Nimic în gură, în nas sau în ureche.'),
    // mediu
    e('Castanieta noastră o facem din carton și...', null, 'două coji de nucă', ['apă', 'nisip ud'], 'Cojile lipite pe carton se lovesc una de alta: țac!'),
    e('A acompania un cântec înseamnă a-l...', null, 'însoți', ['opri', 'acoperi'], 'Instrumentele merg alături de voci, fără să le ia locul.'),
    e('Înainte să intre vocile, orchestra cântă...', null, 'introducerea', ['refrenul', 'finalul'], 'Câteva bătăi cântate singure ne pregătesc pentru cântec.'),
    // de gândire
    e('Nu-ci-le ță-că-ne-n joc. Castanieta bate pe fiecare...', null, 'silabă', ['vers', 'strofă'], 'Castanietele bat ritmul cuvintelor, câte o lovitură pe silabă.'),
    e('Vocile nu se mai aud din cauza instrumentelor. Ce facem?', null, 'lovim mai încet', ['lovim mai tare', 'cântăm mai repede'], 'Instrumentele însoțesc cântecul, nu îl acoperă.'),
  ];
}
