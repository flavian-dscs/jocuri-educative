// Opțional Minihandbal, clasa a IV-a: pregătirea corpului: viteza (și pe lungimea terenului), forța în regim de
// viteză și forța explozivă, rezistența la efort mixt, capacitățile coordinative cu parteneri și adversari,
// mobilitatea articulară; mușchii tonici, respirația, gleznele și genunchii stabili, revenirea după sprinturi. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-handbal-calitati-motrice', titlu: 'Viteză, forță și rezistență pentru minihandbal', icon: '🤾', clasa: 4, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minihandbal-calitati-motrice'] };
export const CAPITOLE = ['Pornim', 'Viteza și forța', 'Rezistența și coordonarea', 'Corpul pregătit', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const CALITATI = rand([['vit', '⚡', 'viteza'], ['for', '💪', 'forța'], ['rez', '🔋', 'rezistența'], ['coo', '🤹', 'coordonarea'], ['mob', '🧘', 'mobilitatea']], 170, { m: 70 });
const TEREN = [
  et('p1', '🥅', 50, 200, '#e5e7eb', 40), et('p2', '🥅', 574, 200, '#e5e7eb', 40),
  { k: 'linie', w: '◀━━━━━━━ lungimea terenului ━━━━━━━▶', c: '#ffffff', m: 18, x: 312, y: 280 },
  ob('copil', '🏃', 'sprint de la o poartă la cealaltă', 312, 170, 80),
];
const FORTA = [
  ob('sar', '🦘', 'forța explozivă: săritura', 150, 160, 80),
  ob('arunc', '🤾', 'forța în viteză: aruncarea', 470, 160, 80),
  et('n1', 'mișcare scurtă, cât mai puternică și rapidă', 312, 300, '#bfdbfe', 19),
];
const EFORT = [
  et('e1', 'sprint', 120, 130, '#fecaca', 22), et('e2', 'mers ușor, respir', 312, 130, '#bbf7d0', 22), et('e3', 'sprint', 504, 130, '#fecaca', 22),
  { k: 'sag', w: '→                         →', c: '#ffffff', m: 22, x: 312, y: 130 },
  ob('par', '🤝', 'cu partener', 200, 270, 70), ob('adv', '🛡️', 'cu adversar', 424, 270, 70),
];
const CORP = [
  ob('m', '💪', 'mușchi tonici', 104, 170, 70), ob('pl', '🫁', 'respirație bună', 260, 170, 70),
  ob('g', '🦵', 'glezne și genunchi stabili', 416, 170, 70), ob('r', '🔄', 'revenire rapidă', 560, 170, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. La minihandbal alergăm, sărim, aruncăm și ne oprim brusc. Ca să facem toate acestea, corpul are nevoie de calități motrice. Azi le cunoaștem pe rând.', s: { obiecte: CALITATI } },
  { c: 'B', poza: 'arata', t: 'Calitățile motrice sunt „puterile” corpului în mișcare: viteza, forța, rezistența, coordonarea și mobilitatea. Toate se dezvoltă cu exercițiu, puțin câte puțin, de la o oră la alta.' },
  { c: 'B', q: { text: 'Cum se dezvoltă calitățile motrice?', var: ['cu exercițiu, puțin câte puțin', 'peste noapte, dintr-odată', 'doar privind meciuri'], corect: 'cu exercițiu, puțin câte puțin', bine: 'Corect! Fiecare oră de sport adaugă câte puțin.', rau: 'Calitățile motrice cresc cu exercițiu făcut des, puțin câte puțin.' } },

  // Viteza
  { cap: 1, c: 'B', poza: 'arata', t: 'Viteza înseamnă să faci o mișcare cât mai repede. La minihandbal alergăm des pe toată lungimea terenului: de la poarta noastră la poarta adversă, când pornim pe contraatac.', s: { obiecte: TEREN } },
  { c: 'B', poza: 'arata', t: 'Mai există și viteza de reacție: pornești imediat ce auzi fluierul sau vezi mingea plecând. Ca s-o exersăm, facem starturi la semnal, din picioare, din șezând sau cu spatele.', s: { obiecte: cu(TEREN, 'copil', { lumina: true }) } },
  { c: 'B', q: { text: 'La ce ne ajută viteza în minihandbal?', var: ['să ajungem primii la minge și pe contraatac', 'să stăm mai mult pe bancă', 'să aruncăm mingea mai încet'], corect: 'să ajungem primii la minge și pe contraatac', bine: 'Corect! Cine e rapid ajunge primul la minge.', rau: 'Viteza ne duce primii la minge și ne ajută să pornim repede pe contraatac.' } },

  // Forța
  { c: 'B', poza: 'arata', t: 'Forța explozivă este puterea pusă într-o mișcare foarte scurtă: o săritură sus sau un start rapid. Forța în regim de viteză o folosim când aruncăm mingea puternic și repede.', s: { obiecte: FORTA } },
  { c: 'B', poza: 'arata', t: 'Pentru copii, forța nu vine din greutăți mari. O dezvoltăm cu sărituri pe loc, sărituri pe un picior, aruncări cu mingi ușoare și exerciții cu greutatea propriului corp, cum ar fi genuflexiunile.', s: { obiecte: cu(FORTA, 'n1', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum ne dezvoltăm forța la vârsta ta?', var: ['cu sărituri și exerciții cu propriul corp', 'cu greutăți foarte mari', 'stând nemișcați'], corect: 'cu sărituri și exerciții cu propriul corp', bine: 'Bravo! Corpul tău e cea mai bună „greutate” acum.', rau: 'Greutățile mari nu sunt pentru copii. Folosim săriturile și greutatea propriului corp.' } },

  // Rezistența și coordonarea
  { cap: 2, c: 'B', poza: 'arata', t: 'Rezistența ne ajută să jucăm toată repriza fără să ne pierdem puterile. În handbal efortul e mixt: sprintăm, apoi mergem sau alergăm ușor, apoi sprintăm din nou.', s: { obiecte: EFORT } },
  { c: 'B', poza: 'arata', t: 'Coordonarea înseamnă să potrivești bine mișcările: alergi, te uiți la colegi și prinzi mingea în același timp. O exersăm cu parteneri care ne pasează și cu adversari care încearcă să ne oprească.', s: { obiecte: cu(EFORT, ['par', 'adv'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci când driblez printre colegi și nu mă împiedic, folosesc coordonarea!' },
  { c: 'B', q: { text: 'Ce fel de efort facem într-un meci de minihandbal?', var: ['mixt: sprinturi și momente mai ușoare', 'doar mers liniștit', 'doar stat pe loc'], corect: 'mixt: sprinturi și momente mai ușoare', bine: 'Corect! Sprintăm, ne refacem puțin, apoi iar sprintăm.', rau: 'În meci alternăm sprinturile cu momente mai ușoare. Acesta e efortul mixt.' } },
  { c: 'B', poza: 'arata', t: 'Mobilitatea articulară înseamnă că umerii, șoldurile, genunchii și gleznele se mișcă larg și ușor. Rotim brațele, facem fandări și întinderi blânde, fără să forțăm până ne doare.', s: { obiecte: cu(CALITATI, 'mob', { lumina: true }) } },

  // Corpul pregătit
  { cap: 3, c: 'B', poza: 'arata', t: 'Un corp pregătit pentru handbal are mușchi tonici pe tot corpul: brațe, spate, abdomen și picioare. Are și o respirație bună, adică plămânii primesc mult aer.', s: { obiecte: CORP } },
  { c: 'B', poza: 'arata', t: 'Gleznele și genunchii trebuie să fie stabili, pentru că ne oprim și schimbăm direcția des. Îi întărim stând pe un picior, sărind și aterizând ușor, cu genunchii puțin îndoiți.', s: { obiecte: cu(CORP, 'g', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum aterizăm după o săritură, ca să ne protejăm genunchii?', var: ['ușor, cu genunchii puțin îndoiți', 'cu picioarele țepene', 'pe un singur călcâi'], corect: 'ușor, cu genunchii puțin îndoiți', bine: 'Corect! Genunchii îndoiți amortizează aterizarea.', rau: 'Aterizăm ușor, pe vârfuri și apoi pe toată talpa, cu genunchii puțin îndoiți.' } },
  { c: 'B', poza: 'arata', t: 'După un sprint, inima bate repede. Un sportiv bun își revine rapid: respiră adânc și liniștit și e gata pentru următoarea fază. Cu cât exersăm mai des, cu atât ne revenim mai repede.', s: { obiecte: cu(CORP, 'r', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă să îți revii rapid după efort?', var: ['respirația și inima se liniștesc repede', 'nu mai poți alerga deloc', 'te doare tot corpul'], corect: 'respirația și inima se liniștesc repede', bine: 'Bravo! Și astfel ești gata pentru faza următoare.', rau: 'Revenirea rapidă înseamnă că inima și respirația se liniștesc repede după sprint.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte calitățile de care are nevoie un jucător de minihandbal.', s: { obiecte: [], card: { titlu: '⭐ Calitățile jucătorului de handbal', randuri: ['Viteza: sprint pe tot terenul, start la semnal', 'Forța: sărituri și aruncări rapide, fără greutăți mari', 'Rezistența: sprint, refacere, iar sprint', 'Coordonarea: mișcări potrivite, cu colegi și adversari', 'Mobilitatea: întinderi blânde, fără durere'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Viteza ne duce primii la minge, forța explozivă ne ajută la sărituri și aruncări, rezistența ne ține toată repriza, coordonarea potrivește mișcările, iar mobilitatea ne face articulațiile să se miște larg.' });
  return [
    e('O săritură cât mai sus folosește forța...', null, 'explozivă', ['de somn', 'de răbdare']),
    e('Pornirea imediată la fluier se numește viteză de...', null, 'reacție', ['plimbare', 'odihnă']),
    e('În meci, sprinturile alternează cu momente mai ușoare. Efortul este...', null, 'mixt', ['doar ușor', 'doar de stat']),
    e('Întinderile le facem...', null, 'blând, fără durere', ['până ne doare', 'cât mai brusc']),
    e('🦵 După săritură aterizăm cu genunchii...', 'După săritură, cum aterizăm cu genunchii?', 'puțin îndoiți', ['întinși țeapăn', 'încrucișați']),
    e('La vârsta ta, forța o dezvoltăm cu...', null, 'greutatea propriului corp', ['greutăți foarte mari', 'jocuri pe telefon']),
  ];
}
