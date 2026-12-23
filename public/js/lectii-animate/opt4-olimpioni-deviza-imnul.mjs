// Opțional „Viitorii olimpioni”, clasa a IV-a: alte simboluri olimpice – porumbeii păcii, ramura de măslin, deviza
// olimpică „Citius, Altius, Fortius” (și „Communiter”, adăugat în 2021), imnul olimpic (Atena, 1896; oficial din 1958)
// și jurământul sportivilor (din 1920; azi și al arbitrilor și antrenorilor). Profesor: Iepu.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt4-olimpioni-deviza-imnul', titlu: 'Porumbeii păcii, măslinul, deviza, imnul și jurământul', icon: '🕊️', clasa: 4, materie: 'viitorii-olimpioni', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-viitorii-olimpioni-deviza-imnul-juramantul'] };
export const CAPITOLE = ['Pornim', 'Porumbeii și măslinul', 'Deviza olimpică', 'Imnul și jurământul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const PACE = [ob('por', '🕊️', 'porumbeii păcii', 170, 140, 100), ob('mas', '🫒', 'ramura de măslin', 450, 140, 100), et('p', 'pace între popoare', 312, 300, '#bbf7d0', 24)];
const DEVIZA = [
  et('c', 'CITIUS', 120, 90, '#bfdbfe', 28), et('a', 'ALTIUS', 312, 90, '#bbf7d0', 28), et('f', 'FORTIUS', 504, 90, '#fecaca', 28),
  et('c2', 'mai repede', 120, 170, '#ffffff', 21), et('a2', 'mai sus', 312, 170, '#ffffff', 21), et('f2', 'mai puternic', 504, 170, '#ffffff', 21),
  et('com', 'COMMUNITER = împreună (din 2021)', 312, 290, '#fde68a', 22),
];
const IMN = [ob('note', '🎶', 'imnul olimpic', 170, 150, 100), ob('steag', '🏳️', 'ridicarea steagului', 450, 150, 100), et('an', 'cântat prima dată la Atena, în 1896', 312, 300, '#bfdbfe', 21)];
const JURAMANT = [
  ob('mana', '✋', 'promit', 110, 110, 80),
  et('j1', 'respect regulile', 380, 70, '#bbf7d0', 21),
  et('j2', 'joc cinstit, fără dopaj', 380, 140, '#bbf7d0', 21),
  et('j3', 'respect adversarii', 380, 210, '#bbf7d0', 21),
  et('cine', 'sportivi · arbitri · antrenori', 312, 310, '#fde68a', 21),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Data trecută am văzut cercurile și flacăra. Azi descoperim alte simboluri olimpice: porumbeii păcii, ramura de măslin, deviza, imnul și jurământul.', s: { obiecte: [ob('por', '🕊️', '', 160, 160, 90), ob('mas', '🫒', '', 312, 160, 90), ob('imn', '🎶', '', 464, 160, 90)] } },

  // Porumbeii și măslinul
  { cap: 1, c: 'B', poza: 'arata', t: 'Porumbelul alb este un simbol al păcii în toată lumea. La Jocurile din 1920, la ceremonia de deschidere, s-au eliberat porumbei, ca semn de pace după un război mare. Azi, porumbeii apar mai ales ca imagini, lumini sau dansuri, din grijă pentru păsări.', s: { obiecte: cu(PACE, 'por', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ramura de măslin este și ea un semn al păcii. Îți amintești? Olimpionii de la Olympia primeau o cunună de măslin. La Jocurile de la Atena, din 2004, medaliații au primit și ei cununi de măslin, în amintirea vechilor Jocuri.', s: { obiecte: cu(PACE, 'mas', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă porumbeii și ramura de măslin?', var: ['pacea', 'viteza', 'iarna'], corect: 'pacea', bine: 'Corect! Amândouă sunt simboluri ale păcii.', rau: 'Porumbelul alb și ramura de măslin sunt simboluri ale păcii.' }, s: { obiecte: cu(PACE, 'p', { lumina: true }) } },

  // Deviza olimpică
  { cap: 2, c: 'B', poza: 'arata', t: 'Deviza olimpică este scrisă în limba latină: Citius, Altius, Fortius. Înseamnă: mai repede, mai sus, mai puternic. Pierre de Coubertin a propus-o, iar mișcarea olimpică o folosește din 1894.', s: { obiecte: cu(DEVIZA, ['c', 'a', 'f', 'c2', 'a2', 'f2'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Adică trebuie să fiu mai rapid decât toți ceilalți?' },
  { c: 'B', poza: 'arata', t: 'Nu neapărat! Deviza ne cheamă să fim mai buni decât am fost noi înșine: să alergăm puțin mai repede, să sărim puțin mai sus, să fim puțin mai puternici decât ieri. Este un îndemn la progres.', s: { obiecte: DEVIZA } },
  { c: 'B', poza: 'arata', t: 'În 2021, Comitetul Internațional Olimpic a adăugat un cuvânt: Communiter, adică împreună. Acum deviza este: mai repede, mai sus, mai puternic, împreună. Pentru că sportul ne unește.', s: { obiecte: cu(DEVIZA, 'com', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă „Altius”?', var: ['mai sus', 'mai repede', 'mai puternic'], corect: 'mai sus', bine: 'Bravo! Citius: mai repede, Altius: mai sus, Fortius: mai puternic.', rau: '„Citius” e mai repede, „Fortius” e mai puternic. „Altius” înseamnă mai sus.' }, s: { obiecte: DEVIZA } },
  { c: 'B', q: { text: 'Ce cuvânt a fost adăugat devizei olimpice în 2021?', var: ['Communiter, adică împreună', 'Rapidus, adică rapid', 'Victoria, adică victorie'], corect: 'Communiter, adică împreună', bine: 'Corect! Mai repede, mai sus, mai puternic, împreună.', rau: 'În 2021 s-a adăugat cuvântul Communiter, care înseamnă împreună.' } },

  // Imnul și jurământul
  { cap: 3, c: 'B', poza: 'arata', t: 'Imnul olimpic a fost compus de un compozitor grec, pentru primele Jocuri moderne, de la Atena, în 1896. Din 1958 este imnul oficial al mișcării olimpice. Se cântă la ceremoniile de deschidere și de închidere, când se ridică și când se coboară steagul olimpic.', s: { obiecte: IMN } },
  { c: 'B', q: { text: 'Când se cântă imnul olimpic?', var: ['la ridicarea și coborârea steagului olimpic', 'la fiecare gol marcat', 'doar la antrenamente'], corect: 'la ridicarea și coborârea steagului olimpic', bine: 'Bravo! Imnul însoțește steagul olimpic la ceremonii.', rau: 'Imnul olimpic se cântă la ceremonii, când se ridică și când se coboară steagul olimpic.' } },
  { c: 'B', poza: 'arata', t: 'La ceremonia de deschidere, un sportiv din țara gazdă rostește jurământul în numele tuturor sportivilor, ținând de colțul steagului olimpic. Primul jurământ olimpic modern a fost rostit în 1920. Ca la Olympia, unde atleții jurau în fața statuii lui Zeus.', s: { obiecte: cu(JURAMANT, 'mana', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Prin jurământ, sportivii promit să respecte regulile, să concureze cinstit, fără substanțe interzise, adică fără dopaj, și să-și respecte adversarii. Azi jură și arbitrii, și antrenorii.', s: { obiecte: JURAMANT } },
  { c: 'C', poza: 'bucuros', t: 'Și noi am putea face un jurământ al clasei, înainte de jocuri!' },
  { c: 'B', q: { text: 'Ce promit sportivii prin jurământul olimpic?', var: ['să respecte regulile și să concureze cinstit', 'să câștige cu orice preț', 'să nu vorbească cu adversarii'], corect: 'să respecte regulile și să concureze cinstit', bine: 'Corect! Jurământul este o promisiune de fair-play.', rau: 'Jurământul nu cere victoria cu orice preț. Sportivii promit să respecte regulile și să concureze cinstit.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte aceste simboluri olimpice.', s: { obiecte: [], card: { titlu: '⭐ Deviza, imnul și jurământul', randuri: ['Porumbeii și ramura de măslin: pacea', 'Citius, Altius, Fortius: mai repede, mai sus, mai puternic', 'Din 2021, și Communiter: împreună', 'Imnul olimpic: cântat prima dată la Atena, în 1896', 'Jurământul: respect regulile și concurez cinstit'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Porumbeii și măslinul înseamnă pacea. Deviza: Citius, Altius, Fortius – mai repede, mai sus, mai puternic; din 2021, și Communiter – împreună. Jurământul: joc cinstit.' });
  return [
    e('„Citius” înseamnă...', 'mai repede', ['mai sus', 'mai frumos']),
    e('Deviza olimpică este scrisă în limba...', 'latină', ['engleză', 'română']),
    e('„Fortius” înseamnă...', 'mai puternic', ['mai repede', 'mai încet']),
    e('Imnul olimpic a fost cântat prima dată la...', 'Atena', ['Londra', 'București']),
    e('Jurământul olimpic se rostește la ceremonia de...', 'deschidere', ['premiere a orașelor', 'aprindere a luminilor din sat']),
    e('Ramura de măslin este un simbol al...', 'păcii', ['vitezei', 'iernii']),
  ];
}
