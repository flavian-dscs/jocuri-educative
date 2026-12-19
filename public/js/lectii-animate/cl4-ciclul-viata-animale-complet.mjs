// Științe ale naturii, clasa a IV-a (varianta Completă): Ciclul de viață al animalelor, pe larg – etapele (naștere sau
// ecloziune, creștere, maturitate, reproducere; îmbătrânirea) și omul ca exemplu; vivipare și ovipare; puii de găină
// (cu puf, umblă imediat) și de rândunică (golași, hrăniți în cuib); grija părinților și numărul de ouă (broasca);
// metamorfoza completă (fluture, gărgăriță, albină, muscă: ou, larvă, pupă, adult) și incompletă (lăcusta: ou, larvă,
// adult); broasca (ou, mormoloc, broscuță, broască); exersăm ordonarea etapelor și un tabel de comparație; capcanele
// (omida și mormolocul nu sunt alte animale, insectele adulte nu mai cresc, nu doar păsările fac ouă); aplicăm:
// jurnalul de observație al unui cuib de rândunică, privit de departe; ouăle și puii nu se ating. Profesor: Labo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-ciclul-viata-animale-complet', baza: 'cl4-ciclul-viata-animale', titlu: 'Ciclul de viață al animalelor', icon: '🐣', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-ciclul-viata-animale'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sag = (k, x, y) => ({ k, w: '➜', x, y, m: 30, c: '#16a34a' });
// un ciclu cu patru etape, în cerc (sus, dreapta, jos, stânga), cu săgeți în sensul acelor de ceasornic;
// o etapă este [emoji, eticheta] sau [null, null, textul cartonașului]
const POZ = [[312, 62], [500, 190], [312, 318], [124, 190]];
const SAG = [['↘', 430, 108], ['↙', 430, 272], ['↖', 194, 272], ['↗', 194, 108]];
const ciclu = (p, etape, lum = []) => [
  ...etape.map(([e, l, w], i) => ({ ...(e ? ob(`${p}${i}`, e, l, POZ[i][0], POZ[i][1], 62) : et(`${p}${i}`, w, POZ[i][0], POZ[i][1], '#d9f99d', 20)), ...(lum.includes(i) ? { lumina: true } : {}) })),
  ...SAG.map(([w, x, y], i) => ({ k: `${p}s${i}`, w, x, y, m: 34, c: '#16a34a' })),
  { k: `${p}c`, w: '🔄', x: 312, y: 190, m: 46 },
];
// un șir de etape, de la stânga la dreapta, cu săgeți între ele
const sir = (p, etape, y = 160) => {
  const dx = 560 / etape.length;
  return etape.flatMap(([e, l, w], i) => {
    const x = Math.round(32 + dx / 2 + i * dx);
    const o = e ? ob(`${p}${i}`, e, l, x, y, 60) : et(`${p}${i}`, w, x, y, '#d9f99d', 18);
    return i ? [sag(`${p}s${i}`, Math.round(x - dx / 2), y), o] : [o];
  });
};

const OMUL = rand([['o1', '👶', 'bebeluș'], ['o2', '🧒', 'copil'], ['o3', '🧑', 'adult'], ['o4', '👵', 'bătrân']], 150, { m: 80 });
const GENERAL = (lum = []) => ciclu('g', [[null, null, '🐣 naștere sau ecloziune'], [null, null, '📏 creștere'], [null, null, '💪 maturitate'], [null, null, '🥚 reproducere']], lum);
const VIVI_OVI = [
  et('v0', 'VIVIPARE: nasc pui vii', 160, 55, '#bbf7d0', 20), ob('v1', '🐈🐄🐬', '', 160, 150, 56), et('v2', 'pisica, vaca, delfinul', 160, 245, '#dcfce7', 18),
  et('w0', 'OVIPARE: depun ouă', 464, 55, '#fde68a', 20), ob('w1', '🐔🐢🐟🐸🦋', '', 464, 150, 46), et('w2', 'păsări, reptile, pești,', 464, 235, '#fef3c7', 17), et('w3', 'amfibieni, insecte', 464, 285, '#fef3c7', 17),
];
const ECLOZ = [et('e0', 'ecloziune = ieșirea puiului din ou', 312, 50, '#bbf7d0', 22), ob('e1', '🐔', 'găina: cam 3 săptămâni de clocit', 170, 190, 90), ob('e2', '🐦', 'rândunica: cam 2 săptămâni', 454, 190, 90)];
const PUI = [
  ob('u1', '🐥', 'puiul de găină', 160, 120, 100), et('u1t', 'cu puf, umblă imediat', 160, 260, '#dcfce7', 18),
  ob('u2', '🐦', 'puiul de rândunică', 464, 120, 100), et('u2t', 'golaș, hrănit în cuib', 464, 260, '#fef3c7', 18),
];
const GRIJA = [
  ob('i1', '🐈', 'câțiva pui, îngrijiți de mamă', 160, 140, 100),
  ob('i2', '🫧', 'sute sau mii de ouă, lăsate în apă', 464, 140, 100),
  et('i3', 'puțină grijă pentru pui: de obicei, multe ouă', 312, 310, '#bfdbfe', 17),
];
const FLUTURE = (lum = []) => ciclu('f', [['🥚', 'oul'], ['🐛', 'larva: omida'], [null, null, 'pupa: crisalida'], ['🦋', 'adultul']], lum);
const COMPLETA = [et('k0', 'metamorfoză completă: 4 etape', 312, 50, '#bbf7d0', 22), ...rand([['k1', '🦋', 'fluturele'], ['k2', '🐞', 'gărgărița'], ['k3', '🐝', 'albina'], ['k4', '🪰', 'musca']], 190, { m: 72 })];
const LACUSTA = [et('l0', 'metamorfoză incompletă: 3 etape', 312, 50, '#fde68a', 22), ...sir('l', [['🥚', 'oul'], [null, null, 'larva fără aripi'], ['🦗', 'lăcusta adultă']], 180)];
const BROASCA = (lum = []) => ciclu('b', [['🫧', 'icrele, în apă'], [null, null, 'mormolocul: branhii'], [null, null, 'broscuța cu coadă'], ['🐸', 'broasca: plămâni']], lum);
// gărgărița: etapele amestecate, apoi în ordine
const GARG = [['🥚', 'ouă galbene'], [null, null, 'larva cu pete'], [null, null, 'pupa, pe frunză'], ['🐞', 'gărgărița adultă']];
const GARG_AMESTEC = [GARG[2], GARG[0], GARG[3], GARG[1]].map(([e, l, w], i) => {
  const x = 90 + i * 148;
  return e ? ob(`x${GARG.findIndex((g) => g[1] === l)}`, e, l, x, 170, 64) : et(`x${GARG.findIndex((g) => g[2] === w)}`, w, x, 170, '#f8fafc', 16);
});
const GARG_ORDINE = ciclu('x', GARG);
// tabelul de comparație: animalul, cum se naște, dacă puiul seamănă cu părinții
const XC = [110, 300, 500];
const tabel = (plin) => [
  et('t0a', 'animalul', XC[0], 45, '#e5e7eb', 18), et('t0b', 'cum se naște', XC[1], 45, '#e5e7eb', 18), et('t0c', 'seamănă cu părinții?', XC[2], 45, '#e5e7eb', 18),
  ...[['🐈 pisica', 'pui viu', 'da'], ['🐔 găina', 'din ou', 'da'], ['🐸 broasca', 'din ou', 'nu: mormoloc']].flatMap(([a, b, c], i) => [
    et(`t${i + 1}a`, a, XC[0], 120 + i * 80, '#fde68a', 20),
    et(`t${i + 1}b`, plin ? b : '?', XC[1], 120 + i * 80, '#ffffff', 20),
    et(`t${i + 1}c`, plin ? c : '?', XC[2], 120 + i * 80, '#ffffff', 20),
  ]),
];
const MUSCA = [et('m0', 'insectele cresc doar cât sunt larve', 312, 50, '#bfdbfe', 20), ...sir('m', [['🥚', 'oul'], [null, null, 'larva crește'], [null, null, 'pupa'], ['🪰', 'adultul nu mai crește']], 190)];
const OUA = [
  et('q0', 'nu doar păsările fac ouă', 312, 50, '#fde68a', 22),
  ...rand([['q1', '🐔', 'găina: le clocește'], ['q2', '🐢', 'țestoasa: le îngroapă'], ['q3', '🐟', 'peștele: icre'], ['q4', '🦋', 'fluturele: pe frunze']], 190, { m: 70 }),
];
const JURNAL = [
  et('j0', 'Jurnal de observație: cuibul de rândunică', 312, 45, '#e5e7eb', 20),
  ...coloanaCuv([['j1', '10 mai: 5 ouă în cuib'], ['j2', '25 mai: au ieșit puii, golași'], ['j3', '5 iunie: puii au pene, cer hrană'], ['j4', '15 iunie: puii zboară din cuib']], 120, { m: 20, bg: '#f8fafc' }, 62, 360),
  ob('j5', '🐦', 'privim de la fereastră', 85, 210, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi cercetăm pe larg ciclul de viață al animalelor: cum se nasc, cum cresc, cum ajung adulte și cum duc puii viața mai departe. Vom compara găina, pisica, fluturele, lăcusta și broasca.' },
  { c: 'C', poza: 'gandeste', t: 'Și eu am fost bebeluș, iar acum am crescut. Și eu am un ciclu de viață?' },
  { c: 'B', poza: 'arata', t: 'Da! Omul trece și el prin etape: bebeluș, copil, adult, apoi bătrân. Iar copiii lui o iau de la capăt. Toate viețuitoarele au un ciclu de viață, adică un șir de etape care se repetă de la părinți la urmași.', s: { obiecte: OMUL } },
  { c: 'B', q: { text: 'De ce numim șirul etapelor vieții un ciclu?', var: ['se repetă la urmași', 'durează un an', 'are o singură etapă'], corect: 'se repetă la urmași', bine: 'Bravo! Puii trec prin aceleași etape ca părinții, apoi puii lor, și tot așa, ca într-un cerc.', rau: 'Ciclul nu ține neapărat un an. Îl numim ciclu pentru că etapele se repetă la urmași, ca într-un cerc.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ciclul de viață are patru etape mari: nașterea, creșterea, maturitatea și reproducerea. La maturitate, animalul e adult și poate avea pui. Apoi îmbătrânește și moare, dar urmașii duc ciclul mai departe.', s: { obiecte: GENERAL() } },
  { c: 'B', poza: 'arata', t: 'Prima etapă arată diferit. Animalele care nasc pui vii se numesc vivipare: pisica, vaca, delfinul. Animalele care depun ouă se numesc ovipare: păsările, multe reptile, peștii, amfibienii și insectele.', s: { obiecte: VIVI_OVI } },
  { c: 'B', poza: 'arata', t: 'Ieșirea puiului din ou are un nume științific: ecloziune. Ouăle de pasăre trebuie ținute la căldură până atunci, așa că părinții le clocesc. Găina clocește cam trei săptămâni, iar rândunica, cam două.', s: { obiecte: ECLOZ } },
  { c: 'B', q: { text: 'Cum se numesc animalele care nasc pui vii?', var: ['vivipare', 'ovipare', 'nevertebrate'], corect: 'vivipare', bine: 'Bravo! Cuvântul vivipar vine de la viu: puii se nasc vii, din corpul mamei.', rau: 'Animalele care nasc pui vii se numesc vivipare. Cele care depun ouă se numesc ovipare.' }, s: { obiecte: VIVI_OVI } },
  { c: 'B', poza: 'arata', t: 'Și creșterea diferă. Puii de găină și de rață ies din ou acoperiți cu puf și pot merge aproape imediat după mama lor. Puii de rândunică ies golași și cu ochii închiși, iar părinții îi hrănesc în cuib câteva săptămâni.', s: { obiecte: PUI } },
  { c: 'B', poza: 'arata', t: 'Unii părinți își îngrijesc mult puii, alții deloc. Pisica își alăptează și își apără pisoii. Broasca însă își lasă ouăle în apă și pleacă. De aceea depune sute sau chiar mii de ouă: multe sunt mâncate, dar câteva ajung broaște.', s: { obiecte: GRIJA } },
  { c: 'B', q: { text: 'De ce depune broasca atât de multe ouă?', var: ['puțini pui supraviețuiesc', 'are loc mult în apă', 'ouăle sunt mici'], corect: 'puțini pui supraviețuiesc', bine: 'Bravo! Nimeni nu păzește ouăle și mormolocii. Mulți sunt mâncați de pești și de păsări, așa că doar câțiva ajung broaște.', rau: 'Broasca nu-și păzește ouăle. Mulți mormoloci sunt mâncați, așa că doar din multe ouă ajung câțiva pui să crească.' }, s: { obiecte: GRIJA } },
  { c: 'B', poza: 'arata', t: 'Acum, metamorfoza. Fluturele trece prin metamorfoză completă, cu patru etape foarte diferite: ou, larvă, pupă și adult. Larva doar mănâncă și crește. În pupă, corpul se reface de tot, iar adultul, cu aripi, se înmulțește.', s: { obiecte: FLUTURE([1, 2]) } },
  { c: 'B', poza: 'arata', t: 'Tot așa cresc gărgărița, albina și musca. La albină, de exemplu, larvele stau în căsuțele de ceară ale stupului și sunt hrănite de albinele lucrătoare. Apoi devin pupe, iar din ele ies albine adulte.', s: { obiecte: COMPLETA } },
  { c: 'B', poza: 'arata', t: 'Lăcusta crește altfel. Din ou iese o larvă care seamănă cu o lăcustă mică, dar fără aripi. Ea își schimbă de câteva ori învelișul tare, iar aripile apar treptat. Are doar trei etape: ou, larvă, adult. Aceasta e metamorfoza incompletă.', s: { obiecte: LACUSTA } },
  { c: 'B', q: { text: 'Câte etape are metamorfoza incompletă a lăcustei?', var: ['trei', 'patru', 'două'], corect: 'trei', bine: 'Corect! Ou, larvă, adult. Lăcusta nu are etapa de pupă.', rau: 'La lăcustă nu există pupă. Etapele sunt trei: ou, larvă, adult.' }, s: { obiecte: LACUSTA } },
  { c: 'B', poza: 'arata', t: 'Dintre vertebrate, cea mai cunoscută metamorfoză o au amfibienii. La broască: ou, mormoloc, broscuță, broască. Mormolocul trăiește numai în apă și respiră prin branhii. Broasca adultă respiră prin plămâni și prin piele și trăiește și pe uscat.', s: { obiecte: BROASCA([1, 3]) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Pe tablă sunt amestecate patru etape din viața gărgăriței. Spune-mi ordinea lor, începând cu oul.', s: { obiecte: GARG_AMESTEC } },
  { c: 'C', poza: 'gandeste', t: 'Încep cu ouăle galbene. Apoi vine gărgărița adultă, care crește, apoi larva, iar la sfârșit pupa.' },
  { c: 'B', poza: 'arata', t: 'Ai început bine, cu oul. Dar din ou nu iese o gărgăriță cu aripi, ci larva, care nu seamănă deloc cu adultul. Larva devine pupă, iar din pupă iese gărgărița. Ordinea corectă: ou, larvă, pupă, adult.', s: { obiecte: cu(GARG_ORDINE, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea exercițiu: un tabel de comparație. Pentru pisică, găină și broască, spune cum se naște puiul și dacă seamănă cu părinții.', s: { obiecte: tabel(false) } },
  { c: 'C', poza: 'bucuros', t: 'Pisica e vivipară, iar pisoiul seamănă cu ea. Găina și broasca sunt ovipare. Puiul de găină seamănă cu ea, dar mormolocul nu seamănă cu broasca.' },
  { c: 'B', q: { text: 'Ce au în comun găina și broasca?', var: ['amândouă depun ouă', 'puii seamănă cu ele', 'nasc pui vii'], corect: 'amândouă depun ouă', bine: 'Bravo! Amândouă sunt ovipare. Doar că puiul de găină seamănă cu mama lui, iar mormolocul trece prin metamorfoză.', rau: 'Uită-te în tabel: amândouă depun ouă, deci sunt ovipare. Puiul de găină seamănă cu mama, mormolocul nu.' }, s: { obiecte: tabel(true) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: omida și mormolocul nu sunt alte animale. Omida nu e un vierme, iar mormolocul nu e un pește. Sunt etape din viața fluturelui și a broaștei, chiar dacă arată cu totul altfel.', s: { obiecte: [ob('y1', '🐛', 'omida: larva fluturelui', 170, 150, 100), et('y2', 'mormolocul: puiul broaștei', 454, 150, '#d9f99d', 20)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: o muscă mică nu este un pui de muscă. Insectele cu metamorfoză completă cresc doar cât sunt larve. Când ies din pupă, sunt adulte și nu mai cresc deloc.', s: { obiecte: MUSCA } },
  { c: 'B', q: { text: 'Vezi o gărgăriță foarte mică, cu aripi. Este un pui?', var: ['nu, e adultă', 'da, va mai crește', 'e o pupă'], corect: 'nu, e adultă', bine: 'Corect! Gărgărița cu aripi a ieșit deja din pupă: e adultă și nu mai crește. Puiul ei este larva, fără aripi.', rau: 'Gărgărița cu aripi a ieșit deja din pupă: e adultă și nu mai crește. Puiul ei este larva, care nu are aripi.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: nu doar păsările fac ouă. Țestoasa și șarpele de casă depun și ele ouă, iar peștii, broaștele și fluturii, la fel. Păsările își clocesc ouăle, pe când țestoasa le îngroapă în pământ și le lasă încălzite de soare.', s: { obiecte: OUA } },
  { c: 'B', q: { text: 'Care dintre aceste animale este ovipar?', var: ['țestoasa', 'vaca', 'delfinul'], corect: 'țestoasa', bine: 'Bravo! Țestoasa este o reptilă care depune ouă. Vaca și delfinul sunt mamifere vivipare.', rau: 'Vaca și delfinul nasc pui vii: sunt vivipare. Țestoasa depune ouă, deci este ovipară.' }, s: { obiecte: OUA } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum suntem cercetători la fereastră. Sub streașina școlii, o pereche de rândunele și-a făcut cuib. Îl observăm de departe, ca să nu le speriem, și notăm totul într-un jurnal de observație.', s: { obiecte: JURNAL.slice(0, 2).concat(JURNAL.slice(-1)) } },
  { c: 'B', poza: 'arata', t: 'Iată jurnalul. Pe zece mai erau cinci ouă. Pe douăzeci și cinci mai au ieșit puii, golași. Pe cinci iunie aveau pene și cereau hrană cu ciocurile larg deschise. Iar pe cincisprezece iunie au zburat din cuib.', s: { obiecte: JURNAL } },
  { c: 'B', q: { text: 'Câte zile au trecut de la 10 mai, când erau ouăle, până la ieșirea puilor, pe 25 mai?', rostit: 'Câte zile au trecut de la zece mai, când erau ouăle, până la ieșirea puilor, pe douăzeci și cinci mai?', var: [15, 10, 25], corect: 15, bine: 'Bravo! Douăzeci și cinci minus zece fac cincisprezece. Atâtea zile au clocit rândunelele.', rau: 'Facem scăderea: douăzeci și cinci minus zece fac cincisprezece zile. Atâtea zile au clocit rândunelele.' }, s: { obiecte: cu(JURNAL, ['j1', 'j2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Jurnalul ne arată o bună parte din ciclu: ouă, ecloziune, creștere în cuib, primul zbor. Peste un an, tinerele rândunele vor fi adulte și își vor face propriul cuib. Iar toamna, toate pleacă spre Africa și se întorc primăvara.', s: { obiecte: cu(JURNAL, ['j3', 'j4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Regula cercetătorului: nu atingem cuibul și nu luăm ouăle sau puii. Dacă un pui cade din cuib, chemăm un adult, care știe cum să-l ajute. Și nu stricăm cuiburile de rândunică: păsările sălbatice și cuiburile lor sunt ocrotite de lege.', s: { obiecte: [ob('r1', '🪺', 'nu atingem cuibul', 170, 150, 110), ob('r2', '🧑', 'chemăm un adult', 454, 150, 110)] } },
  { c: 'B', q: { text: 'Un pui de pasăre a căzut din cuib. Ce faci?', var: ['chem un adult', 'îl duc acasă singur', 'îi dau pâine'], corect: 'chem un adult', bine: 'Bravo! Un adult știe cum să-l ajute sau cere sfatul unui specialist. Pâinea nu e o hrană bună pentru pui.', rau: 'Nu-l duci singur acasă și nu-i dai pâine, care nu e bună pentru el. Chemi un adult, care știe cum să-l ajute.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre ciclul de viață al animalelor.', s: { obiecte: [], card: { titlu: '⭐ Ciclul de viață al animalelor', randuri: ['Etape: naștere sau ecloziune, creștere, maturitate, reproducere.', 'Vivipare: nasc pui vii. Ovipare: depun ouă.', 'Metamorfoză completă: ou, larvă, pupă, adult.', 'Metamorfoză incompletă: ou, larvă, adult.', 'Broasca: ou, mormoloc, broscuță, broască.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ciclul de viață: naștere sau ecloziune, creștere, maturitate, reproducere. Metamorfoza completă are pupă, cea incompletă nu.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce etapă urmează după creștere, în ciclul de viață?', null, 'maturitatea', ['nașterea', 'ieșirea din ou'], 'După ce crește, animalul ajunge la maturitate: e adult și poate avea pui.'),
    b('Cum se numește larva fluturelui?', null, 'omida', ['mormolocul', 'crisalida'], 'Din oul fluturelui iese omida. Crisalida este pupa, iar mormolocul e puiul broaștei.'),
    b('Care pui seamănă cu părinții de când se naște?', null, 'mânzul', ['omida', 'mormolocul'], 'Omida și mormolocul trec prin metamorfoză. Mânzul seamănă cu calul de mic.'),
    // mediu
    e('Cum se numesc animalele care depun ouă?', null, 'ovipare', ['vivipare', 'mamifere'], 'Ovipare: depun ouă. Vivipare: nasc pui vii.'),
    e('Care insectă crește prin metamorfoză incompletă, fără pupă?', null, 'lăcusta', ['fluturele', 'albina'], 'Lăcusta are trei etape: ou, larvă, adult. Fluturele și albina au și pupă.'),
    e('Cum se numește ieșirea puiului din ou?', null, 'ecloziune', ['metamorfoză', 'reproducere'], 'Ecloziunea este ieșirea puiului din ou.'),
    // de gândire
    e('Vezi o gărgăriță mică, dar cu aripi. Ce știi sigur despre ea?', null, 'este adultă', ['va mai crește', 'este o larvă'], 'Gărgărița cu aripi a ieșit din pupă: e adultă și nu mai crește. Puiul ei e larva, fără aripi.'),
    e('Puii de rândunică ies golași și cu ochii închiși. De ce au nevoie?', null, 'să fie hrăniți în cuib', ['să înoate imediat', 'să plece singuri'], 'Puii golași nu se pot descurca singuri: părinții îi hrănesc în cuib câteva săptămâni.'),
  ];
}
