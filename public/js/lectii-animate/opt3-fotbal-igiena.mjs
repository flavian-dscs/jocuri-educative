// Ora de fotbal (opțional), clasa a III-a: protecția individuală și igiena. Echipamentul de fotbal (tricou, șort,
// jambiere sub ciorapi, încălțăminte potrivită terenului), curat și păstrat separat; înainte de oră (masa cu cel puțin
// o oră înainte, unghiile tăiate, părul prins, fără bijuterii, ceas sau gumă), în timpul orei (apă din sticla proprie,
// în pauze; batista; nu scuipăm), după oră (spălatul mâinilor și al feței, tricoul uscat, echipamentul spălat acasă,
// ghetele curățate și uscate). Programa: 3-ora-de-fotbal-igiena. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-fotbal-igiena', titlu: 'Igiena echipamentului: înainte, în timpul și după ora de fotbal', icon: '🧼', clasa: 3, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-ora-de-fotbal-igiena'] };
export const CAPITOLE = ['Pornim', 'Echipamentul', 'Înainte de oră', 'În timpul orei', 'După oră', 'Regula'];

const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('i', '🧼', 'înainte', 140, 160, 90), ob('t', '⚽', 'în timpul', 312, 160, 90), ob('d', '🚿', 'după', 484, 160, 90)];
const ECHIP = [
  ob('tr', '👕', 'tricou', 90, 140, 80), ob('so', '🩳', 'șort', 220, 140, 80), ob('ci', '🧦', 'ciorapi lungi', 350, 140, 80),
  ob('ja', '🛡️', 'jambiere', 480, 140, 80), ob('gh', '👟', 'ghete sau teniși', 200, 290, 80), ob('st', '🧴', 'sticlă de apă', 420, 290, 80),
];
const INAINTE = coloanaCuv([['i1', '🍽️ mănânc cu cel puțin o oră înainte'], ['i2', '✂️ unghiile tăiate scurt'], ['i3', '🎀 părul lung, prins'], ['i4', '💍 fără bijuterii, ceas sau gumă de mestecat'], ['i5', '👟 șireturile legate bine']], 60, { m: 20, bg: '#e0f2fe' }, 62);
const TIMPUL = coloanaCuv([['t1', '💧 beau apă în pauze, din sticla mea'], ['t2', '🚫 nu împart sticla cu alții'], ['t3', '🤧 strănut în cot sau în batistă'], ['t4', '🚫 nu scuip pe teren']], 80, { m: 21, bg: '#dcfce7' }, 68);
const DUPA = coloanaCuv([['d1', '🧼 mă spăl pe mâini și pe față'], ['d2', '👕 schimb tricoul transpirat cu unul uscat'], ['d3', '🧥 mă îmbrac după vreme'], ['d4', '🧺 acasă: echipamentul la spălat'], ['d5', '👟 ghetele curățate și puse la uscat']], 60, { m: 20, bg: '#fef9c3' }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un fotbalist adevărat are grijă de echipamentul lui și de curățenie. Azi vedem ce facem înainte, în timpul și după ora de fotbal.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Igiena la fotbal? Doar ne murdărim oricum!' },
  { c: 'B', poza: 'bucuros', t: 'Da, transpirăm și ne murdărim, de aceea e și mai important să ne spălăm și să ne schimbăm. Așa nu ne îmbolnăvim și nu mirosim urât.' },

  // Echipamentul
  { cap: 1, c: 'B', poza: 'arata', t: 'Echipamentul de fotbal: un tricou, un șort, ciorapi lungi, jambiere și încălțăminte de sport. La sală purtăm teniși cu talpă care nu alunecă, iar pe iarbă, ghete de fotbal.', s: { obiecte: ECHIP } },
  { c: 'B', poza: 'arata', t: 'Jambierele sunt apărători pentru gambe. Le punem sub ciorapi și ne apără picioarele când primim o lovitură. Echipamentul îl ținem într-o geantă separată, nu amestecat cu hainele de școală.', s: { obiecte: cu(ECHIP, ['ja', 'ci'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde punem jambierele?', var: ['sub ciorapi, pe gambe', 'peste genunchi', 'în ghiozdan, nefolosite'], corect: 'sub ciorapi, pe gambe', bine: 'Corect! Ciorapii lungi le țin pe loc.', rau: 'Jambierele apără gamba și se poartă sub ciorapi.' } },
  { c: 'B', q: { text: 'Ce încălțăminte purtăm la ora de fotbal din sală?', var: ['teniși cu talpă care nu alunecă', 'sandale', 'cizme de cauciuc'], corect: 'teniși cu talpă care nu alunecă', bine: 'Bravo! O talpă bună ne ține pe picioare.', rau: 'În sală purtăm teniși de sport, cu talpă care nu alunecă.' } },

  // Înainte de oră
  { cap: 2, c: 'B', poza: 'arata', t: 'Înainte de oră: mâncăm cu cel puțin o oră înainte, nu chiar înainte de joc, ca să nu ne doară burta. Unghiile sunt tăiate scurt, iar părul lung este prins.', s: { obiecte: INAINTE } },
  { c: 'B', poza: 'arata', t: 'Scoatem cerceii, inelele, brățările și ceasul, și nu jucăm cu gumă de mestecat în gură. Ne putem lovi sau putem lovi un coleg cu ele. Legăm bine șireturile, ca să nu ne împiedicăm.', s: { obiecte: cu(INAINTE, ['i4', 'i5'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce scoatem bijuteriile înainte de fotbal?', var: ['ca să nu ne lovim cu ele', 'ca să alergăm mai repede', 'pentru că sunt grele'], corect: 'ca să nu ne lovim cu ele', bine: 'Corect! Un inel sau un cercel ne poate răni pe noi sau pe un coleg.', rau: 'Bijuteriile și ceasul ne pot lovi pe noi sau pe colegi. Le lăsăm deoparte.' } },
  { c: 'B', q: { text: 'Când e bine să mâncăm înainte de ora de fotbal?', var: ['cu cel puțin o oră înainte', 'chiar înainte de joc', 'în timpul jocului'], corect: 'cu cel puțin o oră înainte', bine: 'Bravo! Așa burta e liniștită când alergăm.', rau: 'Dacă alergăm imediat după masă, ne poate durea burta. Mâncăm cu cel puțin o oră înainte.' } },

  // În timpul orei
  { cap: 3, c: 'B', poza: 'arata', t: 'În timpul orei transpirăm și pierdem apă. Bem câteva înghițituri în pauze, din sticla noastră. Sticla nu o împărțim cu colegii: așa nu ne dăm microbii unii altora.', s: { obiecte: TIMPUL } },
  { c: 'B', poza: 'arata', t: 'Dacă strănutăm sau tușim, o facem în cot sau într-o batistă. Nu scuipăm pe teren: colegii se pot așeza sau pot cădea acolo.', s: { obiecte: cu(TIMPUL, ['t3', 't4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul îți cere sticla ta de apă. Ce e mai igienic?', var: ['fiecare bea din sticla lui', 'bem amândoi din aceeași sticlă', 'nu bem deloc apă'], corect: 'fiecare bea din sticla lui', bine: 'Corect! Îl poți ajuta să ceară un pahar sau să-și umple sticla.', rau: 'Din aceeași sticlă trec microbii. Fiecare bea din sticla lui.' } },

  // După oră
  { cap: 4, c: 'B', poza: 'arata', t: 'După oră ne spălăm pe mâini și pe față cu apă și săpun. Schimbăm tricoul transpirat cu unul uscat și ne îmbrăcăm după vreme, ca să nu răcim.', s: { obiecte: DUPA } },
  { c: 'B', poza: 'arata', t: 'Acasă, echipamentul merge la spălat după fiecare oră. Ghetele le curățăm de pământ și le punem la uscat, cu șireturile desfăcute. Ciorapii îi schimbăm de fiecare dată.', s: { obiecte: cu(DUPA, ['d4', 'd5'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă tricoul pare curat, îl pot purta și data viitoare?' },
  { c: 'B', poza: 'bucuros', t: 'Nu. Transpirația rămâne în țesătură, chiar dacă nu se vede. Tricoul purtat la sport se spală după fiecare oră.' },
  { c: 'B', q: { text: 'Ce faci cu tricoul transpirat după oră?', var: ['îl schimb cu unul uscat', 'îl țin pe mine toată ziua', 'îl pun direct în bancă'], corect: 'îl schimb cu unul uscat', bine: 'Bravo! Iar acasă, tricoul transpirat merge la spălat.', rau: 'Cu tricoul ud putem răci. Îl schimbăm cu unul uscat.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile de igienă ale fotbalistului.', s: { obiecte: [], card: { titlu: '⭐ Igiena la fotbal', randuri: ['Echipament curat, păstrat separat; jambiere sub ciorapi', 'Înainte: masa cu o oră înainte, unghii tăiate, fără bijuterii', 'În timpul: apă din sticla mea, strănut în cot', 'După: mă spăl, schimb tricoul, mă îmbrac după vreme', 'Acasă: echipamentul la spălat, ghetele la uscat'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Echipamentul e curat și separat. Înainte de oră scoatem bijuteriile și tăiem unghiile; în timpul orei bem apă din sticla noastră; după oră ne spălăm și schimbăm tricoul.' });
  return [
    e('Jambierele apără...', null, 'gambele', ['urechile', 'coatele']),
    e('Părul lung, la fotbal, îl purtăm...', null, 'prins', ['desfăcut peste ochi', 'ud']),
    e('Strănutăm...', null, 'în cot sau în batistă', ['spre colegi', 'în palmă, apoi dăm mâna']),
    e('Echipamentul de sport se spală...', null, 'după fiecare oră', ['o dată pe an', 'niciodată']),
    e('Ghetele murdare le punem la uscat cu șireturile...', null, 'desfăcute', ['legate strâns', 'tăiate']),
    e('Guma de mestecat, în timpul jocului...', null, 'nu o ținem în gură', ['o ținem în gură', 'o dăm colegului']),
  ];
}
