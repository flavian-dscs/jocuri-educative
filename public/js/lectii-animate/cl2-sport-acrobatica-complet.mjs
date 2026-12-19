// Educație fizică, clasa a II-a (varianta Completă): rulările și rostogolirea înainte, pe larg. Regula de aur (doar la
// sală, pe saltea, cu profesorul; acasă nu ne rostogolim, nici pe pat); pregătirea (părul strâns, fără bijuterii,
// buzunarele goale, încălzirea gâtului, a încheieturilor și a spatelui); pozițiile ghemuit și ghem; rularea din ghem,
// ca un leagăn, și rularea laterală; rostogolirea înainte din ghemuit în ghemuit, în cinci pași, cu ajutorul
// profesorului și pe saltea în pantă; exersăm ordinea pașilor și așteptarea rândului; capcane (creștetul pe saltea,
// palmele prea departe, genunchii depărtați, sprijinul pe mâini la final, graba); aplicăm: rostogolirile grupei
// (înmulțire, numărare pe grupe de câte cinci) și ce exersăm acasă în siguranță: echilibru și postură lângă perete. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-acrobatica-complet', baza: 'cl2-sport-acrobatica', titlu: 'Acrobatica: rulări și rostogolirea înainte', icon: '🤸', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['2-educatie-fizica-gimnastica-acrobatica'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });
// obiecte de numărat, în grupe de câte 5: după al cincilea lăsăm un spațiu mai mare
const grupe = (p, e, n, y, m = 40) => {
  const pas = m + 10, gol = 30;
  const lat = n * pas - 10 + Math.floor((n - 1) / 5) * gol;
  return Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, m, y, x: Math.round(312 - lat / 2 + m / 2 + i * pas + Math.floor(i / 5) * gol) }));
};

const SIGUR = [{ k: 'sala', e: '🏟️', m: 80, l: 'la sală', x: 140, y: 120 }, { k: 'saltea', e: '🟦', m: 80, l: 'pe saltea', x: 312, y: 120 }, { k: 'prof', e: '🧑‍🏫', m: 80, l: 'cu profesorul', x: 484, y: 120 }];
const ACASA_NU = coloanaCuv([['n1', '❌ nu pe pat'], ['n2', '❌ nu pe covor'], ['n3', '❌ nu pe canapea']], 250, { m: 22, bg: '#fee2e2' }, 50);
const PREG = coloanaCuv([['g1', 'Părul lung, strâns'], ['g2', 'Fără cercei, brățări sau ceas'], ['g3', 'Buzunarele goale'], ['g4', 'Încălzim gâtul, mâinile și spatele']], 90, { m: 24 }, 70);
const POZ = [{ k: 'ghm', e: '🧎', m: 90, x: 170, y: 120 }, et('ghm-t', 'ghemuit: pe vârfuri, genunchii la piept', 312, 240, '#e0e7ff', 22), { k: 'ghe', e: '🥚', m: 90, x: 454, y: 120 }, et('ghe-t', 'ghem: rotund, bărbia în piept', 312, 310, '#e0e7ff', 22)];
const ROSTO = coloanaCuv([['r1', '1. Ghemuit, palmele pe saltea'], ['r2', '2. Bărbia în piept'], ['r3', '3. Împing din picioare, ceafa jos'], ['r4', '4. Rulez pe spatele rotund'], ['r5', '5. Prind gambele, ajung în ghemuit']], 80, { m: 24 }, 60);
const GRESELI = coloanaCuv([['x1', '❌ creștetul pe saltea'], ['x2', '❌ palmele prea departe'], ['x3', '❌ genunchii depărtați, corpul întins'], ['x4', '❌ sprijin pe mâini, în spate'], ['x5', '❌ ne grăbim, nu așteptăm rândul']], 60, { m: 22, bg: '#fee2e2' }, 70);
const ACASA = rand([['per', '🧱', 'lângă perete'], ['barbie', '🙇', 'bărbia în piept'], ['picior', '🦩', 'pe un picior']], 150, { m: 90 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm pe larg rulările și rostogolirea înainte: cum ne pregătim, cum se fac pas cu pas și cum ne ferim de greșeli.', s: { obiecte: [{ k: 'd', e: '🤸', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Regula de aur: elementele acrobatice se fac doar la sală, pe saltea, cu profesorul lângă noi. Acasă nu ne rostogolim, nici pe pat, nici pe covor, nici pe canapea.', s: { obiecte: [...SIGUR, ...ACASA_NU] } },
  { c: 'C', poza: 'gandeste', t: 'De ce nu pot să încerc pe pat? E moale!' },
  { c: 'B', poza: 'bucuros', t: 'Patul se lasă sub tine și te dezechilibrează, iar marginea e aproape. Poți cădea pe gât sau pe podea. Salteaua de sport e fermă, lată și stă pe loc.', s: { obiecte: SIGUR } },
  { c: 'B', poza: 'arata', t: 'Ne pregătim: părul lung e strâns, nu purtăm cercei, brățări sau ceas, iar buzunarele sunt goale. Apoi ne încălzim gâtul cu înclinări ușoare, încheieturile mâinilor și spatele.', s: { obiecte: PREG } },
  { c: 'B', q: { text: 'Ai o brățară la mână. Ce faci înainte de saltea?', var: ['o scot', 'o strâng mai tare', 'nimic'], corect: 'o scot', bine: 'Corect! Brățările, cerceii și ceasul pot zgâria sau se pot agăța. Le scoatem.', rau: 'Înainte de saltea scoatem brățările, cerceii și ceasul. Ne pot răni pe noi sau pe colegi.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Două poziții pe care le folosim mult. Ghemuit: stăm pe vârfuri, cu genunchii îndoiți la piept. Ghem: ne strângem rotund ca o minge, cu bărbia în piept și mâinile pe gambe.', s: { obiecte: POZ } },
  { c: 'B', poza: 'arata', t: 'Rularea din ghem: stăm în ghem pe saltea și ne legănăm pe spatele rotund, înapoi până la omoplați, apoi înainte, ca un leagăn. Capul nu atinge salteaua, pentru că bărbia stă în piept.', s: { obiecte: [{ k: 'ghe', e: '🥚', m: 100, l: 'ca un leagăn', x: 312, y: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Rularea laterală: din culcat pe spate, cu brațele întinse peste cap și picioarele lipite, ne rostogolim într-o parte, întinși ca un creion. Ne oprim înainte de marginea saltelei.', s: { obiecte: [{ k: 'cr', e: '✏️', m: 100, l: 'întins ca un creion', x: 312, y: 150 }] } },
  { c: 'B', q: { text: 'Ce ne ferește capul la rularea din ghem?', var: ['bărbia în piept', 'capul pe spate', 'ochii închiși'], corect: 'bărbia în piept', bine: 'Bravo! Cu bărbia în piept, spatele e rotund și capul nu atinge salteaua.', rau: 'Bărbia stă lipită de piept. Așa spatele e rotund, iar capul nu atinge salteaua.' } },
  { c: 'B', poza: 'arata', t: 'Acum, rostogolirea înainte din ghemuit în ghemuit, în cinci pași. Pornim din ghemuit, la capătul saltelei, cu fața spre lungimea ei.', s: { obiecte: ROSTO } },
  { c: 'B', poza: 'arata', t: 'Palmele stau pe saltea la lățimea umerilor, în fața tălpilor. Bărbia se lipește de piept. Împingem ușor din picioare, iar salteaua o atinge întâi ceafa, niciodată creștetul.', s: { obiecte: cu(ROSTO, ['r1', 'r2', 'r3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ne rostogolim pe spatele rotund, ca o roată. Genunchii vin la piept, mâinile prind gambele și ajungem în ghemuit. La final ne ridicăm în picioare, cu brațele sus.', s: { obiecte: cu(ROSTO, ['r4', 'r5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Profesorul stă lângă saltea și ne ajută: cu o mână ne sprijină ceafa, cu cealaltă ne împinge ușor de la spate. La început exersăm pe o saltea pusă puțin în pantă, ca un tobogan mic.', s: { obiecte: [{ k: 'prof', e: '🧑‍🏫', m: 90, l: 'mâna la ceafă', x: 200, y: 150 }, { k: 'panta', e: '🛝', m: 90, l: 'saltea în pantă', x: 424, y: 150 }] } },
  { c: 'B', q: { text: 'Unde punem palmele la rostogolirea înainte?', var: ['pe saltea, în față', 'la spate', 'pe cap'], corect: 'pe saltea, în față', bine: 'Corect! Pe saltea, la lățimea umerilor, în fața tălpilor.', rau: 'Palmele stau pe saltea, la lățimea umerilor, în fața tălpilor.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu, la sală, cu mine lângă saltea. Ești în ghemuit, la capătul saltelei. Ce faci întâi?', s: { obiecte: ROSTO } },
  { c: 'C', poza: 'gandeste', t: 'Pun palmele pe saltea, în fața tălpilor, și lipesc bărbia de piept.' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Acum împingi ușor din picioare și te rostogolești rotund. Eu îți țin mâna la ceafă.', s: { obiecte: cu(ROSTO, ['r3', 'r4'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am ajuns în ghemuit și m-am ridicat cu brațele sus!' },
  { c: 'B', q: { text: 'Ce urmează după bărbia în piept?', var: ['împing din picioare', 'mă ridic', 'pun palmele jos'], corect: 'împing din picioare', bine: 'Corect! Palmele jos, bărbia în piept, apoi împingem din picioare.', rau: 'Ordinea este: palmele pe saltea, bărbia în piept, apoi împingem din picioare și ne rostogolim.' } },
  { c: 'B', poza: 'arata', t: 'Pe saltea mergem pe rând, câte unul. Următorul pornește doar după ce colegul s-a ridicat și a ieșit de pe saltea. Cei care așteaptă îl încurajează, iar în pauze bem câte o gură de apă.', s: { obiecte: [{ k: 'saltea', e: '🟦', m: 90, l: 'un copil pe saltea', x: 160, y: 150 }, ...rand([['q1', '🧒'], ['q2', '🧒'], ['q3', '🧒']], 150, { m: 70 }).map((o, i) => ({ ...o, x: 340 + i * 90 }))] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, greșelile frecvente. Prima: uităm bărbia în piept și punem creștetul pe saltea. Asta apasă gâtul, de aceea profesorul ne oprește și o luăm de la capăt.', s: { obiecte: cu(GRESELI, 'x1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua: punem palmele prea departe și cădem greu pe spate. A treia: depărtăm genunchii și ne întindem, iar rostogolirea se oprește la jumătate.', s: { obiecte: cu(GRESELI, ['x2', 'x3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra: la final ne sprijinim pe mâini, în spate, ca să ne ridicăm. Mâinile prind gambele! A cincea: ne grăbim și pornim cât colegul e încă pe saltea.', s: { obiecte: cu(GRESELI, ['x4', 'x5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Te doare gâtul după o rostogolire. Ce faci?', var: ['mă opresc și spun', 'mai încerc repede', 'nu spun nimic'], corect: 'mă opresc și spun', bine: 'Corect! Ne oprim și îi spunem imediat profesorului. Nu continuăm cu durere sau amețeală.', rau: 'Când ne doare ceva sau amețim, ne oprim și îi spunem imediat profesorului.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La sală, grupa ta are zece copii și o saltea lungă. Fiecare face câte două rostogoliri. Numără copiii pe grupe de câte cinci.', s: { obiecte: [...grupe('cp', '🧒', 10, 140, 44), et('fie', 'Fiecare: 2 rostogoliri', 312, 280)] } },
  { c: 'B', q: { text: '10 × 2 = ?', rostit: 'Zece copii fac câte două rostogoliri. Câte rostogoliri face toată grupa?', var: [20, 12, 10], corect: 20, bine: 'Bravo! Zece ori doi fac douăzeci de rostogoliri, toate pe rând.', rau: 'Fiecare dintre cei zece copii face două rostogoliri: zece ori doi fac douăzeci.' } },
  { c: 'B', poza: 'arata', t: 'Și acasă? Acasă nu ne rostogolim, dar pregătim corpul în siguranță. În picioare, lângă un perete liber, lipim bărbia de piept, apoi ridicăm capul încet.', s: { obiecte: ACASA } },
  { c: 'B', poza: 'arata', t: 'Apoi stăm pe un picior, cu o mână sprijinită de perete, cât numărăm până la zece. Schimbăm piciorul. Echilibrul și o postură dreaptă ne ajută la acrobații.', s: { obiecte: cu(ACASA, 'picior', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce poți exersa acasă, în siguranță?', var: ['echilibrul la perete', 'rostogolirea pe pat', 'rularea pe covor'], corect: 'echilibrul la perete', bine: 'Corect! Echilibrul lângă perete e sigur. Rulările și rostogolirile le facem doar la sală.', rau: 'Acasă exersăm echilibrul și postura lângă perete. Rulările și rostogolirile, doar pe saltea, cu profesorul.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile acrobaticii.', s: { obiecte: [], card: { titlu: '⭐ Rulări și rostogolirea înainte', randuri: ['Doar la sală, pe saltea, cu profesorul', 'Fără bijuterii; încălzim gâtul și mâinile', 'Bărbia în piept, ceafa pe saltea', 'Din ghemuit, pe spatele rotund, în ghemuit', 'Acasă: doar echilibru și postură'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Acrobațiile se fac doar la sală, pe saltea, cu profesorul. La rostogolire bărbia stă în piept, salteaua o atinge ceafa, iar la final mâinile prind gambele.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Rostogolirea înainte o facem...', null, 'pe saltea, la sală', ['pe pat', 'pe canapea']),
    b('La rostogolire, bărbia stă...', null, 'în piept', ['pe spate', 'sus']),
    b('Înainte de saltea, scoatem...', null, 'brățările', ['tricoul', 'pantalonii'], 'Scoatem brățările, cerceii și ceasul, ca să nu ne rănim.'),
    // mediu
    e('🥚 Din ghem ne legănăm pe spatele rotund. Este o...', 'Din ghem ne legănăm pe spatele rotund. Ce element este?', 'rulare', ['săritură', 'cumpănă']),
    e('La rostogolire, salteaua o atinge întâi...', null, 'ceafa', ['creștetul', 'fruntea']),
    e('La finalul rostogolirii, mâinile...', null, 'prind gambele', ['se sprijină în spate', 'stau pe cap']),
    // de gândire
    e('Următorul copil pornește când colegul...', null, 'a ieșit de pe saltea', ['e la jumătate', 'abia a pornit'], 'Mergem pe rând: pornim doar după ce colegul a ieșit de pe saltea.'),
    e('🧒 5 copii fac câte 2 rulări. Câte rulări fac?', 'Cinci copii fac câte două rulări. Câte rulări fac în total?', 10, [7, 12], 'Cinci copii, câte două rulări fiecare: cinci ori doi.'),
  ];
}
