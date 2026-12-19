// Joc și mișcare, clasa a III-a: jocuri cu sărituri și coardă: aterizarea corectă, Elasticul (cu o rimă originală),
// Ferește-ți picioarele și intrarea în coarda lungă rotită de doi colegi. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-joc-sarituri-coarda', titlu: 'Jocuri cu sărituri: Elasticul și coarda', icon: '🦘', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/elasticul/', programa: ['3-joc-miscare-sarituri-coarda'] };
export const CAPITOLE = ['Pornim', 'Elasticul', 'Ferește-ți picioarele', 'Coarda lungă', 'Regula'];

const cerc = (n, e = '🧒', cx = 312, cy = 200, rx = 200, ry = 140) =>
  Array.from({ length: n }, (_, i) => ({ k: `c${i}`, e, m: 42, x: Math.round(cx + rx * Math.cos((2 * Math.PI * i) / n)), y: Math.round(cy + ry * Math.sin((2 * Math.PI * i) / n)) }));

const ATERIZARE = coloanaCuv([['a1', 'Pe vârfuri, apoi pe toată talpa'], ['a2', 'Genunchii ușor îndoiți'], ['a3', 'Moale, ca un arc']], 110, { m: 24 }, 80);
const ELASTIC = [
  { k: 't1', e: '🧍', m: 90, x: 110, y: 200 },
  { k: 't2', e: '🧍', m: 90, x: 514, y: 200 },
  { k: 'el', w: '══════════════', c: '#db2777', m: 30, x: 312, y: 240 },
  { k: 'sar', e: '🤸', m: 80, x: 312, y: 150 },
];
const NIVELURI = coloanaCuv([['n3', 'Coapse'], ['n2', 'Genunchi'], ['n1', 'Glezne']], 100, { m: 26 }, 85);
const FERESTE = [...cerc(10), { k: 'prof', e: '🧑‍🏫', m: 60, x: 312, y: 190 }, { k: 'coarda', w: '〰〰〰〰', c: '#92400e', m: 26, x: 420, y: 230 }];
const COARDA_LUNGA = [
  { k: 'r1', e: '🧍', m: 80, x: 110, y: 220, l: 'rotește' },
  { k: 'r2', e: '🧍', m: 80, x: 514, y: 220, l: 'rotește' },
  { k: 'arc', w: '⌒⌒⌒⌒⌒⌒', c: '#92400e', m: 40, x: 312, y: 120 },
  { k: 'sar', e: '🤸', m: 80, x: 312, y: 220 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja să sari la coardă. Azi sărim în joacă, împreună cu colegii: la Elasticul, la Ferește-ți picioarele și în coarda lungă.', s: { obiecte: rand([['el', '🎀', 'Elasticul'], ['fer', '🦶', 'Ferește-ți picioarele'], ['cl', '🪢', 'coarda lungă']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Orice săritură se termină cu o aterizare. Aterizăm întâi pe vârfuri, apoi pe toată talpa, cu genunchii ușor îndoiți, ca un arc. Așa genunchii și spatele nu se lovesc.', s: { obiecte: ATERIZARE } },
  { c: 'C', poza: 'gandeste', t: 'Deci nu aterizez cu picioarele întinse, țeapăn ca un băț?' },
  { c: 'B', poza: 'arata', t: 'Exact. Și sărim doar pe teren sau la sală, pe o suprafață care nu alunecă, în încălțări sport bine legate.', s: { obiecte: cu(ATERIZARE, 'a2', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum aterizăm după o săritură?', var: ['cu genunchii îndoiți', 'cu picioarele întinse', 'pe călcâie'], corect: 'cu genunchii îndoiți', bine: 'Corect! Genunchii îndoiți amortizează săritura, ca un arc.', rau: 'Aterizăm pe vârfuri, cu genunchii ușor îndoiți, ca un arc.' } },
  { cap: 1, c: 'B', poza: 'arata', t: 'La Elasticul, doi copii stau față în față, cu un elastic lung întins în jurul gleznelor. Al treilea sare înăuntru, afară și pe elastic, după o rimă.', s: { obiecte: ELASTIC } },
  { c: 'B', poza: 'arata', t: 'Iată o rimă a noastră: Sar în stânga, sar în dreapta, sar în mijloc, sar pe el, sar afară ca o vrabie și încep din nou la fel!', s: { obiecte: [{ k: 'sar', e: '🤸', m: 70, x: 312, y: 70 }], creta: ['Sar în stânga, sar în dreapta,', 'sar în mijloc, sar pe el,', 'sar afară ca o vrabie', 'și încep din nou la fel!'], cretaY: 170 } },
  { c: 'B', poza: 'arata', t: 'Dacă săritorul trece proba, elasticul urcă: de la glezne la genunchi, apoi la coapse. Dacă greșește, ia locul unuia dintre cei care țin elasticul.', s: { creta: [], obiecte: cu(NIVELURI, 'n1', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce se întâmplă cu elasticul după o probă reușită?', var: ['urcă mai sus', 'coboară pe jos', 'se strânge'], corect: 'urcă mai sus', bine: 'Bravo! De la glezne urcă la genunchi, apoi la coapse.', rau: 'După o probă reușită, elasticul urcă: glezne, genunchi, coapse.' }, s: { obiecte: cu(NIVELURI, 'n2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai greșit la Elasticul. Ce urmează?', var: ['țin eu elasticul', 'plec din joc', 'mă cert'], corect: 'țin eu elasticul', bine: 'Corect! Apoi îți vine iar rândul să sari.', rau: 'Cine greșește ia locul unuia dintre cei care țin elasticul.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La Ferește-ți picioarele stăm în cerc. În mijloc, profesorul rotește o coardă lungă, cu un săculeț moale legat la capăt, chiar pe lângă podea.', s: { obiecte: FERESTE } },
  { c: 'B', poza: 'arata', t: 'Când coarda ajunge la noi, sărim peste ea cu ambele picioare. Cine e atins de coardă primește un punct de penalizare și rămâne în joc.', s: { obiecte: cu(FERESTE, ['c0', 'c1'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Trebuie să privesc mereu coarda, ca să știu când să sar!' },
  { c: 'B', poza: 'arata', t: 'Da! Privim coarda și simțim ritmul ei. Coarda se rotește mereu jos, niciodată la înălțimea capului. Asta e o regulă de siguranță.' },
  { c: 'B', q: { text: 'La ce înălțime se rotește coarda la Ferește-ți picioarele?', var: ['pe lângă podea', 'la înălțimea capului', 'la nivelul umerilor'], corect: 'pe lângă podea', bine: 'Bravo! Coarda stă jos, ca să sărim peste ea fără pericol.', rau: 'Coarda se rotește jos, pe lângă podea, niciodată la înălțimea capului.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Coarda lungă o rotesc doi colegi, câte unul la fiecare capăt, în același ritm. Ceilalți intră pe rând în coardă și sar.', s: { obiecte: COARDA_LUNGA } },
  { c: 'B', poza: 'arata', t: 'Secretul intrării: stăm aproape de un capăt și intrăm imediat după ce coarda lovește podeaua în fața noastră. Sărim în mijloc, iar la ieșire fugim pe partea cealaltă.', s: { obiecte: cu(COARDA_LUNGA, 'sar', { lumina: true }) } },
  { c: 'B', q: { text: 'Când intrăm în coarda lungă?', var: ['după ce lovește podeaua', 'când e sus, în fața noastră', 'oricând'], corect: 'după ce lovește podeaua', bine: 'Corect! Atunci avem timp să ajungem în mijloc.', rau: 'Intrăm imediat după ce coarda lovește podeaua în fața noastră.' } },
  { c: 'B', poza: 'bucuros', t: 'Numărăm cu voce tare săriturile fiecăruia. După câteva ture, cei care au rotit coarda devin săritori, ca toți să ajungă la joc.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: aterizăm moale, pe vârfuri, la Elasticul înălțimea crește treptat, coarda de la Ferește-ți picioarele stă jos, iar în coarda lungă intrăm după ce atinge podeaua.', s: { obiecte: [], card: { titlu: '⭐ Jocuri cu sărituri', randuri: ['Aterizăm pe vârfuri, cu genunchii îndoiți', 'Elasticul urcă de la glezne la coapse', 'Ferește-ți picioarele: coarda stă jos', 'Coarda lungă: intrăm după ce atinge podeaua'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Aterizăm pe vârfuri, cu genunchii ușor îndoiți. La Elasticul înălțimea urcă de la glezne la genunchi și la coapse. La Ferește-ți picioarele coarda se rotește jos, iar în coarda lungă, rotită de doi colegi, intrăm după ce coarda atinge podeaua.' });
  return [
    e('După o săritură aterizăm cu genunchii...', null, 'ușor îndoiți', ['întinși', 'lipiți de podea']),
    e('La Elasticul, după glezne, elasticul urcă la...', null, 'genunchi', ['umeri', 'cap']),
    e('Cine greșește la Elasticul...', null, 'ține elasticul', ['iese supărat', 'sare de două ori']),
    e('🪢 La Ferește-ți picioarele, coarda se rotește...', 'La Ferește-ți picioarele, pe unde se rotește coarda?', 'pe lângă podea', ['la înălțimea capului', 'pe sus']),
    e('Coarda lungă o rotesc...', null, 'doi colegi', ['un singur copil', 'toți deodată']),
    e('În coarda lungă intrăm imediat după ce coarda...', null, 'atinge podeaua', ['se oprește', 'iese din sală']),
  ];
}
