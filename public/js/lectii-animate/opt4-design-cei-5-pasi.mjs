// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a IV-a: Cei 5 pași ai metodei Design Thinking.
// Empatizează, Imaginează, Acționează, Reflectează, Comunică: întrebarea-cheie și uneltele fiecărui pas,
// urmărite pe proiectul unei clase a IV-a („Bucurie pentru bunicii din cartier”). Profesor: Bufi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-design-cei-5-pasi', titlu: 'Cei 5 pași ai metodei Design Thinking', icon: '🧭', clasa: 4, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-design-thinking-cei-5-pasi'] };
export const CAPITOLE = ['Pornim', 'Empatizează', 'Imaginează', 'Acționează', 'Reflectează și Comunică', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const PASII = rand([['emp', '💗', '1. Empatizează'], ['img', '💡', '2. Imaginează'], ['act', '🛠️', '3. Acționează'], ['ref', '🤔', '4. Reflectează'], ['com', '📣', '5. Comunică']], 110, { m: 66 });
const pas = (k, intrebare) => [...cu(PASII, k, { lumina: true }), et('iq', intrebare, 312, 280, '#bfdbfe', 26)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi. Poate ai auzit deja de cei cinci pași ai metodei Design Thinking. Azi aflăm, pentru fiecare pas, ce întrebare ne punem și ce unelte folosim.', s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Pașii sunt: Empatizează, Imaginează, Acționează, Reflectează și Comunică. Îi urmărim pe povestea unei clase a patra care a vrut să aducă bucurie bunicilor din cartier.', s: { obiecte: [...PASII, { k: 'buni', e: '👵👴', x: 312, y: 280, m: 70 }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce bunicii? Ce problemă aveau ei?' },
  { c: 'B', poza: 'arata', t: 'Exact asta trebuia aflat! Nu ghicim problemele altora. Le aflăm de la ei. Și așa începe primul pas.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'La pasul Empatizează ne întrebăm: Ce simt și de ce au nevoie oamenii pe care vrem să-i ajutăm? Uneltele noastre sunt observarea, întrebările și ascultarea atentă.', s: { obiecte: pas('emp', 'Ce simt? De ce au nevoie?') } },
  { c: 'B', poza: 'arata', t: 'Copiii au vorbit cu bunicii lor și, însoțiți de doamna învățătoare, cu bunicii de la clubul pensionarilor. Au aflat că mulți se simt singuri iarna și le lipsesc vocile copiilor.', s: { obiecte: [et('i1', '❓ Ce vă bucură?', 170, 90, '#bfdbfe', 24), et('i2', '❓ Ce vă lipsește?', 454, 90, '#bfdbfe', 24), et('r1', '💬 Iarna ne simțim singuri.', 312, 200, '#fecdd3', 24), et('r2', '💬 Ne lipsesc vocile copiilor.', 312, 280, '#fecdd3', 24)] } },
  { c: 'B', q: { text: 'Ce întrebare ne punem la pasul Empatizează?', var: ['Ce simt și de ce au nevoie ceilalți?', 'Ce ne place nouă cel mai mult?', 'Cum terminăm cât mai repede?'], corect: 'Ce simt și de ce au nevoie ceilalți?', bine: 'Corect! La început încercăm să-i înțelegem pe ceilalți.', rau: 'Empatia înseamnă să-i înțelegem pe alții, nu doar ce ne place nouă. Ne întrebăm: Ce simt și de ce au nevoie?' }, s: { obiecte: pas('emp', 'Ce simt? De ce au nevoie?') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La pasul Imaginează ne întrebăm: Ce am putea face? Căutăm cât mai multe idei, fără să râdem de vreuna. Apoi o alegem pe cea mai potrivită.', s: { obiecte: pas('img', 'Ce am putea face?') } },
  { c: 'B', poza: 'arata', t: 'Ideile copiilor: felicitări făcute de mână, scrisori, un mic concert cu cântece de iarnă, o poveste citită cu voce tare. Au ales felicitările și concertul, pe care le puteau face chiar ei.', s: { obiecte: [et('d1', '💌 felicitări', 170, 90, '#bbf7d0', 26), et('d2', '🎶 mic concert', 454, 90, '#bbf7d0', 26), et('d3', '✉️ scrisori', 170, 220, '#fde68a'), et('d4', '📖 o poveste citită', 454, 220, '#fde68a')] } },
  { c: 'B', q: { text: 'Ce facem la pasul Imaginează?', var: ['ne certăm pe cea mai bună idee', 'căutăm multe idei și alegem una potrivită', 'povestim proiectul altora'], corect: 'căutăm multe idei și alegem una potrivită', bine: 'Bravo! Întâi multe idei, apoi alegem cu grijă.', rau: 'La Imaginează nu ne certăm. Adunăm cât mai multe idei și apoi alegem una potrivită.' }, s: { obiecte: pas('img', 'Ce am putea face?') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La pasul Acționează ne întrebăm: Cum punem ideea în practică? Facem un plan: ce trebuie făcut, ce ne trebuie, cine face și până când.', s: { obiecte: pas('act', 'Cum o punem în practică?') } },
  { c: 'B', poza: 'arata', t: 'O echipă a desenat felicitările. Alta a repetat cântecele. Doi copii au scris invitația. Doamna învățătoare și câțiva părinți au vorbit cu clubul și i-au însoțit pe copii în ziua concertului.', s: { obiecte: rand([['a1', '🎨', 'felicitări'], ['a2', '🎤', 'repetiții'], ['a3', '📝', 'invitație'], ['a4', '🧑‍🏫', 'adulții ajută']], 150, { m: 80 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă ceva nu iese cum am plănuit?' },
  { c: 'B', poza: 'arata', t: 'Se întâmplă! Atunci ne oprim, ne gândim și ne putem întoarce la un pas anterior. Pașii nu sunt o scară pe care urci o singură dată. Sunt mai degrabă un cerc.', s: { obiecte: [{ k: 'cerc', e: '🔄', x: 312, y: 150, m: 140 }] } },
  { c: 'B', q: { text: 'Ce întrebare ne punem la pasul Acționează?', var: ['Cine e de vină?', 'Ce simt ceilalți?', 'Cum punem ideea în practică?'], corect: 'Cum punem ideea în practică?', bine: 'Perfect! La Acționează facem un plan și trecem la fapte.', rau: 'Ce simt ceilalți aflăm la Empatizează. La Acționează ne întrebăm cum punem ideea în practică.' }, s: { obiecte: pas('act', 'Cum o punem în practică?') } },
  { cap: 4, c: 'B', poza: 'arata', t: 'La pasul Reflectează ne întrebăm: Ce a mers bine? Ce am putea face mai bine? Ce am învățat? Copiii au văzut că bunicii au zâmbit și au cântat cu ei.', s: { obiecte: pas('ref', 'Ce a mers bine? Ce îmbunătățim?') } },
  { c: 'B', poza: 'arata', t: 'Au observat și ce putea fi mai bine: unele cântece s-au auzit încet. Data viitoare vor repeta mai mult. Și s-au gândit să revină la bunici și primăvara.', s: { obiecte: [et('b1', '👍 bunicii au zâmbit', 170, 110, '#bbf7d0', 24), et('b2', '🔧 mai multe repetiții', 454, 110, '#fde68a', 24), et('b3', '🌷 revenim primăvara', 312, 240, '#bfdbfe', 26)] } },
  { c: 'B', poza: 'arata', t: 'La pasul Comunică ne întrebăm: Cui spunem povestea noastră, ca să-i inspirăm și pe alții? Copiii au scris un articol în revista școlii și au povestit proiectul la ședința cu părinții.', s: { obiecte: pas('com', 'Cui spunem povestea?') } },
  { c: 'B', q: { text: 'Copiii se întreabă ce a mers bine și ce ar face altfel. La ce pas sunt?', var: ['Reflectează', 'Imaginează', 'Empatizează'], corect: 'Reflectează', bine: 'Corect! A reflecta înseamnă a ne gândi cu atenție la ce am făcut.', rau: 'Când ne gândim la ce a mers bine și ce am face altfel, suntem la pasul Reflectează.' }, s: { obiecte: pas('ref', 'Ce a mers bine? Ce îmbunătățim?') } },
  { c: 'B', poza: 'arata', t: 'Activitate practică: alege o problemă mică din clasa ta, de exemplu dulapul cu materiale în care nu găsești nimic. Scrie pe o foaie cei cinci pași și, lângă fiecare, ce ai face tu.', s: { obiecte: [{ k: 'dulap', e: '🗄️', x: 150, y: 160, m: 120 }, et('f1', '1. Empatizează: …', 420, 60, '#ffffff', 20), et('f2', '2. Imaginează: …', 420, 120, '#ffffff', 20), et('f3', '3. Acționează: …', 420, 180, '#ffffff', 20), et('f4', '4. Reflectează: …', 420, 240, '#ffffff', 20), et('f5', '5. Comunică: …', 420, 300, '#ffffff', 20)] } },
  { c: 'C', poza: 'bucuros', t: 'Întâi îi întreb pe colegi ce îi încurcă la dulap. Apoi căutăm împreună idei!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cei cinci pași și întrebarea fiecăruia!', s: { obiecte: [], card: { titlu: '⭐ Cei 5 pași', randuri: ['Empatizează: Ce simt și de ce au nevoie ceilalți?', 'Imaginează: Ce am putea face? Acționează: Cum o facem?', 'Reflectează: Ce a mers bine? Comunică: Cui spunem povestea?'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Empatizează, Imaginează, Acționează, Reflectează, Comunică.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care este primul pas al metodei Design Thinking?', 'Empatizează', ['Acționează', 'Comunică']),
    e('Care este ultimul pas al metodei?', 'Comunică', ['Imaginează', 'Empatizează']),
    e('Pui întrebări și asculți cu atenție. La ce pas ești?', 'Empatizează', ['Reflectează', 'Acționează']),
    e('Adunați cât mai multe idei. La ce pas sunteți?', 'Imaginează', ['Comunică', 'Empatizează']),
    e('Faceți un plan și treceți la fapte. La ce pas sunteți?', 'Acționează', ['Imaginează', 'Reflectează']),
    e('Vă întrebați ce a mers bine și ce ați face altfel. La ce pas sunteți?', 'Reflectează', ['Empatizează', 'Acționează']),
    e('Scrieți un articol despre proiect în revista școlii. La ce pas sunteți?', 'Comunică', ['Imaginează', 'Empatizează']),
    e('De unde aflăm de ce au nevoie oamenii?', 'îi întrebăm și îi ascultăm', ['ghicim singuri', 'nu e nevoie să aflăm'], 'Nu ghicim problemele altora: observăm, întrebăm și ascultăm.'),
    e('Dacă ceva nu iese cum am plănuit...', 'ne putem întoarce la un pas anterior', ['renunțăm imediat', 'ne certăm'], 'Pașii sunt ca un cerc: ne putem întoarce și îmbunătăți.'),
  ];
}
