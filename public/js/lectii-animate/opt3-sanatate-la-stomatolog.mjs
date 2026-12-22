// Educație pentru sănătate (opțional), clasa a III-a: La stomatolog – controlul stomatologic periodic (de ce mergem chiar dacă nu ne doare, ce se întâmplă în cabinet, cariile, grija zilnică). Profesor: Trusi.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-sanatate-la-stomatolog', titlu: 'La stomatolog: controlul periodic al dinților', icon: '🦷', clasa: 3, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-sanatate-la-stomatolog'] };
export const CAPITOLE = ['Pornim', 'Cariile', 'Controlul periodic', 'În cabinet', 'Grija de acasă', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const CARIA = [
  { k: 'z', e: '🍬', l: 'zahăr', x: 130, y: 140, m: 90 },
  { k: 'm', e: '🦠', l: 'microbi', x: 312, y: 140, m: 90 },
  { k: 'd', e: '🦷', l: 'dintele se strică', x: 494, y: 140, m: 90 },
];
const CABINET = rand([['sc', '💺', 'scaunul'], ['la', '💡', 'lampa'], ['og', '🪞', 'oglinjoara']], 140, { m: 90 });
const ACASA = coloanaCuv([['a1', '🪥 mă spăl pe dinți dimineața și seara'], ['a2', '⏱️ cam două minute, toți dinții'], ['a3', '🧵 ața dentară, cu un adult'], ['a4', '🍎 dulciuri rar, la masă, nu între mese']], 70, { m: 22, bg: '#bbf7d0' }, 70);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi mergem, în gând, la stomatolog, adică la medicul dinților.' },
  { c: 'C', poza: 'gandeste', t: 'Dar pe mine nu mă doare niciun dinte. De ce să merg la stomatolog?' },
  { c: 'B', poza: 'arata', t: 'Foarte bună întrebare! Tocmai de aceea mergem: ca dinții să nu ajungă să doară. Hai să vedem de ce.', s: { obiecte: [{ k: 'd', e: '🦷', x: 312, y: 150, m: 150, cls: 'pulseaza' }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'În gură trăiesc microbi. Când mâncăm dulciuri și nu ne spălăm pe dinți, microbii se hrănesc cu zahărul și fac un acid care strică încet dintele. Așa apare o carie, o mică gaură în dinte.', s: { obiecte: CARIA } },
  { c: 'B', poza: 'arata', t: 'La început, caria e mică și nu doare deloc. Nici nu o vezi în oglindă. Dacă nu e tratată, crește și ajunge să doară.', s: { obiecte: [et('c1', 'carie mică: nu doare', 200, 150, '#bbf7d0', 24), { k: 's', e: '➡️', x: 370, y: 150, m: 60 }, et('c2', 'carie mare: doare', 500, 150, '#fecdd3', 24)] } },
  { c: 'B', q: { text: 'Ce este o carie?', var: ['o mică gaură în dinte', 'un dinte nou', 'o periuță de dinți'], corect: 'o mică gaură în dinte', bine: 'Corect! Caria strică încet dintele.', rau: 'Caria este o mică gaură pe care microbii și zahărul o fac în dinte.' }, s: { obiecte: CARIA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'De aceea mergem la control de două ori pe an, cam la fiecare șase luni, chiar dacă nu ne doare nimic. Stomatologul găsește caria când e mică și o tratează ușor.', s: { obiecte: [{ k: 'cal', e: '📅', x: 312, y: 120, m: 120 }, et('do', 'control: de 2 ori pe an', 312, 270, '#fde68a', 28)] } },
  { c: 'B', poza: 'arata', t: 'La vârsta ta, dinții de lapte cad și cresc dinții permanenți. Ei trebuie să-ți țină toată viața! Stomatologul verifică dacă cresc sănătoși și drepți.', s: { obiecte: rand([['l', '🦷', 'dinte de lapte'], ['s', '➡️', ''], ['p', '🦷', 'dinte permanent']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Când mergem la controlul stomatologic?', var: ['de două ori pe an, chiar dacă nu doare', 'doar când doare tare', 'niciodată'], corect: 'de două ori pe an, chiar dacă nu doare', bine: 'Bravo! Controlul periodic găsește problemele cât sunt mici.', rau: 'Dacă așteptăm să doară, caria e deja mare. Mergem la control de două ori pe an.' } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și ce se întâmplă acolo, în cabinet? Mi-e cam teamă.' },
  { c: 'B', poza: 'arata', t: 'Stai pe un scaun special, care se ridică și se lasă pe spate. Deasupra e o lampă, ca medicul să vadă bine. Cu o oglinjoară mică, el se uită la fiecare dinte.', s: { obiecte: CABINET } },
  { c: 'B', poza: 'arata', t: 'Uneori, medicul curăță dinții de placa depusă pe ei. La unii copii, acoperă măselele cu un strat protector, numit sigilare. Ea ajută măselele să fie ferite de carii.', s: { obiecte: [et('cu', '✨ curățarea dinților', 312, 110, '#bfdbfe', 26), et('si', '🛡️ sigilarea măselelor', 312, 210, '#bbf7d0', 26)] } },
  { c: 'C', poza: 'gandeste', t: 'Și doare la control?' },
  { c: 'B', poza: 'arata', t: 'Controlul obișnuit nu doare: medicul doar se uită la dinți și îi curăță. Dacă trebuie să repare o carie, are grijă să nu te doară.', s: { obiecte: [{ k: 'z', e: '😊', x: 312, y: 150, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Medicul îți spune ce face înainte să înceapă. Dacă ceva te deranjează, ridici mâna, iar el se oprește. Respiri liniștit pe nas.', s: { obiecte: rand([['v', '🗣️', 'medicul explică'], ['m', '✋', 'ridic mâna'], ['r', '🌬️', 'respir liniștit']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ești în scaunul stomatologului și ceva te deranjează. Ce faci?', var: ['ridic mâna', 'sar din scaun', 'mușc oglinjoara'], corect: 'ridic mâna', bine: 'Perfect! Medicul vede semnul și se oprește.', rau: 'Mișcările bruște pot fi periculoase în cabinet. Ridici mâna, iar medicul se oprește.' }, s: { obiecte: CABINET } },
  { c: 'B', poza: 'arata', t: 'Dacă dinții cresc strâmb, stomatologul te poate trimite la ortodont. El poate pune un aparat dentar, care îndreaptă dinții încetul cu încetul.', s: { obiecte: [{ k: 'ap', e: '😁', x: 312, y: 150, m: 140, l: 'aparat dentar' }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Controlul se face de două ori pe an, dar grija pentru dinți e în fiecare zi. Ne spălăm pe dinți dimineața și seara, cu pastă cu fluor, cam două minute.', s: { obiecte: ACASA } },
  { c: 'B', q: { text: 'Când ne spălăm pe dinți?', var: ['dimineața și seara', 'o dată pe săptămână', 'doar înainte de control'], corect: 'dimineața și seara', bine: 'Corect! Seara e cel mai important, ca microbii să nu lucreze toată noaptea.', rau: 'Dinții au nevoie de grijă în fiecare zi: îi spălăm dimineața și seara.' }, s: { obiecte: ACASA } },
  { c: 'B', poza: 'arata', t: 'Dulciurile le mâncăm rar și mai bine la masă, nu ronțăite toată ziua. Apa e cea mai bună băutură pentru dinți. Fructele și legumele crude curăță și ele dinții.', s: { obiecte: rand([['a', '💧', 'apă'], ['m', '🍎', 'fructe'], ['c', '🥕', 'legume crude']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce băutură este cea mai bună pentru dinți?', var: ['apa', 'sucul dulce', 'ceaiul cu multă miere'], corect: 'apa', bine: 'Corect! Apa nu hrănește microbii din gură.', rau: 'Băuturile dulci hrănesc microbii care fac carii. Cea mai bună pentru dinți este apa.' }, s: { obiecte: ACASA } },
  { c: 'B', poza: 'arata', t: 'Activitate: fă-ți un calendar al zâmbetului. Roagă un părinte să-ți spună când ai fost ultima dată la stomatolog. Scrie data și apoi data următorului control, peste șase luni. În fiecare seară, bifează spălatul pe dinți.', s: { obiecte: [et('k1', '📅 ultimul control: ...', 312, 90, '#bfdbfe', 24), et('k2', '📅 următorul control: ...', 312, 170, '#fde68a', 24), et('k3', '✅ dinți spălați seara', 312, 250, '#bbf7d0', 24)] } },
  { c: 'C', poza: 'bucuros', t: 'Am scris în calendar data controlului! Și în fiecare seară bifez periuța.' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: dinții sănătoși au nevoie de grijă zilnică și de controlul periodic.', s: { obiecte: [], card: { titlu: '⭐ Dinți sănătoși', randuri: ['La stomatolog de două ori pe an, chiar dacă nu doare', 'Spălat pe dinți dimineața și seara', 'Dulciuri rar, apă des', 'În cabinet: ridic mâna dacă mă deranjează ceva'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Mergem la stomatolog de două ori pe an, iar acasă ne spălăm pe dinți dimineața și seara.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('🦷 Stomatologul este medicul...', 'dinților', ['ochilor', 'animalelor']),
    e('La control mergem...', 'de două ori pe an', ['o dată la zece ani', 'doar când doare']),
    e('O carie mică...', 'de obicei nu doare', ['doare foarte tare', 'se vede de departe'], 'Caria mică nu doare. De aceea controlul periodic e important.'),
    e('🍬 Caria apare din...', 'zahăr, microbi și dinți nespălați', ['apă', 'mers pe jos']),
    e('🪞 Cu ce se uită medicul la dinți?', 'cu o oglinjoară', ['cu un binoclu', 'cu un fluier']),
    e('Sigilarea este...', 'un strat protector pe măsele', ['o bomboană', 'un dinte nou']),
    e('Dinții permanenți...', 'trebuie să ne țină toată viața', ['cad în fiecare an', 'cresc la loc mereu']),
    e('Ne spălăm pe dinți...', 'dimineața și seara', ['o dată pe săptămână', 'doar înainte de control']),
    e('💧 Cea mai bună băutură pentru dinți este...', 'apa', ['sucul dulce', 'siropul']),
    e('Dinții strâmbi îi îndreaptă...', 'un aparat dentar', ['o periuță tare', 'guma de mestecat'], 'Ortodontul poate pune un aparat dentar care îndreaptă dinții.'),
  ];
}
