// Geografie, clasa a IV-a: Câmpiile și Delta Dunării – treapta cea mai joasă de relief. Câmpia Română (sud, între Podișul
// Getic, Subcarpați și Dunăre; Bărăganul, crivățul) și Câmpia de Vest; clima (veri calde, uneori secetoase), solurile
// roditoare, cerealele, orașele (București, Craiova, Timișoara, Arad). Delta Dunării: la vărsarea Dunării în Marea Neagră, cea
// mai nouă formă de relief, făcută din nisipul și mâlul aduse de fluviu; cele trei brațe (Chilia, Sulina, Sfântu Gheorghe),
// stuf, pelicani, pești, rezervație a biosferei; Tulcea. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-campii-delta', titlu: 'Câmpiile și Delta Dunării', icon: '🌾', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-campii-delta'] };
export const CAPITOLE = ['Pornim', 'Câmpiile', 'Delta Dunării', 'Viața în Deltă', 'Regula'];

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
  mn: pe('emn', 'Marea Neagră', 29.9, 44.2, '#bfdbfe', 14),
};
const BRATE = [et('b1', 'Chilia: în nord', 312, 90, '#a5f3fc', 21), et('b2', 'Sulina: la mijloc', 312, 160, '#a5f3fc', 21), et('b3', 'Sfântu Gheorghe: în sud', 312, 230, '#a5f3fc', 21), ob('b4', '🌊', 'Marea Neagră', 530, 160, 60)];
const VIATA = [ob('pel', '🦢', 'pelicani și multe alte păsări', 120, 110, 70), ob('pes', '🐟', 'pești', 312, 110, 70), ob('stuf', '🌾', 'stuf', 504, 110, 70), ob('barca', '🛶', 'drumurile: cu barca', 200, 260, 60), ob('ocr', '🛡️', 'rezervație: natura e ocrotită', 424, 260, 60)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Am coborât de pe munți și de pe dealuri. Azi ajungem pe treapta cea mai joasă: câmpiile. Iar la final, mergem cu barca prin Delta Dunării!', s: { obiecte: [ob('s1', '🌾', '', 220, 160, 120), ob('s2', '🛶', '', 420, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Când am mers cu trenul spre mare, totul era neted și vedeam până departe. Eram pe o câmpie?' },
  { c: 'B', poza: 'arata', t: 'Da! Câmpia este o întindere netedă și joasă, pe care privirea ajunge foarte departe. Câmpiile sunt treapta cea mai joasă a reliefului. Pe hartă sunt colorate cu verde.', s: { obiecte: [hartaC(['ro', 've']), E.ro, E.ve] } },
  { c: 'B', q: { text: 'Cum este câmpia?', var: ['netedă și joasă', 'înaltă, cu vârfuri ascuțite', 'cu dealuri rotunjite'], corect: 'netedă și joasă', bine: 'Corect! Câmpia e netedă și joasă: treapta cea mai de jos a reliefului.', rau: 'Vârfurile ascuțite sunt la munte, iar cele rotunjite, la deal. Câmpia este netedă și joasă.' } },

  // Câmpiile
  { cap: 1, c: 'B', poza: 'arata', t: 'Cea mai mare câmpie a țării este Câmpia Română, în sud, de-a lungul Dunării. În partea ei de est se află Bărăganul, unde iarna bate un vânt rece și puternic, numit crivăț.', s: { obiecte: [hartaC(['ro']), E.ro, E.ba] } },
  { c: 'B', poza: 'arata', t: 'În vestul țării, lângă graniță, se întinde Câmpia de Vest. Și ea e netedă și foarte roditoare.', s: { obiecte: [hartaC(['ve']), E.ve] } },
  { c: 'B', q: { text: 'Care este cea mai mare câmpie a României?', var: ['Câmpia Română', 'Câmpia de Vest', 'Delta Dunării'], corect: 'Câmpia Română', bine: 'Bravo! Câmpia Română se întinde în sudul țării, de-a lungul Dunării.', rau: 'Câmpia de Vest e mai mică. Cea mai mare este Câmpia Română, în sud.' }, s: { obiecte: [hartaC(['ro', 've']), E.ro, E.ve] } },
  { c: 'B', poza: 'arata', t: 'În câmpie, verile sunt calde și uneori secetoase. De aceea, câmpurile sunt udate prin irigații. Solurile sunt foarte roditoare, așa că aici se cultivă mult grâu, porumb și floarea-soarelui.', s: { obiecte: [ob('c1', '☀️', 'veri calde', 110, 120, 66), ob('c2', '💦', 'irigații', 250, 120, 66), ob('c3', '🌾', 'grâu', 390, 120, 66), ob('c4', '🌽', 'porumb', 530, 120, 66), et('c5', 'orașe: București, Craiova, Timișoara, Arad', 312, 260, '#fef3c7', 18)] } },
  { c: 'C', poza: 'bucuros', t: 'Și Bucureștiul e pe câmpie! E în Câmpia Română.' },
  { c: 'B', q: { text: 'Cum se numește vântul rece care bate iarna în Bărăgan?', var: ['crivăț', 'briză', 'curcubeu'], corect: 'crivăț', bine: 'Corect! Crivățul aduce iarna ger și viscol în Bărăgan.', rau: 'Curcubeul nu e vânt, iar briza e un vânt blând de la mare. Vântul rece din Bărăgan este crivățul.' } },

  // Delta Dunării
  { cap: 2, c: 'B', poza: 'arata', t: 'Dunărea curge de-a lungul sudului țării, apoi urcă spre nord și se varsă, în est, în Marea Neagră. Chiar înainte de mare, ea se desparte în mai multe brațe și formează Delta Dunării.', s: { obiecte: [hartaC(['de']), E.de, E.mn] } },
  { c: 'B', poza: 'arata', t: 'Delta este cea mai nouă formă de relief din țară. Ea s-a format, încet, din nisipul și mâlul pe care Dunărea le aduce și le lasă la vărsare. Și azi, delta crește încetul cu încetul spre mare.', s: { obiecte: [hartaC(['de']), E.de, E.mn] } },
  { c: 'B', poza: 'arata', t: 'Dunărea se desparte în trei brațe. Brațul Chilia este în nord, brațul Sulina, la mijloc, iar brațul Sfântu Gheorghe, în sud. Toate trei duc apa în Marea Neagră.', s: { obiecte: BRATE } },
  { c: 'B', q: { text: 'Câte brațe are Dunărea în Deltă?', var: ['trei', 'două', 'cinci'], corect: 'trei', bine: 'Bravo! Chilia, Sulina și Sfântu Gheorghe.', rau: 'Dunărea are în Deltă trei brațe: Chilia, Sulina și Sfântu Gheorghe.' }, s: { obiecte: BRATE } },

  // Viața în Deltă
  { cap: 3, c: 'B', poza: 'arata', t: 'Delta este plină de lacuri, canale și stuf. Aici trăiesc pelicani și foarte multe alte păsări, dar și mulți pești. Pentru că natura de aici e atât de prețioasă, delta este o rezervație a biosferei, adică un loc ocrotit.', s: { obiecte: VIATA } },
  { c: 'B', poza: 'arata', t: 'Oamenii din Deltă sunt mai ales pescari. Multe drumuri sunt pe apă, așa că ei merg cu barca. Orașul Tulcea este numit poarta Deltei, pentru că de aici pornesc vapoarele și bărcile spre Deltă.', s: { obiecte: cu(VIATA, 'barca', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce pasăre mare, cu cioc lung și pungă sub cioc, este simbolul Deltei?', var: ['pelicanul', 'vulturul', 'pinguinul'], corect: 'pelicanul', bine: 'Corect! Pelicanul își prinde peștii cu punga de sub cioc.', rau: 'Pinguinii nu trăiesc la noi, iar vulturul e o pasăre de munte. Simbolul Deltei este pelicanul.' }, s: { obiecte: cu(VIATA, 'pel', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numesc oamenii care trăiesc mai ales din prinsul peștelui?', var: ['pescari', 'ciobani', 'mineri'], corect: 'pescari', bine: 'Bravo! În Deltă, mulți oameni sunt pescari.', rau: 'Ciobanii cresc oi, iar minerii lucrează în mine. Cei care prind pește sunt pescarii.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre câmpii și despre Delta Dunării.', s: { obiecte: [], card: { titlu: '⭐ Câmpiile și Delta Dunării', randuri: ['Câmpiile: treapta cea mai joasă, netede, verzi pe hartă.', 'Câmpia Română (sud, cu Bărăganul) și Câmpia de Vest.', 'Grâu, porumb, floarea-soarelui; veri calde, irigații.', 'Delta: cea mai nouă formă de relief, la vărsarea Dunării.', 'Trei brațe: Chilia, Sulina, Sfântu Gheorghe.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Câmpia Română: sud. Câmpia de Vest: vest. Delta: în est, unde Dunărea se varsă în Marea Neagră.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Câmpiile sunt treapta de relief:', 'cea mai joasă', ['cea mai înaltă', 'mijlocie'], 'Câmpiile sunt joase și netede.'),
    e('În ce mare se varsă Dunărea?', 'Marea Neagră', ['Marea Mediterană', 'Marea Roșie'], 'Dunărea se varsă în Marea Neagră, prin Deltă.'),
    e('Care este brațul din nordul Deltei?', 'Chilia', ['Sulina', 'Sfântu Gheorghe'], 'Chilia în nord, Sulina la mijloc, Sfântu Gheorghe în sud.'),
    e('Ce se cultivă mult în câmpii?', 'grâu și porumb', ['brazi și molizi', 'stuf'], 'Pe solurile roditoare ale câmpiilor cresc cerealele.'),
    e('Orașul numit „poarta Deltei” este:', 'Tulcea', ['Cluj-Napoca', 'Brașov'], 'Din Tulcea pornesc vapoarele spre Deltă.'),
    e('Delta s-a format din:', 'nisipul și mâlul aduse de Dunăre', ['lava unui vulcan', 'ghețari'], 'Dunărea lasă la vărsare nisip și mâl, iar delta crește încet.'),
    e('Câmpia de Vest se află:', 'în vestul țării', ['în sudul țării', 'lângă Marea Neagră'], 'Numele ei arată unde este: în vest.'),
  ];
}
