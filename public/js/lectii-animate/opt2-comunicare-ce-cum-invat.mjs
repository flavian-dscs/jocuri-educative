// Opțional „Comunicare relațională”, clasa a II-a: Nevoile educaționale – corpul mental (ce învăț, cum învăț,
// de ce învăț, cu cine învăț?); piramida nevoilor lui Maslow (nevoile de bază). Profesor: Inimi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-comunicare-ce-cum-invat', titlu: 'Ce, cum și de ce învăț? Piramida nevoilor', icon: '🧠', clasa: 2, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-comunicare-relationala-nevoile-de-invatare-maslow'] };
export const CAPITOLE = ['Pornim', 'Ce și cum', 'De ce și cu cine', 'Piramida', 'Regula'];

const INTREBARI = rand([['ce', '❓', 'ce?'], ['cum', '🛠️', 'cum?'], ['dece', '💡', 'de ce?'], ['cucine', '👥', 'cu cine?']], 150, { m: 80 });
const treapta = (k, w, bg, y) => ({ k, w, box: true, bg, m: 24, x: 312, y });
const PIRAMIDA = [
  treapta('t5', '🌟 să cresc', '#fef9c3', 50),
  treapta('t4', '🏅 să fiu prețuit', '#fde68a', 110),
  treapta('t3', '❤️ dragoste și prieteni', '#fecdd3', 170),
  treapta('t2', '🏠 siguranță: casă, ocrotire', '#bfdbfe', 230),
  treapta('t1', '🍎 💧 😴 🌬️ hrană, apă, somn, aer', '#bbf7d0', 295),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Ai un corp care aleargă și se joacă. Dar ai și o minte care gândește și învață.', s: { obiecte: [{ k: 'minte', e: '🧠', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și mintea are nevoi, ca și corpul?' },
  { c: 'B', poza: 'arata', t: 'Da! Mintea are nevoie să învețe. Azi ne punem patru întrebări: ce învăț, cum învăț, de ce învăț și cu cine învăț.', s: { obiecte: INTREBARI } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce învăț? Învăț să citesc, să socotesc, să desenez. Dar învăț și să fiu un prieten bun și să-mi spun părerea.', s: { obiecte: cu(INTREBARI, 'ce', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cum învăț? Unii învață mai ușor ascultând, alții privind imagini, alții făcând cu mâinile lor. Cei mai mulți învățăm amestecând toate acestea.', s: { obiecte: rand([['asc', '👂', 'ascult'], ['priv', '👀', 'privesc'], ['fac', '✋', 'fac']], 150, { m: 96 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu țin minte mai bine când desenez ce am învățat!' },
  { c: 'B', q: { text: 'Care este un fel în care putem învăța?', var: ['făcând cu mâinile noastre', 'dormind la ore', 'stând cu ochii închiși la tablă'], corect: 'făcând cu mâinile noastre', bine: 'Corect! Învățăm ascultând, privind și făcând.', rau: 'Învățăm ascultând, privind și făcând lucruri cu mâinile noastre.' }, s: { obiecte: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'De ce învăț? Ca să înțeleg lumea din jur, ca să mă descurc tot mai bine și ca să-i pot ajuta pe alții.', s: { obiecte: cu(INTREBARI, 'dece', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu cine învăț? Cu doamna învățătoare sau cu domnul învățător, cu colegii, cu familia, din cărți. Și pe cont propriu, când exersez.', s: { obiecte: rand([['inv', '👩‍🏫', 'învățătoarea'], ['col', '🧒', 'colegii'], ['fam', '👨‍👩‍👧', 'familia'], ['carte', '📚', 'cărțile']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'De ce învățăm?', var: ['ca să înțelegem lumea și să-i ajutăm pe alții', 'ca să ne plictisim', 'doar ca să primim note'], corect: 'ca să înțelegem lumea și să-i ajutăm pe alții', bine: 'Bravo! Învățăm ca să înțelegem lumea și să putem face lucruri bune.', rau: 'Învățăm ca să înțelegem lumea, să ne descurcăm și să-i ajutăm pe alții.' }, s: { obiecte: cu(INTREBARI, 'dece', { lumina: true }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Un om de știință, Abraham Maslow, a așezat nevoile oamenilor într-o piramidă. Jos sunt nevoile de bază, fără de care nu putem trăi.', s: { obiecte: PIRAMIDA } },
  { c: 'B', poza: 'arata', t: 'La bază sunt nevoile corpului: hrană, apă, somn și aer. Deasupra lor este nevoia de siguranță: o casă și oameni care ne ocrotesc.', s: { obiecte: cu(PIRAMIDA, ['t1', 't2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai sus sunt dragostea și prietenia, apoi nevoia de a fi prețuit. În vârf este dorința de a crește și de a deveni tot mai bun.', s: { obiecte: cu(PIRAMIDA, ['t3', 't4', 't5'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci, dacă îmi este foame sau mi-e somn, învăț mai greu?', s: { obiecte: cu(PIRAMIDA, 't1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Așa este. Mintea învață mai ușor când nevoile de bază sunt împlinite. De aceea luăm micul dejun și dormim destul înainte de școală.', s: { obiecte: [{ k: 'dejun', e: '🥣', x: 200, y: 150, m: 110 }, { k: 'pat', e: '🛏️', x: 424, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Ce se află la baza piramidei nevoilor?', var: ['hrana, apa, somnul și aerul', 'jucăriile noi', 'premiile'], corect: 'hrana, apa, somnul și aerul', bine: 'Perfect! Acestea sunt nevoile de bază ale corpului.', rau: 'La bază sunt nevoile corpului: hrană, apă, somn și aer.' }, s: { obiecte: PIRAMIDA } },
  { c: 'B', q: { text: 'De ce învățăm mai ușor după un somn bun?', var: ['mintea este odihnită', 'patul ne învață lecția', 'nu contează somnul'], corect: 'mintea este odihnită', bine: 'Corect! O minte odihnită învață mai ușor.', rau: 'Somnul este o nevoie de bază. Când mintea e odihnită, învățăm mai ușor.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă: desenează o piramidă cu cinci trepte. Pe treapta de jos desenează ce te ajută să te odihnești și să ai putere. Apoi răspunde: ce, cum, de ce și cu cine învăț?', s: { obiecte: PIRAMIDA } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: mintea învață cel mai bine când corpul are ce îi trebuie.', s: { obiecte: [], card: { titlu: '⭐ Cum învăț', randuri: ['❓ Ce, cum, de ce și cu cine învăț', '🍎 La bază: hrană, apă, somn, aer', '🏠 Apoi: siguranță, dragoste, prieteni'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Învățăm ascultând, privind și făcând. La baza piramidei nevoilor sunt hrana, apa, somnul și aerul.' });
  return [
    e('La baza piramidei nevoilor sunt...', 'hrana, apa, somnul, aerul', ['jocurile video', 'hainele noi']),
    e('Deasupra nevoilor corpului este nevoia de...', 'siguranță', ['vacanță', 'dulciuri']),
    e('Învăț mai ușor când...', 'am dormit și am mâncat', ['n-am dormit deloc', 'mi-e foame tare']),
    e('Cu cine învățăm?', 'cu învățătoarea, colegii, familia', ['doar cu televizorul', 'cu nimeni']),
    e('De ce învățăm?', 'ca să înțelegem lumea', ['ca să ne plictisim', 'ca să uităm']),
    e('Cum putem învăța?', 'ascultând, privind, făcând', ['doar dormind', 'doar privind pe geam']),
    e('Ce ne ajută mintea dimineața, înainte de școală?', 'micul dejun', ['lipsa somnului', 'graba']),
    e('Piramida nevoilor are în vârf...', 'dorința de a crește', ['hrana', 'somnul']),
    e('Mintea învață, iar corpul...', 'o ajută când are ce îi trebuie', ['nu contează', 'o oprește mereu']),
  ];
}
