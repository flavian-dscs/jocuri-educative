// Muzică și mișcare, clasa a IV-a (varianta Integrală): Dansuri populare, de societate și moderne — toată lecția de la
// școală, spusă concis. Ce știm deja: măsura binară (tare – slab, jos – sus) și ternară (tare – slab – slab, jos – dreapta
// – sus); lent și rapid. Dansuri populare (în popor, dansul se numește „joc”): hora lentă și rapidă, „Hora Unirii”
// (versuri de Vasile Alecsandri, 24 ianuarie), sârba, Alunelul, brâul; taraful, costumul popular. Dansuri de societate:
// valsul („Valurile Dunării”, de Iosif Ivanovici), menuetul (dans vechi de curte), amândouă pe trei timpi. Dansuri moderne:
// pop, hip-hop, samba (Brazilia, carnaval, doi timpi). Le deosebim: lente sau rapide, binare sau ternare, individuale, în
// pereche sau colective. Exersăm: sortăm, tactăm. Capcane: valsul și menuetul, hora lentă nu e tristă, rapid nu e
// dezordonat, și dansurile moderne au timpi. Aplicăm: programul serbării, siguranța.
// Varianta De bază: cl4-muzica-dansuri. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-dansuri-integral', baza: 'cl4-muzica-dansuri', titlu: 'Dansuri populare, de societate și moderne', icon: '💃', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['4-muzica-dansuri'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Dansuri populare', 'Dansuri de societate', 'Dansuri moderne', 'Cum le deosebim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const ROZ = '#fecaca';
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
const ALBT = (k, w, x, y, m = 18) => ({ k, w, m, c: '#ffffff', x, y });
const TREI = [ob('d1', '🪗', 'populare', 120, 140, 80), ob('d2', '🎻', 'de societate', 312, 140, 80), ob('d3', '🎧', 'moderne', 504, 140, 80)];
const TIMPI = [et('t2', 'doi timpi: tare, slab', 160, 110, GALBEN, 22), ALBT('t2b', 'mâna: jos, sus', 160, 170, 20), et('t3', 'trei timpi: tare, slab, slab', 460, 110, ALBASTRU, 22), ALBT('t3b', 'mâna: jos, dreapta, sus', 460, 170, 20), et('t4', 'binar = doi timpi · ternar = trei timpi', 312, 270, '#fffbea', 20)];
const fisa = (nume, emoji, randuri, bg = GALBEN) => [ob('fe', emoji, '', 110, 170, 100), et('fn', nume, 110, 270, bg, 24), ...randuri.map((r, i) => ALBT(`fr${i}`, r, 410, 110 + i * 60, 20))];
const POPULARE = (lum = []) => [['p1', 'hora lentă', 160, 90], ['p2', 'hora rapidă', 464, 90], ['p3', 'sârba', 160, 170], ['p4', 'Alunelul', 464, 170], ['p5', 'brâul', 312, 250]].map(([k, w, x, y], i) => ({ ...et(k, w, x, y), lumina: lum.includes(i) }));
const MODERNE = [ob('m1', '🕺', 'pop', 120, 150, 80), ob('m2', '🧢', 'hip-hop', 312, 150, 80), ob('m3', '🎉', 'samba', 504, 150, 80)];
const INTREBARI = [et('i1', 'lent sau rapid?', 312, 90), et('i2', 'doi sau trei timpi?', 312, 170, ALBASTRU), et('i3', 'singur, în pereche sau în grup?', 312, 250, VERDE)];
// Sortarea: două coloane, cu dansurile puse în ele
const coloane = (st, dr, sus = ['', ''], bgs = [GALBEN, ALBASTRU]) => [
  et('cs', sus[0], 160, 60, bgs[0], 24), et('cd', sus[1], 464, 60, bgs[1], 24),
  ...st.map((w, i) => ALBT(`s${i}`, w, 160, 120 + i * 45, 20)), ...dr.map((w, i) => ALBT(`d${i}`, w, 464, 120 + i * 45, 20)),
];
const CINE = [et('g1', 'colective: hora, sârba, brâul', 312, 90, GALBEN), et('g2', 'în pereche: valsul, menuetul', 312, 170, ALBASTRU), et('g3', 'individual: hip-hop, pop', 312, 250, VERDE)];
const SERBARE = [et('a1', '1. hora: toți, în cerc', 312, 90), et('a2', '2. valsul: în perechi', 312, 170, ALBASTRU), et('a3', '3. samba: final vesel', 312, 250, VERDE)];
const SIGURANTA = [et('r1', 'loc între noi', 160, 120, '#fffbea'), et('r2', 'ne ținem ușor', 464, 120, '#fffbea'), et('r3', 'pași pe timpi', 160, 220, '#fffbea'), et('r4', 'șireturi legate', 464, 220, '#fffbea')];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi parcurgem toată lecția despre dansuri: dansurile populare, dansurile de societate și dansurile moderne. Apoi învățăm să le deosebim după muzică și după mișcare.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'La nunta verișoarei mele s-a dansat și horă, și vals, și dansuri moderne. Toate la aceeași petrecere!' },
  { c: 'B', poza: 'arata', t: 'La multe sărbători e la fel. Ca să le deosebim, ne amintim întâi câteva lucruri despre ritm.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Muzica are timpi, iar primul timp din fiecare măsură e tare. Măsura de doi timpi, numită binară, sună tare, slab, iar mâna tactează jos, sus. Măsura de trei timpi, numită ternară, sună tare, slab, slab, iar mâna tactează jos, dreapta, sus.', s: { obiecte: TIMPI } },
  { c: 'B', q: { text: 'Cum sună o măsură ternară?', var: ['tare, slab, slab', 'tare, slab', 'slab, slab, tare'], corect: 'tare, slab, slab', bine: 'Corect! Trei timpi, primul tare.', rau: 'Ternar înseamnă trei timpi, iar primul e tare: tare, slab, slab.' }, s: { obiecte: TIMPI } },
  { c: 'B', poza: 'arata', t: 'Știi și că muzica poate fi lentă sau rapidă. Pașii dansului urmează muzica: pe muzică lentă pășim rar, pe muzică rapidă pășim des.' },

  // Dansuri populare
  { cap: 2, c: 'B', poza: 'arata', t: 'Dansurile populare sunt dansurile poporului, moștenite din bătrâni. La sat, dansului i se spune joc: mergem la joc, ne prindem în joc. Muzica lor o cântă adesea un taraf, iar dansatorii poartă uneori costume populare.', s: { obiecte: POPULARE() } },
  { c: 'B', poza: 'arata', t: 'Hora este cel mai cunoscut dans popular românesc: în cerc, cu mâinile prinse, toți împreună. Hora lentă e rară și așezată, hora rapidă e vioaie.', s: { obiecte: fisa('hora', '⭕', ['în cerc, cu mâinile prinse', 'lentă sau rapidă', 'dansul care îi adună pe toți']) } },
  { c: 'B', poza: 'arata', t: 'Hora Unirii, pe versurile poetului Vasile Alecsandri, se cântă și se dansează pe douăzeci și patru ianuarie, de ziua Unirii Principatelor. Hora e un semn de unire: toți se țin de mână.', s: { obiecte: fisa('Hora Unirii', '🇷🇴', ['versuri: Vasile Alecsandri', '24 ianuarie', 'Unirea Principatelor'], VERDE) } },
  { c: 'B', q: { text: 'În ce zi se dansează Hora Unirii?', rostit: 'În ce zi se dansează Hora Unirii?', var: ['pe douăzeci și patru ianuarie', 'pe întâi iunie', 'de Crăciun'], corect: 'pe douăzeci și patru ianuarie', bine: 'Corect! De ziua Unirii Principatelor.', rau: 'Hora Unirii se dansează pe douăzeci și patru ianuarie, de ziua Unirii Principatelor.' } },
  { c: 'B', poza: 'arata', t: 'Sârba este rapidă și veselă, iar dansatorii se țin adesea pe după umeri. Alunelul are bătăi din picioare, pe un ritm iute. Brâul se dansează în linie, ținându-ne de brâu sau pe după umeri.', s: { obiecte: POPULARE([2, 3, 4]) } },
  { c: 'B', q: { text: 'Ce dans popular se dansează în linie, cu dansatorii ținându-se de brâu?', var: ['brâul', 'hora', 'valsul'], corect: 'brâul', bine: 'Bravo! Numele dansului vine chiar de la brâu.', rau: 'Hora se dansează în cerc, valsul în pereche. Dansul în linie, ținându-ne de brâu, este brâul.' }, s: { obiecte: POPULARE([4]) } },
  { c: 'B', q: { text: 'Cum se dansează hora?', var: ['în cerc, cu mâinile prinse', 'în pereche, cu învârtiri', 'fiecare singur'], corect: 'în cerc, cu mâinile prinse', bine: 'Corect! Hora e un dans colectiv, în cerc.', rau: 'Valsul are învârtiri în pereche. Hora se dansează în cerc, cu mâinile prinse.' } },

  // Dansuri de societate
  { cap: 3, c: 'B', poza: 'arata', t: 'Dansurile de societate se dansează la baluri și la petreceri, de obicei în pereche. Valsul se leagănă și se învârte pe trei timpi: unu, doi, trei. A devenit celebru la Viena, în Austria.', s: { obiecte: fisa('vals', '💃', ['în pereche, cu învârtiri', 'trei timpi: unu, doi, trei', 'celebru la Viena'], ALBASTRU) } },
  { c: 'B', poza: 'arata', t: 'Un vals celebru, Valurile Dunării, a fost compus de românul Iosif Ivanovici. Se cântă și astăzi în multe țări.', s: { obiecte: fisa('vals', '🌊', ['Valurile Dunării', 'compus de Iosif Ivanovici', 'trei timpi'], ALBASTRU) } },
  { c: 'B', poza: 'arata', t: 'Menuetul este un dans vechi, de acum câteva sute de ani, dansat la curțile regilor. Are pași mici, eleganți, și plecăciuni. Și el este pe trei timpi, ca valsul.', s: { obiecte: fisa('menuet', '👑', ['dans de curte, în pereche', 'pași mici, plecăciuni', 'trei timpi'], ALBASTRU) } },
  { c: 'C', poza: 'bucuros', t: 'Menuetul pare un dans de prinți și prințese, cu plecăciuni la fiecare pas!' },
  { c: 'B', q: { text: 'Ce au în comun valsul și menuetul?', var: ['amândouă sunt pe trei timpi', 'amândouă sunt din Brazilia', 'amândouă se dansează în cerc'], corect: 'amândouă sunt pe trei timpi', bine: 'Bravo! Sunt dansuri de societate, ternare, în pereche.', rau: 'Valsul și menuetul sunt dansuri în pereche, pe trei timpi, adică ternare.' } },
  { c: 'B', q: { text: 'Cine a compus valsul Valurile Dunării?', var: ['Iosif Ivanovici', 'Vasile Alecsandri', 'nimeni, e popular'], corect: 'Iosif Ivanovici', bine: 'Corect! Un compozitor român, cunoscut în toată lumea pentru acest vals.', rau: 'Vasile Alecsandri a scris versurile Horei Unirii. Valurile Dunării e compus de Iosif Ivanovici.' } },

  // Dansuri moderne
  { cap: 4, c: 'B', poza: 'arata', t: 'Dansurile moderne sunt mai noi. Pe muzica pop dansăm liber, fiecare cum simte. Hip-hopul are mișcări ritmate, uneori sacadate, adică tăiate scurt, și se dansează singur sau în grup.', s: { obiecte: MODERNE } },
  { c: 'B', poza: 'arata', t: 'Samba vine din Brazilia, de la marele carnaval. Este rapidă, veselă și pe doi timpi.', s: { obiecte: fisa('samba', '🎉', ['din Brazilia, de la carnaval', 'rapidă și veselă', 'doi timpi'], VERDE) } },
  { c: 'B', q: { text: 'Din ce țară vine samba?', var: ['din Brazilia', 'din Austria', 'din România'], corect: 'din Brazilia', bine: 'Bravo! Samba e dansul carnavalului din Brazilia.', rau: 'Valsul a devenit celebru la Viena, în Austria. Samba vine din Brazilia.' } },
  { c: 'B', q: { text: 'Pe ce muzică dansăm liber, fiecare cum simte?', var: ['pe muzica pop', 'pe menuet', 'pe Hora Unirii'], corect: 'pe muzica pop', bine: 'Corect! La muzica pop, mișcările sunt libere.', rau: 'Menuetul și hora au pași știuți. Pe muzica pop dansăm liber.' } },

  // Cum le deosebim
  { cap: 5, c: 'B', poza: 'arata', t: 'Ca să deosebim dansurile, ne punem trei întrebări. Dansul e lent sau rapid? Muzica are doi timpi sau trei? Dansăm singuri, în pereche sau toți împreună?', s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'După tempo: hora lentă și menuetul sunt lente. Sârba, Alunelul și samba sunt rapide.', s: { obiecte: coloane(['hora lentă', 'menuetul'], ['sârba', 'Alunelul', 'samba'], ['lente', 'rapide'], [ALBASTRU, ROZ]) } },
  { c: 'B', poza: 'arata', t: 'După timpi: valsul și menuetul sunt ternare, pe trei timpi. Alunelul și samba sunt binare, pe doi timpi.', s: { obiecte: coloane(['Alunelul', 'samba'], ['valsul', 'menuetul'], ['binare: 2 timpi', 'ternare: 3 timpi']) } },
  { c: 'B', poza: 'arata', t: 'După cine dansează: hora, sârba și brâul sunt colective, toți împreună. Valsul și menuetul sunt în pereche. Pe muzica pop sau la hip-hop putem dansa și singuri: dansul e individual.', s: { obiecte: CINE } },
  { c: 'B', q: { text: 'Un dans în care toată lumea se prinde de mână în cerc este...', var: ['colectiv', 'individual', 'în pereche'], corect: 'colectiv', bine: 'Corect! Când dansează toți împreună, dansul e colectiv.', rau: 'Când dansează un grup întreg împreună, spunem că dansul e colectiv.' }, s: { obiecte: CINE } },
  { c: 'B', q: { text: 'Valsul este un dans...', var: ['ternar, în pereche', 'binar, colectiv', 'individual, fără timpi'], corect: 'ternar, în pereche', bine: 'Bravo! Trei timpi și doi dansatori care se învârt împreună.', rau: 'Valsul e pe trei timpi, deci ternar, și se dansează în pereche.' } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Tactăm împreună. Pe un vals: jos, dreapta, sus, cu primul timp mai apăsat. Pe samba: jos, sus, repede.', s: { obiecte: TIMPI } },
  { c: 'B', q: { text: 'Pentru samba, cum mișcăm mâna?', var: ['jos, sus', 'jos, dreapta, sus', 'jos, stânga, dreapta, sus'], corect: 'jos, sus', bine: 'Corect! Samba e pe doi timpi: jos, sus.', rau: 'Samba e binară, pe doi timpi. Mâna face două mișcări: jos, sus.' }, s: { obiecte: TIMPI } },
  { c: 'B', q: { text: 'Care dans este mai lent?', var: ['hora lentă', 'sârba', 'samba'], corect: 'hora lentă', bine: 'Corect! Hora lentă e rară și așezată.', rau: 'Sârba și samba sunt rapide. Hora lentă, după cum îi spune și numele, e rară.' } },
  { c: 'B', q: { text: 'Auzi o muzică pe trei timpi, iar perechile fac pași mici și plecăciuni. Ce dans este?', var: ['menuetul', 'samba', 'brâul'], corect: 'menuetul', bine: 'Bravo, l-ai recunoscut! Pașii mici și plecăciunile sunt ale menuetului.', rau: 'Samba și brâul nu sunt pe trei timpi. Pașii mici și plecăciunile arată menuetul.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum recunosc dansul după trei lucruri: viteză, timpi și cine dansează!' },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: valsul și menuetul sunt amândouă pe trei timpi, dar nu seamănă. Valsul se învârte și alunecă, menuetul are pași mici și plecăciuni. Măsura e aceeași, caracterul e diferit.', s: { obiecte: [ob('v', '💃', 'vals: învârtiri', 180, 150, 90), ob('mn', '👑', 'menuet: plecăciuni', 444, 150, 90)] } },
  { c: 'B', poza: 'arata', t: 'A doua: hora lentă nu este tristă. Este așezată, solemnă, ca la o sărbătoare mare. Lent nu înseamnă trist.' },
  { c: 'C', poza: 'gandeste', t: 'Și la sârba, care e foarte repede, pot să sar cum vreau eu?' },
  { c: 'B', poza: 'bucuros', t: 'Aceasta e a treia capcană! Rapid nu înseamnă dezordonat. Și la sârba, pașii cad pe timpi, iar tot grupul se mișcă la fel. A patra: și dansurile moderne au timpi, iar mișcările cad pe bătăi.' },
  { c: 'B', q: { text: 'Hora lentă este...', var: ['așezată și solemnă', 'tristă', 'dezordonată'], corect: 'așezată și solemnă', bine: 'Corect! Lent nu înseamnă trist.', rau: 'Hora lentă e rară, așezată, solemnă, nu tristă. Lent nu înseamnă trist.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Facem programul de dansuri pentru serbarea clasei. Începem cu o horă, toată clasa în cerc. Urmează un vals, în perechi. Încheiem vesel, cu samba.', s: { obiecte: SERBARE } },
  { c: 'B', poza: 'arata', t: 'Și regulile de siguranță: lăsăm loc între noi, ne ținem de mâini ușor, fără să tragem. La bătăile din picioare nu lovim prea tare. Șireturile trebuie să fie bine legate.', s: { obiecte: SIGURANTA } },
  { c: 'B', q: { text: 'Pentru valsul de la serbare, cum ne așezăm?', var: ['în perechi', 'în cerc mare', 'în linie, ca la brâu'], corect: 'în perechi', bine: 'Corect! Valsul se dansează în pereche.', rau: 'Hora e în cerc, brâul în linie, iar valsul se dansează în perechi.' }, s: { obiecte: SERBARE } },
  { c: 'B', q: { text: 'De ce lăsăm loc între noi când dansăm?', var: ['ca să nu ne lovim', 'ca să dansăm mai repede', 'ca să nu auzim muzica'], corect: 'ca să nu ne lovim', bine: 'Bravo! Dansul trebuie să fie vesel și sigur.', rau: 'Lăsăm loc ca să nu ne lovim unii de alții. Siguranța e pe primul loc.' }, s: { obiecte: SIGURANTA } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Populare: hora lentă și rapidă, sârba, Alunelul, brâul.', 'Hora Unirii: versuri de Vasile Alecsandri, pe douăzeci și patru ianuarie.', 'De societate: valsul și menuetul, în pereche, pe trei timpi.', 'Valurile Dunării: un vals de Iosif Ivanovici.', 'Moderne: pop, hip-hop și samba, din Brazilia, pe doi timpi.', 'Întrebăm: lent sau rapid? Doi sau trei timpi? Singur, în pereche sau în grup?', 'Dansăm în siguranță, cu pașii pe timpi.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['joc: dans popular, în vorbirea de la sat', 'binar: pe doi timpi', 'ternar: pe trei timpi', 'colectiv: dansat de toți împreună', 'individual: dansat de unul singur', 'menuet: dans vechi de curte, cu plecăciuni'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Dansuri populare românești: hora lentă și hora rapidă (în cerc, cu mâinile prinse), sârba, Alunelul (cu bătăi din picioare), brâul (în linie).',
    '„Hora Unirii”, pe versurile lui Vasile Alecsandri, se dansează pe 24 ianuarie, de ziua Unirii Principatelor.',
    'Dansuri de societate: valsul și menuetul, în pereche, pe trei timpi (ternare). „Valurile Dunării” este un vals de Iosif Ivanovici.',
    'Dansuri moderne: pop (mișcări libere), hip-hop (mișcări ritmate), samba (din Brazilia, rapidă, pe doi timpi).',
    'Deosebim dansurile: lente sau rapide; binare (doi timpi) sau ternare (trei timpi); individuale, în pereche sau colective.',
    'Lent nu înseamnă trist, iar rapid nu înseamnă dezordonat: pașii cad pe timpi.',
  ],
  cuvinte: [
    { cuvant: 'joc', sens: 'dans popular, în vorbirea de la sat' },
    { cuvant: 'binar', sens: 'pe doi timpi (tare, slab)' },
    { cuvant: 'ternar', sens: 'pe trei timpi (tare, slab, slab)' },
    { cuvant: 'colectiv', sens: 'dansat de toți împreună' },
    { cuvant: 'individual', sens: 'dansat de unul singur' },
    { cuvant: 'menuet', sens: 'dans vechi de curte, cu pași mici și plecăciuni' },
  ],
  intrebari: [
    { q: 'Numește trei dansuri populare românești.', r: 'De exemplu: hora, sârba, brâul (sau Alunelul).' },
    { q: 'Pe câți timpi sunt valsul și menuetul?', r: 'Pe trei timpi (sunt ternare).' },
    { q: 'Ce fel de dans este hora: individual, în pereche sau colectiv?', r: 'Colectiv: se dansează în cerc, toți împreună.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Hora, sârba, Alunelul și brâul sunt populare. Valsul și menuetul sunt de societate, pe trei timpi. Pop, hip-hop și samba sunt moderne.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Hora se dansează...', null, 'în cerc, cu mâinile prinse', ['în pereche', 'fiecare singur'], 'Hora: toți în cerc, cu mâinile prinse.'),
    e('Valsul se dansează de obicei...', null, 'în pereche', ['în linie', 'în cerc mare']),
    e('Samba vine din...', null, 'Brazilia', ['România', 'Austria'], 'Samba e dansul carnavalului din Brazilia.'),
    e('Care este un dans popular românesc?', null, 'sârba', ['valsul', 'samba']),
    // mediu
    e('Hora Unirii se dansează de ziua...', null, 'Unirii Principatelor', ['Crăciunului', 'carnavalului din Brazilia'], 'Pe douăzeci și patru ianuarie, de ziua Unirii Principatelor.'),
    e('Valurile Dunării este...', null, 'un vals', ['o horă', 'o samba'], 'Un vals compus de Iosif Ivanovici.'),
    e('Menuetul are...', null, 'pași mici și plecăciuni', ['bătăi puternice din picioare', 'mișcări de hip-hop']),
    e('Alunelul are...', null, 'bătăi din picioare', ['plecăciuni de curte', 'învârtiri în pereche']),
    e('La sat, dansului popular i se spune și...', null, 'joc', ['bal', 'carnaval'], 'Mergem la joc, ne prindem în joc: așa se spune la sat.'),
    // de gândire
    e('Valsul este un dans...', null, 'ternar', ['binar', 'fără timpi'], 'Valsul e pe trei timpi: ternar.'),
    e('Samba este pe...', null, 'doi timpi', ['trei timpi', 'cinci timpi'], 'Samba e binară: doi timpi, jos, sus.'),
    e('Un dans în care dansezi singur este...', null, 'individual', ['colectiv', 'în pereche']),
    e('Hora lentă este...', null, 'rară și așezată', ['tristă', 'rapidă'], 'Lent nu înseamnă trist.'),
    e('Valsul și menuetul au aceeași măsură. Ce le deosebește?', null, 'caracterul și pașii', ['numărul de timpi', 'nimic'], 'Amândouă sunt pe trei timpi, dar valsul se învârte, iar menuetul are pași mici și plecăciuni.'),
  ];
}
