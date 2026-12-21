// Geografie, clasa a IV-a (varianta Integrală): Dealurile și podișurile — toată lecția de la școală, spusă concis.
// Ce știm deja: treptele de relief și culorile hărții. Dealul (vârf rotunjit, pante line, șiruri) și podișul (întins,
// aproape neted, tăiat de văi). Subcarpații (ai Moldovei, ai Curburii, Getici; afară, lângă Carpați; depresiuni; sare,
// petrol) și Dealurile de Vest. Podișul Transilvaniei (în interiorul arcului; Podișul Someșan, Câmpia Transilvaniei,
// Podișul Târnavelor; gaze naturale, sare; Cluj-Napoca, Târgu Mureș, Sibiu) și Podișul Moldovei (între Carpați și Prut;
// Podișul Sucevei, Câmpia Moldovei, Podișul Bârladului; Iași, Suceava). Podișul Getic (petrol, cărbune; Pitești), Podișul
// Mehedinți, Podișul Dobrogei (secetos; Munții Măcinului, cei mai vechi). Natura (climă blândă, stejar și fag, alunecări
// de teren), bogățiile, oamenii (livezi, podgorii, orașe). Exersăm, capcane, aplicăm (salina).
// Varianta De bază: cl4-geografie-dealuri-podisuri. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-dealuri-podisuri-integral', baza: 'cl4-geografie-dealuri-podisuri', titlu: 'Dealurile și podișurile', icon: '🏞️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-dealuri-podisuri'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Dealul și podișul', 'Subcarpații și Dealurile de Vest', 'Podișul Transilvaniei și Podișul Moldovei', 'Podișurile din sud', 'Natura, bogățiile, oamenii', 'Exersăm și capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const ALB = (k, w, x, y, m = 18) => ({ k, w, x, y, m, c: '#ffffff' });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const ing = (lista) => lista.map((o) => (o.l && o.l.length > 12 ? { ...o, cls: 'ingust' } : o));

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

const GALBEN = '#fde68a', DEAL = '#facc15';
const Z = {
  tr: [24.3, 46.55, 72, 44, GALBEN], mo: [27.05, 47.1, 40, 62, GALBEN], ge: [24.2, 44.85, 82, 18, GALBEN], me: [22.75, 44.85, 10, 12, GALBEN], do: [28.45, 44.45, 22, 36, GALBEN],
};
const L = {
  sub: [[[26.2, 47.3], [26.45, 46.6], [26.65, 46], [26.7, 45.65], [26.3, 45.2], [25.6, 45.1], [24.6, 45.15], [23.6, 45.15], [22.9, 44.95]], DEAL, 11],
  vest: [[[22.6, 47.45], [22.25, 46.85], [21.95, 46.2], [21.75, 45.6], [21.65, 45.2]], DEAL, 12],
};
const hartaDP = (care = Object.keys(Z), linii = ['sub', 'vest']) => harta({ pete: care.map((k) => Z[k]), linii: linii.map((k) => L[k]) });
const E = {
  tr: pe('etr', 'Podișul Transilvaniei', 24.3, 46.55, '#fef9c3', 14), mo: pe('emo', 'Podișul Moldovei', 27.2, 47.5, '#fef9c3', 14),
  ge: pe('ege', 'Podișul Getic', 24.2, 44.6, '#fef9c3', 14), do: pe('edo', 'Podișul Dobrogei', 28.6, 44.0, '#fef9c3', 14), me: pe('eme', 'Podișul Mehedinți', 22.2, 44.35, '#fef9c3', 13),
  sub: pe('esu', 'Subcarpații', 27.3, 45.95, '#facc15', 14), vest: pe('eve', 'Dealurile de Vest', 21.2, 46.9, '#facc15', 14),
  smo: pe('es1', 'ai Moldovei', 27.25, 46.75, '#fef9c3', 13), scu: pe('es2', 'ai Curburii', 26.95, 45.25, '#fef9c3', 13), sge: pe('es3', 'Getici', 24.0, 45.05, '#fef9c3', 13),
  prut: pe('epr', 'râul Prut', 28.35, 47.0, '#bfdbfe', 13),
  mac: punct('mac', '⛰️', 'Munții Măcinului', 28.3, 45.15, 22),
};

const TREPTE = [et('t1', '⛰️ munți: maro, treapta înaltă', 312, 80, '#fed7aa', 21), et('t2', '🏞️ dealuri și podișuri: galbene, la mijloc', 312, 155, '#fde68a', 21), et('t3', '🌾 câmpii: verzi, treapta joasă', 312, 230, '#bbf7d0', 21), ALB('t4', 'relieful coboară în trepte, de la munți spre margini', 312, 305, 17)];
const PROFIL = svg(`<path d="M10 180 Q80 60 150 180 Z" fill="#a3e635"/><path d="M110 180 Q190 80 270 180 Z" fill="#84cc16"/>
<path d="M330 180 L345 110 Q352 100 370 100 L540 100 Q556 100 562 110 L590 180 Z" fill="#facc15"/><path d="M430 100 L448 140 L466 100 Z" fill="#1f4037"/>
<line x1="0" y1="180" x2="600" y2="180" stroke="#fff8dc" stroke-width="3"/>`, 600, 200);
const DESEN = { k: 'profil', img: PROFIL, x: 312, y: 130, m: 560, h: 187 };
const FORME = [DESEN, et('d1', 'DEAL: vârf rotunjit, pante line', 160, 260, '#d9f99d', 17), et('d2', 'PODIȘ: întins, aproape neted sus', 460, 260, '#fef9c3', 17), ALB('d3', 'apa a tăiat văi în podiș ↑', 460, 300, 15)];
const TRANS = [et('a0', 'Podișul Transilvaniei: în interiorul arcului', 312, 50, '#fde68a', 19), et('a1', 'nord: Podișul Someșan', 312, 110, '#fffbea', 18), et('a2', 'mijloc: Câmpia Transilvaniei (dealuri joase)', 312, 160, '#fffbea', 18), et('a3', 'sud: Podișul Târnavelor', 312, 210, '#fffbea', 18), et('a4', 'râuri: Mureș, Someș, Olt, Târnavele', 312, 270, '#bfdbfe', 18), et('a5', 'Cluj-Napoca, Târgu Mureș, Sibiu, Alba Iulia', 312, 325, '#f8fafc', 17)];
const MOLD = [et('b0', 'Podișul Moldovei: între Carpați și Prut', 312, 50, '#fde68a', 19), et('b1', 'nord: Podișul Sucevei', 312, 110, '#fffbea', 18), et('b2', 'mijloc: Câmpia Moldovei (dealuri joase)', 312, 160, '#fffbea', 18), et('b3', 'sud: Podișul Bârladului', 312, 210, '#fffbea', 18), et('b4', 'râuri: Siret, Prut', 312, 270, '#bfdbfe', 18), et('b5', 'Iași, Suceava, Botoșani, Vaslui', 312, 325, '#f8fafc', 17)];
const SUD = [et('c1', 'Getic: între Subcarpați și Câmpia Română', 312, 70, '#fde68a', 18), et('c2', 'petrol, cărbune · Olt, Jiu, Argeș · Pitești', 312, 120, '#fffbea', 17), et('c3', 'Mehedinți: mic, în sud-vest, cu peșteri', 312, 190, '#fde68a', 18), et('c4', 'Dobrogei: între Dunăre și Marea Neagră', 312, 260, '#fde68a', 18), et('c5', 'secetos, vântos · Munții Măcinului · Constanța', 312, 310, '#fffbea', 17)];
const NATURA = ing([ob('n1', '🌤️', 'climă mai blândă decât la munte', 160, 110, 70), ob('n2', '🌳', 'păduri de stejar și fag', 464, 110, 70), et('n3', 'veri mai calde, mai puțină zăpadă', 312, 250, '#fef3c7', 19), et('n4', 'multe păduri, înlocuite cu livezi, vii, ogoare', 312, 305, '#f8fafc', 17)]);
const ALUNECARE = ing([ob('x1', '🌧️', 'ploi multe', 110, 120, 70), ob('x2', '🪓', 'pante fără copaci', 312, 120, 70), ob('x3', '⛰️', 'pământul alunecă la vale', 514, 120, 70), et('x4', 'ALUNECARE DE TEREN', 312, 250, '#fecaca', 22), et('x5', 'pădurile țin solul pe loc', 312, 310, '#bbf7d0', 19)]);
const BOGATII = ing([ob('b1', '🧂', 'sare', 90, 100, 62), ob('b2', '🛢️', 'petrol', 210, 100, 62), ob('b3', '🔥', 'gaze naturale', 330, 100, 62), ob('b4', '⚫', 'cărbune', 450, 100, 62), ob('b5', '🍇', 'livezi, vii', 560, 100, 62),
  et('b6', 'sare: Subcarpați, Podișul Transilvaniei', 312, 210, '#fffbea', 17), et('b7', 'petrol: Subcarpați, Podișul Getic', 312, 255, '#fffbea', 17), et('b8', 'gaze: Podișul Transilvaniei · cărbune: Getic', 312, 300, '#fffbea', 17)]);
const OAMENI = ing([ob('o1', '🍎', 'livezi', 90, 100, 60), ob('o2', '🍇', 'podgorii', 210, 100, 60), ob('o3', '🌾', 'cereale', 330, 100, 60), ob('o4', '🐄', 'vaci, oi', 450, 100, 60), ob('o5', '🏘️', 'multe sate', 560, 100, 60),
  et('o6', 'podgorii: Dealu Mare, Cotnari, Murfatlar', 312, 230, '#fffbea', 17), et('o7', 'mulți oameni, multe orașe mari', 312, 285, '#fef3c7', 19)]);
const GHICI = (t) => [et('gh', t, 312, 90, '#fde68a', 19), ob('gq', '🔍', '', 312, 210, 80)];
const CAPCANE = [et('p1', 'Subcarpații: DEALURI, nu munți', 312, 70, '#fde68a', 20), et('p2', 'podișul: neted, dar înalt și tăiat de văi', 312, 140, '#fef9c3', 19), et('p3', 'Câmpia Transilvaniei: dealuri joase, în podiș', 312, 210, '#fef9c3', 19), et('p4', 'Munții Măcinului: vechi, deci joși', 312, 280, '#fed7aa', 19)];
const SALINA = ing([ob('sa1', '🧂', 'salina: ca un oraș sub pământ', 160, 130, 90), ob('sa2', '🧥', 'haină: e răcoare tot anul', 464, 130, 80), et('sa3', 'Turda, Praid, Slănic, Târgu Ocna', 312, 270, '#fef3c7', 19)]);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi învățăm toată lecția despre treapta din mijloc a reliefului: dealurile și podișurile. Aici trăiesc foarte mulți dintre români.', s: { obiecte: [ob('s1', '🏞️', '', 312, 150, 140), et('s2', 'Dealurile și podișurile', 312, 290, '#fde68a', 26)] } },
  { c: 'C', poza: 'gandeste', t: 'Pe harta din clasă, multe locuri sunt galbene. Acelea sunt dealuri?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Hai să le cunoaștem pe toate.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Relieful României are trei trepte. Munții sunt cei mai înalți și sunt maro pe hartă. Dealurile și podișurile, galbene, sunt la mijloc: mai joase decât munții, mai înalte decât câmpiile. Câmpiile, verzi, sunt cele mai joase.', s: { obiecte: TREPTE } },
  { c: 'B', poza: 'arata', t: 'Uită-te pe hartă: dealurile și podișurile stau în jurul Carpaților, ca un brâu. Din munți, relieful coboară prin ele spre câmpii.', s: { obiecte: [hartaDP()] } },
  { c: 'B', q: { text: 'Cu ce culoare sunt desenate dealurile și podișurile pe harta fizică?', var: ['cu galben', 'cu albastru', 'cu maro'], corect: 'cu galben', bine: 'Corect! Galbenul arată treapta mijlocie.', rau: 'Albastrul arată apele, maro, munții. Dealurile și podișurile sunt galbene.' }, s: { obiecte: cu(TREPTE, 't2', { lumina: true }) } },

  // Dealul și podișul
  { cap: 2, c: 'B', poza: 'arata', t: 'Dealul are vârful rotunjit și pante line. Dealurile stau de obicei în șiruri, ca niște valuri. Podișul este o întindere mare, cu partea de sus aproape netedă, în care apele au tăiat văi.', s: { obiecte: FORME } },
  { c: 'C', poza: 'gandeste', t: 'Și cum le deosebesc, dacă merg pe jos?' },
  { c: 'B', poza: 'arata', t: 'Pe dealuri urci și cobori mereu, din deal în deal. Pe podiș mergi mult pe loc aproape neted, apoi ajungi la o vale adâncă și cobori în ea.' },
  { c: 'B', q: { text: 'Cum arată un podiș?', var: ['întins, aproape neted sus, tăiat de văi', 'ascuțit, cu creste stâncoase', 'jos și neted, lângă mare'], corect: 'întins, aproape neted sus, tăiat de văi', bine: 'Bravo! Asta este un podiș.', rau: 'Crestele stâncoase sunt la munte, iar locurile joase de lângă mare sunt câmpii. Podișul e întins, aproape neted sus, tăiat de văi.' }, s: { obiecte: FORME } },

  // Subcarpații și Dealurile de Vest
  { cap: 3, c: 'B', poza: 'arata', t: 'Subcarpații sunt dealuri înalte, pe partea de afară a Carpaților Orientali și Meridionali. Numele înseamnă chiar „sub Carpați”. Au trei părți: Subcarpații Moldovei, Subcarpații Curburii și Subcarpații Getici.', s: { obiecte: [hartaDP([], ['sub']), E.sub, E.smo, E.scu, E.sge] } },
  { c: 'B', poza: 'arata', t: 'Între dealurile subcarpatice sunt multe depresiuni, adăpostite, cu sate și orașe. Subcarpații au sare, ca la Slănic și Târgu Ocna, și petrol.', s: { obiecte: [hartaDP([], ['sub']), E.sub, ...punct('sl', '🧂', 'Slănic', 26.0, 45.24, 22), ...punct('to', '🧂', 'Târgu Ocna', 26.62, 46.28, 22)] } },
  { c: 'B', poza: 'arata', t: 'În vest, la poalele Carpaților Occidentali, sunt Dealurile de Vest. Ele sunt mai joase și coboară încet spre Câmpia de Vest.', s: { obiecte: [hartaDP([], ['vest']), E.vest] } },
  { c: 'B', q: { text: 'Unde sunt așezați Subcarpații?', var: ['pe partea de afară a Carpaților Orientali și Meridionali', 'în interiorul arcului carpatic', 'lângă Marea Neagră'], corect: 'pe partea de afară a Carpaților Orientali și Meridionali', bine: 'Corect! Îi însoțesc pe Carpați pe partea de afară a arcului.', rau: 'În interiorul arcului este Podișul Transilvaniei. Subcarpații stau pe partea de afară a Carpaților Orientali și Meridionali.' }, s: { obiecte: [hartaDP([], ['sub']), E.sub] } },
  { c: 'B', q: { text: 'Ce dealuri sunt la poalele Carpaților Occidentali?', var: ['Dealurile de Vest', 'Subcarpații Moldovei', 'Munții Măcinului'], corect: 'Dealurile de Vest', bine: 'Bravo! Ele coboară spre Câmpia de Vest.', rau: 'Subcarpații Moldovei sunt în est, Munții Măcinului în Dobrogea. În vest sunt Dealurile de Vest.' }, s: { obiecte: [hartaDP([], ['vest']), E.vest] } },

  // Podișul Transilvaniei și Podișul Moldovei
  { cap: 4, c: 'B', poza: 'arata', t: 'Podișul Transilvaniei este în interiorul arcului carpatic, înconjurat de munți ca de un zid. Are trei părți: Podișul Someșan în nord, Câmpia Transilvaniei la mijloc și Podișul Târnavelor în sud. Îl străbat Mureșul, Someșul, Oltul și Târnavele.', s: { obiecte: [hartaDP(['tr'], []), E.tr] } },
  { c: 'C', poza: 'gandeste', t: 'Câmpia Transilvaniei? Dacă e câmpie, de ce e în podiș?' },
  { c: 'B', poza: 'arata', t: 'Bună întrebare! Numele e vechi. De fapt, Câmpia Transilvaniei este o zonă de dealuri joase, cu pante line, cu multe ogoare. Ea face parte din podiș.', s: { obiecte: cu(TRANS, 'a2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Podișul Transilvaniei are cele mai multe gaze naturale din țară și sare, ca la Turda și Praid. Aici sunt orașe mari: Cluj-Napoca, Târgu Mureș, Sibiu, Alba Iulia.', s: { obiecte: TRANS } },
  { c: 'B', q: { text: 'Ce bogăție se scoate mai ales din Podișul Transilvaniei?', var: ['gaze naturale', 'aur', 'pește'], corect: 'gaze naturale', bine: 'Corect! Și sare, la Turda și Praid.', rau: 'Aurul vine din Apuseni, peștele din Deltă. Podișul Transilvaniei are gaze naturale.' }, s: { obiecte: TRANS } },
  { c: 'B', poza: 'arata', t: 'Podișul Moldovei este în nord-est, între Carpați și râul Prut. Are Podișul Sucevei în nord, Câmpia Moldovei la mijloc, tot o zonă de dealuri joase, și Podișul Bârladului în sud. Râurile mari sunt Siretul și Prutul. Orașe: Iași, Suceava, Botoșani, Vaslui.', s: { obiecte: [hartaDP(['mo'], []), E.mo, E.prut] } },
  { c: 'B', q: { text: 'Ce podiș este între Carpați și râul Prut?', var: ['Podișul Moldovei', 'Podișul Getic', 'Podișul Transilvaniei'], corect: 'Podișul Moldovei', bine: 'Bravo! Se întinde în nord-est, până la Prut.', rau: 'Podișul Getic e în sud, cel al Transilvaniei în interiorul arcului. Până la Prut se întinde Podișul Moldovei.' }, s: { obiecte: [hartaDP(), E.tr, E.mo, E.ge, E.do] } },

  // Podișurile din sud
  { cap: 5, c: 'B', poza: 'arata', t: 'Podișul Getic este în sud, între Subcarpații Getici și Câmpia Română. Dealurile lui lungi coboară spre sud, tăiate de Olt, Jiu și Argeș. Are petrol și cărbune. Aici este orașul Pitești.', s: { obiecte: [hartaDP(['ge', 'me'], []), E.ge, E.me] } },
  { c: 'B', poza: 'arata', t: 'Lângă el, în sud-vest, aproape de Dunăre, este micul Podiș Mehedinți. Apa a săpat aici peșteri în piatră.', s: { obiecte: SUD } },
  { c: 'B', poza: 'arata', t: 'Podișul Dobrogei este în sud-est, între Dunăre și Marea Neagră. Este cel mai uscat loc al țării, cu ploi puține și vânt mult. În nord sunt Munții Măcinului, cei mai vechi munți din țară: ploile și vântul i-au tocit, așa că azi sunt joși, cu vârfuri rotunjite.', s: { obiecte: [hartaDP(['do'], []), E.do, ...E.mac] } },
  { c: 'B', q: { text: 'În ce podiș sunt Munții Măcinului, cei mai vechi din țară?', var: ['Podișul Dobrogei', 'Podișul Getic', 'Podișul Moldovei'], corect: 'Podișul Dobrogei', bine: 'Corect! În nordul Dobrogei.', rau: 'Munții Măcinului sunt în nordul Podișului Dobrogei, între Dunăre și mare.' }, s: { obiecte: [hartaDP(['do'], []), ...E.mac] } },
  { c: 'B', q: { text: 'Ce podiș este între Subcarpați și Câmpia Română?', var: ['Podișul Getic', 'Podișul Dobrogei', 'Podișul Moldovei'], corect: 'Podișul Getic', bine: 'Bravo! Podișul Getic, cu petrol și cărbune.', rau: 'Dobrogea e lângă mare, Moldova în nord-est. Între Subcarpați și Câmpia Română este Podișul Getic.' }, s: { obiecte: [hartaDP(), E.ge, E.do, E.mo] } },

  // Natura, bogățiile, oamenii
  { cap: 6, c: 'B', poza: 'arata', t: 'Pe dealuri și podișuri, clima e mai blândă decât la munte: veri mai calde și mai puțină zăpadă. Cresc păduri de stejar și fag. Multe păduri au fost tăiate demult, iar în locul lor sunt livezi, vii și ogoare.', s: { obiecte: NATURA } },
  { c: 'B', poza: 'arata', t: 'Pe pantele fără copaci, după ploi multe, pământul se poate rupe și aluneca la vale. Așa se produce o alunecare de teren. Rădăcinile copacilor țin solul pe loc.', s: { obiecte: ALUNECARE } },
  { c: 'B', q: { text: 'Ce ajută la oprirea alunecărilor de teren?', var: ['plantarea copacilor pe pante', 'tăierea pădurilor', 'aratul pantelor de sus în jos'], corect: 'plantarea copacilor pe pante', bine: 'Corect! Rădăcinile țin solul.', rau: 'Fără copaci, pământul alunecă mai ușor. Rădăcinile copacilor plantați țin solul pe loc.' }, s: { obiecte: ALUNECARE } },
  { c: 'B', poza: 'arata', t: 'Bogățiile sunt multe. Sarea se găsește mai ales în Subcarpați și în Podișul Transilvaniei. Petrolul se scoate din Subcarpați și din Podișul Getic, gazele naturale din Podișul Transilvaniei, iar cărbunele din Podișul Getic.', s: { obiecte: BOGATII } },
  { c: 'B', poza: 'arata', t: 'Pe pantele însorite sunt livezi și podgorii, ca la Dealu Mare, Cotnari și Murfatlar. Pe podișuri se cultivă cereale, iar pe pășuni se cresc vaci și oi. Pentru că aici se trăiește bine, sunt multe sate și orașe mari.', s: { obiecte: OAMENI } },
  { c: 'B', q: { text: 'De ce trăiesc mulți oameni pe dealuri și podișuri?', var: ['climă blândă, pământ bun și multe bogății', 'acolo e cel mai frig', 'acolo nu crește nimic'], corect: 'climă blândă, pământ bun și multe bogății', bine: 'Bravo! Aici se trăiește bine.', rau: 'Pe dealuri și podișuri nu e cel mai frig, iar plantele cresc bine. Clima blândă, pământul bun și bogățiile atrag oamenii.' }, s: { obiecte: OAMENI } },
  { c: 'B', q: { text: 'Din ce unități se scoate petrolul?', var: ['din Subcarpați și din Podișul Getic', 'din Munții Măcinului', 'din Podișul Mehedinți'], corect: 'din Subcarpați și din Podișul Getic', bine: 'Corect!', rau: 'Petrolul se scoate din Subcarpați și din Podișul Getic.' }, s: { obiecte: cu(BOGATII, ['b2', 'b7'], { lumina: true }) } },

  // Exersăm și capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Jucăm „Ghicește unitatea”. Primul indiciu: sunt un podiș înconjurat de munți ca de un zid, iar sub mine sunt gaze naturale.', s: { obiecte: GHICI('înconjurat de munți, cu gaze naturale') } },
  { c: 'C', poza: 'bucuros', t: 'Înconjurat de munți înseamnă în interiorul arcului. Este Podișul Transilvaniei!', s: { obiecte: [hartaDP(['tr'], []), E.tr] } },
  { c: 'B', q: { text: 'Sunt dealuri înalte la poalele Carpaților, pe partea de afară, cu sare și petrol. Cine sunt?', var: ['Subcarpații', 'Dealurile de Vest', 'Podișul Dobrogei'], corect: 'Subcarpații', bine: 'Bravo! Subcarpații.', rau: 'Dealurile de Vest sunt lângă Carpații Occidentali, Dobrogea e lângă mare. Dealurile înalte cu sare și petrol sunt Subcarpații.' }, s: { obiecte: GHICI('dealuri înalte, la poalele Carpaților') } },
  { c: 'B', q: { text: 'Sunt un podiș uscat, între Dunăre și mare, cu cei mai vechi munți. Cine sunt?', var: ['Podișul Dobrogei', 'Podișul Getic', 'Podișul Moldovei'], corect: 'Podișul Dobrogei', bine: 'Corect! Cu Munții Măcinului.', rau: 'Între Dunăre și mare este Dobrogea, cu Munții Măcinului.' }, s: { obiecte: GHICI('între Dunăre și mare, cu munți vechi') } },
  { c: 'B', poza: 'arata', t: 'Acum capcanele. Subcarpații nu sunt munți, chiar dacă au Carpați în nume: sunt dealuri. Podișul nu e câmpie: e mai înalt și tăiat de văi. Câmpia Transilvaniei și Câmpia Moldovei sunt dealuri joase. Iar un munte foarte vechi, ca Măcinul, poate fi mai jos decât unul tânăr.', s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'Subcarpații sunt:', var: ['dealuri înalte', 'munți vulcanici', 'câmpii joase'], corect: 'dealuri înalte', bine: 'Corect! Dealuri înalte, sub Carpați.', rau: 'Numele vine de la „sub Carpați”. Subcarpații sunt dealuri înalte, nu munți.' }, s: { obiecte: cu(CAPCANE, 'p1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum plănuim o excursie la o salină, de exemplu la Turda, în Podișul Transilvaniei, sau la Slănic, în Subcarpați. Sub pământ e răcoare tot anul.', s: { obiecte: SALINA } },
  { c: 'B', q: { text: 'Ce iei cu tine vara într-o excursie la salină?', var: ['o haină, pentru că înăuntru e răcoare', 'costumul de baie', 'schiurile'], corect: 'o haină, pentru că înăuntru e răcoare', bine: 'Corect! În salină e răcoare chiar și vara.', rau: 'Sub pământ, în salină, e răcoare tot anul. Ai nevoie de o haină.' }, s: { obiecte: cu(SALINA, 'sa2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'La noi se văd dealuri cu livezi. Îl întreb pe învățător dacă sunt Subcarpați sau un podiș!' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre dealuri și podișuri.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Treapta mijlocie: mai joase decât munții, mai înalte decât câmpiile; galbene pe hartă.', 'Dealul: vârf rotunjit, pante line. Podișul: întins, aproape neted, tăiat de văi.', 'Subcarpații: ai Moldovei, ai Curburii, Getici; sare, petrol. Dealurile de Vest.', 'Podișul Transilvaniei: în interiorul arcului; gaze naturale, sare.', 'Podișul Moldovei: între Carpați și Prut. Podișul Getic: petrol, cărbune.', 'Podișul Dobrogei: uscat; Munții Măcinului, cei mai vechi. Podișul Mehedinți.', 'Climă blândă, stejar și fag; livezi, podgorii, multe orașe.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['deal: înălțime cu vârf rotunjit și pante line', 'podiș: întindere înaltă, aproape netedă, tăiată de văi', 'Subcarpați: dealuri înalte de sub Carpați', 'podgorie: vie foarte întinsă', 'alunecare de teren: pământ care alunecă la vale', 'salină: mină de sare'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Dealurile și podișurile sunt treapta mijlocie de relief: mai joase decât munții, mai înalte decât câmpiile. Pe hartă sunt galbene.',
    'Dealul are vârful rotunjit și pante line. Podișul este o întindere înaltă, aproape netedă, tăiată de văi.',
    'Subcarpații sunt dealuri înalte, pe partea de afară a Carpaților Orientali și Meridionali: ai Moldovei, ai Curburii și Getici. Au sare și petrol. În vest sunt Dealurile de Vest.',
    'Podișul Transilvaniei este în interiorul arcului carpatic (Podișul Someșan, Câmpia Transilvaniei, Podișul Târnavelor); are gaze naturale și sare.',
    'Podișul Moldovei este între Carpați și Prut. Podișul Getic este între Subcarpați și Câmpia Română (petrol, cărbune). Podișul Mehedinți este mic, în sud-vest.',
    'Podișul Dobrogei, între Dunăre și Marea Neagră, este uscat; în nord sunt Munții Măcinului, cei mai vechi din țară.',
    'Clima este blândă; cresc păduri de stejar și fag. Oamenii au livezi, podgorii, ogoare și orașe mari. Pe pantele fără copaci se produc alunecări de teren.',
  ],
  cuvinte: [
    { cuvant: 'deal', sens: 'înălțime cu vârful rotunjit și pante line' },
    { cuvant: 'podiș', sens: 'întindere înaltă, aproape netedă, tăiată de văi' },
    { cuvant: 'Subcarpați', sens: 'dealurile înalte de la poalele Carpaților' },
    { cuvant: 'podgorie', sens: 'vie foarte întinsă' },
    { cuvant: 'alunecare de teren', sens: 'pământ care se rupe și alunecă la vale' },
    { cuvant: 'salină', sens: 'mină de sare' },
  ],
  intrebari: [
    { q: 'Care sunt cele trei părți ale Subcarpaților?', r: 'Subcarpații Moldovei, Subcarpații Curburii și Subcarpații Getici.' },
    { q: 'Numește podișurile României.', r: 'Podișul Transilvaniei, Podișul Moldovei, Podișul Getic, Podișul Mehedinți și Podișul Dobrogei.' },
    { q: 'Unde sunt cei mai vechi munți din țară?', r: 'Munții Măcinului, în nordul Podișului Dobrogei.' },
  ],
};

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Subcarpații: afară, lângă Carpați. Podișul Transilvaniei: în interiorul arcului. Moldovei: până la Prut. Getic: în sud. Dobrogei: lângă mare.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Pe ce treaptă de relief sunt dealurile și podișurile?', 'pe treapta mijlocie', ['pe treapta cea mai înaltă', 'pe treapta cea mai joasă'], 'Sunt între munți și câmpii.'),
    e('Ce culoare au dealurile și podișurile pe harta fizică?', 'galben', ['verde', 'albastru'], 'Galbenul arată treapta mijlocie.'),
    e('Dealul are vârful:', 'rotunjit', ['ascuțit, stâncos', 'acoperit de gheață'], 'Dealul are vârful rotunjit și pante line.'),
    e('Ce cresc oamenii pe pantele însorite ale dealurilor?', 'livezi și vii', ['orez', 'palmieri'], 'Pomii și vița-de-vie iubesc pantele însorite.'),
    // mediu
    e('Ce podiș se află în interiorul arcului carpatic?', 'Podișul Transilvaniei', ['Podișul Getic', 'Podișul Dobrogei'], 'Podișul Transilvaniei e înconjurat de munți.'),
    e('Podișul Moldovei se întinde până la râul:', 'Prut', ['Mureș', 'Jiu'], 'Podișul Moldovei e între Carpați și Prut.'),
    e('Care este o parte a Subcarpaților?', 'Subcarpații Curburii', ['Câmpia Transilvaniei', 'Podișul Sucevei'], 'Subcarpații: ai Moldovei, ai Curburii și Getici.'),
    e('Ce se scoate din Podișul Getic?', 'petrol și cărbune', ['aur și argint', 'pește'], 'Podișul Getic are petrol și cărbune.'),
    e('Ce fel de păduri cresc pe dealuri?', 'de stejar și fag', ['de palmieri', 'jnepeni, ca pe vârfuri'], 'Pe dealuri cresc păduri de stejar și fag.'),
    e('Unde este salina de la Turda?', 'în Podișul Transilvaniei', ['în Delta Dunării', 'în Câmpia Română'], 'Turda e în Podișul Transilvaniei.'),
    // de gândire
    e('Câmpia Transilvaniei este, de fapt:', 'o zonă de dealuri joase din podiș', ['o câmpie joasă lângă mare', 'un munte înalt'], 'Numele e vechi: e o parte a Podișului Transilvaniei.'),
    e('De ce sunt Munții Măcinului atât de joși?', 'sunt foarte vechi și s-au tocit', ['au fost tăiați de oameni', 'sunt sub apă'], 'Ploile și vânturile i-au ros timp foarte îndelungat.'),
    e('Ce se poate întâmpla pe o pantă fără copaci, după ploi multe?', 'o alunecare de teren', ['o erupție vulcanică', 'o maree'], 'Fără rădăcini care să țină solul, pământul alunecă la vale.'),
    e('Care podiș are cele mai puține ploi?', 'Podișul Dobrogei', ['Podișul Transilvaniei', 'Podișul Sucevei'], 'Dobrogea e cel mai uscat loc al țării.'),
  ];
}
