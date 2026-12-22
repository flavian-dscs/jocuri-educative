// Educație pentru sănătate (opțional), clasa a III-a: Poluarea aerului – ce este și cine o produce? Cum influențează poluarea sănătatea? Ce putem face. Profesor: Trusi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-sanatate-poluarea-aerului', titlu: 'Poluarea aerului: ce este, cine o produce și cum ne afectează', icon: '🏭', clasa: 3, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-sanatate-poluarea-aerului'] };
export const CAPITOLE = ['Pornim', 'Ce este poluarea', 'Cine poluează', 'Sănătatea noastră', 'Ce putem face', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const SURSE = [
  { k: 'ma', e: '🚗', l: 'mașinile', x: 120, y: 120, m: 85 },
  { k: 'fa', e: '🏭', l: 'fabricile', x: 250, y: 120, m: 85 },
  { k: 'so', e: '🔥', l: 'focul, sobele', x: 380, y: 120, m: 85 },
  { k: 'ti', e: '🚬', l: 'fumul de țigară', x: 510, y: 120, m: 85 },
  et('ga', '🗑️ arderea gunoaielor și a frunzelor', 312, 280, '#fecdd3', 22),
];
const EFECTE = rand([['t', '😷', 'tuse'], ['o', '😣', 'ochi care ustură'], ['r', '🫁', 'respirăm greu']], 150, { m: 90 });
const FACEM = coloanaCuv([['f1', '🚶 mergem pe jos sau cu bicicleta'], ['f2', '🚌 folosim autobuzul, tramvaiul, trenul'], ['f3', '🌳 plantăm și ocrotim copacii'], ['f4', '🚫 nu ardem gunoaie și frunze'], ['f5', '💡 economisim energia']], 50, { m: 22, bg: '#bbf7d0' }, 62);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi vorbim despre aerul pe care îl respirăm și despre cum îl păstrăm curat.' },
  { c: 'C', poza: 'gandeste', t: 'Când trec pe lângă o stradă aglomerată, mă ustură nasul. De ce?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Respirăm aer toată ziua, fără oprire. Aerul curat nu are miros și nu are fum. Dar uneori, în aer ajung fum, praf și gaze care fac rău. Asta se numește poluarea aerului.', s: { obiecte: rand([['c', '🌤️', 'aer curat'], ['p', '🌫️', 'aer poluat']], 150, { m: 130 }) } },
  { c: 'B', poza: 'arata', t: 'Unele substanțe care poluează se văd, cum este fumul negru. Altele sunt gaze pe care nu le vedem și nu le simțim. De aceea, oamenii de știință măsoară aerul cu aparate speciale.', s: { obiecte: [{ k: 'f', e: '💨', x: 200, y: 150, m: 120, l: 'fumul se vede' }, { k: 'g', e: '🔬', x: 430, y: 150, m: 120, l: 'gazele se măsoară' }] } },
  { c: 'B', q: { text: 'Ce este poluarea aerului?', var: ['fum, praf și gaze care murdăresc aerul', 'vântul care bate tare', 'mirosul florilor'], corect: 'fum, praf și gaze care murdăresc aerul', bine: 'Corect! Aerul poluat nu mai e sănătos de respirat.', rau: 'Vântul și florile nu poluează. Poluarea înseamnă fum, praf și gaze care murdăresc aerul.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cine poluează aerul? Mai ales noi, oamenii. Mașinile scot gaze pe țeava de eșapament. Fabricile scot fum pe coșuri. Sobele și focurile scot și ele fum.', s: { obiecte: cu(SURSE, ['ma', 'fa', 'so'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Aerul se poluează și când se ard gunoaiele sau frunzele uscate. Și fumul de țigară poluează aerul, mai ales în casă sau în mașină.', s: { obiecte: cu(SURSE, ['ga', 'ti'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Uneori, aerul e poluat și de natură, de exemplu de fumul unui incendiu de pădure sau de cenușa unui vulcan. Dar cea mai mare parte a poluării vine de la oameni.', s: { obiecte: rand([['i', '🌲', 'incendiu'], ['v', '🌋', 'vulcan']], 150, { m: 120 }) } },
  { c: 'B', q: { text: 'Care dintre acestea poluează aerul?', var: ['arderea gunoaielor', 'plantarea unui copac', 'mersul pe jos'], corect: 'arderea gunoaielor', bine: 'Bravo! Fumul de la gunoaiele arse face mult rău.', rau: 'Copacii și mersul pe jos nu poluează. Arderea gunoaielor scoate un fum care face rău.' }, s: { obiecte: SURSE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Aerul poluat intră în plămâni când respirăm. Ne poate face să tușim, ne ustură ochii și nasul, iar uneori respirăm mai greu.', s: { obiecte: EFECTE } },
  { c: 'C', poza: 'gandeste', t: 'Și copiii simt mai tare aerul poluat?' },
  { c: 'B', poza: 'arata', t: 'Copiii, bătrânii și oamenii care au boli ale plămânilor sunt mai sensibili. Când aerul e poluat mulți ani, plămânii și inima pot obosi și se pot îmbolnăvi mai ușor.', s: { obiecte: rand([['c', '🧒', 'copiii'], ['b', '👵', 'bătrânii'], ['p', '🫁', 'plămâni sensibili']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Pe unde intră aerul poluat în corp?', var: ['pe nas și pe gură, când respirăm', 'prin păr', 'prin unghii'], corect: 'pe nas și pe gură, când respirăm', bine: 'Corect! De aceea e important ca aerul să fie curat.', rau: 'Aerul intră în plămâni pe nas și pe gură, când respirăm. Așa ajunge și poluarea în corp.' }, s: { obiecte: EFECTE } },
  { c: 'B', poza: 'arata', t: 'În zilele cu aer foarte poluat, adulții pot verifica pe telefon calitatea aerului. Atunci e mai bine să ne jucăm într-un parc cu mulți copaci, departe de străzile aglomerate.', s: { obiecte: [{ k: 'p', e: '🌳', x: 200, y: 150, m: 120, l: 'parc cu copaci' }, { k: 's', e: '🚗', x: 430, y: 150, m: 110, l: 'departe de trafic' }] } },
  { cap: 4, c: 'C', poza: 'gandeste', t: 'Eu sunt doar un copil. Pot să fac și eu ceva pentru aer?' },
  { c: 'B', poza: 'arata', t: 'Desigur! Mergi pe jos sau cu bicicleta pe distanțe scurte. Când drumul e lung, familia poate alege autobuzul, tramvaiul sau trenul. Astfel, sunt mai puține mașini pe stradă.', s: { obiecte: cu(FACEM, ['f1', 'f2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Copacii ne ajută: ei dau oxigen și opresc o parte din praf. Îi plantăm și nu le rupem crengile. Nu ardem gunoaie și frunze. Stingem lumina când ieșim din cameră.', s: { obiecte: cu(FACEM, ['f3', 'f4', 'f5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Școala e aproape de casă. Cum e mai bine să mergi?', var: ['pe jos sau cu bicicleta', 'cu mașina, chiar dacă e aproape', 'cu taxiul'], corect: 'pe jos sau cu bicicleta', bine: 'Perfect! Și aerul, și corpul tău au de câștigat.', rau: 'Pe distanțe scurte, mersul pe jos sau cu bicicleta nu poluează și ne ține sănătoși.' }, s: { obiecte: FACEM } },
  { c: 'B', poza: 'arata', t: 'Acasă, aerisim camerele, mai ales când aerul de afară e curat. Și rugăm adulții să nu fumeze în casă sau în mașină.', s: { obiecte: rand([['f', '🪟', 'aerisim'], ['n', '🚭', 'fără fum în casă']], 150, { m: 120 }) } },
  { c: 'B', q: { text: 'De ce e bine să plantăm copaci?', var: ['dau oxigen și opresc o parte din praf', 'scot fum', 'fac aerul mai murdar'], corect: 'dau oxigen și opresc o parte din praf', bine: 'Perfect! Copacii sunt prietenii aerului curat.', rau: 'Copacii nu scot fum. Ei dau oxigen și opresc o parte din praf.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: testul frunzei. Șterge ușor cu un șervețel umed o frunză de copac de lângă o stradă. Apoi șterge, cu alt șervețel, o frunză dintr-un parc sau o grădină. Compară șervețelele și spală-te pe mâini.', s: { obiecte: [et('s1', '🍃 frunza de lângă stradă', 170, 120, '#fecdd3', 20), et('s2', '🍃 frunza din parc', 454, 120, '#bbf7d0', 20), { k: 'sv', e: '🧻', x: 312, y: 250, m: 100, l: 'compar șervețelele' }] } },
  { c: 'C', poza: 'bucuros', t: 'Șervețelul de la stradă e mult mai murdar! Acum văd cât praf respirăm acolo.' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: aerul curat e sănătate pentru toți. Fiecare dintre noi îl poate ajuta.', s: { obiecte: [], card: { titlu: '⭐ Aer curat', randuri: ['Poluarea: fum, praf și gaze în aer', 'Poluează mașinile, fabricile, focul, fumatul', 'Aerul poluat ne face să tușim și să respirăm greu', 'Pe jos, cu bicicleta, copaci, fără gunoaie arse'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Poluarea aerului înseamnă fum, praf și gaze. O reducem mergând pe jos, plantând copaci și neardând gunoaie.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('🌫️ Aerul poluat conține...', 'fum, praf și gaze', ['doar oxigen', 'doar apă']),
    e('🚗 Mașinile poluează prin...', 'gazele de eșapament', ['roțile curate', 'farurile']),
    e('🏭 Fabricile scot fum pe...', 'coșuri', ['ferestre', 'uși']),
    e('Arderea frunzelor uscate...', 'poluează aerul', ['curăță aerul', 'nu face nimic']),
    e('Aerul poluat ne poate face să...', 'tușim', ['creștem mai repede', 'vedem mai bine']),
    e('🌳 Copacii ne ajută pentru că...', 'dau oxigen și opresc praful', ['fac fum', 'scot gaze rele']),
    e('Pe drumuri scurte e bine să mergem...', 'pe jos sau cu bicicleta', ['cu mașina', 'cu avionul']),
    e('🚭 Fumul de țigară în casă...', 'poluează aerul', ['curăță aerul', 'miroase a flori']),
    e('În zilele cu aer poluat ne jucăm...', 'în parcuri cu copaci', ['lângă străzi aglomerate', 'lângă un foc']),
    e('Cine este mai sensibil la aerul poluat?', 'copiii și bătrânii', ['pietrele', 'mașinile'], 'Copiii, bătrânii și cei cu plămâni sensibili simt mai tare poluarea.'),
  ];
}
