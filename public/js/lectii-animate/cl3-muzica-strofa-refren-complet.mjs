// Muzică și mișcare, clasa a III-a (varianta Completă): Strofa și refrenul – versul (un rând), strofa (grup de versuri,
// aceeași melodie, cuvinte noi), refrenul (aceleași cuvinte și aceeași melodie, de fiecare dată); rima; harta cântecului
// cu introducere, refren repetat la final și încheiere (I, S, R, S, R, R, Î); cântăm pe roluri (solist pe strofă, toată
// clasa pe refren) și cu mișcare; refrenul în colinde („Florile dalbe”, „Leru-i ler”); capcane: silabele cu vocale rostite
// împreună (ploa-ia, soa-re-le), versul nou cu prea puține silabe, sensul și rima; aplicăm: o strofă nouă de câte șapte
// silabe. Cântec original: „Ploaia de vară”, de Noti. Profesor: Noti.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-muzica-strofa-refren-complet', baza: 'cl3-muzica-strofa-refren', titlu: 'Harta cântecului: strofe, refren și o strofă nouă', icon: '🗺️', clasa: 3, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['3-muzica-strofa-refren'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const STROFA = '#fde68a';
const REFREN = '#bfdbfe';
const INTRO = '#bbf7d0';
const NOU = '#fecdd3';
const vers = (k, w, y, bg, m = 24, l) => ({ k, w, box: true, bg, m, x: 312, y, ...(l ? { l } : {}) });
// Harta: un șir de căsuțe colorate (I = introducerea, S = strofa, R = refrenul, Î = încheierea).
const CUL = { I: INTRO, S: STROFA, R: REFREN, Î: INTRO };
const harta = (sir, y = 300, lum = []) => sir.map((t, i) => ({ k: `h${i}`, w: t, box: true, m: 26, bg: CUL[t], x: Math.round((624 * (i + 1)) / (sir.length + 1)), y, ...(lum.includes(i) ? { lumina: true } : {}) }));
const LEGENDA = { k: 'leg', w: 'I: introducere · S: strofă · R: refren · Î: încheiere', m: 17, c: '#ffffff', x: 312, y: 370 };

// „Ploaia de vară” (versuri originale): două strofe de câte două versuri a câte șapte silabe și un refren.
const S1 = [vers('s1a', 'Vine ploaia peste sat,', 60, STROFA), vers('s1b', 'Iarba verde s-a udat.', 115, STROFA)];
const S2 = [vers('s1a', 'Ciuperci mici au răsărit,', 60, STROFA), vers('s1b', 'Melcul iese fericit.', 115, STROFA)];
const R = [vers('ra', 'Pic, pic, pac, o ploaie lină', 185, REFREN), vers('rb', 'Udă florile-n grădină!', 240, REFREN)];
// Silabele, pe coloane: strofa întâi deasupra, strofa a doua dedesubt (aceleași note pentru aceeași coloană).
const SIL1 = ['Vi', 'ne', 'ploa', 'ia', 'pes', 'te', 'sat'];
const SIL2 = ['Ciu', 'perci', 'mici', 'au', 'ră', 'să', 'rit'];
const coloane = (sil, y, c, pref) => sil.map((w, i) => ({ k: `${pref}${i}`, w, m: 24, c, x: 78 * (i + 1), y }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi cercetăm din ce este făcut un cântec: versuri, strofe și refren. Desenăm harta lui, cântăm pe roluri și scriem o strofă nouă.', s: { obiecte: rand([['mic', '🎤', ''], ['har', '🗺️', ''], ['cr', '✏️', '']], 160, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Un cântec este construit, ca o casă?' },
  { c: 'B', poza: 'bucuros', t: 'Chiar așa! Casa are etaje și camere, iar cântecul are părți care se repetă sau se schimbă. Cine cunoaște părțile unui cântec îl învață mult mai ușor.', s: { obiecte: [{ k: 'casa', e: '🏠', m: 120, x: 312, y: 170 }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă cântecul meu nou, Ploaia de vară. Prima strofă: Vine ploaia peste sat, iarba verde s-a udat. Apoi refrenul: Pic, pic, pac, o ploaie lină udă florile-n grădină!', s: { obiecte: [...S1, ...R, { k: 'nor', e: '🌧️', m: 60, x: 570, y: 330 }] } },
  { c: 'B', poza: 'arata', t: 'Fiecare rând al cântecului este un vers. Strofa este un grup de versuri care spun împreună o parte din poveste. Prima noastră strofă are două versuri.', s: { obiecte: [vers('s1a', 'Vine ploaia peste sat,', 90, STROFA, 24, 'versul întâi'), vers('s1b', 'Iarba verde s-a udat.', 190, STROFA, 24, 'versul al doilea'), { k: 'acol', w: 'o strofă', m: 26, c: STROFA, x: 312, y: 300 }] } },
  { c: 'B', poza: 'arata', t: 'A doua strofă: Ciuperci mici au răsărit, melcul iese fericit. Apoi vine iar refrenul, cu aceleași cuvinte. Strofele au aceeași melodie, dar cuvinte noi. Refrenul păstrează și cuvintele, și melodia.', s: { obiecte: [...S2, ...R, { k: 'melc', e: '🐌', m: 60, x: 570, y: 330 }] } },
  { c: 'B', q: { text: 'Ce rămâne la fel de la o strofă la alta?', var: ['melodia', 'cuvintele', 'povestea'], corect: 'melodia', bine: 'Corect! Strofele se cântă pe aceeași melodie, dar fiecare are cuvinte noi.', rau: 'Cuvintele strofelor se schimbă, ca povestea să meargă mai departe. Melodia rămâne aceeași.' } },
  { c: 'B', poza: 'arata', t: 'Versurile se potrivesc și prin rimă: se termină cu aceleași sunete. Sat rimează cu udat, iar răsărit rimează cu fericit. Rima ne ajută să ținem minte versurile.', s: { obiecte: [vers('r1', 'sat — udat', 130, STROFA, 30), vers('r2', 'răsărit — fericit', 230, STROFA, 30)] } },
  { c: 'B', q: { text: 'Cu ce cuvânt rimează lină, din refren?', var: ['grădină', 'ploaie', 'pic'], corect: 'grădină', bine: 'Corect! Lină și grădină se termină la fel. Așa se leagă cele două versuri ale refrenului.', rau: 'Ascultă finalul: li-nă, gră-di-nă. Lină rimează cu grădină.' }, s: { obiecte: R } },
  { c: 'B', poza: 'arata', t: 'Harta cântecului arată ordinea părților. Multe cântece încep cu o introducere, în care cântă doar instrumentele. La sfârșit, refrenul se repetă adesea, iar instrumentele cântă o încheiere.', s: { obiecte: [...harta(['I', 'S', 'R', 'S', 'R', 'R', 'Î'], 200, [0, 6]), LEGENDA] } },
  { c: 'B', q: { text: 'Harta: I, S, R, S, R, R, Î. De câte ori se cântă refrenul?', rostit: 'Pe hartă avem introducerea, strofa, refrenul, strofa, refrenul, refrenul și încheierea. De câte ori se cântă refrenul?', var: ['de trei ori', 'de două ori', 'o dată'], corect: 'de trei ori', bine: 'Corect! Câte o dată după fiecare strofă și încă o dată la sfârșit: de trei ori.', rau: 'Numără căsuțele albastre: una după prima strofă, una după a doua și încă una la sfârșit. De trei ori.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Cântăm pe roluri! Strofele le cântă un solist, mai încet, ca pe o poveste. Refrenul îl cântă toată clasa, mai tare și cu bucurie. Așa, părțile se deosebesc bine.', s: { obiecte: [...rand([['sol', '🧑‍🎤', 'strofa: solistul'], ['cor', '👨‍👩‍👧‍👦', 'refrenul: toată clasa']], 130, { m: 90 }), ...harta(['I', 'S', 'R', 'S', 'R', 'R', 'Î'], 300)] } },
  { c: 'C', poza: 'bucuros', t: 'Pot să fiu eu solistul? Cânt prima strofă, apoi toată clasa cântă refrenul de două ori.' },
  { c: 'B', poza: 'arata', t: 'Sigur că poți fi solistul! Dar uită-te pe hartă: după prima strofă, refrenul se cântă o singură dată. De două ori îl cântăm doar la sfârșit, după ultima strofă.', s: { obiecte: [...rand([['sol', '🧑‍🎤', 'strofa: solistul'], ['cor', '👨‍👩‍👧‍👦', 'refrenul: toată clasa']], 130, { m: 90 }), ...harta(['I', 'S', 'R', 'S', 'R', 'R', 'Î'], 300, [2, 4, 5])] } },
  { c: 'B', poza: 'arata', t: 'Și mișcarea ne ajută. Pe strofă, ne legănăm ușor, de pe un picior pe altul. Pe refren, batem din palme pe fiecare bătaie. Așa simți cu tot corpul când se schimbă partea.', s: { obiecte: rand([['leg', '🧍', 'strofa: ne legănăm'], ['pal', '👏', 'refrenul: batem din palme']], 170, { m: 90 }) } },
  { c: 'B', q: { text: 'Introducerea se termină și începe vocea solistului. Ce parte începe?', var: ['prima strofă', 'refrenul', 'încheierea'], corect: 'prima strofă', bine: 'Corect! După introducere vine prima strofă, cântată de solist.', rau: 'Pe hartă, după introducere urmează prima strofă. Pe ea o cântă solistul.' }, s: { obiecte: harta(['I', 'S', 'R', 'S', 'R', 'R', 'Î'], 200, [1]) } },
  { c: 'B', poza: 'arata', t: 'Refrene găsim și în colindele românești. Adesea, refrenul este un vers scurt, care revine după fiecare vers al colindei. În colinda Sculați, sculați, boieri mari, toți răspund mereu: Florile dalbe! Alte colinde au refrenul Leru-i ler.', s: { obiecte: [{ k: 'stea', e: '⭐', m: 80, x: 312, y: 90 }, vers('c1', 'Florile dalbe!', 210, REFREN, 28), vers('c2', 'Leru-i ler!', 290, REFREN, 28)] } },
  { c: 'B', q: { text: 'În colinda Sculați, sculați, boieri mari, când revine refrenul Florile dalbe?', var: ['după fiecare vers', 'doar la sfârșit', 'doar la început'], corect: 'după fiecare vers', bine: 'Corect! În colinde, refrenul scurt revine după fiecare vers.', rau: 'Refrenul colindei, Florile dalbe, se cântă după fiecare vers, nu doar o dată.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum vrem o strofă nouă, a treia. Ca să încapă pe melodie, versurile noi au tot atâtea silabe ca cele vechi. Fiecare silabă primește o notă. În Ploaia de vară, fiecare vers are șapte silabe.', s: { obiecte: [...coloane(SIL1, 110, STROFA, 'a'), ...coloane(SIL2, 190, '#ffffff', 'b'), ...SIL1.map((_, i) => ({ k: `n${i}`, w: '♪', m: 26, c: REFREN, x: 78 * (i + 1), y: 270 })), { k: 'nr', w: '7 silabe = 7 note', box: true, bg: STROFA, m: 22, x: 312, y: 340 }] } },
  { c: 'B', poza: 'arata', t: 'Prima capcană: vocalele rostite împreună formează o singură silabă. Ploa-ia are două silabe, nu patru. Iar-ba are tot două. Bate din palme pe fiecare silabă și nu vei greși.', s: { obiecte: [vers('p1', 'ploa-ia: 2 silabe', 120, STROFA, 30), vers('p2', 'iar-ba: 2 silabe', 220, STROFA, 30), { k: 'palme', e: '👏', m: 60, x: 312, y: 320 }] } },
  { c: 'B', q: { text: 'Câte silabe are cuvântul soarele?', var: ['trei', 'patru', 'două'], corect: 'trei', bine: 'Corect! Soa-re-le: trei silabe. Vocalele o și a se rostesc împreună, în aceeași silabă.', rau: 'Bate din palme: soa-re-le. Sunt trei silabe, pentru că oa se rostește dintr-o suflare.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu ajunge să numărăm silabele. Strofa nouă trebuie să continue povestea ploii, nu să vorbească despre altceva. Și e frumos ca versurile ei să rimeze.', s: { obiecte: [vers('k1', 'silabe: câte 7', 90, STROFA, 26), vers('k2', 'povestea continuă', 170, STROFA, 26), vers('k3', 'versurile rimează', 250, STROFA, 26)] } },
  { c: 'C', poza: 'gandeste', t: 'Am încercat așa: Curcubeul iese sus, ploaia mică s-a dus.', s: { obiecte: [vers('k1', 'Curcubeul iese sus,', 120, NOU, 26), vers('k2', 'Ploaia mică s-a dus.', 220, NOU, 26)] } },
  { c: 'B', poza: 'arata', t: 'Rima sus și dus e foarte bună, iar povestea merge mai departe! Dar numără: fiecare vers are doar șase silabe, iar melodia cere șapte. Adăugăm câte un cuvânt mic: Un curcubeu iese sus, și ploaia mică s-a dus.', s: { obiecte: [vers('k1', 'Un curcubeu iese sus,', 110, STROFA, 26, 'Un cur-cu-beu ie-se sus: 7'), vers('k2', 'Și ploaia mică s-a dus.', 230, STROFA, 26, 'Și ploa-ia mi-că s-a dus: 7')] } },
  { c: 'B', q: { text: 'Care vers are șapte silabe și se potrivește pe melodie?', var: ['Florile s-au bucurat', 'Florile râd', 'Florile din grădină râd'], corect: 'Florile s-au bucurat', bine: 'Bravo! Flo-ri-le s-au bu-cu-rat: șapte silabe.', rau: 'Numără: flo-ri-le s-au bu-cu-rat are șapte silabe. Florile râd are patru, iar ultimul vers are opt.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Iată acum harta întreagă: introducerea, trei strofe, fiecare urmată de refren, refrenul încă o dată la sfârșit și încheierea.', s: { obiecte: [...harta(['I', 'S', 'R', 'S', 'R', 'S', 'R', 'R', 'Î'], 200, [5]), LEGENDA] } },
  { c: 'B', q: { text: 'După strofa a treia, de câte ori cântăm refrenul?', var: ['de două ori', 'o dată', 'de trei ori'], corect: 'de două ori', bine: 'Corect! Refrenul vine după strofă și se repetă o dată, pentru că suntem la sfârșit.', rau: 'Privește harta: după ultima strofă vin două căsuțe R. Deci cântăm refrenul de două ori.' } },
  { c: 'B', poza: 'arata', t: 'Acum scrie {singur} strofa a patra: ce se întâmplă după ploaie? Două versuri de câte șapte silabe, care rimează. Cântă-le pe melodia strofei, iar clasa îți răspunde cu refrenul.', s: { obiecte: [vers('k1', '. . . . . . .   (7 silabe)', 120, NOU, 26), vers('k2', '. . . . . . .   (7 silabe)', 220, NOU, 26), { k: 'cr', e: '✏️', m: 60, x: 312, y: 320 }] } },
  { c: 'B', poza: 'bucuros', t: 'Așa lucrează poeții și compozitorii: pun cuvinte noi pe o melodie. Așa s-au născut și multe cântece populare: oamenii adăugau strofe noi, iar cântecul trecea din generație în generație.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum este construit un cântec.', s: { obiecte: [], card: { titlu: '⭐ Strofa și refrenul', randuri: ['Versul: un rând. Strofa: un grup de versuri', 'Strofele: aceeași melodie, cuvinte noi', 'Refrenul: aceleași cuvinte și aceeași melodie, de fiecare dată', 'Introducerea și încheierea: cântă doar instrumentele', 'Strofa nouă: tot atâtea silabe și, dacă se poate, rimă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Strofele au aceeași melodie și cuvinte noi. Refrenul se repetă cu aceleași cuvinte. Versurile noi au tot atâtea silabe.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Un rând dintr-un cântec se numește...', null, 'vers', ['strofă', 'refren'], 'Un grup de versuri formează o strofă.'),
    e('Strofele unui cântec au aceeași...', null, 'melodie', ['poveste', 'cuvinte']),
    e('Partea care se repetă cu aceleași cuvinte este...', null, 'refrenul', ['strofa', 'versul']),
    // mediu
    e('Cu ce cuvânt rimează sat?', null, 'udat', ['ploaie', 'sus'], 'Cuvintele care rimează se termină cu aceleași sunete.'),
    e('Câte silabe are cuvântul ploaia?', null, 'două', ['patru', 'trei'], 'Bate din palme: ploa-ia. Vocalele rostite împreună fac o silabă.'),
    e('Partea de la sfârșit, în care cântă doar instrumentele, este...', null, 'încheierea', ['introducerea', 'refrenul'], 'Introducerea e la început, încheierea la sfârșit.'),
    // de gândire
    e('Care vers are șapte silabe?', null, 'Iarba verde s-a udat', ['Iarba s-a udat', 'Iarba verde din grădină'], 'Bate din palme pe fiecare silabă și numără.'),
    e('Un cântec are trei strofe, cu refren după fiecare, iar la final refrenul se repetă. De câte ori cântăm refrenul?', null, 'de patru ori', ['de trei ori', 'de șase ori'], 'Câte un refren după fiecare strofă, plus încă unul la sfârșit.'),
  ];
}
