// Educație civică, clasa a IV-a (varianta Completă): Țara natală și, după caz, țara în care locuim, pe larg. Țara natală
// și patria; România (sud-estul Europei, capitala, limba oficială, vecinii, Carpații, Dunărea, Marea Neagră); cetățenia:
// legătura cu statul, cu drepturi și îndatoriri, primită de obicei de la părinți, uneori două cetățenii; românii care
// trăiesc în alte țări; copiii născuți în altă țară decât cea în care locuiesc (incluziv); exersăm: poveștile a trei
// copii; capcane: țara natală nu e mereu țara în care locuiești, nu „încetezi” să fii român dacă pleci, colegul venit din
// altă țară e „de-al nostru”; aplicăm: harta familiei. Întâmplare originală: „Harta familiei lui Andrei”, de Bali.
// Varianta De bază: cl4-civica-tara-natala. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-tara-natala-complet', baza: 'cl4-civica-tara-natala', titlu: 'Țara natală (și țara în care locuim)', icon: '🗺️', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/tari-orase/', programa: ['4-civica-tara-natala'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const HARTA = [ob('h1', '🗺️', 'harta familiei', 312, 100, 110),
  et('h2', '👴 bunicul: născut în România', 312, 210, '#fde68a', 20), et('h3', '👩 mama: născută în România', 312, 260, '#fde68a', 20), et('h4', '🧒 Andrei: născut în Spania', 312, 310, '#bbf7d0', 20)];
const NATALA = [ob('n1', '👶', 'aici m-am născut', 160, 140, 100), ob('n2', '🏠', 'patria', 464, 140, 100),
  et('n3', 'Țara natală = țara în care m-am născut.', 312, 290, '#fde68a', 21)];
const ROMANIA = [
  et('r1', '📍 În sud-estul Europei', 312, 50, '#e5e7eb', 21), et('r2', '🏛️ Capitala: București', 312, 110, '#bfdbfe', 21),
  et('r3', '🗣️ Limba oficială: româna', 312, 170, '#fde68a', 21), et('r4', '🏔️ Carpații, Dunărea, Marea Neagră', 312, 230, '#bbf7d0', 21),
  et('r5', 'Vecini: Ucraina, Rep. Moldova, Bulgaria, Serbia, Ungaria', 312, 300, '#fecaca', 17),
];
const CETATENIE = [et('c1', 'CETĂȚENIA', 312, 50, '#bfdbfe', 26), ob('c2', '🧑', 'eu', 160, 160, 90), { k: 'c3', w: '⟷', m: 50, x: 312, y: 160 }, ob('c4', '🏛️', 'statul', 464, 160, 90),
  et('c5', 'drepturi și îndatoriri', 312, 290, '#fde68a', 22)];
const DOUA = [et('d1', 'ȚARA NATALĂ', 160, 60, '#fde68a', 22), et('d2', 'ȚARA ÎN CARE LOCUIESC', 464, 60, '#bbf7d0', 22),
  ob('d3', '👶', 'unde m-am născut', 160, 170, 90), ob('d4', '🏡', 'unde trăiesc acum', 464, 170, 90),
  et('d5', 'Pot ține la amândouă.', 312, 300, '#bfdbfe', 22)];
const COPII = [
  et('k1', 'Maria: născută în Iași, locuiește în Iași.', 312, 80, '#e5e7eb', 19),
  et('k2', 'Andrei: născut în Spania, locuiește în Brașov.', 312, 170, '#e5e7eb', 19),
  et('k3', 'Elena: născută în Cluj, locuiește în Italia.', 312, 260, '#e5e7eb', 19),
];
const LEAGA = [ob('lg1', '🗣️', 'limba', 110, 140, 80), ob('lg2', '👨‍👩‍👧', 'oamenii dragi', 250, 140, 80), ob('lg3', '🏞️', 'locurile', 390, 140, 80), ob('lg4', '🎶', 'tradițiile', 530, 140, 80)];
const HARTA_MEA = ['Unde m-am născut eu?', 'Unde s-au născut părinții?', 'Unde s-au născut bunicii?', 'Unde locuim acum?'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre țara natală și despre țara în care locuim. Încep cu un proiect al lui Andrei.', s: { obiecte: [ob('gl', '🌍', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Andrei a desenat harta familiei lui. Bunicul și mama s-au născut în România. Andrei s-a născut în Spania, unde au lucrat părinții câțiva ani. Acum toată familia locuiește în Brașov.', s: { obiecte: HARTA } },
  { c: 'C', poza: 'gandeste', t: 'Atunci Andrei e spaniol sau român? Mă încurc!' },
  { c: 'B', poza: 'arata', t: 'Bună întrebare! La sfârșitul lecției o să poți răspunde {singur}. Întâi, să înțelegem câteva cuvinte.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Țara natală este țara în care te-ai născut. I se mai spune patrie, adică țara căreia simți că îi aparții. Pentru mulți copii, țara natală este România.', s: { obiecte: NATALA } },
  { c: 'B', poza: 'arata', t: 'România se află în sud-estul Europei. Capitala ei este Bucureștiul, iar limba oficială este româna. Are munții Carpați, fluviul Dunărea și iese la Marea Neagră. Vecinii ei sunt Ucraina, Republica Moldova, Bulgaria, Serbia și Ungaria.', s: { obiecte: ROMANIA } },
  { c: 'B', q: { text: 'Care este limba oficială a României?', var: ['româna', 'engleza', 'germana'], corect: 'româna', bine: 'Corect! Limba română este limba oficială a țării noastre.', rau: 'Engleza și germana se pot învăța la școală. Limba oficială a României este româna.' } },
  { c: 'B', poza: 'arata', t: 'Un cuvânt nou: cetățenia. Ea este legătura dintre un om și statul lui. Cetățeanul are drepturi, de exemplu dreptul la școală, și îndatoriri, de exemplu să respecte legile. Cetățenia o primim, de obicei, de la părinți.', s: { obiecte: CETATENIE } },
  { c: 'B', poza: 'arata', t: 'Unii oameni au chiar două cetățenii, de exemplu cea română și cea a țării în care s-au născut sau în care trăiesc. Ei sunt cetățeni ai ambelor țări.' },
  { c: 'B', q: { text: 'Ce este cetățenia?', var: ['legătura dintre un om și statul lui', 'o carte de istorie', 'un oraș mare'], corect: 'legătura dintre un om și statul lui', bine: 'Bravo! Cetățenia îi aduce omului drepturi și îndatoriri.', rau: 'Cetățenia nu e un loc și nici o carte. Este legătura dintre un om și statul lui, cu drepturi și îndatoriri.' }, s: { obiecte: CETATENIE } },
  { c: 'B', poza: 'arata', t: 'Mulți români trăiesc acum în alte țări, cu familiile lor. Copiii lor merg acolo la școală, învață limba locului și, adesea, învață și româna, acasă sau la cursuri. Pentru ei, țara natală și țara în care locuiesc pot fi diferite.', s: { obiecte: DOUA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt trei copii. Pentru fiecare, spune-mi care este țara natală și unde locuiește acum.', s: { obiecte: COPII } },
  { c: 'C', poza: 'gandeste', t: 'Maria s-a născut și locuiește în România. Andrei s-a născut în Spania, dar locuiește în România. Elena s-a născut în România, dar locuiește în Italia.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Doar pentru Maria cele două țări sunt aceeași. Andrei și Elena au câte două țări dragi.', s: { obiecte: cu(cu(COPII, 'k1', { bg: '#bbf7d0' }), ['k2', 'k3'], { bg: '#bfdbfe' }) } },
  { c: 'B', q: { text: 'Care este țara natală a Elenei?', var: ['România', 'Italia'], corect: 'România', bine: 'Corect! Elena s-a născut în Cluj, deci țara ei natală este România. În Italia locuiește acum.', rau: 'În Italia, Elena doar locuiește acum. S-a născut în Cluj, deci țara ei natală este România.' }, s: { obiecte: cu(COPII, 'k3', { lumina: true }) } },
  { c: 'B', q: { text: 'Pentru care copil țara natală și țara în care locuiește sunt aceeași?', var: ['Maria', 'Andrei', 'Elena'], corect: 'Maria', bine: 'Bravo! Maria s-a născut în Iași și locuiește tot în Iași.', rau: 'Andrei și Elena locuiesc în altă țară decât cea natală. Maria s-a născut și locuiește în România.' }, s: { obiecte: cu(COPII, 'k1', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: să crezi că țara natală este mereu țara în care locuiești. Nu e așa. Țara natală nu se schimbă niciodată, pentru că te-ai născut o singură dată. Țara în care locuiești se poate schimba.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să crezi că, dacă pleci în altă țară, nu mai ești român. Elena rămâne româncă, vorbește româna cu familia și ține tradițiile de acasă. Și, în același timp, se poate simți bine în Italia.' },
  { c: 'B', q: { text: 'Elena locuiește de trei ani în Italia. Și-a schimbat țara natală?', rostit: 'Elena locuiește de trei ani în Italia. Și-a schimbat țara natală?', var: ['nu, țara natală nu se schimbă', 'da, acum e Italia'], corect: 'nu, țara natală nu se schimbă', bine: 'Corect! Elena s-a născut în România. Asta rămâne la fel oricât ar locui în altă parte.', rau: 'Țara natală e țara nașterii, iar nașterea nu se schimbă. Elena are țara natală România și locuiește acum în Italia.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să crezi că un coleg venit din altă țară nu e de-al nostru. În clasă, toți copiii sunt colegi. Copilul venit de departe are nevoie de prieteni, ca să învețe limba și să se simtă acasă.' },
  { c: 'B', q: { text: 'O colegă nouă, venită din altă țară, nu știe încă bine româna. Ce faci?', var: ['o ajut și mă joc cu ea', 'râd când greșește', 'o las singură'], corect: 'o ajut și mă joc cu ea', bine: 'Foarte frumos! Cu prieteni alături, va învăța româna mult mai repede.', rau: 'Râsul și singurătatea o întristează. O ajuți și te joci cu ea, ca să se simtă acasă.' } },
  { c: 'C', poza: 'gandeste', t: 'Acum știu ce să răspund despre Andrei! Țara lui natală e Spania, dar e și român, ca mama lui, și locuiește în România.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Andrei are o poveste cu două țări, și e o poveste frumoasă. Nu trebuie să aleagă una dintre ele.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplici la tine. Fă și tu harta familiei. Întreabă-i pe părinți și pe bunici unde s-au născut. Pe tablă ai întrebările.', s: { obiecte: [ob('hm', '🗺️', '', 312, 70, 80)], creta: HARTA_MEA, cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Poate afli că bunicii s-au născut în alt județ, că un unchi trăiește în altă țară sau că o străbunică vorbea și altă limbă. Fiecare familie are o poveste.', s: { obiecte: LEAGA, creta: [] } },
  { c: 'B', q: { text: 'Ce te leagă de țara ta natală?', var: ['limba, oamenii, locurile', 'doar o hartă', 'nimic, dacă nu locuiesc acolo'], corect: 'limba, oamenii, locurile', bine: 'Bravo! Și chiar dacă locuiești departe, aceste legături rămân.', rau: 'Legăturile cu țara rămân chiar și de departe: limba, oamenii dragi, locurile, tradițiile.' } },
  { c: 'B', poza: 'arata', t: 'Oriunde locuim, respectăm legile și obiceiurile țării care ne găzduiește. Și putem păstra limba și tradițiile familiei. Așa, un copil poate avea două țări dragi.' },
  { c: 'B', q: { text: 'Familia ta se mută în altă țară. Ce faci acolo?', var: ['respect legile și păstrez limba familiei', 'uit limba română', 'nu respect regulile de acolo'], corect: 'respect legile și păstrez limba familiei', bine: 'Perfect! Așa ești un bun locuitor al noii țări și rămâi legat de țara ta.', rau: 'Nu e nevoie să uiți româna, dar trebuie să respecți legile noii țări. Le poți face pe amândouă.' } },
  { c: 'C', poza: 'bucuros', t: 'Diseară o întreb pe bunica unde s-a născut. Poate are și ea o poveste!' },
  { c: 'B', poza: 'bucuros', t: 'Sigur are! Fiecare poveste de familie e o bucățică din povestea țării. Adu harta familiei la școală și compar-o cu ale colegilor.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre țara natală și țara în care locuim.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Țara natală', randuri: ['Țara natală: țara în care m-am născut. Nu se schimbă.', 'România: în sud-estul Europei, capitala București, limba română.', 'Cetățenia: legătura cu statul, cu drepturi și îndatoriri.', 'Pot locui în altă țară și pot ține la amândouă.', 'Respect legile țării în care trăiesc și păstrez limba familiei.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Țara natală este țara în care te-ai născut. Uneori locuim în altă țară.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Țara natală este țara...', null, 'în care m-am născut', ['pe care am vizitat-o', 'cea mai mare']),
    b('Care este capitala României?', null, 'București', ['Timișoara', 'Galați'], 'Capitala României este Bucureștiul.'),
    b('În ce parte a Europei se află România?', null, 'în sud-est', ['în nord', 'în vest'], 'România se află în sud-estul Europei.'),
    // mediu
    e('Ce este cetățenia?', null, 'legătura dintre om și statul lui', ['un pașaport colorat', 'un oraș'], 'Cetățenia aduce drepturi și îndatoriri.'),
    e('Care dintre aceste țări este vecină cu România?', null, 'Bulgaria', ['Franța', 'Spania'], 'Vecinii României: Ucraina, Republica Moldova, Bulgaria, Serbia, Ungaria.'),
    e('Un copil s-a născut în Germania și locuiește în Arad. Țara lui natală este...', null, 'Germania', ['România'], 'Țara natală este țara în care s-a născut.'),
    // de gândire
    e('Te muți în altă țară. Țara ta natală...', null, 'rămâne aceeași', ['se schimbă imediat', 'dispare'], 'Te-ai născut o singură dată, deci țara natală nu se schimbă.'),
    e('Un coleg nou, venit din altă țară, nu vorbește bine româna. Ce faci?', null, 'îl ajut să învețe', ['râd de el', 'nu vorbesc cu el'], 'În clasă, toți copiii sunt colegi.'),
  ];
}
