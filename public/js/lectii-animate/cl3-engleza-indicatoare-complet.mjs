// Limba modernă 1 (engleză), clasa a III-a, varianta Completă: semne și cuvinte din jurul nostru – indicatoare care
// opresc sau cer ceva (Stop, Wait, Please wait, Quiet, please), indicatoare care interzic (No entry, No dogs,
// No swimming, No running; Don’t touch, Don’t run, Don’t feed the animals), indicatoare care arată drumul (Toilets,
// Stairs, Lift, Information) sau avertizează (Danger, Wet floor, Keep out); comenzi de calculator și de joc (Start,
// Copy, Cut, Paste, Undo, Search, Pause, Restart, Game over); capcanele: Push sau Pull, Close sau Closed, Open pe ușă
// și pe ecran, Delete sau Save, ordinea Copy, apoi Paste; aplicăm: excursia la grădina zoologică, afișul făcut pe
// calculator, un indicator pentru ușa camerei (Please knock!). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-indicatoare-complet', baza: 'cl3-engleza-indicatoare', titlu: 'Push, Pull, Save: indicatoare și comenzi', icon: '🪧', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-indicatoare-comenzi'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Cut, Undo, Save, Print, Delete', 'No entry, No dogs, No swimming', 'Toilets, Stairs, Information', 'Don’t feed the animals', 'No entry, No dogs', 'Open, Close, Save', 'Signs and buttons', 'Push, Pull, Open', 'Stairs and lift', 'Entrance, Exit', 'Quiet, please', 'Open, Closed', 'Please knock', 'Don’t touch', 'Information', 'No swimming', 'Press Start', 'No running', 'Push, Pull', 'Don’t run', 'Game over', 'Stop! Wait!', 'Very good', 'Well done', 'Wet floor', 'Entrance', 'Keep out', 'No entry', 'No dogs', 'Restart', 'Toilets', 'Closed', 'Danger', 'Delete', 'Search', 'Stairs', 'Close', 'Don’t', 'Hello', 'Paste', 'Pause', 'Print', 'Copy', 'Exit', 'Feed', 'Open', 'Pull', 'Push', 'Save', 'Undo', 'Wait', 'Cut', 'Yes'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// o tăbliță, ca un indicator adevărat
const semn = (k, w, x, y, bg = '#ffffff', c = '#111827', m = 28) => ({ k, w, box: true, bg, c, m, x, y });
const ROSU = ['#fecaca', '#991b1b'];
const VERDE = ['#bbf7d0', '#166534'];
const GALBEN = ['#fde047', '#111827'];
const ALBASTRU = ['#dbeafe', '#1e3a8a'];
// un buton de pe ecran
const buton = (k, w, x, y, bg = '#e5e7eb', alt = {}) => ({ k, w, box: true, bg, m: 24, x, y, ...alt });
const PC = (y = 80, m = 80, e = '💻') => ({ k: 'pc', e, x: 312, y, m });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre semnele din jurul nostru: indicatoare, uși și butoanele calculatorului.', s: { obiecte: [{ k: 'tablita', e: '🪧', x: 130, y: 140, m: 100 }, { k: 'usa', e: '🚪', x: 312, y: 140, m: 100 }, { ...PC(140, 100), x: 494 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Știu deja câteva: Push, Pull, Open și Exit!' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Indicatoarele în engleză se văd peste tot: în aeroport, la muzeu, în parc sau la grădina zoologică. Au cuvinte puține și scurte, ca să le citim dintr-o privire.', s: { obiecte: [{ k: 'avion', e: '✈️', l: 'aeroport', x: 100, y: 150, m: 80 }, { k: 'muzeu', e: '🏛️', l: 'muzeu', x: 245, y: 150, m: 80 }, { k: 'parc', e: '🌳', l: 'parc', x: 390, y: 150, m: 80 }, { k: 'zoo', e: '🦁', l: 'zoo', x: 530, y: 150, m: 80 }], creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Unele indicatoare ne cer să ne oprim sau să așteptăm: Stop! Wait! Primul înseamnă oprește-te, al doilea înseamnă așteaptă. Iar la bibliotecă scrie: Quiet, please. Liniște, vă rog.', s: { obiecte: [semn('stop', '✋ STOP', 130, 140, '#dc2626', '#ffffff', 34), semn('wait', '⏳ WAIT', 312, 140, ...ALBASTRU, 34), semn('quiet', '🤫 QUIET, PLEASE', 312, 260, ...VERDE, 30)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Uită-te la începutul acestor indicatoare: No entry, No dogs, No swimming. Cuvântul de la început ne arată că ceva este interzis.', s: { obiecte: [semn('noentry', '⛔ NO ENTRY', 160, 90, ...ROSU), semn('nodogs', '🐕 NO DOGS', 460, 90, ...ROSU), semn('noswim', '🏊 NO SWIMMING', 312, 200, ...ROSU)], creta: ['NO ... = interzis'], cretaY: 310 } },
  { c: 'B', poza: 'arata', t: 'Altele încep cu Don’t, adică nu. Don’t touch: nu atinge! Don’t run: nu alerga! Iar la grădina zoologică vezi: Don’t feed the animals. Nu hrăniți animalele!', s: { obiecte: [semn('touch', "✋ DON'T TOUCH!", 160, 90, ...ROSU), semn('run', "🏃 DON'T RUN!", 460, 90, ...ROSU), semn('feed', "🦒 DON'T FEED THE ANIMALS", 312, 200, ...ROSU, 24)], creta: ["DON'T ... = nu"], cretaY: 310 } },
  { c: 'B', q: { text: '🐕 Pe poarta parcului scrie NO DOGS. Ce înseamnă?', rostit: 'Pe poarta parcului scrie No dogs. Ce înseamnă?', var: ['Câinii nu au voie.', 'Aici sunt câini.', 'Hrănește câinii.'], corect: 'Câinii nu au voie.', bine: 'Very good! No dogs înseamnă că aici câinii nu au voie. Cățelul rămâne acasă.', rau: 'No dogs înseamnă: câinii nu au voie. Indicatoarele care încep așa interzic ceva.' }, s: { obiecte: [{ k: 'poarta', e: '🌳', x: 312, y: 110, m: 110 }, semn('nodogs', '🐕 NO DOGS', 312, 250, ...ROSU, 36)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Alte indicatoare ne arată drumul. Toilets: toaleta. Stairs and lift: scările și liftul. Iar Information este locul unde poți întreba orice.', s: { obiecte: [semn('wc', '🚻 TOILETS', 160, 100, ...ALBASTRU), semn('scari', '🪜 STAIRS', 460, 100, ...ALBASTRU), semn('lift', '🛗 LIFT', 160, 230, ...ALBASTRU), semn('info', 'ℹ️ INFORMATION', 460, 230, ...ALBASTRU)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și unele ne avertizează. Danger: pericol. Wet floor: podeaua e udă, alunecă! Keep out: nu intra, stai afară.', s: { obiecte: [semn('pericol', '⚠️ DANGER', 160, 100, ...GALBEN, 32), semn('ud', '⚠️ WET FLOOR', 460, 100, ...GALBEN, 32), semn('afara', '🚧 KEEP OUT', 312, 230, ...GALBEN, 32)], creta: [] } },
  { c: 'B', q: { text: '⚠️ Pe holul școlii scrie WET FLOOR. Ce faci?', rostit: 'Pe holul școlii scrie Wet floor. Ce faci?', var: ['merg încet, cu grijă', 'alerg repede', 'sar pe podea'], corect: 'merg încet, cu grijă', bine: 'Well done! Wet floor înseamnă podea udă. Pe podeaua udă alunecăm ușor, deci mergem încet.', rau: 'Wet floor înseamnă că podeaua e udă. Mergem încet, ca să nu alunecăm.' }, s: { obiecte: [{ k: 'hol', e: '🏫', x: 312, y: 110, m: 100 }, semn('ud', '⚠️ WET FLOOR', 312, 250, ...GALBEN, 36)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și calculatorul are cuvintele lui. Pe lângă Open, Close, Save și Print, găsești Search, care caută, și Undo, care anulează ultimul pas, când ai greșit.', s: { obiecte: [PC(), buton('b1', 'Open', 110, 190), buton('b2', 'Close', 250, 190), buton('b3', 'Save', 390, 190, '#bbf7d0'), buton('b4', 'Print', 520, 190), buton('b5', '🔍 Search', 200, 290), buton('b6', '↩ Undo', 424, 290, '#fde68a')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Trei butoane lucrează împreună. Copy copiază, Cut taie, iar Paste lipește ce ai copiat sau ai tăiat.', s: { obiecte: [PC(), buton('b1', 'Copy', 150, 210), buton('b2', '✂ Cut', 312, 210), buton('b3', 'Paste', 474, 210)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pe ecranul unui joc scrie des Press Start: apasă, ca să pornești. Pause îți dă o pauză, iar Restart o ia de la capăt. La sfârșit poate să scrie Game over: jocul s-a terminat.', s: { obiecte: [PC(80, 80, '🎮'), buton('b1', '▶ Start', 110, 210, '#bbf7d0'), buton('b2', '⏸ Pause', 250, 210), buton('b3', '🔄 Restart', 400, 210), buton('b4', 'GAME OVER', 312, 310, '#111827', { c: '#ffffff' })], creta: [] } },
  { c: 'B', q: { text: 'Ai șters din greșeală un cuvânt. Pe ce apeși?', var: ['Undo', 'Print', 'Exit'], corect: 'Undo', bine: 'Yes! Undo anulează ultimul pas, iar cuvântul se întoarce la locul lui.', rau: 'Undo anulează ce ai făcut greșit. Print tipărește, iar Exit închide programul.' }, s: { obiecte: [PC(150, 130)], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău, {nume}. Pe tablă e un indicator de la piscină. Ce crezi că înseamnă No running?', s: { obiecte: [{ k: 'piscina', e: '🏊', x: 312, y: 100, m: 100 }, semn('norun', '🏃 NO RUNNING', 312, 240, ...ROSU, 36)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'No running: nu ai voie să alergi! Lângă piscină e ud și poți să aluneci.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Acum un buton. Vrei să pui același desen de două ori pe pagină. Pe ce apeși întâi?', s: { obiecte: [PC(), buton('b1', 'Copy', 150, 210), buton('b2', '✂ Cut', 312, 210), buton('b3', 'Paste', 474, 210)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Pe Paste!' },
  { c: 'B', poza: 'arata', t: 'Aproape! Întâi apeși Copy, ca să copiezi desenul. Abia apoi Paste îl lipește. Dacă nu copiezi nimic, Paste nu are ce să lipească.', s: { obiecte: [PC(), buton('b1', 'Copy', 150, 210, '#bbf7d0', { lumina: true }), buton('b2', '✂ Cut', 312, 210), buton('b3', 'Paste', 474, 210, '#bbf7d0')], creta: ['1. Copy   →   2. Paste'], cretaY: 320 } },
  { c: 'B', q: { text: 'Vrei să muți un cuvânt în alt loc. Ce faci?', var: ['Cut, apoi Paste', 'Paste, apoi Cut', 'Copy, apoi Delete'], corect: 'Cut, apoi Paste', bine: 'Well done! Cut taie cuvântul de unde era, iar Paste îl lipește în locul nou.', rau: 'Întâi Cut, care taie cuvântul, apoi Paste, care îl lipește în locul nou. Delete l-ar șterge de tot.' }, s: { obiecte: [PC(150, 130)], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: Push și Pull încep la fel. Citește tot cuvântul înainte să apuci clanța! Push: împingi ușa de la tine. Pull: tragi ușa spre tine.', s: { obiecte: [{ k: 'usa', e: '🚪', x: 160, y: 150, m: 110 }, semn('push', 'PUSH', 160, 70, '#ffffff', '#111827', 30), { k: 'usa2', e: '🚪', x: 464, y: 150, m: 110 }, semn('pull', 'PULL', 464, 70, '#ffffff', '#111827', 30)], creta: ['PUSH → împinge de la tine', 'PULL ← trage spre tine'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Close și Closed. Close, pe un buton, este o comandă: închide! Closed, pe ușa magazinului, spune cum este: închis. Litera D de la final face diferența.', s: { obiecte: [buton('b1', 'Close', 160, 110, '#e5e7eb', { m: 34 }), semn('closed', 'CLOSED', 464, 110, ...ROSU, 40)], creta: ['Close = închide!  (buton)', 'Closed = închis  (ușă)'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Open e mai simplu: e același cuvânt și pe ușă, și pe ecran. Pe ușă înseamnă deschis, iar pe ecran înseamnă deschide.', s: { obiecte: [semn('open', 'OPEN', 160, 130, ...VERDE, 40), buton('b1', 'Open', 464, 130, '#e5e7eb', { m: 34 })], creta: ['ușă: OPEN = deschis', 'ecran: Open = deschide'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Delete și Save. Delete șterge, iar Save păstrează. Dacă la închidere calculatorul te întreabă Save?, apasă Yes, altfel desenul se pierde.', s: { obiecte: [PC(), buton('b1', 'Delete', 160, 200, '#fecaca'), buton('b2', 'Save', 464, 200, '#bbf7d0'), buton('b3', 'Save?  Yes', 312, 300, '#dbeafe')], creta: [] } },
  { c: 'B', q: { text: 'Pe ușa librăriei scrie CLOSED. Ce înseamnă?', rostit: 'Pe ușa librăriei scrie Closed. Ce înseamnă?', var: ['Librăria e închisă.', 'Închide ușa!', 'Librăria e deschisă.'], corect: 'Librăria e închisă.', bine: 'Very good! Closed, cu D la final, înseamnă închis. Revii mai târziu.', rau: 'Closed înseamnă închis. Close, fără D, este comanda închide de pe calculator.' }, s: { obiecte: [{ k: 'magazin', e: '📚', x: 312, y: 110, m: 100 }, semn('closed', 'CLOSED', 312, 250, ...ROSU, 40)], creta: [] } },
  { c: 'B', q: { text: 'Vrei să intri în muzeu. Ce ușă cauți?', var: ['Entrance', 'Exit', 'No entry'], corect: 'Entrance', bine: 'Yes! Entrance este intrarea. Exit este ieșirea, iar No entry înseamnă că nu ai voie să intri.', rau: 'Intrarea se numește Entrance. Exit este ieșirea, iar No entry interzice intrarea.' }, s: { obiecte: [{ k: 'muzeu', e: '🏛️', x: 312, y: 150, m: 130 }], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Mergem în excursie la grădina zoologică! La poartă scrie Entrance. Lângă leu scrie Danger, iar lângă girafă: Don’t feed the animals.', s: { obiecte: [semn('intrare', 'ENTRANCE', 312, 60, ...ALBASTRU), { k: 'leu', e: '🦁', x: 150, y: 170, m: 90 }, semn('pericol', '⚠️ DANGER', 150, 280, ...GALBEN), { k: 'girafa', e: '🦒', x: 464, y: 170, m: 90 }, semn('feed', "DON'T FEED THE ANIMALS", 464, 280, ...ROSU, 18)], creta: [] } },
  { c: 'B', q: { text: '🦒 Lângă girafă scrie DON’T FEED THE ANIMALS. Ce nu ai voie?', rostit: 'Lângă girafă scrie Don’t feed the animals. Ce nu ai voie să faci?', var: ['să le dai mâncare', 'să te uiți la ele', 'să faci poze'], corect: 'să le dai mâncare', bine: 'Very good! Feed înseamnă a hrăni. Animalele au mâncarea lor, pregătită de îngrijitori.', rau: 'Don’t feed the animals înseamnă: nu hrăniți animalele. Te poți uita la ele și poți face poze.' } },
  { c: 'B', poza: 'arata', t: 'Dacă te pierzi de grup, cauți indicatorul Information. Acolo lucrează oameni care te ajută să-ți găsești învățătoarea.', s: { obiecte: [semn('info', 'ℹ️ INFORMATION', 312, 110, ...ALBASTRU, 36), { k: 'om', e: '🧑‍💼', x: 312, y: 240, m: 90 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acasă facem pe calculator un afiș despre excursie. Apăsăm Open, scriem titlul și punem poze. Apoi apăsăm Save, ca să nu se piardă.', s: { obiecte: [PC(), buton('b1', 'Open', 150, 210), buton('b2', 'Save', 312, 210, '#bbf7d0'), buton('b3', 'Print', 474, 210)], creta: [] } },
  { c: 'B', q: { text: '🖨️ Afișul e gata. Vrei să-l ai pe hârtie. Pe ce apeși?', rostit: 'Afișul e gata. Vrei să-l ai pe hârtie. Pe ce apeși?', var: ['Print', 'Delete', 'Pause'], corect: 'Print', bine: 'Yes! Print trimite afișul la imprimantă.', rau: 'Print tipărește afișul pe hârtie. Delete l-ar șterge, iar Pause e pentru jocuri și filme.' } },
  { c: 'C', poza: 'bucuros', t: 'Eu fac un indicator pentru ușa camerei mele: Please knock! Adică: te rog, bate la ușă.', s: { obiecte: [{ k: 'usa', e: '🚪', x: 312, y: 170, m: 140 }, semn('knock', '✊ PLEASE KNOCK!', 312, 70, '#fde68a', '#111827', 30)], creta: [] } },
  { c: 'B', q: { text: 'Ce indicator pui pe ușa bibliotecii?', var: ['Quiet, please.', 'Game over.', 'Push.'], corect: 'Quiet, please.', bine: 'Well done! Quiet, please cere liniște, ca toată lumea să poată citi.', rau: 'La bibliotecă se citește în liniște: Quiet, please. Game over apare la finalul unui joc.' }, s: { obiecte: [{ k: 'carti', e: '📚', x: 312, y: 150, m: 130 }], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: No entry, No dogs și Don’t touch interzic ceva. Toilets și Information ne arată drumul, iar Danger ne avertizează. Pe calculator citim cu atenție, înainte să apăsăm.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Signs and buttons', randuri: ['Push, Pull · Open, Closed · Entrance, Exit', 'No entry! No dogs! Don’t touch! Don’t run!', 'Danger! Wet floor! Toilets, Stairs, Information', 'Copy, apoi Paste · Cut, Undo, Save, Print, Delete', 'Close: închide · Closed: închis'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Push: împinge, pull: trage. Wait: așteaptă, stairs: scările. No și Don’t arată ce e interzis. Wet floor: podea udă. Copy: copiază, cut: taie, paste: lipește, undo: anulează. Closed: închis.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('PULL, pe o ușă, înseamnă...', 'Ce înseamnă Pull, scris pe o ușă?', 'trage', ['împinge', 'intră']),
    b('🪜 STAIRS înseamnă...', 'Ce înseamnă Stairs?', 'scările', ['liftul', 'toaleta']),
    b('⏳ WAIT înseamnă...', 'Ce înseamnă Wait?', 'așteaptă', ['pleacă', 'aleargă']),
    // mediu
    e('Ai greșit un desen și vrei să anulezi ultimul pas.', 'Ai greșit un desen și vrei să anulezi ultimul pas. Pe ce apeși?', 'Undo', ['Save', 'Print'], 'Undo anulează ultimul pas. Save salvează, print tipărește.'),
    e('🏊 La lac scrie NO SWIMMING. Ce înseamnă?', 'La lac scrie No swimming. Ce înseamnă?', 'Înotul e interzis.', ['Aici se înoată.', 'Apa e caldă.'], 'Indicatoarele care încep cu No interzic ceva: No swimming, înotul interzis.'),
    e('🎮 La finalul jocului scrie GAME OVER. Ce înseamnă?', 'La finalul jocului scrie Game over. Ce înseamnă?', 'Jocul s-a terminat.', ['Jocul începe.', 'Jocul e pe pauză.'], 'Game over înseamnă că jocul s-a terminat. Start îl pornește, pause îl oprește puțin.'),
    // de gândire
    e('Magazinul nu mai primește clienți. Ce scrie pe ușă?', null, 'Closed', ['Close', 'Open'], 'Pe ușă scrie cum este magazinul: closed, închis. Close este o comandă: închide!'),
    e('Vrei să pui același desen de două ori. Ce faci?', null, 'Copy, apoi Paste', ['Paste, apoi Copy', 'Delete, apoi Paste'], 'Întâi copy, ca să copiezi, apoi paste, ca să lipești copia.'),
  ];
}
