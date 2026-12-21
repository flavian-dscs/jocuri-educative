// Geografie, clasa a IV-a: Carpații – marile unități de relief ale României, treapta cea mai înaltă. Arcul carpatic (aproape o
// treime din suprafața țării); cele trei grupe: Carpații Orientali (de la nord până la Valea Prahovei; vulcani stinși, lacul
// Sfânta Ana), Carpații Meridionali (de la Valea Prahovei la Timiș–Cerna; cei mai înalți, vârful Moldoveanu, 2 544 m, în
// Munții Făgăraș), Carpații Occidentali (de la Dunăre la Valea Someșului; cei mai joși, peșteri în Munții Apuseni); clima,
// pădurile, animalele, resursele și activitățile oamenilor. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-carpatii', titlu: 'Carpații', icon: '🏔️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-carpatii'] };
export const CAPITOLE = ['Pornim', 'Cele trei grupe', 'Natura munților', 'Oamenii și munții', 'Regula'];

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
// pete: [lon, lat, rx, ry, culoare] – zone colorate (câmpii, podișuri, o regiune)
const hartaImg = ({ carpati = true, lum = [], pete = [] }) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${HW} ${HH}">`
  + `<path d="${cale(MAREA)}Z" fill="#60a5fa"/><path d="${cale(GRANITA)}Z" fill="#bbf7d0" stroke="#fff8dc" stroke-width="4" stroke-linejoin="round"/>`
  + pete.map(([lon, lat, rx, ry, c]) => { const [x, y] = hp(lon, lat); return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="0.85"/>`; }).join('')
  + (carpati ? Object.entries(CARPATI).map(([k, p]) => `<path d="${cale(p)}" fill="none" stroke="${lum.includes(k) ? '#f97316' : '#92400e'}" stroke-width="${lum.includes(k) ? 26 : 20}" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>`).join('') : '')
  + `<path d="${cale(DUNAREA)}" fill="none" stroke="#2563eb" stroke-width="6" stroke-linejoin="round"/>${HBRATE.map((b) => `<path d="${cale(b)}" fill="none" stroke="#2563eb" stroke-width="4"/>`).join('')}</svg>`)}`;
const harta = (o = {}) => ({ k: 'harta', img: hartaImg(o), x: 312, y: HY, m: HM, h: Math.round((HM * HH) / HW) });
const pt = (lon, lat) => { const [x, y] = hp(lon, lat); return [Math.round(312 - HM / 2 + (x * HM) / HW), Math.round(HY - (HM * HH) / HW / 2 + (y * HM) / HW)]; };
const pe = (k, w, lon, lat, bg = '#fffbea', m = 16) => { const [x, y] = pt(lon, lat); return et(k, w, x, y, bg, m); };
// un semn pe hartă (emoji), cu eticheta într-o căsuță dedesubt (textul alb nu s-ar vedea pe hartă)
const punct = (k, e, l, lon, lat, m = 30, bg = '#fffbea') => { const [x, y] = pt(lon, lat); return [{ k, e, x, y, m }, ...(l ? [et(`${k}-l`, l, x, y + Math.round(m / 2) + 13, bg, 14)] : [])]; };

const ET_OR = pe('eor', 'Carpații Orientali', 26.9, 46.6, '#fed7aa');
const ET_ME = pe('eme', 'Carpații Meridionali', 24.2, 44.55, '#fed7aa');
const ET_OC = pe('eoc', 'Carpații Occidentali', 21.5, 47.25, '#fed7aa');
const PRAHOVA = pe('pra', 'Valea Prahovei', 26.3, 45.2, '#bfdbfe', 14);
const MOLDOVEANU = punct('vf', '🏔️', 'Moldoveanu 2 544 m', 24.74, 45.6, 30);
const ANA = punct('ana', '🌋', 'lacul Sfânta Ana', 25.9, 46.13, 26);
const PESTERA = punct('pes', '🦇', 'peșteri', 22.65, 46.55, 26);
const NATURA = [
  et('n1', '🌲 păduri de fag, brad, molid', 312, 60, '#bbf7d0', 20), et('n2', '🌿 pajiști alpine, sus de tot', 312, 110, '#d9f99d', 20),
  ob('urs', '🐻', 'urs', 100, 230, 64), ob('cerb', '🦌', 'cerb', 250, 230, 64), ob('capra', '🐐', 'capra neagră', 390, 230, 64), ob('lup', '🐺', 'lup', 530, 230, 64),
];
const OAMENI = [ob('o1', '🪵', 'lemn', 100, 120, 64), ob('o2', '🐑', 'păstorit', 250, 120, 64), ob('o3', '💧', 'ape minerale', 390, 120, 64), ob('o4', '⛷️', 'turism', 530, 120, 64), et('o5', 'oamenii locuiesc mai ales în văi și depresiuni', 312, 260, '#fef3c7', 18)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi urcăm pe cea mai înaltă treaptă de relief a României: munții Carpați. Ia-ți o haină groasă, că sus e frig!', s: { obiecte: [ob('s1', '🏔️', '', 312, 160, 140)] } },
  { c: 'C', poza: 'gandeste', t: 'Am văzut pe hartă o pată maro ca o potcoavă, chiar în mijlocul țării. Aceia sunt Carpații?' },
  { c: 'B', poza: 'arata', t: 'Exact! Carpații străbat România în formă de arc. De aceea li se spune arcul carpatic. Ei ocupă aproape o treime din suprafața țării și sunt treapta cea mai înaltă de relief.', s: { obiecte: [harta()] } },
  { c: 'B', q: { text: 'Ce formă au Carpații pe harta României?', var: ['de arc', 'de linie dreaptă', 'de cerc închis'], corect: 'de arc', bine: 'Corect! Carpații formează un arc, numit arcul carpatic.', rau: 'Privește harta: munții se curbează ca un arc, nu se închid ca un cerc. De aceea spunem arcul carpatic.' } },

  // Cele trei grupe
  { cap: 1, c: 'B', poza: 'arata', t: 'Carpații din țara noastră se împart în trei grupe. Carpații Orientali sunt în est. Ei încep de la granița de nord și ajung până la Valea Prahovei. Sunt cei mai lungi.', s: { obiecte: [harta({ lum: ['or'] }), ET_OR, PRAHOVA] } },
  { c: 'B', poza: 'arata', t: 'În Carpații Orientali sunt și munți vulcanici, cu vulcani stinși de foarte multă vreme. În craterul unui astfel de vulcan s-a format lacul Sfânta Ana.', s: { obiecte: [harta({ lum: ['or'] }), ET_OR, ...ANA] } },
  { c: 'B', poza: 'arata', t: 'Carpații Meridionali sunt în sud, de la Valea Prahovei până spre Dunăre, la culoarul Timiș – Cerna. Sunt cei mai înalți. Aici, în Munții Făgăraș, este vârful Moldoveanu, cel mai înalt din țară: două mii cinci sute patruzeci și patru de metri.', s: { obiecte: [harta({ lum: ['me'] }), ET_ME, ...MOLDOVEANU] } },
  { c: 'B', q: { text: 'Care este cel mai înalt vârf din România?', var: ['Moldoveanu', 'Omu', 'Ceahlău'], corect: 'Moldoveanu', bine: 'Bravo! Vârful Moldoveanu, din Munții Făgăraș, este cel mai înalt din țară.', rau: 'Omu și Ceahlăul sunt vârfuri cunoscute, dar mai joase. Cel mai înalt este vârful Moldoveanu, în Munții Făgăraș.' } },
  { c: 'B', poza: 'arata', t: 'Carpații Occidentali sunt în vest, între Dunăre și Valea Someșului. Sunt cei mai joși și sunt despărțiți de multe văi. Cei mai cunoscuți sunt Munții Apuseni, plini de peșteri, ca Peștera Urșilor.', s: { obiecte: [harta({ lum: ['oc'] }), ET_OC, ...PESTERA] } },
  { c: 'B', q: { text: 'Care grupă a Carpaților este cea mai înaltă?', var: ['Carpații Meridionali', 'Carpații Orientali', 'Carpații Occidentali'], corect: 'Carpații Meridionali', bine: 'Corect! În Carpații Meridionali sunt cele mai înalte vârfuri, printre care și Moldoveanu.', rau: 'Orientalii sunt cei mai lungi, Occidentalii, cei mai joși. Cei mai înalți sunt Carpații Meridionali.' }, s: { obiecte: [harta(), ET_OR, ET_ME, ET_OC] } },

  // Natura munților
  { cap: 2, c: 'B', poza: 'arata', t: 'Cu cât urcăm mai sus, cu atât e mai frig. La munte, iernile sunt lungi, cu multă zăpadă, iar ploile sunt mai dese decât la câmpie. Din munți izvorăsc multe râuri.', s: { obiecte: [ob('fr', '❄️', 'frig, zăpadă', 200, 150, 90), ob('pl', '🌧️', 'multe ploi', 424, 150, 90)] } },
  { c: 'B', poza: 'arata', t: 'Munții sunt acoperiți de păduri de fag, brad și molid. Mai sus, unde copacii nu mai cresc, sunt pajiștile alpine. În păduri trăiesc ursul, cerbul și lupul, iar pe stâncile cele mai înalte, capra neagră.', s: { obiecte: NATURA } },
  { c: 'B', q: { text: 'Ce animal sare pe stâncile cele mai înalte ale Carpaților?', var: ['capra neagră', 'pelicanul', 'delfinul'], corect: 'capra neagră', bine: 'Corect! Capra neagră trăiește sus, pe stânci, și este ocrotită de lege.', rau: 'Pelicanul trăiește în Delta Dunării, iar delfinul în mare. Pe stâncile munților sare capra neagră.' }, s: { obiecte: cu(NATURA, 'capra', { lumina: true }) } },

  // Oamenii și munții
  { cap: 3, c: 'B', poza: 'arata', t: 'Munții ne dau multe bogății: lemn din păduri, pășuni pentru oi și vaci, ape minerale și cărbune. Oamenii locuiesc mai ales în văi și în depresiuni, adică în zonele mai joase dintre munți.', s: { obiecte: OAMENI } },
  { c: 'B', poza: 'arata', t: 'Mulți turiști vin la munte vara, la drumeții, și iarna, la schi. Pe Valea Prahovei sunt stațiuni cunoscute, ca Sinaia.', s: { obiecte: cu(OAMENI, 'o4', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am fost la Sinaia, iarna! Era zăpadă mare și am văzut oameni cu schiuri.' },
  { c: 'B', q: { text: 'Unde locuiesc mai ales oamenii la munte?', var: ['în văi și depresiuni', 'pe vârfurile cele mai înalte', 'pe ghețari'], corect: 'în văi și depresiuni', bine: 'Bravo! În văi și depresiuni e mai adăpost, mai cald și e loc pentru case și grădini.', rau: 'Pe vârfuri e foarte frig și bate vântul. Oamenii locuiesc mai ales în văi și depresiuni.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre Carpați.', s: { obiecte: [], card: { titlu: '⭐ Carpații', randuri: ['Carpații formează un arc: treapta cea mai înaltă de relief.', 'Orientali: cei mai lungi, cu vulcani stinși.', 'Meridionali: cei mai înalți. Vârful Moldoveanu: 2 544 m.', 'Occidentali: cei mai joși, cu multe peșteri.', 'Păduri, pășuni, lemn, turism.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Orientali: cei mai lungi. Meridionali: cei mai înalți. Occidentali: cei mai joși.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('În ce grupă a Carpaților se află vârful Moldoveanu?', null, 'Carpații Meridionali', ['Carpații Orientali', 'Carpații Occidentali'], 'Vârful Moldoveanu este în Munții Făgăraș, din Carpații Meridionali.'),
    e('Cât de înalt este vârful Moldoveanu?', null, '2 544 m', ['1 000 m', '8 848 m'], 'Este cel mai înalt vârf din țară: două mii cinci sute patruzeci și patru de metri.'),
    e('Lacul Sfânta Ana s-a format într-un:', null, 'crater de vulcan', ['golf de mare', 'baraj făcut de oameni'], 'Lacul stă în craterul unui vulcan stins din Carpații Orientali.'),
    e('Ce vale desparte Carpații Orientali de cei Meridionali?', null, 'Valea Prahovei', ['Valea Someșului', 'Valea Dunării'], 'Carpații Orientali țin de la nord până la Valea Prahovei.'),
    e('Munții Apuseni fac parte din:', null, 'Carpații Occidentali', ['Carpații Meridionali', 'Carpații Orientali'], 'Apusenii sunt în vest, iar vestul înseamnă occidental.'),
    e('Ce găsim sus, unde nu mai cresc copaci?', null, 'pajiști alpine', ['câmpuri de grâu', 'vii'], 'Deasupra pădurilor sunt pajiștile alpine, cu iarbă și flori mici.'),
    e('Cum se schimbă vremea când urcăm pe munte?', null, 'se face tot mai frig', ['se face tot mai cald', 'nu se schimbă'], 'Cu cât urcăm mai sus, cu atât temperatura scade.'),
  ];
}
