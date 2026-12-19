// Limba și literatura română, clasa a IV-a: jurnalul de lectură – caietul cărților citite; o pagină are trei părți:
// despre carte (titlul, autorul, data), despre poveste (personajele, locul și timpul, pe scurt) și părerea mea (ce mi-a
// plăcut și de ce, fragmentul preferat, cuvintele noi, nota, recomandarea); scriem cu cuvintele noastre și sincer.
// Exemple: „Ursul păcălit de vulpe” și „Punguța cu doi bani”, de Ion Creangă (domeniul public; rezumatele sunt ale
// lui Bipo). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-jurnalul-de-lectura', titlu: 'Jurnalul de lectură', icon: '📓', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-jurnalul-de-lectura'] };
export const CAPITOLE = ['Pornim', 'Despre carte și poveste', 'Părerea mea', 'A doua carte', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const CAIET = [
  { k: 'caiet', e: '📓', x: 312, y: 120, m: 110 },
  { k: 'cd', w: 'Jurnalul de lectură: caietul cărților citite', box: true, bg: '#fde68a', m: 22, x: 312, y: 280 },
];
const PARTI = [
  { k: 'pe1', e: '📕', x: 110, y: 110, m: 70 }, { k: 'pe2', e: '🦊', x: 312, y: 110, m: 70 }, { k: 'pe3', e: '💭', x: 514, y: 110, m: 70 },
  { k: 'pt1', w: 'Despre carte', l: 'titlul, autorul, data', box: true, bg: '#bfdbfe', m: 22, x: 110, y: 240 },
  { k: 'pt2', w: 'Despre poveste', l: 'personaje, loc, pe scurt', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 240 },
  { k: 'pt3', w: 'Părerea mea', l: 'ce cred eu și de ce', box: true, bg: '#fecdd3', m: 22, x: 514, y: 240 },
];
const antet = { k: 'hp', w: '📓 Jurnalul meu de lectură', x: 312, y: 30, m: 22, c: '#fde68a' };
const PAGINA = [antet, ...coloanaCuv([
  ['j1', 'Titlul: Ursul păcălit de vulpe'],
  ['j2', 'Autorul: Ion Creangă'],
  ['j3', 'Am citit-o: 4 noiembrie'],
  ['j4', 'Personajele: vulpea, ursul, omul cu peștele'],
  ['j5', 'Locul și timpul: iarna, lângă o apă înghețată'],
  ['j6', 'Pe scurt: Vulpea se preface moartă și fură peștele unui om.'],
  ['j7', 'Îl păcălește pe urs să pescuiască cu coada, la copcă.'],
  ['j8', 'Coada îi îngheață, iar ursul rămâne fără ea.'],
], 74, { m: 16, bg: '#e0f2fe' }, 42)];
const PARERE = [antet, ...coloanaCuv([
  ['m1', 'Părerea mea: Mi-a plăcut, pentru că am aflat'],
  ['m2', 'că nu trebuie să crezi tot ce ți se spune.'],
  ['m3', 'Fragmentul preferat: ursul care așteaptă la copcă'],
  ['m4', 'Cuvinte noi: copcă = gaură făcută în gheață'],
  ['m5', 'Nota mea: ⭐⭐⭐⭐⭐'],
  ['m6', 'O recomand celor care iubesc poveștile cu animale.'],
], 80, { m: 17, bg: '#fce7f3' }, 50)];
// „Punguța cu doi bani”: notițele Anei, întâi amestecate, apoi mutate la locul lor
const titluP = { k: 'tp', w: 'Punguța cu doi bani, de Ion Creangă', x: 312, y: 28, m: 22, c: '#fde68a' };
const ANTETE = [
  { k: 'a1', w: 'Despre carte', box: true, bg: '#bfdbfe', m: 18, x: 100, y: 85 },
  { k: 'a2', w: 'Despre poveste', box: true, bg: '#bbf7d0', m: 18, x: 100, y: 205 },
  { k: 'a3', w: 'Părerea mea', box: true, bg: '#fecdd3', m: 18, x: 100, y: 325 },
];
const nota = (k, w, y) => ({ k, w, box: true, bg: '#fef9c3', m: 16, x: 400, y });
const AMESTECAT = [titluP, ...ANTETE,
  nota('n4', 'Mi-a plăcut cocoșul, pentru că nu renunță.', 85),
  nota('n1', 'Autorul: Ion Creangă', 165),
  nota('n3', 'Pe scurt: cocoșul își recapătă punguța.', 245),
  nota('n2', 'Personajele: cocoșul, moșul, baba, boierul', 325),
];
const ORDONAT = [titluP, ...ANTETE,
  nota('n1', 'Autorul: Ion Creangă', 85),
  nota('n2', 'Personajele: cocoșul, moșul, baba, boierul', 165),
  nota('n3', 'Pe scurt: cocoșul își recapătă punguța.', 245),
  nota('n4', 'Mi-a plăcut cocoșul, pentru că nu renunță.', 325),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm să ținem un jurnal de lectură. Este caietul în care notăm cărțile citite și ce am gândit despre ele.', s: { obiecte: CAIET } },
  { c: 'C', poza: 'gandeste', t: 'De ce să mai scriu despre o carte pe care am citit-o deja?' },
  { c: 'B', poza: 'arata', t: 'Peste un an, vei uita multe dintre cărți. Jurnalul îți amintește ce ai citit și ce ți-a plăcut. Și îți arată cât de mult ai crescut ca cititor.' },
  { c: 'B', poza: 'arata', t: 'Pentru fiecare carte scriem o pagină cu trei părți. Despre carte: titlul, autorul și data. Despre poveste: personajele, locul și întâmplările, pe scurt. Și părerea mea.', s: { obiecte: PARTI } },
  { c: 'B', q: { text: 'Ce scriem într-un jurnal de lectură?', rostit: null, var: ['cărțile citite și părerea mea', 'temele la matematică', 'numerele de telefon'], corect: 'cărțile citite și părerea mea', bine: 'Corect! Jurnalul de lectură păstrează cărțile citite, întâmplările lor și ce am gândit noi despre ele.', rau: 'Jurnalul de lectură este caietul cărților citite. În el scriem datele cărții, ce se întâmplă și părerea noastră.' } },

  // Despre carte și poveste
  { cap: 1, c: 'B', poza: 'arata', t: 'Facem împreună o pagină. Am citit povestea Ursul păcălit de vulpe, de Ion Creangă. Întâi scriem titlul și autorul, adică omul care a scris povestea.', s: { obiecte: lumina(PAGINA, ['j1', 'j2']) } },
  { c: 'B', poza: 'arata', t: 'Notăm și ziua în care am citit-o. Când jurnalul se umple, vedem în ce ordine am citit cărțile.', s: { obiecte: lumina(PAGINA, 'j3') } },
  { c: 'B', q: { text: 'Cine este autorul poveștii Ursul păcălit de vulpe?', rostit: null, var: ['Ion Creangă', 'vulpea', 'ursul'], corect: 'Ion Creangă', bine: 'Corect! Autorul este omul care a scris povestea. Vulpea și ursul sunt personaje: ele trăiesc doar în poveste.', rau: 'Vulpea și ursul sunt personaje. Autorul este omul care a scris povestea: Ion Creangă.' }, s: { obiecte: lumina(PAGINA, 'j2') } },
  { c: 'B', poza: 'arata', t: 'Acum partea despre poveste. Personajele sunt vulpea, ursul și omul cu peștele. Întâmplările au loc iarna, lângă o apă înghețată.', s: { obiecte: lumina(PAGINA, ['j4', 'j5']) } },
  { c: 'C', poza: 'gandeste', t: 'Și acum scriu toată povestea, de la început până la sfârșit?' },
  { c: 'B', poza: 'arata', t: 'Nu, scriem doar pe scurt, în două sau trei propoziții, cu cuvintele noastre. Vulpea se preface moartă și fură peștele unui om. Apoi îl păcălește pe urs să pescuiască cu coada, la copcă. Coada îi îngheață, iar ursul rămâne fără ea.', s: { obiecte: lumina(PAGINA, ['j6', 'j7', 'j8']) } },
  { c: 'B', q: { text: 'Ce scriem la partea Pe scurt?', rostit: null, var: ['întâmplările principale', 'toate vorbele personajelor', 'doar ultima propoziție'], corect: 'întâmplările principale', bine: 'Bravo! Pe scurt înseamnă doar întâmplările importante, în ordine, spuse cu cuvintele noastre.', rau: 'Nu copiem tot textul. Pe scurt scriem doar întâmplările principale, în două sau trei propoziții.' } },

  // Părerea mea
  { cap: 2, c: 'B', poza: 'arata', t: 'A treia parte e cea mai personală: părerea mea. Spun ce mi-a plăcut sau ce nu mi-a plăcut și dau un motiv, cu pentru că. Tu ce ai scrie despre poveste?', s: { obiecte: [] } },
  { c: 'C', poza: 'gandeste', t: 'Mi-a plăcut, pentru că am aflat că nu trebuie să crezi tot ce ți se spune.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine, ai dat și motivul! Mai notăm fragmentul preferat și cuvintele noi, cu sensul lor. La sfârșit, dăm o notă cu stele și spunem cui am recomanda cartea.', s: { obiecte: PARERE } },
  { c: 'B', q: { text: 'Care părere are și un motiv?', rostit: null, var: ['Mi-a plăcut, pentru că m-a făcut să râd.', 'Mi-a plăcut.', 'Cartea are o copertă.'], corect: 'Mi-a plăcut, pentru că m-a făcut să râd.', bine: 'Corect! După pentru că vine motivul. Așa, cine îți citește jurnalul înțelege de ce ți-a plăcut cartea.', rau: 'O părere completă are și motivul, după pentru că: Mi-a plăcut, pentru că m-a făcut să râd.' } },
  { c: 'B', q: { text: 'Ai găsit cuvântul copcă. Ce notezi la cuvinte noi?', rostit: null, var: ['cuvântul și ce înseamnă', 'doar prima literă', 'nimic, îl sar'], corect: 'cuvântul și ce înseamnă', bine: 'Bravo! Copca este o gaură făcută în gheață. Notat cu sensul lui, cuvântul nou rămâne al tău.', rau: 'La cuvinte noi scriem cuvântul și ce înseamnă. Copca este o gaură făcută în gheață.' }, s: { obiecte: lumina(PARERE, 'm4') } },

  // A doua carte
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încerci tu. Ana a citit Punguța cu doi bani, tot de Ion Creangă. Notițele ei sunt amestecate. Hai să le punem la locul lor.', s: { obiecte: AMESTECAT } },
  { c: 'B', q: { text: 'În ce parte scrie Ana: Mi-a plăcut cocoșul, pentru că nu renunță?', rostit: null, var: ['părerea mea', 'despre carte', 'despre poveste'], corect: 'părerea mea', bine: 'Corect! E ce crede Ana și are un motiv, deci merge la părerea mea.', rau: 'Propoziția spune ce crede Ana și de ce. Locul ei este la părerea mea.' }, s: { obiecte: cu(AMESTECAT, 'n4', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Știu și restul! Autorul merge la despre carte. Personajele și întâmplările merg la despre poveste.' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Acum pagina Anei e în ordine. Ține minte: jurnalul e al tău. Scrii sincer, chiar dacă o carte nu ți-a plăcut, dar spui de ce.', s: { obiecte: ORDONAT } },
  { c: 'B', q: { text: 'O carte ți s-a părut plictisitoare. Ce scrii în jurnal?', rostit: null, var: ['nu mi-a plăcut și de ce', 'că e cea mai bună carte', 'nimic, rup pagina'], corect: 'nu mi-a plăcut și de ce', bine: 'Bravo! O părere sinceră, cu motiv, este o părere bună, chiar dacă nu e o laudă.', rau: 'Jurnalul e sincer. Poți scrie că nu ți-a plăcut, dar spui și de ce.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum arată o pagină din jurnalul de lectură.', s: { obiecte: [], card: { titlu: '⭐ Jurnalul de lectură', randuri: ['Despre carte: titlul, autorul, data.', 'Despre poveste: personaje, loc, timp, pe scurt.', 'Părerea mea: ce mi-a plăcut și de ce.', 'Fragmentul preferat, cuvinte noi, nota.', 'Scriu cu cuvintele mele și sincer.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Jurnalul de lectură are trei părți: despre carte, despre poveste și părerea mea.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este un jurnal de lectură?', null, 'caietul cărților citite', ['o carte de povești', 'un dicționar']),
    e('Cine este autorul unei cărți?', null, 'cel care a scris-o', ['personajul principal', 'cel care a citit-o'], 'Autorul este omul care a scris cartea.'),
    e('În ce parte a paginii scriem personajele?', null, 'despre poveste', ['despre carte', 'părerea mea']),
    e('Care părere are și un motiv?', null, 'Mi-a plăcut, pentru că e amuzantă.', ['Mi-a plăcut.', 'Am citit-o.'], 'După pentru că vine motivul.'),
    e('Ai găsit în carte un cuvânt necunoscut. Ce notezi în jurnal?', null, 'cuvântul și sensul lui', ['doar pagina', 'nimic'], 'Cuvântul nou se notează împreună cu ce înseamnă.'),
    e('O carte nu ți-a plăcut. Ce scrii în jurnal?', null, 'de ce nu mi-a plăcut', ['că e cea mai bună', 'nimic'], 'Jurnalul e sincer: spun ce cred și de ce.'),
  ];
}
