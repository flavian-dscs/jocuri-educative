// Geografie, clasa a IV-a (varianta Completă): Regiunea în care trăiesc, pe larg. De la localitate la regiune și la țară;
// regiunile istorice și geografice (Transilvania, Banat, Crișana, Maramureș, Bucovina, Moldova, Muntenia, Oltenia, Dobrogea);
// planul de prezentare (poziție, limite, caracteristici naturale, resurse, activități economice și orașe); exemplul complet
// al Olteniei (Carpații Meridionali, Oltul, Dunărea; munți, Subcarpați, Podișul Getic, câmpie; Jiul; cărbune, petrol, sare,
// hidrocentrala de la Porțile de Fier; Craiova, Târgu Jiu, Râmnicu Vâlcea, Drobeta-Turnu Severin; ceramica de Horezu).
// Exersăm: prezentăm Dobrogea. Capcane: regiunea nu e județ, Moldova (regiunea) nu e Republica Moldova, limitele nu se văd
// ca un gard. Aplicăm: fișa regiunii mele. Varianta De bază: cl4-geografie-regiunea-mea. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-regiunea-mea-complet', baza: 'cl4-geografie-regiunea-mea', titlu: 'Regiunea în care trăiesc', icon: '🧭', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-regiunea-mea'] };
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
const DOBROGEA = [[28.2, 45.47], [28.47, 45.3], [28.9, 45.4], [29.3, 45.44], [29.7, 45.25], [29.66, 45.12], [29.6, 44.85], [29.1, 44.75], [28.9, 44.5], [28.7, 44.3], [28.65, 44.17], [28.6, 43.95], [28.58, 43.74], [28, 43.85], [27.6, 43.98], [27.27, 44.12], [27.75, 44.2], [28.03, 44.34], [27.95, 44.7], [27.95, 45.1], [27.97, 45.27], [28.05, 45.42]];
const OLT = [[24.3, 45.62], [24.37, 45.1], [24.37, 44.43], [24.75, 43.72]];
const JIU = [[23.3, 45.4], [23.3, 45.0], [23.8, 44.35], [23.9, 43.8]];
const hartaOlt = (lum = []) => harta({ zone: [[OLTENIA, '#fde68a']], linii: [[OLT, '#2563eb', 5], [JIU, '#3b82f6', 3]], lum });
const hartaDob = () => harta({ zone: [[DOBROGEA, '#fde68a']] });
const ON = pe('on', 'OLTENIA', 23.0, 44.55, '#fed7aa', 16);
const LIMITE = [pe('lm', 'Carpații Meridionali', 23.4, 45.85, '#fed7aa', 13), pe('lo', '⬅ râul Olt', 25.15, 44.75, '#bfdbfe', 13), pe('ld', '⬇ Dunărea', 23.4, 43.45, '#bfdbfe', 13)];
const PLAN = [
  et('p1', '1. POZIȚIA: unde este în țară?', 312, 50, '#fde68a', 19), et('p2', '2. LIMITELE: ce o mărginește?', 312, 105, '#fde68a', 19),
  et('p3', '3. NATURA: relief, climă, ape, plante, animale', 312, 160, '#bbf7d0', 19), et('p4', '4. RESURSELE: ce bogății are?', 312, 215, '#fef3c7', 19),
  et('p5', '5. OAMENII: activități, orașe, tradiții', 312, 270, '#bfdbfe', 19),
];
const NATURA = [et('n1', '⛰️ nord: munți și Subcarpați', 312, 60, '#fed7aa', 19), et('n2', '🏞️ mijloc: Podișul Getic', 312, 115, '#fde68a', 19), et('n3', '🌾 sud: câmpie, până la Dunăre', 312, 170, '#bbf7d0', 19), et('n4', '💧 râurile Jiu și Olt', 312, 225, '#bfdbfe', 19), et('n5', '☀️ veri calde, mai ales în sud', 312, 280, '#fef3c7', 19)];
const RESURSE = [ob('b1', '⚫', 'cărbune', 90, 110, 58), ob('b2', '🛢️', 'petrol', 210, 110, 58), ob('b3', '🧂', 'sare', 330, 110, 58), ob('b4', '⚡', 'Porțile de Fier', 450, 110, 58), ob('b5', '🍇', 'vii', 560, 110, 58)];
const OAMENI = [ob('o1', '🏺', 'ceramica de Horezu', 160, 110, 70), ob('o2', '🏭', 'fabrici, centrale', 464, 110, 70), et('o3', 'Craiova: cel mai mare oraș', 312, 220, '#fef3c7', 19), et('o4', 'Târgu Jiu, Râmnicu Vâlcea, Drobeta-Turnu Severin', 312, 270, '#fef3c7', 16)];
const DOB = [
  et('d1', '1. sud-estul țării', 312, 50, '#fde68a', 18), et('d2', '2. Dunărea, Marea Neagră, Bulgaria', 312, 100, '#fde68a', 18),
  et('d3', '3. Podișul Dobrogei, Delta; climă secetoasă', 312, 150, '#bbf7d0', 18), et('d4', '4. pește, piatră, vânt și soare', 312, 200, '#fef3c7', 18),
  et('d5', '5. portul Constanța, litoralul, viile', 312, 250, '#bfdbfe', 18),
];
const FISA = [et('f0', '📝 FIȘA REGIUNII MELE', 312, 40, '#fde68a', 22), ALB('f1', '1. Regiunea mea se află în ………', 312, 95), ALB('f2', '2. Este mărginită de ………', 312, 140), ALB('f3', '3. Relieful, apele și clima: ………', 312, 185), ALB('f4', '4. Bogății: ………', 312, 230), ALB('f5', '5. Oamenii lucrează în ………; orașe: ………', 312, 275)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Ai cunoscut deja localitatea ta. Azi facem un pas mai departe: descoperim regiunea în care trăiești și învățăm s-o prezentăm ca un adevărat geograf.', s: { obiecte: [et('s1', '🏡 localitatea mea', 312, 80, '#bbf7d0', 22), et('s2', '🗺️ regiunea mea', 312, 160, '#fde68a', 22), et('s3', '🇷🇴 țara mea: România', 312, 240, '#bfdbfe', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Bunica e din Maramureș și cântă altfel decât bunicul, care e din Muntenia. Și mâncărurile lor sunt diferite!' },
  { c: 'B', poza: 'arata', t: 'Pentru că vin din regiuni diferite. O regiune este o parte mare a țării, care are natura ei, istoria ei și obiceiurile ei: portul popular, cântecele, mâncărurile, chiar și felul de a vorbi.', s: { obiecte: [harta(), ...etReg()] } },
  { c: 'B', q: { text: 'Ce este o regiune?', var: ['o parte mare a țării, cu natura și obiceiurile ei', 'o singură stradă', 'o țară vecină'], corect: 'o parte mare a țării, cu natura și obiceiurile ei', bine: 'Corect! O regiune cuprinde multe localități, cu natura și tradițiile lor.', rau: 'Strada e mult prea mică, iar o țară vecină e altă țară. Regiunea este o parte mare a țării noastre.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Regiunile țării sunt: Transilvania, în interiorul arcului carpatic; Maramureșul și Bucovina, în nord; Crișana și Banatul, în vest.', s: { obiecte: [harta(), ...etReg(['Transilvania', 'Maramureș', 'Bucovina', 'Crișana', 'Banat'])] } },
  { c: 'B', poza: 'arata', t: 'Moldova este în est, până la Prut. Muntenia și Oltenia sunt în sud, despărțite de râul Olt. Dobrogea este în sud-est, între Dunăre și Marea Neagră.', s: { obiecte: [harta(), ...etReg(['Moldova', 'Muntenia', 'Oltenia', 'Dobrogea'])] } },
  { c: 'C', poza: 'gandeste', t: 'Deci Oltenia e la vest de Olt, iar Muntenia, la est de el. Și Bucureștiul e în Muntenia!' },
  { c: 'B', q: { text: 'Ce râu desparte Oltenia de Muntenia?', var: ['Oltul', 'Mureșul', 'Prutul'], corect: 'Oltul', bine: 'Bravo! Oltul desparte cele două regiuni din sud.', rau: 'Prutul e la granița de est, Mureșul curge prin Transilvania. Oltenia și Muntenia sunt despărțite de Olt.' }, s: { obiecte: [harta(), ...etReg(['Oltenia', 'Muntenia'])] } },
  { c: 'B', poza: 'arata', t: 'Ca să prezentăm orice regiune, folosim un plan cu cinci pași, mereu în aceeași ordine: poziția, limitele, natura, resursele și oamenii.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Încercăm planul pe Oltenia. Primul pas, poziția: Oltenia se află în sud-vestul țării. Al doilea pas, limitele: la nord, Carpații Meridionali; la est, râul Olt; la sud și la vest, Dunărea.', s: { obiecte: [hartaOlt(['me']), ON, ...LIMITE] } },
  { c: 'B', poza: 'arata', t: 'Al treilea pas, natura. Relieful coboară în trepte: munți și Subcarpați în nord, Podișul Getic la mijloc, câmpie în sud. Jiul străbate regiunea de la nord la sud. În sud, verile sunt calde.', s: { obiecte: NATURA } },
  { c: 'B', q: { text: 'Cum coboară relieful Olteniei, de la nord la sud?', var: ['munți, dealuri și podiș, apoi câmpie', 'câmpie, apoi munți', 'numai munți'], corect: 'munți, dealuri și podiș, apoi câmpie', bine: 'Corect! Relieful coboară în trepte, de la munți până la Dunăre.', rau: 'În nord sunt munții, în sud e câmpia. Între ele sunt dealurile și Podișul Getic.' } },
  { c: 'B', poza: 'arata', t: 'Al patrulea pas, resursele: cărbune, petrol și sare. Pe Dunăre, la Porțile de Fier, este o hidrocentrală mare, care face curent electric din puterea apei. Pe dealuri sunt vii și livezi.', s: { obiecte: RESURSE } },
  { c: 'B', poza: 'arata', t: 'Al cincilea pas, oamenii. Ei lucrează în mine, în centrale electrice, în fabrici și în agricultură. La Horezu, olarii fac o ceramică ocrotită ca bogăție a lumii întregi. Cel mai mare oraș este Craiova.', s: { obiecte: OAMENI } },
  { c: 'B', q: { text: 'Ce face hidrocentrala de la Porțile de Fier?', var: ['curent electric din puterea apei', 'sare din apa Dunării', 'ceramică'], corect: 'curent electric din puterea apei', bine: 'Bravo! Apa Dunării învârte turbinele, iar ele fac curent electric.', rau: 'O hidrocentrală folosește puterea apei ca să facă curent electric.' }, s: { obiecte: cu(RESURSE, 'b4', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum prezentăm împreună altă regiune: Dobrogea. Uită-te pe hartă. Unde se află?', s: { obiecte: [hartaDob(), pe('dn', 'DOBROGEA', 28.5, 44.55, '#fed7aa', 15)] } },
  { c: 'C', poza: 'gandeste', t: 'E în sud-estul țării. La vest și la nord e Dunărea, la est e Marea Neagră, iar la sud, Bulgaria.', s: { obiecte: cu(DOB, ['d1', 'd2'], { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Natura: Podișul Dobrogei, cu Munții Măcinului, și Delta Dunării. E regiunea cu cele mai puține ploi din țară. Resursele: peștele, piatra, vântul și soarele. Oamenii lucrează în portul Constanța, în turism pe litoral și în agricultură.', s: { obiecte: DOB } },
  { c: 'B', q: { text: 'Ce pas din plan am făcut când am spus „la est e Marea Neagră”?', var: ['limitele', 'resursele', 'oamenii'], corect: 'limitele', bine: 'Corect! Ce mărginește o regiune ține de limitele ei.', rau: 'Marea Neagră mărginește Dobrogea la est. Asta ține de limite, al doilea pas.' } },
  { c: 'B', q: { text: 'Cum este clima Dobrogei?', var: ['secetoasă, cu cele mai puține ploi', 'foarte rece, cu zăpadă tot anul', 'ploioasă, ca la munte'], corect: 'secetoasă, cu cele mai puține ploi', bine: 'Bravo! Dobrogea e regiunea cu cele mai puține ploi din țară.', rau: 'Zăpadă tot anul nu e nicăieri la noi. Dobrogea are clima cea mai secetoasă din țară.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: regiunea nu este același lucru cu județul. O regiune este mult mai mare și cuprinde mai multe județe. De exemplu, în Oltenia sunt mai multe județe, cu orașele Craiova, Târgu Jiu și Râmnicu Vâlcea.', s: { obiecte: [et('c1', 'REGIUNE: mare, cu mai multe județe', 312, 110, '#fde68a', 21), et('c2', 'JUDEȚ: o parte a regiunii', 312, 190, '#fef3c7', 21)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Moldova, regiunea din estul României, nu este același lucru cu Republica Moldova, țara vecină. Iașiul este în regiunea Moldova, în România. Chișinăul este capitala Republicii Moldova, dincolo de Prut.', s: { obiecte: [et('m1', 'Moldova: regiune a României (Iași)', 312, 110, '#fde68a', 20), et('m2', 'Republica Moldova: țară vecină (Chișinău)', 312, 190, '#bfdbfe', 20), ALB('m3', 'între ele: râul Prut', 312, 260, 20)] } },
  { c: 'B', q: { text: 'Orașul Iași se află:', var: ['în regiunea Moldova, în România', 'în Republica Moldova', 'în Dobrogea'], corect: 'în regiunea Moldova, în România', bine: 'Corect! Iașiul este cel mai mare oraș din regiunea Moldova, în România.', rau: 'Atenție la nume! Iașiul este în regiunea Moldova, în România. Capitala Republicii Moldova este Chișinău.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: limitele unei regiuni nu se văd pe teren ca un gard. Adesea, ele urmează un râu sau o culme de munte. Și obiceiurile nu se opresc brusc la limită: satele vecine seamănă între ele.', s: { obiecte: [ob('g1', '🚧', 'gard? nu!', 200, 150, 80), ob('g2', '🏞️', 'râu, munte', 424, 150, 80)] } },
  { c: 'B', q: { text: 'O regiune cuprinde de obicei:', var: ['mai multe județe', 'o singură localitate', 'mai multe țări'], corect: 'mai multe județe', bine: 'Bravo! Regiunea e mare și cuprinde mai multe județe.', rau: 'O localitate e prea mică, iar mai multe țări înseamnă un continent. O regiune cuprinde mai multe județe.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Regiunea ta poate fi alta decât cele din exemple. Caut-o pe hartă și completează în caiet fișa regiunii tale, rând cu rând.', s: { obiecte: FISA } },
  { c: 'C', poza: 'bucuros', t: 'Eu încep cu poziția: îmi caut localitatea pe hartă și văd în ce parte a țării este. Apoi caut râurile și munții din jur.' },
  { c: 'B', q: { text: 'Vrei să scrii ce bogății are regiunea ta. Pe ce rând al fișei scrii?', var: ['al patrulea, la resurse', 'primul, la poziție', 'al doilea, la limite'], corect: 'al patrulea, la resurse', bine: 'Corect! Bogățiile sunt resursele, al patrulea pas din plan.', rau: 'Planul este: poziția, limitele, natura, resursele, oamenii. Bogățiile sunt resursele, al patrulea rând.' }, s: { obiecte: cu(FISA, 'f4', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'La limite scriu râul mare care trece pe lângă noi și munții pe care îi văd în zare, dacă se văd.' },
  { c: 'B', poza: 'arata', t: 'La final, poți adăuga ceva frumos despre tradițiile regiunii tale: un cântec, un port popular sau o mâncare. Întreabă-i și pe bunici ce știu ei!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum prezentăm o regiune.', s: { obiecte: [], card: { titlu: '⭐ Regiunea în care trăiesc', randuri: ['Regiunea: o parte mare a țării, cu mai multe județe.', 'Planul: poziția, limitele, natura, resursele, oamenii.', 'Transilvania, Banat, Crișana, Maramureș, Bucovina, Moldova, Muntenia, Oltenia, Dobrogea.', 'Oltenia: sud-vest, între Carpați, Olt și Dunăre. Craiova.', 'Moldova, regiunea, nu e Republica Moldova.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Planul: poziția, limitele, natura, resursele, oamenii.') => ({ q, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce regiune se află în sud-estul țării, lângă mare?', 'Dobrogea', ['Banatul', 'Bucovina']),
    b('În ce parte a țării se află Oltenia?', 'în sud-vest', ['în nord-est', 'în centru'], 'Oltenia este în sud-vest, între Carpați, Olt și Dunăre.'),
    b('Ultimul pas al planului de prezentare este:', 'oamenii și activitățile lor', ['poziția', 'limitele']),
    // mediu
    e('Ce regiuni sunt în nordul țării?', 'Maramureșul și Bucovina', ['Oltenia și Muntenia', 'Banatul și Dobrogea'], 'Maramureșul și Bucovina sunt în nord.'),
    e('Relieful, apele și clima țin de pasul:', 'natura', ['oamenii', 'poziția'], 'Natura cuprinde relieful, clima, apele, plantele și animalele.'),
    e('Care este cel mai mare oraș al Olteniei?', 'Craiova', ['Constanța', 'Cluj-Napoca']),
    // de gândire
    e('Chișinăul este capitala:', 'Republicii Moldova', ['regiunii Moldova din România', 'Dobrogei'], 'Republica Moldova este o țară vecină, dincolo de Prut.'),
    e('Ce mărginește Dobrogea la est?', 'Marea Neagră', ['Carpații', 'râul Olt'], 'Dobrogea este între Dunăre și Marea Neagră.'),
    e('O regiune este, față de un județ:', 'mai mare, cu mai multe județe', ['mai mică', 'la fel de mare'], 'O regiune cuprinde mai multe județe.'),
  ];
}
