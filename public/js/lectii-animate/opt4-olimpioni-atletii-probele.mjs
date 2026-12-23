// Opțional „Viitorii olimpioni”, clasa a IV-a: atleții, probele de concurs și ceremonialul olimpic antic – cine putea
// concura, pregătirea și judecătorii (elanodicii); probele (alergările, pentatlonul, luptele, pugilatul, cursele de care);
// jurământul, regulile și amenzile; premierea olimpionului (panglica, ramura de palmier, cununa de măslin). Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-olimpioni-atletii-probele', titlu: 'Atleții, probele și ceremonialul olimpic antic', icon: '🏃', clasa: 4, materie: 'viitorii-olimpioni', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-viitorii-olimpioni-atletii-si-probele'] };
export const CAPITOLE = ['Pornim', 'Atleții', 'Probele', 'Ceremonia și premiul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const ATLETI = [
  ob('atlet', '🧔', 'bărbați greci liberi', 150, 140, 90),
  ob('fete', '👧', 'fetele: Jocurile Herei', 470, 140, 90),
  et('prep', '10 luni de antrenament + o lună la Elida', 312, 290, '#bfdbfe', 21),
];
const ALERGARI = [
  et('a1', 'stadion: un drum de stadion (cca 192 m)', 312, 70, '#bbf7d0', 21),
  et('a2', 'diaulos: dus-întors (2 stadioane)', 312, 140, '#bbf7d0', 21),
  et('a3', 'dolichos: alergarea lungă', 312, 210, '#bbf7d0', 21),
  et('a4', 'alergarea cu scut și coif', 312, 280, '#bbf7d0', 21),
];
const PENTATLON = rand([['p1', '🏃', 'alergare'], ['p2', '🦘', 'săritura în lungime'], ['p3', '🥏', 'discul'], ['p4', '🎯', 'sulița'], ['p5', '🤼', 'luptele']], 170, { m: 60 });
const ALTE = [
  ob('lupte', '🤼', 'luptele', 120, 150, 80), ob('pugilat', '🥊', 'pugilatul (boxul)', 312, 150, 80), ob('care', '🐎', 'cursele de cai și de care', 504, 150, 80),
  et('reg', 'fiecare probă avea regulile ei', 312, 300, '#fde68a', 21),
];
const PREMIU = [
  ob('crainic', '📣', 'crainicul spune numele', 110, 150, 70),
  ob('panglica', '🎀', 'panglica', 250, 150, 70),
  ob('palmier', '🌴', 'ramura de palmier', 390, 150, 70),
  ob('cununa', '🌿', 'cununa de măslin', 530, 150, 80),
  et('unu', 'un singur câștigător, fără locul 2 sau 3', 312, 300, '#fecaca', 21),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi aflăm cine concura la Jocurile de la Olympia, în ce probe și cum era sărbătorit câștigătorul, adică olimpionul.', s: { obiecte: [ob('alerg', '🏃', 'atleții', 200, 160, 110), ob('cununa', '🌿', 'olimpionul', 430, 160, 110)] } },

  // Atleții
  { cap: 1, c: 'B', poza: 'arata', t: 'La Jocurile antice puteau concura doar bărbați și băieți greci, oameni liberi. Femeile nu concurau la aceste Jocuri. Fetele aveau însă propriile întreceri la Olympia, Jocurile Herei, unde alergau pe stadion.', s: { obiecte: cu(ATLETI, ['atlet', 'fete'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Atleții se pregăteau acasă zece luni. Apoi veneau cu o lună înainte în ținutul Elida, unde se antrenau sub ochii judecătorilor. Judecătorii se numeau elanodici și purtau haine de culoare purpurie.', s: { obiecte: cu(ATLETI, 'prep', { lumina: true }) } },
  { c: 'B', q: { text: 'Cine putea concura la Jocurile Olimpice antice?', var: ['bărbații și băieții greci liberi', 'oricine din orice țară', 'doar regii'], corect: 'bărbații și băieții greci liberi', bine: 'Corect! Doar grecii liberi aveau voie să concureze.', rau: 'Nu oricine putea veni. Concurau doar bărbați și băieți greci, oameni liberi.' } },
  { c: 'B', q: { text: 'Cum se numeau judecătorii de la Olympia?', var: ['elanodici', 'gladiatori', 'crainici'], corect: 'elanodici', bine: 'Bravo! Elanodicii purtau haine purpurii și aveau grijă de reguli.', rau: 'Crainicii anunțau, iar gladiatorii erau la Roma. Judecătorii de la Olympia erau elanodicii.' } },

  // Probele
  { cap: 2, c: 'B', poza: 'arata', t: 'Prima și cea mai veche probă era alergarea pe un stadion, cam 192 de metri. Apoi au apărut diaulosul, adică dus-întors, alergarea lungă, numită dolichos, și o alergare cu scut și coif, ca a soldaților.', s: { obiecte: ALERGARI } },
  { c: 'B', poza: 'arata', t: 'Pentatlonul avea cinci probe: alergarea, săritura în lungime, aruncarea discului, aruncarea suliței și luptele. Cine le făcea bine pe toate era socotit un atlet complet. La săritură, atleții țineau în mâini două greutăți, ca să sară mai departe.', s: { obiecte: PENTATLON } },
  { c: 'B', q: { text: 'Câte probe avea pentatlonul?', var: ['cinci', 'trei', 'zece'], corect: 'cinci', bine: 'Corect! „Penta” înseamnă cinci: alergare, săritură, disc, suliță și lupte.', rau: 'Cuvântul „penta” înseamnă cinci. Pentatlonul avea cinci probe.' }, s: { obiecte: PENTATLON } },
  { c: 'B', poza: 'arata', t: 'Mai erau luptele, pugilatul, care seamănă cu boxul de azi, și cursele de cai și de care, la hipodrom. La cursele de care, câștigător era socotit stăpânul cailor, care îi crescuse și îi pregătise.', s: { obiecte: ALTE } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă cineva încerca să trișeze?' },
  { c: 'B', poza: 'arata', t: 'Elanodicii îl pedepseau. Cel care trișa plătea o amendă. Din banii aceștia se făceau statui de bronz ale lui Zeus, puse la intrarea în stadion, cu numele trișorului scris pe ele. Toți le vedeau și țineau minte: la Olympia se câștigă cinstit!', s: { obiecte: [ob('zan', '🗿', 'statuile de la intrare', 200, 160, 100), et('cinst', 'se câștigă cinstit!', 450, 160, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Ce se întâmpla cu un atlet prins trișând?', var: ['plătea o amendă, iar numele lui era scris pe o statuie', 'primea o cunună de aur', 'nu se întâmpla nimic'], corect: 'plătea o amendă, iar numele lui era scris pe o statuie', bine: 'Corect! Toată lumea afla cine trișase. Rușinea era mai grea decât amenda.', rau: 'Trișatul nu rămânea nepedepsit. Atletul plătea o amendă, iar numele lui apărea pe o statuie, la intrarea în stadion.' } },

  // Ceremonia și premiul
  { cap: 3, c: 'B', poza: 'arata', t: 'Jocurile începeau cu un jurământ. Atleții și antrenorii lor jurau în fața statuii lui Zeus că s-au pregătit cum trebuie și că vor respecta regulile. Urmau procesiuni și daruri pentru zei, apoi zilele de întreceri.', s: { obiecte: [ob('jur', '✋', 'jurământul', 200, 160, 100), ob('zeus', '🏛️', 'statuia lui Zeus', 430, 160, 100)] } },
  { c: 'B', poza: 'arata', t: 'Premierea olimpionului: crainicul striga numele lui, al tatălui și al cetății. I se lega o panglică și primea o ramură de palmier. În ultima zi, primea cununa de măslin, tăiată cu un cuțit cu mâner de aur dintr-un măslin sfânt de lângă Templul lui Zeus.', s: { obiecte: PREMIU } },
  { c: 'B', q: { text: 'Ce primea olimpionul în ultima zi a Jocurilor?', var: ['o cunună de măslin', 'o medalie de aur', 'o cupă de argint'], corect: 'o cunună de măslin', bine: 'Bravo! Cununa de măslin era cel mai mare premiu de la Olympia.', rau: 'Medaliile și cupele au apărut mult mai târziu. Olimpionul antic primea o cunună de măslin.' }, s: { obiecte: cu(PREMIU, 'cununa', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Atenție: la Olympia exista un singur câștigător la fiecare probă. Nu existau locul doi sau trei. Acasă, olimpionul era primit ca un erou: poeții scriau cântece despre el, iar cetatea lui era mândră de el.', s: { obiecte: cu(PREMIU, 'unu', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'O cunună de frunze valora mai mult decât aurul!' },
  { c: 'B', q: { text: 'Câți câștigători erau premiați la fiecare probă, la Olympia?', var: ['unul singur', 'trei: aur, argint și bronz', 'toți participanții'], corect: 'unul singur', bine: 'Corect! Doar învingătorul primea cununa.', rau: 'Locurile doi și trei nu existau la Olympia. Era premiat un singur câștigător.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre atleții de la Olympia.', s: { obiecte: [], card: { titlu: '⭐ Atleții și probele de la Olympia', randuri: ['Concurau bărbați și băieți greci liberi', 'Alergări, pentatlon, lupte, pugilat, curse de care', 'Atleții jurau că vor respecta regulile', 'Trișorii plăteau amendă', 'Olimpionul primea cununa de măslin'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'La Olympia concurau grecii liberi, după un jurământ. Probele: alergări, pentatlon, lupte, pugilat, curse de care. Câștigătorul primea cununa de măslin.' });
  return [
    e('Cea mai veche probă de la Olympia era...', 'alergarea pe un stadion', ['înotul', 'aruncarea ciocanului']),
    e('Pentatlonul cuprindea și...', 'aruncarea discului', ['înotul', 'tirul cu arcul']),
    e('Diaulosul era o alergare...', 'dus-întors', ['cu ochii închiși', 'pe apă']),
    e('Judecătorii de la Olympia purtau haine...', 'purpurii', ['verzi', 'negre']),
    e('Pugilatul semăna cu sportul numit azi...', 'box', ['fotbal', 'înot']),
    e('Cununa olimpionului era din ramuri de...', 'măslin', ['brad', 'trandafir']),
  ];
}
