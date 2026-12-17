// Educație fizică, clasa a II-a: Igiena după efort (mâini, față, tricou uscat, unghii scurte) și ajutorul reciproc
// în exerciții: îl sprijinim pe colegul care învață, doar la cererea profesorului, cu grijă și cu vorbe bune. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-igiena-ajutor', titlu: 'Igiena în sport și ajutorul dat colegului', icon: '🧼', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['2-educatie-fizica-igiena-ajutor-reciproc'] };
export const CAPITOLE = ['Pornim', 'Curați după efort', 'Ajutorul la exerciții', 'Vorbe care ajută', 'Regula'];

const CURAT = rand([['sapun', '🧼', 'mâinile'], ['fata', '💦', 'fața'], ['tricou', '👕', 'tricou uscat']], 170, { m: 90 });
const AJUTOR = coloanaCuv([['a1', 'Pe bancă: merg alături, îi țin mâna'], ['a2', 'La abdomene: îi țin gleznele'], ['a3', 'Număr repetările cu voce tare']], 110, { m: 23 }, 80);
const VORBE = coloanaCuv([['v1', '„Bravo, ți-a ieșit!”'], ['v2', '„Mai încearcă, ești aproape!”'], ['v3', '„Vrei să te ajut?”']], 110, { m: 26, bg: '#bbf7d0' }, 80);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut ne-am pregătit sacul de sport. Azi aflăm ce facem după efort, ca să fim curați, și cum ajutăm un coleg care învață un exercițiu nou.', s: { obiecte: [{ k: 'd', e: '🤝', x: 312, y: 160, m: 130 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'După sport, corpul e transpirat. Ne spălăm pe mâini și pe față și schimbăm tricoul ud cu unul uscat.', s: { obiecte: CURAT } },
  { c: 'B', poza: 'arata', t: 'Tricoul ud ne poate răci, mai ales afară, când bate vântul. Acasă, la sfârșitul zilei, facem duș.', s: { obiecte: cu(CURAT, 'tricou', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce facem cu tricoul ud după sport?', var: ['îl schimbăm', 'îl ținem pe noi', 'îl dăm unui coleg'], corect: 'îl schimbăm', bine: 'Corect! Un tricou uscat ne ferește de răceală.', rau: 'Tricoul ud îl schimbăm cu unul uscat, ca să nu răcim.' } },
  { c: 'B', poza: 'arata', t: 'Și unghiile contează: le ținem scurte și curate. O unghie lungă poate zgâria un coleg în joacă.', s: { obiecte: [{ k: 'unghii', e: '✂️', l: 'unghii scurte și curate', x: 312, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'De ce ținem unghiile scurte la sport?', var: ['să nu zgâriem', 'să alergăm repede', 'să sărim sus'], corect: 'să nu zgâriem', bine: 'Bravo! Așa nu rănim pe nimeni în joacă.', rau: 'Unghiile scurte nu zgârie colegii în timpul jocului.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori, profesorul ne cere să ajutăm un coleg la un exercițiu. Ajutăm doar atunci când ne cere profesorul și doar cum ne arată el.', s: { obiecte: AJUTOR } },
  { c: 'B', poza: 'arata', t: 'La mersul pe banca de gimnastică, mergem pe lângă bancă și îi ținem colegului mâna, ușor. La abdomene, îi ținem gleznele lipite de podea.', s: { obiecte: cu(AJUTOR, ['a1', 'a2'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă îl împing puțin, ca să meargă mai repede?' },
  { c: 'B', poza: 'bucuros', t: 'Nu! Nu împingem și nu tragem niciodată. Colegul merge în ritmul lui, iar noi doar îl sprijinim.' },
  { c: 'B', q: { text: 'Când ajutăm un coleg la un exercițiu?', var: ['când cere profesorul', 'oricând vrem', 'când nu vede nimeni'], corect: 'când cere profesorul', bine: 'Corect! Și doar cum ne arată profesorul.', rau: 'Ajutăm doar când ne cere profesorul și cum ne arată el.' } },
  { c: 'B', poza: 'arata', t: 'La exercițiile grele, ca rostogolirea, sprijinul îl dă profesorul. Noi ținem saltelele drepte și așteptăm la rând.', s: { obiecte: rand([['prof', '🧑‍🏫', 'sprijină profesorul'], ['saltea', '🟦', 'noi ținem saltelele']], 170, { m: 100 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ajutăm și cu vorba bună. Îi spunem colegului ce i-a ieșit bine și îl încurajăm să mai încerce.', s: { obiecte: VORBE } },
  { c: 'B', poza: 'arata', t: 'Nu râdem când greșește. Toți am greșit când am învățat ceva nou.', s: { obiecte: cu(VORBE, 'v2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Când învăț și eu un exercițiu nou, mă bucur dacă un coleg mă încurajează!' },
  { c: 'B', q: { text: 'Colegul greșește exercițiul. Ce facem?', var: ['îl încurajăm', 'râdem de el', 'îl împingem'], corect: 'îl încurajăm', bine: 'Bravo! O vorbă bună îl ajută să reușească.', rau: 'Nu râdem. Îl încurajăm să mai încerce.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: după sport ne spălăm și ne schimbăm, iar pe coleg îl ajutăm doar când ne cere profesorul, cu grijă și cu vorbe bune.', s: { obiecte: [], card: { titlu: '⭐ Curați și de ajutor', randuri: ['Mă spăl, îmi schimb tricoul ud', 'Unghiile scurte și curate', 'Ajut doar la cererea profesorului'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'După sport ne spălăm pe mâini și pe față și schimbăm tricoul ud. Îl ajutăm pe coleg doar când ne cere profesorul, fără să împingem, și îl încurajăm.' });
  return [
    e('🧼 După ora de sport ne spălăm pe...', 'După ora de sport, pe ce ne spălăm?', 'mâini și față', ['pantofi', 'minge']),
    e('Tricoul ud de transpirație îl...', null, 'schimbăm', ['păstrăm', 'împrumutăm']),
    e('La sport, unghiile sunt...', null, 'scurte și curate', ['lungi', 'vopsite']),
    e('La abdomene, colegului îi ținem...', null, 'gleznele', ['urechile', 'mâinile']),
    e('La rostogolire, sprijinul îl dă...', null, 'profesorul', ['colegul de bancă', 'nimeni']),
    e('💬 Colegul a reușit exercițiul. Îi spunem...', 'Colegul a reușit exercițiul. Ce îi spunem?', 'bravo', ['ce greu', 'mai bine nu']),
  ];
}
