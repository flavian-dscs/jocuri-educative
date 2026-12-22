// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a IV-a: Acționează: proiectul de grup și distribuirea sarcinilor.
// Planificarea colaborativă a unui proiect de grup; planul de acțiune colectivă cu patru coloane: activitate, resurse,
// responsabil, timp (termen); împărțirea sarcinilor după puteri și preferințe, cu toți copiii implicați;
// urmărirea planului. Profesor: Bufi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-design-planul-de-actiune', titlu: 'Acționează: proiectul de grup și distribuirea sarcinilor', icon: '📋', clasa: 4, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-design-thinking-planul-de-actiune'] };
export const CAPITOLE = ['Pornim', 'Proiectul de grup', 'Planul de acțiune', 'Împărțim sarcinile', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const COL = [['ce', '📌 Ce facem?', 'activitatea'], ['cu', '🧺 Cu ce?', 'resursele'], ['cine', '🙋 Cine?', 'responsabilul'], ['cand', '📅 Până când?', 'timpul']];
const CAPURI = COL.map(([k, w, l], i) => ({ k, w, l, box: true, bg: '#bfdbfe', m: 20, x: 85 + i * 151, y: 60 }));
const rand4 = (k, y, celule, bg = '#ffffff') => celule.map((w, i) => et(`${k}${i}`, w, 85 + i * 151, y, bg, 16));
const PLAN = [
  ...CAPURI,
  ...rand4('a', 140, ['cererea', 'hârtie, pix', 'Ana și Matei', 'vineri']),
  ...rand4('b', 200, ['coșuri pictate', 'vopsea', 'artiștii', '2 săptămâni']),
  ...rand4('c', 260, ['afișe', 'carton', 'Ioana și Radu', '2 săptămâni']),
  ...rand4('d', 320, ['patrula eco', 'ecusoane', '2 copii pe zi', 'o lună']),
];
const linie = (k) => cu(PLAN, [0, 1, 2, 3].map((i) => `${k}${i}`), { lumina: true });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi. Clasa noastră a ales soluția: o cerere pentru coșuri noi, pictate de noi, plus afișe și o patrulă eco. Acum trecem la pasul Acționează!', s: { obiecte: [{ k: 'unelte', e: '🛠️', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Super! Hai să începem chiar acum. Fiecare face ce vrea!' },
  { c: 'B', poza: 'arata', t: 'Stai puțin! Dacă fiecare face ce vrea, se poate ca trei copii să facă același afiș, iar cererea să nu o scrie nimeni. Avem nevoie de un plan.', s: { obiecte: [et('h1', '😵 fără plan: trei afișe la fel', 312, 110, '#fecdd3', 26), et('h2', '😵 cererea: nescrisă', 312, 210, '#fecdd3', 26)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Un proiect de grup este o lucrare făcută de mai mulți copii împreună, cu un scop comun. Fiecare are o parte, dar rezultatul e al tuturor.', s: { obiecte: [{ k: 'grup', e: '🧒👧🧒👧', x: 312, y: 130, m: 70 }, et('sc', '🎯 un scop comun', 312, 260, '#fde68a', 30)] } },
  { c: 'B', poza: 'arata', t: 'Planificăm colaborativ, adică împreună. Toți spun ce cred, toți ascultă. Când fiecare copil a ajutat la plan, fiecare se simte responsabil de reușită.', s: { obiecte: rand([['p1', '🗣️', 'spunem'], ['p2', '👂', 'ascultăm'], ['p3', '🤝', 'hotărâm împreună']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce înseamnă să planificăm colaborativ?', var: ['planul îl face un singur copil', 'nu facem niciun plan', 'facem planul împreună, ascultându-ne'], corect: 'facem planul împreună, ascultându-ne', bine: 'Corect! Un plan făcut împreună este al tuturor.', rau: 'Colaborativ înseamnă împreună. Toți spun ce cred și toți ascultă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Planul de acțiune este un tabel cu patru coloane, adică patru întrebări. Ce facem? Este activitatea. Cu ce? Sunt resursele. Cine? Este responsabilul. Până când? Este timpul.', s: { obiecte: CAPURI } },
  { c: 'B', poza: 'arata', t: 'Resursele sunt tot ce ne trebuie: materiale, unelte, oameni care ne ajută și timp. Unele le avem, pe altele le cerem, de exemplu vopseaua o aduce un părinte.', s: { obiecte: [...cu(CAPURI, 'cu', { lumina: true }), et('r1', '🎨 materiale', 160, 190, '#bbf7d0', 24), et('r2', '🧑‍🏫 adulți care ajută', 464, 190, '#bbf7d0', 24), et('r3', '⏳ timp', 312, 280, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'Iată planul clasei. Primul rând: scriem cererea către director. Ne trebuie hârtie și pix. Responsabili sunt Ana și Matei. Termenul: vineri.', s: { obiecte: linie('a') } },
  { c: 'B', poza: 'arata', t: 'Celelalte rânduri: pictăm coșurile, facem afișe și organizăm patrula eco. Fiecare activitate are resursele ei, cineva responsabil și un termen.', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'În planul de acțiune, ce scriem la coloana „Cine?”', var: ['responsabilul', 'materialele', 'data'], corect: 'responsabilul', bine: 'Bravo! Responsabilul este copilul sau echipa care se ocupă de activitate.', rau: 'Materialele sunt la „Cu ce?”, iar data la „Până când?”. La „Cine?” scriem responsabilul.' }, s: { obiecte: cu(PLAN, 'cine', { lumina: true }) } },
  { c: 'B', q: { text: 'Vopseaua și pensulele sunt...', var: ['resurse', 'responsabili', 'termene'], corect: 'resurse', bine: 'Corect! Tot ce ne trebuie ca să lucrăm sunt resurse.', rau: 'Materialele de care avem nevoie se numesc resurse.' }, s: { obiecte: linie('b') } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Dar cum hotărâm cine ce face? Toți vor să picteze!' },
  { c: 'B', poza: 'arata', t: 'Ne gândim la punctele tari ale fiecăruia. Cine desenează frumos poate picta. Cine scrie îngrijit poate scrie cererea. Cine vorbește ușor cu oamenii poate fi în patrulă.', s: { obiecte: rand([['t1', '🎨', 'desenează'], ['t2', '✍️', 'scrie îngrijit'], ['t3', '🗣️', 'vorbește ușor']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare copil are o sarcină, nimeni nu e lăsat deoparte. Dacă mai mulți vor același lucru, ne înțelegem, facem cu rândul sau tragem la sorți.', s: { obiecte: [et('n1', '✅ fiecare are o sarcină', 312, 110, '#bbf7d0', 28), et('n2', '🔄 facem cu rândul', 312, 210, '#bbf7d0', 28)] } },
  { c: 'B', poza: 'arata', t: 'În timpul proiectului, ne uităm des la plan și bifăm ce am terminat. Dacă cineva rămâne în urmă, nu îl certăm: îl întrebăm cum îl putem ajuta.', s: { obiecte: cu(cu(PLAN, ['a1', 'a2', 'a3'], { bg: '#bbf7d0' }), 'a0', { w: '✅ cererea', bg: '#bbf7d0' }) } },
  { c: 'B', q: { text: 'Un coleg nu a terminat afișul la termen. Ce facem?', var: ['îl întrebăm cum îl putem ajuta', 'îl certăm în fața clasei', 'îl scoatem din echipă'], corect: 'îl întrebăm cum îl putem ajuta', bine: 'Perfect! Într-o echipă bună, ne ajutăm unii pe alții.', rau: 'Certurile nu ajută proiectul. Îl întrebăm ce s-a întâmplat și cum îl putem ajuta.' } },
  { c: 'B', poza: 'arata', t: 'Activitate practică: cu colegii, faceți planul pentru un colț de lectură în clasă. Desenați tabelul cu cele patru coloane și completați cel puțin trei activități, fiecare cu un responsabil.', s: { obiecte: [...CAPURI, { k: 'carti', e: '📚', x: 312, y: 230, m: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu mă ofer responsabil cu etichetele pentru rafturi. Am un scris foarte frumos!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: un plan bun transformă ideea în faptă!', s: { obiecte: [], card: { titlu: '⭐ Planul de acțiune', randuri: ['Ce facem? Cu ce? Cine? Până când?', 'Fiecare are o sarcină, după punctele lui tari', 'Bifăm ce am terminat și ne ajutăm unii pe alții'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Planul are patru coloane: activitate, resurse, responsabil, timp.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Un proiect de grup are...', 'un scop comun', ['un singur copil care lucrează', 'nicio regulă']),
    e('Câte coloane are planul nostru de acțiune?', 'patru', ['două', 'zece']),
    e('La coloana „Ce facem?” scriem...', 'activitatea', ['termenul', 'responsabilul']),
    e('La coloana „Până când?” scriem...', 'termenul', ['materialele', 'activitatea']),
    e('Hârtia, cartonul și cariocile sunt...', 'resurse', ['responsabili', 'termene']),
    e('Responsabilul este...', 'cel care se ocupă de o activitate', ['cel care nu face nimic', 'un material'], 'Responsabilul are grijă ca activitatea să fie făcută.'),
    e('Cum împărțim sarcinile?', 'după punctele tari ale fiecăruia', ['le face tot unul singur', 'la întâmplare, fără să vorbim']),
    e('Ce facem cu sarcinile terminate?', 'le bifăm în plan', ['le ștergem planul', 'nu spunem nimănui']),
    e('Dacă toți vor aceeași sarcină...', 'ne înțelegem sau facem cu rândul', ['ne certăm', 'renunțăm la proiect']),
  ];
}
