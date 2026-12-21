// Limba modernă 1 (engleză), clasa a IV-a, varianta Completă: pasiunile și weekendul – hobby-uri (swimming, reading,
// drawing, dancing, singing, playing football, playing chess, riding a bike, playing the guitar, playing the piano);
// What’s your hobby? My hobby is drawing.; I like / I love swimming.; Do you like reading? Yes, I do. No, I don’t.;
// I can ride a bike. Can you swim? Yes, I can. No, I can’t.; activități obișnuite acasă, la școală și în weekend;
// capcanele: I like swimming (cu -ing) dar I can swim, play football dar play the piano, on Saturday dar at the weekend;
// aplicăm: sondajul clasei, blogul lui Dan, prezentarea mea. Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-pasiuni-weekend-complet', baza: 'cl4-engleza-pasiuni-weekend', titlu: 'My hobbies: pasiunile mele și weekendul', icon: '⚽', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-pasiuni-weekend'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['My hobby is reading. I like swimming, too. I can ride a bike, but I can’t play the guitar. At the weekend I go swimming and I read with my mum', 'I love football. I can swim, but I can’t play the piano. On Saturday I play football in the park. On Sunday I play chess with my grandpa', 'I like swimming. Do you like reading? Yes, I do. No, I don’t', 'On Saturday I go swimming. On Sunday I visit my grandparents', 'On Saturday I play football. At the weekend I go to the park', 'I can ride a bike. Can you swim? Yes, I can. No, I can’t', 'At school I play with my friends in the break', 'My hobby is swim. Yes, I can ride a bike', 'What’s your hobby? Can you ride a bike?', 'On Sunday I play chess with my grandpa', 'What’s your hobby? My hobby is singing', 'the weekend I play chess with my dad', 'I like dancing, but I can’t singing', 'At the weekend I play the football', 'I like dance, but I can’t singing', 'At the weekend I play the guitar', 'I like dancing, but I can’t sing', 'On the weekend I play guitar the', 'At the weekend I go to the park', 'I like drawing. I love swimming', 'What do you do at the weekend?', 'Can Dan play the piano?', 'Can you play the piano?', 'I can’t play the guitar', 'I can’t play the piano', 'Yes, I can ride a bike', 'At home I help my mum', 'Do you like football?', 'I can play guitar the', 'I can play the guitar', 'Do you like dancing?', 'Do you like reading?', 'My hobby is swimming', 'My hobby is drawing', 'My hobby is singing', 'What’s your hobby?', 'I can ride a bike', 'I can the guitar', 'My hobby is draw', 'playing football', 'I like swimming', 'play the guitar', 'with my grandpa', 'at the weekend', 'At the weekend', 'I like drawing', 'I like singing', 'play the piano', 'Can you swim?', 'I can drawing', 'I can singing', 'play football', 'playing chess', 'riding a bike', 'No, he can’t', 'Do you like', 'I like draw', 'I like sing', 'No, I can’t', 'No, I don’t', 'on Saturday', 'On Saturday', 'swimming: 5', 'Yes, he can', 'I can sing', 'I can swim', 'My hobbies', 'play chess', 'Yes, I can', 'at school', 'Very good', 'Well done', 'Yes, I do', 'football', 'play the', 'swimming', 'a hobby', 'Can you', 'dancing', 'drawing', 'reading', 'singing', 'Do you', 'I like', 'I love', 'chess', 'don’t', 'Hello', 'I can', 'can', 'ing', 'the', 'Yes', 'At', 'do', 'on', 'On'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const HOBBY = [
  ob('swim', '🏊', 'swimming', 90, 100, 58), ob('read', '📖', 'reading', 237, 100, 58), ob('draw', '🎨', 'drawing', 386, 100, 58), ob('dance', '💃', 'dancing', 534, 100, 58),
  ob('sing', '🎤', 'singing', 90, 250, 58), ob('foot', '⚽', 'playing football', 237, 250, 58), ob('chess', '♟️', 'playing chess', 386, 250, 58), ob('bike', '🚲', 'riding a bike', 534, 250, 58),
];
// sondajul clasei: câți copii au fiecare pasiune
const SONDAJ = [
  et('t', 'Our class: favourite hobbies', 312, 30, '#fde68a', 20),
  et('s1', '⚽ football: 8', 160, 100, '#fffbea', 22), et('s2', '🎨 drawing: 6', 464, 100, '#fffbea', 22),
  et('s3', '🏊 swimming: 5', 160, 170, '#fffbea', 22), et('s4', '📖 reading: 4', 464, 170, '#fffbea', 22),
  et('s5', '💃 dancing: 3', 160, 240, '#fffbea', 22), et('s6', '♟️ chess: 2', 464, 240, '#fffbea', 22),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre pasiuni și timp liber. Spunem ce ne place, ce știm să facem și ce facem acasă, la școală și în weekend.', s: { obiecte: [ob('h', '⚽🎨📖', '', 312, 150, 90)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu iubesc cititul, iar sâmbăta merg la înot!' },
  { c: 'B', poza: 'arata', t: 'Două pasiuni minunate! La sfârșitul lecției le vei putea povesti pe amândouă în engleză.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Pasiunea se spune a hobby. Uite câteva: swimming, reading, drawing, dancing, apoi singing, cântatul; playing football; playing chess, șahul; și riding a bike, mersul cu bicicleta.', s: { obiecte: HOBBY, creta: [] } },
  { c: 'B', q: { text: '♟️ Playing chess înseamnă...', rostit: 'Ce înseamnă playing chess?', var: ['jocul de șah', 'jocul de fotbal', 'cântatul la pian'], corect: 'jocul de șah', bine: 'Very good! chess este șahul.', rau: 'playing chess înseamnă a juca șah. Fotbalul este football.' }, s: { obiecte: [ob('chess', '♟️', '', 312, 150, 130)] } },
  { c: 'B', poza: 'arata', t: 'Ce ne place spunem cu I like sau, mai tare, cu I love: I like drawing. I love swimming. Întrebăm: Do you like reading? Răspundem: Yes, I do. Sau: No, I don’t.', s: { obiecte: [], creta: ['I like drawing. I love swimming.', 'Do you like reading?', 'Yes, I do. / No, I don’t.'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Ca să afli pasiunea cuiva: What’s your hobby? Răspunsul: My hobby is singing.', s: { obiecte: [ob('sing', '🎤', '', 312, 100, 90)], creta: ['What’s your hobby?', 'My hobby is singing.'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Ce știm să facem spunem cu I can: I can ride a bike. Ce nu știm încă: I can’t play the guitar. Întrebăm: Can you swim? Răspundem: Yes, I can. Sau: No, I can’t.', s: { obiecte: [ob('bike', '🚲', 'I can', 200, 100, 80), ob('chitara', '🎸', 'I can’t', 424, 100, 80)], creta: ['Can you swim?', 'Yes, I can. / No, I can’t.'], cretaY: 220 } },
  { c: 'B', q: { text: '🏊 Can you swim? Știi să înoți.', rostit: 'Știi să înoți. Can you swim?', var: ['Yes, I can.', 'No, I can’t.', 'Yes, I do.'], corect: 'Yes, I can.', bine: 'Well done! La Can you răspundem cu can: Yes, I can.', rau: 'Întrebarea începe cu Can you, deci răspundem tot cu can: Yes, I can.' } },
  { c: 'B', poza: 'arata', t: 'Avem activități obișnuite în fiecare loc. Acasă: At home I help my mum. La școală: At school I play with my friends in the break. În pauză. În weekend: At the weekend I go to the park.', s: { obiecte: [ob('home', '🏠', 'at home', 130, 130, 80), ob('school', '🏫', 'at school', 312, 130, 80), ob('weekend', '🌳', 'at the weekend', 494, 130, 80)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pentru o anumită zi folosim on: On Saturday I go swimming. On Sunday I visit my grandparents.', s: { obiecte: [ob('sat', '🏊', 'Saturday', 200, 110, 90), ob('sun', '👵👴', 'Sunday', 424, 110, 90)], creta: ['On Saturday I go swimming.', 'On Sunday I visit my grandparents.'], cretaY: 230 } },
  { c: 'B', q: { text: 'What do you do at the weekend?', rostit: 'Ce înseamnă What do you do at the weekend?', var: ['Ce faci în weekend?', 'Ce pasiune ai?', 'Ce știi să faci?'], corect: 'Ce faci în weekend?', bine: 'Very good! at the weekend înseamnă în weekend.', rau: 'Întrebarea înseamnă: Ce faci în weekend? Pentru pasiune întrebăm What’s your hobby?' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu, {nume}. Eu sunt un copil nou în clasă și te întreb: What’s your hobby? Can you ride a bike?', s: { obiecte: [ob('nou', '🧒', '', 312, 140, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'My hobby is swim. Yes, I can ride a bike.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Când vorbim despre pasiune, cuvântul are la sfârșit -ing: My hobby is swimming. Restul a fost perfect: Yes, I can ride a bike.', s: { obiecte: [et('rau', 'My hobby is swim.', 312, 100, '#fecaca', 30, { tai: true }), et('bine', 'My hobby is swimming. ✔', 312, 200, '#bbf7d0', 30)] } },
  { c: 'B', q: { text: 'Do you like dancing? Nu-ți place.', rostit: 'Do you like dancing? Nu-ți place dansul. Ce răspunzi?', var: ['No, I don’t.', 'No, I can’t.', 'Yes, I do.'], corect: 'No, I don’t.', bine: 'Well done! La Do you like răspundem cu do: No, I don’t.', rau: 'Întrebarea începe cu Do you, deci răspundem cu don’t: No, I don’t.' } },
  { c: 'B', q: { text: '🎨 What’s your hobby?', rostit: 'Îți place mult să desenezi. What’s your hobby?', var: ['My hobby is drawing.', 'My hobby is draw.', 'I can drawing.'], corect: 'My hobby is drawing.', bine: 'Very good! Pasiunea are -ing: drawing.', rau: 'Pasiunea se spune cu -ing la sfârșit: My hobby is drawing.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: după I like și I love, cuvântul are -ing: I like swimming. Dar după I can, nu are: I can swim.', s: { obiecte: [et('like', 'I like swimming.', 200, 100, '#bbf7d0', 28), et('can', 'I can swim.', 424, 100, '#bfdbfe', 28), et('rau', 'I can swimming.', 312, 200, '#fecaca', 28, { tai: true })] } },
  { c: 'B', q: { text: 'Care propoziție e corectă?', var: ['I can sing.', 'I can singing.', 'I like sing.'], corect: 'I can sing.', bine: 'Yes! După I can, fără -ing.', rau: 'După I can nu punem -ing: I can sing. Dar spunem I like singing.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: la sporturi spunem simplu play football, play chess. Dar la instrumente punem the: play the piano, play the guitar.', s: { obiecte: [et('a', '⚽ play football', 200, 100, '#bbf7d0', 26), et('b', '🎹 play the piano', 424, 100, '#bfdbfe', 26), et('c', '♟️ play chess', 200, 200, '#bbf7d0', 26), et('d', '🎸 play the guitar', 424, 200, '#bfdbfe', 26)] } },
  { c: 'B', q: { text: '🎸 Cum spui: Știu să cânt la chitară.', rostit: 'Cum spui în engleză: Știu să cânt la chitară.', var: ['I can play the guitar.', 'I can play guitar the.', 'I can the guitar.'], corect: 'I can play the guitar.', bine: 'Well done! La instrumente punem the: play the guitar.', rau: 'La instrumente spunem play the: I can play the guitar.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: pentru o zi spunem on Saturday, dar pentru tot sfârșitul de săptămână spunem at the weekend.', s: { obiecte: [et('on', 'on Saturday · on Sunday', 312, 100, '#bfdbfe', 28), et('at', 'at the weekend', 312, 200, '#fde68a', 28)] } },
  { c: 'B', q: { text: '... the weekend I play chess with my dad.', rostit: 'Completează: ... the weekend I play chess with my dad. Alegi At sau On?', var: ['At', 'On'], corect: 'At', bine: 'Very good! At the weekend.', rau: 'Spunem at the weekend. On îl folosim cu o zi: On Saturday.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Clasa a făcut un sondaj: fiecare copil și-a spus pasiunea preferată. Iată rezultatele.', s: { obiecte: SONDAJ, creta: [] } },
  { c: 'B', q: { text: 'Care este pasiunea preferată de cei mai mulți copii?', var: ['football', 'drawing', 'chess'], corect: 'football', bine: 'Yes! Opt copii au ales fotbalul.', rau: 'Cel mai mare număr este la football: opt copii.' }, s: { obiecte: cu(SONDAJ, 's1', { lumina: true }) } },
  { c: 'B', q: { text: 'Câți copii au ales swimming?', var: ['cinci', 'patru', 'șase'], corect: 'cinci', bine: 'Well done! swimming: 5.', rau: 'Pe tabel scrie: swimming: 5. Adică cinci copii.' }, s: { obiecte: cu(SONDAJ, 's3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dan scrie pe blogul clasei despre weekendul lui: I love football. I can swim, but I can’t play the piano. On Saturday I play football in the park. On Sunday I play chess with my grandpa.', s: { obiecte: [ob('dan', '👦', 'Dan', 575, 45, 50)], creta: ['I love football. I can swim,', 'but I can’t play the piano.', 'On Saturday I play football in the park.', 'On Sunday I play chess', 'with my grandpa.'], cretaY: 70 } },
  { c: 'B', q: { text: 'Can Dan play the piano?', rostit: 'Can Dan play the piano?', var: ['No, he can’t.', 'Yes, he can.'], corect: 'No, he can’t.', bine: 'Very good! Dan scrie: I can’t play the piano.', rau: 'Dan scrie: I can’t play the piano. Deci: No, he can’t.' } },
  { c: 'B', q: { text: 'Cu cine joacă Dan șah?', var: ['cu bunicul', 'cu tata', 'cu prietenii'], corect: 'cu bunicul', bine: 'Well done! with my grandpa: cu bunicul.', rau: 'Dan scrie: On Sunday I play chess with my grandpa. Cu bunicul.' } },
  { c: 'B', poza: 'arata', t: 'Acum scrie și tu despre pasiunile tale și despre weekend, după model.', s: { obiecte: [], creta: ['My hobby is ___.', 'I like ___ing.', 'I can ___, but I can’t ___.', 'At the weekend I ___.'], cretaY: 80 } },
  { c: 'C', poza: 'bucuros', t: 'My hobby is reading. I like swimming, too. I can ride a bike, but I can’t play the guitar. At the weekend I go swimming and I read with my mum.' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ai pus -ing după I like, l-ai lăsat deoparte după I can și ai spus at the weekend.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată tot ce am învățat despre pasiuni și weekend.', s: { obiecte: [], creta: [], card: { titlu: '⭐ My hobbies', randuri: ['What’s your hobby? My hobby is singing.', 'I like swimming. Do you like reading? Yes, I do. No, I don’t.', 'I can ride a bike. Can you swim? Yes, I can. No, I can’t.', 'play football, play chess, dar play the piano, play the guitar', 'On Saturday I play football. At the weekend I go to the park.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'I like swimming, cu -ing. I can swim, fără -ing. Play football, dar play the piano. On Saturday, dar at the weekend. Do you like…? Yes, I do. Can you…? Yes, I can.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Singing înseamnă...', 'Ce înseamnă singing?', 'cântatul', ['dansul', 'cititul']),
    b('Riding a bike înseamnă...', 'Ce înseamnă riding a bike?', 'mersul cu bicicleta', ['înotul', 'jocul de șah']),
    b('At school înseamnă...', 'Ce înseamnă at school?', 'la școală', ['acasă', 'în parc']),
    // mediu
    e('Do you like football? Îți place.', 'Do you like football? Îți place fotbalul. Ce răspunzi?', 'Yes, I do.', ['Yes, I can.', 'No, I don’t.']),
    e('Can you play the piano? Nu știi.', 'Can you play the piano? Nu știi încă. Ce răspunzi?', 'No, I can’t.', ['No, I don’t.', 'Yes, I can.']),
    e('Cum spui: Îmi place să desenez.', 'Cum spui în engleză: Îmi place să desenez.', 'I like drawing.', ['I can drawing.', 'I like draw.']),
    // de gândire
    e('Care propoziție e corectă?', null, 'At the weekend I play the guitar.', ['On the weekend I play guitar the.', 'At the weekend I play the football.'], 'At the weekend. La instrumente punem the, la sporturi nu.'),
    e('Care propoziție e corectă?', null, 'I like dancing, but I can’t sing.', ['I like dance, but I can’t singing.', 'I like dancing, but I can’t singing.'], 'După I like punem -ing, după I can’t, nu.'),
  ];
}
