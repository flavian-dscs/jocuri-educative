// Joc și mișcare, clasa a III-a: rolurile din jocul pe echipe (starterul, arbitrul, căpitanul), regulile echipei,
// cum primim victoria și înfrângerea și cum învățăm după joc. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-joc-roluri-victorie', titlu: 'Căpitan, arbitru, starter: câștigăm și pierdem frumos', icon: '🏅', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-joc-miscare-roluri-victorie-infrangere'] };
export const CAPITOLE = ['Pornim', 'Starter și arbitru', 'Căpitanul și regulile', 'Câștig sau pierd', 'Regula'];

const ROLURI = rand([['st', '🏁', 'starterul'], ['arb', '⚖️', 'arbitrul'], ['cap', '🎽', 'căpitanul']], 160, { m: 100 });
const COMENZI = coloanaCuv([['k1', 'Pe locuri!'], ['k2', 'Atenție!'], ['k3', 'Start!']], 110, { m: 30 }, 80);
const REGULI = coloanaCuv([['r1', 'Jucăm cinstit'], ['r2', 'Pasăm tuturor'], ['r3', 'Ne încurajăm'], ['r4', 'Respectăm arbitrul']], 70, { m: 24, bg: '#fef3c7' }, 75);
const DUPA = coloanaCuv([['d1', 'Ce a mers bine?'], ['d2', 'Ce facem mai bine data viitoare?']], 140, { m: 26 }, 90);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Într-un joc pe echipe, fiecare are un rol. Azi aflăm ce fac starterul, arbitrul și căpitanul și cum primim victoria și înfrângerea.', s: { obiecte: ROLURI } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Starterul pornește întrecerea. Dă comenzile tare și clar: Pe locuri! Atenție! Start! Între ele lasă o mică pauză, mereu la fel.', s: { obiecte: COMENZI } },
  { c: 'B', poza: 'arata', t: 'Dacă un concurent pornește înainte de Start!, e start greșit. Starterul oprește întrecerea și o reluăm de la început. Starterul nu aleargă și nu ține cu nimeni.', s: { obiecte: cu(COMENZI, 'k3', { lumina: true }) } },
  { c: 'B', q: { text: 'Un copil a pornit înainte de comanda Start. Ce face starterul?', var: ['reia startul', 'lasă cursa să continue', 'îl ceartă'], corect: 'reia startul', bine: 'Corect! Startul se reia, ca toți să plece deodată.', rau: 'La start greșit, starterul oprește și reia startul.' } },
  { c: 'B', poza: 'arata', t: 'Arbitrul veghează ca regulile să fie respectate. Fluieră când cineva greșește, numără punctele și anunță rezultatul. Decizia lui o respectăm, chiar dacă nu ne place.', s: { obiecte: cu(ROLURI, 'arb', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă arbitrul e chiar colegul meu de echipă?' },
  { c: 'B', poza: 'bucuros', t: 'Atunci e cu atât mai important să fie corect, ca un judecător. Rolurile se schimbă de la un joc la altul, ca fiecare să fie, pe rând, și arbitru, și jucător.' },
  { c: 'B', q: { text: 'Nu ești de acord cu decizia arbitrului. Ce faci?', var: ['o respect', 'mă cert cu el', 'părăsesc jocul'], corect: 'o respect', bine: 'Bravo! Fără respect pentru arbitru, jocul nu mai merge.', rau: 'Decizia arbitrului o respectăm, chiar dacă nu ne place.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Căpitanul vorbește în numele echipei. La începutul jocului, căpitanii își strâng mâna, iar arbitrul aruncă o monedă. Cine ghicește fața monedei alege terenul sau mingea.', s: { obiecte: [{ k: 'c1', e: '🧒', m: 90, x: 200, y: 180 }, { k: 'mon', e: '🪙', m: 70, x: 312, y: 110 }, { k: 'c2', e: '👧', m: 90, x: 424, y: 180 }] } },
  { c: 'B', poza: 'arata', t: 'Căpitanul îi organizează pe colegi, îi încurajează și vorbește politicos cu arbitrul. Nu e un șef care poruncește, ci cel care ajută echipa să lucreze împreună.', s: { obiecte: cu(ROLURI, 'cap', { lumina: true }) } },
  { c: 'B', q: { text: 'Cine vorbește cu arbitrul în numele echipei?', var: ['căpitanul', 'toți deodată', 'nimeni'], corect: 'căpitanul', bine: 'Corect! Și vorbește politicos.', rau: 'Căpitanul vorbește cu arbitrul în numele echipei.' } },
  { c: 'B', poza: 'arata', t: 'Fiecare echipă își poate scrie regulile pe un afiș: jucăm cinstit, pasăm tuturor, ne încurajăm, respectăm arbitrul. Le semnează toți membrii echipei.', s: { obiecte: REGULI } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La final, o echipă câștigă și una pierde. Ambele își strâng mâna și spun: Mulțumim pentru joc! Fără cealaltă echipă, întrecerea nici n-ar fi existat.', s: { obiecte: [{ k: 'mana', e: '🤝', m: 130, x: 312, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Când câștigăm, ne bucurăm, dar nu râdem de ceilalți. Un câștigător bun le spune adversarilor: Ați jucat bine!' },
  { c: 'C', poza: 'gandeste', t: 'Iar când pierdem, mi-e greu. Cum trec peste asta?' },
  { c: 'B', poza: 'bucuros', t: 'După joc, echipa se adună. Fiecare spune un lucru care a mers bine și unul pe care îl putem face mai bine data viitoare. Așa o înfrângere devine o lecție.', s: { obiecte: DUPA } },
  { c: 'B', q: { text: 'Echipa ta a pierdut. Ce face un sportiv bun?', var: ['felicită și învață', 'dă vina pe arbitru', 'nu mai joacă'], corect: 'felicită și învață', bine: 'Bravo! Felicită învingătorii și caută ce poate face mai bine.', rau: 'Un sportiv bun îi felicită pe învingători și învață din înfrângere.' } },
  { c: 'B', q: { text: 'Echipa ta a câștigat. Ce le spui adversarilor?', var: ['Ați jucat bine!', 'Ați pierdut!', 'Nu știți să jucați!'], corect: 'Ați jucat bine!', bine: 'Corect! Asta e o victorie frumoasă.', rau: 'Un câștigător bun le spune adversarilor: Ați jucat bine!' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: starterul pornește corect întrecerea, arbitrul aplică regulile, căpitanul ajută echipa, iar la final, fie că am câștigat, fie că am pierdut, ne strângem mâna.', s: { obiecte: [], card: { titlu: '⭐ Roluri și spirit sportiv', randuri: ['Starterul: Pe locuri! Atenție! Start!', 'Arbitrul e corect, decizia lui se respectă', 'Căpitanul ajută echipa și vorbește politicos', 'Câștig sau pierd: dau mâna și învăț'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Starterul dă comenzile Pe locuri, Atenție, Start și reia startul greșit. Arbitrul aplică regulile, iar decizia lui o respectăm. Căpitanul vorbește în numele echipei. La final ne strângem mâna și învățăm din joc.' });
  return [
    e('Comenzile starterului sunt: Pe locuri! Atenție!...', null, 'Start!', ['Stop!', 'Gol!']),
    e('Plecarea înainte de comandă se numește...', null, 'start greșit', ['victorie', 'pauză']),
    e('Decizia arbitrului...', null, 'o respectăm', ['o ignorăm', 'o huiduim']),
    e('🪙 Prin aruncarea monedei, căpitanii aleg...', 'Prin aruncarea monedei, ce aleg căpitanii?', 'terenul sau mingea', ['arbitrul', 'câștigătorul']),
    e('Un câștigător bun le spune adversarilor...', null, 'Ați jucat bine!', ['Ați pierdut!', 'Sunteți slabi!']),
    e('După o înfrângere, echipa caută...', null, 'ce poate face mai bine', ['un vinovat', 'alt sport']),
  ];
}
