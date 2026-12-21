// Geografie, clasa a IV-a (varianta Integrală): Poziția României în Europa. Țările vecine și capitalele lor — toată lecția
// de la școală, spusă concis. Ce știm deja: punctele cardinale și intermediare, Europa – continentul nostru. România pe harta
// Europei (sud-estul Europei Centrale, la nord de Peninsula Balcanică; paralela de 45° și meridianul de 25°; la egală
// depărtare de Oceanul Atlantic și de Munții Ural; țară carpato-danubiano-pontică; mărime mijlocie). Granițele (frontiera;
// pe râuri – Prut, Dunăre, Tisa –, pe uscat, la mare; borne, puncte de trecere). Vecinii: Ucraina (nord și est), Republica
// Moldova (est, pe Prut), Bulgaria (sud, pe Dunăre și pe uscat), Serbia (sud-vest, pe Dunăre la Porțile de Fier și pe
// uscat), Ungaria (vest, pe uscat); Marea Neagră (sud-est). Capitalele: Kiev, Chișinău, Sofia, Belgrad, Budapesta; românii
// din țările vecine și minoritățile din România. Exersăm și capcane. Varianta De bază: cl4-geografie-romania-in-europa.
// Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-romania-in-europa-integral', baza: 'cl4-geografie-romania-in-europa', titlu: 'Poziția României în Europa. Țările vecine', icon: '🧭', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-romania-in-europa'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'România pe harta Europei', 'Granițele României', 'Vecinii din nord și est', 'Vecinii din sud și vest', 'Capitalele vecinilor', 'Exersăm și capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const ALB = (k, w, x, y, m = 18) => ({ k, w, x, y, m, c: '#ffffff' });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="start">${t}</text>`;

// Harta schematică a României (contur simplificat, nu la scară exactă): hp transformă longitudinea și latitudinea
// într-un punct pe desen, pt într-un punct pe tablă (harta stă cu centrul în (312, HY) și are lățimea HM).
const HW = 610, HH = 420, HM = 360, HY = 180;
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
// pete: [lon, lat, rx, ry, culoare] – zone colorate (câmpii, podișuri, o regiune); linii: [[puncte], culoare, grosime];
// zone: [[puncte], culoare] – o suprafață închisă (de exemplu, o regiune)
const hartaImg = ({ carpati = true, lum = [], pete = [], linii = [], zone = [] }) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${HW} ${HH}">`
  + `<path d="${cale(MAREA)}Z" fill="#60a5fa"/><path d="${cale(GRANITA)}Z" fill="#bbf7d0" stroke="#fff8dc" stroke-width="4" stroke-linejoin="round"/>`
  + zone.map(([p, c]) => `<path d="${cale(p)}Z" fill="${c}" opacity="0.8" stroke="#f97316" stroke-width="3" stroke-dasharray="8 5"/>`).join('')
  + pete.map(([lon, lat, rx, ry, c]) => { const [x, y] = hp(lon, lat); return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="0.85"/>`; }).join('')
  + linii.map(([p, c, g]) => `<path d="${cale(p)}" fill="none" stroke="${c}" stroke-width="${g}" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>`).join('')
  + (carpati ? Object.entries(CARPATI).map(([k, p]) => `<path d="${cale(p)}" fill="none" stroke="${lum.includes(k) ? '#f97316' : '#92400e'}" stroke-width="${lum.includes(k) ? 26 : 20}" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>`).join('') : '')
  + `<path d="${cale(DUNAREA)}" fill="none" stroke="#2563eb" stroke-width="6" stroke-linejoin="round"/>${HBRATE.map((b) => `<path d="${cale(b)}" fill="none" stroke="#2563eb" stroke-width="4"/>`).join('')}</svg>`)}`;
const harta = (o = {}) => ({ k: 'harta', img: hartaImg(o), x: 312, y: HY, m: HM, h: Math.round((HM * HH) / HW) });
const pt = (lon, lat) => { const [x, y] = hp(lon, lat); return [Math.round(312 - HM / 2 + (x * HM) / HW), Math.round(HY - (HM * HH) / HW / 2 + (y * HM) / HW)]; };
const pe = (k, w, lon, lat, bg = '#fffbea', m = 16) => { const [x, y] = pt(lon, lat); return et(k, w, x, y, bg, m); };
// un semn pe hartă (emoji), cu eticheta într-o căsuță dedesubt (textul alb nu s-ar vedea pe hartă)
const punct = (k, e, l, lon, lat, m = 30, bg = '#fffbea') => { const [x, y] = pt(lon, lat); return [{ k, e, x, y, m }, ...(l ? [et(`${k}-l`, l, x, y + Math.round(m / 2) + 13, bg, 14)] : [])]; };

const V = {
  ua: et('ua', 'Ucraina', 300, 40, '#fef3c7', 18), md: et('md', 'Republica Moldova', 545, 120, '#fef3c7', 16), ua2: et('ua2', 'Ucraina', 560, 205, '#fef3c7', 15),
  mn: et('mn', 'Marea Neagră', 550, 285, '#bfdbfe', 16), bg: et('bg', 'Bulgaria', 330, 330, '#fef3c7', 18), rs: et('rs', 'Serbia', 95, 290, '#fef3c7', 18), hu: et('hu', 'Ungaria', 85, 120, '#fef3c7', 18),
};
const VC = {
  ua: et('ua', 'Ucraina: Kiev', 300, 40, '#fef3c7', 18), md: et('md', 'R. Moldova: Chișinău', 535, 120, '#fef3c7', 15), ua2: et('ua2', 'Ucraina', 560, 205, '#fef3c7', 15),
  mn: et('mn', 'Marea Neagră', 550, 285, '#bfdbfe', 16), bg: et('bg', 'Bulgaria: Sofia', 330, 330, '#fef3c7', 18), rs: et('rs', 'Serbia: Belgrad', 95, 290, '#fef3c7', 16), hu: et('hu', 'Ungaria: Budapesta', 95, 120, '#fef3c7', 16),
};
const toti = (o, lum = []) => Object.values(o).map((x) => (lum.includes(x.k) ? { ...x, lumina: true, bg: '#fed7aa' } : x));
const HRO = (o = {}) => harta(o);
const ROM = pe('ro', 'ROMÂNIA', 24.6, 46.0, '#fecaca', 16);
const PRUT = [[26.62, 48.26], [27, 48.1], [27.4, 47.7], [27.8, 47.3], [28.1, 46.95], [28.25, 46.5], [28.12, 46], [28.2, 45.47]];
const SCARA = { k: 'scara', img: svg(`<line x1="60" y1="20" x2="60" y2="300" stroke="#fff8dc" stroke-width="5"/>${[[20, 'Polul Nord: 90°'], [160, 'România: 45°'], [300, 'Ecuatorul: 0°']].map(([y, t]) => `<circle cx="60" cy="${y}" r="9" fill="#fde68a"/>${txt(84, y + 6, t, 20)}`).join('')}`, 360, 320), x: 312, y: 180, m: 340, h: 302 };
const DEPARTE = [ob('d1', '🌊', 'țărmul Oceanului Atlantic', 100, 150, 70), ob('d2', '🇷🇴', 'România', 312, 150, 70), ob('d3', '⛰️', 'Munții Ural', 524, 150, 70), ALB('d4', '◀━━━━━━━━━ cam la fel de departe ━━━━━━━━━▶', 312, 260, 16)];

const TISA = [[22.9, 47.95], [23.2, 48.08], [23.5, 47.98], [24, 47.96]];
const DUN_RS = DUNAREA.slice(0, 6);
const DUN_BG = DUNAREA.slice(5, 14);
const RAURI = (lum = ['prut', 'dun', 'tisa', 'chilia']) => HRO({ linii: [
  ...(lum.includes('prut') ? [[PRUT, '#22d3ee', 9]] : []), ...(lum.includes('dun') ? [[DUN_RS, '#22d3ee', 9], [DUN_BG, '#22d3ee', 9]] : []),
  ...(lum.includes('tisa') ? [[TISA, '#22d3ee', 9]] : []), ...(lum.includes('chilia') ? [[HBRATE[0], '#22d3ee', 9]] : []),
] });
const START = [ob('s1', '🧭', '', 312, 150, 140), et('s2', 'România în Europa', 312, 290, '#fde68a', 26)];
const ROZA = [
  et('n', 'N', 312, 50, '#fecaca', 26), et('s', 'S', 312, 310, '#fef3c7', 26), et('e', 'E', 452, 180, '#fef3c7', 26), et('v', 'V', 172, 180, '#fef3c7', 26),
  et('ne', 'NE', 412, 85, '#f8fafc', 18), et('se', 'SE', 412, 275, '#f8fafc', 18), et('sv', 'SV', 212, 275, '#f8fafc', 18), et('nv', 'NV', 212, 85, '#f8fafc', 18),
  ob('c', '🧭', '', 312, 180, 70), ALB('t', 'pe hartă: nordul sus', 540, 330, 17),
];
const TREPTE = [et('a1', '🏡 localitatea mea', 312, 60, '#bbf7d0', 20), et('a2', '🇷🇴 România: o țară', 312, 130, '#fde68a', 20), et('a3', '🌍 Europa: un continent, cu multe țări', 312, 200, '#bfdbfe', 20), et('a4', '🌐 Terra: planeta', 312, 270, '#e9d5ff', 20)];
const POZ = [et('p1', 'EUROPA CENTRALĂ', 312, 60, '#fef3c7', 21), et('p2', '🇷🇴 România: în sud-estul ei', 400, 140, '#fecaca', 20), et('p3', 'Peninsula Balcanică: la sud', 312, 230, '#fef3c7', 19)];
const MERID = [et('m1', 'paralela de 45° nord', 312, 80, '#fde68a', 22), et('m2', 'meridianul de 25° est', 312, 150, '#fde68a', 22), et('m3', '➜ emisfera nordică și emisfera estică', 312, 230, '#bfdbfe', 19)];
const CDP = [ob('k1', '⛰️', 'Carpații', 140, 130, 80), ob('k2', '🌊', 'Dunărea', 312, 130, 80), ob('k3', '⚓', 'Marea Neagră (Pontul)', 484, 130, 80), et('k4', 'țară carpato-danubiano-pontică', 312, 280, '#fde68a', 22)];
const MARIME = [ob('z1', '🐘', 'țări mari: Franța, Spania', 140, 130, 70), ob('z2', '🇷🇴', 'România: ≈ 238 000 km²', 312, 130, 70), ob('z3', '🐭', 'țări mici: Luxemburg', 484, 130, 70), et('z4', 'România: o țară de mărime mijlocie', 312, 275, '#fde68a', 21)];
const FELURI = [et('g1', '💧 pe râuri: Prut, Dunăre, Tisa', 312, 70, '#bfdbfe', 21), et('g2', '🟫 pe uscat: marcată cu borne', 312, 145, '#fef3c7', 21), et('g3', '🌊 la mare: Marea Neagră', 312, 220, '#bfdbfe', 21), ALB('g4', 'granița = frontiera', 312, 295, 20)];
const TRECERE = [ob('b1', '🪧', 'borne: stâlpi de hotar', 140, 130, 76), ob('b2', '🛂', 'punct de trecere a frontierei', 312, 130, 76), ob('b3', '🌉', 'poduri peste Dunăre', 484, 130, 76), et('b4', 'Giurgiu – Ruse · Calafat – Vidin', 312, 280, '#fef3c7', 19)];
const PRIETENI = [et('r1', 'români trăiesc și în țările vecine', 312, 90, '#bbf7d0', 21), et('r2', 'în România trăiesc și maghiari, ucraineni, sârbi, bulgari', 312, 170, '#fef3c7', 16), ALB('r3', 'ne respectăm limba și obiceiurile', 312, 250, 19)];
const DRUM = (t) => [et('dr', t, 312, 90, '#fde68a', 21), ob('dq', '🚗', '', 312, 210, 80)];
const CAPCANE = [et('c1', 'Marea Neagră: NU e o țară vecină', 312, 70, '#fecaca', 20), et('c2', 'BUCUREȘTI ≠ BUDAPESTA', 312, 140, '#fecaca', 22), et('c3', 'regiunea Moldova ≠ Republica Moldova', 312, 210, '#fecaca', 20), et('c4', 'Ucraina: vecină în nord ȘI în est', 312, 280, '#fecaca', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi învățăm toată lecția despre locul României în Europa: unde se află țara noastră, pe unde trec granițele ei, care sunt vecinii și capitalele lor.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Când am plecat în vacanță, la graniță ne-am oprit și ni s-au verificat actele. Acolo se termina România?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Azi afli exact cum arată acele margini ale țării și cine e dincolo de ele.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne amintim punctele cardinale: nord, sud, est și vest. Între ele sunt punctele intermediare: nord-est, sud-est, sud-vest și nord-vest. Pe hartă, nordul este sus, sudul jos, estul în dreapta, vestul în stânga.', s: { obiecte: ROZA } },
  { c: 'B', q: { text: 'Pe hartă, în ce parte este estul?', var: ['în dreapta', 'în stânga', 'sus'], corect: 'în dreapta', bine: 'Corect! Estul e în dreapta, vestul în stânga.', rau: 'Sus e nordul, în stânga e vestul. Estul este în dreapta hărții.' }, s: { obiecte: cu(ROZA, 'e', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Localitatea ta este în România. România este o țară din Europa. Europa este un continent, o întindere uriașă de uscat cu multe țări. Iar Europa se află pe planeta Terra.', s: { obiecte: TREPTE } },

  // România pe harta Europei
  { cap: 2, c: 'B', poza: 'arata', t: 'România se află în sud-estul Europei Centrale, la nord de Peninsula Balcanică.', s: { obiecte: POZ } },
  { c: 'B', poza: 'arata', t: 'Prin România trece paralela de patruzeci și cinci de grade, la jumătatea drumului dintre Ecuator și Polul Nord. Tot prin țara noastră trece și meridianul de douăzeci și cinci de grade est. Deci România este în emisfera nordică și în emisfera estică.', s: { obiecte: MERID } },
  { c: 'B', poza: 'arata', t: 'Așezarea la jumătatea drumului dintre Ecuator și Pol ne dă o climă temperată, cu patru anotimpuri. Iar spre vest și spre est, România este cam la fel de departe de țărmul Oceanului Atlantic și de Munții Ural.', s: { obiecte: DEPARTE } },
  { c: 'B', q: { text: 'De ce are România o climă temperată, cu patru anotimpuri?', var: ['e la jumătatea drumului dintre Ecuator și Polul Nord', 'e chiar pe Ecuator', 'e lângă Polul Nord'], corect: 'e la jumătatea drumului dintre Ecuator și Polul Nord', bine: 'Bravo! Nu suntem nici în zona fierbinte, nici în cea înghețată.', rau: 'La Ecuator e cald tot anul, la Pol e frig tot anul. România e la jumătatea drumului, de aceea are patru anotimpuri.' }, s: { obiecte: [SCARA] } },
  { c: 'B', poza: 'arata', t: 'Spunem că România este o țară carpato-danubiano-pontică. Cuvântul cel lung ne amintește cele trei elemente importante ale ei: Carpații, Dunărea și Marea Neagră, numită în vechime Pontul Euxin.', s: { obiecte: CDP } },
  { c: 'B', q: { text: 'Ce înseamnă că România este o țară carpato-danubiano-pontică?', var: ['are Carpații, Dunărea și Marea Neagră', 'are trei capitale', 'are numai câmpii'], corect: 'are Carpații, Dunărea și Marea Neagră', bine: 'Corect! Carpații, Dunărea și Pontul, adică Marea Neagră.', rau: 'Cuvântul vine de la Carpați, de la Dunăre și de la Pont, vechiul nume al Mării Negre.' }, s: { obiecte: CDP } },
  { c: 'B', poza: 'arata', t: 'Ca mărime, România este o țară mijlocie a Europei: nu e printre cele mai mari, ca Franța sau Spania, dar nici printre cele mai mici, ca Luxemburg.', s: { obiecte: MARIME } },

  // Granițele României
  { cap: 3, c: 'B', poza: 'arata', t: 'Granița, numită și frontieră, este linia care desparte două țări. Granițele României trec pe râuri, pe uscat și la mare. Pe uscat, granița este marcată cu stâlpi de hotar, numiți borne.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Uită-te pe hartă: râurile de graniță sunt Prutul, la est, Dunărea, la sud, și Tisa, în nord, în Maramureș. Lângă Deltă, granița trece pe brațul Chilia al Dunării.', s: { obiecte: [RAURI(), ROM] } },
  { c: 'B', q: { text: 'Pe ce fluviu trece granița cu Serbia și cu Bulgaria?', var: ['Dunărea', 'Prutul', 'Oltul'], corect: 'Dunărea', bine: 'Corect! Dunărea desparte România de Serbia și de Bulgaria.', rau: 'Prutul e la est, iar Oltul curge prin țară. Spre Serbia și Bulgaria, granița trece pe Dunăre.' }, s: { obiecte: [RAURI(['dun']), ROM] } },
  { c: 'C', poza: 'gandeste', t: 'Și pe unde treci dintr-o țară în alta? Oriunde vrei?' },
  { c: 'B', poza: 'arata', t: 'Nu. Treci granița doar prin punctele de trecere a frontierei, unde se verifică actele. Peste Dunăre sunt și poduri spre Bulgaria: între Giurgiu și Ruse și între Calafat și Vidin.', s: { obiecte: TRECERE } },
  { c: 'B', q: { text: 'Cum se numesc stâlpii care marchează granița pe uscat?', var: ['borne', 'paralele', 'faruri'], corect: 'borne', bine: 'Bravo! Bornele arată pe unde trece granița.', rau: 'Paralelele sunt linii închipuite pe glob, iar farurile luminează marea. Stâlpii de hotar se numesc borne.' }, s: { obiecte: cu(TRECERE, 'b1', { lumina: true }) } },

  // Vecinii din nord și est
  { cap: 4, c: 'B', poza: 'arata', t: 'România are cinci țări vecine: Ucraina, Republica Moldova, Bulgaria, Serbia și Ungaria. La sud-est, țara este mărginită de Marea Neagră.', s: { obiecte: [HRO(), ROM, ...toti(V)] } },
  { c: 'B', poza: 'arata', t: 'La nord este Ucraina. Granița trece pe uscat și, o bucată, pe râul Tisa. Ucraina ne este vecină și la est, lângă Delta Dunării, unde granița trece pe brațul Chilia.', s: { obiecte: [RAURI(['tisa', 'chilia']), ROM, ...toti(V, ['ua', 'ua2'])] } },
  { c: 'B', poza: 'arata', t: 'La est este Republica Moldova. Granița trece pe râul Prut. Mulți dintre locuitorii ei vorbesc limba română, iar istoria lor este strâns legată de a noastră.', s: { obiecte: [RAURI(['prut']), ROM, ...toti(V, ['md'])] } },
  { c: 'B', q: { text: 'Pe ce râu trece granița cu Republica Moldova?', var: ['Prut', 'Tisa', 'Mureș'], corect: 'Prut', bine: 'Corect! Prutul desparte România de Republica Moldova.', rau: 'Tisa e în nord, la granița cu Ucraina, iar Mureșul curge prin țară. Granița cu Republica Moldova este pe Prut.' }, s: { obiecte: [RAURI(['prut']), ROM, ...toti(V, ['md'])] } },
  { c: 'B', q: { text: 'Ce țară ne este vecină în două părți, la nord și la est?', var: ['Ucraina', 'Ungaria', 'Bulgaria'], corect: 'Ucraina', bine: 'Bravo! Ucraina e la nord și la est, lângă Delta Dunării.', rau: 'Ungaria e doar la vest, Bulgaria doar la sud. Ucraina apare la nord și încă o dată la est.' }, s: { obiecte: [HRO(), ROM, ...toti(V, ['ua', 'ua2'])] } },

  // Vecinii din sud și vest
  { cap: 5, c: 'B', poza: 'arata', t: 'La sud este Bulgaria. Granița trece mai întâi pe Dunăre, iar apoi, în Dobrogea, pe uscat, până la Marea Neagră.', s: { obiecte: [RAURI(['dun']), ROM, ...toti(V, ['bg'])] } },
  { c: 'B', poza: 'arata', t: 'La sud-vest este Serbia. Granița trece pe Dunăre, prin Defileul Dunării, unde se află barajul și hidrocentrala de la Porțile de Fier, folosite de ambele țări. Apoi continuă pe uscat, în Banat.', s: { obiecte: [RAURI(['dun']), ROM, ...toti(V, ['rs'])] } },
  { c: 'B', poza: 'arata', t: 'La vest este Ungaria. Cu ea, granița trece numai pe uscat, prin câmpie. Câmpia de Vest a țării noastre se continuă dincolo de graniță, în Ungaria.', s: { obiecte: [HRO(), ROM, ...toti(V, ['hu'])] } },
  { c: 'C', poza: 'gandeste', t: 'Și Marea Neagră? Este și ea o vecină?' },
  { c: 'B', poza: 'arata', t: 'Nu, marea nu este o țară. Ea ne mărginește la sud-est și ne dă ieșire spre toată lumea: din portul Constanța, vapoarele pleacă pe mare spre alte țări.', s: { obiecte: [HRO(), ROM, ...toti(V, ['mn'])] } },
  { c: 'B', q: { text: 'Cu ce țară vecină are România graniță numai pe uscat?', var: ['Ungaria', 'Republica Moldova', 'Bulgaria'], corect: 'Ungaria', bine: 'Corect! Cu Ungaria granița este numai pe uscat.', rau: 'Cu Republica Moldova granița e pe Prut, iar cu Bulgaria mai ales pe Dunăre. Cu Ungaria e numai pe uscat.' }, s: { obiecte: [HRO(), ROM, ...toti(V, ['hu'])] } },
  { c: 'B', q: { text: 'În ce direcție față de România se află Serbia?', var: ['sud-vest', 'nord-est', 'est'], corect: 'sud-vest', bine: 'Bravo! Serbia este la sud-vest.', rau: 'La nord-est și la est sunt Ucraina și Republica Moldova. Serbia este la sud-vest.' }, s: { obiecte: [HRO(), ROM, ...toti(V, ['rs'])] } },

  // Capitalele vecinilor
  { cap: 6, c: 'B', poza: 'arata', t: 'Fiecare vecin are capitala lui. Ucraina are capitala la Kiev, Republica Moldova, la Chișinău, Bulgaria, la Sofia, Serbia, la Belgrad, iar Ungaria, la Budapesta.', s: { obiecte: [HRO(), ROM, ...toti(VC)] } },
  { c: 'C', poza: 'gandeste', t: 'Le țin minte în perechi: Ucraina cu Kiev, Moldova cu Chișinău, Bulgaria cu Sofia, Serbia cu Belgrad, Ungaria cu Budapesta.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Și un indiciu: Belgradul și Budapesta sunt pe Dunăre, la fel ca multe orașe de la noi.', s: { obiecte: [HRO(), ROM, ...toti(VC, ['rs', 'hu'])] } },
  { c: 'B', q: { text: 'Care este capitala Republicii Moldova?', var: ['Chișinău', 'Kiev', 'Sofia'], corect: 'Chișinău', bine: 'Corect! Chișinăul este capitala Republicii Moldova.', rau: 'Kievul e capitala Ucrainei, iar Sofia a Bulgariei. Capitala Republicii Moldova este Chișinău.' }, s: { obiecte: [HRO(), ROM, ...toti(VC, ['md'])] } },
  { c: 'B', q: { text: 'Care este capitala Bulgariei?', var: ['Sofia', 'Belgrad', 'Budapesta'], corect: 'Sofia', bine: 'Bravo! Sofia este capitala Bulgariei.', rau: 'Belgradul e capitala Serbiei, iar Budapesta a Ungariei. Capitala Bulgariei este Sofia.' }, s: { obiecte: [HRO(), ROM, ...toti(VC, ['bg'])] } },
  { c: 'B', poza: 'arata', t: 'Granițele despart țări, dar nu despart oamenii. Români trăiesc și în țările vecine, iar în România trăiesc și maghiari, ucraineni, sârbi, bulgari. Ne respectăm limba și obiceiurile.', s: { obiecte: PRIETENI } },

  // Exersăm și capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Călătorim cu degetul pe hartă. Pornim de la Oradea spre vest și trecem granița pe uscat. În ce țară ajungem?', s: { obiecte: DRUM('Oradea → spre vest → ?') } },
  { c: 'C', poza: 'gandeste', t: 'La vest e Ungaria, cu capitala la Budapesta!' },
  { c: 'B', q: { text: 'Pornești de la Giurgiu, treci podul peste Dunăre, spre sud. În ce țară ajungi?', var: ['Bulgaria', 'Serbia', 'Ucraina'], corect: 'Bulgaria', bine: 'Corect! Dincolo de Dunăre, la Ruse, este Bulgaria.', rau: 'Serbia e la sud-vest, Ucraina la nord și la est. La sud de Giurgiu, peste Dunăre, este Bulgaria.' }, s: { obiecte: DRUM('Giurgiu → spre sud, peste Dunăre → ?') } },
  { c: 'B', poza: 'arata', t: 'Acum capcanele. Marea Neagră nu e o țară vecină. București și Budapesta sună la fel, dar Budapesta e capitala Ungariei. Moldova, regiunea din estul României, nu e Republica Moldova: între ele curge Prutul. Iar Ucraina e vecină în două părți.', s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'Budapesta este capitala:', var: ['Ungariei', 'României', 'Serbiei'], corect: 'Ungariei', bine: 'Corect! Capitala României este București, iar a Ungariei, Budapesta.', rau: 'Atenție la nume! Capitala României este București. Budapesta este capitala Ungariei.' }, s: { obiecte: cu(CAPCANE, 'c2', { lumina: true }) } },
  { c: 'B', q: { text: 'Câte țări vecine are România?', var: ['cinci', 'șase, cu Marea Neagră', 'trei'], corect: 'cinci', bine: 'Bravo! Ucraina, Republica Moldova, Bulgaria, Serbia și Ungaria.', rau: 'Marea Neagră nu e o țară. Vecinii sunt cinci: Ucraina, Republica Moldova, Bulgaria, Serbia și Ungaria.' }, s: { obiecte: [HRO(), ROM, ...toti(V)] } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției: tot ce trebuie să știi despre locul României în Europa.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Sud-estul Europei Centrale, la nord de Peninsula Balcanică.', 'Paralela de 45° nord, meridianul de 25° est; climă temperată.', 'Țară carpato-danubiano-pontică: Carpații, Dunărea, Marea Neagră.', 'Granițe pe râuri (Prut, Dunăre, Tisa), pe uscat și la mare.', 'Nord și est: Ucraina (Kiev). Est, pe Prut: Republica Moldova (Chișinău).', 'Sud: Bulgaria (Sofia). Sud-vest: Serbia (Belgrad). Vest: Ungaria (Budapesta).', 'Sud-est: Marea Neagră, care nu este o țară vecină.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['graniță (frontieră): linia care desparte două țări', 'bornă: stâlp care marchează granița pe uscat', 'vecin: țară cu care avem graniță comună', 'carpato-danubiano-pontic: legat de Carpați, Dunăre și Marea Neagră', 'meridian: linie închipuită de la un pol la altul'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'România se află în sud-estul Europei Centrale, la nord de Peninsula Balcanică.',
    'Prin România trec paralela de 45° nord (la jumătatea drumului dintre Ecuator și Polul Nord) și meridianul de 25° est.',
    'România este o țară carpato-danubiano-pontică: are Carpații, Dunărea și Marea Neagră.',
    'Granița (frontiera) trece pe râuri (Prut, Dunăre, Tisa), pe uscat (marcată cu borne) și la mare.',
    'Vecinii: Ucraina (nord și est) – Kiev; Republica Moldova (est, pe Prut) – Chișinău; Bulgaria (sud) – Sofia; Serbia (sud-vest) – Belgrad; Ungaria (vest) – Budapesta.',
    'La sud-est, România este mărginită de Marea Neagră, care nu este o țară vecină.',
  ],
  cuvinte: [
    { cuvant: 'graniță (frontieră)', sens: 'linia care desparte două țări' },
    { cuvant: 'bornă', sens: 'stâlp care marchează granița pe uscat' },
    { cuvant: 'vecin', sens: 'țară cu care avem graniță comună' },
    { cuvant: 'carpato-danubiano-pontic', sens: 'legat de Carpați, Dunăre și Marea Neagră (Pontul)' },
    { cuvant: 'meridian', sens: 'linie închipuită care unește Polul Nord cu Polul Sud' },
  ],
  intrebari: [
    { q: 'Care sunt vecinii României și capitalele lor?', r: 'Ucraina – Kiev, Republica Moldova – Chișinău, Bulgaria – Sofia, Serbia – Belgrad, Ungaria – Budapesta.' },
    { q: 'Pe ce râuri trece granița României?', r: 'Pe Prut, pe Dunăre (și brațul Chilia) și pe Tisa.' },
    { q: 'Cu ce țară avem graniță numai pe uscat?', r: 'Cu Ungaria.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ucraina – Kiev, Republica Moldova – Chișinău, Bulgaria – Sofia, Serbia – Belgrad, Ungaria – Budapesta.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Capitala Serbiei este:', null, 'Belgrad', ['Sofia', 'Kiev']),
    e('Ce țară se află la est de România, dincolo de Prut?', null, 'Republica Moldova', ['Ungaria', 'Serbia'], 'Dincolo de Prut este Republica Moldova.'),
    e('Câte țări vecine are România?', null, 5, [4, 7], 'Ucraina, Republica Moldova, Bulgaria, Serbia, Ungaria.'),
    e('Ce mare mărginește România la sud-est?', null, 'Marea Neagră', ['Marea Mediterană', 'Marea Baltică'], 'Ieșirea la mare a României este la Marea Neagră.'),
    // mediu
    e('Ce paralelă trece prin România?', null, 'paralela de 45°', ['Ecuatorul', 'paralela de 90°'], 'Paralela de patruzeci și cinci de grade, la jumătatea drumului dintre Ecuator și Pol.'),
    e('Cum se numesc stâlpii care marchează granița pe uscat?', null, 'borne', ['faruri', 'meridiane'], 'Bornele sunt stâlpi de hotar.'),
    e('Pe ce râu trece granița cu Ucraina, în Maramureș?', null, 'Tisa', ['Prut', 'Olt'], 'În nord, o parte din graniță trece pe râul Tisa.'),
    e('Care capitale vecine sunt pe Dunăre?', null, 'Belgrad și Budapesta', ['Sofia și Chișinău', 'Kiev și Sofia'], 'Dunărea trece prin Belgrad și Budapesta.'),
    e('La granița cu ce vecin se află barajul de la Porțile de Fier?', null, 'Serbia', ['Ungaria', 'Republica Moldova'], 'Barajul este pe Dunăre, la granița cu Serbia.'),
    e('Cele trei elemente ale unei țări carpato-danubiano-pontice sunt:', null, 'Carpații, Dunărea, Marea Neagră', ['Alpii, Rinul, Marea Nordului', 'Carpații, Oltul, Delta'], 'Carpați, Danubius (Dunărea), Pontul (Marea Neagră).'),
    // de gândire
    e('Pornești de la Timișoara spre sud-vest. Ce țară vecină întâlnești?', null, 'Serbia', ['Ucraina', 'Republica Moldova'], 'La sud-vest este Serbia.'),
    e('Care propoziție este adevărată?', null, 'Marea Neagră nu este o țară vecină.', ['Budapesta este capitala României.', 'România are graniță cu Franța.'], 'Vecinii sunt cinci țări. Marea Neagră doar ne mărginește.'),
    e('Iașiul este în regiunea Moldova. În ce țară se află?', null, 'în România', ['în Republica Moldova', 'în Ucraina'], 'Regiunea Moldova este în estul României; Republica Moldova e dincolo de Prut.'),
    e('Cu ce vecin avem graniță și pe Dunăre, și pe uscat, în Dobrogea?', null, 'Bulgaria', ['Ungaria', 'Republica Moldova'], 'Granița cu Bulgaria trece pe Dunăre, apoi pe uscat, în Dobrogea.'),
  ];
}
