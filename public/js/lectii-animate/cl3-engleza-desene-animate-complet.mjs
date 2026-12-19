// Limba modernă 1 (engleză), clasa a III-a, varianta Completă: personaje din desene animate – personaje noi (an alien,
// a dinosaur, a monster), verbe de acțiune (run, jump, swim, fly, climb, sing, dance, read), sentimente (happy, sad,
// scared); can / can’t cu he, she, it; întrebarea Can she swim? și răspunsurile scurte Yes, she can. / No, she can’t.;
// capcanele: după can verbul fără S (She can climb), can în fața întrebării, an alien, același he/she/it în răspuns;
// aplicăm: urmărim un episod original, Ruby and the Alien (Ruby, o fată pirat; Pip, pisica ei; Zib, un extraterestru),
// cu exclamațiile din desene (Look! Oh no! Let’s go! Hooray!) și întrebări de înțelegere. Personajele sunt inventate.
// Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-desene-animate-complet', baza: 'cl3-engleza-desene-animate', titlu: 'Cartoons: personaje din desene animate', icon: '📺', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-personaje-din-filme'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Run, jump, swim, fly, climb, sing, dance, read', 'An alien, a dinosaur, a monster', 'a robot, a pirate, a superhero', 'The dinosaur can’t fly', 'Can the dinosaur fly', 'The dinosaur can run', 'happy, sad, scared', 'Ruby and the Alien', 'Can the cat swim', 'Pip is happy now', 'Can the cat fly', 'Robo can’t swim', 'Ruby can climbs', 'Thank you, Ruby', 'Pip can’t swim', 'Robo can dance', 'She can dances', 'She can’t swim', 'She cans dance', 'Thank you, Zib', 'Can Ruby swim', 'No, she can’t', 'Pip is scared', 'She can climb', 'She can dance', 'a clever cat', 'Can she swim', 'Can you swim', 'Can Zib swim', 'He can swims', 'He cans swim', 'It can dance', 'No, he can’t', 'No, it can’t', 'Pip is happy', 'She can swim', 'Yes, she can', 'You can swim', 'A spaceship', 'an elephant', 'Can Max fly', 'Can you fly', 'He can swim', 'It can jump', 'No, I can’t', 'Who can fly', 'Yes, he can', 'Yes, it can', 'a dinosaur', 'He can fly', 'I can swim', 'Yes, I can', 'a monster', 'I can fly', 'Very good', 'Well done', 'an alien', 'Cartoons', 'Let’s go', 'a alien', 'he, she', 'I’m Zib', 'Hooray', 'scared', 'alien', 'can’t', 'climb', 'dance', 'happy', 'Hello', 'Oh no', 'cans', 'jump', 'Look', 'read', 'sing', 'swim', 'can', 'fly', 'run', 'sad', 'she', 'Yes', 'he', 'it'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const om = (k, e, l, x, y, m = 90, alt = {}) => ({ k, e, l, x, y, m, ...alt });
// un cartonaș cu un verb sau un cuvânt
const cuv = (k, w, x, y, bg = '#ffffff', alt = {}) => ({ k, w, box: true, bg, m: 26, x, y, ...alt });
// personajele episodului
const RUBY = om('ruby', '👧', 'Ruby', 130, 100, 80);
const PIP = om('pip', '🐈', 'Pip', 235, 120, 50);
const ZIB = om('zib', '👽', 'Zib', 480, 100, 80);
const CORABIE = om('corabie', '⛵', '', 180, 200, 100);
const MARE = om('mare', '🌊🌊🌊', '', 430, 245, 50);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre desene animate. Cunoaștem personaje noi, spunem ce pot face și urmărim împreună un episod întreg.', s: { obiecte: [om('tv', '📺', '', 312, 150, 150)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Îmi amintesc: a robot, a pirate, a superhero și a clever cat!', s: { obiecte: rand([['robot', '🤖', 'a robot'], ['pirat', '🏴‍☠️', 'a pirate'], ['erou', '🦸', 'a superhero'], ['pisica', '🐈', 'a clever cat']], 140, { m: 80 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! La desenele în engleză nu trebuie să știi toate cuvintele. Dacă recunoști personajele și câteva verbe, înțelegi aproape toată povestea.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai cunoaștem trei personaje: an alien, un extraterestru; a dinosaur, un dinozaur; și a monster, un monstru. În desene, monstrul e adesea prietenos!', s: { obiecte: rand([['alien', '👽', 'an alien'], ['dino', '🦖', 'a dinosaur'], ['monstru', '👾', 'a monster']], 140, { m: 100 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Personajele din desene fac multe lucruri. Iată verbele: run, a alerga; jump, a sări; swim, a înota; fly, a zbura; climb, a se cățăra.', s: { obiecte: [cuv('v1', '🏃 run', 110, 100), cuv('v2', '🦘 jump', 312, 100), cuv('v3', '🏊 swim', 514, 100), cuv('v4', '🕊️ fly', 200, 200), cuv('v5', '🧗 climb', 424, 200)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și încă trei verbe, pentru personajele vesele: sing, a cânta; dance, a dansa; read, a citi.', s: { obiecte: [cuv('v6', '🎤 sing', 150, 140), cuv('v7', '💃 dance', 312, 140), cuv('v8', '📖 read', 474, 140)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Personajele au și sentimente, pe care le vedem pe fața lor: happy, fericit; sad, trist; scared, speriat.', s: { obiecte: rand([['f1', '😀', 'happy'], ['f2', '😢', 'sad'], ['f3', '😨', 'scared']], 140, { m: 100 }), creta: [] } },
  { c: 'B', q: { text: '🧗 Climb înseamnă...', rostit: 'Ce înseamnă climb?', var: ['a se cățăra', 'a înota', 'a zbura'], corect: 'a se cățăra', bine: 'Very good! climb înseamnă a se cățăra, ca pe un copac sau pe o frânghie.', rau: 'climb înseamnă a se cățăra. A înota este swim, iar a zbura este fly.' }, s: { obiecte: [om('catarare', '🧗', '', 312, 150, 140)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ca să spunem ce poate face cineva, punem can înaintea verbului: The dinosaur can run. Ce nu poate face, spunem cu can’t: The dinosaur can’t fly.', s: { obiecte: [om('dino', '🦖', '', 312, 100, 110)], creta: ['The dinosaur can run. ✓', "The dinosaur can't fly. ✗"], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Pentru un băiat spunem he, pentru o fată spunem she. Pentru un animal sau un robot spunem it. He can fly. She can swim. It can dance.', s: { obiecte: [om('erou', '🦸', 'he', 130, 110, 90), om('ruby', '👧', 'she', 312, 110, 90), om('robot', '🤖', 'it', 494, 110, 90)], creta: ['He can fly.', 'She can swim.', 'It can dance.'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Întrebarea începe cu can: Can she swim? Răspundem scurt, fără verb: Yes, she can. Sau: No, she can’t.', s: { obiecte: [om('ruby', '👧', '', 312, 90, 90)], creta: ['Can she swim?', 'Yes, she can.', "No, she can't."], cretaY: 200 } },
  { c: 'B', q: { text: '🦖 Can the dinosaur fly? Dinozaurul nu zboară.', rostit: 'Can the dinosaur fly? Dinozaurul nu zboară. Ce răspunzi?', var: ['No, it can’t.', 'Yes, it can.', 'No, he can’t.'], corect: 'No, it can’t.', bine: 'Very good! Dinozaurul e un animal, deci spunem it. Și nu poate zbura: No, it can’t.', rau: 'Pentru un animal spunem it. Dinozaurul nu zboară, deci: No, it can’t.' }, s: { obiecte: [om('dino', '🦖', '', 312, 150, 140)], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău, {nume}. Pe tablă este robotul Robo. Robo poate să danseze, dar nu poate să înoate. Spune asta în engleză.', s: { obiecte: [om('robot', '🤖', 'Robo', 312, 100, 110), cuv('v7', '💃 ✓', 200, 250, '#bbf7d0'), cuv('v3', '🏊 ✗', 424, 250, '#fecaca')], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Robo can dance. Robo can’t swim!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Acum spune ce poate face Ruby. Ea este o fată pirat și poate să se cațere pe catargul corabiei.', s: { obiecte: [om('ruby', '👧', 'Ruby', 200, 130, 100), om('corabie', '⛵', '', 430, 150, 140)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Ruby can climbs!' },
  { c: 'B', poza: 'arata', t: 'Aproape! După can, verbul rămâne simplu, fără S: She can climb. Nici can nu primește S: nu spunem niciodată cans.', s: { obiecte: [om('ruby', '👧', 'Ruby', 312, 90, 90)], creta: ['She can climb. ✓', 'She can climbs. ✗', 'She cans climb. ✗'], cretaY: 200 } },
  { c: 'B', q: { text: 'Care propoziție este corectă?', var: ['He can swim.', 'He can swims.', 'He cans swim.'], corect: 'He can swim.', bine: 'Well done! După can, verbul rămâne fără S: He can swim.', rau: 'Nici can, nici verbul de după el nu primesc S. Corect este: He can swim.' }, s: { obiecte: [om('inot', '🏊', '', 312, 150, 140)], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ordinea cuvintelor. Propoziția You can swim spune ceva despre tine: tu poți să înoți. Ca să întrebi, muți can în față: Can you swim?', s: { obiecte: [], creta: ['You can swim.  = afirmație', 'Can you swim?  = întrebare'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: alien începe cu o vocală, așa că spunem an alien, nu a alien. La fel spunem an elephant, un elefant.', s: { obiecte: [om('alien', '👽', 'an alien', 200, 130, 100), om('elefant', '🐘', 'an elephant', 424, 130, 100)], creta: ['an alien ✓   a alien ✗'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: răspunsul scurt păstrează personajul din întrebare. Can Ruby swim? Yes, she can. Can the cat swim? No, it can’t.', s: { obiecte: [om('ruby', '👧', 'she', 160, 100, 80), om('pisica', '🐈', 'it', 464, 100, 80)], creta: ['Can Ruby swim? Yes, she can.', "Can the cat swim? No, it can't."], cretaY: 230 } },
  { c: 'B', q: { text: '🦸 Can Max fly? Max este un băiat și zboară.', rostit: 'Can Max fly? Max este un băiat și poate să zboare. Ce răspunzi?', var: ['Yes, he can.', 'Yes, she can.', 'Yes, it can.'], corect: 'Yes, he can.', bine: 'Very good! Max este băiat, deci he. Și poate să zboare: Yes, he can.', rau: 'Max este un băiat, deci spunem he: Yes, he can.' }, s: { obiecte: [om('erou', '🦸', 'Max', 312, 150, 140)], creta: [] } },
  { c: 'B', q: { text: '👽 Cum spui corect: un extraterestru?', rostit: 'Cum spui corect: un extraterestru?', var: ['an alien', 'a alien'], corect: 'an alien', bine: 'Well done! alien începe cu o vocală, deci an alien.', rau: 'Cuvântul alien începe cu o vocală, așa că spunem: an alien.' }, s: { obiecte: [om('alien', '👽', '', 312, 150, 140)], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum urmărim un episod nou, inventat de noi: Ruby and the Alien. Personajele sunt Ruby, o fată pirat, Pip, pisica ei isteață, și Zib, un extraterestru.', s: { obiecte: [RUBY, PIP, ZIB, CORABIE], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ruby și Pip sunt pe corabie. Deodată, Ruby strigă: Look! A spaceship! Adică: Uite! O navă spațială!', s: { obiecte: [RUBY, PIP, CORABIE, om('nava', '🛸', '', 480, 90, 90)], creta: ['Ruby: Look! A spaceship!'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Din navă coboară Zib: Hello! I’m Zib. I can fly! Ruby îl întreabă: Can you swim? Zib răspunde: No, I can’t.', s: { obiecte: [RUBY, PIP, CORABIE, ZIB], creta: ["Zib: Hello! I'm Zib. I can fly!", 'Ruby: Can you swim?', "Zib: No, I can't."], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Un val mare lovește corabia, iar Pip cade în apă! Ruby strigă: Oh no! Pip can’t swim! Pisica e speriată: Pip is scared.', s: { obiecte: [RUBY, CORABIE, ZIB, MARE, { ...PIP, x: 430, y: 200, l: 'scared' }], creta: ["Ruby: Oh no! Pip can't swim!"], cretaY: 310 } },
  { c: 'C', poza: 'gandeste', t: 'Cred că Ruby sare în apă după ea. Ruby știe să înoate!' },
  { c: 'B', poza: 'arata', t: 'Ai ghicit! Ruby spune: I can swim! Let’s go! Ea sare în apă și o prinde pe Pip. Apoi Zib zboară și le ridică pe amândouă pe corabie.', s: { obiecte: [{ ...RUBY, x: 370, y: 200 }, CORABIE, { ...ZIB, x: 450, y: 90 }, MARE, { ...PIP, x: 480, y: 205, l: 'Pip' }], creta: ["Ruby: I can swim! Let's go!"], cretaY: 310 } },
  { c: 'B', poza: 'bucuros', t: 'La final, toți strigă: Hooray! Pip is happy now. Pisica este iar fericită. Ea spune: Thank you, Ruby! Thank you, Zib!', s: { obiecte: [RUBY, { ...PIP, l: 'happy' }, ZIB, CORABIE], creta: ['Hooray! Pip is happy now.', 'Thank you, Ruby! Thank you, Zib!'], cretaY: 290 } },
  { c: 'B', q: { text: 'Who can fly in the episode? Cine poate să zboare?', rostit: 'Who can fly? Cine poate să zboare, în episod?', var: ['Zib', 'Ruby', 'Pip'], corect: 'Zib', bine: 'Very good! Zib spune: I can fly! Ruby poate să înoate, dar nu zboară.', rau: 'Zib, extraterestrul, spune: I can fly! El zboară și le ridică pe corabie.' }, s: { obiecte: [RUBY, PIP, ZIB, CORABIE], creta: [] } },
  { c: 'B', q: { text: 'Can Zib swim?', rostit: 'Can Zib swim? Ce răspunde Zib?', var: ['No, he can’t.', 'Yes, he can.', 'No, she can’t.'], corect: 'No, he can’t.', bine: 'Well done! Zib nu știe să înoate: No, he can’t. De aceea sare Ruby în apă.', rau: 'Zib spune: No, I can’t. Despre el spunem: No, he can’t.' } },
  { c: 'B', q: { text: 'La început, Pip is scared. La final, Pip is...', rostit: 'La început, Pip is scared. Cum este Pip la final?', var: ['happy', 'sad', 'scared'], corect: 'happy', bine: 'Yes! Toți strigă Hooray, iar Pip is happy, adică fericită.', rau: 'La final, Pip e salvată și toți strigă Hooray! Pip is happy, adică fericită.' } },
  { c: 'B', poza: 'arata', t: 'Un sfat pentru desene: uită-te la fețele personajelor și ascultă vocea lor. Oh no! sună îngrijorat, iar Hooray! sună vesel. Așa ghicești și cuvintele noi.', s: { obiecte: [om('f3', '😨', 'Oh no!', 200, 140, 100), om('f1', '😀', 'Hooray!', 424, 140, 100)], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: cu can spunem ce poate face un personaj, iar cu can’t ce nu poate. După can, verbul nu primește S. În răspuns păstrăm he, she sau it din întrebare.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Cartoons', randuri: ['an alien, a dinosaur, a monster · happy, sad, scared', 'run, jump, swim, fly, climb, sing, dance, read', 'He can fly. She can’t swim. It can jump.', 'După can, verbul nu primește S: She can climb.', 'Can you swim? Yes, I can. No, I can’t.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Can: poate, can’t: nu poate. După can, verbul nu primește S. He pentru băiat, she pentru fată, it pentru animal sau robot. Happy: fericit, sad: trist, scared: speriat.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🏊 Swim înseamnă...', 'Ce înseamnă swim?', 'a înota', ['a zbura', 'a sări']),
    b('👽 An alien este...', 'Ce înseamnă an alien?', 'un extraterestru', ['un dinozaur', 'un monstru']),
    b('😢 Sad înseamnă...', 'Ce înseamnă sad?', 'trist', ['fericit', 'speriat']),
    // mediu
    e('Care propoziție este corectă?', null, 'She can dance.', ['She can dances.', 'She cans dance.'], 'După can, verbul rămâne fără S: She can dance.'),
    e('🐈 Can the cat fly? Pisica nu zboară.', 'Can the cat fly? Pisica nu zboară. Ce răspunzi?', 'No, it can’t.', ['Yes, it can.', 'No, I can’t.'], 'Pentru un animal spunem it. Pisica nu zboară: No, it can’t.'),
    e('Look! înseamnă...', 'Ce înseamnă Look?', 'Uite!', ['Ajutor!', 'Hai să mergem!'], 'Look înseamnă uite. Help înseamnă ajutor, iar Let’s go înseamnă hai să mergem.'),
    // de gândire
    e('👧 Ruby e o fată și știe să înoate. Ce spui despre ea?', 'Ruby e o fată și știe să înoate. Ce spui despre ea?', 'She can swim.', ['He can swim.', 'She can’t swim.'], 'Pentru o fată spunem she. Ea știe să înoate: She can swim.'),
    e('Can you fly? Tu nu poți zbura.', 'Can you fly? Tu nu poți zbura. Ce răspunzi?', 'No, I can’t.', ['Yes, I can.', 'No, it can’t.'], 'La întrebarea Can you…? răspunzi despre tine, cu I: No, I can’t.'),
  ];
}
