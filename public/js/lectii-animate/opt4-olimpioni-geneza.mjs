// Opțional „Viitorii olimpioni”, clasa a IV-a: cum au apărut Jocurile Olimpice antice – mituri și dovezi istorice
// (legendele lui Heracle și Pelops; lista câștigătorilor din 776 î.Hr., ruinele de la Olympia; olimpiada de 4 ani;
// pacea olimpică); lecturarea unei povestiri despre măreția Jocurilor. Profesor: Iepu.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt4-olimpioni-geneza', titlu: 'Cum au apărut Jocurile Olimpice: mituri și dovezi', icon: '🏛️', clasa: 4, materie: 'viitorii-olimpioni', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-viitorii-olimpioni-geneza-jocurilor-antice'] };
export const CAPITOLE = ['Pornim', 'Legendele', 'Dovezile', 'Pacea olimpică', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('grecia', '🏛️', 'Grecia antică', 200, 160, 110), ob('cununa', '🌿', 'Olympia', 430, 160, 110)];
const MIT_DOVADA = [
  et('mit', '📜 MIT: o poveste veche, cu zei și eroi', 312, 90, '#ddd6fe', 22),
  et('dov', '🔍 DOVADĂ: ceva ce putem verifica', 312, 200, '#bbf7d0', 22),
  et('ex', 'ruine · inscripții · obiecte · texte vechi', 312, 280, '#ffffff', 19),
];
const HERACLE = [ob('h', '💪', 'Heracle, fiul lui Zeus', 170, 150, 90), ob('pasi', '👣', 'stadionul = 600 de tălpi', 450, 150, 90), et('leg', 'o legendă', 312, 300, '#ddd6fe', 22)];
const PELOPS = [ob('car', '🐎', 'cursa de care', 170, 150, 90), ob('pen', '🗺️', 'Peloponez = „insula lui Pelops”', 450, 150, 90), et('leg', 'o legendă', 312, 300, '#ddd6fe', 22)];
const DOVEZI = [
  et('an', '776 î.Hr. – primul câștigător scris pe listă', 312, 70, '#bbf7d0', 21),
  ob('ruine', '🏛️', 'ruinele de la Olympia', 150, 210, 80),
  ob('sapa', '⛏️', 'săpăturile arheologilor', 312, 210, 80),
  ob('carte', '📜', 'cărțile autorilor antici', 474, 210, 80),
];
const OLIMPIADA = [
  et('a1', 'Jocuri', 90, 160, '#fde68a', 22), et('s1', '1', 200, 160, '#ffffff', 22), et('s2', '2', 280, 160, '#ffffff', 22),
  et('s3', '3', 360, 160, '#ffffff', 22), et('s4', '4', 440, 160, '#ffffff', 22), et('a2', 'Jocuri', 545, 160, '#fde68a', 22),
  et('def', 'olimpiada = cei 4 ani dintre două Jocuri', 312, 270, '#bfdbfe', 21),
];
const PACE = [ob('crainic', '📣', 'crainicii anunță pacea', 170, 150, 90), ob('porumbel', '🕊️', 'luptele se opresc', 450, 150, 90), et('drum', 'toți ajung în siguranță la Olympia', 312, 290, '#bbf7d0', 21)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi facem o călătorie în timp, cu aproape 2800 de ani în urmă, în Grecia antică. Acolo, la Olympia, au apărut Jocurile Olimpice.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Dar de unde știm ce s-a întâmplat acum atâta vreme?' },
  { c: 'B', poza: 'arata', t: 'Bună întrebare! Avem două feluri de povești. Un mit este o poveste veche, cu zei și eroi, spusă din bătrâni. O dovadă istorică este ceva ce putem verifica: ruine, inscripții, obiecte găsite în pământ sau texte scrise de oameni din vechime.', s: { obiecte: MIT_DOVADA } },
  { c: 'B', q: { text: 'O inscripție veche, găsită la Olympia, este...', var: ['o dovadă istorică', 'un mit', 'o poveste inventată azi'], corect: 'o dovadă istorică', bine: 'Corect! O inscripție se poate vedea și cerceta, deci e o dovadă.', rau: 'Mitul e o poveste cu zei și eroi. O inscripție găsită de arheologi este o dovadă istorică.' }, s: { obiecte: cu(MIT_DOVADA, 'dov', { lumina: true }) } },

  // Legendele
  { cap: 1, c: 'B', poza: 'arata', t: 'Grecii spuneau mai multe legende despre începutul Jocurilor. Una spune că eroul Heracle, fiul zeului Zeus, a organizat primele întreceri la Olympia, în cinstea tatălui său. El ar fi măsurat lungimea stadionului punând talpă lângă talpă, de șase sute de ori.', s: { obiecte: HERACLE } },
  { c: 'B', poza: 'arata', t: 'Altă legendă vorbește despre tânărul Pelops, care a câștigat o cursă de care trase de cai. După numele lui, sudul Greciei se cheamă și astăzi Peloponez, adică insula lui Pelops. Se spune că întrecerile se țineau și în amintirea lui.', s: { obiecte: PELOPS } },
  { c: 'C', poza: 'gandeste', t: 'Deci Heracle a fost un sportiv adevărat?' },
  { c: 'B', poza: 'arata', t: 'Heracle este un erou din mituri, nu un om despre care avem dovezi. Legendele ne arată însă cât de mult prețuiau grecii Jocurile: le legau de zei și de cei mai mari eroi ai lor.', s: { obiecte: cu(HERACLE, 'leg', { lumina: true }) } },
  { c: 'B', q: { text: 'Povestea lui Heracle care măsoară stadionul cu talpa este...', var: ['o legendă', 'o dovadă istorică', 'o regulă a jocului'], corect: 'o legendă', bine: 'Bravo! E o poveste veche despre un erou, adică o legendă.', rau: 'Nu avem dovezi că Heracle a existat. Povestea lui este o legendă.' } },

  // Dovezile
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum dovezile. Grecii au scris lista câștigătorilor de la Olympia. Lista începe în anul 776 înainte de Hristos, cu învingătorul la alergarea pe stadion. De aceea, istoricii socotesc anul 776 î.Hr. începutul Jocurilor Olimpice.', s: { obiecte: cu(DOVEZI, 'an', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Arheologii au săpat la Olympia și au găsit stadionul, temple, statui, unelte și inscripții. Iar autorii din vechime au descris în cărțile lor locul și întrecerile. Toate acestea se potrivesc între ele.', s: { obiecte: DOVEZI } },
  { c: 'B', q: { text: 'Cu ce an începe lista câștigătorilor de la Olympia?', var: ['776 î.Hr.', '1896', '776 d.Hr.'], corect: '776 î.Hr.', rostit: 'Cu ce an începe lista câștigătorilor de la Olympia?', bine: 'Corect! Anul 776 înainte de Hristos e socotit începutul Jocurilor.', rau: 'Lista începe în anul 776 înainte de Hristos. Anul 1896 este al primelor Jocuri moderne.' } },
  { c: 'B', poza: 'arata', t: 'Jocurile se țineau o dată la patru ani, în cinstea lui Zeus, cel mai important zeu al grecilor. Cei patru ani dintre două Jocuri se numeau o olimpiadă. Grecii își numărau chiar anii după olimpiade.', s: { obiecte: OLIMPIADA } },
  { c: 'B', q: { text: 'Ce era o olimpiadă în Grecia antică?', var: ['perioada de 4 ani dintre două Jocuri', 'o singură zi de concurs', 'un templu din Olympia'], corect: 'perioada de 4 ani dintre două Jocuri', bine: 'Bravo! Olimpiada era timpul dintre două Jocuri: patru ani.', rau: 'Olimpiada nu era o zi și nici o clădire. Era perioada de patru ani dintre două Jocuri.' }, s: { obiecte: cu(OLIMPIADA, 'def', { lumina: true }) } },

  // Pacea olimpică
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe atunci, cetățile grecești se certau des și chiar se războiau. Înainte de Jocuri însă, crainici plecau din Olympia prin toată Grecia și anunțau pacea olimpică. Luptele se opreau, ca sportivii și spectatorii să ajungă și să plece în siguranță.', s: { obiecte: PACE } },
  { c: 'B', poza: 'arata', t: 'Ascultă o povestire. Un tânăr alergător pleacă dintr-o cetate îndepărtată spre Olympia. Pe drum trece prin ținutul unei cetăți cu care orașul lui se certase. Străjerii îl opresc, îi văd ramura de măslin și îl lasă să treacă: e vremea păcii olimpice.', s: { obiecte: [ob('alerg', '🏃', 'tânărul alergător', 170, 160, 90), ob('ram', '🌿', 'ramura de măslin', 450, 160, 90)] } },
  { c: 'C', poza: 'bucuros', t: 'Jocurile erau mai puternice decât certurile!' },
  { c: 'B', q: { text: 'Ce se întâmpla în timpul păcii olimpice?', var: ['luptele dintre cetăți se opreau', 'Jocurile erau anulate', 'doar spartanii puteau călători'], corect: 'luptele dintre cetăți se opreau', bine: 'Corect! Pacea olimpică îi apăra pe toți cei care mergeau la Jocuri.', rau: 'Pacea olimpică nu anula Jocurile. Ea oprea luptele, ca toți să ajungă în siguranță la Olympia.' } },
  { c: 'B', poza: 'arata', t: 'Jocurile antice au ținut mai bine de o mie de ani, până la sfârșitul secolului al patrulea după Hristos, când au fost oprite. Abia după încă o mie cinci sute de ani au renăscut, ca Jocuri Olimpice moderne.', s: { obiecte: [et('t1', '776 î.Hr. – început', 160, 160, '#bbf7d0', 21), et('t2', 'peste 1000 de ani', 312, 260, '#fde68a', 20), et('t3', 'sfârșitul sec. IV d.Hr.', 464, 160, '#fecaca', 21)] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum au apărut Jocurile Olimpice.', s: { obiecte: [], card: { titlu: '⭐ Cum au apărut Jocurile Olimpice', randuri: ['Miturile spun povești despre Heracle și Pelops', 'Dovezile: lista câștigătorilor, ruinele, textele vechi', 'Primul câștigător scris pe listă: anul 776 înainte de Hristos', 'Jocurile, la Olympia, o dată la 4 ani, în cinstea lui Zeus', 'Pacea olimpică oprea luptele dintre cetăți'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit = null) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Mitul e o poveste veche cu zei și eroi; dovada se poate verifica. Lista câștigătorilor începe în 776 î.Hr. Jocurile aveau loc la Olympia, o dată la 4 ani, în cinstea lui Zeus.' });
  return [
    e('Un mit este...', 'o poveste veche, cu zei și eroi', ['o dovadă găsită de arheologi', 'o regulă de concurs']),
    e('Jocurile antice se țineau în cinstea zeului...', 'Zeus', ['Poseidon', 'Hermes']),
    e('Jocurile Olimpice antice aveau loc o dată la...', '4 ani', ['un an', '10 ani'], 'Jocurile Olimpice antice aveau loc o dată la câți ani?'),
    e('Care dintre acestea este o dovadă istorică?', 'ruinele stadionului de la Olympia', ['legenda lui Heracle', 'un desen animat de azi']),
    e('Pacea olimpică le permitea sportivilor să...', 'ajungă în siguranță la Olympia', ['lipsească de la Jocuri', 'câștige fără să alerge']),
    e('Peninsula Peloponez poartă numele eroului...', 'Pelops', ['Heracle', 'Zeus']),
  ];
}
