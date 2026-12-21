// Educație civică, clasa a IV-a (varianta Completă): Cinstea și necinstea, pe larg. Omul cinstit: nu ia ce nu e al lui,
// dă înapoi ce găsește și ce împrumută, se poartă corect la bani, la joc și la școală, își respectă înțelegerile; formele
// necinstei (furtul, înșelăciunea, trișatul, păstrarea lucrurilor găsite, „împrumutul” fără să întrebi); de ce contează:
// încrederea și dreptatea; exersăm: sortăm situații; capcane: „am găsit, e al meu”, „e un lucru mic” (proverbul „Cine fură
// azi un ou, mâine va fura un bou”), „e al școlii, nu al cuiva”, „toți trișează”, „l-am luat doar împrumut”; aplicăm: cutia
// cu obiecte găsite a clasei și repararea unei necinstiri. Întâmplare originală: „Plicul cu cartonașe”, de Bali.
// Varianta De bază: cl4-civica-cinste. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-cinste-complet', baza: 'cl4-civica-cinste', titlu: 'Cinstea și necinstea', icon: '🤝', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-cinste'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const PLIC = [ob('pl', '✉️', 'plicul găsit', 150, 130, 100), ob('cart', '🃏', 'cartonașele rare', 330, 130, 90), ob('bog', '🧒', 'Bogdan', 500, 130, 90),
  et('nume', 'Pe plic: Teo, clasa a III-a', 312, 280, '#fde68a', 21)];
const DOUA = [
  et('tc', 'CINSTE', 160, 45, '#bbf7d0', 24), et('tn', 'NECINSTE', 464, 45, '#fecaca', 24),
  et('c1', 'nu iau ce nu e al meu', 160, 110, '#dcfce7', 18), et('c2', 'dau înapoi ce găsesc', 160, 165, '#dcfce7', 18), et('c3', 'dau înapoi ce împrumut', 160, 220, '#dcfce7', 18), et('c4', 'joc corect', 160, 275, '#dcfce7', 18),
  et('n1', 'fur', 464, 110, '#fee2e2', 18), et('n2', 'păstrez ce am găsit', 464, 165, '#fee2e2', 18), et('n3', 'iau fără să întreb', 464, 220, '#fee2e2', 18), et('n4', 'trișez, înșel', 464, 275, '#fee2e2', 18),
];
const UNDE = [ob('u1', '🪙', 'la bani', 110, 130, 80), ob('u2', '🎲', 'la joc', 250, 130, 80), ob('u3', '📝', 'la școală', 390, 130, 80), ob('u4', '🤝', 'în înțelegeri', 530, 130, 80)];
const DECE = [ob('d1', '🔒', 'încredere', 170, 130, 100), ob('d2', '⚖️', 'dreptate', 454, 130, 100), et('d3', 'Fără cinste, nimeni nu mai are încredere în nimeni.', 312, 280, '#fde68a', 19)];
const SORT = [
  et('f1', 'Dau înapoi cartea împrumutată, la timp.', 312, 60, '#e5e7eb', 19), et('f2', 'Mut pionul pe ascuns, ca să câștig.', 312, 125, '#e5e7eb', 19),
  et('f3', 'Spun la casă că am primit rest prea mult.', 312, 190, '#e5e7eb', 19), et('f4', 'Iau creioanele școlii acasă, pentru mine.', 312, 255, '#e5e7eb', 19),
  et('f5', 'Îi spun colegului că i-a căzut un bănuț.', 312, 320, '#e5e7eb', 19),
];
const SORTAT = cu(cu(SORT, ['f1', 'f3', 'f5'], { bg: '#bbf7d0' }), ['f2', 'f4'], { bg: '#fecaca' });
const SCUZE = [
  { ...et('s1', 'Am găsit, e al meu!', 160, 70, '#fecaca', 22), tai: true }, { ...et('s2', 'E un lucru mic!', 464, 70, '#fecaca', 22), tai: true },
  { ...et('s3', 'E al școlii, nu al cuiva!', 160, 160, '#fecaca', 22), tai: true }, { ...et('s4', 'Toți trișează!', 464, 160, '#fecaca', 22), tai: true },
  { ...et('s5', 'L-am luat doar împrumut!', 312, 250, '#fecaca', 22), tai: true },
];
const PROVERB = [ob('p1', '🥚', '', 200, 120, 90), { k: 'p2', w: '➜', m: 44, x: 312, y: 120 }, ob('p3', '🐂', '', 424, 120, 90),
  et('p4', 'Cine fură azi un ou, mâine va fura un bou.', 312, 260, '#fde68a', 21)];
const CUTIA = [ob('cu', '📦', 'Obiecte găsite', 312, 120, 120), ob('c1', '🧤', '', 150, 260, 60), ob('c2', '✏️', '', 260, 260, 60), ob('c3', '🧢', '', 370, 260, 60), ob('c4', '🔑', '', 480, 260, 60)];
const REPAR = [et('r1', '🙋 Recunosc ce am luat.', 312, 80, '#dcfce7', 24), et('r2', '↩️ Dau înapoi.', 312, 160, '#dcfce7', 24), et('r3', '🙏 Îmi cer iertare și repar paguba.', 312, 240, '#dcfce7', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre cinste și necinste. Încep cu un plic găsit în curtea școlii.', s: { obiecte: [ob('in', '🤝', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Bogdan colecționa cartonașe cu animale. Într-o pauză, a găsit în curte un plic plin cu cartonașe, chiar cele care îi lipseau din colecție. Pe plic scria: Teo, clasa a treia.', s: { obiecte: PLIC } },
  { c: 'C', poza: 'gandeste', t: 'Ce tentație! Nimeni nu l-a văzut când l-a găsit.' },
  { c: 'B', poza: 'arata', t: 'Exact asta i-a trecut și lui Bogdan prin cap. Ținem minte plicul și vedem ce a ales. Întâi, să înțelegem ce este cinstea.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Omul cinstit nu ia ce nu e al lui, dă înapoi ce găsește și ce împrumută și joacă corect. Opusul este necinstea: furtul, înșelăciunea, trișatul, păstrarea lucrurilor găsite sau luatul fără să întrebi.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Care faptă este necinstită?', var: ['iau penarul colegului fără să-l întreb', 'dau înapoi cartea împrumutată', 'joc după reguli'], corect: 'iau penarul colegului fără să-l întreb', bine: 'Corect! Chiar dacă îl dai înapoi, l-ai luat fără voia lui.', rau: 'Să dai înapoi ce împrumuți și să joci după reguli sunt fapte cinstite. Să iei fără să întrebi e necinstit.' } },
  { c: 'B', poza: 'arata', t: 'Cinstea se vede peste tot: la bani, când primești rest prea mult; la joc, când nu trișezi; la școală, când lucrezi {singur} la test; și în înțelegeri, când faci ce ai promis.', s: { obiecte: UNDE } },
  { c: 'B', poza: 'arata', t: 'De ce contează? Pentru că fără cinste nimeni n-ar mai avea încredere în nimeni. Ți-ar fi frică să lași ghiozdanul în clasă sau să împrumuți o carte. Cinstea face ca lucrurile să fie drepte pentru toți.', s: { obiecte: DECE } },
  { c: 'C', poza: 'gandeste', t: 'Adică în clasa în care toți sunt cinstiți poți să-ți lași fără grijă penarul pe bancă.' },
  { c: 'B', q: { text: 'Ce pierde cel necinstit?', var: ['încrederea celorlalți', 'nimic', 'doar timp'], corect: 'încrederea celorlalți', bine: 'Bravo! Iar încrederea se câștigă greu înapoi.', rau: 'Cel necinstit poate câștiga ceva pe moment, dar pierde încrederea celorlalți.' }, s: { obiecte: DECE } },
  { c: 'B', q: { text: 'Ai împrumutat o carte de la un prieten pentru o săptămână. Ce e cinstit?', var: ['o dau înapoi la timp, întreagă', 'o păstrez, că mi-a plăcut', 'o dau altcuiva'], corect: 'o dau înapoi la timp, întreagă', bine: 'Corect! Așa prietenul îți va mai împrumuta și altă dată.', rau: 'Cartea nu e a ta. O dai înapoi la timp și întreagă, cum ați stabilit.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt cinci fapte. Care sunt cinstite și care nu?', s: { obiecte: SORT } },
  { c: 'C', poza: 'gandeste', t: 'Cartea dată înapoi, restul spus la casă și bănuțul colegului sunt cinstite. Pionul mutat pe ascuns și creioanele luate acasă nu.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Și creioanele școlii sunt ale tuturor, nu ale cuiva anume. Dacă le iei acasă, le iei de la toți colegii.', s: { obiecte: SORTAT } },
  { c: 'B', q: { text: 'La un joc, colegul tău mută pionul pe ascuns. Ce îi spui?', var: ['hai să jucăm corect', 'mut și eu pe ascuns', 'nu-i spun nimic'], corect: 'hai să jucăm corect', bine: 'Bravo! Un joc e frumos doar dacă e corect pentru toți.', rau: 'Dacă trișezi și tu sau taci, jocul nu mai e corect. Îi spui, prietenos, să jucați corect.' } },
  { c: 'B', q: { text: 'Primești la magazin rest cu 5 lei mai mult. Ce faci?', rostit: 'Primești la magazin rest cu cinci lei mai mult. Ce faci?', var: ['îi dau înapoi', 'îi păstrez, e greșeala lor', 'cumpăr bomboane cu ei'], corect: 'îi dau înapoi', bine: 'Corect! Altfel, vânzătorul ar plăti din banii lui.', rau: 'Chiar dacă greșeala nu e a ta, banii nu sunt ai tăi. Îi dai înapoi.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele: scuzele pe care și le spune cel necinstit. Prima: Am găsit, e al meu! Nu. Un lucru pierdut are un proprietar, care îl caută. Ca plicul lui Teo, pe care scria chiar numele lui.', s: { obiecte: SCUZE } },
  { c: 'B', poza: 'arata', t: 'A doua: E un lucru mic! Cinstea nu are mărime. Un proverb vechi spune: Cine fură azi un ou, mâine va fura un bou. Cine se obișnuiește cu necinstea în lucruri mici o face apoi și în lucruri mari.', s: { obiecte: PROVERB } },
  { c: 'B', q: { text: 'Ce înseamnă proverbul Cine fură azi un ou, mâine va fura un bou?', var: ['necinstea mică duce la necinste mare', 'ouăle sunt scumpe', 'boii sunt la fermă'], corect: 'necinstea mică duce la necinste mare', bine: 'Bravo! De aceea suntem cinstiți și în lucrurile mici.', rau: 'Proverbul nu e despre ouă și boi. Spune că necinstea mică, dacă devine obicei, duce la necinste mare.' }, s: { obiecte: PROVERB } },
  { c: 'B', poza: 'arata', t: 'A treia: E al școlii, nu al cuiva! Lucrurile comune, cărțile bibliotecii, mingile de la sport, sunt ale tuturor. A patra: Toți trișează! Nu toți. Și chiar dacă ar fi mulți, trișatul rămâne necinste.', s: { obiecte: cu(SCUZE, ['s3', 's4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A cincea: L-am luat doar împrumut! Un împrumut se cere. Dacă iei ceva fără să întrebi, chiar și pentru puțin timp, proprietarul nu știe unde e și se îngrijorează.', s: { obiecte: cu(SCUZE, 's5', { lumina: true }) } },
  { c: 'B', q: { text: 'Iei mingea clasei vecine în pauză, fără să întrebi, și o aduci înapoi la final. E cinstit?', var: ['nu, trebuia să cer voie', 'da, am adus-o înapoi'], corect: 'nu, trebuia să cer voie', bine: 'Corect! Un împrumut se cere, nu se ia.', rau: 'Chiar dacă ai adus-o înapoi, colegii au căutat-o îngrijorați. Un împrumut se cere.' } },
  { c: 'C', poza: 'gandeste', t: 'Și ce a făcut până la urmă Bogdan cu plicul?' },
  { c: 'B', poza: 'bucuros', t: 'L-a dus în clasa a treia și i l-a dat lui Teo. Teo plângea de dimineață, crezând că l-a pierdut pentru totdeauna. De bucurie, i-a dăruit lui Bogdan două cartonașe dublate. Iar de atunci fac schimb de cartonașe în fiecare pauză.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplici la tine. Clasa poate avea o cutie pentru obiecte găsite. Ce găsește cineva pune în cutie, iar cine a pierdut ceva se uită întâi acolo.', s: { obiecte: CUTIA } },
  { c: 'B', q: { text: 'Găsești o pereche de mănuși în clasă. Unde le pui?', var: ['în cutia cu obiecte găsite', 'în ghiozdanul meu', 'pe jos, unde erau'], corect: 'în cutia cu obiecte găsite', bine: 'Bravo! Acolo le va căuta proprietarul.', rau: 'În ghiozdanul tău nu le va găsi nimeni, iar pe jos se pot pierde. Le pui în cutia cu obiecte găsite.' }, s: { obiecte: CUTIA } },
  { c: 'B', poza: 'arata', t: 'Și dacă ai greșit și ai luat ceva ce nu era al tău? Se poate repara, în trei pași: recunoști, dai înapoi, îți ceri iertare și repari paguba, dacă ai stricat ceva.', s: { obiecte: REPAR } },
  { c: 'B', q: { text: 'Ai luat acasă, fără să întrebi, o carioca a colegului. Ce faci a doua zi?', var: ['i-o dau înapoi și îmi cer iertare', 'o ascund', 'o arunc, să nu afle'], corect: 'i-o dau înapoi și îmi cer iertare', bine: 'Foarte bine! Ai reparat greșeala și ai păstrat încrederea colegului.', rau: 'Dacă o ascunzi sau o arunci, necinstea crește. O dai înapoi și îți ceri iertare.' } },
  { c: 'C', poza: 'bucuros', t: 'Mâine propun doamnei învățătoare cutia cu obiecte găsite!' },
  { c: 'B', poza: 'bucuros', t: 'Ce idee bună! Și amintește-ți de Bogdan: o faptă cinstită i-a adus un prieten nou. Cinstea nu te face mai sărac, ci mai bogat în încredere.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre cinste.', s: { obiecte: [], card: { titlu: '⭐ Cinstea și necinstea', randuri: ['Cinstea: nu iau ce nu e al meu, dau înapoi ce găsesc și ce împrumut.', 'Necinstea: furtul, înșelăciunea, trișatul, luatul fără să întreb.', 'Cinstea nu are mărime: și un lucru mic contează.', 'Lucrurile școlii sunt ale tuturor.', 'Dacă am greșit: recunosc, dau înapoi, îmi cer iertare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Omul cinstit nu ia ce nu e al lui și dă înapoi ce găsește și ce împrumută.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care este opusul cinstei?', null, 'necinstea', ['bunătatea', 'curajul']),
    b('Găsești o minge pe terenul de sport. Ce faci?', null, 'o duc la profesor', ['o iau acasă', 'o arunc peste gard']),
    b('Care faptă este cinstită?', null, 'dau înapoi ce împrumut', ['trișez la joc', 'iau fără să întreb']),
    // mediu
    e('Ce pierde cel necinstit?', null, 'încrederea celorlalți', ['nimic', 'ghiozdanul'], 'Fără cinste, nimeni nu mai are încredere.'),
    e('Creioanele din clasă sunt ale...', null, 'tuturor', ['nimănui', 'celui care le ia primul'], 'Lucrurile comune sunt ale tuturor.'),
    e('Completează: Cine fură azi un ou...', null, 'mâine va fura un bou', ['mâine va avea o găină', 'e un om harnic'], 'Necinstea în lucruri mici duce la necinste în lucruri mari.'),
    // de gândire
    e('Iei mingea altuia fără să întrebi și o aduci înapoi. E cinstit?', null, 'nu, un împrumut se cere', ['da, am adus-o'], 'Un împrumut se cere, nu se ia.'),
    e('Ai luat ceva ce nu era al tău. Care e primul pas?', null, 'recunosc', ['ascund lucrul', 'dau vina pe altul'], 'Repari în trei pași: recunoști, dai înapoi, îți ceri iertare.'),
  ];
}
