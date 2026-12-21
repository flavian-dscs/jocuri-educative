// Geografie, clasa a IV-a: Regiunea în care trăiesc. Regiunile istorice și geografice ale României (Transilvania, Banat,
// Crișana, Maramureș, Bucovina, Moldova, Muntenia, Oltenia, Dobrogea); planul de prezentare a unei regiuni: poziție, limite,
// caracteristici naturale (relief, climă, ape, vegetație), resurse, activități ale oamenilor și orașe; exemplul Olteniei
// (Carpații Meridionali, Oltul, Dunărea; Jiul; cărbune, sare, hidrocentrala de la Porțile de Fier; Craiova, ceramica de
// Horezu). Fiecare copil își caracterizează apoi regiunea lui. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-regiunea-mea', titlu: 'Regiunea în care trăiesc', icon: '🧭', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-regiunea-mea'] };
export const CAPITOLE = ['Pornim', 'Regiunile țării', 'Cum prezentăm o regiune', 'Exemplu: Oltenia', 'Regula'];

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

const REGIUNI = [
  ['Maramureș', 24.0, 47.72], ['Crișana', 22.0, 46.85], ['Banat', 21.75, 45.45], ['Transilvania', 24.5, 46.35], ['Bucovina', 26.0, 47.72],
  ['Moldova', 27.3, 46.75], ['Muntenia', 26.0, 44.75], ['Oltenia', 23.6, 44.45], ['Dobrogea', 28.45, 44.45],
];
const etReg = (lum = []) => REGIUNI.map(([n, lon, lat], i) => ({ ...pe(`r${i}`, n, lon, lat, lum.includes(n) ? '#fed7aa' : '#fffbea', 13), ...(lum.includes(n) ? { lumina: true } : {}) }));
const OLTENIA = [[22.4, 44.72], [22.5, 45.1], [23, 45.35], [23.6, 45.45], [24.3, 45.55], [24.37, 45.1], [24.37, 44.43], [24.75, 43.72], [24.1, 43.7], [23.5, 43.83], [22.88, 43.99], [22.68, 44.22], [22.5, 44.48], [22.68, 44.62], [22.45, 44.7]];
const OLT = [[24.3, 45.62], [24.37, 45.1], [24.37, 44.43], [24.75, 43.72]];
const hartaOlt = (lum = []) => harta({ zone: [[OLTENIA, '#fde68a']], linii: [[OLT, '#2563eb', 5]], lum });
const LIMITE = [pe('lm', 'Carpații Meridionali', 23.4, 45.85, '#fed7aa', 13), pe('lo', '⬅ râul Olt', 25.15, 44.75, '#bfdbfe', 13), pe('ld', '⬇ Dunărea', 23.4, 43.45, '#bfdbfe', 13)];
const PLAN = [
  et('p1', '1. POZIȚIA: unde este în țară?', 312, 50, '#fde68a', 19), et('p2', '2. LIMITELE: ce o mărginește?', 312, 105, '#fde68a', 19),
  et('p3', '3. NATURA: relief, climă, ape, plante', 312, 160, '#bbf7d0', 19), et('p4', '4. RESURSELE: ce bogății are?', 312, 215, '#fef3c7', 19),
  et('p5', '5. OAMENII: activități și orașe', 312, 270, '#bfdbfe', 19),
];
const BOGATII = [ob('b1', '⚫', 'cărbune', 110, 110, 60), ob('b2', '🧂', 'sare', 250, 110, 60), ob('b3', '⚡', 'hidrocentrala Porțile de Fier', 400, 110, 60), ob('b4', '🏺', 'ceramica de Horezu', 530, 110, 60), et('b5', 'orașe: Craiova, Târgu Jiu, Râmnicu Vâlcea, Drobeta-Turnu Severin', 312, 250, '#fef3c7', 15)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Până acum am cunoscut localitatea ta și treptele de relief ale țării. Azi facem un pas la mijloc: regiunea în care trăiești.', s: { obiecte: [et('s1', '🏡 localitatea mea', 312, 80, '#bbf7d0', 22), et('s2', '🗺️ regiunea mea', 312, 160, '#fde68a', 22), et('s3', '🇷🇴 țara mea: România', 312, 240, '#bfdbfe', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Bunicul spune mereu că el e moldovean, iar vecinul nostru că e oltean. Ce înseamnă asta?' },
  { c: 'B', poza: 'arata', t: 'Înseamnă că ei vin din regiuni diferite ale țării. O regiune este o parte mare a țării, cu natura ei, cu istoria ei și cu obiceiurile oamenilor de acolo.', s: { obiecte: [harta(), ...etReg()] } },

  // Regiunile țării
  { cap: 1, c: 'B', poza: 'arata', t: 'Privește harta. În interiorul arcului carpatic este Transilvania. În nord sunt Maramureșul și Bucovina, în vest, Crișana și Banatul.', s: { obiecte: [harta(), ...etReg(['Transilvania', 'Maramureș', 'Bucovina', 'Crișana', 'Banat'])] } },
  { c: 'B', poza: 'arata', t: 'În est este Moldova, în sud sunt Muntenia și Oltenia, iar între Dunăre și Marea Neagră, Dobrogea. Fiecare regiune are portul popular, cântecele și mâncărurile ei.', s: { obiecte: [harta(), ...etReg(['Moldova', 'Muntenia', 'Oltenia', 'Dobrogea'])] } },
  { c: 'B', q: { text: 'Ce regiune se află între Dunăre și Marea Neagră?', var: ['Dobrogea', 'Banatul', 'Maramureșul'], corect: 'Dobrogea', bine: 'Corect! Dobrogea este în sud-est, între Dunăre și Marea Neagră.', rau: 'Banatul e în vest, Maramureșul în nord. Între Dunăre și mare este Dobrogea.' }, s: { obiecte: [harta(), ...etReg()] } },

  // Cum prezentăm o regiune
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să prezentăm o regiune, geografii urmează un plan, mereu în aceeași ordine. Mai întâi poziția: în ce parte a țării se află. Apoi limitele: ce o mărginește, de exemplu un râu, un munte sau o graniță.', s: { obiecte: cu(PLAN, ['p1', 'p2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi natura: relieful, clima, apele, plantele și animalele. Urmează resursele, adică bogățiile, iar la final, oamenii: cu ce se ocupă și ce orașe au.', s: { obiecte: cu(PLAN, ['p3', 'p4', 'p5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce începem prezentarea unei regiuni?', var: ['cu poziția ei în țară', 'cu orașele', 'cu mâncărurile preferate'], corect: 'cu poziția ei în țară', bine: 'Bravo! Întâi aflăm unde este regiunea, apoi ce o mărginește.', rau: 'Orașele vin la final. Începem cu poziția: unde se află regiunea în țară.' }, s: { obiecte: PLAN } },

  // Exemplu: Oltenia
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai să prezentăm împreună o regiune, ca exemplu: Oltenia. Poziția: Oltenia se află în sud-vestul țării.', s: { obiecte: [hartaOlt(), pe('on', 'OLTENIA', 23.5, 44.6, '#fed7aa', 16)] } },
  { c: 'B', poza: 'arata', t: 'Limitele: la nord, Carpații Meridionali; la est, râul Olt, de la care vine și numele regiunii; la sud și la vest, Dunărea.', s: { obiecte: [hartaOlt(['me']), pe('on', 'OLTENIA', 23.5, 44.6, '#fed7aa', 16), ...LIMITE] } },
  { c: 'B', q: { text: 'De la ce râu vine numele Olteniei?', var: ['de la Olt', 'de la Prut', 'de la Mureș'], corect: 'de la Olt', bine: 'Corect! Oltul mărginește regiunea la est și i-a dat numele.', rau: 'Prutul e în est, la granița cu Republica Moldova. Oltenia își are numele de la râul Olt.' } },
  { c: 'B', poza: 'arata', t: 'Natura: în nord sunt munți și dealuri, în sud, câmpie. Râul Jiu străbate regiunea de la nord la sud. Resursele: cărbune, sare și apa Dunării, folosită la hidrocentrala de la Porțile de Fier, care face curent electric.', s: { obiecte: cu(BOGATII, ['b1', 'b2', 'b3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Oamenii lucrează în mine, în centrale electrice, în fabrici și în agricultură. La Horezu, olarii fac o ceramică frumoasă, cunoscută în toată lumea. Cel mai mare oraș este Craiova.', s: { obiecte: cu(BOGATII, ['b4', 'b5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care este cel mai mare oraș din Oltenia?', var: ['Craiova', 'Iași', 'Constanța'], corect: 'Craiova', bine: 'Bravo! Craiova este cel mai mare oraș al Olteniei.', rau: 'Iașiul este în Moldova, Constanța în Dobrogea. Cel mai mare oraș al Olteniei este Craiova.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum pot face și eu la fel pentru regiunea mea! Mai întâi o caut pe hartă.' },
  { c: 'B', poza: 'arata', t: 'Exact! Regiunea ta poate fi alta decât Oltenia. Caut-o pe hartă și răspunde, pe rând, la cele cinci întrebări ale planului.', s: { obiecte: PLAN } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum prezentăm o regiune.', s: { obiecte: [], card: { titlu: '⭐ Regiunea în care trăiesc', randuri: ['O regiune este o parte mare a țării, cu natura și obiceiurile ei.', 'Planul: poziția, limitele, natura, resursele, oamenii.', 'Regiunile: Transilvania, Banat, Crișana, Maramureș, Bucovina, Moldova, Muntenia, Oltenia, Dobrogea.', 'Exemplu: Oltenia, în sud-vest, între Carpați, Olt și Dunăre.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Planul: poziția, limitele, natura, resursele, oamenii.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce regiune se află în interiorul arcului carpatic?', 'Transilvania', ['Dobrogea', 'Oltenia'], 'Transilvania este înconjurată de Carpați.'),
    e('Ce mărginește Oltenia la sud și la vest?', 'Dunărea', ['Marea Neagră', 'Prutul'], 'Dunărea curge la sudul și la vestul Olteniei.'),
    e('În planul de prezentare, după poziție urmează:', 'limitele', ['orașele', 'resursele'], 'Întâi unde este, apoi ce o mărginește.'),
    e('Ce regiune se află în estul țării?', 'Moldova', ['Banatul', 'Crișana'], 'Moldova este în est, până la Prut.'),
    e('Ce produce o hidrocentrală?', 'curent electric', ['sare', 'cărbune'], 'Apa care curge învârte turbinele și face curent electric.'),
    e('Ce regiuni sunt în vestul țării?', 'Crișana și Banatul', ['Moldova și Bucovina', 'Muntenia și Dobrogea'], 'Crișana și Banatul sunt în vest, lângă Câmpia de Vest.'),
  ];
}
