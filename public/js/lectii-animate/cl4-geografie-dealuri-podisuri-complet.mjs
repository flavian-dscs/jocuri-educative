// Geografie, clasa a IV-a (varianta Completă): Dealurile și podișurile, pe larg. Treapta mijlocie; dealul (vârf rotunjit,
// pante line, șiruri de dealuri) și podișul (întins, aproape neted, tăiat de văi); Subcarpații (ai Moldovei, ai Curburii,
// Getici; la exteriorul Carpaților Orientali și Meridionali), Dealurile de Vest; podișurile: Transilvaniei (în interiorul
// arcului), Moldovei (între Carpați și Prut), Getic (între Subcarpați și Câmpia Română), Mehedinți, Dobrogei (între Dunăre și
// mare, cu Munții Măcinului, cei mai vechi din țară); clima mai blândă, păduri de stejar și fag; resurse: sare (Slănic,
// Turda), petrol, gaze naturale, cărbune; activități: livezi, podgorii, creșterea animalelor, orașe mari. Exersăm:
// recunoaștem unitatea după descriere. Capcane: Subcarpații nu sunt munți, podișul nu e câmpie, Dobrogea are și munți.
// Aplicăm: o excursie la salină și treptele din jurul tău. Varianta De bază: cl4-geografie-dealuri-podisuri. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-dealuri-podisuri-complet', baza: 'cl4-geografie-dealuri-podisuri', titlu: 'Dealurile și podișurile', icon: '🏞️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-dealuri-podisuri'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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
  mac: punct('mac', '⛰️', 'Munții Măcinului', 28.3, 45.15, 22),
};

const PROFIL = svg(`<path d="M10 180 Q80 60 150 180 Z" fill="#a3e635"/><path d="M110 180 Q190 80 270 180 Z" fill="#84cc16"/>
<path d="M330 180 L345 110 Q352 100 370 100 L540 100 Q556 100 562 110 L590 180 Z" fill="#facc15"/><path d="M430 100 L448 140 L466 100 Z" fill="#1f4037"/>
<line x1="0" y1="180" x2="600" y2="180" stroke="#fff8dc" stroke-width="3"/>`, 600, 200);
const DESEN = { k: 'profil', img: PROFIL, x: 312, y: 130, m: 560, h: 187 };
const FORME = [DESEN, et('d1', 'DEAL: vârf rotunjit, pante line', 160, 260, '#d9f99d', 17), et('d2', 'PODIȘ: întins, aproape neted sus', 460, 260, '#fef9c3', 17), ALB('d3', 'apa a tăiat văi în podiș ↑', 460, 300, 15)];
const NATURA = [ob('n1', '🌤️', 'climă mai blândă decât la munte', 160, 110, 70), ob('n2', '🌳', 'păduri de stejar și fag', 464, 110, 70), et('n3', 'mai puțină zăpadă, veri mai calde', 312, 250, '#fef3c7', 19)];
const BOGATII = [ob('b1', '🧂', 'sare', 90, 110, 62), ob('b2', '🛢️', 'petrol', 210, 110, 62), ob('b3', '🔥', 'gaze naturale', 330, 110, 62), ob('b4', '⚫', 'cărbune', 440, 110, 62), ob('b5', '🍇', 'livezi, vii', 550, 110, 62)];
const ORASE = [et('o1', 'Podișul Transilvaniei: Cluj-Napoca, Târgu Mureș', 312, 70, '#fef9c3', 17), et('o2', 'Podișul Moldovei: Iași, Suceava, Botoșani', 312, 130, '#fef9c3', 17), et('o3', 'Podișul Getic: Pitești', 312, 190, '#fef9c3', 17), et('o4', 'Podișul Dobrogei: Constanța, Tulcea', 312, 250, '#fef9c3', 17)];
const GHICI = (t) => [et('gh', t, 312, 90, '#fde68a', 19), ob('gq', '🔍', '', 312, 210, 80)];
const SALINA = [ob('sa1', '🧂', 'salina: oraș sub pământ', 160, 130, 90), ob('sa2', '🧥', 'haină subțire: e răcoare tot anul', 464, 130, 80), et('sa3', 'aerul din salină e curat și sărat', 312, 270, '#fef3c7', 19)];
const TREPTE = [et('t1', '⛰️ munți', 312, 70, '#fed7aa', 21), et('t2', '🏞️ dealuri și podișuri', 312, 145, '#fde68a', 21), et('t3', '🌾 câmpii', 312, 220, '#bbf7d0', 21), ALB('t4', 'Pe ce treaptă e localitatea ta?', 312, 295, 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi călătorim pe treapta din mijloc a reliefului: dealurile și podișurile. Aici trăiesc foarte mulți dintre români.', s: { obiecte: [ob('s1', '🏞️', '', 312, 160, 140)] } },
  { c: 'C', poza: 'gandeste', t: 'Pe harta din clasă, multe locuri sunt galbene. Acelea sunt dealuri?' },
  { c: 'B', poza: 'arata', t: 'Da! Pe hartă, munții sunt maro, dealurile și podișurile, galbene, iar câmpiile, verzi. Dealurile și podișurile sunt mai joase decât munții și mai înalte decât câmpiile. Ele formează treapta mijlocie.', s: { obiecte: [et('t1', '⛰️ munți: treapta înaltă', 312, 80, '#fed7aa', 22), et('t2', '🏞️ dealuri și podișuri: treapta mijlocie', 312, 160, '#fde68a', 22), et('t3', '🌾 câmpii: treapta joasă', 312, 240, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Cu ce culoare sunt desenate dealurile și podișurile pe hartă?', var: ['cu galben', 'cu albastru', 'cu maro închis'], corect: 'cu galben', bine: 'Corect! Galbenul arată treapta mijlocie: dealuri și podișuri.', rau: 'Albastrul arată apele, maro închis, munții. Dealurile și podișurile sunt galbene.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai întâi, deosebim cele două forme. Dealul are vârful rotunjit și pante line. Dealurile stau de obicei în șiruri, ca niște valuri. Podișul este o întindere mare, cu partea de sus aproape netedă, în care apele au tăiat văi.', s: { obiecte: FORME } },
  { c: 'B', poza: 'arata', t: 'Subcarpații sunt dealuri înalte, așezate pe partea de afară a Carpaților Orientali și Meridionali. Numele lor înseamnă chiar asta: sub Carpați. Au trei părți: Subcarpații Moldovei, Subcarpații Curburii și Subcarpații Getici.', s: { obiecte: [hartaDP([], ['sub']), E.sub, E.smo, E.scu, E.sge] } },
  { c: 'B', poza: 'arata', t: 'În vest, la poalele Carpaților Occidentali, sunt Dealurile de Vest. Ele coboară încet spre Câmpia de Vest.', s: { obiecte: [hartaDP([], ['vest']), E.vest] } },
  { c: 'B', q: { text: 'Unde sunt așezați Subcarpații?', var: ['pe partea de afară a Carpaților Orientali și Meridionali', 'în interiorul arcului carpatic', 'lângă Marea Neagră'], corect: 'pe partea de afară a Carpaților Orientali și Meridionali', bine: 'Corect! Subcarpații îi însoțesc pe Carpați pe partea de afară a arcului.', rau: 'În interiorul arcului este Podișul Transilvaniei. Subcarpații stau pe partea de afară a Carpaților Orientali și Meridionali.' } },
  { c: 'B', poza: 'arata', t: 'Podișul Transilvaniei este în interiorul arcului carpatic, înconjurat de munți ca de un zid. Podișul Moldovei este în nord-est, între Carpați și râul Prut.', s: { obiecte: [hartaDP(['tr', 'mo'], []), E.tr, E.mo] } },
  { c: 'B', poza: 'arata', t: 'Podișul Getic este în sud, între Subcarpați și Câmpia Română. Lângă el, în sud-vest, este micul Podiș Mehedinți. Podișul Dobrogei este în sud-est, între Dunăre și Marea Neagră.', s: { obiecte: [hartaDP(['ge', 'me', 'do'], []), E.ge, E.me, E.do] } },
  { c: 'B', poza: 'arata', t: 'În nordul Dobrogei sunt Munții Măcinului, cei mai vechi munți din țară. Ploile și vântul i-au tocit timp foarte îndelungat, așa că azi sunt joși, cu vârfuri rotunjite.', s: { obiecte: [hartaDP(['do'], []), E.do, ...E.mac] } },
  { c: 'B', q: { text: 'Ce podiș este între Carpați și râul Prut?', var: ['Podișul Moldovei', 'Podișul Getic', 'Podișul Transilvaniei'], corect: 'Podișul Moldovei', bine: 'Bravo! Podișul Moldovei se întinde în nord-est, până la Prut.', rau: 'Podișul Getic e în sud, iar cel al Transilvaniei în interiorul arcului. Până la Prut se întinde Podișul Moldovei.' }, s: { obiecte: [hartaDP(), E.tr, E.mo, E.ge, E.do] } },
  { c: 'B', poza: 'arata', t: 'Pe dealuri și podișuri, clima e mai blândă decât la munte: veri mai calde și mai puțină zăpadă. Cresc păduri de stejar și fag, iar multe dintre ele au fost înlocuite de oameni cu livezi, vii și ogoare.', s: { obiecte: NATURA } },
  { c: 'B', poza: 'arata', t: 'Bogățiile sunt multe. Sarea se găsește mai ales în Subcarpați și în Podișul Transilvaniei. Petrolul se scoate din Subcarpați și din Podișul Getic, cărbunele din Podișul Getic, iar gazele naturale, mai ales din Podișul Transilvaniei.', s: { obiecte: BOGATII } },
  { c: 'B', poza: 'arata', t: 'Pe pantele însorite sunt livezi de meri și pruni și podgorii, adică vii întinse. Pe pășuni se cresc vaci și oi. Pentru că aici se trăiește bine, sunt și multe orașe mari.', s: { obiecte: ORASE } },
  { c: 'B', q: { text: 'De unde se scot mai ales gazele naturale?', var: ['din Podișul Transilvaniei', 'din Delta Dunării', 'din Munții Măcinului'], corect: 'din Podișul Transilvaniei', bine: 'Corect! Podișul Transilvaniei are zăcăminte mari de gaze naturale.', rau: 'Gazele naturale se scot mai ales din Podișul Transilvaniei.' }, s: { obiecte: cu(BOGATII, 'b3', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum jucăm „Ghicește unitatea”. Eu îți spun indiciile, tu găsești numele. Primul: sunt un podiș înconjurat de munți ca de un zid, iar sub mine sunt gaze naturale.', s: { obiecte: GHICI('înconjurat de munți, cu gaze naturale') } },
  { c: 'C', poza: 'gandeste', t: 'Înconjurat de munți înseamnă în interiorul arcului. Este Podișul Transilvaniei!', s: { obiecte: [hartaDP(['tr'], []), E.tr] } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Al doilea: sunt dealuri înalte, chiar la poalele Carpaților, pe partea de afară, și am multă sare și petrol.', s: { obiecte: GHICI('dealuri înalte la poalele Carpaților, sare, petrol') } },
  { c: 'B', q: { text: 'Ce unitate de relief descrie al doilea indiciu?', var: ['Subcarpații', 'Dealurile de Vest', 'Podișul Dobrogei'], corect: 'Subcarpații', bine: 'Bravo! Subcarpații sunt la poalele Carpaților și au sare și petrol.', rau: 'Dealurile de Vest sunt lângă Carpații Occidentali, Dobrogea e lângă mare. Dealurile înalte cu sare și petrol sunt Subcarpații.' } },
  { c: 'B', q: { text: 'Al treilea: sunt un podiș între Dunăre și Marea Neagră și am cei mai vechi munți. Cine sunt?', var: ['Podișul Dobrogei', 'Podișul Getic', 'Podișul Moldovei'], corect: 'Podișul Dobrogei', bine: 'Corect! Podișul Dobrogei, cu Munții Măcinului.', rau: 'Între Dunăre și mare este Dobrogea. Acolo sunt Munții Măcinului, cei mai vechi din țară.' }, s: { obiecte: GHICI('între Dunăre și mare, cu munți foarte vechi') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: Subcarpații nu sunt munți, chiar dacă au în nume cuvântul Carpați. Sunt dealuri înalte, așezate sub munți. Pe hartă sunt galbeni, nu maro.', s: { obiecte: [hartaDP([], ['sub']), E.sub] } },
  { c: 'B', q: { text: 'Subcarpații sunt:', var: ['dealuri înalte', 'munți vulcanici', 'câmpii joase'], corect: 'dealuri înalte', bine: 'Corect! Sunt dealuri înalte, la poalele Carpaților.', rau: 'Numele vine de la „sub Carpați”. Subcarpații sunt dealuri înalte, nu munți.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: podișul nu e o câmpie, chiar dacă e neted pe alocuri. Podișul e mai înalt și e tăiat de văi adânci. Câmpia e treapta cea mai joasă.', s: { obiecte: [et('p1', 'PODIȘ: neted, dar înalt, cu văi', 312, 110, '#fde68a', 22), et('p2', 'CÂMPIE: netedă și joasă', 312, 200, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: în Dobrogea, pe un podiș, există și munți: Munții Măcinului. Nu sunt înalți ca Făgărașul, pentru că sunt foarte vechi și s-au tocit. Un munte vechi poate fi mai jos decât unul tânăr!', s: { obiecte: [hartaDP(['do'], []), ...E.mac] } },
  { c: 'B', q: { text: 'De ce sunt Munții Măcinului atât de joși?', var: ['sunt foarte vechi și s-au tocit', 'au fost tăiați de oameni', 'sunt sub apă'], corect: 'sunt foarte vechi și s-au tocit', bine: 'Bravo! Timp foarte îndelungat, ploile și vânturile i-au ros încet.', rau: 'Ploile și vânturile au ros munții timp foarte îndelungat. Munții Măcinului sunt cei mai vechi, de aceea s-au tocit.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum plănuim o excursie la o salină, de exemplu la Turda, în Podișul Transilvaniei, sau la Slănic, în Subcarpați. În salină e răcoare tot anul, așa că luăm o haină, chiar și vara.', s: { obiecte: SALINA } },
  { c: 'C', poza: 'gandeste', t: 'Dacă afară e foarte cald vara, în salină tot e răcoare? Atunci iau neapărat un hanorac!' },
  { c: 'B', q: { text: 'Ce iei cu tine vara într-o excursie la salină?', var: ['o haină, pentru că înăuntru e răcoare', 'costumul de baie', 'schiurile'], corect: 'o haină, pentru că înăuntru e răcoare', bine: 'Corect! Sub pământ, în salină, e răcoare tot anul.', rau: 'În salină e răcoare tot anul, chiar dacă afară e cald. Ai nevoie de o haină.' }, s: { obiecte: cu(SALINA, 'sa2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum gândește-te la locul în care trăiești. Ce vezi la orizont: munți, dealuri sau câmpie? Dacă ești pe un deal sau pe un podiș, află cum se numește și ce bogății are.', s: { obiecte: TREPTE } },
  { c: 'C', poza: 'bucuros', t: 'Eu văd dealuri cu livezi. Îl întreb pe învățător dacă sunt Subcarpați sau un podiș!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat.', s: { obiecte: [], card: { titlu: '⭐ Dealurile și podișurile', randuri: ['Treapta mijlocie: mai joase decât munții, mai înalte decât câmpiile.', 'Dealul: vârf rotunjit. Podișul: întins, aproape neted, tăiat de văi.', 'Subcarpații (afară, lângă Carpați) și Dealurile de Vest.', 'Podișurile: Transilvaniei, Moldovei, Getic, Mehedinți, Dobrogei.', 'Sare, petrol, gaze, cărbune; livezi, vii, orașe mari.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Subcarpații: afară, lângă Carpați. Transilvania: în interiorul arcului. Moldova: nord-est. Getic: sud. Dobrogea: sud-est.') => ({ q, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Dealurile și podișurile formează treapta:', 'mijlocie', ['cea mai înaltă', 'cea mai joasă'], 'Sunt între munți și câmpii.'),
    b('Ce podiș este în sudul țării, lângă Câmpia Română?', 'Podișul Getic', ['Podișul Moldovei', 'Podișul Transilvaniei']),
    b('Orașul Iași se află în:', 'Podișul Moldovei', ['Podișul Dobrogei', 'Subcarpați'], 'Iașiul este în nord-estul țării, în Podișul Moldovei.'),
    // mediu
    e('Care sunt cele trei părți ale Subcarpaților?', 'ai Moldovei, ai Curburii, Getici', ['Orientali, Meridionali, Occidentali', 'de Nord, de Sud, de Est'], 'Orientali, Meridionali și Occidentali sunt grupele Carpaților, nu ale Subcarpaților.'),
    e('Prin ce se deosebește podișul de deal?', 'are partea de sus întinsă și aproape netedă', ['are vârfuri ascuțite', 'e acoperit de apă'], 'Dealul are vârful rotunjit, podișul e întins ca o masă.'),
    e('Din ce podiș se scoate cărbune și petrol?', 'Podișul Getic', ['Podișul Dobrogei', 'Podișul Mehedinți'], 'Podișul Getic are petrol și cărbune.'),
    // de gândire
    e('Un podiș înconjurat de munți ca de un zid este:', 'Podișul Transilvaniei', ['Podișul Moldovei', 'Podișul Dobrogei'], 'E în interiorul arcului carpatic.'),
    e('Munții Măcinului sunt joși pentru că:', 'sunt foarte vechi și s-au tocit', ['sunt vulcani stinși', 'sunt dealuri'], 'Un munte vechi, ros mult timp de ploi și vânt, ajunge jos.'),
    e('În ce culoare apar Subcarpații pe hartă?', 'galben', ['maro închis', 'albastru'], 'Subcarpații sunt dealuri, iar dealurile sunt galbene pe hartă.'),
  ];
}
