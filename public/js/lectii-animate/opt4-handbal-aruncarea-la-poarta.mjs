// Opțional Minihandbal, clasa a IV-a: aruncarea la poartă zvârlită de deasupra umărului: din alergare, din
// săritură și cu sprijin pe sol, precedată de elan cu pași încrucișați sau adăugați; proba: aruncarea la poartă
// din săritură cu elan de trei pași. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-handbal-aruncarea-la-poarta', titlu: 'Aruncarea la poartă de deasupra umărului', icon: '🥅', clasa: 4, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minihandbal-aruncarea-la-poarta'] };
export const CAPITOLE = ['Pornim', 'Cu sprijin pe sol', 'Din alergare și din săritură', 'Unde țintim', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['sol', '🧍', 'cu sprijin pe sol'], ['alerg', '🏃', 'din alergare'], ['sar', '🤾', 'din săritură']], 170, { m: 90 });
const SOL = [
  et('inc', 'pași încrucișați: piciorul din spate trece prin fața celuilalt', 312, 80, '#bfdbfe', 18),
  et('ad', 'pași adăugați: un picior vine lângă celălalt', 312, 140, '#bfdbfe', 18),
  ob('cop', '🤾', 'piciorul opus în față, pe sol', 312, 250, 90),
];
const SARITURA = [
  et('p1', 'pasul 1', 110, 300, '#bbf7d0', 20), et('p2', 'pasul 2', 250, 300, '#bbf7d0', 20), et('p3', 'pasul 3: bătaia', 390, 300, '#fde68a', 20),
  ob('sus', '🤾', 'arunc în punctul cel mai înalt', 470, 130, 90),
  { k: 'semi', w: '◜ semicercul porții ◝', c: '#ffffff', m: 22, x: 540, y: 220 },
];
const POARTA = [
  { k: 'p', e: '🥅', x: 312, y: 170, m: 230 },
  et('s1', '↖ colț sus', 170, 80, '#bbf7d0', 18), et('s2', 'colț sus ↗', 454, 80, '#bbf7d0', 18),
  et('j1', '↙ colț jos', 170, 260, '#bbf7d0', 18), et('j2', 'colț jos ↘', 454, 260, '#bbf7d0', 18),
  et('nu', 'nu țintim capul portarului', 312, 340, '#fecaca', 19),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Golul e momentul cel mai frumos din minihandbal. Azi învățăm aruncarea la poartă zvârlită de deasupra umărului, în trei feluri: cu sprijin pe sol, din alergare și din săritură.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Aruncarea seamănă cu pasa zvârlită: mingea într-o mână, cotul sus, piciorul opus în față, brațul ca un bici. Diferența: acum aruncăm mai puternic și țintim poarta, nu un coleg.' },
  { c: 'B', q: { text: 'Cu ce seamănă aruncarea la poartă de deasupra umărului?', var: ['cu pasa zvârlită de deasupra umărului', 'cu pasa de la piept', 'cu lovitura cu piciorul'], corect: 'cu pasa zvârlită de deasupra umărului', bine: 'Corect! Doar că acum e mai puternică și țintim poarta.', rau: 'Aruncarea la poartă seamănă cu pasa zvârlită de deasupra umărului, dar e mai puternică.' } },

  // Cu sprijin pe sol
  { cap: 1, c: 'B', poza: 'arata', t: 'Aruncarea cu sprijin pe sol: picioarele rămân pe podea când aruncăm. Înainte, facem un elan scurt, ca să adunăm forță. Elanul poate fi cu pași încrucișați sau cu pași adăugați.', s: { obiecte: SOL } },
  { c: 'B', poza: 'arata', t: 'La pașii încrucișați, piciorul din spate trece prin fața celuilalt, iar corpul se răsucește cu umărul spre poartă. La pașii adăugați, un picior vine lângă celălalt. La final, piciorul opus brațului e în față, pe sol, și brațul zvârle mingea.', s: { obiecte: cu(SOL, ['inc', 'ad'], { lumina: true }) } },
  { c: 'B', q: { text: 'La aruncarea cu sprijin pe sol, unde sunt picioarele când aruncăm?', var: ['pe podea', 'în aer', 'în semicerc'], corect: 'pe podea', bine: 'Corect! De aceea se numește cu sprijin pe sol.', rau: 'La aruncarea cu sprijin pe sol, picioarele rămân pe podea în momentul aruncării.' } },

  // Din alergare
  { cap: 2, c: 'B', poza: 'arata', t: 'Aruncarea din alergare o folosim când pornim spre poartă cu viteză. Nu ne oprim: mingea pleacă din mers, în ritmul pașilor. Dar atenție: cu mingea în mână avem voie cel mult trei pași.' },
  { c: 'B', poza: 'arata', t: 'Ducem mingea înapoi, deasupra umărului, încă din alergare. Aruncăm pe ultimul pas, când piciorul opus brațului e în față. Viteza alergării se adaugă la forța brațului.' },
  { c: 'B', q: { text: 'Câți pași avem voie cu mingea în mână înainte de aruncare?', var: ['cel mult trei', 'cel mult zece', 'oricâți'], corect: 'cel mult trei', bine: 'Bravo! Al patrulea pas ar fi o greșeală.', rau: 'Cu mingea în mână avem voie cel mult trei pași.' } },

  // Din săritură
  { c: 'B', poza: 'arata', t: 'Aruncarea din săritură e cea mai folosită în handbal. Proba noastră: elan de trei pași, apoi bătaie pe un picior și aruncare în aer. Pentru cei care aruncă cu dreapta, bătaia se face pe piciorul stâng.', s: { obiecte: cu(SARITURA, ['p1', 'p2', 'p3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Genunchiul piciorului liber urcă în față. Ducem mingea înapoi, deasupra umărului, și aruncăm în punctul cel mai înalt al săriturii. Apoi aterizăm pe piciorul de bătaie sau pe ambele, cu genunchii îndoiți.', s: { obiecte: cu(SARITURA, 'sus', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă sar spre poartă și aterizez în semicerc?' },
  { c: 'B', poza: 'arata', t: 'Bună întrebare! Semicercul porții e doar al portarului. Bătaia o facem în afara lui. Avem voie să sărim deasupra semicercului, dacă mingea pleacă din mână înainte să atingem podeaua din el.', s: { obiecte: cu(SARITURA, 'semi', { lumina: true }) } },
  { c: 'B', q: { text: 'Arunci din săritură cu mâna dreaptă. Pe ce picior faci bătaia?', var: ['pe stângul', 'pe dreptul', 'pe amândouă'], corect: 'pe stângul', bine: 'Corect! Piciorul opus brațului care aruncă.', rau: 'Bătaia se face pe piciorul opus brațului: pentru dreapta, pe stângul.' } },
  { c: 'B', q: { text: 'Când aruncăm mingea, la aruncarea din săritură?', var: ['în punctul cel mai înalt', 'după ce aterizăm', 'înainte de bătaie'], corect: 'în punctul cel mai înalt', bine: 'Bravo! Sus vedem poarta mai bine.', rau: 'Aruncăm în punctul cel mai înalt al săriturii, înainte de aterizare.' } },

  // Unde țintim
  { cap: 3, c: 'B', poza: 'arata', t: 'Unde țintim? Acolo unde nu e portarul: în colțurile porții, sus sau jos. Privim portarul înainte să aruncăm și alegem colțul liber. Mingea aruncată jos, lângă bară, e greu de apărat.', s: { obiecte: POARTA } },
  { c: 'B', poza: 'arata', t: 'Fair-play: nu țintim niciodată capul portarului. Portarul e un coleg de joc, chiar dacă e în cealaltă echipă. Iar dacă ratăm, nu ne supărăm: încercăm din nou.', s: { obiecte: cu(POARTA, 'nu', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde e bine să țintim când aruncăm la poartă?', var: ['în colțurile porții, unde nu e portarul', 'direct în portar', 'spre capul portarului'], corect: 'în colțurile porții, unde nu e portarul', bine: 'Corect! Colțurile sunt cel mai greu de apărat.', rau: 'Țintim colțurile, acolo unde nu e portarul. Niciodată capul lui.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte aruncarea la poartă.', s: { obiecte: [], card: { titlu: '⭐ Aruncarea la poartă', randuri: ['Cotul sus, piciorul opus în față, brațul ca un bici', 'Cu sprijin pe sol: elan cu pași încrucișați sau adăugați', 'Cu mingea în mână: cel mult trei pași', 'Din săritură: bătaia pe piciorul opus, arunc sus', 'Nu calc în semicerc; țintesc colțurile, nu capul portarului'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Aruncăm zvârlit, de deasupra umărului, cu piciorul opus în față. Cu mingea în mână facem cel mult trei pași. La săritură, bătaia e pe piciorul opus brațului. Nu călcăm în semicerc. Țintim colțurile, nu capul portarului.' });
  return [
    e('Proba de aruncare din săritură are un elan de...', null, 'trei pași', ['zece pași', 'un pas mic']),
    e('Arunc cu stânga din săritură. Bătaia e pe piciorul...', null, 'drept', ['stâng', 'niciunul']),
    e('Semicercul porții este al...', null, 'portarului', ['atacanților', 'arbitrului']),
    e('🥅 Țintim colțurile porții, acolo unde...', 'Unde țintim când aruncăm la poartă?', 'nu e portarul', ['stă portarul', 'e arbitrul']),
    e('La pașii adăugați, un picior vine...', null, 'lângă celălalt', ['peste celălalt', 'înapoi, la spate']),
    e('La aruncarea din săritură, mingea pleacă...', null, 'în aer, sus', ['după aterizare', 'de pe genunchi']),
  ];
}
