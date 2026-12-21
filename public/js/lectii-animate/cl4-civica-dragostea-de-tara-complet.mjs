// Educație civică, clasa a IV-a (varianta Completă): Dragostea față de țară, pe larg. Patria și patriotismul; trei fețe
// ale dragostei de țară: o cunosc, o respect, o fac mai bună; exemple din trecut (Mihai Eminescu, „Ce-ți doresc eu ție,
// dulce Românie”; Aurel Vlaicu, unul dintre primii aviatori români); faptele de zi cu zi ale unui copil patriot; exersăm:
// sortăm fapte; capcane: patriot nu doar de 1 Decembrie, faptele contează mai mult decât vorbele, patriotul nu
// disprețuiește alte popoare, patriotul nu ascunde problemele, ci ajută la rezolvarea lor; aplicăm: proiectul clasei
// „Localitatea noastră, mai frumoasă”, dragostea de țară de departe. Întâmplare originală: „Parcul de lângă școală”, de
// Bali. Varianta De bază: cl4-civica-dragostea-de-tara. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-dragostea-de-tara-complet', baza: 'cl4-civica-dragostea-de-tara', titlu: 'Dragostea față de țară', icon: '💙', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-dragostea-de-tara'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const PARC = [ob('p1', '🏞️', 'parcul de lângă școală', 160, 140, 110), ob('p2', '🗑️', 'gunoaie', 370, 110, 70), ob('p3', '🪑', 'bănci rupte', 500, 170, 70)];
const TREI = [ob('t1', '📚', 'o cunosc', 130, 130, 90), ob('t2', '🤝', 'o respect', 312, 130, 90), ob('t3', '🌱', 'o fac mai bună', 494, 130, 90),
  et('t4', 'Patriotismul: dragostea față de țară', 312, 280, '#fde68a', 22)];
const EMINESCU = [ob('e1', '✍️', 'Mihai Eminescu', 170, 130, 100), et('e2', '„Ce-ți doresc eu ție,', 430, 100, '#fde68a', 22), et('e3', 'dulce Românie”', 430, 160, '#fde68a', 22),
  ob('e4', '✈️', 'Aurel Vlaicu', 312, 270, 80)];
const FAPTE = [ob('f1', '✏️', 'învăț bine', 110, 110, 70), ob('f2', '🗣️', 'vorbesc corect', 250, 110, 70), ob('f3', '🌳', 'păstrez natura', 390, 110, 70), ob('f4', '🚦', 'respect legile', 530, 110, 70),
  ob('f5', '🤲', 'ajut oamenii', 200, 250, 70), ob('f6', '🏛️', 'vizitez locuri istorice', 424, 250, 70)];
const SORT = [
  et('s1', 'Plantez un copac cu clasa.', 312, 60, '#e5e7eb', 21), et('s2', 'Scriu numele meu pe zidul cetății.', 312, 125, '#e5e7eb', 21),
  et('s3', 'Învăț despre Marea Unire.', 312, 190, '#e5e7eb', 21), et('s4', 'Râd de colegul venit din altă țară.', 312, 255, '#e5e7eb', 21),
  et('s5', 'Îi ajut pe bunici la grădină.', 312, 320, '#e5e7eb', 21),
];
const SORTAT = cu(cu(SORT, ['s1', 's3', 's5'], { bg: '#bbf7d0' }), ['s2', 's4'], { bg: '#fecaca' });
const ZI = [ob('z1', '🇷🇴', '1 Decembrie', 170, 140, 100), ob('z2', '📅', 'și în toate celelalte zile', 454, 140, 100)];
const VORBE = [{ ...et('v1', 'Îmi iubesc țara! (și arunc gunoiul pe jos)', 312, 110, '#fecaca', 20), tai: true }, et('v2', 'Îmi iubesc țara: o păstrez curată.', 312, 240, '#bbf7d0', 22)];
const LUME = [ob('l1', '🇷🇴', 'eu îmi iubesc țara', 170, 140, 100), ob('l2', '🌍', 'și alții pe a lor', 454, 140, 100), et('l3', 'Respectăm toate popoarele.', 312, 290, '#bbf7d0', 22)];
const PROBLEMA = [{ ...et('pr1', 'Nu e nimic de schimbat la noi!', 312, 100, '#fecaca', 22), tai: true }, et('pr2', 'Văd o problemă și ajut s-o rezolvăm.', 312, 230, '#bbf7d0', 22)];
const PROIECT = ['1. Strângem gunoaiele din parc.', '2. Scriem primăriei pentru bănci noi.', '3. Plantăm flori.', '4. Facem afișe: Păstrați parcul curat!'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre dragostea față de țară. Încep cu o întâmplare din parcul de lângă o școală.', s: { obiecte: [ob('in', '💙', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'În parcul de lângă școala lui Radu erau gunoaie peste tot, iar câteva bănci erau rupte. Un coleg a zis: Așa e la noi, nu se poate face nimic. Radu nu era de acord.', s: { obiecte: PARC } },
  { c: 'C', poza: 'gandeste', t: 'Dar ce legătură are un parc murdar cu dragostea de țară?' },
  { c: 'B', poza: 'arata', t: 'Mai multă decât crezi! Ținem minte parcul și ne întoarcem la el. Întâi, aflăm ce este dragostea de țară.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Patria este țara căreia simțim că îi aparținem. Dragostea față de patrie se numește patriotism, iar omul care își iubește țara este un patriot. Patriotul își cunoaște țara, o respectă și încearcă s-o facă mai bună.', s: { obiecte: TREI } },
  { c: 'B', q: { text: 'Cum se numește omul care își iubește țara?', var: ['patriot', 'turist', 'egoist'], corect: 'patriot', bine: 'Corect! Iar dragostea lui față de țară se numește patriotism.', rau: 'Turistul doar vizitează, iar egoistul se gândește doar la el. Cel care își iubește țara este patriot.' } },
  { c: 'B', poza: 'arata', t: 'Mulți oameni din trecut și-au arătat dragostea de țară prin ce au făcut. Poetul Mihai Eminescu a scris versuri pline de dor, ca acestea: Ce-ți doresc eu ție, dulce Românie. Aurel Vlaicu a construit un avion și a fost unul dintre primii aviatori români.', s: { obiecte: EMINESCU } },
  { c: 'B', poza: 'arata', t: 'Dar dragostea de țară nu e doar pentru oamenii celebri. Un copil o arată când învață bine, vorbește și scrie corect limba română, păstrează natura curată, respectă legile, ajută oamenii și vizitează locurile istorice.', s: { obiecte: FAPTE } },
  { c: 'B', q: { text: 'Care faptă a unui copil arată dragoste față de țară?', var: ['vizitează o cetate și află povestea ei', 'rupe florile din parc', 'scrie pe bănci'], corect: 'vizitează o cetate și află povestea ei', bine: 'Bravo! Ca să-ți iubești țara, întâi o cunoști.', rau: 'Să rupi flori sau să scrii pe bănci strică locurile țării. O cetate vizitată te ajută s-o cunoști.' } },
  { c: 'B', poza: 'arata', t: 'Dragostea de țară înseamnă și să respectăm însemnele ei, drapelul și imnul, și limba română. Când vorbim și scriem îngrijit, îngrijim o comoară pe care o împărțim cu toți românii.' },
  { c: 'B', q: { text: 'Ce poți face ca să-ți cunoști mai bine țara?', var: ['vizitez un muzeu și citesc despre istoria ei', 'mă uit doar la desene animate', 'nu e nevoie, o știu deja'], corect: 'vizitez un muzeu și citesc despre istoria ei', bine: 'Bravo! Fiecare muzeu, carte sau excursie îți arată o parte nouă a țării.', rau: 'Țara are mereu ceva nou de descoperit. O cunoști mai bine vizitând muzee și citind despre istoria ei.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt cinci fapte. Care arată dragoste față de țară și care nu?', s: { obiecte: SORT } },
  { c: 'C', poza: 'gandeste', t: 'Copacul, Marea Unire și grădina bunicilor da. Numele pe zidul cetății și râsul de coleg, nu.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Zidul unei cetăți e o comoară a tuturor, nu un caiet. Iar colegul venit din altă țară e și el parte din comunitatea noastră.', s: { obiecte: SORTAT } },
  { c: 'B', q: { text: 'De ce nu e bine să scrii pe zidul unei cetăți vechi?', var: ['strici o comoară a tuturor', 'nu se vede scrisul', 'e prea înalt'], corect: 'strici o comoară a tuturor', bine: 'Corect! Monumentele trebuie să rămână întregi și pentru cei care vin după noi.', rau: 'Nu e vorba că nu se vede. Zidul cetății e o comoară a tuturor, iar scrisul o strică.' } },
  { c: 'B', q: { text: 'Care faptă este și ea patriotism, deși pare mică?', var: ['vorbesc și scriu corect româna', 'mă uit la televizor', 'cumpăr o jucărie'], corect: 'vorbesc și scriu corect româna', bine: 'Bravo! Limba română e una dintre comorile țării.', rau: 'Televizorul și jucăriile nu au legătură. Când vorbești și scrii corect româna, îngrijești o comoară a țării.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: să crezi că dragostea de țară se arată doar pe întâi decembrie, cu steagul în mână. Ziua Națională e frumoasă, dar țara are nevoie de grija noastră în fiecare zi.', s: { obiecte: ZI } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să crezi că ajung vorbele. Cine spune Îmi iubesc țara și apoi aruncă gunoiul pe jos nu arată dragoste. Faptele spun mai mult decât vorbele.', s: { obiecte: VORBE } },
  { c: 'B', q: { text: 'Cine e mai patriot?', var: ['cine păstrează parcul curat', 'cine strigă cel mai tare că își iubește țara', 'cine are cel mai mare steag'], corect: 'cine păstrează parcul curat', bine: 'Corect! Dragostea de țară se vede în fapte.', rau: 'Strigătele și steagul mare nu ajung. Cel care îngrijește parcul arată dragoste prin fapte.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să crezi că, dacă îți iubești țara, celelalte popoare sunt mai rele. Nu e așa. Fiecare popor își iubește țara. Patriotul adevărat își iubește țara și îi respectă pe ceilalți.', s: { obiecte: LUME } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: să crezi că patriotul spune mereu că totul e perfect. Patriotul adevărat vede și ce nu e bine și ajută să se repare. Ca Radu, care n-a vrut să lase parcul murdar.', s: { obiecte: PROBLEMA } },
  { c: 'B', q: { text: 'Un patriot observă o problemă în localitatea lui. Ce face?', var: ['ajută s-o rezolvăm', 'se preface că nu e nimic', 'dă vina pe alții și pleacă'], corect: 'ajută s-o rezolvăm', bine: 'Bravo! Iubirea de țară înseamnă și grijă, nu doar laudă.', rau: 'Să te prefaci sau să dai vina pe alții nu ajută. Patriotul ajută la rezolvarea problemei.' } },
  { c: 'C', poza: 'gandeste', t: 'Deci Radu a fost patriot când a vrut să curețe parcul!' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Chiar așa. Radu a vorbit cu doamna învățătoare, iar clasa a făcut un plan. Uite-l pe tablă.', s: { obiecte: [ob('pl', '📋', '', 312, 60, 70)], creta: PROIECT, cretaY: 120 } },
  { c: 'B', poza: 'bucuros', t: 'Într-o lună, parcul era curat, cu flori, iar primăria a pus bănci noi. Chiar și colegul care spusese că nu se poate face nimic a venit să planteze.', s: { obiecte: [ob('pc', '🏞️', 'parcul, după', 200, 150, 120), ob('fl', '🌷', '', 400, 150, 80), ob('bn', '🪑', '', 500, 150, 80)], creta: [] } },
  { c: 'B', q: { text: 'Ce a arătat proiectul clasei lui Radu?', var: ['și copiii își pot ajuta țara', 'doar adulții pot face ceva', 'nu se poate schimba nimic'], corect: 'și copiii își pot ajuta țara', bine: 'Corect! Țara începe chiar de lângă școala ta.', rau: 'Copiii au schimbat parcul cu mâinile lor. Și copiii își pot ajuta țara.' } },
  { c: 'B', poza: 'arata', t: 'Dacă locuiești cu familia în altă țară, îți poți iubi țara și de departe: vorbești româna acasă, cânți cântecele ei, le povestești colegilor despre România. Și, în același timp, ai grijă de locul care te-a primit.' },
  { c: 'B', q: { text: 'Matei locuiește în Germania. Cum își arată dragostea față de România?', var: ['vorbește româna și povestește despre țară', 'nu poate, e prea departe', 'nu mai vorbește româna'], corect: 'vorbește româna și povestește despre țară', bine: 'Bravo! Dragostea de țară nu depinde de distanță.', rau: 'Distanța nu o oprește. Matei vorbește româna și le povestește altora despre țara lui.' } },
  { c: 'C', poza: 'bucuros', t: 'Și eu pot propune un proiect pentru clasa mea!' },
  { c: 'B', poza: 'bucuros', t: 'Sigur că poți! Începe cu ceva mic, aproape de tine: școala, strada, parcul. Țara este făcută din toate aceste locuri mici, îngrijite de oameni care le iubesc.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce înseamnă dragostea față de țară.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Dragostea față de țară', randuri: ['Patriotismul: dragostea față de țară. Patriotul o cunoaște, o respectă, o face mai bună.', 'Se vede în fapte, în fiecare zi, nu doar la sărbători.', 'Patriotul vede problemele și ajută la rezolvarea lor.', 'Iubesc țara mea și respect toate popoarele.', 'Îmi pot iubi țara și de departe.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Patriotismul este dragostea față de țară. Se vede în fapte, în fiecare zi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Dragostea față de țară se numește...', null, 'patriotism', ['egoism', 'turism']),
    b('Care faptă arată dragoste față de țară?', null, 'plantez un copac', ['scriu pe un monument', 'arunc gunoaie']),
    b('Cine a scris versurile „Ce-ți doresc eu ție, dulce Românie”?', null, 'Mihai Eminescu', ['Aurel Vlaicu', 'Anton Pann'], 'Versurile sunt ale poetului Mihai Eminescu.'),
    // mediu
    e('Aurel Vlaicu este cunoscut pentru că...', null, 'a construit un avion', ['a scris imnul', 'a pictat stema'], 'Aurel Vlaicu a fost unul dintre primii aviatori români.'),
    e('Patriotul își arată dragostea de țară...', null, 'în fiecare zi', ['doar de Ziua Națională', 'doar în vacanță'], 'Țara are nevoie de grija noastră în fiecare zi.'),
    e('De ce e patriotism să vorbești corect româna?', null, 'limba e o comoară a țării', ['ca să iei note', 'nu e patriotism'], 'Limba română este una dintre comorile țării.'),
    // de gândire
    e('Un patriot vede gunoaie în parc. Ce face?', null, 'ajută la curățenie', ['spune că nu se poate face nimic', 'aruncă și el'], 'Patriotul vede problemele și ajută la rezolvarea lor.'),
    e('Un coleg spune: Țara noastră e bună, celelalte sunt rele. Ce îi spui?', null, 'toate popoarele merită respect', ['are dreptate', 'nu contează'], 'Iubim țara noastră și respectăm toate popoarele.'),
  ];
}
