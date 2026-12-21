// Istorie, clasa a IV-a: Așezări și construcții dacice, grecești și romane. Dacii: dava (așezarea), cetățile din Munții
// Orăștiei, pe înălțimi (Sarmizegetusa Regia, capitala lui Decebal; Costești, Blidaru), zidul din blocuri de piatră
// potrivite, sanctuarele. Grecii: orașele de pe țărmul Mării Negre – Histria (cel mai vechi oraș de pe teritoriul României),
// Tomis (azi Constanța), Callatis (azi Mangalia); port, ziduri, temple, comerț cu dacii. Romanii: după anul 106, orașe și
// castre: Ulpia Traiana Sarmizegetusa (capitala Daciei romane), Apulum (Alba Iulia), Napoca (Cluj); drumuri pietruite,
// podul lui Apolodor din Damasc de la Drobeta, terme și amfiteatre. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-asezari-dacice-grecesti-romane', titlu: 'Așezări dacice, grecești și romane', icon: '🏺', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-asezari-dacice-grecesti-romane'] };
export const CAPITOLE = ['Pornim', 'Cetățile dacilor', 'Orașele grecești', 'Orașele romane', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const TREI = [ob('p1', '⛰️', 'dacii: cetăți pe munți', 112, 130, 80), ob('p2', '🏺', 'grecii: orașe la mare', 312, 130, 80), ob('p3', '🛣️', 'romanii: drumuri și poduri', 512, 130, 80), et('p4', 'urme din Antichitate, la noi', 312, 290, '#fde68a', 22)];
const DACI = [ob('d1', '⛰️', 'cetăți pe înălțimi', 112, 130, 80), ob('d2', '🧱', 'ziduri din blocuri de piatră', 312, 130, 80), ob('d3', '🏘️', 'dava: așezarea dacică', 512, 130, 80), et('d4', 'Munții Orăștiei', 312, 290, '#bbf7d0', 22)];
const REGIA = [ob('g1', '👑', 'Sarmizegetusa Regia', 170, 130, 90), ob('g2', '☀️', 'sanctuarul rotund', 460, 130, 90), et('g3', 'capitala lui Decebal', 312, 290, '#fde68a', 22)];
const GRECI = [ob('h1', '🏛️', 'Histria', 112, 150, 80), ob('h2', '⚓', 'Tomis: azi Constanța', 312, 150, 80), ob('h3', '🌊', 'Callatis: azi Mangalia', 512, 150, 80), et('h4', 'orașe grecești pe țărmul Mării Negre', 312, 290, '#bfdbfe', 21)];
const SCHIMB = [ob('s1', '🍷', 'grecii aduceau: vin, ulei, vase', 170, 130, 90), ob('s2', '🌾', 'dacii dădeau: grâu, miere, ceară', 460, 130, 90), et('s3', 'negoț între greci și daci', 312, 290, '#fde68a', 22)];
const ROMANI = [ob('r1', '🏛️', 'Ulpia Traiana Sarmizegetusa', 112, 130, 80), ob('r2', '🛡️', 'castrul: tabăra soldaților', 312, 130, 80), ob('r3', '🛣️', 'drumuri pietruite', 512, 130, 80), et('r4', 'Dacia romană, după anul 106', 312, 290, '#fecaca', 21)];
const POD = [ob('b1', '🌉', 'podul de la Drobeta', 170, 130, 90), ob('b2', '👷', 'Apolodor din Damasc', 460, 130, 90), et('b3', 'un pod de piatră și lemn peste Dunăre', 312, 290, '#bbf7d0', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi vizităm cele mai vechi construcții de pe pământul țării noastre: cetățile dacilor, orașele grecilor și orașele romanilor.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Mai există ceva din ele, după atâta timp?' },
  { c: 'B', poza: 'arata', t: 'Da! Au rămas ziduri, temelii de case și de temple, drumuri și bucăți de poduri. Arheologii le scot la lumină, iar noi le putem vizita.' },

  // Cetățile dacilor
  { cap: 1, c: 'B', poza: 'arata', t: 'Dacii locuiau în sate și în așezări mai mari, numite dave. Pentru apărare, și-au ridicat cetăți pe înălțimi, cu ziduri groase din blocuri mari de piatră, potrivite cu grijă unele lângă altele.', s: { obiecte: DACI } },
  { c: 'B', poza: 'arata', t: 'Cele mai cunoscute cetăți dacice sunt în Munții Orăștiei: Costești, Blidaru și, mai ales, Sarmizegetusa Regia, capitala regelui Decebal. Acolo erau și sanctuare, locurile sfinte ale dacilor, unul dintre ele rotund, ca un soare de piatră.', s: { obiecte: REGIA } },
  { c: 'B', q: { text: 'Cum se numea capitala regelui Decebal?', var: ['Sarmizegetusa Regia', 'Histria', 'Tomis'], corect: 'Sarmizegetusa Regia', bine: 'Corect! Sarmizegetusa Regia era în Munții Orăștiei.', rau: 'Histria și Tomis erau orașe grecești. Capitala lui Decebal era Sarmizegetusa Regia.' }, s: { obiecte: REGIA } },
  { c: 'B', q: { text: 'Unde își construiau dacii cetățile?', var: ['pe înălțimi, pe dealuri și munți', 'pe nisip, lângă mare', 'în mijlocul câmpiei, fără ziduri'], corect: 'pe înălțimi, pe dealuri și munți', bine: 'Bravo! De sus vedeau departe și se apărau mai ușor.', rau: 'Dacii alegeau înălțimile: de acolo vedeau departe și se apărau mai ușor.' }, s: { obiecte: DACI } },

  // Orașele grecești
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe țărmul Mării Negre, în Dobrogea, au venit corăbieri greci și au întemeiat orașe: Histria, Tomis, care azi este Constanța, și Callatis, care azi este Mangalia.', s: { obiecte: GRECI } },
  { c: 'B', poza: 'arata', t: 'Histria este cel mai vechi oraș de pe pământul României. A fost întemeiat acum mai bine de două mii șase sute de ani. Avea port, ziduri de apărare, temple și străzi pavate cu piatră.', s: { obiecte: cu(GRECI, 'h1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Grecii făceau negoț cu dacii. Le aduceau vin, ulei de măsline și vase frumoase de lut, iar dacii le dădeau grâu, miere și ceară.', s: { obiecte: SCHIMB } },
  { c: 'B', q: { text: 'Care este cel mai vechi oraș de pe pământul României?', var: ['Histria', 'Napoca', 'Apulum'], corect: 'Histria', bine: 'Corect! Histria a fost întemeiată de greci, pe țărmul mării.', rau: 'Napoca și Apulum sunt orașe romane, mai noi. Cel mai vechi oraș este Histria.' }, s: { obiecte: GRECI } },
  { c: 'B', q: { text: 'Cum se numește azi orașul grecesc Callatis?', var: ['Mangalia', 'Constanța', 'Tulcea'], corect: 'Mangalia', bine: 'Bravo! Tomis e Constanța, iar Callatis e Mangalia.', rau: 'Tomis a devenit Constanța. Callatis este azi Mangalia.' }, s: { obiecte: GRECI } },

  // Orașele romane
  { cap: 3, c: 'B', poza: 'arata', t: 'După anul o sută șase, o mare parte din Dacia a devenit provincie romană. Romanii au construit orașe noi: Ulpia Traiana Sarmizegetusa, capitala Daciei romane, Apulum, azi Alba Iulia, și Napoca, azi Cluj.', s: { obiecte: ROMANI } },
  { c: 'B', poza: 'arata', t: 'Soldații romani locuiau în castre, tabere întărite, cu ziduri și porți. Romanii au construit și drumuri pietruite, băi publice numite terme și amfiteatre pentru spectacole.', s: { obiecte: cu(ROMANI, 'r2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La Drobeta, arhitectul Apolodor din Damasc a construit un pod uriaș peste Dunăre, lung de peste un kilometru, cu stâlpi de piatră și arcuri de lemn. Și azi se văd urme ale lui pe mal.', s: { obiecte: POD } },
  { c: 'C', poza: 'bucuros', t: 'Un pod peste Dunăre, construit acum aproape două mii de ani! Ce meșteri pricepuți!' },
  { c: 'B', q: { text: 'Ce este un castru roman?', var: ['tabăra întărită a soldaților', 'un templu grecesc', 'o corabie'], corect: 'tabăra întărită a soldaților', bine: 'Corect! Castrul avea ziduri, porți și locuințe pentru soldați.', rau: 'Castrul era tabăra întărită a soldaților romani, cu ziduri și porți.' }, s: { obiecte: ROMANI } },
  { c: 'B', q: { text: 'Cine a construit podul de la Drobeta?', var: ['Apolodor din Damasc', 'regele Decebal', 'corăbierii greci'], corect: 'Apolodor din Damasc', bine: 'Bravo! Apolodor din Damasc a fost un mare arhitect al romanilor.', rau: 'Podul de la Drobeta a fost construit de arhitectul roman Apolodor din Damasc.' }, s: { obiecte: POD } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre așezările din Antichitate.', s: { obiecte: [], card: { titlu: '⭐ Așezări dacice, grecești și romane', randuri: ['Dacii: dave și cetăți pe înălțimi, cu ziduri de piatră.', 'Sarmizegetusa Regia, în Munții Orăștiei, capitala lui Decebal.', 'Grecii: Histria, Tomis (Constanța), Callatis (Mangalia).', 'Histria este cel mai vechi oraș de pe pământul României.', 'Romanii: orașe, castre, drumuri, terme și podul de la Drobeta.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Dacii au ridicat cetăți, grecii orașe la mare, iar romanii orașe, drumuri și poduri.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cum se numea o așezare mare a dacilor?', null, 'dava', ['castru', 'port'], 'Așezările dacice se numeau dave.'),
    e('În ce munți sunt cetățile dacice Costești și Blidaru?', null, 'Munții Orăștiei', ['Munții Bucegi', 'Munții Rodnei'], 'Cetățile dacice cele mai cunoscute sunt în Munții Orăștiei.'),
    e('Cum se numește azi orașul grecesc Tomis?', null, 'Constanța', ['Mangalia', 'Brăila'], 'Tomis este azi Constanța.'),
    e('Ce aduceau grecii dacilor?', null, 'vin, ulei și vase de lut', ['tractoare', 'cartofi'], 'Grecii aduceau vin, ulei de măsline și vase frumoase.'),
    e('Cum se numește azi orașul roman Napoca?', null, 'Cluj', ['Iași', 'Craiova'], 'Napoca este azi orașul Cluj.'),
    e('Ce erau termele romane?', null, 'băi publice', ['cetăți dacice', 'corăbii'], 'Termele erau băile publice ale romanilor.'),
  ];
}
