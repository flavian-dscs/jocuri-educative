// Opțional „Start în aventura cunoașterii Universului”, clasa I: Sateliți artificiali și rachete – satelitul natural
// și cei artificiali, la ce folosesc, cum zboară racheta, roboții de pe Marte, macheta din materiale reciclabile. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'opt1-univers-sateliti-rachete', titlu: 'Sateliți artificiali și rachete', icon: '🚀', clasa: 1, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-aventura-universului-sateliti-si-rachete'] };
export const CAPITOLE = ['Pornim', 'Sateliții', 'La ce folosesc', 'Rachetele', 'Construim o rachetă', 'Regula'];

const ORBITA = [
  { k: 'glob', e: '🌍', x: 312, y: 170, m: 120 },
  { k: 'orbita', w: '◯', x: 312, y: 170, m: 290, c: '#e2e8f0' },
];
const RACHETA = [
  { k: 'racheta', e: '🚀', x: 312, y: 120, m: 120 },
  { k: 'gaze', w: '🔥', x: 270, y: 210, m: 50 },
  { k: 'jos', w: '↓ ↓', x: 270, y: 280, m: 40, c: '#fca5a5' },
  { k: 'sus', w: '↑', x: 440, y: 90, m: 60, c: '#86efac' },
];
const MATERIALE = rand([['tub', '🧻', 'tub de carton'], ['con', '📄', 'con de hârtie'], ['aripi', '📦', 'carton'], ['culori', '🖍️', 'culori']], 160, { m: 70 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm ce sunt sateliții și cum ajung oamenii și roboții în spațiu.' },
  { c: 'C', poza: 'gandeste', t: 'Satelit? Am auzit că și Luna e un satelit.', s: { obiecte: [...ORBITA, { k: 'luna', e: '🌕', l: 'Luna', x: 480, y: 90, m: 50 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Luna este satelitul natural al Pământului. Un satelit este un corp care se învârte în jurul unei planete.' },
  { c: 'B', poza: 'arata', t: 'Oamenii au construit și sateliți artificiali. Sunt un fel de roboți, cu antene și panouri solare, care se învârt în jurul Pământului.', s: { obiecte: [...ORBITA, { k: 'sat1', e: '🛰️', x: 470, y: 80, m: 60 }, { k: 'sat2', e: '🛰️', x: 150, y: 260, m: 60 }] } },
  { c: 'B', poza: 'arata', t: 'Panourile solare prind lumina Soarelui și o transformă în curent electric pentru satelit.', s: { obiecte: [{ k: 'soare', e: '☀️', x: 130, y: 160, m: 90 }, { k: 'raze', w: '〰〰', x: 260, y: 160, m: 40, c: '#fef08a' }, { k: 'sat1', e: '🛰️', l: 'satelit', x: 430, y: 160, m: 120 }] } },
  { c: 'B', q: { text: 'Care este satelitul natural al Pământului?', var: ['Luna', 'Soarele', 'Marte'], corect: 'Luna', bine: 'Corect! Luna este satelitul natural al Pământului.', rau: 'Soarele este o stea, iar Marte este o planetă. Satelitul natural al Pământului este Luna.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Sateliții ne ajută mult. Unii fotografiază norii, ca să aflăm cum va fi vremea.', s: { obiecte: [{ k: 'sat1', e: '🛰️', x: 200, y: 100, m: 80 }, { k: 'nori', e: '⛅', l: 'vremea', x: 420, y: 200, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Alții ne ajută să vorbim la telefon cu oameni de departe, să vedem emisiuni la televizor sau să găsim drumul pe hartă.', s: { obiecte: rand([['tel', '📱', 'telefon'], ['tv', '📺', 'televizor'], ['harta', '🗺️', 'hartă']], 170, { m: 90 }) } },
  { c: 'B', q: { text: 'Cum ne ajută sateliții care fotografiază norii?', var: ['aflăm cum va fi vremea', 'gătesc mâncarea', 'udă florile'], corect: 'aflăm cum va fi vremea', bine: 'Bravo! Datorită lor aflăm dacă va ploua sau va fi soare.', rau: 'Sateliții nu gătesc și nu udă florile. Pozele cu nori ne ajută să aflăm cum va fi vremea.' } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Dar cum ajunge un satelit atât de sus?', s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Cu o rachetă! Motoarele rachetei aruncă în jos gaze fierbinți, cu mare putere. Așa, racheta este împinsă în sus.', s: { obiecte: RACHETA } },
  { c: 'B', poza: 'arata', t: 'Racheta are mai multe părți, numite trepte. Când o treaptă își termină combustibilul, se desprinde, iar racheta devine mai ușoară.', s: { obiecte: [{ k: 'racheta', e: '🚀', x: 312, y: 100, m: 110 }, { k: 'treapta', w: '▮', x: 250, y: 250, m: 50, c: '#cbd5e1' }, { k: 'nume', w: 'treapta', box: true, m: 20, bg: '#e2e8f0', x: 160, y: 300 }] } },
  { c: 'B', poza: 'arata', t: 'Poți vedea cum zboară o rachetă cu ajutorul unui balon! Umfli balonul și îi dai drumul. Aerul iese în spate, iar balonul zboară înainte.', s: { obiecte: [{ k: 'balon', e: '🎈', x: 360, y: 150, m: 110 }, { k: 'aer', w: '〰〰', x: 230, y: 230, m: 40, c: '#e0f2fe' }, { k: 'sus', w: '↗', x: 470, y: 70, m: 60, c: '#86efac' }] } },
  { c: 'B', q: { text: 'Ce împinge racheta în sus?', var: ['gazele aruncate în jos de motoare', 'aripile ei', 'vântul'], corect: 'gazele aruncate în jos de motoare', bine: 'Corect! Gazele ies în jos, iar racheta urcă în sus.', rau: 'Racheta nu zboară cu aripi și nici cu vântul. O împing gazele pe care motoarele le aruncă în jos.' }, s: { obiecte: RACHETA } },
  { c: 'B', poza: 'arata', t: 'Rachetele au dus în spațiu și roboți care se plimbă pe roți pe alte planete, cum ar fi Marte. Ei fac fotografii și studiază rocile.', s: { obiecte: [{ k: 'marte', e: '🔴', l: 'Marte', x: 200, y: 160, m: 120 }, { k: 'robot', e: '🤖', l: 'robot pe roți', x: 430, y: 160, m: 100 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Hai să construim o machetă de rachetă din materiale reciclabile! Ai nevoie de un tub de carton, de un con din hârtie și de bucăți de carton pentru aripioare.', s: { obiecte: MATERIALE } },
  { c: 'B', poza: 'arata', t: 'Lipești conul sus și aripioarele jos, apoi o colorezi cum îți place. Cere ajutorul unui adult când tai cu foarfeca!', s: { obiecte: [{ k: 'racheta', e: '🚀', x: 312, y: 150, m: 140 }, { k: 'foarfeca', e: '✂️', l: 'cu un adult', x: 500, y: 250, m: 60 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu o pictez albă și scriu numele meu pe ea!' },
  { c: 'B', q: { text: 'Din ce facem macheta rachetei?', var: ['din materiale reciclabile', 'din mâncare', 'din gheață'], corect: 'din materiale reciclabile', bine: 'Perfect! Tuburile și cartonul primesc o viață nouă.', rau: 'Mâncarea și gheața nu sunt bune pentru machetă. Folosim tuburi de carton și hârtie, adică materiale reciclabile.' }, s: { obiecte: MATERIALE } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre sateliți și rachete!', s: { obiecte: [], card: { titlu: '⭐ Sateliți și rachete', randuri: ['Luna este satelitul natural al Pământului.', 'Sateliții artificiali ne ajută: vremea, telefonul, hărțile.', 'Racheta este împinsă în sus de gazele din motoare.', 'Pe Marte, roboți pe roți studiază rocile.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Sateliții se învârt în jurul Pământului. Rachetele îi duc în spațiu, împinse de gazele din motoare.' });
  return [
    e('Sateliții construiți de oameni se numesc...', 'artificiali', ['naturali', 'stele']),
    e('Un satelit se învârte în jurul...', 'unei planete', ['unei mașini', 'unei case']),
    e('Ce prind panourile solare?', 'lumina Soarelui', ['ploaia', 'zăpada']),
    e('Cu ce ajung sateliții în spațiu?', 'cu o rachetă', ['cu un tren', 'cu o bicicletă']),
    e('Părțile rachetei care se desprind se numesc...', 'trepte', ['roți', 'aripi']),
    e('Balonul căruia îi dai drumul zboară înainte pentru că...', 'aerul iese în spate', ['are motor', 'îl trage un fir']),
    e('Pe ce planetă se plimbă roboți pe roți?', 'pe Marte', ['pe Soare', 'pe Saturn']),
    e('Cine te ajută când tai cu foarfeca?', 'un adult', ['nimeni', 'un robot']),
    e('Sateliții ne ajută să găsim drumul pe...', 'hartă', ['tablă', 'farfurie']),
  ];
}
