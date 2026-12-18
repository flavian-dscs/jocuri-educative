// Limba modernă 1 (engleză), clasa a III-a: Hainele mele: îmbrăcămintea și culorile (T-shirt, shirt, jacket, trousers, dress, socks, shoes, hat, scarf, gloves; a red T-shirt; I'm wearing…; Put on your… Take off your…). Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-hainele', titlu: 'Clothes: hainele și culorile', icon: '👕', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-imbracamintea'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['It’s cold! Put on your jacket, your scarf and your gloves!', 'T-shirt, shirt, jacket, trousers, dress, socks, shoes, hat', 'It’s cold! I’m wearing my hat, my scarf and my gloves.', 'I’m wearing a black T-shirt and green trousers.', 'I’m wearing a green T-shirt and black trousers.', 'I’m wearing a yellow T-shirt and blue trousers.', 'I’m wearing a pink dress and white shoes.', 'Put on your gloves! Take off your shoes!', 'Take off your shoes, please!', 'I’m wearing a green dress.', 'I’m wearing blue trousers.', 'What are you wearing?', 'Put on your gloves!', 'Take off your shoes', 'Put on your gloves', 'a green jacket', 'a red T-shirt', 'a T-shirt red', 'a blue dress', 'a red shirt', 'black shoes', 'brown shoes', 'I’m wearing', 'shoes black', 'blue shoes', 'Very good', 'Well done', 'take off', 'trousers', 'clothes', 'T-shirt', 'gloves', 'jacket', 'orange', 'Put on', 'yellow', 'black', 'brown', 'dress', 'green', 'Hello', 'scarf', 'shirt', 'shoes', 'socks', 'white', 'blue', 'pink', 'hat', 'red', 'Yes'];
export const CAPITOLE = ['Pornim', 'Clothes', 'Culorile', "I'm wearing", 'Regula'];

const culoare = (k, w, bg, x, y, c = '#111827') => ({ k, w, box: true, bg, c, m: 24, x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi vorbim despre haine, în engleză: cum se numesc, ce culoare au și ce purtăm.' },
  { c: 'C', poza: 'bucuros', t: 'Azi port bluza mea preferată, cea verde!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Hainele se spun clothes. Sus purtăm: T-shirt, tricou; shirt, cămașă; și jacket, geacă.', s: { obiecte: rand([['tricou', '👕', 'T-shirt'], ['camasa', '👔', 'shirt'], ['geaca', '🧥', 'jacket']], 130, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Apoi: trousers, pantaloni, și dress, rochie. În picioare: socks, șosete, și shoes, pantofi.', s: { obiecte: rand([['pantaloni', '👖', 'trousers'], ['rochie', '👗', 'dress'], ['sosete', '🧦', 'socks'], ['pantofi', '👟', 'shoes']], 130, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Iarna ne trebuie: hat, căciulă sau pălărie; scarf, fular; și gloves, mănuși.', s: { obiecte: rand([['caciula', '👒', 'hat'], ['fular', '🧣', 'scarf'], ['manusi', '🧤', 'gloves']], 130, { m: 90 }) } },
  { c: 'B', q: { text: '👗 Cum se spune rochie?', rostit: 'Cum se spune rochie, în engleză?', var: ['dress', 'socks', 'shirt'], corect: 'dress', bine: 'Very good! dress este rochia.', rau: 'Rochia se spune dress. socks sunt șosetele, shirt este cămașa.' }, s: { obiecte: [{ k: 'rochie', e: '👗', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Îți amintești culorile? red, blue, green, yellow, black, white. Azi mai adăugăm pink, roz; brown, maro; și orange, portocaliu.', s: { obiecte: [culoare('r', 'red', '#fca5a5', 110, 90), culoare('b', 'blue', '#93c5fd', 250, 90), culoare('g', 'green', '#86efac', 390, 90), culoare('y', 'yellow', '#fde047', 520, 90), culoare('k', 'black', '#374151', 110, 190, '#ffffff'), culoare('w', 'white', '#ffffff', 250, 190), culoare('p', 'pink', '#f9a8d4', 390, 190), culoare('br', 'brown', '#b45309', 520, 190, '#ffffff'), culoare('o', 'orange', '#fdba74', 312, 290)] } },
  { c: 'B', poza: 'arata', t: 'Atenție! În engleză, culoarea stă înaintea hainei: a red T-shirt, un tricou roșu. În română e invers: întâi haina, apoi culoarea.', s: { obiecte: [{ k: 'tricou', e: '👕', x: 312, y: 110, m: 110 }], creta: ['a red T-shirt', 'un tricou roșu'], cretaY: 260 } },
  { c: 'C', poza: 'bucuros', t: 'a blue dress, a green jacket, brown shoes!' },
  { c: 'B', q: { text: 'Pantofi negri se spune...', rostit: 'Cum spui în engleză: pantofi negri?', var: ['black shoes', 'shoes black', 'blue shoes'], corect: 'black shoes', bine: 'Well done! Întâi culoarea, apoi haina: black shoes.', rau: 'În engleză, culoarea vine prima: black shoes.' }, s: { obiecte: [{ k: 'pantofi', e: '👞', x: 312, y: 150, m: 130 }], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: "Ca să spunem ce purtăm acum, folosim I’m wearing. I’m wearing a yellow T-shirt and blue trousers. Port un tricou galben și pantaloni albaștri.", s: { obiecte: rand([['tricou', '👕', 'a yellow T-shirt'], ['pantaloni', '👖', 'blue trousers']], 120, { m: 100 }), creta: ["I'm wearing a yellow T-shirt", 'and blue trousers.'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: "Întrebarea este: What are you wearing? Ce porți? Ana răspunde: I’m wearing a pink dress and white shoes.", s: { obiecte: [{ k: 'ana', e: '👧', l: 'Ana', x: 140, y: 120, m: 100 }, { k: 'rochie', e: '👗', x: 330, y: 120, m: 80 }, { k: 'pantofi', e: '👟', x: 480, y: 120, m: 80 }], creta: ['What are you wearing?', "I'm wearing a pink dress", 'and white shoes.'], cretaY: 250 } },
  { c: 'B', q: { text: '👦 Tom: tricou verde, pantaloni negri. Ce spune Tom?', rostit: 'Tom are un tricou verde și pantaloni negri. Ce spune Tom?', var: ["I’m wearing a green T-shirt and black trousers.", "I’m wearing a black T-shirt and green trousers.", "I’m wearing a green dress."], corect: "I’m wearing a green T-shirt and black trousers.", bine: 'Very good! Tricoul e verde, green, iar pantalonii sunt negri, black.', rau: 'Tricoul este verde și pantalonii sunt negri. Fiecare culoare stă înaintea hainei ei.' }, s: { obiecte: [{ k: 'ana', e: '👦', l: 'Tom', x: 140, y: 140, m: 100 }, { k: 'rochie', e: '👕', l: 'green', x: 330, y: 140, m: 80 }, { k: 'pantofi', e: '👖', l: 'black', x: 480, y: 140, m: 80 }], creta: [] } },
  { c: 'B', poza: 'arata', t: "Iarna, mama spune: It’s cold! Put on your jacket, your scarf and your gloves! E frig! Pune-ți geaca, fularul și mănușile!", s: { obiecte: rand([['geaca', '🧥', 'jacket'], ['fular', '🧣', 'scarf'], ['manusi', '🧤', 'gloves']], 120, { m: 90 }), creta: ["It's cold!", 'Put on your gloves!'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Iar când intrăm în casă: Take off your shoes, please! Descalță-te, te rog! Put on înseamnă a pune pe tine, take off înseamnă a scoate.', s: { obiecte: [{ k: 'pantofi', e: '👟', x: 312, y: 120, m: 110 }], creta: ['Take off your shoes, please!'], cretaY: 280 } },
  { c: 'C', poza: 'gandeste', t: "It’s cold! I’m wearing my hat, my scarf and my gloves." },
  { c: 'B', q: { text: '🧤 Put on your gloves! Ce faci?', rostit: 'Put on your gloves! Ce faci?', var: ['îmi pun mănușile', 'îmi scot mănușile', 'îmi pun fularul'], corect: 'îmi pun mănușile', bine: 'Yes! put on înseamnă a pune pe tine, iar gloves sunt mănușile.', rau: 'Put on your gloves înseamnă: pune-ți mănușile.' }, s: { obiecte: [{ k: 'manusi', e: '🧤', x: 312, y: 150, m: 130 }], creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: "Ține minte: în engleză, culoarea stă înaintea hainei. Spunem ce purtăm cu I’m wearing, iar hainele le punem cu put on și le scoatem cu take off.", s: { obiecte: [], card: { titlu: '⭐ Clothes', randuri: ['T-shirt, shirt, jacket, trousers, dress, socks, shoes, hat', 'Culoarea stă înainte: a red T-shirt.', "I’m wearing blue trousers.", 'Put on your gloves! Take off your shoes!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: "Trousers: pantaloni, socks: șosete, gloves: mănuși, scarf: fular. Culoarea stă înaintea hainei: a red T-shirt. I'm wearing: port. Put on: pune pe tine, take off: scoate." });
  return [
    e('👖 Trousers înseamnă...', 'Ce înseamnă trousers?', 'pantaloni', ['pantofi', 'mănuși']),
    e('Un tricou roșu se spune...', 'Cum spui în engleză: un tricou roșu?', 'a red T-shirt', ['a T-shirt red', 'a red shirt']),
    e("I'm wearing înseamnă...", "Ce înseamnă I’m wearing?", 'port', ['cumpăr', 'îmi place']),
    e('🧦 Socks înseamnă...', 'Ce înseamnă socks?', 'șosete', ['pantofi', 'fular']),
    e('Take off your shoes! înseamnă...', 'Ce înseamnă Take off your shoes?', 'Descalță-te!', ['Încalță-te!', 'Cumpără pantofi!']),
    e('Brown înseamnă...', 'Ce înseamnă brown?', 'maro', ['roz', 'portocaliu']),
  ];
}
