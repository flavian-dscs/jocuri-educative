// Limba modernă 1 (engleză), clasa a III-a, varianta Completă: hainele – haine noi pentru vremea caldă și rece (shorts,
// sandals, skirt, jumper, coat, boots, jeans), culori noi (grey, purple); This is my coat / These are my boots;
// What colour is it? It’s red. / What colour are they? They’re black.; capcanele: culoarea înaintea hainei, culoarea fără S,
// haine mereu la plural (trousers, jeans, shorts), skirt sau shirt; aplicăm: He’s wearing / She’s wearing, bagajul
// pentru munte și pentru mare (It’s cold! It’s hot!), Is this your hat? Yes, it is. / No, it isn’t. Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-hainele-complet', baza: 'cl3-engleza-hainele', titlu: 'Clothes: hainele și culorile', icon: '👕', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-imbracamintea'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['red, blue, green, yellow, black, white, pink, brown', 'Today I’m wearing a green jumper and blue jeans', 'Tom: He’s wearing blue jeans and a grey jumper', 'She’s wearing a black skirt and purple boots', 'She’s wearing a purple skirt and black boots', 'He’s wearing a purple skirt and black boots', 'a coat, a jumper, boots, a hat and gloves', 'shorts, T-shirts, a skirt and sandals', 'a purple skirt and black boots', 'These are: These are my boots', 'jumper, coat, boots, jeans', 'What colour are your shoes', 'What colour are your socks', 'This is: This is my coat', 'trousers, jeans, shorts', 'What colour is your hat', 'Shorts, sandals, skirt', 'They’re: They’re brown', 'T-shirt, dress, shoes', 'a skirt and sandals', 'These are my shorts', 'Is this your scarf', 'shorts and sandals', 'These are my boots', 'These are my jeans', 'These is my shorts', 'This is my shorts', 'What colour is it', 'a coat and boots', 'Is this your hat', 'This is my coat', 'A purple skirt', 'A grey jumper', 'She’s wearing', 'They’re black', 'They’re brown', 'They’re white', 'a grey shirt', 'a grey skirt', 'a skirt grey', 'blacks boots', 'grey, purple', 'He’s wearing', 'No, it isn’t', 'They’re blue', 'black boots', 'boots black', 'brown boots', 'They’re red', 'It’s brown', 'It’s white', 'Yes, it is', 'It’s cold', 'It’s grey', 'red socks', 'Thank you', 'These are', 'Very good', 'Well done', 'It’s hot', 'It’s red', 'my jeans', 'Clothes', 'sandals', 'They’re', 'This is', 'a coat', 'jumper', 'orange', 'purple', 'shorts', 'black', 'boots', 'brown', 'Hello', 'jeans', 'She’s', 'shirt', 'skirt', 'socks', 'white', 'coat', 'grey', 'He’s', 'It’s', 'hat', 'Yes'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const culoare = (k, w, bg, x, y, c = '#111827') => ({ k, w, box: true, bg, c, m: 22, x, y });
const haina = (k, e, l, x, y, m = 90) => ({ k, e, l, x, y, m });
// fusta nu are emoji: o desenăm ca un cartonaș cu text
const FUSTA = (x, y, l = 'skirt', bg = '#c4b5fd') => ({ k: 'fusta', w: l, box: true, bg, m: 28, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre haine: învățăm haine noi, culori noi și cum spunem ce poartă fiecare.', s: { obiecte: rand([['tricou', '👕'], ['rochie', '👗'], ['geaca', '🧥']], 150, { m: 100 }), creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Știu deja câteva: T-shirt, dress, shoes și hat!' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Hainele ne trebuie în fiecare zi. Le alegem după vreme, le descriem și le căutăm când le pierdem.', s: { obiecte: rand([['soare', '☀️', 'cald'], ['fulg', '❄️', 'frig'], ['valiza', '🧳', 'bagajul']], 150, { m: 90 }), creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru vremea caldă: shorts, pantaloni scurți, și sandals, sandale. Fetele mai poartă și skirt, adică fustă.', s: { obiecte: [haina('scurti', '🩳', 'shorts', 140, 130), haina('sandale', '👡', 'sandals', 312, 130), FUSTA(484, 130)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pentru vremea rece: jumper, pulover, și coat, palton. În picioare punem boots, cizme sau ghete.', s: { obiecte: [haina('pulover', '🧶', 'jumper', 140, 130), haina('palton', '🧥', 'coat', 312, 130), haina('cizme', '👢', 'boots', 484, 130)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pantalonii din blugi au și ei numele lor: jeans. Pe tablă ai acum toate hainele noi de azi.', s: { obiecte: [haina('scurti', '🩳', 'shorts', 110, 90, 70), haina('sandale', '👡', 'sandals', 312, 90, 70), FUSTA(514, 90), haina('pulover', '🧶', 'jumper', 110, 230, 70), haina('palton', '🧥', 'coat', 260, 230, 70), haina('cizme', '👢', 'boots', 400, 230, 70), haina('blugi', '👖', 'jeans', 530, 230, 70)], creta: [] } },
  { c: 'B', q: { text: '👢 Boots înseamnă...', rostit: 'Ce înseamnă boots?', var: ['cizme', 'șosete', 'sandale'], corect: 'cizme', bine: 'Very good! boots sunt cizmele sau ghetele, pentru iarnă.', rau: 'boots înseamnă cizme. Șosetele sunt socks, iar sandalele sunt sandals.' }, s: { obiecte: [haina('cizme', '👢', '', 312, 150, 130)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Mai învățăm două culori: grey, gri, și purple, mov. Le punem lângă cele pe care le știi: red, blue, green, yellow, black, white, pink, brown și orange.', s: { obiecte: [culoare('gr', 'grey', '#9ca3af', 200, 70), culoare('pu', 'purple', '#c084fc', 424, 70), culoare('r', 'red', '#fca5a5', 90, 180), culoare('b', 'blue', '#93c5fd', 200, 180), culoare('g', 'green', '#86efac', 312, 180), culoare('y', 'yellow', '#fde047', 424, 180), culoare('k', 'black', '#374151', 534, 180, '#ffffff'), culoare('w', 'white', '#ffffff', 145, 270), culoare('p', 'pink', '#f9a8d4', 255, 270), culoare('br', 'brown', '#b45309', 369, 270, '#ffffff'), culoare('o', 'orange', '#fdba74', 479, 270)].map((o) => (['gr', 'pu'].includes(o.k) ? { ...o, m: 30, lumina: true } : o)), creta: [] } },
  { c: 'B', q: { text: 'Purple înseamnă...', rostit: 'Ce culoare este purple?', var: ['mov', 'gri', 'maro'], corect: 'mov', bine: 'Well done! purple este mov, iar grey este gri.', rau: 'purple înseamnă mov. Gri este grey, iar maro este brown.' }, s: { obiecte: [culoare('pu', 'purple', '#c084fc', 312, 150)].map((o) => ({ ...o, m: 50 })), creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Când arătăm o singură haină, spunem This is: This is my coat. Când sunt mai multe, ca o pereche de cizme, spunem These are: These are my boots.', s: { obiecte: [haina('palton', '🧥', 'one', 170, 110, 100), haina('cizme', '👢👢', 'more', 454, 110, 90)], creta: ['This is my coat.', 'These are my boots.'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Ca să întrebi ce culoare are ceva, spui: What colour is your hat? Răspunzi: It’s red. Pentru mai multe lucruri: What colour are your shoes? They’re black.', s: { obiecte: [haina('palarie', '👒', '', 120, 120, 80), haina('pantofi', '👞', '', 120, 260, 80)], creta: ['What colour is your hat?', "It's red.", 'What colour are your shoes?', "They're black."], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Acum încearcă tu. Pe tablă e un pulover gri. Spune în engleză ce culoare are.', s: { obiecte: [{ ...haina('pulover', '🧶', '', 312, 130, 120), bg: '#9ca3af' }, culoare('gr', '?', '#9ca3af', 312, 270)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'It’s grey! A grey jumper.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Acum spune ce culoare au cizmele maro.', s: { obiecte: [haina('cizme', '👢👢', '', 312, 130, 110), culoare('br', '?', '#b45309', 312, 270, '#ffffff')], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'It’s brown!' },
  { c: 'B', poza: 'arata', t: 'Aproape! Cizmele sunt mai multe, deci nu spunem It’s, ci They’re: They’re brown. Iar cizme maro se spune brown boots.', s: { obiecte: [haina('cizme', '👢👢', '', 312, 110, 100)], creta: ["They're brown. ✓", "It's brown. ✗"], cretaY: 230 } },
  { c: 'B', q: { text: '🧦 What colour are your socks? Șosetele sunt albe.', rostit: 'What colour are your socks? Șosetele tale sunt albe. Ce răspunzi?', var: ['They’re white.', 'It’s white.', 'They’re black.'], corect: 'They’re white.', bine: 'Very good! Șosetele sunt mai multe, deci They’re, iar alb se spune white.', rau: 'La mai multe lucruri spunem They’re. Șosetele sunt albe: They’re white.' }, s: { obiecte: [haina('sosete', '🧦', '', 312, 150, 130)], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană o știi deja: în engleză, culoarea stă înaintea hainei. A purple skirt înseamnă o fustă mov. În română e invers.', s: { obiecte: [FUSTA(312, 110, 'a purple skirt')], creta: ['a purple skirt', 'o fustă mov'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: culoarea nu primește litera S, chiar dacă hainele sunt mai multe. Spunem red socks, șosete roșii. Pe tablă vezi greșeala tăiată.', s: { obiecte: [haina('sosete', '🧦🧦', '', 312, 100, 90)], creta: ['red socks ✓', 'reds socks ✗'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: unele haine sunt mereu la plural, pentru că au două picioare: trousers, jeans, shorts. De aceea spunem These are my jeans, chiar dacă e o singură pereche.', s: { obiecte: rand([['pantaloni', '👖', 'trousers'], ['blugi', '👖', 'jeans'], ['scurti', '🩳', 'shorts']], 110, { m: 80 }), creta: ['These are my jeans.'], cretaY: 260 } },
  { c: 'B', q: { text: 'Care propoziție este corectă?', var: ['These are my shorts.', 'This is my shorts.', 'These is my shorts.'], corect: 'These are my shorts.', bine: 'Well done! shorts sunt mereu la plural, deci These are my shorts.', rau: 'shorts au două picioare și stau mereu la plural: These are my shorts.' }, s: { obiecte: [haina('scurti', '🩳', '', 312, 150, 130)], creta: [] } },
  { c: 'B', q: { text: 'Cum spui: o fustă gri?', var: ['a grey skirt', 'a skirt grey', 'a grey shirt'], corect: 'a grey skirt', bine: 'Yes! Întâi culoarea, grey, apoi haina, skirt. Atenție, shirt înseamnă cămașă.', rau: 'Culoarea vine prima: a grey skirt. Și ai grijă: skirt este fusta, iar shirt este cămașa.' }, s: { obiecte: [FUSTA(312, 150, '?', '#9ca3af')], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Despre alții spunem He’s wearing, pentru un băiat, și She’s wearing, pentru o fată. Uite-l pe Tom: He’s wearing blue jeans and a grey jumper.', s: { obiecte: [haina('tom', '👦', 'Tom', 140, 110, 100), haina('blugi', '👖', 'blue jeans', 330, 110, 80), haina('pulover', '🧶', 'a grey jumper', 490, 110, 80)], creta: ["He's wearing blue jeans", 'and a grey jumper.'], cretaY: 250 } },
  { c: 'B', q: { text: '👧 Ana: fustă mov, cizme negre. Ce spunem despre Ana?', rostit: 'Ana poartă o fustă mov și cizme negre. Ce spunem despre ea?', var: ['She’s wearing a purple skirt and black boots.', 'He’s wearing a purple skirt and black boots.', 'She’s wearing a black skirt and purple boots.'], corect: 'She’s wearing a purple skirt and black boots.', bine: 'Very good! Ana este fată, deci She’s wearing. Fusta e mov, purple, iar cizmele sunt negre, black.', rau: 'Despre o fată spunem She’s wearing. Fusta e mov și cizmele sunt negre: a purple skirt and black boots.' }, s: { obiecte: [haina('tom', '👧', 'Ana', 140, 140, 100), FUSTA(330, 140, 'mov', '#c084fc'), haina('cizme', '👢👢', 'negre', 490, 140, 80)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum facem bagajul! Iarna mergem la munte. It’s cold! Punem în valiză: a coat, a jumper, boots, a hat and gloves.', s: { obiecte: [haina('valiza', '🧳', '', 90, 150, 90), haina('fulg', '❄️', '', 90, 60, 50), haina('palton', '🧥', 'coat', 230, 110, 70), haina('pulover', '🧶', 'jumper', 350, 110, 70), haina('cizme', '👢', 'boots', 470, 110, 70), haina('caciula', '👒', 'hat', 290, 240, 70), haina('manusi', '🧤', 'gloves', 420, 240, 70)], creta: ["It's cold!"], cretaY: 330 } },
  { c: 'B', poza: 'arata', t: 'Vara mergem la mare. It’s hot! Luăm: shorts, T-shirts, a skirt and sandals.', s: { obiecte: [haina('valiza', '🧳', '', 90, 150, 90), haina('fulg', '☀️', '', 90, 60, 50), haina('scurti', '🩳', 'shorts', 260, 120, 70), haina('tricou', '👕', 'T-shirts', 400, 120, 70), FUSTA(260, 250), haina('sandale', '👡', 'sandals', 400, 250, 70)], creta: ["It's hot!"], cretaY: 330 } },
  { c: 'B', q: { text: '☀️ It’s hot! Ce nu punem în valiza de vară?', rostit: 'It’s hot! Mergem la mare. Ce nu punem în valiză?', var: ['a coat', 'shorts', 'sandals'], corect: 'a coat', bine: 'Yes! coat este paltonul, pentru zilele reci. Rămâne acasă.', rau: 'La mare e cald. coat, paltonul, este pentru frig, deci rămâne acasă.' } },
  { c: 'B', poza: 'arata', t: 'La școală, cineva a uitat o pălărie. Doamna învățătoare întreabă: Is this your hat? Tom răspunde: No, it isn’t. Ana spune: Yes, it is! Thank you!', s: { obiecte: [haina('palarie', '👒', '', 312, 90, 90)], creta: ['Is this your hat?', "No, it isn't.", 'Yes, it is! Thank you!'], cretaY: 180 } },
  { c: 'C', poza: 'bucuros', t: 'Today I’m wearing a green jumper and blue jeans!' },
  { c: 'B', q: { text: '🧣 Is this your scarf? Fularul nu e al tău.', rostit: 'Is this your scarf? Fularul nu este al tău. Ce răspunzi?', var: ['No, it isn’t.', 'Yes, it is.', 'They’re red.'], corect: 'No, it isn’t.', bine: 'Well done! Fularul nu e al tău, deci No, it isn’t.', rau: 'Când lucrul nu este al tău, răspunzi No, it isn’t. Yes, it is înseamnă că e al tău.' }, s: { obiecte: [haina('fular', '🧣', '', 312, 150, 130)], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: pentru un singur lucru spunem This is și It’s. Pentru mai multe spunem These are și They’re. Iar culoarea stă mereu înaintea hainei.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Clothes', randuri: ['shorts, sandals, skirt · jumper, coat, boots, jeans · grey, purple', 'Culoarea stă înainte și nu primește S: red socks.', 'This is my coat. These are my boots.', 'What colour is it? It’s red. They’re black.', 'He’s wearing… She’s wearing…'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Coat: palton, jumper: pulover, boots: cizme, skirt: fustă. Pentru un lucru: This is, It’s. Pentru mai multe: These are, They’re. Culoarea stă înaintea hainei.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🧥 Coat înseamnă...', 'Ce înseamnă coat?', 'palton', ['pulover', 'fustă']),
    b('🩳 Shorts înseamnă...', 'Ce înseamnă shorts?', 'pantaloni scurți', ['șosete', 'sandale']),
    b('Grey înseamnă...', 'Ce înseamnă grey?', 'gri', ['verde', 'mov']),
    // mediu
    e('Cum spui: cizme negre?', null, 'black boots', ['blacks boots', 'boots black'], 'Culoarea stă înainte și nu primește S: black boots.'),
    e('What colour are your shoes? Sunt maro.', 'What colour are your shoes? Pantofii tăi sunt maro. Ce răspunzi?', 'They’re brown.', ['It’s brown.', 'They’re blue.'], 'Pantofii sunt mai mulți, deci They’re. Maro este brown.'),
    e('Completează: ... my jeans.', 'Ce pui înainte de my jeans? This is sau These are?', 'These are', ['This is'], 'Jeans stau mereu la plural: These are my jeans.'),
    // de gândire
    e('❄️ It’s cold! Ce îți pui?', 'It’s cold! Ce îți pui?', 'a coat and boots', ['shorts and sandals', 'a skirt and sandals'], 'Când e frig, ne trebuie haine groase: a coat, a jumper, boots.'),
    e('Vorbim despre Tom: ... wearing a red jumper.', 'Vorbim despre Tom. Alegi He’s sau She’s?', 'He’s', ['She’s'], 'Pentru un băiat spunem He’s wearing, pentru o fată She’s wearing.'),
  ];
}
