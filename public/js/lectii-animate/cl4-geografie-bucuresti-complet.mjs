// Geografie, clasa a IV-a (varianta Completă): Orașul București – capitala României, pe larg. Ce înseamnă capitală
// (Parlamentul, Guvernul, Președinția – Palatul Cotroceni); poziția (sud-estul țării, Câmpia Română, între Dunăre și
// Carpați), râurile Dâmbovița și Colentina, lacurile, clima; municipiul București, cele 6 sectoare, județul Ilfov; cel mai
// mare oraș al țării; istorie (legenda lui Bucur, documentul din 1459, capitala Țării Românești, capitala țării unite din
// 1862); clădiri și locuri cunoscute (Palatul Parlamentului, Ateneul Român, Arcul de Triumf, Muzeul Satului, Cișmigiu,
// Grădina Botanică); activități, universități, transport (metrou, Gara de Nord, aeroportul de la Otopeni). Exersăm:
// orientarea pe hartă. Capcane: Bucureștiul nu e pe Dunăre, nu e în centrul țării, nu e un județ. Aplicăm: o zi de
// excursie în capitală. Varianta De bază: cl4-geografie-bucuresti. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-bucuresti-complet', baza: 'cl4-geografie-bucuresti', titlu: 'Orașul București – capitala României', icon: '🏙️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-bucuresti'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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
const VECINI = [...loc('plo', '🔵', '⬅ Ploiești', 26.02, 44.94, 27.25, 44.94, '#fffbea', 14), ...loc('giu', '🔵', 'Giurgiu ➜', 25.97, 43.9, 24.7, 43.85, '#fffbea', 14), ...loc('bra', '🔵', '⬅ Brașov', 25.6, 45.65, 26.85, 45.75, '#fffbea', 14)];
const CENTRU = punct('cen', '✖️', 'mijlocul țării', 24.9, 46.2, 22, '#e5e7eb');
const CAPITALA = [ob('c1', '🏛️', 'Parlamentul: face legile', 140, 120, 70), ob('c2', '🏢', 'Guvernul: conduce țara', 312, 120, 70), ob('c3', '🏰', 'Președintele: Cotroceni', 484, 120, 70), et('c4', 'capitala: de aici se conduce țara', 312, 270, '#fde68a', 22)];
const SECTOARE = [et('x0', 'MUNICIPIUL BUCUREȘTI', 312, 50, '#fecaca', 22), ...[1, 2, 3, 4, 5, 6].map((n, i) => et(`x${n}`, `sectorul ${n}`, 140 + (i % 3) * 172, 130 + Math.floor(i / 3) * 60, '#fef3c7', 19)), et('x7', 'în jur: județul Ilfov', 312, 300, '#bbf7d0', 20)];
const ISTORIE = [et('i1', '📜 legenda: ciobanul Bucur', 312, 60, '#fef3c7', 20), et('i2', '1459: primul document cu numele orașului', 312, 125, '#fef3c7', 19), et('i3', 'capitala Țării Românești', 312, 190, '#fef3c7', 20), et('i4', '1862: capitala țării unite', 312, 255, '#fef3c7', 20)];
const LOCURI = [
  ob('l1', '🏛️', 'Palatul Parlamentului', 110, 90, 58), ob('l2', '🎻', 'Ateneul Român', 312, 90, 58), ob('l3', '🏟️', 'Arcul de Triumf', 514, 90, 58),
  ob('l4', '🏡', 'Muzeul Satului', 110, 240, 58), ob('l5', '🌳', 'Parcul Cișmigiu', 312, 240, 58), ob('l6', '🌺', 'Grădina Botanică', 514, 240, 58),
];
const OAMENI = [ob('o1', '🚇', 'metroul', 100, 120, 62), ob('o2', '🚆', 'Gara de Nord', 250, 120, 62), ob('o3', '✈️', 'aeroportul de la Otopeni', 390, 120, 62), ob('o4', '🎓', 'universități', 530, 120, 62), et('o5', 'fabrici, magazine, bănci, spitale, teatre, muzee', 312, 260, '#fef3c7', 18)];
const EXCURSIE = [et('e1', 'dimineața: Muzeul Satului 🏡', 312, 70, '#bbf7d0', 20), et('e2', 'prânzul: Parcul Cișmigiu 🌳', 312, 135, '#bbf7d0', 20), et('e3', 'după-amiaza: Ateneul Român 🎻', 312, 200, '#bbf7d0', 20), et('e4', 'mergem cu metroul 🚇', 312, 265, '#bfdbfe', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi facem o excursie în capitala țării noastre, Bucureștiul. Descoperim unde se află, cum a apărut și ce putem vedea acolo.', s: { obiecte: [ob('s1', '🏙️', '', 312, 160, 140)] } },
  { c: 'C', poza: 'gandeste', t: 'La televizor se spune mereu „la București s-a hotărât…”. De ce tocmai acolo?' },
  { c: 'B', poza: 'arata', t: 'Pentru că Bucureștiul este capitala, orașul din care se conduce țara. Aici lucrează Parlamentul, care face legile, și Guvernul, care conduce țara. Președintele României lucrează la Palatul Cotroceni.', s: { obiecte: CAPITALA } },
  { c: 'B', q: { text: 'Ce face Parlamentul?', var: ['face legile țării', 'conduce trenurile', 'construiește case'], corect: 'face legile țării', bine: 'Corect! Parlamentul face legile, iar Guvernul conduce țara după ele.', rau: 'Parlamentul nu conduce trenuri și nu construiește case. El face legile țării.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Bucureștiul se află în sud-estul țării, în Câmpia Română, între Carpați și Dunăre. Uită-te pe hartă: la nord este Ploieștiul, iar la sud, pe Dunăre, Giurgiul.', s: { obiecte: [hartaB(), ...BUC, ...VECINI] } },
  { c: 'B', poza: 'arata', t: 'Prin oraș curge râul Dâmbovița. Prin nordul orașului trece râul Colentina, care formează un șir de lacuri, cu parcuri pe maluri. Clima e de câmpie: veri calde, ierni reci, uneori cu viscol.', s: { obiecte: [ob('a1', '💧', 'râul Dâmbovița', 140, 130, 70), ob('a2', '🏞️', 'Colentina și lacurile', 312, 130, 70), ob('a3', '🌡️', 'veri calde, ierni reci', 484, 130, 70)] } },
  { c: 'B', q: { text: 'Ce râu formează un șir de lacuri în nordul Bucureștiului?', var: ['Colentina', 'Dâmbovița', 'Dunărea'], corect: 'Colentina', bine: 'Bravo! Colentina are un șir de lacuri în nordul orașului.', rau: 'Dâmbovița străbate centrul orașului. Șirul de lacuri din nord este pe râul Colentina.' } },
  { c: 'B', poza: 'arata', t: 'Bucureștiul este cel mai mare oraș al țării și are cei mai mulți locuitori. Nu face parte din niciun județ: este municipiu. E împărțit în șase sectoare, fiecare cu primăria lui. În jur se află județul Ilfov.', s: { obiecte: SECTOARE } },
  { c: 'B', poza: 'arata', t: 'Puțină istorie. O legendă spune că aici și-ar fi așezat stâna un cioban, Bucur, de la care vine numele orașului. Numele Bucureștiului apare prima dată într-un document scris în anul o mie patru sute cincizeci și nouă.', s: { obiecte: cu(ISTORIE, ['i1', 'i2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai târziu, Bucureștiul a ajuns capitala Țării Românești. După unirea Moldovei cu Țara Românească, din anul o mie opt sute șaizeci și doi, a devenit capitala țării unite.', s: { obiecte: cu(ISTORIE, ['i3', 'i4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Numele Bucureștiului apare prima dată într-un document din anul 1459. Câți ani au trecut până în 1862, când a devenit capitala țării unite?', rostit: 'Numele Bucureștiului apare prima dată într-un document din anul o mie patru sute cincizeci și nouă. Câți ani au trecut până în o mie opt sute șaizeci și doi, când a devenit capitala țării unite?', var: [403, 393, 413], corect: 403, bine: 'Corect! O mie opt sute șaizeci și doi minus o mie patru sute cincizeci și nouă fac patru sute trei ani.', rau: 'Scădem anul mai vechi din cel mai nou: o mie opt sute șaizeci și doi minus o mie patru sute cincizeci și nouă fac patru sute trei.' }, s: { obiecte: ISTORIE } },
  { c: 'B', poza: 'arata', t: 'În București sunt multe locuri de văzut. Palatul Parlamentului este una dintre cele mai mari clădiri din lume. Ateneul Român este o sală de concerte cu o cupolă frumoasă. Arcul de Triumf amintește de Marea Unire.', s: { obiecte: cu(LOCURI, ['l1', 'l2', 'l3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Muzeul Satului adună, în aer liber, case țărănești vechi, biserici de lemn și mori, aduse din toate regiunile țării. Parcul Cișmigiu este un parc vechi și frumos, în centrul orașului, iar Grădina Botanică are plante din toată lumea.', s: { obiecte: cu(LOCURI, ['l4', 'l5', 'l6'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'La Muzeul Satului am intrat într-o casă veche de lemn, cu prispă, și am văzut o moară. Parcă eram la bunici, acum o sută de ani!' },
  { c: 'B', poza: 'arata', t: 'Bucureștenii lucrează în fabrici, magazine, bănci, spitale, școli și universități. Prin oraș circulă autobuze, tramvaie și metroul, care merge prin tuneluri. Trenurile pleacă de la Gara de Nord, iar avioanele, de la aeroportul de la Otopeni, cel mai mare din țară.', s: { obiecte: OAMENI } },
  { c: 'B', q: { text: 'Unde se află cel mai mare aeroport al țării?', var: ['la Otopeni, lângă București', 'în Delta Dunării', 'pe vârful Moldoveanu'], corect: 'la Otopeni, lângă București', bine: 'Corect! Aeroportul de la Otopeni este lângă București.', rau: 'Un aeroport mare are nevoie de loc neted, lângă un oraș mare. Cel mai mare este la Otopeni, lângă București.' }, s: { obiecte: cu(OAMENI, 'o3', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum ne orientăm împreună pe hartă. Pornim din București spre Brașov, la munte. În ce direcție mergem?', s: { obiecte: [hartaB(), ...BUC, ...VECINI] } },
  { c: 'C', poza: 'gandeste', t: 'Brașovul e mai sus pe hartă, iar sus înseamnă nord. Deci mergem spre nord, din câmpie spre munți!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Pe drum treci prin Ploiești, apoi urci pe Valea Prahovei, printre munți, până la Brașov.' },
  { c: 'B', q: { text: 'Din București vrei să ajungi la Dunăre, la Giurgiu. În ce direcție mergi?', var: ['spre sud', 'spre nord', 'spre vest, la munte'], corect: 'spre sud', bine: 'Bravo! Giurgiul este la sud de București, pe malul Dunării.', rau: 'Pe hartă, Giurgiul este mai jos decât Bucureștiul, iar jos înseamnă sud.' }, s: { obiecte: [hartaB(), ...BUC, ...VECINI] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: Bucureștiul nu este pe Dunăre! Prin el curge Dâmbovița. Dunărea curge mai la sud, pe lângă Giurgiu.', s: { obiecte: [hartaB(), ...BUC, ...VECINI.slice(2, 4)] } },
  { c: 'B', q: { text: 'Pe ce râu se află Bucureștiul?', var: ['Dâmbovița', 'Dunărea', 'Oltul'], corect: 'Dâmbovița', bine: 'Corect! Bucureștiul e pe Dâmbovița. Dunărea curge mai la sud.', rau: 'Mulți cred că Bucureștiul e pe Dunăre, dar nu e. Prin oraș curge Dâmbovița.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: capitala nu se află în mijlocul țării. Mulți copii își închipuie asta. Bucureștiul este în sud-est, iar mijlocul țării este în Transilvania.', s: { obiecte: [hartaB(), ...BUC, ...CENTRU] } },
  { c: 'C', poza: 'gandeste', t: 'Eu chiar credeam că Bucureștiul e la mijloc, ca inima țării. Acum știu că e în sud-est.' },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Bucureștiul nu este un județ. Este municipiu, împărțit în sectoare, și nu îl numărăm printre cele patruzeci și unu de județe. Județul din jurul lui este Ilfov.', s: { obiecte: SECTOARE } },
  { c: 'B', q: { text: 'În câte sectoare este împărțit Bucureștiul?', var: [6, 41, 2], corect: 6, bine: 'Bravo! Șase sectoare, fiecare cu primăria lui.', rau: 'Patruzeci și unu este numărul județelor. Bucureștiul are șase sectoare.' }, s: { obiecte: SECTOARE } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum plănuim o zi de excursie în București. Dimineața mergem la Muzeul Satului, la prânz ne odihnim în Parcul Cișmigiu, iar după-amiaza vedem Ateneul Român. Între ele, mergem cu metroul.', s: { obiecte: EXCURSIE } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș adăuga și Palatul Parlamentului. Vreau să văd cât de mare e, de fapt!' },
  { c: 'B', q: { text: 'Familia vine la București cu trenul. La ce gară ajunge, de obicei?', var: ['la Gara de Nord', 'la aeroportul de la Otopeni', 'la portul Constanța'], corect: 'la Gara de Nord', bine: 'Corect! Gara de Nord este cea mai mare gară a Bucureștiului.', rau: 'Aeroportul e pentru avioane, iar portul pentru vapoare. Trenurile sosesc la Gara de Nord.' } },
  { c: 'B', poza: 'arata', t: 'Dacă locuiești chiar în București, întreabă-ți părinții în ce sector stai. Dacă locuiești în altă parte, caută pe hartă drumul de la localitatea ta până la capitală: în ce direcție este și ce orașe întâlnești pe drum.', s: { obiecte: [hartaB(), ...BUC] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat.', s: { obiecte: [], card: { titlu: '⭐ Bucureștiul', randuri: ['Capitala: aici lucrează Parlamentul, Guvernul și Președintele.', 'Sud-estul țării, Câmpia Română, pe Dâmbovița (nu pe Dunăre).', 'Cel mai mare oraș; municipiu cu 6 sectoare, înconjurat de Ilfov.', '1459: primul document. Din 1862: capitala țării unite.', 'Parlamentul, Ateneul, Arcul de Triumf, Muzeul Satului.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Bucureștiul: capitala, în Câmpia Română, pe Dâmbovița, cu șase sectoare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care este capitala României?', null, 'București', ['Cluj-Napoca', 'Iași']),
    b('Bucureștiul se află în:', null, 'Câmpia Română', ['Podișul Transilvaniei', 'Munții Apuseni']),
    b('Ce clădire este una dintre cele mai mari din lume?', null, 'Palatul Parlamentului', ['Gara de Nord', 'Ateneul Român']),
    // mediu
    e('Ce județ înconjoară Bucureștiul?', null, 'Ilfov', ['Prahova', 'Constanța'], 'Ilfovul este în jurul capitalei.'),
    e('Unde lucrează Președintele României?', null, 'la Palatul Cotroceni', ['la Muzeul Satului', 'la Ateneul Român']),
    e('Ce amintește Arcul de Triumf?', null, 'Marea Unire', ['construirea metroului', 'o furtună mare'], 'Arcul de Triumf a fost ridicat în cinstea Marii Uniri.'),
    // de gândire
    e('Din București spre Ploiești mergi spre:', null, 'nord', ['sud', 'est, spre mare'], 'Ploieștiul este la nord de București.'),
    e('Care propoziție este adevărată?', null, 'Bucureștiul este pe Dâmbovița.', ['Bucureștiul este pe Dunăre.', 'Bucureștiul este în mijlocul țării.'], 'Dunărea e la sud, la Giurgiu, iar mijlocul țării e în Transilvania.'),
    e('Câte sectoare are Bucureștiul?', null, 6, [3, 9]),
  ];
}
