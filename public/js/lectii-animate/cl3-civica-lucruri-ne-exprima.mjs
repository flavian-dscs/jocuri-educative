// Educație civică, clasa a III-a: Lucrurile care ne exprimă – camera mea (jocul de detectiv), haine potrivite cu
// locul, cărți și jucării preferate, valoarea sentimentală, colecțiile (și ce nu luăm din natură), nu judecăm
// oamenii după prețul lucrurilor. Profesor: Bali.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-lucruri-ne-exprima', titlu: 'Lucrurile care ne exprimă', icon: '🧸', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-lucrurile-care-ne-exprima'] };
export const CAPITOLE = ['Pornim', 'Camera mea', 'Haine, cărți, jucării', 'Colecțiile', 'Regula'];

const CAMERA = rand([['tel', '🔭', 'telescop'], ['carti', '📚', 'cărți despre stele'], ['poster', '🚀', 'poster'], ['macheta', '🪐', 'macheta lui']], 170, { m: 80 });
const HAINE = rand([['sport', '👟', 'la sport'], ['scoala', '🎒', 'la școală'], ['serbare', '🎀', 'la serbare']], 160, { m: 100 });
const COLECTII = rand([['timbre', '📮', 'timbre'], ['scoici', '🐚', 'scoici'], ['frunze', '🍁', 'frunze presate'], ['monede', '🪙', 'monede']], 170, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi ne jucăm de-a detectivii. Ne uităm la lucrurile unui copil și ghicim ce fel de persoană este.', s: { obiecte: [{ k: 'lupa', e: '🕵️', x: 312, y: 170, m: 150 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată camera lui Ștefan. Pe raft are cărți despre stele și un telescop mic. Pe perete, un poster cu o rachetă. Pe birou, o machetă a sistemului solar, lucrată de mâna lui.', s: { obiecte: CAMERA } },
  { c: 'B', q: { text: 'Ce crezi că îi place lui Ștefan?', var: ['astronomia', 'fotbalul', 'gătitul'], corect: 'astronomia', bine: 'Bravo! Lucrurile din camera lui arată că îl pasionează stelele și planetele.', rau: 'Telescopul, racheta și planetele arată că lui Ștefan îi place astronomia, știința despre stele.' } },
  { c: 'B', poza: 'arata', t: 'Vezi? Lucrurile noastre spun ceva despre noi: ce ne place, ce ne pasionează, cum ne petrecem timpul. Spunem că lucrurile ne exprimă.' },
  { c: 'C', poza: 'gandeste', t: 'În camera mea sunt multe desene și creioane colorate. Ce ar ghici un detectiv despre mine?' },
  { c: 'B', poza: 'bucuros', t: 'Că îți place să desenezi! Camera ta e locul tău. O poți aranja cum îți place, cu desenele tale, cu o plantă sau cu fotografii dragi. Dar ai și o datorie față de ea: s-o păstrezi ordonată și curată.', s: { obiecte: rand([['desene', '🖼️', 'desenele mele'], ['planta', '🪴', 'o plantă'], ['foto', '📷', 'fotografii']], 170, { m: 90 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și hainele ne exprimă. Unii aleg culori vii, alții culori liniștite, unii poartă tricoul echipei preferate. Totuși, hainele trebuie să se potrivească locului: de sport la sport, curate și comode la școală, mai elegante la o serbare.', s: { obiecte: HAINE } },
  { c: 'B', q: { text: 'Ce porți la ora de educație fizică?', var: ['echipament de sport', 'hainele de serbare', 'pijamaua'], corect: 'echipament de sport', bine: 'Corect! Echipamentul de sport e comod și potrivit pentru mișcare.', rau: 'La educație fizică ne mișcăm mult, deci purtăm echipament de sport.' } },
  { c: 'B', poza: 'arata', t: 'Cărțile și jucăriile preferate arată și ele cine suntem. Uneori, cel mai prețios lucru e unul vechi: un ursuleț cârpit sau o carte primită de la bunica. E prețios pentru că păstrează o amintire.', s: { obiecte: [{ k: 'urs', e: '🧸', l: 'ursulețul de la bunica', x: 312, y: 160, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Valoarea unui astfel de lucru nu se măsoară în bani. Se numește valoare sentimentală: lucrul e prețios pentru tine, chiar dacă altora li se pare unul obișnuit.', s: { obiecte: [{ k: 'urs', e: '🧸', x: 200, y: 160, m: 110 }, { k: 'inima', e: '❤️', x: 424, y: 160, m: 90 }, { k: 'vs', w: 'valoare sentimentală', box: true, bg: '#fbcfe8', m: 26, x: 312, y: 310 }] } },
  { c: 'B', q: { text: 'Ursulețul vechi primit de la bunica are mai ales valoare...', var: ['sentimentală', 'în bani', 'de modă'], corect: 'sentimentală', bine: 'Exact! E prețios pentru amintirea pe care o păstrează.', rau: 'Ursulețul vechi nu valorează mulți bani, dar păstrează o amintire. Are valoare sentimentală.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Unii copii fac colecții: timbre, scoici, frunze presate, monede, cărți poștale. O colecție înseamnă lucruri de același fel, adunate cu răbdare, ordonate și îngrijite.', s: { obiecte: COLECTII } },
  { c: 'C', poza: 'bucuros', t: 'Eu adun pietre cu forme ciudate de la mare și de la munte!' },
  { c: 'B', poza: 'arata', t: 'Frumos! O colecție te învață lucruri: de unde vine fiecare piatră, cum se numește. Doar că nu luăm nimic din locurile ocrotite și nu culegem flori rare sau ouă de păsări. Natura nu e colecția nimănui.' },
  { c: 'B', q: { text: 'Care dintre acestea poate fi o colecție?', var: ['timbre adunate și ordonate', 'ambalaje strânse în sertar', 'lucruri luate de la colegi'], corect: 'timbre adunate și ordonate', bine: 'Corect! Lucruri de același fel, adunate cu grijă și ordonate.', rau: 'Ambalajele aruncate în sertar nu sunt o colecție, iar lucrurile altora nu le luăm. Timbrele ordonate sunt o colecție.' } },
  { c: 'B', poza: 'arata', t: 'Încă ceva important. Lucrurile ne exprimă, dar nu arată cât valorăm ca oameni. Un coleg cu ghiozdan vechi nu e mai puțin valoros decât unul cu ghiozdan nou. Nu judecăm pe nimeni după cât de scumpe îi sunt lucrurile.', s: { obiecte: [{ k: 'g1', e: '🎒', l: 'vechi', x: 200, y: 150, m: 100 }, { k: 'egal', w: '=', m: 60, x: 312, y: 150 }, { k: 'g2', e: '🎒', l: 'nou', x: 424, y: 150, m: 100 }, { k: 'om', w: 'Omul contează, nu prețul lucrurilor.', box: true, bg: '#fde68a', m: 22, x: 312, y: 310 }] } },
  { c: 'B', q: { text: 'Un coleg nou are un ghiozdan vechi. Ce faci?', var: ['îl primesc prietenos', 'râd de ghiozdan', 'îl întreb cât a costat'], corect: 'îl primesc prietenos', bine: 'Foarte frumos! Îl cunoști pe el, nu ghiozdanul.', rau: 'Ghiozdanul nu spune cât de bun e un om. Îl primim prietenos pe colegul nou.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce spun lucrurile despre noi.', s: { obiecte: [], card: { titlu: '⭐ Lucrurile care ne exprimă', randuri: ['Lucrurile arată ce ne place și ce ne pasionează.', 'Hainele se potrivesc cu locul în care mergem.', 'Unele lucruri au valoare sentimentală.', 'Nu judecăm oamenii după prețul lucrurilor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Lucrurile arată ce ne place, dar nu cât valorăm ca oameni. Unele au valoare sentimentală.' });
  return [
    e('Un copil are multe mingi și postere cu sportivi. Ce îi place probabil?', null, 'sportul', ['gătitul', 'astronomia']),
    e('O colecție înseamnă lucruri...', null, 'de același fel, ordonate', ['aruncate grămadă', 'luate de la alții']),
    e('O carte primită de la bunica e prețioasă pentru că...', null, 'păstrează o amintire', ['e nouă', 'e scumpă']),
    e('La o serbare te îmbraci...', null, 'mai elegant', ['în pijama', 'în costum de ski']),
    e('Putem judeca un coleg după prețul ghiozdanului?', null, 'nu', ['da', 'doar uneori']),
    e('Ce NU luăm pentru o colecție?', 'Ce nu luăm pentru o colecție?', 'ouă de păsări', ['scoici de pe plajă', 'timbre vechi']),
  ];
}
