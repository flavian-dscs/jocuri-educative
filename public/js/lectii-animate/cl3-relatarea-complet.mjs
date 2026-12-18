// Limba și literatura română, clasa a III-a (varianta Completă): relatarea unei întâmplări cunoscute – trăite,
// vizionate sau citite; întrebările investigatorului perfect (Cine? Ce? Unde? Când? Cum? De ce?); părțile relatării
// (introducerea, cuprinsul, încheierea); povestim la timpul trecut, cu cuvinte de ordine variate; la o întâmplare
// citită sau vizionată spunem sursa și vorbim despre personaje (el, ea, ei); capcane: ordinea amestecată, „și
// apoi… și apoi…”, exagerarea și amănuntele fără legătură, sursa uitată; aplicăm: relatăm un spectacol văzut.
// Varianta De bază: cl3-relatarea. Relatare originală: „Copacii clasei noastre”, de Bipo; povești din folclor și
// domeniul public: „Ridichea uriașă”, „Motanul încălțat”. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-relatarea-complet', baza: 'cl3-relatarea', titlu: 'Povestim o întâmplare: cine, ce, unde, când, cum, de ce', icon: '🗣️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-relatarea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const intr = (k, w, x, y, bg) => ({ k, w, box: true, bg, m: 26, x, y });
const STEA = [
  { k: 'cen', e: '🔍', l: 'investigatorul', x: 312, y: 200, m: 80 },
  intr('q1', 'Cine?', 312, 55, '#fecdd3'),
  intr('q2', 'Ce?', 505, 120, '#fde68a'),
  intr('q3', 'Unde?', 505, 285, '#bbf7d0'),
  intr('q4', 'Când?', 312, 355, '#bfdbfe'),
  intr('q5', 'Cum?', 119, 285, '#e9d5ff'),
  intr('q6', 'De ce?', 119, 120, '#fed7aa'),
];
const SURSE = [
  { k: 's0', w: 'Relatăm o întâmplare cunoscută:', box: true, bg: '#fde68a', m: 22, x: 312, y: 50 },
  { k: 's1', e: '🙋', l: 'trăită', x: 130, y: 190, m: 80 },
  { k: 's2', e: '🎭', l: 'vizionată', x: 312, y: 190, m: 80 },
  { k: 's3', e: '📖', l: 'citită', x: 494, y: 190, m: 80 },
  { k: 's4', w: 'mi s-a întâmplat mie • am văzut-o • am citit-o', m: 18, x: 312, y: 320 },
];
const REL = [
  { k: 'rt', w: 'Copacii clasei noastre', box: true, bg: '#fde68a', m: 22, x: 312, y: 32 },
  ...coloanaCuv([
    ['v1', 'Vineri dimineață, toată clasa noastră a ieșit în curtea școlii.'],
    ['v2', 'Împreună cu un pădurar, am plantat cinci puieți de tei.'],
    ['v3', 'Întâi, pădurarul ne-a arătat cât de adâncă trebuie să fie groapa.'],
    ['v4', 'Apoi, am pus puieții în gropi și i-am acoperit cu pământ.'],
    ['v5', 'La sfârșit, i-am udat, pentru că pământul era uscat.'],
    ['v6', 'Am plecat acasă fericiți: școala noastră e acum mai verde.'],
  ], 85, { m: 16 }, 55),
];
const rel = (chei) => cu(REL, chei, { lumina: true, bg: '#fde68a' });
const PARTI = [
  { k: 'p1', w: 'Introducerea: cine, unde, când', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 70 },
  { k: 'p1e', w: 'Vineri dimineață, clasa noastră, în curtea școlii', m: 17, x: 312, y: 112 },
  { k: 'p2', w: 'Cuprinsul: ce s-a întâmplat și cum, pas cu pas', box: true, bg: '#fde68a', m: 22, x: 312, y: 175 },
  { k: 'p2e', w: 'groapa, puieții, pământul, udatul', m: 17, x: 312, y: 217 },
  { k: 'p3', w: 'Încheierea: cum s-a terminat, ce am simțit', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 280 },
  { k: 'p3e', w: 'Am plecat acasă fericiți.', m: 17, x: 312, y: 322 },
];
const RIDICHE = [
  { k: 'rc', w: 'Am citit povestea populară Ridichea uriașă.', box: true, bg: '#fde68a', m: 20, x: 312, y: 50 },
  ...['👴', '👵', '👧', '🐕', '🐈', '🐭'].map((e, i) => ({ k: `l${i}`, e, x: 70 + i * 97, y: 170, m: 60 })),
  { k: 'rd', e: '🥕', x: 312, y: 260, m: 50 },
  { k: 'ru', w: 'au tras unul după altul', box: true, m: 20, x: 312, y: 340 },
];
const AMESTEC = [
  { k: 'x1', w: 'Am udat puieții.', box: true, bg: '#fecaca', m: 20, x: 312, y: 70 },
  { k: 'x2', w: 'Am plecat acasă.', box: true, bg: '#fecaca', m: 20, x: 312, y: 140 },
  { k: 'x3', w: 'Pădurarul ne-a arătat groapa.', box: true, bg: '#fecaca', m: 20, x: 312, y: 210 },
  { k: 'x4', w: 'Ordinea e amestecată!', m: 24, x: 312, y: 300, c: '#fecaca' },
];
const LEGATURI = [
  { k: 'y0', w: 'și apoi… și apoi… și apoi…', box: true, bg: '#fecaca', tai: true, m: 24, x: 312, y: 70 },
  ...['întâi', 'apoi', 'după aceea', 'în timp ce', 'la sfârșit'].map((w, i) => ({ k: `y${i + 1}`, w, box: true, bg: '#bbf7d0', m: 20, x: i < 3 ? 140 + i * 172 : 226 + (i - 3) * 172, y: i < 3 ? 190 : 280 })),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Ți s-a întâmplat să povestești ceva, iar cel care te asculta să nu înțeleagă nimic? Azi învățăm relatarea: cum povestim o întâmplare adevărată, ca oricine să o înțeleagă.' },
  { c: 'C', poza: 'gandeste', t: 'Da! I-am povestit bunicii despre excursie, iar ea m-a tot întrebat: Unde? Când? Cu cine?' },
  { c: 'B', poza: 'arata', t: 'Bunica ta a pus întrebările unui investigator. Investigatorul cercetează cu atenție o întâmplare, până află totul. Azi devenim investigatori perfecți!', s: { obiecte: [{ k: 'cen', e: '🔍', x: 312, y: 150, m: 130 }, { k: 'ip', w: 'Investigatorul perfect', box: true, bg: '#fde68a', m: 28, x: 312, y: 310 }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Relatarea povestește pe scurt și în ordine o întâmplare adevărată, pe care o cunoaștem. Ea poate fi trăită, adică petrecută cu noi. Poate fi vizionată, adică văzută la teatru sau într-un film. Sau poate fi citită într-o carte.', s: { obiecte: SURSE } },
  { c: 'B', q: { text: 'Ai văzut un spectacol de păpuși. Ce fel de întâmplare relatezi?', rostit: null, var: ['vizionată', 'trăită', 'citită'], corect: 'vizionată', bine: 'Corect! Ai văzut-o la teatru, deci este o întâmplare vizionată.', rau: 'Ce vedem la teatru sau într-un film este o întâmplare vizionată.' }, s: { obiecte: cu(SURSE, 's2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Investigatorul perfect pune șase întrebări. Cine a participat? Ce s-a întâmplat? Unde? Când? Cum? Și de ce?', s: { obiecte: STEA } },
  { c: 'B', poza: 'arata', t: 'Cum ne spune felul în care s-a petrecut ceva: încet, cu grijă, pas cu pas. De ce ne spune motivul. Răspunsul la De ce începe adesea cu pentru că sau cu deoarece.', s: { obiecte: cu(STEA, ['q5', 'q6'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ascultă relatarea mea, Copacii clasei noastre. Vineri dimineață, toată clasa noastră a ieșit în curtea școlii. Împreună cu un pădurar, am plantat cinci puieți de tei.', s: { obiecte: rel(['v1', 'v2']) } },
  { c: 'B', poza: 'arata', t: 'Întâi, pădurarul ne-a arătat cât de adâncă trebuie să fie groapa. Apoi, am pus puieții în gropi și i-am acoperit cu pământ. La sfârșit, i-am udat, pentru că pământul era uscat. Am plecat acasă fericiți: școala noastră e acum mai verde.', s: { obiecte: rel(['v3', 'v4', 'v5', 'v6']) } },
  { c: 'B', q: { text: 'Cine a participat la întâmplare?', rostit: null, var: ['clasa și pădurarul', 'doar pădurarul', 'părinții'], corect: 'clasa și pădurarul', bine: 'Bravo! Toată clasa a plantat, împreună cu un pădurar.', rau: 'Al doilea rând spune: împreună cu un pădurar, am plantat. Au participat clasa și pădurarul.' }, s: { obiecte: rel(['v1', 'v2']) } },
  { c: 'B', q: { text: 'De ce au udat copiii puieții?', rostit: null, var: ['pământul era uscat', 'începuse să plouă', 'erau prea mari'], corect: 'pământul era uscat', bine: 'Corect! Cuvintele pentru că ne dau motivul: pământul era uscat.', rau: 'Căutăm cuvintele pentru că: i-am udat, pentru că pământul era uscat.' }, s: { obiecte: rel('v5') } },
  { c: 'B', poza: 'arata', t: 'Relatarea are trei părți. Introducerea spune cine, unde și când. Cuprinsul spune ce s-a întâmplat și cum, pas cu pas. Încheierea spune cum s-a terminat și ce am simțit.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Mai observă două lucruri. Relatăm la timpul trecut: am ieșit, am plantat, am udat. Și folosim cuvinte de ordine: întâi, apoi, la sfârșit. Ele sunt ca niște indicatoare pentru cel care ascultă.', s: { obiecte: rel(['v3', 'v4', 'v5']) } },
  { c: 'B', q: { text: 'Am plecat acasă fericiți. Ce parte a relatării este?', rostit: null, var: ['încheierea', 'introducerea', 'cuprinsul'], corect: 'încheierea', bine: 'Bravo! Aflăm cum s-a terminat și ce au simțit copiii.', rau: 'Rândul acesta spune cum s-a terminat și ce am simțit. Este încheierea.' }, s: { obiecte: rel('v6') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum relatăm o întâmplare citită. Întâi spunem de unde o știm: Am citit povestea populară Ridichea uriașă. Apoi povestim despre personaje: bunicul a plantat, el a tras, ei au reușit.', s: { obiecte: [RIDICHE[0], { k: 'cart', e: '📖', x: 312, y: 220, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Spune-mi tu, pe scurt: cine a participat și ce s-a întâmplat?' },
  { c: 'C', poza: 'gandeste', t: 'Am citit povestea Ridichea uriașă. Bunicul a plantat o ridiche care a crescut uriașă. Au tras toți și au scos-o.' },
  { c: 'B', poza: 'arata', t: 'Bun început: ai spus de unde o știi și ce s-a întâmplat. Dar investigatorul ar întreba: Cine sunt toți? Și cum au scos-o? Bunicul, bunica, nepoata, cățelul, pisica și șoricelul au tras unul după altul.', s: { obiecte: RIDICHE } },
  { c: 'B', q: { text: 'De ce au reușit să scoată ridichea?', rostit: null, var: ['au tras toți împreună', 'bunicul era puternic', 'a plouat'], corect: 'au tras toți împreună', bine: 'Bravo! Fiecare a ajutat, chiar și micul șoricel. Acesta e răspunsul la De ce?', rau: 'Singur, bunicul n-a putut. Au reușit pentru că au tras toți împreună.' } },
  { c: 'B', q: { text: 'Relatezi o poveste citită. Cum spui?', rostit: null, var: ['bunicul a tras', 'eu am tras'], corect: 'bunicul a tras', bine: 'Corect! Nu ai fost acolo, deci povestești despre personaje: el, ea, ei.', rau: 'Întâmplarea citită nu ți s-a întâmplat ție. Spui: bunicul a tras, nu eu am tras.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ordinea amestecată. Dacă spui întâi că ați udat puieții și abia la sfârșit că ați săpat gropile, cel care ascultă se încurcă. Relatăm în ordinea în care s-au petrecut lucrurile.', s: { obiecte: AMESTEC } },
  { c: 'B', q: { text: 'Ce s-a întâmplat primul la plantare?', rostit: null, var: ['pădurarul a arătat groapa', 'copiii au udat puieții', 'copiii au plecat acasă'], corect: 'pădurarul a arătat groapa', bine: 'Bravo! Întâi groapa, apoi puieții, la sfârșit udatul.', rau: 'Cuvântul întâi arată primul pas: pădurarul ne-a arătat groapa.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: și apoi, și apoi, și apoi. Repetarea îl obosește pe cel care ascultă. Variem cuvintele de ordine: întâi, apoi, după aceea, în timp ce, la sfârșit.', s: { obiecte: LEGATURI } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: inventăm sau exagerăm. Dacă spui că ați plantat o sută de copaci, nu mai e relatare, ci o poveste inventată. Lăsăm deoparte și amănuntele fără legătură.', s: { obiecte: [{ k: 'z1', e: '🌳', x: 312, y: 120, m: 110 }, { k: 'z2', w: 'Am plantat o sută de copaci!', box: true, bg: '#fecaca', tai: true, m: 24, x: 312, y: 290 }] } },
  { c: 'B', q: { text: 'Ce amănunt nu are loc în relatarea despre plantare?', rostit: null, var: ['ce am mâncat la micul dejun', 'cine ne-a ajutat', 'unde am plantat'], corect: 'ce am mâncat la micul dejun', bine: 'Corect! Micul dejun nu are legătură cu plantarea copacilor.', rau: 'Cine și unde sunt întrebările investigatorului. Micul dejun nu are legătură cu întâmplarea.' } },
  { c: 'B', poza: 'arata', t: 'Ultima capcană: uităm sursa. La o întâmplare citită sau vizionată, spunem de la început de unde o știm: am citit, am văzut la teatru, am văzut într-un film.', s: { obiecte: SURSE } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum ești investigator. Ai fost la teatrul de păpuși. Relatează spectacolul și ai grijă să răspunzi la toate cele șase întrebări.', s: { obiecte: [{ k: 'ts', e: '🎭', x: 312, y: 110, m: 110 }, ...STEA.slice(1).map((o, i) => ({ ...o, m: 20, x: 70 + i * 97, y: 300 }))] } },
  { c: 'C', poza: 'bucuros', t: 'Duminică, la teatrul de păpuși, am văzut spectacolul Motanul încălțat. Un motan isteț l-a ajutat pe stăpânul lui, un tânăr sărac. Întâi, i-a dus regelui un iepure în dar. Apoi, l-a păcălit pe căpcăun. La sfârșit, stăpânul s-a căsătorit cu prințesa.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai spus de unde știi întâmplarea, când și unde, cine și ce, în ordine și la timpul trecut. Ai putea adăuga și de ce: motanul a făcut toate astea ca să-și ajute stăpânul.' },
  { c: 'B', q: { text: 'Ce cuvinte de ordine ai folosit în relatarea despre spectacol?', rostit: null, var: ['întâi, apoi, la sfârșit', 'motan, rege, prințesă', 'duminică, teatru'], corect: 'întâi, apoi, la sfârșit', bine: 'Bravo! Cuvintele de ordine ne-au ajutat să urmărim spectacolul pas cu pas.', rau: 'Cuvintele de ordine arată ce s-a întâmplat întâi și ce după: întâi, apoi, la sfârșit.' } },
  { c: 'B', poza: 'arata', t: 'Când relatezi în fața clasei, vorbește clar, nu prea repede, și privește-ți ascultătorii. La sfârșit, întreabă-i dacă vor să afle ceva în plus. Așa vezi dacă ai răspuns la toate întrebările.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum facem o relatare.', s: { obiecte: [], card: { titlu: '⭐ Relatarea', randuri: ['Povestim pe scurt o întâmplare adevărată: trăită, vizionată sau citită.', 'Investigatorul perfect întreabă: Cine? Ce? Unde? Când? Cum? De ce?', 'Are introducere, cuprins și încheiere, la timpul trecut.', 'Variem cuvintele de ordine: întâi, apoi, după aceea, la sfârșit.', 'Spunem sursa și nu inventăm nimic.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Relatarea răspunde la întrebările investigatorului: cine, ce, unde, când, cum și de ce.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('La ce întrebare răspunde: în parcul din cartier?', null, 'Unde?', ['Când?', 'Cine?']),
    b('La ce întrebare răspunde: deoarece era târziu?', null, 'De ce?', ['Cum?', 'Ce?']),
    b('Cum numim o întâmplare văzută la teatru?', null, 'vizionată', ['citită', 'trăită'], 'Ce vedem la teatru sau într-un film este o întâmplare vizionată.'),
    // mediu
    e('Ce spune introducerea unei relatări?', null, 'cine, unde și când', ['cum s-a terminat', 'ce am simțit'], 'Introducerea ne pregătește: cine, unde și când.'),
    e('Relatezi o carte citită. Cu ce începi?', null, 'spun de unde o știu', ['spun sfârșitul', 'spun o glumă'], 'Spunem sursa: am citit povestea, am văzut filmul.'),
    e('Ce cuvânt de ordine poate înlocui un și apoi?', null, 'după aceea', ['frumos', 'acolo'], 'Variem cuvintele de ordine: întâi, apoi, după aceea, la sfârșit.'),
    // de gândire
    e('Am udat florile. Am cumpărat semințe. Le-am semănat. Ce s-a întâmplat întâi?', null, 'am cumpărat semințe', ['am udat florile', 'le-am semănat'], 'Gândește-te în ce ordine s-au petrecut lucrurile.'),
    e('Ana spune că a prins un pește cât o balenă. Ce greșeală face?', null, 'exagerează', ['uită locul', 'vorbește încet'], 'Relatarea spune doar ce s-a întâmplat cu adevărat.'),
  ];
}
