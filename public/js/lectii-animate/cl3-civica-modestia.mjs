// Educație civică, clasa a III-a: Modestia opusă lipsei de modestie – doi câștigători (unul lăudăros, una modestă),
// ce este modestia (mă bucur, recunosc ajutorul, văd meritele altora), modestia nu înseamnă să te subestimezi,
// cum primim o laudă, „am câștigat împreună”, lauda cu lucruri scumpe. Profesor: Bali.
import { FINAL, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-modestia', titlu: 'Modestia opusă lipsei de modestie', icon: '🌾', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-modestia'] };
export const CAPITOLE = ['Pornim', 'Lăudăroșenia', 'Modestia', 'Modestie și încredere', 'Regula'];

const TUDOR = [
  { k: 'tudor', e: '♟️', l: 'Tudor', x: 130, y: 130, m: 100 },
  { k: 'cupa', e: '🏆', x: 130, y: 290, m: 70 },
  { k: 'tz', w: 'Eu sunt cel mai bun! Voi nu știți nici cum se mută calul.', box: true, bg: '#fecaca', m: 18, x: 400, y: 180 },
];
const ANA = [
  { k: 'ana', e: '📜', l: 'Ana', x: 130, y: 130, m: 100 },
  { k: 'cupa', e: '🏅', x: 130, y: 290, m: 70 },
  { k: 'az1', w: 'Mulțumesc! M-am pregătit mult,', box: true, bg: '#bbf7d0', m: 18, x: 400, y: 130 },
  { k: 'az2', w: 'iar doamna m-a ajutat.', box: true, bg: '#bbf7d0', m: 18, x: 400, y: 190 },
  { k: 'az3', w: 'Mi-a plăcut și poezia lui Sorin.', box: true, bg: '#bbf7d0', m: 18, x: 400, y: 250 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre modestie. Pentru început, îți prezint doi câștigători.', s: { obiecte: [{ k: 'podium', e: '🏆', x: 312, y: 170, m: 150 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Tudor a luat premiul întâi la concursul de șah al școlii. A doua zi a intrat în clasă și a spus tare: Eu sunt cel mai bun! Voi nu știți nici cum se mută calul. Nimeni nu mă poate învinge.', s: { obiecte: TUDOR } },
  { c: 'C', poza: 'gandeste', t: 'Hmm. A câștigat, deci e bun la șah. Dar parcă nu-mi place cum vorbește.' },
  { c: 'B', poza: 'arata', t: 'Ai simțit bine. Tudor s-a lăudat și i-a făcut pe ceilalți să se simtă mici. Asta se numește lipsă de modestie, adică lăudăroșenie sau îngâmfare. După aceea, colegii nu au mai vrut să joace șah cu el.' },
  { c: 'B', q: { text: 'Ce a greșit Tudor?', var: ['s-a lăudat și i-a jignit', 'a câștigat concursul', 'a jucat șah'], corect: 's-a lăudat și i-a jignit', bine: 'Corect. Să câștigi nu e o greșeală. Greșeala a fost să-i faci pe ceilalți să se simtă mici.', rau: 'Să câștigi și să joci șah nu e o greșeală. Tudor a greșit când s-a lăudat și i-a jignit pe colegi.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ana a câștigat concursul de poezie. Când au felicitat-o colegii, a spus: Mulțumesc! M-am pregătit mult, iar doamna m-a ajutat. Mi-a plăcut tare și poezia lui Sorin.', s: { obiecte: ANA } },
  { c: 'B', poza: 'arata', t: 'Ana se bucură de reușita ei, nu o ascunde. Dar recunoaște că a avut ajutor și vede și meritele celorlalți. Asta este modestia.', s: { obiecte: randCuv([['m1', 'mă bucur'], ['m2', 'recunosc ajutorul'], ['m3', 'văd meritele altora']], 170, { m: 24, bg: '#bbf7d0' }) } },
  { c: 'B', q: { text: 'Ce face un om modest când reușește ceva?', var: ['se bucură fără să se laude', 'îi umilește pe ceilalți', 'ascunde că a reușit'], corect: 'se bucură fără să se laude', bine: 'Exact! Se bucură, dar nu se pune deasupra celorlalți.', rau: 'Un om modest nu-i umilește pe alții și nici nu trebuie să ascundă reușita. Se bucură fără să se laude.' } },
  { c: 'C', poza: 'gandeste', t: 'Deci un om modest nu are voie să spună că e bun la ceva?' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ba are! Modestia nu înseamnă să spui că nu știi nimic. Dacă îți place să desenezi și desenezi frumos, poți spune asta. E adevărul. Lăudăroșenia începe când te pui deasupra celorlalți.', s: { obiecte: [{ k: 'ok', w: 'Îmi place să desenez și mă descurc bine.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 110 }, { k: 'nu', w: 'Desenez mai bine decât toți, voi sunteți slabi.', box: true, bg: '#fecaca', m: 20, tai: true, x: 312, y: 250 }] } },
  { c: 'B', poza: 'arata', t: 'Când cineva te laudă, nu e nevoie să spui: Nu, n-am făcut nimic. Nici să adaugi: Știu, nimeni nu e ca mine. Spui simplu și cu zâmbetul pe buze: Mulțumesc!', s: { obiecte: [{ k: 'mult', w: 'Mulțumesc!', box: true, bg: '#fde68a', m: 44, x: 312, y: 170, lumina: true }] } },
  { c: 'B', q: { text: 'Colega îți spune: Ce frumos ai cântat! Ce răspunzi?', var: ['Mulțumesc!', 'Știu, cânt cel mai bine.', 'Nu, am cântat urât.'], corect: 'Mulțumesc!', bine: 'Perfect! Așa primești frumos o laudă, fără să te lauzi și fără să te micșorezi.', rau: 'Nu ne lăudăm, dar nici nu spunem că am cântat urât. Răspundem simplu: Mulțumesc!' } },
  { c: 'B', poza: 'arata', t: 'Și în echipă modestia contează. Când clasa câștigă un meci, nu spunem: Am câștigat datorită mie! Spunem: Am câștigat împreună. Fiecare și-a avut partea lui.', s: { obiecte: [{ k: 'minge', e: '⚽', x: 200, y: 140, m: 100 }, { k: 'cupa2', e: '🏆', x: 424, y: 140, m: 100 }, { k: 'imp', w: 'Am câștigat împreună!', box: true, bg: '#bbf7d0', m: 30, x: 312, y: 300 }] } },
  { c: 'B', poza: 'arata', t: 'Lipsa de modestie se vede și la lucruri. Cine se laudă mereu cu jucăriile scumpe sau cu telefonul cel nou îi poate întrista pe ceilalți. Prețul unui lucru nu face un om mai bun.' },
  { c: 'B', q: { text: 'Care este o vorbă lăudăroasă?', var: ['nimeni nu e ca mine', 'am avut și ajutor', 'și tu ai jucat bine'], corect: 'nimeni nu e ca mine', bine: 'Corect. Cine spune asta se pune deasupra tuturor.', rau: 'Vorbele am avut și ajutor sau și tu ai jucat bine sunt modeste. Lăudăroasă este: nimeni nu e ca mine.' } },
  { c: 'C', poza: 'bucuros', t: 'Data viitoare când iau o notă mare, mă bucur, dar nu mă laud cu ea în fața colegilor.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce înseamnă modestia.', s: { obiecte: [], card: { titlu: '⭐ Modestia', randuri: ['Mă bucur de reușite fără să mă laud.', 'Recunosc ajutorul primit și meritele altora.', 'La o laudă răspund simplu: Mulțumesc!', 'Lucrurile scumpe nu fac pe nimeni mai bun.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Modestia înseamnă să te bucuri de reușite fără să te lauzi și să vezi și meritele altora.' });
  return [
    e('Care este opusul modestiei?', null, 'lăudăroșenia', ['bunătatea', 'sinceritatea']),
    e('Ai luat premiul întâi. Ce le spui colegilor care te felicită?', null, 'mulțumesc', ['sunteți slabi', 'nimeni nu mă întrece']),
    e('Cum primești o laudă?', null, 'spun mulțumesc', ['mă laud mai tare', 'mă supăr']),
    e('Echipa clasei câștigă un meci. Cine a câștigat?', null, 'toată echipa', ['doar eu', 'doar portarul']),
    e('Un om modest...', null, 'vede meritele altora', ['se pune deasupra', 'ascunde tot ce știe']),
    e('Un coleg se laudă mereu cu jucăriile scumpe. Ce e greșit?', null, 'îi întristează pe alții', ['jucăriile sunt frumoase', 'nimic']),
  ];
}
