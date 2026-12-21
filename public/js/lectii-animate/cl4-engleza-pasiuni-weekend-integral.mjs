// Limba modernă 1 (engleză), clasa a IV-a (varianta Integrală): pasiunile mele și ce fac în weekend — toată lecția de la
// școală, spusă concis. Ce știm deja: Saturday, Sunday, the weekend; verbele swim, read, draw, dance, sing. Pasiunile: a
// hobby, numele cu -ing (swimming, reading, drawing, dancing, singing, playing football, playing chess, riding a bike,
// playing the guitar, playing the piano); What’s your hobby? My hobby is drawing. Ce ne place: I like / I love / I don’t
// like + -ing; Do you like reading? Yes, I do. No, I don’t.; despre altcineva: He likes football. She loves dancing.
// Ce știm să facem: I can ride a bike. I can’t play the guitar. Can you swim? Yes, I can. No, I can’t. (fără S: She can
// dance.) Activități obișnuite acasă, la școală și în weekend: At home I help my mum. At school I learn. At the weekend I
// go to the park. I visit my grandparents. I watch cartoons. On Saturday I go swimming. What do you do at the weekend?
// Capcane: -ing după like, fără -ing după can; play football dar play the piano; on Saturday dar at the weekend; Do you…?
// – Yes, I do; Can you…? – Yes, I can. Aplicăm: sondajul clasei, blogul lui Dan, prezentarea mea. Variantele De bază și
// Completă: cl4-engleza-pasiuni-weekend(-complet). Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-pasiuni-weekend-integral', baza: 'cl4-engleza-pasiuni-weekend', titlu: 'My hobbies: pasiunile mele și weekendul', icon: '⚽', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-pasiuni-weekend'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['My hobby is reading. I like swimming, too. I can ride a bike, but I can’t play the guitar. At the weekend I go swimming and I visit my grandparents', 'I love football. I can swim, but I can’t play the piano. On Saturday I play football in the park. On Sunday I play chess with my grandpa', 'At the weekend I go to the park. I visit my grandparents. I watch cartoons', 'On Saturday I go swimming. At the weekend I visit my grandparents', 'On Saturday I go swimming. On Sunday I play chess with my grandpa', 'At school I learn and I play with my friends in the break', 'I can ride a bike. Can you swim? Yes, I can. No, I can’t', 'I like swimming. I don’t like dancing. He likes football', 'swimming, reading, drawing, dancing, singing', 'Do you like reading? Yes, I do. No, I don’t', 'On Sunday I play chess with my grandpa', 'What’s your hobby? My hobby is reading', 'the weekend I play chess with my dad', 'At home I help my mum. I read books', 'I like dancing, but I can’t singing', 'At the weekend I play the football', 'I like dance, but I can’t singing', 'In Sunday I visit my grandparents', 'On Sunday I visit my grandparents', 'At the weekend I play the guitar', 'I like dancing, but I can’t sing', 'My hobby is swim. I can swimming', 'My hobby is swimming. I can swim', 'On the weekend I play guitar the', 'I like drawing. I love swimming', 'What do you do at the weekend?', 'Can your dad play the piano?', 'On Sunday I visit my friends', 'She can dance. He can’t swim', 'Can Dan play the piano?', 'Can you play the piano?', 'I can’t play the guitar', 'I visit my grandparents', 'My sister likes singing', 'I can’t play the piano', 'My sister like singing', 'Do you like football?', 'I can play guitar the', 'I can play the guitar', 'She can riding a bike', 'Do you like dancing?', 'Do you like reading?', 'I don’t like dancing', 'My sister likes sing', 'She cans ride a bike', 'My hobby is drawing', 'She can ride a bike', 'playing the guitar', 'What’s your hobby?', 'Where do you live?', 'He likes football', 'I can ride a bike', 'My hobby is visit', 'playing the piano', 'She loves dancing', 'What’s your name?', 'I can the guitar', 'My hobby is draw', 'playing football', 'I like swimming', 'my grandparents', 'play the guitar', 'Tom... football', 'with my grandpa', 'at the weekend', 'At the weekend', 'I like drawing', 'I like singing', 'play the piano', 'Can you swim?', 'I can drawing', 'I can singing', 'play football', 'playing chess', 'riding a bike', 'No, he can’t', 'Do you like', 'I like draw', 'I like sing', 'No, he cans', 'No, I can’t', 'No, I don’t', 'on Saturday', 'On Saturday', 'ride a bike', 'the weekend', 'Yes, he can', 'Yes, I like', 'I can sing', 'I can swim', 'play chess', 'the guitar', 'Yes, I can', 'at school', 'the piano', 'Very good', 'Well done', 'Yes, I do', 'cartoons', 'football', 'play the', 'Saturday', 'swimming', 'a hobby', 'at home', 'Can you', 'dancing', 'drawing', 'reading', 'singing', 'Do you', 'I like', 'I love', 'liking', 'Sunday', 'chess', 'dance', 'don’t', 'Hello', 'I can', 'likes', 'visit', 'draw', 'like', 'read', 'sing', 'swim', 'can', 'ing', 'she', 'the', 'Yes', 'At', 'do', 'he', 'on', 'On'];
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Pasiunile', 'Ce ne place', 'Ce știm să facem', 'Acasă, la școală, în weekend', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const HOBBY = [
  ob('swim', '🏊', 'swimming', 90, 120, 60), ob('read', '📖', 'reading', 237, 120, 60), ob('draw', '🎨', 'drawing', 386, 120, 60), ob('dance', '💃', 'dancing', 534, 120, 60),
  ob('sing', '🎤', 'singing', 312, 260, 60),
];
const JOCURI = [
  ob('foot', '⚽', 'playing football', 90, 120, 58, { cls: 'ingust' }), ob('chess', '♟️', 'playing chess', 237, 120, 58, { cls: 'ingust' }), ob('bike', '🚲', 'riding a bike', 386, 120, 58, { cls: 'ingust' }), ob('guitar', '🎸', 'playing the guitar', 534, 120, 58, { cls: 'ingust' }),
  ob('piano', '🎹', 'playing the piano', 312, 260, 58, { cls: 'ingust' }),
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm toată lecția despre pasiuni și timp liber: ce ne place, ce știm să facem și ce facem acasă, la școală și în weekend.', s: { obiecte: [ob('h', '⚽🎨📖', '', 312, 150, 90)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu iubesc cititul, iar sâmbăta merg la înot!' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Sâmbăta și duminica, Saturday și Sunday, formează the weekend. Și câteva verbe: swim, a înota; read, a citi; draw, a desena; dance, a dansa; sing, a cânta.', s: { obiecte: [et('wk', 'Saturday + Sunday = the weekend', 312, 60, '#bbf7d0', 22), ob('swim', '🏊', 'swim', 90, 200, 56), ob('read', '📖', 'read', 237, 200, 56), ob('draw', '🎨', 'draw', 386, 200, 56), ob('dance', '💃', 'dance', 534, 200, 56)], creta: [] } },
  { c: 'B', q: { text: 'Draw înseamnă...', rostit: 'Ce înseamnă draw?', var: ['a desena', 'a dansa', 'a citi'], corect: 'a desena', bine: 'Very good! draw: a desena. A dansa este dance.', rau: 'draw înseamnă a desena. A dansa este dance, iar a citi, read.' } },

  // Pasiunile
  { cap: 2, c: 'B', poza: 'arata', t: 'Pasiunea, ce îți place să faci în timpul liber, se spune a hobby. Numele pasiunii are la sfârșit -ing: swimming, înotul; reading, cititul; drawing, desenatul; dancing, dansul; singing, cântatul.', s: { obiecte: HOBBY, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și jocurile, sporturile, instrumentele: playing football, fotbalul; playing chess, șahul; riding a bike, mersul cu bicicleta; playing the guitar, cântatul la chitară; playing the piano, cântatul la pian.', s: { obiecte: JOCURI } },
  { c: 'B', poza: 'arata', t: 'Întrebăm: What’s your hobby? Care e pasiunea ta? Răspundem: My hobby is drawing.', s: { obiecte: [ob('draw', '🎨', '', 312, 100, 90)], creta: ['What’s your hobby?', 'My hobby is drawing.'], cretaY: 220 } },
  { c: 'B', q: { text: '♟️ Playing chess înseamnă...', rostit: 'Ce înseamnă playing chess?', var: ['jocul de șah', 'jocul de fotbal', 'cântatul la pian'], corect: 'jocul de șah', bine: 'Very good! chess este șahul.', rau: 'playing chess înseamnă jocul de șah. Fotbalul este football.' }, s: { obiecte: [ob('chess', '♟️', '', 312, 150, 130)], creta: [] } },
  { c: 'B', q: { text: '🎨 What’s your hobby?', rostit: 'Îți place mult să desenezi. What’s your hobby?', var: ['My hobby is drawing.', 'My hobby is draw.', 'I can drawing.'], corect: 'My hobby is drawing.', bine: 'Well done! Pasiunea are -ing: drawing.', rau: 'Pasiunea se spune cu -ing la sfârșit: My hobby is drawing.' } },

  // Ce ne place
  { cap: 3, c: 'B', poza: 'arata', t: 'Ce ne place spunem cu I like sau, mai tare, cu I love: I like drawing. I love swimming. Ce nu ne place: I don’t like dancing.', s: { obiecte: [ob('like', '🙂', 'I like', 130, 90, 64), ob('love', '😍', 'I love', 312, 90, 64), ob('dont', '🙁', 'I don’t like', 494, 90, 64)], creta: ['I like drawing. I love swimming.', 'I don’t like dancing.'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Întrebăm: Do you like reading? Răspundem scurt: Yes, I do. sau No, I don’t.', s: { obiecte: [], creta: ['Do you like reading?', 'Yes, I do. / No, I don’t.'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Despre un prieten sau o prietenă, verbul primește S: He likes football. Lui îi place fotbalul. She loves dancing. Ea iubește dansul.', s: { obiecte: [ob('el', '👦', 'He likes football.', 200, 120, 80), ob('ea', '👧', 'She loves dancing.', 424, 120, 80)], creta: [] } },
  { c: 'B', q: { text: '💃 Do you like dancing? Nu-ți place.', rostit: 'Do you like dancing? Nu-ți place dansul. Ce răspunzi?', var: ['No, I don’t.', 'No, I can’t.', 'Yes, I do.'], corect: 'No, I don’t.', bine: 'Well done! La Do you like răspundem cu do: No, I don’t.', rau: 'Întrebarea începe cu Do you, deci răspundem cu don’t: No, I don’t.' } },
  { c: 'B', q: { text: 'Cum spui: Sorei mele îi place cântatul.', rostit: 'Cum spui în engleză: Sorei mele îi place cântatul.', var: ['My sister likes singing.', 'My sister like singing.', 'My sister likes sing.'], corect: 'My sister likes singing.', bine: 'Very good! Despre ea: likes, cu S, și singing, cu -ing.', rau: 'Despre sora ta spui likes, cu S, iar pasiunea are -ing: My sister likes singing.' } },

  // Ce știm să facem
  { cap: 4, c: 'B', poza: 'arata', t: 'Ce știm să facem spunem cu I can: I can ride a bike. Ce nu știm încă: I can’t play the guitar.', s: { obiecte: [ob('bike', '🚲', 'I can', 200, 120, 90), ob('chitara', '🎸', 'I can’t', 424, 120, 90)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Întrebăm: Can you swim? Răspundem: Yes, I can. sau No, I can’t. Despre alții: She can dance. He can’t swim. Atenție: după he și she, can nu primește S!', s: { obiecte: [], creta: ['Can you swim?', 'Yes, I can. / No, I can’t.', 'She can dance. He can’t swim.'], cretaY: 90 } },
  { c: 'C', poza: 'gandeste', t: 'Și care e diferența dintre I like swimming și I can swim?' },
  { c: 'B', poza: 'arata', t: 'I like swimming înseamnă că îmi place înotul. I can swim înseamnă că știu să înot. Poți să știi ceva fără să-ți placă, ori să-ți placă ceva ce încă înveți!', s: { obiecte: [et('like', 'I like swimming = îmi place înotul', 312, 110, '#bbf7d0', 22), et('can', 'I can swim = știu să înot', 312, 200, '#bfdbfe', 22)], creta: [] } },
  { c: 'B', q: { text: '🏊 Can you swim? Știi să înoți.', rostit: 'Știi să înoți. Can you swim?', var: ['Yes, I can.', 'No, I can’t.', 'Yes, I do.'], corect: 'Yes, I can.', bine: 'Well done! La Can you răspundem cu can: Yes, I can.', rau: 'Întrebarea începe cu Can you, deci răspundem tot cu can: Yes, I can.' } },
  { c: 'B', q: { text: '🎹 Can your dad play the piano? Nu știe.', rostit: 'Tatăl tău nu știe să cânte la pian. Can your dad play the piano?', var: ['No, he can’t.', 'No, he cans.', 'Yes, he can.'], corect: 'No, he can’t.', bine: 'Very good! can nu primește S: No, he can’t.', rau: 'Tata nu știe, deci: No, he can’t. Iar can nu primește niciodată S.' } },

  // Acasă, la școală, în weekend
  { cap: 5, c: 'B', poza: 'arata', t: 'Avem activități obișnuite în fiecare loc. Acasă: At home I help my mum. I read books. La școală: At school I learn and I play with my friends in the break.', s: { obiecte: [ob('home', '🏠', 'at home', 200, 120, 90), ob('school', '🏫', 'at school', 424, 120, 90)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'În weekend: At the weekend I go to the park. I visit my grandparents. I watch cartoons. Mă uit la desene animate.', s: { obiecte: [ob('park', '🌳', 'go to the park', 130, 120, 70, { cls: 'ingust' }), ob('bunici', '👵👴', 'visit my grandparents', 312, 120, 70, { cls: 'ingust' }), ob('desene', '📺', 'watch cartoons', 494, 120, 70, { cls: 'ingust' })] } },
  { c: 'B', poza: 'arata', t: 'Pentru o anumită zi folosim on: On Saturday I go swimming. On Sunday I play chess with my grandpa. Și întrebăm: What do you do at the weekend?', s: { obiecte: [ob('sat', '🏊', 'Saturday', 200, 90, 80), ob('sun', '♟️', 'Sunday', 424, 90, 80)], creta: ['On Saturday I go swimming.', 'On Sunday I play chess with my grandpa.', 'What do you do at the weekend?'], cretaY: 190 } },
  { c: 'B', q: { text: 'What do you do at the weekend? înseamnă...', rostit: 'Ce înseamnă What do you do at the weekend?', var: ['Ce faci în weekend?', 'Ce pasiune ai?', 'Ce știi să faci?'], corect: 'Ce faci în weekend?', bine: 'Very good! at the weekend înseamnă în weekend.', rau: 'Întrebarea înseamnă: Ce faci în weekend? Pentru pasiune întrebăm What’s your hobby?' } },
  { c: 'B', q: { text: 'Cum spui: Duminica îmi vizitez bunicii.', rostit: 'Cum spui în engleză: Duminica îmi vizitez bunicii.', var: ['On Sunday I visit my grandparents.', 'In Sunday I visit my grandparents.', 'On Sunday I visit my friends.'], corect: 'On Sunday I visit my grandparents.', bine: 'Well done! Cu ziua folosim on.', rau: 'Cu zilele folosim on, iar bunicii sunt my grandparents: On Sunday I visit my grandparents.' } },

  // Capcane
  { cap: 6, c: 'B', poza: 'gandeste', t: 'Prima capcană: după I like și I love, cuvântul are -ing: I like swimming. Dar după I can nu are: I can swim.', s: { obiecte: [et('like', 'I like swimming. ✔', 200, 100, '#bbf7d0', 26), et('can', 'I can swim. ✔', 424, 100, '#bfdbfe', 26), et('rau', 'I can swimming.', 312, 200, '#fecaca', 28, { tai: true })], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'My hobby is swim. I can swimming.' },
  { c: 'B', poza: 'arata', t: 'Le-ai încurcat pe amândouă! Corect: My hobby is swimming. I can swim.', s: { obiecte: [], creta: ['My hobby is swimming.', 'I can swim.'], cretaY: 140 } },
  { c: 'B', q: { text: 'Care propoziție e corectă?', var: ['I can sing.', 'I can singing.', 'I like sing.'], corect: 'I can sing.', bine: 'Yes! După I can, fără -ing.', rau: 'După I can nu punem -ing: I can sing. Dar spunem I like singing.' }, s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: la sporturi și jocuri spunem simplu play football, play chess. La instrumente punem the: play the piano, play the guitar.', s: { obiecte: [et('a', '⚽ play football', 200, 100, '#bbf7d0', 26), et('b', '🎹 play the piano', 424, 100, '#bfdbfe', 26), et('c', '♟️ play chess', 200, 200, '#bbf7d0', 26), et('d', '🎸 play the guitar', 424, 200, '#bfdbfe', 26)] } },
  { c: 'B', q: { text: '🎸 Cum spui: Știu să cânt la chitară.', rostit: 'Cum spui în engleză: Știu să cânt la chitară.', var: ['I can play the guitar.', 'I can play guitar the.', 'I can the guitar.'], corect: 'I can play the guitar.', bine: 'Well done! La instrumente punem the: play the guitar.', rau: 'La instrumente spunem play the: I can play the guitar.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: pentru o zi spunem on Saturday, dar pentru tot sfârșitul de săptămână, at the weekend. Și răspunsul scurt urmează întrebarea: la Do you răspundem cu do, la Can you, cu can.', s: { obiecte: [et('on', 'on Saturday · at the weekend', 312, 90, '#fde68a', 26), et('do', 'Do you…? Yes, I do.', 200, 200, '#bbf7d0', 24), et('can', 'Can you…? Yes, I can.', 424, 200, '#bfdbfe', 24)] } },
  { c: 'B', q: { text: '... the weekend I play chess with my dad.', rostit: 'Completează: ... the weekend I play chess with my dad. Alegi At sau On?', var: ['At', 'On'], corect: 'At', bine: 'Very good! At the weekend.', rau: 'Spunem at the weekend. On îl folosim cu o zi: On Saturday.' } },
  { c: 'B', q: { text: '⚽ Do you like football? Îți place.', rostit: 'Do you like football? Îți place fotbalul. Ce răspunzi?', var: ['Yes, I do.', 'Yes, I can.', 'Yes, I like.'], corect: 'Yes, I do.', bine: 'Yes! La Do you răspundem cu do.', rau: 'Întrebarea începe cu Do you, deci răspundem Yes, I do.' } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Clasa a făcut un sondaj: fiecare copil și-a spus pasiunea preferată. Iată rezultatele.', s: { obiecte: SONDAJ, creta: [] } },
  { c: 'B', q: { text: 'Care este pasiunea preferată de cei mai mulți copii?', var: ['football', 'drawing', 'chess'], corect: 'football', bine: 'Yes! Opt copii au ales fotbalul.', rau: 'Cel mai mare număr este la football: opt copii.' }, s: { obiecte: cu(SONDAJ, 's1', { lumina: true }) } },
  { c: 'B', q: { text: 'Câți copii au ales swimming?', rostit: 'Câți copii au ales swimming?', var: ['cinci', 'patru', 'șase'], corect: 'cinci', bine: 'Well done! Cinci copii iubesc înotul.', rau: 'Pe rândul cu swimming scrie numărul cinci.' }, s: { obiecte: cu(SONDAJ, 's3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dan scrie pe blogul clasei despre weekendul lui: I love football. I can swim, but I can’t play the piano. On Saturday I play football in the park. On Sunday I play chess with my grandpa.', s: { obiecte: [ob('dan', '👦', 'Dan', 575, 45, 50)], creta: ['I love football. I can swim,', 'but I can’t play the piano.', 'On Saturday I play football in the park.', 'On Sunday I play chess', 'with my grandpa.'], cretaY: 70 } },
  { c: 'B', q: { text: 'Can Dan play the piano?', rostit: 'Can Dan play the piano?', var: ['No, he can’t.', 'Yes, he can.'], corect: 'No, he can’t.', bine: 'Very good! Dan scrie: I can’t play the piano.', rau: 'Dan scrie: I can’t play the piano. Deci: No, he can’t.' } },
  { c: 'B', q: { text: 'Cu cine joacă Dan șah?', var: ['cu bunicul', 'cu tata', 'cu prietenii'], corect: 'cu bunicul', bine: 'Well done! with my grandpa: cu bunicul.', rau: 'Dan scrie: On Sunday I play chess with my grandpa. Cu bunicul.' } },
  { c: 'B', poza: 'arata', t: 'Acum scrie și tu despre pasiunile tale și despre weekend, după model.', s: { obiecte: [], creta: ['My hobby is ___.', 'I like ___ing. I don’t like ___ing.', 'I can ___, but I can’t ___.', 'At the weekend I ___.'], cretaY: 80 } },
  { c: 'C', poza: 'bucuros', t: 'My hobby is reading. I like swimming, too. I can ride a bike, but I can’t play the guitar. At the weekend I go swimming and I visit my grandparents.' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ai pus -ing după I like, l-ai lăsat deoparte după I can și ai spus at the weekend.' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['What’s your hobby? My hobby is reading.', 'swimming, reading, drawing, dancing, singing', 'I like swimming. I don’t like dancing. He likes football.', 'Do you like reading? Yes, I do. No, I don’t.', 'I can ride a bike. Can you swim? Yes, I can. No, I can’t.', 'play football, play chess, dar play the piano, play the guitar', 'On Saturday I go swimming. At the weekend I visit my grandparents.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['a hobby: o pasiune', 'chess: șah · the guitar: chitara · the piano: pianul', 'ride a bike: a merge cu bicicleta', 'visit: a vizita · cartoons: desene animate', 'at home: acasă · at school: la școală'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Pasiunea = a hobby. What’s your hobby? – My hobby is drawing. (numele pasiunii are -ing)',
    'Pasiuni: swimming, reading, drawing, dancing, singing, playing football, playing chess, riding a bike, playing the guitar, playing the piano.',
    'I like / I love swimming. I don’t like dancing. Do you like reading? – Yes, I do. / No, I don’t. Despre el, ea: He likes football.',
    'I can ride a bike. I can’t play the guitar. Can you swim? – Yes, I can. / No, I can’t. (după can, fără -ing și fără S)',
    'Play football, play chess (fără the); play the piano, play the guitar (la instrumente, cu the).',
    'At home I help my mum. At school I learn. At the weekend I visit my grandparents. On Saturday I go swimming.',
  ],
  cuvinte: [
    { cuvant: 'a hobby', sens: 'o pasiune, ce îți place să faci în timpul liber' },
    { cuvant: 'chess', sens: 'șah' },
    { cuvant: 'ride a bike', sens: 'a merge cu bicicleta' },
    { cuvant: 'cartoons', sens: 'desene animate' },
    { cuvant: 'grandparents', sens: 'bunicii' },
    { cuvant: 'at the weekend', sens: 'în weekend' },
  ],
  intrebari: [
    { q: 'Răspunde: What’s your hobby?', r: 'De exemplu: My hobby is reading.' },
    { q: 'Corectează: I can swimming.', r: 'I can swim. (dar: I like swimming.)' },
    { q: 'Completează: ___ the weekend I go to the park.', r: 'At the weekend I go to the park.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'I like swimming, cu -ing. I can swim, fără -ing. Play football, dar play the piano. On Saturday, dar at the weekend. Do you…? Yes, I do. Can you…? Yes, I can.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Singing înseamnă...', 'Ce înseamnă singing?', 'cântatul', ['dansul', 'cititul'], 'Sing: a cânta. Singing: cântatul.'),
    e('Riding a bike înseamnă...', 'Ce înseamnă riding a bike?', 'mersul cu bicicleta', ['înotul', 'jocul de șah']),
    e('At school înseamnă...', 'Ce înseamnă at school?', 'la școală', ['acasă', 'în parc'], 'At home: acasă. At school: la școală.'),
    e('Cartoons înseamnă...', 'Ce înseamnă cartoons?', 'desene animate', ['cărți', 'jocuri'], 'I watch cartoons: mă uit la desene animate.'),
    // mediu
    e('Do you like football? Îți place.', 'Do you like football? Îți place fotbalul. Ce răspunzi?', 'Yes, I do.', ['Yes, I can.', 'No, I don’t.']),
    e('Can you play the piano? Nu știi.', 'Can you play the piano? Nu știi încă. Ce răspunzi?', 'No, I can’t.', ['No, I don’t.', 'Yes, I can.']),
    e('Cum spui: Îmi place să desenez.', 'Cum spui în engleză: Îmi place să desenez.', 'I like drawing.', ['I can drawing.', 'I like draw.']),
    e('Cum întrebi care e pasiunea cuiva?', null, 'What’s your hobby?', ['What’s your name?', 'Where do you live?']),
    e('Tom ... football.', 'Completează despre Tom: Tom... football. Îi place fotbalul.', 'likes', ['like', 'liking'], 'Despre el, verbul primește S: he likes.'),
    // de gândire
    e('Care propoziție e corectă?', null, 'At the weekend I play the guitar.', ['On the weekend I play guitar the.', 'At the weekend I play the football.'], 'At the weekend. La instrumente punem the, la sporturi nu.'),
    e('Care propoziție e corectă?', null, 'I like dancing, but I can’t sing.', ['I like dance, but I can’t singing.', 'I like dancing, but I can’t singing.'], 'După I like punem -ing, după I can’t, nu.'),
    e('Care propoziție e corectă?', null, 'She can ride a bike.', ['She cans ride a bike.', 'She can riding a bike.'], 'Can nu primește S și nici -ing după el.'),
    e('Ce faci în weekend? Alege răspunsul potrivit.', 'Prietenul te întreabă: What do you do at the weekend? Ce răspunzi?', 'I visit my grandparents.', ['My hobby is visit.', 'Yes, I do.'], 'La What do you do răspunzi spunând ce faci: I visit my grandparents.'),
  ];
}
