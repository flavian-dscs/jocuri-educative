// Opțional „Comunicare relațională”, clasa a IV-a: Cum mă poziționez într-un conflict în care sunt implicat
// (receptor-actor) și într-un conflict pe care îl văd ca observator (observator-receptor);
// gestionarea unui conflict în care elevul e implicat. Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-comunicare-conflictul', titlu: 'Într-un conflict: când sunt implicat și când sunt observator', icon: '🌩️', clasa: 4, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-comunicare-relationala-conflictul'] };
export const CAPITOLE = ['Pornim', 'Sunt implicat', 'Rezolvăm', 'Sunt observator', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const CLIPA = rand([['rec', '📥', 'receptor: primesc'], ['stop', '⏸️', 'clipa de ales'], ['act', '🎬', 'actor: aleg ce fac']], 150, { m: 90 });
const PASII = coloanaCuv([['g1', '1. Mă calmez'], ['g2', '2. Spun ce s-a întâmplat și ce simt'], ['g3', '3. Ascult și partea celuilalt'], ['g4', '4. Căutăm împreună o soluție']], 70, { m: 24, bg: '#bfdbfe' }, 72);
const OBS = [
  et('nu1', '🚫 nu râd, nu ațâț', 170, 90, '#fecdd3', 20),
  et('nu2', '🚫 nu filmez, nu bârfesc', 454, 90, '#fecdd3', 20),
  et('da1', '✅ Hai să ne liniștim!', 170, 220, '#bbf7d0', 22),
  et('da2', '✅ chem un adult', 454, 220, '#bbf7d0', 22),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Conflictele apar oriunde sunt oameni, pentru că vrem lucruri diferite. Nu sunt o rușine. Important este cum ne poziționăm în ele.', s: { obiecte: [{ k: 'n', e: '🌩️', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ieri, Vlad s-a așezat pe locul meu la masă și ne-am certat urât.' },
  { c: 'B', poza: 'arata', t: 'Azi vedem două situații: când conflictul mă privește direct și când doar privesc din afară, ca observator. Fiecare cere o altă poziție.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când conflictul mă privește direct, întâi sunt receptor: primesc vorba sau fapta celuilalt. Apoi devin actor: aleg ce fac. Între cele două există o clipă în care pot alege.', s: { obiecte: CLIPA } },
  { c: 'B', poza: 'arata', t: 'În clipa aceea, mă opresc. Respir adânc de trei ori. Nu răspund la jignire cu jignire și nu împing. Așa nu las furia să aleagă în locul meu.', s: { obiecte: cu(CLIPA, 'stop', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg te-a îmbrâncit din greșeală la coadă. Ce faci întâi?', var: ['mă opresc și respir', 'îl împing și eu', 'țip la el'], corect: 'mă opresc și respir', bine: 'Corect! O clipă de oprire te ajută să alegi bine.', rau: 'Dacă răspund imediat cu furie, conflictul crește. Întâi mă opresc și respir.' }, s: { obiecte: CLIPA } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă eu am dreptate?' },
  { c: 'B', poza: 'arata', t: 'Chiar și atunci, vorbesc despre mine și nu-l atac pe el. Spun: M-am supărat când te-ai așezat pe locul meu. Nu spun: Ești un obraznic!', s: { obiecte: [et('eu', '✅ M-am supărat când te-ai așezat pe locul meu.', 312, 110, '#bbf7d0', 20), et('tu', '🚫 Ești un obraznic!', 312, 230, '#fecdd3', 24)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să rezolvăm un conflict, avem patru pași. Mă calmez. Spun ce s-a întâmplat și ce simt. Ascult și partea celuilalt. Căutăm împreună o soluție.', s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Ascultarea e grea, dar schimbă totul. Poate Vlad nu știa că locul era ocupat. Când îi înțelegem partea, cearta se micșorează.', s: { obiecte: cu(PASII, 'g3', { lumina: true }) } },
  { c: 'B', q: { text: 'Care propoziție te ajută să rezolvi conflictul?', var: ['M-am supărat când ai luat locul. Hai să găsim o soluție.', 'Tu strici mereu totul!', 'Nu mai vorbesc cu tine niciodată.'], corect: 'M-am supărat când ai luat locul. Hai să găsim o soluție.', bine: 'Bravo! Ai spus ce simți și ai deschis drumul spre o soluție.', rau: 'Acuzele și amenințările măresc cearta. Spun ce simt și propun să căutăm o soluție.' }, s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Soluția trebuie să fie bună pentru amândoi. De exemplu: azi stai tu aici, mâine stau eu. Sau ne mutăm amândoi la masa de lângă fereastră.', s: { obiecte: cu(PASII, 'g4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă nu reușiți singuri, sau dacă cineva te lovește ori te amenință, ceri ajutorul unui adult: învățătoarea, profesorul de serviciu, părinții. Nu e pârâre, e grijă.', s: { obiecte: [{ k: 'ad', e: '🧑‍🏫', l: 'un adult de încredere', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'Cearta nu se oprește, iar colegul începe să te amenințe. Ce faci?', var: ['cer ajutorul unui adult', 'îl amenint și eu', 'rămân și mă cert mai tare'], corect: 'cer ajutorul unui adult', bine: 'Perfect! Când e prea greu sau periculos, cerem ajutorul unui adult.', rau: 'Amenințările sunt un semn că avem nevoie de ajutor. Mergem la un adult de încredere.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, rolul de observator. Vezi doi colegi care se ceartă. Tu primești ce vezi: ești observator și receptor în același timp. Și tu poți alege ce faci.', s: { obiecte: [{ k: 'a', e: '🧒', x: 160, y: 120, m: 90 }, { k: 'f', e: '💢', x: 250, y: 120, m: 60 }, { k: 'b', e: '🧒', x: 340, y: 120, m: 90 }, { k: 'o', e: '👀', l: 'observatorul', x: 500, y: 250, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Un observator bun nu pune paie pe foc. Nu râde, nu-i ațâță, nu filmează cu telefonul și nu duce vorba mai departe.', s: { obiecte: cu(OBS, ['nu1', 'nu2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă e în siguranță, poate spune calm: Hai să ne liniștim și să vorbim. Nu trebuie să hotărască el cine are dreptate. Dacă cearta e aprinsă, cheamă imediat un adult.', s: { obiecte: cu(OBS, ['da1', 'da2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Doi colegi se ceartă în curte. Ce face un observator bun?', var: ['cheamă un adult sau îi ajută să se calmeze', 'filmează cearta', 'strigă și râde'], corect: 'cheamă un adult sau îi ajută să se calmeze', bine: 'Minunat! Observatorul bun liniștește sau cere ajutor.', rau: 'Râsul și filmatul măresc cearta. Observatorul bun îi ajută să se calmeze sau cheamă un adult.' }, s: { obiecte: OBS } },
  { c: 'C', poza: 'gandeste', t: 'Și după aceea? Pot să-l ajut pe cel care a rămas supărat?' },
  { c: 'B', poza: 'arata', t: 'Sigur! Te poți apropia și îl poți întreba: Ești bine? Vrei să stăm împreună? Uneori, un observator atent ajută mai mult decât crede.' },
  { c: 'B', q: { text: 'Care este o greșeală a observatorului?', var: ['duce vorba mai departe', 'cheamă un adult', 'întreabă dacă e bine'], corect: 'duce vorba mai departe', bine: 'Corect! Vorba dusă mai departe face conflictul mai mare.', rau: 'A chema un adult și a întreba dacă e bine sunt fapte bune. Greșeala este să duci vorba mai departe.' }, s: { obiecte: OBS } },
  { c: 'B', poza: 'arata', t: 'Activitate: gândește-te la o neînțelegere pe care ai avut-o. Scrie ce s-a întâmplat, ce ai simțit, ce ar fi putut simți celălalt și o soluție bună pentru amândoi.', s: { obiecte: PASII } },
  { c: 'C', poza: 'bucuros', t: 'Mâine îi spun lui Vlad: Hai să stăm pe rând pe locul de lângă fereastră!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: în conflict mă opresc, vorbesc despre mine și caut o soluție. Ca observator, nu ațâț și ajut.', s: { obiecte: [], card: { titlu: '⭐ Într-un conflict', randuri: ['⏸️ Mă opresc și respir', '🗣️ Vorbesc despre mine și ascult', '🤝 Căutăm o soluție bună pentru amândoi', '👀 Ca observator: nu ațâț, liniștesc sau chem un adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Mă opresc, spun ce simt, ascult, căutăm o soluție. Ca observator nu ațâț, liniștesc sau chem un adult.' });
  return [
    e('Un conflict apare când...', 'vrem lucruri diferite', ['toți sunt de acord', 'dormim']),
    e('În conflict, primul pas este să...', 'mă calmez', ['țip', 'mă răzbun']),
    e('Care propoziție vorbește despre mine?', 'M-am supărat când...', ['Ești un obraznic!', 'Tu ești de vină!']),
    e('O soluție bună este...', 'bună pentru amândoi', ['bună doar pentru mine', 'o pedeapsă']),
    e('Cineva te amenință. Ce faci?', 'cer ajutorul unui adult', ['îl amenint și eu', 'tac']),
    e('Observatorul bun...', 'nu ațâță și cere ajutor', ['filmează', 'râde']),
    e('A cere ajutorul unui adult înseamnă...', 'grijă', ['pârâre', 'lașitate']),
    e('După ceartă, ce poate face observatorul?', 'întreabă: Ești bine?', ['râde de cel supărat', 'duce vorba']),
    e('Între a primi și a răspunde, eu...', 'am o clipă în care aleg', ['nu pot alege nimic', 'răspund imediat cu furie']),
  ];
}
