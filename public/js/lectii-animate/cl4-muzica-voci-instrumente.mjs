// Muzică și mișcare, clasa a IV-a: Vocile oamenilor și instrumentele muzicale – timbrul („culoarea” sunetului), după
// care recunoaștem sursa: sunete din mediul înconjurător; vocea de copil, de femeie și de bărbat (de la cea mai înaltă
// la cea mai joasă); corul; de la jucăriile muzicale la instrumente și la orchestră (coarde, suflători de lemn, suflători
// de alamă, percuție) și dirijorul; instrumentul mai mare sună, de obicei, mai jos. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-voci-instrumente', titlu: 'Vocile oamenilor și instrumentele muzicale', icon: '🎻', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['4-muzica-voci-instrumente'] };
export const CAPITOLE = ['Pornim', 'Sunetele din jur', 'Vocile oamenilor', 'Instrumentele', 'Regula'];

const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const ROZ = '#fecaca';
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
const MEDIU = [ob('m1', '🌧️', 'ploaia', 100), ob('m2', '🔔', 'clopotul', 245), ob('m3', '🐕', 'cățelul', 390), ob('m4', '👣', 'pașii', 530)];
// Vocile, așezate ca pe o scară: sus cea mai înaltă.
const VOCI = (lum = -1) => [['v1', '👧', 'copil', 'cea mai înaltă', 90], ['v2', '👩', 'femeie', 'înaltă, plină', 175], ['v3', '👨', 'bărbat', 'cea mai joasă', 260]].flatMap(([k, e, l, d, y], i) => [
  { ...ob(k, e, '', 120, y, 60), lumina: i === lum },
  et(`${k}n`, l, 240, y, i === lum ? GALBEN : '#fffbea'),
  { k: `${k}d`, w: d, m: 22, c: '#ffffff', x: 430, y },
]);
const FAMILII = [['f1', 'Coarde', 'vioară, violoncel, contrabas', GALBEN], ['f2', 'Suflători de lemn', 'flaut, clarinet, oboi', VERDE], ['f3', 'Suflători de alamă', 'trompetă, corn, tubă', ALBASTRU], ['f4', 'Percuție', 'timpane, tobe, xilofon', ROZ]];
const familii = (lum = -1) => FAMILII.flatMap(([k, a, b, bg], i) => [{ ...et(`${k}a`, a, 150, 70 + i * 72, bg, 21), lumina: i === lum }, { k: `${k}b`, w: b, m: 20, c: '#ffffff', x: 440, y: 70 + i * 72 }]);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Închide ochii și ascultă: poți ghici cine vorbește sau ce sună, fără să vezi? Azi aflăm cum facem asta.', s: { obiecte: [ob('ur', '👂', '', 312, 160, 130)] } },
  { c: 'C', poza: 'gandeste', t: 'Eu o recunosc pe bunica la telefon din primul cuvânt, chiar fără să-mi spună cine e!' },
  { c: 'B', poza: 'arata', t: 'Fiecare voce și fiecare instrument are o culoare a sunetului, numai a lui. Această însușire se numește timbru. După timbru recunoaștem cine cântă, chiar dacă două sunete au aceeași înălțime.', s: { obiecte: [ob('ur', '👂', '', 160, 160, 110), et('tb', 'timbrul = culoarea sunetului', 410, 160)] } },

  // Sunetele din jur
  { cap: 1, c: 'B', poza: 'arata', t: 'Și sunetele din jurul nostru au timbru. Ploaia răpăie, clopotul răsună lung, cățelul latră scurt, pașii tropăie. Pe fiecare îl recunoaștem după timbrul lui.', s: { obiecte: MEDIU } },
  { c: 'B', q: { text: 'Cum se numește însușirea după care recunoaștem cine cântă?', var: ['timbrul', 'tempoul', 'nuanța'], corect: 'timbrul', bine: 'Corect! Timbrul este culoarea sunetului.', rau: 'Tempoul e viteza, nuanța e tăria. După timbru, culoarea sunetului, recunoaștem cine cântă.' } },

  // Vocile oamenilor
  { cap: 2, c: 'B', poza: 'arata', t: 'Vocea omului este primul instrument muzical. Vocea de copil este cea mai înaltă și mai subțire. Vocea de femeie este tot înaltă, dar mai plină. Vocea de bărbat este cea mai joasă și mai groasă.', s: { obiecte: VOCI() } },
  { c: 'C', poza: 'gandeste', t: 'Atunci de ce vocea fratelui meu mai mare s-a îngroșat de curând?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că a crescut! Când băieții se fac mari, vocea lor coboară și se îngroașă, iar treptat devine voce de bărbat. Este ceva firesc, se întâmplă tuturor băieților.', s: { obiecte: VOCI(2) } },
  { c: 'B', poza: 'arata', t: 'Când mai mulți oameni cântă împreună, formează un cor. Un cor de copii sună luminos. Un cor mare are și voci de femei, și voci de bărbați, care cântă uneori melodii diferite, ce se potrivesc frumos.', s: { obiecte: [ob('cor', '👧👦👩👨', 'cor', 312, 150, 80)] } },
  { c: 'B', q: { text: 'Care voce este, de obicei, cea mai joasă?', var: ['vocea de bărbat', 'vocea de copil', 'vocea de femeie'], corect: 'vocea de bărbat', bine: 'Bravo! Vocea de bărbat este cea mai joasă și mai groasă.', rau: 'Vocea de copil e cea mai înaltă, apoi vine vocea de femeie. Cea mai joasă este vocea de bărbat.' }, s: { obiecte: VOCI() } },

  // Instrumentele
  { cap: 3, c: 'B', poza: 'arata', t: 'Primele instrumente ale copiilor sunt jucăriile muzicale: clopoțeii, tobița, maracasul, triangulul, xilofonul de jucărie. Și ele au fiecare timbrul lui.', s: { obiecte: [ob('j1', '🔔', 'clopoței', 110), ob('j2', '🥁', 'tobiță', 250), et('j3', 'maracas', 380, 150, '#fffbea'), et('j4', 'triangul', 510, 150, '#fffbea')] } },
  { c: 'B', poza: 'arata', t: 'Cele mai multe instrumente cântă împreună în orchestră. Ele sunt grupate în familii: coardele, suflătorii de lemn, suflătorii de alamă și percuția. Orchestra este condusă de dirijor, care arată cu mâinile timpii, nuanțele și intrările.', s: { obiecte: familii() } },
  { c: 'B', q: { text: 'Din ce familie face parte trompeta?', var: ['suflătorii de alamă', 'coardele', 'percuția'], corect: 'suflătorii de alamă', bine: 'Corect! Trompeta este un instrument de suflat din alamă.', rau: 'Trompeta se cântă suflând, iar corpul ei e din metal, din alamă. Face parte din suflătorii de alamă.' }, s: { obiecte: familii(2) } },
  { c: 'B', poza: 'arata', t: 'Un lucru interesant: instrumentul mai mare sună, de obicei, mai jos. Vioara, mică, sună înalt. Violoncelul, mai mare, sună mai jos. Contrabasul, cel mai mare, sună cel mai jos dintre ele.', s: { obiecte: [ob('i1', '🎻', 'vioara: sus', 130, 170, 60), ob('i2', '🎻', 'violoncelul', 312, 170, 100), ob('i3', '🎻', 'contrabasul: jos', 494, 170, 140)] } },
  { c: 'C', poza: 'bucuros', t: 'Deci la tubă, cea mare, sunetul e jos, iar la trompetă, cea mică, e sus!' },
  { c: 'B', q: { text: 'Care instrument sună mai jos?', var: ['contrabasul', 'vioara', 'triangulul'], corect: 'contrabasul', bine: 'Bravo! Contrabasul e cel mai mare instrument cu coarde și arcuș din orchestră și sună cel mai jos.', rau: 'Instrumentul mai mare sună, de obicei, mai jos. Contrabasul este mult mai mare decât vioara.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre voci și instrumente.', s: { obiecte: [], card: { titlu: '⭐ Voci și instrumente', randuri: ['Timbrul este culoarea sunetului: după el recunoaștem cine cântă.', 'Vocea de copil e cea mai înaltă, cea de bărbat e cea mai joasă.', 'Orchestra: coarde, suflători de lemn, suflători de alamă, percuție.', 'Instrumentul mai mare sună, de obicei, mai jos.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Timbrul e culoarea sunetului. Vocea de copil e cea mai înaltă, cea de bărbat cea mai joasă. Orchestra are coarde, suflători de lemn și de alamă, percuție.' });
  return [
    e('Culoarea sunetului se numește...', null, 'timbru', ['tempo', 'refren']),
    e('Cea mai înaltă voce este, de obicei, vocea de...', null, 'copil', ['bărbat', 'femeie']),
    e('Mai mulți oameni care cântă împreună formează...', null, 'un cor', ['o orchestră', 'un dirijor']),
    e('Vioara face parte din familia...', null, 'coardelor', ['percuției', 'suflătorilor de alamă']),
    e('Cel care conduce orchestra se numește...', null, 'dirijor', ['solist', 'compozitor']),
    e('Toba și timpanele fac parte din...', null, 'percuție', ['coarde', 'suflători de lemn']),
    e('Instrumentul mai mare sună, de obicei...', null, 'mai jos', ['mai sus', 'mai repede']),
  ];
}
