// Educație fizică, clasa a IV-a (varianta Integrală): Ce ne strică postura? — toată lecția, spusă concis.
// Ce știm deja (postura, verificarea din față și din profil, abaterile: cifoza, lordoza, scolioza; diagnosticul îl pune
// medicul). Pozițiile fundamentale (stând, pe genunchi, așezat, culcat; atârnat și sprijin la aparate) și cele derivate.
// Postura corectă în stând și în mișcare: mers, alergare, ridicarea și căratul obiectelor. Factorii care pot genera
// abateri: din jurul nostru (mobilier, lumină, ghiozdan, ecrane) și de la noi (stat nemișcat, obiceiuri, mușchi slabi,
// oboseală, vederea). Postura în bancă, la masa de lucru de acasă și în activitățile curente (coadă, sacoșe, ghiozdan,
// somn); mișcarea zilnică. Capcane. Aplicăm: o zi întreagă. Varianta De bază: cl4-sport-postura-factori. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-postura-factori-integral', baza: 'cl4-sport-postura-factori', titlu: 'Ce ne strică postura? Postura corectă în bancă, acasă și în mișcare', icon: '🪑', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-educatie-fizica-postura-factori'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Pozițiile corpului', 'În stând și în mișcare', 'Ce strică postura', 'Postura în bancă', 'Acasă și toată ziua', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 130, m = 70) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const rnd = (items, y = 130, m = 70) => items.map(([k, e, l], i) => ob(k, e, l, Math.round((624 * (i + 1)) / (items.length + 1)), y, m));

// ---------- tabla ----------
const START = [ob('s1', '🧍', null, 200, 130, 100), ob('s2', '🪑', null, 420, 130, 100), et('s3', 'Postura corectă, toată ziua', 312, 280, '#fde68a', 26)];
const LINIA = [...coloanaCuv([['l1', 'urechea'], ['l2', 'umărul'], ['l3', 'șoldul'], ['l4', 'glezna']], 70, { m: 22, bg: '#bbf7d0' }, 62, 200), { k: 'prof', e: '🧍', l: 'din profil: o linie', m: 130, x: 450, y: 160 }, et('l5', 'din față: umerii la aceeași înălțime', 312, 335, '#ffffff', 19)];
const ABATERI = [
  ...coloanaCuv([['b1', 'spatele rotund, umerii înainte (cifoză)'], ['b2', 'spatele prea scobit (lordoză)'], ['b3', 'un umăr mai sus, spatele strâmb (scolioză)']], 80, { m: 19, bg: '#fecdd3' }, 70),
  et('b4', 'le recunoaște și le tratează medicul', 312, 310, '#bfdbfe', 20),
];
const FUND = [
  et('f0', 'POZIȚIILE FUNDAMENTALE', 312, 40, '#bbf7d0', 22),
  ...rnd([['f1', '🧍', 'stând'], ['f2', '🧎', 'pe genunchi'], ['f3', '🧘', 'așezat'], ['f4', '🛌', 'culcat']], 140, 64),
  et('f5', 'la aparate, cu profesorul: atârnat și sprijin', 312, 300, '#ffffff', 19),
];
const DERIV = [
  et('g0', 'POZIȚII DERIVATE', 312, 40, '#bfdbfe', 22),
  et('g1', 'schimbăm poziția picioarelor, brațelor sau trunchiului', 312, 95, '#ffffff', 17),
  ...coloanaCuv([['g2', 'din stând: depărtat, pe vârfuri, fandat, ghemuit'], ['g3', 'din pe genunchi: pe un genunchi'], ['g4', 'din așezat: depărtat, cu genunchii la piept'], ['g5', 'din culcat: pe spate, pe burtă, pe o parte']], 160, { m: 18, bg: '#bfdbfe' }, 55),
];
const STAND = coloanaCuv([['a1', 'capul drept, privirea înainte'], ['a2', 'umerii jos, ușor trași înapoi'], ['a3', 'abdomenul ușor tras'], ['a4', 'genunchii întinși, dar relaxați'], ['a5', 'greutatea pe ambele tălpi']], 60, { m: 21, bg: '#bbf7d0' }, 60);
const MISCARE = [
  ob('m1', '🚶', 'mersul', 160, 90, 76), ob('m2', '🏃', 'alergarea', 464, 90, 76),
  et('m4', 'privirea înainte', 160, 200, '#ffffff', 19), et('m5', 'brațele, alternativ', 160, 255, '#ffffff', 19), et('m6', 'pași egali, fără târșâit', 160, 310, '#ffffff', 19),
  et('m7', 'trunchiul ușor înainte', 464, 200, '#ffffff', 19), et('m8', 'umerii relaxați', 464, 255, '#ffffff', 19), et('m9', 'brațele îndoite, pe lângă corp', 464, 310, '#ffffff', 17),
];
const RIDICARE = [
  ob('r1', '📦', null, 160, 130, 110),
  ...coloanaCuv([['r2', '1. aproape de obiect'], ['r3', '2. îndoim genunchii'], ['r4', '3. spatele drept'], ['r5', '4. ne ridicăm din picioare'], ['r6', 'căratul: în ambele mâini, aproape de corp']], 60, { m: 19, bg: '#bbf7d0' }, 62, 420),
];
const FACT_AFARA = [et('x0', 'DIN JURUL NOSTRU', 312, 40, '#fecdd3', 22), ...coloanaCuv([['x1', '📏 scaun sau masă nepotrivite'], ['x2', '💡 lumină slabă'], ['x3', '🎒 ghiozdan greu, pe un umăr'], ['x4', '📱 telefon și tabletă ținute jos']], 105, { m: 20, bg: '#ffffff' }, 62)];
const FACT_NOI = [et('y0', 'DE LA NOI', 312, 40, '#fecdd3', 22), ...coloanaCuv([['y1', '🪑 stat mult nemișcat, aplecat'], ['y2', '🦵 picior peste picior, pe un picior'], ['y3', '💪 mușchi slabi, fără mișcare'], ['y4', '😴 oboseală, somn puțin'], ['y5', '👓 ne aplecăm ca să vedem']], 100, { m: 20, bg: '#ffffff' }, 58)];
const BANCA = coloanaCuv([['b1', 'tălpile pe podea'], ['b2', 'genunchii îndoiți ca un colț drept'], ['b3', 'șezutul în fundul scaunului'], ['b4', 'spatele drept, sprijinit'], ['b5', 'antebrațele pe bancă, umerii relaxați'], ['b6', 'caietul: cât de la cot la vârful degetelor']], 40, { m: 20, bg: '#bbf7d0' }, 58);
const ACASA = coloanaCuv([['h1', 'scaunul potrivit cu masa'], ['h2', 'picioarele nu ajung? un suport sub tălpi'], ['h3', 'lumina din partea opusă mâinii de scris'], ['h4', 'ecranul la nivelul ochilor'], ['h5', 'pauză de mișcare la fiecare jumătate de oră']], 50, { m: 20, bg: '#bfdbfe' }, 62);
const ZI = [
  ...rnd([['z1', '🧍', 'pe ambele picioare'], ['z2', '🛍️', 'în ambele mâini'], ['z3', '🎒', 'pe ambii umeri'], ['z4', '🛏️', 'pe spate sau pe o parte']], 120, 64),
  et('z5', 'la coadă · cu sacoșele · la școală · în somn', 312, 290, '#ffffff', 18),
];
const MISC_ZI = [ob('q1', '⚽', 'joacă afară', 160, 120, 90), ob('q2', '🤸', 'exerciții corective', 464, 120, 90), et('q3', 'mușchii spatelui și ai abdomenului țin corpul drept', 312, 280, '#bbf7d0', 18)];
const CAPCANE = coloanaCuv([['k1', 'drept, dar țeapăn și încordat'], ['k2', 'aceeași poziție, ore întregi'], ['k3', 'scaun sau birou de adult, „cresc în el”'], ['k4', 'ghiozdanul jos, pe șolduri'], ['k5', 'citit pe burtă, la lumină slabă']], 55, { m: 20, bg: '#fecdd3' }, 64);
const ZIUA = [
  et('z0', 'O zi cu postură corectă', 312, 40, '#fde68a', 22),
  et('z1', '🌅 seara de dinainte: ghiozdan doar cu ce trebuie', 312, 100, '#ffffff', 18),
  et('z2', '🏫 la școală: în bancă, tălpile pe podea', 312, 160, '#ffffff', 18),
  et('z3', '🏠 la teme: pauză la jumătate de oră', 312, 220, '#ffffff', 18),
  et('z4', '📱 seara: ecranul la nivelul ochilor', 312, 280, '#ffffff', 18),
  et('z5', '⚽ în fiecare zi: mișcare afară', 312, 340, '#ffffff', 18),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm toată lecția despre postură: pozițiile corpului, ce ne strică postura și cum stăm corect în bancă, la masa de acasă, în mișcare și toată ziua.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Postura e doar pentru ora de sport, nu?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'bucuros', t: 'Deloc, e pentru toată ziua! Întâi, ce știi deja. Postura este felul în care ne ținem corpul. O verificăm în oglindă, cu un adult. Din profil, urechea, umărul, șoldul și glezna stau pe aceeași linie. Din față, umerii sunt la aceeași înălțime.', s: { obiecte: LINIA } },
  { c: 'B', poza: 'arata', t: 'Mai știi abaterile de la postura corectă: spatele rotund, cu umerii înainte, spatele prea scobit și un umăr mai sus, cu spatele strâmb. Medicii le numesc cifoză, lordoză și scolioză. Doar medicul le poate recunoaște sigur.', s: { obiecte: ABATERI } },
  { c: 'B', q: { text: 'Privit din profil, la o postură corectă, ce stă pe aceeași linie?', var: ['urechea, umărul, șoldul, glezna', 'nasul și genunchii', 'mâinile și picioarele'], corect: 'urechea, umărul, șoldul, glezna', bine: 'Corect! Una sub alta, ca pe un fir cu plumb.', rau: 'Din profil verificăm patru puncte: urechea, umărul, șoldul și glezna, pe aceeași linie.' }, s: { obiecte: LINIA } },
  { c: 'B', poza: 'arata', t: 'Abaterile nu apar într-o zi. Apar încet, când corpul se obișnuiește să stea greșit. Azi aflăm ce le provoacă și cum le prevenim.' },

  // Pozițiile corpului
  { cap: 2, c: 'B', poza: 'arata', t: 'Pozițiile fundamentale ale corpului sunt: stând, pe genunchi, așezat și culcat. La aparate, doar cu profesorul, mai folosim atârnat, de exemplu la scara fixă, și sprijin, pe palme.', s: { obiecte: FUND } },
  { c: 'B', poza: 'arata', t: 'Din ele se nasc pozițiile derivate: schimbăm poziția picioarelor, a brațelor sau a trunchiului. Din stând: stând depărtat, pe vârfuri, fandat, ghemuit. Din pe genunchi: pe un genunchi. Din așezat: depărtat sau cu genunchii la piept. Din culcat: pe spate, pe burtă, pe o parte.', s: { obiecte: DERIV } },
  { c: 'C', poza: 'gandeste', t: 'Și ce înseamnă fandat?' },
  { c: 'B', poza: 'arata', t: 'Din stând, facem un pas mare înainte și îndoim genunchiul din față, iar piciorul din spate rămâne întins. Trunchiul stă drept. Și în pozițiile derivate păstrăm spatele drept și umerii relaxați.', s: { obiecte: cu(DERIV, 'g2', { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre acestea este o poziție fundamentală?', var: ['pe genunchi', 'fandat', 'stând pe vârfuri'], corect: 'pe genunchi', bine: 'Bravo! Fundamentale: stând, pe genunchi, așezat, culcat.', rau: 'Fandatul și stând pe vârfuri sunt derivate din stând. Pe genunchi e o poziție fundamentală.' }, s: { obiecte: FUND } },
  { c: 'B', q: { text: 'Din ce poziție fundamentală provine ghemuitul?', var: ['stând', 'culcat', 'pe genunchi'], corect: 'stând', bine: 'Corect! Din stând, îndoim genunchii și coborâm.', rau: 'Ghemuitul pornește din stând: îndoim genunchii și coborâm șezutul.' }, s: { obiecte: DERIV } },

  // În stând și în mișcare
  { cap: 3, c: 'B', poza: 'arata', t: 'Ridică-te și încearcă: stai pe ambele tălpi, cu genunchii întinși, dar relaxați. Trage ușor abdomenul. Umerii coboară și merg ușor înapoi. Capul e drept, iar privirea, înainte. Aceasta e postura corectă în stând.', s: { obiecte: STAND } },
  { c: 'B', poza: 'arata', t: 'Postura contează și în mișcare. La mers, privirea e înainte, brațele se mișcă alternativ cu picioarele, pașii sunt egali, fără târșâit. La alergare, trunchiul se înclină puțin înainte, umerii sunt relaxați, iar brațele, îndoite, lucrează pe lângă corp.', s: { obiecte: MISCARE } },
  { c: 'B', poza: 'arata', t: 'Când ridicăm ceva de jos, ne apropiem de obiect, îndoim genunchii, ținem spatele drept și ne ridicăm din picioare. Iar când cărăm ceva greu, împărțim greutatea în ambele mâini, aproape de corp.', s: { obiecte: RIDICARE } },
  { c: 'B', q: { text: 'Cum ridici corect o cutie de pe jos?', var: ['îndoi genunchii, spatele drept', 'mă aplec cu genunchii întinși', 'o trag smucit cu o mână'], corect: 'îndoi genunchii, spatele drept', bine: 'Bravo! Picioarele fac efortul, iar spatele e ferit.', rau: 'Aplecat cu genunchii întinși, tot efortul cade pe spate. Îndoim genunchii și ținem spatele drept.' }, s: { obiecte: RIDICARE } },
  { c: 'B', q: { text: 'Cum ții brațele la alergare?', var: ['îndoite, pe lângă corp', 'întinse în lateral', 'la spate'], corect: 'îndoite, pe lângă corp', bine: 'Corect! Brațele îndoite ne ajută să alergăm drept și repede.', rau: 'Brațele întinse sau la spate ne dezechilibrează. La alergare sunt îndoite, pe lângă corp.' }, s: { obiecte: MISCARE } },

  // Ce strică postura
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, factorii care pot strica postura. Unii vin din jurul nostru: scaunul sau masa nepotrivite, lumina slabă, ghiozdanul greu purtat pe un umăr, telefonul și tableta ținute jos, care ne apleacă tot capul.', s: { obiecte: FACT_AFARA } },
  { c: 'B', poza: 'arata', t: 'Alții vin de la noi: statul mult nemișcat și aplecat, obiceiuri ca piciorul peste picior sau sprijinul pe un singur picior, mușchii slabi când ne mișcăm puțin, oboseala și somnul prea puțin.', s: { obiecte: FACT_NOI } },
  { c: 'C', poza: 'gandeste', t: 'Eu mă aplec mult peste caiet, ca să văd bine. E tot un obicei?' },
  { c: 'B', poza: 'arata', t: 'Poate fi lumina slabă sau poate ai nevoie de un control la ochi. Le spui părinților și mergeți la medic. Ochii care văd bine nu ne mai trag peste caiet.', s: { obiecte: cu(FACT_NOI, 'y5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și ecranele. Când ținem telefonul jos, capul se apleacă înainte și umerii se rotunjesc, uneori ore întregi. Ridicăm ecranul la nivelul ochilor și facem pauze.', s: { obiecte: cu(FACT_AFARA, 'x4', { lumina: true }) } },
  { c: 'B', q: { text: 'Care factor vine din jurul nostru?', var: ['lumina slabă', 'piciorul peste picior', 'statul pe un singur picior'], corect: 'lumina slabă', bine: 'Bravo! Lumina slabă ne face să ne aplecăm.', rau: 'Piciorul peste picior și statul pe un picior sunt obiceiuri ale noastre. Lumina slabă vine din jur.' }, s: { obiecte: FACT_AFARA } },
  { c: 'B', q: { text: 'De ce strică postura telefonul ținut jos?', var: ['capul stă aplecat mult timp', 'telefonul e prea greu', 'nu o strică'], corect: 'capul stă aplecat mult timp', bine: 'Corect! Ridicăm telefonul la nivelul ochilor.', rau: 'Telefonul ținut jos ne apleacă capul și rotunjește umerii, mult timp.' }, s: { obiecte: FACT_AFARA } },

  // Postura în bancă
  { cap: 5, c: 'B', poza: 'arata', t: 'În bancă: tălpile stau pe podea, genunchii sunt îndoiți ca un colț drept, șezutul e în fundul scaunului, iar spatele e drept și sprijinit de spătar. Antebrațele stau pe bancă, umerii sunt relaxați.', s: { obiecte: BANCA.slice(0, 5) } },
  { c: 'B', poza: 'arata', t: 'Când scriem, nu lipim pieptul de bancă. Caietul stă cam la distanța de la cot la vârful degetelor. Verifică-te chiar acum, pe scaunul tău, și potrivește-te.', s: { obiecte: BANCA } },
  { c: 'B', q: { text: 'Unde stă șezutul pe scaunul din bancă?', var: ['în fundul scaunului', 'pe marginea scaunului', 'pe un singur șold'], corect: 'în fundul scaunului', bine: 'Bravo! Așa spatele se sprijină de spătar.', rau: 'Pe marginea scaunului spatele nu are sprijin și se rotunjește. Stăm în fundul scaunului.' }, s: { obiecte: BANCA } },
  { c: 'B', q: { text: 'Scrii lipit cu pieptul de bancă. E corect?', var: ['nu, caietul stă la distanță de un antebraț', 'da, văd mai bine'], corect: 'nu, caietul stă la distanță de un antebraț', bine: 'Corect! Cam de la cot la vârful degetelor.', rau: 'Lipit de bancă, spatele se rotunjește și ochii obosesc. Caietul stă cam cât un antebraț de ochi.' }, s: { obiecte: BANCA } },

  // Acasă și toată ziua
  { cap: 6, c: 'B', poza: 'arata', t: 'Acasă, la masa de lucru, scaunul se potrivește cu masa. Dacă picioarele nu ajung la podea, punem un suport sub tălpi. Lumina vine din partea opusă mâinii cu care scriem. Ecranul stă la nivelul ochilor, iar la fiecare jumătate de oră facem o pauză de mișcare.', s: { obiecte: ACASA } },
  { c: 'B', q: { text: 'Scrii cu mâna dreaptă. Din ce parte e bine să vină lumina?', var: ['din stânga', 'din dreapta', 'din spate'], corect: 'din stânga', bine: 'Corect! Așa mâna nu-și face umbră pe caiet.', rau: 'Dacă lumina vine din dreapta, mâna dreaptă face umbră pe caiet. Pentru dreptaci, lumina vine din stânga.' }, s: { obiecte: ACASA } },
  { c: 'B', poza: 'arata', t: 'Și în activitățile de zi cu zi. La coadă stăm pe ambele picioare. Sacoșele le împărțim în ambele mâini. Ghiozdanul îl purtăm pe ambii umeri, sus pe spate, cu bretelele strânse. Dormim pe spate sau pe o parte, cu o pernă potrivită.', s: { obiecte: ZI } },
  { c: 'B', poza: 'arata', t: 'Corpul drept îl țin mușchii spatelui și ai abdomenului. Ei se întăresc prin joacă și mișcare afară, în fiecare zi, și prin exercițiile corective, pe care le învățăm în lecția următoare.', s: { obiecte: MISC_ZI } },
  { c: 'B', q: { text: 'Duci de la magazin două sacoșe. Cum e mai bine?', var: ['câte una în fiecare mână', 'amândouă într-o mână', 'una în mână, una pe umăr'], corect: 'câte una în fiecare mână', bine: 'Bravo! Greutatea împărțită ține corpul drept.', rau: 'Amândouă sacoșele într-o parte trag corpul strâmb. Câte una în fiecare mână.' }, s: { obiecte: ZI } },
  { c: 'B', q: { text: 'Ce întărește mușchii care țin corpul drept?', var: ['mișcarea zilnică', 'statul mult pe scaun', 'un pat foarte moale'], corect: 'mișcarea zilnică', bine: 'Corect! Joaca afară și exercițiile corective întăresc spatele și abdomenul.', rau: 'Statul nemișcat slăbește mușchii. Mișcarea zilnică îi întărește.' }, s: { obiecte: MISC_ZI } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum capcanele. Drept, dar țeapăn și încordat: greșit, postura corectă e relaxată. Aceeași poziție, ore întregi: și poziția corectă obosește, așa că ne mișcăm des.', s: { obiecte: cu(CAPCANE, ['k1', 'k2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Scaunul sau biroul de adult, în care cresc: mobilierul prea mare ne obligă să stăm strâmb, așa că îl potrivim acum. Ghiozdanul atârnat jos, pe șolduri, ne trage umerii înapoi. Cititul pe burtă, în pat, la lumină slabă, obosește gâtul, spatele și ochii.', s: { obiecte: cu(CAPCANE, ['k3', 'k4', 'k5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum stă un ghiozdan bine reglat?', var: ['sus pe spate, cu bretelele strânse', 'jos, pe șolduri', 'pe un singur umăr'], corect: 'sus pe spate, cu bretelele strânse', bine: 'Bravo! Ghiozdanul lipit sus pe spate nu ne trage înapoi.', rau: 'Ghiozdanul atârnat jos sau pe un umăr ne trage corpul. Îl purtăm sus pe spate, cu bretelele strânse.' }, s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'Un coleg stă drept, dar încordat ca o scândură. E corect?', var: ['nu, postura corectă e relaxată', 'da, cu cât mai țeapăn, cu atât mai bine'], corect: 'nu, postura corectă e relaxată', bine: 'Corect! Drept, dar relaxat, cu umerii jos.', rau: 'Încordarea obosește repede. Postura corectă e dreaptă, dar relaxată.' }, s: { obiecte: CAPCANE } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Aplicăm, pe o zi întreagă. Seara de dinainte, pui în ghiozdan doar ce trebuie. La școală, în bancă, tălpile pe podea. La teme, pauză la jumătate de oră. Seara, ecranul la nivelul ochilor. Și, în fiecare zi, mișcare afară.', s: { obiecte: ZIUA } },
  { c: 'C', poza: 'gandeste', t: 'Eu fac temele o oră și jumătate fără pauză, ca să termin repede.' },
  { c: 'B', poza: 'arata', t: 'Încearcă altfel: după o jumătate de oră, te ridici, te întinzi, mergi puțin prin cameră, apoi revii. Te concentrezi mai bine, iar spatele se odihnește.' },
  { c: 'B', q: { text: 'Mâine ai doar trei materii. Ce pui în ghiozdan?', var: ['doar cărțile pentru mâine', 'toate cărțile, să fie', 'nimic'], corect: 'doar cărțile pentru mâine', bine: 'Corect! Ghiozdanul ușor ajută spatele.', rau: 'Cărțile în plus fac ghiozdanul greu. Luăm doar ce trebuie a doua zi.' }, s: { obiecte: ZIUA } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Știu ce strică postura și cum stau corect peste tot: în bancă, acasă și în mișcare.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Postura: cum ne ținem corpul; din profil, urechea, umărul, șoldul, glezna pe o linie.', 'Poziții fundamentale: stând, pe genunchi, așezat, culcat (la aparate: atârnat, sprijin).', 'Pozițiile derivate: schimbăm poziția picioarelor, brațelor sau trunchiului.', 'Strică postura: mobilier nepotrivit, lumină slabă, ghiozdan pe un umăr, ecrane ținute jos.', 'Și: stat mult nemișcat, obiceiuri strâmbe, mușchi slabi, oboseală.', 'În bancă și acasă: tălpile pe podea, spatele drept, sprijinit, umerii relaxați.', 'Ridicăm cu genunchii îndoiți; pauză la jumătate de oră; mișcare zilnică.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['postură: felul în care ne ținem corpul', 'poziție fundamentală: una de bază, din care pornim', 'poziție derivată: se naște dintr-o poziție de bază', 'fandat: un pas mare înainte, genunchiul din față îndoit', 'abatere: postură care s-a îndepărtat de cea corectă', 'factor: ceva care influențează, care produce o schimbare'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Postura este felul în care ne ținem corpul. Din profil, urechea, umărul, șoldul și glezna stau pe aceeași linie; din față, umerii sunt la aceeași înălțime.',
    'Pozițiile fundamentale sunt: stând, pe genunchi, așezat, culcat; la aparate, cu profesorul, și atârnat, sprijin.',
    'Pozițiile derivate se formează din cele fundamentale, schimbând poziția picioarelor, brațelor sau trunchiului (ex.: stând depărtat, fandat, ghemuit).',
    'Factori din jur care strică postura: scaunul și masa nepotrivite, lumina slabă, ghiozdanul greu pe un umăr, ecranele ținute jos.',
    'Factori de la noi: statul mult nemișcat și aplecat, obiceiurile strâmbe (picior peste picior, pe un picior), mușchii slabi, oboseala.',
    'În bancă: tălpile pe podea, genunchii în colț drept, șezutul în fundul scaunului, spatele sprijinit, umerii relaxați.',
    'Acasă: scaun potrivit, suport sub tălpi la nevoie, lumina din partea opusă mâinii de scris, ecranul la nivelul ochilor, pauză la fiecare jumătate de oră.',
    'Ridicăm de jos cu genunchii îndoiți și spatele drept; cărăm greutatea împărțită în ambele mâini; ghiozdanul pe ambii umeri.',
  ],
  cuvinte: [
    { cuvant: 'postură', sens: 'felul în care ne ținem corpul' },
    { cuvant: 'poziție fundamentală', sens: 'poziție de bază: stând, pe genunchi, așezat, culcat' },
    { cuvant: 'poziție derivată', sens: 'poziție care se formează dintr-una fundamentală' },
    { cuvant: 'fandat', sens: 'pas mare înainte, cu genunchiul din față îndoit' },
    { cuvant: 'abatere', sens: 'postură care s-a îndepărtat de cea corectă' },
    { cuvant: 'factor', sens: 'ceva care influențează, care produce o schimbare' },
  ],
  intrebari: [
    { q: 'Numește pozițiile fundamentale ale corpului.', r: 'Stând, pe genunchi, așezat, culcat (la aparate: atârnat și sprijin).' },
    { q: 'Numește trei factori care pot strica postura.', r: 'Ghiozdanul greu pe un umăr, lumina slabă, telefonul ținut jos (sau: statul mult nemișcat, scaunul nepotrivit, mușchii slabi).' },
    { q: 'Cum stai corect în bancă?', r: 'Tălpile pe podea, șezutul în fundul scaunului, spatele drept și sprijinit, umerii relaxați.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pozițiile fundamentale: stând, pe genunchi, așezat, culcat. Postura o strică mobilierul nepotrivit, lumina slabă, ghiozdanul pe un umăr, ecranele ținute jos, statul nemișcat. Stăm drept, dar relaxat, și facem pauze.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Care este o poziție fundamentală?', null, 'culcat', ['fandat', 'ghemuit'], 'Fundamentale: stând, pe genunchi, așezat, culcat.'),
    e('Unde stau tălpile când stai în bancă?', null, 'pe podea', ['pe bara scaunului', 'încrucișate'], 'Tălpile întregi pe podea țin corpul echilibrat.'),
    e('🎒 Cum purtăm ghiozdanul?', 'Cum purtăm ghiozdanul?', 'pe ambii umeri, sus pe spate', ['pe un umăr', 'jos, pe șolduri'], 'Pe ambii umeri, cu bretelele strânse.'),
    e('Unde ținem ecranul tabletei?', null, 'la nivelul ochilor', ['pe genunchi', 'pe burtă, culcați'], 'Ecranul ținut jos apleacă tot capul.'),
    // mediu
    e('Stând pe vârfuri este o poziție...', null, 'derivată, din stând', ['fundamentală', 'derivată, din culcat'], 'Pornim din stând și ne ridicăm pe vârfuri.'),
    e('Din față, la o postură corectă, umerii sunt...', null, 'la aceeași înălțime', ['unul mai sus', 'aduși înainte'], 'Din față, umerii și șoldurile sunt la aceeași înălțime.'),
    e('Picioarele nu ajung la podea la birou. Ce faci?', null, 'pun un suport sub tălpi', ['le las să atârne', 'stau pe marginea scaunului'], 'Un suport sub tălpi ne ajută să stăm drept.'),
    e('Cât de des facem o pauză de mișcare la teme?', null, 'la fiecare jumătate de oră', ['o dată pe zi', 'niciodată'], 'Statul mult nemișcat obosește spatele.'),
    e('Cu ce ridicăm o cutie de pe jos?', null, 'cu genunchii îndoiți, spatele drept', ['cu spatele aplecat', 'cu o mână, smucit'], 'Picioarele fac efortul, iar spatele rămâne drept.'),
    // de gândire
    e('Care factor strică postura și vine de la noi, nu din jur?', null, 'piciorul peste picior, mult timp', ['lumina slabă', 'scaunul prea înalt'], 'Lumina și scaunul vin din jur. Obiceiurile, ca piciorul peste picior, vin de la noi.'),
    e('De ce e o capcană să stăm într-o poziție corectă ore întregi?', null, 'și ea obosește corpul', ['nu e o capcană', 'ne face prea înalți'], 'Corpul are nevoie de mișcare. Schimbăm poziția și facem pauze.'),
    e('Te apleci mult ca să vezi literele, deși lumina e bună. Ce faci?', null, 'le spun părinților: control la ochi', ['mă apropii și mai mult', 'nu fac nimic'], 'Poate ai nevoie de un control la ochi. Ochii care văd bine nu ne trag peste caiet.'),
    e('Cine poate spune sigur dacă un copil are scolioză?', null, 'medicul', ['un coleg', 'antrenorul de fotbal'], 'Abaterile le recunoaște și le tratează medicul.'),
  ];
}
