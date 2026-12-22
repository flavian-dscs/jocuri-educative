// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a III-a: Rolul meu în clasă și în familie. Luăm decizii democratic.
// Rolul în grupul clasei și în familie; imaginarea de soluții la nivelul clasei și al familiei; luarea deciziilor
// în mod democratic (propuneri, vot, majoritate, respectarea deciziei); organizarea și punerea în practică. Profesor: Bufi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-design-decizii-democratice', titlu: 'Rolul meu în clasă și în familie. Luăm decizii democratic', icon: '🗳️', clasa: 3, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-design-thinking-decizii-democratice'] };
export const CAPITOLE = ['Pornim', 'Rolul meu', 'Căutăm soluții', 'Votăm', 'Punem în practică', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ROL = [
  { k: 'clasa', e: '🏫', l: 'în clasă', x: 156, y: 90, m: 90 },
  { k: 'casa', e: '🏠', l: 'în familie', x: 468, y: 90, m: 90 },
  et('rc', '🏫 elev, coleg, responsabil cu florile', 312, 230, '#bfdbfe', 22),
  et('rf', '🏠 copil, frate sau soră, ajut la masă', 312, 305, '#bbf7d0', 22),
];
const PROPUNERI = rand([['lec', '📚', 'colț de lectură'], ['joc', '🎲', 'colț de jocuri'], ['verde', '🪴', 'colț verde']], 120, { m: 96 });
const VOTURI = [
  { k: 'lec', e: '📚', l: 'lectură', x: 156, y: 90, m: 80 },
  { k: 'joc', e: '🎲', l: 'jocuri', x: 312, y: 90, m: 80 },
  { k: 'verde', e: '🪴', l: 'colț verde', x: 468, y: 90, m: 80 },
  et('vl', '12 voturi', 156, 240, '#bbf7d0', 26),
  et('vj', '8 voturi', 312, 240, '#fde68a', 26),
  et('vv', '6 voturi', 468, 240, '#fde68a', 26),
];
const DEMO = coloanaCuv([['d1', '🗣️ fiecare își spune părerea'], ['d2', '👂 ascultăm toate propunerile'], ['d3', '🗳️ fiecare are un vot, liber'], ['d4', '✅ câștigă majoritatea'], ['d5', '🤝 respectăm decizia']], 50, { m: 22, bg: '#bfdbfe' }, 62);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi, bufnița care știe multe. Azi vorbim despre locul tău în clasă și în familie și despre cum luăm decizii împreună, într-un fel corect pentru toți.', s: { obiecte: [{ k: 'urna', e: '🗳️', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu sunt doar un elev. Ce rol să am eu?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Fiecare om dintr-un grup are un rol, adică un loc al lui și niște lucruri de făcut. În clasă ești elev și coleg, poate și responsabil cu florile. În familie ești copil, poate frate sau soră, și ai și tu treburile tale, de exemplu ajuți la pusul mesei.', s: { obiecte: ROL } },
  { c: 'B', poza: 'arata', t: 'Rolurile ne arată că fiecare contează. Dacă responsabilul cu florile uită de ele, se ofilesc. Dacă nimeni nu pune masa, toată familia așteaptă. Partea ta face diferența!', s: { obiecte: cu(ROL, ['rc', 'rf'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care poate fi rolul tău în familie?', var: ['ajut la treburile casei', 'nu am niciun rol', 'doar mă uit la televizor'], corect: 'ajut la treburile casei', bine: 'Corect! Și copiii au un rol în familie și ajută cum pot.', rau: 'Fiecare are un rol în familie. Copiii ajută și ei, de exemplu la pusul mesei.' }, s: { obiecte: ROL } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când clasa sau familia are de rezolvat ceva, fiecare poate propune o soluție. De exemplu, clasa vrea să amenajeze un colț nou. Copiii au trei propuneri: un colț de lectură, un colț de jocuri sau un colț verde, cu plante.', s: { obiecte: PROPUNERI } },
  { c: 'B', poza: 'arata', t: 'Și în familie apar astfel de întrebări. Ce facem duminică împreună? Unul propune o plimbare în parc, altul un joc de societate, altul să gătim împreună.', s: { obiecte: rand([['f1', '🌳', 'plimbare'], ['f2', '🎲', 'joc de societate'], ['f3', '🍲', 'gătim împreună']], 150, { m: 96 }) } },
  { c: 'B', poza: 'arata', t: 'Ca să găsim soluții bune, folosim ce am învățat: întâi aflăm de ce au nevoie toți, apoi adunăm cât mai multe idei, cu Da, și...' },
  { c: 'C', poza: 'gandeste', t: 'Și dacă fiecare vrea altceva? Cine hotărăște?' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Atunci putem decide democratic. Fiecare își spune părerea. Ascultăm toate propunerile. Apoi votăm. Fiecare are un singur vot și votează liber, cum crede el. Câștigă propunerea care primește cele mai multe voturi, adică majoritatea.', s: { obiecte: DEMO } },
  { c: 'C', poza: 'gandeste', t: 'Votăm cu mâna ridicată?' },
  { c: 'B', poza: 'arata', t: 'Se poate. Sau votăm pe bilețele, în secret. Votul secret îi ajută pe toți să voteze liber, fără teama că supără pe cineva.', s: { obiecte: [{ k: 'mana', e: '✋', l: 'mâna ridicată', x: 200, y: 150, m: 110 }, { k: 'bilet', e: '🗳️', l: 'bilețel secret', x: 424, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Clasa a votat. Colțul de lectură a primit douăsprezece voturi. Colțul de jocuri, opt voturi. Iar colțul verde, șase voturi.', s: { obiecte: VOTURI } },
  { c: 'B', q: { text: 'Lectură: 12 voturi. Jocuri: 8 voturi. Colț verde: 6 voturi. Ce propunere a câștigat?', rostit: 'Lectură: douăsprezece voturi. Jocuri: opt voturi. Colț verde: șase voturi. Ce propunere a câștigat?', var: ['colțul de lectură', 'colțul de jocuri', 'colțul verde'], corect: 'colțul de lectură', bine: 'Bravo! Colțul de lectură are cele mai multe voturi. Asta a hotărât majoritatea.', rau: 'Comparăm voturile: douăsprezece voturi sunt cele mai multe. A câștigat colțul de lectură.' }, s: { obiecte: VOTURI } },
  { c: 'B', q: { text: 'Care vot este corect, democratic?', var: ['fiecare votează liber, o singură dată', 'cel mai puternic votează pentru toți', 'unii votează de trei ori'], corect: 'fiecare votează liber, o singură dată', bine: 'Corect! Fiecare are un vot și îl dă cum crede el.', rau: 'Într-un vot corect, nimeni nu îi obligă pe alții și fiecare votează o singură dată.' }, s: { obiecte: DEMO } },
  { c: 'C', poza: 'gandeste', t: 'Eu am votat colțul verde. Acum ce fac?' },
  { c: 'B', poza: 'arata', t: 'Respecți decizia și ajuți la colțul de lectură, chiar dacă nu ai votat pentru el. Iar ideea ta nu se pierde: puteți pune câteva plante și în colțul de lectură!', s: { obiecte: cu(VOTURI, ['lec', 'verde'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În familie, putem vota, de exemplu, ce facem duminică. Dar unele decizii, mai ales cele despre siguranță și sănătate, le iau părinții. Copiii își pot spune părerea și sunt ascultați.', s: { obiecte: [{ k: 'fam', e: '👨‍👩‍👧', x: 312, y: 130, m: 130 }, et('par', 'siguranța și sănătatea: decid părinții', 312, 290, '#fde68a', 22)] } },
  { c: 'B', q: { text: 'Propunerea ta nu a câștigat la vot. Ce faci?', var: ['respect decizia și ajut', 'mă supăr și nu mai ajut', 'cer să votăm până câștig eu'], corect: 'respect decizia și ajut', bine: 'Perfect! Așa se poartă un bun membru al echipei.', rau: 'Într-o decizie democratică, respectăm ce a hotărât majoritatea și ajutăm cu toții.' }, s: { obiecte: DEMO } },
  { cap: 4, c: 'B', poza: 'arata', t: 'După vot, trecem la fapte. Ne organizăm și împărțim sarcinile: cine aduce cărți, cine face etichetele, cine pregătește un covoraș și o pernă, cine face afișul.', s: { obiecte: coloanaCuv([['s1', '📚 Ana și Dan: cărțile'], ['s2', '🏷️ Ioana: etichetele'], ['s3', '🛋️ Radu: covorașul și perna'], ['s4', '🖍️ Mara: afișul']], 80, { m: 24, bg: '#bbf7d0' }, 70) } },
  { c: 'B', poza: 'arata', t: 'Peste o săptămână, ne uităm împreună: ce am făcut și ce mai e de făcut? Așa, decizia luată de toți devine o schimbare adevărată.' },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă un vot în familie. Fiecare propune o activitate pentru weekend. Scrieți propunerile pe tablă sau pe o foaie. Fiecare votează pe un bilețel, apoi numărați voturile și pregătiți împreună activitatea câștigătoare.', s: { obiecte: [{ k: 'bilet', e: '📝', x: 200, y: 150, m: 110 }, { k: 'cutie', e: '📦', x: 430, y: 150, m: 110 }, et('tema', 'propunem • votăm • numărăm • facem', 312, 300, '#fde68a', 24)] } },
  { c: 'C', poza: 'bucuros', t: 'Super! Fac eu bilețelele, iar fratele meu numără voturile.' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: fiecare are un rol, iar deciziile luate împreună sunt corecte pentru toți.', s: { obiecte: [], card: { titlu: '⭐ Decidem democratic', randuri: ['Am un rol în clasă și în familie: partea mea contează', 'Fiecare propune, toți ascultăm', 'Fiecare are un vot liber; câștigă majoritatea', 'Respect decizia și ajut s-o punem în practică'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fiecare are un rol. Decidem democratic: propunem, ascultăm, votăm liber, câștigă majoritatea și respectăm decizia.' });
  return [
    e('Un rol înseamnă...', 'locul meu și ce am de făcut în grup', ['o jucărie', 'o pedeapsă']),
    e('Câte voturi are fiecare copil?', 'unul', ['trei', 'câte vrea']),
    e('Ce propunere câștigă un vot?', 'cea cu cele mai multe voturi', ['cea a celui mai mare', 'cea mai scumpă']),
    e('Majoritatea înseamnă...', 'cei mai mulți', ['cei mai puțini', 'unul singur']),
    e('Votul liber înseamnă că...', 'nimeni nu te obligă cum să votezi', ['votezi ce spune colegul', 'nu ai voie să votezi']),
    e('Ce facem înainte de vot?', 'ascultăm toate propunerile', ['râdem de propuneri', 'plecăm']),
    e('Lectură: 9 voturi, jocuri: 11 voturi. Ce câștigă?', 'jocurile', ['lectura', 'nimic'], 'Lectură: nouă voturi, jocuri: unsprezece voturi. Ce câștigă?'),
    e('Cine ia deciziile despre siguranță în familie?', 'părinții', ['frații mici', 'vecinii']),
    e('După vot, ce urmează?', 'ne organizăm și împărțim sarcinile', ['uităm de decizie', 'ne certăm']),
  ];
}
