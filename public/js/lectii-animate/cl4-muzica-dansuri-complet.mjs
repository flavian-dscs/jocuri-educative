// Muzică și mișcare, clasa a IV-a (varianta Completă): Dansuri populare, de societate și moderne, pe larg – cele trei
// întrebări (lent sau rapid; doi sau trei timpi; singur, în pereche sau în grup); hora lentă și rapidă, „Hora Unirii”
// (versuri de Vasile Alecsandri, 24 ianuarie), sârba, Alunelul, brâul, taraful; valsul („Valurile Dunării”, de Iosif
// Ivanovici) și menuetul, pe trei timpi; pop, hip-hop, samba (Brazilia, doi timpi); exersăm: sortăm dansurile, tactăm
// doi și trei timpi; capcane: valsul și menuetul sunt amândouă ternare, dar diferite; hora lentă e așezată, nu tristă;
// rapid nu înseamnă dezordonat; și dansurile moderne au timpi; aplicăm: programul de dansuri al serbării și regulile de
// siguranță. Varianta De bază: cl4-muzica-dansuri. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-dansuri-complet', baza: 'cl4-muzica-dansuri', titlu: 'Dansuri populare, de societate și moderne', icon: '💃', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['4-muzica-dansuri'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const ROZ = '#fecaca';
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
const ALBT = (k, w, x, y, m = 18) => ({ k, w, m, c: '#ffffff', x, y });
const TREI = [ob('d1', '🪗', 'populare', 120, 140, 80), ob('d2', '🎻', 'de societate', 312, 140, 80), ob('d3', '🎧', 'moderne', 504, 140, 80)];
const INTREBARI = [et('i1', 'lent sau rapid?', 312, 90), et('i2', 'doi sau trei timpi?', 312, 170, ALBASTRU), et('i3', 'singur, în pereche sau în grup?', 312, 250, VERDE)];
const fisa = (nume, emoji, randuri, bg = GALBEN) => [ob('fe', emoji, '', 110, 170, 100), et('fn', nume, 110, 270, bg, 24), ...randuri.map((r, i) => ALBT(`fr${i}`, r, 410, 110 + i * 60, 20))];
const POPULARE = [et('p1', 'hora lentă', 160, 90), et('p2', 'hora rapidă', 464, 90), et('p3', 'sârba', 160, 170), et('p4', 'Alunelul', 464, 170), et('p5', 'brâul', 312, 250)];
// Sortarea: două coloane, cu dansurile puse în ele
const coloane = (st, dr, sus = ['', ''], bgs = [GALBEN, ALBASTRU]) => [
  et('cs', sus[0], 160, 60, bgs[0], 24), et('cd', sus[1], 464, 60, bgs[1], 24),
  ...st.map((w, i) => ALBT(`s${i}`, w, 160, 120 + i * 45, 20)), ...dr.map((w, i) => ALBT(`d${i}`, w, 464, 120 + i * 45, 20)),
];
const TIMPI = [et('t2', 'doi timpi: jos, sus', 160, 150, GALBEN, 22), et('t3', 'trei timpi: jos, dreapta, sus', 450, 150, ALBASTRU, 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi dansăm și ascultăm. Cunoaștem dansuri populare, dansuri de societate și dansuri moderne, apoi învățăm să le deosebim.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'La nunta verișoarei mele s-a dansat și horă, și vals, și dansuri moderne. Toate la aceeași petrecere!' },
  { c: 'B', poza: 'arata', t: 'La multe sărbători e la fel. Ca să le deosebim, ne punem trei întrebări. Dansul e lent sau rapid? Muzica are doi timpi sau trei? Dansăm singuri, în pereche sau toți împreună?', s: { obiecte: INTREBARI } },
  { c: 'B', q: { text: 'Un dans în care toată lumea se prinde de mână în cerc este...', var: ['colectiv', 'individual', 'în pereche'], corect: 'colectiv', bine: 'Corect! Când dansează toți împreună, dansul e colectiv.', rau: 'Când dansează un grup întreg împreună, spunem că dansul e colectiv.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Hora este cel mai cunoscut dans popular românesc: în cerc, cu mâinile prinse. Hora lentă e rară și așezată, hora rapidă e vioaie. Hora Unirii, pe versurile poetului Vasile Alecsandri, se cântă și se dansează de ziua Unirii Principatelor, pe douăzeci și patru ianuarie.', s: { obiecte: fisa('hora', '⭕', ['în cerc, cu mâinile prinse', 'lentă sau rapidă', 'Hora Unirii: 24 ianuarie']) } },
  { c: 'B', poza: 'arata', t: 'Sârba este rapidă și veselă, iar dansatorii se țin adesea pe după umeri. Alunelul are bătăi din picioare, pe un ritm iute. Brâul se dansează în linie, ținându-ne de brâu sau pe după umeri. Muzica lor o cântă adesea un taraf.', s: { obiecte: POPULARE } },
  { c: 'B', poza: 'arata', t: 'Dansurile de societate se dansează la baluri, de obicei în pereche. Valsul se leagănă și se învârte pe trei timpi. Un vals celebru, Valurile Dunării, a fost compus de românul Iosif Ivanovici.', s: { obiecte: fisa('vals', '💃', ['în pereche, cu învârtiri', 'trei timpi: unu, doi, trei', 'Valurile Dunării: Ivanovici'], ALBASTRU) } },
  { c: 'B', poza: 'arata', t: 'Menuetul este un dans vechi, de acum câteva sute de ani, dansat la curțile regilor. Are pași mici, eleganți, și plecăciuni. Și el este pe trei timpi, ca valsul.', s: { obiecte: fisa('menuet', '👑', ['dans de curte, în pereche', 'pași mici, plecăciuni', 'trei timpi'], ALBASTRU) } },
  { c: 'C', poza: 'bucuros', t: 'Menuetul pare un dans de prinți și prințese, cu plecăciuni la fiecare pas!' },
  { c: 'B', poza: 'arata', t: 'Dansurile moderne sunt mai noi. Pe muzica pop dansăm liber. Hip-hopul are mișcări ritmate, uneori sacadate, singur sau în grup. Samba vine din Brazilia, de la carnaval: e rapidă, veselă și pe doi timpi.', s: { obiecte: [ob('m1', '🕺', 'pop', 120, 150, 80), ob('m2', '🧢', 'hip-hop', 312, 150, 80), ob('m3', '🎉', 'samba', 504, 150, 80)] } },
  { c: 'B', q: { text: 'Ce au în comun valsul și menuetul?', var: ['amândouă sunt pe trei timpi', 'amândouă sunt din Brazilia', 'amândouă se dansează în cerc'], corect: 'amândouă sunt pe trei timpi', bine: 'Bravo! Sunt dansuri de societate, ternare, în pereche.', rau: 'Valsul și menuetul sunt dansuri în pereche, pe trei timpi, adică ternare.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Sortăm dansurile. Întâi după tempo: hora lentă și menuetul sunt mai lente. Sârba, Alunelul și samba sunt rapide.', s: { obiecte: coloane(['hora lentă', 'menuetul'], ['sârba', 'Alunelul', 'samba'], ['lente', 'rapide'], [ALBASTRU, ROZ]) } },
  { c: 'B', q: { text: 'Care dans este mai lent?', var: ['hora lentă', 'sârba', 'samba'], corect: 'hora lentă', bine: 'Corect! Hora lentă e rară și așezată.', rau: 'Sârba și samba sunt rapide. Hora lentă, după cum îi spune și numele, e rară.' } },
  { c: 'B', poza: 'arata', t: 'Acum după timpi. Valsul și menuetul sunt ternare, pe trei timpi. Samba și sârba sunt binare, pe doi timpi. Hai să tactăm: la doi timpi, jos, sus. La trei timpi, jos, dreapta, sus.', s: { obiecte: coloane(['samba', 'sârba'], ['valsul', 'menuetul'], ['binare: 2 timpi', 'ternare: 3 timpi']) } },
  { c: 'B', q: { text: 'Pentru samba, cum mișcăm mâna?', var: ['jos, sus', 'jos, dreapta, sus', 'jos, stânga, dreapta, sus'], corect: 'jos, sus', bine: 'Corect! Samba e pe doi timpi: jos, sus.', rau: 'Samba e binară, pe doi timpi. Mâna face două mișcări: jos, sus.' }, s: { obiecte: TIMPI } },
  { c: 'B', poza: 'arata', t: 'Și după cine dansează. Colective: hora, sârba, brâul. În pereche: valsul și menuetul. Hip-hopul poate fi dansat și singur, individual.', s: { obiecte: [et('g1', 'colective: hora, sârba, brâul', 312, 90, GALBEN), et('g2', 'în pereche: valsul, menuetul', 312, 170, ALBASTRU), et('g3', 'individual: hip-hop, pop', 312, 250, VERDE)] } },
  { c: 'B', q: { text: 'Ce fel de dans este brâul?', var: ['colectiv, în linie', 'individual', 'în pereche, cu învârtiri'], corect: 'colectiv, în linie', bine: 'Bravo! Brâul se dansează în linie, toți împreună.', rau: 'La brâu, dansatorii stau în linie și se țin de brâu sau pe după umeri. E un dans colectiv.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: valsul și menuetul sunt amândouă pe trei timpi, dar nu seamănă. Valsul se învârte și alunecă, menuetul are pași mici și plecăciuni. Măsura e aceeași, caracterul e diferit.', s: { obiecte: [ob('v', '💃', 'vals: învârtiri', 180, 150, 90), ob('mn', '👑', 'menuet: plecăciuni', 444, 150, 90)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: hora lentă nu este tristă. Este așezată, solemnă, ca la o sărbătoare mare. Lent nu înseamnă trist.' },
  { c: 'C', poza: 'gandeste', t: 'Și la sârba, care e foarte repede, pot să sar cum vreau eu?' },
  { c: 'B', poza: 'bucuros', t: 'Aceasta e a treia capcană! Rapid nu înseamnă dezordonat. Și la sârba, pașii cad pe timpi, iar tot cercul se mișcă la fel. Altfel ne călcăm pe picioare!' },
  { c: 'B', poza: 'arata', t: 'A patra capcană: și dansurile moderne au timpi și accente. Și la hip-hop ascultăm cu atenție ritmul, ca mișcările să cadă pe bătăi.' },
  { c: 'B', q: { text: 'Hora lentă este...', var: ['așezată și solemnă', 'tristă', 'pe trei timpi, ca valsul'], corect: 'așezată și solemnă', bine: 'Corect! Lent nu înseamnă trist.', rau: 'Hora lentă e rară, așezată, solemnă, nu tristă. Lent nu înseamnă trist.' } },
  { c: 'B', q: { text: 'Valsul și menuetul au aceeași măsură. Sunt la fel?', var: ['nu, au caracter diferit', 'da, sunt identice', 'nu, unul e pe doi timpi'], corect: 'nu, au caracter diferit', bine: 'Bravo! Amândouă sunt ternare, dar valsul se învârte, iar menuetul are pași mici și plecăciuni.', rau: 'Amândouă sunt pe trei timpi, dar diferă caracterul și pașii.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Facem programul de dansuri pentru serbarea clasei. Începem cu o horă, toată clasa în cerc. Urmează un vals, în perechi. Încheiem vesel, cu samba, fiecare cu mișcările lui.', s: { obiecte: [et('a1', '1. hora: toți, în cerc', 312, 90), et('a2', '2. valsul: în perechi', 312, 170, ALBASTRU), et('a3', '3. samba: final vesel', 312, 250, VERDE)] } },
  { c: 'B', poza: 'arata', t: 'Și regulile de siguranță: lăsăm loc între noi, ne ținem de mâini ușor, fără să tragem. La bătăile din picioare nu lovim prea tare. Încălțămintea trebuie să fie bine legată.', s: { obiecte: [et('r1', 'loc între noi', 160, 120, '#fffbea'), et('r2', 'ne ținem ușor', 464, 120, '#fffbea'), et('r3', 'pași pe timpi', 160, 220, '#fffbea'), et('r4', 'șireturi legate', 464, 220, '#fffbea')] } },
  { c: 'B', poza: 'arata', t: 'Iar la sfârșitul serbării, putem chema și părinții într-o horă mare. Hora e dansul care îi adună pe toți, mici și mari.', s: { obiecte: [{ k: 'hm', e: '⭕', m: 110, x: 312, y: 150, l: 'hora mare, cu toții' }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu deschid hora! Iar la vals mă rotesc încet, ca să nu amețesc.' },
  { c: 'B', q: { text: 'Pentru valsul de la serbare, cum ne așezăm?', var: ['în perechi', 'în cerc mare', 'în linie, ca la brâu'], corect: 'în perechi', bine: 'Corect! Valsul se dansează în pereche.', rau: 'Hora e în cerc, brâul în linie, iar valsul se dansează în perechi.' } },
  { c: 'B', q: { text: 'De ce lăsăm loc între noi când dansăm?', var: ['ca să nu ne lovim', 'ca să dansăm mai repede', 'ca să nu auzim muzica'], corect: 'ca să nu ne lovim', bine: 'Bravo! Dansul trebuie să fie vesel și sigur.', rau: 'Lăsăm loc ca să nu ne lovim unii de alții. Siguranța e pe primul loc.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte dansurile.', s: { obiecte: [], card: { titlu: '⭐ Dansurile', randuri: ['Populare: hora lentă și rapidă, sârba, Alunelul, brâul.', 'De societate: valsul și menuetul, în pereche, pe trei timpi.', 'Moderne: pop, hip-hop, samba, care e pe doi timpi.', 'Întrebăm: lent sau rapid? Doi sau trei timpi? Singur, în pereche sau în grup?', 'Dansăm în siguranță, cu pașii pe timpi.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Hora, sârba, Alunelul și brâul sunt populare. Valsul și menuetul sunt de societate, pe trei timpi. Pop, hip-hop și samba sunt moderne.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Hora Unirii se dansează de ziua...', null, 'Unirii Principatelor', ['Crăciunului', 'carnavalului din Brazilia']),
    e('Valurile Dunării este...', null, 'un vals', ['o horă', 'o samba']),
    e('Menuetul are...', null, 'pași mici și plecăciuni', ['bătăi puternice din picioare', 'mișcări de hip-hop']),
    e('Samba este pe...', null, 'doi timpi', ['trei timpi', 'cinci timpi']),
    e('Alunelul are...', null, 'bătăi din picioare', ['plecăciuni de curte', 'învârtiri în pereche']),
    e('Un dans în care dansezi singur este...', null, 'individual', ['colectiv', 'în pereche']),
    e('Hora lentă este...', null, 'rară și așezată', ['tristă', 'rapidă']),
    e('Valsul este un dans...', null, 'ternar', ['binar', 'fără timpi']),
    e('La dans, pașii trebuie să cadă...', null, 'pe timpi', ['oricum', 'numai în pauze']),
  ];
}
