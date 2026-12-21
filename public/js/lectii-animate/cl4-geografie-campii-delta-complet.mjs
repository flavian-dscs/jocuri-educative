// Geografie, clasa a IV-a (varianta Completă): Câmpiile și Delta Dunării, pe larg. Câmpia – întindere netedă și joasă,
// treapta cea mai joasă, verde pe hartă; Câmpia Română (sud, de-a lungul Dunării, cu Bărăganul și crivățul) și Câmpia de
// Vest; Lunca Dunării; clima (veri calde, secete, irigații), solurile negre și roditoare, culturile, orașele. Delta Dunării:
// cea mai nouă formă de relief, crește din aluviuni (nisip, mâl); cele trei brațe (Chilia – în nord, cel mai lung și cu cea
// mai multă apă; Sulina – la mijloc, drept și scurt, pentru vapoarele mari; Sfântu Gheorghe – în sud), lacuri, canale,
// grinduri, plaur; pelicani și multe păsări, pești; rezervație a biosferei; Tulcea, Sulina. Exersăm: harta și brațele.
// Capcane: Bărăganul face parte din Câmpia Română, ordinea brațelor, delta nu e o mare. Aplicăm: o excursie cu barca, cu
// reguli de ocrotire. Varianta De bază: cl4-geografie-campii-delta. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-campii-delta-complet', baza: 'cl4-geografie-campii-delta', titlu: 'Câmpiile și Delta Dunării', icon: '🌾', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-campii-delta'] };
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

const VERDE = '#4ade80';
const Z = { ro: [26.0, 44.35, 112, 22, VERDE], ve: [21.25, 46.2, 22, 62, VERDE], de: [29.2, 45.15, 26, 15, '#22d3ee'] };
const hartaC = (care = ['ro', 've', 'de']) => harta({ pete: care.map((k) => Z[k]) });
const E = {
  ro: pe('ero', 'Câmpia Română', 25.6, 44.0, '#bbf7d0', 15), ve: pe('eve', 'Câmpia de Vest', 21.0, 46.95, '#bbf7d0', 15),
  ba: pe('eba', 'Bărăgan', 27.4, 44.6, '#d9f99d', 13), de: pe('ede', 'Delta Dunării', 29.0, 45.75, '#a5f3fc', 15),
  mn: pe('emn', 'Marea Neagră', 29.9, 44.2, '#bfdbfe', 14), lu: pe('elu', 'Lunca Dunării', 23.6, 43.55, '#bfdbfe', 13),
};
const ORASE = [...punct('buc', '🏙️', 'București', 26.1, 44.43, 22), ...punct('cra', '🏙️', 'Craiova', 23.8, 44.32, 20), ...punct('tim', '🏙️', 'Timișoara', 21.23, 45.75, 20), ...punct('ara', '🏙️', '', 21.3, 46.18, 18), pe('aral', 'Arad', 21.3, 46.58, '#fffbea', 14)];

// Delta, desenată: fluviul vine din vest și se desparte în trei brațe spre mare
const DELTA = svg(`<rect x="470" y="0" width="130" height="300" fill="#60a5fa"/><path d="M470 0 Q440 150 470 300" fill="#60a5fa"/>
<path d="M160 150 Q260 40 470 50 L465 250 Q280 260 160 150 Z" fill="#86efac"/>
<path d="M0 150 L160 150" stroke="#2563eb" stroke-width="16" fill="none"/>
<path d="M160 150 Q260 40 470 50" stroke="#2563eb" stroke-width="12" fill="none"/><path d="M160 150 L460 150" stroke="#2563eb" stroke-width="8" fill="none"/><path d="M160 150 Q280 260 465 250" stroke="#2563eb" stroke-width="10" fill="none"/>
<ellipse cx="300" cy="100" rx="40" ry="16" fill="#93c5fd"/><ellipse cx="330" cy="205" rx="34" ry="14" fill="#93c5fd"/><ellipse cx="390" cy="120" rx="22" ry="10" fill="#93c5fd"/>`, 600, 300);
const DESEN = { k: 'delta', img: DELTA, x: 312, y: 175, m: 560, h: 280 };
const BRATE = [DESEN, et('b1', 'Chilia', 290, 45, '#a5f3fc', 18), et('b2', 'Sulina', 290, 157, '#a5f3fc', 18), et('b3', 'Sfântu Gheorghe', 300, 290, '#a5f3fc', 18), et('b4', 'Marea Neagră', 555, 175, '#bfdbfe', 15), et('b5', 'Dunărea ➜', 80, 140, '#bfdbfe', 15)];
const PEISAJ = [ob('p1', '💧', 'lacuri și canale', 110, 110, 62), ob('p2', '🌾', 'stuf și papură', 250, 110, 62), ob('p3', '🏝️', 'grinduri: fâșii de uscat', 390, 110, 62), ob('p4', '🌿', 'plaur: insule plutitoare', 530, 110, 62), et('p5', 'cea mai mare întindere de stuf din țară', 312, 250, '#a5f3fc', 18)];
const VIATA = [ob('pel', '🦢', 'pelicani, lebede, cormorani', 120, 110, 66), ob('pes', '🐟', 'crap, știucă, somn', 312, 110, 66), ob('ocr', '🛡️', 'rezervație a biosferei', 504, 110, 66), ob('barca', '🛶', 'pescari, drumuri pe apă', 200, 260, 60), ob('tul', '⚓', 'Tulcea: poarta Deltei', 424, 260, 60)];
const REGULI = [et('r1', '🦺 vestă de salvare în barcă', 312, 70, '#bbf7d0', 19), et('r2', '🤫 nu speriem păsările, nu atingem cuiburile', 312, 130, '#bbf7d0', 19), et('r3', '🗑️ nimic aruncat în apă', 312, 190, '#bbf7d0', 19), et('r4', '🧴 cremă de soare și apă de băut', 312, 250, '#bbf7d0', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. După munți, dealuri și podișuri, am ajuns pe treapta cea mai joasă a reliefului: câmpiile. Apoi urcăm într-o barcă și intrăm în Delta Dunării.', s: { obiecte: [ob('s1', '🌾', '', 220, 160, 120), ob('s2', '🛶', '', 420, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Pe drumul spre mare, câmpul era neted cât vedeai cu ochii. Nicio movilă, niciun deal!' },
  { c: 'B', poza: 'arata', t: 'Așa arată câmpia: o întindere netedă și joasă, unde vezi până departe. Câmpiile sunt treapta cea mai joasă, iar pe hartă sunt colorate cu verde.', s: { obiecte: [hartaC(['ro', 've']), E.ro, E.ve] } },
  { c: 'B', q: { text: 'Cu ce culoare sunt desenate câmpiile pe hartă?', var: ['cu verde', 'cu maro', 'cu galben'], corect: 'cu verde', bine: 'Corect! Verdele arată câmpiile, treapta cea mai joasă.', rau: 'Maro sunt munții, galben, dealurile și podișurile. Câmpiile sunt verzi.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Câmpia Română este cea mai mare câmpie a țării. Se întinde în sud, de la Podișul Getic și Subcarpați până la Dunăre. În partea ei de est se află Bărăganul, cu veri fierbinți și ierni geroase, când bate crivățul.', s: { obiecte: [hartaC(['ro']), E.ro, E.ba] } },
  { c: 'B', poza: 'arata', t: 'Câmpia de Vest se întinde în vestul țării, de la Dealurile de Vest până la graniță. De-a lungul Dunării, pe malul ei jos, este Lunca Dunării, o fâșie netedă pe care râul o acoperea uneori la viituri.', s: { obiecte: [hartaC(['ve']), E.ve, E.lu] } },
  { c: 'B', q: { text: 'În ce parte a Câmpiei Române se află Bărăganul?', var: ['în est', 'în vest', 'în nord, lângă munți'], corect: 'în est', bine: 'Bravo! Bărăganul este partea de est a Câmpiei Române.', rau: 'Uită-te pe hartă: Bărăganul este în estul Câmpiei Române, spre Dunăre.' }, s: { obiecte: [hartaC(['ro']), E.ro, E.ba] } },
  { c: 'B', poza: 'arata', t: 'În câmpie, verile sunt calde și uneori secetoase. Ca plantele să nu se usuce, oamenii aduc apă pe câmpuri prin canale de irigații. Solurile de aici sunt negre și foarte roditoare.', s: { obiecte: [ob('c1', '☀️', 'veri calde, secete', 120, 120, 70), ob('c2', '💦', 'irigații', 312, 120, 70), ob('c3', '🟫', 'soluri negre, roditoare', 504, 120, 70)] } },
  { c: 'B', poza: 'arata', t: 'De aceea, aici se cultivă mult grâu, porumb, floarea-soarelui și legume. Pe câmpii sunt și orașe mari: Bucureștiul și Craiova în Câmpia Română, Timișoara și Aradul în Câmpia de Vest.', s: { obiecte: [hartaC(['ro', 've']), ...ORASE] } },
  { c: 'B', q: { text: 'De ce sunt necesare irigațiile în câmpie?', var: ['pentru că verile sunt uneori secetoase', 'pentru că plouă prea mult', 'pentru că pământul e înghețat'], corect: 'pentru că verile sunt uneori secetoase', bine: 'Corect! Când nu plouă destul, apa e adusă pe câmpuri prin canale.', rau: 'Verile din câmpie sunt calde și uneori nu plouă destul. Irigațiile aduc apă plantelor.' } },
  { c: 'B', poza: 'arata', t: 'Dunărea curge de-a lungul sudului țării, apoi urcă spre nord, iar înainte de Marea Neagră se desparte în brațe. Așa s-a format Delta Dunării, cea mai nouă formă de relief din țară.', s: { obiecte: [hartaC(['de']), E.de, E.mn] } },
  { c: 'B', poza: 'arata', t: 'Dunărea aduce mereu nisip și mâl, pe care le lasă la vărsare. Bucată cu bucată, din ele s-a construit uscatul deltei. Și azi, delta crește încet spre mare.', s: { obiecte: BRATE } },
  { c: 'B', poza: 'arata', t: 'Cele trei brațe sunt: Chilia, în nord, cel mai lung și cu cea mai multă apă; Sulina, la mijloc, drept și scurt, pe care merg vapoarele mari; și Sfântu Gheorghe, în sud.', s: { obiecte: cu(BRATE, ['b1', 'b2', 'b3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe ce braț merg vapoarele mari, pentru că e drept și scurt?', var: ['Sulina', 'Chilia', 'Sfântu Gheorghe'], corect: 'Sulina', bine: 'Bravo! Brațul Sulina a fost îndreptat ca să poată trece vapoarele mari.', rau: 'Chilia e cel mai lung, Sfântu Gheorghe e în sud. Vapoarele mari merg pe brațul Sulina, drept și scurt.' }, s: { obiecte: cu(BRATE, 'b2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Între brațe sunt lacuri, canale și cea mai mare întindere de stuf din țară. Fâșiile de uscat se numesc grinduri. Plaurul este o insulă plutitoare, făcută din rădăcini de stuf împletite.', s: { obiecte: PEISAJ } },
  { c: 'B', poza: 'arata', t: 'În Deltă trăiesc pelicani, lebede, cormorani și multe alte păsări. În ape sunt crapi, știuci și somni. Delta este o rezervație a biosferei, ocrotită pentru toată lumea. Tulcea este poarta Deltei, iar Sulina este cel mai estic oraș al țării.', s: { obiecte: VIATA } },
  { c: 'B', q: { text: 'Ce este plaurul?', var: ['o insulă plutitoare din rădăcini de stuf', 'un pește mare', 'un braț al Dunării'], corect: 'o insulă plutitoare din rădăcini de stuf', bine: 'Corect! Plaurul plutește pe apă și se poate mișca împins de vânt.', rau: 'Plaurul nu e pește și nici braț al Dunării. Este o insulă plutitoare, din rădăcini de stuf împletite.' }, s: { obiecte: cu(PEISAJ, 'p4', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum citim harta împreună. Dunărea curge de la vest spre est. Brațele deltei, de la nord la sud, sunt în ordinea pe care o vezi.', s: { obiecte: BRATE } },
  { c: 'C', poza: 'gandeste', t: 'Sus e nordul, deci Chilia. La mijloc, Sulina. Jos, spre sud, Sfântu Gheorghe. Pentru Sulina mă gândesc la sulița dreaptă, ca brațul drept!', s: { obiecte: cu(BRATE, ['b1', 'b2', 'b3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care este brațul din sudul Deltei?', var: ['Sfântu Gheorghe', 'Chilia', 'Sulina'], corect: 'Sfântu Gheorghe', bine: 'Bravo! Sfântu Gheorghe este brațul din sud.', rau: 'Chilia e în nord, Sulina la mijloc. Brațul din sud este Sfântu Gheorghe.' } },
  { c: 'B', q: { text: 'Un fermier din Câmpia de Vest vrea să vândă porumb. În ce parte a țării locuiește?', var: ['în vest', 'în est, lângă mare', 'în centrul arcului carpatic'], corect: 'în vest', bine: 'Corect! Numele câmpiei ne spune unde este.', rau: 'Câmpia de Vest este, cum îi spune și numele, în vestul țării.' }, s: { obiecte: [hartaC(['ve']), E.ve] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: Bărăganul nu este o câmpie separată. El face parte din Câmpia Română, în estul ei.', s: { obiecte: [hartaC(['ro']), E.ro, E.ba] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ordinea brațelor. Mulți copii pun Sulina în sud, poate pentru că e brațul cel mai cunoscut. Dar Sulina e la mijloc! În sud e Sfântu Gheorghe.', s: { obiecte: cu(BRATE, ['b2', 'b3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: delta nu este o mare și nici un singur lac uriaș. Este un uscat nou, cu ape multe: brațe, canale, lacuri, dar și grinduri pe care sunt sate.', s: { obiecte: PEISAJ } },
  { c: 'B', q: { text: 'Bărăganul este:', var: ['partea de est a Câmpiei Române', 'o câmpie din vestul țării', 'un braț al Dunării'], corect: 'partea de est a Câmpiei Române', bine: 'Corect! Bărăganul face parte din Câmpia Română.', rau: 'Bărăganul nu e în vest și nu e un braț al Dunării. Este partea de est a Câmpiei Române.' } },
  { c: 'B', q: { text: 'Delta Dunării este:', var: ['un uscat nou, cu multe ape', 'o mare', 'un munte vechi'], corect: 'un uscat nou, cu multe ape', bine: 'Bravo! E cea mai nouă formă de relief, construită de Dunăre.', rau: 'Delta nu e mare și nici munte. E un uscat nou, făcut din nisipul și mâlul Dunării, cu multe ape.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum plănuim o excursie în Deltă. Pornim din Tulcea cu vaporul, apoi mergem cu barca pe canale. Ca să ocrotim Delta și să fim în siguranță, avem câteva reguli.', s: { obiecte: REGULI } },
  { c: 'B', q: { text: 'Vezi un cuib de pelican lângă apă. Ce faci?', var: ['îl privesc de departe, în liniște', 'iau ouăle acasă', 'strig ca să zboare păsările'], corect: 'îl privesc de departe, în liniște', bine: 'Foarte bine! Delta e ocrotită: privim păsările de departe și nu le deranjăm.', rau: 'Păsările se sperie și își pot părăsi cuiburile. În rezervație privim de departe, în liniște.' }, s: { obiecte: cu(REGULI, 'r2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Îmi iau binoclul! Vreau să număr câți pelicani văd.' },
  { c: 'B', poza: 'arata', t: 'Minunat! Și gândește-te la locul tău: ești pe o câmpie? Dacă da, ce se cultivă în jur și ce râu trece pe acolo? Dacă nu, câtă cale este până la cea mai apropiată câmpie?', s: { obiecte: [hartaC(['ro', 've', 'de'])] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat.', s: { obiecte: [], card: { titlu: '⭐ Câmpiile și Delta Dunării', randuri: ['Câmpia: netedă și joasă; treapta cea mai joasă, verde pe hartă.', 'Câmpia Română (sud, cu Bărăganul) și Câmpia de Vest.', 'Soluri roditoare: grâu, porumb, floarea-soarelui; irigații.', 'Delta: cea mai nouă formă de relief, din nisipul și mâlul Dunării.', 'Brațele: Chilia (nord), Sulina (mijloc), Sfântu Gheorghe (sud).'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Câmpia Română: sud. Câmpia de Vest: vest. Delta: în est. Brațele: Chilia, Sulina, Sfântu Gheorghe.') => ({ q, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care este cea mai mare câmpie a României?', 'Câmpia Română', ['Câmpia de Vest', 'Bărăganul'], 'Bărăganul e doar o parte a ei.'),
    b('Unde se varsă Dunărea?', 'în Marea Neagră', ['în râul Olt', 'în Lacul Sfânta Ana']),
    b('Ce pasăre este simbolul Deltei?', 'pelicanul', ['barza', 'vulturul'], 'Pelicanul are o pungă sub cioc în care prinde pești.'),
    // mediu
    e('Brațul Dunării cu cea mai multă apă este:', 'Chilia', ['Sulina', 'Sfântu Gheorghe'], 'Chilia, din nord, e cel mai lung și duce cea mai multă apă.'),
    e('Cum se numesc fâșiile de uscat din Deltă?', 'grinduri', ['podișuri', 'pasuri'], 'Pe grinduri sunt sate și păduri.'),
    e('Ce vânt rece bate iarna în Bărăgan?', 'crivățul', ['briza', 'musonul'], 'Crivățul vine dinspre nord-est și aduce ger.'),
    // de gândire
    e('De ce delta crește încet spre mare?', 'Dunărea aduce mereu nisip și mâl', ['marea se evaporă', 'oamenii aruncă pământ'], 'Nisipul și mâlul aduse de fluviu se adună la vărsare.'),
    e('Timișoara și Aradul sunt orașe în:', 'Câmpia de Vest', ['Câmpia Română', 'Delta Dunării'], 'Ambele sunt în vestul țării.'),
    e('În Deltă, oamenii merg mai ales:', 'cu barca', ['cu trenul', 'cu schiurile'], 'Multe drumuri din Deltă sunt pe apă.'),
  ];
}
