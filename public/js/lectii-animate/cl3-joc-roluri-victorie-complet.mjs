// Joc și mișcare, clasa a III-a (varianta Completă): Căpitan, arbitru, starter, scorer – rolurile de conducere
// (supravegherea respectării regulilor și a ordinii) și sarcina fiecăruia; scorerul și foaia de scor; tragerea la
// sorți (moneda, bețișoarele, numărătoarea Ala, bala, portocala); fair-play: respectul pentru coechipieri, adversari
// și arbitru; jocul tradițional Între două focuri, în varianta de clasă fără eliminare; rotirea rolurilor; capcane
// (batjocura, vina pe arbitru sau pe coleg, căpitanul care poruncește, scorerul care ține cu echipa lui, refuzul de a
// da mâna); aplicăm: foaia scorerului pe două reprize, felicitarea adversarilor și autoanaliza randamentului propriu.
// Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-joc-roluri-victorie-complet', baza: 'cl3-joc-roluri-victorie', titlu: 'Căpitan, arbitru, starter: câștigăm și pierdem frumos', icon: '🏅', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-joc-miscare-roluri-victorie-infrangere'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ROLURI = rand([['st', '🏁', 'starterul'], ['arb', '⚖️', 'arbitrul'], ['cap', '🎽', 'căpitanul'], ['scor', '📋', 'scorerul']], 170, { m: 80 });
const FP = [et('fp', 'FAIR-PLAY = joc cinstit', 312, 90, '#bbf7d0', 32), { k: 'mana', e: '🤝', m: 110, x: 312, y: 240 }];
const START = coloanaCuv([['k1', 'Pe locuri!'], ['k2', 'Atenție!'], ['k3', 'Start! sau un fluier scurt']], 110, { m: 28 }, 80);
const FOAIE = [
  et('ta', 'Albaștrii', 200, 90, '#bfdbfe', 28),
  et('tb', 'Roșii', 424, 90, '#fecaca', 28),
  { k: 'na', w: '| | | |', m: 40, x: 200, y: 190 },
  { k: 'nb', w: '| | |', m: 40, x: 424, y: 190 },
  { k: 'creion', e: '✏️', m: 60, x: 312, y: 300, l: 'scorerul notează' },
];
const SORTI = rand([['mon', '🪙', 'moneda'], ['bet', '🥢', 'un bețișor scurt'], ['num', '🗣️', 'numărătoarea']], 170, { m: 90 });
const TEREN = [
  et('za', 'Albaștrii', 75, 200, '#bfdbfe', 22),
  { k: 'l1', w: '┃', c: '#64748b', m: 150, x: 165, y: 200 },
  et('zm', 'Roșii, în mijloc', 312, 90, '#fecaca', 22),
  { k: 'r1', e: '🧒', m: 50, x: 260, y: 210 },
  { k: 'r2', e: '👧', m: 50, x: 364, y: 250 },
  { k: 'r3', e: '🧒', m: 50, x: 330, y: 170 },
  { k: 'l2', w: '┃', c: '#64748b', m: 150, x: 459, y: 200 },
  et('zb', 'Albaștrii', 549, 200, '#bfdbfe', 22),
  { k: 'minge', e: '🏐', m: 44, x: 75, y: 120 },
];
const GRESELI = coloanaCuv([['x1', '❌ râdem de cei care pierd'], ['x2', '❌ dăm vina pe arbitru'], ['x3', '❌ certăm colegul care greșește'], ['x4', '❌ căpitanul care poruncește'], ['x5', '❌ refuzăm să dăm mâna']], 70, { m: 22, bg: '#fee2e2' }, 66);
const REPRIZE = [
  et('h0', 'Foaia scorerului: Între două focuri', 312, 50, '#fde68a', 24),
  ...coloanaCuv([['h1', 'Repriza 1: Albaștrii 6, Roșii 5'], ['h2', 'Repriza 2: Albaștrii 4, Roșii 6']], 120, { m: 24, bg: '#f1f5f9' }, 70),
];
const AUTO = coloanaCuv([['a1', 'Am respectat regulile?'], ['a2', 'Mi-am ajutat echipa?'], ['a3', 'Ce pot face mai bine?']], 110, { m: 26, bg: '#e0f2fe' }, 85);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja ce fac starterul, arbitrul și căpitanul. Azi cunoaștem încă un rol, scorerul, învățăm să tragem la sorți și să ne analizăm singuri jocul. Și, mai ales, cum câștigăm și pierdem frumos.', s: { obiecte: ROLURI } },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că la un joc contează doar cine câștigă.' },
  { c: 'B', poza: 'arata', t: 'Rezultatul contează, dar fără reguli jocul se strică. Jocul cinstit, cu respect pentru coechipieri, pentru adversari și pentru arbitru, se numește fair-play. Cine joacă așa e un adevărat sportiv.', s: { obiecte: FP } },
  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Starterul, arbitrul, căpitanul și scorerul au roluri de conducere. Toți au aceeași sarcină mare: să vegheze ca regulile și ordinea să fie respectate. Fiecare are însă partea lui de treabă.', s: { obiecte: cu(ROLURI, ['st', 'arb', 'cap', 'scor'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Starterul pornește întrecerea la fel pentru toți. Poate da startul cu vocea, cu un fluier scurt sau coborând un steguleț. Important e ca semnalul să fie același pentru toți concurenții și să-l audă toți.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Arbitrul aplică regulile stabilite înainte de joc. Nu le schimbă în timpul jocului și nu ține cu nicio echipă. Când fluieră, toți se opresc, iar decizia lui e cea care rămâne.', s: { obiecte: cu(ROLURI, 'arb', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Scorerul ține scorul. Notează fiecare punct pe o foaie sau pe tablă, în dreptul echipei care l-a câștigat, și anunță scorul când îi cere arbitrul. Scorerul scrie doar ce a hotărât arbitrul.', s: { obiecte: FOAIE } },
  { c: 'B', q: { text: 'Ce face scorerul?', var: ['ține scorul', 'pornește cursa', 'alege echipele'], corect: 'ține scorul', bine: 'Corect! Scorerul notează fiecare punct, exact cum a hotărât arbitrul, și anunță scorul.', rau: 'Cursa o pornește starterul. Scorerul ține scorul: notează punctele fiecărei echipe și le anunță.' } },
  { c: 'B', poza: 'arata', t: 'Căpitanul îi organizează pe colegi și vorbește politicos cu arbitrul în numele echipei. La final, el își conduce echipa la strânsul mâinilor și le mulțumește adversarilor.', s: { obiecte: cu(ROLURI, 'cap', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Înainte de joc tragem la sorți cine începe sau ce parte a terenului alege fiecare echipă. Putem arunca o monedă, putem trage bețișoare, unul scurt și unul lung, sau putem spune o numărătoare, ca Ala, bala, portocala.', s: { obiecte: SORTI } },
  { c: 'B', q: { text: 'Cum alegem corect cine începe jocul?', var: ['tragem la sorți', 'începe cine strigă primul', 'începe echipa mai rapidă'], corect: 'tragem la sorți', bine: 'Bravo! La tragerea la sorți hotărăște norocul, deci fiecare echipă are aceleași șanse. După tragere nu mai discutăm rezultatul.', rau: 'La tragerea la sorți hotărăște norocul, nu cineva dintre noi. Așa e corect pentru toți, iar după tragere nu mai discutăm rezultatul.' } },
  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum un joc vechi cu mingea: Între două focuri. Terenul are trei zone. Echipa Roșie stă în mijloc. Echipa Albastră se împarte în două grupe, câte una la fiecare capăt al terenului.', s: { obiecte: TEREN } },
  { c: 'B', poza: 'arata', t: 'Cei de la capete își pasează mingea și încearcă să-i atingă cu ea pe cei din mijloc, care se feresc. Folosim doar o minge moale și ochim de la umeri în jos, niciodată spre cap.', s: { obiecte: cu(TEREN, 'minge', { x: 300, y: 200 }) } },
  { c: 'B', poza: 'arata', t: 'În varianta obișnuită, cine e atins iese din teren. În varianta noastră de clasă nu iese nimeni: fiecare atingere aduce un punct echipei de la capete. După câteva minute, echipele schimbă locurile.', s: { obiecte: cu(TEREN, ['r1', 'r2', 'r3'], { lumina: true }) } },
  { c: 'B', q: { text: 'La Între două focuri, unde ochim cu mingea?', var: ['de la umeri în jos', 'spre cap', 'oriunde'], corect: 'de la umeri în jos', bine: 'Corect! Mingea moale, aruncată de la umeri în jos, nu rănește pe nimeni.', rau: 'Ochim doar de la umeri în jos, cu o minge moale, ca să nu lovim pe nimeni în cap.' } },
  { c: 'B', poza: 'arata', t: 'Acum încearcă tu să împarți rolurile. Suntem douăzeci și doi de copii. Avem nevoie de un arbitru și de un scorer, care nu joacă, iar ceilalți formează două echipe egale. Câți copii are fiecare echipă?', s: { obiecte: [{ k: 'cl', e: '🧒👧', m: 70, x: 312, y: 290 }], creta: ['22 de copii', 'arbitrul și scorerul nu joacă'], cretaY: 70 } },
  { c: 'C', poza: 'gandeste', t: 'Douăzeci și doi minus doi fac douăzeci. Douăzeci împărțit la doi fac zece. Zece copii în fiecare echipă, cu tot cu căpitan!', s: { obiecte: [{ k: 'cl', e: '🧒👧', m: 70, x: 312, y: 300 }], creta: ['22 − 2 = 20', '20 : 2 = 10'], cretaY: 70 } },
  { c: 'B', q: { text: 'Ești scorer și ții cu Roșii. Arbitrul dă punctul Albaștrilor. Ce notezi?', var: ['punct la Albaștri', 'punct la Roșii', 'nimic'], corect: 'punct la Albaștri', bine: 'Bravo! Scorerul scrie ce a hotărât arbitrul, nu ce și-ar dori el. La jocul următor, alți copii devin arbitru și scorer, ca fiecare să încerce toate rolurile.', rau: 'Scorerul notează exact decizia arbitrului: punctul merge la Albaștri, chiar dacă ții cu Roșii.' } },
  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: râdem de echipa care a pierdut sau facem gesturi urâte. O victorie cu batjocură nu mai e o victorie frumoasă.', s: { obiecte: cu(GRESELI, 'x1', { lumina: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua: dăm vina pe arbitru. Și arbitrii greșesc uneori. Dacă ni se pare o greșeală, doar căpitanul îl întreabă, calm și politicos, când jocul e oprit. Ultimul cuvânt rămâne al arbitrului.', s: { obiecte: cu(GRESELI, 'x2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ți se pare că arbitrul a greșit. Cine vorbește cu el, și cum?', var: ['căpitanul, politicos', 'toți, strigând', 'nimeni, niciodată'], corect: 'căpitanul, politicos', bine: 'Corect! Căpitanul întreabă calm, iar apoi respectăm decizia, oricare ar fi ea.', rau: 'Nu strigăm toți deodată. Căpitanul vorbește politicos cu arbitrul, iar decizia lui o respectăm.' } },
  { c: 'B', poza: 'arata', t: 'A treia: certăm colegul care a scăpat mingea. El se simte deja rău și are nevoie de încurajare, nu de ceartă. Oricine poate greși, chiar și cel mai bun jucător.', s: { obiecte: cu(GRESELI, 'x3', { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul tău a scăpat mingea și ați pierdut punctul. Ce îi spui?', var: ['Nu-i nimic, continuăm!', 'Din cauza ta!', 'Nu mai pasez!'], corect: 'Nu-i nimic, continuăm!', bine: 'Bravo! O vorbă bună îl ajută pe coleg să joace mai bine la faza următoare.', rau: 'Cearta îl face pe coleg să greșească și mai mult. Îi spunem: Nu-i nimic, continuăm!' } },
  { c: 'B', poza: 'arata', t: 'A patra: căpitanul care poruncește și hotărăște singur tot. Un căpitan bun își întreabă colegii, împarte sarcinile și îi încurajează pe toți, nu doar pe cei care marchează.', s: { obiecte: cu(GRESELI, 'x4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ultima: refuzăm să dăm mâna la final. E firesc să simți tristețe după o înfrângere. Dar strângem mâna, spunem Mulțumim pentru joc! și abia apoi ne liniștim. Fără adversari, întrecerea nici n-ar fi existat.', s: { obiecte: cu(GRESELI, 'x5', { lumina: true }) } },
  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Să vedem un joc adevărat. Între două focuri s-a jucat în două reprize, iar fiecare echipă a stat o dată la capete. Iată foaia scorerului. Cine a câștigat?', s: { obiecte: REPRIZE } },
  { c: 'C', poza: 'gandeste', t: 'Albaștrii au șase plus patru, adică zece puncte. Roșii au cinci plus șase, adică unsprezece puncte!', s: { obiecte: REPRIZE, creta: ['Albaștrii: 6 + 4 = 10', 'Roșii: 5 + 6 = 11'], cretaY: 290 } },
  { c: 'B', q: { text: 'Cine a câștigat și cu cât?', var: ['Roșii, cu un punct', 'Albaștrii, cu un punct', 'egalitate'], corect: 'Roșii, cu un punct', bine: 'Corect! Unsprezece minus zece fac un punct. Diferența e mică: ambele echipe au jucat bine.', rau: 'Roșii au unsprezece puncte, Albaștrii zece. Unsprezece minus zece fac un punct, deci Roșii câștigă cu un punct.' } },
  { c: 'B', poza: 'arata', t: 'Albaștrii au pierdut la un singur punct. Căpitanul își adună echipa și merg toți să-i felicite pe Roșii: Felicitări, ați jucat bine! Roșii răspund: Mulțumim, a fost un joc strâns!', s: { obiecte: [{ k: 'mana', e: '🤝', m: 130, x: 312, y: 180 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Apoi fiecare își face autoanaliza, adică privește cinstit propriul joc. Își pune trei întrebări: Am respectat regulile? Mi-am ajutat echipa? Ce pot face mai bine data viitoare?', s: { obiecte: AUTO } },
  { c: 'C', poza: 'bucuros', t: 'Eu am respectat regulile și am pasat mult. Data viitoare vreau să mă feresc mai repede de minge.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai găsit un lucru bun și unul de îmbunătățit, fără să dai vina pe altcineva. Așa învățăm din fiecare joc, câștigat sau pierdut.', s: { obiecte: cu(AUTO, 'a3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce întrebare îți pui după joc?', var: ['Ce pot face mai bine?', 'Cine e de vină?', 'De ce n-am noroc?'], corect: 'Ce pot face mai bine?', bine: 'Bravo! Autoanaliza caută ce putem îmbunătăți, nu un vinovat.', rau: 'După joc nu căutăm vinovați. Ne întrebăm: Ce pot face mai bine data viitoare?' } },
  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte rolurile din joc și cum câștigăm și pierdem frumos.', s: { obiecte: [], card: { titlu: '⭐ Roluri și fair-play', randuri: ['Starterul dă același semnal pentru toți', 'Arbitrul aplică regulile, iar decizia lui se respectă', 'Scorerul notează exact ce a hotărât arbitrul', 'Tragem la sorți, ca toți să aibă aceleași șanse', 'Câștig sau pierd: dau mâna, felicit și mă analizez'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Starterul pornește întrecerea, arbitrul aplică regulile, scorerul ține scorul, iar căpitanul vorbește politicos în numele echipei. Tragem la sorți ca toți să aibă aceleași șanse. La final dăm mâna, îi felicităm pe ceilalți și ne analizăm cinstit jocul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cine ține scorul într-un joc?', null, 'scorerul', ['starterul', 'căpitanul']),
    b('Decizia arbitrului o...', null, 'respectăm', ['schimbăm noi', 'ignorăm']),
    b('La final, cele două echipe...', null, 'își strâng mâna', ['pleacă supărate', 'se ceartă']),
    // mediu
    e('Ca fiecare echipă să aibă aceleași șanse, cine începe se stabilește prin...', null, 'tragere la sorți', ['ceartă', 'votul câștigătorilor'], 'La tragerea la sorți hotărăște norocul: moneda, bețișoarele sau numărătoarea. Așa e corect pentru toți.'),
    e('La Între două focuri, în varianta noastră de clasă, cel atins...', null, 'rămâne în joc', ['iese din teren', 'devine arbitru'], 'În varianta de clasă nu iese nimeni: fiecare atingere aduce un punct echipei de la capete.'),
    e('Autoanaliza înseamnă să...', null, 'îmi analizez jocul', ['caut vinovați', 'judec adversarii'], 'Autoanaliza înseamnă să privești cinstit propriul joc: ce a mers bine și ce poți face mai bine.'),
    // de gândire
    e('Albaștrii au 7 + 5 puncte, Roșii au 6 + 4 puncte. Cu câte puncte câștigă Albaștrii?', 'Albaștrii au șapte plus cinci puncte, Roșii au șase plus patru puncte. Cu câte puncte câștigă Albaștrii?', 2, [1, 3], 'Albaștrii au douăsprezece puncte, Roșii zece. Douăsprezece minus zece fac două puncte.'),
    e('26 de copii. Arbitrul și scorerul nu joacă, iar ceilalți fac 2 echipe egale. Câți copii are o echipă?', 'Douăzeci și șase de copii. Arbitrul și scorerul nu joacă, iar ceilalți fac două echipe egale. Câți copii are o echipă?', 12, [13, 11], 'Douăzeci și șase minus doi fac douăzeci și patru. Douăzeci și patru împărțit la doi fac doisprezece copii în fiecare echipă.'),
  ];
}
