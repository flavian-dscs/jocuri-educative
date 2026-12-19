// Educație fizică, clasa a III-a: Emoțiile în întreceri: emoțiile dinaintea concursului și cum ne liniștim, trecem peste greșeli în timpul jocului, încurajarea precisă, câștigul fără jigniri, ce învățăm din înfrângere și recordul personal. Profesor: Iepu.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-emotii-intreceri', titlu: 'Emoții în întreceri: câștig, pierd, încurajez', icon: '💛', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-emotii-incurajare'] };
export const CAPITOLE = ['Pornim', 'Înainte de întrecere', 'În timpul jocului', 'După final', 'Regula'];

const SEMNE = rand([['inima', '💓', 'inima bate repede'], ['flut', '🦋', 'fluturi în stomac'], ['maini', '🤲', 'mâinile tremură']], 140, { m: 80 });
const CALM = coloanaCuv([['c1', '1. Respir lent'], ['c2', '2. Am exersat, pot să încerc'], ['c3', '3. Mă gândesc la primul pas']], 110);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi că toate emoțiile sunt firești și că felicităm învingătorii. Azi aflăm ce facem cu emoțiile înainte de o întrecere, în timpul ei și după, și cum încurajăm un coleg cu vorbe care chiar ajută.', s: { obiecte: [{ k: 'd', e: '💛', x: 312, y: 150, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Înainte de o întrecere, mulți sportivi au emoții: inima bate repede, simt fluturi în stomac, mâinile tremură puțin. Așa se pregătește corpul de efort. Nu e nimic rău în asta.', s: { obiecte: SEMNE } },
  { c: 'C', poza: 'gandeste', t: 'Eu am emoții chiar și la o ștafetă în clasă. Ce pot face?' },
  { c: 'B', poza: 'arata', t: 'Încearcă trei lucruri. Respiră lent: inspiri numărând până la patru, expiri numărând până la patru. Spune-ți în gând: Am exersat, pot să încerc. Apoi gândește-te doar la primul lucru pe care îl ai de făcut.', s: { obiecte: CALM } },
  { c: 'B', q: { text: 'Ai emoții înainte de cursă. Ce te ajută?', var: ['respir lent', 'fug acasă', 'mă cert cu colegii'], corect: 'respir lent', bine: 'Corect! Respirația lentă liniștește inima.', rau: 'Respirăm lent și ne spunem o vorbă bună: Am exersat, pot să încerc.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În timpul jocului se întâmplă greșeli. Un sportiv bun nu se oprește să se supere. Își spune în gând: Următoarea fază! și se întoarce repede în joc.', s: { obiecte: [], creta: ['Am greșit? Următoarea fază!'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Încurajarea ajută mai mult când e precisă. În loc de un simplu Bravo, spunem: Bună pasă, Ana! sau Ai alergat până la capăt, Mihai! Colegul află exact ce a făcut bine.', s: { creta: [], obiecte: coloanaCuv([['v1', 'Bună pasă, Ana!'], ['v2', 'Ai alergat până la capăt, Mihai!']], 130, { bg: '#bbf7d0' }, 80) } },
  { c: 'B', q: { text: 'Care încurajare îi spune colegului exact ce a făcut bine?', var: ['bună pasă, Ana', 'hai odată', 'iar ai greșit'], corect: 'bună pasă, Ana', bine: 'Bravo! Ana află că pasa ei a fost bună.', rau: 'Încurajarea precisă numește fapta bună: Bună pasă, Ana!' } },
  { c: 'B', poza: 'arata', t: 'Când ne supărăm în joc, nu strigăm la colegi, nu aruncăm mingea și nu dăm vina pe arbitru. Dacă e greu, cerem o pauză scurtă și respirăm.' },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un coleg plânge pentru că a greșit?' },
  { c: 'B', poza: 'arata', t: 'Mergi lângă el și îi spui: Se întâmplă oricui, continuăm împreună! Nu râdem de el. Un coechipier bun îl ajută să se ridice.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când câștigăm, ne bucurăm împreună, dar fără să-i jignim pe cei care au pierdut. Le strângem mâna și le spunem: A fost un joc frumos!', s: { obiecte: [{ k: 'cupa', e: '🏆', x: 312, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Când pierdem, după ce ne liniștim, ne punem o întrebare: Ce am învățat azi? Poate o pasă mai bună sau o apărare mai atentă. O înfrângere poate fi o lecție.' },
  { c: 'B', poza: 'arata', t: 'Ne comparăm și cu noi înșine. Dacă azi am alergat mai repede decât luna trecută, am câștigat ceva, chiar dacă alții au ajuns înaintea noastră. Asta se numește record personal.', s: { obiecte: [{ k: 'cupa', e: '🏅', x: 312, y: 150, m: 110, l: 'recordul meu personal' }] } },
  { c: 'B', q: { text: 'Ai alergat mai repede decât luna trecută, dar doi colegi au ajuns înaintea ta. Ce ai obținut?', var: ['un record personal', 'nimic', 'o eliminare'], corect: 'un record personal', bine: 'Corect! Te-ai întrecut pe tine.', rau: 'Ai alergat mai repede ca înainte: acesta e un record personal.' } },
  { c: 'B', q: { text: 'Echipa ta a pierdut. Ce întrebare îți pui după ce te liniștești?', var: ['ce am învățat azi', 'cine e de vină', 'de ce mai joc'], corect: 'ce am învățat azi', bine: 'Bravo! Așa data viitoare joci mai bine.', rau: 'Ne întrebăm ce am învățat azi. Căutarea vinovaților nu ajută echipa.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: înainte de întrecere respirăm lent și ne spunem o vorbă bună, în joc trecem repede peste greșeli și încurajăm precis, iar după final ne bucurăm frumos sau învățăm din înfrângere.', s: { obiecte: [], card: { titlu: '⭐ Emoțiile în întreceri', randuri: ['Înainte: respir lent, am exersat', 'În joc: următoarea fază!', 'Încurajez precis: Bună pasă!', 'Câștig: mă bucur fără să jignesc', 'Pierd: ce am învățat azi?'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Înainte de întrecere respirăm lent și ne spunem o vorbă bună. În joc trecem peste greșeli și încurajăm precis. Câștigăm fără să jignim, iar când pierdem ne întrebăm ce am învățat.' });
  return [
    e('Inima bate repede înainte de cursă. Corpul...', null, 'se pregătește de efort', ['e bolnav', 'nu vrea să alerge']),
    e('Am greșit o pasă. Îmi spun în gând...', null, 'următoarea fază', ['nu mai joc', 'e vina arbitrului']),
    e('Încurajarea care ajută cel mai mult este...', null, 'precisă', ['strigată', 'ironică']),
    e('🏅 Am alergat mai repede ca înainte. Am un...', 'Am alergat mai repede ca înainte. Ce am obținut?', 'record personal', ['cartonaș galben', 'fault']),
    e('Colegul plânge după o greșeală. Eu...', null, 'îl încurajez', ['râd', 'plec']),
    e('Am câștigat. Adversarilor le spun...', null, 'joc frumos', ['ați fost slabi', 'nimic']),
  ];
}
