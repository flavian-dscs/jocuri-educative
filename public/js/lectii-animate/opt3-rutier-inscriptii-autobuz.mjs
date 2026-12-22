// Opțional „Educație pentru prevenirea riscului rutier”, clasa a III-a: Ce scrie pe ușile și în interiorul autobuzului
// (inscripțiile de pe uși, butonul de oprire, locurile rezervate, validatorul, pictogramele, ieșirea de urgență). Profesor: Semi.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-rutier-inscriptii-autobuz', titlu: 'Ce scrie pe ușile și în interiorul autobuzului', icon: '🚪', clasa: 3, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-prevenirea-riscului-rutier-inscriptii-in-autobuz'] };
export const CAPITOLE = ['Pornim', 'Pe uși', 'Butoane și locuri', 'Pictograme și urgențe', 'Regula'];

const et = (k, w, x, y, bg = '#ffffff', m = 22, c = '#333') => ({ k, w, box: true, bg, c, m, x, y });
const BUS = { k: 'bus', e: '🚌', x: 312, y: 170, m: 150 };
const USI = [et('intrare', '⬆ INTRARE', 180, 110, '#bbf7d0', 28), et('iesire', '⬇ IEȘIRE', 450, 110, '#fde68a', 28), { k: 'usa', e: '🚪', x: 312, y: 250, m: 100 }];
const USA_AUTO = [{ k: 'usa', e: '🚪', x: 160, y: 180, m: 120 }, et('auto', '⚠️ Ușile se închid automat', 410, 120, '#fecdd3', 22), et('sprijin', '🚫 Nu vă sprijiniți de uși', 410, 230, '#fecdd3', 22)];
const LOCURI = [{ k: 'scaun', e: '💺', x: 312, y: 90, m: 80 }, et('rez', 'LOC REZERVAT', 312, 170, '#bfdbfe', 26), { k: 'p1', e: '🧓', x: 150, y: 270, m: 64 }, { k: 'p2', e: '♿', x: 260, y: 270, m: 64 }, { k: 'p3', e: '🤰', x: 370, y: 270, m: 64 }, { k: 'p4', e: '👶', x: 480, y: 270, m: 64 }];
const URGENTA = [et('ies', '🆘 IEȘIRE DE URGENȚĂ', 312, 80, '#fecdd3', 26), { k: 'ciocan', e: '🔨', x: 180, y: 220, m: 90 }, { k: 'stingator', e: '🧯', x: 444, y: 220, m: 90 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi urcăm, în joacă, într-un autobuz și citim împreună ce scrie pe uși și înăuntru.', s: { obiecte: [BUS] } },
  { c: 'C', poza: 'gandeste', t: 'În autobuz sunt multe semne și cuvinte. Nu le-am citit niciodată cu atenție.' },
  { c: 'B', poza: 'arata', t: 'Inscripțiile sunt scrise pentru siguranța și confortul călătorilor. Unele sunt cuvinte, altele sunt desene mici, numite pictograme. Le citim și le respectăm.', s: { obiecte: [et('cuv', 'cuvinte', 180, 120, '#bfdbfe', 30), et('pic', 'pictograme', 450, 120, '#fde68a', 30), { k: 'ochi', e: '👀', x: 312, y: 260, m: 90 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pe unele vehicule, deasupra ușilor scrie „Intrare” sau „Ieșire”. Asta înseamnă că pe unele uși se urcă, iar pe altele se coboară. Când scrie, respectăm.', s: { obiecte: USI } },
  { c: 'B', poza: 'arata', t: 'Pe uși mai poate scrie: „Atenție, ușile se închid automat” și „Nu vă sprijiniți de uși”. Ușile se mișcă singure, așa că nu stăm rezemați de ele și nu ținem mâna pe ele.', s: { obiecte: USA_AUTO } },
  { c: 'B', q: { text: 'Pe ușă scrie „Nu vă sprijiniți de uși”. Ce faci?', var: ['stau departe de uși', 'mă sprijin de ușă', 'țin ușa cu mâna'], corect: 'stau departe de uși', bine: 'Bravo! Ușile se deschid și se închid singure, așa că stăm departe de ele.', rau: 'Ușa se poate deschide sau închide oricând. Stând departe de ea, suntem în siguranță.' }, s: { obiecte: USA_AUTO } },
  { c: 'C', poza: 'gandeste', t: 'Pe bare am văzut niște butoane pe care scrie „Stop”. La ce folosesc?' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acelea sunt butoane de cerere a opririi. În unele orașe, le apeși înainte de stația la care vrei să cobori. Așa șoferul știe că trebuie să oprească acolo.', s: { obiecte: [{ k: 'buton', e: '🔔', x: 200, y: 170, m: 110 }, et('stop', 'STOP', 420, 120, '#ef4444', 34, '#fff'), et('cere', 'cerere de oprire', 420, 230, '#ffffff', 24)] } },
  { c: 'B', poza: 'arata', t: 'Imediat după ce urcăm, găsim validatorul. Este un aparat în care validăm biletul sau cardul. Pe el scrie cum se folosește.', s: { obiecte: [{ k: 'bilet', e: '🎫', x: 200, y: 170, m: 110 }, et('val', 'VALIDATOR', 430, 130, '#bbf7d0', 28), et('valt', 'aici validez biletul', 430, 230, '#ffffff', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Pe unele scaune este desenat un bunic cu baston și o mamă cu un copil. Ce înseamnă?' },
  { c: 'B', poza: 'arata', t: 'Acelea sunt locuri rezervate. Ele sunt pentru persoanele în vârstă, pentru persoanele cu dizabilități, pentru femeile însărcinate și pentru cei care țin un copil mic în brațe.', s: { obiecte: LOCURI } },
  { c: 'B', q: { text: 'Pe un scaun este desenat un bunic cu baston. Cine are dreptul la acest loc?', var: ['o persoană în vârstă', 'un copil cu ghiozdan', 'cine ajunge primul'], corect: 'o persoană în vârstă', bine: 'Corect! Locul rezervat este pentru cei care au mai multă nevoie să stea jos.', rau: 'Desenul ne arată pentru cine e locul: pentru o persoană în vârstă. Dacă stăm acolo și urcă cineva care are nevoie, ne ridicăm.' }, s: { obiecte: LOCURI } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pictogramele ne spun multe fără cuvinte. Țigara tăiată cu o linie înseamnă „Fumatul interzis”. O mână care ține bara ne amintește: „Țineți-vă de bară!”', s: { obiecte: [{ k: 'fum', e: '🚭', x: 180, y: 140, m: 110 }, et('fumt', 'fumatul interzis', 180, 270, '#fecdd3'), { k: 'mana', e: '✊', x: 450, y: 140, m: 110 }, et('mant', 'țineți-vă de bară', 450, 270, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Lângă locul șoferului scrie adesea: „Nu distrageți atenția conducătorului auto”. Șoferul trebuie să fie atent la drum, așa că nu vorbim cu el în timpul mersului.', s: { obiecte: [{ k: 'sofer', e: '🧑‍✈️', x: 180, y: 170, m: 120 }, et('dis', '🚫 Nu distrageți atenția', 430, 130, '#fecdd3', 22), et('dis2', 'conducătorului auto', 430, 210, '#fecdd3', 22)] } },
  { c: 'B', q: { text: 'Ce înseamnă desenul unei țigări tăiate cu o linie?', var: ['fumatul interzis', 'aici se fumează', 'aici se aruncă gunoiul'], corect: 'fumatul interzis', bine: 'Bravo! Linia care taie desenul înseamnă că acel lucru este interzis.', rau: 'Când un desen este tăiat cu o linie, înseamnă că lucrul acela este interzis. Aici: fumatul.' }, s: { obiecte: [{ k: 'fum', e: '🚭', x: 312, y: 170, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Unele inscripții sunt pentru urgențe. Pe un geam scrie „Ieșire de urgență”. Lângă el este un ciocănel, iar în vehicul este și un stingător. Ele se folosesc doar într-o urgență, de către adulți.', s: { obiecte: URGENTA } },
  { c: 'C', poza: 'gandeste', t: 'Deasupra ușii am văzut și un buton roșu. Pot să-l apăs când vreau să cobor mai repede?' },
  { c: 'B', poza: 'arata', t: 'Nu. Pe el scrie „Deschidere de urgență”. Se folosește doar într-o urgență adevărată, când șoferul sau un adult spune că este nevoie. Altfel, ușa s-ar putea deschide în timpul mersului.', s: { obiecte: [et('urg', '🔴 Deschidere de urgență', 312, 120, '#fecdd3', 26), et('doar', 'doar într-o urgență adevărată', 312, 240, '#ffffff', 24)] } },
  { c: 'B', q: { text: 'Când se folosește butonul „Deschidere de urgență”?', var: ['doar într-o urgență adevărată', 'când vreau să cobor repede', 'în joacă'], corect: 'doar într-o urgență adevărată', bine: 'Perfect! Butonul de urgență nu este o jucărie.', rau: 'Butonul de urgență se folosește doar când chiar este o urgență, nu ca să coborâm mai repede.' }, s: { obiecte: [et('urg', '🔴 Deschidere de urgență', 312, 170, '#fecdd3', 26)] } },
  { c: 'B', q: { text: 'Lângă șofer scrie „Nu distrageți atenția conducătorului auto”. Ce înseamnă?', var: ['nu vorbim cu șoferul în timpul mersului', 'îi povestim ceva șoferului', 'îi cântăm șoferului'], corect: 'nu vorbim cu șoferul în timpul mersului', bine: 'Corect! Așa șoferul este atent la drum.', rau: 'Șoferul are nevoie să fie atent la drum. De aceea nu vorbim cu el cât timp conduce.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Activitate: data viitoare când călătorești cu un adult, caută trei inscripții sau pictograme în vehicul. Acasă, desenează-le și scrie lângă fiecare ce înseamnă.', s: { obiecte: [{ k: 'ochi', e: '🔍', x: 200, y: 170, m: 100 }, { k: 'foaie', e: '📝', x: 420, y: 170, m: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu încep cu locurile rezervate și cu „Ieșire de urgență”!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ne spun inscripțiile din autobuz!', s: { obiecte: [], card: { titlu: '⭐ Inscripțiile din autobuz', randuri: ['Ușile se închid automat – nu mă sprijin de ele', 'Butonul STOP – cer oprirea în stație', 'Validez biletul imediat ce urc', 'Locurile rezervate – pentru cine are nevoie', 'Urgențele – doar într-o urgență adevărată'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Inscripțiile și pictogramele din autobuz ne spun cum călătorim în siguranță. Le citim și le respectăm.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce înseamnă inscripția „Ieșire” de deasupra ușii?', 'pe acolo se coboară', ['pe acolo se urcă', 'acolo stă șoferul']),
    e('Pe ușă scrie „Ușile se închid automat”. Ce înseamnă?', 'se închid singure', ['nu se închid niciodată', 'le închid eu']),
    e('La ce folosește butonul „Stop” de pe bară?', 'cer oprirea în stație', ['opresc autobuzul oriunde', 'aprind lumina']),
    e('Unde validăm biletul?', 'la validator', ['la șofer, în timpul mersului', 'la geam'], 'Imediat după ce urcăm, validăm biletul sau cardul la validator.'),
    e('Pentru cine este un loc rezervat?', 'pentru cine are mai multă nevoie să stea jos', ['pentru cel mai rapid', 'pentru ghiozdane'], 'Locurile rezervate sunt pentru persoanele în vârstă, cu dizabilități, însărcinate sau cu copii mici în brațe.'),
    e('Ce înseamnă un desen tăiat cu o linie?', 'că lucrul acela e interzis', ['că e voie', 'că e gratuit']),
    e('Cine folosește ciocănelul de urgență?', 'un adult, doar într-o urgență', ['copiii, în joacă', 'oricine se plictisește'], 'Ciocănelul și ieșirea de urgență sunt doar pentru urgențe, folosite de adulți.'),
    e('Butonul roșu „Deschidere de urgență” îl apăsăm...', 'doar într-o urgență adevărată', ['ca să cobor mai repede', 'când e cald']),
    e('Inscripția de lângă șofer ne cere să...', 'nu-i distragem atenția', ['îi cerem să cânte', 'stăm lângă el']),
  ];
}
