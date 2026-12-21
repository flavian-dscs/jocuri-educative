// Geografie, clasa a IV-a: Dealurile și podișurile – treapta mijlocie de relief. Ce este un deal și ce este un podiș; unde
// sunt pe hartă: Subcarpații (la exteriorul Carpaților), Dealurile de Vest, Podișul Transilvaniei (în interiorul arcului),
// Podișul Moldovei (nord-est), Podișul Getic (sud), Podișul Dobrogei (sud-est, cu Munții Măcinului); resurse (sare, petrol,
// gaze naturale, cărbune) și activități (livezi, vii, creșterea animalelor, orașe mari). Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-dealuri-podisuri', titlu: 'Dealurile și podișurile', icon: '🏞️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-dealuri-podisuri'] };
export const CAPITOLE = ['Pornim', 'Deal sau podiș?', 'Pe hartă', 'Bogății și oameni', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const ALB = (k, w, x, y, m = 18) => ({ k, w, x, y, m, c: '#ffffff' });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;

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
// pete: [lon, lat, rx, ry, culoare] – zone colorate (câmpii, podișuri, o regiune); linii: [[puncte], culoare, grosime]
const hartaImg = ({ carpati = true, lum = [], pete = [], linii = [] }) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${HW} ${HH}">`
  + `<path d="${cale(MAREA)}Z" fill="#60a5fa"/><path d="${cale(GRANITA)}Z" fill="#bbf7d0" stroke="#fff8dc" stroke-width="4" stroke-linejoin="round"/>`
  + pete.map(([lon, lat, rx, ry, c]) => { const [x, y] = hp(lon, lat); return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="0.85"/>`; }).join('')
  + linii.map(([p, c, g]) => `<path d="${cale(p)}" fill="none" stroke="${c}" stroke-width="${g}" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>`).join('')
  + (carpati ? Object.entries(CARPATI).map(([k, p]) => `<path d="${cale(p)}" fill="none" stroke="${lum.includes(k) ? '#f97316' : '#92400e'}" stroke-width="${lum.includes(k) ? 26 : 20}" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>`).join('') : '')
  + `<path d="${cale(DUNAREA)}" fill="none" stroke="#2563eb" stroke-width="6" stroke-linejoin="round"/>${HBRATE.map((b) => `<path d="${cale(b)}" fill="none" stroke="#2563eb" stroke-width="4"/>`).join('')}</svg>`)}`;
const harta = (o = {}) => ({ k: 'harta', img: hartaImg(o), x: 312, y: HY, m: HM, h: Math.round((HM * HH) / HW) });
const pt = (lon, lat) => { const [x, y] = hp(lon, lat); return [Math.round(312 - HM / 2 + (x * HM) / HW), Math.round(HY - (HM * HH) / HW / 2 + (y * HM) / HW)]; };
const pe = (k, w, lon, lat, bg = '#fffbea', m = 16) => { const [x, y] = pt(lon, lat); return et(k, w, x, y, bg, m); };
// un semn pe hartă (emoji), cu eticheta într-o căsuță dedesubt (textul alb nu s-ar vedea pe hartă)
const punct = (k, e, l, lon, lat, m = 30, bg = '#fffbea') => { const [x, y] = pt(lon, lat); return [{ k, e, x, y, m }, ...(l ? [et(`${k}-l`, l, x, y + Math.round(m / 2) + 13, bg, 14)] : [])]; };

// zonele de pe hartă
const GALBEN = '#fde68a', DEAL = '#facc15';
const Z = {
  tr: [24.3, 46.55, 72, 44, GALBEN], mo: [27.05, 47.1, 40, 62, GALBEN], ge: [24.2, 44.85, 82, 18, GALBEN], do: [28.45, 44.45, 22, 36, GALBEN],
};
const L = {
  sub: [[[26.2, 47.3], [26.45, 46.6], [26.65, 46], [26.7, 45.65], [26.3, 45.2], [25.6, 45.1], [24.6, 45.15], [23.6, 45.15], [22.9, 44.95]], DEAL, 11],
  vest: [[[22.6, 47.45], [22.25, 46.85], [21.95, 46.2], [21.75, 45.6], [21.65, 45.2]], DEAL, 12],
};
const hartaDP = (care = Object.keys(Z), linii = ['sub', 'vest']) => harta({ pete: care.map((k) => Z[k]), linii: linii.map((k) => L[k]) });
const E = {
  tr: pe('etr', 'Podișul Transilvaniei', 24.3, 46.55, '#fef9c3', 14), mo: pe('emo', 'Podișul Moldovei', 27.2, 47.5, '#fef9c3', 14),
  ge: pe('ege', 'Podișul Getic', 24.2, 44.6, '#fef9c3', 14), do: pe('edo', 'Podișul Dobrogei', 28.6, 44.0, '#fef9c3', 14),
  sub: pe('esu', 'Subcarpații', 27.3, 45.95, '#facc15', 14), vest: pe('eve', 'Dealurile de Vest', 21.2, 46.9, '#facc15', 14),
};

// desenele: un deal și un podiș, din profil
const PROFIL = svg(`<rect width="600" height="200" fill="none"/>
<path d="M10 180 Q80 60 150 180 Z" fill="#a3e635"/><path d="M110 180 Q190 80 270 180 Z" fill="#84cc16"/>
<path d="M330 180 L345 110 Q352 100 370 100 L540 100 Q556 100 562 110 L590 180 Z" fill="#facc15"/><path d="M430 100 L448 140 L466 100 Z" fill="#1f4037"/>
<line x1="0" y1="180" x2="600" y2="180" stroke="#fff8dc" stroke-width="3"/>`, 600, 200);
const DESEN = { k: 'profil', img: PROFIL, x: 312, y: 130, m: 560, h: 187 };
const FORME = [DESEN, et('d1', 'DEAL: vârf rotunjit, pante line', 160, 260, '#d9f99d', 17), et('d2', 'PODIȘ: întins, aproape neted sus', 460, 260, '#fef9c3', 17), ALB('d3', 'apa a tăiat văi în podiș ↑', 460, 300, 15)];
const BOGATII = [ob('b1', '🧂', 'sare', 90, 110, 62), ob('b2', '🛢️', 'petrol', 210, 110, 62), ob('b3', '🔥', 'gaze naturale', 330, 110, 62), ob('b4', '🍎', 'livezi', 440, 110, 62), ob('b5', '🍇', 'vii', 550, 110, 62), et('b6', 'orașe mari: Cluj-Napoca, Iași, Pitești', 312, 250, '#fef3c7', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Am coborât de pe munți și am ajuns pe treapta din mijloc a reliefului: dealurile și podișurile.', s: { obiecte: [ob('s1', '🏞️', '', 312, 160, 140)] } },
  { c: 'C', poza: 'gandeste', t: 'Satul bunicii e între dealuri. Dar de podiș n-am auzit. Seamănă cu un deal?' },
  { c: 'B', poza: 'arata', t: 'Dealurile și podișurile sunt mai joase decât munții, dar mai înalte decât câmpiile. De aceea formează treapta mijlocie a reliefului țării.', s: { obiecte: [et('t1', '⛰️ munți: treapta înaltă', 312, 80, '#fed7aa', 22), et('t2', '🏞️ dealuri și podișuri: treapta mijlocie', 312, 160, '#fde68a', 22), et('t3', '🌾 câmpii: treapta joasă', 312, 240, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Pe ce treaptă de relief sunt dealurile și podișurile?', var: ['pe treapta mijlocie', 'pe treapta cea mai înaltă', 'pe treapta cea mai joasă'], corect: 'pe treapta mijlocie', bine: 'Corect! Ele sunt mai joase decât munții și mai înalte decât câmpiile.', rau: 'Munții sunt treapta înaltă, câmpiile, treapta joasă. Dealurile și podișurile sunt la mijloc.' } },

  // Deal sau podiș?
  { cap: 1, c: 'B', poza: 'arata', t: 'Uită-te la desen. Dealul are vârful rotunjit și pante line, pe care urci ușor. Dealurile stau de obicei unul lângă altul, ca niște valuri.', s: { obiecte: cu(FORME, 'd1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Podișul este o întindere mare, destul de înaltă, cu partea de sus aproape netedă. Apele care curg pe el au tăiat văi, așa că pe alocuri pare tot deluros.', s: { obiecte: cu(FORME, 'd2', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum arată partea de sus a unui podiș?', var: ['întinsă și aproape netedă', 'ascuțită ca un vârf de munte', 'acoperită mereu cu apă'], corect: 'întinsă și aproape netedă', bine: 'Bravo! Podișul e ca o masă mare și înaltă, tăiată pe alocuri de văi.', rau: 'Vârfurile ascuțite sunt la munți. Podișul are partea de sus întinsă și aproape netedă.' } },

  // Pe hartă
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe hartă, dealurile și podișurile sunt colorate cu galben. Subcarpații sunt dealuri înalte, așezate pe partea de afară a Carpaților Orientali și Meridionali. În vest, lângă Carpații Occidentali, sunt Dealurile de Vest.', s: { obiecte: [hartaDP([], ['sub', 'vest']), E.sub, E.vest] } },
  { c: 'B', poza: 'arata', t: 'În interiorul arcului carpatic este Podișul Transilvaniei. În nord-est este Podișul Moldovei, iar în sud, Podișul Getic.', s: { obiecte: [hartaDP(['tr', 'mo', 'ge'], []), E.tr, E.mo, E.ge] } },
  { c: 'B', poza: 'arata', t: 'În sud-est, între Dunăre și Marea Neagră, este Podișul Dobrogei. Aici sunt și Munții Măcinului, cei mai vechi munți din țară. S-au tocit atât de mult, încât au ajuns joși.', s: { obiecte: [hartaDP(['do'], []), E.do] } },
  { c: 'B', q: { text: 'Ce podiș se află în interiorul arcului carpatic?', var: ['Podișul Transilvaniei', 'Podișul Dobrogei', 'Podișul Moldovei'], corect: 'Podișul Transilvaniei', bine: 'Corect! Podișul Transilvaniei este înconjurat de Carpați.', rau: 'Dobrogea e lângă mare, iar Moldova în nord-est. În interiorul arcului este Podișul Transilvaniei.' }, s: { obiecte: [hartaDP(), E.tr, E.mo, E.ge, E.do] } },
  { c: 'B', q: { text: 'Unde se află Subcarpații?', var: ['pe partea de afară a Carpaților', 'în mijlocul Mării Negre', 'în interiorul arcului carpatic'], corect: 'pe partea de afară a Carpaților', bine: 'Bravo! Subcarpații sunt dealuri înalte, pe partea de afară a arcului.', rau: 'În interiorul arcului este Podișul Transilvaniei. Subcarpații sunt pe partea de afară a Carpaților.' }, s: { obiecte: [hartaDP([], ['sub']), E.sub] } },

  // Bogății și oameni
  { cap: 3, c: 'B', poza: 'arata', t: 'Dealurile și podișurile au multe bogății. În Subcarpați și în Podișul Transilvaniei sunt zăcăminte mari de sare. Unele saline vechi, ca cele de la Slănic și Turda, pot fi vizitate.', s: { obiecte: cu(BOGATII, 'b1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Din Subcarpați și din Podișul Getic se scot petrol și cărbune, iar din Podișul Transilvaniei, gaze naturale. Pe pantele însorite sunt livezi și vii, iar pe pășuni se cresc animale.', s: { obiecte: cu(BOGATII, ['b2', 'b3', 'b4', 'b5'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am fost într-o salină! Era ca un oraș sub pământ, cu pereți de sare.' },
  { c: 'B', poza: 'arata', t: 'Clima e mai blândă decât la munte, așa că aici trăiesc mulți oameni. Pe dealuri și podișuri sunt orașe mari, ca Cluj-Napoca și Târgu Mureș în Podișul Transilvaniei, Iași și Suceava în Podișul Moldovei, Pitești în Podișul Getic.', s: { obiecte: cu(BOGATII, 'b6', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce zăcământ găsim în salinele de la Slănic și Turda?', var: ['sare', 'aur', 'nisip de mare'], corect: 'sare', bine: 'Corect! Acolo s-a scos sare, iar azi salinele se pot și vizita.', rau: 'Salina este locul de unde se scoate sare. La Slănic și Turda sunt saline vechi.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre dealuri și podișuri.', s: { obiecte: [], card: { titlu: '⭐ Dealurile și podișurile', randuri: ['Sunt treapta mijlocie: mai joase decât munții, mai înalte decât câmpiile.', 'Dealul: vârf rotunjit. Podișul: întins, aproape neted.', 'Subcarpații și Dealurile de Vest.', 'Podișurile: Transilvaniei, Moldovei, Getic, Dobrogei.', 'Bogății: sare, petrol, gaze, livezi și vii.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Subcarpații: afară, lângă Carpați. Transilvania: în interiorul arcului. Moldova: nord-est. Getic: sud. Dobrogea: sud-est.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce podiș se află în nord-estul țării?', 'Podișul Moldovei', ['Podișul Getic', 'Podișul Dobrogei']),
    e('Podișul Dobrogei se află între:', 'Dunăre și Marea Neagră', ['Prut și Siret', 'Carpați și Dunăre, în vest']),
    e('Dealul are vârful:', 'rotunjit', ['ascuțit, ca o stâncă', 'acoperit de ghețari'], 'Dealurile au vârfuri rotunjite și pante line.'),
    e('Cei mai vechi munți din România sunt:', 'Munții Măcinului', ['Munții Făgăraș', 'Munții Bucegi'], 'Sunt în Dobrogea și s-au tocit foarte mult în timp.'),
    e('Ce se scoate din Podișul Transilvaniei?', 'gaze naturale și sare', ['aur din nisipul mării', 'pește'], 'Podișul Transilvaniei are gaze naturale și zăcăminte de sare.'),
    e('Podișul Getic se află în:', 'sudul țării', ['nordul țării', 'mijlocul Deltei'], 'Getic: în sud, între Subcarpați și Câmpia Română.'),
    e('Pe pantele însorite ale dealurilor găsim:', 'livezi și vii', ['ghețari', 'stuf'], 'Pomii și vița-de-vie iubesc soarele dealurilor.'),
  ];
}
