// Educație fizică, clasa a IV-a: Pe rând conducător și coechipier. Rolurile de conducere (căpitanul echipei,
// conducătorul încălzirii, responsabilul cu materialele, arbitrul) și de subordonare (coechipierul, componentul grupei,
// jucătorul de rezervă) într-o competiție; atribuțiile căpitanului înainte, în timpul și după meci; respectarea
// deciziilor; rotația rolurilor și lucrul în grup. Programa: 4-educatie-fizica-roluri-conducere-subordonare. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-roluri-conducere-subordonare', titlu: 'Pe rând conducător și coechipier', icon: '🎽', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-roluri-conducere-subordonare'] };
export const CAPITOLE = ['Pornim', 'Roluri de conducere', 'Roluri de subordonare', 'Pe rând, în echipă', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const DOUA = [
  et('tc', 'Roluri de conducere', 165, 60, '#fde68a', 22),
  ...coloanaCuv([['c1', '🧢 căpitanul echipei'], ['c2', '📣 conducătorul încălzirii'], ['c3', '⚽ responsabil materiale'], ['c4', '🧑‍⚖️ arbitrul']], 130, { m: 19, bg: '#fef9c3' }, 62, 165),
  et('ts', 'Roluri de subordonare', 460, 60, '#bfdbfe', 22),
  ...coloanaCuv([['s1', '🤝 coechipierul'], ['s2', '🧍 componentul grupei'], ['s3', '🪑 jucătorul de rezervă']], 130, { m: 19, bg: '#e0f2fe' }, 62, 460),
];
const CAPITAN = [
  { k: 'cap', e: '🧢', m: 80, x: 312, y: 60 },
  ...coloanaCuv([['m1', 'Înainte: împarte posturile cu echipa'], ['m2', 'În joc: încurajează, vorbește cu arbitrul'], ['m3', 'După: conduce salutul cu adversarii']], 160, { m: 21, bg: '#fef9c3' }, 70),
];
const ROTATIE = rand([['r1', '🧢', 'azi: căpitan'], ['r2', '🪑', 'apoi: rezervă'], ['r3', '🧑‍⚖️', 'apoi: arbitru'], ['r4', '🤝', 'apoi: coechipier']], 130, { m: 70, cls: 'ingust' });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja ce fac căpitanul, starterul, arbitrul și conducătorul încălzirii. Azi aflăm ce face fiecare rol într-o întrecere adevărată, cum respectăm deciziile și cum ne schimbăm rolurile pe rând.', s: { obiecte: DOUA } },
  { c: 'C', poza: 'gandeste', t: 'Eu aș vrea să fiu mereu căpitan!' },
  { c: 'B', poza: 'arata', t: 'Și atunci cine joacă? O echipă are nevoie și de cei care conduc, și de cei care execută. La ora de sport, fiecare trece pe rând prin toate rolurile.' },

  // Roluri de conducere
  { cap: 1, c: 'B', poza: 'arata', t: 'Rolurile de conducere sunt cele în care organizezi și iei decizii: căpitanul echipei, conducătorul încălzirii, responsabilul cu materialele și arbitrul. Cine are un astfel de rol răspunde pentru ceilalți, nu doar pentru el.', s: { obiecte: cu(DOUA, ['tc', 'c1', 'c2', 'c3', 'c4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Căpitanul are sarcini înainte, în timpul și după meci. Înainte, stabilește împreună cu echipa cine e portar, cine apără și cine atacă. În joc, își încurajează colegii și vorbește politicos cu arbitrul. După meci, conduce salutul cu adversarii.', s: { obiecte: CAPITAN } },
  { c: 'B', q: { text: 'Cine stabilește împreună cu echipa cine apără și cine atacă?', var: ['căpitanul', 'arbitrul', 'spectatorii'], corect: 'căpitanul', bine: 'Corect! Căpitanul împarte posturile, dar ascultă și părerea colegilor.', rau: 'Arbitrul nu ține cu nicio echipă, iar spectatorii doar privesc. Posturile le împarte căpitanul, împreună cu echipa.' } },
  { c: 'B', poza: 'arata', t: 'Arbitrul aplică regulile la fel pentru ambele echipe. Responsabilul cu materialele aduce mingile, jaloanele și tricourile echipelor, le numără și le strânge la final.', s: { obiecte: cu(DOUA, ['c3', 'c4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre aceste roluri este un rol de conducere?', var: ['arbitrul', 'jucătorul de rezervă', 'coechipierul'], corect: 'arbitrul', bine: 'Bravo! Arbitrul ia decizii pentru tot jocul.', rau: 'Coechipierul și rezerva respectă deciziile altora. Arbitrul ia decizii, deci are un rol de conducere.' } },

  // Roluri de subordonare
  { cap: 2, c: 'B', poza: 'arata', t: 'Rolurile de subordonare sunt cele în care respecți deciziile altcuiva: coechipierul, componentul grupei și jucătorul de rezervă. Nu înseamnă că ești mai puțin important. Înseamnă că știi să-ți faci bine partea ta.', s: { obiecte: cu(DOUA, ['ts', 's1', 's2', 's3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Coechipierul joacă pe postul primit și respectă planul echipei. Rezerva stă pe bancă pregătită, urmărește jocul și își încurajează colegii. Când intră pe teren, știe deja ce are de făcut.' },
  { c: 'C', poza: 'gandeste', t: 'Și dacă nu sunt de acord cu decizia căpitanului?' },
  { c: 'B', poza: 'arata', t: 'În timpul jocului, respecți decizia. Îți spui părerea calm, la pauză sau după meci, și explici de ce. Dacă fiecare face ce vrea, echipa se destramă.' },
  { c: 'B', q: { text: 'Căpitanul te-a pus în apărare, dar tu voiai în atac. Ce faci în timpul jocului?', var: ['joc bine în apărare', 'fug în atac', 'nu mai joc'], corect: 'joc bine în apărare', bine: 'Corect! Respecți decizia, iar la pauză poți spune calm ce ți-ai dori.', rau: 'Dacă pleci de pe post, echipa rămâne descoperită. Joci în apărare, iar la pauză îți spui părerea calm.' } },
  { c: 'B', poza: 'arata', t: 'Deciziile arbitrului le respectă toți jucătorii, chiar și căpitanul. Iar la ora de sport, ultimul cuvânt îl are profesorul.' },

  // Pe rând, în echipă
  { cap: 3, c: 'B', poza: 'arata', t: 'Rolurile se schimbă prin rotație. Azi ești căpitan, data viitoare ești rezervă, apoi arbitru. Așa fiecare învață să conducă și să asculte, iar nimeni nu stă mereu pe bancă.', s: { obiecte: ROTATIE } },
  { c: 'B', poza: 'arata', t: 'Ca să lucrăm bine în grup, ne ascultăm pe rând, ne împărțim sarcinile și ne ajutăm. Un conducător bun ascultă toate ideile, apoi hotărăște pentru binele întregii echipe.' },
  { c: 'B', q: { text: 'De ce se schimbă rolurile prin rotație?', var: ['ca toți să învețe să conducă și să asculte', 'ca să conducă mereu aceiași', 'ca să nu mai existe căpitan'], corect: 'ca toți să învețe să conducă și să asculte', bine: 'Bravo! Fiecare încearcă și rolurile de conducere, și pe cele de subordonare.', rau: 'Rotația înseamnă că rolurile trec pe rând de la un copil la altul. Așa toți învață să conducă și să asculte.' } },
  { c: 'C', poza: 'bucuros', t: 'Data viitoare eu sunt căpitan, iar Ana este arbitru!' },
  { c: 'B', poza: 'arata', t: 'Atunci ține minte: un rol de conducere nu e un prilej să le poruncești prietenilor. Ești corect cu toți, chiar și cu cei care data trecută te-au condus pe tine.' },
  { c: 'B', q: { text: 'Ești căpitan și doi colegi vor amândoi să fie portari. Ce faci?', var: ['îi ascult și hotărăsc corect', 'îl aleg pe prietenul meu', 'îi las să se certe'], corect: 'îi ascult și hotărăsc corect', bine: 'Corect! De exemplu, fiecare apără câte o repriză. Așa decizia e dreaptă pentru amândoi.', rau: 'Un căpitan bun nu alege după prietenie și nu lasă cearta să continue. Îi ascultă pe amândoi și hotărăște corect, de exemplu câte o repriză fiecare.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte rolurile și cum le îndeplinim.', s: { obiecte: [], card: { titlu: '⭐ Conducător și coechipier', randuri: ['Conducere: căpitan, conducătorul încălzirii, arbitru', 'Subordonare: coechipier, component al grupei, rezervă', 'Căpitanul: înainte, în joc și după meci', 'Respect decizia; părerea o spun calm, la pauză', 'Rolurile se schimbă prin rotație'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Căpitanul, conducătorul încălzirii, responsabilul cu materialele și arbitrul au roluri de conducere. Coechipierul, componentul grupei și rezerva au roluri de subordonare: respectă deciziile. Rolurile se schimbă prin rotație.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Căpitanul, arbitrul și conducătorul încălzirii au roluri de...', null, 'conducere', ['subordonare']),
    e('Coechipierul și jucătorul de rezervă au roluri de...', null, 'subordonare', ['conducere']),
    e('Cine împarte posturile împreună cu echipa, înainte de meci?', null, 'căpitanul', ['arbitrul', 'un spectator'], 'Înainte de meci, căpitanul stabilește cu echipa cine e portar, cine apără și cine atacă.'),
    e('Nu sunt de acord cu planul căpitanului. În timpul jocului...', null, 'respect planul', ['fac ce vreau', 'mă cert cu el'], 'În joc respectăm decizia. Părerea o spunem calm, la pauză sau după meci.'),
    e('Deciziile arbitrului le respectă...', null, 'toți jucătorii, și căpitanul', ['doar rezervele', 'cine vrea'], 'Deciziile arbitrului le respectă toți jucătorii, inclusiv căpitanul.'),
    e('Cât stă pe bancă, jucătorul de rezervă...', null, 'urmărește jocul și încurajează', ['pleacă din sală', 'se supără pe toți'], 'Rezerva stă pregătită, urmărește jocul și își încurajează colegii.'),
    e('La ora de sport, rolurile...', null, 'se schimbă pe rând', ['rămân mereu aceleași', 'le alege cel mai puternic'], 'Rolurile se schimbă prin rotație, ca toți să învețe să conducă și să asculte.'),
  ];
}
