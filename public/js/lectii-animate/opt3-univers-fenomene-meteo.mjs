// Opțional „Start în aventura cunoașterii Universului”, clasa a III-a: Vremea – fenomene meteorologice
// (ploaia, ninsoarea, ceața, roua, vântul, furtuna, grindina), cauzele și efectele lor; jurnalul vremii. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-univers-fenomene-meteo', titlu: 'Vremea: fenomene meteorologice, cauze și efecte', icon: '🌦️', clasa: 3, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-aventura-universului-fenomene-meteorologice'] };
export const CAPITOLE = ['Pornim', 'Ploaia și ninsoarea', 'Vântul', 'Furtuna', 'Cauze și efecte', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, m, x, y, bg, ...(c ? { c } : {}) });
const VREMEA = rand([['v1', '🌡️', 'cald sau rece'], ['v2', '☁️', 'nori'], ['v3', '💨', 'vânt'], ['v4', '🌧️', 'ploaie, ninsoare']], 160, { m: 90 });
const APA = [
  { k: 'mare', e: '🌊', l: 'apa', x: 110, y: 290, m: 80 },
  { k: 'sus', w: '↑', x: 110, y: 170, m: 70, c: '#bae6fd' },
  { k: 'vapori', e: '♨️', l: 'vapori', x: 110, y: 70, m: 60 },
  { k: 'nor', e: '☁️', l: 'nor', x: 312, y: 70, m: 100 },
  { k: 'ploaie', e: '🌧️', l: 'ploaie', x: 500, y: 110, m: 90 },
  { k: 'jos', w: '↓', x: 500, y: 220, m: 70, c: '#bae6fd' },
  { k: 'rau', e: '🏞️', l: 'râuri', x: 500, y: 300, m: 70 },
];
const ALTE = rand([['ceata', '🌫️', 'ceața'], ['roua', '💧', 'roua'], ['bruma', '🌱', 'bruma']], 160, { m: 100 });
const VANT = [
  { k: 'cald', e: '☀️', l: 'pământ încălzit', x: 170, y: 290, m: 70 },
  { k: 'urca', w: '↑ aer cald', x: 170, y: 150, m: 30, c: '#fca5a5' },
  { k: 'vine', w: '← aer rece', x: 430, y: 290, m: 30, c: '#93c5fd' },
  { k: 'vant', e: '💨', l: 'vânt', x: 430, y: 130, m: 100 },
];
const UNELTE = rand([['g', '🧭', 'girueta: direcția'], ['an', '🌀', 'anemometrul: viteza'], ['t', '🌡️', 'termometrul']], 160, { m: 90 });
const EFECTE = [
  et('c0', 'CAUZA', 160, 40, '#e2e8f0'), et('e0', 'EFECTUL', 464, 40, '#e2e8f0'),
  et('c1', '🌧️ ploaie potrivită', 160, 110, '#bfdbfe'), et('e1', '🌱 plantele cresc', 464, 110, '#bbf7d0'),
  et('c2', '🌧️ ploaie prea multă', 160, 180, '#bfdbfe'), et('e2', '🌊 inundații', 464, 180, '#fecdd3'),
  et('c3', '☀️ fără ploaie mult timp', 160, 250, '#fde68a'), et('e3', '🍂 seceta', 464, 250, '#fecdd3'),
];
const JURNAL = [
  et('j1', 'Luni ☀️ 12°', 160, 90, '#fef9c3', 24), et('j2', 'Marți ☁️ 10°', 464, 90, '#fef9c3', 24),
  et('j3', 'Miercuri 🌧️ 9°', 160, 180, '#fef9c3', 24), et('j4', 'Joi 💨 8°', 464, 180, '#fef9c3', 24),
  et('j5', 'Vineri ❄️ 1°', 312, 270, '#fef9c3', 24),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Te-ai uitat azi pe fereastră? Azi vorbim despre vreme și despre fenomenele ei.' },
  { c: 'C', poza: 'gandeste', t: 'Azi e soare, dar ieri a plouat toată ziua. De ce se schimbă vremea așa des?' },
  { c: 'B', poza: 'arata', t: 'Vremea înseamnă cum este aerul dintr-un loc, într-un anumit moment: cald sau rece, cu soare sau cu nori, cu vânt sau fără, cu ploaie sau cu ninsoare.', s: { obiecte: VREMEA } },
  { c: 'B', poza: 'arata', t: 'Motorul vremii este Soarele. El încălzește uscatul, apa și aerul, dar nu peste tot la fel. De aici pornesc aproape toate fenomenele meteorologice.', s: { obiecte: [{ k: 'soare', e: '☀️', x: 312, y: 150, m: 150 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Să urmărim o picătură de apă. Soarele încălzește apa din mări, râuri și lacuri. O parte din ea se evaporă, adică se transformă în vapori și urcă în aer.', s: { obiecte: APA.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Sus, aerul este rece. Vaporii se răcesc și se transformă în picături foarte mici. Multe picături adunate la un loc formează norii.', s: { obiecte: APA.slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'Când picăturile din nor se unesc și devin prea grele, cad pe pământ. Aceasta este ploaia. Apa ajunge din nou în râuri și în mări, iar drumul ei o ia de la capăt.', s: { obiecte: APA, creta: ['apa → vapori → nori → ploaie → râuri'], cretaY: 180 } },
  { c: 'B', poza: 'arata', t: 'Când în nor e foarte frig, se formează cristale mici de gheață. Ele se lipesc între ele și cad ca fulgi de zăpadă. Asta este ninsoarea.', s: { obiecte: [{ k: 'nor', e: '🌨️', x: 312, y: 110, m: 130 }, { k: 'fulg', e: '❄️', l: 'fulg de zăpadă', x: 312, y: 280, m: 70 }], creta: [] } },
  { c: 'B', q: { text: 'Din ce se formează norii?', var: ['din picături mici de apă', 'din fumul de la sobe', 'din vată'], corect: 'din picături mici de apă', bine: 'Bravo! Vaporii se răcesc sus și se fac picături mici, care formează norii.', rau: 'Norii nu sunt din vată sau din fum. Sunt făcuți din picături foarte mici de apă.' }, s: { obiecte: APA.slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'Mai sunt și alte fenomene. Ceața este un nor așezat chiar lângă pământ. Roua este formată din picăturile de apă care apar dimineața pe iarbă. Bruma este un strat subțire de gheață care apare pe iarbă în diminețile reci.', s: { obiecte: ALTE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Vântul este aerul în mișcare. Pământul încălzit de Soare încălzește aerul de deasupra. Aerul cald e mai ușor și se ridică. În locul lui vine aer mai rece, din jur. Această mișcare a aerului o simțim ca vânt.', s: { obiecte: VANT } },
  { c: 'C', poza: 'gandeste', t: 'Așa se întâmplă și iarna, când deschidem geamul? Simt cum intră aerul rece.' },
  { c: 'B', poza: 'arata', t: 'Exact! Aerul cald din cameră iese pe sus, iar aerul rece de afară intră pe jos. E un vânt mic, chiar în casa ta.', s: { obiecte: [{ k: 'geam', e: '🪟', x: 312, y: 170, m: 150 }, { k: 'iese', w: '↑ cald', x: 150, y: 90, m: 30, c: '#fca5a5' }, { k: 'intra', w: 'rece ↓', x: 474, y: 260, m: 30, c: '#93c5fd' }] } },
  { c: 'B', poza: 'arata', t: 'Vântul poate fi o adiere ușoară sau un vânt puternic. Direcția lui o arată girueta, iar viteza lui o măsoară anemometrul. Temperatura aerului o măsurăm cu termometrul.', s: { obiecte: UNELTE } },
  { c: 'B', q: { text: 'Ce este vântul?', var: ['aer în mișcare', 'apă în mișcare', 'nori care cad'], corect: 'aer în mișcare', bine: 'Corect! Vântul este aerul care se mișcă dintr-un loc în altul.', rau: 'Apa care cade este ploaia. Vântul este aerul care se mișcă.' }, s: { obiecte: VANT } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Vara, când e foarte cald, aerul cald și umed urcă repede și formează nori mari și înalți. Din ei pot veni averse puternice, fulgere și tunete.', s: { obiecte: [{ k: 'furtuna', e: '⛈️', x: 312, y: 150, m: 160 }] } },
  { c: 'B', poza: 'arata', t: 'Fulgerul este o scânteie uriașă de electricitate. Tunetul este zgomotul pe care îl face fulgerul. Vedem întâi fulgerul și abia apoi auzim tunetul, pentru că lumina călătorește mult mai repede decât sunetul.', s: { obiecte: [{ k: 'fulger', e: '⚡', l: 'întâi vedem', x: 200, y: 150, m: 120 }, { k: 'tunet', e: '🔊', l: 'apoi auzim', x: 424, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Uneori, în norii de furtună, picăturile îngheață și se fac bucăți mici de gheață. Ele cad pe pământ ca grindină.', s: { obiecte: [{ k: 'furtuna', e: '⛈️', x: 312, y: 110, m: 130 }, { k: 'grindina', e: '🧊', l: 'grindina', x: 312, y: 280, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Când e furtună cu fulgere, intrăm într-o clădire și stăm acolo până trece. Nu ne adăpostim sub un copac singuratic. Afară, ascultăm de adulți.', s: { obiecte: [{ k: 'casa', e: '🏠', l: 'da', x: 200, y: 150, m: 120 }, { k: 'copac', e: '🌳', l: 'nu', x: 424, y: 150, m: 120, tai: true }] } },
  { c: 'B', q: { text: 'Pe timp de furtună cu fulgere, unde ne adăpostim?', var: ['într-o clădire', 'sub un copac singuratic', 'pe vârful unui deal'], corect: 'într-o clădire', bine: 'Bravo! În clădire suntem în siguranță până trece furtuna.', rau: 'Copacii singuratici și locurile înalte nu sunt adăposturi bune. Intrăm într-o clădire.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Fiecare fenomen are o cauză și are efecte. Ploaia udă câmpurile și ajută plantele să crească. Dar prea multă ploaie poate umfla râurile și poate aduce inundații.', s: { obiecte: EFECTE.slice(0, 6) } },
  { c: 'B', poza: 'arata', t: 'Când nu plouă mult timp, apare seceta. Pământul se usucă, iar plantele se ofilesc. Zăpada, în schimb, acoperă semănăturile ca o plapumă și le apără de ger.', s: { obiecte: [...EFECTE, et('c4', '❄️ zăpada', 160, 320, '#e0f2fe', 20), et('e4', '🌾 semănături apărate de ger', 464, 320, '#bbf7d0', 20)] } },
  { c: 'B', poza: 'arata', t: 'Vântul împrăștie semințele și învârte turbinele care fac curent electric. Vântul foarte puternic poate rupe crengi. De aceea oamenii urmăresc prognoza meteo, ca să fie pregătiți.', s: { obiecte: rand([['s', '🌬️', 'semințe purtate'], ['tu', '🌀', 'turbine'], ['pr', '📺', 'prognoza meteo']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Care este un efect bun al zăpezii?', var: ['apără semănăturile de ger', 'aduce seceta', 'face fulgere'], corect: 'apără semănăturile de ger', bine: 'Corect! Stratul de zăpadă ține de cald semănăturilor, ca o plapumă.', rau: 'Seceta vine din lipsa ploii, iar fulgerele vin din norii de furtună. Zăpada apără semănăturile de ger.' } },
  { c: 'C', poza: 'bucuros', t: 'Vreau să fiu și eu meteorolog, măcar o săptămână!' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Fă-ți un jurnal al vremii. În fiecare zi, la aceeași oră, desenează un simbol: soare, nori, ploaie, ninsoare sau vânt. Cu un termometru de fereastră, notează și temperatura.', s: { obiecte: JURNAL } },
  { c: 'B', q: { text: 'Cu ce instrument măsurăm temperatura aerului?', var: ['cu termometrul', 'cu girueta', 'cu rigla'], corect: 'cu termometrul', bine: 'Perfect! Termometrul arată cât de cald sau de rece este aerul.', rau: 'Girueta arată direcția vântului. Temperatura o măsurăm cu termometrul.' }, s: { obiecte: cu(UNELTE, 't', { lumina: true }) } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum se face vremea!', s: { obiecte: [], card: { titlu: '⭐ Vremea', randuri: ['Soarele încălzește apa, aerul și pământul: așa pornește vremea.', 'Apa se evaporă, face nori, apoi cade ca ploaie sau ninsoare.', 'Vântul este aer în mișcare.', 'La furtună cu fulgere stăm într-o clădire.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Soarele încălzește apa și aerul. Apa face nori și cade ca ploaie, iar aerul care se mișcă este vântul.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce se întâmplă cu apa încălzită de Soare?', 'se evaporă', ['se transformă în piatră', 'dispare pentru totdeauna']),
    e('Ceața este...', 'un nor lângă pământ', ['fum de la mașini', 'zăpadă topită'], 'Ceața este un nor așezat chiar lângă pământ.'),
    e('Când în nor e foarte frig, cade...', 'ninsoare', ['rouă', 'ceață']),
    e('Vântul este...', 'aer în mișcare', ['apă în mișcare', 'o rază de soare']),
    e('Ce instrument arată direcția vântului?', 'girueta', ['termometrul', 'cântarul'], 'Girueta arată direcția vântului, anemometrul măsoară viteza lui.'),
    e('De ce auzim tunetul după ce vedem fulgerul?', 'lumina e mai rapidă decât sunetul', ['tunetul e mai leneș', 'fulgerul e mai mic'], 'Lumina ajunge la noi aproape imediat. Sunetul are nevoie de mai mult timp.'),
    e('Bucățile de gheață care cad din norii de furtună se numesc...', 'grindină', ['rouă', 'ceață']),
    e('Lipsa ploii mult timp aduce...', 'seceta', ['inundațiile', 'ninsoarea'], 'Fără ploaie, pământul se usucă: aceasta este seceta.'),
    e('Ce poate aduce prea multă ploaie?', 'inundații', ['secetă', 'zăpadă']),
    e('La furtună cu fulgere ne adăpostim...', 'într-o clădire', ['sub un copac singuratic', 'pe un deal'], 'În clădire suntem în siguranță până trece furtuna.'),
  ];
}
