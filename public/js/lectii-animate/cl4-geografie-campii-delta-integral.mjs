// Geografie, clasa a IV-a (varianta Integrală): Câmpiile și Delta Dunării — toată lecția de la școală, spusă concis.
// Ce știm deja: treptele de relief; câmpia (netedă, joasă, verde pe hartă, formată din materialele aduse de râuri).
// Câmpia Română (cea mai mare; Câmpia Olteniei, Câmpia Vlăsiei, Bărăganul; Jiu, Olt, Argeș, Ialomița; lacuri: Snagov,
// Amara). Câmpia de Vest (Câmpia Timișului, a Crișurilor; mai umedă; Timișoara, Arad, Oradea) și Lunca Dunării (diguri,
// Insula Mare a Brăilei). Clima (veri calde, secete, crivățul), irigațiile, cernoziomul, stepa, culturile, animalele,
// orașele. Delta Dunării: cea mai nouă formă de relief, din aluviuni; brațele Chilia, Sulina, Sfântu Gheorghe; lacuri,
// canale, stuf, grinduri (Letea, Caraorman), plaur; lacurile Razim și Sinoie; păsări, pești, sturioni; rezervație a
// biosferei; oamenii, Tulcea, Sulina. Exersăm, capcane, excursia în Deltă. Varianta De bază: cl4-geografie-campii-delta.
// Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-campii-delta-integral', baza: 'cl4-geografie-campii-delta', titlu: 'Câmpiile și Delta Dunării', icon: '🌾', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-campii-delta'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Câmpia Română', 'Câmpia de Vest și Lunca Dunării', 'Clima, solul și oamenii câmpiei', 'Cum s-a format Delta', 'Natura și oamenii Deltei', 'Exersăm și capcane', 'Fișa lecției'];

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

const VERDE = '#4ade80';
const Z = { ro: [26.0, 44.35, 112, 22, VERDE], ve: [21.25, 46.2, 22, 62, VERDE], de: [29.2, 45.15, 26, 15, '#22d3ee'] };
const hartaC = (care = ['ro', 've', 'de']) => harta({ pete: care.map((k) => Z[k]) });
const E = {
  ro: pe('ero', 'Câmpia Română', 25.6, 44.0, '#bbf7d0', 15), ve: pe('eve', 'Câmpia de Vest', 21.0, 46.95, '#bbf7d0', 15),
  ba: pe('eba', 'Bărăgan', 27.4, 44.6, '#d9f99d', 13), ol: pe('eol', 'C. Olteniei', 23.6, 44.05, '#d9f99d', 13), vl: pe('evl', 'C. Vlăsiei', 26.0, 44.75, '#d9f99d', 13),
  de: pe('ede', 'Delta Dunării', 29.0, 45.75, '#a5f3fc', 15), mn: pe('emn', 'Marea Neagră', 29.9, 44.2, '#bfdbfe', 14), lu: pe('elu', 'Lunca Dunării', 23.6, 43.55, '#bfdbfe', 13),
};
const ORASE = [...punct('buc', '🏙️', 'București', 26.1, 44.43, 22), ...punct('cra', '🏙️', 'Craiova', 23.8, 44.32, 20), ...punct('tim', '🏙️', 'Timișoara', 21.23, 45.75, 20), ...punct('ara', '🏙️', '', 21.3, 46.18, 18), pe('aral', 'Arad', 21.3, 46.58, '#fffbea', 14)];

const TREPTE = [et('t1', '⛰️ munți', 312, 60, '#fed7aa', 21), et('t2', '🏞️ dealuri și podișuri', 312, 120, '#fde68a', 21), et('t3', '🌾 câmpii: treapta cea mai joasă, verde', 312, 180, '#bbf7d0', 21), et('t4', 'CÂMPIA: întindere netedă și joasă', 312, 260, '#d9f99d', 22), ALB('t5', 'formată din nisipul și mâlul aduse de râuri', 312, 320, 17)];
const ROMANA = [et('r0', 'Câmpia Română: cea mai mare câmpie', 312, 50, '#bbf7d0', 20), et('r1', 'vest: Câmpia Olteniei', 312, 105, '#fffbea', 18), et('r2', 'mijloc: Câmpia Vlăsiei (București)', 312, 155, '#fffbea', 18), et('r3', 'est: Bărăganul, neted și secetos', 312, 205, '#fffbea', 18), et('r4', 'râuri: Jiu, Olt, Argeș, Ialomița', 312, 265, '#bfdbfe', 18), et('r5', 'lacuri: Snagov; Amara, cu nămol', 312, 320, '#bfdbfe', 18)];
const VEST = [et('v0', 'Câmpia de Vest', 312, 50, '#bbf7d0', 22), et('v1', 'Câmpia Timișului, Câmpia Crișurilor', 312, 110, '#fffbea', 18), et('v2', 'râuri: Someș, Crișuri, Mureș, Timiș', 312, 165, '#bfdbfe', 18), et('v3', 'ploi mai multe, ierni mai blânde', 312, 220, '#fef3c7', 18), et('v4', 'Timișoara, Arad, Oradea, Satu Mare', 312, 280, '#f8fafc', 18)];
const LUNCA = ing([ob('l1', '🌊', 'lunca: fâșie joasă lângă râu', 130, 120, 70), ob('l2', '🧱', 'diguri contra viiturilor', 312, 120, 70), ob('l3', '🌾', 'bălți făcute câmpuri', 494, 120, 70), et('l4', 'Insula Mare a Brăilei: azi, câmp cultivat', 312, 270, '#fef3c7', 18)]);
const CLIMA = ing([ob('c1', '☀️', 'veri calde, secete', 120, 110, 70), ob('c2', '🌬️', 'crivățul: iarna, viscol', 312, 110, 70), ob('c3', '💦', 'canale de irigații', 504, 110, 70), et('c4', 'crivățul: vânt rece din nord-est', 312, 250, '#bfdbfe', 19)]);
const SOL = ing([ob('o1', '🟫', 'cernoziom: sol negru, roditor', 120, 100, 70), ob('o2', '🌾', 'demult: stepă, ierburi înalte', 312, 100, 70), ob('o3', '🌳', 'păduri de stejar', 504, 100, 70), et('o4', 'grâu, porumb, floarea-soarelui, sfeclă, legume', 312, 235, '#bbf7d0', 17), et('o5', 'pepeni pe nisipurile din sudul Olteniei', 312, 285, '#fef3c7', 17), et('o6', 'porci, păsări, oi', 312, 330, '#fef3c7', 17)]);
// Delta, desenată: fluviul vine din vest și se desparte în trei brațe spre mare
const DELTA = svg(`<rect x="470" y="0" width="130" height="300" fill="#60a5fa"/><path d="M470 0 Q440 150 470 300" fill="#60a5fa"/>
<path d="M160 150 Q260 40 470 50 L465 250 Q280 260 160 150 Z" fill="#86efac"/>
<path d="M0 150 L160 150" stroke="#2563eb" stroke-width="16" fill="none"/>
<path d="M160 150 Q260 40 470 50" stroke="#2563eb" stroke-width="12" fill="none"/><path d="M160 150 L460 150" stroke="#2563eb" stroke-width="8" fill="none"/><path d="M160 150 Q280 260 465 250" stroke="#2563eb" stroke-width="10" fill="none"/>
<ellipse cx="300" cy="100" rx="40" ry="16" fill="#93c5fd"/><ellipse cx="330" cy="205" rx="34" ry="14" fill="#93c5fd"/><ellipse cx="390" cy="120" rx="22" ry="10" fill="#93c5fd"/>`, 600, 300);
const DESEN = { k: 'delta', img: DELTA, x: 312, y: 175, m: 560, h: 280 };
const BRATE = [DESEN, et('b1', 'Chilia', 290, 45, '#a5f3fc', 18), et('b2', 'Sulina', 290, 157, '#a5f3fc', 18), et('b3', 'Sfântu Gheorghe', 300, 290, '#a5f3fc', 18), et('b4', 'Marea Neagră', 555, 175, '#bfdbfe', 15), et('b5', 'Dunărea ➜', 80, 140, '#bfdbfe', 15)];
const PEISAJ = ing([ob('p1', '💧', 'lacuri și canale', 110, 100, 62), ob('p2', '🌾', 'stuf și papură', 250, 100, 62), ob('p3', '🏝️', 'grinduri: fâșii de uscat', 390, 100, 62), ob('p4', '🌿', 'plaur: insule plutitoare', 530, 100, 62), et('p5', 'cea mai mare întindere de stuf din țară', 312, 235, '#a5f3fc', 18), et('p6', 'pe grindurile Letea și Caraorman: păduri', 312, 290, '#bbf7d0', 18)]);
const VIATA = ing([ob('pel', '🦢', 'pelicani, lebede, cormorani', 120, 100, 66), ob('pes', '🐟', 'crap, știucă, somn', 312, 100, 66), ob('stu', '🐠', 'sturioni: morunul', 504, 100, 66), et('v5', 'rezervație a biosferei, patrimoniu mondial', 312, 240, '#bbf7d0', 18), et('v6', 'la sud: lacurile Razim și Sinoie', 312, 295, '#bfdbfe', 18)]);
const OAMENI = ing([ob('d1', '🛶', 'drumuri pe apă', 110, 110, 64), ob('d2', '🎣', 'pescari', 250, 110, 64), ob('d3', '🏘️', 'sate pe grinduri', 380, 110, 64), ob('d4', '🔭', 'turiști', 520, 110, 64), et('d5', 'Tulcea: poarta Deltei', 312, 245, '#fef3c7', 19), et('d6', 'Sulina: cel mai estic oraș al țării', 312, 300, '#fef3c7', 19)]);
const CAPCANE = [et('k1', 'Bărăganul: parte din Câmpia Română', 312, 70, '#bbf7d0', 19), et('k2', 'Sulina e la MIJLOC, nu în sud', 312, 140, '#a5f3fc', 19), et('k3', 'Delta: uscat nou, cu multe ape, nu o mare', 312, 210, '#a5f3fc', 19), et('k4', 'Câmpia Transilvaniei: dealuri, nu câmpie', 312, 280, '#fde68a', 19)];
const REGULI = [et('r1', '🦺 vestă de salvare în barcă', 312, 70, '#bbf7d0', 19), et('r2', '🤫 nu speriem păsările, nu atingem cuiburile', 312, 130, '#bbf7d0', 19), et('r3', '🗑️ nimic aruncat în apă', 312, 190, '#bbf7d0', 19), et('r4', '🧴 cremă de soare și apă de băut', 312, 250, '#bbf7d0', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi învățăm toată lecția despre treapta cea mai joasă a reliefului, câmpiile, și despre Delta Dunării.', s: { obiecte: [ob('s1', '🌾', '', 220, 150, 120), ob('s2', '🛶', '', 420, 150, 110), et('s3', 'Câmpiile și Delta Dunării', 312, 290, '#fde68a', 26)] } },
  { c: 'C', poza: 'gandeste', t: 'Pe drumul spre mare, câmpul era neted cât vedeai cu ochii. Niciun deal!' },
  { c: 'B', poza: 'bucuros', t: 'Așa arată câmpia. Hai s-o cunoaștem!' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja treptele de relief: munții, dealurile și podișurile, câmpiile. Câmpia este o întindere netedă și joasă, unde vezi până departe. Câmpiile s-au format mai ales din nisipul și mâlul aduse de râuri.', s: { obiecte: TREPTE } },
  { c: 'B', poza: 'arata', t: 'Pe harta fizică, câmpiile sunt verzi. Ele sunt la marginile țării: cea mai mare în sud, alta în vest. Iar în sud-est, la mare, este Delta Dunării.', s: { obiecte: [hartaC(), E.ro, E.ve, E.de] } },
  { c: 'B', q: { text: 'Cu ce culoare sunt desenate câmpiile pe harta fizică?', var: ['cu verde', 'cu maro', 'cu galben'], corect: 'cu verde', bine: 'Corect! Verdele arată treapta cea mai joasă.', rau: 'Maro sunt munții, galben, dealurile și podișurile. Câmpiile sunt verzi.' }, s: { obiecte: [hartaC(['ro', 've']), E.ro, E.ve] } },

  // Câmpia Română
  { cap: 2, c: 'B', poza: 'arata', t: 'Câmpia Română este cea mai mare câmpie a țării. Se întinde în sud, de la Podișul Getic și Subcarpați până la Dunăre.', s: { obiecte: [hartaC(['ro']), E.ro] } },
  { c: 'B', poza: 'arata', t: 'Are mai multe părți. În vest este Câmpia Olteniei. La mijloc, în jurul Bucureștiului, Câmpia Vlăsiei. În est este Bărăganul, cea mai netedă parte, cu veri fierbinți și secetoase.', s: { obiecte: [hartaC(['ro']), E.ol, E.vl, E.ba] } },
  { c: 'B', poza: 'arata', t: 'O străbat râuri care vin de la munte: Jiul, Oltul, Argeșul, Ialomița. Lângă București este lacul Snagov, iar în Bărăgan sunt lacuri sărate, cu nămol bun pentru tratament, ca lacul Amara.', s: { obiecte: ROMANA } },
  { c: 'B', q: { text: 'Care este cea mai mare câmpie a României?', var: ['Câmpia Română', 'Câmpia de Vest', 'Câmpia Transilvaniei'], corect: 'Câmpia Română', bine: 'Corect! Ea se întinde în tot sudul țării.', rau: 'Câmpia de Vest e mai mică, iar Câmpia Transilvaniei e de fapt o zonă de dealuri. Cea mai mare este Câmpia Română.' }, s: { obiecte: [hartaC(['ro']), E.ro] } },
  { c: 'B', q: { text: 'În ce parte a Câmpiei Române se află Bărăganul?', var: ['în est', 'în vest', 'în nord, lângă munți'], corect: 'în est', bine: 'Bravo! Bărăganul este partea de est.', rau: 'Uită-te pe hartă: Bărăganul este în estul Câmpiei Române, spre Dunăre.' }, s: { obiecte: [hartaC(['ro']), E.ol, E.vl, E.ba] } },

  // Câmpia de Vest și Lunca Dunării
  { cap: 3, c: 'B', poza: 'arata', t: 'Câmpia de Vest se întinde în vestul țării, de la Dealurile de Vest până la graniță. Are mai multe părți, ca Câmpia Timișului și Câmpia Crișurilor. O străbat Someșul, Crișurile, Mureșul și Timișul.', s: { obiecte: [hartaC(['ve']), E.ve] } },
  { c: 'B', poza: 'arata', t: 'Aici vin vânturi umede dinspre vest, așa că ploile sunt mai multe și iernile mai blânde decât în Bărăgan. Orașe mari: Timișoara, Arad, Oradea, Satu Mare.', s: { obiecte: VEST } },
  { c: 'B', poza: 'arata', t: 'De-a lungul Dunării se află Lunca Dunării, o fâșie joasă pe care apa o acoperea la viituri. Oamenii au ridicat diguri și au transformat multe bălți în câmpuri, ca în Insula Mare a Brăilei.', s: { obiecte: LUNCA } },
  { c: 'B', q: { text: 'În ce câmpie se află orașele Timișoara și Arad?', var: ['în Câmpia de Vest', 'în Câmpia Română', 'în Delta Dunării'], corect: 'în Câmpia de Vest', bine: 'Corect!', rau: 'Timișoara și Aradul sunt în vestul țării, în Câmpia de Vest.' }, s: { obiecte: [hartaC(['ro', 've']), ...ORASE] } },
  { c: 'B', q: { text: 'Ce este lunca unui râu?', var: ['fâșia joasă de lângă râu, acoperită uneori de ape', 'vârful cel mai înalt', 'un lac într-un crater'], corect: 'fâșia joasă de lângă râu, acoperită uneori de ape', bine: 'Bravo! De aceea s-au construit diguri.', rau: 'Lunca este fâșia joasă de pe malul râului, pe care apa o acoperă la viituri.' }, s: { obiecte: [hartaC(['ro']), E.lu] } },

  // Clima, solul și oamenii câmpiei
  { cap: 4, c: 'B', poza: 'arata', t: 'În câmpie, verile sunt calde și uneori secetoase. Iarna, mai ales în Bărăgan, bate crivățul, un vânt rece și puternic dinspre nord-est, care aduce viscol.', s: { obiecte: CLIMA } },
  { c: 'B', poza: 'arata', t: 'Ca plantele să nu se usuce, oamenii aduc apă pe câmpuri prin canale de irigații. Solurile sunt negre și foarte roditoare. Cel mai bun sol se numește cernoziom.', s: { obiecte: cu(CLIMA, 'c3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Demult, aici era stepă, cu ierburi înalte, și păduri de stejar. Azi aproape totul este cultivat: grâu, porumb, floarea-soarelui, sfeclă de zahăr, legume, iar pe nisipurile din sudul Olteniei, pepeni. Se cresc porci, păsări și oi.', s: { obiecte: SOL } },
  { c: 'C', poza: 'gandeste', t: 'De aceea se spune că sunt grânarele țării?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Și tot în câmpii sunt orașe mari: Bucureștiul, capitala, Craiova, Brăila, iar în vest Timișoara și Aradul.', s: { obiecte: [hartaC(['ro', 've']), ...ORASE] } },
  { c: 'B', q: { text: 'Cum se numește vântul rece de iarnă din Bărăgan?', var: ['crivățul', 'briza', 'austrul de vară'], corect: 'crivățul', bine: 'Corect! Crivățul aduce viscol.', rau: 'Iarna, în Bărăgan, bate crivățul, un vânt rece dinspre nord-est.' }, s: { obiecte: CLIMA } },
  { c: 'B', q: { text: 'De ce sunt necesare irigațiile în câmpie?', var: ['verile sunt uneori secetoase', 'plouă prea mult', 'pământul e înghețat'], corect: 'verile sunt uneori secetoase', bine: 'Bravo! Apa vine pe câmpuri prin canale.', rau: 'Verile din câmpie sunt calde și uneori nu plouă destul. Irigațiile aduc apă plantelor.' }, s: { obiecte: CLIMA } },

  // Cum s-a format Delta
  { cap: 5, c: 'B', poza: 'arata', t: 'Dunărea curge prin sudul țării, apoi urcă spre nord, iar înainte de Marea Neagră se desparte în trei brațe. Între ele s-a format Delta Dunării.', s: { obiecte: [hartaC(['de']), E.de, E.mn] } },
  { c: 'B', poza: 'arata', t: 'Dunărea aduce mereu nisip și mâl, numite aluviuni, și le lasă la vărsare. Din ele s-a construit, încet, uscatul deltei. De aceea Delta este cea mai nouă formă de relief din țară și crește și azi spre mare.', s: { obiecte: BRATE } },
  { c: 'B', poza: 'arata', t: 'Brațele sunt: Chilia, în nord, cel mai lung și cu cea mai multă apă, pe granița cu Ucraina; Sulina, la mijloc, drept și scurt, pe care merg vapoarele mari; și Sfântu Gheorghe, în sud.', s: { obiecte: cu(BRATE, ['b1', 'b2', 'b3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe ce braț merg vapoarele mari, pentru că e drept și scurt?', var: ['Sulina', 'Chilia', 'Sfântu Gheorghe'], corect: 'Sulina', bine: 'Bravo! Brațul Sulina a fost îndreptat pentru vapoare.', rau: 'Chilia e cel mai lung, Sfântu Gheorghe e în sud. Vapoarele mari merg pe brațul Sulina.' }, s: { obiecte: cu(BRATE, 'b2', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce este Delta cea mai nouă formă de relief?', var: ['se formează și azi din aluviunile Dunării', 'a fost construită de oameni', 'a apărut dintr-un vulcan'], corect: 'se formează și azi din aluviunile Dunării', bine: 'Corect! Nisipul și mâlul adus de Dunăre o fac să crească.', rau: 'Delta nu e făcută de oameni sau de vulcani. Ea se formează și azi din nisipul și mâlul aduse de Dunăre.' }, s: { obiecte: BRATE } },

  // Natura și oamenii Deltei
  { cap: 6, c: 'B', poza: 'arata', t: 'Între brațe sunt lacuri, canale și cea mai mare întindere de stuf din țară. Fâșiile de uscat se numesc grinduri. Pe grindurile Letea și Caraorman cresc chiar păduri de stejar. Plaurul este o insulă plutitoare, din rădăcini de stuf împletite.', s: { obiecte: PEISAJ } },
  { c: 'B', poza: 'arata', t: 'În Deltă trăiesc pelicani, lebede, cormorani și multe alte păsări. În ape sunt crapi, știuci și somni. Din mare urcă pe Dunăre sturionii, ca morunul, pești uriași și ocrotiți. La sud de Deltă sunt lacurile Razim și Sinoie.', s: { obiecte: VIATA } },
  { c: 'B', poza: 'arata', t: 'Delta este o rezervație a biosferei și face parte din patrimoniul mondial: este ocrotită pentru toată lumea. Oamenii sunt puțini și locuiesc pe grinduri. Mulți sunt pescari. Aici circulă cu barca și cu vaporul. Tulcea este poarta Deltei, iar Sulina este cel mai estic oraș al țării.', s: { obiecte: OAMENI } },
  { c: 'B', q: { text: 'Ce este plaurul?', var: ['o insulă plutitoare din rădăcini de stuf', 'un pește mare', 'un braț al Dunării'], corect: 'o insulă plutitoare din rădăcini de stuf', bine: 'Corect! Plaurul plutește și se poate mișca împins de vânt.', rau: 'Plaurul este o insulă plutitoare, din rădăcini de stuf împletite.' }, s: { obiecte: cu(PEISAJ, 'p4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce pasăre mare, cu o pungă sub cioc, trăiește în Deltă?', var: ['pelicanul', 'capra neagră', 'acvila de munte'], corect: 'pelicanul', bine: 'Bravo! Pelicanul pescuiește cu punga de sub cioc.', rau: 'Capra neagră și acvila trăiesc la munte. În Deltă trăiește pelicanul.' }, s: { obiecte: cu(VIATA, 'pel', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce oraș este numit „poarta Deltei”?', var: ['Tulcea', 'Craiova', 'Timișoara'], corect: 'Tulcea', bine: 'Corect! De la Tulcea pleacă vapoarele spre Deltă.', rau: 'Craiova și Timișoara sunt departe. Poarta Deltei este Tulcea.' }, s: { obiecte: OAMENI } },

  // Exersăm și capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Citim harta Deltei împreună. Dunărea vine dinspre vest. Spune-mi brațele de la nord la sud.', s: { obiecte: BRATE } },
  { c: 'C', poza: 'bucuros', t: 'Sus e nordul: Chilia. La mijloc, Sulina, dreaptă ca o suliță. Jos, Sfântu Gheorghe.', s: { obiecte: cu(BRATE, ['b1', 'b2', 'b3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care este brațul din sudul Deltei?', var: ['Sfântu Gheorghe', 'Chilia', 'Sulina'], corect: 'Sfântu Gheorghe', bine: 'Bravo!', rau: 'Chilia e în nord, Sulina la mijloc. Brațul din sud este Sfântu Gheorghe.' }, s: { obiecte: BRATE } },
  { c: 'B', poza: 'arata', t: 'Acum capcanele. Bărăganul nu e o câmpie separată: face parte din Câmpia Română. Sulina e la mijloc, nu în sud. Delta nu e o mare, ci un uscat nou, cu multe ape. Iar Câmpia Transilvaniei, deși are câmpie în nume, este o zonă de dealuri.', s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'Bărăganul este:', var: ['partea de est a Câmpiei Române', 'o câmpie din vestul țării', 'un braț al Dunării'], corect: 'partea de est a Câmpiei Române', bine: 'Corect!', rau: 'Bărăganul nu e în vest și nu e un braț al Dunării. Este partea de est a Câmpiei Române.' }, s: { obiecte: cu(CAPCANE, 'k1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum plănuim o excursie în Deltă. Pornim din Tulcea cu vaporul, apoi mergem cu barca pe canale. Ca să ocrotim Delta și să fim în siguranță, respectăm câteva reguli.', s: { obiecte: REGULI } },
  { c: 'B', q: { text: 'Vezi un cuib de pelican lângă apă. Ce faci?', var: ['îl privesc de departe, în liniște', 'iau ouăle acasă', 'strig ca să zboare păsările'], corect: 'îl privesc de departe, în liniște', bine: 'Foarte bine! În rezervație nu deranjăm păsările.', rau: 'Păsările speriate își pot părăsi cuiburile. Privim de departe, în liniște.' }, s: { obiecte: cu(REGULI, 'r2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Îmi iau binoclul! Vreau să văd câți pelicani zboară deasupra noastră.' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre câmpii și despre Delta Dunării.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Câmpia: netedă și joasă; treapta cea mai joasă, verde pe hartă.', 'Câmpia Română: cea mai mare, în sud; Câmpia Olteniei, Vlăsiei, Bărăganul.', 'Câmpia de Vest: Timișoara, Arad, Oradea. Lunca Dunării: diguri.', 'Veri calde, secete, crivățul; irigații; cernoziom; grâu, porumb.', 'Delta: cea mai nouă formă de relief, din aluviunile Dunării.', 'Brațele: Chilia (nord), Sulina (mijloc), Sfântu Gheorghe (sud).', 'Stuf, grinduri, plaur, pelicani; rezervație a biosferei; Tulcea.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['câmpie: întindere netedă și joasă', 'luncă: fâșie joasă de lângă râu', 'crivăț: vânt rece de iarnă, din nord-est', 'cernoziom: sol negru, foarte roditor', 'aluviuni: nisipul și mâlul aduse de râu', 'grind: fâșie de uscat în Deltă; plaur: insulă plutitoare'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Câmpiile sunt întinderi netede și joase, treapta cea mai joasă de relief; pe hartă sunt verzi.',
    'Câmpia Română este cea mai mare câmpie, în sudul țării, până la Dunăre; are în vest Câmpia Olteniei, la mijloc Câmpia Vlăsiei și în est Bărăganul.',
    'Câmpia de Vest este în vestul țării (Timișoara, Arad, Oradea). De-a lungul Dunării se află Lunca Dunării, apărată de diguri.',
    'Clima câmpiilor: veri calde și uneori secetoase, ierni cu crivăț. Câmpurile se udă prin irigații. Solul cel mai bun este cernoziomul. Se cultivă grâu, porumb, floarea-soarelui, sfeclă de zahăr.',
    'Delta Dunării este cea mai nouă formă de relief din țară; se formează din aluviunile aduse de Dunăre și crește spre mare.',
    'Brațele Dunării: Chilia (nord, cel mai lung), Sulina (mijloc, pentru vapoare), Sfântu Gheorghe (sud).',
    'În Deltă sunt lacuri, canale, stuf, grinduri și plaur; trăiesc pelicani și multe alte păsări și pești. Delta este rezervație a biosferei. Tulcea este poarta Deltei.',
  ],
  cuvinte: [
    { cuvant: 'câmpie', sens: 'întindere netedă și joasă' },
    { cuvant: 'luncă', sens: 'fâșie joasă de lângă un râu, acoperită uneori de ape' },
    { cuvant: 'crivăț', sens: 'vânt rece de iarnă, dinspre nord-est' },
    { cuvant: 'cernoziom', sens: 'sol negru, foarte roditor' },
    { cuvant: 'aluviuni', sens: 'nisipul și mâlul aduse și lăsate de un râu' },
    { cuvant: 'plaur', sens: 'insulă plutitoare din rădăcini de stuf' },
  ],
  intrebari: [
    { q: 'Care sunt cele două câmpii mari ale României?', r: 'Câmpia Română (în sud) și Câmpia de Vest.' },
    { q: 'Care sunt brațele Dunării în Deltă, de la nord la sud?', r: 'Chilia, Sulina, Sfântu Gheorghe.' },
    { q: 'De ce este Delta Dunării cea mai nouă formă de relief?', r: 'Pentru că se formează și azi din aluviunile (nisipul și mâlul) aduse de Dunăre.' },
  ],
};

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Câmpia Română: sud, cu Bărăganul. Câmpia de Vest: vest. Brațele: Chilia, Sulina, Sfântu Gheorghe.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Câmpiile sunt treapta de relief:', 'cea mai joasă', ['cea mai înaltă', 'de mijloc'], 'Câmpiile sunt netede și joase.'),
    e('Ce culoare au câmpiile pe harta fizică?', 'verde', ['maro', 'galben'], 'Verdele arată câmpiile.'),
    e('Care este cea mai mare câmpie a țării?', 'Câmpia Română', ['Câmpia de Vest', 'Câmpia Transilvaniei'], 'Câmpia Română se întinde în tot sudul țării.'),
    e('Câte brațe are Dunărea în Deltă?', 'trei', ['două', 'cinci'], 'Chilia, Sulina și Sfântu Gheorghe.'),
    // mediu
    e('Ce plante se cultivă mult în câmpii?', 'grâu și porumb', ['jnepeni', 'stuf'], 'Câmpiile sunt grânarele țării.'),
    e('Ce oraș este în Câmpia de Vest?', 'Timișoara', ['Tulcea', 'Craiova'], 'Craiova e în Câmpia Română, Tulcea lângă Deltă.'),
    e('Cum se numește solul negru, foarte roditor?', 'cernoziom', ['nisip', 'stuf'], 'Cernoziomul e cel mai bun sol pentru culturi.'),
    e('Care braț este în nordul Deltei?', 'Chilia', ['Sulina', 'Sfântu Gheorghe'], 'Chilia e în nord, cel mai lung.'),
    e('Ce sunt grindurile?', 'fâșii de uscat în Deltă', ['pești mari', 'vânturi reci'], 'Pe grinduri sunt sate și chiar păduri.'),
    e('Ce pasăre trăiește în Delta Dunării?', 'pelicanul', ['capra neagră', 'cocoșul de munte'], 'Pelicanul pescuiește în apele Deltei.'),
    // de gândire
    e('Ce aduce crivățul în Bărăgan?', 'frig și viscol, iarna', ['ploi calde, vara', 'nisip din Deltă'], 'Crivățul e vânt rece de iarnă, dinspre nord-est.'),
    e('De ce s-au construit diguri în Lunca Dunării?', 'ca apa să nu inunde câmpurile', ['ca să oprească vântul', 'ca să facă munți'], 'La viituri, Dunărea ieșea din albie.'),
    e('Bărăganul face parte din:', 'Câmpia Română', ['Câmpia de Vest', 'Delta Dunării'], 'Bărăganul e partea de est a Câmpiei Române.'),
    e('De ce Delta crește încet spre mare?', 'Dunărea lasă mereu nisip și mâl la vărsare', ['oamenii aruncă pământ în mare', 'marea seacă'], 'Aluviunile aduse de Dunăre construiesc uscat nou.'),
  ];
}
