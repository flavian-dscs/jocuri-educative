// Geografie, clasa a IV-a (varianta Integrală): Carpații — toată lecția de la școală, spusă concis.
// Ce știm deja: treptele de relief și culorile hărții; cuvintele muntelui (altitudine, vârf, versant, creastă, vale,
// depresiune). Arcul carpatic (aproape o treime din țară, continuă în alte țări), cele trei grupe și limitele lor.
// Carpații Orientali (cei mai lungi; Maramureșului și Bucovinei, Moldo-Transilvani, Curburii; Rodnei, Pietrosul Rodnei
// 2 303 m, Ceahlău; vulcani stinși: Călimani, Harghita, lacul Sfânta Ana; Lacul Roșu; ape minerale; depresiuni).
// Carpații Meridionali (cei mai înalți; Bucegi, Făgăraș, Parâng, Retezat; Moldoveanu 2 544 m, Negoiu, Omu; lacuri glaciare
// Bâlea, Bucura; Retezat, primul parc național; Valea Oltului, Valea Jiului). Carpații Occidentali (cei mai joși; Munții
// Banatului, Poiana Ruscă, Apuseni: vârful Bihor 1 849 m, peșteri, aur; Defileul Dunării, Porțile de Fier). Clima, apele,
// etajele de vegetație, animalele ocrotite; oamenii: așezări, resurse, activități, turism, excursia în siguranță.
// Exersăm și capcane. Varianta De bază: cl4-geografie-carpatii. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-carpatii-integral', baza: 'cl4-geografie-carpatii', titlu: 'Carpații', icon: '🏔️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-carpatii'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Arcul carpatic', 'Carpații Orientali', 'Carpații Meridionali', 'Carpații Occidentali', 'Clima, apele, plantele, animalele', 'Oamenii și munții', 'Exersăm și capcane', 'Fișa lecției'];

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
const hartaImg = ({ carpati = true, lum = [] }) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${HW} ${HH}">`
  + `<path d="${cale(MAREA)}Z" fill="#60a5fa"/><path d="${cale(GRANITA)}Z" fill="#bbf7d0" stroke="#fff8dc" stroke-width="4" stroke-linejoin="round"/>`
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
const DEPR = [pe('d1', 'Depr. Maramureșului', 23.9, 47.72, '#fef3c7', 13), pe('d2', 'Depr. Dornelor', 25.2, 47.3, '#fef3c7', 13), pe('d3', 'Depr. Ciucului', 26.55, 46.35, '#fef3c7', 13), pe('d4', 'Depr. Brașovului', 25.55, 45.78, '#fef3c7', 13)];
const MOLDOVEANU = punct('vf', '🏔️', 'Moldoveanu 2 544 m', 24.74, 45.6, 28);
const RETEZAT = punct('ret', '💧', 'Retezat: lacuri glaciare', 22.9, 45.38, 24);
const JIU = pe('jiu', 'Valea Jiului: cărbune', 23.4, 45.05, '#fef3c7', 13);
const OLT = pe('olt', 'Valea Oltului', 24.3, 45.1, '#bfdbfe', 13);
const PESTERA = punct('pes', '🦇', 'Apuseni: peșteri', 22.65, 46.55, 26);
const BIHOR = punct('bih', '⛰️', 'Bihor 1 849 m', 22.75, 46.05, 22);
const CAZANE = punct('caz', '🌊', 'Defileul Dunării', 22.1, 44.62, 24, '#bfdbfe');

const START = [ob('s1', '🏔️', '', 312, 150, 140), et('s2', 'Carpații', 312, 290, '#fde68a', 28)];
const TREPTE = [et('t1', '🟫 munții: treapta cea mai înaltă', 312, 70, '#fed7aa', 21), et('t2', '🟨 dealurile și podișurile', 312, 140, '#fef3c7', 21), et('t3', '🟩 câmpiile: treapta cea mai joasă', 312, 210, '#bbf7d0', 21), ALB('t4', 'relieful coboară în trepte, ca un amfiteatru', 312, 290, 18)];
const MUNTE = [
  et('m1', 'ALTITUDINE: înălțimea față de nivelul mării', 312, 45, '#fde68a', 18),
  et('m2', 'VÂRF: cel mai înalt punct al muntelui', 312, 100, '#fffbea', 18),
  et('m3', 'VERSANT: coasta muntelui', 312, 155, '#fffbea', 18),
  et('m4', 'CREASTĂ: linia de vârfuri, sus', 312, 210, '#fffbea', 18),
  et('m5', 'VALE: locul jos pe unde curge un râu', 312, 265, '#fffbea', 18),
  et('m6', 'DEPRESIUNE: loc mai jos, înconjurat de munți', 312, 320, '#bbf7d0', 18),
];
const NUME = [et('n1', 'ORIENTAL = estic', 312, 70, '#fed7aa', 24), et('n2', 'MERIDIONAL = sudic', 312, 140, '#fed7aa', 24), et('n3', 'OCCIDENTAL = vestic', 312, 210, '#fed7aa', 24), ALB('n4', 'despărțiți de Valea Prahovei și culoarul Timiș – Cerna', 312, 290, 17)];
const GR_OR = [et('o0', 'Carpații Orientali: trei grupe', 312, 60, '#fed7aa', 22), et('o1', 'Carpații Maramureșului și Bucovinei', 312, 130, '#fffbea', 19), et('o2', 'Carpații Moldo-Transilvani', 312, 190, '#fffbea', 19), et('o3', 'Carpații Curburii', 312, 250, '#fffbea', 19), ALB('o4', 'cei mai lungi', 312, 315, 20)];
const VULCANI = [ob('v1', '🌋', 'Călimani, Harghita: vulcani stinși', 112, 120, 70), ob('v2', '💧', 'lacul Sfânta Ana: în crater', 312, 120, 70), ob('v3', '🪨', 'Lacul Roșu: baraj natural', 512, 120, 70), et('v4', 'izvoare de ape minerale, ca la Borsec', 312, 280, '#bfdbfe', 19)];
const GR_ME = [et('e0', 'Carpații Meridionali: cei mai înalți', 312, 60, '#fed7aa', 22), et('e1', 'Bucegi: vârful Omu, Babele, Sfinxul', 312, 125, '#fffbea', 19), et('e2', 'Făgăraș: Moldoveanu, Negoiu, lacul Bâlea', 312, 180, '#fffbea', 19), et('e3', 'Parâng', 312, 235, '#fffbea', 19), et('e4', 'Retezat: lacuri glaciare, lacul Bucura', 312, 290, '#fffbea', 19), ALB('e5', 'creste ascuțite, urme de ghețari', 312, 345, 18)];
const GHETARI = [ob('g1', '🧊', 'ghețari, demult', 112, 120, 70), ob('g2', '🕳️', 'căldări glaciare', 312, 120, 70), ob('g3', '💧', 'lacuri glaciare', 512, 120, 70), et('g4', 'Bucura: cel mai mare lac glaciar', 312, 260, '#bfdbfe', 19), et('g5', 'Retezat: primul parc național al țării', 312, 315, '#bbf7d0', 19)];
const GR_OC = [et('c0', 'Carpații Occidentali: cei mai joși', 312, 60, '#fed7aa', 22), et('c1', 'Munții Banatului', 312, 130, '#fffbea', 20), et('c2', 'Munții Poiana Ruscă', 312, 190, '#fffbea', 20), et('c3', 'Munții Apuseni', 312, 250, '#fffbea', 20), ALB('c4', 'despărțiți de multe văi largi', 312, 315, 19)];
const CLIMA = [ob('c1', '🌡️', 'cu cât urcăm, cu atât e mai frig', 112, 120, 70), ob('c2', '❄️', 'ierni lungi, multă zăpadă', 312, 120, 70), ob('c3', '🌧️', 'ploi multe, vânt pe creste', 512, 120, 70)];
const APE = [
  et('a0', 'Din Carpați izvorăsc multe râuri', 312, 45, '#bfdbfe', 21), et('a1', 'Mureșul, Oltul, Someșul, Jiul, Argeșul', 312, 95, '#fffbea', 18),
  et('a2', 'glaciare: Bucura, Bâlea', 160, 175, '#f8fafc', 17), et('a3', 'vulcanic: Sfânta Ana', 464, 175, '#f8fafc', 17),
  et('a4', 'baraj natural: Lacul Roșu', 160, 235, '#f8fafc', 17), et('a5', 'făcut de om: Vidraru', 464, 235, '#f8fafc', 17),
  ALB('a6', 'felurile lacurilor de munte', 312, 300, 18),
];
const ETAJE = [
  et('e4', '🌿 pajiști alpine', 312, 50, '#d9f99d', 19), et('e3', '🌲 jnepeni, tufe mici', 312, 105, '#bbf7d0', 19),
  et('e2', '🌲 păduri de brad și molid', 312, 160, '#86efac', 19), et('e1', '🌳 păduri de fag', 312, 215, '#4ade80', 19),
  ALB('e0', '⬆ etajele de vegetație, de jos în sus', 312, 290, 18),
];
const ANIMALE = [ob('urs', '🐻', 'urs brun', 90, 130, 62), ob('cerb', '🦌', 'cerb', 210, 130, 62), ob('capra', '🐐', 'capra neagră', 330, 130, 62), ob('ras', '🐈', 'râs', 440, 130, 62), ob('acv', '🦅', 'acvila de munte', 550, 130, 62), et('oc', 'multe sunt ocrotite de lege, în parcuri naționale', 312, 270, '#fef3c7', 18)];
const OAMENI = [ob('b1', '🪵', 'lemn', 90, 110, 58), ob('b2', '🐑', 'pășuni', 210, 110, 58), ob('b3', '💧', 'ape minerale', 330, 110, 58), ob('b4', '⚫', 'cărbune', 440, 110, 58), ob('b5', '🟡', 'aur', 550, 110, 58), et('b6', 'oamenii: mai ales în văi și depresiuni', 312, 240, '#fef3c7', 19), et('b7', 'sus, sate puține și risipite', 312, 295, '#f8fafc', 18)];
const ACTIV = [ob('j1', '🪚', 'prelucrarea lemnului', 112, 110, 64), ob('j2', '🐑', 'creșterea oilor și vacilor', 312, 110, 64), ob('j3', '⛷️', 'turism: Sinaia, Predeal', 512, 110, 64), et('j4', 'drumuri pe văi: Prahova, Olt, Jiu', 312, 250, '#bfdbfe', 19), et('j5', 'Transfăgărășanul trece peste Munții Făgăraș', 312, 305, '#fffbea', 18)];
const REGULI = [et('g1', '🥾 doar pe poteci marcate', 312, 60, '#bbf7d0', 19), et('g2', '👨‍👩‍👧 mereu cu un adult', 312, 115, '#bbf7d0', 19), et('g3', '🐻 nu hrănim și nu ne apropiem de urși', 312, 170, '#fecaca', 19), et('g4', '🗑️ gunoiul îl luăm înapoi cu noi', 312, 225, '#bbf7d0', 19), et('g5', '☁️ ne uităm la vreme înainte de plecare', 312, 280, '#bfdbfe', 19)];
const INALTIMI = [et('i1', 'Moldoveanu (Meridionali): 2 544 m', 312, 70, '#fed7aa', 21), et('i2', 'Pietrosul Rodnei (Orientali): 2 303 m', 312, 130, '#fef3c7', 21), et('i3', 'Bihor (Occidentali): 1 849 m', 312, 190, '#fef9c3', 21)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi parcurgem toată lecția despre munții Carpați: unde sunt, cum se împart, ce vârfuri, lacuri, plante și animale au și cum trăiesc oamenii acolo.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Îmi iau și eu o haină groasă? Am auzit că sus e frig.' },
  { c: 'B', poza: 'bucuros', t: 'Bună idee! Pornim de jos, de la ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Relieful României are trei trepte mari: munții, cea mai înaltă, apoi dealurile și podișurile, iar jos, câmpiile. Pe harta fizică, munții sunt maro, dealurile galbene, câmpiile verzi. Relieful coboară în trepte de la munți spre margini, ca un amfiteatru.', s: { obiecte: TREPTE } },
  { c: 'B', q: { text: 'Care este treapta cea mai înaltă de relief?', var: ['munții', 'dealurile', 'câmpiile'], corect: 'munții', bine: 'Corect! Munții Carpați sunt treapta cea mai înaltă.', rau: 'Câmpiile sunt cele mai joase, dealurile sunt la mijloc. Munții sunt treapta cea mai înaltă.' }, s: { obiecte: TREPTE } },
  { c: 'B', poza: 'arata', t: 'Câteva cuvinte de geograf. Altitudinea este înălțimea față de nivelul mării. Vârful este punctul cel mai înalt, versantul este coasta muntelui, iar creasta este linia de vârfuri. Valea e locul jos pe unde curge un râu. Depresiunea este un loc mai jos, înconjurat de munți sau dealuri.', s: { obiecte: MUNTE } },
  { c: 'B', q: { text: 'Ce este o depresiune?', var: ['un loc mai jos, înconjurat de munți', 'cel mai înalt vârf', 'coasta unui munte'], corect: 'un loc mai jos, înconjurat de munți', bine: 'Bravo! Depresiunile sunt adăpostite între munți.', rau: 'Coasta muntelui e versantul, iar punctul cel mai înalt e vârful. Depresiunea e un loc mai jos, înconjurat de munți.' }, s: { obiecte: cu(MUNTE, 'm6', { lumina: true }) } },

  // Arcul carpatic
  { cap: 2, c: 'B', poza: 'arata', t: 'Carpații străbat România în formă de arc, de aceea spunem arcul carpatic. Ocupă aproape o treime din suprafața țării. Lanțul lor continuă și în alte țări, ca Ucraina, Polonia și Slovacia, dar cea mai mare parte e la noi.', s: { obiecte: [harta()] } },
  { c: 'B', poza: 'arata', t: 'Carpații din România au trei grupe. Numele arată unde sunt: orientali înseamnă estici, meridionali înseamnă sudici, iar occidentali înseamnă vestici. Grupele sunt despărțite de Valea Prahovei și de culoarul Timiș – Cerna.', s: { obiecte: NUME } },
  { c: 'B', q: { text: 'Ce înseamnă „meridional”?', var: ['sudic', 'estic', 'vestic'], corect: 'sudic', bine: 'Corect! Carpații Meridionali sunt în sudul arcului.', rau: 'Oriental înseamnă estic, occidental înseamnă vestic. Meridional înseamnă sudic.' }, s: { obiecte: NUME } },
  { c: 'B', q: { text: 'Cât din suprafața României ocupă Carpații?', var: ['aproape o treime', 'aproape toată țara', 'cât un oraș'], corect: 'aproape o treime', bine: 'Bravo! Restul țării are dealuri, podișuri și câmpii.', rau: 'Carpații ocupă aproape o treime din suprafața țării. Restul sunt dealuri, podișuri și câmpii.' }, s: { obiecte: [harta()] } },

  // Carpații Orientali
  { cap: 3, c: 'B', poza: 'arata', t: 'Carpații Orientali țin de la granița de nord până la Valea Prahovei. Sunt cei mai lungi și au trei grupe: Carpații Maramureșului și Bucovinei, Carpații Moldo-Transilvani și Carpații Curburii, acolo unde arcul se curbează.', s: { obiecte: GR_OR } },
  { c: 'B', poza: 'arata', t: 'În nord sunt Munții Rodnei, cu vârful Pietrosul Rodnei, de două mii trei sute trei metri, cel mai înalt din Carpații Orientali. Tot în Carpații Orientali se află și muntele Ceahlău.', s: { obiecte: [harta({ lum: ['or'] }), ET_OR, PRAHOVA, ...RODNA] } },
  { c: 'B', poza: 'arata', t: 'Munții Călimani și Harghita sunt munți vulcanici, cu vulcani stinși de foarte multă vreme. În craterul unuia s-a format lacul Sfânta Ana. Lacul Roșu s-a format altfel: o bucată de munte s-a prăbușit și a oprit un pârâu. Aici sunt și izvoare de ape minerale, ca la Borsec.', s: { obiecte: VULCANI } },
  { c: 'B', poza: 'arata', t: 'Între acești munți sunt multe depresiuni: a Maramureșului, a Dornelor, a Ciucului și a Brașovului. Acolo sunt sate și orașe.', s: { obiecte: [harta({ lum: ['or'] }), ...DEPR] } },
  { c: 'B', q: { text: 'Care este cel mai înalt vârf din Carpații Orientali?', var: ['Pietrosul Rodnei', 'Moldoveanu', 'Omu'], corect: 'Pietrosul Rodnei', bine: 'Corect! Pietrosul Rodnei, în Munții Rodnei.', rau: 'Moldoveanu și Omu sunt în Carpații Meridionali. În Orientali, cel mai înalt e Pietrosul Rodnei.' }, s: { obiecte: [harta({ lum: ['or'] }), ...RODNA] } },
  { c: 'B', q: { text: 'Cum s-a format lacul Sfânta Ana?', var: ['în craterul unui vulcan stins', 'dintr-un baraj făcut de oameni', 'din apa mării'], corect: 'în craterul unui vulcan stins', bine: 'Bravo! Apa ploilor s-a adunat în craterul unui vulcan stins.', rau: 'Lacul Sfânta Ana stă în craterul unui vulcan stins din Carpații Orientali.' }, s: { obiecte: [harta({ lum: ['or'] }), ...ANA] } },

  // Carpații Meridionali
  { cap: 4, c: 'B', poza: 'arata', t: 'Carpații Meridionali țin de la Valea Prahovei până la culoarul Timiș – Cerna. Sunt cei mai înalți, cu creste ascuțite. Grupele principale sunt Bucegi, Făgăraș, Parâng și Retezat.', s: { obiecte: GR_ME } },
  { c: 'B', poza: 'arata', t: 'În Munții Făgăraș este vârful Moldoveanu, cel mai înalt din țară: două mii cinci sute patruzeci și patru de metri. Aproape de el e vârful Negoiu. În Munții Bucegi sunt vârful Omu și stâncile Babele și Sfinxul, sculptate de vânt și de ploi.', s: { obiecte: [harta({ lum: ['me'] }), ET_ME, PRAHOVA, TC, ...MOLDOVEANU] } },
  { c: 'B', poza: 'arata', t: 'Demult, pe vârfuri erau ghețari. Ei au săpat gropi, numite căldări glaciare, în care azi sunt lacuri glaciare: Bâlea în Făgăraș și Bucura în Retezat, cel mai mare lac glaciar din țară. Retezatul a fost primul parc național al României.', s: { obiecte: GHETARI } },
  { c: 'B', poza: 'arata', t: 'Râul Olt taie munții și își face drum spre sud, pe Valea Oltului. Pe Valea Jiului, în Depresiunea Petroșani, se scoate cărbune.', s: { obiecte: [harta({ lum: ['me'] }), ET_ME, OLT, JIU, ...RETEZAT] } },
  { c: 'B', q: { text: 'În ce munți se află vârful Moldoveanu, cel mai înalt din țară?', var: ['Munții Făgăraș', 'Munții Apuseni', 'Munții Rodnei'], corect: 'Munții Făgăraș', bine: 'Corect! În Munții Făgăraș, din Carpații Meridionali.', rau: 'Apusenii sunt în vest, iar Munții Rodnei în nord. Moldoveanu este în Munții Făgăraș.' }, s: { obiecte: [harta({ lum: ['me'] }), ...MOLDOVEANU] } },
  { c: 'B', q: { text: 'Ce fel de lacuri sunt Bucura și Bâlea?', var: ['lacuri glaciare', 'lacuri vulcanice', 'lacuri făcute de oameni'], corect: 'lacuri glaciare', bine: 'Bravo! Ele stau în căldări săpate demult de ghețari.', rau: 'Bucura și Bâlea stau în căldări săpate de ghețari: sunt lacuri glaciare.' }, s: { obiecte: GHETARI } },

  // Carpații Occidentali
  { cap: 5, c: 'B', poza: 'arata', t: 'Carpații Occidentali țin de la Dunăre până la Valea Someșului. Sunt cei mai joși și sunt despărțiți de multe văi largi. Au trei grupe: Munții Banatului, Munții Poiana Ruscă și Munții Apuseni.', s: { obiecte: [harta({ lum: ['oc'] }), ET_OC, SOMES, TC] } },
  { c: 'B', poza: 'arata', t: 'În Munții Apuseni, cel mai înalt vârf este Bihor, de o mie opt sute patruzeci și nouă de metri. Apa a săpat aici multe peșteri, ca Peștera Urșilor și Ghețarul de la Scărișoara, o peșteră cu gheață foarte veche. Din Apuseni se scoate aur de foarte mult timp, iar satele urcă sus, pe munte.', s: { obiecte: [harta({ lum: ['oc'] }), ...PESTERA, ...BIHOR] } },
  { c: 'B', poza: 'arata', t: 'În sud, Dunărea trece printre munți, prin Defileul Dunării, unde sunt și Cazanele. Aici s-a construit barajul și hidrocentrala de la Porțile de Fier.', s: { obiecte: [harta({ lum: ['oc'] }), ET_OC, ...CAZANE] } },
  { c: 'B', q: { text: 'Ce munți sunt cunoscuți pentru peșterile lor?', var: ['Munții Apuseni', 'Munții Făgăraș', 'Munții Călimani'], corect: 'Munții Apuseni', bine: 'Corect! Peștera Urșilor și Ghețarul de la Scărișoara sunt în Apuseni.', rau: 'Făgărașul are cele mai înalte vârfuri, iar Călimanii sunt vulcanici. Peșterile sunt mai ales în Apuseni.' }, s: { obiecte: [harta({ lum: ['oc'] }), ...PESTERA] } },
  { c: 'B', q: { text: 'Pe unde trece Dunărea printre munți?', var: ['prin Defileul Dunării', 'prin Valea Prahovei', 'prin Delta Dunării'], corect: 'prin Defileul Dunării', bine: 'Bravo! În Defileul Dunării sunt Cazanele și Porțile de Fier.', rau: 'Delta este la vărsare, la mare. Printre munți, Dunărea trece prin Defileul Dunării.' }, s: { obiecte: [harta(), ...CAZANE] } },

  // Clima, apele, plantele, animalele
  { cap: 6, c: 'B', poza: 'arata', t: 'Cu cât urcăm mai sus, cu atât e mai frig. La munte, iernile sunt lungi și cu multă zăpadă, ploile sunt mai dese decât la câmpie, iar pe creste bate vântul tare.', s: { obiecte: CLIMA } },
  { c: 'B', q: { text: 'Cum se schimbă temperatura când urcăm pe munte?', var: ['scade, e tot mai frig', 'crește, e tot mai cald', 'nu se schimbă'], corect: 'scade, e tot mai frig', bine: 'Corect! De aceea pe vârfuri zăpada stă mult timp.', rau: 'Cu cât urcăm mai sus, cu atât temperatura scade.' }, s: { obiecte: CLIMA } },
  { c: 'B', poza: 'arata', t: 'Din Carpați izvorăsc multe râuri: Mureșul, Oltul, Someșul, Jiul, Argeșul. Lacurile de munte sunt de mai multe feluri: glaciare, vulcanice, de baraj natural, dar și lacuri făcute de oameni, ca Vidraru, pe Argeș.', s: { obiecte: APE } },
  { c: 'B', poza: 'arata', t: 'Vegetația se schimbă în etaje. Jos sunt păduri de fag. Mai sus, păduri de brad și molid. Apoi jnepeni, tufe mici, iar sus de tot, pajiști alpine.', s: { obiecte: ETAJE } },
  { c: 'B', poza: 'arata', t: 'În păduri trăiesc ursul brun, cerbul, lupul și râsul. Pe stâncile înalte sare capra neagră, iar pe cer zboară acvila de munte. Multe sunt ocrotite de lege, mai ales în parcurile naționale.', s: { obiecte: ANIMALE } },
  { c: 'B', q: { text: 'Care etaj de vegetație este cel mai sus pe munte?', var: ['pajiștile alpine', 'pădurile de fag', 'pădurile de brad'], corect: 'pajiștile alpine', bine: 'Bravo! Sus de tot e prea frig pentru copaci.', rau: 'Pădurile sunt mai jos. Sus de tot, unde copacii nu mai cresc, sunt pajiștile alpine.' }, s: { obiecte: ETAJE } },
  { c: 'B', q: { text: 'Ce animal ocrotit sare pe stâncile cele mai înalte?', var: ['capra neagră', 'pelicanul', 'delfinul'], corect: 'capra neagră', bine: 'Corect! Capra neagră este ocrotită de lege.', rau: 'Pelicanul trăiește în Delta Dunării, iar delfinul în mare. Pe stânci sare capra neagră.' }, s: { obiecte: cu(ANIMALE, 'capra', { lumina: true }) } },

  // Oamenii și munții
  { cap: 7, c: 'B', poza: 'arata', t: 'Oamenii locuiesc mai ales în văi și în depresiuni, unde e mai adăpost și mai cald. Sus, satele sunt puține și risipite. Munții ne dau lemn, pășuni, ape minerale, cărbune și aur.', s: { obiecte: OAMENI } },
  { c: 'B', poza: 'arata', t: 'Oamenii de la munte prelucrează lemnul și cresc oi și vaci. Drumurile și căile ferate trec pe văi: pe Valea Prahovei, a Oltului și a Jiului. Transfăgărășanul urcă peste Munții Făgăraș. Turiștii vin vara la drumeții și iarna la schi, în stațiuni ca Sinaia și Predeal.', s: { obiecte: ACTIV } },
  { c: 'C', poza: 'bucuros', t: 'Am fost la Sinaia iarna! Era zăpadă mare.' },
  { c: 'B', poza: 'arata', t: 'Pe munte respectăm reguli. Mergem doar pe poteci marcate și mereu cu un adult. Ne uităm la vreme înainte de plecare. Nu hrănim urșii și nu ne apropiem de ei. Gunoiul îl luăm înapoi cu noi.', s: { obiecte: REGULI } },
  { c: 'B', q: { text: 'De ce locuiesc oamenii mai ales în depresiunile dintre munți?', var: ['sunt mai joase, mai adăpostite și mai calde', 'acolo nu plouă niciodată', 'acolo sunt cele mai înalte vârfuri'], corect: 'sunt mai joase, mai adăpostite și mai calde', bine: 'Bravo! În depresiuni e loc pentru case, grădini și drumuri.', rau: 'Pe vârfuri e frig și bate vântul. Depresiunile sunt mai joase, mai adăpostite și mai calde.' }, s: { obiecte: OAMENI } },
  { c: 'B', q: { text: 'De ce nu dăm mâncare urșilor?', var: ['se obișnuiesc cu oamenii și devin periculoși', 'nu le e foame niciodată', 'urșii nu mănâncă nimic'], corect: 'se obișnuiesc cu oamenii și devin periculoși', bine: 'Corect! Un urs hrănit vine iar și iar lângă case și drumuri.', rau: 'Urșii își găsesc singuri hrana. Dacă îi hrănim, se obișnuiesc cu oamenii și devin periculoși.' }, s: { obiecte: cu(REGULI, 'g3', { lumina: true }) } },

  // Exersăm și capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Citim harta împreună. Munții care vin dinspre nord și se termină la Valea Prahovei: în ce parte a țării sunt?', s: { obiecte: [harta({ lum: ['or'] }), PRAHOVA] } },
  { c: 'C', poza: 'gandeste', t: 'În est! Deci sunt Carpații Orientali, pentru că oriental înseamnă estic.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Acum comparăm cele mai înalte vârfuri ale celor trei grupe.', s: { obiecte: INALTIMI } },
  { c: 'B', q: { text: 'Cu câți metri este mai înalt Moldoveanu (2 544 m) decât Pietrosul Rodnei (2 303 m)?', rostit: 'Cu câți metri este mai înalt Moldoveanu, de două mii cinci sute patruzeci și patru de metri, decât Pietrosul Rodnei, de două mii trei sute trei metri?', var: [241, 341, 251], corect: 241, bine: 'Corect! Două mii cinci sute patruzeci și patru minus două mii trei sute trei fac două sute patruzeci și unu.', rau: 'Scădem înălțimea mai mică din cea mai mare: rezultatul este două sute patruzeci și unu de metri.' }, s: { obiecte: cu(INALTIMI, ['i1', 'i2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum capcanele. Vârful Moldoveanu nu e în Moldova! E în Munții Făgăraș, în Carpații Meridionali. Iar vulcanii din Carpații Orientali sunt stinși: nu erup și nu sunt periculoși.', s: { obiecte: [harta({ lum: ['me'] }), ...MOLDOVEANU, pe('mo', 'Moldova: în est', 27.2, 47.0, '#fecaca', 15)] } },
  { c: 'B', poza: 'arata', t: 'Și Carpații nu sunt un singur munte, ci un lanț întreg, cu multe grupe de munți, fiecare cu numele lui: Rodnei, Călimani, Bucegi, Făgăraș, Retezat, Apuseni și mulți alții.', s: { obiecte: [et('l1', 'Rodnei', 120, 90, '#fed7aa', 20), et('l2', 'Călimani', 312, 90, '#fed7aa', 20), et('l3', 'Bucegi', 504, 90, '#fed7aa', 20), et('l4', 'Făgăraș', 120, 170, '#fed7aa', 20), et('l5', 'Retezat', 312, 170, '#fed7aa', 20), et('l6', 'Apuseni', 504, 170, '#fed7aa', 20), et('l7', 'toți: munții Carpați', 312, 270, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'Care afirmație este adevărată?', var: ['Carpații Occidentali sunt cei mai joși', 'Vârful Moldoveanu este în Moldova', 'Vulcanii din Carpați erup des'], corect: 'Carpații Occidentali sunt cei mai joși', bine: 'Bravo! Ai ocolit capcanele.', rau: 'Moldoveanu este în Munții Făgăraș, iar vulcanii noștri sunt stinși. Adevărat este că Occidentalii sunt cei mai joși.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre Carpați.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Arcul carpatic: aproape o treime din țară, treapta cea mai înaltă.', 'Orientali: de la nord la Valea Prahovei; cei mai lungi; Pietrosul Rodnei 2 303 m; vulcani stinși.', 'Meridionali: de la Prahova la Timiș – Cerna; cei mai înalți; Moldoveanu 2 544 m; lacuri glaciare.', 'Occidentali: de la Dunăre la Valea Someșului; cei mai joși; Apuseni: peșteri, aur.', 'Sus e mai frig; etaje: fag, brad și molid, jnepeni, pajiști alpine.', 'Urs, cerb, râs, capra neagră: multe ocrotite de lege.', 'Oamenii: în văi și depresiuni; lemn, pășuni, ape minerale, turism.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['altitudine: înălțimea față de nivelul mării', 'versant: coasta muntelui', 'creastă: linia de vârfuri', 'depresiune: loc mai jos, înconjurat de munți', 'lac glaciar: lac rămas de la ghețari', 'oriental, meridional, occidental: estic, sudic, vestic'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Carpații formează un arc (arcul carpatic), ocupă aproape o treime din România și sunt treapta cea mai înaltă de relief.',
    'Carpații Orientali: de la granița de nord până la Valea Prahovei; cei mai lungi; vârful Pietrosul Rodnei (2 303 m); vulcani stinși (Călimani, Harghita), lacul Sfânta Ana.',
    'Carpații Meridionali: de la Valea Prahovei la culoarul Timiș – Cerna; cei mai înalți; vârful Moldoveanu (2 544 m), în Munții Făgăraș; lacuri glaciare (Bâlea, Bucura).',
    'Carpații Occidentali: de la Dunăre la Valea Someșului; cei mai joși; Munții Apuseni, cu peșteri și aur; vârful Bihor (1 849 m); Defileul Dunării.',
    'Cu cât urcăm, cu atât e mai frig. Etajele de vegetație: păduri de fag, păduri de brad și molid, jnepeni, pajiști alpine.',
    'Animale: ursul brun, cerbul, lupul, râsul, capra neagră, acvila de munte; multe sunt ocrotite de lege.',
    'Oamenii locuiesc mai ales în văi și depresiuni. Resurse: lemn, pășuni, ape minerale, cărbune, aur. Activități: prelucrarea lemnului, creșterea animalelor, turismul.',
  ],
  cuvinte: [
    { cuvant: 'altitudine', sens: 'înălțimea unui loc față de nivelul mării' },
    { cuvant: 'versant', sens: 'coasta muntelui' },
    { cuvant: 'creastă', sens: 'linia de vârfuri, sus pe munte' },
    { cuvant: 'depresiune', sens: 'loc mai jos, înconjurat de munți sau dealuri' },
    { cuvant: 'lac glaciar', sens: 'lac format într-o groapă săpată demult de un ghețar' },
    { cuvant: 'oriental / meridional / occidental', sens: 'estic / sudic / vestic' },
  ],
  intrebari: [
    { q: 'Care sunt cele trei grupe ale Carpaților din România?', r: 'Carpații Orientali, Carpații Meridionali și Carpații Occidentali.' },
    { q: 'Care este cel mai înalt vârf din România și unde se află?', r: 'Vârful Moldoveanu (2 544 m), în Munții Făgăraș, din Carpații Meridionali.' },
    { q: 'Unde locuiesc mai ales oamenii la munte și de ce?', r: 'În văi și depresiuni, pentru că sunt mai joase, mai adăpostite și mai calde.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Orientali: estici, cei mai lungi. Meridionali: sudici, cei mai înalți. Occidentali: vestici, cei mai joși.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce formă au Carpații pe harta României?', null, 'de arc', ['de linie dreaptă', 'de pătrat'], 'Spunem arcul carpatic.'),
    e('Cel mai înalt vârf din România este:', null, 'Moldoveanu', ['Pietrosul Rodnei', 'Omu'], 'Vârful Moldoveanu, din Munții Făgăraș.'),
    e('Ce înseamnă „occidental”?', null, 'vestic', ['estic', 'sudic'], 'Occidental înseamnă vestic, iar oriental înseamnă estic.'),
    e('Cum se numește coasta unui munte?', null, 'versant', ['creastă', 'depresiune'], 'Versantul este coasta muntelui. Creasta e linia de vârfuri.'),
    // mediu
    e('Carpații Orientali se termină în sud la:', null, 'Valea Prahovei', ['Marea Neagră', 'Valea Someșului'], 'De la Valea Prahovei încep Carpații Meridionali.'),
    e('Munții Călimani și Harghita sunt munți:', null, 'vulcanici', ['glaciari', 'de câmpie'], 'Sunt munți vulcanici, cu vulcani stinși de foarte multă vreme.'),
    e('Cum s-au format lacurile Bucura și Bâlea?', null, 'în căldări săpate de ghețari', ['în craterul unui vulcan', 'în spatele unui baraj de beton'], 'Sunt lacuri glaciare, în căldări săpate demult de ghețari.'),
    e('Munții Apuseni fac parte din:', null, 'Carpații Occidentali', ['Carpații Meridionali', 'Carpații Orientali'], 'Apusenii sunt în vest, iar vestul înseamnă occidental.'),
    e('Care etaj de vegetație e cel mai sus pe munte?', null, 'pajiștile alpine', ['pădurile de fag', 'pădurile de brad'], 'Sus de tot e prea frig pentru copaci: acolo sunt pajiștile alpine.'),
    e('Ce resursă se scoate din Valea Jiului?', null, 'cărbune', ['sare', 'petrol din mare'], 'În Depresiunea Petroșani, pe Valea Jiului, se scoate cărbune.'),
    // de gândire
    e('Vârful Bihor are 1 849 m, iar Moldoveanu 2 544 m. Cu cât e mai înalt Moldoveanu?', 'Vârful Bihor are o mie opt sute patruzeci și nouă de metri, iar Moldoveanu, două mii cinci sute patruzeci și patru. Cu cât e mai înalt Moldoveanu?', 695, [705, 795], 'Scădem: două mii cinci sute patruzeci și patru minus o mie opt sute patruzeci și nouă.'),
    e('Ce grupă a Carpaților se află între Valea Prahovei și culoarul Timiș – Cerna?', null, 'Carpații Meridionali', ['Carpații Orientali', 'Carpații Occidentali'], 'Orientalii se termină la Prahova, iar Occidentalii încep la Timiș – Cerna.'),
    e('Vârful Moldoveanu se află:', null, 'în Munții Făgăraș', ['în Moldova', 'în Munții Apuseni'], 'Atenție la nume! Vârful e în Carpații Meridionali, în Munții Făgăraș.'),
    e('De ce sunt multe drumuri și căi ferate pe văile Prahovei și Oltului?', null, 'văile sunt treceri prin munți', ['acolo sunt cele mai înalte vârfuri', 'acolo nu crește nimic'], 'Văile sunt locuri joase, pe unde se poate trece ușor dintr-o parte în alta a munților.'),
  ];
}
