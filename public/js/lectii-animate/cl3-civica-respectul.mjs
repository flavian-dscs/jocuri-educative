// Educație civică, clasa a III-a: Respectul opus lipsei de respect – respect pentru toți (mari și mici, cunoscuți sau
// nu), formele lipsei de respect (întreruperea, ironia, statul pe ecran, vorbitul pe la spate), cum răspundem calm,
// respectul pentru locurile comune și regulile lor, respectul de sine și refuzul politicos; respectul e reciproc.
// Continuă cl2-dp-respect-cooperare. Profesor: Bali.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-respectul', titlu: 'Respectul opus lipsei de respect', icon: '🙏', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-respectul'] };
export const CAPITOLE = ['Pornim', 'Respect pentru ceilalți', 'Locuri și reguli', 'Respect pentru mine', 'Regula'];

const DISCUTII = [
  { k: 'd1', w: 'Discuția 1', box: true, bg: '#fecaca', m: 24, x: 160, y: 50 },
  { k: 'd1e', e: '📱🙄', x: 160, y: 160, m: 80 },
  { k: 'd1l', w: 'se uită pe tabletă, îl întrerupe', box: true, m: 17, x: 160, y: 270 },
  { k: 'd2', w: 'Discuția 2', box: true, bg: '#bbf7d0', m: 24, x: 464, y: 50 },
  { k: 'd2e', e: '👀👂', x: 464, y: 160, m: 80 },
  { k: 'd2l', w: 'îl privește și îl ascultă', box: true, m: 17, x: 464, y: 270 },
];
const LIPSA = [
  { k: 'lt', w: 'Lipsă de respect', box: true, bg: '#fecaca', m: 26, x: 312, y: 45 },
  ...coloanaCuv([['l1', 'să întrerup'], ['l2', 'să răspund cu ironie'], ['l3', 'să-mi dau ochii peste cap'], ['l4', 'să vorbesc pe la spate']], 120, { m: 22, bg: '#fee2e2' }, 66),
];
const LOCURI = rand([['bib', '📚', 'vorbim încet'], ['bus', '🚌', 'cedăm locul'], ['parc', '🌳', 'gunoiul la coș']], 160, { m: 100 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Despre respect ai mai învățat: vorbim frumos și cerem voie. Azi mergem mai departe și vedem cum arată respectul, și lipsa lui, în multe locuri.', s: { obiecte: [{ k: 'resp', e: '🙏', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Respectul e doar pentru cei mari, nu?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu, respectul e pentru toți: pentru părinți și bunici, pentru doamna învățătoare, dar și pentru colegi, pentru copiii mai mici și pentru oamenii pe care nu-i cunoaștem. Și toți ne datorează respect și nouă.', s: { obiecte: rand([['bunic', '👵', 'bunica'], ['inv', '👩‍🏫', 'învățătoarea'], ['coleg', '🧒', 'colegul'], ['mic', '👶', 'cel mic']], 160, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Ascultă două discuții. În prima, Vlad îi povestește ceva lui Toma, iar Toma se uită pe tabletă, îl întrerupe și strâmbă din nas. În a doua, Toma lasă tableta, îl privește pe Vlad și așteaptă să termine.', s: { obiecte: DISCUTII } },
  { c: 'B', q: { text: 'În care discuție îl respectă Toma pe Vlad?', var: ['în a doua', 'în prima', 'în niciuna'], corect: 'în a doua', bine: 'Corect! Toma l-a privit, l-a ascultat și nu l-a întrerupt. Așa arată respectul.', rau: 'În prima, Toma s-a uitat pe tabletă și l-a întrerupt, deci nu l-a respectat. În a doua l-a ascultat.' } },
  { c: 'B', poza: 'arata', t: 'Lipsa de respect nu înseamnă doar vorbe urâte. E lipsă de respect și să întrerupi, să răspunzi cu ironie, să-ți dai ochii peste cap sau să vorbești despre cineva pe la spate.', s: { obiecte: LIPSA } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă cineva e nepoliticos cu mine? Pot să-i răspund la fel?' },
  { c: 'B', poza: 'arata', t: 'E greu, dar cel mai bine e să-ți păstrezi calmul. Îi spui clar: Nu-mi place cum îmi vorbești. Te rog să te oprești. Dacă nu se oprește, ceri ajutorul unui adult. Când răspunzi cu răutate, cearta doar crește.', s: { obiecte: [{ k: 'calm', e: '😌', x: 312, y: 110, m: 100 }, { k: 'fraza', w: 'Nu-mi place cum îmi vorbești. Te rog să te oprești.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 270, lumina: true }] } },
  { c: 'B', q: { text: 'Vrei să spui ceva la oră, dar vorbește colega ta. Ce faci?', var: ['aștept să termine', 'vorbesc peste ea', 'strig mai tare'], corect: 'aștept să termine', bine: 'Bravo! Aștepți, apoi ridici mâna. Așa îi arăți respect.', rau: 'Când vorbim peste cineva, nu-l respectăm. Așteptăm să termine, apoi ridicăm mâna.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Respectăm și locurile pe care le folosim împreună: clasa, biblioteca, parcul, autobuzul. Fiecare loc are reguli. La bibliotecă vorbim încet, în autobuz cedăm locul, în parc aruncăm gunoiul la coș.', s: { obiecte: LOCURI } },
  { c: 'B', q: { text: 'Stai jos în autobuzul plin. Urcă o bunică și nu mai sunt locuri libere. Ce faci?', var: ['îi cedez locul', 'mă fac că dorm', 'îi spun să aștepte'], corect: 'îi cedez locul', bine: 'Foarte frumos! Bunicii obosesc mai ușor, iar locul cedat arată respect.', rau: 'Un vârstnic obosește mai ușor în picioare. Din respect, îi cedăm locul.' } },
  { c: 'B', poza: 'arata', t: 'Când respectăm regulile unui loc, arătăm că ne pasă de toți cei care îl folosesc. Un ambalaj lăsat pe banca din parc arată lipsă de respect față de toți cei care vin după noi.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Mai e un respect despre care vorbim rar: respectul pentru tine. Îți îngrijești corpul, îți spui părerea și nu lași pe nimeni să te umilească. Cine se respectă pe sine îi respectă mai ușor și pe ceilalți.', s: { obiecte: rand([['corp', '🪥', 'îmi îngrijesc corpul'], ['parere', '💬', 'îmi spun părerea'], ['stop', '✋', 'spun stop']], 160, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă un copil mai mare îmi cere să fac ceva ce nu vreau? Trebuie să-l ascult din respect?' },
  { c: 'B', poza: 'arata', t: 'Respectul nu înseamnă să faci orice ți se cere. Poți spune politicos nu, mai ales când ceva e periculos sau te face să te simți rău. Respectul e reciproc: și el trebuie să-ți respecte refuzul.', s: { obiecte: [{ k: 'a', e: '🧒', x: 190, y: 150, m: 110 }, { k: 'sag', w: '⇄', m: 70, x: 312, y: 150 }, { k: 'b', e: '🧑', x: 434, y: 150, m: 110 }, { k: 'rec', w: 'Respectul e reciproc.', box: true, bg: '#fde68a', m: 28, x: 312, y: 300 }] } },
  { c: 'B', q: { text: 'Ce înseamnă că respectul e reciproc?', var: ['ne respectăm unul pe altul', 'doar eu îl respect', 'doar el mă respectă'], corect: 'ne respectăm unul pe altul', bine: 'Exact! Respectul merge în ambele sensuri.', rau: 'Reciproc înseamnă în ambele sensuri: eu te respect, tu mă respecți.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles: respect oamenii, locurile, regulile și pe mine.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum arată respectul.', s: { obiecte: [], card: { titlu: '⭐ Respectul', randuri: ['Respect pentru toți: mari, mici, cunoscuți sau nu.', 'Ascult fără să întrerup și fără ironie.', 'Respect regulile locurilor folosite împreună.', 'Mă respect pe mine și pot spune nu, politicos.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Respectul înseamnă să asculți, să vorbești frumos, să respecți regulile și să te respecți și pe tine. Respectul e reciproc.' });
  return [
    e('Care este o formă de lipsă de respect?', null, 'să întrerup pe cineva', ['să ascult', 'să aștept']),
    e('La bibliotecă vorbim...', null, 'încet', ['tare', 'la telefon']),
    e('Cineva îți vorbește urât. Cel mai bine e să...', null, 'îți păstrezi calmul', ['țipi la el', 'îl lovești']),
    e('Respectul este...', null, 'reciproc', ['doar pentru adulți', 'doar pentru prieteni']),
    e('Ai mâncat un covrig în parc. Ce faci cu ambalajul?', null, 'îl arunc la coș', ['îl las pe bancă', 'îl arunc în iarbă']),
    e('Respectul pentru tine înseamnă și să...', null, 'spui nu, politicos', ['faci orice ți se cere', 'taci mereu']),
  ];
}
