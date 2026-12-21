// Geografie, clasa a IV-a (varianta Completă): Poziția României în Europa, țările vecine și capitalele lor, pe larg. Granița
// (frontiera): pe râuri, pe uscat, pe mare; România în sud-estul Europei Centrale, pe paralela de 45° (la jumătatea drumului
// dintre Ecuator și Polul Nord), clima temperată; la egală depărtare de țărmul Oceanului Atlantic și de Munții Ural; vecinii:
// Ucraina (nord și est – Kiev), Republica Moldova (est, pe Prut – Chișinău), Bulgaria (sud, pe Dunăre și pe uscat, în Dobrogea –
// Sofia), Serbia (sud-vest, pe Dunăre la Porțile de Fier și pe uscat – Belgrad), Ungaria (vest, pe uscat – Budapesta),
// Marea Neagră (sud-est). Exersăm: trecem granița în toate direcțiile. Capcane: Marea Neagră nu e o țară, București ≠
// Budapesta, Ucraina e vecină în două părți, regiunea Moldova ≠ Republica Moldova. Aplicăm: o călătorie la un vecin.
// Varianta De bază: cl4-geografie-romania-in-europa. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-romania-in-europa-complet', baza: 'cl4-geografie-romania-in-europa', titlu: 'Poziția României în Europa. Țările vecine', icon: '🧭', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-romania-in-europa'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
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
const GRANITE = [et('g1', '💧 pe râuri: Prut, Dunăre', 312, 90, '#bfdbfe', 21), et('g2', '🟫 pe uscat: cu Ungaria, Serbia, Bulgaria, Ucraina', 312, 160, '#fef3c7', 18), et('g3', '🌊 la mare: Marea Neagră', 312, 230, '#bfdbfe', 21)];
const DRUM = (t) => [et('dr', t, 312, 90, '#fde68a', 22), ob('dq', '🚗', '', 312, 210, 80)];
const BAGAJ = [ob('b1', '🪪', 'act de identitate', 110, 130, 66), ob('b2', '🗺️', 'harta', 250, 130, 66), ob('b3', '💬', 'câteva cuvinte în limba lor', 390, 130, 66), ob('b4', '🙂', 'curiozitate și respect', 530, 130, 66)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi privim România de foarte sus: unde se află în Europa, ce o mărginește și cine sunt vecinii ei.', s: { obiecte: [ob('s1', '🌍', '', 312, 160, 140)] } },
  { c: 'C', poza: 'gandeste', t: 'Când am mers în vacanță, la graniță ne-am oprit și ni s-au verificat actele. Acolo se termina România?' },
  { c: 'B', poza: 'arata', t: 'Da. Granița, numită și frontieră, este linia care desparte două țări. Ea poate trece pe un râu, pe uscat sau pe mare. Țările cu care avem graniță comună sunt vecinele noastre.', s: { obiecte: GRANITE } },
  { c: 'B', q: { text: 'Cum se mai numește granița dintre două țări?', var: ['frontieră', 'paralelă', 'capitală'], corect: 'frontieră', bine: 'Corect! Granița se mai numește frontieră.', rau: 'Paralela e o linie închipuită pe glob, iar capitala e un oraș. Granița se mai numește frontieră.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'România se află în sud-estul Europei Centrale. Prin țara noastră trece paralela de patruzeci și cinci de grade, o linie închipuită aflată la jumătatea drumului dintre Ecuator și Polul Nord.', s: { obiecte: [SCARA] } },
  { c: 'B', poza: 'arata', t: 'De aceea, clima noastră este temperată, cu patru anotimpuri. Iar dacă privim spre vest și spre est, România este cam la fel de departe de țărmul Oceanului Atlantic și de Munții Ural, care mărginesc Europa la est.', s: { obiecte: DEPARTE } },
  { c: 'B', q: { text: 'De ce România are o climă temperată, cu patru anotimpuri?', var: ['e la jumătatea drumului dintre Ecuator și Polul Nord', 'e chiar pe Ecuator', 'e lângă Polul Nord'], corect: 'e la jumătatea drumului dintre Ecuator și Polul Nord', bine: 'Bravo! Nu suntem nici în zona fierbinte, nici în cea înghețată.', rau: 'La Ecuator e cald tot anul, la Pol e frig tot anul. România e la jumătatea drumului, de aceea are patru anotimpuri.' } },
  { c: 'B', poza: 'arata', t: 'Acum vecinii. România are cinci țări vecine. La nord este Ucraina. Ea este vecina noastră și în est, lângă Delta Dunării, unde granița trece pe brațul Chilia.', s: { obiecte: [HRO(), ROM, ...toti(V, ['ua', 'ua2'])] } },
  { c: 'B', poza: 'arata', t: 'La est este Republica Moldova, cu granița pe râul Prut. Mulți dintre locuitorii ei vorbesc limba română, iar istoria lor e strâns legată de a noastră.', s: { obiecte: [HRO({ linii: [[PRUT, '#2563eb', 6]] }), ROM, ...toti(V, ['md'])] } },
  { c: 'B', poza: 'arata', t: 'La sud este Bulgaria. Granița trece mai ales pe Dunăre, iar în Dobrogea, pe uscat. La sud-vest este Serbia: granița trece pe Dunăre, la Porțile de Fier, și apoi pe uscat. La vest este Ungaria, cu granița numai pe uscat.', s: { obiecte: [HRO(), ROM, ...toti(V, ['bg', 'rs', 'hu'])] } },
  { c: 'B', poza: 'arata', t: 'La sud-est, România are ieșire la Marea Neagră. Pe mare, vapoarele pot pleca din portul Constanța spre toată lumea.', s: { obiecte: [HRO(), ROM, ...toti(V, ['mn'])] } },
  { c: 'B', q: { text: 'Cu ce țară vecină are România graniță numai pe uscat?', var: ['Ungaria', 'Republica Moldova', 'Bulgaria'], corect: 'Ungaria', bine: 'Corect! Cu Ungaria, granița este numai pe uscat.', rau: 'Cu Republica Moldova granița e pe Prut, cu Bulgaria mai ales pe Dunăre. Cu Ungaria e numai pe uscat.' }, s: { obiecte: [HRO(), ROM, ...toti(V)] } },
  { c: 'B', poza: 'arata', t: 'Fiecare vecin are capitala lui. Ucraina are capitala la Kiev, Republica Moldova, la Chișinău, Bulgaria, la Sofia, Serbia, la Belgrad, iar Ungaria, la Budapesta. Belgradul și Budapesta sunt pe Dunăre.', s: { obiecte: [HRO(), ROM, ...toti(VC)] } },
  { c: 'B', q: { text: 'Care este capitala Ucrainei?', var: ['Kiev', 'Chișinău', 'Belgrad'], corect: 'Kiev', bine: 'Bravo! Kievul este capitala Ucrainei. Uneori îl vei vedea scris și Kyiv.', rau: 'Chișinău e capitala Republicii Moldova, Belgrad a Serbiei. Capitala Ucrainei este Kiev.' }, s: { obiecte: [HRO(), ROM, ...toti(VC, ['ua'])] } },

  { c: 'C', poza: 'gandeste', t: 'Ca să le țin minte, fac perechi: Ucraina cu Kiev, Moldova cu Chișinău, Bulgaria cu Sofia, Serbia cu Belgrad, Ungaria cu Budapesta.' },
  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum călătorim cu degetul pe hartă. Pornim de la Iași spre est și trecem Prutul. În ce țară ajungem și care e capitala ei?', s: { obiecte: [...DRUM('Iași → spre est, peste Prut → ?')] } },
  { c: 'C', poza: 'gandeste', t: 'Dincolo de Prut, în est, e Republica Moldova. Capitala ei e Chișinău!', s: { obiecte: [HRO({ linii: [[PRUT, '#2563eb', 6]] }), ROM, ...toti(VC, ['md'])] } },
  { c: 'B', q: { text: 'Pornești de la Giurgiu și treci podul peste Dunăre, spre sud. În ce țară ajungi?', var: ['Bulgaria', 'Serbia', 'Ungaria'], corect: 'Bulgaria', bine: 'Corect! La sud de Giurgiu, peste Dunăre, este Bulgaria. Capitala ei e Sofia.', rau: 'Serbia e la sud-vest, Ungaria la vest. La sud de Giurgiu, peste Dunăre, este Bulgaria.' }, s: { obiecte: DRUM('Giurgiu → spre sud, peste Dunăre → ?') } },
  { c: 'B', q: { text: 'Pornești de la Oradea spre vest și treci granița pe uscat. Care este capitala țării în care ajungi?', var: ['Budapesta', 'Sofia', 'Chișinău'], corect: 'Budapesta', bine: 'Bravo! La vest este Ungaria, cu capitala la Budapesta.', rau: 'La vest de Oradea este Ungaria. Capitala ei este Budapesta.' }, s: { obiecte: DRUM('Oradea → spre vest → ?') } },

  { c: 'B', poza: 'arata', t: 'Și spre nord: dacă pornești din Sighetu Marmației și treci râul Tisa, ajungi în Ucraina, a cărei capitală este Kiev.', s: { obiecte: DRUM('Sighetu Marmației → spre nord, peste Tisa → Ucraina') } },
  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: Marea Neagră nu este o țară vecină. Ea ne mărginește la sud-est, dar vecinii sunt numai cele cinci țări.', s: { obiecte: [HRO(), ROM, ...toti(V, ['mn'])] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: București și Budapesta sună asemănător. Bucureștiul este capitala României, iar Budapesta este capitala Ungariei, vecina noastră din vest.', s: { obiecte: [et('c1', 'BUCUREȘTI: capitala României', 312, 110, '#fecaca', 22), et('c2', 'BUDAPESTA: capitala Ungariei', 312, 190, '#fef3c7', 22)] } },
  { c: 'B', q: { text: 'Budapesta este capitala:', var: ['Ungariei', 'României', 'Bulgariei'], corect: 'Ungariei', bine: 'Corect! Capitala României este București, iar a Ungariei, Budapesta.', rau: 'Atenție la nume! Capitala României este București. Budapesta este capitala Ungariei.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Ucraina este vecina noastră în două locuri: la nord și la est, lângă Delta Dunării. Iar a patra: Moldova, regiunea din estul României, nu este Republica Moldova. Între ele curge Prutul.', s: { obiecte: [HRO({ linii: [[PRUT, '#2563eb', 6]] }), ROM, ...toti(V, ['ua', 'ua2', 'md'])] } },
  { c: 'B', q: { text: 'În câte locuri se învecinează România cu Ucraina?', var: ['în două: la nord și la est', 'într-unul singur, la sud', 'nicăieri'], corect: 'în două: la nord și la est', bine: 'Bravo! Ucraina ne este vecină la nord și la est, lângă Deltă.', rau: 'Uită-te pe hartă: Ucraina apare la nord și încă o dată la est, lângă Delta Dunării.' } },

  { c: 'C', poza: 'bucuros', t: 'Deci Iașiul e în regiunea Moldova, în România, iar Chișinăul e în Republica Moldova, dincolo de Prut.' },
  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum plănuim o călătorie la unul dintre vecini. Ce luăm cu noi? Un act de identitate pentru graniță, o hartă și câteva cuvinte în limba lor, ca „bună ziua” și „mulțumesc”. Și, mai ales, curiozitate și respect.', s: { obiecte: BAGAJ } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș merge la Budapesta, cu trenul. Vreau să văd Dunărea și acolo, s-o compar cu Dunărea noastră!' },
  { c: 'B', q: { text: 'Ce ai nevoie neapărat când treci granița?', var: ['un act de identitate', 'o minge', 'o umbrelă'], corect: 'un act de identitate', bine: 'Corect! La graniță se verifică actele de identitate.', rau: 'Mingea și umbrela pot fi utile, dar la graniță ai nevoie de un act de identitate.' }, s: { obiecte: cu(BAGAJ, 'b1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum gândește-te la localitatea ta. Care țară vecină este cea mai aproape de tine? În ce direcție este? Caut-o pe hartă și spune-i capitala.', s: { obiecte: [HRO(), ROM, ...toti(VC)] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat.', s: { obiecte: [], card: { titlu: '⭐ România în Europa', randuri: ['Sud-estul Europei Centrale; paralela de 45°; climă temperată.', 'Nord și est: Ucraina (Kiev). Est, pe Prut: Republica Moldova (Chișinău).', 'Sud: Bulgaria (Sofia). Sud-vest: Serbia (Belgrad).', 'Vest: Ungaria (Budapesta). Sud-est: Marea Neagră.', 'Granițe: pe râuri, pe uscat și la mare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ucraina – Kiev, Republica Moldova – Chișinău, Bulgaria – Sofia, Serbia – Belgrad, Ungaria – Budapesta.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Capitala Serbiei este:', null, 'Belgrad', ['Sofia', 'Kiev']),
    b('Ce țară se află la est de România, dincolo de Prut?', null, 'Republica Moldova', ['Ungaria', 'Serbia']),
    b('Câte țări vecine are România?', null, 5, [4, 7], 'Ucraina, Republica Moldova, Bulgaria, Serbia, Ungaria.'),
    // mediu
    e('Ce paralelă trece prin România?', null, 'de 45°', ['de 0°', 'de 90°'], 'Paralela de patruzeci și cinci de grade, la jumătatea drumului dintre Ecuator și Pol.'),
    e('Pe ce fluviu e mai ales granița cu Bulgaria?', null, 'Dunărea', ['Prutul', 'Mureșul']),
    e('Care capitale vecine sunt pe Dunăre?', null, 'Belgrad și Budapesta', ['Sofia și Chișinău', 'Kiev și Sofia'], 'Dunărea trece prin Belgrad și Budapesta.'),
    // de gândire
    e('Pornești de la Timișoara spre sud-vest. Ce țară vecină întâlnești?', null, 'Serbia', ['Ucraina', 'Republica Moldova'], 'La sud-vest este Serbia.'),
    e('Care propoziție este adevărată?', null, 'Marea Neagră nu este o țară vecină.', ['Budapesta este capitala României.', 'România are graniță cu Franța.'], 'Vecinii sunt cinci țări. Marea Neagră doar ne mărginește.'),
    e('Cu ce țară vecină avem granița pe brațul Chilia, în Deltă?', null, 'Ucraina', ['Bulgaria', 'Ungaria'], 'Ucraina ne e vecină și la est, lângă Delta Dunării.'),
  ];
}
