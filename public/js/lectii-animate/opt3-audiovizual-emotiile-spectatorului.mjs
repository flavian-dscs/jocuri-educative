// Opțional „Educație audiovizuală”, clasa a III-a: Gestionarea emoțiilor în fața ecranului: numim emoția, ce facem
// când o scenă e prea mult, filme potrivite vârstei; povestim un scurtmetraj prin acțiuni și prin ce au simțit
// personajele. Profesor: Scutu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-audiovizual-emotiile-spectatorului', titlu: 'Ce simt când privesc: gestionarea emoțiilor în fața ecranului', icon: '🍿', clasa: 3, materie: 'educatie-audiovizuala', mascota: 'scutu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-audiovizuala-emotiile-spectatorului'] };
export const CAPITOLE = ['Pornim', 'Emoțiile la film', 'Când e prea mult', 'Povestim filmul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const EMOTII = rand([['bu', '😄', 'bucurie'], ['tr', '😢', 'tristețe'], ['te', '😨', 'teamă'], ['fu', '😠', 'furie'], ['su', '😲', 'surprindere'], ['dz', '🤢', 'dezgust']], 150, { m: 60 });
const AJUTOR = coloanaCuv([['a1', '🎬 Îmi spun: Este doar un film.'], ['a2', '🙈 Acopăr ochii sau dau mai încet'], ['a3', '⏸️ Opresc filmul'], ['a4', '🌬️ Respir rar'], ['a5', '🧑‍🏫 Vorbesc cu un adult']], 50, { m: 24, bg: '#bbf7d0' }, 64);
const RATA = coloanaCuv([['r1', '1. se joacă → 😄 bucurie'], ['r2', '2. se pierde → 😨 teamă'], ['r3', '3. o broască îl ajută → 😲 surprindere'], ['r4', '4. își găsește mama → 🥰 fericire']], 70, { m: 24, bg: '#bfdbfe' }, 72);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Scutu. Când privim un film, nu doar vedem și auzim. Și simțim! Azi învățăm ce facem cu emoțiile din fața ecranului.', s: { obiecte: [{ k: 'pop', e: '🍿', x: 230, y: 150, m: 110 }, { k: 'film', e: '🎬', x: 400, y: 150, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'La un film cu o furtună pe mare, inima mi-a bătut tare. E rău că m-am speriat?' },
  { c: 'B', poza: 'arata', t: 'Nu e rău deloc! Înseamnă că ai urmărit cu atenție și ai simțit împreună cu personajele. Filmele sunt făcute ca să ne trezească emoții.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'La un film putem simți bucurie, tristețe, teamă, furie, surprindere sau chiar dezgust. Toate sunt normale.', s: { obiecte: EMOTII } },
  { c: 'B', poza: 'arata', t: 'Primul pas este să numești emoția. Spune-ți în gând sau cu voce tare: Acum mi-e puțin teamă. Sau: Mă întristează ce pățește personajul. Când îi dai un nume, emoția devine mai ușor de purtat.', s: { obiecte: [et('num', '🏷️ Acum simt...', 312, 150, '#fde68a', 34)] } },
  { c: 'B', q: { text: 'La o scenă tristă, ți se umezesc ochii. Ce înseamnă?', var: ['că simți împreună cu personajul', 'că ai greșit ceva', 'că filmul e stricat'], corect: 'că simți împreună cu personajul', bine: 'Corect! Asta e empatia: simți ce simte personajul.', rau: 'Nu ai greșit nimic. Ochii umezi arată că simți împreună cu personajul.' }, s: { obiecte: EMOTII } },
  { c: 'B', q: { text: 'Ce înseamnă să numești emoția?', var: ['să spui ce simți', 'să o ascunzi', 'să râzi de ea'], corect: 'să spui ce simți', bine: 'Bravo! Când spui ce simți, emoția devine mai ușor de purtat.', rau: 'A numi emoția înseamnă să spui ce simți: Acum mi-e teamă. Acum mă bucur.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Dacă o scenă te sperie prea tare, ai voie să faci ceva. Îți poți spune: Este doar un film. Sunt actori, decoruri și efecte speciale.', s: { obiecte: cu(AJUTOR, 'a1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Poți acoperi ochii, poți da sunetul mai încet sau poți opri filmul. Și poți respira rar: tragi aer pe nas, încet, numărând până la patru, apoi îl dai afară tot încet.', s: { obiecte: cu(AJUTOR, ['a2', 'a3', 'a4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cel mai important: vorbește cu un adult. Spune-i ce ai văzut și ce ai simțit. Împreună, emoția se face mai mică.', s: { obiecte: cu(AJUTOR, 'a5', { lumina: true }) } },
  { c: 'B', q: { text: 'Un film te sperie prea tare. Ce poți face?', var: ['opresc filmul și vorbesc cu un adult', 'mă uit mai departe, până noaptea târziu', 'nu spun nimănui'], corect: 'opresc filmul și vorbesc cu un adult', bine: 'Perfect! Ai grijă de tine și ceri sprijin.', rau: 'Nu e bine să păstrezi teama doar pentru tine. Oprești filmul și vorbești cu un adult.' }, s: { obiecte: AJUTOR } },
  { c: 'B', poza: 'arata', t: 'Fiecare film are o vârstă recomandată. Alegem cu părinții filme potrivite vârstei noastre. Iar seara, înainte de somn, alegem povești liniștite.', s: { obiecte: [{ k: 'fam', e: '👨‍👩‍👧', l: 'alegem împreună', x: 200, y: 150, m: 110 }, { k: 'luna', e: '🌙', l: 'seara: povești liniștite', x: 424, y: 150, m: 100 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă văd pe internet ceva care mă supără?' },
  { c: 'B', poza: 'arata', t: 'Închizi imediat și îi spui unui adult de încredere. Nu e vina ta și nimeni nu te va certa. Adulții sunt acolo ca să te ajute.', s: { obiecte: [et('inchid', '❌ închid', 190, 150, '#fecdd3', 30), et('spun', '🧑‍🏫 spun unui adult', 434, 150, '#bbf7d0', 30)] } },
  { c: 'B', q: { text: 'Vezi online o imagine care te supără. Ce faci?', var: ['închid și spun unui adult', 'o trimit colegilor', 'o privesc iar și iar'], corect: 'închid și spun unui adult', bine: 'Bravo! Ai făcut exact ce trebuie.', rau: 'Imaginea care te supără nu o păstrezi și nu o trimiți. Închizi și spui unui adult.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'După film, e bine să povestim. Povestim ce s-a întâmplat, adică acțiunile, dar și ce au simțit personajele.', s: { obiecte: [et('act', '➡️ ce s-a întâmplat', 190, 150, '#bfdbfe', 28), et('sim', '💗 ce au simțit', 434, 150, '#fde68a', 28)] } },
  { c: 'B', poza: 'arata', t: 'Uite un exemplu: un film scurt despre un pui de rață. La început, puiul este vesel și se joacă. Apoi se rătăcește de mama lui și se teme.', s: { obiecte: cu(RATA, ['r1', 'r2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O broască bătrână îi arată drumul spre lac, iar puiul este surprins și bucuros de ajutor. La final își găsește mama și este fericit.', s: { obiecte: cu(RATA, ['r3', 'r4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se simte puiul de rață când se rătăcește de mama lui?', var: ['se teme', 'e furios pe broască', 'e plictisit'], corect: 'se teme', bine: 'Corect! Puiul singur, departe de mama lui, simte teamă.', rau: 'Uită-te pe tablă: când se pierde, puiul simte teamă.' }, s: { obiecte: RATA } },
  { c: 'B', q: { text: 'Ce povestim după un film?', var: ['acțiunile și ce au simțit personajele', 'doar culoarea afișului', 'doar cât a durat'], corect: 'acțiunile și ce au simțit personajele', bine: 'Perfect! Acțiunile și emoțiile spun împreună povestea.', rau: 'Afișul și durata nu spun povestea. Povestim acțiunile și ce au simțit personajele.' } },
  { c: 'B', poza: 'arata', t: 'Acum tu! Alege un film scurt sau un desen animat văzut de curând. Povestește-l cuiva din familie în patru propoziții: ce a făcut personajul și ce a simțit, la început, apoi, mai departe și la final.', s: { obiecte: coloanaCuv([['p1', 'La început... a simțit...'], ['p2', 'Apoi... a simțit...'], ['p3', 'Mai departe... a simțit...'], ['p4', 'La final... a simțit...']], 70, { m: 24, bg: '#ffffff' }, 72) } },
  { c: 'C', poza: 'bucuros', t: 'Eu povestesc filmul cu furtuna: căpitanul s-a speriat, dar a rămas curajos și și-a dus corabia la mal!' },
  { c: 'B', poza: 'arata', t: 'Ai povestit și acțiunile, și emoțiile. Și ai descoperit ceva important: curajul nu înseamnă să nu-ți fie frică, ci să faci ce trebuie, chiar dacă îți este frică.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: emoțiile de la film sunt normale, iar noi știm ce să facem cu ele.', s: { obiecte: [], card: { titlu: '⭐ Emoțiile spectatorului', randuri: ['😊 Toate emoțiile de la film sunt normale', '🏷️ Numesc emoția: Acum simt...', '🛑 Dacă e prea mult: opresc, respir, vorbesc cu un adult', '🎬 Povestesc filmul prin acțiuni și emoții'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Emoțiile de la film sunt normale. Le numim, iar când e prea mult, oprim filmul și vorbim cu un adult.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Emoțiile pe care le simțim la film sunt...', 'normale', ['interzise', 'rușinoase']),
    e('Ce îți spui la o scenă care te sperie?', 'Este doar un film.', ['Nu am voie să simt.', 'Trebuie să privesc până la capăt.']),
    e('Cum respirăm ca să ne liniștim?', 'rar și încet', ['foarte repede', 'ținem aerul mult']),
    e('Cu cine alegi filmele potrivite vârstei tale?', 'cu părinții', ['cu un necunoscut online', 'cu nimeni']),
    e('Seara, înainte de somn, alegem...', 'povești liniștite', ['filme care sperie', 'jocuri zgomotoase']),
    e('Vezi online ceva care te supără. Ce faci?', 'închid și spun unui adult', ['ascund tot', 'trimit mai departe']),
    e('Când povestim un film, spunem...', 'acțiunile și emoțiile', ['doar titlul', 'doar sfârșitul']),
    e('Ce înseamnă empatia la film?', 'simt împreună cu personajul', ['nu simt nimic', 'râd de personaj']),
    e('Curajul înseamnă...', 'să faci ce trebuie, chiar dacă îți e frică', ['să nu-ți fie frică niciodată', 'să-i sperii pe alții']),
  ];
}
