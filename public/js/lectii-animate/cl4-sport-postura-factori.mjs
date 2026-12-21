// Educație fizică, clasa a IV-a: Postura corectă — pozițiile fundamentale și derivate, postura în stând și în mișcare
// (mersul, ridicarea unui obiect de jos), factorii care strică postura (statul nemișcat, mobilierul nepotrivit, lumina,
// ghiozdanul, ecranele, mușchii slabi, obiceiurile) și postura în bancă, la masa de lucru de acasă și în activitățile
// de zi cu zi. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-postura-factori', titlu: 'Ce ne strică postura? Postura corectă în bancă, acasă și în mișcare', icon: '🪑', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-educatie-fizica-postura-factori'] };
export const CAPITOLE = ['Pornim', 'Pozițiile corpului', 'Ce strică postura', 'În bancă și acasă', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 130, m = 70) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const rnd = (items, y = 130, m = 70) => items.map(([k, e, l], i) => ob(k, e, l, Math.round((624 * (i + 1)) / (items.length + 1)), y, m));

const START = [ob('s1', '🧍', null, 200, 130, 100), ob('s2', '🪑', null, 420, 130, 100), et('s3', 'Postura corectă, toată ziua', 312, 280, '#fde68a', 26)];
const FUND = [
  et('f0', 'POZIȚIILE FUNDAMENTALE', 312, 40, '#bbf7d0', 22),
  ...rnd([['f1', '🧍', 'stând'], ['f2', '🧎', 'pe genunchi'], ['f3', '🧘', 'așezat'], ['f4', '🛌', 'culcat']], 140, 64),
  et('f5', 'la aparate, cu profesorul: atârnat și sprijin', 312, 300, '#ffffff', 19),
];
const DERIV = [
  et('g0', 'POZIȚII DERIVATE', 312, 40, '#bfdbfe', 22),
  et('g1', 'schimbăm poziția picioarelor, brațelor sau trunchiului', 312, 95, '#ffffff', 17),
  ...coloanaCuv([['g2', 'stând depărtat · stând pe vârfuri'], ['g3', 'fandat · ghemuit'], ['g4', 'pe un genunchi · așezat depărtat'], ['g5', 'culcat pe spate · pe burtă · pe o parte']], 160, { m: 20, bg: '#bfdbfe' }, 55),
];
const STAND = coloanaCuv([['a1', 'capul drept, privirea înainte'], ['a2', 'umerii jos, ușor trași înapoi'], ['a3', 'abdomenul ușor tras'], ['a4', 'genunchii întinși, dar relaxați'], ['a5', 'greutatea pe ambele tălpi']], 60, { m: 21, bg: '#bbf7d0' }, 60);
const MISCARE = [
  ob('m1', '🚶', 'mersul', 160, 100, 80), ob('m2', '🎒', 'ridicarea de jos', 464, 100, 80),
  et('m3', 'privirea înainte', 160, 200, '#ffffff', 19), et('m4', 'brațele, alternativ', 160, 255, '#ffffff', 19),
  et('m5', 'îndoim genunchii', 464, 200, '#ffffff', 19), et('m6', 'spatele drept', 464, 255, '#ffffff', 19), et('m7', 'obiectul, aproape de corp', 464, 310, '#ffffff', 19),
];
const FACTORI = coloanaCuv([['x1', '🪑 stat mult nemișcat, aplecat'], ['x2', '📏 scaun sau masă nepotrivite'], ['x3', '💡 lumină slabă'], ['x4', '🎒 ghiozdan greu, pe un umăr'], ['x5', '📱 telefonul ținut jos'], ['x6', '💪 mușchi slabi, fără mișcare']], 40, { m: 20, bg: '#fecdd3' }, 58);
const OBICEIURI = [ob('o1', '🦵', 'picior peste picior', 110, 120, 70), ob('o2', '🧍', 'pe un singur picior', 312, 120, 70), ob('o3', '📖', 'citit pe burtă', 514, 120, 70), et('o4', 'corpul se obișnuiește strâmb', 312, 270, '#fecdd3', 22)];
const BANCA = coloanaCuv([['b1', 'tălpile pe podea'], ['b2', 'genunchii îndoiți ca un colț drept'], ['b3', 'șezutul în fundul scaunului'], ['b4', 'spatele drept, sprijinit'], ['b5', 'antebrațele pe bancă, umerii relaxați'], ['b6', 'caietul: cât de la cot la vârful degetelor']], 40, { m: 20, bg: '#bbf7d0' }, 58);
const ACASA = coloanaCuv([['h1', 'scaunul potrivit cu masa'], ['h2', 'picioarele nu ajung? un suport sub tălpi'], ['h3', 'lumina din partea opusă mâinii de scris'], ['h4', 'ecranul la nivelul ochilor'], ['h5', 'pauză de mișcare la fiecare jumătate de oră']], 50, { m: 20, bg: '#bfdbfe' }, 62);
const ZI = rnd([['z1', '🧍', 'pe ambele picioare'], ['z2', '🛍️', 'în ambele mâini'], ['z3', '🎒', 'pe ambii umeri'], ['z4', '🛏️', 'pe spate sau pe o parte']], 140, 64);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut ai învățat pozițiile de bază și abaterile de la postura corectă. Azi aflăm ce ne strică postura și cum stăm corect în bancă, la masa de acasă și în mișcare.', s: { obiecte: START } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Postura este felul în care ne ținem corpul. Pozițiile fundamentale sunt: stând, pe genunchi, așezat și culcat. La aparate, cu profesorul, mai folosim atârnat și sprijin.', s: { obiecte: FUND } },
  { c: 'B', poza: 'arata', t: 'Din ele se nasc pozițiile derivate: pornim de la o poziție de bază și schimbăm poziția picioarelor, a brațelor sau a trunchiului. De exemplu: stând depărtat, stând pe vârfuri, fandat, ghemuit sau așezat depărtat.', s: { obiecte: DERIV } },
  { c: 'B', q: { text: 'Din ce poziție fundamentală provine poziția stând pe vârfuri?', var: ['stând', 'culcat', 'așezat'], corect: 'stând', bine: 'Corect! Pornim din stând și ne ridicăm pe vârfuri.', rau: 'Stând pe vârfuri pornește din poziția stând: doar ne ridicăm pe vârfuri.' }, s: { obiecte: DERIV } },
  { c: 'B', poza: 'arata', t: 'Ridică-te și încearcă: stai pe ambele tălpi, cu genunchii întinși, dar relaxați. Trage ușor abdomenul. Umerii coboară și merg ușor înapoi. Capul e drept, iar privirea, înainte. Aceasta e postura corectă în stând.', s: { obiecte: STAND } },
  { c: 'B', poza: 'arata', t: 'Postura contează și în mișcare. La mers, privirea e înainte, iar brațele se mișcă alternativ cu picioarele. Când ridicăm ceva de jos, îndoim genunchii, ținem spatele drept și obiectul aproape de corp.', s: { obiecte: MISCARE } },
  { c: 'B', q: { text: 'Cum ridici corect ghiozdanul de pe jos?', var: ['îndoi genunchii, spatele drept', 'mă aplec cu genunchii întinși', 'îl smulg cu o mână'], corect: 'îndoi genunchii, spatele drept', bine: 'Bravo! Așa lucrează picioarele, iar spatele e ferit.', rau: 'Aplecat cu genunchii întinși, tot efortul cade pe spate. Îndoim genunchii și ținem spatele drept.' }, s: { obiecte: MISCARE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ce ne strică postura? Statul mult nemișcat și aplecat, scaunul sau masa nepotrivite, lumina slabă, ghiozdanul greu purtat pe un umăr, telefonul ținut jos și mușchii slabi, când ne mișcăm prea puțin.', s: { obiecte: FACTORI } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă stau picior peste picior? Mie așa îmi place.' },
  { c: 'B', poza: 'arata', t: 'Puțin timp nu e o problemă. Dar statul mult picior peste picior, sprijinit pe un singur picior sau cititul culcat pe burtă sunt obiceiuri care obișnuiesc corpul să stea strâmb. Schimbăm des poziția.', s: { obiecte: OBICEIURI } },
  { c: 'B', q: { text: 'Care dintre acestea poate strica postura?', var: ['ghiozdanul greu pe un umăr', 'mișcarea zilnică', 'pauzele de la teme'], corect: 'ghiozdanul greu pe un umăr', bine: 'Corect! Ghiozdanul pe un umăr trage corpul într-o parte.', rau: 'Mișcarea și pauzele ne ajută. Ghiozdanul greu pe un umăr trage corpul într-o parte.' }, s: { obiecte: FACTORI } },
  { c: 'B', poza: 'arata', t: 'Și ecranele! Când ținem telefonul jos, capul se apleacă și umerii se rotunjesc. Ridicăm telefonul la nivelul ochilor și facem pauze.', s: { obiecte: cu(FACTORI, 'x5', { lumina: true }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'În bancă: tălpile stau pe podea, genunchii sunt îndoiți ca un colț drept, șezutul e în fundul scaunului, iar spatele e drept și sprijinit. Antebrațele stau pe bancă, umerii sunt relaxați. Caietul e cam la distanța de la cot la vârful degetelor.', s: { obiecte: BANCA } },
  { c: 'B', q: { text: 'Unde stau tălpile când scrii în bancă?', var: ['pe podea, întregi', 'încrucișate sub scaun', 'pe bara scaunului'], corect: 'pe podea, întregi', bine: 'Bravo! Tălpile pe podea țin corpul echilibrat.', rau: 'Picioarele încrucișate răsucesc corpul. Tălpile stau întregi pe podea.' }, s: { obiecte: BANCA } },
  { c: 'B', poza: 'arata', t: 'Acasă, la masa de lucru, scaunul se potrivește cu masa. Dacă picioarele nu ajung la podea, punem un suport sub tălpi. Lumina vine din partea opusă mâinii cu care scriem. Ecranul stă la nivelul ochilor, iar la fiecare jumătate de oră facem o pauză de mișcare.', s: { obiecte: ACASA } },
  { c: 'B', q: { text: 'Picioarele tale nu ajung la podea când stai la birou. Ce faci?', var: ['pun un suport sub tălpi', 'le las să atârne', 'stau pe marginea scaunului'], corect: 'pun un suport sub tălpi', bine: 'Corect! O cutie sau un taburet mic sub tălpi și stai drept.', rau: 'Picioarele care atârnă ne trag spre marginea scaunului. Punem un suport sub tălpi.' }, s: { obiecte: ACASA } },
  { c: 'B', poza: 'arata', t: 'Și în activitățile de zi cu zi. La coadă stăm pe ambele picioare. Sacoșele le împărțim în ambele mâini. Ghiozdanul îl purtăm pe ambii umeri, sus pe spate. Dormim pe spate sau pe o parte.', s: { obiecte: ZI } },
  { c: 'C', poza: 'bucuros', t: 'Deci postura corectă nu e doar la sport. E în bancă, acasă și pe stradă!' },
  { c: 'B', poza: 'arata', t: 'Exact! Iar corpul drept îl țin mușchii spatelui și ai abdomenului. Ei se întăresc prin mișcare zilnică și prin exercițiile corective din lecția următoare.' },
  { c: 'B', q: { text: 'Ce ne ajută să ținem corpul drept?', var: ['mușchii puternici, prin mișcare', 'un scaun foarte moale', 'statul nemișcat'], corect: 'mușchii puternici, prin mișcare', bine: 'Bravo! Mișcarea zilnică întărește spatele și abdomenul.', rau: 'Statul nemișcat slăbește mușchii. Mușchii puternici, întăriți prin mișcare, țin corpul drept.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: cunoaștem pozițiile corpului, ne ferim de ce strică postura și stăm corect în bancă, acasă și în mișcare.', s: { obiecte: [], card: { titlu: '⭐ Postura corectă', randuri: ['Poziții fundamentale: stând, pe genunchi, așezat, culcat.', 'Strică postura: stat aplecat, ghiozdan pe un umăr, ecrane ținute jos.', 'În bancă: tălpile pe podea, spatele drept, umerii relaxați.', 'Acasă: scaun potrivit, lumină bună, pauză la jumătate de oră.', 'Ridicăm de jos cu genunchii îndoiți și spatele drept.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pozițiile fundamentale sunt stând, pe genunchi, așezat și culcat. Postura o strică statul aplecat, mobilierul nepotrivit, ghiozdanul pe un umăr și ecranele ținute jos. În bancă: tălpile pe podea, spatele drept, umerii relaxați.' });
  return [
    e('Care este o poziție fundamentală?', null, 'pe genunchi', ['fandat', 'stând pe vârfuri']),
    e('Fandat este o poziție...', null, 'derivată', ['fundamentală', 'greșită']),
    e('📱 Unde ținem telefonul ca să nu ne aplecăm capul?', 'Unde ținem telefonul ca să nu ne aplecăm capul?', 'la nivelul ochilor', ['pe genunchi', 'pe burtă']),
    e('Cât de des facem o pauză de mișcare la teme?', null, 'la fiecare jumătate de oră', ['o dată pe zi', 'niciodată']),
    e('Cum purtăm ghiozdanul?', null, 'pe ambii umeri, sus pe spate', ['pe un umăr', 'jos, pe șolduri']),
    e('Scrii cu mâna dreaptă. Din ce parte e bine să vină lumina?', null, 'din stânga', ['din dreapta', 'din spate']),
    e('Cu ce ridicăm o cutie de pe jos?', null, 'cu genunchii îndoiți, spatele drept', ['cu spatele aplecat', 'cu o singură mână, smucit']),
  ];
}
