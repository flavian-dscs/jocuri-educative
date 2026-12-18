// Educație fizică, clasa a III-a: Roluri în lecție: căpitanul, coechipierul, starterul, arbitrul și cronometrorul; ce face fiecare și de ce rolurile se schimbă pe rând. Profesor: Iepu.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-roluri-lectie', titlu: 'Căpitan, arbitru, starter, coechipier', icon: '🧢', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-roluri-in-echipa'] };
export const CAPITOLE = ['Pornim', 'Căpitanul și coechipierii', 'Starterul și arbitrul', 'Rolurile pe rând', 'Regula'];

const ROLURI = rand([['cap', '🧢', 'căpitan'], ['co', '🤝', 'coechipier'], ['st', '🏁', 'starter'], ['arb', '🧑‍⚖️', 'arbitru']], 150, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi ce fac portarul, apărătorii și atacanții. Azi aflăm ce roluri au copiii în lecția de sport: căpitanul, coechipierul, starterul și arbitrul. Fiecare va încerca pe rând fiecare rol.', s: { obiecte: ROLURI } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Căpitanul conduce echipa: o adună înainte de joc, stabilește împreună cu colegii planul și ordinea și îi încurajează. Tot el vorbește cu arbitrul, politicos, în numele echipei.', s: { obiecte: cu(ROLURI, 'cap', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un căpitan bun ascultă ideile tuturor și ia decizia la final. Nu alege mereu aceiași prieteni și nu ceartă pe nimeni când echipa pierde.' },
  { c: 'B', q: { text: 'Cine vorbește cu arbitrul în numele echipei?', var: ['căpitanul', 'toți deodată', 'portarul'], corect: 'căpitanul', bine: 'Corect! Căpitanul vorbește calm și politicos, pentru toată echipa.', rau: 'În numele echipei vorbește căpitanul, calm și politicos.' } },
  { c: 'B', poza: 'arata', t: 'Coechipierul își face bine partea lui: respectă planul, pasează, se demarcă și își încurajează colegii. Fără coechipieri buni, nici cel mai bun căpitan nu câștigă.', s: { obiecte: cu(ROLURI, 'co', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă nu sunt de acord cu planul căpitanului?' },
  { c: 'B', poza: 'arata', t: 'Îți spui ideea calm, înainte de joc sau la pauză. După ce echipa a hotărât, joci după plan, chiar dacă ideea ta era alta.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Starterul dă startul la alergări și la ștafete. Verifică întâi că toți sunt în spatele liniei, apoi spune clar: Pe locuri! Atenție! Start! Poate și să ridice brațul și să-l coboare la start, ca să vadă toți semnalul.', s: { obiecte: cu(ROLURI, 'st', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă un alergător pornește înainte de start, starterul oprește cursa și o reia. Nu dă startul cât timp un coleg încă se așază la linie.' },
  { c: 'B', q: { text: 'Un alergător pleacă înainte de start. Ce face starterul?', var: ['oprește și reia cursa', 'îl lasă să alerge', 'îi descalifică pe toți'], corect: 'oprește și reia cursa', bine: 'Corect! Cursa se reia, ca toți să plece la fel.', rau: 'Starterul oprește cursa și o reia, ca toți să plece în același timp.' } },
  { c: 'B', poza: 'arata', t: 'Arbitrul urmărește regulile și fluieră greșelile. La sosire, un arbitru privește linia și spune ordinea în care au ajuns alergătorii. Alt elev poate fi cronometror: măsoară timpul cu cronometrul.', s: { obiecte: [...cu(ROLURI, 'arb', { lumina: true }), { k: 'cron', e: '⏱️', x: 312, y: 300, m: 70, l: 'cronometrorul' }] } },
  { c: 'B', q: { text: 'Cine dă comenzile de start la alergare?', var: ['starterul', 'căpitanul', 'cronometrorul'], corect: 'starterul', bine: 'Bravo! Starterul spune: Pe locuri! Atenție! Start!', rau: 'Comenzile de start le dă starterul.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La ora de sport rolurile se schimbă. Azi joci ca coechipier, mâine conduci echipa ca un căpitan, iar altă dată dai startul sau arbitrezi. Așa fiecare învață să conducă, dar și să asculte.', s: { obiecte: ROLURI } },
  { c: 'C', poza: 'bucuros', t: 'Mi-ar plăcea să dau eu startul. Am o voce puternică!' },
  { c: 'B', poza: 'arata', t: 'Când ai un rol, îl iei în serios. Arbitrul nu ține cu echipa prietenilor, starterul e corect cu toți, iar căpitanul se gândește la toată echipa.' },
  { c: 'B', q: { text: 'De ce schimbăm rolurile între noi?', var: ['ca toți să învețe', 'ca să fie haos', 'ca să plece unii'], corect: 'ca toți să învețe', bine: 'Corect! Fiecare învață să conducă și să asculte.', rau: 'Schimbăm rolurile ca toți să învețe să conducă și să asculte.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: căpitanul conduce și ascultă, coechipierul își face partea, starterul pornește cursa corect, arbitrul aplică regulile, iar rolurile le încercăm pe rând.', s: { obiecte: [], card: { titlu: '⭐ Rolurile în lecție', randuri: ['Căpitanul: conduce, ascultă, încurajează', 'Coechipierul: joacă după plan', 'Starterul: Pe locuri! Atenție! Start!', 'Arbitrul: urmărește regulile', 'Rolurile se schimbă pe rând'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Căpitanul conduce echipa și vorbește cu arbitrul. Starterul dă comenzile de start, iar arbitrul urmărește regulile. Cronometrorul măsoară timpul. Rolurile se schimbă, ca toți să învețe.' });
  return [
    e('Cel care conduce echipa și vorbește cu arbitrul este...', null, 'căpitanul', ['starterul', 'cronometrorul']),
    e('Cel care dă startul la alergare este...', null, 'starterul', ['portarul', 'căpitanul']),
    e('⏱️ Cel care măsoară timpul este...', 'Cine măsoară timpul la o cursă?', 'cronometrorul', ['căpitanul', 'coechipierul']),
    e('Nu sunt de acord cu planul. Îmi spun ideea...', null, 'calm, înainte de joc', ['strigând în joc', 'niciodată']),
    e('Starterul dă startul doar când toți sunt...', null, 'în spatele liniei', ['după linie', 'pe drum']),
    e('Rolurile la ora de sport...', null, 'se schimbă', ['rămân la fel']),
  ];
}
