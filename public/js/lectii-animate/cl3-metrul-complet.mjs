// Matematică, clasa a III-a (varianta Completă): Lungimea – de ce avem nevoie de o unitate la fel pentru toți, metrul și
// prescurtarea lui, submultiplii (dm, cm, mm) și multiplii (dam, hm, km), de zece în zece, cum îi recunoaștem după
// început (deci, centi, mili, deca, hecto, kilo), instrumentele din programă (rigla, metrul de croitorie, metrul de
// tâmplărie, ruleta), măsurarea corectă de la zero, operații cu lungimi în aceeași unitate (adunare, scădere,
// înmulțire), capcanele (unități diferite, rigla începută greșit, numărul mai mare nu e lungimea mai mare), aplicații
// (drumul cu bicicleta, estimări). Fără transformări, ca în programă. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-metrul-complet', baza: 'cl3-metrul', titlu: 'Metrul, multiplii și submultiplii lui', icon: '📏', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-lungime-metrul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// o bandă de un metru, împărțită în 10 decimetri (unul colorat)
const BANDA = svg(`<rect x="10" y="20" width="520" height="40" fill="#fde68a" stroke="#fff" stroke-width="3"/><rect x="10" y="20" width="52" height="40" fill="#f97316"/>${Array.from({ length: 11 }, (_, i) => `<line x1="${10 + i * 52}" y1="14" x2="${10 + i * 52}" y2="66" stroke="#1e293b" stroke-width="${i % 10 ? 2 : 4}"/>`).join('')}<text x="36" y="84" font-size="15" font-family="Arial" font-weight="700" fill="#fff" text-anchor="middle">1 dm</text><text x="270" y="13" font-size="14" font-family="Arial" font-weight="700" fill="#fff" text-anchor="middle">1 m</text>`, 540, 90);
const banda = (y = 80) => ({ k: 'banda', img: BANDA, x: 312, y, m: 540, h: 90 });
// rigla de 12 cm (40 px pe centimetru, liniuțe la fiecare milimetru); deasupra, un obiect de la `a` la `b` centimetri
const RIGLA = (a, b, culoare = '#f97316') => {
  let s = `<rect x="10" y="56" width="520" height="54" rx="4" fill="#fde68a" stroke="#fff" stroke-width="2"/>`;
  for (let i = 0; i <= 120; i++) {
    const x = 30 + i * 4, h = i % 10 ? (i % 5 ? 8 : 13) : 19;
    s += `<line x1="${x}" y1="56" x2="${x}" y2="${56 + h}" stroke="#1e293b" stroke-width="${i % 10 ? 1 : 2}"/>`;
    if (i % 10 === 0) s += `<text x="${x}" y="100" font-size="15" font-family="Arial" font-weight="700" fill="#1e293b" text-anchor="middle">${i / 10}</text>`;
  }
  if (b > a) s += `<rect x="${30 + a * 40}" y="14" width="${(b - a) * 40}" height="26" rx="6" fill="${culoare}" stroke="#fff" stroke-width="2"/><line x1="${30 + a * 40}" y1="40" x2="${30 + a * 40}" y2="56" stroke="#f472b6" stroke-width="3" stroke-dasharray="4 3"/><line x1="${30 + b * 40}" y1="40" x2="${30 + b * 40}" y2="56" stroke="#f472b6" stroke-width="3" stroke-dasharray="4 3"/>`;
  return svg(s, 540, 120);
};
const rigla = (a, b, c, y = 150) => ({ k: 'rigla', img: RIGLA(a, b, c), x: 312, y, m: 560, h: 124 });
const UNITATI = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
const scara = (y = 200, lum = '') => UNITATI.map((u, i) => ({ k: `u${u}`, w: u, box: true, m: 24, x: 60 + i * 84, y, bg: i < 3 ? '#bbf7d0' : i > 3 ? '#bfdbfe' : '#fde68a', lumina: lum.split(' ').includes(u) }));
const et = (k, w, x, y, bg = '#fff', m = 22) => ({ k, w, box: true, bg, m, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi cunoaștem pe larg familia metrului: unitățile de măsură pentru lungime, instrumentele cu care măsurăm și cum socotim cu lungimile.' },
  { c: 'C', poza: 'gandeste', t: 'Eu am măsurat banca în palme și mi-au ieșit șase palme. Colegul meu a găsit opt palme. Cine are dreptate?', s: { obiecte: [{ k: 'p1', e: '✋', m: 90, x: 200, y: 150, l: '6 palme' }, { k: 'p2', e: '🤚', m: 90, x: 424, y: 150, l: '8 palme' }] } },
  { c: 'B', poza: 'arata', t: 'Amândoi! Palmele voastre au mărimi diferite. De aceea, oamenii au ales o unitate de măsură la fel pentru toți: metrul. Un metru are aceeași lungime oriunde în lume.', s: { obiecte: [banda(150)] } },
  { c: 'B', q: { text: 'De ce măsurăm în metri, nu în palme?', var: ['e același pentru toți', 'palma e prea mică', 'sună mai frumos'], corect: 'e același pentru toți', bine: 'Corect! Palmele diferă de la om la om, dar metrul e același pentru toți. Așa ne înțelegem când vorbim despre lungimi.', rau: 'Palma unui copil e mai mică decât a unui adult, deci rezultatele diferă. Metrul e același pentru toți, de aceea îl folosim.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Metrul este unitatea principală pentru lungime. Îl scriem prescurtat cu litera m mică, fără punct. Unitățile mai mici decât el se numesc submultiplii metrului: decimetrul, centimetrul și milimetrul.', s: { obiecte: [...scara(200, 'dm cm mm'), et('mici', 'submultipli', 480, 120, '#bfdbfe')] } },
  { c: 'B', poza: 'arata', t: 'Fiecare submultiplu este de zece ori mai mic decât cel dinaintea lui. Într-un metru încap zece decimetri, într-un decimetru zece centimetri, iar într-un centimetru zece milimetri.', s: { obiecte: [banda(80)], creta: ['1 m = 10 dm', '1 dm = 10 cm', '1 cm = 10 mm'], cretaY: 170 } },
  { c: 'B', poza: 'arata', t: 'Unitățile mai mari decât metrul se numesc multiplii metrului: decametrul, hectometrul și kilometrul. Și ei cresc din zece în zece: decametrul are zece metri, hectometrul o sută, iar kilometrul o mie de metri.', s: { obiecte: [...scara(80, 'km hm dam'), et('mari', 'multipli', 150, 140, '#bbf7d0')], creta: ['1 dam = 10 m', '1 hm = 100 m', '1 km = 1000 m'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Cum îi ții minte? Uită-te la începutul cuvântului. Deci, centi și mili arată unități mai mici decât metrul. Deca, hecto și kilo arată unități mai mari. Kilo înseamnă o mie.', s: { obiecte: [et('a1', 'deci · centi · mili', 312, 110, '#bfdbfe', 28), et('a2', 'mai mici decât metrul', 312, 165, '#fff', 20), et('a3', 'deca · hecto · kilo', 312, 245, '#bbf7d0', 28), et('a4', 'mai mari decât metrul', 312, 300, '#fff', 20)], creta: [] } },
  { c: 'B', q: { text: 'Care unitate este un multiplu al metrului?', var: ['hectometrul', 'centimetrul', 'milimetrul'], corect: 'hectometrul', bine: 'Bravo! Hecto arată o unitate mai mare: un hectometru are o sută de metri.', rau: 'Centi și mili arată unități mai mici, deci submultipli. Hectometrul are o sută de metri, deci este un multiplu.' }, s: { obiecte: scara(200) } },
  { c: 'B', poza: 'arata', t: 'Acum instrumentele. Rigla, pentru lungimi mici, pe caiet. Metrul de croitorie, moale, pentru haine. Metrul de tâmplărie, care se pliază, pentru scânduri și mobilă. Ruleta, care se derulează, pentru camere și terenuri.', s: { obiecte: [{ k: 'i1', e: '📏', m: 70, x: 90, y: 150, l: 'rigla' }, { k: 'i2', e: '🧵', m: 70, x: 238, y: 150, l: 'metrul de croitorie' }, { k: 'i3', e: '🪚', m: 70, x: 386, y: 150, l: 'metrul de tâmplărie' }, { k: 'i4', e: '🏠', m: 70, x: 534, y: 150, l: 'ruleta' }] } },
  { c: 'B', q: { text: 'Croitoreasa măsoară talia unei rochii. Ce instrument folosește?', var: ['metrul de croitorie', 'rigla', 'metrul de tâmplărie'], corect: 'metrul de croitorie', bine: 'Corect! Metrul de croitorie e moale și se îndoaie în jurul taliei. Rigla și metrul de tâmplărie sunt tari.', rau: 'Talia e rotundă, iar rigla și metrul de tâmplărie sunt tari. Metrul de croitorie e moale și se înfășoară ușor.' } },
  { c: 'B', poza: 'arata', t: 'Cum măsurăm corect cu rigla? Așezăm un capăt al obiectului exact în dreptul lui zero, nu în dreptul marginii riglei. Apoi citim numărul din dreptul celuilalt capăt.', s: { obiecte: [rigla(0, 7)] } },
  { c: 'B', q: { text: 'Creionul începe la 0 și se termină la 7. Cât de lung este?', rostit: 'Creionul începe în dreptul lui zero și se termină în dreptul lui șapte. Cât de lung este?', var: ['7 cm', '8 cm', '6 cm'], corect: '7 cm', bine: 'Bravo! De la zero la șapte sunt șapte centimetri.', rau: 'Am pornit de la zero, deci citim direct numărul de la capăt: șapte centimetri.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum socotim cu lungimile. Regula de aur: adunăm și scădem doar lungimi scrise în aceeași unitate de măsură. La rezultat scriem tot acea unitate.', s: { obiecte: [], creta: ['25 cm + 17 cm = 42 cm', '9 m − 4 m = 5 m'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Un exemplu: o panglică are treizeci și opt de centimetri, iar alta douăzeci și cinci de centimetri. Puse cap la cap, au șaizeci și trei de centimetri.', s: { obiecte: [{ k: 'pg', e: '🎀', m: 80, x: 312, y: 100 }], creta: ['38 cm + 25 cm = 63 cm'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Acum încearcă tu. O scândură are nouăzeci și patru de centimetri. Tâmplarul taie din ea treizeci și opt de centimetri. Ce lungime rămâne?', s: { obiecte: [{ k: 'sc', e: '🪵', m: 80, x: 312, y: 100 }], creta: ['94 cm − 38 cm = ?'], cretaY: 230 } },
  { c: 'C', poza: 'gandeste', t: 'Nouăzeci și patru minus treizeci și opt… Rămân cincizeci și șase.' },
  { c: 'B', poza: 'arata', t: 'Calculul e corect! Dar cincizeci și șase de ce? Fără unitatea de măsură, rezultatul nu spune nimic. Răspunsul complet: cincizeci și șase de centimetri.', s: { creta: ['94 cm − 38 cm = 56 cm'], cretaY: 230 } },
  { c: 'B', q: { text: 'Un gard are 4 bucăți de câte 12 m. Cât de lung e gardul?', rostit: 'Un gard are patru bucăți, fiecare de câte doisprezece metri. Cât de lung este gardul?', var: ['48 m', '16 m', '44 m'], corect: '48 m', bine: 'Bravo! Patru ori doisprezece egal patruzeci și opt de metri. Putem și înmulți lungimile, tot în aceeași unitate.', rau: 'Sunt patru bucăți egale, deci înmulțim: patru ori doisprezece egal patruzeci și opt de metri.' }, s: { obiecte: [], creta: ['12 m + 12 m + 12 m + 12 m = 4 × 12 m'], cretaY: 200 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: unitățile diferite. Trei metri plus douăzeci de centimetri nu fac douăzeci și trei! Nu putem aduna direct metri cu centimetri, la fel cum nu adunăm mere cu pere.', s: { obiecte: [], creta: ['greșit: 3 m + 20 cm = 23', 'adunăm m cu m, cm cu cm'], cretaY: 150 } },
  { c: 'B', q: { text: 'Care calcul este scris corect?', var: ['15 m + 7 m = 22 m', '15 m + 7 cm = 22 m', '15 cm + 7 cm = 22 m'], corect: '15 m + 7 m = 22 m', bine: 'Corect! Ambele lungimi sunt în metri, iar rezultatul e tot în metri.', rau: 'Un calcul e corect doar când toate lungimile sunt în aceeași unitate, iar rezultatul păstrează acea unitate: metri plus metri dau metri.' }, s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: obiectul nu pornește de la zero. Dacă un creion stă de la unu la nouă, lungimea lui nu este nouă. Scădem: nouă minus unu, adică opt centimetri.', s: { obiecte: [rigla(1, 9)], creta: ['9 − 1 = 8 cm'], cretaY: 290 } },
  { c: 'B', q: { text: 'O gumă stă pe riglă de la 2 la 6. Cât de lungă este?', rostit: 'O gumă stă pe riglă de la doi la șase. Cât de lungă este?', var: ['4 cm', '6 cm', '8 cm'], corect: '4 cm', bine: 'Bravo! Șase minus doi egal patru centimetri.', rau: 'Guma nu pornește de la zero. Scădem: șase minus doi egal patru centimetri.' }, s: { obiecte: [rigla(2, 6, '#ec4899')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: numărul mai mare nu înseamnă lungime mai mare. Cinci centimetri sunt mult mai puțin decât doi metri. Comparăm numerele doar când unitatea este aceeași.', s: { obiecte: [et('c1', '5 cm', 180, 160, '#bfdbfe', 40), et('c2', '2 m', 444, 160, '#bbf7d0', 40), et('c3', 'mai scurt', 180, 240, '#fff', 20), et('c4', 'mai lung', 444, 240, '#fff', 20)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Deci mă uit întâi la unitatea de măsură, apoi la număr!' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă din viața reală. Familia Ioanei merge cu bicicletele la lac. Până la pod sunt doisprezece kilometri, iar de la pod până la lac, încă șapte kilometri.', s: { obiecte: [{ k: 'bic', e: '🚲', m: 80, x: 100, y: 140 }, { k: 'pod', e: '🌉', m: 80, x: 312, y: 140 }, { k: 'lac', e: '🏞️', m: 80, x: 524, y: 140 }, et('d1', '12 km', 206, 220, '#bbf7d0'), et('d2', '7 km', 418, 220, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Câți kilometri au de mers până la lac?', var: ['19 km', '5 km', '17 km'], corect: '19 km', bine: 'Corect! Doisprezece plus șapte egal nouăsprezece kilometri.', rau: 'Adunăm cele două bucăți de drum: doisprezece plus șapte egal nouăsprezece kilometri.' }, s: { creta: ['12 km + 7 km = ?'], cretaY: 310 } },
  { c: 'B', q: { text: 'Se întorc pe același drum. Câți kilometri merg în total, dus și întors?', var: ['38 km', '19 km', '24 km'], corect: '38 km', bine: 'Bravo! Nouăsprezece dus și nouăsprezece întors: de două ori nouăsprezece, adică treizeci și opt de kilometri.', rau: 'Drumul de întoarcere are tot nouăsprezece kilometri. Nouăsprezece plus nouăsprezece egal treizeci și opt de kilometri.' }, s: { creta: ['12 km + 7 km = 19 km', '19 km + 19 km = ?'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Uneori estimăm, fără instrument. O ușă are cam doi metri înălțime. Un pas de copil are cam jumătate de metru. Un deget e lat cam de un centimetru. Așa apreciem lungimi și când nu avem rigla la noi.', s: { obiecte: [{ k: 'u', e: '🚪', m: 90, x: 130, y: 150, l: 'cam 2 m' }, { k: 'pas', e: '👟', m: 90, x: 312, y: 150, l: 'cam o jumătate de metru' }, { k: 'deg', e: '☝️', m: 90, x: 494, y: 150, l: 'cam 1 cm' }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu: aleg unitatea și instrumentul potrivit, măsor de la zero și scriu mereu unitatea la rezultat!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte familia metrului și regulile de calcul.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Metrul și familia lui', randuri: ['Metrul este unitatea principală pentru lungime.', 'Submultipli: decimetrul, centimetrul, milimetrul.', 'Multipli: decametrul, hectometrul, kilometrul.', 'Instrumente: rigla, metrul de croitorie, metrul de tâmplărie, ruleta.', 'Socotim în aceeași unitate: 25 de metri plus 17 metri fac 42 de metri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Socotește doar cu lungimi în aceeași unitate și scrie unitatea la rezultat.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câți centimetri are un decimetru?', null, 10, [100, 1], 'Fiecare unitate este de zece ori mai mare decât cea de după ea.'),
    b('Care unitate este un submultiplu al metrului?', null, 'milimetrul', ['kilometrul', 'hectometrul'], 'Submultiplii sunt mai mici decât metrul: deci, centi, mili.'),
    b('Cu ce măsurăm o scândură, la atelier?', null, 'metrul de tâmplărie', ['metrul de croitorie', 'compasul'], 'Scândurile se măsoară cu un metru tare, care se pliază.'),
    // mediu
    e('45 cm + 28 cm = ?', 'Patruzeci și cinci de centimetri plus douăzeci și opt de centimetri. Cât fac?', '73 cm', ['63 cm', '17 cm']),
    e('O sfoară are 90 m. Tăiem 34 m. Câți metri rămân?', 'O sfoară are nouăzeci de metri. Tăiem din ea treizeci și patru de metri. Câți metri rămân?', '56 m', ['66 m', '124 m']),
    e('Un creion stă pe riglă de la 3 la 11. Cât de lung este?', 'Un creion stă pe riglă de la trei la unsprezece. Cât de lung este?', '8 cm', ['11 cm', '14 cm'], 'Creionul nu pornește de la zero: scade numărul de la început din cel de la sfârșit.'),
    // de gândire
    e('Mara aleargă 6 ture de câte 400 m. Câți metri aleargă?', 'Mara aleargă șase ture pe stadion, fiecare de câte patru sute de metri. Câți metri aleargă în total?', '2400 m', ['406 m', '2000 m'], 'Turele sunt egale: înmulțește lungimea unei ture cu numărul de ture.'),
    e('Ana are 5 panglici de câte 9 cm și una de 14 cm. Câți cm au toate?', 'Ana are cinci panglici de câte nouă centimetri și încă una de paisprezece centimetri. Câți centimetri au toate, împreună?', '59 cm', ['28 cm', '50 cm'], 'Află întâi lungimea celor cinci panglici egale, apoi adaugă panglica mai lungă.'),
  ];
}
