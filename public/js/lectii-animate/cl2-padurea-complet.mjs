// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Mediul de viață – pădurea. Etajele pădurii
// (arborii, arbuștii, ierburile și mușchii, plus etajul de sub pământ cu rădăcini, râme și vizuini); foioasele (stejar, fag,
// tei, mesteacăn) și rășinoasele sau coniferele (brad, molid, pin); conurile bradului stau în sus, ale molidului atârnă;
// unde cresc (molid la munte, fag și stejar pe dealuri); fructele (ghinda, jirul, alunele, semințele din conuri); exersăm:
// cine ce mănâncă (plante, alte animale, de toate); capcanele (laricele își pierde acele, veverița nu doarme toată iarna,
// ciupercile nu le gustăm, frunzele căzute nu sunt gunoi); aplicăm: inelele bușteanului, ce ne dă pădurea, puieții plantați.
// Varianta De bază: cl2-padurea. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-padurea-complet', baza: 'cl2-padurea', titlu: 'Mediul de viață: pădurea', icon: '🌲', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-padurea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });
const ob = (k, e, l, x, y, m = 80, alt = {}) => ({ k, e, l, x, y, m, ...alt });
const sir = (e, n) => Array.from({ length: Math.ceil(n / 5) }, (_, i) => e.repeat(Math.min(5, n - i * 5))).join(' ');

// pădurea pe etaje, cu etichete în dreapta
const ETAJE = [
  { k: 'e1', e: '🌳🌲🌳', x: 190, y: 60, m: 60 },
  { k: 'e2', e: '🌿🌿🌿', x: 190, y: 150, m: 46 },
  { k: 'e3', e: '🌱🌸🍄🌱', x: 190, y: 235, m: 34 },
  { k: 'e4', e: '🪱', x: 190, y: 330, m: 40 },
  et('t1', 'arborii (copacii)', 470, 60), et('t2', 'arbuștii', 470, 150), et('t3', 'ierburi, flori, mușchi, ciuperci', 470, 235), et('t4', 'sub pământ: rădăcini, râme', 470, 330, '#e7d3b5'),
];
const etaje = (chei) => cu(ETAJE, chei, { lumina: true });
const GRUPE = [
  et('gp', 'mănâncă plante', 110, 60, '#bbf7d0', 20), et('ga', 'vânează animale', 312, 60, '#fecaca', 20), et('gt', 'mănâncă de toate', 514, 60, '#ddd6fe', 20),
  ob('p1', '🦌', 'cerbul', 70, 160, 60), ob('p2', '🐇', 'iepurele', 150, 160, 60),
  ob('a1', '🦊', 'vulpea', 272, 160, 60), ob('a2', '🐺', 'lupul', 352, 160, 60), ob('a3', '🦉', 'bufnița', 312, 270, 60),
  ob('t1', '🐻', 'ursul', 474, 160, 60), ob('t2', '🐗', 'mistrețul', 554, 160, 60),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi intrăm adânc în pădure. Aflăm cum e așezată, ce copaci cresc acolo și cum trăiesc animalele ei.' },
  { c: 'C', poza: 'gandeste', t: 'Pădurea nu e doar o mulțime de copaci?' },
  { c: 'B', poza: 'arata', t: 'E mult mai mult! Pădurea este un mediu de viață, adică o casă pentru foarte multe plante și animale. Ele trăiesc împreună și au nevoie unele de altele.', s: { obiecte: rand([['o1', '🌲', ''], ['o2', '🦌', ''], ['o3', '🍄', ''], ['o4', '🐿️', ''], ['o5', '🦉', '']], 160, { m: 70 }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Pădurea are etaje, ca un bloc. Sus sunt coroanele arborilor. Dedesubt cresc arbuștii, ca alunul, socul și măceșul. Jos, pe sol, cresc ierburi, flori, ferigi, mușchi și ciuperci.', s: { obiecte: etaje(['t1', 't2', 't3']) } },
  { c: 'B', poza: 'arata', t: 'Mai este un etaj, ascuns: sub pământ. Acolo se întind rădăcinile copacilor, trăiesc râmele și sunt vizuinile unor animale, ca vulpea sau bursucul.', s: { obiecte: etaje(['t4']) } },
  { c: 'B', q: { text: 'Ce crește la etajul arbuștilor?', var: ['alunul', 'stejarul', 'mușchiul'], corect: 'alunul', bine: 'Bravo! Alunul este un arbust, mai mic decât copacii. Stejarul e sus, iar mușchiul e jos, pe sol.', rau: 'Stejarul este un arbore înalt, iar mușchiul crește pe sol. Alunul este un arbust.' } },
  { c: 'B', poza: 'arata', t: 'Copacii cu frunze late, care toamna se îngălbenesc și cad, se numesc foioase. Stejarul, fagul, teiul și mesteacănul sunt foioase.', s: { obiecte: [ob('f1', '🌳', 'stejarul, fagul, teiul', 200, 150, 120), ob('f2', '🍂', 'toamna frunzele cad', 434, 150, 100), et('fn', 'foioase', 312, 310, '#fde68a', 26)] } },
  { c: 'B', poza: 'arata', t: 'Copacii cu frunze subțiri ca acele, care rămân verzi și iarna, se numesc rășinoase sau conifere. Au rășină lipicioasă, iar semințele lor stau în conuri. Bradul, molidul și pinul sunt rășinoase.', s: { obiecte: [ob('r1', '🌲', 'bradul, molidul, pinul', 200, 150, 120), ob('r2', '❄️', 'verzi și iarna', 434, 150, 100), et('fn', 'rășinoase (conifere)', 312, 310, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'Bradul și molidul seamănă, dar îi poți deosebi după conuri. Conurile bradului stau drepte, în sus, pe crengi. Conurile molidului atârnă în jos.', s: { obiecte: [ob('b1', '🌲', 'bradul: conuri în sus', 190, 150, 120), ob('b2', '🌲', 'molidul: conuri în jos', 434, 150, 120)] } },
  { c: 'B', q: { text: 'Cum se numesc copacii care își pierd frunzele toamna?', var: ['foioase', 'rășinoase', 'arbuști'], corect: 'foioase', bine: 'Corect! Stejarul, fagul și teiul sunt foioase: toamna rămân fără frunze.', rau: 'Copacii care își pierd frunzele toamna se numesc foioase. Rășinoasele au ace și rămân verzi.' } },
  { c: 'B', poza: 'arata', t: 'La munte, sus, cresc mai ales păduri de molid și de brad. Pe dealuri cresc păduri de fag și de stejar. Fiecare copac are fructele lui: stejarul face ghinde, fagul face jir, alunul face alune.', s: { obiecte: rand([['u1', '🌰', 'ghinda: stejarul'], ['u2', '🌰', 'jirul: fagul'], ['u3', '🌰', 'alunele: alunul']], 160, { m: 70 }) } },

  // Exersăm împreună
  { cap: 2, c: 'C', poza: 'bucuros', t: 'Pot să încerc? Veverița mănâncă alune și semințe din conuri. Iar ursul mănâncă numai miere!' },
  { c: 'B', poza: 'arata', t: 'La veveriță ai dreptate! Ursul însă mănâncă de toate: iarbă, fructe de pădure, rădăcini, insecte, miere și uneori carne. La fel și mistrețul.', s: { obiecte: rand([['v1', '🐿️', 'alune, semințe'], ['v2', '🐻', 'de toate'], ['v3', '🐗', 'de toate']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Așa, animalele pădurii se împart după hrană. Unele mănâncă plante, ca cerbul și iepurele. Altele vânează animale, ca vulpea, lupul și bufnița. Iar altele mănâncă de toate, ca ursul și mistrețul.', s: { obiecte: GRUPE } },
  { c: 'B', q: { text: 'Ce mănâncă lupul?', var: ['alte animale', 'doar iarbă', 'doar ghinde'], corect: 'alte animale', bine: 'Bravo! Lupul vânează alte animale, ca și vulpea și bufnița.', rau: 'Lupul nu paște iarbă. El vânează alte animale.' } },
  { c: 'B', q: { text: 'Care animal mănâncă de toate?', var: ['mistrețul', 'cerbul', 'iepurele'], corect: 'mistrețul', bine: 'Corect! Mistrețul mănâncă rădăcini, ghinde, insecte și multe altele.', rau: 'Cerbul și iepurele mănâncă plante. Mistrețul, ca și ursul, mănâncă de toate.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu toate rășinoasele rămân verzi. Laricele, numit și zadă, are ace, dar toamna acele lui se îngălbenesc și cad. Primăvara îi cresc ace noi.', s: { obiecte: [ob('z1', '🌲', 'vara: ace verzi', 200, 150, 120), { k: 'zs', w: '➜', x: 312, y: 150, m: 40 }, et('z2', 'toamna: acele cad', 450, 150, '#fde68a', 24)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu toate animalele dorm iarna. Ursul și ariciul dorm. Veverița însă nu doarme toată iarna. Ea iese din scorbură și mănâncă din alunele ascunse toamna.', s: { obiecte: rand([['d1', '🐻', 'doarme'], ['d2', '🦔', 'doarme'], ['d3', '🐿️', 'nu doarme toată iarna']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce face veverița iarna?', var: ['mănâncă din provizii', 'doarme toată iarna', 'pleacă în țări calde'], corect: 'mănâncă din provizii', bine: 'Bravo! Veverița și-a ascuns toamna alune și semințe. Iarna le caută și le mănâncă.', rau: 'Ursul și ariciul dorm iarna. Veverița mănâncă din proviziile ascunse toamna.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: ciupercile. Unele se mănâncă, altele sunt otrăvitoare, iar ele seamănă între ele. De exemplu, buretele pestriț, roșu cu buline albe, e otrăvitor. Ciupercile din pădure nu le culegem și nu le gustăm.', s: { obiecte: [ob('c1', '🍄', 'buretele pestriț: otrăvitor', 312, 150, 120)] } },
  { c: 'B', q: { text: 'Găsești o ciupercă frumoasă în pădure. Ce faci?', var: ['o privesc, nu o gust', 'o gust puțin', 'o duc acasă la masă'], corect: 'o privesc, nu o gust', bine: 'Corect! Multe ciuperci otrăvitoare arată frumos. Le privim, dar nu le gustăm.', rau: 'Unele ciuperci sunt otrăvitoare și seamănă cu cele bune. Le privim, dar nu le gustăm.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: frunzele căzute nu sunt gunoi. Ele putrezesc încet și devin pământ hrănitor pentru copaci. Gunoiul adevărat sunt sticlele și pungile, care rămân în pădure foarte mulți ani.', s: { obiecte: [ob('g1', '🍂', 'hrănesc pământul', 200, 150, 100), ob('g2', '🧴', 'gunoi', 434, 150, 100, { tai: true })] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Pe un buștean tăiat vezi cercuri, numite inele. În fiecare an, copacul mai crește cu un inel. Dacă numeri inelele, afli câți ani a avut copacul.', s: { obiecte: [ob('i1', '🪵', 'un inel pe an', 312, 150, 130)] } },
  { c: 'B', q: { text: 'Pădurarul a numărat 7 grupe de câte 10 inele și încă 3 inele. Câți ani avea copacul?', rostit: 'Pădurarul a numărat șapte grupe de câte zece inele și încă trei inele. Câți ani avea copacul?', var: [73, 37, 70], corect: 73, bine: 'Bravo! Șapte ori zece egal șaptezeci, plus trei egal șaptezeci și trei de ani.', rau: 'Șapte grupe de câte zece fac șaptezeci. Mai adăugăm trei: șaptezeci și trei de ani.' }, s: { obiecte: [ob('i1', '🪵', '', 312, 120, 110)], creta: ['7 × 10 + 3 = ?'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Pădurea ne dă aer curat, lemn, fructe de pădure și umbră. Rădăcinile copacilor țin pământul pe loc, ca să nu alunece la ploi mari.', s: { obiecte: rand([['l1', '💨', 'aer curat'], ['l2', '🪵', 'lemn'], ['l3', '🫐', 'fructe de pădure'], ['l4', '⛰️', 'pământ ținut pe loc']], 160, { m: 70 }), creta: [] } },
  { c: 'B', q: { text: 'Clasa a plantat 4 rânduri a câte 5 puieți. Câți puieți a plantat?', rostit: 'Clasa a plantat patru rânduri a câte cinci puieți, adică copaci tineri. Câți puieți a plantat?', var: [20, 9, 25], corect: 20, bine: 'Corect! Patru ori cinci egal douăzeci de puieți, adică douăzeci de copaci tineri.', rau: 'Sunt patru rânduri, fiecare cu cinci puieți: cinci, zece, cincisprezece, douăzeci.' }, s: { obiecte: [0, 1, 2, 3].map((i) => ({ k: `pu${i}`, e: sir('🌱', 5), x: 230, y: 60 + i * 70, m: 44 })), creta: ['4 × 5 = ?'], cretaY: 200 } },
  { c: 'C', poza: 'bucuros', t: 'În pădure vorbesc încet, nu rup crengi, nu aprind foc și iau gunoiul înapoi acasă.', s: { obiecte: [ob('ca', '🌲', '', 312, 150, 130)], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre pădure.', s: { obiecte: [], card: { titlu: '⭐ Pădurea', randuri: ['Etaje: arbori, arbuști, ierburi și mușchi; sub pământ, rădăcini.', 'Foioasele pierd frunzele toamna; rășinoasele au ace.', 'Laricele are ace, dar le pierde toamna.', 'Unele animale mănâncă plante, altele vânează, altele mănâncă de toate.', 'Ciupercile din pădure nu le gustăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pădurea are arbori, arbuști și ierburi. Foioasele pierd frunzele toamna, rășinoasele au ace. Ursul și mistrețul mănâncă de toate.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numesc copacii cu ace?', null, 'rășinoase', ['foioase', 'arbuști']),
    b('Ce fruct face stejarul?', null, 'ghinda', ['jirul', 'conul'], 'Stejarul face ghinde, fagul face jir.'),
    b('Ce animal doarme iarna?', null, 'ariciul', ['veverița', 'vulpea'], 'Ariciul și ursul dorm iarna. Veverița mănâncă din provizii.'),
    // mediu
    e('Ce copac cu ace își pierde acele toamna?', null, 'laricele', ['bradul', 'molidul'], 'Laricele, numit și zadă, își pierde acele toamna.'),
    e('Cum stau conurile molidului pe crengi?', null, 'atârnă în jos', ['stau drepte în sus', 'stau culcate'], 'Conurile bradului stau în sus, ale molidului atârnă în jos.'),
    e('Ce animal mănâncă de toate?', null, 'mistrețul', ['căprioara', 'iepurele'], 'Căprioara și iepurele mănâncă plante. Mistrețul mănâncă de toate.'),
    // de gândire
    e('Un buștean are 6 grupe de câte 10 inele și încă 5 inele. Câți ani avea copacul?', 'Un buștean are șase grupe de câte zece inele și încă cinci inele. Câți ani avea copacul?', 65, [56, 60], 'Șase ori zece, plus încă cinci.'),
    e('La ce ajută rădăcinile copacilor?', null, 'țin pământul pe loc', ['aduc zăpada', 'sperie animalele'], 'Rădăcinile țin pământul, ca să nu alunece la ploi mari.'),
  ];
}
