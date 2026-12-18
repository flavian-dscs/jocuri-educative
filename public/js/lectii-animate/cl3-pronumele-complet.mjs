// Limba și literatura română, clasa a III-a (varianta Completă): pronumele personal – de ce avem nevoie de el (un text
// fără pronume se repetă), definiția (ține locul unui substantiv; pronume = în locul numelui), persoana și numărul
// (I: eu, noi; a II-a: tu, voi; a III-a: el, ea, ei, ele), genul la persoana a III-a; persoana ține de rol, nu de om
// (Ana spune „eu”, Radu îi spune „tu”); ei, ele: băieți și grupuri amestecate, fete; substantivele de tipul „creion –
// creioane” se înlocuiesc cu „ele”, iar „copaci” cu „ei”; acordul verbului (a fi, a avea); capcane: rostim „ieu, ia”,
// dar scriem „eu, ea”; noi față de voi; pronumele care încurcă cititorul; aplicăm: pronumele de politețe
// (dumneavoastră, dumneata, dumnealui, dumneaei) și un bilet pentru bunica. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-pronumele-complet', baza: 'cl3-pronumele', titlu: 'Pronumele personal: eu, tu, el, ea, noi, voi, ei, ele', icon: '🙋', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-pronumele-personal'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const MATEI = [
  { k: 'em', e: '🚲', x: 312, y: 70, m: 80 },
  ...coloanaCuv([
    ['m1', 'Matei are o bicicletă.'],
    ['m2', 'Matei spală bicicleta.'],
    ['m3', 'Apoi Matei pleacă cu bicicleta în parc.'],
  ], 170, { m: 22 }, 70),
];
const MATEI_BINE = [
  { k: 'em', e: '🚲', x: 312, y: 70, m: 80 },
  ...coloanaCuv([
    ['m1', 'Matei are o bicicletă.'],
    ['m2', 'El o spală.'],
    ['m3', 'Apoi pleacă cu ea în parc.'],
  ], 170, { m: 22, bg: '#bbf7d0' }, 70),
];
// tabelul persoanelor: persoana, singular, plural
const PERSOANE = (lumina) => [
  { k: 'h1', w: 'singular', m: 22, c: '#fde68a', x: 360, y: 45 },
  { k: 'h2', w: 'plural', m: 22, c: '#fde68a', x: 530, y: 45 },
  ...[['p1', 'I: cine vorbește', 'eu', 'noi'], ['p2', 'a II-a: cu cine vorbim', 'tu', 'voi'], ['p3', 'a III-a: despre cine vorbim', 'el, ea', 'ei, ele']].flatMap(([k, w, s, p], i) => [
    { k, w, box: true, bg: '#bfdbfe', m: 15, x: 150, y: 130 + i * 95, lumina: lumina === k },
    { k: `${k}s`, w: s, box: true, m: 26, x: 360, y: 130 + i * 95, lumina: lumina === k },
    { k: `${k}p`, w: p, box: true, m: 26, x: 530, y: 130 + i * 95, lumina: lumina === k },
  ]),
];
const DIALOG = [
  { k: 'em', e: '👧💬👦', x: 312, y: 70, m: 70 },
  ...coloanaCuv([
    ['d1', 'Ana: Eu am adus mingea. Tu ai adus coarda?'],
    ['d2', 'Radu: Da! Noi avem tot ce ne trebuie.'],
    ['d3', 'Radu, colegilor: Ea a adus mingea!'],
  ], 170, { m: 20, bg: '#fde68a' }, 75),
];
const GEN = coloanaCuv([
  ['g1', 'bunicul → el      bunica → ea'],
  ['g2', 'băieții → ei      fetele → ele'],
  ['g3', 'Mihai și Ana → ei'],
], 110, { m: 24 }, 95);
const OBIECTE = coloanaCuv([
  ['o1', 'un creion, două creioane → ele'],
  ['o2', 'un caiet, două caiete → ele'],
  ['o3', 'un copac, doi copaci → ei'],
], 110, { m: 24, bg: '#e0f2fe' }, 95);
// verbul a fi și verbul a avea, pe persoane
const verb = (lista, bg) => lista.flatMap(([p, v], i) => [
  { k: `vp${i}`, w: p, box: true, bg: '#fde68a', m: 22, x: i < 3 ? 90 : 400, y: 90 + (i % 3) * 100 },
  { k: `vv${i}`, w: v, box: true, bg, m: 22, x: i < 3 ? 220 : 530, y: 90 + (i % 3) * 100 },
]);
const FI = verb([['eu', 'sunt'], ['tu', 'ești'], ['el, ea', 'este'], ['noi', 'suntem'], ['voi', 'sunteți'], ['ei, ele', 'sunt']], '#bbf7d0');
const AVEA = verb([['eu', 'am'], ['tu', 'ai'], ['el, ea', 'are'], ['noi', 'avem'], ['voi', 'aveți'], ['ei, ele', 'au']], '#bfdbfe');
const POLITETE = coloanaCuv([
  ['l1', 'dumneavoastră: cel mai politicos'],
  ['l2', 'dumneata: pentru cineva apropiat'],
  ['l3', 'dumnealui, dumneaei: despre cineva'],
], 110, { m: 24, bg: '#fbcfe8' }, 90);
const BILET = [
  { k: 'em', e: '✉️', x: 560, y: 60, m: 60 },
  ...coloanaCuv([
    ['b1', 'Dragă bunico,'],
    ['b2', 'Eu și Ana venim duminică la tine.'],
    ['b3', 'Noi aducem prăjituri.'],
    ['b4', 'Tu ne pregătești ceai de tei?'],
  ], 90, { m: 22 }, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi lucrăm pe larg cu pronumele personal. Aflăm ce este, care sunt cele trei persoane, cum se potrivește cu verbul și cum vorbim politicos.' },
  { c: 'C', poza: 'gandeste', t: 'Pronumele sunt cuvintele mici care țin locul altora, nu?' },
  { c: 'B', poza: 'arata', t: 'Exact. Ascultă întâi un text fără ele. Matei are o bicicletă. Matei spală bicicleta. Apoi Matei pleacă cu bicicleta în parc.', s: { obiecte: MATEI } },
  { c: 'C', poza: 'bucuros', t: 'Matei, Matei, Matei! Parcă e un ecou.' },
  { c: 'B', poza: 'arata', t: 'Cu pronume, textul sună firesc. Matei are o bicicletă. El o spală. Apoi pleacă cu ea în parc. El ține locul cuvântului Matei, iar ea ține locul cuvântului bicicleta.', s: { obiecte: MATEI_BINE } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată definiția. Pronumele este partea de vorbire care ține locul unui substantiv. Chiar numele lui spune asta: pronume înseamnă în locul numelui.', s: { obiecte: [{ k: 'd1', w: 'pronume = în locul numelui', box: true, bg: '#bbf7d0', m: 28, x: 312, y: 130 }, { k: 'd2', w: 'Ține locul unui substantiv.', box: true, bg: '#fde68a', m: 24, x: 312, y: 250 }] } },
  { c: 'B', poza: 'arata', t: 'Pronumele personal arată persoana. Persoana întâi este cine vorbește: eu, iar la plural, noi. Persoana a doua este cel cu care vorbim: tu, iar la plural, voi.', s: { obiecte: PERSOANE('p1').map((o) => (o.k.startsWith('p2') ? { ...o, lumina: true } : o)) } },
  { c: 'B', poza: 'arata', t: 'Persoana a treia este cel despre care vorbim: el, ea, iar la plural, ei, ele. Pronumele personal are deci persoană și număr. La persoana a treia are și gen: el pentru masculin, ea pentru feminin.', s: { obiecte: PERSOANE('p3') } },
  { c: 'B', q: { text: 'Ce persoană și ce număr are pronumele „voi”?', rostit: 'Ce persoană și ce număr are pronumele voi?', var: ['a doua, plural', 'a doua, singular', 'a treia, plural'], corect: 'a doua, plural', bine: 'Bravo! Voi înseamnă tu și ceilalți cu care vorbesc: persoana a doua, plural.', rau: 'Voi este pentru mai mulți cu care vorbim. Este persoana a doua, numărul plural.' }, s: { obiecte: PERSOANE('p2') } },
  { c: 'B', poza: 'arata', t: 'Ascultă un dialog. Ana îi spune lui Radu: Eu am adus mingea. Tu ai adus coarda? Radu răspunde: Da! Noi avem tot ce ne trebuie. Apoi le spune colegilor: Ea a adus mingea!', s: { obiecte: DIALOG } },
  { c: 'B', poza: 'arata', t: 'Ai observat? Persoana nu ține de om, ci de rolul lui în vorbire. Când vorbește Ana, ea spune eu. Când Radu vorbește cu ea, îi spune tu. Când Radu vorbește despre ea, spune ea.', s: { obiecte: cu(DIALOG, ['d1', 'd3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Radu le vorbește colegilor despre Ana. Ce pronume folosește?', rostit: null, var: ['ea', 'tu', 'eu'], corect: 'ea', bine: 'Corect! Despre cine vorbim folosim persoana a treia: ea.', rau: 'Radu nu vorbește cu Ana, ci despre ea. Despre cine vorbim folosim persoana a treia: ea.' }, s: { obiecte: cu(DIALOG, 'd3', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'La persoana a treia, pronumele arată și genul. Bunicul, el. Bunica, ea. Băieții, ei. Fetele, ele. Iar pentru un grup de băieți și fete spunem ei.', s: { obiecte: GEN } },
  { c: 'B', poza: 'arata', t: 'Încearcă tu. Creioanele sunt noi. Ce pronume ține locul cuvântului creioanele?', s: { obiecte: [{ k: 'em', e: '✏️✏️✏️', x: 312, y: 150, m: 100 }, { k: 'fr', w: 'Creioanele sunt noi. … sunt pe bancă.', box: true, m: 24, x: 312, y: 290 }] } },
  { c: 'C', poza: 'gandeste', t: 'Creioanele sunt mai multe și nu sunt fete. Deci ei!' },
  { c: 'B', poza: 'arata', t: 'Bună încercare, dar aici e o capcană. Spunem un creion, dar două creioane, ca la două fete. De aceea spunem: ele sunt pe bancă. La fel: caietele, ele. Dar doi copaci, ca la doi băieți: ei.', s: { obiecte: OBIECTE } },
  { c: 'B', q: { text: 'Ce pronume ține locul cuvântului „scaunele”?', rostit: 'Ce pronume ține locul cuvântului scaunele?', var: ['ele', 'ei', 'el'], corect: 'ele', bine: 'Bravo! Două scaune, ca la două fete: ele.', rau: 'Spunem un scaun, dar două scaune, ca la două fete. Deci scaunele, ele.' }, s: { obiecte: [{ k: 'em', e: '🪑🪑', x: 312, y: 160, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Verbul se potrivește cu pronumele, după persoană și număr. Ascultă verbul a fi: eu sunt, tu ești, el este. Noi suntem, voi sunteți, ei sunt.', s: { obiecte: FI } },
  { c: 'B', poza: 'arata', t: 'Și verbul a avea: eu am, tu ai, ea are. Noi avem, voi aveți, ele au.', s: { obiecte: AVEA } },
  { c: 'B', q: { text: 'Voi … colegi buni.', rostit: 'Ce cuvânt se potrivește? Voi, ceva, colegi buni.', var: ['sunteți', 'suntem', 'sunt'], corect: 'sunteți', bine: 'Corect! Voi sunteți, noi suntem, ei sunt.', rau: 'Cu pronumele voi, verbul a fi are forma sunteți: voi sunteți.' }, s: { obiecte: cu(FI, ['vp4', 'vv4'], { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cum rostim și cum scriem. Spunem ieu, iel, ia, dar scriem eu, el, ea, fără i la început. La fel scriem ei, ele și este.', s: { obiecte: [{ k: 'r1', w: 'rostim: ieu, iel, ia', box: true, bg: '#fecaca', m: 26, x: 312, y: 130 }, { k: 'r2', w: 'scriem: eu, el, ea, ei, ele', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 250 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: noi și voi. Noi îl cuprinde și pe cel care vorbește. Voi nu îl cuprinde. Dacă spui noi mergem la teatru, mergi și tu. Dacă spui voi mergeți la teatru, tu rămâi acasă.', s: { obiecte: [{ k: 'n1', w: 'noi = eu + alții', box: true, bg: '#fde68a', m: 28, x: 312, y: 130 }, { k: 'n2', w: 'voi = tu + alții', box: true, bg: '#bfdbfe', m: 28, x: 312, y: 250 }] } },
  { c: 'B', q: { text: 'Mergi și tu cu colegii la bibliotecă. Ce spui?', rostit: null, var: ['Noi mergem.', 'Voi mergeți.', 'Ei merg.'], corect: 'Noi mergem.', bine: 'Bravo! Mergi și tu, deci spui noi: eu împreună cu colegii.', rau: 'Dacă mergi și tu, spui noi mergem. Voi mergeți înseamnă că tu rămâi.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: pronumele nu trebuie să încurce cititorul. Dan și Mihai au jucat șah. El a câștigat. Care dintre ei? Nu știm! Scriem clar: Mihai a câștigat.', s: { obiecte: [{ k: 'x1', w: 'Dan și Mihai au jucat șah. El a câștigat.', box: true, tai: true, m: 20, x: 312, y: 140 }, { k: 'x2', w: 'Dan și Mihai au jucat șah. Mihai a câștigat.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 260 }] } },
  { c: 'B', q: { text: '„Dan și Mihai au jucat șah. El a câștigat.” Ce nu este clar?', rostit: 'Dan și Mihai au jucat șah. El a câștigat. Ce nu este clar?', var: ['cine a câștigat', 'ce au jucat', 'cine a jucat'], corect: 'cine a câștigat', bine: 'Corect! El poate fi și Dan, și Mihai. Aici scriem numele, nu pronumele.', rau: 'Știm că au jucat șah, Dan și Mihai. Dar el poate fi oricare dintre ei: nu știm cine a câștigat.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, pentru viața de zi cu zi. Când vorbim cu un adult pe care îl respectăm, nu îi spunem tu. Folosim pronumele de politețe: dumneavoastră. De exemplu: Doamnă învățătoare, dumneavoastră ne citiți azi?', s: { obiecte: POLITETE } },
  { c: 'B', poza: 'arata', t: 'Mai avem dumneata, pentru cineva mai apropiat, și dumnealui sau dumneaei, când vorbim despre cineva cu respect. Bunicul spune despre medic: Dumnealui m-a ajutat.', s: { obiecte: cu(POLITETE, ['l2', 'l3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce îi spui doamnei de la bibliotecă?', rostit: null, var: ['Mă ajutați, vă rog?', 'Mă ajuți, te rog?'], corect: 'Mă ajutați, vă rog?', bine: 'Bravo! Ajutați și vă rog sunt formele politicoase, ca la dumneavoastră.', rau: 'Unui adult pe care îl respectăm îi vorbim politicos: Mă ajutați, vă rog?' }, s: { obiecte: [{ k: 'em', e: '📚👩‍🏫', x: 312, y: 160, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Ultima aplicație: un bilet pentru bunica. Citește-l și caută pronumele personale.', s: { obiecte: BILET } },
  { c: 'C', poza: 'bucuros', t: 'Am găsit: eu, noi și tu! Eu și noi sunt la persoana întâi, iar tu, la persoana a doua.', s: { obiecte: cu(BILET, ['b2', 'b3', 'b4'], { lumina: true }) } },
  { c: 'B', q: { text: 'În bilet, pronumele noi înseamnă…', rostit: 'În bilet, pronumele noi înseamnă cine?', var: ['eu și Ana', 'bunica și Ana', 'doar Ana'], corect: 'eu și Ana', bine: 'Perfect! Noi cuprinde pe cel care scrie și pe Ana.', rau: 'Al doilea rând spune: Eu și Ana venim. Noi înseamnă eu și Ana.' }, s: { obiecte: cu(BILET, ['b2', 'b3'], { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte pronumele personal.', s: { obiecte: [], card: { titlu: '⭐ Pronumele personal', randuri: ['Ține locul unui substantiv: Matei, el; bicicleta, ea.', 'Persoana întâi: eu, noi. A doua: tu, voi. A treia: el, ea, ei, ele.', 'Verbul se potrivește cu el: eu sunt, voi sunteți, ei au.', 'Creioanele, caietele: ele. Copacii, băieții: ei.', 'Cu respect spunem: dumneavoastră, dumnealui, dumneaei.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pronumele personal ține locul unui substantiv: el, ea, ei, ele.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce pronume ține locul lui „tata”?', 'Ce pronume ține locul cuvântului tata?', 'el', ['ea', 'ele']),
    e('Ce pronume folosește cel care vorbește despre sine?', null, 'eu', ['tu', 'el'], 'Cine vorbește este persoana întâi.'),
    e('Câte persoane are pronumele personal?', null, 3, [2, 4], 'Cine vorbește, cu cine vorbim, despre cine vorbim.'),
    // mediu
    e('Ce pronume ține locul lui „cărțile”?', 'Ce pronume ține locul cuvântului cărțile?', 'ele', ['ei', 'el'], 'O carte, două cărți, ca la două fete: ele.'),
    e('Tu … o scrisoare.', 'Ce cuvânt se potrivește? Tu, ceva, o scrisoare.', 'scrii', ['scriu', 'scrie'], 'Eu scriu, tu scrii, el scrie.'),
    e('Ce pronume folosești vorbind cu directoarea școlii?', null, 'dumneavoastră', ['tu', 'dumneata'], 'Cu adulții pe care îi respectăm folosim pronumele de politețe.'),
    // de gândire
    e('„Ei au plecat.” Cine poate fi?', 'Ei au plecat. Cine poate fi?', 'Ion și Maria', ['Maria și Ana', 'doar Maria'], 'Ei: băieți sau un grup amestecat. Ele: doar fete.'),
    e('Andrei îi spune Ioanei: Tu desenezi frumos. Cine e „tu”?', 'Andrei îi spune Ioanei: Tu desenezi frumos. Cine este tu?', 'Ioana', ['Andrei', 'amândoi'], 'Tu este cel cu care vorbim.'),
  ];
}
