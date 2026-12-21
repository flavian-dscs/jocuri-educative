// Istorie, clasa a IV-a (varianta Completă): Alexandru Ioan Cuza și Unirea, pe larg. Principatele Moldova și Țara
// Românească; dorința de unire: adunările din 1857, „Hora Unirii” (Vasile Alecsandri); marile puteri nu voiau un singur
// domn; dubla alegere (5 și 24 ianuarie 1859); Mihail Kogălniceanu, sfetnicul lui Cuza; 1862: un guvern, capitala
// București, numele România; reformele din 1864: școala primară obligatorie și gratuită, pământ pentru țărani;
// universitățile din Iași (1860) și București (1864); 1866: Cuza părăsește domnia, Unirea rămâne; exersăm: axa 1855 –
// 1870, intervale; capcane: Unirea Principatelor nu e Marea Unire, un singur om ales de două ori, secolul al XIX-lea;
// aplicăm: 24 ianuarie la școală, străzi și piețe ale Unirii. Varianta De bază: cl4-istorie-cuza-unirea. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-cuza-unirea-complet', baza: 'cl4-istorie-cuza-unirea', titlu: 'Alexandru Ioan Cuza și Unirea', icon: '🤝', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-cuza-unirea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim
const START = [ob('s1', '🤝', 'Unirea Principatelor', 200, 140, 100), ob('s2', '🎩', 'Alexandru Ioan Cuza', 430, 140, 100), et('s3', '24 ianuarie 1859', 312, 290, '#fde68a', 24)];
const DOUA = [et('d1', 'Moldova', 200, 120, '#bbf7d0', 24), et('d2', 'Țara Românească', 440, 120, '#bfdbfe', 24), et('d3', 'aceeași limbă, aceleași obiceiuri', 312, 220, '#ffffff', 20), et('d4', 'PRINCIPATE: țări conduse de un domn (principe)', 312, 300, '#fffbea', 17)];

// Descoperim
const DORINTA = [ob('w1', '🏛️', 'adunările din 1857', 170, 130, 90), ob('w2', '💃', 'Alecsandri: „Hora Unirii”', 460, 130, 90), et('w3', 'oamenii cer unirea', 312, 290, '#fde68a', 22)];
const PUTERI = [ob('p1', '🌍', 'marile puteri ale Europei', 170, 130, 90), ob('p2', '✋', 'nu voiau un singur domn', 460, 130, 90), et('p3', 'o problemă care trebuia rezolvată isteț', 312, 290, '#fecaca', 19)];
const ALEGERE = [ob('a1', '🗳️', 'Iași, 5 ianuarie 1859', 170, 130, 90), ob('a2', '🗳️', 'București, 24 ianuarie 1859', 460, 130, 90), et('a3', 'DUBLA ALEGERE: același domn, Cuza', 312, 290, '#bbf7d0', 21)];
const KOGA = [ob('k1', '🎩', 'Cuza', 170, 130, 90), ob('k2', '📜', 'Mihail Kogălniceanu, sfetnicul lui', 460, 130, 90), et('k3', 'împreună au pregătit marile schimbări', 312, 290, '#fffbea', 19)];
const ROMANIA = [ob('r1', '🏛️', 'un singur guvern', 112, 130, 80), ob('r2', '🏙️', 'capitala: București', 312, 130, 80), ob('r3', '🇷🇴', 'numele: România', 512, 130, 80), et('r4', '1862: unirea deplină', 312, 290, '#fde68a', 22)];
const REFORME = [ob('f1', '🏫', 'școala primară obligatorie și gratuită', 170, 130, 90), ob('f2', '🌾', 'țăranii primesc pământ', 460, 130, 90), et('f3', 'reformele din 1864', 312, 290, '#bbf7d0', 22)];
const UNIV = [ob('u1', '🎓', 'Iași, 1860', 200, 130, 100), ob('u2', '🎓', 'București, 1864', 430, 130, 100), et('u3', 'primele universități moderne ale țării', 312, 290, '#fffbea', 20)];
const PLECARE = [ob('c1', '👋', '1866: Cuza părăsește domnia', 170, 130, 90), ob('c2', '🤝', 'Unirea rămâne', 460, 130, 90), et('c3', 'țara unită merge mai departe', 312, 290, '#bbf7d0', 21)];

// Exersăm: axa 1855 – 1870, pas de cinci ani
const X1 = 50, P1 = 170, x1 = (an) => Math.round(X1 + ((an - 1855) / 5) * P1);
const AXA = { k: 'axa', img: axaImg(['1855', '1860', '1865', '1870'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const E57 = (l = false) => pe('e57', '🏛️', '1857', x1(1857), l), E59 = (l = false) => pe('e59', '🤝', '1859', x1(1859), l), E62 = (l = false) => pe('e62', '🏙️', '1862', x1(1862), l), E64 = (l = false) => pe('e64', '🏫', '1864', x1(1864), l), E66 = (l = false) => pe('e66', '👋', '1866', x1(1866), l);
const LEG = [et('l1', '1857: adunările cer unirea', 312, 36, '#fffbea', 15), et('l2', '1859: dubla alegere', 312, 68, '#fffbea', 15), et('l3', '1862: un guvern, capitala București', 312, 100, '#fffbea', 15), et('l4', '1864: legea școlii, pământ pentru țărani', 312, 132, '#fffbea', 15)];

// Capcane și Aplicăm
const DOUA_UNIRI = [et('m1', '1859: Unirea Principatelor („Mica Unire”)', 312, 80, '#bfdbfe', 19), ALB('Moldova + Țara Românească', 130), et('m2', '1918: Marea Unire', 312, 210, '#bbf7d0', 19), ALB('și Transilvania, Basarabia, Bucovina...', 260)];
function ALB(w, y) { return { k: 'alb' + y, w, x: 312, y, m: 17, c: '#ffffff' }; }
const SCOALA = [ob('j1', '💃', 'Hora Unirii în curtea școlii', 112, 130, 80), ob('j2', '🏫', 'școala gratuită: o moștenire', 312, 130, 80), ob('j3', '🪧', 'Strada Unirii, Piața Unirii', 512, 130, 80), et('j4', 'Unirea, în jurul nostru', 312, 290, '#bbf7d0', 21)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi aflăm cum s-au unit Moldova și Țara Românească sub Alexandru Ioan Cuza, cum au păcălit românii o regulă a marilor puteri și ce schimbări a adus Cuza în viața oamenilor.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Acum mai bine de o sută cincizeci de ani, Moldova și Țara Românească erau două țări separate, fiecare cu domnul ei. Le spuneam principate. Oamenii vorbeau însă aceeași limbă și aveau aceleași obiceiuri.', s: { obiecte: DOUA } },
  { c: 'C', poza: 'gandeste', t: 'Dacă erau la fel, de ce nu erau o singură țară?' },
  { c: 'B', q: { text: 'Ce erau principatele?', var: ['țări conduse de un domn', 'orașe cu ziduri', 'corăbii mari'], corect: 'țări conduse de un domn', bine: 'Corect! Moldova și Țara Românească erau principate, fiecare cu domnul ei.', rau: 'Principatele erau țări conduse de un domn, numit și principe.' }, s: { obiecte: cu(DOUA, 'd4', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Tot mai mulți oameni își doreau unirea. În o mie opt sute cincizeci și șapte, adunări alese în ambele țări au cerut-o deschis. Poetul Vasile Alecsandri a scris Hora Unirii: Hai să dăm mână cu mână, cei cu inima română!', s: { obiecte: DORINTA } },
  { c: 'B', poza: 'arata', t: 'Marile puteri ale Europei hotărau însă multe pentru cele două țări. Ele au lăsat ca principatele să aibă unele lucruri comune, dar au cerut ca fiecare să-și aleagă domnul ei.', s: { obiecte: PUTERI } },
  { c: 'B', poza: 'arata', t: 'Românii au găsit o soluție isteață. Pe cinci ianuarie o mie opt sute cincizeci și nouă, la Iași, Moldova l-a ales domn pe Alexandru Ioan Cuza. Pe douăzeci și patru ianuarie, la București, și Țara Românească l-a ales tot pe el! Regula spunea doar că fiecare țară își alege domnul, nu că trebuie să fie oameni diferiți.', s: { obiecte: ALEGERE } },
  { c: 'B', q: { text: 'De ce i se spune „dubla alegere”?', var: ['Cuza a fost ales în ambele țări', 's-au ales doi domni', 'alegerea s-a făcut de două ori în Iași'], corect: 'Cuza a fost ales în ambele țări', bine: 'Bravo! Același om a fost ales de două ori: în Moldova și în Țara Românească.', rau: 'Nu au fost doi domni. Același om, Cuza, a fost ales de ambele țări. De aceea, alegerea a fost dublă.' }, s: { obiecte: ALEGERE } },
  { c: 'B', poza: 'arata', t: 'Cuza a avut sfetnici pricepuți, iar cel mai cunoscut a fost Mihail Kogălniceanu. Împreună au lucrat ca unirea să fie deplină. În o mie opt sute șaizeci și doi, cele două țări au avut un singur guvern și o singură capitală, București. Noul stat a început să fie numit România.', s: { obiecte: [...KOGA.slice(0, 2), ...ROMANIA.slice(2)] } },
  { c: 'B', q: { text: 'Ce s-a întâmplat în 1862?', rostit: 'Ce s-a întâmplat în o mie opt sute șaizeci și doi?', var: ['un singur guvern, capitala București', 'Marea Unire', 'prima alegere a lui Cuza'], corect: 'un singur guvern, capitala București', bine: 'Corect! Atunci unirea a devenit deplină, cu un guvern și o capitală.', rau: 'Cuza fusese ales în o mie opt sute cincizeci și nouă. În o mie opt sute șaizeci și doi, țara a avut un singur guvern și capitala la București.' }, s: { obiecte: ROMANIA } },
  { c: 'B', poza: 'arata', t: 'Cuza a făcut și reforme, adică schimbări importante. Prin legea școlii din o mie opt sute șaizeci și patru, școala primară a devenit obligatorie și gratuită. Tot atunci, țăranii, care munceau pământul boierilor, au primit pământ al lor.', s: { obiecte: REFORME } },
  { c: 'B', poza: 'arata', t: 'S-au deschis și primele universități moderne ale țării: la Iași, în o mie opt sute șaizeci, și la București, în o mie opt sute șaizeci și patru. Universitatea din Iași poartă azi numele lui Cuza.', s: { obiecte: UNIV } },
  { c: 'B', q: { text: 'Ce a schimbat legea școlii din 1864?', rostit: 'Ce a schimbat legea școlii din o mie opt sute șaizeci și patru?', var: ['toți copiii mergeau gratuit la școala primară', 'școala devenea doar pentru boieri', 'se închideau școlile'], corect: 'toți copiii mergeau gratuit la școala primară', bine: 'Bravo! Școala primară a devenit obligatorie și gratuită.', rau: 'Legea lui Cuza a deschis școala pentru toți: primară, obligatorie și gratuită.' }, s: { obiecte: cu(REFORME, 'f1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Nu toți au fost mulțumiți de schimbări, iar în o mie opt sute șaizeci și șase Cuza a trebuit să părăsească domnia. Dar Unirea a rămas! Țara a mers mai departe, iar următorul conducător a fost Carol, despre care vom învăța curând.', s: { obiecte: PLECARE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Așezăm faptele pe axa timpului. Aici, între două liniuțe vecine sunt doar cinci ani, pentru că totul s-a petrecut repede. Începem cu adunările din o mie opt sute cincizeci și șapte și dubla alegere din o mie opt sute cincizeci și nouă.', s: { obiecte: [AXA, ...E57(true), ...E59(true), ...LEG.slice(0, 2)] } },
  { c: 'C', poza: 'gandeste', t: 'Pun și eu: guvernul unic, în o mie opt sute șaizeci și doi, și legea școlii, în o mie opt sute șaizeci și patru.', s: { obiecte: [AXA, ...E57(), ...E59(), ...E62(true), ...E64(true), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani au trecut de la dubla alegere (1859) până la legea școlii (1864)?', rostit: 'Câți ani au trecut de la dubla alegere, din o mie opt sute cincizeci și nouă, până la legea școlii, din o mie opt sute șaizeci și patru?', var: [5, 15, 3], corect: 5, bine: 'Corect! O mie opt sute șaizeci și patru minus o mie opt sute cincizeci și nouă fac cinci ani.', rau: 'Scădem: o mie opt sute șaizeci și patru minus o mie opt sute cincizeci și nouă fac cinci ani.' }, s: { obiecte: [AXA, ...E57(), ...E59(true), ...E62(), ...E64(true), ...LEG] } },
  { c: 'B', q: { text: 'Cât a domnit Cuza (1859 – 1866)?', rostit: 'Cât a domnit Cuza, de la o mie opt sute cincizeci și nouă până la o mie opt sute șaizeci și șase?', var: ['șapte ani', 'șaptezeci de ani', 'un an'], corect: 'șapte ani', bine: 'Bravo! Doar șapte ani, dar plini de schimbări importante.', rau: 'O mie opt sute șaizeci și șase minus o mie opt sute cincizeci și nouă fac șapte ani.' }, s: { obiecte: [AXA, ...E57(), ...E59(true), ...E62(), ...E64(), ...E66(true), ...LEG] } },
  { c: 'B', q: { text: 'Anul 1859 face parte din secolul:', rostit: 'Anul o mie opt sute cincizeci și nouă face parte din secolul:', var: ['al nouăsprezecelea', 'al optsprezecelea', 'al douăzecilea'], corect: 'al nouăsprezecelea', bine: 'Corect! Tăiem ultimele două cifre, rămâne optsprezece, adunăm unu: secolul al nouăsprezecelea.', rau: 'Tăiem ultimele două cifre: rămâne optsprezece. Adunăm unu și obținem secolul al nouăsprezecelea.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: Unirea Principatelor nu este Marea Unire. În o mie opt sute cincizeci și nouă s-au unit doar Moldova și Țara Românească. De aceea i se spune și Mica Unire. Transilvania și alte ținuturi s-au unit abia în o mie nouă sute optsprezece.', s: { obiecte: DOUA_UNIRI } },
  { c: 'B', q: { text: 'Transilvania a făcut parte din Unirea Principatelor din 1859?', rostit: 'Transilvania a făcut parte din Unirea Principatelor din o mie opt sute cincizeci și nouă?', var: ['nu, abia la Marea Unire', 'da, încă de atunci'], corect: 'nu, abia la Marea Unire', bine: 'Corect! În o mie opt sute cincizeci și nouă s-au unit doar Moldova și Țara Românească. Transilvania s-a unit în o mie nouă sute optsprezece.', rau: 'Unirea Principatelor a cuprins doar Moldova și Țara Românească. Transilvania s-a unit la Marea Unire, în o mie nouă sute optsprezece.' }, s: { obiecte: DOUA_UNIRI } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: la dubla alegere nu au fost aleși doi domni. A fost un singur om, Alexandru Ioan Cuza, ales de două ori, de fiecare țară.', s: { obiecte: ALEGERE } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Cuza nu a fost rege. A fost domn. Primul rege al României va fi Carol I, mai târziu.', s: { obiecte: KOGA.slice(0, 1).concat(et('k4', 'Cuza: DOMN, nu rege', 312, 290, '#fecaca', 22)) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Unirea e în jurul nostru. Pe douăzeci și patru ianuarie, în multe școli, copiii joacă Hora Unirii. În multe orașe există o Piață a Unirii sau o stradă Cuza Vodă. Iar școala ta e gratuită și datorită legii lui Cuza.', s: { obiecte: SCOALA } },
  { c: 'C', poza: 'bucuros', t: 'În orașul meu e chiar o Piață a Unirii! Acum știu de unde îi vine numele.' },
  { c: 'B', q: { text: 'Clasa ta pregătește serbarea de 24 ianuarie. Ce eveniment sărbătoriți?', rostit: 'Clasa ta pregătește serbarea de douăzeci și patru ianuarie. Ce eveniment sărbătoriți?', var: ['Unirea Principatelor', 'Marea Unire', 'descoperirea Americii'], corect: 'Unirea Principatelor', bine: 'Bravo! Pe douăzeci și patru ianuarie sărbătorim Unirea Principatelor.', rau: 'Marea Unire o sărbătorim pe întâi decembrie. Pe douăzeci și patru ianuarie sărbătorim Unirea Principatelor.' }, s: { obiecte: SCOALA } },
  { c: 'B', poza: 'arata', t: 'Data viitoare când te prinzi în Hora Unirii, amintește-ți de Alecsandri, de dubla alegere și de Cuza. Hora e chiar semnul unirii: toți se țin de mână.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre Cuza și Unire.', s: { obiecte: [], card: { titlu: '⭐ Alexandru Ioan Cuza și Unirea', randuri: ['1859: dubla alegere, la Iași și la București: același domn, Cuza.', '1862: un singur guvern, capitala București, numele România.', '1864: școala primară obligatorie și gratuită; pământ pentru țărani.', 'Unirea Principatelor (Mica Unire) nu este Marea Unire din 1918.', '24 ianuarie: Ziua Unirii; Hora Unirii, de Vasile Alecsandri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cuza: dubla alegere în o mie opt sute cincizeci și nouă; reformele din o mie opt sute șaizeci și patru.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cine a fost ales domn în ambele principate?', null, 'Alexandru Ioan Cuza', ['Mihai Viteazul', 'Ștefan cel Mare'], 'Alexandru Ioan Cuza a fost ales la Iași și la București.'),
    b('Cine a scris „Hora Unirii”?', null, 'Vasile Alecsandri', ['Ion Creangă', 'Mihai Eminescu'], 'Poetul Vasile Alecsandri a scris Hora Unirii.'),
    b('Care a devenit capitala țării unite?', null, 'București', ['Iași', 'Cluj'], 'Bucureștiul a devenit capitala în o mie opt sute șaizeci și doi.'),
    // mediu
    e('Cum se numea cel mai cunoscut sfetnic al lui Cuza?', null, 'Mihail Kogălniceanu', ['Nicolae Bălcescu', 'Grigore Ureche'], 'Mihail Kogălniceanu l-a ajutat pe Cuza la reforme.'),
    e('Ce au primit țăranii în 1864?', 'Ce au primit țăranii în o mie opt sute șaizeci și patru?', 'pământ', ['castele', 'corăbii'], 'Prin reforma lui Cuza, țăranii au primit pământ.'),
    e('Ce universitate poartă numele lui Cuza?', null, 'cea din Iași', ['cea din Cluj', 'cea din Timișoara'], 'Universitatea din Iași se numește Alexandru Ioan Cuza.'),
    // de gândire
    e('De ce a fost isteață dubla alegere?', null, 'regula nu cerea doi oameni diferiți', ['marile puteri au cerut-o', 'Cuza avea doi frați gemeni'], 'Regula spunea doar că fiecare țară își alege domnul.'),
    e('Care unire a fost prima, în timp?', null, 'Unirea Principatelor', ['Marea Unire'], 'O mie opt sute cincizeci și nouă e înainte de o mie nouă sute optsprezece.'),
  ];
}
