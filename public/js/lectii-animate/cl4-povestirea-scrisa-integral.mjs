// Limba și literatura română, clasa a IV-a (varianta Integrală): povestim pe scurt o secvență dintr-o poveste sau
// dintr-un film – toată lecția, spusă concis. Ce știm deja (personajele, locul, timpul, întâmplările; începutul,
// desfășurarea, sfârșitul); secvența (sursele: poveste, film, desen animat, întâmplare trăită sau imaginată; marginile
// secvenței: se schimbă locul, timpul sau personajele); ce păstrăm (întrebările cine, ce, unde, când, cum, de ce; ideea
// principală și detaliul; proba ștergerii; enumerările strânse într-un cuvânt); cum povestim (sursa la început,
// vorbirea directă și vorbirea indirectă, persoana a treia și persoana întâi, un singur timp, cuvintele de legătură,
// cu cuvintele noastre); filmul și întâmplarea trăită; capcane; aplicăm: o secvență din „Ursul păcălit de vulpe”, de
// Ion Creangă (domeniul public, repovestită cu cuvintele lui Bipo). Programa: CS 4.4.
// Secvență originală: desenul animat inventat „Cosmonauta Lia”, de Bipo.
// Variantele De bază și Completă: cl4-povestirea-scrisa(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-povestirea-scrisa-integral', baza: 'cl4-povestirea-scrisa', titlu: 'Povestim pe scurt o secvență dintr-o poveste sau dintr-un film', icon: '🎬', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-povestirea-scrisa'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este secvența', 'Ce păstrăm', 'Cum povestim', 'Filmul și întâmplarea trăită', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', CER = '#e0f2fe';
const et = (k, w, y, bg = ALB, m = 22, x = 312) => ({ k, w, box: true, bg, m, x, y });
const em = (e, y = 90, m = 80, x = 312) => ({ k: 'em', e, x, y, m });
const ob = (k, e, l, x, y = 130, m = 60) => ({ k, e, l, x, y, m, ...(l.length > 12 ? { cls: 'ingust' } : {}) });

const STIM = [
  ob('a1', '🧑‍🤝‍🧑', 'personajele', 90, 100), ob('a2', '📍', 'locul', 236, 100), ob('a3', '⏰', 'timpul', 388, 100), ob('a4', '⚡', 'întâmplările', 534, 100),
  et('a5', 'începutul  →  desfășurarea  →  sfârșitul', 280, GALBEN, 22),
];
const SURSE = [
  ob('s1', '📖', 'poveste', 70, 110, 56), ob('s2', '🎞️', 'film', 190, 110, 56), ob('s3', '📺', 'desen animat', 312, 110, 56),
  ob('s4', '🙋', 'întâmplare trăită', 434, 110, 56), ob('s5', '💭', 'întâmplare imaginată', 554, 110, 56),
  et('s6', 'secvența: o parte cu o singură întâmplare', 290, GALBEN, 21),
];
const MARGINI = [
  et('m0', 'O secvență nouă începe când se schimbă:', 60, GALBEN, 22),
  ob('m1', '📍', 'locul', 160, 180, 70), ob('m2', '⏰', 'timpul', 312, 180, 70), ob('m3', '🧑‍🤝‍🧑', 'personajele', 464, 180, 70),
];
const tl = { k: 'tl', w: 'din desenul animat „Cosmonauta Lia”', x: 312, y: 22, m: 18, c: GALBEN };
const LIA = [
  'Într-o dimineață, pe stația spațială Stelaria,',
  'cosmonauta Lia l-a găsit oprit pe robotul Gogu.',
  'Pisica ei, Stela, plutea prin cabină cu o fundă roșie.',
  '— Gogu, mă auzi? a întrebat Lia.',
  'Lia a verificat firele, becurile și butoanele.',
  'Bateria robotului se descărcase.',
  'Lia a încărcat-o de la panourile solare.',
  'Gogu a pornit și i-a mulțumit.',
];
const lia = (lum = []) => [tl, ...coloanaCuv(LIA.map((w, i) => [`l${i}`, w]), 60, { m: 16, bg: ALB }, 40).map((o) => (lum.includes(o.k) ? { ...o, lumina: true } : o))];
const GRILA = coloanaCuv([
  ['g1', 'Cine? Lia și robotul Gogu'],
  ['g2', 'Unde? Când? Pe stația spațială, dimineața'],
  ['g3', 'Ce s-a întâmplat? Robotul nu pornea.'],
  ['g4', 'De ce? Bateria se descărcase.'],
  ['g5', 'Cum s-a rezolvat? Lia a încărcat bateria.'],
], 60, { m: 20, bg: VERDE }, 64);
const DIRECTA = [
  et('d0', 'vorbirea directă', 50, GALBEN, 22),
  et('d1', '— Gogu, mă auzi? a întrebat Lia.', 110, ALB, 22),
  { k: 'd2', w: '↓', m: 30, c: GALBEN, x: 312, y: 165 },
  et('d3', 'vorbirea indirectă', 215, GALBEN, 22),
  et('d4', 'Lia l-a întrebat pe Gogu dacă o aude.', 275, VERDE, 22),
  { k: 'd5', w: 'a spus că · a întrebat dacă · l-a rugat să', m: 18, c: GALBEN, x: 312, y: 330 },
];
const LEGATURI = [
  ...coloanaCuv([['c1', 'într-o dimineață'], ['c2', 'atunci'], ['c3', 'de aceea'], ['c4', 'până la urmă']], 80, { m: 24, bg: ALB }, 0).map((o, i) => ({ ...o, x: 160 + (i % 2) * 304, y: 90 + Math.floor(i / 2) * 80 })),
  { ...et('c5', 'și apoi… și apoi… și apoi…', 290, ROSU, 22), tai: true },
];
const REZUMAT = [
  { k: 'tr', w: 'Povestirea pe scurt', x: 312, y: 30, m: 21, c: GALBEN },
  ...coloanaCuv([
    ['r1', 'În desenul animat „Cosmonauta Lia”, într-o dimineață,'],
    ['r2', 'Lia l-a găsit oprit pe robotul Gogu.'],
    ['r3', 'L-a strigat și a verificat totul: bateria se descărcase.'],
    ['r4', 'Atunci Lia a încărcat-o de la panourile solare,'],
    ['r5', 'iar Gogu a pornit și i-a mulțumit.'],
  ], 90, { m: 17, bg: VERDE }, 56),
];
const URS = [
  { k: 'tu', w: 'Ursul păcălit de vulpe, de Ion Creangă', x: 312, y: 30, m: 20, c: GALBEN },
  ...coloanaCuv([
    ['u1', 'Ursul o vede pe vulpe mâncând pește.'],
    ['u2', 'Vulpea îl minte: l-a prins cu coada, într-o copcă.'],
    ['u3', 'Ursul își ține coada în copcă toată noaptea.'],
    ['u4', 'Gerul îi îngheață coada în gheață.'],
    ['u5', 'Dimineața trage tare, iar coada se rupe.'],
  ], 90, { m: 19, bg: ALB }, 58),
];
const TRAIT = [
  em('🐦', 70, 60),
  ...coloanaCuv([
    ['t1', 'Ieri, eu și fratele meu am găsit în parc'],
    ['t2', 'un pui de vrabie căzut din cuib.'],
    ['t3', 'L-am dus la veterinar, împreună cu mama,'],
    ['t4', 'iar el ne-a spus că puiul se va face bine.'],
  ], 150, { m: 19, bg: VERDE }, 50),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre povestirea pe scurt, în scris, a unei secvențe: dintr-o poveste, dintr-un film, dintr-un desen animat sau dintr-o întâmplare trăită ori imaginată.', s: { obiecte: [em('🎬', 170, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Pe scurt înseamnă că scriu doar două cuvinte?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu chiar! Scriem câteva rânduri, cât să înțeleagă și cine n-a văzut. Întâi, ce știi deja. Orice poveste are personaje, un loc, un timp și întâmplări. Are un început, o desfășurare și un sfârșit.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Cum se numesc ființele care participă la întâmplări?', var: ['personaje', 'titluri', 'replici'], corect: 'personaje', bine: 'Corect! Personajele fac întâmplările să se miște.', rau: 'Ființele care participă la întâmplări se numesc personaje.' }, s: { obiecte: cu(STIM, 'a1', { lumina: true }) } },
  { c: 'B', q: { text: 'În ce parte a poveștii se rezolvă problema?', var: ['la sfârșit', 'la început', 'în titlu'], corect: 'la sfârșit', bine: 'Bravo! La început aflăm cine și unde, în desfășurare apare problema, iar la sfârșit se rezolvă.', rau: 'Problema apare în desfășurare și se rezolvă la sfârșit.' }, s: { obiecte: cu(STIM, 'a5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Povestirea pe scurt ne folosește des: când îi spunem unui prieten despre un film, când scriem în jurnalul de lectură sau când răspundem la o întrebare despre un text.' },

  // Ce este secvența
  { cap: 2, c: 'B', poza: 'arata', t: 'Secvența este o parte dintr-o poveste sau dintr-un film, în care se petrece o singură întâmplare. Ea poate veni din multe surse: o poveste, un film, un desen animat, o întâmplare trăită sau una imaginată.', s: { obiecte: SURSE } },
  { c: 'B', poza: 'arata', t: 'Întâi găsim marginile secvenței, adică unde începe și unde se termină. O secvență nouă începe, de obicei, când se schimbă locul, timpul sau apar alte personaje.', s: { obiecte: MARGINI } },
  { c: 'B', q: { text: '„A doua zi, în pădure, Ionuț a întâlnit un arici.” Ce arată că a început o secvență nouă?', rostit: 'A doua zi, în pădure, Ionuț a întâlnit un arici. Ce arată că a început o secvență nouă?', var: ['s-au schimbat timpul și locul', 'apare un verb', 'propoziția e lungă'], corect: 's-au schimbat timpul și locul', bine: 'Corect! A doua zi e un timp nou, în pădure e un loc nou, iar ariciul e un personaj nou.', rau: 'A doua zi arată un timp nou, iar în pădure un loc nou. Așa începe o secvență nouă.' }, s: { obiecte: cu(MARGINI, ['m1', 'm2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Citește o secvență din Cosmonauta Lia, un desen animat inventat de mine. Ea începe când Lia găsește robotul oprit și se termină când robotul pornește din nou.', s: { obiecte: lia() } },
  { c: 'B', q: { text: 'Secvența următoare începe „Seara, nava a aterizat pe Lună.” Ce s-a schimbat?', rostit: 'Secvența următoare începe așa: seara, nava a aterizat pe Lună. Ce s-a schimbat?', var: ['timpul și locul', 'doar titlul', 'nimic'], corect: 'timpul și locul', bine: 'Bravo! Seara este alt timp, iar Luna este alt loc. Deci e o secvență nouă.', rau: 'Seara este alt timp decât dimineața, iar Luna este alt loc decât stația. Așa începe o secvență nouă.' }, s: { obiecte: lia() } },

  // Ce păstrăm
  { cap: 3, c: 'B', poza: 'arata', t: 'Ideile principale le găsim cu întrebările: Cine? Unde? Când? Ce s-a întâmplat? De ce? Cum s-a rezolvat? Ce răspunde la ele trebuie să rămână în povestirea pe scurt.', s: { obiecte: GRILA } },
  { c: 'B', poza: 'arata', t: 'Ideea principală este ce e important pentru întâmplare. Detaliul este ce putem lăsa deoparte. Pentru detalii avem proba ștergerii: acoperim propoziția și ne întrebăm dacă întâmplarea se mai înțelege. Dacă da, e un detaliu.', s: { obiecte: lia(['l2']) } },
  { c: 'B', q: { text: 'Ce arată proba ștergerii despre pisica cu fundă roșie?', var: ['e un detaliu', 'e ideea principală', 'e finalul'], corect: 'e un detaliu', bine: 'Corect! Fără pisică, întâmplarea cu robotul se înțelege la fel de bine.', rau: 'Acoperim propoziția cu pisica. Înțelegem tot ce s-a întâmplat cu robotul? Da. Deci e un detaliu.' }, s: { obiecte: lia(['l2']) } },
  { c: 'B', q: { text: 'De ce nu pornea robotul?', var: ['bateria se descărcase', 'pisica l-a oprit', 'era noapte'], corect: 'bateria se descărcase', bine: 'Bravo! Asta răspunde la întrebarea de ce, deci este o idee principală.', rau: 'Robotul nu pornea pentru că bateria se descărcase. Cauza este o idee principală.' }, s: { obiecte: lia(['l5']) } },
  { c: 'B', poza: 'arata', t: 'Încă un truc: enumerările le strângem într-un singur cuvânt. În loc de firele, becurile și butoanele, scriem simplu: a verificat totul.', s: { obiecte: lia(['l4']) } },

  // Cum povestim
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, cum scriem. Începem cu sursa: În desenul animat Cosmonauta Lia. Cititorul trebuie să știe de unde vine întâmplarea. Apoi scriem ideile principale în ordine, cu cuvintele noastre, nu copiate.' },
  { c: 'B', poza: 'arata', t: 'Vorbele unui personaj, scrise exact, cu linie de dialog, sunt vorbirea directă. Când le spunem noi, cu a spus că, a întrebat dacă sau l-a rugat să, avem vorbirea indirectă. Pe scurt, folosim vorbirea indirectă.', s: { obiecte: DIRECTA } },
  { c: 'B', q: { text: '„— Ajută-mă, te rog! i-a spus Ana fratelui ei.” Care variantă e vorbire indirectă?', rostit: 'Ajută-mă, te rog, i-a spus Ana fratelui ei. Care variantă este vorbire indirectă?', var: ['Ana și-a rugat fratele s-o ajute.', '— Ajută-mă! i-a spus Ana.', 'Ana: Ajută-mă!'], corect: 'Ana și-a rugat fratele s-o ajute.', bine: 'Bravo! Fără linie de dialog, spus de povestitor, cu a rugat să.', rau: 'Vorbirea indirectă nu are linie de dialog. Povestitorul spune: Ana și-a rugat fratele s-o ajute.' }, s: { obiecte: DIRECTA } },
  { c: 'B', poza: 'arata', t: 'Povestea altcuiva o spunem la persoana a treia: el, ea, ei. O întâmplare trăită, la persoana întâi: eu, noi. Putem povesti la trecut sau la prezent, dar păstrăm același timp până la sfârșit.' },
  { c: 'B', q: { text: 'Care variantă păstrează același timp?', var: ['Lia a încărcat bateria, iar Gogu a pornit.', 'Lia a încărcat bateria, iar Gogu pornește.', 'Lia încarcă bateria, iar Gogu a pornit.'], corect: 'Lia a încărcat bateria, iar Gogu a pornit.', bine: 'Corect! Ambele acțiuni sunt la trecut.', rau: 'Alegem un singur timp. A încărcat și a pornit sunt amândouă la trecut.' } },
  { c: 'B', poza: 'arata', t: 'Ideile le legăm cu cuvinte care arată timpul și cauza: într-o dimineață, atunci, de aceea, până la urmă. Nu cu și apoi, și apoi, și apoi.', s: { obiecte: LEGATURI } },
  { c: 'B', q: { text: 'Care cuvânt arată cauza?', var: ['de aceea', 'într-o dimineață', 'și apoi'], corect: 'de aceea', bine: 'Bravo! De aceea leagă ce s-a întâmplat de urmarea lui.', rau: 'Într-o dimineață arată timpul. De aceea arată cauza: leagă ce s-a întâmplat de urmare.' }, s: { obiecte: cu(LEGATURI, 'c3', { lumina: true }) } },

  // Filmul și întâmplarea trăită
  { cap: 5, c: 'B', poza: 'arata', t: 'La un film sau la un desen animat vedem și auzim multe: mișcările camerei, muzica, culorile. Pe scurt nu le descriem pe toate. Povestim întâmplarea: cine, ce s-a întâmplat și cum s-a terminat.', s: { obiecte: [em('🎞️🎵🎨', 130, 80), et('f1', 'povestim întâmplarea, nu cadrele', 290, VERDE, 22)] } },
  { c: 'B', poza: 'arata', t: 'Când povestim o întâmplare trăită, o relatăm, adică spunem ce s-a întâmplat cu adevărat, la persoana întâi. Ne ajută aceleași întrebări: cine, ce, unde, când, cum și de ce.', s: { obiecte: TRAIT } },
  { c: 'B', q: { text: 'Cum începe o relatare despre o întâmplare trăită?', var: ['Ieri, eu și sora mea am…', 'A fost odată ca niciodată…', 'Pisica a spus că…'], corect: 'Ieri, eu și sora mea am…', bine: 'Corect! Spunem când s-a întâmplat și cine, la persoana întâi.', rau: 'A fost odată e început de basm. Întâmplarea trăită o spunem la persoana întâi: Ieri, eu și sora mea am…' }, s: { obiecte: TRAIT } },
  { c: 'C', poza: 'gandeste', t: 'Și la o întâmplare imaginată? O inventez eu.' },
  { c: 'B', poza: 'arata', t: 'Lucrezi la fel: alegi personajele, locul și timpul, o problemă și felul în care se rezolvă. Apoi o povestești în ordine, pe scurt, cu un început, o desfășurare și un sfârșit.' },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum povestește tu pe scurt secvența cu Lia. Începe cu sursa.', s: { obiecte: lia() } },
  { c: 'C', poza: 'gandeste', t: 'În desenul animat Cosmonauta Lia, într-o dimineață, Lia l-a găsit oprit pe Gogu. Pisica ei, Stela, plutea prin cabină cu o fundă roșie.' },
  { c: 'B', poza: 'arata', t: 'Început foarte bun: sursa, timpul și problema. Dar fă proba ștergerii pentru pisică. Întâmplarea se înțelege și fără ea, așa că o tăiem.', s: { obiecte: lia(['l2']).map((o) => (o.k === 'l2' ? { ...o, tai: true } : o)) } },
  { c: 'B', poza: 'arata', t: 'Iată toată povestirea pe scurt. Povestirea pe scurt a unui text se mai numește rezumat. Are sursa, ideile principale în ordine și finalul, fără detalii și fără linie de dialog.', s: { obiecte: REZUMAT } },
  { c: 'B', q: { text: 'Cu ce cuvânt leagă rezumatul problema de rezolvare?', var: ['Atunci', 'Pisica', 'Firele'], corect: 'Atunci', bine: 'Bravo! Atunci arată că rezolvarea vine după ce Lia a aflat cauza.', rau: 'Cuvântul de legătură este atunci: după ce află cauza, Lia încarcă bateria.' }, s: { obiecte: cu(REZUMAT, 'r4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce lipsește din rezumat, față de secvență?', var: ['pisica și replica Liei', 'bateria', 'finalul'], corect: 'pisica și replica Liei', bine: 'Corect! Pisica e un detaliu, iar replica am spus-o cu vorbire indirectă: l-a strigat.', rau: 'Bateria și finalul sunt idei principale, au rămas. Am scos pisica, un detaliu, și replica, spusă acum cu vorbire indirectă.' }, s: { obiecte: REZUMAT } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: ieșim din secvență. Începem cu tot ce s-a întâmplat în episoadele dinainte și nu ne mai oprim. Rămânem între marginile secvenței alese.' },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: păstrăm toate detaliile, iar povestirea iese la fel de lungă ca secvența. A treia: copiem replicile cu linie de dialog. Facem proba ștergerii și trecem la vorbirea indirectă.' },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană: amestecăm timpurile. Lia a verificat firele și bateria se descarcă. Un timp a trecut, celălalt e prezent. A cincea: uităm sursa sau finalul. Fără ele, cititorul nu știe de unde e întâmplarea și cum s-a terminat.' },
  { c: 'B', q: { text: 'Ce lipsește din povestirea: „Robotul nu pornea, iar Lia a căutat problema.”?', rostit: 'Ce lipsește din povestirea: robotul nu pornea, iar Lia a căutat problema?', var: ['sursa și finalul', 'pisica', 'culorile'], corect: 'sursa și finalul', bine: 'Corect! Nu știm din ce desen animat este și nici cum s-a terminat.', rau: 'Pisica și culorile sunt detalii. Lipsesc sursa, numele desenului animat, și finalul: robotul a pornit.' } },
  { c: 'B', q: { text: 'Care propoziție e potrivită într-o povestire pe scurt?', var: ['Lia a verificat totul.', 'Lia a verificat firele roșii, albastre și verzi.', '— Gogu! a strigat Lia.'], corect: 'Lia a verificat totul.', bine: 'Bravo! Enumerarea e strânsă într-un cuvânt, iar replica nu e copiată.', rau: 'Culorile firelor sunt detalii, iar replica are linie de dialog. Pe scurt scriem: Lia a verificat totul.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum o secvență dintr-o poveste de Ion Creangă, Ursul păcălit de vulpe. Ți-o spun cu cuvintele mele. Copca este o gaură făcută în gheața unui lac.', s: { obiecte: URS } },
  { c: 'B', poza: 'arata', t: 'Povestea are și o secvență dinainte: cum a luat vulpea peștii din carul unui om. Pe aceea nu o povestim acum. Rămânem la secvența cu copca.', s: { obiecte: cu(URS, 'u1', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde începe secvența cu copca?', var: ['când ursul vede peștele vulpii', 'când vulpea ia peștii din car', 'la sfârșitul poveștii'], corect: 'când ursul vede peștele vulpii', bine: 'Corect! Atunci apare un personaj nou, ursul, și începe o întâmplare nouă.', rau: 'Furtul peștilor e secvența dinainte. Secvența cu copca începe când apare ursul și vede peștele vulpii.' }, s: { obiecte: cu(URS, 'u1', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'În povestea Ursul păcălit de vulpe, de Ion Creangă, vulpea l-a mințit pe urs că a prins pește cu coada. Ursul și-a ținut coada toată noaptea într-o copcă, iar coada i-a înghețat. Dimineața a tras-o și s-a rupt. De aceea, spune povestea, ursul are coada scurtă.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai spus sursa și ai păstrat ideile principale, în ordine. Ai folosit vorbirea indirectă, persoana a treia și același timp. Iar de aceea leagă frumos cauza de urmare.' },
  { c: 'B', q: { text: 'La ce persoană ai povestit întâmplarea ursului?', var: ['la persoana a treia', 'la persoana întâi', 'la persoana a doua'], corect: 'la persoana a treia', bine: 'Bravo! E povestea altcuiva, deci folosim el, ea: ursul, vulpea.', rau: 'Povestim despre urs și vulpe, nu despre noi. Folosim persoana a treia: el, ea.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Secvența: o parte cu o singură întâmplare.', 'Marginile: se schimbă locul, timpul sau personajele.', 'Încep cu sursa: din ce poveste sau film.', 'Păstrez ideile principale: cine, unde, când, ce, de ce, cum.', 'Detaliile le las deoparte: proba ștergerii.', 'Vorbirea indirectă, nu replici copiate.', 'Un singur timp, cuvinte de legătură, finalul.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Secvența: o parte cu o singură întâmplare.', 'Ideea principală: ce e important.', 'Detaliul: ce putem lăsa deoparte.', 'Rezumatul: povestirea pe scurt a unui text.', 'Vorbirea indirectă: vorbele personajului spuse de povestitor.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Secvența este o parte dintr-o poveste, un film sau un desen animat, în care se petrece o singură întâmplare.',
    'O secvență nouă începe, de obicei, când se schimbă locul, timpul sau personajele.',
    'Începem cu sursa („În povestea…, de…”), apoi scriem ideile principale în ordine și finalul.',
    'Ideile principale răspund la: Cine? Unde? Când? Ce s-a întâmplat? De ce? Cum s-a rezolvat?',
    'Detaliile le lăsăm deoparte (proba ștergerii); enumerările le strângem într-un cuvânt.',
    'Folosim vorbirea indirectă („a spus că”, „a întrebat dacă”), nu replici copiate.',
    'Povestea altcuiva: persoana a treia; întâmplarea trăită: persoana întâi. Păstrăm un singur timp și legăm ideile cu „atunci”, „de aceea”, „până la urmă”.',
  ],
  cuvinte: [
    { cuvant: 'secvență', sens: 'o parte dintr-o poveste sau dintr-un film, cu o singură întâmplare' },
    { cuvant: 'idee principală', sens: 'ce e important pentru întâmplare' },
    { cuvant: 'detaliu', sens: 'ce putem lăsa deoparte când povestim pe scurt' },
    { cuvant: 'rezumat', sens: 'povestirea pe scurt a unui text' },
    { cuvant: 'vorbire indirectă', sens: 'vorbele unui personaj, spuse de povestitor, fără linie de dialog' },
    { cuvant: 'copcă', sens: 'gaură făcută în gheața unui lac sau a unui râu' },
  ],
  intrebari: [
    { q: 'Ce întrebări te ajută să găsești ideile principale?', r: 'Cine? Unde? Când? Ce s-a întâmplat? De ce? Cum s-a rezolvat?' },
    { q: 'Transformă în vorbire indirectă: „— Vino cu mine! i-a spus vulpea ursului.”', r: 'Vulpea l-a rugat pe urs să vină cu ea.' },
    { q: 'Cu ce începe povestirea pe scurt a unei secvențe?', r: 'Cu sursa: din ce poveste, film sau desen animat este.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Sursa, ideile principale în ordine, finalul; fără detalii și fără replici copiate.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce este o secvență?', null, 'o parte cu o singură întâmplare', ['tot filmul', 'titlul poveștii'], 'Secvența e o bucată dintr-o poveste sau dintr-un film.'),
    e('Ce este un detaliu?', null, 'ce putem lăsa deoparte', ['ideea principală', 'finalul'], 'Detaliul nu e necesar ca să înțelegem întâmplarea.'),
    e('Cu ce începem povestirea pe scurt?', null, 'cu sursa', ['cu o replică', 'cu un detaliu'], 'Spunem din ce poveste sau film este.'),
    e('Care întrebare te ajută să găsești ideile principale?', null, 'Ce s-a întâmplat?', ['Ce culoare avea?', 'Câte flori erau?'], 'Cine, unde, când, ce, de ce, cum.'),
    // mediu
    e('Ce arată că începe o secvență nouă?', null, 'se schimbă locul sau timpul', ['apare o virgulă', 'se termină o propoziție'], 'Se schimbă locul, timpul sau personajele.'),
    e('„Lia a verificat firele, becurile și butoanele.” Cum o scriem pe scurt?', 'Lia a verificat firele, becurile și butoanele. Cum o scriem pe scurt?', 'Lia a verificat totul.', ['Lia a verificat firele.', 'Lia a verificat becurile și butoanele.'], 'Strângem enumerarea într-un cuvânt.'),
    e('Care variantă este vorbire indirectă?', null, 'Mama a spus că plecăm.', ['— Plecăm! a spus mama.', 'Mama: Plecăm!'], 'Vorbirea indirectă nu are linie de dialog.'),
    e('La ce persoană povestim o întâmplare trăită?', null, 'la persoana întâi', ['la persoana a treia', 'la persoana a doua'], 'Eu, noi: am fost, am văzut.'),
    e('Care cuvânt de legătură arată cauza?', null, 'de aceea', ['într-o zi', 'apoi'], 'De aceea leagă întâmplarea de urmarea ei.'),
    // de gândire
    e('Care variantă păstrează același timp?', null, 'Vulpea a mințit, iar ursul a crezut-o.', ['Vulpea a mințit, iar ursul o crede.', 'Vulpea minte, iar ursul a crezut-o.'], 'Alegem un singur timp până la sfârșit.'),
    e('La un film povestim pe scurt…', null, 'întâmplarea', ['muzica', 'mișcările camerei'], 'Cine, ce s-a întâmplat și cum s-a terminat.'),
    e('Ce lipsește? „Ursul și-a ținut coada în copcă.”', 'Ce lipsește din povestirea: ursul și-a ținut coada în copcă?', 'sursa, cauza și finalul', ['o replică', 'un detaliu'], 'De unde e, de ce a făcut-o și cum s-a terminat.'),
    e('De ce ursul și-a pus coada în copcă?', null, 'vulpea l-a mințit', ['îi era cald', 'voia să înoate'], 'Vulpea i-a spus că așa a prins peștele.'),
    e('Ce probă folosim pentru detalii?', null, 'proba ștergerii', ['proba cu plural', 'proba desfacerii'], 'Acoperim propoziția: se mai înțelege întâmplarea?'),
  ];
}
