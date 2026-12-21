// Educație fizică, clasa a IV-a: jurnalul de sănătate. Indicatorii morfologici (înălțimea, greutatea, perimetrul
// toracic) și funcționali (pulsul, respirația); cum se măsoară; pulsul și respirația după efort și revenirea lor;
// valorile de referință pentru vârstă și gen (un interval larg, citit de medic); jurnalul și responsabilitatea față de
// propria sănătate. Fără tabele de norme inventate și fără comparații între copii. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-jurnalul-valori-referinta', titlu: 'Jurnalul de sănătate: mă compar cu valorile vârstei mele; pulsul după efort', icon: '📈', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-jurnalul-valori-referinta'] };
export const CAPITOLE = ['Pornim', 'Ce măsurăm la corp', 'Pulsul după efort', 'Valorile vârstei', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const INDICATORI = [
  et('m0', 'morfologici: cum e construit corpul', 312, 45, '#bfdbfe', 21),
  ob('m1', '📏', 'înălțimea', 130, 125, 66), ob('m2', '⚖️', 'greutatea', 312, 125, 66), ob('m3', '🎗️', 'perimetrul toracic', 494, 125, 66),
  et('f0', 'funcționali: cum lucrează organele', 312, 230, '#fecdd3', 21),
  ob('f1', '🫀', 'pulsul', 200, 305, 66), ob('f2', '😮‍💨', 'respirația', 424, 305, 66),
];
const INALTIME = [
  ob('i0', '🧍', null, 110, 180, 140),
  ...coloanaCuv([['i1', 'desculț, lângă perete'], ['i2', 'călcâie, fese, omoplați lipiți'], ['i3', 'privirea înainte'], ['i4', 'o carte pe cap, un semn']], 80, { m: 21, bg: '#bbf7d0' }, 66, 390),
];
const TORACE = [
  ob('t0', '🎗️', 'centimetrul de croitorie', 140, 140, 100),
  ...coloanaCuv([['t1', 'în repaus'], ['t2', 'după o inspirație adâncă'], ['t3', 'după o expirație completă']], 90, { m: 22, bg: '#bfdbfe' }, 70, 410),
  et('t4', 'diferența arată cât se lărgește pieptul', 312, 320, '#fef9c3', 21),
];
const PULS = [
  ob('p1', '✋', 'la încheietură', 170, 110, 90),
  ob('p2', '🙂', 'pe o parte a gâtului, ușor', 454, 110, 90),
  et('p3', 'arătătorul și mijlociul, nu degetul mare', 312, 270, '#fecdd3', 21),
];
const MOMENTE = [
  ob('m1', '🧘', 'în repaus', 110, 110, 76), ob('m2', '🏃', 'imediat după efort', 312, 110, 76), ob('m3', '⏱️', 'după 1 și 2 minute', 514, 110, 76),
  et('m4', 'crește la efort, revine în câteva minute', 312, 280, '#bbf7d0', 21),
];
const REFERINTA = [
  et('r1', 'valori de referință = între ce limite', 312, 60, '#ffffff', 21),
  et('r2', 'se află cei mai mulți copii', 312, 115, '#ffffff', 21),
  et('r3', 'de aceeași vârstă și de același gen', 312, 170, '#ffffff', 21),
  et('r4', 'un interval larg, nu o notă', 312, 250, '#bbf7d0', 23),
  et('r5', 'le citește medicul', 312, 315, '#fef9c3', 23),
];
const COLX = [70, 190, 312, 434, 556];
const CAPT = ['data', 'înălțimea', 'perim. toracic', 'puls repaus', 'puls după efort'];
const RANDURI = [['sept.', '136 cm', '66 cm', '88', '128'], ['mai', '140 cm', '68 cm', '84', '120']];
const tabel = (lum = []) => [
  ...CAPT.map((w, i) => et(`h${i}`, w, COLX[i], 80, '#bfdbfe', 15)),
  ...RANDURI.flatMap((r, j) => r.map((w, i) => ({ ...et(`r${j}${i}`, w, COLX[i], 160 + j * 80, '#ffffff', 19), ...(lum.includes(i) ? { lumina: true } : {}) }))),
  et('nt', 'greutatea: o notez cu părinții', 312, 330, '#fef9c3', 20),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. La clasa a treia ți-ai început jurnalul de sănătate. Azi afli ce se măsoară la corp, cum se schimbă pulsul după efort și cum te compari cu valorile vârstei tale.', s: { obiecte: [ob('j', '📓', 'jurnalul meu', 312, 150, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Ce se poate măsura la corp?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Avem două feluri de indicatori. Cei morfologici arată cum e construit corpul: înălțimea, greutatea, perimetrul toracic. Cei funcționali arată cum lucrează organele: pulsul și respirația.', s: { obiecte: INDICATORI } },
  { c: 'B', q: { text: 'Care este un indicator funcțional?', var: ['pulsul', 'înălțimea', 'perimetrul toracic'], corect: 'pulsul', bine: 'Corect! Pulsul arată cum lucrează inima.', rau: 'Înălțimea și perimetrul toracic arată cum e construit corpul. Pulsul arată cum lucrează inima: e funcțional.' }, s: { obiecte: INDICATORI } },
  { c: 'B', poza: 'arata', t: 'Înălțimea se măsoară desculț, lângă perete. Călcâiele, fesele și omoplații ating peretele, iar privirea e înainte. Un adult pune o carte pe cap, face un semn și măsoară cu ruleta.', s: { obiecte: INALTIME } },
  { c: 'B', poza: 'arata', t: 'Perimetrul toracic arată cât de larg e pieptul, de jur împrejur. Un adult îl măsoară cu centimetrul de croitorie, trecut pe sub brațe: în repaus, după o inspirație adâncă și după o expirație.', s: { obiecte: TORACE } },
  { c: 'B', q: { text: 'Cum stai când îți măsori înălțimea?', var: ['desculț, lipit de perete', 'pe vârfuri', 'cu pantofii în picioare'], corect: 'desculț, lipit de perete', bine: 'Bravo! Așa măsurătoarea e corectă și o poți compara cu cea de data viitoare.', rau: 'Pantofii și vârfurile ne fac mai înalți decât suntem. Stăm desculți, lipiți de perete.' }, s: { obiecte: INALTIME } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pulsul arată cât de repede bate inima. Îl găsești la încheietură, pe partea degetului mare, sau pe o parte a gâtului, sub falcă, apăsând ușor. Folosești arătătorul și mijlociul.', s: { obiecte: PULS } },
  { c: 'B', poza: 'arata', t: 'Îl măsori în repaus, apoi imediat după un efort, de exemplu genuflexiuni timp de o jumătate de minut. Numeri bătăile cincisprezece secunde și înmulțești cu patru.', s: { obiecte: MOMENTE } },
  { c: 'B', q: { text: 'După efort, ai numărat 30 de bătăi în 15 secunde. Cât e pulsul pe un minut?', rostit: 'După efort, ai numărat treizeci de bătăi în cincisprezece secunde. Cât e pulsul pe un minut?', var: [120, 60, 45], corect: 120, bine: 'Corect! Treizeci ori patru fac o sută douăzeci de bătăi pe minut.', rau: 'Cincisprezece secunde sunt un sfert de minut, deci înmulțim cu patru: treizeci ori patru fac o sută douăzeci.' } },
  { c: 'B', poza: 'arata', t: 'Apoi te odihnești și măsori din nou, după un minut și după două minute. Pulsul coboară și revine în câteva minute. Cu cât revine mai repede, cu atât inima e mai antrenată.', s: { obiecte: cu(MOMENTE, ['m3', 'm4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La fel și respirația: după efort respirăm mai des. Un adult îți numără respirațiile o jumătate de minut, privindu-ți pieptul, și înmulțește cu doi.' },
  { c: 'B', q: { text: 'Ce se întâmplă cu pulsul în minutele de după efort?', var: ['coboară treptat', 'crește mereu', 'rămâne la fel'], corect: 'coboară treptat', bine: 'Bravo! În odihnă inima se liniștește și pulsul coboară.', rau: 'La efort pulsul crește, iar în odihnă coboară treptat și revine în câteva minute.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Valorile de referință arată între ce limite se află cei mai mulți copii de aceeași vârstă și de același gen. Medicul le are în tabele speciale. E un interval larg, nu o notă, pentru că fiecare copil crește în ritmul lui.', s: { obiecte: REFERINTA } },
  { c: 'C', poza: 'gandeste', t: 'De ce contează dacă ești fată sau băiat?' },
  { c: 'B', poza: 'arata', t: 'Pentru că fetele și băieții cresc în ritmuri diferite. Pe la vârsta ta, multe fete încep să crească mai repede, iar băieții le ajung din urmă mai târziu.' },
  { c: 'B', poza: 'arata', t: 'În jurnal notezi data, înălțimea, perimetrul toracic și pulsul. Greutatea o notezi împreună cu părinții. Măsori de câteva ori pe an, mereu la fel, și te compari cu tine de data trecută.', s: { obiecte: tabel() } },
  { c: 'B', q: { text: 'Cu cine te compari în jurnal?', var: ['cu mine, de data trecută', 'cu cel mai înalt coleg', 'cu un sportiv celebru'], corect: 'cu mine, de data trecută', bine: 'Corect! Jurnalul arată cum crești și cum progresezi tu.', rau: 'Fiecare copil crește în ritmul lui. Ne comparăm cu noi înșine, iar valorile vârstei le citește medicul.' }, s: { obiecte: tabel([0]) } },
  { c: 'B', poza: 'arata', t: 'Dacă un rezultat iese din interval, doar medicul spune ce înseamnă. Nu comentăm corpul colegilor. Iar dacă la efort simți amețeală sau inima bate prea tare, te oprești și spui unui adult.' },
  { c: 'B', q: { text: 'La sport simți amețeală. Ce faci?', var: ['mă opresc și spun unui adult', 'continui mai repede', 'nu spun nimănui'], corect: 'mă opresc și spun unui adult', bine: 'Bravo! Așa ai grijă de sănătatea ta.', rau: 'Amețeala e un semnal al corpului. Ne oprim imediat și spunem unui adult.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce măsurăm și cum ne comparăm.', s: { obiecte: [], card: { titlu: '⭐ Jurnalul de sănătate', randuri: ['Morfologici: înălțimea, greutatea, perimetrul toracic.', 'Funcționali: pulsul și respirația.', 'Pulsul crește la efort și revine în câteva minute.', 'Valorile de referință: un interval larg, pentru vârstă și gen.', 'Mă compar cu mine; rezultatele le citește medicul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Indicatorii morfologici arată cum e construit corpul, cei funcționali cum lucrează organele. Pulsul crește la efort și revine în câteva minute. Ne comparăm cu noi înșine.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Înălțimea este un indicator...', null, 'morfologic', ['funcțional'], 'Înălțimea arată cum e construit corpul, deci e un indicator morfologic.'),
    e('Respirația este un indicator...', null, 'funcțional', ['morfologic'], 'Respirația arată cum lucrează plămânii, deci e un indicator funcțional.'),
    e('Cu ce se măsoară perimetrul toracic?', null, 'centimetrul de croitorie', ['cântarul', 'ceasul'], 'Centimetrul de croitorie se trece pe sub brațe, în jurul pieptului.'),
    e('Cu ce degete iei pulsul?', null, 'arătătorul și mijlociul', ['degetul mare', 'degetul mic'], 'Degetul mare are și el puls și ne încurcă la numărat.'),
    e('Ai numărat 25 de bătăi în 15 secunde. Pulsul pe minut este...', 'Ai numărat douăzeci și cinci de bătăi în cincisprezece secunde. Cât e pulsul pe un minut?', 100, [40, 75], 'Cincisprezece secunde sunt un sfert de minut. Înmulțim cu patru.'),
    e('Valorile de referință arată...', null, 'un interval pentru vârstă și gen', ['nota la sport', 'cine e cel mai bun'], 'Ele arată între ce limite se află cei mai mulți copii de aceeași vârstă și gen.'),
    e('Cine spune ce înseamnă un rezultat ieșit din interval?', null, 'medicul', ['colegii', 'eu, singur'], 'Doar medicul poate citi corect măsurătorile.'),
  ];
}
