// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a IV-a: Apa, aerul și ecosistemele: resurse de folosit responsabil.
// Utilizarea responsabilă a apei (puțină apă dulce, economisire, nu poluăm), a aerului (ce îl murdărește, ce îl curăță)
// și grija pentru ecosisteme (ce înseamnă un ecosistem, cum este perturbat sau distrus, ce putem face). Profesor: Bufi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-design-apa-aer-ecosisteme', titlu: 'Apa, aerul și ecosistemele: resurse de folosit responsabil', icon: '💧', clasa: 4, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-design-thinking-apa-aer-ecosisteme'] };
export const CAPITOLE = ['Pornim', 'Apa', 'Aerul', 'Ecosistemele', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const APA = coloanaCuv([['a1', '🪥 închid robinetul la spălatul pe dinți'], ['a2', '🚿 fac duș scurt'], ['a3', '🔧 anunț un adult dacă picură robinetul'], ['a4', '🌧️ ud florile cu apă de ploaie']], 70, { m: 22, bg: '#bfdbfe' }, 70);
const AER = rand([['m1', '🚶', 'pe jos'], ['m2', '🚲', 'cu bicicleta'], ['m3', '🚌', 'cu autobuzul'], ['m4', '🌳', 'plantăm copaci']], 150, { m: 80 });
const ECO = [
  { k: 'stej', e: '🌳', l: 'copacii', x: 120, y: 120, m: 80 },
  { k: 'vev', e: '🐿️', l: 'veverița', x: 260, y: 120, m: 70 },
  { k: 'pas', e: '🐦', l: 'păsările', x: 400, y: 120, m: 70 },
  { k: 'alb', e: '🐝', l: 'albinele', x: 530, y: 120, m: 70 },
  { k: 'flo', e: '🌼', l: 'florile', x: 190, y: 260, m: 70 },
  { k: 'sol', e: '🪱', l: 'râmele', x: 330, y: 260, m: 70 },
  { k: 'cip', e: '🍄', l: 'ciupercile', x: 470, y: 260, m: 70 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi. Azi vorbim despre trei comori pe care le folosim în fiecare clipă: apa, aerul și natura vie din jurul nostru.', s: { obiecte: rand([['apa', '💧', 'apa'], ['aer', '🌬️', 'aerul'], ['eco', '🌳', 'natura vie']], 150, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar apă și aer sunt peste tot. De ce trebuie să avem grijă de ele?' },
  { c: 'B', poza: 'arata', t: 'Pentru că sunt resurse, adică lucruri din natură de care avem nevoie ca să trăim. Iar o resursă se poate risipi sau murdări. A folosi responsabil înseamnă să luăm cât ne trebuie și să nu stricăm.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pământul pare plin de apă, dar cea mai mare parte e apa sărată a mărilor și oceanelor. Apa dulce, bună de băut, e mult mai puțină. Iar o parte din ea e înghețată în ghețari.', s: { obiecte: [{ k: 'ocean', e: '🌊', l: 'apă sărată: foarte multă', x: 190, y: 140, m: 120 }, { k: 'pahar', e: '🥛', l: 'apă dulce: puțină', x: 450, y: 140, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Iată ce poți face tu: închizi robinetul cât te speli pe dinți, faci duș scurt, anunți un adult dacă picură un robinet și uzi florile cu apă de ploaie.', s: { obiecte: APA } },
  { c: 'B', poza: 'arata', t: 'Apa trebuie și păstrată curată. Nu aruncăm gunoaie în râuri sau lacuri și nu vărsăm vopsea ori ulei în chiuvetă. Acestea ajung în ape și le fac rău peștilor și plantelor.', s: { obiecte: [{ k: 'rau', e: '🏞️', x: 200, y: 150, m: 120 }, { k: 'ulei', e: '🛢️', x: 430, y: 150, m: 90, tai: true }] } },
  { c: 'B', q: { text: 'Te speli pe dinți. Ce faci cu robinetul?', var: ['îl las deschis tot timpul', 'îl închid cât mă spăl', 'îl deschid mai tare'], corect: 'îl închid cât mă spăl', bine: 'Bravo! Așa economisești multă apă în fiecare zi.', rau: 'Dacă robinetul curge degeaba, apa se risipește. Îl închidem cât ne spălăm pe dinți.' }, s: { obiecte: cu(APA, 'a1', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Aerul nu se vede, dar avem nevoie de el în fiecare clipă. Aerul curat ne ține sănătoși.', s: { obiecte: [{ k: 'nas', e: '🌬️', x: 312, y: 150, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Ce murdărește aerul? Fumul de la multe mașini, fumul din fabrici și focul în care se ard gunoaie sau frunze. Arderea gunoaielor e interzisă, pentru că fumul ei este foarte dăunător.', s: { obiecte: rand([['p1', '🚗', 'multe mașini'], ['p2', '🏭', 'fum de fabrici'], ['p3', '🔥', 'gunoi ars']], 150, { m: 90, tai: true }) } },
  { c: 'B', poza: 'arata', t: 'Ce ajută aerul? Mersul pe jos, cu bicicleta sau cu autobuzul în loc de mașină, când se poate. Și copacii! Ei produc oxigen și opresc o parte din praf.', s: { obiecte: AER } },
  { c: 'B', q: { text: 'Ce ajută ca aerul din oraș să fie mai curat?', var: ['arderea frunzelor în curte', 'mai multe mașini pe stradă', 'mai mulți copaci și mersul pe jos'], corect: 'mai mulți copaci și mersul pe jos', bine: 'Corect! Copacii curăță aerul, iar mersul pe jos nu face fum.', rau: 'Fumul de la mașini și de la frunzele arse murdărește aerul. Copacii și mersul pe jos îl ajută.' }, s: { obiecte: AER } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Un ecosistem este un loc în care plantele, animalele și ființele mici trăiesc împreună și au nevoie unele de altele. O pădure, o baltă, o pajiște sunt ecosisteme.', s: { obiecte: ECO } },
  { c: 'B', poza: 'arata', t: 'În pădure, albinele polenizează florile. Păsările și veverițele răspândesc semințe. Râmele și ciupercile transformă frunzele căzute în pământ bun. Totul e legat, ca un lanț.', s: { obiecte: cu(ECO, ['alb', 'flo', 'sol', 'cip'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și ce se întâmplă dacă lipsește o verigă din lanț?' },
  { c: 'B', poza: 'arata', t: 'Atunci ecosistemul e perturbat, adică dereglat. Dacă dispar albinele, pomii fac mai puține fructe. Când se taie o pădure întreagă sau când o baltă este secată, ecosistemul poate fi distrus.', s: { obiecte: [...cu(ECO, 'alb', { tai: true }), et('per', 'perturbat = dereglat', 312, 340, '#fecdd3', 24)] } },
  { c: 'B', poza: 'arata', t: 'Ce pot face copiii? Luăm gunoiul cu noi din natură, nu rupem plante, nu deranjăm cuiburile și plantăm flori pentru albine, împreună cu adulții.', s: { obiecte: coloanaCuv([['f1', '🎒 iau gunoiul cu mine'], ['f2', '🌷 nu rup plantele'], ['f3', '🪺 nu deranjez cuiburile'], ['f4', '🐝 plantez flori pentru albine']], 70, { m: 24, bg: '#bbf7d0' }, 70) } },
  { c: 'B', q: { text: 'Ce este un ecosistem?', var: ['un loc unde viețuitoarele trăiesc împreună și depind unele de altele', 'o singură plantă', 'o clădire mare'], corect: 'un loc unde viețuitoarele trăiesc împreună și depind unele de altele', bine: 'Perfect! Pădurea, balta și pajiștea sunt ecosisteme.', rau: 'Un ecosistem nu e o singură plantă. E un loc unde plante și animale trăiesc împreună și au nevoie unele de altele.' }, s: { obiecte: ECO } },
  { c: 'B', q: { text: 'Ești la picnic în pădure. Ce faci cu ambalajele?', var: ['le iau cu mine acasă', 'le las sub un copac', 'le îngrop'], corect: 'le iau cu mine acasă', bine: 'Bravo! Așa pădurea rămâne curată pentru animale și oameni.', rau: 'Ambalajele lăsate în pădure fac rău animalelor. Le luăm cu noi și le aruncăm la coș.' } },
  { c: 'B', poza: 'arata', t: 'Activitate practică: fii detectivul apei! O zi întreagă, notează de câte ori folosești apă acasă. Apoi, cu familia, alegeți două locuri unde puteți economisi.', s: { obiecte: [{ k: 'det', e: '🕵️', x: 180, y: 150, m: 120 }, et('l1', '🪥 dinți: ✓ ✓', 450, 80, '#ffffff', 22), et('l2', '🚿 duș: ✓', 450, 150, '#ffffff', 22), et('l3', '🍽️ vase: ✓ ✓ ✓', 450, 220, '#ffffff', 22)] } },
  { c: 'C', poza: 'bucuros', t: 'Eu pun o cană sub robinet cât aștept să vină apa caldă. Apoi o folosesc la flori!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: luăm din natură cât ne trebuie și nu stricăm ce rămâne!', s: { obiecte: [], card: { titlu: '⭐ Resurse folosite responsabil', randuri: ['Apa: o economisesc și nu o murdăresc', 'Aerul: mai puțin fum, mai mulți copaci', 'Ecosistemele: nu rup, nu deranjez, iau gunoiul cu mine'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Folosim apa, aerul și natura cu grijă: cât ne trebuie, fără să stricăm.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cea mai mare parte a apei de pe Pământ este...', 'sărată, în mări și oceane', ['dulce, bună de băut', 'în pahare'], 'Apa dulce, bună de băut, e puțină.'),
    e('Cum economisești apa?', 'fac duș scurt', ['las robinetul deschis', 'spăl de două ori totul']),
    e('Un robinet de la școală picură. Ce faci?', 'anunț un adult', ['îl repar singur cu unelte', 'nu spun nimic'], 'Adulții se ocupă de reparații. Noi îi anunțăm.'),
    e('Ce murdărește aerul?', 'fumul de la gunoiul ars', ['copacii', 'florile']),
    e('Ce produc copacii?', 'oxigen', ['fum', 'praf'], 'Copacii produc oxigen și opresc o parte din praf.'),
    e('Care este un ecosistem?', 'o pădure', ['o bancă', 'un creion'], 'Pădurea, balta și pajiștea sunt ecosisteme.'),
    e('Ecosistem perturbat înseamnă...', 'dereglat', ['mai frumos', 'mai curat'], 'Când lipsește o verigă, ecosistemul se dereglează.'),
    e('Cine ajută florile să facă fructe?', 'albinele', ['mașinile', 'fabricile'], 'Albinele polenizează florile.'),
    e('În natură, gunoiul...', 'îl iau cu mine', ['îl las sub copac', 'îl arunc în râu']),
  ];
}
