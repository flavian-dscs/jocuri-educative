// Comunicare în limba română, clasa a II-a: Copierea și transcrierea unui text scurt (semne de punctuație,
// linia de dialog, verificarea cuvânt cu cuvânt), autodictarea (scriem din memorie) și dictarea. Profesor: Bipo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-copiere-dictare', titlu: 'Copiere, transcriere, dictare', icon: '✍️', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-copiere-transcriere-dictare'] };
export const CAPITOLE = ['Pornim', 'Transcriem un text', 'Autodictarea', 'Dictarea', 'Regula'];

// un text scurt pe tablă, rând cu rând; rândurile din `lumina` pulsează
const text = (randuri, lumina = [], bg = '#fef9c3') =>
  coloanaCuv(randuri.map((r, i) => [`t${i}`, r]), 70, { m: 22, bg }, 68).map((o, i) => ({ ...o, lumina: [].concat(lumina).includes(i) }));
const DIALOG = ['Ana a văzut un arici în grădină.', '— Unde te duci, ariciule? a întrebat ea.', '— Caut mere! a răspuns ariciul.'];
const POEZIE = ['Ninge liniștit în sat,', 'Totul e în alb îmbrăcat.', 'Iar copiii, cu săniuțe,', 'Zboară vesel pe ulițe.'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja să copiezi, să transcrii și să scrii după dictare. Azi facem totul cu texte mai lungi și învățăm să scriem și din memorie.', s: { obiecte: rand([['cop', '📖', 'copiem'], ['mem', '🧠', 'din memorie'], ['dic', '👂', 'dictare']], 170, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Din memorie? Fără să mă uit nicăieri?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi transcriem un text din carte. Citim tot textul o dată, ca să-l înțelegem. Apoi scriem propoziție cu propoziție, cu litere de mână.', s: { obiecte: text(DIALOG) } },
  { c: 'B', poza: 'arata', t: 'Copiem și semnele: punctul, semnul întrebării, semnul exclamării, virgula. Și linia de dialog, care arată că un personaj vorbește. Ea începe pe rând nou.', s: { obiecte: text(DIALOG, [1, 2]) } },
  { c: 'B', q: { text: 'Ce arată linia de dialog?', rostit: null, var: ['că vorbește un personaj', 'sfârșitul textului', 'titlul'], corect: 'că vorbește un personaj', bine: 'Bravo! Linia de dialog arată că un personaj începe să vorbească.', rau: 'Linia de dialog arată că un personaj vorbește. O copiem și pe ea, pe rând nou.' } },
  { c: 'B', poza: 'arata', t: 'La sfârșit verificăm. Punem degetul pe primul cuvânt din carte și pe primul cuvânt din caiet. Le comparăm cuvânt cu cuvânt, până la capăt.' },
  { c: 'B', q: { text: 'Compară copia cu modelul de pe tablă. Ce lipsește din copie?', rostit: null, var: ['punctul', 'litera mare', 'un cuvânt'], corect: 'punctul', bine: 'Corect! Ai comparat cu atenție și ai găsit punctul care lipsea.', rau: 'Cuvintele sunt toate, dar lipsește punctul de la sfârșit.' }, s: { obiecte: coloanaCuv([['m', 'Ariciul caută mere.'], ['k', 'Ariciul caută mere']], 140, { m: 26 }, 110).map((o, i) => ({ ...o, l: i ? 'copia' : 'modelul', bg: i ? '#fecaca' : '#bbf7d0' })) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum autodictarea. Învățăm pe de rost o poezie, apoi o scriem din memorie, fără să ne uităm în carte. Ne dictăm singuri, în gând.', s: { obiecte: text(POEZIE, [], '#e0f2fe') } },
  { c: 'C', poza: 'bucuros', t: 'Deci îmi spun versurile în gând și le scriu!' },
  { c: 'B', poza: 'arata', t: 'Da! Fiecare vers începe pe rând nou, cu literă mare. Când am terminat, deschidem cartea și verificăm.' },
  { c: 'B', q: { text: 'Ce este autodictarea?', rostit: null, var: ['scriem din memorie', 'copiem din carte', 'desenăm'], corect: 'scriem din memorie', bine: 'Perfect! La autodictare scriem din memorie ce am învățat.', rau: 'La autodictare scriem din memorie, fără să ne uităm în carte.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La dictare ascultăm. Cel care dictează citește întâi toată propoziția. Apoi o spune pe bucăți, rar, iar noi scriem.', s: { obiecte: rand([['dic', '👂', 'ascultăm tot'], ['sc', '✍️', 'scriem pe bucăți'], ['rec', '🔍', 'recitim']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Fii {atent} la vocea celui care dictează! Dacă vocea întreabă, punem semnul întrebării. Dacă vocea se bucură sau se miră, punem semnul exclamării.' },
  { c: 'B', q: { text: 'Am auzit: Ce frumos ninge! Ce semn punem la sfârșit?', rostit: 'Am auzit propoziția: Ce frumos ninge! Ce semn punem la sfârșit?', var: ['semnul exclamării', 'semnul întrebării', 'virgula'], corect: 'semnul exclamării', bine: 'Bravo! Vocea arăta bucurie, deci punem semnul exclamării.', rau: 'Propoziția arată bucurie și mirare. La sfârșit punem semnul exclamării.' }, s: { obiecte: [{ k: 'ning', e: '🌨️', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Am auzit: Unde este Mihai? Care e scris corect?', rostit: 'Am auzit propoziția: Unde este Mihai? Care este scrisă corect?', var: ['Unde este Mihai?', 'Unde este mihai?', 'Unde este Mihai.'], corect: 'Unde este Mihai?', bine: 'Corect! Mihai are literă mare, iar la sfârșit punem semnul întrebării.', rau: 'Numele Mihai se scrie cu literă mare. Pentru că întrebăm, punem semnul întrebării.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum scriem un text fără greșeli.', s: { obiecte: [], card: { titlu: '⭐ Copiem, transcriem, scriem', randuri: ['Copiem și semnele, și linia de dialog.', 'Autodictarea: scriem din memorie.', 'Dictarea: ascultăm tot, scriem, apoi recitim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Copiem și semnele de punctuație, apoi comparăm cuvânt cu cuvânt.' });
  return [
    e('Scriem din memorie o poezie învățată. Cum se numește?', null, 'autodictare', ['copiere', 'transcriere']),
    e('Scriem din litere de tipar în litere de mână. Cum se numește?', null, 'transcriere', ['autodictare', 'dictare']),
    e('Ce facem înainte să începem transcrierea?', null, 'citim tot textul', ['ștergem caietul', 'închidem cartea']),
    e('Unde scriem linia de dialog?', null, 'la început de rând', ['la sfârșit de rând', 'în titlu']),
    e('Cum verificăm o copie?', null, 'cuvânt cu cuvânt', ['din priviri', 'nu o verificăm']),
    e('Am auzit o întrebare la dictare. Ce semn punem?', null, 'semnul întrebării', ['punctul', 'virgula']),
  ];
}
