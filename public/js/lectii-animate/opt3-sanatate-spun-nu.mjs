// Educație pentru sănătate (opțional), clasa a III-a: Cum spunem NU! îndemnului de a consuma substanțe dăunătoare (țigări, alcool, băuturi energizante, pastile necunoscute). Profesor: Trusi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-sanatate-spun-nu', titlu: 'Cum spun NU când sunt îndemnat să consum', icon: '✋', clasa: 3, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-sanatate-spun-nu'] };
export const CAPITOLE = ['Pornim', 'Ce ne face rău', 'Cum ne îndeamnă alții', 'Cum spun NU', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const NU = { k: 'nu', w: 'NU, mulțumesc!', box: true, bg: '#d32f2f', c: '#fff', x: 312, y: 150, m: 44 };
const RAU = rand([['ti', '🚬', 'țigări'], ['al', '🍺', 'alcool'], ['en', '⚡', 'băuturi energizante'], ['pa', '💊', 'pastile necunoscute']], 150, { m: 80, tai: true });
const PRESIUNE = coloanaCuv([['p1', '„Hai, toți fac asta!”'], ['p2', '„Nu fi fricos!”'], ['p3', '„Doar o dată, nu se întâmplă nimic.”'], ['p4', '„Să nu spui nimănui!”']], 70, { m: 22, bg: '#fecdd3' }, 70);
const PASII = coloanaCuv([['s1', '1. Spun NU, clar și ferm'], ['s2', '2. Spun de ce, pe scurt'], ['s3', '3. Propun altceva'], ['s4', '4. Plec și spun unui adult']], 70, { m: 24, bg: '#bbf7d0' }, 70);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi. Azi învățăm un cuvânt mic, dar foarte puternic: NU. Îl folosim când cineva ne îndeamnă să facem ceva ce ne face rău.', s: { obiecte: [NU] } },
  { c: 'C', poza: 'gandeste', t: 'Ieri, niște copii mai mari din parc mi-au spus să gust dintr-o doză cu băutură energizantă. Nu am știut ce să le răspund.' },
  { c: 'B', poza: 'arata', t: 'E bine că mi-ai spus. Hai să vedem ce substanțe ne fac rău și cum putem refuza, fără teamă.', s: { obiecte: [{ k: 'sc', e: '🛡️', x: 312, y: 150, m: 130 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Unele substanțe fac rău corpului, mai ales corpului unui copil, care încă crește. De exemplu, țigările, inclusiv cele electronice, și băuturile cu alcool.', s: { obiecte: cu(RAU, ['ti', 'al'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Nici băuturile energizante nu sunt pentru copii. Au multă cofeină și zahăr, iar inima poate bate prea repede. Și pastilele necunoscute sunt periculoase.', s: { obiecte: cu(RAU, ['en', 'pa'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Fumul de țigară strică plămânii. Alcoolul încurcă mintea și corpul. Unele dintre aceste substanțe te pot face să vrei mereu mai mult din ele. Asta se numește dependență.', s: { obiecte: [{ k: 'pl', e: '🫁', x: 200, y: 140, m: 110 }, { k: 'cr', e: '🧠', x: 424, y: 140, m: 110 }, et('de', 'dependență: vrei mereu mai mult', 312, 290, '#fecdd3', 26)] } },
  { c: 'B', q: { text: 'Care dintre acestea face rău corpului unui copil?', var: ['băutura energizantă', 'apa', 'laptele'], corect: 'băutura energizantă', bine: 'Corect! Băuturile energizante nu sunt pentru copii.', rau: 'Apa și laptele sunt bune pentru tine. Băuturile energizante pot face inima să bată prea repede.' }, s: { obiecte: RAU } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori, cineva încearcă să te convingă. Poate fi un copil mai mare, un coleg sau chiar un prieten. Ascultă ce vorbe folosesc.', s: { obiecte: PRESIUNE } },
  { c: 'C', poza: 'gandeste', t: 'Exact asta mi-au spus și mie: „Hai, toți fac asta!” Mi-a fost greu să refuz.' },
  { c: 'B', poza: 'arata', t: 'Nu e adevărat că toți fac asta. Iar a spune NU nu înseamnă frică, ci curaj: ai grijă de tine.', s: { obiecte: [et('cu', 'să spui NU = curaj', 312, 150, '#bbf7d0', 34)] } },
  { c: 'B', poza: 'arata', t: 'Ține minte: un adult sau un copil care îți cere să păstrezi un secret despre ceva periculos nu te ocrotește. Aceste secrete le spui mereu unui adult de încredere.', s: { obiecte: cu(PRESIUNE, 'p4', { lumina: true }) } },
  { c: 'B', q: { text: 'Cineva îți spune: „Doar o dată, nu se întâmplă nimic.” Este adevărat?', var: ['nu, și o dată poate face rău', 'da, o dată e voie', 'da, dacă nu află nimeni'], corect: 'nu, și o dată poate face rău', bine: 'Bravo! Te-ai prins: e doar o vorbă ca să te convingă.', rau: 'Și o singură dată poate face rău. Vorba aceasta e doar un truc ca să te convingă.' }, s: { obiecte: PRESIUNE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată cum spui NU, în patru pași.', s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Unu: spui NU, clar și ferm, privindu-l în ochi. Doi: spui de ce, pe scurt: „Nu, mulțumesc, am grijă de sănătatea mea.” Nu trebuie să te scuzi.', s: { obiecte: cu(PASII, ['s1', 's2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Trei: propui altceva: „Hai mai bine la fotbal!” Patru: dacă insistă, pleci și îi spui unui adult de încredere ce s-a întâmplat.', s: { obiecte: cu(PASII, ['s3', 's4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă cineva insistă, repetă liniștit același răspuns, ca un disc: „Nu, mulțumesc. Nu, mulțumesc.” Nu e nevoie să te cerți.', s: { obiecte: [NU, { ...NU, k: 'nu2', y: 260, m: 30 }] } },
  { c: 'B', q: { text: 'Un copil insistă să guști din țigara lui. Care e cel mai bun răspuns?', var: ['„Nu, mulțumesc!” și plec', 'gust puțin, să nu se supere', 'mă cert și îl lovesc'], corect: '„Nu, mulțumesc!” și plec', bine: 'Perfect! Ai spus NU ferm și te-ai îndepărtat.', rau: 'Nu trebuie să faci ce nu vrei ca să nu se supere cineva. Nici cearta nu ajută. Spui ferm NU și pleci.' }, s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Un prieten adevărat îți acceptă refuzul. Dacă cineva râde de tine pentru că ai spus NU, caută-ți alți prieteni, care te respectă.', s: { obiecte: [{ k: 'pr', e: '🤝', x: 312, y: 140, m: 130 }, et('pa', 'prietenul adevărat acceptă NU', 312, 290, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Ce poți propune în loc?', var: ['un joc cu mingea în parc', 'să încercăm pe ascuns', 'să furăm o doză'], corect: 'un joc cu mingea în parc', bine: 'Corect! O activitate sănătoasă e o alegere bună pentru toți.', rau: 'Pe ascuns sau furat nu e niciodată bine. Propunem ceva sănătos, ca un joc cu mingea.' } },
  { c: 'B', q: { text: 'După ce ai refuzat, cui îi spui ce s-a întâmplat?', var: ['unui adult de încredere', 'nimănui, e un secret', 'doar unui copil mai mic'], corect: 'unui adult de încredere', bine: 'Bravo! Un adult te poate ajuta să fii în siguranță.', rau: 'Secretele despre lucruri periculoase nu se păstrează. Le spui unui părinte sau învățătorului.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: exersează acasă cu un părinte. El îți oferă, în joacă, un pahar cu apă și spune: „Hai, gustă, toți fac asta!” Tu folosești cei patru pași. Apoi schimbați rolurile.', s: { obiecte: rand([['pa', '👨', 'părintele îndeamnă'], ['co', '🧒', 'eu refuz'], ['sc', '🔄', 'schimbăm rolurile']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am exersat cu tata! Am spus „Nu, mulțumesc!” de trei ori și am propus o plimbare. Acum știu ce să răspund data viitoare.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: NU este un cuvânt curajos!', s: { obiecte: [], card: { titlu: '⭐ Spun NU!', randuri: ['Țigările, alcoolul și energizantele nu sunt pentru copii', 'Spun NU, clar și ferm, și spun de ce', 'Propun altceva sau plec', 'Spun unui adult de încredere', 'Un prieten adevărat îmi acceptă refuzul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Spun NU ferm, explic pe scurt, propun altceva sau plec, apoi spun unui adult.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Fumul de țigară strică...', 'plămânii', ['unghiile', 'pantofii'], 'Fumul de țigară face rău plămânilor.'),
    e('Băuturile energizante sunt...', 'nepotrivite pentru copii', ['bune pentru copii', 'ca apa'], 'Au multă cofeină și zahăr și pot face inima să bată prea repede.'),
    e('Când vrei mereu mai mult dintr-o substanță, se numește...', 'dependență', ['prietenie', 'vacanță']),
    e('„Hai, toți fac asta!” este...', 'o vorbă ca să te convingă', ['un adevăr', 'un sfat bun']),
    e('Să spui NU înseamnă...', 'curaj și grijă față de tine', ['frică', 'lipsă de politețe']),
    e('Primul pas este să spui NU...', 'clar și ferm', ['în șoaptă, ca să nu audă', 'râzând']),
    e('Dacă cineva insistă, tu...', 'repeți NU sau pleci', ['accepți ca să nu se supere', 'te cerți']),
    e('Un prieten adevărat...', 'îți acceptă refuzul', ['râde de tine', 'te obligă']),
    e('Un secret despre ceva periculos...', 'îl spui unui adult de încredere', ['îl păstrezi mereu', 'îl uiți']),
    e('În loc de ceva dăunător, poți propune...', 'un joc în aer liber', ['o băutură energizantă', 'să vă ascundeți']),
  ];
}
