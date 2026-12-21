// Geografie, clasa a IV-a (varianta Integrală): Orașul București – capitala României, toată lecția de la școală, spusă concis.
// Ce știm deja: localități rurale și urbane, municipiu, reședință de județ; România: 41 de județe și municipiul București.
// Capitala (Parlamentul – Palatul Parlamentului, Guvernul – Palatul Victoria, Președintele – Palatul Cotroceni; ambasadele).
// Poziția (sud-estul țării, Câmpia Română, Câmpia Vlăsiei; orașele din jur în cele patru direcții). Relieful, clima (veri
// fierbinți, ierni reci cu viscol, crivățul), apele (Dâmbovița → Argeș → Dunăre; Colentina și lacurile ei), Codrii Vlăsiei.
// Istoria (legenda lui Bucur, documentul lui Vlad Țepeș din 1459, Curtea Veche, capitala Țării Românești, capitala țării
// unite din 1862, după 1918 capitala României întregite, „Micul Paris”). Clădiri, muzee, parcuri. Viața în oraș (cel mai
// mare oraș, municipiu cu 6 sectoare, Ilfov; activități, universități, transport: metrou, Gara de Nord, aeroportul Henri
// Coandă, Autostrada Soarelui). Exersăm orientarea și capcanele. Varianta De bază: cl4-geografie-bucuresti. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-bucuresti-integral', baza: 'cl4-geografie-bucuresti', titlu: 'Orașul București – capitala României', icon: '🏙️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-bucuresti'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Capitala țării', 'Unde se află Bucureștiul', 'Relieful, clima și apele', 'Istoria orașului', 'Clădiri, muzee, parcuri', 'Viața în oraș', 'Exersăm și capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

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
const ALB = (k, w, x, y, m = 18) => ({ k, w, x, y, m, c: '#ffffff' });
const ALTE = [...loc('cta', '🔵', 'Constanța', 28.63, 44.18, 28.6, 43.72, '#fffbea', 14), ...loc('pit', '🔵', 'Pitești', 24.87, 44.86, 24.87, 45.25, '#fffbea', 14)];

const START = [ob('s1', '🏙️', '', 312, 150, 140), et('s2', 'București, capitala României', 312, 290, '#fde68a', 24)];
const STIM = [
  et('k1', '🏡 sate, comune: localități rurale', 312, 60, '#bbf7d0', 20), et('k2', '🏘️ orașe, municipii: localități urbane', 312, 120, '#fef3c7', 20),
  et('k3', '⭐ reședința de județ: orașul principal al județului', 312, 180, '#fef3c7', 17), et('k4', '🇷🇴 România: 41 de județe și municipiul București', 312, 260, '#fde68a', 18),
];
const CAPITALA = [
  ob('c1', '🏛️', 'Parlamentul: face legile', 120, 110, 66), ob('c2', '🏢', 'Guvernul: Palatul Victoria', 312, 110, 66), ob('c3', '🏰', 'Președintele: Palatul Cotroceni', 504, 110, 66),
  et('c4', '🚩 ambasadele altor țări', 312, 245, '#fef3c7', 20), et('c5', 'capitala: orașul din care se conduce țara', 312, 305, '#fde68a', 19),
];
const RELIEF = [ob('r1', '🌾', 'câmpie: teren aproape neted', 140, 120, 70), ob('r2', '🗺️', 'Câmpia Vlăsiei, în Câmpia Română', 312, 120, 70), ob('r3', '🌳', 'demult: Codrii Vlăsiei', 484, 120, 70), ALB('r4', 'loc neted: ușor de construit case, străzi, căi ferate', 312, 270, 18)];
const CLIMA = [ob('m1', '☀️', 'veri fierbinți, uneori caniculă', 140, 130, 70), ob('m2', '❄️', 'ierni reci, cu viscol', 312, 130, 70), ob('m3', '🌬️', 'crivățul: vânt rece, dinspre est', 484, 130, 70)];
const APE = [
  et('a1', '💧 Dâmbovița: trece prin centrul orașului', 312, 55, '#bfdbfe', 19), et('a2', 'Dâmbovița ➜ Argeș ➜ Dunăre', 312, 110, '#e0f2fe', 18),
  et('a3', '🏞️ Colentina: în nordul orașului', 312, 175, '#bfdbfe', 19), et('a4', 'lacurile Herăstrău, Floreasca, Tei', 312, 230, '#e0f2fe', 18),
  et('a5', '🦆 lacuri și în parcuri: Cișmigiu, Tineretului', 312, 295, '#f8fafc', 17),
];
const ISTORIE = [
  et('i1', '📜 legenda: ciobanul Bucur', 312, 45, '#fef3c7', 19), et('i2', '1459: primul document, al lui Vlad Țepeș', 312, 100, '#fef3c7', 18),
  et('i3', '🏰 Curtea Veche: curtea domnească', 312, 155, '#fef3c7', 18), et('i4', 'capitala Țării Românești', 312, 210, '#fef3c7', 18),
  et('i5', '1862: capitala țării unite', 312, 265, '#fde68a', 19), et('i6', 'după 1918: capitala României întregite', 312, 320, '#fde68a', 18),
];
const CLADIRI = [ob('l1', '🏛️', 'Palatul Parlamentului', 110, 130, 74), ob('l2', '🎻', 'Ateneul Român', 312, 130, 74), ob('l3', '🏟️', 'Arcul de Triumf', 514, 130, 74), ALB('l4', 'clădiri cunoscute în toată lumea', 312, 280, 19)];
const MUZEE = [ob('u1', '🏡', 'Muzeul Satului', 110, 120, 70), ob('u2', '🦒', 'Muzeul „Grigore Antipa”', 312, 120, 70), ob('u3', '🏺', 'Muzeul Național de Istorie', 514, 120, 70), ALB('u4', 'muzee: locuri unde se păstrează lucruri de preț', 312, 280, 18)];
const PARCURI = [ob('p1', '🌳', 'Parcul Cișmigiu', 110, 130, 70), ob('p2', '🌺', 'Grădina Botanică', 312, 130, 70), ob('p3', '🚣', 'parcul de lângă lacul Herăstrău', 514, 130, 70), ALB('p4', 'plămânii verzi ai orașului', 312, 280, 19)];
const SECTOARE = [et('x0', 'MUNICIPIUL BUCUREȘTI', 312, 50, '#fecaca', 22), ...[1, 2, 3, 4, 5, 6].map((n, i) => et(`x${n}`, `sectorul ${n}`, 140 + (i % 3) * 172, 125 + Math.floor(i / 3) * 58, '#fef3c7', 19)), et('x7', 'primarul general + o primărie în fiecare sector', 312, 255, '#f8fafc', 17), et('x8', 'în jur: județul Ilfov', 312, 310, '#bbf7d0', 20)];
const MUNCA = [ob('w1', '🏭', 'fabrici', 90, 110, 58), ob('w2', '🏦', 'bănci', 240, 110, 58), ob('w3', '🎓', 'universități', 390, 110, 58), ob('w4', '🏥', 'spitale', 540, 110, 58), et('w5', '🎭 teatre, Opera Națională', 312, 245, '#fef3c7', 19), et('w6', 'Academia Română, Biblioteca Națională', 312, 300, '#fef3c7', 18)];
const TRANSPORT = [ob('t1', '🚇', 'metroul', 90, 110, 58), ob('t2', '🚋', 'tramvaie', 240, 110, 58), ob('t3', '🚆', 'Gara de Nord', 390, 110, 58), ob('t4', '✈️', 'aeroportul', 540, 110, 58), et('t5', 'aeroportul Henri Coandă, la Otopeni', 312, 245, '#fef3c7', 18), et('t6', '🛣️ Autostrada Soarelui: spre mare', 312, 300, '#fef3c7', 18)];
const CAPCANE = [et('z1', '✖ pe Dunăre  ✔ pe Dâmbovița', 312, 80, '#fecaca', 21), et('z2', '✖ în mijlocul țării  ✔ în sud-est', 312, 160, '#fecaca', 21), et('z3', '✖ un județ  ✔ municipiu, cu 6 sectoare', 312, 240, '#fecaca', 21)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi învățăm toată lecția despre București, capitala României: unde se află, cum arată locul, ce istorie are, ce clădiri cunoscute are și cum trăiesc oamenii acolo.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu am fost o singură dată în București. Mi s-a părut uriaș!' },
  { c: 'B', poza: 'bucuros', t: 'Chiar este cel mai mare oraș al țării. Îl descoperim pas cu pas.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne amintim. Satele și comunele sunt localități rurale. Orașele și municipiile sunt localități urbane. Fiecare județ are o reședință, orașul lui principal.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Ce fel de localitate este un oraș?', var: ['urbană', 'rurală', 'un județ'], corect: 'urbană', bine: 'Corect! Orașele și municipiile sunt localități urbane.', rau: 'Satele sunt localități rurale. Orașele și municipiile sunt localități urbane.' }, s: { obiecte: STIM } },
  { c: 'B', poza: 'arata', t: 'România are patruzeci și unu de județe și, separat de ele, municipiul București. Bucureștiul este capitala, adică cel mai important oraș al țării.', s: { obiecte: cu(STIM, 'k4', { lumina: true }) } },

  // Capitala țării
  { cap: 2, c: 'B', poza: 'arata', t: 'Capitala este orașul din care se conduce țara. În București lucrează Parlamentul, care face legile, în Palatul Parlamentului. Guvernul conduce țara din Palatul Victoria, iar Președintele României lucrează la Palatul Cotroceni.', s: { obiecte: CAPITALA } },
  { c: 'C', poza: 'gandeste', t: 'Am văzut pe o stradă din București o clădire cu steagul altei țări. Ce era acolo?' },
  { c: 'B', poza: 'arata', t: 'Era o ambasadă. Țările lumii au ambasade în capitale. Prin ele, țările țin legătura una cu alta și își ajută cetățenii aflați departe de casă.', s: { obiecte: cu(CAPITALA, 'c4', { lumina: true }) } },
  { c: 'B', q: { text: 'Cine face legile țării?', var: ['Parlamentul', 'ambasadele', 'primarul unui sat'], corect: 'Parlamentul', bine: 'Bravo! Parlamentul face legile, iar Guvernul conduce țara după ele.', rau: 'Ambasadele țin legătura cu alte țări. Legile țării le face Parlamentul.' }, s: { obiecte: cu(CAPITALA, 'c1', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde lucrează Președintele României?', var: ['la Palatul Cotroceni', 'la Palatul Victoria', 'la Ateneul Român'], corect: 'la Palatul Cotroceni', bine: 'Corect! Palatul Victoria este al Guvernului, iar Cotroceni, al Președintelui.', rau: 'La Palatul Victoria lucrează Guvernul. Președintele lucrează la Palatul Cotroceni.' }, s: { obiecte: cu(CAPITALA, 'c3', { lumina: true }) } },

  // Unde se află Bucureștiul
  { cap: 3, c: 'B', poza: 'arata', t: 'Bucureștiul se află în sud-estul țării, în Câmpia Română, între Carpați și Dunăre. Uită-te pe hartă: steluța roșie arată capitala.', s: { obiecte: [hartaB(), ...BUC] } },
  { c: 'B', poza: 'arata', t: 'Ne orientăm. La nord de București este Ploieștiul, iar mai departe, Brașovul, la munte. La sud, pe Dunăre, este Giurgiul. La est, spre mare, este Constanța. La vest este Piteștiul.', s: { obiecte: [hartaB(), ...BUC, ...VECINI, ...ALTE] } },
  { c: 'C', poza: 'gandeste', t: 'Deci din București ajung cel mai repede la Dunăre, nu la munte sau la mare.' },
  { c: 'B', q: { text: 'În ce parte a țării se află Bucureștiul?', var: ['în sud-est', 'în nord-vest', 'chiar în mijloc'], corect: 'în sud-est', bine: 'Corect! Bucureștiul este în sud-estul țării.', rau: 'Uită-te pe hartă: steluța este jos și spre dreapta, adică în sud-est.' }, s: { obiecte: [hartaB(), ...BUC] } },
  { c: 'B', q: { text: 'Ce oraș se află la sud de București, pe Dunăre?', var: ['Giurgiu', 'Ploiești', 'Brașov'], corect: 'Giurgiu', bine: 'Bravo! Giurgiul este la sud, pe malul Dunării.', rau: 'Ploieștiul și Brașovul sunt la nord. La sud, pe Dunăre, este Giurgiul.' }, s: { obiecte: [hartaB(), ...BUC, ...VECINI] } },

  // Relieful, clima și apele
  { cap: 4, c: 'B', poza: 'arata', t: 'Relieful este de câmpie: un teren aproape neted, jos. Bucureștiul stă în Câmpia Vlăsiei, o parte a Câmpiei Române. Demult, aici erau păduri mari, numite Codrii Vlăsiei. Din ele au rămas câteva păduri în jurul orașului.', s: { obiecte: RELIEF } },
  { c: 'B', poza: 'arata', t: 'Clima este ca la câmpie. Verile sunt fierbinți, uneori cu caniculă. Iernile sunt reci, uneori cu viscol, iar dinspre est bate crivățul, un vânt rece și puternic.', s: { obiecte: CLIMA } },
  { c: 'B', q: { text: 'Ce vânt rece bate iarna dinspre est, în Câmpia Română?', var: ['crivățul', 'briza mării', 'vântul de munte'], corect: 'crivățul', bine: 'Corect! Crivățul aduce gerul și viscolul.', rau: 'Briza e la mare, iar vântul de munte, la munte. Iarna, dinspre est, bate crivățul.' }, s: { obiecte: cu(CLIMA, 'm3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Prin centrul orașului curge râul Dâmbovița. Ea se varsă în Argeș, iar Argeșul se varsă în Dunăre. În nordul orașului curge râul Colentina, care formează un șir de lacuri: Herăstrău, Floreasca, Tei și altele.', s: { obiecte: cu(APE, ['a1', 'a2', 'a3', 'a4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Lacuri mai mici sunt și în parcuri, ca în Cișmigiu sau în Parcul Tineretului. Lacurile și parcurile răcoresc aerul vara.', s: { obiecte: cu(APE, 'a5', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce râu trece prin centrul Bucureștiului?', var: ['Dâmbovița', 'Dunărea', 'Mureșul'], corect: 'Dâmbovița', bine: 'Bravo! Dâmbovița trece prin centrul orașului.', rau: 'Dunărea curge mai la sud, iar Mureșul, în Transilvania. Prin București trece Dâmbovița.' }, s: { obiecte: APE } },
  { c: 'B', q: { text: 'Ce râu formează un șir de lacuri în nordul orașului?', var: ['Colentina', 'Dâmbovița', 'Oltul'], corect: 'Colentina', bine: 'Corect! Herăstrău, Floreasca și Tei sunt lacuri pe Colentina.', rau: 'Dâmbovița trece prin centru, iar Oltul e departe. Lacurile din nord sunt pe râul Colentina.' }, s: { obiecte: cu(APE, ['a3', 'a4'], { lumina: true }) } },

  // Istoria orașului
  { cap: 5, c: 'B', poza: 'arata', t: 'O legendă spune că orașul își are numele de la un cioban, Bucur, care și-ar fi așezat aici stâna. E o poveste frumoasă, nu un fapt sigur.', s: { obiecte: cu(ISTORIE, 'i1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Numele orașului apare prima dată într-un document scris în anul o mie patru sute cincizeci și nouă, de domnitorul Vlad Țepeș. Din vechea curte domnească, numită Curtea Veche, se mai văd și azi ziduri, în centrul orașului.', s: { obiecte: cu(ISTORIE, ['i2', 'i3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu timpul, Bucureștiul a devenit capitala Țării Românești. Din anul o mie opt sute șaizeci și doi, după unirea Moldovei cu Țara Românească, a ajuns capitala țării unite. După Marea Unire din o mie nouă sute optsprezece, este capitala întregii Românii.', s: { obiecte: cu(ISTORIE, ['i4', 'i5', 'i6'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum aproximativ o sută de ani, pentru clădirile și bulevardele lui elegante, orașul era numit „Micul Paris”.', s: { obiecte: ISTORIE } },
  { c: 'B', q: { text: 'Care domnitor a scris documentul din 1459, în care apare prima dată numele orașului?', rostit: 'Care domnitor a scris documentul din o mie patru sute cincizeci și nouă, în care apare prima dată numele orașului?', var: ['Vlad Țepeș', 'Alexandru Ioan Cuza', 'ciobanul Bucur'], corect: 'Vlad Țepeș', bine: 'Corect! Documentul este al lui Vlad Țepeș.', rau: 'Bucur e personajul unei legende, iar Cuza a trăit mult mai târziu. Documentul este al lui Vlad Țepeș.' }, s: { obiecte: cu(ISTORIE, 'i2', { lumina: true }) } },
  { c: 'B', q: { text: 'Din ce an este Bucureștiul capitala țării unite?', var: ['1862', '1459', '2007'], corect: '1862', rostit: 'Din ce an este Bucureștiul capitala țării unite?', bine: 'Bravo! Din o mie opt sute șaizeci și doi, după unirea Moldovei cu Țara Românească.', rau: 'O mie patru sute cincizeci și nouă este anul primului document. Capitala țării unite a devenit în o mie opt sute șaizeci și doi.' }, s: { obiecte: cu(ISTORIE, 'i5', { lumina: true }) } },

  // Clădiri, muzee, parcuri
  { cap: 6, c: 'B', poza: 'arata', t: 'Palatul Parlamentului este una dintre cele mai mari clădiri din lume. Ateneul Român este o sală de concerte cu o cupolă frumoasă, simbol al orașului. Arcul de Triumf amintește de Marea Unire.', s: { obiecte: CLADIRI } },
  { c: 'B', poza: 'arata', t: 'Muzeul Satului adună, în aer liber, case țărănești, mori și biserici de lemn din toate regiunile țării. La Muzeul „Grigore Antipa” vezi animale din toată lumea, iar la Muzeul Național de Istorie, comori din trecutul țării.', s: { obiecte: MUZEE } },
  { c: 'C', poza: 'bucuros', t: 'La Muzeul Satului am intrat într-o casă veche din Maramureș, cu poartă de lemn sculptată!' },
  { c: 'B', poza: 'arata', t: 'Orașul are și parcuri mari. Cișmigiu este un parc vechi, cu lac, chiar în centru. Grădina Botanică are plante din toată lumea. Cel mai mare parc este lângă lacul Herăstrău.', s: { obiecte: PARCURI } },
  { c: 'B', q: { text: 'Unde vezi, în aer liber, case țărănești vechi din toată țara?', var: ['la Muzeul Satului', 'la Palatul Parlamentului', 'la Gara de Nord'], corect: 'la Muzeul Satului', bine: 'Corect! Muzeul Satului este un muzeu în aer liber.', rau: 'Palatul Parlamentului e o clădire uriașă, iar gara e pentru trenuri. Casele vechi sunt la Muzeul Satului.' }, s: { obiecte: cu(MUZEE, 'u1', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce clădire din București este o sală de concerte, simbol al orașului?', var: ['Ateneul Român', 'Arcul de Triumf', 'Curtea Veche'], corect: 'Ateneul Român', bine: 'Bravo! La Ateneul Român se țin concerte.', rau: 'Arcul de Triumf amintește de Marea Unire, iar Curtea Veche e vechea curte domnească. Concertele sunt la Ateneul Român.' }, s: { obiecte: cu(CLADIRI, 'l2', { lumina: true }) } },

  // Viața în oraș
  { cap: 7, c: 'B', poza: 'arata', t: 'Bucureștiul are cei mai mulți locuitori din țară, peste un milion și jumătate. Nu face parte din niciun județ: este municipiu, condus de un primar general, și e împărțit în șase sectoare, fiecare cu primăria lui. În jurul lui este județul Ilfov.', s: { obiecte: SECTOARE } },
  { c: 'B', q: { text: 'Ce județ înconjoară Bucureștiul?', var: ['Ilfov', 'Prahova', 'Constanța'], corect: 'Ilfov', bine: 'Corect! Ilfovul este în jurul capitalei.', rau: 'Prahova e la nord, iar Constanța la mare. În jurul Bucureștiului este județul Ilfov.' }, s: { obiecte: cu(SECTOARE, 'x8', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Bucureștenii lucrează în fabrici, în comerț, în bănci, în spitale și în școli. Aici sunt multe universități, Academia Română, Biblioteca Națională, teatre și Opera Națională.', s: { obiecte: MUNCA } },
  { c: 'B', poza: 'arata', t: 'Prin oraș circulă autobuze, tramvaie și metroul, care merge prin tuneluri, pe sub pământ. Trenurile pleacă de la Gara de Nord, cea mai mare gară a țării. Lângă oraș, la Otopeni, este aeroportul Henri Coandă, cel mai mare din țară. Autostrada Soarelui duce spre mare.', s: { obiecte: TRANSPORT } },
  { c: 'C', poza: 'gandeste', t: 'De ce pleacă atâtea drumuri și căi ferate din București?' },
  { c: 'B', q: { text: 'De ce pleacă din București drumuri și căi ferate spre toată țara?', var: ['e capitala, cel mai mare oraș, pe un loc neted', 'e pe vârful unui munte', 'e lângă granița de nord'], corect: 'e capitala, cel mai mare oraș, pe un loc neted', bine: 'Bravo! Mulți oameni vin și pleacă, iar la câmpie se construiesc ușor drumuri.', rau: 'Bucureștiul nu e la munte și nici la granița de nord. E capitala, cel mai mare oraș, pe un loc neted, la câmpie.' }, s: { obiecte: TRANSPORT } },

  // Exersăm și capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Exersăm pe hartă. Pleci din București spre Brașov, la munte. În ce direcție mergi?', s: { obiecte: [hartaB(), ...BUC, ...VECINI] } },
  { c: 'C', poza: 'gandeste', t: 'Brașovul e mai sus pe hartă, iar sus înseamnă nord. Merg spre nord, prin Ploiești!' },
  { c: 'B', q: { text: 'Pleci din București la mare, la Constanța. În ce direcție mergi?', var: ['spre est', 'spre vest', 'spre nord'], corect: 'spre est', bine: 'Corect! Constanța este la est, pe malul Mării Negre.', rau: 'Pe hartă, Constanța e în dreapta Bucureștiului, iar dreapta înseamnă est.' }, s: { obiecte: [hartaB(), ...BUC, ...ALTE] } },
  { c: 'B', poza: 'arata', t: 'Acum capcanele. Bucureștiul nu este pe Dunăre, ci pe Dâmbovița. Nu este în mijlocul țării, ci în sud-est: mijlocul țării e în Transilvania. Și nu este un județ, ci un municipiu cu șase sectoare.', s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'Care propoziție este adevărată?', var: ['Bucureștiul este un municipiu cu șase sectoare.', 'Bucureștiul este pe malul Dunării.', 'Bucureștiul este în mijlocul țării.'], corect: 'Bucureștiul este un municipiu cu șase sectoare.', bine: 'Bravo! Ai ocolit capcanele.', rau: 'Dunărea curge mai la sud, iar mijlocul țării e în Transilvania. Adevărat: Bucureștiul e un municipiu cu șase sectoare.' }, s: { obiecte: CAPCANE } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției: tot ce trebuie să știi despre București.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Capitala României: aici lucrează Parlamentul, Guvernul și Președintele.', 'Sud-estul țării, în Câmpia Română (Câmpia Vlăsiei).', 'Râuri: Dâmbovița, prin centru; Colentina, cu lacuri, în nord.', 'Climă de câmpie: veri fierbinți, ierni reci, crivăț.', '1459: primul document (Vlad Țepeș). Din 1862: capitala țării unite.', 'Cel mai mare oraș; municipiu cu 6 sectoare; în jur, județul Ilfov.', 'Palatul Parlamentului, Ateneul Român, Arcul de Triumf, Muzeul Satului.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['capitală: orașul din care se conduce țara', 'municipiu: oraș mare și important', 'sector: o parte a Bucureștiului, cu primăria ei', 'ambasadă: reprezentanța unei țări în altă țară', 'crivăț: vânt rece și puternic, dinspre est'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Bucureștiul este capitala României: aici lucrează Parlamentul, Guvernul (Palatul Victoria) și Președintele (Palatul Cotroceni).',
    'Se află în sud-estul țării, în Câmpia Română (Câmpia Vlăsiei), între Carpați și Dunăre.',
    'Prin centru curge Dâmbovița (se varsă în Argeș); în nord, râul Colentina formează lacurile Herăstrău, Floreasca, Tei.',
    'Clima: veri fierbinți, ierni reci, cu viscol; iarna bate crivățul.',
    'Istorie: legenda ciobanului Bucur; primul document în 1459, al lui Vlad Țepeș; capitala țării unite din 1862.',
    'Este cel mai mare oraș al țării: municipiu cu 6 sectoare, înconjurat de județul Ilfov.',
    'Locuri cunoscute: Palatul Parlamentului, Ateneul Român, Arcul de Triumf, Muzeul Satului, Cișmigiu, Grădina Botanică.',
    'Transport: metrou, Gara de Nord, aeroportul Henri Coandă (Otopeni), Autostrada Soarelui.',
  ],
  cuvinte: [
    { cuvant: 'capitală', sens: 'orașul din care se conduce o țară' },
    { cuvant: 'municipiu', sens: 'oraș mare și important' },
    { cuvant: 'sector', sens: 'o parte a Bucureștiului, cu primăria ei' },
    { cuvant: 'ambasadă', sens: 'reprezentanța unei țări în altă țară' },
    { cuvant: 'crivăț', sens: 'vânt rece și puternic, care bate iarna dinspre est' },
  ],
  intrebari: [
    { q: 'De ce spunem că Bucureștiul este capitala României?', r: 'Pentru că de aici se conduce țara: aici lucrează Parlamentul, Guvernul și Președintele.' },
    { q: 'Pe ce râu se află Bucureștiul și în ce formă de relief?', r: 'Pe Dâmbovița, în Câmpia Română.' },
    { q: 'Numește trei clădiri sau locuri cunoscute din București.', r: 'De exemplu: Palatul Parlamentului, Ateneul Român, Muzeul Satului.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Bucureștiul: capitala, în Câmpia Română, pe Dâmbovița, municipiu cu șase sectoare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Care este capitala României?', null, 'București', ['Cluj-Napoca', 'Iași'], 'Capitala țării noastre este Bucureștiul.'),
    e('În ce formă de relief se află Bucureștiul?', null, 'în câmpie', ['la munte', 'în deltă'], 'Bucureștiul este în Câmpia Română.'),
    e('Ce râu trece prin centrul Bucureștiului?', null, 'Dâmbovița', ['Siretul', 'Prutul']),
    e('Ce clădire din București este una dintre cele mai mari din lume?', null, 'Palatul Parlamentului', ['Ateneul Român', 'Curtea Veche'], 'Palatul Parlamentului este uriaș.'),
    // mediu
    e('Unde lucrează Guvernul României?', null, 'la Palatul Victoria', ['la Palatul Cotroceni', 'la Muzeul Satului'], 'Palatul Victoria este al Guvernului; Cotroceni, al Președintelui.'),
    e('În câte sectoare este împărțit Bucureștiul?', null, 6, [41, 3], 'Bucureștiul are șase sectoare.'),
    e('Ce județ înconjoară Bucureștiul?', null, 'Ilfov', ['Prahova', 'Giurgiu'], 'Județul Ilfov este în jurul capitalei.'),
    e('În ce râu se varsă Dâmbovița?', null, 'în Argeș', ['în Mureș', 'direct în Marea Neagră'], 'Dâmbovița se varsă în Argeș, iar Argeșul în Dunăre.'),
    e('Ce vânt rece bate iarna în București, dinspre est?', null, 'crivățul', ['briza', 'vântul de munte'], 'Crivățul aduce ger și viscol.'),
    e('Ce lacuri sunt pe râul Colentina?', null, 'Herăstrău, Floreasca, Tei', ['Bucura și Bâlea', 'Sfânta Ana și Lacul Roșu'], 'Bucura și Bâlea sunt lacuri glaciare în Carpați.'),
    // de gândire
    e('Din 1862, Bucureștiul este:', 'Din o mie opt sute șaizeci și doi, Bucureștiul este:', 'capitala țării unite', ['un sat de ciobani', 'capitala Moldovei'], 'După unirea Moldovei cu Țara Românească, Bucureștiul a devenit capitala țării unite.'),
    e('Câți ani au trecut de la primul document (1459) până în 1862?', 'Câți ani au trecut de la primul document, din o mie patru sute cincizeci și nouă, până în o mie opt sute șaizeci și doi?', 403, [393, 413], 'Scădem: o mie opt sute șaizeci și doi minus o mie patru sute cincizeci și nouă.'),
    e('Din București spre Brașov mergi spre:', null, 'nord', ['sud', 'est'], 'Brașovul este la nord, la munte.'),
    e('Care propoziție este adevărată?', null, 'Bucureștiul este în sud-estul țării.', ['Bucureștiul este pe Dunăre.', 'Bucureștiul este un județ.'], 'Bucureștiul e pe Dâmbovița și este municipiu, nu județ.'),
  ];
}
