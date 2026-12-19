// Limba și literatura română, clasa a IV-a: intuirea persoanei – cele trei roluri dintr-o discuție (cine vorbește:
// persoana întâi; cui îi vorbim: a doua; despre cine vorbim: a treia); persoana se vede și la verb, chiar când
// pronumele lipsește (citesc, cântăm, plecați); substantivul cere verbul la persoana a treia (bunica gătește);
// schimbăm persoana și se schimbă și verbul; aceeași formă la două persoane (el cântă, ei cântă). Merge mai departe
// de cl3-pronumele (tabelul pronumelor). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-persoana', titlu: 'Cine vorbește? Persoana (eu, tu, el…)', icon: '🗣️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-persoana'] };
export const CAPITOLE = ['Pornim', 'Trei roluri', 'Persoana la verb', 'Schimbăm persoana', 'Regula'];

const ROLURI = [
  ...[['r1', '🗣️', 'persoana I', 'cine vorbește', 'eu, noi'], ['r2', '👂', 'persoana a II-a', 'cui îi vorbim', 'tu, voi'], ['r3', '👤', 'persoana a III-a', 'despre cine vorbim', 'el, ea, ei, ele']].flatMap(([k, e, w, l, p], i) => [
    { k: `${k}e`, e, x: 108 + i * 204, y: 80, m: 70 },
    { k: `${k}w`, w, l, box: true, bg: '#bfdbfe', m: 20, x: 108 + i * 204, y: 190 },
    { k: `${k}p`, w: p, box: true, bg: '#fde68a', m: 22, x: 108 + i * 204, y: 300 },
  ]),
];
const TELEFON = [
  { k: 'tel', e: '👧📱👴', x: 312, y: 70, m: 70 },
  { k: 'tt', w: 'Sara, la telefon, către bunicul:', m: 20, c: '#fde68a', x: 312, y: 150 },
  ...coloanaCuv([['f1', 'Eu vin sâmbătă la tine.'], ['f2', 'Tu ce faci?'], ['f3', 'Mama vine și ea.']], 210, { m: 22 }, 62),
];
const CITESC = [
  { k: 'cit', e: '📖', x: 312, y: 90, m: 90 },
  { k: 'c1', w: 'Citesc o carte.', box: true, m: 30, x: 312, y: 220 },
  { k: 'c2', w: 'Cine citește? Eu. Ne-a spus verbul.', m: 22, c: '#bbf7d0', x: 312, y: 310 },
];
// verbul „a cânta” la toate persoanele: pronumele (pe care îl putem lăsa deoparte) și verbul
const CANTA = [
  { k: 'h1', w: 'singular', m: 22, c: '#fde68a', x: 160, y: 40 },
  { k: 'h2', w: 'plural', m: 22, c: '#fde68a', x: 464, y: 40 },
  ...[['eu', 'cânt'], ['tu', 'cânți'], ['el, ea', 'cântă'], ['noi', 'cântăm'], ['voi', 'cântați'], ['ei, ele', 'cântă']].flatMap(([p, v], i) => {
    const x = i < 3 ? 160 : 464, y = 120 + (i % 3) * 95;
    return [
      { k: `vp${i}`, w: p, m: 22, c: '#cbd5e1', x: x - 75, y },
      { k: `vv${i}`, w: v, box: true, bg: '#bbf7d0', m: 26, x: x + 45, y },
    ];
  }),
];
const SUBST = [
  ...coloanaCuv([['s1', 'Bunica gătește.'], ['s2', 'Copiii aleargă.']], 110, { m: 28 }, 140, 190),
  ...coloanaCuv([['s3', 'Ea gătește.'], ['s4', 'Ei aleargă.']], 110, { m: 28, bg: '#fde68a' }, 140, 470),
  { k: 'sg1', w: '=', m: 34, c: '#fff', x: 345, y: 110 },
  { k: 'sg2', w: '=', m: 34, c: '#fff', x: 345, y: 250 },
  { k: 'sl', w: 'despre cine vorbim: persoana a III-a', m: 20, c: '#bfdbfe', x: 312, y: 350 },
];
const SCHIMB = coloanaCuv([
  ['x1', 'Eu scriu o scrisoare.'],
  ['x2', 'Noi scriem o scrisoare.'],
  ['x3', 'Tu scrii o scrisoare.'],
  ['x4', 'Ei scriu o scrisoare.'],
], 70, { m: 24, bg: '#e0f2fe' }, 85);
const ACELASI = [
  ...coloanaCuv([['a1', 'Ana cântă.'], ['a2', 'Copiii cântă.']], 120, { m: 28 }, 120, 200),
  ...coloanaCuv([['a3', 'el sau ea: singular'], ['a4', 'ei: plural']], 120, { m: 20, bg: '#fde68a' }, 120, 460),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi răspundem la o întrebare de detectiv: cine vorbește? Ne ajută un cuvânt din gramatică: persoana.' },
  { c: 'C', poza: 'bucuros', t: 'Pronumele le știu din clasa a treia: eu, tu, el, ea, noi, voi, ei, ele!' },
  { c: 'B', poza: 'arata', t: 'Bravo! Azi mergem mai departe. Vom vedea că și verbul ne spune persoana, chiar atunci când pronumele lipsește din propoziție.' },

  // Trei roluri
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice discuție are trei roluri. Persoana întâi este cel care vorbește. Persoana a doua este cel căruia îi vorbim. Persoana a treia este cel despre care vorbim, care nu ia parte la discuție.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Ascultă. Sara îi spune bunicului la telefon: Eu vin sâmbătă la tine. Tu ce faci? Mama vine și ea.', s: { obiecte: TELEFON } },
  { c: 'B', q: { text: 'Cine este persoana a doua în discuția de la telefon?', rostit: null, var: ['bunicul', 'Sara', 'mama'], corect: 'bunicul', bine: 'Corect! Sara îi vorbește bunicului și îi spune tu. Bunicul este persoana a doua.', rau: 'Sara vorbește, deci ea este persoana întâi. Bunicului îi vorbește și îi spune tu: el este persoana a doua.' }, s: { obiecte: cu(TELEFON, 'f2', { lumina: true }) } },
  { c: 'B', q: { text: 'Mama nu este la telefon, dar Sara vorbește despre ea. Ce persoană este mama?', rostit: null, var: ['a treia', 'întâi', 'a doua'], corect: 'a treia', bine: 'Bravo! Despre mama se vorbește, dar ea nu ia parte la discuție. Este persoana a treia: ea.', rau: 'Mama nu vorbește și nimeni nu îi vorbește ei. Despre ea se vorbește, deci este persoana a treia.' }, s: { obiecte: cu(TELEFON, 'f3', { lumina: true }) } },

  // Persoana la verb
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, o descoperire. Ascultă: Citesc o carte. N-am spus eu, dar ai înțeles cine citește. Cum? Din verb! Sfârșitul verbului se schimbă după persoană.', s: { obiecte: CITESC } },
  { c: 'B', poza: 'arata', t: 'Iată verbul a cânta la toate persoanele. Eu cânt, tu cânți, el cântă. Noi cântăm, voi cântați, ei cântă. Pronumele sunt scrise mai șters, pentru că verbul ne spune singur cine face acțiunea.', s: { obiecte: CANTA } },
  { c: 'C', poza: 'gandeste', t: 'Deci dacă spun: Cântăm la serbare, toată lumea înțelege că e vorba de noi!', s: { obiecte: cu(CANTA, 'vv3', { lumina: true }) } },
  { c: 'B', q: { text: '„Plecați devreme mâine?” Cine pleacă?', rostit: 'Plecați devreme mâine? Cine pleacă?', var: ['voi', 'noi', 'ei'], corect: 'voi', bine: 'Bravo! Plecați se potrivește doar cu voi. Este persoana a doua, plural.', rau: 'Spunem noi plecăm și ei pleacă, dar voi plecați. Deci pleacă voi.' }, s: { obiecte: [{ k: 'em', e: '🚌', x: 312, y: 110, m: 100 }, { k: 'pr', w: 'Plecați devreme mâine?', box: true, m: 30, x: 312, y: 260 }] } },
  { c: 'B', q: { text: '„Desenezi foarte frumos!” Cine desenează?', rostit: 'Desenezi foarte frumos! Cine desenează?', var: ['tu', 'eu', 'el'], corect: 'tu', bine: 'Corect! Desenezi înseamnă tu desenezi. Îi vorbim cuiva, deci este persoana a doua.', rau: 'Eu desenez, el desenează, dar tu desenezi. Vorbim cu cel care desenează: persoana a doua.' }, s: { obiecte: [{ k: 'em', e: '🖍️', x: 312, y: 110, m: 100 }, { k: 'pr', w: 'Desenezi foarte frumos!', box: true, m: 30, x: 312, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'Când cel care face acțiunea este un substantiv, verbul stă la persoana a treia. Bunica gătește, adică ea gătește. Copiii aleargă, adică ei aleargă. Despre ei vorbim.', s: { obiecte: SUBST } },
  { c: 'B', q: { text: 'Bunicii … la noi duminică.', rostit: 'Ce verb se potrivește? Bunicii, ceva, la noi duminică.', var: ['vin', 'venim', 'veniți'], corect: 'vin', bine: 'Corect! Bunicii înseamnă ei, persoana a treia, plural: ei vin. Noi venim, voi veniți.', rau: 'Bunicii sunt cei despre care vorbim: ei. Spunem ei vin, deci bunicii vin.' }, s: { obiecte: [{ k: 'em', e: '👵👴', x: 312, y: 110, m: 100 }, { k: 'pr', w: 'Bunicii … la noi duminică.', box: true, m: 30, x: 312, y: 260 }] } },

  // Schimbăm persoana
  { cap: 3, c: 'B', poza: 'arata', t: 'Putem schimba persoana unei propoziții. Atunci se schimbă și verbul. Eu scriu o scrisoare. Noi scriem o scrisoare. Tu scrii o scrisoare. Ei scriu o scrisoare.', s: { obiecte: SCHIMB } },
  { c: 'B', q: { text: 'Schimbă la persoana a doua, plural: Eu cânt în cor.', rostit: null, var: ['Voi cântați în cor.', 'Noi cântăm în cor.', 'Tu cânți în cor.'], corect: 'Voi cântați în cor.', bine: 'Bravo! Persoana a doua, plural, este voi, iar verbul devine cântați.', rau: 'Persoana a doua înseamnă cei cărora le vorbim, iar plural, mai mulți: voi. Voi cântați în cor.' }, s: { obiecte: [{ k: 'em', e: '🎶', x: 312, y: 110, m: 100 }, { k: 'pr', w: 'Eu cânt în cor.', box: true, m: 30, x: 312, y: 260 }] } },
  { c: 'C', poza: 'gandeste', t: 'Am observat ceva: el cântă și ei cântă au aceeași formă a verbului!' },
  { c: 'B', poza: 'bucuros', t: 'Bună observație! La unele verbe, două persoane au aceeași formă: el cântă și ei cântă, eu citesc și ei citesc. Atunci ne uităm la cine face acțiunea: Ana cântă, copiii cântă.', s: { obiecte: ACELASI } },
  { c: 'B', q: { text: '„Mâine mergem la muzeu.” Ce persoană are verbul?', rostit: 'Mâine mergem la muzeu. Ce persoană are verbul?', var: ['întâi, plural', 'a doua, plural', 'a treia, plural'], corect: 'întâi, plural', bine: 'Corect! Mergem înseamnă noi mergem: cei care vorbesc, mai mulți. Persoana întâi, plural.', rau: 'Mergem se potrivește cu noi: eu și alții, cei care vorbim. Este persoana întâi, plural.' }, s: { obiecte: [{ k: 'em', e: '🏛️', x: 312, y: 110, m: 100 }, { k: 'pr', w: 'Mâine mergem la muzeu.', box: true, m: 30, x: 312, y: 260 }] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce este persoana.', s: { obiecte: [], card: { titlu: '⭐ Persoana', randuri: ['Persoana întâi: cine vorbește. Eu, noi.', 'Persoana a doua: cui îi vorbim. Tu, voi.', 'Persoana a treia: despre cine vorbim. El, ea, ei, ele.', 'Verbul arată persoana: cânt, cânți, cântăm.', 'Schimbăm persoana, se schimbă și verbul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Persoana întâi vorbește, a doua ascultă, despre a treia se vorbește.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cel care vorbește este persoana…', 'Cel care vorbește este persoana întâi, a doua sau a treia?', 'întâi', ['a doua', 'a treia']),
    e('„Citim o poveste.” Cine citește?', 'Citim o poveste. Cine citește?', 'noi', ['voi', 'ei'], 'Verbul citim se potrivește cu noi.'),
    e('„Alergi foarte repede!” Cine aleargă?', 'Alergi foarte repede! Cine aleargă?', 'tu', ['eu', 'el'], 'Verbul alergi se potrivește cu tu.'),
    e('Florile … în grădină.', 'Ce verb se potrivește? Florile, ceva, în grădină.', 'cresc', ['creștem', 'crești'], 'Florile înseamnă ele: persoana a treia, plural.'),
    e('Schimbă la persoana întâi, singular: Voi dansați.', null, 'Eu dansez.', ['Tu dansezi.', 'Noi dansăm.'], 'Persoana întâi, singular: eu.'),
    e('„Ei ascultă muzică.” Ce persoană are verbul?', 'Ei ascultă muzică. Ce persoană are verbul?', 'a treia', ['întâi', 'a doua'], 'Despre ei vorbim: persoana a treia.'),
  ];
}
