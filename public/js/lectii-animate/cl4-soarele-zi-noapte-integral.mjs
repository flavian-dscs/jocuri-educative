// Științe ale naturii, clasa a IV-a (varianta Integrală): Soarele – sursă de căldură și lumină. Mișcările Pământului și
// ciclul zi–noapte – toată lecția de la școală, spusă concis. Ce știm deja: Pământul e o sferă (globul), punctele
// cardinale. Soarele: stea, corp luminos și corp luminat, ce face pentru viață (hrana plantelor, căldura, circuitul apei,
// vântul), siguranța (ochii, pielea). Rotația (axa, polii, de la vest spre est, cam 24 de ore). Ziua și noaptea: modelul cu
// lanterna și globul, jumătatea luminată, răsărit, amiază, apus, miezul nopții; răsare la est, apune la vest; mișcarea
// aparentă; ora diferită în locuri diferite. Revoluția (orbita, 365 de zile și un sfert, cam 30 km pe secundă, anul
// bisect). Orientarea după Soare (dimineața la est, la amiază la sud, seara la vest; umbra de la amiază arată nordul;
// ceasul cu umbră). Capcane (rotație ≠ revoluție, cea mai caldă parte a zilei, eclipsa). Aplicăm: tabelul celor două
// mișcări, Constanța și Timișoara. Anotimpurile: altă lecție. Varianta De bază: cl4-soarele-zi-noapte. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-soarele-zi-noapte-integral', baza: 'cl4-soarele-zi-noapte', titlu: 'Soarele și mișcările Pământului: ziua și noaptea', icon: '🌗', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-soarele-zi-noapte'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Soarele: lumină și căldură', 'Mișcarea de rotație', 'Ziua și noaptea', 'Mișcarea de revoluție', 'Orientarea după Soare', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, bg, m, x, y, ...(c ? { c } : {}) });
const ob = (k, e, l, x, y = 150, m = 84, alt = {}) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m, ...alt }); // etichetele lungi se rup pe două rânduri

// orbita: puncte pe o elipsă în jurul Soarelui
const orbita = () => Array.from({ length: 16 }, (_, i) => ({ k: `o${i}`, w: '•', m: 16, c: '#94a3b8', x: Math.round(312 + 230 * Math.cos((i * Math.PI) / 8)), y: Math.round(185 + 130 * Math.sin((i * Math.PI) / 8)) }));
const ORBITA = [...orbita(), ob('soare', '☀️', 'Soarele', 312, 185, 100), ob('pm', '🌍', 'Pământul', 542, 185, 50)];

// ---------- tabla ----------
const STIM = [
  ob('g1', '🌍', 'globul: modelul Pământului', 160, 140, 120),
  et('n', 'N', 464, 60, '#bfdbfe', 24), et('s', 'S', 464, 240, '#bfdbfe', 24), et('v', 'V', 374, 150, '#bfdbfe', 24), et('e', 'E', 554, 150, '#bfdbfe', 24),
  { k: 'roza', w: '✛', x: 464, y: 150, m: 70, c: '#f8fafc' },
  et('pc', 'punctele cardinale', 464, 320, '#fde68a', 20),
];
const LUMINOS = [
  et('h1', 'CORPURI LUMINOASE', 160, 50, '#fde68a', 20), et('h2', 'CORPURI LUMINATE', 464, 50, '#e9d5ff', 20),
  ob('l1', '☀️', 'Soarele', 90, 140, 64), ob('l2', '✨', 'stelele', 160, 230, 56), ob('l3', '🔥', 'focul', 230, 140, 56), ob('l4', '💡', 'becul aprins', 160, 320, 50),
  ob('d1', '🌕', 'Luna', 394, 140, 60), ob('d2', '🔴', 'planeta Marte', 534, 140, 44), ob('d3', '📖', 'cartea', 394, 260, 56), ob('d4', '🌳', 'copacul', 534, 260, 56),
];
const VIATA = [
  ob('soare', '☀️', '', 312, 55, 70),
  ob('v1', '🌱', 'hrana plantelor', 90, 190, 64), ob('v2', '🌡️', 'căldură pentru viață', 240, 190, 64), ob('v3', '💧', 'apa: nori, ploaie', 390, 190, 64), ob('v4', '🌬️', 'aerul încălzit: vântul', 534, 190, 64),
  et('vv', 'Fără Soare: întuneric, frig, nicio viață.', 312, 330, '#fde68a', 19),
];
const SIGUR = [
  ob('s1', '🚫', 'nu privim direct la Soare', 90, 120, 64), ob('s2', '👒', 'pălărie', 240, 120, 64), ob('s3', '🧴', 'cremă de protecție', 390, 120, 64), ob('s4', '💧', 'apă și umbră', 540, 120, 64),
  et('s5', 'vara, la amiază: cât mai mult la umbră', 312, 290, '#bbf7d0', 20),
];
const AXA = [
  { k: 'axa', w: '│', x: 250, y: 185, m: 260, c: '#fca5a5' },
  ob('glob', '🌍', '', 250, 185, 150),
  { k: 'rot', w: '↻', x: 250, y: 185, m: 200, c: '#fef9c3' },
  et('pn', 'Polul Nord', 250, 30, '#bfdbfe', 18), et('ps', 'Polul Sud', 250, 345, '#e0e7ff', 18),
  et('a1', 'axa: linie închipuită', 490, 110, '#fecdd3', 18), et('a2', 'de la vest spre est', 490, 180, '#bbf7d0', 18), et('a3', 'o rotație: cam 24 de ore', 490, 250, '#fde68a', 18),
];
// modelul cu lanterna și globul; `stea` = locul steluței lipite pe România
const MODEL = (stea, alt = []) => [
  ob('lan', '🔦', 'lanterna = Soarele', 80, 140, 90),
  { k: 'raze', w: '〰〰', x: 185, y: 140, m: 36, c: '#fef08a' },
  ob('glob', '🌍', 'globul = Pământul', 360, 140, 150),
  { k: 'stea', e: '⭐', m: 30, ...stea },
  ...alt,
];
const JUMATATI = [et('j1', 'jumătatea dinspre lanternă: ZI', 312, 300, '#fde68a', 19), et('j2', 'jumătatea din umbră: NOAPTE', 312, 350, '#1e3a8a', 19, '#ffffff')];
const MOMENTE = [
  et('t1', 'intră în lumină: RĂSĂRIT', 160, 300, '#fed7aa', 17), et('t2', 'în fața lanternei: AMIAZĂ', 464, 300, '#fde047', 17),
  et('t3', 'intră în umbră: APUS', 160, 355, '#fecdd3', 17), et('t4', 'în mijlocul umbrei: MIEZUL NOPȚII', 464, 355, '#1e3a8a', 17, '#ffffff'),
];
const DRUM_SOARE = [
  ob('r1', '🌅', 'răsare la est', 100, 230, 70), ob('r2', '☀️', 'amiază: sus, la sud', 312, 90, 70), ob('r3', '🌇', 'apune la vest', 524, 230, 70),
  et('r4', 'Soarele doar PARE că se mișcă: ne rotim noi.', 312, 330, '#fde68a', 19),
];
const LUME = [ob('w1', '🌃', 'America: încă noapte', 110, 150, 90), ob('w2', '🏫', 'România: dimineața', 312, 150, 90), ob('w3', '🏯', 'Japonia: după-amiază', 514, 150, 90), et('wz', 'în același moment', 312, 300, '#bfdbfe', 20)];
const REVOLUTIE = [...ORBITA, et('r1', 'orbita: aproape un cerc', 312, 30, '#f8fafc', 18), et('r2', 'un ocol: 365 de zile și un sfert', 312, 370, '#fde68a', 18)];
const MODEL_AN = [...ORBITA, { k: 'rot', w: '↻', x: 542, y: 185, m: 80, c: '#fef9c3' }, et('r1', 'mergem pe cerc și rotim globul', 312, 30, '#f8fafc', 18), et('r2', 'un an: cam 365 de rotații', 312, 370, '#fde68a', 18)];
const CRETA_BISECT = { creta: ['în fiecare an: 365 de zile + un sfert de zi', 'după 4 ani: 4 sferturi = o zi întreagă', 'anul bisect: 366 de zile (29 februarie)'], cretaY: 230 };
const ORIENTARE = [
  ob('o1', '🌅', 'dimineața: EST', 520, 120, 70), ob('o2', '☀️', 'amiaza: SUD', 312, 60, 70), ob('o3', '🌇', 'seara: VEST', 104, 120, 70),
  ob('o4', '🧒', '', 312, 210, 70), { k: 'o5', w: '▬▬', x: 312, y: 280, m: 22, c: '#475569' },
  et('o6', 'umbra de la amiază arată spre NORD', 312, 340, '#bbf7d0', 20),
];
const UMBRA = [
  ob('b0', '🌞', '', 312, 40, 50),
  ob('b1', '🪵', 'bățul', 312, 200, 60),
  { k: 'u1', w: '▬▬▬', x: 190, y: 250, m: 22, c: '#475569', l: 'dimineața' }, { k: 'u2', w: '▬', x: 312, y: 250, m: 22, c: '#475569', l: 'amiaza' }, { k: 'u3', w: '▬▬▬', x: 434, y: 250, m: 22, c: '#475569', l: 'seara' },
  et('bz', 'Umbra se mută pentru că Pământul se rotește.', 312, 350, '#bbf7d0', 18),
];
const ROATA = [ob('ro', '🎡', 'ROtația: ca o ROată, pe loc', 160, 150, 100), ob('rv', '🔄', 'REVOLUȚIA: drumul în jurul Soarelui', 460, 150, 100), et('rz', 'o zi = o rotație, nu o revoluție', 312, 310, '#fecdd3', 22)];
const CALD = [
  ob('c1', '🌅', 'înainte de răsărit: cel mai rece', 110, 140, 76), ob('c2', '☀️', 'amiaza: Soarele cel mai sus', 312, 140, 76), ob('c3', '🌡️', 'după-amiaza: cel mai cald', 514, 140, 76),
  et('cz', 'Solul și aerul se încălzesc treptat, ca o oală pe foc.', 312, 300, '#bbf7d0', 18),
];
const ECLIPSA = [
  ob('e1', '🕶️', 'ochelari de soare', 100, 120, 64, { tai: true }), ob('e2', '🔭', 'binoclu, lupă', 240, 120, 64, { tai: true }),
  ob('e3', '🥽', 'ochelari speciali de eclipsă', 400, 120, 64), ob('e4', '📄', 'proiecția pe o foaie', 540, 120, 64),
  et('ez', 'Doar cu un adult.', 312, 290, '#fecdd3', 20),
];
const XT = [85, 225, 385, 545];
const rnd = (i, cel, bg = '#f8fafc', m = 15) => cel.map((w, j) => et(`c${i}${j}`, w, XT[j], 70 + i * 75, bg, m));
const TABEL = (plin) => [
  ...rnd(0, ['mișcarea', 'în jurul a ce?', 'cât durează?', 'ce ne dă?'], '#bfdbfe'),
  ...rnd(1, ['ROTAȚIA', plin ? 'axei' : '?', plin ? 'cam 24 de ore' : '?', plin ? 'ziua și noaptea' : '?'], '#bbf7d0'),
  ...rnd(2, ['REVOLUȚIA', plin ? 'Soarelui' : '?', plin ? '365 de zile și 1/4' : '?', plin ? 'anul' : '?'], '#fde68a'),
];
const TARA = [et('h', 'Răsăritul Soarelui în aceeași zi', 312, 40, '#fef9c3', 20), ob('t1', '🌊', 'Constanța, în est: mai devreme', 470, 150, 80), ob('t2', '🏛️', 'Timișoara, în vest: mai târziu', 150, 150, 80), et('td', 'cam o jumătate de oră diferență', 312, 290, '#fde68a', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi parcurgem toată lecția despre Soare și mișcările Pământului: de ce e Soarele atât de important, de unde vin ziua și noaptea, ce este un an și cum ne orientăm după Soare.', s: { obiecte: ORBITA } },
  { c: 'C', poza: 'gandeste', t: 'Am auzit că Pământul aleargă prin spațiu foarte repede. De ce nu simt nimic?' },
  { c: 'B', poza: 'arata', t: 'Pentru că ne mișcăm odată cu el, lin, fără zdruncinături, ca într-un tren foarte liniștit. Aerul, casele și noi ne mișcăm toți împreună.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja că Pământul are forma unei sfere, iar globul este modelul lui. Mai știi punctele cardinale: nord, sud, est și vest. Azi le vom găsi chiar cu ajutorul Soarelui.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Care sunt cele patru puncte cardinale?', var: ['nord, sud, est, vest', 'sus, jos, stânga, dreapta', 'zi, noapte, seară, dimineață'], corect: 'nord, sud, est, vest', bine: 'Corect! Nordul, sudul, estul și vestul sunt punctele cardinale.', rau: 'Sus și jos sau stânga și dreapta depind de cum stăm. Punctele cardinale sunt nordul, sudul, estul și vestul.' }, s: { obiecte: STIM } },

  // Soarele, sursă de lumină și căldură
  { cap: 2, c: 'B', poza: 'arata', t: 'Soarele este o stea: o sferă uriașă de gaze foarte fierbinți, care produce singură lumină și căldură. Corpurile care produc lumină se numesc corpuri luminoase: Soarele, stelele, focul, becul aprins. Luna, o carte sau un copac sunt corpuri luminate: le vedem doar când cade lumină pe ele.', s: { obiecte: LUMINOS } },
  { c: 'B', q: { text: 'Care dintre acestea este un corp luminos?', var: ['Soarele', 'Luna', 'planeta Marte'], corect: 'Soarele', bine: 'Corect! Soarele produce singur lumină. Luna și Marte sunt doar luminate de el.', rau: 'Luna și Marte nu au lumina lor: sunt corpuri luminate. Corpul luminos este Soarele.' }, s: { obiecte: LUMINOS } },
  { c: 'B', poza: 'arata', t: 'Lumina și căldura Soarelui țin viața pe Pământ. Plantele își fac hrana în frunze, cu ajutorul luminii, și hrănesc apoi animalele. Căldura evaporă apa, din care se fac norii și ploaia. Aerul încălzit urcă și așa se naște vântul. Fără Soare, Pământul ar fi întunecat, înghețat și fără viață.', s: { obiecte: VIATA } },
  { c: 'C', poza: 'gandeste', t: 'Dacă Soarele e uriaș, de ce pe cer pare mic, cât o minge?' },
  { c: 'B', poza: 'arata', t: 'Pentru că e foarte departe: la cam o sută cincizeci de milioane de kilometri. Chiar și lumina, cel mai rapid lucru din lume, ajunge la noi abia în cam opt minute.', s: { obiecte: [ob('dp', '☀️', 'cam 150 de milioane de km', 312, 130, 90), et('dl', 'lumina ajunge la noi în cam 8 minute', 312, 290, '#fde68a', 20)] } },
  { c: 'B', q: { text: 'Ce s-ar întâmpla cu plantele fără lumina Soarelui?', var: ['nu și-ar mai putea face hrana', 'ar crește mai repede', 'nu s-ar schimba nimic'], corect: 'nu și-ar mai putea face hrana', bine: 'Bravo! Plantele au nevoie de lumină ca să-și facă hrana în frunze.', rau: 'Plantele își fac hrana doar cu ajutorul luminii. Fără Soare, nu și-ar mai putea face hrana.' }, s: { obiecte: VIATA } },
  { c: 'B', poza: 'arata', t: 'Lumina Soarelui e atât de puternică încât ne poate răni ochii pentru totdeauna. Nu ne uităm niciodată direct la Soare. Vara, în mijlocul zilei, ne ferim și pielea: purtăm pălărie, ne dăm cu cremă de protecție solară, bem apă și stăm la umbră.', s: { obiecte: SIGUR } },

  // Mișcarea de rotație
  { cap: 3, c: 'B', poza: 'arata', t: 'Pământul face două mișcări în același timp. Prima se numește rotație. Pământul se rotește în jurul axei sale, o linie închipuită care trece prin Polul Nord și prin Polul Sud. Se rotește mereu de la vest spre est.', s: { obiecte: AXA } },
  { c: 'B', poza: 'arata', t: 'O rotație completă durează cam douăzeci și patru de ore: o zi întreagă, cu zi și noapte.', s: { obiecte: cu(AXA, 'a3', { lumina: true }) } },
  { c: 'B', q: { text: 'Prin ce puncte trece axa Pământului?', var: ['prin cei doi poli', 'prin România și Japonia', 'prin Soare'], corect: 'prin cei doi poli', bine: 'Corect! Axa este o linie închipuită care trece prin Polul Nord și prin Polul Sud.', rau: 'Axa nu trece prin Soare. Ea este linia închipuită dintre Polul Nord și Polul Sud.' }, s: { obiecte: AXA } },
  { c: 'B', q: { text: 'Cât durează o rotație completă a Pământului?', var: ['cam douăzeci și patru de ore', 'un an', 'o lună'], corect: 'cam douăzeci și patru de ore', bine: 'Corect! O rotație înseamnă o zi întreagă, cu zi și noapte.', rau: 'Un an durează ocolul Soarelui. Rotația în jurul axei durează cam douăzeci și patru de ore.' }, s: { obiecte: AXA } },

  // Ziua și noaptea
  { cap: 4, c: 'B', poza: 'arata', t: 'Facem modelul cu lanterna și globul, cu un adult, într-o cameră întunecată. Lanterna luminează doar jumătatea globului dinspre ea: acolo este zi. Pe cealaltă jumătate, în umbră, este noapte.', s: { obiecte: MODEL({ x: 300, y: 140, lumina: true }, JUMATATI) } },
  { c: 'C', poza: 'gandeste', t: 'Lipesc o steluță pe România și rotesc globul încet, de la vest spre est. Steluța trece din lumină în umbră, apoi iar în lumină!' },
  { c: 'B', poza: 'arata', t: 'Exact! Când steluța intră în lumină, la noi răsare Soarele. Când stă chiar în fața lanternei, este amiază. Când intră în umbră, Soarele apune, iar în mijlocul umbrei este miezul nopții.', s: { obiecte: MODEL({ x: 300, y: 140 }, MOMENTE) } },
  { c: 'B', q: { text: 'Steluța stă în mijlocul umbrei, în partea opusă lanternei. Ce moment al zilei este acolo?', var: ['miezul nopții', 'amiaza', 'răsăritul'], corect: 'miezul nopții', bine: 'Bravo! Partea opusă Soarelui este în mijlocul nopții.', rau: 'În fața lanternei este amiază. În partea opusă, în mijlocul umbrei, este miezul nopții.' }, s: { obiecte: MODEL({ x: 420, y: 140 }, MOMENTE) } },
  { c: 'B', poza: 'arata', t: 'Pentru că Pământul se rotește de la vest spre est, dimineața Soarele ne apare la est, urcă pe cer până la amiază și seara apune la vest. De aceea estul se mai numește răsărit, iar vestul, apus. Soarele doar pare că se plimbă pe cer: de fapt, ne rotim noi.', s: { obiecte: DRUM_SOARE } },
  { c: 'B', poza: 'arata', t: 'Pe Pământ nu e zi peste tot în același timp. Când noi plecăm dimineața la școală, în America este încă noapte, iar în Japonia este deja după-amiază.', s: { obiecte: LUME } },
  { c: 'B', q: { text: 'De ce nu este zi peste tot pe Pământ în același timp?', var: ['Soarele luminează doar o jumătate', 'Soarele se stinge noaptea', 'norii acoperă Soarele'], corect: 'Soarele luminează doar o jumătate', bine: 'Bravo! Doar jumătatea dinspre Soare are zi. Cealaltă jumătate are noapte.', rau: 'Soarele nu se stinge niciodată. El luminează doar jumătatea Pământului dinspre el: acolo e zi.' }, s: { obiecte: LUME } },
  { c: 'B', q: { text: 'În ce parte a cerului apune Soarele?', var: ['la vest', 'la est', 'la nord'], corect: 'la vest', bine: 'Corect! Soarele răsare la est și apune la vest.', rau: 'La est răsare Soarele. Seara, el apune la vest, numit și apus.' }, s: { obiecte: DRUM_SOARE } },

  // Mișcarea de revoluție
  { cap: 5, c: 'B', poza: 'arata', t: 'A doua mișcare este revoluția. Pământul se învârte în jurul Soarelui pe o orbită, un drum care seamănă mult cu un cerc. Pe acest drum, Pământul parcurge cam treizeci de kilometri în fiecare secundă.', s: { obiecte: REVOLUTIE } },
  { c: 'B', poza: 'arata', t: 'Un ocol complet durează trei sute șaizeci și cinci de zile și un sfert: acesta este un an. În model, purtăm globul încet pe un cerc mare în jurul lanternei și, în tot acest timp, îl rotim. Într-un an, globul se rotește de cam trei sute șaizeci și cinci de ori.', s: { obiecte: MODEL_AN } },
  { c: 'B', q: { text: 'Ce mișcare a Pământului durează un an?', var: ['revoluția', 'rotația'], corect: 'revoluția', bine: 'Corect! Revoluția, ocolul complet în jurul Soarelui, durează un an.', rau: 'Rotația durează o zi. Ocolul în jurul Soarelui, adică revoluția, durează un an.' }, s: { obiecte: REVOLUTIE } },
  { c: 'B', poza: 'arata', t: 'Calendarul are trei sute șaizeci și cinci de zile, așa că sfertul de zi rămâne deoparte în fiecare an. După patru ani, patru sferturi fac o zi întreagă. Atunci adăugăm o zi, douăzeci și nouă februarie, iar anul se numește an bisect.', s: { obiecte: [ob('cal', '📅', 'anul bisect', 312, 80, 90)], ...CRETA_BISECT } },
  { c: 'B', q: { text: 'Câte zile are un an bisect?', var: [366, 365, 364], corect: 366, bine: 'Bravo! Un an bisect are trei sute șaizeci și șase de zile, cu o zi în plus: douăzeci și nouă februarie.', rau: 'Un an obișnuit are trei sute șaizeci și cinci de zile. Anul bisect are o zi în plus: trei sute șaizeci și șase.' } },

  // Orientarea după Soare
  { cap: 6, c: 'B', poza: 'arata', t: 'Soarele ne ajută să ne orientăm. La noi, dimineața Soarele este spre est, la amiază este spre sud, iar seara spre vest. La amiază, umbra noastră e cea mai scurtă și arată spre nord.', s: { obiecte: ORIENTARE, creta: [] } },
  { c: 'B', q: { text: 'Este amiază. Spre ce punct cardinal arată umbra ta?', var: ['spre nord', 'spre sud', 'spre est'], corect: 'spre nord', bine: 'Corect! La amiază Soarele e la sud, așa că umbra cade spre nord.', rau: 'La amiază Soarele e spre sud, iar umbra cade în partea opusă: spre nord.' }, s: { obiecte: ORIENTARE } },
  { c: 'B', poza: 'arata', t: 'Putem face un ceas cu umbră. Înfigem un băț drept în pământ, într-un loc însorit, și la fiecare oră punem o pietricică la vârful umbrei. Umbra se mută pe rând, pentru că Pământul se rotește. La amiază, ea este cea mai scurtă.', s: { obiecte: UMBRA } },
  { c: 'B', q: { text: 'Când este cea mai scurtă umbra bățului?', var: ['la amiază', 'dimineața', 'seara'], corect: 'la amiază', bine: 'Corect! La amiază Soarele e cel mai sus pe cer, iar umbra e cea mai scurtă.', rau: 'Dimineața și seara Soarele e jos, iar umbrele sunt lungi. La amiază Soarele e sus și umbra e cea mai scurtă.' }, s: { obiecte: UMBRA } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: nu încurca rotația cu revoluția. Gândește-te că rotația începe la fel ca roata, care se învârte pe loc. O zi înseamnă o rotație, nu o revoluție.', s: { obiecte: ROATA } },
  { c: 'B', q: { text: 'Ana spune: „Pământul face o revoluție în fiecare zi.” Are dreptate?', rostit: 'Ana spune: Pământul face o revoluție în fiecare zi. Are dreptate?', var: ['nu, face o rotație', 'da, are dreptate'], corect: 'nu, face o rotație', bine: 'Bravo! În fiecare zi, Pământul face o rotație. O revoluție durează un an.', rau: 'Ana a încurcat mișcările. În fiecare zi Pământul face o rotație, iar o revoluție durează un an.' }, s: { obiecte: ROATA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Soarele e cel mai sus la amiază, dar cel mai cald e de obicei după-amiaza. Solul și aerul se încălzesc treptat, ca o oală pusă pe foc. Iar cel mai frig e chiar înainte de răsărit, după o noapte întreagă fără Soare.', s: { obiecte: CALD } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: ochelarii de soare obișnuiți nu ne apără ochii dacă privim direct la Soare. Nici binoclul, nici lupa. La o eclipsă de Soare privim doar cu ochelari speciali de eclipsă, cu un adult, sau privim imaginea Soarelui proiectată pe o foaie.', s: { obiecte: ECLIPSA } },
  { c: 'B', q: { text: 'Poți privi direct la Soare prin ochelari de soare obișnuiți?', var: ['nu, niciodată', 'da, oricât', 'da, câteva minute'], corect: 'nu, niciodată', bine: 'Corect! Ochelarii de soare obișnuiți nu ne apără ochii de lumina Soarelui privit direct.', rau: 'Ochelarii de soare obișnuiți nu sunt de ajuns. Nu privim niciodată direct la Soare.' }, s: { obiecte: ECLIPSA } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Completăm un tabel cu cele două mișcări. Pentru fiecare: în jurul a ce se face, cât durează și ce ne dă.', s: { obiecte: TABEL(false), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Rotația se face în jurul axei, durează cam douăzeci și patru de ore și ne dă ziua și noaptea. Revoluția se face în jurul Soarelui, durează trei sute șaizeci și cinci de zile și un sfert și ne dă anul.', s: { obiecte: TABEL(true) } },
  { c: 'B', poza: 'arata', t: 'Perfect! Și încă o aplicație. Pentru că Pământul se rotește de la vest spre est, locurile din est intră primele în lumină. În aceeași zi, la Constanța, Soarele răsare cu cam o jumătate de oră mai devreme decât la Timișoara.', s: { obiecte: TARA } },
  { c: 'B', q: { text: 'În care oraș răsare Soarele mai devreme?', var: ['la Constanța', 'la Timișoara'], corect: 'la Constanța', bine: 'Bravo! Constanța e mai la est, iar locurile din est intră primele în lumină.', rau: 'Pământul se rotește de la vest spre est, deci locurile din est intră primele în lumină. Constanța e în estul țării.' }, s: { obiecte: TARA } },
  { c: 'C', poza: 'bucuros', t: 'Deci în fiecare zi mă rotesc o dată cu Pământul, iar de la o zi de naștere la următoarea, Pământul face un ocol întreg în jurul Soarelui!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Soarele este o stea: corp luminos, sursă de lumină și căldură.', 'Rotația: în jurul axei, de la vest spre est, cam o zi.', 'Rotația ne dă ziua și noaptea: jumătatea luminată are zi.', 'Soarele răsare la est și apune la vest.', 'Revoluția: în jurul Soarelui, 365 de zile și un sfert, un an.', 'Anul bisect, o dată la patru ani, are 366 de zile.', 'La amiază Soarele e la sud, iar umbra arată nordul.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['corp luminos: produce singur lumină', 'corp luminat: e văzut când cade lumină pe el', 'axă: linia închipuită dintre cei doi poli', 'rotație: învârtirea Pământului în jurul axei', 'revoluție: drumul Pământului în jurul Soarelui', 'an bisect: anul cu 366 de zile'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Soarele este o stea, un corp luminos: o sursă de lumină și de căldură pentru Pământ.',
    'Fără lumina și căldura Soarelui nu ar exista viață: plantele nu și-ar face hrana, apa nu s-ar evapora.',
    'Rotația: Pământul se învârte în jurul axei sale, de la vest spre est, în cam 24 de ore. Ea ne dă ziua și noaptea.',
    'Jumătatea Pământului dinspre Soare are zi, cealaltă are noapte. Soarele răsare la est și apune la vest.',
    'Revoluția: Pământul se învârte în jurul Soarelui, pe orbită, în 365 de zile și un sfert (un an).',
    'O dată la 4 ani avem un an bisect, cu 366 de zile (29 februarie).',
    'La amiază Soarele este spre sud, iar umbra noastră arată spre nord.',
    'Nu privim niciodată direct la Soare, nici prin ochelari de soare obișnuiți.',
  ],
  cuvinte: [
    { cuvant: 'corp luminos', sens: 'corp care produce singur lumină (Soarele, focul)' },
    { cuvant: 'corp luminat', sens: 'corp care se vede doar când cade lumină pe el (Luna)' },
    { cuvant: 'axă', sens: 'linia închipuită care trece prin Polul Nord și Polul Sud' },
    { cuvant: 'rotație', sens: 'mișcarea Pământului în jurul axei sale' },
    { cuvant: 'revoluție', sens: 'mișcarea Pământului în jurul Soarelui' },
    { cuvant: 'an bisect', sens: 'an cu 366 de zile, o dată la 4 ani' },
  ],
  intrebari: [
    { q: 'Ce mișcare a Pământului ne dă ziua și noaptea?', r: 'Rotația, în jurul axei, în cam 24 de ore.' },
    { q: 'Cât durează revoluția Pământului?', r: '365 de zile și un sfert, adică un an.' },
    { q: 'În ce parte răsare Soarele și în ce parte apune?', r: 'Răsare la est și apune la vest.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Rotația: în jurul axei, cam o zi, ziua și noaptea. Revoluția: în jurul Soarelui, un an. Soarele este un corp luminos.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Care corp ceresc ne dă lumină și căldură?', null, 'Soarele', ['Luna', 'Marte'], 'Soarele este o stea: produce singur lumină și căldură.'),
    e('Cum se numește mișcarea Pământului în jurul axei?', null, 'rotație', ['revoluție', 'orbită'], 'Rotația este învârtirea Pământului în jurul axei sale.'),
    e('În ce parte a cerului răsare Soarele?', null, 'la est', ['la vest', 'la sud'], 'Estul se mai numește și răsărit.'),
    e('Ce fel de corp este Luna?', null, 'corp luminat', ['corp luminos'], 'Luna nu are lumina ei: o luminează Soarele.'),
    // mediu
    e('În ce sens se rotește Pământul?', null, 'de la vest spre est', ['de la est spre vest', 'de la nord spre sud'], 'De aceea Soarele ne apare dimineața la est.'),
    e('Cât durează revoluția Pământului?', null, 'un an', ['o zi', 'o săptămână'], 'Un ocol complet în jurul Soarelui durează trei sute șaizeci și cinci de zile și un sfert.'),
    e('Ce moment al zilei este când locul nostru intră în umbră?', null, 'apusul', ['răsăritul', 'amiaza'], 'Când intrăm în partea din umbră a Pământului, Soarele apune.'),
    e('Care dintre acești ani este bisect?', null, 2028, [2026, 2027], 'Anii bisecți vin o dată la patru ani: două mii douăzeci și patru, apoi două mii douăzeci și opt.'),
    e('Câte zile are februarie într-un an bisect?', null, 29, [28, 30], 'În anul bisect, ziua în plus se adaugă la februarie.'),
    e('Când este de obicei cel mai frig, într-o zi senină?', null, 'înainte de răsărit', ['la amiază', 'după-amiaza'], 'După o noapte întreagă fără Soare, solul și aerul sunt cele mai reci.'),
    // de gândire
    e('La amiază, umbra copacului arată spre nord. Unde e Soarele?', null, 'spre sud', ['spre nord', 'spre vest'], 'Umbra cade în partea opusă Soarelui. Dacă arată spre nord, Soarele e spre sud.'),
    e('De ce răsare Soarele la Constanța înaintea Timișoarei?', null, 'Constanța e mai la est', ['Constanța e lângă mare', 'Timișoara e mai mare'], 'Pământul se rotește de la vest spre est, așa că locurile din est intră primele în lumină.'),
    e('Câte rotații face Pământul în 4 ani, cu tot cu anul bisect?', 'Câte rotații face Pământul în patru ani, cu tot cu anul bisect?', 1461, [1460, 1465], 'Trei ani au câte trei sute șaizeci și cinci de zile, iar anul bisect are trei sute șaizeci și șase.'),
    e('La noi răsare Soarele. Ce este în partea opusă a Pământului?', null, 'seară, apune Soarele', ['tot dimineață', 'amiază'], 'Când un loc intră în lumină, locul din partea opusă a globului intră în umbră: acolo Soarele apune.'),
  ];
}
