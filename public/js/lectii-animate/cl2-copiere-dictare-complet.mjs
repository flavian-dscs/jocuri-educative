// Comunicare în limba română, clasa a II-a (varianta Completă): copiere, transcriere, autodictare și dictare, pe larg –
// diferența dintre copiere (după scris de mână) și transcriere (după litere de tipar); pașii transcrierii (citim, ținem
// minte o propoziție, scriem cuvânt cu cuvânt, cu toate semnele: două puncte, linia de dialog); verificarea și corectura;
// autodictarea (învățăm pe de rost, scriem vers cu vers, semnele de la capătul versului, verificăm cu cartea);
// dictarea (ascultăm toată propoziția, scriem pe bucăți, recitim; semnul după voce, litera mare la nume, s-a și sa).
// Varianta De bază: cl2-copiere-dictare. Texte originale: „Veverița și ghinda” și poezia „Fulgul”, de Bipo. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-copiere-dictare-complet', baza: 'cl2-copiere-dictare', titlu: 'Copiere, transcriere, dictare', icon: '✍️', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-copiere-transcriere-dictare'] };
export const CAPITOLE = ['Pornim', 'Copiem și transcriem', 'Verificăm', 'Autodictarea', 'Dictarea', 'Regula'];

const GALBEN = '#fef9c3', VERDE = '#bbf7d0', ROZ = '#fecdd3', ALBASTRU = '#e0f2fe';
// un text pe tablă, rând cu rând; rândurile din `lumina` pulsează
const text = (randuri, lumina = [], bg = GALBEN, y = 80, dy = 66) =>
  coloanaCuv(randuri.map((r, i) => [`t${i}`, r]), y, { m: 22, bg }, dy).map((o, i) => ({ ...o, lumina: [].concat(lumina).includes(i) }));
const VEVERITA = ['Veverița a găsit o ghindă mare.', 'Ciocănitoarea a întrebat-o:', '— Unde o ascunzi?', '— Sub frunze! a șoptit veverița.'];
const FULGUL = ['Fulgul alb și jucăuș', 'A sărit pe-acoperiș.', 'Apoi, ca un mic pitic,', 'S-a topit, n-a spus nimic.'];
const PATRU = rand([['cop', '📝', 'copiere'], ['tr', '📖', 'transcriere'], ['mem', '🧠', 'autodictare'], ['dic', '👂', 'dictare']], 170, { m: 80 });

// modelul din carte și copia unui copil, cu două greșeli
const COMPARAM = [
  { k: 'mod', w: 'Veverița a găsit o ghindă mare.', box: true, bg: VERDE, m: 24, x: 312, y: 110, l: 'modelul din carte' },
  { k: 'cop', w: 'veverița a găsit o gindă mare.', box: true, bg: ROZ, m: 24, x: 312, y: 240, l: 'copia' },
];
const CORECTAT = [
  ...COMPARAM,
  { k: 'g1', w: 'V', box: true, bg: VERDE, m: 24, x: 140, y: 320, l: 'litera mare' },
  { k: 'g2', w: 'ghindă', box: true, bg: VERDE, m: 24, x: 440, y: 320, l: 'grupul gh' },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi lucrăm ca niște scriitori atenți. Învățăm pe larg patru feluri de a scrie un text: copierea, transcrierea, autodictarea și dictarea.', s: { obiecte: PATRU } },
  { c: 'C', poza: 'gandeste', t: 'Patru? Mie mi se par toate la fel: scriu în caiet.' },
  { c: 'B', poza: 'arata', t: 'Diferă locul de unde vine textul. Îl vedem scris de mână, îl vedem tipărit în carte, îl avem în minte sau îl auzim.', s: { obiecte: cu(PATRU, ['cop', 'tr', 'mem', 'dic'], { lumina: true }) } },

  // Copiem și transcriem
  { cap: 1, c: 'B', poza: 'arata', t: 'Copierea înseamnă că scriem un text care e deja scris de mână. De exemplu, ce scrie doamna învățătoare pe tablă, cu creta. Literele de mână rămân litere de mână.', s: { obiecte: [{ k: 'cop', e: '📝', x: 312, y: 300, m: 80, l: 'copiem în caiet' }], creta: ['Afară ninge liniștit.'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Transcrierea înseamnă că textul e tipărit, cu litere de tipar, ca în carte. Noi îl scriem cu litere de mână. Literele își schimbă forma, dar cuvintele rămân aceleași.', s: { obiecte: [{ k: 'tip', w: 'Afară ninge liniștit.', box: true, bg: ALBASTRU, m: 28, x: 312, y: 90, l: 'în carte, cu litere de tipar' }, { k: 'tr', e: '⬇️', x: 312, y: 175, m: 40 }], creta: ['Afară ninge liniștit.'], cretaY: 260 } },
  { c: 'B', q: { text: 'Scrii în caiet o poezie tipărită în carte. Cum se numește?', rostit: null, var: ['transcriere', 'copiere', 'dictare'], corect: 'transcriere', bine: 'Bravo! Din litere de tipar facem litere de mână. Asta este transcrierea.', rau: 'Copiem după un text scris de mână. Un text tipărit îl transcriem.' } },
  { c: 'B', poza: 'arata', t: 'Cum transcriem? Întâi citim tot textul și ne asigurăm că îl înțelegem. Apoi citim o propoziție, o ținem minte și o scriem cuvânt cu cuvânt, nu literă cu literă.', s: { obiecte: text(VEVERITA), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Copiem și toate semnele. Înaintea vorbelor unui personaj vin două puncte. Apoi replica începe pe rând nou, cu linia de dialog.', s: { obiecte: text(VEVERITA, [1, 2, 3]) } },
  { c: 'B', q: { text: 'Ce semn vine înaintea vorbelor unui personaj?', rostit: null, var: ['două puncte', 'punctul', 'virgula'], corect: 'două puncte', bine: 'Corect! Ciocănitoarea a întrebat-o, două puncte, apoi pe rând nou vine întrebarea ei.', rau: 'Uită-te la al doilea rând. Se termină cu două puncte, pentru că urmează vorbele ciocănitoarei.' } },

  // Verificăm
  { cap: 2, c: 'B', poza: 'arata', t: 'Ai terminat de scris? Încă nu e gata! Urmează verificarea. Punem cartea lângă caiet și comparăm cuvânt cu cuvânt: literele, litera mare și semnele.', s: { obiecte: text(VEVERITA, [0]) } },
  { c: 'C', poza: 'bucuros', t: 'Am transcris și eu primul rând. Uite!', s: { obiecte: COMPARAM } },
  { c: 'B', q: { text: 'Compară copia cu modelul. Câte greșeli are copia?', rostit: null, var: ['două', 'una', 'niciuna'], corect: 'două', bine: 'Bravo! Lipsește litera mare de la început, iar în ghindă lipsește litera h.', rau: 'Mai uită-te o dată: propoziția începe cu literă mică, iar ghindă e scris fără h. Sunt două greșeli.' } },
  { c: 'B', poza: 'arata', t: 'Le corectăm curat. Propoziția începe cu literă mare: Veverița. Iar ghindă se scrie cu grupul de litere gh, ca în ghiozdan.', s: { obiecte: CORECTAT } },
  { c: 'C', poza: 'gandeste', t: 'Deci copia o verific la sfârșit, rând cu rând, ca un detectiv!' },

  // Autodictarea
  { cap: 3, c: 'B', poza: 'arata', t: 'Autodictarea înseamnă că ne dictăm singuri un text învățat pe de rost. Mai întâi îl învățăm bine. Ascultă poezia mea, Fulgul.', s: { obiecte: text(FULGUL, [], ALBASTRU, 90, 64) } },
  { c: 'B', poza: 'arata', t: 'Fulgul alb și jucăuș a sărit pe-acoperiș. Apoi, ca un mic pitic, s-a topit, n-a spus nimic.', s: { obiecte: text(FULGUL, [0, 1, 2, 3], ALBASTRU, 90, 64) } },
  { c: 'B', poza: 'arata', t: 'Apoi închidem cartea. Spunem în gând primul vers și îl scriem. Apoi al doilea, și tot așa. Fiecare vers începe pe rând nou, cu literă mare.', s: { obiecte: text(FULGUL, [], ALBASTRU, 90, 64) } },
  { c: 'C', poza: 'gandeste', t: 'Dar semnele de la capătul versurilor? Pe ele nu le aud când spun poezia.' },
  { c: 'B', poza: 'arata', t: 'Bună întrebare! Semnele le învățăm odată cu versurile. După primul vers nu e niciun semn. După al doilea e punct, după al treilea virgulă, iar după ultimul tot punct.', s: { obiecte: text(FULGUL, [1, 2, 3], ALBASTRU, 90, 64) } },
  { c: 'B', q: { text: 'La autodictare, când deschidem cartea?', rostit: null, var: ['la sfârșit, să verificăm', 'la fiecare vers', 'niciodată'], corect: 'la sfârșit, să verificăm', bine: 'Corect! Scriem din memorie, apoi deschidem cartea și verificăm vers cu vers.', rau: 'Dacă ne uităm la fiecare vers, nu mai e autodictare. Deschidem cartea doar la sfârșit, ca să verificăm.' } },

  // Dictarea
  { cap: 4, c: 'B', poza: 'arata', t: 'La dictare, textul îl auzim. Cel care dictează citește întâi toată propoziția, iar noi doar ascultăm. Apoi o spune rar, pe bucăți, și scriem.', s: { obiecte: rand([['asc', '👂', 'ascultăm tot'], ['sc', '✍️', 'scriem pe bucăți'], ['rec', '🔍', 'recitim la final']], 170, { m: 80 }) } },
  { c: 'B', q: { text: 'Ce facem când cel care dictează citește prima dată toată propoziția?', rostit: null, var: ['ascultăm', 'scriem repede', 'ștergem'], corect: 'ascultăm', bine: 'Bravo! Întâi ascultăm tot, ca să înțelegem propoziția. Abia apoi scriem.', rau: 'Prima dată doar ascultăm. Scriem când propoziția e spusă pe bucăți.' } },
  { c: 'B', poza: 'arata', t: 'Vocea ne ajută la semne. Dacă vocea se oprește liniștit, punem punct. Dacă întreabă, semnul întrebării. Dacă strigă, se bucură sau se miră, semnul exclamării.' },
  { c: 'B', q: { text: 'Am auzit: Ioana locuiește în Brașov. Ce cuvinte scriem cu literă mare?', rostit: null, var: ['Ioana și Brașov', 'doar Ioana', 'toate'], corect: 'Ioana și Brașov', bine: 'Perfect! Ioana e numele unei fete, iar Brașov e numele unui oraș. Amândouă se scriu cu literă mare.', rau: 'Numele de persoane și de orașe se scriu cu literă mare: Ioana și Brașov.' } },
  { c: 'B', poza: 'arata', t: 'Atenție la cuvintele care se aud la fel! În fulgul s-a topit, cuvântul s-a stă lângă o acțiune și are cratimă. În mingea sa, cuvântul sa stă lângă un lucru și se scrie legat.', s: { obiecte: [{ k: 'fulg', e: '❄️', x: 90, y: 150, m: 60 }, { k: 'minge', e: '⚽', x: 90, y: 260, m: 60 }], creta: ['Fulgul s-a topit.', 'Mihai a găsit mingea sa.'], cretaY: 150 } },
  { c: 'B', q: { text: 'Care propoziție este scrisă corect?', rostit: null, var: ['Ana s-a jucat.', 'Ana sa jucat.'], corect: 'Ana s-a jucat.', bine: 'Corect! Jucat este o acțiune, deci scriem s-a, cu cratimă.', rau: 'Lângă o acțiune, ca jucat, scriem s-a, cu cratimă.' } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, cel care dictează mai citește o dată tot textul. Noi urmărim cu creionul pe caiet și adăugăm ce am pierdut: un cuvânt, o virgulă, un punct.', s: { obiecte: rand([['rec', '🔍', 'recitim'], ['cr', '✏️', 'adăugăm ce lipsește']], 170, { m: 90 }), creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte tot ce am învățat despre copiere, transcriere și dictare.', s: { obiecte: [], card: { titlu: '⭐ Copiem, transcriem, scriem', randuri: ['Copiem după scris de mână. Transcriem după litere de tipar.', 'Citim tot textul, apoi scriem cuvânt cu cuvânt, cu toate semnele.', 'Autodictarea: scriem din memorie, apoi verificăm cu cartea.', 'Dictarea: ascultăm toată propoziția, scriem pe bucăți, recitim.', 'Verificăm cuvânt cu cuvânt și corectăm curat.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gândește-te de unde vine textul: scris de mână, tipărit, din memorie sau auzit.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Scrii în caiet ce a scris doamna pe tablă, de mână. Cum se numește?', null, 'copiere', ['transcriere', 'autodictare']),
    b('Scrii o poezie învățată, fără să te uiți în carte. Cum se numește?', null, 'autodictare', ['copiere', 'dictare']),
    b('Ce facem după ce am terminat de scris un text?', null, 'îl verificăm', ['îl ștergem', 'îl rupem'], 'Comparăm cuvânt cu cuvânt.'),
    // mediu
    e('Scrii cu litere de mână un text tipărit în carte. Cum se numește?', null, 'transcriere', ['dictare', 'copiere']),
    e('Cu ce începe replica unui personaj, pe rând nou?', null, 'cu linia de dialog', ['cu virgula', 'cu punctul'], 'Înaintea replicii punem două puncte, apoi trecem pe rând nou.'),
    e('Am auzit la dictare: Ce frig e afară! Ce semn punem la sfârșit?', null, 'semnul exclamării', ['semnul întrebării', 'punctul'], 'Vocea se miră și strigă.'),
    // de gândire
    e('Care propoziție este scrisă corect?', null, 'Mingea s-a rostogolit.', ['Mingea sa rostogolit.', 'mingea s-a rostogolit.'], 'Lângă o acțiune scriem s-a, cu cratimă. Propoziția începe cu literă mare.'),
    e('Ce scriem cu literă mare în propoziția: Andrei pleacă la Iași?', null, 'Andrei și Iași', ['doar Andrei', 'pleacă'], 'Numele de persoane și de orașe se scriu cu literă mare.'),
  ];
}
