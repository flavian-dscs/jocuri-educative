// Limba și literatura română, clasa a III-a: semnele de punctuație într-un text – tabelul semnelor (punct, semnul
// întrebării, semnul exclamării, virgula, două puncte, linia de dialog), cum schimbă citirea, virgula nouă (după
// da și nu, înainte de dar), dialogul într-un text și completarea semnelor lipsă dintr-un text scurt. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-punctuatia', titlu: 'Semnele de punctuație într-un text', icon: '❗', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-punctuatia'] };
export const CAPITOLE = ['Pornim', 'Toate semnele', 'Virgula nouă', 'Semnele în text', 'Regula'];

// tabelul semnelor: semnul (stânga) și când îl folosim (dreapta)
const TABEL = [
  ['.', 'la sfârșitul unei propoziții care spune ceva'],
  ['?', 'când întrebăm'],
  ['!', 'bucurie, mirare, chemare, îndemn'],
  [',', 'la chemare și la înșiruire'],
  [':', 'înainte de vorbire sau de înșiruire'],
  ['—', 'la începutul fiecărei replici'],
].flatMap(([s, w], i) => [
  { k: `s${i}`, w: s, box: true, bg: '#fde68a', m: 30, x: 70, y: 45 + i * 63 },
  { k: `u${i}`, w, box: true, m: 18, x: 360, y: 45 + i * 63 },
]);
const DIALOG = coloanaCuv([['d1', 'Matei a întrebat-o pe bunica:'], ['d2', '— Bunico, ce faci cu lâna aceasta?'], ['d3', '— Îți tricotez un fular, Matei!']], 110, { m: 22 }, 90);
const LIPSA = coloanaCuv([['l1', 'Mama a strigat din bucătărie (1)'], ['l2', '— Copii (2) veniți la masă!'], ['l3', '— Ce avem bun (3)']], 110, { m: 24 }, 90);
const PLIN = coloanaCuv([['l1', 'Mama a strigat din bucătărie:'], ['l2', '— Copii, veniți la masă!'], ['l3', '— Ce avem bun?']], 110, { m: 24, bg: '#bbf7d0' }, 90);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Semnele de punctuație sunt ca indicatoarele de pe drum: îi spun cititorului unde să se oprească, unde să întrebe și unde să se mire. Azi le punem pe toate la lucru într-un text.' },
  { c: 'C', poza: 'gandeste', t: 'Le știu pe multe: punctul, semnul întrebării, virgula… Dar toate odată?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite-le în tabel. Punctul, semnul întrebării și semnul exclamării încheie propoziția. Virgula face o mică pauză. Două puncte anunță ce urmează, iar linia de dialog arată cine vorbește.', s: { obiecte: TABEL } },
  { c: 'B', poza: 'arata', t: 'Semnele schimbă felul în care citim. Ascultă același cuvânt de trei ori. Plouă. Vocea coboară. Plouă? Vocea urcă. Plouă! Vocea e plină de mirare.', s: { obiecte: randCuv([['p1', 'Plouă.'], ['p2', 'Plouă?'], ['p3', 'Plouă!']], 200, { m: 40 }) } },
  { c: 'B', q: { text: 'Ce semn punem? „Ce frumos cântă privighetoarea_”', rostit: 'Ce semn punem la sfârșitul propoziției: ce frumos cântă privighetoarea?', var: ['semnul exclamării', 'semnul întrebării', 'virgula'], corect: 'semnul exclamării', bine: 'Bravo! Ne mirăm și ne bucurăm: Ce frumos cântă privighetoarea!', rau: 'Aici nu întrebăm, ci ne minunăm. Punem semnul exclamării.' }, s: { obiecte: [{ k: 'em', e: '🐦🎶', x: 312, y: 130, m: 100 }, { k: 'fr', w: 'Ce frumos cântă privighetoarea_', box: true, m: 24, x: 312, y: 290 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Virgula are și alte locuri. Când răspunsul începe cu da sau nu, punem virgulă după ele: Da, vin și eu. Nu, mulțumesc.', s: { obiecte: coloanaCuv([['v1', 'Da, vin și eu.'], ['v2', 'Nu, mulțumesc.']], 150, { m: 30, bg: '#bfdbfe' }, 110) } },
  { c: 'B', poza: 'arata', t: 'Punem virgulă și înainte de dar, pentru că după el vine ceva ce schimbă povestea: Voiam să ies afară, dar ploua.', s: { obiecte: [{ k: 'em', e: '🏃🌧️', x: 312, y: 120, m: 90 }, { k: 'fr', w: 'Voiam să ies afară, dar ploua.', box: true, bg: '#bfdbfe', m: 26, x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'Unde punem virgula? „Da vin la serbare.”', rostit: 'Unde punem virgula în propoziția: da vin la serbare?', var: ['după da', 'după vin', 'după serbare'], corect: 'după da', bine: 'Corect! Da, vin la serbare.', rau: 'După da, la începutul răspunsului, punem virgulă: Da, vin la serbare.' }, s: { obiecte: [{ k: 'fr', w: 'Da_ vin la serbare.', box: true, m: 32, x: 312, y: 180 }] } },
  { c: 'B', q: { text: 'Ce punem? „Am căutat mingea_ dar n-am găsit-o.”', rostit: 'Ce semn punem înainte de dar, în propoziția: am căutat mingea dar n-am găsit-o?', var: ['virgula', 'punctul', 'două puncte'], corect: 'virgula', bine: 'Perfect! Înainte de dar punem virgulă.', rau: 'Înainte de dar punem virgulă: Am căutat mingea, dar n-am găsit-o.' }, s: { obiecte: [{ k: 'em', e: '⚽❓', x: 312, y: 110, m: 90 }, { k: 'fr', w: 'Am căutat mingea_ dar n-am găsit-o.', box: true, m: 24, x: 312, y: 270 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum un dialog într-un text. Matei a întrebat-o pe bunica, două puncte. Pe rând nou, linia de dialog: Bunico, ce faci cu lâna aceasta? Pe alt rând, răspunsul bunicii: Îți tricotez un fular, Matei!', s: { obiecte: DIALOG } },
  { c: 'B', poza: 'arata', t: 'Numără semnele! Două puncte anunță vorbirea. Fiecare replică începe cu linia de dialog. Iar virgula desparte numele celui chemat: Bunico, și Matei.', s: { obiecte: cu(DIALOG, ['d1', 'd2', 'd3'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce stă virgula după „Bunico”?', rostit: 'De ce stă virgula după cuvântul bunico?', var: ['o chemăm pe bunica', 'e o înșiruire', 'urmează dar'], corect: 'o chemăm pe bunica', bine: 'Bravo! Când chemăm pe cineva, numele lui se desparte prin virgulă.', rau: 'Matei o cheamă pe bunica. Numele celui chemat se desparte prin virgulă.' }, s: { obiecte: cu(DIALOG, 'd2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În textul acesta lipsesc trei semne. Le-am numerotat: unu, doi și trei. Citește și gândește-te ce semn se potrivește în fiecare loc.', s: { obiecte: LIPSA } },
  { c: 'B', q: { text: 'Ce semn punem la (1)?', rostit: 'Ce semn punem la locul unu, după cuvântul bucătărie?', var: ['două puncte', 'punctul', 'virgula'], corect: 'două puncte', bine: 'Corect! Urmează vorbele mamei, deci punem două puncte.', rau: 'După mama a strigat urmează ce spune ea. Punem două puncte.' }, s: { obiecte: cu(LIPSA, 'l1', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce semn punem la (3)?', rostit: 'Ce semn punem la locul trei, după: ce avem bun?', var: ['semnul întrebării', 'punctul', 'virgula'], corect: 'semnul întrebării', bine: 'Bravo! Copiii întreabă ce au de mâncare.', rau: 'Ce avem bun este o întrebare. Punem semnul întrebării.' }, s: { obiecte: cu(LIPSA, 'l3', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Iar la doi punem virgulă, pentru că mama îi cheamă pe copii!', s: { obiecte: cu(LIPSA, 'l2', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Uite textul cu toate semnele la locul lor. Acum se citește ușor, cu vocea potrivită.', s: { obiecte: PLIN } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte semnele de punctuație.', s: { obiecte: [], card: { titlu: '⭐ Semnele de punctuație', randuri: ['Punctul, semnul întrebării și semnul exclamării încheie propoziția.', 'Virgula: la chemare, la înșiruire, după da și nu, înainte de dar.', 'Două puncte anunță vorbirea; fiecare replică începe cu linia de dialog.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fiecare semn are locul lui: încheie, desparte sau anunță.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce semn punem după o întrebare?', null, 'semnul întrebării', ['punctul', 'virgula']),
    e('Unde punem virgula? „Nu mulțumesc.”', 'Unde punem virgula în propoziția: nu mulțumesc?', 'după nu', ['după mulțumesc', 'nicăieri']),
    e('Ce punem înainte de „dar”?', 'Ce semn punem înainte de cuvântul dar?', 'virgula', ['punctul', 'două puncte']),
    e('Ce semn anunță vorbele unui personaj?', null, 'două puncte', ['virgula', 'punctul']),
    e('Cu ce începe fiecare replică?', null, 'linia de dialog', ['virgula', 'punctul'], 'Fiecare replică începe pe rând nou, cu linia de dialog.'),
    e('Care propoziție e scrisă corect?', null, 'Ana, vino aici!', ['Ana vino, aici!', 'Ana vino aici,']),
  ];
}
