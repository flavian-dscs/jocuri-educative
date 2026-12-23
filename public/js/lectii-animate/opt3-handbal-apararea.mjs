// Minihandbal (opțional), clasa a III-a: în apărare – poziția fundamentală (înaltă, medie, joasă); mișcarea în teren
// (alergare cu fața, sprint pe 2–5 m, alergare cu spatele, săritura cu bătaie); scoaterea mingii din dribling, din
// lateral și din față (lovim mingea, nu mâna); atacarea adversarului cu corpul (cu trunchiul, fără împins, ținut sau
// lovit); închiderea culoarelor de pătrundere; proba: deplasare în poziție fundamentală pe semicercul de 6 m. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-handbal-apararea', titlu: 'În apărare: poziția, deplasările, mingea furată', icon: '🛡️', clasa: 3, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minihandbal-apararea'] };
export const CAPITOLE = ['Pornim', 'Poziția și deplasările', 'Scoatem mingea', 'Închidem drumul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['poz', '🛡️', 'poziția de apărare'], ['furt', '✋', 'scoaterea mingii'], ['zid', '🧱', 'închidem drumul']], 170, { m: 90 });
const INALTIMI = rand([['inalta', '🧍', 'înaltă'], ['medie', '🧎', 'medie'], ['joasa', '🏋️', 'joasă: genunchii mult îndoiți']], 170, { m: 90 });
const DEPLASARI = coloanaCuv([['d1', 'alergare cu fața spre adversar'], ['d2', 'sprint scurt, pe 2–5 metri'], ['d3', 'alergare cu spatele, înapoi spre poartă'], ['d4', 'săritura cu bătaie, cu brațele sus']], 90, { m: 20, bg: '#bfdbfe' }, 75);
const SCOATERE = [
  { k: 'adv', e: '🏃', m: 90, x: 230, y: 180, l: 'adversarul driblează' },
  { k: 'm', e: '🏐', m: 36, x: 290, y: 260 },
  { k: 'eu', e: '🙋', m: 90, x: 430, y: 180, l: 'eu' },
  et('s1', 'lovesc mingea cu palma, când urcă din sol', 312, 340, '#bbf7d0', 18),
];
const CORP = [
  et('da', 'DA: mă așez cu trunchiul în fața lui, cu brațele îndoite', 312, 120, '#bbf7d0', 18),
  et('nu', 'NU: împing, țin, trag, lovesc, pun piedică', 312, 210, '#fecaca', 18),
  et('nu2', 'NU smulg mingea din mâinile adversarului', 312, 290, '#fecaca', 18),
];
const CULOAR = [
  { k: 'poarta', e: '🥅', m: 70, x: 312, y: 360 },
  { k: 'a1', e: '🙋', m: 60, x: 220, y: 250 }, { k: 'a2', e: '🙋‍♀️', m: 60, x: 312, y: 260 }, { k: 'a3', e: '🙋', m: 60, x: 404, y: 250 },
  { k: 'adv', e: '🏃', m: 70, x: 312, y: 110, l: 'adversarul' },
  et('reg', 'stau între adversar și poartă', 312, 40, '#fde68a', 18),
];
const PROBA = [
  { k: 'sem', w: '◠', c: '#38bdf8', m: 240, x: 312, y: 300 },
  { k: 'cop', e: '🏋️', m: 70, x: 312, y: 150 },
  et('p', 'pași adăugați lateral, pe semicercul de 6 m', 312, 60, '#bfdbfe', 19),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Când mingea e la adversari, toată echipa apără, nu doar portarul. Azi învățăm poziția de apărare, cum ne deplasăm, cum scoatem mingea de la adversar și cum îi închidem drumul spre poartă.', s: { obiecte: START } },

  // Poziția și deplasările
  { cap: 1, c: 'B', poza: 'arata', t: 'În apărare avem trei poziții fundamentale: înaltă, medie și joasă. În poziția joasă, picioarele sunt mai depărtate și genunchii mult îndoiți, iar brațele sunt pregătite să oprească mingea. Așa pornim repede în orice parte.', s: { obiecte: INALTIMI } },
  { c: 'B', q: { text: 'Câte poziții fundamentale avem în apărare?', var: ['trei: înaltă, medie și joasă', 'una singură', 'două: în picioare și culcat'], corect: 'trei: înaltă, medie și joasă', bine: 'Corect! În atac sunt două, în apărare trei.', rau: 'În apărare avem trei poziții: înaltă, medie și joasă.' } },
  { c: 'B', poza: 'arata', t: 'Ne deplasăm în mai multe feluri. Alergăm cu fața spre adversar, ca să-l vedem. Facem sprinturi scurte, de doi până la cinci metri. Alergăm cu spatele când ne retragem spre poarta noastră, privind jocul.', s: { obiecte: cu(DEPLASARI, ['d1', 'd2', 'd3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Săritura cu bătaie, cu brațele întinse sus, ne ajută să oprim o aruncare sau să prindem o pasă înaltă a adversarilor.', s: { obiecte: cu(DEPLASARI, 'd4', { lumina: true }) } },
  { c: 'B', q: { text: 'Te retragi spre poarta ta și vrei să vezi jocul. Cum alergi?', var: ['cu spatele, privind jocul', 'cu ochii închiși', 'cu spatele la joc'], corect: 'cu spatele, privind jocul', bine: 'Bravo! Așa vezi tot ce se întâmplă.', rau: 'Când ne retragem, alergăm cu spatele spre poartă și privim jocul.' } },

  // Scoatem mingea
  { cap: 2, c: 'B', poza: 'arata', t: 'Putem scoate mingea de la un adversar care driblează. Ne apropiem din lateral sau din față și, când mingea urcă din sol, o lovim scurt cu palma deschisă, spre un coleg sau spre noi. Lovim mingea, nu mâna adversarului.', s: { obiecte: SCOATERE } },
  { c: 'B', q: { text: 'Când e cel mai bine să scoți mingea unui adversar?', var: ['când driblează, cu palma pe minge', 'când o ține în mâini, smulgând-o', 'când e căzut'], corect: 'când driblează, cu palma pe minge', bine: 'Corect! Mingea din dribling poate fi jucată.', rau: 'Mingea o scoatem doar din dribling, cu palma deschisă. Din mâini nu o smulgem.' } },
  { c: 'B', poza: 'arata', t: 'Ne putem opune adversarului cu corpul, dar corect: ne așezăm cu trunchiul în fața lui, cu brațele îndoite. Nu împingem, nu ținem de tricou, nu tragem, nu lovim și nu punem piedică. Acestea sunt greșeli și ne putem lovi.', s: { obiecte: CORP } },
  { c: 'C', poza: 'gandeste', t: 'Deci pot să stau în calea lui, dar nu am voie să-l împing?' },
  { c: 'B', poza: 'bucuros', t: 'Exact, {nume}! Stai ferm în calea lui, cu trunchiul. Iar mingea nu i-o smulgi din mâini.', s: { obiecte: cu(CORP, 'da', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce ai voie să faci în apărare?', var: ['să stau cu trunchiul în calea adversarului', 'să-l țin de tricou', 'să-i pun piedică'], corect: 'să stau cu trunchiul în calea adversarului', bine: 'Bravo! Apărăm corect, fără să rănim pe nimeni.', rau: 'Avem voie să stăm cu trunchiul în calea adversarului. Ținutul și piedica sunt greșeli.' } },

  // Închidem drumul
  { cap: 3, c: 'B', poza: 'arata', t: 'Culoarul de pătrundere este drumul liber pe care un adversar ar putea alerga spre poarta noastră. Îl închidem stând mereu între adversar și poartă și deplasându-ne lateral cu pași adăugați, o dată cu el.', s: { obiecte: CULOAR } },
  { c: 'B', poza: 'arata', t: 'Colegii din apărare se ajută: dacă adversarul trece de unul, următorul închide drumul. Ne vorbim: Al meu! Te ajut!', s: { obiecte: cu(CULOAR, ['a1', 'a2', 'a3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde stăm ca să închidem drumul adversarului?', var: ['între adversar și poartă', 'în spatele adversarului', 'pe banca de rezerve'], corect: 'între adversar și poartă', bine: 'Corect! Așa îi tăiem drumul spre poartă.', rau: 'Stăm mereu între adversar și poarta noastră.' } },
  { c: 'B', poza: 'arata', t: 'Proba noastră: ne deplasăm în poziție fundamentală de apărare de-a lungul semicercului de șase metri trasat în sală, cu pași adăugați laterali, fără să încrucișăm picioarele și fără să ne ridicăm.', s: { obiecte: PROBA } },
  { c: 'B', q: { text: 'La proba pe semicerc, cum ne deplasăm?', var: ['lateral, cu pași adăugați', 'cu pași încrucișați, în fugă', 'sărind într-un picior'], corect: 'lateral, cu pași adăugați', bine: 'Bravo! Și rămânem jos, în poziție.', rau: 'Ne deplasăm lateral, cu pași adăugați, fără să încrucișăm picioarele.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum apărăm.', s: { obiecte: [], card: { titlu: '⭐ În apărare', randuri: ['Poziția: înaltă, medie sau joasă', 'Sprint scurt, alergare cu fața și cu spatele', 'Mingea o scoatem din dribling, cu palma', 'Trunchiul în calea lui; fără împins și piedici', 'Stăm între adversar și poartă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În apărare avem poziția înaltă, medie și joasă. Scoatem mingea doar din dribling, cu palma, lovind mingea, nu mâna. Ne opunem cu trunchiul, fără să împingem, să ținem sau să punem piedică. Stăm mereu între adversar și poartă.' });
  return [
    e('🛡️ În apărare, poziția fundamentală poate fi...', 'Cum poate fi poziția fundamentală în apărare?', 'înaltă, medie sau joasă', ['doar culcată', 'doar pe vârfuri']),
    e('Sprintul din apărare este pe...', null, '2–5 metri', ['50 de metri', 'tot terenul, de 10 ori']),
    e('Mingea de la adversar o scoatem când...', null, 'driblează', ['o ține în mâini', 'e căzut']),
    e('Lovim cu palma...', null, 'mingea', ['mâna adversarului', 'capul adversarului']),
    e('Ținutul de tricou în apărare este...', null, 'o greșeală', ['voie', 'un punct']),
    e('Ca să închidem drumul, stăm...', null, 'între adversar și poartă', ['în spatele lui', 'lângă bancă']),
  ];
}
