// Educație fizică, clasa a III-a (varianta Completă): Rulări și rostogoliri – regula de aur (doar la sală, pe saltea,
// cu profesorul care asigură, niciodată singuri acasă) și asigurarea; încălzirea gâtului și a încheieturilor; rularea
// față de rostogolire; poziția ghemuit; ordinea în care salteaua atinge corpul; rostogolirea înainte din ghemuit în
// stând și rostogolirea înapoi din ghemuit în ghemuit, cu momentul împingerii în palme; exersăm cu corecturi;
// capcanele (bărbia ridicată, genunchii desfăcuți, ridicarea pe palme, salteaua ocupată, patul de acasă); oprim
// efortul la durere sau amețeală; aplicăm: o legare simplă pentru clasă și ce urmărește profesorul; ce facem acasă.
// Profesor: Iepu.
import { FINAL, coloanaCuv, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-rostogoliri-inainte-inapoi-complet', baza: 'cl3-sport-rostogoliri-inainte-inapoi', titlu: 'Rulări și rostogoliri înainte și înapoi', icon: '🔄', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-rostogoliri'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const SIGUR = [
  { k: 'saltea', e: '🟦', l: 'pe saltea', x: 140, y: 130, m: 90 },
  { k: 'prof', e: '🧑‍🏫', l: 'profesorul asigură', x: 312, y: 130, m: 90 },
  { k: 'acasa', e: '🛏️', l: 'nu pe pat', tai: true, x: 484, y: 130, m: 90 },
  et('regula', 'niciodată singuri acasă', 312, 300, '#fecdd3', 24),
];
const INCALZ = coloanaCuv([['c1', 'alergare ușoară'], ['c2', 'rotiri de umeri și aplecări'], ['c3', 'gâtul: ușor, fără rotiri bruște'], ['c4', 'încheieturile: rotiri și întinderi']], 80, { m: 22, bg: '#fde68a' }, 70);
const DIF = [et('rul', 'RULARE: mă legăn, nu trec peste cap', 312, 130, '#bfdbfe', 22), et('ros', 'ROSTOGOLIRE: trec complet peste cap', 312, 250, '#bbf7d0', 22)];
const GHEM = [{ k: 'minge', e: '⚽', x: 140, y: 170, m: 110, l: 'ca o minge' }, ...coloanaCuv([['g1', 'tălpile pe saltea'], ['g2', 'genunchii la piept'], ['g3', 'bărbia în piept'], ['g4', 'spatele rotund']], 90, { m: 22, bg: '#fef9c3' }, 66, 420)];
const ORDINE = [
  ...randCuv([['o1', '1. palmele'], ['o2', '2. ceafa'], ['o3', '3. omoplații']], 110, { m: 22, bg: '#bbf7d0' }),
  ...randCuv([['o4', '4. spatele'], ['o5', '5. bazinul'], ['o6', '6. tălpile']], 210, { m: 22, bg: '#bbf7d0' }),
  et('cr', 'creștetul: niciodată', 312, 320, '#fecdd3', 22),
];
const INAINTE = coloanaCuv([['i1', '1. Ghemuit, palmele în fața tălpilor'], ['i2', '2. Bărbia în piept, împing din picioare'], ['i3', '3. Rostogolire pe spatele rotund'], ['i4', '4. Apuc scurt gambele, brațele înainte'], ['i5', '5. Mă ridic fără mâini, salut']], 70, { m: 21 }, 62);
const INAPOI = coloanaCuv([['b1', '1. Ghemuit, cu spatele spre saltea'], ['b2', '2. Bărbia în piept, palmele la urechi'], ['b3', '3. Rulez pe spatele rotund'], ['b4', '4. Trec șoldurile peste cap: împing!'], ['b5', '5. Ajung în ghemuit, pe tălpi']], 70, { m: 21 }, 62);
const GRESELI = coloanaCuv([['x1', '✖ bărbia ridicată'], ['x2', '✖ genunchii desfăcuți'], ['x3', '✖ ridicare cu sprijin pe palme'], ['x4', '✖ pornesc pe saltea ocupată']], 80, { m: 22, bg: '#fecdd3' }, 72);
const LEGARE = coloanaCuv([['l1', '1. Salutul gimnastului'], ['l2', '2. Rostogolire înainte, în ghemuit'], ['l3', '3. Rostogolire înapoi, în ghemuit'], ['l4', '4. Ridicare în stând'], ['l5', '5. Salutul gimnastului']], 60, { m: 22, bg: '#e0f2fe' }, 68);
const CRIT = coloanaCuv([['k1', 'spatele rotund'], ['k2', 'direcția dreaptă'], ['k3', 'ridicarea fără mâini']], 110, { m: 26, bg: '#bbf7d0' }, 90);
const ACASA = [
  { k: 'ac1', e: '🙌', l: 'rotiri ale încheieturilor', x: 160, y: 140, m: 90 },
  { k: 'ac2', e: '🪑', l: 'bărbia în piept, pe scaun', x: 464, y: 140, m: 90 },
  et('ac3', 'rostogoliri și rulări: doar la sală', 312, 310, '#fecdd3', 22),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi lucrăm pe larg rulările și rostogolirile, înainte și înapoi. Aflăm ce atinge salteaua, cum ne ajută profesorul și ce greșeli trebuie evitate.', s: { obiecte: [{ k: 'd', e: '🔄', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Mai întâi, regula de aur. Rostogolirile se fac doar la sală, pe saltea de gimnastică, cu profesorul lângă noi. Niciodată singuri acasă: nici pe pat, nici pe covor, nici pe iarbă, în parc.', s: { obiecte: SIGUR } },
  { c: 'C', poza: 'gandeste', t: 'Profesorul doar se uită la noi sau ne și ajută?' },
  { c: 'B', poza: 'arata', t: 'Ne și ajută. Spunem că profesorul ne asigură: stă în genunchi lângă saltea și ne sprijină cu mâinile de ceafă, de umeri sau de bazin, exact în momentul greu. Așa învățăm mișcarea fără să ne lovim.', s: { obiecte: lum(SIGUR, 'prof') } },
  { c: 'B', poza: 'arata', t: 'Apoi ne încălzim bine. Gâtul îl mișcăm ușor, înainte și lateral, fără rotiri bruște. Încheieturile mâinilor le rotim și le întindem, pentru că la rostogoliri împingem în palme.', s: { obiecte: INCALZ } },
  { c: 'B', q: { text: 'Unde și cu cine exersăm rostogolirile?', var: ['la sală, cu profesorul', 'acasă, pe pat', 'în parc, pe iarbă'], corect: 'la sală, cu profesorul', bine: 'Corect! Pe saltea de gimnastică, iar profesorul ne asigură cu mâinile.', rau: 'Rostogolirile se fac doar la sală, pe saltea, cu profesorul care ne asigură. Patul și iarba nu sunt locuri sigure pentru ele.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Două cuvinte pe care le deosebim. La rulare ne legănăm pe spatele rotund, înainte și înapoi, dar nu trecem peste cap. La rostogolire trecem complet peste cap și ajungem de partea cealaltă.', s: { obiecte: DIF } },
  { c: 'B', poza: 'arata', t: 'Totul pornește din poziția ghemuit: tălpile pe saltea, genunchii la piept, bărbia în piept și spatele rotund. Corpul devine ca o minge. O minge se rostogolește ușor, pe când un cub se împiedică.', s: { obiecte: GHEM } },
  { c: 'B', q: { text: 'La rulare trecem peste cap?', var: ['nu, doar ne legănăm', 'da, mereu'], corect: 'nu, doar ne legănăm', bine: 'Bravo! La rulare ne legănăm pe spate și revenim. Peste cap trecem abia la rostogolire.', rau: 'La rulare nu trecem peste cap: ne legănăm pe spatele rotund și revenim. Peste cap trecem la rostogolire.' } },
  { c: 'B', poza: 'arata', t: 'Rularea înapoi pregătește rostogolirea înapoi. Ne lăsăm pe spatele rotund până când palmele, ținute lângă urechi, ating salteaua. Degetele privesc spre umeri, apoi ne legănăm înapoi, în ghemuit.', s: { obiecte: [{ k: 'rul', e: '🙌', x: 312, y: 150, m: 110, l: 'palmele lângă urechi, degetele spre umeri' }] } },
  { c: 'B', poza: 'arata', t: 'La rostogolirea înainte, salteaua ne atinge într-o ordine anume: palmele, ceafa, omoplații, spatele, bazinul și, la final, tălpile. Creștetul capului nu atinge niciodată salteaua.', s: { obiecte: ORDINE } },
  { c: 'B', q: { text: 'La rostogolirea înainte, ce atinge salteaua imediat după palme?', var: ['ceafa', 'creștetul', 'bazinul'], corect: 'ceafa', bine: 'Corect! Bărbia stă în piept, așa că salteaua atinge ceafa, nu creștetul.', rau: 'După palme vine ceafa. Creștetul nu atinge salteaua, pentru că bărbia stă lipită de piept.' } },
  { c: 'B', poza: 'arata', t: 'Rostogolirea înainte din ghemuit în stând, pe pași. Împingem din picioare, ne rostogolim, iar la final apucăm scurt gambele. Apoi ducem brațele înainte și ne ridicăm fără să ne sprijinim pe palme.', s: { obiecte: INAINTE } },
  { c: 'B', poza: 'arata', t: 'Rostogolirea înapoi din ghemuit în ghemuit: stăm cu spatele spre saltea, cu bărbia în piept și palmele lângă urechi. Ne lăsăm pe spatele rotund, iar genunchii rămân lipiți de piept.', s: { obiecte: lum(INAPOI, ['b1', 'b2', 'b3']) } },
  { c: 'B', poza: 'arata', t: 'Momentul cheie: când șoldurile trec peste cap, palmele ating salteaua și împingem puternic. Așa ridicăm capul de pe saltea, iar gâtul nu duce greutatea corpului. Aterizăm pe tălpi, în ghemuit.', s: { obiecte: lum(INAPOI, ['b4', 'b5']) } },
  { c: 'B', q: { text: 'La rostogolirea înapoi, împingem în palme când...', var: ['șoldurile trec peste cap', 'pornim din ghemuit', 'ne ridicăm în picioare'], corect: 'șoldurile trec peste cap', bine: 'Bravo! Atunci împingerea ridică capul de pe saltea și apără gâtul.', rau: 'Împingem exact când șoldurile trec peste cap. Atunci palmele ridică capul de pe saltea.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Eu stau lângă saltea, ca profesorul. Spune-mi pașii rostogolirii înainte, în ordine.', s: { obiecte: [{ k: 'd', e: '🔄', x: 200, y: 150, m: 110 }, { k: 'prof', e: '🧑‍🏫', x: 424, y: 150, m: 110, l: 'te asigur' }] } },
  { c: 'C', poza: 'gandeste', t: 'Mă ghemuiesc, pun palmele în față, apoi pun capul pe saltea și mă rostogolesc.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Doar că nu pui capul pe saltea, pentru că așa ar lovi creștetul. Bagi bărbia în piept, împingi din picioare, iar salteaua îți atinge întâi ceafa.', s: { obiecte: lum(ORDINE, ['o2', 'cr']) } },
  { c: 'C', poza: 'gandeste', t: 'Iar la rostogolirea înapoi țin palmele pe genunchi, ca să-mi țin genunchii strânși.' },
  { c: 'B', poza: 'arata', t: 'Genunchii îi ții strânși la piept, dar palmele vin lângă urechi, cu degetele spre umeri. Fără ele, greutatea corpului ar apăsa pe gât. La început, profesorul te ajută ridicându-te de bazin.', s: { obiecte: lum(INAPOI, 'b2') } },
  { c: 'B', q: { text: 'Ce stă lipit de piept la ambele rostogoliri?', var: ['bărbia și genunchii', 'palmele', 'coatele'], corect: 'bărbia și genunchii', bine: 'Corect! Bărbia și genunchii la piept fac din corp o minge.', rau: 'La ambele rostogoliri, bărbia și genunchii stau lipiți de piept. Așa spatele rămâne rotund.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: bărbia ridicată, iar capul se lovește de saltea. A doua: genunchii se desfac, iar corpul iese de pe direcție, într-o parte.', s: { obiecte: lum(GRESELI, ['x1', 'x2']) } },
  { c: 'B', poza: 'arata', t: 'A treia: la ridicare ne sprijinim pe palme sau pe genunchi. A patra: pornim înainte ca salteaua să fie liberă. Așteptăm până iese colegul și până ne face semn profesorul.', s: { obiecte: lum(GRESELI, ['x3', 'x4']) } },
  { c: 'B', q: { text: 'Te-ai rostogolit și ai ieșit într-o parte, de pe saltea. Ce s-a întâmplat?', var: ['s-au desfăcut genunchii', 'bărbia a stat în piept', 'am salutat la final'], corect: 's-au desfăcut genunchii', bine: 'Exact! Genunchii strânși țin corpul pe direcție, drept înainte.', rau: 'Corpul iese într-o parte când genunchii se desfac. Îi ținem strânși, lipiți de piept.' } },
  { c: 'B', poza: 'arata', t: 'O capcană care vine de acasă: am văzut la televizor și încerc pe pat. Nu! Patul e moale și are margini, iar fără saltea de gimnastică și fără profesorul care asigură, o rostogolire poate răni gâtul.', s: { obiecte: [{ k: 'pat', e: '🛏️', x: 312, y: 150, m: 120, tai: true, l: 'nu acasă, nu pe pat' }] } },
  { c: 'B', q: { text: 'Fratele tău mai mic vrea să facă rostogoliri pe pat. Ce îi spui?', var: ['doar la sală, cu profesorul', 'încearcă, dar încet', 'doar pe pernă'], corect: 'doar la sală, cu profesorul', bine: 'Bravo! Rostogolirile cer saltea de gimnastică și un profesor care asigură.', rau: 'Pe pat sau pe pernă gâtul nu e apărat. Rostogolirile se fac doar la sală, cu profesorul.' } },
  { c: 'B', poza: 'arata', t: 'Dacă simți durere la gât sau la spate ori te ia amețeala, te oprești și îi spui imediat profesorului. Bei apă și faci o pauză. Nu continui doar ca să termini exercițiul.', s: { obiecte: [{ k: 'apa', e: '💧', x: 312, y: 150, m: 110, l: 'mă opresc, spun, beau apă' }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La sală facem o legare simplă, cum se lucrează la clasă: salut, rostogolire înainte în ghemuit, rostogolire înapoi în ghemuit, ridicare și salut. Profesorul asigură la fiecare element.', s: { obiecte: LEGARE } },
  { c: 'C', poza: 'bucuros', t: 'Și ajung înapoi exact de unde am plecat, pe aceeași saltea!' },
  { c: 'B', poza: 'arata', t: 'Exact. Profesorul urmărește trei lucruri: spatele rotund, direcția dreaptă și ridicarea fără mâini. Fiecare copil învață în ritmul lui. Unii au nevoie de asigurare mai mult timp, și e în regulă.', s: { obiecte: CRIT } },
  { c: 'B', q: { text: 'Ce înseamnă direcția dreaptă la rostogolire?', var: ['rămân pe mijlocul saltelei', 'mă rostogolesc repede', 'termin în picioare'], corect: 'rămân pe mijlocul saltelei', bine: 'Corect! Pornesc și ajung pe mijlocul saltelei, fără să ies într-o parte.', rau: 'Direcția dreaptă înseamnă că rămânem pe mijlocul saltelei, drept înainte sau drept înapoi.' }, s: { obiecte: lum(CRIT, 'k2') } },
  { c: 'B', poza: 'arata', t: 'Și acasă? Acolo facem doar exerciții sigure, fără rostogoliri și fără rulări. Rotim încheieturile, stăm pe scaun și ducem ușor bărbia în piept, apoi ne întindem spatele, cu brațele sus.', s: { obiecte: ACASA } },
  { c: 'B', q: { text: 'Ce exercițiu e potrivit acasă?', var: ['rotiri ale încheieturilor', 'rostogoliri pe covor', 'rulări pe pat'], corect: 'rotiri ale încheieturilor', bine: 'Bravo! Încheieturile pregătite ne ajută la sală. Rostogolirile și rulările rămân pentru saltea, cu profesorul.', rau: 'Acasă facem doar exerciții sigure, ca rotirile încheieturilor. Rostogolirile și rulările se fac doar la sală.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre rulări și rostogoliri.', s: { obiecte: [], card: { titlu: '⭐ Rulări și rostogoliri', randuri: ['Doar la sală, pe saltea, cu profesorul care asigură', 'Bărbia și genunchii la piept: corpul e o minge', 'Înainte: palme, ceafă, spate, mă ridic fără mâini', 'Înapoi: palmele la urechi, împing când trec șoldurile', 'La durere sau amețeală mă opresc și spun'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Rostogolirile se fac doar la sală, pe saltea, cu profesorul care asigură. Bărbia și genunchii stau la piept, iar spatele e rotund.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('La rulare, trecem peste cap?', null, 'nu, ne legănăm', ['da, mereu', 'doar înainte'], 'La rulare ne legănăm pe spatele rotund. Peste cap trecem la rostogolire.'),
    b('Cine ne asigură la rostogoliri?', null, 'profesorul', ['un coleg', 'nimeni'], 'Profesorul stă lângă saltea și ne sprijină cu mâinile în momentul greu.'),
    b('Rostogolirile pornesc din poziția...', null, 'ghemuit', ['culcat pe burtă', 'în mâini'], 'Ghemuit: tălpile pe saltea, genunchii și bărbia la piept, spatele rotund.'),
    // mediu
    e('La rostogolirea înainte, după palme, salteaua atinge...', null, 'ceafa', ['creștetul', 'fruntea'], 'Bărbia în piept face ca salteaua să atingă ceafa, nu creștetul.'),
    e('La rostogolirea înapoi, împingerea în palme apără...', null, 'gâtul', ['genunchii', 'tălpile'], 'Împingerea în palme ridică capul de pe saltea, așa că gâtul nu duce greutatea corpului.'),
    e('Profesorul îți cere direcția dreaptă. Unde rămâi?', null, 'pe mijlocul saltelei', ['pe marginea saltelei', 'lângă perete'], 'Pornim și ajungem pe mijlocul saltelei, cu genunchii strânși.'),
    // de gândire
    e('Ioana s-a lovit ușor în creștet la rostogolirea înainte. Ce a uitat?', null, 'bărbia în piept', ['salutul de la final', 'palmele la urechi'], 'Când bărbia stă în piept, salteaua atinge ceafa, iar creștetul rămâne ferit.'),
    e('Te doare gâtul după o rostogolire. Ce faci?', null, 'mă opresc și spun', ['mai încerc o dată', 'nu spun nimic'], 'La durere sau amețeală ne oprim și îi spunem profesorului.'),
  ];
}
