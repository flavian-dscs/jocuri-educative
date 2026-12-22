// Opțional „De-a arhitectura”, clasa a III-a: Uneltele arhitectului – planul (văzut de sus, desenat la scară; planul clasei
// pe hârtie de matematică), fațada, perspectiva și macheta; scara. Profesor: Penso.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-arhitectura-unelte', titlu: 'Uneltele arhitectului: planul, fațada, macheta', icon: '📐', clasa: 3, materie: 'de-a-arhitectura', mascota: 'penso', catalog: null, joc: '/games/quiz-arena/', programa: ['3-de-a-arhitectura-uneltele-arhitectului'] };
export const CAPITOLE = ['Pornim', 'Planul', 'Fațada și perspectiva', 'Macheta', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const UNELTE = [{ k: 'cr', e: '✏️', l: 'creion', x: 104, y: 150, m: 80 }, { k: 'ri', e: '📏', l: 'riglă', x: 242, y: 150, m: 80 }, { k: 'ec', e: '📐', l: 'echer', x: 382, y: 150, m: 80 }, { k: 'hi', e: '📄', l: 'hârtie', x: 520, y: 150, m: 80 }];
const VEDERI = [{ k: 'sus', e: '🦅', l: 'de sus: planul', x: 150, y: 150, m: 100 }, { k: 'fata', e: '🏠', l: 'din față: fațada', x: 474, y: 150, m: 100 }];
const PLAN = [
  { k: 'plan', w: '▭', x: 312, y: 190, m: 300, c: '#fff' },
  et('usa', 'ușa', 160, 250, '#fecdd3', 20), et('fer', 'ferestre', 470, 120, '#bfdbfe', 20), et('banci', 'bănci', 330, 190, '#fde68a', 20),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Un pictor are pensule și culori. Dar ce unelte are un arhitect? Azi le descoperim și învățăm să le folosim.' },
  { c: 'C', poza: 'gandeste', t: 'Ciocanul și cărămizile?' },
  { c: 'B', poza: 'arata', t: 'Acelea sunt uneltele constructorului. Arhitectul lucrează cu creionul, rigla, echerul și hârtia, iar azi și cu calculatorul. Cu ele face planuri, fațade, perspective și machete.', s: { obiecte: UNELTE } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Planul este desenul unei clădiri văzute de sus, ca de o pasăre. Imaginează-ți că tai casa pe orizontală, pe la jumătatea ferestrelor, ridici acoperișul și privești în jos.', s: { obiecte: VEDERI } },
  { c: 'B', poza: 'arata', t: 'Pe plan vedem pereții, ușile, ferestrele și mobila. Pereții se desenează cu linii groase, iar ferestrele cu linii subțiri.', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'Din ce parte privim clădirea când desenăm planul?', var: ['de sus', 'din față', 'de dedesubt'], corect: 'de sus', bine: 'Corect! Planul arată clădirea văzută de sus, ca de o pasăre.', rau: 'Din față vedem fațada. Planul arată clădirea văzută de sus.' }, s: { obiecte: VEDERI } },
  { c: 'C', poza: 'gandeste', t: 'Planul seamănă cu o hartă!' },
  { c: 'B', poza: 'bucuros', t: 'Așa e! Și harta este tot un desen văzut de sus, dar al unei localități întregi.' },
  { c: 'B', poza: 'arata', t: 'Planul se desenează la scară. Pe hârtia de matematică e ușor: alegem ca două pătrățele să însemne un metru. Asta este chiar scara unu la o sută.', s: { obiecte: [et('sc', '2 pătrățele = 1 m', 312, 120, '#bfdbfe', 34), et('sc2', 'scara 1:100', 312, 230, '#fde68a', 30)] } },
  { c: 'B', poza: 'arata', t: 'Acum desenăm planul clasei. Împreună cu învățătoarea, măsurați cu ruleta lungimea și lățimea clasei. Să zicem că are opt metri lungime și șase metri lățime.', s: { obiecte: [{ k: 'ruleta', e: '📏', x: 312, y: 280, m: 90 }], creta: ['Lungimea: 8 m', 'Lățimea: 6 m'], cretaY: 30 } },
  { c: 'B', q: { text: 'Clasa are 8 m lungime. Dacă 2 pătrățele = 1 m, câte pătrățele desenezi?', rostit: 'Clasa are opt metri lungime. Dacă două pătrățele înseamnă un metru, câte pătrățele desenezi?', var: ['16', '8', '4'], corect: '16', bine: 'Bravo! Opt metri a câte două pătrățele fac șaisprezece pătrățele.', rau: 'Fiecare metru are două pătrățele. Opt metri înseamnă de opt ori câte două, adică șaisprezece pătrățele.' }, s: { obiecte: [], creta: ['1 m → 2 pătrățele', '8 m → ? pătrățele'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'Desenezi întâi pereții, ca un dreptunghi de șaisprezece pe douăsprezece pătrățele. Apoi marchezi ușa, ferestrele, catedra, tabla și, la final, băncile.', s: { obiecte: PLAN, creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Al doilea desen este fațada. Fațada arată o latură a clădirii văzută drept din față: ușa, ferestrele, balcoanele, acoperișul. Clădirea are mai multe fațade, câte una pe fiecare latură.', s: { obiecte: [{ k: 'fat', e: '🏛️', x: 312, y: 140, m: 170 }, et('fl', 'fațada principală', 312, 300, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'Desenul care arată o latură a clădirii, văzută din față, se numește...', var: ['fațadă', 'plan', 'hartă'], corect: 'fațadă', bine: 'Corect! Fațada arată clădirea din față, cu ușile și ferestrele ei.', rau: 'Planul arată clădirea de sus. Desenul văzut din față se numește fațadă.' } },
  { c: 'B', poza: 'arata', t: 'Al treilea desen este perspectiva. Ea arată clădirea așa cum o vede ochiul nostru. Lucrurile depărtate par mai mici, iar marginile unui drum drept par să se unească în depărtare.', s: { obiecte: [{ k: 'drum', e: '🛣️', x: 312, y: 170, m: 200 }, { k: 'copac1', e: '🌳', x: 140, y: 230, m: 100 }, { k: 'copac2', e: '🌳', x: 250, y: 120, m: 40 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ca într-o fotografie! Copacul de departe pare cât o furnică.' },
  { c: 'B', q: { text: 'Într-un desen în perspectivă, un copac depărtat pare...', var: ['mai mic', 'mai mare', 'de altă culoare'], corect: 'mai mic', bine: 'Bravo! Cu cât e mai departe, cu atât pare mai mic.', rau: 'Lucrurile depărtate nu cresc. În perspectivă ele par mai mici.' } },
  { c: 'B', poza: 'arata', t: 'Azi, mulți arhitecți desenează și la calculator. Programele speciale fac planuri, fațade și imagini în perspectivă, prin care te poți plimba ca într-un joc.', s: { obiecte: [{ k: 'pc', e: '💻', x: 312, y: 150, m: 150 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Mai rămâne macheta. Macheta este clădirea micșorată, dar nu desenată pe hârtie, ci construită, ca o jucărie pe care o poți privi din toate părțile.', s: { obiecte: [{ k: 'mac', e: '🏘️', x: 312, y: 150, m: 170 }, et('ml', 'macheta = clădirea micșorată', 312, 300, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'Machetele se fac din carton, hârtie groasă, lemn subțire sau plastilină. Ele îi ajută pe oameni să înțeleagă cum va arăta clădirea, înainte să fie construită.', s: { obiecte: [{ k: 'cart', e: '📦', l: 'carton', x: 150, y: 150, m: 90 }, { k: 'lemn', e: '🪵', l: 'lemn subțire', x: 312, y: 150, m: 90 }, { k: 'pl', e: '🎨', l: 'plastilină', x: 474, y: 150, m: 90 }] } },
  { c: 'B', q: { text: 'Ce este o machetă?', var: ['o clădire micșorată, construită', 'un desen văzut de sus', 'o unealtă de zidar'], corect: 'o clădire micșorată, construită', bine: 'Perfect! Macheta o putem privi din toate părțile.', rau: 'Desenul văzut de sus este planul. Macheta este clădirea micșorată și construită, de exemplu din carton.' } },
  { c: 'C', poza: 'bucuros', t: 'Pot să fac și eu o machetă a casei mele?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Ia o cutie mică de carton. Desenează pe pereții ei ușa și ferestrele, ca pe o fațadă. Fă acoperișul dintr-o foaie îndoită. Cere ajutorul unui adult când tai cartonul.', s: { obiecte: [{ k: 'cutie', e: '📦', x: 200, y: 160, m: 120 }, { k: 'gata', e: '🏠', x: 430, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Acum ai uneltele unui adevărat arhitect: planul văzut de sus, fațada văzută din față, perspectiva văzută ca de ochi și macheta pe care o ții în mână.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte uneltele arhitectului!', s: { obiecte: [], creta: [], card: { titlu: '⭐ Uneltele arhitectului', randuri: ['Planul: clădirea văzută de sus, desenată la scară.', 'Fațada: o latură a clădirii, văzută din față.', 'Perspectiva: cum o vede ochiul. Macheta: clădirea micșorată.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Planul: de sus. Fațada: din față. Perspectiva: ca ochiul. Macheta: clădirea micșorată.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Planul arată clădirea văzută...', null, 'de sus', ['din față', 'din lateral']),
    e('Fațada arată clădirea văzută...', null, 'din față', ['de sus', 'de dedesubt']),
    e('Clădirea micșorată, din carton, se numește...', null, 'machetă', ['fațadă', 'plan']),
    e('Pe hârtia de matematică, 2 pătrățele = 1 m. Câte pătrățele are un perete de 6 m?', 'Pe hârtia de matematică, două pătrățele înseamnă un metru. Câte pătrățele are un perete de șase metri?', '12', ['6', '3'], 'Fiecare metru are două pătrățele: șase metri au douăsprezece pătrățele.'),
    e('În perspectivă, lucrurile depărtate par...', null, 'mai mici', ['mai mari', 'mai colorate']),
    e('Cu ce desenează arhitectul linii drepte?', null, 'cu rigla', ['cu radiera', 'cu pensula lată'], 'Rigla și echerul ajută la liniile drepte.'),
    e('Pe plan, pereții se desenează cu linii...', null, 'groase', ['punctate', 'colorate în curcubeu'], 'Pereții se desenează cu linii groase.'),
    e('O clădire are câte o fațadă...', null, 'pe fiecare latură', ['doar pe acoperiș', 'doar în față'], 'Fiecare latură a clădirii are fațada ei.'),
    e('La ce folosește macheta?', null, 'să vedem cum va arăta clădirea', ['să zidim pereții', 'să măsurăm temperatura'], 'Macheta arată clădirea înainte să fie construită.'),
  ];
}
