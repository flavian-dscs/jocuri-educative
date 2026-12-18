// Educație fizică, clasa a II-a: Parcursul aplicativ, un pas mai departe: echilibru mai greu, escaladarea lăzii,
// cățărarea cu regula celor trei puncte (doar la sală), tracțiune și împingere; ordinea la parcurs. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-parcurs-aplicativ', titlu: 'Parcursul aplicativ: tragem și împingem', icon: '🧗', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['2-educatie-fizica-parcurs-aplicativ'] };
export const CAPITOLE = ['Pornim', 'Echilibru mai greu', 'Escaladare și cățărare', 'Tracțiune și împingere', 'Regula'];

const STATII = rand([['ech', '🤸', 'echilibru'], ['esc', '📦', 'escaladare'], ['cat', '🪜', 'cățărare'], ['tra', '💪', 'tragem, împingem']], 170, { m: 80 });
const ECHILIBRU = coloanaCuv([['e1', 'Pe vârfuri'], ['e2', 'Cu genunchii sus'], ['e3', 'Cu întoarcere la capăt']], 110, { m: 26 }, 80);
const TREI = coloanaCuv([['t1', 'Două mâini și un picior'], ['t2', 'sau'], ['t3', 'Două picioare și o mână']], 110, { m: 26 }, 80);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut am trecut prin stațiile unui parcurs aplicativ. Azi le facem mai grele și adăugăm o stație nouă: tracțiunea și împingerea.', s: { obiecte: STATII } },
  { cap: 1, c: 'B', poza: 'arata', t: 'La echilibru, pe banca de gimnastică, mergem acum pe vârfuri, cu genunchii sus sau cu o întoarcere la capătul băncii.', s: { obiecte: ECHILIBRU } },
  { c: 'B', poza: 'arata', t: 'Secretul echilibrului: privim un punct fix în față, nu la picioare. Brațele stau lateral, ca aripile unui avion.', s: { obiecte: [{ k: 'avion', e: '✈️', x: 200, y: 160, m: 100 }, { k: 'ochi', e: '👀', l: 'un punct fix în față', x: 430, y: 160, m: 100 }] } },
  { c: 'B', q: { text: 'Unde privim când mergem pe bancă?', var: ['la un punct fix', 'la picioare', 'în sus'], corect: 'la un punct fix', bine: 'Corect! Privirea fixă ne ține echilibrul.', rau: 'Privim un punct fix în față, nu la picioare.' } },
  { c: 'B', poza: 'arata', t: 'Acasă exersăm pe loc, într-un spațiu liber: stăm într-un picior, ca un flamingo, și numărăm până la zece. Apoi schimbăm piciorul.', s: { obiecte: [{ k: 'flamingo', e: '🦩', l: 'într-un picior, până la 10', x: 312, y: 160, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Escaladarea lăzii: punem palmele pe ladă, urcăm cu un genunchi, apoi aducem și celălalt picior. Coborâm pe partea cealaltă, pe saltea, cu genunchii îndoiți.', s: { obiecte: cu(STATII, 'esc', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La cățărarea pe scara fixă folosim regula celor trei puncte: mereu avem trei puncte de sprijin pe scară.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Mutăm o singură mână sau un singur picior odată. Și ne cățărăm doar la sală, cu profesorul lângă noi și cu saltele dedesubt.', s: { obiecte: cu(STATII, 'cat', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci nu mișc niciodată ambele mâini deodată?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! O mână rămâne mereu prinsă de scară. Așa nu cazi.', s: { obiecte: TREI } },
  { c: 'B', q: { text: 'Câte puncte de sprijin păstrăm mereu pe scara fixă?', var: ['trei', 'unul', 'niciunul'], corect: 'trei', bine: 'Bravo! Mutăm doar o mână sau un picior odată.', rau: 'Păstrăm mereu trei puncte de sprijin: două mâini și un picior, sau două picioare și o mână.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Tracțiunea înseamnă să tragem: cu burta pe bancă, ne tragem înainte cu brațele. Împingerea înseamnă să împingem: în perechi, palmă în palmă, ne împingem ușor, la semnalul profesorului.', s: { obiecte: cu(STATII, 'tra', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acasă putem face împingeri la perete: stăm la un pas de un perete liber, punem palmele pe el, îndoim coatele, apoi le întindem.', s: { obiecte: [{ k: 'perete', w: 'perete liber', box: true, m: 24, x: 470, y: 160 }, { k: 'om', e: '🙌', l: 'împingeri la perete', x: 250, y: 160, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Dar nu ne atârnăm de uși, de dulapuri sau de bara de la duș. Pentru tracțiune ne trebuie aparatele de la sală.', s: { obiecte: rand([['usa', '🚪'], ['dulap', '🗄️'], ['dus', '🚿']], 170, { m: 90, tai: true }) } },
  { c: 'B', q: { text: 'Unde facem împingeri acasă?', var: ['la un perete liber', 'de ușa dulapului', 'pe raft'], corect: 'la un perete liber', bine: 'Corect! Peretele nu se mișcă și nu cade.', rau: 'Acasă facem împingeri doar la un perete liber.' } },
  { c: 'B', poza: 'arata', t: 'La parcurs trecem pe rând. Următorul copil pornește la semnal, iar cine a terminat se întoarce pe lângă traseu, nu prin el.', s: { obiecte: STATII } },
  { c: 'B', q: { text: 'Cine a terminat parcursul, pe unde se întoarce?', var: ['pe lângă traseu', 'prin mijlocul traseului', 'pe sub bancă'], corect: 'pe lângă traseu', bine: 'Bravo! Așa nu îi încurcă pe colegi.', rau: 'Ne întoarcem pe lângă traseu, ca să nu îi încurcăm pe colegi.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: pe bancă privim un punct fix, pe scară păstrăm trei puncte de sprijin, iar acasă împingem doar la un perete liber.', s: { obiecte: [], card: { titlu: '⭐ Parcursul aplicativ', randuri: ['Echilibru: privesc un punct fix', 'Scara fixă: 3 puncte de sprijin, doar la sală', 'Împing la perete, nu mă atârn de uși'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pe bancă privim un punct fix. Pe scara fixă păstrăm trei puncte de sprijin și urcăm doar la sală, cu profesorul. Tracțiune înseamnă să tragem, împingere înseamnă să împingem.' });
  return [
    e('Pe banca de gimnastică, brațele stau...', null, 'lateral', ['la spate', 'în buzunare']),
    e('🪜 Pe scara fixă, câte mâini sau picioare mutăm odată?', 'Pe scara fixă, câte mâini sau picioare mutăm odată?', 'doar unul', ['două deodată', 'toate']),
    e('Ne cățărăm pe scara fixă doar...', null, 'la sală, cu profesorul', ['pe dulap', 'pe ușă']),
    e('Cu burta pe bancă, ne tragem cu brațele. Aceasta este...', null, 'tracțiune', ['împingere', 'săritură']),
    e('Acasă facem împingeri la...', null, 'un perete liber', ['ușa dulapului', 'fereastră']),
    e('📦 Peste lada de gimnastică trecem prin...', 'Peste lada de gimnastică, cum trecem?', 'escaladare', ['târâre', 'înot']),
  ];
}
