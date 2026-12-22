// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a IV-a: Găsim cauzele: cei 5 „De ce?” și arborele problemei.
// Tehnica celor 5 „De ce?” (întrebăm din nou „De ce?” până ajungem la rădăcina problemei); arborele problemei
// (trunchiul = problema, rădăcinile = cauzele, coroana = efectele); alegerea unei cauze pe care o putem schimba.
// Profesor: Bufi.
import { coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-design-cauzele-problemei', titlu: 'Găsim cauzele: cei 5 „De ce?” și arborele problemei', icon: '🌳', clasa: 4, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-design-thinking-cauzele-problemei'] };
export const CAPITOLE = ['Pornim', 'Cei cinci „De ce?”', 'Arborele problemei', 'Alegem o cauză', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const DECE = coloanaCuv([
  ['d1', '1. De ce sunt gunoaie? → Copiii lasă ambalajele jos.'],
  ['d2', '2. De ce le lasă jos? → Nu e niciun coș aproape.'],
  ['d3', '3. De ce nu e coș? → Singurul coș e la poartă.'],
  ['d4', '4. De ce doar unul? → Nimeni n-a cerut altele.'],
  ['d5', '5. De ce n-a cerut nimeni? → Nu știam că putem.'],
], 50, { m: 19, bg: '#ffffff' }, 62);
const pana = (n) => DECE.slice(0, n);
const ARBORE = [
  et('ef1', '🍃 curtea arată urât', 150, 40, '#bbf7d0', 20), et('ef2', '🍃 copiii evită colțul', 474, 40, '#bbf7d0', 20), et('ef3', '🍃 plasticul ajunge în natură', 312, 95, '#bbf7d0', 20),
  { k: 'trunchi', e: '🌳', x: 312, y: 168, m: 80 },
  et('pb', '🪵 PROBLEMA: gunoaie în colțul curții', 312, 232, '#fde68a', 22),
  et('c1', '🌱 niciun coș aproape', 160, 287, '#fecdd3', 19), et('c3', '🌱 n-am cerut coșuri', 464, 287, '#fecdd3', 19), et('c2', '🌱 nu știm cât strică plasticul', 312, 332, '#fecdd3', 19),
];
const arb = (k) => cu(ARBORE, k, { lumina: true });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi. Azi devenim doctori de probleme. Un doctor bun nu tratează doar ce se vede, ci caută cauza.', s: { obiecte: [{ k: 'doc', e: '🩺', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Adică? Dacă e gunoi în colțul curții, îl strângem și gata!' },
  { c: 'B', poza: 'arata', t: 'Îl putem strânge azi. Dar mâine apare din nou! Dacă nu aflăm de ce apare, problema se întoarce mereu. Cauza este motivul pentru care se întâmplă ceva.', s: { obiecte: [et('az', 'azi: curățăm ✓', 312, 110, '#bbf7d0', 30), et('mi', 'mâine: iar gunoi ✗', 312, 220, '#fecdd3', 30)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima unealtă se numește cei cinci „De ce?”. Pornim de la problemă și întrebăm „De ce?”. La fiecare răspuns întrebăm din nou „De ce?”, cam de cinci ori.', s: { obiecte: [et('qq', 'De ce? → De ce? → De ce? → De ce? → De ce?', 312, 150, '#fde68a', 24)] } },
  { c: 'B', poza: 'arata', t: 'Primul „De ce?”: De ce sunt gunoaie în colțul curții? Pentru că elevii lasă ambalajele jos după gustare.', s: { obiecte: pana(1) } },
  { c: 'B', poza: 'arata', t: 'Al doilea: De ce le lasă jos? Pentru că nu e niciun coș în apropiere. Al treilea: De ce nu e coș? Pentru că singurul coș din curte este la poartă.', s: { obiecte: pana(3) } },
  { c: 'B', poza: 'arata', t: 'Al patrulea: De ce e un singur coș? Pentru că nimeni nu a cerut mai multe. Al cincilea: De ce n-a cerut nimeni? Pentru că elevii nu știau că pot face propuneri conducerii școlii.', s: { obiecte: pana(5) } },
  { c: 'C', poza: 'bucuros', t: 'Uau! Am pornit de la gunoaie și am ajuns la ceva ce putem schimba chiar noi: putem face o propunere!' },
  { c: 'B', q: { text: 'Cum folosim tehnica celor cinci „De ce?”?', var: ['întrebăm „De ce?” o singură dată', 'întrebăm „Cine?” de cinci ori', 'întrebăm „De ce?” la fiecare răspuns, din nou'], corect: 'întrebăm „De ce?” la fiecare răspuns, din nou', bine: 'Corect! Fiecare „De ce?” ne duce mai adânc, spre rădăcina problemei.', rau: 'Nu căutăm vinovați și nu ne oprim la primul răspuns. Întrebăm „De ce?” iar și iar.' }, s: { obiecte: DECE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'A doua unealtă este arborele problemei. Desenăm un copac. Trunchiul este problema. Rădăcinile, ascunse în pământ, sunt cauzele. Iar în coroana cu frunze stau efectele, adică urmările problemei.', s: { obiecte: ARBORE } },
  { c: 'B', poza: 'arata', t: 'Rădăcinile, adică cauzele: nu e niciun coș aproape, unii copii nu știu cât de mult strică plasticul natura și nimeni nu a cerut coșuri.', s: { obiecte: arb(['c1', 'c2', 'c3']) } },
  { c: 'B', poza: 'arata', t: 'Coroana, adică efectele: curtea arată urât, copiii nu se mai joacă în acel colț, iar plasticul poate ajunge în natură, unde rămâne foarte mulți ani.', s: { obiecte: arb(['ef1', 'ef2', 'ef3']) } },
  { c: 'B', q: { text: 'În arborele problemei, ce sunt rădăcinile?', var: ['cauzele', 'efectele', 'soluțiile'], corect: 'cauzele', bine: 'Bravo! Rădăcinile sunt cauzele, ascunse ca în pământ.', rau: 'Coroana arată efectele. Rădăcinile arată cauzele, motivele problemei.' }, s: { obiecte: arb(['c1', 'c2', 'c3']) } },
  { c: 'B', q: { text: '„Copiii nu se mai joacă în colț.” Unde punem asta în arbore?', var: ['la rădăcini', 'în coroană, la efecte', 'nu o punem nicăieri'], corect: 'în coroană, la efecte', bine: 'Corect! Este o urmare a problemei, deci un efect.', rau: 'Copiii evită colțul din cauza gunoaielor. E o urmare, deci un efect. Efectele stau în coroană.' }, s: { obiecte: arb('ef2') } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Avem trei cauze. Pe care o rezolvăm? Pe toate odată?' },
  { c: 'B', poza: 'arata', t: 'Alegem o singură cauză. Ne întrebăm două lucruri. Putem noi, copiii, să o schimbăm? Și dacă o schimbăm, se micșorează mult problema?', s: { obiecte: [et('k1', '❓ O putem schimba noi?', 312, 110, '#bfdbfe', 28), et('k2', '❓ Ajută mult dacă o schimbăm?', 312, 220, '#bfdbfe', 28)] } },
  { c: 'B', poza: 'arata', t: 'Clasa a ales cauza: nimeni nu a cerut coșuri. Copiii pot scrie o propunere, iar dacă apar coșuri lângă bănci, gunoaiele se împuținează mult.', s: { obiecte: arb('c3') } },
  { c: 'B', q: { text: 'Ce cauză alegem să rezolvăm?', var: ['una pe care o putem schimba și care ajută mult', 'cea mai greu de schimbat', 'una aleasă la întâmplare'], corect: 'una pe care o putem schimba și care ajută mult', bine: 'Perfect! Așa munca noastră are cel mai mare efect.', rau: 'O cauză aleasă la întâmplare sau imposibil de schimbat nu ne ajută. Alegem una pe care o putem schimba și care ajută mult.' } },
  { c: 'B', poza: 'arata', t: 'Activitate practică: desenează arborele unei probleme mici, de acasă sau din clasă. De exemplu: dimineața întârzii. Pune la rădăcini cauzele, găsite cu „De ce?”, iar în coroană, efectele.', s: { obiecte: [{ k: 'ceas', e: '⏰', x: 160, y: 150, m: 110 }, et('t1', '🍃 efecte: …', 430, 80, '#bbf7d0', 24), et('t2', '🪵 problema: întârzii', 430, 160, '#fde68a', 24), et('t3', '🌱 cauze: …', 430, 240, '#fecdd3', 24)] } },
  { c: 'C', poza: 'bucuros', t: 'De ce întârzii? Pentru că îmi caut ghiozdanul dimineața. Soluția: îl pregătesc de seara!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: găsim rădăcina, ca problema să nu mai crească la loc!', s: { obiecte: [], card: { titlu: '⭐ Cauzele problemei', randuri: ['Cei 5 „De ce?”: întrebăm din nou la fiecare răspuns', 'Arborele: rădăcini – cauze, trunchi – problema, coroană – efecte', 'Alegem o cauză pe care o putem schimba și care ajută mult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Rădăcini: cauze. Trunchi: problema. Coroană: efecte.') => ({ q, rostit: q.replace('5', 'cinci'), var: [corect, ...alte], corect, ajutor });
  return [
    e('Cauza unei probleme este...', 'motivul pentru care se întâmplă', ['urmarea ei', 'soluția ei'], 'Cauza ne spune de ce se întâmplă ceva.'),
    e('Efectul unei probleme este...', 'urmarea ei', ['motivul ei', 'soluția ei'], 'Efectul este ce se întâmplă din cauza problemei.'),
    e('În arborele problemei, trunchiul este...', 'problema', ['o cauză', 'un efect']),
    e('În arborele problemei, coroana arată...', 'efectele', ['cauzele', 'problema']),
    e('În arborele problemei, rădăcinile arată...', 'cauzele', ['efectele', 'soluțiile']),
    e('Tehnica celor 5 „De ce?” ne ajută să găsim...', 'rădăcina problemei', ['un vinovat', 'un joc nou'], 'Întrebăm „De ce?” din nou la fiecare răspuns.'),
    e('„Nu e niciun coș aproape.” Ce este aceasta?', 'o cauză', ['un efect', 'o viziune'], 'Este un motiv pentru care apar gunoaiele, deci o cauză.'),
    e('„Curtea arată urât.” Ce este aceasta?', 'un efect', ['o cauză', 'o soluție'], 'Este o urmare a gunoaielor, deci un efect.'),
    e('De ce căutăm cauza, nu doar strângem gunoiul?', 'ca problema să nu revină', ['ca să muncim mai mult', 'ca să găsim un vinovat'], 'Dacă nu schimbăm cauza, problema revine.'),
  ];
}
