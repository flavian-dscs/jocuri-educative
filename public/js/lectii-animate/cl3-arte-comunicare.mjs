// Arte vizuale și abilități practice, clasa a III-a: comunicăm prin imagini. Afișul (titlu, imagine, ce, când,
// unde, contrast), pliantul (foaie împăturită, mai multe informații) și reclama (vrea să ne convingă). Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-comunicare', titlu: 'Afișe, pliante și reclame', icon: '🪧', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-comunicare-prin-imagine'] };
export const CAPITOLE = ['Pornim', 'Afișul', 'Pliantul', 'Reclama', 'Regula'];

// un afiș desenat pe tablă: titlu, imagine, când și unde
const AFIS = [
  { k: 'titlu', w: 'TÂRG DE CĂRȚI', box: true, bg: '#facc15', c: '#1e3a8a', m: 34, x: 312, y: 60 },
  { k: 'img', e: '📚', x: 312, y: 160, m: 90 },
  { k: 'cand', w: 'Sâmbătă, 12 mai, ora 10', box: true, m: 22, x: 312, y: 270 },
  { k: 'unde', w: 'În curtea școlii', box: true, m: 22, x: 312, y: 330 },
];
// cele trei fețe ale unui pliant
const fata = (k, w, l, x) => ({ k, w, l, box: true, bg: '#e0f2fe', m: 26, x, y: 200 });
const PLIANT = [fata('f1', 'Coperta', 'titlu și imagine', 120), fata('f2', 'Interiorul', 'informații, poze mici', 312), fata('f3', 'Spatele', 'adresă, program', 504)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Anul trecut ai aflat că imaginile ne trimit mesaje. Azi învățăm să citim și să facem afișe, pliante și reclame.' },
  { c: 'C', poza: 'gandeste', t: 'Afișele din oraș sunt tot imagini care ne vorbesc?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Ele trebuie să ne prindă privirea în câteva clipe, chiar dacă trecem grăbiți pe lângă ele.', s: { obiecte: rand([['afis', '🪧', 'afiș'], ['pliant', '📄', 'pliant'], ['reclama', '📺', 'reclamă']], 150, { m: 90 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Afișul este o foaie mare, lipită pe un perete sau la avizier. El anunță un eveniment: un spectacol, o expoziție, o zi de curățenie în parc.', s: { obiecte: [{ k: 'afis', e: '🪧', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Un afiș bun are trei părți: un titlu mare, o imagine care se vede de departe și informațiile importante. Ce se întâmplă, când și unde.', s: { obiecte: AFIS } },
  { c: 'B', q: { text: 'Ce informații nu trebuie să lipsească de pe un afiș?', var: ['ce, când și unde', 'numele pictorului', 'o poveste lungă'], corect: 'ce, când și unde', bine: 'Corect! Cine citește afișul trebuie să afle repede ce se întâmplă, când și unde.', rau: 'Un afiș spune mereu ce se întâmplă, când și unde. Restul poate lipsi.' } },
  { c: 'B', poza: 'arata', t: 'Textul de pe afiș este scurt și scris cu litere mari. Ajută și contrastul: litere închise pe fond deschis sau litere deschise pe fond închis.', s: { obiecte: [{ k: 'bun', w: 'Se citește ușor', l: 'contrast puternic', box: true, bg: '#facc15', c: '#1e3a8a', m: 28, x: 170, y: 150 }, { k: 'slab', w: 'Se citește greu', l: 'contrast slab', box: true, bg: '#fef9c3', c: '#fde68a', m: 28, x: 454, y: 150 }] } },
  { c: 'B', q: { text: 'Care afiș se citește mai bine de departe?', var: ['litere mari, contrast', 'litere mici, palide'], corect: 'litere mari, contrast', bine: 'Bravo! Literele mari și culorile contrastante se văd și de pe trotuarul de vizavi.', rau: 'Literele mici și palide se pierd. De departe vedem bine literele mari, în contrast cu fondul.' } },
  { c: 'C', poza: 'bucuros', t: 'Pentru serbarea clasei fac un afiș cu litere albastre pe fond galben!' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pliantul este o foaie împăturită în două sau în trei, ca o cărticică. Îl luăm cu noi acasă și îl citim pe îndelete.', s: { obiecte: [{ k: 'pliant', e: '📄', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Pe copertă punem titlul și o imagine frumoasă. Înăuntru avem mai multe informații, cu imagini mici și texte scurte. Pe spate scriem unde ne găsești.', s: { obiecte: PLIANT } },
  { c: 'B', q: { text: 'Prin ce se deosebește pliantul de afiș?', var: ['are mai multe informații', 'este mai mare', 'nu are imagini'], corect: 'are mai multe informații', bine: 'Corect! Afișul anunță pe scurt, pliantul explică mai mult.', rau: 'Pliantul e mai mic decât afișul, dar are mai multe informații, pe mai multe fețe.' } },
  { c: 'C', poza: 'gandeste', t: 'Unde găsesc pliante?' },
  { c: 'B', poza: 'arata', t: 'La muzeu, la cabinetul medical, la biblioteca orașului. Un pliant despre un muzeu îți arată ce poți vizita și când este deschis.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Reclama vrea să ne convingă să cumpărăm ceva. O vedem la televizor, pe internet, pe panouri mari și pe ambalaje.', s: { obiecte: rand([['tv', '📺', 'televizor'], ['tel', '📱', 'internet'], ['cos', '🛒', 'ambalaje']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Reclamele folosesc culori vii, copii zâmbitori, muzică veselă și cuvinte ca super sau cel mai bun. Toate acestea ne atrag atenția.' },
  { c: 'B', q: { text: 'O reclamă spune: Cu acest suc vei zbura ca un supererou! Este adevărat?', var: ['nu, exagerează', 'da, întocmai'], corect: 'nu, exagerează', bine: 'Bravo! Reclamele exagerează ca să ne atragă. Ne gândim bine înainte să cerem ceva.', rau: 'Niciun suc nu te face să zbori. Reclama exagerează ca să ne convingă.' } },
  { c: 'B', poza: 'arata', t: 'Când vezi o reclamă, întreabă-te: ce vrea să-mi vândă, ce îmi promite și dacă am nevoie cu adevărat de acel lucru.', s: { obiecte: coloanaCuv([['i1', 'Ce vrea să-mi vândă?'], ['i2', 'Ce îmi promite?'], ['i3', 'Am nevoie cu adevărat?']], 110, {}, 80) } },
  { c: 'B', q: { text: 'Ce vrea mai ales o reclamă?', var: ['să ne convingă', 'să ne anunțe vremea', 'să ne învețe să scriem'], corect: 'să ne convingă', bine: 'Corect! Reclama vrea să cumpărăm sau să facem ceva.', rau: 'Reclama încearcă să ne convingă să cumpărăm un lucru.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: afișul anunță, pliantul explică, iar reclama încearcă să ne convingă.', s: { obiecte: [], card: { titlu: '⭐ Comunicăm prin imagini', randuri: ['Afișul: titlu mare, imagine, ce, când, unde', 'Pliantul: foaie împăturită, mai multe informații', 'Reclama: vrea să ne convingă să cumpărăm', 'Litere clare, culori contrastante, puține cuvinte'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Afișul anunță ce, când și unde. Pliantul se împăturește și explică mai mult. Reclama vrea să ne convingă, uneori exagerând.' });
  return [
    e('Foaia mare care anunță un eveniment se numește...', null, 'afiș', ['pliant', 'etichetă']),
    e('Foaia împăturită, cu mai multe informații, se numește...', null, 'pliant', ['afiș', 'tablou']),
    e('Reclama vrea să ne...', null, 'convingă', ['plictisească', 'certe']),
    e('Pe un afiș, textul trebuie să fie...', null, 'scurt și mare', ['lung și mic', 'ascuns']),
    e('Pe un fond galben se citesc bine literele...', null, 'albastru închis', ['galben deschis', 'alb']),
    e('📺 O reclamă spune că o jucărie zboară singură. Ce facem?', 'O reclamă spune că o jucărie zboară singură. Ce facem?', 'verificăm întâi', ['o credem imediat', 'plângem după ea']),
  ];
}
