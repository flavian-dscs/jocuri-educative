// Limba modernă 1 (engleză), clasa a III-a: Scriem o felicitare, mai bogată decât în clasa a II-a (Have a lovely day! You are nine today!; Best wishes, With love; Get well soon!; Thank you for the lovely present!; Happy Mother's Day!). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-felicitarea', titlu: 'Dear friend: scriem o felicitare', icon: '💌', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-felicitarea'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Get well soon! Thank you for the present!', 'Happy Mother’s Day! You are the best mum!', 'Dear Ana, Happy Birthday! Love, Tom.', 'Happy Birthday! Have a lovely day!', 'Happy Birthday! You are ten today!', 'Have a lovely day and a big cake!', 'Thank you for the lovely present!', 'Thank you for the lovely book!', 'Thank you for the present!', 'You are nine today!', 'Happy Mother’s Day', 'Have a lovely day!', 'You are nine today', 'Have a lovely day', 'Best wishes, Tom', 'Merry Christmas!', 'Happy Birthday!', 'Get well soon!', 'With love, Ana', 'With love, Tom', 'Get well soon', 'Good morning!', 'Happy Easter!', 'Best wishes', 'Dear Mia,', 'Very good', 'Well done', 'With love', 'Dear Mia', 'Hello', 'Dear', 'Yes'];
export const CAPITOLE = ['Pornim', 'Urări noi', 'Alte ocazii', 'Scriem împreună', 'Regula'];

const PLIC = { k: 'plic', e: '💌', x: 560, y: 70, m: 70 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Știi deja să scrii o felicitare scurtă. Azi scriem felicitări mai bogate, pentru tot felul de ocazii.' },
  { c: 'C', poza: 'bucuros', t: 'Dear Ana, Happy Birthday! Love, Tom. Asta știu!', s: { obiecte: [PLIC], creta: ['Dear Ana,', 'Happy Birthday!', 'Love, Tom'], cretaY: 90 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Sus scriem cui ne adresăm, cu Dear. La mijloc, urarea. Jos, semnătura. Azi adăugăm la mijloc încă o propoziție frumoasă.', s: { obiecte: [PLIC], creta: ['Dear Ana,', 'Happy Birthday!', '. . . . . . . . . .', 'Love, Tom'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'De ziua cuiva putem scrie: Have a lovely day! Să ai o zi minunată! Sau: You are nine today! Azi împlinești nouă ani!', s: { obiecte: [{ ...PLIC, e: '🎂' }], creta: ['Dear Ana,', 'Happy Birthday!', 'You are nine today!', 'Have a lovely day!', 'Love, Tom'], cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'Și semnătura poate fi altfel. With love, cu drag. Sau Best wishes, cu cele mai bune urări.', s: { obiecte: [PLIC], creta: ['With love, Tom', 'Best wishes, Tom'], cretaY: 150 } },
  { c: 'B', q: { text: 'Unde scriem Best wishes, Tom?', rostit: 'Unde scriem Best wishes, Tom?', var: ['la final', 'la început', 'la mijloc'], corect: 'la final', bine: 'Very good! Semnătura vine la final.', rau: 'Best wishes este o semnătură, deci o scriem la final, înainte de nume.' }, s: { obiecte: [PLIC], creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când un prieten e bolnav, îi scriem: Get well soon! Să te faci bine repede!', s: { obiecte: [{ ...PLIC, e: '🤒', x: 312, y: 110, m: 110 }], creta: ['Get well soon!'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Când primim un cadou, mulțumim în scris: Thank you for the lovely present! Mulțumesc pentru cadoul minunat!', s: { obiecte: [{ ...PLIC, e: '🎁', x: 312, y: 110, m: 110 }], creta: ['Thank you for the lovely present!'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Iar de Ziua Mamei: Happy Mother’s Day! You are the best mum! La mulți ani de Ziua Mamei! Ești cea mai bună mamă!', s: { obiecte: [{ ...PLIC, e: '💐', x: 312, y: 110, m: 110 }], creta: ["Happy Mother's Day!", 'You are the best mum!'], cretaY: 270 } },
  { c: 'B', q: { text: '🤒 Colegul tău e răcit. Ce îi scrii?', rostit: 'Colegul tău e răcit. Ce îi scrii?', var: ['Get well soon!', 'Happy Birthday!', 'Good morning!'], corect: 'Get well soon!', bine: 'Well done! Get well soon, să te faci bine repede.', rau: 'Unui prieten bolnav îi scriem: Get well soon!' }, s: { obiecte: [{ ...PLIC, e: '🤒', x: 312, y: 150, m: 130 }], creta: [] } },
  { c: 'B', q: { text: '📖 Bunica ți-a dăruit o carte. Ce îi scrii?', rostit: 'Bunica ți-a dăruit o carte. Ce îi scrii?', var: ['Thank you for the lovely book!', 'Get well soon!', 'Merry Christmas!'], corect: 'Thank you for the lovely book!', bine: 'Yes! Mulțumim pentru carte: Thank you for the lovely book!', rau: 'Pentru un cadou mulțumim: Thank you for the lovely book!' }, s: { obiecte: [{ ...PLIC, e: '📖', x: 312, y: 150, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai să scriem împreună o felicitare pentru prietena noastră, Mia, care împlinește zece ani. Începem cu: Dear Mia.', s: { obiecte: [{ ...PLIC, e: '🎂' }], creta: ['Dear Mia,'], cretaY: 80 } },
  { c: 'C', poza: 'gandeste', t: 'Apoi urarea: Happy Birthday! You are ten today!', s: { obiecte: [{ ...PLIC, e: '🎂' }], creta: ['Dear Mia,', 'Happy Birthday!', 'You are ten today!'], cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Adăugăm o propoziție frumoasă: Have a lovely day and a big cake! Să ai o zi minunată și un tort mare!', s: { obiecte: [{ ...PLIC, e: '🎂' }], creta: ['Dear Mia,', 'Happy Birthday!', 'You are ten today!', 'Have a lovely day', 'and a big cake!'], cretaY: 80 } },
  { c: 'C', poza: 'bucuros', t: 'Și la final semnăm: With love, și numele nostru!', s: { obiecte: [{ ...PLIC, e: '🎂' }], creta: ['Dear Mia,', 'Happy Birthday!', 'You are ten today!', 'Have a lovely day', 'and a big cake!', 'With love, Tom'], cretaY: 70 } },
  { c: 'B', q: { text: 'Ce scriem imediat după Dear Mia?', rostit: 'Ce scriem imediat după Dear Mia?', var: ['urarea', 'semnătura', 'adresa'], corect: 'urarea', bine: 'Very good! După Dear Mia vine urarea: Happy Birthday!', rau: 'Ordinea este: Dear Mia, apoi urarea, iar la final semnătura.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: sus scriem Dear și numele, la mijloc urarea și o propoziție frumoasă, iar jos With love sau Best wishes și numele nostru. Pune virgulă după Dear Mia și după With love.', s: { creta: [], obiecte: [], card: { titlu: '⭐ Felicitarea', randuri: ['Sus: Dear Mia,', 'La mijloc: Happy Birthday! Have a lovely day!', 'Jos: With love, Tom sau Best wishes, Tom', 'Get well soon! Thank you for the present!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Get well soon: să te faci bine repede. Have a lovely day: să ai o zi minunată. Thank you for the present: mulțumesc pentru cadou. With love și Best wishes le scriem la final, înainte de nume.' });
  return [
    e('Get well soon! înseamnă...', 'Ce înseamnă Get well soon?', 'Să te faci bine repede!', ['La mulți ani!', 'Mulțumesc mult!']),
    e('Have a lovely day! înseamnă...', 'Ce înseamnă Have a lovely day?', 'Să ai o zi minunată!', ['Ai un cadou frumos!', 'Bună dimineața!']),
    e('🎁 Ai primit un cadou. Ce scrii?', 'Ai primit un cadou. Ce scrii?', 'Thank you for the present!', ['Get well soon!', 'Happy Easter!']),
    e('With love, Ana scriem...', 'Unde scriem With love, Ana?', 'la final', ['la început', 'la mijloc']),
    e('Happy Mother’s Day! scriem...', 'Pentru cine scriem Happy Mother’s Day?', 'pentru mama', ['pentru bunicul', 'pentru frate']),
    e('You are nine today! înseamnă...', 'Ce înseamnă You are nine today?', 'Azi împlinești nouă ani!', ['Azi e ora nouă!', 'Ai nouă cadouri!']),
  ];
}
