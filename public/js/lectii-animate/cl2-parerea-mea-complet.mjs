// Comunicare în limba română, clasa a II-a (varianta Completă): părerea mea, pe larg – faptul (se poate verifica: număr,
// măsor, văd) și părerea sau opinia (ce crede fiecare); cuvintele care arată o părere (cred că, mi se pare, după părerea
// mea, frumos, cel mai bun); părerea susținută cu motive (în primul rând, în al doilea rând, de aceea); motivul bun și
// „pentru că așa vreau”; ascultăm până la capăt, suntem sau nu de acord fără să jignim, ne putem schimba părerea; ideea
// (Am o idee!, Propun să…, Ce-ar fi să…?) și solicitarea (cui ne adresăm, ce cerem, de ce, mulțumim; nu e o poruncă);
// aplicăm: clasa alege excursia (păreri, motive, vot, solicitare). Varianta De bază: cl2-parerea-mea. Dialoguri originale.
// Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-parerea-mea-complet', baza: 'cl2-parerea-mea', titlu: 'Părerea mea: idee, opinie, solicitare', icon: '💡', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-parerea-mea'] };
export const CAPITOLE = ['Pornim', 'Opinia', 'De acord sau nu', 'Idee și solicitare', 'Aplicăm', 'Regula'];

const FP = [
  { k: 'fa', w: 'FAPT', box: true, bg: '#bfdbfe', m: 28, x: 170, y: 60 },
  { k: 'pa', w: 'PĂRERE', box: true, bg: '#fde68a', m: 28, x: 454, y: 60 },
  { k: 'fa0', w: 'se poate verifica', m: 18, x: 170, y: 110 },
  { k: 'pa0', w: 'ce crede fiecare', m: 18, x: 454, y: 110 },
  { k: 'fa1', e: '⚽', x: 170, y: 190, m: 70 },
  { k: 'pa1', e: '🥅😍', x: 454, y: 190, m: 70 },
  { k: 'fa2', w: 'Mingea este rotundă.', box: true, m: 20, x: 170, y: 300 },
  { k: 'pa2', w: 'Fotbalul e cel mai frumos joc.', box: true, m: 18, x: 454, y: 300 },
];
const SEMNE = [
  ...randCuv([['w1', 'cred că'], ['w2', 'mi se pare'], ['w3', 'după părerea mea']], 110, { m: 22, bg: '#fde68a' }),
  ...randCuv([['w4', 'frumos, urât'], ['w5', 'cel mai bun'], ['w6', 'îmi place']], 240, { m: 22, bg: '#fde68a' }),
];
const MOTIVE = coloanaCuv([
  ['m0', 'Cred că animalele de companie ne fac bine.'],
  ['m1', 'În primul rând, ne învață să avem grijă de cineva.'],
  ['m2', 'În al doilea rând, ne bucură când suntem triști.'],
  ['m3', 'De aceea, mi-aș dori un cățel.'],
], 80, { m: 18 }, 80);
const IDEE = [
  { k: 'em', e: '💡', x: 312, y: 70, m: 80 },
  ...coloanaCuv([['i1', 'Am o idee!'], ['i2', 'Propun să…'], ['i3', 'Ce-ar fi să…?']], 160, { m: 24, bg: '#fde68a' }, 70),
];
const SOLICITARE = [
  ...coloanaCuv([
    ['s1', 'Doamnă directoare,'],
    ['s2', 'vă rugăm să folosim sala de sport vineri,'],
    ['s3', 'pentru că pregătim serbarea.'],
    ['s4', 'Vă mulțumim!'],
  ], 70, { m: 20, x: 380 }, 80),
  ...coloanaCuv([['e1', 'cui'], ['e2', 'ce cerem'], ['e3', 'de ce'], ['e4', 'mulțumim']], 70, { m: 16, bg: '#e0f2fe', x: 70 }, 80),
];
const EXCURSIE = [
  { k: 'zoo', e: '🦒🐘', l: 'grădina zoologică', x: 170, y: 140, m: 90 },
  { k: 'muz', e: '🏡🧺', l: 'muzeul satului', x: 454, y: 140, m: 90 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să spunem ce gândim: o părere, o idee și o solicitare. Așa ne înțelegem mai bine cu ceilalți.' },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă eu cred un lucru și colegul meu crede altul?' },
  { c: 'B', poza: 'arata', t: 'Se întâmplă des și e firesc! Fiecare are dreptul la părerea lui. Important este cum o spunem și cum îi ascultăm pe ceilalți.', s: { obiecte: [{ k: 'em', e: '🧒💬👧', x: 312, y: 160, m: 110 }] } },

  // Opinia
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi deosebim faptul de părere. Faptul este adevărat pentru toți și se poate verifica: îl numărăm, îl măsurăm sau îl vedem. Mingea este rotundă.', s: { obiecte: cu(FP, ['fa', 'fa0', 'fa1', 'fa2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Părerea este ce crede fiecare, iar alții pot crede altfel: Fotbalul e cel mai frumos joc. Părerii i se mai spune și opinie.', s: { obiecte: cu(FP, ['pa', 'pa0', 'pa1', 'pa2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Părerea o recunoaștem după unele cuvinte. Cred că, mi se pare, după părerea mea, îmi place. Sau cuvinte ca frumos, urât, cel mai bun.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'Ce propoziție este o părere?', var: ['Matematica e cea mai ușoară.', 'Azi avem matematică.', 'Orarul e pe perete.'], corect: 'Matematica e cea mai ușoară.', bine: 'Bravo! Cea mai ușoară e o părere. Altui copil poate i se pare grea.', rau: 'Ce avem azi putem verifica în orar: e un fapt. Cea mai ușoară este o părere.' }, s: { obiecte: cu(SEMNE, 'w5', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce propoziție este un fapt?', var: ['Un an are douăsprezece luni.', 'Iarna e cel mai frumos anotimp.', 'Decembrie e o lună tristă.'], corect: 'Un an are douăsprezece luni.', bine: 'Corect! Oricine poate număra lunile din calendar.', rau: 'Lunile anului le putem număra în calendar: e un fapt. Frumos și trist sunt păreri.' }, s: { obiecte: [{ k: 'em', e: '📅', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'O părere convinge mai ușor când are motive. Spunem părerea, apoi motivele: în primul rând, în al doilea rând. La sfârșit putem încheia cu: De aceea.', s: { obiecte: MOTIVE } },
  { c: 'B', poza: 'arata', t: 'Un motiv bun explică de ce credem ceva. Pentru că așa vreau eu nu este un motiv. El nu îl ajută pe celălalt să ne înțeleagă.', s: { obiecte: [{ k: 'r1', w: 'Pentru că așa vreau eu.', box: true, tai: true, m: 24, x: 312, y: 120 }, { k: 'r2', w: 'Pentru că ne bucură când suntem triști.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 260 }] } },
  { c: 'B', q: { text: 'Cred că e bine să mergem pe jos la școală. Care este un motiv bun?', var: ['Ne mișcăm și respirăm aer curat.', 'Pentru că așa vreau eu.', 'Pentru că da.'], corect: 'Ne mișcăm și respirăm aer curat.', bine: 'Bravo! Motivul tău explică de ce mersul pe jos ne face bine.', rau: 'Pentru că da nu explică nimic. Un motiv bun spune de ce: ne mișcăm și respirăm aer curat.' } },
  { c: 'C', poza: 'bucuros', t: 'Cred că ar trebui să avem o oră de lectură în bibliotecă. În primul rând, acolo e liniște. În al doilea rând, găsim cărți noi. De aceea, mi-ar plăcea mult.', s: { obiecte: cu(MOTIVE, ['m1', 'm2', 'm3'], { lumina: true }) } },

  // De acord sau nu
  { cap: 2, c: 'B', poza: 'arata', t: 'Când auzim o părere, întâi ascultăm până la capăt. Apoi spunem dacă suntem de acord sau nu, și de ce. Sunt de acord, pentru că… Sau: Eu cred altfel, pentru că…', s: { obiecte: [...randCuv([['da', 'Sunt de acord, pentru că…'], ['nu', 'Eu cred altfel, pentru că…']], 120, { m: 18 }).map((o) => ({ ...o, bg: o.k === 'da' ? '#bbf7d0' : '#fecdd3' })), { k: 'em', e: '👂', x: 312, y: 270, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Respectăm părerea celuilalt, chiar dacă nu e ca a noastră. Nu râdem și nu jignim. Putem rămâne prieteni și cu păreri diferite!', s: { obiecte: [{ k: 'r1', w: 'Ce idee proastă!', box: true, tai: true, m: 26, x: 312, y: 120 }, { k: 'r2', w: 'Înțeleg, dar eu cred altfel, pentru că…', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 260 }] } },
  { c: 'B', poza: 'bucuros', t: 'Uneori auzim un motiv atât de bun, încât ne schimbăm părerea. Atunci spunem: M-ai convins! Și asta este un lucru frumos, nu o rușine.', s: { obiecte: [{ k: 'em', e: '🤔➡️😊', x: 312, y: 150, m: 100 }, { k: 'fr', w: 'M-ai convins!', box: true, bg: '#fde68a', m: 28, x: 312, y: 290 }] } },
  { c: 'B', q: { text: 'Colega spune: Cred că desenul e cea mai frumoasă oră. Tu preferi sportul. Ce spui?', var: ['Eu prefer sportul, pentru că…', 'Desenul e plictisitor!', 'Nu mă interesează.'], corect: 'Eu prefer sportul, pentru că…', bine: 'Bravo! Ți-ai spus părerea fără să o critici pe colegă și ai adăugat motivul.', rau: 'Spunem politicos ce credem și de ce: Eu prefer sportul, pentru că…' }, s: { obiecte: [{ k: 'em', e: '🎨', x: 200, y: 160, m: 110 }, { k: 'e2', e: '🤸', x: 424, y: 160, m: 110 }] } },

  // Idee și solicitare
  { cap: 3, c: 'B', poza: 'arata', t: 'O idee este o propunere pentru toți. O spunem cu: Am o idee! Propun să… sau Ce-ar fi să…? Apoi spunem pe scurt cum am face.', s: { obiecte: IDEE } },
  { c: 'C', poza: 'bucuros', t: 'Am o idee! Ce-ar fi să facem o căsuță pentru hrana păsărilor? Fiecare aduce câteva semințe, iar noi o agățăm în curtea școlii.', s: { obiecte: [{ k: 'em', e: '🐦🏠🌻', x: 312, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Care propoziție este o idee pentru toți?', var: ['Propun să plantăm flori.', 'Plantează tu florile!', 'Florile sunt roșii.'], corect: 'Propun să plantăm flori.', bine: 'Corect! O propunere îi invită pe toți. Plantează tu! este o poruncă, iar Florile sunt roșii este un fapt.', rau: 'O idee se propune, nu se poruncește: Propun să plantăm flori.' }, s: { obiecte: cu(IDEE, 'i2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O solicitare este o cerere serioasă, făcută cuiva care poate hotărî. Are patru părți: cui ne adresăm, ce cerem, de ce cerem și mulțumirea.', s: { obiecte: SOLICITARE } },
  { c: 'B', poza: 'arata', t: 'Solicitarea nu este o poruncă. Nu spunem: Vrem sala! Spunem: Vă rugăm, sau: Ne dați voie? Iar dacă răspunsul este nu, îl primim frumos.', s: { obiecte: [{ k: 'r1', w: 'Vrem sala!', box: true, tai: true, m: 28, x: 312, y: 120 }, { k: 'r2', w: 'Vă rugăm să ne dați voie…', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 260 }] } },
  { c: 'B', q: { text: 'Ce parte lipsește? Doamnă învățătoare, vă rugăm să citim afară azi. Vă mulțumim!', var: ['motivul', 'cui ne adresăm', 'mulțumirea'], corect: 'motivul', bine: 'Bravo! Lipsește de ce. De exemplu: pentru că e soare și e cald.', rau: 'Avem cui, ce cerem și mulțumirea. Lipsește motivul, cu pentru că.' }, s: { obiecte: cu(SOLICITARE, ['s3', 'e3'], { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm totul. Clasa alege unde merge în excursie: la grădina zoologică sau la muzeul satului. Spune-ți părerea, cu motive.', s: { obiecte: EXCURSIE } },
  { c: 'C', poza: 'gandeste', t: 'Eu cred că e mai bine la grădina zoologică. În primul rând, vedem animale din toată lumea. În al doilea rând, putem face desene după ele.', s: { obiecte: cu(EXCURSIE, 'zoo', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un coleg spune: Eu cred altfel. La muzeul satului vedem cum trăiau bunicii noștri. Și el și-a spus părerea cu un motiv, fără să jignească.', s: { obiecte: cu(EXCURSIE, 'muz', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce propoziție despre excursie este un fapt?', var: ['Muzeul are program și sâmbăta.', 'Muzeul e cel mai interesant.', 'Grădina zoologică e minunată.'], corect: 'Muzeul are program și sâmbăta.', bine: 'Corect! Programul îl putem verifica pe afiș sau pe internet, împreună cu un adult.', rau: 'Interesant și minunat sunt păreri. Programul muzeului se poate verifica: este un fapt.' } },
  { c: 'B', poza: 'arata', t: 'Când părerile sunt împărțite, cineva propune o idee: Ce-ar fi să votăm? Clasa votează grădina zoologică. Acum facem o solicitare doamnei învățătoare.', s: { obiecte: [...EXCURSIE, { k: 'vot', w: 'Ce-ar fi să votăm?', box: true, bg: '#fde68a', m: 24, x: 312, y: 300 }] } },
  { c: 'B', q: { text: 'Care este o solicitare bună?', var: ['Vă rugăm să mergem la zoo.', 'Mergem la zoo și gata!', 'Zoo e cel mai bun.'], corect: 'Vă rugăm să mergem la zoo.', bine: 'Bravo! Ai cerut politicos. Acum adaugă motivul: pentru că așa a votat toată clasa.', rau: 'Mergem și gata! este o poruncă, iar Zoo e cel mai bun este o părere. Solicitarea începe cu: Vă rugăm…' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum spunem o părere, o idee și o solicitare.', s: { obiecte: [], card: { titlu: '⭐ Părerea mea', randuri: ['Fapt: se poate verifica. Părere sau opinie: ce cred eu.', 'Părerea are motive: în primul rând, în al doilea rând.', 'Ascult până la capăt. Spun dacă sunt de acord, fără să jignesc.', 'Idee: Propun să… sau Ce-ar fi să…?', 'Solicitare: cui, ce cerem, de ce, mulțumim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Faptul se poate verifica, părerea o susținem cu motive, iar ideile și solicitările le spunem politicos.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care propoziție spune o părere?', null, 'Câinii sunt cei mai buni prieteni.', ['Câinele are patru labe.', 'Câinii latră.']),
    b('Care propoziție spune un fapt?', null, 'Un an are patru anotimpuri.', ['Vara e cea mai frumoasă.', 'Toamna e tristă.']),
    b('Cu ce cuvinte începi o părere?', null, 'Eu cred că', ['Dă-mi', 'La revedere']),
    // mediu
    e('Cred că e bine să citim seara. Care este un motiv bun?', null, 'Aflăm lucruri noi.', ['Pentru că așa vreau.', 'Pentru că da.'], 'Un motiv bun explică de ce credem ceva.'),
    e('Ce cuvinte arată o părere?', null, 'mi se pare', ['am numărat', 'am măsurat'], 'Ce numărăm sau măsurăm sunt fapte. Mi se pare arată o părere.'),
    e('Un coleg are altă părere. Ce faci întâi?', null, 'îl ascult atent', ['râd de el', 'îl întrerup']),
    // de gândire
    e('Care este o solicitare, nu o poruncă?', null, 'Vă rugăm să…', ['Vrem acum!', 'Dați-ne!'], 'Solicitarea se face politicos: Vă rugăm…'),
    e('Doamnă bibliotecară, vă rog să-mi împrumutați o carte. Mulțumesc! Ce lipsește?', null, 'motivul', ['cui mă adresez', 'ce cer'], 'O solicitare are: cui ne adresăm, ce cerem, de ce și mulțumirea.'),
  ];
}
