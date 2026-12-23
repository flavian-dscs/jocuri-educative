// Ora de fotbal (opțional), clasa I: Trasee aplicative și întreceri – viteza de reacție, viteza pe distanțe scurte,
// forța picioarelor (sărituri din deplasare, pe direcții diferite), precizie în conducerea mingii și coordonarea cu
// partenerii (ștafeta). Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt1-fotbal-trasee-aplicative', titlu: 'Trasee aplicative și întreceri', icon: '🏃', clasa: 1, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['1-ora-de-fotbal-trasee-aplicative'] };
export const CAPITOLE = ['Pornim', 'Traseul', 'Viteză și forță', 'Mingea și colegii', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['viteza', '⚡', 'viteză'], ['forta', '🦵', 'forță'], ['precizie', '🎯', 'precizie'], ['echipa', '🤝', 'coordonare']], 170, { m: 80 });
const TRASEU = [
  ob('start', '🚩', 'start', 50, 200, 60),
  ob('cerc1', '⭕', '', 140, 170, 50), ob('cerc2', '⭕', '', 190, 230, 50), ob('cerc3', '⭕', '', 240, 170, 50),
  et('sar', 'sărim', 190, 300, '#bbf7d0', 18),
  ob('j1', '🔺', '', 330, 150, 40), ob('j2', '🔺', '', 380, 250, 40), ob('j3', '🔺', '', 430, 150, 40),
  et('slalom', 'slalom cu mingea', 380, 320, '#bfdbfe', 18),
  ob('poarta', '🥅', 'poarta', 560, 200, 80),
];
const REACTIE = [
  ob('fluier', '📣', 'semnalul', 140, 170, 90),
  et('sag', '→', 312, 170, '#ffffff', 40),
  ob('fuga', '🏃', 'pornesc imediat', 480, 170, 90),
];
const SARITURI = [
  ob('c1', '⭕', '', 120, 220, 60), ob('c2', '⭕', '', 220, 160, 60), ob('c3', '⭕', '', 320, 220, 60), ob('c4', '⭕', '', 420, 160, 60), ob('c5', '⭕', '', 520, 220, 60),
  ob('copil', '🤸', '', 120, 120, 60),
  et('dir', 'înainte · în stânga · în dreapta', 312, 320, '#fde68a', 20),
];
const STAFETA = [
  ...[0, 1, 2].map((i) => ({ k: `a${i}`, e: '🧒', m: 50, x: 140 - i * 45, y: 140 })),
  ...[0, 1, 2].map((i) => ({ k: `b${i}`, e: '👧', m: 50, x: 140 - i * 45, y: 280 })),
  ob('jal1', '🔺', '', 480, 140, 40), ob('jal2', '🔺', '', 480, 280, 40),
  ob('palma', '🖐️', 'bat palma cu următorul', 312, 210, 50),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi aflăm ce este un traseu aplicativ. Pe traseu devenim mai rapizi, mai puternici și mai atenți.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Un fotbalist are nevoie de viteză, de forță în picioare, de precizie cu mingea și de colegi cu care să se înțeleagă.' },

  // Traseul
  { cap: 1, c: 'B', poza: 'arata', t: 'Un traseu este un drum cu mai multe stații. La fiecare stație facem altceva: alergăm, sărim sau conducem mingea.', s: { obiecte: TRASEU } },
  { c: 'B', poza: 'arata', t: 'Aici sărim din cerc în cerc. Apoi conducem mingea printre jaloane. La final, trimitem mingea în poartă.', s: { obiecte: cu(TRASEU, ['cerc1', 'cerc2', 'cerc3', 'j1', 'j2', 'j3', 'poarta'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este un traseu aplicativ?', var: ['un drum cu mai multe stații', 'o singură săritură', 'un loc unde stăm pe bancă'], corect: 'un drum cu mai multe stații', bine: 'Corect! La fiecare stație facem altceva.', rau: 'Traseul are mai multe stații: alergăm, sărim, conducem mingea.' } },

  // Viteză și forță
  { cap: 2, c: 'B', poza: 'arata', t: 'Viteza de reacție înseamnă să pornești repede, imediat ce auzi semnalul. Fii {atent} la fluier!', s: { obiecte: REACTIE } },
  { c: 'B', poza: 'arata', t: 'Viteza pe distanțe scurte: alergăm repede, dar doar câțiva pași. Așa fugim și după minge în joc.' },
  { c: 'B', q: { text: 'Când pornești în întrecere?', var: ['imediat după semnal', 'înainte de semnal', 'când vreau eu'], corect: 'imediat după semnal', bine: 'Bravo! Ai o reacție bună.', rau: 'Pornim doar după semnal, dar imediat, fără să întârziem.' } },
  { c: 'B', poza: 'arata', t: 'Săriturile ne fac picioarele puternice. Sărim înainte, în stânga și în dreapta. Aterizăm ușor, pe vârfuri, cu genunchii puțin îndoiți.', s: { obiecte: SARITURI } },
  { c: 'C', poza: 'gandeste', t: 'Dacă aterizez cu genunchii îndoiți, nu mă doare?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Genunchii îndoiți sunt ca un arc. Aterizarea e ușoară.' },
  { c: 'B', q: { text: 'Cum aterizăm după săritură?', var: ['ușor, cu genunchii puțin îndoiți', 'cu picioarele țepene', 'pe spate'], corect: 'ușor, cu genunchii puțin îndoiți', bine: 'Corect! Genunchii îndoiți ne protejează.', rau: 'Aterizăm ușor, pe vârfuri, cu genunchii puțin îndoiți.' }, s: { obiecte: cu(SARITURI, 'copil', { lumina: true }) } },

  // Mingea și colegii
  { cap: 3, c: 'B', poza: 'arata', t: 'Printre jaloane conducem mingea cu atingeri mici. Mingea stă aproape de picior. Așa nu scapă și nu dărâmăm jaloanele.', s: { obiecte: cu(TRASEU, ['j1', 'j2', 'j3', 'slalom'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La ștafetă suntem o echipă. Primul parcurge traseul, se întoarce și bate palma cu următorul. Abia atunci pleacă al doilea.', s: { obiecte: STAFETA } },
  { c: 'B', q: { text: 'La ștafetă, când pleacă al doilea copil?', var: ['după ce bate palma cu primul', 'odată cu primul', 'când se plictisește'], corect: 'după ce bate palma cu primul', bine: 'Corect! Ne coordonăm cu colegii.', rau: 'Al doilea pleacă abia după ce primul îi bate palma.' }, s: { obiecte: cu(STAFETA, 'palma', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Siguranța pe traseu: stăm la rând, la distanță de cel din față. Nu ne împingem. Privim mereu înainte. Încurajăm toți colegii.' },
  { c: 'B', q: { text: 'Ce facem cât așteptăm la rând?', var: ['îi încurajăm pe colegi', 'îi împingem pe cei din față', 'plecăm de la rând'], corect: 'îi încurajăm pe colegi', bine: 'Bravo! O echipă bună se încurajează.', rau: 'La rând stăm liniștiți și îi încurajăm pe colegi.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce facem pe traseu și la întreceri.', s: { obiecte: [], card: { titlu: '⭐ Trasee și întreceri', randuri: ['Pornim imediat după semnal', 'Sărim și aterizăm cu genunchii îndoiți', 'Mingea stă aproape de picior', 'La ștafetă bat palma cu următorul', 'Stăm la rând și nu ne împingem'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pe traseu pornim la semnal, sărim cu aterizare ușoară, conducem mingea aproape de picior și ne coordonăm cu colegii la ștafetă.' });
  return [
    e('📣 Viteza de reacție înseamnă să pornești...', 'Viteza de reacție înseamnă să pornești...', 'repede, la semnal', ['încet, după un minut', 'înainte de semnal']),
    e('Săriturile ne fac mai puternice...', null, 'picioarele', ['urechile', 'degetele']),
    e('🔺 Printre jaloane, mingea stă...', 'Printre jaloane, unde stă mingea?', 'aproape de picior', ['departe de picior', 'în mână']),
    e('La ștafetă, eu predau rândul...', null, 'bătând palma cu următorul', ['strigând tare', 'stând jos']),
    e('La rând stăm...', null, 'la distanță de cel din față', ['lipiți de cel din față', 'pe jos']),
    e('🤸 La aterizare, genunchii sunt...', 'La aterizare, cum sunt genunchii?', 'puțin îndoiți', ['întinși țeapăn', 'pe sol']),
  ];
}
