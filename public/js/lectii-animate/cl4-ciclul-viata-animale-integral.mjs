// Științe ale naturii, clasa a IV-a (varianta Integrală): Ciclul de viață al animalelor — toată lecția de la școală, spusă concis.
// Ce știm deja: însușirile viețuitoarelor (se nasc, cresc, se hrănesc, respiră, se înmulțesc); ciclul plantelor; omul ca
// exemplu (bebeluș, copil, adult, bătrân). Etapele: naștere sau ecloziune, creștere, maturitate, reproducere; îmbătrânirea;
// durata diferită. Vivipare (mamiferele, care își hrănesc puii cu lapte) și ovipare (păsări, reptile, pești, amfibieni,
// insecte); ecloziunea, clocitul. Creșterea: puii care seamănă cu părinții; pui cu puf (găina) și pui golași (rândunica);
// grija părinților și numărul de ouă. Metamorfoza completă (fluture, gărgăriță, albină, muscă: ou, larvă, pupă, adult) și
// incompletă (lăcusta: ou, larvă, adult). Broasca: ou, mormoloc (branhii), broscuță, broască (plămâni). Capcane (omida și
// mormolocul nu sunt alte animale, insectele adulte nu mai cresc, nu doar păsările fac ouă). Aplicăm: jurnalul cuibului de
// rândunică, privit de departe; ocrotirea cuiburilor. Variantele De bază și Completă: cl4-ciclul-viata-animale(-complet).
// Profesor: Labo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-ciclul-viata-animale-integral', baza: 'cl4-ciclul-viata-animale', titlu: 'Ciclul de viață al animalelor', icon: '🐣', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-ciclul-viata-animale'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Etapele ciclului', 'Vivipare și ovipare', 'Creșterea puilor', 'Metamorfoza insectelor', 'Metamorfoza broaștei', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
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

const START = [...rand([['a1', '🐣', ''], ['a2', '🐛', ''], ['a3', '🐸', ''], ['a4', '🐈', '']], 140, { m: 90 }), et('a5', 'Cum se nasc și cum cresc animalele?', 312, 290, '#fde68a', 22)];
const INSUSIRI = [et('i0', 'Viețuitoarele:', 312, 45, '#bbf7d0', 24), ...rand([['i1', '🐣', 'se nasc'], ['i2', '📏', 'cresc'], ['i3', '🍽️', 'se hrănesc'], ['i4', '💨', 'respiră'], ['i5', '👪', 'se înmulțesc']], 160, { m: 60 })];
const PLANTA = sir('p', [['🫘', 'sămânța'], ['🌱', 'plantula'], ['🌼', 'planta cu flori'], ['🍎', 'fructul cu semințe']], 160);
const OMUL = rand([['o1', '👶', 'bebeluș'], ['o2', '🧒', 'copil'], ['o3', '🧑', 'adult'], ['o4', '👵', 'bătrân']], 150, { m: 80 });
const GENERAL = (lum = []) => ciclu('g', [[null, null, '🐣 naștere sau ecloziune'], [null, null, '📏 creștere'], [null, null, '💪 maturitate'], [null, null, '🥚 reproducere']], lum);
const DURATE = [ob('d1', '🪰', 'musca: câteva săptămâni', 170, 150, 90), ob('d2', '🐻', 'ursul: zeci de ani', 454, 150, 90), et('d3', 'ciclul durează diferit', 312, 300, '#bfdbfe', 22)];
const VIVI_OVI = [
  et('v0', 'VIVIPARE: nasc pui vii', 160, 55, '#bbf7d0', 20), ob('v1', '🐈🐄🐬', '', 160, 150, 56), et('v2', 'pisica, vaca, delfinul', 160, 245, '#dcfce7', 18),
  et('w0', 'OVIPARE: depun ouă', 464, 55, '#fde68a', 20), ob('w1', '🐔🐢🐟🐸🦋', '', 464, 150, 46), et('w2', 'păsări, reptile, pești,', 464, 235, '#fef3c7', 17), et('w3', 'amfibieni, insecte', 464, 285, '#fef3c7', 17),
];
const LAPTE = [ob('l1', '🐄', 'vaca și vițelul', 170, 150, 100), ob('l2', '🐈', 'pisica și pisoii', 454, 150, 100), et('l3', 'mamiferele își hrănesc puii cu lapte', 312, 300, '#bbf7d0', 21)];
const ECLOZ = [et('e0', 'ecloziune = ieșirea puiului din ou', 312, 50, '#bbf7d0', 22), ob('e1', '🐔', 'găina: cam trei săptămâni de clocit', 170, 190, 90), ob('e2', '🐦', 'rândunica: cam două săptămâni', 454, 190, 90)];
const SEAMANA = [...rand([['s1', '🐴', 'mânzul'], ['s2', '🐶', 'cățelul'], ['s3', '🐥', 'puiul de găină']], 140, { m: 84 }), et('s4', 'seamănă cu părinții de la naștere', 312, 290, '#bbf7d0', 22)];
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
const COMPARA = [
  et('c0', 'completă', 160, 50, '#bbf7d0', 24), et('c1', 'ou → larvă → pupă → adult', 160, 120, '#f8fafc', 19), et('c2', 'fluture, albină, muscă', 160, 180, '#dcfce7', 19),
  et('d0', 'incompletă', 464, 50, '#fde68a', 24), et('d1', 'ou → larvă → adult', 464, 120, '#f8fafc', 19), et('d2', 'lăcusta', 464, 180, '#fef3c7', 19),
  et('e0', 'larva lăcustei seamănă cu adultul; omida, nu', 312, 290, '#bfdbfe', 18),
];
const MUSCA = [et('m0', 'insectele cresc doar cât sunt larve', 312, 50, '#bfdbfe', 20), ...sir('m', [['🥚', 'oul'], [null, null, 'larva crește'], [null, null, 'pupa'], ['🪰', 'adultul nu mai crește']], 190)];
const OUA = [
  et('q0', 'nu doar păsările fac ouă', 312, 50, '#fde68a', 22),
  ...rand([['q1', '🐔', 'găina: le clocește'], ['q2', '🐢', 'țestoasa: le îngroapă'], ['q3', '🐟', 'peștele: icre'], ['q4', '🦋', 'fluturele: pe frunze']], 190, { m: 70, cls: 'ingust' }),
];
const JURNAL = [
  et('j0', 'Jurnal de observație: cuibul de rândunică', 312, 45, '#e5e7eb', 20),
  ...coloanaCuv([['j1', '10 mai: 5 ouă în cuib'], ['j2', '25 mai: au ieșit puii, golași'], ['j3', '5 iunie: puii au pene, cer hrană'], ['j4', '15 iunie: puii zboară din cuib']], 120, { m: 20, bg: '#f8fafc' }, 62, 360),
  ob('j5', '🐦', 'privim de la fereastră', 85, 210, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi învățăm toată lecția despre ciclul de viață al animalelor: cum se nasc, cum cresc, cum ajung adulte și cum duc puii viața mai departe.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Puiul de găină seamănă cu găina. Dar omida seamănă cu fluturele?' },
  { c: 'B', poza: 'bucuros', t: 'Deloc! Și totuși, omida devine fluture. Până la sfârșitul lecției vei ști cum se întâmplă asta.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja că toate viețuitoarele se nasc, cresc, se hrănesc, respiră și se înmulțesc, adică au urmași.', s: { obiecte: INSUSIRI } },
  { c: 'B', poza: 'arata', t: 'Ai învățat și ciclul de viață al plantelor: de la sămânță la plantulă, apoi la planta cu flori și la fructul cu semințe noi. Ciclul de viață este șirul etapelor prin care trece o viețuitoare, de la naștere până are urmași.', s: { obiecte: PLANTA } },
  { c: 'C', poza: 'gandeste', t: 'Și eu am fost bebeluș, iar acum am crescut. Și eu am un ciclu de viață?' },
  { c: 'B', poza: 'arata', t: 'Da! Omul trece prin etape: bebeluș, copil, adult, apoi bătrân. Iar copiii lui o iau de la capăt.', s: { obiecte: OMUL } },
  { c: 'B', q: { text: 'De ce numim șirul etapelor vieții un ciclu?', var: ['se repetă la urmași', 'durează un an', 'are o singură etapă'], corect: 'se repetă la urmași', bine: 'Bravo! Puii trec prin aceleași etape ca părinții, apoi puii lor, ca într-un cerc.', rau: 'Ciclul nu ține neapărat un an. Îl numim ciclu pentru că etapele se repetă la urmași, ca într-un cerc.' } },

  // Etapele ciclului
  { cap: 2, c: 'B', poza: 'arata', t: 'La animale, ciclul are patru etape mari: nașterea, creșterea, maturitatea și reproducerea. La maturitate, animalul e adult și poate avea pui. Apoi îmbătrânește, dar urmașii duc ciclul mai departe.', s: { obiecte: GENERAL() } },
  { c: 'B', q: { text: 'Ce etapă urmează după creștere?', var: ['maturitatea', 'nașterea', 'ecloziunea'], corect: 'maturitatea', bine: 'Corect! După ce crește, animalul ajunge adult: aceasta este maturitatea.', rau: 'Nașterea este la început. După creștere vine maturitatea: animalul e adult și poate avea pui.' }, s: { obiecte: GENERAL([2]) } },
  { c: 'B', poza: 'arata', t: 'Ciclul nu durează la fel. Musca trăiește doar câteva săptămâni, iar ursul, zeci de ani. Dar toate animalele trec prin aceleași etape mari.', s: { obiecte: DURATE } },
  { c: 'B', q: { text: 'La ce etapă poate un animal să aibă pui?', var: ['la maturitate', 'la naștere', 'în timpul creșterii'], corect: 'la maturitate', bine: 'Bravo! Doar animalul adult, ajuns la maturitate, se poate reproduce.', rau: 'Puii și animalele care cresc nu pot avea pui. Abia la maturitate, animalul adult se poate reproduce.' }, s: { obiecte: GENERAL([2, 3]) } },

  // Vivipare și ovipare
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima etapă, nașterea, arată diferit. Animalele care nasc pui vii se numesc vivipare: pisica, vaca, delfinul. Animalele care depun ouă se numesc ovipare: păsările, multe reptile, peștii, amfibienii și insectele.', s: { obiecte: VIVI_OVI } },
  { c: 'B', poza: 'arata', t: 'Pisica, vaca și delfinul sunt mamifere. După naștere, mama își hrănește puii cu lapte: îi alăptează.', s: { obiecte: LAPTE } },
  { c: 'B', poza: 'arata', t: 'Ieșirea puiului din ou se numește ecloziune. Ouăle de pasăre trebuie ținute la căldură, așa că părinții le clocesc. Găina clocește cam trei săptămâni, iar rândunica, cam două.', s: { obiecte: ECLOZ } },
  { c: 'B', q: { text: 'Cum se numesc animalele care nasc pui vii?', var: ['vivipare', 'ovipare', 'insecte'], corect: 'vivipare', bine: 'Bravo! Cuvântul vivipar vine de la viu: puii se nasc vii.', rau: 'Animalele care nasc pui vii se numesc vivipare. Cele care depun ouă se numesc ovipare.' }, s: { obiecte: VIVI_OVI } },
  { c: 'B', q: { text: 'Cum se numește ieșirea puiului din ou?', var: ['ecloziune', 'metamorfoză', 'maturitate'], corect: 'ecloziune', bine: 'Corect! Ecloziunea este ieșirea puiului din ou.', rau: 'Metamorfoza e schimbarea formei, iar maturitatea e etapa de adult. Ieșirea din ou se numește ecloziune.' }, s: { obiecte: ECLOZ } },

  // Creșterea puilor
  { cap: 4, c: 'B', poza: 'arata', t: 'Mulți pui seamănă cu părinții de cum se nasc: mânzul, cățelul, puiul de găină. Ei doar cresc și se fac mai mari.', s: { obiecte: SEAMANA } },
  { c: 'B', poza: 'arata', t: 'Unii pui se descurcă repede. Puii de găină și de rață ies din ou acoperiți cu puf și merg aproape imediat după mama lor. Puii de rândunică ies golași și cu ochii închiși, iar părinții îi hrănesc în cuib câteva săptămâni.', s: { obiecte: PUI } },
  { c: 'B', poza: 'arata', t: 'Unii părinți își îngrijesc mult puii, alții deloc. Pisica își alăptează și își apără pisoii. Broasca își lasă ouăle în apă și pleacă. De aceea depune sute sau chiar mii de ouă: multe sunt mâncate, dar câteva ajung broaște.', s: { obiecte: GRIJA } },
  { c: 'B', q: { text: 'Puii de rândunică ies din ou golași. De ce au nevoie?', var: ['să fie hrăniți în cuib', 'să înoate imediat', 'să plece singuri'], corect: 'să fie hrăniți în cuib', bine: 'Bravo! Puii golași nu se pot descurca singuri. Părinții le aduc hrană în cuib.', rau: 'Puii golași nu pot zbura și nu-și pot găsi hrana. Părinții îi hrănesc în cuib.' }, s: { obiecte: PUI } },
  { c: 'B', q: { text: 'De ce depune broasca atât de multe ouă?', var: ['puțini pui supraviețuiesc', 'are loc mult în apă', 'ouăle sunt mici'], corect: 'puțini pui supraviețuiesc', bine: 'Corect! Nimeni nu păzește ouăle și mormolocii. Mulți sunt mâncați, așa că doar câțiva ajung broaște.', rau: 'Broasca nu-și păzește ouăle. Mulți mormoloci sunt mâncați, așa că doar câțiva ajung să crească.' }, s: { obiecte: GRIJA } },

  // Metamorfoza insectelor
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum, răspunsul pentru omidă. Unele animale își schimbă cu totul forma corpului în timp ce cresc. Această schimbare se numește metamorfoză.', s: { obiecte: FLUTURE() } },
  { c: 'B', poza: 'arata', t: 'Fluturele are patru etape. Din ou iese larva, adică omida, care doar mănâncă și crește. Apoi devine pupă, numită și crisalidă: pare că doarme, dar înăuntru corpul se reface de tot. Din pupă iese fluturele adult, cu aripi.', s: { obiecte: FLUTURE([1, 2]) } },
  { c: 'B', poza: 'arata', t: 'Aceasta este metamorfoza completă: ou, larvă, pupă, adult. Tot așa cresc gărgărița, albina și musca. Larvele albinei stau în căsuțele de ceară ale stupului și sunt hrănite de albinele lucrătoare.', s: { obiecte: COMPLETA } },
  { c: 'B', q: { text: 'Cum se numește larva fluturelui?', var: ['omida', 'mormolocul', 'crisalida'], corect: 'omida', bine: 'Bravo! Din oul fluturelui iese omida. Crisalida este pupa.', rau: 'Mormolocul e puiul broaștei, iar crisalida este pupa. Larva fluturelui este omida.' }, s: { obiecte: FLUTURE([1]) } },
  { c: 'B', poza: 'arata', t: 'Lăcusta crește altfel. Din ou iese o larvă care seamănă cu o lăcustă mică, dar fără aripi. Ea își schimbă de câteva ori învelișul tare, iar aripile apar treptat. Are doar trei etape: ou, larvă, adult. Aceasta e metamorfoza incompletă.', s: { obiecte: LACUSTA } },
  { c: 'B', poza: 'arata', t: 'Comparăm. Metamorfoza completă are pupă, iar larva nu seamănă cu adultul. Metamorfoza incompletă nu are pupă, iar larva seamănă cu adultul.', s: { obiecte: COMPARA } },
  { c: 'B', q: { text: 'Ce etapă lipsește din metamorfoza incompletă a lăcustei?', var: ['pupa', 'oul', 'larva'], corect: 'pupa', bine: 'Corect! Lăcusta are ou, larvă și adult, dar nu are pupă.', rau: 'Lăcusta are ou, larvă și adult. Pupa lipsește: de aceea metamorfoza ei este incompletă.' }, s: { obiecte: COMPARA } },
  { c: 'B', q: { text: 'Care insectă trece prin metamorfoză completă?', var: ['albina', 'lăcusta'], corect: 'albina', bine: 'Bravo! Albina are toate cele patru etape: ou, larvă, pupă, adult.', rau: 'Lăcusta nu are pupă. Albina trece prin toate cele patru etape: metamorfoză completă.' } },

  // Metamorfoza broaștei
  { cap: 6, c: 'B', poza: 'arata', t: 'Și broasca trece prin metamorfoză. Ouăle ei se numesc icre și stau în apă. Din ele ies mormolocii, care au coadă, trăiesc numai în apă și respiră prin branhii, ca peștii.', s: { obiecte: BROASCA([0, 1]) } },
  { c: 'B', poza: 'arata', t: 'Mormolocului îi cresc întâi picioarele din spate, apoi pe cele din față. Devine o broscuță cu coadă. Coada se micșorează până dispare, iar broasca adultă respiră prin plămâni și prin piele și trăiește și pe uscat.', s: { obiecte: BROASCA([2, 3]) } },
  { c: 'B', q: { text: 'Prin ce respiră mormolocul?', var: ['prin branhii', 'prin plămâni', 'prin aripi'], corect: 'prin branhii', bine: 'Corect! Mormolocul trăiește în apă și respiră prin branhii. Broasca adultă are plămâni.', rau: 'Mormolocul trăiește numai în apă: respiră prin branhii, ca peștii. Plămânii apar la broasca adultă.' }, s: { obiecte: BROASCA([1]) } },
  { c: 'B', q: { text: 'Care este ordinea corectă în viața broaștei?', var: ['ou, mormoloc, broscuță, broască', 'mormoloc, ou, broască, broscuță', 'ou, broscuță, mormoloc, broască'], corect: 'ou, mormoloc, broscuță, broască', bine: 'Bravo! Din ou iese mormolocul, apoi devine broscuță cu coadă, iar la final broască adultă.', rau: 'Totul pornește de la ou. Din el iese mormolocul, apoi broscuța cu coadă, apoi broasca adultă.' }, s: { obiecte: BROASCA() } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: omida și mormolocul nu sunt alte animale. Omida nu e un vierme, iar mormolocul nu e un pește. Sunt etape din viața fluturelui și a broaștei.', s: { obiecte: [ob('y1', '🐛', 'omida: larva fluturelui', 170, 150, 100), et('y2', 'mormolocul: puiul broaștei', 454, 150, '#d9f99d', 20)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: o muscă mică nu este un pui de muscă. Insectele cu metamorfoză completă cresc doar cât sunt larve. Când ies din pupă, sunt adulte și nu mai cresc deloc.', s: { obiecte: MUSCA } },
  { c: 'B', q: { text: 'Vezi o gărgăriță foarte mică, cu aripi. Este un pui?', var: ['nu, e adultă', 'da, va mai crește', 'e o pupă'], corect: 'nu, e adultă', bine: 'Corect! Gărgărița cu aripi a ieșit deja din pupă: e adultă și nu mai crește.', rau: 'Gărgărița cu aripi a ieșit deja din pupă: e adultă și nu mai crește. Puiul ei este larva, fără aripi.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: nu doar păsările fac ouă. Țestoasa și șarpele de casă depun ouă, la fel peștii, broaștele și fluturii. Păsările își clocesc ouăle, pe când țestoasa le îngroapă în pământ și le lasă încălzite de soare.', s: { obiecte: OUA } },
  { c: 'B', q: { text: 'Care dintre aceste animale este ovipar?', var: ['țestoasa', 'vaca', 'delfinul'], corect: 'țestoasa', bine: 'Bravo! Țestoasa depune ouă. Vaca și delfinul sunt mamifere vivipare.', rau: 'Vaca și delfinul nasc pui vii: sunt vivipare. Țestoasa depune ouă, deci este ovipară.' }, s: { obiecte: OUA } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum suntem cercetători la fereastră. Sub streașina școlii, o pereche de rândunele și-a făcut cuib. Îl observăm de departe, ca să nu le speriem, și notăm totul într-un jurnal de observație.', s: { obiecte: JURNAL } },
  { c: 'B', q: { text: 'Ouăle erau în cuib pe 10 mai, iar puii au ieșit pe 25 mai. Câte zile au trecut?', rostit: 'Ouăle erau în cuib pe zece mai, iar puii au ieșit pe douăzeci și cinci mai. Câte zile au trecut?', var: [15, 10, 25], corect: 15, bine: 'Bravo! Douăzeci și cinci minus zece fac cincisprezece zile.', rau: 'Facem scăderea: douăzeci și cinci minus zece fac cincisprezece zile.' }, s: { obiecte: cu(JURNAL, ['j1', 'j2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Jurnalul ne arată o parte din ciclu: ouă, ecloziune, creștere în cuib, primul zbor. Peste un an, tinerele rândunele vor fi adulte și își vor face propriul cuib. Toamna, rândunelele pleacă spre Africa și se întorc primăvara.', s: { obiecte: cu(JURNAL, ['j3', 'j4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Regula cercetătorului: nu atingem cuibul și nu luăm ouăle sau puii. Dacă un pui cade din cuib, chemăm un adult. Cuiburile păsărilor sălbatice sunt ocrotite de lege.', s: { obiecte: [ob('r1', '🪺', 'nu atingem cuibul', 170, 150, 110), ob('r2', '🧑', 'chemăm un adult', 454, 150, 110)] } },
  { c: 'B', q: { text: 'Un pui de pasăre a căzut din cuib. Ce faci?', var: ['chem un adult', 'îl duc acasă singur', 'îi dau pâine'], corect: 'chem un adult', bine: 'Bravo! Un adult știe cum să-l ajute. Pâinea nu e o hrană bună pentru pui.', rau: 'Nu-l duci singur acasă și nu-i dai pâine. Chemi un adult, care știe cum să-l ajute.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Ciclul de viață: naștere sau ecloziune, creștere, maturitate, reproducere.', 'Vivipare: nasc pui vii. Ovipare: depun ouă.', 'Mamiferele își hrănesc puii cu lapte.', 'Metamorfoza: animalul își schimbă forma corpului când crește.', 'Metamorfoză completă: ou, larvă, pupă, adult (fluturele).', 'Metamorfoză incompletă: ou, larvă, adult (lăcusta).', 'Broasca: ou, mormoloc, broscuță, broască.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📚 Cuvinte noi', randuri: ['vivipar: animal care naște pui vii', 'ovipar: animal care depune ouă', 'ecloziune: ieșirea puiului din ou', 'metamorfoză: schimbarea formei corpului', 'larvă: puiul care nu seamănă cu adultul', 'pupă (crisalidă): etapa dintre larvă și adult'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Ciclul de viață al animalelor are etapele: naștere sau ecloziune, creștere, maturitate, reproducere.',
    'Animalele vivipare nasc pui vii (pisica, vaca, delfinul); mamiferele își hrănesc puii cu lapte.',
    'Animalele ovipare depun ouă: păsările, multe reptile, peștii, amfibienii, insectele. Ecloziunea este ieșirea puiului din ou.',
    'Unii pui seamănă cu părinții de la naștere; alții se schimbă mult când cresc (metamorfoză).',
    'Metamorfoza completă: ou → larvă → pupă → adult (fluturele, gărgărița, albina, musca).',
    'Metamorfoza incompletă: ou → larvă → adult (lăcusta).',
    'Broasca: ou → mormoloc (respiră prin branhii) → broscuță → broască (respiră prin plămâni).',
  ],
  cuvinte: [
    { cuvant: 'vivipar', sens: 'animal care naște pui vii' },
    { cuvant: 'ovipar', sens: 'animal care depune ouă' },
    { cuvant: 'ecloziune', sens: 'ieșirea puiului din ou' },
    { cuvant: 'metamorfoză', sens: 'schimbarea formei corpului în timpul creșterii' },
    { cuvant: 'larvă', sens: 'puiul unei insecte, care nu seamănă cu adultul (omida)' },
    { cuvant: 'pupă', sens: 'etapa dintre larvă și adult; la fluture se numește crisalidă' },
  ],
  intrebari: [
    { q: 'Care sunt etapele metamorfozei complete a fluturelui?', r: 'Ou, larvă (omidă), pupă (crisalidă), adult.' },
    { q: 'Dă un exemplu de animal vivipar și unul de animal ovipar.', r: 'Vivipar: pisica. Ovipar: găina.' },
    { q: 'Cum se numește puiul broaștei și prin ce respiră?', r: 'Mormoloc; respiră prin branhii.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ciclul de viață: naștere sau ecloziune, creștere, maturitate, reproducere. Metamorfoza completă are pupă, cea incompletă nu.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce etapă urmează după creștere, în ciclul de viață?', null, 'maturitatea', ['nașterea', 'ieșirea din ou'], 'După ce crește, animalul ajunge la maturitate: e adult și poate avea pui.'),
    e('Cum se numește larva fluturelui?', null, 'omida', ['mormolocul', 'crisalida'], 'Din oul fluturelui iese omida. Crisalida este pupa.'),
    e('Care animal naște pui vii?', null, 'vaca', ['găina', 'țestoasa'], 'Vaca este un mamifer vivipar.'),
    e('Cum se numește puiul broaștei?', null, 'mormolocul', ['omida', 'larva de albină'], 'Din icrele broaștei ies mormolocii.'),
    // mediu
    e('Cum se numesc animalele care depun ouă?', null, 'ovipare', ['vivipare', 'mamifere'], 'Ovipare: depun ouă. Vivipare: nasc pui vii.'),
    e('Cum se numește ieșirea puiului din ou?', null, 'ecloziune', ['metamorfoză', 'reproducere']),
    e('Care insectă crește prin metamorfoză incompletă, fără pupă?', null, 'lăcusta', ['fluturele', 'albina'], 'Lăcusta are trei etape: ou, larvă, adult.'),
    e('Cu ce își hrănesc mamiferele puii, după naștere?', null, 'cu lapte', ['cu semințe', 'cu insecte'], 'Mamiferele își alăptează puii.'),
    e('Care pui seamănă cu părinții de când se naște?', null, 'mânzul', ['omida', 'mormolocul'], 'Omida și mormolocul trec prin metamorfoză. Mânzul seamănă cu calul de mic.'),
    // de gândire
    e('Vezi o gărgăriță mică, dar cu aripi. Ce știi sigur despre ea?', null, 'este adultă', ['va mai crește', 'este o larvă'], 'Gărgărița cu aripi a ieșit din pupă: e adultă și nu mai crește.'),
    e('Prin ce respiră broasca adultă?', null, 'prin plămâni și prin piele', ['doar prin branhii', 'prin aripi'], 'Mormolocul are branhii; broasca adultă are plămâni și respiră și prin piele.'),
    e('Puii de rândunică ies golași și cu ochii închiși. De ce au nevoie?', null, 'să fie hrăniți în cuib', ['să înoate imediat', 'să plece singuri'], 'Puii golași nu se pot descurca singuri: părinții îi hrănesc în cuib.'),
    e('De ce depun broaștele sute de ouă?', null, 'puțini pui ajung adulți', ['ouăle sunt grele', 'apa e rece'], 'Nimeni nu păzește ouăle și mormolocii; mulți sunt mâncați.'),
  ];
}
