// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a III-a: Planificăm o petrecere: „Da, și...”.
// Planificarea colaborativă prin activitatea „Planificăm o petrecere”: runda „Nu va merge pentru că...”
// față de runda „Da, și...”; ce simțim, cum transformăm grijile în idei, cum alegem la final. Profesor: Bufi.
import { cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-design-planificam-petrecerea', titlu: 'Planificăm o petrecere: „Da, și...”', icon: '🎉', clasa: 3, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-design-thinking-planificam-o-petrecere'] };
export const CAPITOLE = ['Pornim', 'Nu va merge...', 'Da, și...', 'Ce am observat', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const replica = (k, w, y, bg, x = 312) => et(k, w, x, y, bg, 20);
const NU = [
  replica('n1', '🧒 Facem petrecerea în curte!', 50, '#ffffff'),
  replica('n2', '🙅 Nu va merge, pentru că poate plouă.', 110, '#fecdd3'),
  replica('n3', '🧒 Atunci în clasă, cu baloane!', 180, '#ffffff'),
  replica('n4', '🙅 Nu va merge, pentru că se sparg.', 240, '#fecdd3'),
  replica('n5', '🧒 Măcar facem o salată de fructe?', 310, '#ffffff'),
];
const DA = [
  replica('d1', '🧒 Facem petrecerea în curte!', 40, '#ffffff'),
  replica('d2', '🙋 Da, și dacă plouă, o mutăm în clasă!', 100, '#bbf7d0'),
  replica('d3', '🧒 Da, și aducem coarde și mingi pentru jocuri!', 165, '#bbf7d0'),
  replica('d4', '🙋 Da, și fiecare aduce un fruct pentru o salată!', 230, '#bbf7d0'),
  replica('d5', '🧒 Da, și desenăm invitații pentru părinți!', 295, '#bbf7d0'),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi, bufnița care știe multe. Azi ne jucăm un joc de echipă: planificăm o petrecere a clasei. O planificăm în două feluri, ca să vedem ce se întâmplă.', s: { obiecte: [{ k: 'bal', e: '🎈', x: 200, y: 150, m: 120 }, { k: 'conf', e: '🎉', x: 424, y: 150, m: 120 }] } },
  { c: 'C', poza: 'bucuros', t: 'O petrecere? Super! Eu aduc baloanele!' },
  { c: 'B', poza: 'arata', t: 'Jocul se joacă în perechi. Unul propune o idee, iar celălalt îi răspunde. În prima rundă, răspundem la orice idee cu aceleași cuvinte: Nu va merge, pentru că...', s: { obiecte: [et('r1', 'Runda 1: Nu va merge, pentru că...', 312, 150, '#fecdd3', 26)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă cum sună. Mara spune: Facem petrecerea în curte! Tudor răspunde: Nu va merge, pentru că poate plouă. Mara încearcă din nou: Atunci în clasă, cu baloane! Iar Tudor: Nu va merge, pentru că se sparg.', s: { obiecte: NU.slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'Mara mai încearcă o dată, cu glas tot mai mic. Dar planul nu înaintează. După câteva runde, petrecerea nu are nimic, iar Mara nu mai are chef să propună idei.', s: { obiecte: NU } },
  { c: 'C', poza: 'gandeste', t: 'Mie nu mi-ar plăcea să fiu în locul Marei.' },
  { c: 'B', poza: 'arata', t: 'Nici mie. Cuvintele noastre pot opri un coleg sau îl pot încuraja. Tudor nu a vrut să fie rău, dar răspunsul lui a stins toate ideile.' },
  { c: 'B', q: { text: 'Ce se întâmplă cu planul când răspundem mereu Nu va merge, pentru că...?', var: ['planul se oprește', 'planul crește', 'toți primesc idei noi'], corect: 'planul se oprește', bine: 'Corect! Fiecare refuz oprește o idee, iar planul nu mai înaintează.', rau: 'Când respingem orice idee, nu rămâne nimic din plan. Planul se oprește.' }, s: { obiecte: NU } },
  { c: 'C', poza: 'gandeste', t: 'Dar uneori chiar plouă! Nu e bine să spunem asta?' },
  { c: 'B', poza: 'arata', t: 'Ai dreptate, grija cu ploaia e adevărată. Dar o putem spune altfel, ca să ajute planul, nu să-l oprească. Hai să vedem a doua rundă.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'În a doua rundă, răspundem mereu cu: Da, și... Primim ideea colegului și adăugăm ceva de la noi.', s: { obiecte: [et('r2', 'Runda 2: Da, și...', 312, 150, '#bbf7d0', 32)] } },
  { c: 'B', poza: 'arata', t: 'Mara spune: Facem petrecerea în curte! Tudor: Da, și dacă plouă, o mutăm în clasă! Mara: Da, și aducem coarde și mingi pentru jocuri! Tudor: Da, și fiecare aduce un fruct pentru o salată!', s: { obiecte: DA.slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'Și tot așa, petrecerea crește: invitații desenate pentru părinți, muzică, jocuri. Iar grija cu ploaia a devenit o idee bună: un plan de rezervă.', s: { obiecte: cu(DA, 'd2', { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul spune: „Facem un concurs de dans.” Care răspuns este de tip Da, și...?', rostit: 'Colegul spune: Facem un concurs de dans. Care răspuns este de tip Da, și...?', var: ['Da, și facem o listă cu cântecele preferate!', 'Nu va merge, pentru că e plictisitor.', 'Nu, mai bine nimic.'], corect: 'Da, și facem o listă cu cântecele preferate!', bine: 'Bravo! Ai primit ideea și ai adăugat ceva. Așa crește planul.', rau: 'Celelalte răspunsuri opresc ideea. Da, și... primește ideea și adaugă ceva nou.' }, s: { obiecte: DA } },
  { c: 'B', q: { text: 'Ce faci când răspunzi cu Da, și...?', var: ['primesc ideea și adaug ceva', 'resping ideea', 'schimb vorba'], corect: 'primesc ideea și adaug ceva', bine: 'Corect! Construim pe ideea colegului.', rau: 'Da, și... înseamnă că primim ideea colegului și o facem să crească.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, partea cea mai importantă: ce simțim? În prima rundă, mulți copii spun că s-au simțit opriți și descurajați. În a doua, s-au simțit ascultați, veseli și plini de idei.', s: { obiecte: [et('s1', 'Nu va merge... → 😕 oprit', 312, 120, '#fecdd3', 26), et('s2', 'Da, și... → 😄 ascultat', 312, 240, '#bbf7d0', 26)] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci, cu Da, și... trebuie să facem tot ce propune oricine?' },
  { c: 'B', poza: 'arata', t: 'Nu! Da, și... ne ajută să adunăm cât mai multe idei. La final, alegem împreună ce e sigur, ce e potrivit și ce putem face cu resursele noastre.', s: { obiecte: [et('f1', '1. Adunăm idei cu Da, și...', 312, 110, '#bbf7d0', 26), et('f2', '2. Alegem împreună ce e sigur și posibil', 312, 230, '#bfdbfe', 24)] } },
  { c: 'B', poza: 'arata', t: 'Iar o grijă o spunem tot ca pe o idee. În loc de Nu va merge, pentru că poate plouă, spunem: Da, și ca să nu ne prindă ploaia, pregătim și un loc în clasă.', s: { obiecte: [et('g1', '🙅 Nu va merge, pentru că poate plouă.', 312, 110, '#fecdd3', 22), { k: 'jos', e: '⬇️', x: 312, y: 180, m: 44 }, et('g2', '🙋 Da, și pregătim și un loc în clasă.', 312, 250, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Un coleg propune să aprindem artificii în clasă. Ce răspuns e cel mai bun?', var: ['Da, și le facem din hârtie colorată!', 'Da, și aprindem mai multe!', 'Râd de el.'], corect: 'Da, și le facem din hârtie colorată!', bine: 'Excelent! Ai păstrat bucuria ideii, dar ai făcut-o sigură.', rau: 'Focul în clasă este periculos, iar râsul îl supără pe coleg. Putem păstra bucuria ideii, într-un fel sigur: artificii din hârtie.' } },
  { c: 'B', q: { text: 'De ce ne ajută Da, și... când planificăm împreună?', var: ['toți se simt ascultați și ideile cresc', 'câștigă cel care vorbește mai tare', 'terminăm mai repede, fără idei'], corect: 'toți se simt ascultați și ideile cresc', bine: 'Perfect! Echipa lucrează bine când fiecare se simte ascultat.', rau: 'Nu e un concurs. Cu Da, și... fiecare se simte ascultat, iar planul crește.' } },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă: planificați în familie o plimbare sau un picnic, folosind doar Da, și... Fiecare adaugă ceva la ideea celui dinainte. La final, alegeți împreună ce e potrivit.', s: { obiecte: [{ k: 'cos', e: '🧺', x: 200, y: 150, m: 110 }, { k: 'fam', e: '👨‍👩‍👧', x: 430, y: 150, m: 110 }, et('tema', 'picnicul cu Da, și...', 312, 300, '#fde68a', 26)] } },
  { c: 'C', poza: 'bucuros', t: 'Da, și o rog pe bunica să facă plăcinta ei cu mere!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: un plan bun crește când fiecare idee primește un Da, și...', s: { obiecte: [], card: { titlu: '⭐ Da, și...', randuri: ['„Nu va merge, pentru că...” oprește ideile', '„Da, și...” primește ideea și adaugă ceva', 'O grijă o spun tot ca pe o idee', 'La final, alegem împreună ce e sigur și posibil'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Da, și... primește ideea colegului și adaugă ceva. La final, alegem împreună ce e sigur și posibil.' });
  return [
    e('Ce face răspunsul „Nu va merge, pentru că...”?', 'oprește ideile', ['face planul mai mare', 'aduce idei noi'], 'Ce face răspunsul: Nu va merge, pentru că...?'),
    e('Ce face răspunsul „Da, și...”?', 'primește ideea și adaugă ceva', ['refuză ideea', 'schimbă subiectul'], 'Ce face răspunsul: Da, și...?'),
    e('Cum se simte un copil când ideile lui sunt mereu respinse?', 'descurajat', ['plin de idei', 'ascultat']),
    e('Cum se simte un copil când ideile lui primesc Da, și...?', 'ascultat', ['oprit', 'ignorat']),
    e('„Facem jocuri!” Care e un răspuns Da, și...?', 'Da, și pregătim premii desenate!', ['Nu, e plictisitor.', 'Nu va merge.'], 'Facem jocuri! Care e un răspuns Da, și...?'),
    e('Ai o grijă legată de o idee. Cum o spui?', 'tot ca pe o idee, cu Da, și...', ['țip că nu merge', 'nu mai vorbesc']),
    e('După ce adunăm idei cu Da, și...', 'alegem împreună ce e sigur', ['facem absolut tot', 'nu facem nimic']),
    e('Jocul „Planificăm o petrecere” se joacă...', 'în perechi', ['singur, în tăcere', 'doar de profesor'], 'Jocul Planificăm o petrecere se joacă...'),
    e('O idee nesigură o putem...', 'transforma într-una sigură', ['face oricum', 'ascunde de adulți']),
  ];
}
