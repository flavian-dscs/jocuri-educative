// Geografie, clasa a IV-a (varianta Integrală): Regiunea în care trăiesc — toată lecția de la școală, spusă concis.
// Ce știm deja: orizontul local, România; localitate → regiune → țară. Ce este o regiune (parte mare a țării, cu natura,
// istoria și obiceiurile ei, cu mai multe județe; regiuni istorice); cele nouă regiuni (Transilvania, Maramureș, Bucovina,
// Crișana, Banat, Moldova, Muntenia, Oltenia, Dobrogea). Planul de prezentare: poziție, limite, caracteristici naturale,
// resurse, oameni și activități. Exemplul complet al Olteniei. Fiecare regiune pe scurt (poziție, natură, orașe).
// Exersăm: prezentăm Dobrogea. Capcane: regiunea nu e județ; Moldova nu e Republica Moldova; limitele nu sunt un gard.
// Aplicăm: fișa regiunii mele. Varianta De bază: cl4-geografie-regiunea-mea. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-regiunea-mea-integral', baza: 'cl4-geografie-regiunea-mea', titlu: 'Regiunea în care trăiesc', icon: '🧭', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-regiunea-mea'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Regiunile României', 'Cum prezentăm o regiune', 'Exemplu: Oltenia', 'Regiunile din nord și vest', 'Regiunile din est și sud', 'Exersăm și capcane', 'Fișa lecției'];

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
const reg = (...lum) => [harta(), ...etReg(lum)];
const OLTENIA = [[22.4, 44.72], [22.5, 45.1], [23, 45.35], [23.6, 45.45], [24.3, 45.55], [24.37, 45.1], [24.37, 44.43], [24.75, 43.72], [24.1, 43.7], [23.5, 43.83], [22.88, 43.99], [22.68, 44.22], [22.5, 44.48], [22.68, 44.62], [22.45, 44.7]];
const DOBROGEA = [[28.2, 45.47], [28.47, 45.3], [28.9, 45.4], [29.3, 45.44], [29.7, 45.25], [29.66, 45.12], [29.6, 44.85], [29.1, 44.75], [28.9, 44.5], [28.7, 44.3], [28.65, 44.17], [28.6, 43.95], [28.58, 43.74], [28, 43.85], [27.6, 43.98], [27.27, 44.12], [27.75, 44.2], [28.03, 44.34], [27.95, 44.7], [27.95, 45.1], [27.97, 45.27], [28.05, 45.42]];
const OLT = [[24.3, 45.62], [24.37, 45.1], [24.37, 44.43], [24.75, 43.72]];
const JIU = [[23.3, 45.4], [23.3, 45.0], [23.8, 44.35], [23.9, 43.8]];
const hartaOlt = (lum = []) => harta({ zone: [[OLTENIA, '#fde68a']], linii: [[OLT, '#2563eb', 5], [JIU, '#3b82f6', 3]], lum });
const hartaDob = () => harta({ zone: [[DOBROGEA, '#fde68a']] });
const ON = pe('on', 'OLTENIA', 23.0, 44.55, '#fed7aa', 16);
const LIMITE = [pe('lm', 'Carpații Meridionali', 23.4, 45.85, '#fed7aa', 13), pe('lo', '⬅ râul Olt', 25.15, 44.75, '#bfdbfe', 13), pe('ld', '⬇ Dunărea', 23.4, 43.45, '#bfdbfe', 13)];

const SCARA = [et('s1', '🏡 localitatea mea', 312, 70, '#bbf7d0', 22), et('s2', '🗺️ regiunea mea', 312, 150, '#fde68a', 22), et('s3', '🇷🇴 țara mea: România', 312, 230, '#bfdbfe', 22), ALB('s4', 'de la mic la mare', 312, 300, 19)];
const DEF = [et('d0', 'REGIUNEA', 312, 50, '#fde68a', 26), ob('d1', '🏞️', 'natura ei', 110, 160, 64), ob('d2', '📜', 'istoria ei', 250, 160, 64), ob('d3', '🎶', 'obiceiurile ei', 380, 160, 64), ob('d4', '🗂️', 'mai multe județe', 520, 160, 64), et('d5', 'o parte mare a țării', 312, 290, '#fef3c7', 20)];
const PLAN = [
  et('p1', '1. POZIȚIA: unde este în țară?', 312, 50, '#fde68a', 19), et('p2', '2. LIMITELE: ce o mărginește?', 312, 105, '#fde68a', 19),
  et('p3', '3. NATURA: relief, climă, ape, plante, animale', 312, 160, '#bbf7d0', 19), et('p4', '4. RESURSELE: ce bogății are?', 312, 215, '#fef3c7', 19),
  et('p5', '5. OAMENII: activități, orașe, tradiții', 312, 270, '#bfdbfe', 19),
];
const NATURA = [et('n1', '⛰️ nord: munți și Subcarpați', 312, 60, '#fed7aa', 19), et('n2', '🏞️ mijloc: Podișul Getic', 312, 115, '#fde68a', 19), et('n3', '🌾 sud: câmpie, până la Dunăre', 312, 170, '#bbf7d0', 19), et('n4', '💧 râurile Jiu și Olt', 312, 225, '#bfdbfe', 19), et('n5', '☀️ veri calde, mai ales în sud', 312, 280, '#fef3c7', 19)];
const PLANTE = [et('v1', '🌲 sus: păduri de fag și brad', 312, 70, '#bbf7d0', 19), et('v2', '🌳 pe dealuri: păduri de stejar, vii, livezi', 312, 135, '#d9f99d', 19), et('v3', '🌾 în sud: grâu, porumb, legume', 312, 200, '#fef3c7', 19), et('v4', '🍉 pe nisipurile din sud: pepeni', 312, 265, '#fef3c7', 19)];
const RESURSE = [ob('b1', '⚫', 'cărbune', 90, 110, 58), ob('b2', '🛢️', 'petrol', 210, 110, 58), ob('b3', '🧂', 'sare', 330, 110, 58), ob('b4', '⚡', 'Porțile de Fier', 450, 110, 58), ob('b5', '🍇', 'vii', 560, 110, 58), et('b6', 'hidrocentrala de la Porțile de Fier, pe Dunăre', 312, 250, '#bfdbfe', 17)].map((o) => (o.l && o.l.length > 12 ? { ...o, cls: 'ingust' } : o));
const OAMENI = [ob('o1', '🏺', 'ceramica de Horezu', 160, 110, 70), ob('o2', '🏭', 'mine, centrale, fabrici', 464, 110, 70), et('o3', 'Craiova: cel mai mare oraș', 312, 220, '#fef3c7', 19), et('o4', 'Târgu Jiu, Râmnicu Vâlcea, Drobeta-Turnu Severin', 312, 270, '#fef3c7', 16)].map((o) => (o.l && o.l.length > 12 ? { ...o, cls: 'ingust' } : o));
// carte de vizită a unei regiuni, pe hartă: regiunea luminată și un cartonaș jos
const vizita = (nume, rand) => [...reg(...[].concat(nume)), et('vz', rand, 312, 345, '#fef3c7', 15)];
const DOB = [
  et('d1', '1. sud-estul țării', 312, 50, '#fde68a', 18), et('d2', '2. Dunărea, Marea Neagră, Bulgaria', 312, 100, '#fde68a', 18),
  et('d3', '3. Podișul Dobrogei, Delta; climă secetoasă', 312, 150, '#bbf7d0', 18), et('d4', '4. pește, piatră, vânt și soare', 312, 200, '#fef3c7', 18),
  et('d5', '5. portul Constanța, litoralul, viile', 312, 250, '#bfdbfe', 18),
];
const CAPCANE = [et('c1', 'REGIUNE: mare, cu mai multe județe', 312, 60, '#fde68a', 19), et('c2', 'JUDEȚ: o parte a regiunii', 312, 115, '#fef3c7', 19), et('c3', 'Moldova (Iași): regiune a României', 312, 185, '#fde68a', 19), et('c4', 'Republica Moldova (Chișinău): țară vecină', 312, 240, '#bfdbfe', 19), et('c5', 'limitele: râuri, munți, nu garduri', 312, 305, '#bbf7d0', 19)];
const FISA_REG = [et('f0', '📝 FIȘA REGIUNII MELE', 312, 40, '#fde68a', 22), ALB('f1', '1. Regiunea mea se află în ………', 312, 95), ALB('f2', '2. Este mărginită de ………', 312, 140), ALB('f3', '3. Relieful, apele și clima: ………', 312, 185), ALB('f4', '4. Bogății: ………', 312, 230), ALB('f5', '5. Oamenii lucrează în ………; orașe: ………', 312, 275)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi învățăm toată lecția despre regiunea în care trăiești: ce este o regiune, care sunt regiunile României și cum prezentăm una, ca un adevărat geograf.', s: { obiecte: SCARA } },
  { c: 'C', poza: 'gandeste', t: 'Bunica e din Maramureș și cântă altfel decât bunicul, care e din Muntenia. Și mâncărurile lor sunt diferite!' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că vin din regiuni diferite. Hai să aflăm ce înseamnă asta!' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai cunoscut deja orizontul local: localitatea ta, cu relieful, apele și oamenii ei. Ai învățat și despre România: relieful, clima, apele, resursele și activitățile oamenilor.', s: { obiecte: SCARA } },
  { c: 'B', poza: 'arata', t: 'Regiunea stă la mijloc: este mai mare decât localitatea și mai mică decât țara. Ea cuprinde multe localități.', s: { obiecte: cu(SCARA, 's2', { lumina: true }) } },
  { c: 'B', q: { text: 'Care șir merge de la mic la mare?', var: ['localitate, regiune, țară', 'țară, localitate, regiune', 'regiune, țară, localitate'], corect: 'localitate, regiune, țară', bine: 'Corect! Localitatea e în regiune, iar regiunea e în țară.', rau: 'Cea mai mică e localitatea, apoi regiunea, iar cea mai mare e țara.' }, s: { obiecte: SCARA } },

  // Regiunile României
  { cap: 2, c: 'B', poza: 'arata', t: 'O regiune este o parte mare a țării, care are natura ei, istoria ei și obiceiurile ei: portul popular, cântecele, mâncărurile, chiar și felul de a vorbi. O regiune cuprinde mai multe județe.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Regiunile au nume vechi, din istorie, de aceea le numim și regiuni istorice. Transilvania este în interiorul arcului carpatic. Maramureșul și Bucovina sunt în nord, iar Crișana și Banatul, în vest.', s: { obiecte: reg('Transilvania', 'Maramureș', 'Bucovina', 'Crișana', 'Banat') } },
  { c: 'B', poza: 'arata', t: 'Moldova este în est, până la Prut. Muntenia și Oltenia sunt în sud, despărțite de râul Olt. Dobrogea este în sud-est, între Dunăre și Marea Neagră.', s: { obiecte: reg('Moldova', 'Muntenia', 'Oltenia', 'Dobrogea') } },
  { c: 'C', poza: 'gandeste', t: 'Deci Oltenia e la vest de Olt, iar Muntenia, la est de el. Și Bucureștiul e în Muntenia!' },
  { c: 'B', q: { text: 'Ce râu desparte Oltenia de Muntenia?', var: ['Oltul', 'Mureșul', 'Prutul'], corect: 'Oltul', bine: 'Bravo! Chiar numele Olteniei vine de la Olt.', rau: 'Prutul e la granița de est, Mureșul curge prin Transilvania. Oltenia și Muntenia sunt despărțite de Olt.' }, s: { obiecte: reg('Oltenia', 'Muntenia') } },
  { c: 'B', q: { text: 'Ce regiune se află în interiorul arcului carpatic?', var: ['Transilvania', 'Dobrogea', 'Oltenia'], corect: 'Transilvania', bine: 'Corect! Transilvania e înconjurată de Carpați.', rau: 'Dobrogea e lângă mare, Oltenia în sud. În interiorul arcului carpatic este Transilvania.' }, s: { obiecte: reg('Transilvania') } },

  // Cum prezentăm o regiune
  { cap: 3, c: 'B', poza: 'arata', t: 'Ca să prezentăm orice regiune, folosim un plan cu cinci pași, mereu în aceeași ordine: poziția, limitele, natura, resursele și oamenii.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'La poziție spunem în ce parte a țării este. La limite, ce o mărginește: munți, râuri, mare, granițe. La natură: relieful, clima, apele, plantele și animalele. La resurse: bogățiile. La oameni: ce lucrează, ce orașe mari sunt și ce tradiții au.', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'Care este primul pas din planul de prezentare?', var: ['poziția', 'resursele', 'oamenii'], corect: 'poziția', bine: 'Corect! Întâi spunem unde se află regiunea.', rau: 'Planul începe cu poziția: unde se află regiunea în țară.' }, s: { obiecte: cu(PLAN, 'p1', { lumina: true }) } },

  // Exemplu: Oltenia
  { cap: 4, c: 'B', poza: 'arata', t: 'Încercăm planul pe Oltenia. Poziția: în sud-vestul țării. Limitele: la nord, Carpații Meridionali; la est, râul Olt; la sud și la vest, Dunărea.', s: { obiecte: [hartaOlt(['me']), ON, ...LIMITE] } },
  { c: 'B', poza: 'arata', t: 'Natura: relieful coboară în trepte. În nord sunt munți și Subcarpați, la mijloc Podișul Getic, în sud câmpia. Jiul străbate regiunea de la nord la sud, iar Oltul o mărginește la est. Verile sunt calde, mai ales în sud.', s: { obiecte: NATURA } },
  { c: 'B', poza: 'arata', t: 'Sus, pe munți, sunt păduri de fag și brad. Pe dealuri sunt păduri de stejar, vii și livezi. În sud se cultivă grâu, porumb și legume, iar pe nisipurile de lângă Dunăre, pepeni.', s: { obiecte: PLANTE } },
  { c: 'B', q: { text: 'Cum coboară relieful Olteniei, de la nord la sud?', var: ['munți, dealuri și podiș, apoi câmpie', 'câmpie, apoi munți', 'numai munți'], corect: 'munți, dealuri și podiș, apoi câmpie', bine: 'Corect! Relieful coboară în trepte, până la Dunăre.', rau: 'În nord sunt munții, în sud e câmpia. Între ele sunt dealurile și Podișul Getic.' }, s: { obiecte: NATURA } },
  { c: 'B', poza: 'arata', t: 'Resursele: cărbune, petrol și sare. Pe Dunăre, la Porțile de Fier, este cea mai mare hidrocentrală a țării, care face curent electric din puterea apei.', s: { obiecte: RESURSE } },
  { c: 'B', poza: 'arata', t: 'Oamenii lucrează în mine, în centrale electrice, în fabrici și în agricultură. La Horezu, olarii fac o ceramică ocrotită ca bogăție a lumii întregi. Cel mai mare oraș este Craiova; altele sunt Târgu Jiu, Râmnicu Vâlcea și Drobeta-Turnu Severin.', s: { obiecte: OAMENI } },
  { c: 'B', q: { text: 'Ce face hidrocentrala de la Porțile de Fier?', var: ['curent electric din puterea apei', 'sare din apa Dunării', 'ceramică'], corect: 'curent electric din puterea apei', bine: 'Bravo! Apa Dunării învârte turbinele.', rau: 'O hidrocentrală folosește puterea apei ca să facă curent electric.' }, s: { obiecte: cu(RESURSE, 'b4', { lumina: true }) } },
  { c: 'B', q: { text: 'Care este cel mai mare oraș din Oltenia?', var: ['Craiova', 'Constanța', 'Iași'], corect: 'Craiova', bine: 'Corect!', rau: 'Constanța e în Dobrogea, Iașiul în Moldova. Cel mai mare oraș al Olteniei este Craiova.' }, s: { obiecte: OAMENI } },

  // Regiunile din nord și vest
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum, fiecare regiune pe scurt, ca să o găsești pe a ta. Transilvania: în interiorul arcului carpatic, cu Podișul Transilvaniei, râurile Mureș, Olt și Someș, gaze naturale și sare. Orașe: Cluj-Napoca, Brașov, Sibiu, Alba Iulia.', s: { obiecte: vizita('Transilvania', 'podiș înconjurat de munți · Cluj-Napoca, Brașov, Sibiu') } },
  { c: 'B', poza: 'arata', t: 'Maramureșul: în nord, cu munți, depresiunea Maramureșului și râul Tisa la graniță. Este cunoscut pentru bisericile vechi de lemn și porțile de lemn sculptate. Orașe: Baia Mare, Sighetu Marmației.', s: { obiecte: vizita('Maramureș', 'munți, depresiune, porți de lemn · Baia Mare') } },
  { c: 'B', poza: 'arata', t: 'Crișana: în vest, între Someș și Mureș, străbătută de Crișuri, cu Câmpia de Vest și o parte din Munții Apuseni. Orașe: Oradea, Arad. Banatul: în sud-vest, între Mureș, Dunăre și Carpați, cu câmpie și Munții Banatului. Orașe: Timișoara, Reșița.', s: { obiecte: vizita(['Crișana', 'Banat'], 'Crișana: Oradea, Arad · Banat: Timișoara, Reșița') } },
  { c: 'B', q: { text: 'În ce regiune se află orașul Timișoara?', var: ['Banat', 'Bucovina', 'Dobrogea'], corect: 'Banat', bine: 'Bravo! Timișoara este cel mai mare oraș al Banatului.', rau: 'Bucovina e în nord, Dobrogea în sud-est. Timișoara este în Banat, în vest.' }, s: { obiecte: reg('Banat') } },
  { c: 'B', q: { text: 'Ce regiune este cunoscută pentru bisericile vechi și porțile de lemn?', var: ['Maramureș', 'Dobrogea', 'Muntenia'], corect: 'Maramureș', bine: 'Corect! Meșterii din Maramureș sculptează lemnul de foarte mult timp.', rau: 'Porțile și bisericile vechi de lemn sunt semnul Maramureșului.' }, s: { obiecte: reg('Maramureș') } },

  // Regiunile din est și sud
  { cap: 6, c: 'B', poza: 'arata', t: 'Bucovina: în nord-est, cu munți împăduriți și Podișul Sucevei. Este cunoscută pentru mănăstirile vechi, pictate și pe pereții de afară. Oraș: Suceava.', s: { obiecte: vizita('Bucovina', 'munți împăduriți, mănăstiri pictate · Suceava') } },
  { c: 'B', poza: 'arata', t: 'Moldova: în est, între Carpați și Prut, cu Subcarpați și Podișul Moldovei, străbătută de Siret. Orașe: Iași, Bacău, Galați.', s: { obiecte: vizita('Moldova', 'Podișul Moldovei, Siret, Prut · Iași, Bacău, Galați') } },
  { c: 'B', poza: 'arata', t: 'Muntenia: în sud, la est de Olt, de la Carpați până la Dunăre, cu Subcarpați, Câmpia Română și Bărăganul; petrol și grâu. Orașe: București, capitala țării, Ploiești, Pitești, Brăila.', s: { obiecte: vizita('Muntenia', 'Câmpia Română, petrol · București, Ploiești') } },
  { c: 'B', poza: 'arata', t: 'Dobrogea: în sud-est, între Dunăre și Marea Neagră, cu Podișul Dobrogei și Delta Dunării. Orașe: Constanța, cu cel mai mare port, și Tulcea.', s: { obiecte: vizita('Dobrogea', 'podiș, Deltă, mare · Constanța, Tulcea') } },
  { c: 'B', q: { text: 'În ce regiune se află Bucureștiul?', var: ['Muntenia', 'Oltenia', 'Moldova'], corect: 'Muntenia', bine: 'Bravo! Capitala este în Muntenia, la est de Olt.', rau: 'Oltenia e la vest de Olt, Moldova în est. Bucureștiul este în Muntenia.' }, s: { obiecte: reg('Muntenia') } },
  { c: 'B', q: { text: 'Ce regiune se află între Dunăre și Marea Neagră?', var: ['Dobrogea', 'Bucovina', 'Crișana'], corect: 'Dobrogea', bine: 'Corect!', rau: 'Bucovina e în nord, Crișana în vest. Între Dunăre și mare este Dobrogea.' }, s: { obiecte: reg('Dobrogea') } },

  // Exersăm și capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum prezentăm împreună Dobrogea, după plan. Uită-te pe hartă: unde se află și ce o mărginește?', s: { obiecte: [hartaDob(), pe('dn', 'DOBROGEA', 28.5, 44.55, '#fed7aa', 15)] } },
  { c: 'C', poza: 'gandeste', t: 'E în sud-estul țării. La vest și la nord e Dunărea, la est e Marea Neagră, iar la sud, Bulgaria.', s: { obiecte: cu(DOB, ['d1', 'd2'], { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Natura: Podișul Dobrogei, cu Munții Măcinului, și Delta Dunării; este regiunea cu cele mai puține ploi. Resursele: peștele, piatra, vântul și soarele. Oamenii lucrează în portul Constanța, în turism, pe litoral, și în agricultură.', s: { obiecte: DOB } },
  { c: 'B', q: { text: 'Ce pas din plan am făcut când am spus „la est e Marea Neagră”?', var: ['limitele', 'resursele', 'oamenii'], corect: 'limitele', bine: 'Corect! Ce mărginește regiunea ține de limite.', rau: 'Marea Neagră mărginește Dobrogea la est. Asta ține de limite, al doilea pas.' }, s: { obiecte: DOB } },
  { c: 'B', poza: 'arata', t: 'Acum capcanele. Regiunea nu e același lucru cu județul: ea e mult mai mare și cuprinde mai multe județe. Moldova, regiunea din estul României, nu e Republica Moldova, țara vecină de dincolo de Prut. Iar limitele unei regiuni nu se văd ca un gard: urmează râuri sau munți.', s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'Orașul Iași se află:', var: ['în regiunea Moldova, în România', 'în Republica Moldova', 'în Dobrogea'], corect: 'în regiunea Moldova, în România', bine: 'Corect! Capitala Republicii Moldova este Chișinău.', rau: 'Atenție la nume! Iașiul este în regiunea Moldova, în România. Capitala Republicii Moldova este Chișinău.' }, s: { obiecte: cu(CAPCANE, ['c3', 'c4'], { lumina: true }) } },
  { c: 'B', q: { text: 'O regiune cuprinde de obicei:', var: ['mai multe județe', 'o singură localitate', 'mai multe țări'], corect: 'mai multe județe', bine: 'Bravo!', rau: 'O localitate e prea mică, iar mai multe țări înseamnă un continent. O regiune cuprinde mai multe județe.' }, s: { obiecte: cu(CAPCANE, ['c1', 'c2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum e rândul tău, {nume}. Caută-ți localitatea pe hartă, află în ce regiune este și completează în caiet fișa regiunii tale, rând cu rând.', s: { obiecte: FISA_REG } },
  { c: 'B', q: { text: 'Vrei să scrii ce bogății are regiunea ta. Pe ce rând al fișei scrii?', var: ['al patrulea, la resurse', 'primul, la poziție', 'al doilea, la limite'], corect: 'al patrulea, la resurse', bine: 'Corect! Bogățiile sunt resursele.', rau: 'Planul este: poziția, limitele, natura, resursele, oamenii. Bogățiile sunt resursele, al patrulea rând.' }, s: { obiecte: cu(FISA_REG, 'f4', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'La limite scriu râul mare de lângă noi și munții din zare. Iar la tradiții îi întreb pe bunici!' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre regiuni.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Regiunea: o parte mare a țării, cu natura, istoria și obiceiurile ei; are mai multe județe.', 'Regiunile: Transilvania, Maramureș, Bucovina, Crișana, Banat, Moldova, Muntenia, Oltenia, Dobrogea.', 'Planul: poziția, limitele, natura, resursele, oamenii.', 'Oltenia: sud-vest, între Carpați, Olt și Dunăre; Porțile de Fier; Craiova.', 'Oltul desparte Oltenia de Muntenia. Bucureștiul e în Muntenia.', 'Moldova (regiune, Iași) nu e Republica Moldova (Chișinău).'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['regiune: parte mare a țării, cu natura și obiceiurile ei', 'regiune istorică: regiune cu nume vechi, din istorie', 'poziție: locul unde se află', 'limite: ce mărginește o regiune', 'resurse: bogățiile unei regiuni'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Regiunea este o parte mare a țării, cu natura, istoria și obiceiurile ei. Ea cuprinde mai multe județe.',
    'Regiunile României: Transilvania (în interiorul arcului carpatic), Maramureș și Bucovina (nord), Crișana și Banat (vest), Moldova (est), Muntenia și Oltenia (sud, despărțite de Olt), Dobrogea (sud-est).',
    'O regiune se prezintă după plan: poziția, limitele, natura (relief, climă, ape, plante, animale), resursele, oamenii (activități, orașe, tradiții).',
    'Oltenia: în sud-vest, între Carpații Meridionali, Olt și Dunăre; munți, Podișul Getic, câmpie; cărbune, petrol, sare; hidrocentrala de la Porțile de Fier; Craiova.',
    'Orașe: Cluj-Napoca (Transilvania), Baia Mare (Maramureș), Suceava (Bucovina), Oradea (Crișana), Timișoara (Banat), Iași (Moldova), București (Muntenia), Craiova (Oltenia), Constanța (Dobrogea).',
    'Moldova, regiunea din estul României, nu este Republica Moldova, țara vecină.',
  ],
  cuvinte: [
    { cuvant: 'regiune', sens: 'parte mare a țării, cu natura, istoria și obiceiurile ei' },
    { cuvant: 'regiune istorică', sens: 'regiune cu nume vechi, din istorie' },
    { cuvant: 'poziție', sens: 'locul în care se află ceva' },
    { cuvant: 'limite', sens: 'ce mărginește o regiune: munți, râuri, mare, granițe' },
    { cuvant: 'resurse', sens: 'bogățiile naturale ale unui loc' },
  ],
  intrebari: [
    { q: 'Care sunt cei cinci pași ai planului de prezentare a unei regiuni?', r: 'Poziția, limitele, natura, resursele și oamenii.' },
    { q: 'Ce râu desparte Oltenia de Muntenia?', r: 'Râul Olt.' },
    { q: 'Ce regiuni se află în sudul României?', r: 'Oltenia și Muntenia, despărțite de Olt; în sud-est, Dobrogea.' },
  ],
};

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Planul: poziția, limitele, natura, resursele, oamenii. Oltul desparte Oltenia de Muntenia.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Regiunea este:', 'o parte mare a țării', ['o singură stradă', 'o țară vecină'], 'Regiunea cuprinde multe localități și mai multe județe.'),
    e('Ce regiune se află în sud-estul țării, lângă Marea Neagră?', 'Dobrogea', ['Maramureș', 'Crișana'], 'Dobrogea e între Dunăre și Marea Neagră.'),
    e('Care este primul pas când prezentăm o regiune?', 'poziția', ['resursele', 'oamenii'], 'Întâi spunem unde se află regiunea.'),
    e('În ce regiune se află Bucureștiul?', 'Muntenia', ['Oltenia', 'Banat'], 'Capitala e în Muntenia, la est de Olt.'),
    // mediu
    e('Ce regiune este în interiorul arcului carpatic?', 'Transilvania', ['Dobrogea', 'Muntenia'], 'Transilvania e înconjurată de Carpați.'),
    e('Care este cel mai mare oraș al Olteniei?', 'Craiova', ['Timișoara', 'Suceava']),
    e('În ce regiune este orașul Timișoara?', 'Banat', ['Moldova', 'Bucovina'], 'Banatul e în sud-vest.'),
    e('Ce regiune este cunoscută pentru porțile de lemn sculptate?', 'Maramureș', ['Dobrogea', 'Oltenia'], 'Meșterii din Maramureș sculptează lemnul.'),
    e('Ce mărginește Oltenia la sud și la vest?', 'Dunărea', ['Marea Neagră', 'Prutul'], 'Dunărea curge pe la sudul și vestul Olteniei.'),
    e('În ce regiune este orașul Suceava?', 'Bucovina', ['Banat', 'Oltenia'], 'Bucovina e în nord-est.'),
    // de gândire
    e('„Are cărbune, petrol și sare.” Ce pas din plan este acesta?', 'resursele', ['limitele', 'poziția'], 'Bogățiile sunt resursele.'),
    e('Orașul Iași se află:', 'în regiunea Moldova, în România', ['în Republica Moldova', 'în Dobrogea'], 'Capitala Republicii Moldova este Chișinău.'),
    e('O regiune cuprinde de obicei:', 'mai multe județe', ['un singur sat', 'mai multe țări'], 'Județul este o parte a regiunii.'),
    e('Cum arată de obicei limita dintre două regiuni?', 'urmează un râu sau o culme de munte', ['este un gard înalt', 'este o linie vopsită pe drum'], 'Limitele nu se văd ca un gard; ele urmează râuri sau munți.'),
  ];
}
