// Educație fizică, clasa a IV-a (varianta Aprofundată): de ce contează postura; pozițiile fundamentale (stând, pe
// genunchi, așezat, culcat; atârnat și sprijin la aparate) și cele derivate; postura corectă în stând și în mișcare
// (mers, alergare, ridicarea unui obiect); factorii care pot genera abateri: din jurul nostru (mobilier, lumină,
// ghiozdan, ecrane) și de la noi (obiceiuri, mușchi slabi, oboseală, vederea); postura în bancă și la masa de lucru de
// acasă; exersăm: verificarea pe scaun, factori și poziții; capcane (țeapăn și încordat, aceeași poziție ore întregi,
// mobilierul prea mare, ghiozdanul jos, cititul pe burtă); aplicăm: o zi întreagă cu postură corectă. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-postura-factori-complet', baza: 'cl4-sport-postura-factori', titlu: 'Ce ne strică postura? Postura corectă în bancă, acasă și în mișcare', icon: '🪑', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-educatie-fizica-postura-factori'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 130, m = 70) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const rnd = (items, y = 130, m = 70) => items.map(([k, e, l], i) => ob(k, e, l, Math.round((624 * (i + 1)) / (items.length + 1)), y, m));

const START = [ob('s1', '🧍', null, 200, 130, 100), ob('s2', '🪑', null, 420, 130, 100), et('s3', 'Postura corectă, toată ziua', 312, 280, '#fde68a', 26)];
const ABATERI = coloanaCuv([['b1', 'spatele rotund, umerii înainte'], ['b2', 'spatele prea scobit'], ['b3', 'un umăr mai sus, spatele strâmb']], 90, { m: 21, bg: '#fecdd3' }, 75);
const FOLOS = rnd([['u1', '🫁', 'respirăm mai ușor'], ['u2', '🔋', 'obosim mai greu'], ['u3', '🦴', 'coloana crește sănătoasă']], 140, 76);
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
  ob('m1', '🚶', 'mersul', 110, 90, 70), ob('m2', '🏃', 'alergarea', 312, 90, 70), ob('m3', '📦', 'ridicarea', 514, 90, 70),
  et('m4', 'privirea înainte', 110, 200, '#ffffff', 17), et('m5', 'brațe alternativ', 110, 250, '#ffffff', 17),
  et('m6', 'trunchi ușor înainte', 312, 200, '#ffffff', 17), et('m7', 'umeri relaxați', 312, 250, '#ffffff', 17),
  et('m8', 'genunchii îndoiți', 514, 200, '#ffffff', 17), et('m9', 'spatele drept', 514, 250, '#ffffff', 17), et('m10', 'obiectul aproape', 514, 300, '#ffffff', 17),
];
const FACT_AFARA = [et('x0', 'DIN JURUL NOSTRU', 312, 40, '#fecdd3', 22), ...coloanaCuv([['x1', '📏 scaun sau masă nepotrivite'], ['x2', '💡 lumină slabă'], ['x3', '🎒 ghiozdan greu, pe un umăr'], ['x4', '📱 telefon și tabletă ținute jos']], 105, { m: 20, bg: '#ffffff' }, 62)];
const FACT_NOI = [et('y0', 'DE LA NOI', 312, 40, '#fecdd3', 22), ...coloanaCuv([['y1', '🪑 stat mult nemișcat, aplecat'], ['y2', '🦵 picior peste picior, pe un picior'], ['y3', '💪 mușchi slabi, fără mișcare'], ['y4', '😴 oboseală, somn puțin'], ['y5', '👓 ne aplecăm ca să vedem']], 100, { m: 20, bg: '#ffffff' }, 58)];
const BANCA = coloanaCuv([['b1', 'tălpile pe podea'], ['b2', 'genunchii îndoiți ca un colț drept'], ['b3', 'șezutul în fundul scaunului'], ['b4', 'spatele drept, sprijinit'], ['b5', 'antebrațele pe bancă, umerii relaxați'], ['b6', 'caietul: cât de la cot la vârful degetelor']], 40, { m: 20, bg: '#bbf7d0' }, 58);
const ACASA = coloanaCuv([['h1', 'scaunul potrivit cu masa'], ['h2', 'picioarele nu ajung? un suport sub tălpi'], ['h3', 'lumina din partea opusă mâinii de scris'], ['h4', 'ecranul la nivelul ochilor'], ['h5', 'pauză de mișcare la fiecare jumătate de oră']], 50, { m: 20, bg: '#bfdbfe' }, 62);
const SORT = [et('o1', 'STRICĂ POSTURA', 160, 50, '#fecdd3', 22), et('o2', 'AJUTĂ POSTURA', 464, 50, '#bbf7d0', 22)];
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut ai învățat pozițiile de bază și abaterile de la postura corectă. Azi aflăm ce le provoacă și cum ne ținem corect toată ziua: în bancă, acasă și în mișcare.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Îți amintești abaterile? Spatele rotund, cu umerii aduși înainte. Spatele prea scobit. Un umăr mai sus decât celălalt, cu spatele strâmb. Ele apar încet, când corpul se obișnuiește să stea greșit.', s: { obiecte: ABATERI } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă nu mă doare nimic, de ce contează cum stau?' },
  { c: 'B', poza: 'arata', t: 'Pentru că acum crești. Cu o postură bună respiri mai ușor, obosești mai greu, iar coloana crește sănătoasă. Obiceiurile de acum rămân și când vei fi mare.', s: { obiecte: FOLOS } },
  { c: 'B', q: { text: 'Cum apar abaterile de la postura corectă?', var: ['încet, din obiceiuri greșite', 'într-o singură zi', 'doar de la sport'], corect: 'încet, din obiceiuri greșite', bine: 'Corect! Corpul se obișnuiește încet cu pozițiile în care stăm des.', rau: 'Abaterile nu apar într-o zi și nici de la sport. Apar încet, din obiceiuri greșite.' }, s: { obiecte: ABATERI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Postura este felul în care ne ținem corpul. Pozițiile fundamentale sunt: stând, pe genunchi, așezat și culcat. La aparate, cu profesorul, mai folosim atârnat și sprijin.', s: { obiecte: FUND } },
  { c: 'B', poza: 'arata', t: 'Din ele se nasc pozițiile derivate: schimbăm poziția picioarelor, a brațelor sau a trunchiului. Din stând: stând depărtat, pe vârfuri, fandat, ghemuit. Din pe genunchi: pe un genunchi. Din așezat: depărtat sau cu genunchii la piept. Din culcat: pe spate, pe burtă, pe o parte.', s: { obiecte: DERIV } },
  { c: 'B', q: { text: 'Din ce poziție fundamentală provine fandatul?', var: ['stând', 'culcat', 'pe genunchi'], corect: 'stând', bine: 'Bravo! Din stând facem un pas mare înainte și îndoim genunchiul din față.', rau: 'Fandatul pornește din stând: un pas mare înainte, cu genunchiul din față îndoit.' }, s: { obiecte: DERIV } },
  { c: 'B', poza: 'arata', t: 'Ridică-te și încearcă: stai pe ambele tălpi, cu genunchii întinși, dar relaxați. Trage ușor abdomenul. Umerii coboară și merg ușor înapoi. Capul e drept, iar privirea, înainte. Aceasta e postura corectă în stând.', s: { obiecte: STAND } },
  { c: 'B', poza: 'arata', t: 'Și în mișcare. La mers, privirea e înainte, iar brațele se mișcă alternativ cu picioarele. La alergare, trunchiul se înclină puțin înainte, cu umerii relaxați. Când ridicăm ceva de jos, îndoim genunchii, ținem spatele drept și obiectul aproape de corp.', s: { obiecte: MISCARE } },
  { c: 'B', q: { text: 'Cum ridici corect o cutie de pe jos?', var: ['îndoi genunchii, spatele drept', 'mă aplec cu genunchii întinși', 'o trag smucit cu o mână'], corect: 'îndoi genunchii, spatele drept', bine: 'Corect! Picioarele fac efortul, iar spatele e ferit.', rau: 'Aplecat cu genunchii întinși, tot efortul cade pe spate. Îndoim genunchii și ținem spatele drept.' }, s: { obiecte: MISCARE } },
  { c: 'B', poza: 'arata', t: 'Acum, factorii care strică postura. Unii vin din jurul nostru: scaunul sau masa nepotrivite, lumina slabă, ghiozdanul greu purtat pe un umăr, telefonul și tableta ținute jos, care ne apleacă tot capul.', s: { obiecte: FACT_AFARA } },
  { c: 'B', poza: 'arata', t: 'Alții vin de la noi: statul mult nemișcat și aplecat, obiceiuri ca piciorul peste picior sau sprijinul pe un singur picior, mușchii slabi când ne mișcăm puțin, oboseala. Iar dacă ne aplecăm mult ca să vedem, poate ne trebuie un control la ochi.', s: { obiecte: FACT_NOI } },
  { c: 'B', q: { text: 'Te apleci foarte mult peste caiet ca să vezi literele. Ce poate fi?', var: ['poate ai nevoie de un control la ochi', 'așa se scrie corect', 'caietul e prea nou'], corect: 'poate ai nevoie de un control la ochi', bine: 'Bravo! Le spui părinților și mergeți la medicul de ochi. Verifici și lumina.', rau: 'Aplecatul nu e corect. Poate e lumina slabă sau poate ai nevoie de un control la ochi.' }, s: { obiecte: FACT_NOI } },
  { c: 'B', poza: 'arata', t: 'În bancă: tălpile stau pe podea, genunchii sunt îndoiți ca un colț drept, șezutul e în fundul scaunului, iar spatele e drept și sprijinit. Antebrațele stau pe bancă, umerii sunt relaxați. Caietul e cam la distanța de la cot la vârful degetelor.', s: { obiecte: BANCA } },
  { c: 'B', poza: 'arata', t: 'Acasă, la masa de lucru, scaunul se potrivește cu masa. Dacă picioarele nu ajung la podea, punem un suport sub tălpi. Lumina vine din partea opusă mâinii cu care scriem. Ecranul stă la nivelul ochilor, iar la fiecare jumătate de oră facem o pauză de mișcare.', s: { obiecte: ACASA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să te verifici chiar acum, pe scaunul tău. Tălpile sunt pe podea? Șezutul e în fundul scaunului? Spatele e drept? Umerii sunt relaxați? Dacă nu, potrivește-te acum.', s: { obiecte: BANCA } },
  { c: 'B', q: { text: 'Scrii cu mâna dreaptă. Din ce parte e bine să vină lumina?', var: ['din stânga', 'din dreapta', 'din spate'], corect: 'din stânga', bine: 'Corect! Așa mâna nu-și face umbră pe caiet.', rau: 'Dacă lumina vine din dreapta, mâna dreaptă face umbră pe caiet. Pentru dreptaci, lumina vine din stânga.' }, s: { obiecte: ACASA } },
  { c: 'B', q: { text: 'Strică sau ajută postura: pauza de mișcare la teme?', var: ['ajută', 'strică'], corect: 'ajută', bine: 'Bravo! Pauza odihnește spatele și îl pune din nou în mișcare.', rau: 'Pauza ne ridică de pe scaun și odihnește spatele. Ea ajută postura.' }, s: { obiecte: [...SORT, et('o3', 'pauza de mișcare', 312, 180, '#ffffff', 22)] } },
  { c: 'B', q: { text: 'Strică sau ajută postura: tableta ținută pe genunchi o oră?', var: ['strică', 'ajută'], corect: 'strică', bine: 'Corect! Capul stă aplecat tot timpul, iar umerii se rotunjesc.', rau: 'Cu tableta pe genunchi, capul stă aplecat mult timp. Asta strică postura.' }, s: { obiecte: [...SORT, et('o3', 'tableta pe genunchi, o oră', 312, 180, '#ffffff', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Iar culcat pe burtă, cu capul ridicat, e tot o poziție derivată?' },
  { c: 'B', poza: 'arata', t: 'Da, la ora de sport o folosim pentru exerciții scurte. Dar cititul pe burtă ore întregi, cu capul ridicat, obosește gâtul și spatele. Citim la masă sau așezați comod, cu spatele sprijinit.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele. Prima: drept, dar țeapăn și încordat. Postura corectă e dreaptă, dar relaxată. A doua: aceeași poziție, ore întregi. Chiar și poziția corectă obosește, așa că ne mișcăm des.', s: { obiecte: cu(CAPCANE, ['k1', 'k2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: scaunul sau biroul de adult, în care cresc. Mobilierul prea mare ne obligă să stăm strâmb. Îl potrivim acum, cu un suport sau o pernă tare. A patra: ghiozdanul atârnat jos, pe șolduri, cu bretelele lungi. El trage umerii înapoi și scobește spatele.', s: { obiecte: cu(CAPCANE, ['k3', 'k4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A cincea: cititul pe burtă, în pat, la lumină slabă. Ne apleacă, ne obosește ochii și gâtul.', s: { obiecte: cu(CAPCANE, 'k5', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum stă un ghiozdan bine reglat?', var: ['sus pe spate, cu bretelele strânse', 'jos, pe șolduri', 'pe un singur umăr'], corect: 'sus pe spate, cu bretelele strânse', bine: 'Bravo! Ghiozdanul lipit sus pe spate nu ne trage înapoi.', rau: 'Ghiozdanul atârnat jos sau pe un umăr ne trage corpul. Îl purtăm sus pe spate, cu bretelele strânse.' }, s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'Un coleg stă drept, dar încordat ca o scândură. E corect?', var: ['nu, postura corectă e relaxată', 'da, cu cât mai țeapăn, cu atât mai bine'], corect: 'nu, postura corectă e relaxată', bine: 'Corect! Drept, dar relaxat, cu umerii jos.', rau: 'Încordarea obosește repede. Postura corectă e dreaptă, dar relaxată.' }, s: { obiecte: CAPCANE } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm! Hai să trecem printr-o zi întreagă. Seara de dinainte, pui în ghiozdan doar cărțile și caietele de care ai nevoie a doua zi. Un ghiozdan mai ușor înseamnă un spate mai liniștit.', s: { obiecte: ZIUA.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'La școală, în bancă: tălpile pe podea, spatele sprijinit. Acasă, la teme, pauză de mișcare la fiecare jumătate de oră. Seara, ecranul la nivelul ochilor. Și, în fiecare zi, mișcare afară.', s: { obiecte: ZIUA } },
  { c: 'C', poza: 'gandeste', t: 'Eu fac temele o oră și jumătate fără pauză, ca să termin repede.' },
  { c: 'B', poza: 'arata', t: 'Încearcă altfel: după o jumătate de oră, te ridici, te întinzi, mergi puțin prin cameră, apoi revii. Te concentrezi mai bine, iar spatele se odihnește.' },
  { c: 'B', q: { text: 'Faci teme de o jumătate de oră. Ce faci acum?', var: ['mă ridic și mă mișc puțin', 'mă aplec mai tare', 'mai stau o oră nemișcat'], corect: 'mă ridic și mă mișc puțin', bine: 'Bravo! O pauză scurtă cu mișcare odihnește spatele.', rau: 'Statul mult nemișcat obosește spatele. Ne ridicăm și ne mișcăm puțin.' }, s: { obiecte: ZIUA } },
  { c: 'B', q: { text: 'Mâine ai doar trei ore. Ce pui în ghiozdan?', var: ['doar cărțile pentru mâine', 'toate cărțile, să fie', 'nimic'], corect: 'doar cărțile pentru mâine', bine: 'Corect! Ghiozdanul ușor ajută spatele.', rau: 'Cărțile în plus fac ghiozdanul greu. Luăm doar ce trebuie a doua zi.' }, s: { obiecte: ZIUA } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: cunoaștem pozițiile corpului, știm ce strică postura și stăm corect, drept și relaxat, în bancă, acasă și în mișcare.', s: { obiecte: [], card: { titlu: '⭐ Postura corectă', randuri: ['Poziții fundamentale: stând, pe genunchi, așezat, culcat; derivatele vin din ele.', 'Strică postura: mobilier nepotrivit, lumină slabă, ghiozdan pe un umăr, ecrane ținute jos.', 'Și: stat mult nemișcat, obiceiuri strâmbe, mușchi slabi.', 'În bancă și acasă: tălpile pe podea, spatele drept, sprijinit, umerii relaxați.', 'Ridicăm de jos cu genunchii îndoiți; pauză la jumătate de oră; mișcare zilnică.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pozițiile fundamentale: stând, pe genunchi, așezat, culcat. Postura o strică mobilierul nepotrivit, lumina slabă, ghiozdanul pe un umăr, ecranele ținute jos, statul nemișcat. Stăm drept, dar relaxat, și facem pauze.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care este o poziție fundamentală?', null, 'culcat', ['fandat', 'ghemuit'], 'Fundamentale: stând, pe genunchi, așezat, culcat.'),
    b('Unde stau tălpile când stai în bancă?', null, 'pe podea', ['pe bara scaunului', 'încrucișate'], 'Tălpile întregi pe podea țin corpul echilibrat.'),
    b('🎒 Cum purtăm ghiozdanul?', 'Cum purtăm ghiozdanul?', 'pe ambii umeri, sus pe spate', ['pe un umăr', 'jos, pe șolduri'], 'Pe ambii umeri, cu bretelele strânse.'),
    // mediu
    e('Stând pe vârfuri este o poziție...', null, 'derivată, din stând', ['fundamentală', 'derivată, din culcat'], 'Pornim din stând și ne ridicăm pe vârfuri.'),
    e('Picioarele nu ajung la podea la birou. Ce faci?', null, 'pun un suport sub tălpi', ['le las să atârne', 'stau pe marginea scaunului'], 'Un suport sub tălpi ne ajută să stăm drept.'),
    e('Unde ținem ecranul tabletei?', null, 'la nivelul ochilor', ['pe genunchi', 'pe burtă, culcați'], 'Ecranul ținut jos apleacă tot capul.'),
    // de gândire
    e('De ce e o capcană să stăm într-o poziție corectă ore întregi?', null, 'și ea obosește corpul', ['nu e o capcană', 'ne face prea înalți'], 'Corpul are nevoie de mișcare. Schimbăm poziția și facem pauze.'),
    e('Care factor strică postura și vine de la noi, nu din jur?', null, 'piciorul peste picior, mult timp', ['lumina slabă', 'scaunul prea înalt'], 'Lumina și scaunul vin din jur. Obiceiurile, ca piciorul peste picior, vin de la noi.'),
  ];
}
