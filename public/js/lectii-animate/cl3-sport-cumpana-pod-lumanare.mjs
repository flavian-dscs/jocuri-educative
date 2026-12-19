// Educație fizică, clasa a III-a: Gimnastică acrobatică, elemente statice: cumpăna pe un picior, semisfoara, podul de jos și stând pe omoplați (lumânarea), cu regulile de siguranță. Profesor: Iepu.
import { coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-cumpana-pod-lumanare', titlu: 'Acrobatica: cumpăna, semisfoara, podul, lumânarea', icon: '🤸', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-gimnastica-acrobatica'] };
export const CAPITOLE = ['Pornim', 'Cumpăna și semisfoara', 'Podul de jos', 'Stând pe omoplați', 'Regula'];

const POD = coloanaCuv([['p1', '1. Culcat, genunchii îndoiți'], ['p2', '2. Palmele lângă urechi'], ['p3', '3. Împing și ridic bazinul'], ['p4', '4. Cobor încet, bărbia în piept']], 80, { m: 24 }, 62);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Ai învățat deja cumpăna pe un genunchi și podul de jos cu ajutorul profesorului. Azi le facem mai frumos și învățăm un element nou: stând pe omoplați, numit și lumânarea.', s: { obiecte: [{ k: 'd', e: '🤸', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Regula de aur rămâne: elementele acrobatice se fac pe saltea, la sală, după încălzire, cu profesorul lângă noi. Acasă le învățăm numele și pașii și exersăm doar ce e sigur.' },
  { c: 'B', poza: 'arata', t: 'Azi lucrăm elemente statice: ajungem în poziție, o ținem nemișcat câteva secunde, apoi revenim ușor. Gimnastul începe și încheie fiecare element cu un salut: drepți, cu brațele sus.', s: { obiecte: [{ k: 'd', e: '🙌', x: 312, y: 130, m: 110, l: 'salutul gimnastului' }], creta: ['element static = îl țin nemișcat'], cretaY: 290 } },
  { c: 'C', poza: 'gandeste', t: 'Cât timp îl țin?' },
  { c: 'B', poza: 'bucuros', t: 'La început două-trei secunde, numărate în gând. Cu timpul, mai mult. Contează să stai liniștit și drept, nu să te clatini.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cumpăna pe un picior: stăm pe un picior, aplecăm trunchiul înainte și ridicăm celălalt picior întins, înapoi, până când trunchiul și piciorul ajung pe aceeași linie. Brațele stau lateral, ca aripile unui avion.', s: { creta: [], obiecte: [{ k: 'cump', e: '✈️', x: 312, y: 150, m: 110, l: 'cumpăna' }] } },
  { c: 'B', poza: 'arata', t: 'Cumpăna întreagă o facem doar la sală, cu profesorul. Acasă exersăm doar statul într-un picior, lângă un perete, cu o mână sprijinită de el. Privim un punct fix pe podea, puțin în față, și strângem mușchii abdomenului.' },
  { c: 'B', q: { text: 'Cum arată cumpăna pe un picior?', var: ['ca un avion', 'ca o minge', 'ca un arc'], corect: 'ca un avion', bine: 'Bravo! Trunchiul și piciorul ridicat fac o linie, iar brațele sunt aripile.', rau: 'La cumpănă, trunchiul și piciorul întins înapoi fac o linie, iar brațele stau lateral, ca la un avion.' } },
  { c: 'B', poza: 'arata', t: 'Semisfoara: pe saltea, un picior e întins înainte, iar celălalt e îndoit înapoi. Coborâm încet, cu palmele pe saltea, de o parte și de alta, doar până unde nu doare.', s: { obiecte: [{ k: 'semi', e: '🧘', x: 312, y: 150, m: 110, l: 'semisfoara' }] } },
  { c: 'B', poza: 'arata', t: 'Întinderea se face lent, fără arcuiri și fără ca un coleg să ne apese. Mușchii se lungesc puțin câte puțin, de la o oră la alta.' },
  { c: 'B', q: { text: 'Cum coborâm în semisfoară?', var: ['încet, până nu doare', 'repede, cu arcuiri', 'cu apăsare'], corect: 'încet, până nu doare', bine: 'Corect! Lent și fără durere.', rau: 'Coborâm încet, doar până unde nu doare. Nimeni nu ne apasă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Podul de jos: din culcat pe spate, cu genunchii îndoiți, punem palmele lângă urechi, cu degetele spre umeri. Împingem în palme și în tălpi și ridicăm bazinul și spatele, ca un arc.', s: { obiecte: POD } },
  { c: 'B', poza: 'arata', t: 'Anul acesta încercăm să întindem mai mult brațele, iar capul stă între ele. Profesorul ne sprijină de spate. Coborâm încet, cu bărbia în piept, întâi pe omoplați, apoi pe tot spatele.' },
  { c: 'B', q: { text: 'Unde punem palmele la podul de jos?', var: ['lângă urechi', 'pe burtă', 'pe genunchi'], corect: 'lângă urechi', bine: 'Bravo! Lângă urechi, cu degetele spre umeri.', rau: 'Palmele stau lângă urechi, cu degetele spre umeri.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Stând pe omoplați, adică lumânarea: din culcat pe spate, ridicăm picioarele întinse și bazinul spre tavan. Sprijinim spatele cu palmele, iar coatele stau pe saltea.', s: { obiecte: [{ k: 'lum', e: '🕯️', x: 312, y: 150, m: 110, l: 'lumânarea' }] } },
  { c: 'B', poza: 'arata', t: 'Greutatea stă pe omoplați, nu pe gât sau pe cap. Privim spre picioare și nu întoarcem capul într-o parte cât timp stăm sus. Coborâm rulând încet pe spate.' },
  { c: 'C', poza: 'gandeste', t: 'De ce nu am voie să întorc capul?' },
  { c: 'B', poza: 'arata', t: 'Pentru că atunci gâtul se răsucește sub greutatea corpului și se poate răni. Capul stă drept, privirea spre genunchi. Asta e regula cea mai importantă a lumânării.' },
  { c: 'B', q: { text: 'Pe ce stă greutatea la lumânare?', var: ['pe omoplați', 'pe cap', 'pe gât'], corect: 'pe omoplați', bine: 'Corect! Pe omoplați, iar capul stă drept.', rau: 'Greutatea stă pe omoplați, niciodată pe cap sau pe gât.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: elementele statice le ținem câteva secunde, pe saltea, după încălzire. La cumpănă facem un avion, la semisfoară coborâm fără durere, la pod împingem în palme, iar la lumânare capul stă drept.', s: { obiecte: [], card: { titlu: '⭐ Acrobatica, elemente statice', randuri: ['Doar pe saltea, după încălzire', 'Cumpăna: trunchi și picior în linie', 'Semisfoara: încet, fără durere', 'Podul: palmele lângă urechi', 'Lumânarea: pe omoplați, capul drept'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Elementele statice le ținem câteva secunde, pe saltea. La lumânare greutatea stă pe omoplați și capul drept, la pod palmele stau lângă urechi, iar la semisfoară coborâm încet, fără durere.' });
  return [
    e('Un element pe care îl ținem nemișcat câteva secunde este...', null, 'static', ['dinamic', 'rapid']),
    e('🕯️ Stând pe omoplați se mai numește...', 'Cum se mai numește elementul stând pe omoplați?', 'lumânarea', ['podul', 'cumpăna']),
    e('La lumânare, capul stă...', null, 'drept', ['întors într-o parte', 'pe spate']),
    e('Acasă exersăm echilibrul...', null, 'lângă perete', ['pe pat', 'pe masă']),
    e('La semisfoară coborâm până unde...', null, 'nu doare', ['ne apasă colegul', 'atingem tavanul']),
    e('La podul de jos, degetele de la mâini privesc spre...', null, 'umeri', ['picioare', 'tavan']),
  ];
}
