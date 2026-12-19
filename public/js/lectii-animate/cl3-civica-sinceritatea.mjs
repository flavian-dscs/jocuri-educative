// Educație civică, clasa a III-a: Sinceritatea opusă nesincerității – povestea ghiveciului spart, ce înseamnă
// sinceritatea (minciună, înșelătorie, prefăcătorie), de ce mințim și cum minciuna cheamă altă minciună (fabula
// păstorului mincinos, din domeniul public), sinceritatea cu blândețe, secretele bune și cele periculoase. Profesor: Bali.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-sinceritatea', titlu: 'Sinceritatea opusă nesincerității', icon: '🪞', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-sinceritatea'] };
export const CAPITOLE = ['Pornim', 'Ce este sinceritatea', 'De ce mințim', 'Sinceri și blânzi', 'Regula'];

const SUFRAGERIE = rand([['minge', '🏐', 'mingea'], ['ghiveci', '🪴', 'mușcata bunicii'], ['bum', '💥', ''], ['pisica', '🐈', 'Mițu doarme']], 160, { m: 80 });
const DOUA = [
  { k: 'ts', w: 'SINCERITATE', box: true, bg: '#bbf7d0', m: 24, x: 160, y: 45 },
  { k: 'tn', w: 'NESINCERITATE', box: true, bg: '#fecaca', m: 24, x: 464, y: 45 },
  ...coloanaCuv([['s1', 'spun adevărul'], ['s2', 'recunosc greșeala'], ['s3', 'fac ce spun']], 120, { m: 20, bg: '#dcfce7' }, 66, 160),
  ...coloanaCuv([['n1', 'mint'], ['n2', 'înșel, copiez'], ['n3', 'mă prefac']], 120, { m: 20, bg: '#fee2e2' }, 66, 464),
];
const LANT = [
  { k: 'm1', w: 'minciuna 1', box: true, bg: '#fecaca', m: 22, x: 120, y: 160 },
  { k: 's1', w: '→', m: 40, x: 216, y: 160 },
  { k: 'm2', w: 'minciuna 2', box: true, bg: '#fca5a5', m: 22, x: 312, y: 160 },
  { k: 's2', w: '→', m: 40, x: 408, y: 160 },
  { k: 'm3', w: 'minciuna 3', box: true, bg: '#f87171', m: 22, x: 504, y: 160 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre sinceritate, adică despre curajul de a spune adevărul. Ascultă o întâmplare.', s: { obiecte: [{ k: 'oglinda', e: '🪞', x: 312, y: 170, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Ioana se juca cu mingea în sufragerie, deși știa că nu are voie. Mingea a lovit ghiveciul cu mușcate al bunicii, care s-a făcut țăndări. În cameră mai era doar pisica Mițu, care dormea pe fotoliu.', s: { obiecte: SUFRAGERIE } },
  { c: 'C', poza: 'gandeste', t: 'Ioana ar putea spune că a fost pisica! Nimeni nu ar afla.' },
  { c: 'B', poza: 'arata', t: 'Și Ioanei i-a trecut prin cap asta. Dar s-a gândit: bunica o să certe pisica degeaba, iar eu o să știu mereu că am mințit. Așa că s-a dus la bunica și i-a spus tot.' },
  { c: 'B', poza: 'arata', t: 'Bunica a oftat, apoi a zâmbit: Mă bucur că mi-ai spus adevărul. Un ghiveci se înlocuiește ușor. Încrederea se repară mult mai greu.', s: { obiecte: [{ k: 'bunica', e: '👵', x: 312, y: 110, m: 110 }, { k: 'zic', w: 'Un ghiveci se înlocuiește ușor. Încrederea, mult mai greu.', box: true, bg: '#fde68a', m: 19, x: 312, y: 280, lumina: true }] } },
  { c: 'B', q: { text: 'De ce s-a bucurat bunica?', var: ['Ioana a spus adevărul', 'ghiveciul era vechi', 'pisica a fost certată'], corect: 'Ioana a spus adevărul', bine: 'Corect! Bunica s-a bucurat că poate avea încredere în nepoata ei.', rau: 'Bunica s-a bucurat pentru că Ioana a spus adevărul, deși îi era teamă.' } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Sinceritatea înseamnă să spui adevărul și să te porți la fel cum gândești. Opusul ei este nesinceritatea: minciuna, înșelătoria, dar și prefăcătoria, adică să pari prieten cu cineva și să-l vorbești de rău pe la spate.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Care dintre acestea este o nesinceritate?', var: ['copiez la lucrare', 'recunosc o greșeală', 'spun ce cred'], corect: 'copiez la lucrare', bine: 'Corect. Cine copiază se preface că știe ceva ce nu știe. Este o formă de înșelătorie.', rau: 'Să recunoști o greșeală și să spui ce crezi sunt fapte sincere. Copiatul este înșelătorie.' } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar de ce mint oamenii, dacă minciuna e urâtă?' },
  { c: 'B', poza: 'arata', t: 'Cel mai des, din frică: de pedeapsă, de rușine sau de ceartă. Uneori, ca să se laude sau ca să obțină ceva. Dar o minciună cheamă altă minciună, ca s-o acopere, și apoi încă una.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'Iar când minciuna iese la iveală, și de obicei iese, ceilalți nu mai știu când spui adevărul. Îți amintești fabula cu păstorul care striga în glumă: Lupul! Lupul! Când a venit lupul de-adevăratelea, nimeni nu l-a mai crezut.', s: { obiecte: rand([['pastor', '🧑‍🌾', 'păstorul'], ['oi', '🐑', 'oile'], ['lup', '🐺', 'lupul']], 160, { m: 100 }) } },
  { c: 'B', q: { text: 'Ce pierde cel care minte des?', var: ['încrederea celorlalți', 'caietul', 'jucăriile'], corect: 'încrederea celorlalți', bine: 'Exact! Cine minte des nu mai e crezut nici când spune adevărul.', rau: 'Cine minte des pierde încrederea celorlalți. Nu mai e crezut nici când spune adevărul.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Sinceritatea nu înseamnă să rănești. Dacă o prietenă îți arată un desen care nu-ți place, nu-i spui: E urât! Poți spune sincer și blând: Îmi plac culorile. Poate faci soarele mai mare?', s: { obiecte: [{ k: 'nu', w: 'E urât!', box: true, bg: '#fecaca', m: 28, tai: true, x: 312, y: 110 }, { k: 'da', w: 'Îmi plac culorile. Poate faci soarele mai mare?', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 250 }] } },
  { c: 'B', q: { text: 'Colegul te întreabă ce părere ai despre povestea lui. Ți se pare prea scurtă. Ce spui?', var: ['îmi place, aș vrea mai mult', 'e plictisitoare', 'e perfectă'], corect: 'îmi place, aș vrea mai mult', bine: 'Foarte frumos! Ai spus adevărul și l-ai și încurajat.', rau: 'Să spui că e plictisitoare îl rănește, iar că e perfectă nu e adevărat. Spui sincer și blând că îți place și că ai vrea mai mult.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un prieten îmi spune un secret și mă roagă să nu-l spun nimănui?' },
  { c: 'B', poza: 'arata', t: 'Un secret frumos, cum ar fi o surpriză pentru ziua mamei, îl păstrezi. Dar dacă secretul înseamnă că cineva e în pericol sau e rănit, îl spui unui adult de încredere. Asta nu e pârâre, e ajutor.', s: { obiecte: [{ k: 'cadou', e: '🎁', l: 'îl păstrez', x: 190, y: 160, m: 110 }, { k: 'pericol', e: '⚠️', l: 'spun unui adult', x: 434, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Un coleg îți spune în secret că cineva îl amenință. Ce faci?', var: ['spun unui adult', 'tac', 'spun tuturor colegilor'], corect: 'spun unui adult', bine: 'Bravo! Un secret care ascunde un pericol se spune unui adult de încredere.', rau: 'Când cineva e în pericol, nu tăcem. Spunem unui adult de încredere, care poate ajuta.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce înseamnă sinceritatea.', s: { obiecte: [], card: { titlu: '⭐ Sinceritatea', randuri: ['Spun adevărul, chiar și când am greșit.', 'Minciuna cheamă altă minciună și strică încrederea.', 'Spun adevărul cu blândețe, fără să rănesc.', 'Secretele periculoase le spun unui adult.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Sinceritatea înseamnă să spui adevărul, cu blândețe. Minciuna și prefăcătoria strică încrederea.' });
  return [
    e('Care este opusul sincerității?', null, 'nesinceritatea', ['bunătatea', 'curajul']),
    e('Ai spart o cană din greșeală. Ce faci?', null, 'spun adevărul', ['dau vina pe frate', 'o ascund']),
    e('De ce e greu să crezi pe cineva care minte des?', null, 'și-a pierdut încrederea', ['vorbește încet', 'e mic']),
    e('Cum spui adevărul despre un desen care nu-ți place?', null, 'blând, cu o idee bună', ['jignesc', 'râd de el']),
    e('Care secret îl păstrăm?', null, 'o surpriză pentru mama', ['o amenințare', 'o rănire']),
    e('Prefăcătoria înseamnă să...', null, 'pari altfel decât ești', ['spui adevărul', 'ajuți']),
  ];
}
