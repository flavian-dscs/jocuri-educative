// Educație fizică, clasa a II-a (varianta Completă): de ce folosim comenzi; Drepți și Pe loc repaus (recapitulare);
// comanda în două părți (partea de pregătire și partea de execuție, cu pauza dintre ele); alinierea La dreapta,
// încheiată cu Drepți; numărătoarea câte doi; trecerea din coloana câte unul în coloana câte doi (pas oblic înainte)
// și înapoi (pas oblic înapoi); perechea și distanța de un braț; pornirea cu stângul și mersul în pas; oprirea la
// Grupa... stai! (un pas și alipim); capcane; aplicăm: câte perechi se formează (numărare pe grupe de câte cinci),
// coloana câte doi pe hol și jocul Comanda ascunsă, acasă. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-formatii-comenzi-complet', baza: 'cl2-sport-formatii-comenzi', titlu: 'Comenzi, coloana câte doi, pornim și ne oprim', icon: '📣', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['2-educatie-fizica-formatii-comenzi'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
// obiecte de numărat, în grupe de câte 5: după al cincilea lăsăm un spațiu mai mare
const grupe = (p, e, n, y, m = 40) => {
  const pas = m + 10, gol = 30;
  const lat = n * pas - 10 + Math.floor((n - 1) / 5) * gol;
  return Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, m, y, x: Math.round(312 - lat / 2 + m / 2 + i * pas + Math.floor(i / 5) * gol) }));
};
// comanda: partea de pregătire și partea de execuție
const comanda = (pr, ex, lum) => [
  { k: 'p1', w: pr, box: true, m: 32, l: 'partea de pregătire', x: 190, y: 140, ...(lum === 1 ? { lumina: true } : {}) },
  { k: 'p2', w: ex, box: true, m: 32, bg: '#bbf7d0', l: 'partea de execuție', x: 450, y: 140, ...(lum === 2 ? { lumina: true } : {}) },
];
// coloana câte unul, numărată unu, doi
const coloana1 = (lum = false) => [0, 1, 2, 3, 4, 5].map((i) => ({ k: `c${i}`, e: '🧍', l: i % 2 ? '2' : '1', m: 46, x: 312, y: 40 + i * 62, ...(lum && i % 2 ? { lumina: true } : {}) }));
// coloana câte doi: cei cu doi au venit lângă cei cu unu
const coloana2 = (lum = false) => [0, 1, 2, 3, 4, 5].map((i) => ({ k: `c${i}`, e: '🧍', l: i % 2 ? '2' : '1', m: 56, x: i % 2 ? 372 : 252, y: 80 + Math.floor(i / 2) * 95, ...(lum && i % 2 ? { lumina: true } : {}) }));
const COMENZI_STIUTE = [et('d', 'Drepți!', 190, 90, '#bbf7d0', 30), et('r', 'Pe loc repaus!', 440, 90, '#bfdbfe', 30), { k: 'om1', e: '🧍', l: 'nemișcați, privim înainte', m: 90, x: 190, y: 230 }, { k: 'om2', e: '🧍', l: 'relaxați, dar pe loc', m: 90, x: 440, y: 230 }];
const GRESELI = coloanaCuv([['x1', '❌ pornesc la partea de pregătire'], ['x2', '❌ pornesc cu piciorul drept'], ['x3', '❌ mă opresc brusc, fără pas'], ['x4', '❌ împing colegul din față']], 80, { m: 22, bg: '#fee2e2' }, 75);
// pe hol: profesorul în față, apoi trei perechi
const HOL = [
  { k: 'prof', e: '🧑‍🏫', l: 'profesorul', m: 56, x: 90, y: 200 },
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ k: `c${i}`, e: '🧍', m: 46, x: 210 + Math.floor(i / 2) * 120, y: 160 + (i % 2) * 80 })),
  et('hol', 'pe o parte a holului', 400, 330, '#e0f2fe'),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. La ora de sport, profesorul nu poate vorbi cu fiecare copil pe rând. De aceea folosește comenzi: cuvinte scurte, pe care toată clasa le înțelege deodată.', s: { obiecte: [{ k: 'prof', e: '🧑‍🏫', m: 100, x: 220, y: 170 }, { k: 'meg', e: '📣', m: 90, x: 400, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Pe unele le știu deja: Drepți și Pe loc repaus!' },
  { c: 'B', poza: 'arata', t: 'Bravo! La Drepți stăm nemișcați, cu călcâiele lipite, brațele pe lângă corp și privirea înainte. La Pe loc repaus ne relaxăm, dar rămânem la locul nostru și ascultăm.', s: { obiecte: COMENZI_STIUTE } },
  { c: 'B', poza: 'arata', t: 'Azi mergem mai departe. Aflăm cum e făcută o comandă, cum trecem în coloana câte doi și înapoi, cum pornim și cum ne oprim toți odată.' },
  { c: 'B', q: { text: 'De ce folosim comenzi la ora de sport?', var: ['să facem toți deodată', 'să vorbim mai mult', 'să ne grăbim'], corect: 'să facem toți deodată', bine: 'Corect! O comandă scurtă e auzită de toți, iar clasa se mișcă împreună, fără să se încurce.', rau: 'Comenzile sunt scurte, ca toată clasa să le audă și să facă mișcarea deodată, fără să se încurce.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice comandă are două părți. Prima se numește partea de pregătire: ne spune ce urmează să facem. A doua se numește partea de execuție: ne spune acum!', s: { obiecte: comanda('Înainte...', 'marș!', 1) } },
  { c: 'B', poza: 'arata', t: 'Între cele două părți, profesorul face o mică pauză. În pauză ne gândim ce avem de făcut. Abia la partea de execuție ne mișcăm, toți odată.', s: { obiecte: comanda('Înainte...', 'marș!', 2) } },
  { c: 'B', poza: 'arata', t: 'Uite o comandă pentru aliniere. Partea de pregătire este la dreapta. La cuvântul aliniați întoarcem capul spre dreapta și ne potrivim locul, ca vârfurile tălpilor să fie pe aceeași linie cu ale colegilor.', s: { obiecte: comanda('La dreapta...', 'aliniați!', 2) } },
  { c: 'B', poza: 'arata', t: 'Alinierea se încheie cu comanda Drepți. Atunci întoarcem capul înainte și stăm nemișcați.', s: { obiecte: [...comanda('La dreapta...', 'aliniați!'), et('dr', 'Drepți!', 312, 290, '#bbf7d0', 32)] } },
  { c: 'B', q: { text: 'La „La dreapta... aliniați!”, când întorci capul?', rostit: 'La comanda La dreapta, aliniați, când întorci capul spre dreapta?', var: ['la aliniați', 'la dreapta', 'la Drepți'], corect: 'la aliniați', bine: 'Bravo! Partea la dreapta doar ne pregătește. Capul se întoarce la aliniați, iar la Drepți privim iar înainte.', rau: 'Prima parte doar ne pregătește. Capul se întoarce abia la aliniați, iar la Drepți revine înainte.' } },
  { c: 'B', poza: 'arata', t: 'Acum, coloana câte doi. Pornim din coloana câte unul, unul în spatele altuia. La comanda Câte doi, numărați, fiecare spune tare, pe rând, din față spre spate: unu, doi, unu, doi.', s: { obiecte: [...coloana1(), et('cmd', 'Câte doi... numărați!', 140, 40)] } },
  { c: 'B', poza: 'arata', t: 'La comanda profesorului, cei cu doi fac un pas oblic înainte, în partea arătată de profesor. Se așază lângă colegul cu unu din fața lor. Cei cu unu rămân pe loc.', s: { obiecte: coloana2(true) } },
  { c: 'B', poza: 'bucuros', t: 'Gata! Acum stăm câte doi, umăr lângă umăr. Colegul de lângă tine este perechea ta. Față de perechea din față păstrăm distanța de un braț.', s: { obiecte: [...coloana2(), et('per', 'o pereche', 312, 370, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Ne putem întoarce și în coloana câte unul. Atunci cei cu doi fac un pas oblic înapoi și se așază din nou în spatele colegului cu unu.', s: { obiecte: coloana1(true) } },
  { c: 'B', q: { text: 'Din coloana câte doi trecem în coloana câte unul. Ce fac cei cu doi?', var: ['un pas oblic înapoi', 'un pas oblic înainte', 'rămân pe loc'], corect: 'un pas oblic înapoi', bine: 'Corect! Cei cu doi revin în spatele colegului cu unu, iar cei cu unu nu se mișcă.', rau: 'Cei cu unu rămân pe loc. Cei cu doi fac un pas oblic înapoi și ajung din nou în spatele colegului cu unu.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum pornim. La comanda Înainte, marș, toată coloana pornește cu piciorul stâng. În gând spunem: stâng, drept, stâng, drept. Așa mergem toți în pas.', s: { obiecte: [...coloana2(), et('cmd', 'Înainte... marș!  Pornim cu stângul.', 312, 370, '#bbf7d0')] } },
  { c: 'C', poza: 'gandeste', t: 'Pot să încerc? Aud Înainte și pornesc repede, cu dreptul!' },
  { c: 'B', poza: 'arata', t: 'Aproape! Ai făcut două greșeli. La Înainte stăm pe loc și ne pregătim. Abia la marș pornim, și atunci cu stângul, ca toți ceilalți.' },
  { c: 'C', poza: 'bucuros', t: 'Încerc din nou: aștept marș și pornesc cu stângul. Stâng, drept, stâng, drept!' },
  { c: 'B', poza: 'arata', t: 'Perfect! Acum oprirea. La comanda Grupa, stai, mai facem un pas și alipim celălalt picior. Rămânem în Drepți, la distanța de un braț de perechea din față.', s: { obiecte: [...coloana2(), et('cmd', 'Grupa... stai!  Un pas și alipim.', 312, 370, '#fde68a')] } },
  { c: 'B', q: { text: 'Mergi în coloană și auzi „Grupa... stai!”. Ce faci?', rostit: 'Mergi în coloană și auzi comanda Grupa, stai. Ce faci?', var: ['un pas și alipim', 'mă opresc brusc', 'mai fac zece pași'], corect: 'un pas și alipim', bine: 'Bravo! Un pas, alipim piciorul și stăm în Drepți. Așa se oprește toată coloana deodată.', rau: 'La stai mai facem un singur pas, apoi alipim celălalt picior și rămânem în Drepți.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai să vedem capcanele. Prima: pornim la partea de pregătire, prea devreme. A doua: pornim cu piciorul drept, iar coloana iese din pas.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: ne oprim brusc, iar colegul din spate se lovește de noi. A patra: împingem colegul din față. În coloană nu ne împingem, ci ne potrivim pasul.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul din față s-a oprit, iar tu ești prea aproape. Ce faci?', var: ['un pas mic înapoi', 'îl împing ușor', 'îl depășesc'], corect: 'un pas mic înapoi', bine: 'Corect! Ne potrivim noi distanța, fără să-l atingem pe coleg.', rau: 'Nu împingem și nu depășim. Facem noi un pas mic înapoi, până la distanța de un braț.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă de la ora de sport. În coloana câte unul stau doisprezece copii. Numără-i pe grupe de câte cinci. Câte perechi se formează în coloana câte doi?', s: { obiecte: grupe('k', '🧍', 12, 170, 34) } },
  { c: 'B', q: { text: '12 copii trec în coloana câte doi. Câte perechi se formează?', rostit: 'Doisprezece copii trec în coloana câte doi. Câte perechi se formează?', var: [6, 12, 10], corect: 6, bine: 'Bravo! Cinci și cu cinci fac zece, și încă doi: doisprezece copii. Luați câte doi, formează șase perechi.', rau: 'Sunt două grupe de câte cinci și încă doi: doisprezece copii. Îi luăm câte doi și avem șase perechi, pentru că șase ori doi fac doisprezece.' } },
  { c: 'B', poza: 'arata', t: 'Coloana câte doi ne ajută și pe holul școlii. De la sală până în clasă mergem câte doi, în spatele profesorului, pe o parte a holului. Așa rămâne loc și pentru ceilalți.', s: { obiecte: HOL } },
  { c: 'B', poza: 'bucuros', t: 'Un joc pentru acasă: Comanda ascunsă. Un adult dă comenzi, dar uneori spune doar partea de pregătire și tace. Tu te miști numai la partea de execuție. Jucați-vă într-un loc liber, fără mobilă în jur.', s: { obiecte: [{ k: 'fam', e: '👨‍👩‍👧', l: 'Comanda ascunsă', m: 110, x: 312, y: 170 }] } },
  { c: 'B', q: { text: 'Adultul spune doar „Înainte...” și tace. Ce faci?', rostit: 'Adultul spune doar Înainte, și apoi tace. Ce faci?', var: ['stau pe loc', 'pornesc', 'mă așez jos'], corect: 'stau pe loc', bine: 'Bravo! Fără partea de execuție nu ne mișcăm. Ai câștigat runda!', rau: 'Prima parte doar ne pregătește. Fără cuvântul marș, rămânem pe loc.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte comenzile și coloana câte doi.', s: { obiecte: [], card: { titlu: '⭐ Comenzile și coloana câte doi', randuri: ['Comanda: pregătire... apoi execuție!', 'Câte doi: cei cu doi vin lângă cei cu unu', 'Înapoi: cei cu doi fac un pas oblic înapoi', 'Marș: pornim toți cu stângul', 'Stai: un pas, alipim, Drepți'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O comandă are partea de pregătire și partea de execuție. Ne mișcăm doar la execuție. Pornim cu stângul, iar la stai facem un pas și alipim piciorul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('O comandă are partea de pregătire și partea de...', null, 'execuție', ['joacă', 'odihnă']),
    b('La marș, toată coloana pornește cu piciorul...', null, 'stâng', ['drept', 'oricare'], 'Toți pornim cu stângul, ca să mergem în pas.'),
    b('În coloana câte doi, colegul de lângă tine este...', null, 'perechea ta', ['arbitrul', 'căpitanul'], 'În coloana câte doi stăm umăr lângă umăr cu perechea noastră.'),
    // mediu
    e('📣 La „Câte doi... numărați!” spunem pe rând...', 'La comanda Câte doi, numărați, ce spunem pe rând?', 'unu, doi, unu, doi', ['zece, nouă, opt', 'numele noastre'], 'Fiecare spune tare, din față spre spate: unu, doi, unu, doi.'),
    e('Din coloana câte doi în coloana câte unul, cei cu doi fac un pas oblic...', null, 'înapoi', ['înainte', 'în sus'], 'Cei cu doi revin în spatele colegului cu unu, printr-un pas oblic înapoi.'),
    e('Alinierea se încheie cu comanda...', null, 'Drepți', ['Marș', 'Stai'], 'După aliniere, la Drepți întoarcem capul înainte și stăm nemișcați.'),
    // de gândire
    e('10 copii trec în coloana câte doi. Câte perechi se formează?', 'Zece copii trec în coloana câte doi. Câte perechi se formează?', 5, [10, 2], 'Luăm copiii câte doi: cinci ori doi fac zece, deci sunt cinci perechi.'),
    e('Mergi în coloană. Adultul spune doar „Grupa...” și tace. Ce faci?', 'Mergi în coloană. Adultul spune doar Grupa, și apoi tace. Ce faci?', 'merg mai departe', ['mă opresc brusc', 'mă așez jos'], 'Ne oprim doar la partea de execuție, adică la cuvântul stai. Până atunci mergem mai departe, în pas.'),
  ];
}
