// Geografie, clasa a IV-a (varianta Completă): Carpații, pe larg. Arcul carpatic (aproape o treime din țară, treapta cea mai
// înaltă, continuă și în alte țări); numele grupelor (oriental = estic, meridional = sudic, occidental = vestic). Carpații
// Orientali (nord – Valea Prahovei; cei mai lungi; Munții Rodnei, Pietrosul Rodnei 2 303 m; vulcani stinși: Călimani,
// Harghita, lacul Sfânta Ana; Lacul Roșu), Meridionali (Prahova – Timiș–Cerna; cei mai înalți; Făgăraș: Moldoveanu
// 2 544 m, Negoiu; Bucegi: Omu, Babele, Sfinxul; Retezat: lacuri glaciare, primul parc național; Valea Oltului),
// Occidentali (Dunăre – Valea Someșului; cei mai joși; Munții Banatului, Poiana Ruscă, Apuseni: peșteri, Ghețarul
// Scărișoara, aur; Defileul Dunării). Etajele de vegetație, animalele ocrotite, resurse și activități, depresiunile.
// Exersăm: harta și compararea înălțimilor. Capcane: Moldoveanu nu e în Moldova, vulcanii sunt stinși, Carpații nu sunt un
// singur munte. Aplicăm: o excursie la munte, în siguranță. Varianta De bază: cl4-geografie-carpatii. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-carpatii-complet', baza: 'cl4-geografie-carpatii', titlu: 'Carpații', icon: '🏔️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-carpatii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const ALB = (k, w, x, y, m = 18) => ({ k, w, x, y, m, c: '#ffffff' });

// Harta schematică a României (contur simplificat, nu la scară exactă): hp transformă longitudinea și latitudinea
// într-un punct pe desen, pt într-un punct pe tablă (harta stă cu centrul în (312, HY) și are lățimea HM).
const HW = 610, HH = 420, HM = 440, HY = 185;
const hp = (lon, lat) => [Math.round((lon - 20) * 58), Math.round((48.45 - lat) * 83.5)];
const cale = (pts) => pts.map(([a, b], i) => `${i ? 'L' : 'M'}${hp(a, b).join(' ')}`).join('');
const GRANITA = [[20.26, 46.12], [20.75, 46.17], [21.1, 46.25], [21.25, 46.42], [21.2, 46.75], [21.47, 46.95], [21.7, 47.05], [21.94, 47.36], [22, 47.52], [22.27, 47.73], [22.6, 47.78], [22.9, 47.95], [23.2, 48.08], [23.5, 47.98], [24, 47.96], [24.6, 47.95], [24.95, 47.73], [25.2, 47.85], [25.6, 47.93], [26, 47.98], [26.3, 48.1], [26.62, 48.26], [27, 48.1], [27.4, 47.7], [27.8, 47.3], [28.1, 46.95], [28.25, 46.5], [28.12, 46], [28.2, 45.47], [28.47, 45.3], [28.9, 45.4], [29.3, 45.44], [29.7, 45.25], [29.66, 45.12], [29.6, 44.85], [29.1, 44.75], [28.9, 44.5], [28.7, 44.3], [28.65, 44.17], [28.6, 43.95], [28.58, 43.74], [28, 43.85], [27.6, 43.98], [27.27, 44.12], [26.6, 44.05], [25.97, 43.88], [25.36, 43.63], [24.87, 43.75], [24.1, 43.7], [23.5, 43.83], [22.88, 43.99], [22.68, 44.22], [22.5, 44.48], [22.68, 44.62], [22.45, 44.7], [22, 44.64], [21.4, 44.78], [21.36, 44.9], [21.55, 45.15], [21, 45.38], [20.78, 45.52], [20.6, 45.78]];
const MAREA = [[28.58, 43.74], [28.6, 43.95], [28.65, 44.17], [28.7, 44.3], [28.9, 44.5], [29.1, 44.75], [29.6, 44.85], [29.66, 45.12], [29.7, 45.25], [30.15, 45.2], [30.45, 44.6], [30.35, 43.95], [29.7, 43.55], [28.55, 43.6]];
const DUNAREA = [[21.4, 44.78], [22, 44.64], [22.45, 44.7], [22.68, 44.62], [22.5, 44.48], [22.68, 44.22], [22.88, 43.99], [23.5, 43.83], [24.1, 43.7], [24.87, 43.75], [25.36, 43.63], [25.97, 43.88], [26.6, 44.05], [27.27, 44.12], [27.75, 44.2], [28.03, 44.34], [27.95, 44.7], [27.95, 45.1], [27.97, 45.27], [28.05, 45.42], [28.2, 45.47], [28.47, 45.3], [28.8, 45.18]];
const HBRATE = [[[28.8, 45.18], [28.9, 45.4], [29.3, 45.44], [29.7, 45.25]], [[28.8, 45.18], [29.2, 45.17], [29.66, 45.15]], [[28.8, 45.18], [29.1, 45], [29.6, 44.88]]];
const CARPATI = {
  or: [[24.4, 47.75], [25, 47.5], [25.5, 47.15], [25.8, 46.75], [26, 46.3], [26.3, 45.9], [26.2, 45.6], [25.6, 45.42]],
  me: [[25.6, 45.42], [25, 45.45], [24.3, 45.55], [23.5, 45.45], [22.9, 45.3], [22.45, 45.15]],
  oc: [[21.9, 44.9], [22.1, 45.3], [22.5, 45.75], [22.7, 46.25], [22.9, 46.6], [23.1, 47]],
};
// pete: [lon, lat, rx, ry, culoare] – zone colorate (câmpii, podișuri, o regiune)
const hartaImg = ({ carpati = true, lum = [], pete = [] }) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${HW} ${HH}">`
  + `<path d="${cale(MAREA)}Z" fill="#60a5fa"/><path d="${cale(GRANITA)}Z" fill="#bbf7d0" stroke="#fff8dc" stroke-width="4" stroke-linejoin="round"/>`
  + pete.map(([lon, lat, rx, ry, c]) => { const [x, y] = hp(lon, lat); return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="0.85"/>`; }).join('')
  + (carpati ? Object.entries(CARPATI).map(([k, p]) => `<path d="${cale(p)}" fill="none" stroke="${lum.includes(k) ? '#f97316' : '#92400e'}" stroke-width="${lum.includes(k) ? 26 : 20}" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>`).join('') : '')
  + `<path d="${cale(DUNAREA)}" fill="none" stroke="#2563eb" stroke-width="6" stroke-linejoin="round"/>${HBRATE.map((b) => `<path d="${cale(b)}" fill="none" stroke="#2563eb" stroke-width="4"/>`).join('')}</svg>`)}`;
const harta = (o = {}) => ({ k: 'harta', img: hartaImg(o), x: 312, y: HY, m: HM, h: Math.round((HM * HH) / HW) });
const pt = (lon, lat) => { const [x, y] = hp(lon, lat); return [Math.round(312 - HM / 2 + (x * HM) / HW), Math.round(HY - (HM * HH) / HW / 2 + (y * HM) / HW)]; };
const pe = (k, w, lon, lat, bg = '#fffbea', m = 16) => { const [x, y] = pt(lon, lat); return et(k, w, x, y, bg, m); };
// un semn pe hartă (emoji), cu eticheta într-o căsuță dedesubt (textul alb nu s-ar vedea pe hartă)
const punct = (k, e, l, lon, lat, m = 30, bg = '#fffbea') => { const [x, y] = pt(lon, lat); return [{ k, e, x, y, m }, ...(l ? [et(`${k}-l`, l, x, y + Math.round(m / 2) + 13, bg, 14)] : [])]; };

const ET_OR = pe('eor', 'Carpații Orientali', 26.9, 46.6, '#fed7aa');
const ET_ME = pe('eme', 'Carpații Meridionali', 24.2, 44.55, '#fed7aa');
const ET_OC = pe('eoc', 'Carpații Occidentali', 21.5, 47.25, '#fed7aa');
const PRAHOVA = pe('pra', 'Valea Prahovei', 26.3, 45.2, '#bfdbfe', 14);
const SOMES = pe('som', 'Valea Someșului', 23.4, 47.35, '#bfdbfe', 14);
const TC = pe('tc', 'Timiș – Cerna', 21.6, 45.15, '#bfdbfe', 14);
const RODNA = punct('rod', '⛰️', 'Pietrosul Rodnei 2 303 m', 24.65, 47.6, 26);
const ANA = punct('ana', '🌋', 'lacul Sfânta Ana', 25.9, 46.13, 26);
const MOLDOVEANU = punct('vf', '🏔️', 'Moldoveanu 2 544 m', 24.74, 45.6, 28);
const RETEZAT = punct('ret', '💧', 'Retezat', 22.9, 45.38, 24);
const PESTERA = punct('pes', '🦇', 'peșteri', 22.65, 46.55, 26);
const CAZANE = punct('caz', '🌊', 'Defileul Dunării', 22.1, 44.62, 24, '#bfdbfe');
const NUME = [et('n1', 'ORIENTAL = estic', 312, 90, '#fed7aa', 24), et('n2', 'MERIDIONAL = sudic', 312, 160, '#fed7aa', 24), et('n3', 'OCCIDENTAL = vestic', 312, 230, '#fed7aa', 24), ALB('n4', 'numele arată în ce parte a arcului sunt', 312, 300)];
const ETAJE = [
  et('e4', '🌿 pajiști alpine', 312, 60, '#d9f99d', 19), et('e3', '🌲 jnepeni, tufe mici', 312, 115, '#bbf7d0', 19),
  et('e2', '🌲 păduri de brad și molid', 312, 170, '#86efac', 19), et('e1', '🌳 păduri de fag și stejar', 312, 225, '#4ade80', 19),
  ALB('e0', '⬆ cu cât urcăm, cu atât e mai frig', 312, 295, 18),
];
const ANIMALE = [ob('urs', '🐻', 'urs brun', 90, 140, 62), ob('cerb', '🦌', 'cerb', 210, 140, 62), ob('capra', '🐐', 'capra neagră', 330, 140, 62), ob('ras', '🐈', 'râs', 440, 140, 62), ob('acv', '🦅', 'acvila de munte', 550, 140, 62), et('oc', 'multe sunt ocrotite de lege', 312, 260, '#fef3c7', 20)];
const BOGATII = [ob('b1', '🪵', 'lemn', 90, 110, 58), ob('b2', '🐑', 'pășuni', 210, 110, 58), ob('b3', '💧', 'ape minerale', 330, 110, 58), ob('b4', '⚫', 'cărbune', 440, 110, 58), ob('b5', '🟡', 'aur', 550, 110, 58), et('b6', 'oamenii: în văi și depresiuni', 312, 230, '#fef3c7', 19), et('b7', 'Valea Prahovei, Valea Oltului: drumuri prin munți', 312, 285, '#bfdbfe', 17)];
const INALTIMI = [et('i1', 'Moldoveanu: 2 544 m', 312, 70, '#fed7aa', 22), et('i2', 'Pietrosul Rodnei: 2 303 m', 312, 130, '#fef3c7', 22), et('i3', 'vârful Bihor, Apuseni: 1 849 m', 312, 190, '#fef9c3', 22)];
const RUCSAC = [ob('r1', '🧥', 'haină groasă', 90, 120, 60), ob('r2', '🥾', 'bocanci', 210, 120, 60), ob('r3', '💧', 'apă', 330, 120, 60), ob('r4', '🗺️', 'hartă', 440, 120, 60), ob('r5', '🧢', 'șapcă', 550, 120, 60)];
const REGULI = [et('g1', '🥾 mergem doar pe poteci marcate', 312, 60, '#bbf7d0', 19), et('g2', '👨‍👩‍👧 mereu cu un adult', 312, 115, '#bbf7d0', 19), et('g3', '🐻 nu hrănim și nu ne apropiem de urși', 312, 170, '#fecaca', 19), et('g4', '🗑️ gunoiul îl ducem înapoi cu noi', 312, 225, '#bbf7d0', 19), et('g5', '☁️ ne uităm la vreme înainte de plecare', 312, 280, '#bfdbfe', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi facem o expediție pe cea mai înaltă treaptă de relief a țării: munții Carpați. Pornim de la nord, coborâm spre sud și ajungem în vest.', s: { obiecte: [ob('s1', '🏔️', '', 312, 160, 140)] } },
  { c: 'C', poza: 'gandeste', t: 'Pe harta din clasă, munții sunt colorați cu maro și au forma unei potcoave. De ce sunt tocmai în mijlocul țării?' },
  { c: 'B', poza: 'arata', t: 'Carpații străbat România în formă de arc, numit arcul carpatic. Ocupă aproape o treime din suprafața țării. Lanțul lor continuă și spre nord, în alte țări, dar cea mai mare parte se află la noi.', s: { obiecte: [harta()] } },
  { c: 'B', q: { text: 'Cât din suprafața României ocupă Carpații?', var: ['aproape o treime', 'aproape toată țara', 'foarte puțin, cât un oraș'], corect: 'aproape o treime', bine: 'Corect! Carpații ocupă aproape o treime din suprafața țării.', rau: 'Restul țării are dealuri, podișuri și câmpii. Carpații ocupă aproape o treime din suprafață.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Carpații din țara noastră au trei grupe. Numele lor arată în ce parte a arcului sunt: oriental înseamnă estic, meridional înseamnă sudic, iar occidental înseamnă vestic.', s: { obiecte: NUME } },
  { c: 'B', poza: 'arata', t: 'Carpații Orientali încep de la granița de nord și țin până la Valea Prahovei. Sunt cei mai lungi. În nord sunt Munții Rodnei, cu vârful Pietrosul Rodnei, de două mii trei sute trei metri, cel mai înalt din Carpații Orientali.', s: { obiecte: [harta({ lum: ['or'] }), ET_OR, PRAHOVA, ...RODNA] } },
  { c: 'B', poza: 'arata', t: 'Tot aici sunt munți vulcanici, ca Munții Călimani și Munții Harghita. Vulcanii lor s-au stins de foarte multă vreme. În craterul unuia s-a format lacul Sfânta Ana. Lacul Roșu s-a format altfel: o bucată de munte s-a prăbușit și a oprit apa unui pârâu.', s: { obiecte: [harta({ lum: ['or'] }), ET_OR, ...ANA] } },
  { c: 'B', q: { text: 'Cum s-a format lacul Sfânta Ana?', var: ['în craterul unui vulcan stins', 'dintr-un baraj construit de oameni', 'din apa mării'], corect: 'în craterul unui vulcan stins', bine: 'Bravo! Apa ploilor s-a adunat în craterul unui vulcan stins.', rau: 'Lacul Sfânta Ana stă în craterul unui vulcan stins din Carpații Orientali. Apa lui vine din ploi și din zăpezi.' } },
  { c: 'B', poza: 'arata', t: 'Carpații Meridionali țin de la Valea Prahovei până la culoarul Timiș – Cerna. Sunt cei mai înalți și au creste ascuțite. În Munții Făgăraș sunt vârful Moldoveanu, de două mii cinci sute patruzeci și patru de metri, cel mai înalt din țară, și vârful Negoiu.', s: { obiecte: [harta({ lum: ['me'] }), ET_ME, PRAHOVA, TC, ...MOLDOVEANU] } },
  { c: 'B', poza: 'arata', t: 'În Munții Bucegi, vântul și ploile au sculptat stâncile Babele și Sfinxul. În Munții Retezat sunt multe lacuri glaciare, rămase de pe vremea ghețarilor. Retezatul a fost primul parc național al țării. Râul Olt taie munții și își face drum spre sud.', s: { obiecte: [harta({ lum: ['me'] }), ET_ME, ...MOLDOVEANU, ...RETEZAT] } },
  { c: 'B', q: { text: 'În ce munți se află vârful Moldoveanu?', var: ['Munții Făgăraș', 'Munții Apuseni', 'Munții Rodnei'], corect: 'Munții Făgăraș', bine: 'Corect! Vârful Moldoveanu este în Munții Făgăraș, din Carpații Meridionali.', rau: 'Apusenii sunt în vest, iar Rodnei în nord. Vârful Moldoveanu este în Munții Făgăraș.' } },
  { c: 'B', poza: 'arata', t: 'Carpații Occidentali sunt între Dunăre și Valea Someșului. Sunt cei mai joși și sunt despărțiți de multe văi. Aici sunt Munții Banatului, Munții Poiana Ruscă și Munții Apuseni.', s: { obiecte: [harta({ lum: ['oc'] }), ET_OC, SOMES, TC] } },
  { c: 'B', poza: 'arata', t: 'Munții Apuseni au multe peșteri, ca Peștera Urșilor și Ghețarul de la Scărișoara, o peșteră cu gheață veche de mii de ani. Din Apuseni se scoate de foarte mult timp aur. În sud, Dunărea trece printre munți, prin Defileul Dunării.', s: { obiecte: [harta({ lum: ['oc'] }), ET_OC, ...PESTERA, ...CAZANE] } },
  { c: 'B', q: { text: 'Ce munți sunt cunoscuți pentru peșterile lor, ca Peștera Urșilor?', var: ['Munții Apuseni', 'Munții Făgăraș', 'Munții Călimani'], corect: 'Munții Apuseni', bine: 'Bravo! Munții Apuseni, din Carpații Occidentali, au multe peșteri.', rau: 'Făgărașul are cele mai înalte vârfuri, iar Călimanii sunt vulcanici. Peșterile sunt mai ales în Munții Apuseni.' } },
  { c: 'B', poza: 'arata', t: 'Cum urcăm pe munte, vegetația se schimbă în trepte, numite etaje. Jos sunt păduri de fag și stejar. Mai sus, păduri de brad și molid. Apoi jnepeni, tufe mici, iar sus de tot, pajiști alpine, cu iarbă și flori mărunte.', s: { obiecte: ETAJE } },
  { c: 'B', poza: 'arata', t: 'În pădurile Carpaților trăiesc ursul brun, cerbul, lupul și râsul. Pe stânci sare capra neagră, iar sus, pe cer, zboară acvila de munte. Multe dintre aceste animale sunt ocrotite de lege.', s: { obiecte: ANIMALE } },
  { c: 'B', poza: 'arata', t: 'Munții ne dau lemn, pășuni, ape minerale, cărbune și aur. Oamenii locuiesc mai ales în văi și în depresiuni, adică în zonele mai joase dintre munți. Pe văile Prahovei și Oltului trec drumuri și căi ferate care leagă cele două părți ale arcului.', s: { obiecte: BOGATII } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum citim harta împreună. Privește arcul: în ce parte a țării sunt munții care se termină la Valea Prahovei, venind dinspre nord?', s: { obiecte: [harta({ lum: ['or'] }), PRAHOVA] } },
  { c: 'C', poza: 'gandeste', t: 'Sunt în est. Deci sunt Carpații Orientali, pentru că oriental înseamnă estic!' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Acum comparăm înălțimile. Pe tablă sunt cele mai înalte vârfuri ale celor trei grupe. Cel mai înalt e în Meridionali, iar cel mai jos, în Occidentali.', s: { obiecte: INALTIMI } },
  { c: 'B', q: { text: 'Cu câți metri este mai înalt Moldoveanu (2 544 m) decât Pietrosul Rodnei (2 303 m)?', rostit: 'Cu câți metri este mai înalt Moldoveanu, de două mii cinci sute patruzeci și patru de metri, decât Pietrosul Rodnei, de două mii trei sute trei metri?', var: [241, 341, 251], corect: 241, bine: 'Corect! Două mii cinci sute patruzeci și patru minus două mii trei sute trei fac două sute patruzeci și unu de metri.', rau: 'Scădem înălțimea mai mică din cea mai mare: două mii cinci sute patruzeci și patru minus două mii trei sute trei fac două sute patruzeci și unu.' }, s: { obiecte: cu(INALTIMI, ['i1', 'i2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce grupă a Carpaților se află între Valea Prahovei și culoarul Timiș – Cerna?', var: ['Carpații Meridionali', 'Carpații Orientali', 'Carpații Occidentali'], corect: 'Carpații Meridionali', bine: 'Bravo! Între Prahova și Timiș – Cerna sunt Carpații Meridionali.', rau: 'Orientalii se termină la Prahova, iar Occidentalii încep la Timiș – Cerna. Între ele sunt Carpații Meridionali.' }, s: { obiecte: [harta(), PRAHOVA, TC] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: vârful Moldoveanu nu se află în Moldova! Numele îl poate păcăli pe oricine. El este în Munții Făgăraș, în Carpații Meridionali, la sud de Transilvania.', s: { obiecte: [harta({ lum: ['me'] }), ...MOLDOVEANU, pe('mo', 'Moldova: în est', 27.2, 47.0, '#fecaca', 15)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: vulcanii din Carpații Orientali sunt stinși. Nu erup și nu sunt periculoși. Din ei au rămas forma munților, craterele și izvoarele de ape minerale.', s: { obiecte: [ob('v1', '🌋', 'vulcan stins', 200, 150, 90), ob('v2', '💧', 'ape minerale', 424, 150, 90)] } },
  { c: 'B', q: { text: 'Vulcanii din Carpații Orientali:', var: ['sunt stinși de foarte multă vreme', 'erup în fiecare an', 'sunt sub mare'], corect: 'sunt stinși de foarte multă vreme', bine: 'Corect! Vulcanii noștri sunt stinși. Ne-au lăsat cratere și ape minerale.', rau: 'În România nu sunt vulcani activi. Vulcanii din Carpații Orientali s-au stins de foarte multă vreme.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Carpații nu sunt un singur munte. Sunt un lanț întreg, cu multe grupe de munți, fiecare cu numele lui: Rodnei, Călimani, Bucegi, Făgăraș, Retezat, Apuseni și mulți alții.', s: { obiecte: [et('l1', 'Rodnei', 120, 90, '#fed7aa', 20), et('l2', 'Călimani', 312, 90, '#fed7aa', 20), et('l3', 'Bucegi', 504, 90, '#fed7aa', 20), et('l4', 'Făgăraș', 120, 170, '#fed7aa', 20), et('l5', 'Retezat', 312, 170, '#fed7aa', 20), et('l6', 'Apuseni', 504, 170, '#fed7aa', 20), et('l7', 'toți: munții Carpați', 312, 270, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'Munții Bucegi și Munții Făgăraș sunt:', var: ['grupe de munți din Carpați', 'doi munți din afara țării', 'două câmpii'], corect: 'grupe de munți din Carpați', bine: 'Bravo! Amândouă sunt grupe de munți din Carpații Meridionali.', rau: 'Carpații au multe grupe de munți. Bucegi și Făgăraș sunt două dintre ele, în Carpații Meridionali.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum pregătim o excursie la munte. Chiar și vara, sus poate fi frig și poate ploua brusc. Ce punem în rucsac? Haine groase, bocanci, apă, o hartă și o șapcă pentru soare.', s: { obiecte: RUCSAC } },
  { c: 'B', poza: 'arata', t: 'Muntele are și reguli. Mergem doar pe poteci marcate și mereu cu un adult. Ne uităm la vreme înainte de plecare. Nu hrănim urșii și nu ne apropiem de ei. Gunoiul îl ducem înapoi cu noi.', s: { obiecte: REGULI } },
  { c: 'B', q: { text: 'De ce nu dăm mâncare urșilor?', var: ['se obișnuiesc cu oamenii și devin periculoși', 'pentru că nu le e foame niciodată', 'pentru că urșii nu mănâncă nimic'], corect: 'se obișnuiesc cu oamenii și devin periculoși', bine: 'Corect! Un urs hrănit de oameni vine iar și iar lângă case și drumuri. Asta e periculos pentru toți.', rau: 'Urșii își găsesc singuri hrana în pădure. Dacă îi hrănim, se obișnuiesc cu oamenii și devin periculoși.' }, s: { obiecte: cu(REGULI, 'g3', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Bunicii mei locuiesc lângă munți. Data viitoare îi întreb cum se numesc munții de acolo și îi caut pe hartă!' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Și tu poți căuta pe hartă cei mai apropiați munți de localitatea ta. Află în ce grupă a Carpaților sunt și care e cel mai înalt vârf al lor.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre Carpați.', s: { obiecte: [], card: { titlu: '⭐ Carpații', randuri: ['Arcul carpatic: aproape o treime din țară, treapta cea mai înaltă.', 'Orientali: de la nord la Valea Prahovei; cei mai lungi, vulcani stinși.', 'Meridionali: de la Prahova la Timiș – Cerna; cei mai înalți. Moldoveanu: 2 544 m.', 'Occidentali: de la Dunăre la Valea Someșului; cei mai joși, cu peșteri.', 'Păduri, pășuni, lemn, ape minerale, turism.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Orientali: estici, cei mai lungi. Meridionali: sudici, cei mai înalți. Occidentali: vestici, cei mai joși.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cel mai înalt vârf din România este:', null, 'Moldoveanu', ['Pietrosul Rodnei', 'Omu'], 'Vârful Moldoveanu, din Munții Făgăraș.'),
    b('Ce înseamnă „occidental”?', null, 'vestic', ['estic', 'sudic'], 'Occidental înseamnă vestic, iar oriental înseamnă estic.'),
    b('Ce formă au Carpații pe harta României?', null, 'de arc', ['de linie dreaptă', 'de pătrat'], 'Spunem arcul carpatic.'),
    // mediu
    e('Ce găsim în Munții Retezat?', null, 'lacuri glaciare', ['vulcani', 'deltă'], 'Lacurile glaciare au rămas de pe vremea ghețarilor.'),
    e('Carpații Orientali se termină în sud la:', null, 'Valea Prahovei', ['Marea Neagră', 'Valea Someșului'], 'De la Valea Prahovei încep Carpații Meridionali.'),
    e('Care etaj de vegetație e cel mai sus pe munte?', null, 'pajiștile alpine', ['pădurile de fag', 'pădurile de stejar'], 'Sus de tot e prea frig pentru copaci: acolo sunt pajiștile alpine.'),
    // de gândire
    e('Vârful Bihor are 1 849 m, iar Moldoveanu 2 544 m. Cu cât e mai înalt Moldoveanu?', 'Vârful Bihor are o mie opt sute patruzeci și nouă de metri, iar Moldoveanu, două mii cinci sute patruzeci și patru. Cu cât e mai înalt Moldoveanu?', 695, [705, 795], 'Scădem: două mii cinci sute patruzeci și patru minus o mie opt sute patruzeci și nouă.'),
    e('De ce locuiesc oamenii mai ales în depresiunile dintre munți?', null, 'sunt mai joase, mai adăpostite și mai calde', ['acolo nu plouă niciodată', 'acolo sunt cele mai înalte vârfuri'], 'Depresiunile sunt zonele joase dintre munți, ferite de vânt.'),
    e('Vârful Moldoveanu se află:', null, 'în Munții Făgăraș', ['în Moldova', 'în Delta Dunării'], 'Atenție la nume! Vârful e în Carpații Meridionali, în Munții Făgăraș.'),
  ];
}
