// Limba modernă 1 (engleză), clasa a III-a, varianta Completă: felicitarea – cele cinci părți (adresarea Dear Mia,
// urarea, mesajul personal, încheierea Love / With love / Best wishes, semnătura); urări pentru mai multe ocazii
// (Happy New Year, Happy Easter, Merry Christmas, Happy Name Day, Congratulations, Good luck, Get well soon, Thank you
// for…); capcanele: virgula după Dear Mia și după Love, Merry doar cu Christmas, literele mari, urarea potrivită
// ocaziei (Good luck înainte, Congratulations după), semnătura este numele celui care scrie; aplicăm: citim o
// felicitare de ziua numelui și scriem un bilet de mulțumire. Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-felicitarea-complet', baza: 'cl3-engleza-felicitarea', titlu: 'Dear friend: scriem o felicitare', icon: '💌', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-felicitarea'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Dear Tom, Happy Name Day! You are a great friend. Have fun today! Best wishes, Aunt Sara.', 'Dear Aunt Sara, Thank you for the lovely card! I like it very much. Love, Tom.', 'Dear Mia, Happy Birthday! Have a lovely day! With love, Tom', 'Happy: Happy Birthday, Happy New Year, Happy Easter', 'Dear Mum, Happy Easter! I love you! With love,', 'You are seventy today! Have a lovely day!', 'You are ten today! Have a lovely day!', 'Dear Ana, Happy Birthday! Love, Tom.', 'Dear Leo, Happy Birthday! Have fun!', 'Dear Mia, Happy Easter, Christmas', 'Thank you for the lovely card!', 'Dear Grandpa, Happy Birthday!', 'You are a great friend', 'Congratulations, Ana!', 'Get well soon, Ana!', 'With love, Grandpa!', 'Congratulations', 'Good luck, Ana!', 'Love, With love', 'Merry Christmas', 'Happy Birthday', 'Happy Name Day', 'Happy New Year', 'Have fun today', 'Merry Birthday', 'With love, Tom', 'Get well soon', 'Love, Grandma', 'Dear Grandma', 'Easter Happy', 'Happy Easter', 'Merry Easter', 'Best wishes', 'Aunt Sara', 'Christmas', 'Good luck', 'Love, Mia', 'Thank you', 'Very good', 'Well done', 'With love', 'Dear Mia', 'Have fun', 'Grandma', 'Grandpa', 'Hello', 'Merry', 'Aunt', 'Dear', 'Yes'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const PLIC = { k: 'plic', e: '💌', x: 560, y: 60, m: 64 };
// o parte a felicitării: cartonaș cu textul și numele părții dedesubt
const parte = (k, w, l, y, alt = {}) => ({ k, w, l, box: true, m: 26, x: 300, y, ...alt });
const ADRESAREA = parte('p1', 'Dear Mia,', 'adresarea', 50);
const URAREA = parte('p2', 'Happy Birthday!', 'urarea', 125);
const MESAJUL = parte('p3', 'You are ten today! Have a lovely day!', 'mesajul', 200, { m: 22 });
const INCHEIEREA = parte('p4', 'With love,', 'încheierea', 275);
const SEMNATURA = parte('p5', 'Tom', 'semnătura', 345);
const ocazie = (k, e, w, x, y = 150) => ({ k, e, l: w, x, y, m: 90 });
const bun = (k, w, y, alt = {}) => ({ k, w, box: true, bg: '#bbf7d0', m: 30, x: 312, y, ...alt });
const gresit = (k, w, y, alt = {}) => ({ k, w, box: true, bg: '#fecdd3', tai: true, m: 30, x: 312, y, ...alt });
// felicitarea primită de Tom (text original)
const SARA = ['Dear Tom,', 'Happy Name Day!', 'You are a great friend.', 'Have fun today!', 'Best wishes,', 'Aunt Sara'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre felicitări. Aflăm din ce părți se face o felicitare, învățăm urări pentru multe ocazii și vedem cum o scriem corect.', s: { obiecte: [{ k: 'plic', e: '💌', x: 312, y: 150, m: 140 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Dear Ana, Happy Birthday! Love, Tom. Asta știu deja!', s: { obiecte: [PLIC], creta: ['Dear Ana,', 'Happy Birthday!', 'Love, Tom'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! O felicitare aduce bucurie cuiva drag. O trimitem de ziua lui, de sărbători, când e bolnav sau ca să-i mulțumim pentru ceva.', s: { obiecte: [ocazie('o1', '🎂', 'ziua lui', 100), ocazie('o2', '🎄', 'sărbători', 240), ocazie('o3', '🤒', 'e bolnav', 380), ocazie('o4', '🎁', 'mulțumim', 520)], creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O felicitare are cinci părți. Prima este adresarea: cuvântul Dear, numele și o virgulă. Dear înseamnă drag sau dragă.', s: { obiecte: [PLIC, { ...ADRESAREA, lumina: true }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua parte este urarea: Happy Birthday! A treia este mesajul, una sau două propoziții numai pentru acel prieten: You are ten today! Have a lovely day!', s: { obiecte: [PLIC, ADRESAREA, { ...URAREA, lumina: true }, { ...MESAJUL, lumina: true }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A patra parte este încheierea: Love, With love sau Best wishes, urmată tot de o virgulă. Ultima este semnătura, adică numele celui care a scris: Tom.', s: { obiecte: [PLIC, ADRESAREA, URAREA, MESAJUL, { ...INCHEIEREA, lumina: true }, { ...SEMNATURA, lumina: true }], creta: [] } },
  { c: 'B', q: { text: 'Cum se numește partea Dear Mia?', rostit: 'Cum se numește partea Dear Mia?', var: ['adresarea', 'urarea', 'semnătura'], corect: 'adresarea', bine: 'Very good! Dear Mia este adresarea: arată cui îi scriem.', rau: 'Dear Mia este adresarea. Urarea este Happy Birthday, iar semnătura este numele de la final.' }, s: { obiecte: [PLIC, { ...ADRESAREA, l: '?', lumina: true }, URAREA, MESAJUL, INCHEIEREA, SEMNATURA], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Urarea se potrivește cu ocazia. De Anul Nou scriem: Happy New Year! De Paște: Happy Easter! Iar de Crăciun: Merry Christmas!', s: { obiecte: [ocazie('o1', '🎆', 'Happy New Year!', 120), ocazie('o2', '🐣', 'Happy Easter!', 312), ocazie('o3', '🎄', 'Merry Christmas!', 504)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'La noi, mulți copii își sărbătoresc și ziua numelui. Atunci le scriem: Happy Name Day! Iar cuiva care a câștigat un concurs îi scriem: Congratulations! Adică: felicitări!', s: { obiecte: [ocazie('o1', '📛', 'Happy Name Day!', 170), ocazie('o2', '🏆', 'Congratulations!', 454)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Înainte de un concurs sau de un test, îi urăm prietenului: Good luck! Adică: baftă, noroc! Iar unui prieten bolnav: Get well soon!', s: { obiecte: [ocazie('o1', '🍀', 'Good luck!', 170), ocazie('o2', '🤒', 'Get well soon!', 454)], creta: [] } },
  { c: 'B', q: { text: '🏆 Sora ta a câștigat concursul de desen. Ce îi scrii?', rostit: 'Sora ta a câștigat concursul de desen. Ce îi scrii?', var: ['Congratulations!', 'Get well soon!', 'Happy New Year!'], corect: 'Congratulations!', bine: 'Well done! Congratulations înseamnă felicitări. O scriem cuiva care a reușit ceva.', rau: 'Când cineva câștigă un concurs, îi scriem Congratulations, adică felicitări.' }, s: { obiecte: [{ k: 'o2', e: '🏆', x: 312, y: 150, m: 130 }], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum scrii tu, {nume}. Bunicul împlinește șaptezeci de ani. Bunicul se spune Grandpa. Cum începi felicitarea?', s: { obiecte: [{ k: 'bunic', e: '👴', x: 540, y: 80, m: 90 }, { k: 'tort', e: '🎂', x: 540, y: 200, m: 70 }], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Dear Grandpa, Happy Birthday!', s: { obiecte: [{ k: 'bunic', e: '👴', x: 540, y: 80, m: 90 }], creta: ['Dear Grandpa,', 'Happy Birthday!'], cretaY: 60 } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ai pus adresarea, cu virgulă, și urarea. Acum adaugă un mesaj numai pentru bunicul.' },
  { c: 'C', poza: 'gandeste', t: 'You are seventy today! Have a lovely day!', s: { obiecte: [{ k: 'bunic', e: '👴', x: 540, y: 80, m: 90 }], creta: ['Dear Grandpa,', 'Happy Birthday!', 'You are seventy today!', 'Have a lovely day!'], cretaY: 60 } },
  { c: 'C', poza: 'gandeste', t: 'Și la final scriu: With love, Grandpa!', s: { obiecte: [{ k: 'bunic', e: '👴', x: 540, y: 80, m: 90 }], creta: ['Dear Grandpa,', 'Happy Birthday!', 'You are seventy today!', 'Have a lovely day!', 'With love, Grandpa'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'Aproape! Grandpa este sus, în adresare, pentru că lui îi scriem. Jos semnează cel care a scris felicitarea, adică tu. De exemplu: With love, Tom.', s: { obiecte: [gresit('g1', 'With love, Grandpa', 110), bun('g2', 'With love, Tom', 220)], creta: [] } },
  { c: 'B', q: { text: 'Mia îi scrie bunicii. Ce scrie la final?', rostit: 'Mia îi scrie bunicii. Ce scrie la final?', var: ['Love, Mia', 'Love, Grandma', 'Dear Mia'], corect: 'Love, Mia', bine: 'Very good! Mia a scris felicitarea, deci semnează ea: Love, Mia.', rau: 'La final semnează cine a scris, adică Mia: Love, Mia. Grandma apare sus: Dear Grandma.' }, s: { obiecte: [{ k: 'mia', e: '👧', l: 'Mia', x: 200, y: 150, m: 100 }, { k: 'bunica', e: '👵', l: 'Grandma', x: 424, y: 150, m: 100 }], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană este virgula. O punem după Dear Mia și după With love. Dar între Dear și nume nu punem virgulă.', s: { obiecte: [bun('v1', 'Dear Mia,', 80), bun('v2', 'With love,', 160), gresit('v3', 'Dear, Mia', 260)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Merry merge doar cu Christmas. Pentru toate celelalte ocazii spunem Happy: Happy Birthday, Happy New Year, Happy Easter.', s: { obiecte: [bun('v1', 'Merry Christmas!', 80), bun('v2', 'Happy Birthday!', 160), gresit('v3', 'Merry Birthday!', 260)], creta: [] } },
  { c: 'B', q: { text: 'Care urare este scrisă corect?', var: ['Happy Easter!', 'Merry Easter!', 'Easter Happy!'], corect: 'Happy Easter!', bine: 'Well done! Merry merge doar cu Christmas. De Paște spunem Happy Easter.', rau: 'De Paște spunem Happy Easter. Merry folosim doar în Merry Christmas.' }, s: { obiecte: [{ k: 'ou', e: '🐣', x: 312, y: 150, m: 130 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: literele mari. Numele oamenilor, cuvântul Dear de la început și sărbătorile se scriu cu literă mare: Dear Mia, Happy Easter, Christmas.', s: { obiecte: [], creta: ['Dear Mia, Grandpa, Aunt Sara', 'Christmas, Easter, New Year'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: urarea trebuie să se potrivească cu momentul. Good luck scriem înainte de concurs, ca să-i dăm curaj. Congratulations scriem după, când prietenul a câștigat.', s: { obiecte: [{ k: 'o1', e: '🍀', l: 'înainte: Good luck!', x: 170, y: 150, m: 90 }, { k: 'o2', e: '🏆', l: 'după: Congratulations!', x: 454, y: 150, m: 90 }], creta: [] } },
  { c: 'B', q: { text: '🏊 Mâine colegul tău are un concurs de înot. Ce îi scrii azi?', rostit: 'Mâine colegul tău are un concurs de înot. Ce îi scrii azi?', var: ['Good luck!', 'Congratulations!', 'Get well soon!'], corect: 'Good luck!', bine: 'Very good! Concursul încă nu a avut loc, deci îi urăm Good luck, baftă.', rau: 'Concursul e mâine, deci îi urăm Good luck, baftă. Congratulations îi scriem după ce câștigă.' }, s: { obiecte: [{ k: 'inot', e: '🏊', x: 312, y: 150, m: 130 }], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Tom a primit o felicitare. Citește-o cu mine: Dear Tom, Happy Name Day! You are a great friend. Have fun today! Best wishes, Aunt Sara.', s: { obiecte: [PLIC], creta: SARA, cretaY: 40 } },
  { c: 'B', poza: 'arata', t: 'You are a great friend înseamnă: ești un prieten minunat. Have fun today înseamnă: distracție plăcută azi. Iar Aunt înseamnă mătușă.' },
  { c: 'B', q: { text: 'Cine i-a trimis felicitarea lui Tom?', var: ['mătușa Sara', 'Tom', 'bunica'], corect: 'mătușa Sara', bine: 'Very good! Semnătura, Aunt Sara, ne spune cine a scris felicitarea.', rau: 'Ne uităm la semnătură, la final: Aunt Sara, adică mătușa Sara.' } },
  { c: 'B', q: { text: 'Ce sărbătorește Tom?', var: ['ziua numelui', 'ziua de naștere', 'Crăciunul'], corect: 'ziua numelui', bine: 'Yes! Happy Name Day este urarea de ziua numelui.', rau: 'Urarea este Happy Name Day, deci Tom își sărbătorește ziua numelui.' } },
  { c: 'B', poza: 'arata', t: 'Tom îi răspunde mătușii cu un bilet de mulțumire: Dear Aunt Sara, Thank you for the lovely card! I like it very much. Love, Tom.', s: { obiecte: [{ ...PLIC, e: '✉️' }], creta: ['Dear Aunt Sara,', 'Thank you for the lovely card!', 'I like it very much.', 'Love, Tom'], cretaY: 80 } },
  { c: 'C', poza: 'bucuros', t: 'Și eu fac o felicitare pentru mama: Dear Mum, Happy Easter! I love you! With love, și numele meu.', s: { obiecte: [{ ...PLIC, e: '🐣' }], creta: ['Dear Mum,', 'Happy Easter!', 'I love you!', 'With love, ...'], cretaY: 80 } },
  { c: 'B', q: { text: '🎆 Ce urare scrii pe o felicitare de Anul Nou?', rostit: 'Ce urare scrii pe o felicitare de Anul Nou?', var: ['Happy New Year!', 'Happy Easter!', 'Good luck!'], corect: 'Happy New Year!', bine: 'Well done! Happy New Year înseamnă: la mulți ani, de Anul Nou!', rau: 'De Anul Nou urăm Happy New Year. Happy Easter este pentru Paște.' }, s: { obiecte: [{ k: 'an', e: '🎆', x: 312, y: 150, m: 130 }], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată regulile felicitării, pe scurt. Cu ele poți scrie o felicitare pentru orice ocazie!', s: { obiecte: [], creta: [], card: { titlu: '⭐ Felicitarea', randuri: ['Părțile: adresarea, urarea, mesajul, încheierea, semnătura.', 'Dear Mia, Happy Birthday! Have a lovely day! With love, Tom', 'Happy New Year! Happy Easter! Merry Christmas! Happy Name Day!', 'Good luck! Congratulations! Get well soon! Thank you!', 'Virgulă după Dear Mia și după With love. Literă mare la nume.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Felicitarea are cinci părți: adresarea, urarea, mesajul, încheierea și semnătura. Merry merge doar cu Christmas. Good luck: baftă. Congratulations: felicitări.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Dear Mia, este...', 'Ce parte a felicitării este Dear Mia?', 'adresarea', ['urarea', 'semnătura'], 'Adresarea arată cui îi scriem: Dear și numele.'),
    b('Good luck! înseamnă...', 'Ce înseamnă Good luck?', 'Baftă!', ['Felicitări!', 'Pe curând!'], 'Good luck îi urăm cuiva înainte de un concurs sau de un test.'),
    b('Congratulations! înseamnă...', 'Ce înseamnă Congratulations?', 'Felicitări!', ['Mulțumesc!', 'Baftă!'], 'Congratulations îi scriem cuiva care a reușit ceva.'),
    // mediu
    e('🐣 Ce urare scrii de Paște?', 'Ce urare scrii de Paște?', 'Happy Easter!', ['Merry Easter!', 'Happy Name Day!'], 'Merry merge doar cu Christmas. De Paște scriem Happy Easter.'),
    e('Bunica ți-a trimis o felicitare. Cum îi mulțumești?', null, 'Thank you for the lovely card!', ['Get well soon!', 'Good luck!'], 'Mulțumim cu Thank you for și lucrul primit.'),
    e('Care urare este greșită?', null, 'Merry Birthday!', ['Merry Christmas!', 'Happy Birthday!'], 'Merry merge doar cu Christmas. De ziua cuiva spunem Happy Birthday.'),
    // de gândire
    e('Dear Leo, Happy Birthday! Have fun! Ce parte lipsește?', 'Dear Leo, Happy Birthday! Have fun! Ce parte lipsește?', 'încheierea și semnătura', ['adresarea', 'urarea'], 'Avem adresarea, urarea și mesajul. Lipsesc încheierea și numele celui care scrie.'),
    e('📝 Mâine Ana are test la engleză. Ce îi scrii?', 'Mâine Ana are test la engleză. Ce îi scrii?', 'Good luck, Ana!', ['Congratulations, Ana!', 'Get well soon, Ana!'], 'Testul e mâine, deci îi urăm baftă: Good luck.'),
  ];
}
