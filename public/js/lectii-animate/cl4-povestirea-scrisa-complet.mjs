// Limba și literatura română, clasa a IV-a (varianta Completă): povestim pe scurt o secvență, pe larg – termenii
// (secvența, ideea principală, detaliul, rezumatul); sursele (poveste, film, desen animat, întâmplare trăită sau
// imaginată); marginile secvenței (se schimbă locul, timpul sau personajele); grila celor șase întrebări; proba
// ștergerii pentru detalii; strângem enumerările într-un cuvânt; vorbirea directă și vorbirea indirectă (a spus că,
// a întrebat dacă, l-a rugat să); persoana a treia pentru povestea altcuiva, persoana întâi pentru întâmplarea trăită;
// un singur timp de la început până la sfârșit; la film povestim întâmplarea, nu cadrele; capcane: ieșim din secvență,
// păstrăm detaliile, amestecăm timpurile, „și apoi”, uităm sursa sau finalul; aplicăm: o secvență din „Ursul păcălit
// de vulpe”, de Ion Creangă (domeniul public, repovestită cu cuvintele lui Bipo). Varianta De bază: cl4-povestirea-scrisa.
// Secvență originală: „Aventurile pescărușului Sami” (desen animat inventat), de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-povestirea-scrisa-complet', baza: 'cl4-povestirea-scrisa', titlu: 'Povestim pe scurt o secvență dintr-o poveste sau dintr-un film', icon: '🎬', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-povestirea-scrisa'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecdd3', ALB = '#bfdbfe';
const lumina = (lista, chei, bg = GALBEN) => cu(lista, chei, { lumina: true, bg });
const SURSE = [
  ...[['s1', '📖', 'poveste'], ['s2', '🎬', 'film'], ['s3', '📺', 'desen animat'], ['s4', '💭', 'întâmplare']].map(([k, e, l], i) => ({ k, e, l, x: 90 + i * 148, y: 150, m: 80 })),
];
const TERMENI = coloanaCuv([
  ['t1', 'secvența: o parte cu o singură întâmplare'],
  ['t2', 'ideea principală: ce este important'],
  ['t3', 'detaliul: ce putem lăsa deoparte'],
], 100, { m: 22, bg: '#e0f2fe' }, 95);
const MARGINI = [
  { k: 'g1', e: '📍', l: 'se schimbă locul', x: 120, y: 140, m: 80 },
  { k: 'g2', e: '⏰', l: 'se schimbă timpul', x: 312, y: 140, m: 80 },
  { k: 'g3', e: '👥', l: 'apar alte personaje', x: 504, y: 140, m: 80 },
  { k: 'gt', w: 'Așa începe, de obicei, o secvență nouă.', box: true, bg: GALBEN, m: 22, x: 312, y: 300 },
];
const titlu = { k: 'tt', w: 'Aventurile pescărușului Sami: farul stins', x: 312, y: 26, m: 22, c: GALBEN };
const SAMI = [titlu, ...coloanaCuv([
  ['a0', 'Într-o seară de toamnă, o ceață deasă a acoperit portul.'],
  ['a1', 'Barca pescarului Ilie se întorcea târziu de pe mare.'],
  ['a2', 'Barca avea o vâslă nouă, vopsită în albastru.'],
  ['a3', 'Pescărușul Sami a văzut că farul nu lumina: becul se arsese.'],
  ['a4', 'Sami avea o pată neagră pe aripa stângă.'],
  ['a5', '— Fără lumină, Ilie nu găsește drumul! a strigat Sami.'],
  ['a6', 'A zburat la toți pescărușii din port și i-a adunat pe chei.'],
  ['a7', 'Au țipat toți deodată, iar Ilie a cârmit barca după sunet.'],
  ['a8', 'Barca a ajuns cu bine la mal.'],
], 66, { m: 15 }, 38)];
const INTREBARI = [
  ['cine', 'Cine?', 'Sami și pescarul Ilie'],
  ['unde', 'Unde?', 'în port'],
  ['cand', 'Când?', 'într-o seară cu ceață'],
  ['ce', 'Ce?', 'farul nu lumina'],
  ['cum', 'Cum?', 'pescărușii au țipat'],
  ['dece', 'De ce?', 'becul se arsese'],
];
const grila = (cate) => INTREBARI.flatMap(([k, q, r], i) => [
  { k: 'q' + k, w: q, box: true, bg: ALB, m: 22, x: 130, y: 50 + i * 60 },
  ...(i < cate ? [{ k: 'r' + k, w: r, box: true, bg: VERDE, m: 20, x: 400, y: 50 + i * 60 }] : []),
]);
const STERGERE = cu(SAMI, ['a2', 'a4'], { tai: true, bg: ROSU });
const ENUMERARE = [
  { k: 'e1', w: 'Sami i-a chemat pe Lulu, pe Mimi, pe Tobi și pe Cira.', box: true, bg: ROSU, m: 20, x: 312, y: 110 },
  { k: 'es', e: '⬇️', x: 312, y: 190, m: 40 },
  { k: 'e2', w: 'Sami i-a chemat pe pescărușii din port.', box: true, bg: VERDE, m: 22, x: 312, y: 270 },
];
const VORBIRE = [
  { k: 'vd', w: 'vorbirea directă', l: '— Ajutați-mă! a strigat Sami.', box: true, bg: ROSU, m: 24, x: 312, y: 80 },
  { k: 'vi', w: 'vorbirea indirectă', l: 'Sami i-a rugat să-l ajute.', box: true, bg: VERDE, m: 24, x: 312, y: 210 },
  { k: 'vc', w: 'a spus că · a întrebat dacă · l-a rugat să', box: true, bg: GALBEN, m: 20, x: 312, y: 340 },
];
const PERSOANA = [
  { k: 'pe1', w: 'povestea altcuiva: el, ea, ei', l: 'a zburat, au țipat', box: true, bg: ALB, m: 24, x: 312, y: 80 },
  { k: 'pe2', w: 'întâmplarea mea: eu, noi', l: 'am pierdut, am găsit', box: true, bg: GALBEN, m: 24, x: 312, y: 200 },
  { k: 'pe3', w: 'un singur timp, de la început până la sfârșit', box: true, bg: VERDE, m: 20, x: 312, y: 320 },
];
const REZUMAT = [
  { k: 'rt', w: 'Rezumatul secvenței', m: 22, x: 312, y: 30, c: GALBEN },
  ...coloanaCuv([
    ['z1', 'În desenul animat Aventurile pescărușului Sami,'],
    ['z2', 'într-o seară cu ceață, farul din port nu lumina.'],
    ['z3', 'Barca pescarului Ilie nu-și găsea drumul spre mal.'],
    ['z4', 'Atunci Sami a adunat pescărușii din port.'],
    ['z5', 'Au țipat toți deodată, iar Ilie s-a orientat după sunet.'],
    ['z6', 'Barca a ajuns cu bine la mal.'],
  ], 85, { m: 18, bg: VERDE }, 54),
];
const FILM = [
  { k: 'f1', e: '🎥', x: 120, y: 110, m: 70 }, { k: 'f2', e: '🎵', x: 312, y: 110, m: 70 }, { k: 'f3', e: '🎨', x: 504, y: 110, m: 70 },
  { k: 'fx', w: 'camera, muzica, culorile', box: true, bg: ROSU, tai: true, m: 22, x: 312, y: 220 },
  { k: 'fv', w: 'cine, ce s-a întâmplat, cum s-a terminat', box: true, bg: VERDE, m: 22, x: 312, y: 310 },
];
const TIMP = [
  { k: 'ti1', w: 'Sami a chemat pescărușii, iar ei țipă.', box: true, bg: ROSU, tai: true, m: 22, x: 312, y: 130 },
  { k: 'ti2', w: 'Sami a chemat pescărușii, iar ei au țipat.', box: true, bg: VERDE, m: 22, x: 312, y: 260 },
];
const LEGATURI = [
  { k: 'lx', w: 'și apoi … și apoi … și apoi …', box: true, bg: ROSU, tai: true, m: 22, x: 312, y: 100 },
  ...[['l1', 'într-o seară'], ['l2', 'atunci'], ['l3', 'de aceea'], ['l4', 'până la urmă']].map(([k, w], i) => ({ k, w, box: true, bg: VERDE, m: 22, x: 312, y: 180 + i * 56 })),
];
const LIPSA = coloanaCuv([
  ['lp1', 'Într-o seară cu ceață, farul nu lumina,'],
  ['lp2', 'iar pescarul Ilie nu găsea drumul.'],
], 150, { m: 22, bg: '#fef9c3' }, 70);
const titluU = { k: 'tu', w: 'Ursul păcălit de vulpe (după Ion Creangă)', x: 312, y: 30, m: 22, c: GALBEN };
const URS = [titluU, ...coloanaCuv([
  ['u0', 'Într-o iarnă, ursul a întâlnit-o pe vulpe mâncând pește.'],
  ['u1', 'Vulpea l-a mințit că l-a prins cu coada, la o copcă din baltă.'],
  ['u2', 'Ursul s-a dus la baltă și și-a vârât coada în copcă.'],
  ['u3', 'A stat așa toată noaptea, iar coada i-a înghețat în gheață.'],
  ['u4', 'Dimineața, a tras cu putere, iar coada s-a rupt.'],
  ['u5', 'De atunci, spune povestea, ursul are coada scurtă.'],
], 90, { m: 16 }, 52), { k: 'ue', e: '🐻🦊', x: 312, y: 375, m: 36 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să povestim pe scurt, în scris, o secvență. Ea poate fi dintr-o poveste, dintr-un film, dintr-un desen animat sau dintr-o întâmplare trăită ori imaginată.', s: { obiecte: SURSE } },
  { c: 'C', poza: 'gandeste', t: 'Pe scurt înseamnă că scriu doar două cuvinte?' },
  { c: 'B', poza: 'arata', t: 'Nu chiar! Scriem câteva rânduri, cât să înțeleagă și cine nu a văzut. Secvența este o parte cu o singură întâmplare. Ideea principală este ce e important, iar detaliul este ce putem lăsa deoparte.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Ce este un detaliu?', rostit: null, var: ['ce putem lăsa deoparte', 'ce e cel mai important', 'titlul secvenței'], corect: 'ce putem lăsa deoparte', bine: 'Corect! Detaliul face textul mai frumos, dar fără el întâmplarea se înțelege la fel.', rau: 'Ce e cel mai important este ideea principală. Detaliul este ce putem lăsa deoparte fără să se strice înțelesul.' }, s: { obiecte: cu(TERMENI, 't3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Povestirea pe scurt ne folosește des. Când îi spunem unui prieten despre un film, când scriem în jurnalul de lectură sau când răspundem la o întrebare despre un text.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi găsim marginile secvenței, adică unde începe și unde se termină. O secvență nouă începe, de obicei, când se schimbă locul, timpul sau apar alte personaje.', s: { obiecte: MARGINI } },
  { c: 'B', poza: 'arata', t: 'Citește o secvență din Aventurile pescărușului Sami, un desen animat inventat de mine. Ea începe în seara cu ceață și se termină când barca ajunge la mal.', s: { obiecte: SAMI } },
  { c: 'B', q: { text: 'Secvența următoare începe a doua zi, sus, în far. Ce s-a schimbat?', rostit: null, var: ['timpul și locul', 'numele lui Sami', 'nimic'], corect: 'timpul și locul', bine: 'Bravo! A doua zi este alt timp, iar farul este alt loc. De acolo începe o secvență nouă.', rau: 'A doua zi înseamnă că s-a schimbat timpul, iar farul este alt loc. Așa știm că începe o secvență nouă.' } },
  { c: 'B', poza: 'arata', t: 'Acum căutăm ideile principale cu cele șase întrebări. Cine? Sami și pescarul Ilie. Unde? În port. Când? Într-o seară cu ceață. Ce s-a întâmplat? Farul nu lumina.', s: { obiecte: grila(4) } },
  { c: 'B', poza: 'arata', t: 'Cum s-a rezolvat? Pescărușii au țipat toți deodată, iar Ilie s-a orientat după sunet. De ce nu lumina farul? Becul se arsese.', s: { obiecte: grila(6) } },
  { c: 'B', poza: 'arata', t: 'Pentru detalii avem o probă: proba ștergerii. Acoperim propoziția și ne întrebăm dacă întâmplarea se mai înțelege. Dacă da, propoziția este un detaliu. Vâsla albastră nu trece proba.', s: { obiecte: STERGERE } },
  { c: 'B', q: { text: 'Ce arată proba ștergerii despre pata neagră de pe aripa lui Sami?', rostit: null, var: ['e un detaliu', 'e ideea principală'], corect: 'e un detaliu', bine: 'Corect! Fără pata de pe aripă, întâmplarea se înțelege la fel. O lăsăm deoparte.', rau: 'Acoperă propoziția cu pata: întâmplarea se înțelege la fel. Deci este un detaliu.' }, s: { obiecte: lumina(STERGERE, 'a4', ROSU) } },
  { c: 'B', poza: 'arata', t: 'Încă un truc: enumerările le strângem într-un singur cuvânt. În loc să scriem toate numele pescărușilor, scriem simplu: pescărușii din port.', s: { obiecte: ENUMERARE } },
  { c: 'B', poza: 'arata', t: 'Vorbele unui personaj, scrise exact, cu linie de dialog, sunt vorbirea directă. Când le spunem noi, cu a spus că, a întrebat dacă sau l-a rugat să, avem vorbirea indirectă. Pe scurt, folosim vorbirea indirectă.', s: { obiecte: VORBIRE } },
  { c: 'B', q: { text: '— Ajutați-mă, vă rog! a strigat Sami. Care variantă e vorbire indirectă?', rostit: 'Ajutați-mă, vă rog, a strigat Sami. Care variantă este vorbire indirectă?', var: ['Sami i-a rugat să-l ajute.', 'Ajutați-mă! a strigat Sami.'], corect: 'Sami i-a rugat să-l ajute.', bine: 'Bravo! Am spus ideea cu cuvintele noastre, fără linie de dialog. Ne-au ajutat cuvintele i-a rugat să.', rau: 'Replica scrisă exact este vorbire directă. Vorbirea indirectă o spune cu cuvintele noastre: Sami i-a rugat să-l ajute.' }, s: { obiecte: cu(VORBIRE, 'vi', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai ține minte două lucruri. Povestea altcuiva o spunem la persoana a treia: el, ea, ei. O întâmplare trăită, la persoana întâi: eu, noi. Putem povesti la trecut sau la prezent, dar păstrăm același timp până la sfârșit.', s: { obiecte: PERSOANA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum povestește tu pe scurt secvența cu Sami. Începe cu sursa, adică numele desenului animat.', s: { obiecte: SAMI } },
  { c: 'C', poza: 'gandeste', t: 'În desenul animat Aventurile pescărușului Sami, într-o seară cu ceață, farul nu lumina. Barca pescarului Ilie, cu vâsla ei nouă și albastră, nu-și găsea drumul.' },
  { c: 'B', poza: 'arata', t: 'Început foarte bun: sursa, timpul, locul și problema. Dar fă proba ștergerii pentru vâsla albastră. Întâmplarea se înțelege și fără ea, așa că o tăiem.', s: { obiecte: lumina(SAMI, 'a2', ROSU) } },
  { c: 'B', poza: 'arata', t: 'Iată toată povestirea pe scurt. Povestirea pe scurt a unui text se mai numește rezumat. Are sursa, ideile principale în ordine și finalul, fără detalii și fără linie de dialog.', s: { obiecte: REZUMAT } },
  { c: 'B', q: { text: 'Cu ce cuvânt leagă rezumatul problema de rezolvare?', rostit: null, var: ['Atunci', 'Deodată', 'A fost odată'], corect: 'Atunci', bine: 'Corect! Atunci arată că Sami a acționat imediat după ce a văzut problema.', rau: 'În rezumat scrie: Atunci Sami a adunat pescărușii. Cuvântul atunci leagă problema de rezolvare.' }, s: { obiecte: lumina(REZUMAT, 'z4') } },
  { c: 'B', poza: 'arata', t: 'La un film sau la un desen animat, vedem și auzim multe: mișcările camerei, muzica, culorile. Pe scurt nu le descriem pe toate. Povestim întâmplarea: cine, ce s-a întâmplat și cum s-a terminat.', s: { obiecte: FILM } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ieșim din secvență. Începem cu tot ce s-a întâmplat în episoadele dinainte și nu ne mai oprim. Rămânem între marginile secvenței alese.' },
  { c: 'B', poza: 'arata', t: 'A doua capcană: păstrăm toate detaliile. Povestirea iese la fel de lungă ca secvența. Facem proba ștergerii la fiecare propoziție.', s: { obiecte: STERGERE } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: amestecăm timpurile. Sami a chemat pescărușii, iar ei țipă. Un timp a trecut, celălalt e prezent. Alegem unul singur: Sami a chemat pescărușii, iar ei au țipat.', s: { obiecte: TIMP } },
  { c: 'B', q: { text: 'Care variantă păstrează același timp?', rostit: null, var: ['Ilie a cârmit barca și a ajuns la mal.', 'Ilie a cârmit barca și ajunge la mal.'], corect: 'Ilie a cârmit barca și a ajuns la mal.', bine: 'Bravo! A cârmit și a ajuns sunt amândouă la trecut.', rau: 'A cârmit este la trecut, iar ajunge este la prezent. Corect: a cârmit și a ajuns.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: și apoi, și apoi. Legăm ideile cu cuvinte care arată timpul și cauza: într-o seară, atunci, de aceea, până la urmă.', s: { obiecte: LEGATURI } },
  { c: 'B', q: { text: 'Ce lipsește din această povestire pe scurt?', rostit: null, var: ['sursa și finalul', 'locul', 'timpul'], corect: 'sursa și finalul', bine: 'Corect! Nu aflăm din ce desen animat este și nici dacă barca a ajuns la mal. Aceasta este a cincea capcană.', rau: 'Locul și timpul sunt acolo. Lipsesc sursa, adică numele desenului animat, și finalul: barca a ajuns la mal.' }, s: { obiecte: LIPSA } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o secvență dintr-o poveste de Ion Creangă, Ursul păcălit de vulpe. Ți-o spun cu cuvintele mele. Copca este o gaură făcută în gheață.', s: { obiecte: URS } },
  { c: 'B', poza: 'arata', t: 'Povestea are și o secvență dinainte: cum a luat vulpea peștii din carul unui om. Pe aceea nu o povestim acum. Rămânem la secvența cu copca.', s: { obiecte: lumina(URS, 'u0') } },
  { c: 'B', q: { text: 'Unde începe secvența cu copca?', rostit: null, var: ['când ursul vede peștele vulpii', 'când vulpea stă pe drum', 'când ursul are coada scurtă'], corect: 'când ursul vede peștele vulpii', bine: 'Bravo! Aici apare ursul, iar întâmplarea cu coada pornește de la peștele vulpii.', rau: 'Secvența începe când ursul o întâlnește pe vulpe mâncând pește. De acolo pornește păcăleala.' } },
  { c: 'C', poza: 'bucuros', t: 'În povestea Ursul păcălit de vulpe, de Ion Creangă, vulpea l-a mințit pe urs că a prins pește cu coada. Ursul și-a ținut coada toată noaptea într-o copcă, iar coada i-a înghețat. Dimineața a tras-o și s-a rupt, de aceea ursul are coada scurtă.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai spus sursa și ai păstrat ideile principale, în ordine. Ai folosit vorbirea indirectă, persoana a treia și același timp. Iar de aceea leagă frumos cauza de urmare.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum povestim pe scurt o secvență.', s: { obiecte: [], card: { titlu: '⭐ Povestim pe scurt o secvență', randuri: ['Găsesc marginile: se schimbă locul, timpul, personajele.', 'Spun sursa, apoi ideile principale, în ordine, și finalul.', 'Fac proba ștergerii și las deoparte detaliile.', 'Folosesc vorbirea indirectă: a spus că, a întrebat dacă.', 'Păstrez aceeași persoană și același timp.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pe scurt: sursa, ideile principale în ordine și finalul, fără detalii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce este o secvență?', null, 'o parte cu o întâmplare', ['tot filmul', 'numele actorilor'], 'Secvența este o parte cu o singură întâmplare.'),
    b('Cum se mai numește povestirea pe scurt a unui text?', null, 'rezumat', ['titlu', 'dialog']),
    b('Ce întrebare arată momentul întâmplării?', null, 'Când?', ['Cine?', 'Unde?']),
    // mediu
    e('Ce arată, de obicei, că începe o secvență nouă?', null, 'se schimbă locul sau timpul', ['apare o virgulă', 'se termină un rând'], 'O secvență nouă începe când se schimbă locul, timpul sau personajele.'),
    e('Cu ce cuvânt strângem enumerarea: mere, pere și prune?', null, 'fructe', ['mere', 'legume'], 'Enumerările le strângem într-un singur cuvânt.'),
    e('Ce fel de vorbire folosim când povestim pe scurt?', null, 'vorbirea indirectă', ['vorbirea directă', 'doar linia de dialog'], 'Spunem vorbele personajelor cu cuvintele noastre.'),
    // de gândire
    e('„Unde e cheia?” a întrebat Ana. Cum scriem pe scurt?', 'Unde e cheia, a întrebat Ana. Cum scriem asta pe scurt?', 'Ana a întrebat unde e cheia.', ['Unde e cheia? a întrebat Ana.', 'Ana are o cheie.'], 'Vorbirea indirectă folosește cuvinte ca a întrebat dacă sau a întrebat unde.'),
    e('Povestești pe scurt o excursie trăită de tine. La ce persoană scrii?', null, 'la persoana întâi', ['la persoana a treia', 'la persoana a doua'], 'Întâmplarea trăită o povestim cu eu și noi.'),
  ];
}
