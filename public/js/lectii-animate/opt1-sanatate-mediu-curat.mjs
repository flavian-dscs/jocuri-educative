// Educație pentru sănătate (opțional), clasa I: Un mediu sănătos – curățenia în clasa și școala mea. Profesor: Trusi.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-mediu-curat', titlu: 'Un mediu sănătos: curățenia în clasa și școala mea', icon: '🌳', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-mediu-curat'] };
export const CAPITOLE = ['Pornim', 'Un mediu sănătos', 'Clasa mea', 'Școala mea', 'Regula'];

const r = (items, m = 80) => ({ obiecte: rand(items, 160, { m }) });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Ca să fim sănătoși, avem nevoie și de un loc curat în jurul nostru. Azi vorbim despre mediu.', s: r([['p', '🌳', '']], 140) },
  { c: 'C', poza: 'gandeste', t: 'Ce este mediul?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mediul înconjurător este tot ce e în jurul nostru: aerul, apa, pământul, plantele și animalele, dar și casa, școala și strada.', s: r([['a', '🌬️', 'aer'], ['w', '💧', 'apă'], ['p', '🌳', 'plante'], ['n', '🐦', 'animale'], ['s', '🏫', 'școala']], 70) },
  { c: 'B', poza: 'arata', t: 'Un mediu sănătos are aer curat, apă curată și mult verde. Acolo respirăm bine și ne îmbolnăvim mai rar.', s: r([['a', '🌬️', 'aer curat'], ['w', '💧', 'apă curată'], ['p', '🌳', 'verdeață']], 90) },
  { c: 'B', poza: 'arata', t: 'Gunoaiele aruncate pe jos, fumul și apa murdară strică mediul. Iar un mediu murdar ne poate îmbolnăvi.', s: { obiecte: [{ k: 'g', e: '🗑️', l: 'gunoi pe jos', x: 156, y: 160, m: 80, tai: true }, { k: 'f', e: '💨', l: 'fum', x: 312, y: 160, m: 80, tai: true }, { k: 'w', e: '🛢️', l: 'apă murdară', x: 468, y: 160, m: 80, tai: true }] } },
  { c: 'B', q: { text: 'Ce face un mediu mai sănătos?', var: ['copacii și aerul curat', 'gunoaiele aruncate pe jos', 'fumul'], corect: 'copacii și aerul curat', bine: 'Bravo! Copacii și aerul curat ne țin sănătoși.', rau: 'Gunoaiele și fumul strică mediul. Copacii și aerul curat îl fac sănătos.' } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și ce pot face eu pentru mediu?' },
  { c: 'B', poza: 'arata', t: 'Poți începe chiar cu clasa ta! Hârtiile și ambalajele le aruncăm la coș, nu pe jos și nu în bancă.', s: r([['h', '📄', 'hârtii'], ['c', '🗑️', 'la coș']], 110) },
  { c: 'B', poza: 'arata', t: 'Aerisim clasa în pauze, ca să intre aer curat. Udăm florile din clasă, care ne înveselesc.', s: r([['f', '🪟', 'aerisim'], ['p', '🪴', 'udăm florile']], 110) },
  { c: 'B', poza: 'arata', t: 'Fiecare își ține banca în ordine. Nu scriem pe bănci și pe pereți. La sfârșit, punem lucrurile la locul lor.', s: r([['b', '🪑', 'banca în ordine'], ['c', '📚', 'la locul lor']], 110) },
  { c: 'B', q: { text: 'Ai terminat gustarea. Unde pui ambalajul?', var: ['la coș', 'sub bancă', 'pe jos'], corect: 'la coș', bine: 'Corect! Ambalajul merge la coș.', rau: 'Sub bancă sau pe jos, ambalajul murdărește clasa. Îl punem la coș.' }, s: r([['a', '🥪', ''], ['c', '🗑️', '']], 100) },
  { c: 'B', poza: 'arata', t: 'Elevul de serviciu ajută la ștersul tablei și la aerisit. Dar curățenia o păstrăm toți, împreună.', s: r([['e', '🧽', 'elevul de serviciu'], ['t', '🧑‍🤝‍🧑', 'toți împreună']], 100) },
  { c: 'B', q: { text: 'Cine are grijă de curățenia clasei?', var: ['toți elevii, împreună', 'doar elevul de serviciu', 'nimeni'], corect: 'toți elevii, împreună', bine: 'Bravo! Clasa e a tuturor, iar curățenia e treaba tuturor.', rau: 'Elevul de serviciu ajută, dar curățenia o păstrăm toți, împreună.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și în școală păstrăm curățenia: pe holuri, în curte și la toaletă. După toaletă, tragem apa și ne spălăm pe mâini.', s: r([['h', '🏫', 'holurile'], ['c', '🌳', 'curtea'], ['t', '🚽', 'toaleta']], 90) },
  { c: 'B', poza: 'arata', t: 'Dacă școala are coșuri diferite, punem hârtia într-un coș și plasticul în altul. Așa gunoiul poate fi reciclat.', s: r([['h', '📄', 'hârtie'], ['r', '♻️', ''], ['p', '🧴', 'plastic']], 90) },
  { c: 'B', poza: 'arata', t: 'Putem planta flori în curtea școlii și putem avea grijă de copaci. Ei ne dau aer curat și umbră.', s: r([['f', '🌷', 'flori'], ['c', '🌳', 'copaci']], 110) },
  { c: 'B', q: { text: 'De ce sunt buni copacii din curte?', var: ['ne dau aer curat și umbră', 'fac gălăgie', 'murdăresc aerul'], corect: 'ne dau aer curat și umbră', bine: 'Corect! Copacii sunt prietenii sănătății noastre.', rau: 'Copacii nu strică aerul, ci îl fac mai curat. Ne dau și umbră.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: azi, la sfârșitul orelor, fă ordine în banca ta. Aruncă hârtiile la coș, pune cărțile în ghiozdan și lasă banca curată.', s: r([['b', '🪑', 'banca'], ['c', '🗑️', 'hârtiile'], ['g', '🎒', 'cărțile']], 90) },
  { c: 'C', poza: 'bucuros', t: 'Banca mea strălucește! Și am udat și floarea din clasă.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum păstrăm mediul curat!', s: { obiecte: [], card: { titlu: '⭐ Un mediu curat', randuri: ['Gunoiul – doar la coș', 'Aerisim clasa în pauze', 'Banca curată și în ordine', 'Copacii și florile – prietenii noștri'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Gunoiul la coș, clasa aerisită, banca în ordine, copacii îngrijiți: așa avem un mediu sănătos.' });
  return [
    e('Mediul înconjurător înseamnă...', 'tot ce e în jurul nostru', ['doar casa mea', 'doar cerul']),
    e('🗑️ Hârtiile le aruncăm...', 'la coș', ['pe jos', 'în bancă']),
    e('🪟 Clasa o aerisim...', 'în pauze', ['niciodată', 'doar vara']),
    e('Pe bănci...', 'nu scriem', ['desenăm cu pixul', 'lipim gumă']),
    e('🌳 Copacii ne dau...', 'aer curat', ['fum', 'gunoi']),
    e('🚽 După toaletă...', 'trag apa și mă spăl pe mâini', ['plec repede', 'nu fac nimic']),
    e('Curățenia în clasă o păstrăm...', 'toți împreună', ['doar profesorii', 'nimeni']),
    e('Un mediu murdar...', 'ne poate îmbolnăvi', ['ne face mai sănătoși', 'nu contează']),
    e('🪴 Florile din clasă...', 'le udăm', ['le rupem', 'le lăsăm fără apă']),
  ];
}
