// Opțional „Start în aventura cunoașterii Universului”, clasa a III-a: Viața în spațiu – microgravitația (deplasarea,
// mânuirea obiectelor, somnul, sportul), hrana în spațiu, costumul spațial și echipamentele, modulul lunar, adăpostul lunar. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-univers-viata-in-spatiu', titlu: 'Viața în spațiu: microgravitația, echipamentele și modulul lunar', icon: '👩‍🚀', clasa: 3, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-aventura-universului-viata-in-spatiu'] };
export const CAPITOLE = ['Pornim', 'Microgravitația', 'Hrana în spațiu', 'Echipamentele', 'Modulul lunar', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, m, x, y, bg, ...(c ? { c } : {}) });
const STATIA = [{ k: 'pam', e: '🌍', x: 312, y: 190, m: 150 }, { k: 'orb', w: '◯', x: 312, y: 190, m: 310, c: '#e2e8f0' }, { k: 'statia', e: '🛰️', l: 'stația cade mereu în jurul Pământului', x: 312, y: 50, m: 50 }];
const PLUTIRE = rand([['astro', '🧑‍🚀', 'plutește'], ['mar', '🍎', 'plutește'], ['carte', '📘', 'plutește']], 150, { m: 90 });
const PRINSE = rand([['scai', '🧷', 'bandă cu scai'], ['cordon', '🪢', 'cordoane'], ['sac', '🛌', 'sac de dormit prins de perete']], 160, { m: 90 });
const HRANA = rand([['punga', '🥫', 'hrană în pachete'], ['lipie', '🫓', 'lipie, nu pâine'], ['pai', '🧃', 'băutură cu paiul']], 160, { m: 90 });
const COSTUM = [
  { k: 'costum', e: '🧑‍🚀', x: 200, y: 180, m: 180 },
  et('c1', '🫁 aer de respirat', 470, 60, '#bfdbfe', 20),
  et('c2', '🌡️ apără de frig și căldură', 470, 130, '#bfdbfe', 20),
  et('c3', '☀️ apără de razele Soarelui', 470, 200, '#bfdbfe', 20),
  et('c4', '🪖 vizor aurit la cască', 470, 270, '#fde68a', 20),
];
const LUNA = [{ k: 'luna', e: '🌕', l: 'Luna', x: 470, y: 230, m: 150 }, { k: 'nava', e: '🚀', l: 'nava pe orbită', x: 130, y: 80, m: 70 }, { k: 'modul', e: '🛸', l: 'modulul lunar coboară', x: 330, y: 110, m: 70 }];
const ADAPOST = [
  { k: 'adapost', e: '🏕️', l: 'adăpostul lunar', x: 180, y: 170, m: 150 },
  et('a1', '🫁 aer înăuntru', 470, 60, '#bbf7d0', 20), et('a2', '💧 apă și hrană', 470, 120, '#bbf7d0', 20),
  et('a3', '🔥 căldură', 470, 180, '#bbf7d0', 20), et('a4', '🛏️ loc de dormit', 470, 240, '#bbf7d0', 20),
  et('a5', '🧱 strat gros de sol lunar', 470, 300, '#fde68a', 20),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi ne imaginăm că urcăm pe o stație spațială. Aflăm cum se mișcă, ce mănâncă și cum dorm astronauții.' },
  { c: 'C', poza: 'gandeste', t: 'Am văzut astronauți plutind. Înseamnă că în spațiu nu există gravitație?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Gravitația există și acolo sus. Dar stația spațială și tot ce e în ea cad mereu, împreună, în jurul Pământului. Merg atât de repede, încât nu ajung niciodată jos. Pentru că totul cade la fel, totul pare să plutească.', s: { obiecte: STATIA } },
  { c: 'B', poza: 'arata', t: 'Starea aceasta se numește microgravitație. Astronauții nu merg pe picioare. Se împing ușor cu mâinile de pereți și se țin de mânere, ca să treacă dintr-un loc în altul.', s: { obiecte: PLUTIRE } },
  { c: 'B', poza: 'arata', t: 'Orice obiect lăsat liber pleacă plutind. De aceea lucrurile se prind cu bandă cu scai sau cu cordoane, iar uneltele sunt legate de mâna astronautului.', s: { obiecte: PRINSE.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Astronauții dorm în saci de dormit prinși de perete, ca să nu plutească prin stație în timpul somnului.', s: { obiecte: PRINSE } },
  { c: 'B', q: { text: 'De ce plutesc astronauții în stația spațială?', var: ['stația și ei cad împreună în jurul Pământului', 'în spațiu nu există deloc gravitație', 'sunt foarte ușori'], corect: 'stația și ei cad împreună în jurul Pământului', bine: 'Bravo! Totul cade la fel, de aceea totul pare să plutească.', rau: 'Gravitația există și acolo. Astronauții plutesc pentru că ei și stația cad împreună în jurul Pământului.' }, s: { obiecte: STATIA } },
  { c: 'C', poza: 'gandeste', t: 'Și nu le slăbesc mușchii, dacă nu merg pe picioare?' },
  { c: 'B', poza: 'arata', t: 'Ba da, de aceea fac sport în fiecare zi, cam două ore. Aleargă pe o bandă, prinși cu chingi ca să nu plutească, și pedalează pe o bicicletă specială. Așa își păstrează mușchii și oasele puternice.', s: { obiecte: rand([['banda', '🏃', 'bandă de alergat'], ['bici', '🚴', 'bicicletă']], 160, { m: 110 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Hrana se pregătește pe Pământ, în pachete speciale. Multe mâncăruri sunt uscate. Astronauții le adaugă apă și apoi le mănâncă direct din pungă.', s: { obiecte: HRANA.slice(0, 1) } },
  { c: 'B', poza: 'arata', t: 'Firimiturile sunt o problemă în spațiu: plutesc și pot intra în ochi sau în aparate. De aceea astronauții mănâncă lipii moi în loc de pâine, iar sarea și piperul sunt amestecate într-un lichid.', s: { obiecte: HRANA.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Băuturile se beau cu paiul, din pungi închise. Un strop de apă scăpat liber nu cade, ci plutește ca o bilă tremurătoare.', s: { obiecte: HRANA } },
  { c: 'B', q: { text: 'De ce nu mănâncă astronauții pâine care face firimituri?', var: ['firimiturile plutesc și pot strica aparatele', 'pâinea e prea grea', 'pâinea nu are gust în spațiu'], corect: 'firimiturile plutesc și pot strica aparatele', bine: 'Corect! Firimiturile nu cad pe jos, ci plutesc peste tot.', rau: 'În microgravitație, firimiturile nu cad. Ele plutesc și pot intra în aparate sau în ochi.' }, s: { obiecte: HRANA } },
  { c: 'B', poza: 'arata', t: 'Simulare în clasă: mănâncă un biscuit deasupra unei farfurii și numără câte firimituri cad. În spațiu, fiecare dintre ele ar pluti prin stație! Apoi încearcă să înșiri mărgele pe o ață purtând mănuși groase, ca astronauții.', s: { obiecte: rand([['biscuit', '🍪', 'câte firimituri?'], ['manusi', '🧤', 'lucrăm cu mănuși groase']], 160, { m: 110 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Afară din stație nu este aer de respirat. În lumina Soarelui e foarte cald, iar în umbră e foarte frig. De aceea astronautul iese afară doar în costumul spațial.', s: { obiecte: [et('cald', '☀️ foarte cald', 170, 160, '#fecdd3', 26), et('frig', '🌑 foarte frig', 454, 160, '#bfdbfe', 26)] } },
  { c: 'B', poza: 'arata', t: 'Costumul spațial este ca o navă mică. Are mai multe straturi, îi dă astronautului aer de respirat și îl apără de frig, de căldură și de razele Soarelui. Vizorul căștii are un strat aurit, care oprește lumina prea puternică.', s: { obiecte: COSTUM } },
  { c: 'B', poza: 'arata', t: 'În stație, aerul și apa sunt prețioase. Aparatele curăță aerul și refolosesc apa, iar curentul electric vine de la panouri solare uriașe.', s: { obiecte: rand([['aer', '🫁', 'aer curățat'], ['apa', '💧', 'apă refolosită'], ['panou', '🔋', 'panouri solare']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce face costumul spațial?', var: ['dă aer și protejează astronautul', 'îl face să zboare mai repede', 'îl ajută să adoarmă'], corect: 'dă aer și protejează astronautul', bine: 'Perfect! Costumul îi dă aer și îl apără de frig, de căldură și de razele Soarelui.', rau: 'Costumul nu e pentru viteză sau somn. El îi dă astronautului aer și îl protejează.' }, s: { obiecte: COSTUM } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Pentru a coborî pe Lună, astronauții au folosit un modul lunar. El s-a desprins de nava mare, care a rămas pe orbită, și a coborât încet pe Lună, cu ajutorul motoarelor.', s: { obiecte: LUNA } },
  { c: 'B', poza: 'arata', t: 'Pe Lună, gravitația este de vreo șase ori mai mică decât pe Pământ. Astronauții se deplasau făcând sărituri ușoare, aproape ca niște canguri.', s: { obiecte: [{ k: 'luna', e: '🌕', x: 312, y: 260, m: 120 }, { k: 'astro', e: '🧑‍🚀', l: 'sărituri ușoare', x: 312, y: 90, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Pentru șederi lungi pe Lună, oamenii de știință plănuiesc adăposturi lunare. Ele trebuie să țină aerul înăuntru, să păstreze căldura și să fie acoperite cu un strat gros de sol lunar, care îi apără pe astronauți de razele Soarelui.', s: { obiecte: ADAPOST } },
  { c: 'C', poza: 'bucuros', t: 'Eu desenez un adăpost lunar cu o seră pentru legume!' },
  { c: 'B', poza: 'arata', t: 'Minunat! Desenează și tu adăpostul tău lunar. Nu uita de aer, apă, hrană, căldură, un loc de dormit și un zid gros care te apără.', s: { obiecte: cu(ADAPOST, ['a1', 'a2', 'a3', 'a4', 'a5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se deplasau astronauții pe Lună?', var: ['făcând sărituri ușoare', 'înotând', 'zburând ca păsările'], corect: 'făcând sărituri ușoare', bine: 'Bravo! Gravitația mică de pe Lună le permitea sărituri ușoare.', rau: 'Pe Lună nu e apă de înotat și nici aer pentru zbor. Astronauții făceau sărituri ușoare.' } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum se trăiește în spațiu!', s: { obiecte: [], card: { titlu: '⭐ Viața în spațiu', randuri: ['Microgravitația: în stația spațială, totul plutește.', 'Hrana e în pungi, fără firimituri; apa se bea cu paiul.', 'Costumul spațial dă aer și protejează astronautul.', 'Modulul lunar coboară de pe orbită pe Lună.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'În stația spațială totul plutește. Astronauții prind lucrurile, mănâncă din pungi și ies afară doar în costum spațial.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cum se numește starea în care totul plutește în stația spațială?', 'microgravitație', ['vânt', 'eclipsă']),
    e('Cum se deplasează astronauții în stație?', 'se împing de pereți și se țin de mânere', ['merg pe jos, ca acasă', 'aleargă pe tavan']),
    e('Unde dorm astronauții?', 'în saci de dormit prinși de perete', ['în paturi obișnuite', 'pe podea']),
    e('De ce fac astronauții sport în fiecare zi?', 'ca să-și păstreze mușchii și oasele puternice', ['ca să se încălzească', 'ca să nu se plictisească'], 'Fără sport, în microgravitație, mușchii și oasele slăbesc.'),
    e('Ce mănâncă astronauții în loc de pâine?', 'lipii moi', ['biscuiți sfărâmicioși', 'covrigi'], 'Lipiile nu fac firimituri care să plutească prin stație.'),
    e('Cum beau astronauții?', 'cu paiul, din pungi închise', ['din pahare deschise', 'din farfurii']),
    e('Ce oprește lumina prea puternică la casca astronautului?', 'vizorul aurit', ['o pălărie', 'o umbrelă']),
    e('De unde vine curentul electric pe stația spațială?', 'de la panouri solare', ['de la o moară de vânt', 'de la o baterie de ceas']),
    e('Ce vehicul a coborât astronauții pe Lună?', 'modulul lunar', ['un avion', 'un submarin']),
    e('Pe Lună, gravitația este...', 'mai mică decât pe Pământ', ['mai mare decât pe Pământ', 'la fel ca pe Pământ']),
  ];
}
