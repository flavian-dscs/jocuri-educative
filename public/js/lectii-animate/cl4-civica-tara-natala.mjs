// Educație civică, clasa a IV-a: Apartenența națională – țara natală și, după caz, țara în care locuim. Țara natală
// (țara în care te-ai născut), patria; România: capitala, limba oficială, cetățenii români; copiii care s-au născut în
// altă țară decât cea în care locuiesc acum (incluziv: poți ține la amândouă); ce ne leagă de o țară (limba, oamenii,
// locurile, tradițiile); respectăm legile țării în care trăim și păstrăm limba familiei. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-tara-natala', titlu: 'Țara natală (și țara în care locuim)', icon: '🗺️', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/tari-orase/', programa: ['4-civica-tara-natala'] };
export const CAPITOLE = ['Pornim', 'Țara natală', 'Țara în care locuim', 'Ce ne leagă de țară', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const NATALA = [ob('n1', '👶', 'aici m-am născut', 160, 140, 100), ob('n2', '🗺️', 'țara natală', 464, 140, 100),
  et('n3', 'Țara natală = țara în care m-am născut.', 312, 290, '#fde68a', 21)];
const ROMANIA = [
  et('r1', '🏛️ Capitala: București', 312, 60, '#bfdbfe', 22), et('r2', '🗣️ Limba oficială: româna', 312, 130, '#fde68a', 22),
  et('r3', '🧑‍🤝‍🧑 Cetățenii: cetățeni români', 312, 200, '#bbf7d0', 22), et('r4', '🏔️ Carpații, Dunărea, Marea Neagră', 312, 270, '#e5e7eb', 22),
];
const DOUA = [et('d1', 'ȚARA NATALĂ', 160, 60, '#fde68a', 22), et('d2', 'ȚARA ÎN CARE LOCUIESC', 464, 60, '#bbf7d0', 22),
  ob('d3', '👶', 'unde m-am născut', 160, 170, 90), ob('d4', '🏡', 'unde trăiesc acum', 464, 170, 90),
  et('d5', 'Uneori sunt aceeași țară, alteori nu.', 312, 300, '#bfdbfe', 20)];
const LEAGA = [ob('lg1', '🗣️', 'limba', 110, 140, 80), ob('lg2', '👨‍👩‍👧', 'oamenii dragi', 250, 140, 80), ob('lg3', '🏞️', 'locurile', 390, 140, 80), ob('lg4', '🎶', 'tradițiile', 530, 140, 80)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre țara natală și despre țara în care locuim. Pentru unii copii sunt aceeași țară, pentru alții sunt două țări diferite.', s: { obiecte: [ob('gl', '🌍', '', 312, 160, 150)] } },
  { c: 'C', poza: 'gandeste', t: 'Cum adică două țări? Nu are fiecare om o singură țară?' },

  // Țara natală
  { cap: 1, c: 'B', poza: 'arata', t: 'Hai să vedem. Țara natală este țara în care te-ai născut. I se mai spune patrie. Pentru mulți copii care învață cu mine, țara natală este România.', s: { obiecte: NATALA } },
  { c: 'B', poza: 'arata', t: 'Capitala României este Bucureștiul, iar limba oficială este limba română. Oamenii care au cetățenie română se numesc cetățeni români. Țara noastră are munții Carpați, fluviul Dunărea și iese la Marea Neagră.', s: { obiecte: ROMANIA } },
  { c: 'B', q: { text: 'Ce este țara natală?', var: ['țara în care m-am născut', 'țara în care am fost în vacanță', 'orice țară din Europa'], corect: 'țara în care m-am născut', bine: 'Corect! Țara natală este țara nașterii tale.', rau: 'O vacanță nu face dintr-o țară țara ta natală. Țara natală este țara în care te-ai născut.' }, s: { obiecte: NATALA } },
  { c: 'B', q: { text: 'Care este limba oficială a României?', var: ['româna', 'engleza', 'franceza'], corect: 'româna', bine: 'Bravo! Limba română este limba oficială a țării noastre.', rau: 'Engleza și franceza se învață la școală ca limbi străine. Limba oficială a României este româna.' }, s: { obiecte: ROMANIA } },

  // Țara în care locuim
  { c: 'C', poza: 'gandeste', t: 'Eu m-am născut în România și locuiesc tot aici. Pentru mine e aceeași țară. Dar pentru alți copii?' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, răspunsul la întrebarea ta. Unii copii s-au născut în România, dar locuiesc acum cu părinții în altă țară, de exemplu în Italia, în Spania sau în Germania. Alții s-au născut în altă țară și locuiesc acum în România.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Pentru ei, țara natală și țara în care locuiesc sunt diferite. Și e foarte bine așa! Poți ține la amândouă: la țara în care te-ai născut și la țara care te-a primit.', s: { obiecte: cu(DOUA, 'd5', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Verișoara mea s-a născut în Italia. Vorbește și română, și italiană. Vara vine la noi, la bunici!' },
  { c: 'B', q: { text: 'Ana s-a născut în Spania și acum locuiește în România. Care este țara ei natală?', var: ['Spania', 'România'], corect: 'Spania', bine: 'Corect! Spania este țara în care s-a născut. România este țara în care locuiește acum.', rau: 'Țara natală este țara nașterii. Ana s-a născut în Spania. În România locuiește acum.' } },
  { c: 'B', q: { text: 'Un coleg nou s-a născut în altă țară. Cum îl primești?', var: ['îl ajut să se simtă acasă', 'îi spun că nu e de-al nostru', 'nu vorbesc cu el'], corect: 'îl ajut să se simtă acasă', bine: 'Foarte frumos! E colegul nostru, la fel ca toți ceilalți.', rau: 'Locul nașterii nu-l face mai puțin coleg. Îl ajuți să se simtă acasă în clasa voastră.' } },

  // Ce ne leagă de țară
  { cap: 3, c: 'B', poza: 'arata', t: 'Ce ne leagă de o țară? Limba pe care o vorbim, oamenii dragi, locurile pe care le cunoaștem și tradițiile pe care le ținem.', s: { obiecte: LEAGA } },
  { c: 'B', poza: 'arata', t: 'Oriunde am locui, respectăm legile și obiceiurile țării care ne găzduiește. Și, în același timp, putem păstra limba și tradițiile familiei noastre.' },
  { c: 'B', q: { text: 'Mihai locuiește în Germania, dar s-a născut în România. Ce poate face?', var: ['vorbește și româna, și germana', 'trebuie să uite româna', 'nu are voie să învețe germana'], corect: 'vorbește și româna, și germana', bine: 'Bravo! Poate păstra limba familiei și poate învăța limba țării în care trăiește.', rau: 'Nimeni nu trebuie să-și uite limba. Mihai poate vorbi și româna, și germana.' } },
  { c: 'C', poza: 'bucuros', t: 'Atunci fiecare copil are o poveste a lui: unde s-a născut și unde trăiește acum.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Întreabă-ți familia despre povestea voastră: unde te-ai născut tu, unde s-au născut părinții și bunicii. Poate afli lucruri care te surprind.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre țara natală.', s: { obiecte: [], card: { titlu: '⭐ Țara natală', randuri: ['Țara natală: țara în care m-am născut.', 'România: capitala București, limba oficială româna.', 'Uneori locuim în altă țară decât țara natală.', 'Putem ține și la țara natală, și la țara în care locuim.', 'Respectăm legile țării în care trăim și păstrăm limba familiei.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Țara natală este țara în care te-ai născut. Uneori locuim în altă țară.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Țara natală este țara...', null, 'în care m-am născut', ['pe care am vizitat-o', 'cea mai mare din lume']),
    e('Care este capitala României?', null, 'București', ['Constanța', 'Brașov'], 'Capitala României este Bucureștiul.'),
    e('Cum se numesc oamenii cu cetățenie română?', null, 'cetățeni români', ['turiști', 'vizitatori'], 'Cei care au cetățenie română sunt cetățeni români.'),
    e('Un copil născut în Italia locuiește acum în România. Țara lui natală este...', null, 'Italia', ['România'], 'Țara natală este țara în care s-a născut.'),
    e('Ce ne leagă de o țară?', null, 'limba, oamenii, locurile', ['doar banii', 'doar vacanțele'], 'Ne leagă limba, oamenii dragi, locurile și tradițiile.'),
    e('Locuiești în altă țară. Ce faci cu legile ei?', null, 'le respect', ['nu le respect', 'le schimb eu'], 'Respectăm legile țării în care trăim.'),
  ];
}
