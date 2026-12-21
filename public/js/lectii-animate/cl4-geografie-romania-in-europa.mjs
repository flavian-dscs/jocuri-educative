// Geografie, clasa a IV-a: Poziția României în Europa. Țările vecine și capitalele lor. România în sud-estul Europei
// Centrale, străbătută de paralela de 45° (la jumătatea drumului dintre Ecuator și Polul Nord); limitele: Ucraina (nord și
// est), Republica Moldova (est, pe Prut), Marea Neagră (sud-est), Bulgaria (sud, mai ales pe Dunăre), Serbia (sud-vest),
// Ungaria (vest); capitalele: Kiev, Chișinău, Sofia, Belgrad, Budapesta. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-romania-in-europa', titlu: 'Poziția României în Europa. Țările vecine', icon: '🧭', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-romania-in-europa'] };
export const CAPITOLE = ['Pornim', 'Poziția în Europa', 'Vecinii', 'Capitalele', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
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

// vecinii, așezați în jurul hărții
const V = {
  ua: et('ua', 'Ucraina', 300, 40, '#fef3c7', 18), md: et('md', 'Republica Moldova', 545, 120, '#fef3c7', 16), ua2: et('ua2', 'Ucraina', 560, 205, '#fef3c7', 15),
  mn: et('mn', 'Marea Neagră', 550, 285, '#bfdbfe', 16), bg: et('bg', 'Bulgaria', 330, 330, '#fef3c7', 18), rs: et('rs', 'Serbia', 95, 290, '#fef3c7', 18), hu: et('hu', 'Ungaria', 85, 120, '#fef3c7', 18),
};
const VC = {
  ua: et('ua', 'Ucraina: Kiev', 300, 40, '#fef3c7', 18), md: et('md', 'R. Moldova: Chișinău', 535, 120, '#fef3c7', 15), ua2: et('ua2', 'Ucraina', 560, 205, '#fef3c7', 15),
  mn: et('mn', 'Marea Neagră', 550, 285, '#bfdbfe', 16), bg: et('bg', 'Bulgaria: Sofia', 330, 330, '#fef3c7', 18), rs: et('rs', 'Serbia: Belgrad', 95, 290, '#fef3c7', 16), hu: et('hu', 'Ungaria: Budapesta', 95, 120, '#fef3c7', 16),
};
const toti = (o, lum = []) => Object.values(o).map((x) => (lum.includes(x.k) ? { ...x, lumina: true, bg: '#fed7aa' } : x));
const HRO = () => ({ ...harta(), k: 'harta' });
const ROM = pe('ro', 'ROMÂNIA', 24.6, 46.0, '#fecaca', 16);
// scara latitudinii: de la Ecuator la Polul Nord
const SCARA = { k: 'scara', img: svg(`<line x1="60" y1="20" x2="60" y2="300" stroke="#fff8dc" stroke-width="5"/>${[[20, 'Polul Nord: 90°'], [160, 'România: 45°'], [300, 'Ecuatorul: 0°']].map(([y, t]) => `<circle cx="60" cy="${y}" r="9" fill="#fde68a"/>${txt(84, y + 6, t, 20)}`).join('')}`, 360, 320), x: 312, y: 180, m: 340, h: 302 };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi ne uităm la România de sus, ca de pe un avion foarte înalt: unde este ea în Europa și cine sunt vecinii ei.', s: { obiecte: [ob('s1', '🌍', '', 312, 160, 140)] } },
  { c: 'C', poza: 'gandeste', t: 'Vecinii mei stau în blocul de alături. Dar o țară cu cine se învecinează?' },
  { c: 'B', poza: 'arata', t: 'O țară are ca vecini alte țări, cu care are o graniță comună. Granița, numită și frontieră, este linia care desparte două țări. Uneori trece pe un râu, alteori pe uscat.', s: { obiecte: [HRO(), ROM] } },

  // Poziția în Europa
  { cap: 1, c: 'B', poza: 'arata', t: 'România se află în sud-estul Europei Centrale. Ea este străbătută de paralela de patruzeci și cinci de grade, o linie închipuită care trece la jumătatea drumului dintre Ecuator și Polul Nord.', s: { obiecte: [SCARA] } },
  { c: 'B', q: { text: 'Paralela de 45°, care trece prin România, se află:', rostit: 'Paralela de patruzeci și cinci de grade, care trece prin România, se află:', var: ['la jumătatea drumului dintre Ecuator și Polul Nord', 'chiar la Polul Nord', 'pe Ecuator'], corect: 'la jumătatea drumului dintre Ecuator și Polul Nord', bine: 'Corect! De aceea, la noi nu e nici foarte cald ca la Ecuator, nici foarte frig ca la Pol.', rau: 'Ecuatorul are zero grade, Polul Nord, nouăzeci. Patruzeci și cinci este exact la jumătate.' } },
  { c: 'B', poza: 'arata', t: 'Pentru că suntem la jumătatea drumului, avem o climă temperată, cu patru anotimpuri: nici foarte cald tot anul, nici foarte frig.', s: { obiecte: [ob('a1', '🌸', 'primăvara', 100, 150, 70), ob('a2', '☀️', 'vara', 250, 150, 70), ob('a3', '🍂', 'toamna', 390, 150, 70), ob('a4', '❄️', 'iarna', 530, 150, 70)] } },

  // Vecinii
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum vecinii. România are cinci țări vecine. La nord se află Ucraina. Ucraina este vecina noastră și în est, lângă Delta Dunării.', s: { obiecte: [HRO(), ROM, ...toti(V, ['ua', 'ua2'])] } },
  { c: 'B', poza: 'arata', t: 'La est este Republica Moldova. Granița cu ea trece pe râul Prut. În Republica Moldova, mulți oameni vorbesc limba română, ca și noi.', s: { obiecte: [HRO(), ROM, ...toti(V, ['md'])] } },
  { c: 'B', poza: 'arata', t: 'La sud-est avem Marea Neagră. La sud este Bulgaria, de care ne desparte mai ales Dunărea. La sud-vest este Serbia, iar la vest, Ungaria.', s: { obiecte: [HRO(), ROM, ...toti(V, ['mn', 'bg', 'rs', 'hu'])] } },
  { c: 'B', q: { text: 'Pe ce râu trece granița dintre România și Republica Moldova?', var: ['Prut', 'Olt', 'Mureș'], corect: 'Prut', bine: 'Bravo! Prutul desparte România de Republica Moldova.', rau: 'Oltul și Mureșul curg în interiorul țării. Granița cu Republica Moldova trece pe Prut.' }, s: { obiecte: [HRO(), ROM, ...toti(V, ['md'])] } },
  { c: 'B', q: { text: 'Ce țară se află la vest de România?', var: ['Ungaria', 'Bulgaria', 'Ucraina'], corect: 'Ungaria', bine: 'Corect! La vest este Ungaria.', rau: 'Bulgaria e la sud, Ucraina la nord. La vest, în stânga hărții, este Ungaria.' }, s: { obiecte: [HRO(), ROM, ...toti(V)] } },
  { c: 'C', poza: 'bucuros', t: 'Am numărat: Ucraina, Republica Moldova, Bulgaria, Serbia și Ungaria. Cinci vecini, iar Marea Neagră nu e o țară!' },

  // Capitalele
  { cap: 3, c: 'B', poza: 'arata', t: 'Fiecare țară vecină are o capitală. Capitala Ucrainei este Kiev. Capitala Republicii Moldova este Chișinău.', s: { obiecte: [HRO(), ROM, ...toti(VC, ['ua', 'md'])] } },
  { c: 'B', poza: 'arata', t: 'Capitala Bulgariei este Sofia, capitala Serbiei este Belgrad, iar capitala Ungariei este Budapesta. Belgradul și Budapesta sunt așezate pe Dunăre, la fel ca multe alte orașe din Europa.', s: { obiecte: [HRO(), ROM, ...toti(VC, ['bg', 'rs', 'hu'])] } },
  { c: 'B', q: { text: 'Care este capitala Republicii Moldova?', var: ['Chișinău', 'Sofia', 'Kiev'], corect: 'Chișinău', bine: 'Bravo! Chișinăul este capitala Republicii Moldova.', rau: 'Sofia este capitala Bulgariei, Kiev a Ucrainei. Capitala Republicii Moldova este Chișinău.' } },
  { c: 'B', q: { text: 'Budapesta este capitala:', var: ['Ungariei', 'Serbiei', 'Bulgariei'], corect: 'Ungariei', bine: 'Corect! Budapesta este capitala Ungariei.', rau: 'Belgradul este capitala Serbiei, Sofia a Bulgariei. Budapesta este capitala Ungariei.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte poziția României și vecinii ei.', s: { obiecte: [], card: { titlu: '⭐ România în Europa', randuri: ['În sud-estul Europei Centrale, pe paralela de 45°.', 'Nord: Ucraina (Kiev). Est: Republica Moldova (Chișinău).', 'Sud: Bulgaria (Sofia). Sud-vest: Serbia (Belgrad).', 'Vest: Ungaria (Budapesta). Sud-est: Marea Neagră.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Ucraina – Kiev, Republica Moldova – Chișinău, Bulgaria – Sofia, Serbia – Belgrad, Ungaria – Budapesta.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Câte țări vecine are România?', 'cinci', ['trei', 'opt'], 'Ucraina, Republica Moldova, Bulgaria, Serbia și Ungaria.'),
    e('Capitala Bulgariei este:', 'Sofia', ['Belgrad', 'Budapesta']),
    e('Ce țară vecină se află la sud de România?', 'Bulgaria', ['Ungaria', 'Ucraina'], 'La sud, dincolo de Dunăre, este Bulgaria.'),
    e('Ce ne mărginește la sud-est?', 'Marea Neagră', ['Munții Alpi', 'Oceanul Atlantic'], 'România are ieșire la Marea Neagră.'),
    e('Belgradul este capitala:', 'Serbiei', ['Ucrainei', 'Ungariei']),
    e('Ce țară vecină se află la nord?', 'Ucraina', ['Serbia', 'Bulgaria'], 'La nord este Ucraina.'),
    e('În ce parte a Europei se află România?', 'în sud-estul Europei Centrale', ['în nordul Europei', 'în vestul Europei, la ocean']),
  ];
}
