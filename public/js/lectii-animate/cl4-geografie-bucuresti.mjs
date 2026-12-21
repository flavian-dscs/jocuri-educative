// Geografie, clasa a IV-a: Orașul București – capitala României. Ce înseamnă capitală (Parlamentul, Guvernul, Președinția);
// poziția (sud-estul țării, în Câmpia Română, pe Dâmbovița, cu râul Colentina și lacurile lui), clima; cel mai mare oraș al
// țării; puțină istorie (legenda lui Bucur, primul document din 1459, capitală din 1862); clădiri și locuri cunoscute
// (Palatul Parlamentului, Ateneul Român, Arcul de Triumf, Muzeul Satului, Cișmigiu); activități, transport (metrou, gară,
// aeroport). Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-bucuresti', titlu: 'Orașul București – capitala României', icon: '🏙️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-bucuresti'] };
export const CAPITOLE = ['Pornim', 'Unde se află', 'Puțină istorie', 'Locuri și oameni', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });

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

// un oraș pe hartă: semnul în locul lui, eticheta alături (lângă București e prea puțin loc)
const loc = (k, e, nume, lon, lat, lonE, latE, bg = '#fffbea', m = 20) => [...punct(k, e, '', lon, lat, m), pe(`${k}-l`, nume, lonE, latE, bg, 14)];
const BUC = loc('buc', '⭐', 'București ➜', 26.1, 44.43, 24.6, 44.45, '#fecaca', 26);
const hartaB = () => harta({ pete: [[26.0, 44.35, 112, 22, '#4ade80']] });
const CAPITALA = [ob('c1', '🏛️', 'Parlamentul', 140, 130, 74), ob('c2', '🏢', 'Guvernul', 312, 130, 74), ob('c3', '🏰', 'Președinția', 484, 130, 74), et('c4', 'capitala: aici se conduce țara', 312, 270, '#fde68a', 22)];
const ISTORIE = [et('i1', '📜 legenda: ciobanul Bucur', 312, 80, '#fef3c7', 21), et('i2', '1459: primul document cu numele orașului', 312, 160, '#fef3c7', 19), et('i3', '1862: capitala țării unite', 312, 240, '#fef3c7', 21)];
const LOCURI = [
  ob('l1', '🏛️', 'Palatul Parlamentului', 110, 100, 62), ob('l2', '🎻', 'Ateneul Român', 312, 100, 62), ob('l3', '🏟️', 'Arcul de Triumf', 514, 100, 62),
  ob('l4', '🏡', 'Muzeul Satului', 200, 240, 62), ob('l5', '🌳', 'Parcul Cișmigiu', 424, 240, 62),
];
const OAMENI = [ob('o1', '🚇', 'metroul', 100, 120, 64), ob('o2', '🚆', 'Gara de Nord', 250, 120, 64), ob('o3', '✈️', 'aeroportul', 390, 120, 64), ob('o4', '🎓', 'universități', 530, 120, 64), et('o5', 'fabrici, magazine, bănci, teatre, muzee', 312, 260, '#fef3c7', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi vizităm cel mai mare oraș al țării noastre: Bucureștiul, capitala României.', s: { obiecte: [ob('s1', '🏙️', '', 312, 160, 140)] } },
  { c: 'C', poza: 'gandeste', t: 'Știu că Bucureștiul e capitala. Dar ce înseamnă, de fapt, capitală?' },
  { c: 'B', poza: 'arata', t: 'Capitala este orașul din care se conduce țara. În București lucrează Parlamentul, care face legile, Guvernul și Președintele României.', s: { obiecte: CAPITALA } },
  { c: 'B', q: { text: 'Ce este capitala unei țări?', var: ['orașul din care se conduce țara', 'cel mai vechi sat', 'orașul de lângă mare'], corect: 'orașul din care se conduce țara', bine: 'Corect! În capitală lucrează Parlamentul, Guvernul și Președintele.', rau: 'Capitala nu este neapărat cel mai vechi loc sau lângă mare. Este orașul din care se conduce țara.' } },

  // Unde se află
  { cap: 1, c: 'B', poza: 'arata', t: 'Bucureștiul se află în sud-estul țării, în Câmpia Română. Prin oraș curge râul Dâmbovița. Prin nordul orașului trece râul Colentina, cu un șir de lacuri.', s: { obiecte: [hartaB(), ...BUC] } },
  { c: 'B', poza: 'arata', t: 'Fiind la câmpie, Bucureștiul are veri calde și ierni reci, uneori cu viscol. Este cel mai mare oraș al țării și are cei mai mulți locuitori.', s: { obiecte: [ob('v1', '☀️', 'veri calde', 200, 150, 90), ob('v2', '❄️', 'ierni reci', 424, 150, 90)] } },
  { c: 'B', q: { text: 'Ce râu curge prin București?', var: ['Dâmbovița', 'Mureșul', 'Prutul'], corect: 'Dâmbovița', bine: 'Bravo! Dâmbovița străbate Bucureștiul.', rau: 'Mureșul curge prin Transilvania, iar Prutul la granița de est. Prin București curge Dâmbovița.' }, s: { obiecte: [hartaB(), ...BUC] } },

  // Puțină istorie
  { cap: 2, c: 'B', poza: 'arata', t: 'O legendă spune că orașul își are numele de la un cioban, Bucur, care și-ar fi așezat aici stâna. Numele orașului apare prima dată într-un document din anul o mie patru sute cincizeci și nouă.', s: { obiecte: cu(ISTORIE, ['i1', 'i2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai târziu, Bucureștiul a devenit capitala Țării Românești. Din anul o mie opt sute șaizeci și doi, după unirea Moldovei cu Țara Românească, este capitala țării unite.', s: { obiecte: cu(ISTORIE, 'i3', { lumina: true }) } },
  { c: 'B', q: { text: 'De la cine spune legenda că vine numele orașului?', var: ['de la ciobanul Bucur', 'de la un împărat roman', 'de la un pește'], corect: 'de la ciobanul Bucur', bine: 'Corect! Legenda îl pomenește pe ciobanul Bucur.', rau: 'Legenda spune că numele vine de la un cioban, Bucur, care și-a așezat aici stâna.' } },

  // Locuri și oameni
  { cap: 3, c: 'B', poza: 'arata', t: 'În București sunt multe locuri de văzut. Palatul Parlamentului este una dintre cele mai mari clădiri din lume. La Ateneul Român se țin concerte, iar Arcul de Triumf amintește de Marea Unire.', s: { obiecte: cu(LOCURI, ['l1', 'l2', 'l3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La Muzeul Satului poți vedea case țărănești vechi, aduse din toate regiunile țării. Iar în Parcul Cișmigiu te poți plimba printre copaci, pe lângă lac.', s: { obiecte: cu(LOCURI, ['l4', 'l5'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am fost la Muzeul Satului! Am intrat într-o casă din Maramureș, cu poartă de lemn sculptată.' },
  { c: 'B', q: { text: 'Unde poți vedea, în București, case țărănești vechi din toată țara?', var: ['la Muzeul Satului', 'la Gara de Nord', 'la aeroport'], corect: 'la Muzeul Satului', bine: 'Bravo! Muzeul Satului adună case vechi din toate regiunile.', rau: 'Gara și aeroportul sunt pentru călătorii. Casele țărănești vechi sunt la Muzeul Satului.' }, s: { obiecte: cu(LOCURI, 'l4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Bucureștenii lucrează în fabrici, magazine, bănci, spitale și școli. Aici sunt multe universități, teatre și muzee. Prin oraș circulă metroul, iar trenurile pleacă de la Gara de Nord. Aproape de oraș este cel mai mare aeroport al țării.', s: { obiecte: OAMENI } },
  { c: 'B', q: { text: 'Ce mijloc de transport circulă pe sub pământ, în București?', var: ['metroul', 'vaporul', 'avionul'], corect: 'metroul', bine: 'Corect! Metroul circulă prin tuneluri, pe sub oraș.', rau: 'Vaporul merge pe apă, avionul prin aer. Metroul circulă prin tuneluri, pe sub pământ.' }, s: { obiecte: cu(OAMENI, 'o1', { lumina: true }) } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre București.', s: { obiecte: [], card: { titlu: '⭐ Bucureștiul', randuri: ['Capitala României: de aici se conduce țara.', 'În sud-est, în Câmpia Română, pe râul Dâmbovița.', 'Cel mai mare oraș al țării.', 'Palatul Parlamentului, Ateneul Român, Arcul de Triumf, Muzeul Satului.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Bucureștiul: capitala, în Câmpia Română, pe Dâmbovița.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('În ce formă de relief se află Bucureștiul?', null, 'în Câmpia Română', ['în Carpați', 'în Delta Dunării']),
    e('Cum se numește orașul din care se conduce o țară?', null, 'capitală', ['reședință de comună', 'port'], 'Capitala este orașul din care se conduce țara.'),
    e('Ce clădire din București este una dintre cele mai mari din lume?', null, 'Palatul Parlamentului', ['Ateneul Român', 'Gara de Nord'], 'Palatul Parlamentului este uriaș.'),
    e('Ce râu trece prin nordul Bucureștiului, cu un șir de lacuri?', null, 'Colentina', ['Oltul', 'Siretul'], 'Colentina formează un șir de lacuri în nordul orașului.'),
    e('Din 1862, Bucureștiul este:', 'Din o mie opt sute șaizeci și doi, Bucureștiul este:', 'capitala țării unite', ['un sat de pescari', 'o cetate dacică'], 'După Unirea Principatelor, Bucureștiul a devenit capitala țării unite.'),
    e('Unde se țin concerte, în București?', null, 'la Ateneul Român', ['la Arcul de Triumf', 'la Muzeul Satului'], 'Ateneul Român este o sală de concerte foarte frumoasă.'),
  ];
}
