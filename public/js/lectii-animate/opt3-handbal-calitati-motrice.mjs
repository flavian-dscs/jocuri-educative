// Minihandbal (opțional), clasa a III-a: calitățile motrice de care avem nevoie la minihandbal – viteza (de reacție,
// de execuție, de deplasare pe distanțe scurte), forța (dinamică segmentară, explozivă a brațului de aruncare,
// statică a picioarelor), coordonarea (precizia cu mingea, potrivirea cu partenerii), rezistența la efort mixt,
// mobilitatea articulară; capacitatea aerobă și revenirea după efort (pulsul). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-handbal-calitati-motrice', titlu: 'Viteză, forță și coordonare', icon: '⚡', clasa: 3, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minihandbal-calitati-motrice'] };
export const CAPITOLE = ['Pornim', 'Viteza', 'Forța', 'Coordonare și rezistență', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['vit', '⚡', 'viteză'], ['forta', '💪', 'forță'], ['coord', '🎯', 'coordonare'], ['rez', '🫀', 'rezistență']], 170, { m: 80 });
const VITEZA = coloanaCuv([['v1', 'de reacție: pornesc imediat la semnal'], ['v2', 'de execuție: pasez și arunc repede'], ['v3', 'de deplasare: sprint pe câțiva metri']], 110, { m: 21, bg: '#fde68a' }, 85);
const FORTA = coloanaCuv([['f1', 'brațul de aruncare: forță explozivă'], ['f2', 'brațe, trunchi, picioare: forță pe segmente'], ['f3', 'picioarele: poziție ținută (forță statică)']], 110, { m: 20, bg: '#bfdbfe' }, 85);
const COORD = [
  { k: 'tinta', e: '🎯', m: 90, x: 150, y: 160, l: 'precizie' },
  { k: 'parteneri', e: '🤝', m: 90, x: 312, y: 160, l: 'mă potrivesc cu colegii' },
  { k: 'mob', e: '🤸', m: 90, x: 474, y: 160, l: 'mobilitate' },
];
const PULS = [
  { k: 'inima', e: '🫀', m: 110, x: 170, y: 170 },
  et('p1', 'efort: pulsul crește', 430, 120, '#fecaca', 20),
  et('p2', 'pauză: pulsul revine', 430, 200, '#bbf7d0', 20),
  et('p3', 'respirăm adânc și liniștit', 430, 280, '#eff6ff', 19),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un jucător de minihandbal aleargă, se oprește, sare, pasează și aruncă. Pentru toate acestea, corpul are nevoie de viteză, de forță, de coordonare și de rezistență.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Acestea se numesc calități motrice. Nu le primim gata făcute: le dezvoltăm puțin câte puțin, la fiecare oră de sport, prin joc și prin exerciții potrivite vârstei noastre.' },
  { c: 'B', q: { text: 'Cum ne dezvoltăm viteza, forța și coordonarea?', var: ['puțin câte puțin, la fiecare oră', 'într-o singură zi', 'stând pe bancă'], corect: 'puțin câte puțin, la fiecare oră', bine: 'Corect! Exercițiul făcut des și corect ne face mai pricepuți.', rau: 'Calitățile motrice cresc încet, cu exerciții făcute des, la fiecare oră.' } },

  // Viteza
  { cap: 1, c: 'B', poza: 'arata', t: 'La minihandbal avem nevoie de trei feluri de viteză. Viteza de reacție: pornim imediat ce auzim fluierul sau vedem mingea venind. Viteza de execuție: pasăm și aruncăm repede. Viteza de deplasare: alergăm foarte repede pe distanțe scurte.', s: { obiecte: VITEZA } },
  { c: 'B', poza: 'arata', t: 'În handbal, sprinturile sunt scurte: doi, cinci, zece metri. Un jucător rapid ajunge primul la mingea liberă sau se întoarce repede în apărare.', s: { obiecte: cu(VITEZA, 'v3', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci viteza de reacție e când pornesc repede la semnal?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! O antrenăm cu jocuri de semnale: la fluier pornim, la bătaia din palme ne oprim, la ridicarea mâinii schimbăm direcția.', s: { obiecte: cu(VITEZA, 'v1', { lumina: true }) } },
  { c: 'B', q: { text: 'Pornești imediat ce auzi fluierul. Ce fel de viteză folosești?', var: ['viteza de reacție', 'viteza de execuție', 'viteza de deplasare'], corect: 'viteza de reacție', bine: 'Corect! Reacționăm repede la semnal.', rau: 'Când pornim imediat la un semnal, folosim viteza de reacție.' } },

  // Forța
  { cap: 2, c: 'B', poza: 'arata', t: 'Forța explozivă a brațului de aruncare ne ajută să trimitem mingea tare și repede spre poartă. O pregătim cu aruncări de mingi ușoare, din ce în ce mai precise.', s: { obiecte: cu(FORTA, 'f1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Forța pe segmente înseamnă că întărim pe rând brațele, trunchiul și picioarele, cu exerciții simple: genuflexiuni, sărituri mici, ridicări ale brațelor. Forța statică a picioarelor ne ajută să stăm mult timp în poziția de apărare, cu genunchii puțin îndoiți.', s: { obiecte: cu(FORTA, ['f2', 'f3'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce ai nevoie ca să arunci mingea tare și repede la poartă?', var: ['de forța explozivă a brațului', 'de un somn lung', 'de o minge mai grea'], corect: 'de forța explozivă a brațului', bine: 'Bravo! Brațul de aruncare se mișcă repede și cu putere.', rau: 'Pentru aruncarea la poartă folosim forța explozivă a brațului de aruncare.' } },
  { c: 'B', poza: 'arata', t: 'La vârsta noastră nu ridicăm greutăți mari. Folosim greutatea propriului corp și mingi ușoare. Mai bine facem un exercițiu corect de câteva ori decât multe exerciții făcute în grabă.' },
  { c: 'B', q: { text: 'Cu ce ne întărim corpul la vârsta noastră?', var: ['cu greutatea corpului și mingi ușoare', 'cu greutăți mari, de adulți', 'cu mingi grele de metal'], corect: 'cu greutatea corpului și mingi ușoare', bine: 'Corect! Așa ne întărim fără să ne facem rău.', rau: 'Copiii nu ridică greutăți mari. Folosim greutatea corpului și mingi ușoare.' } },

  // Coordonare și rezistență
  { cap: 3, c: 'B', poza: 'arata', t: 'Coordonarea înseamnă ca mâinile, picioarele și ochii să lucreze împreună. La minihandbal ne trebuie precizie în mânuirea mingii și potrivirea mișcărilor noastre cu ale colegilor: pasez exact când colegul e liber.', s: { obiecte: COORD } },
  { c: 'B', poza: 'arata', t: 'Mobilitatea articulară înseamnă că încheieturile se mișcă ușor și larg: umerii, coatele, șoldurile, genunchii, gleznele. O păstrăm cu rotiri și întinderi blânde, la încălzire și la sfârșitul orei.', s: { obiecte: cu(COORD, 'mob', { lumina: true }) } },
  { c: 'B', q: { text: 'Pasezi exact când colegul tău s-a demarcat. Ce calitate folosești?', var: ['coordonarea cu partenerii', 'forța statică', 'mobilitatea gleznei'], corect: 'coordonarea cu partenerii', bine: 'Corect! Mișcarea ta se potrivește cu a colegului.', rau: 'Când ne potrivim mișcarea cu a colegului, folosim coordonarea cu partenerii.' } },
  { c: 'B', poza: 'arata', t: 'Un meci are și momente liniștite, și momente de sprint. Aceasta se numește efort mixt. Rezistența ne ajută să jucăm bine până la sfârșit. Când alergăm, inima bate mai repede: pulsul crește. În pauză, respirăm adânc și pulsul revine încet la normal.', s: { obiecte: PULS } },
  { c: 'B', q: { text: 'Ce se întâmplă cu pulsul în pauza de după efort?', var: ['revine încet la normal', 'crește tot mai mult', 'se oprește'], corect: 'revine încet la normal', bine: 'Bravo! Cu cât revine mai repede, cu atât suntem mai rezistenți.', rau: 'În pauză, respirând adânc și liniștit, pulsul revine încet la normal.' }, s: { obiecte: cu(PULS, 'p2', { lumina: true }) } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte calitățile unui jucător de minihandbal.', s: { obiecte: [], card: { titlu: '⭐ Viteză, forță și coordonare', randuri: ['Viteza: de reacție, de execuție, de deplasare', 'Forța: brațul de aruncare și picioarele', 'Coordonarea: precizie cu mingea și cu colegii', 'Rezistența: jucăm bine până la final', 'După efort, respirăm și pulsul revine'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Viteza de reacție: pornim la semnal. Viteza de execuție: pasăm și aruncăm repede. Forța explozivă a brațului: aruncăm tare. Coordonarea: precizie și potrivire cu colegii. Rezistența: jucăm bine până la final; după efort, pulsul revine.' });
  return [
    e('Pornești imediat la fluier. Folosești viteza de...', null, 'reacție', ['execuție', 'odihnă']),
    e('💪 Aruncarea tare la poartă cere forța explozivă a...', 'Aruncarea tare la poartă cere forța explozivă a cărei părți a corpului?', 'brațului de aruncare', ['urechilor', 'gâtului']),
    e('Poziția de apărare ținută mult timp cere forța statică a...', null, 'picioarelor', ['degetelor', 'umerilor']),
    e('Mâinile, picioarele și ochii lucrează împreună. Aceasta e...', null, 'coordonarea', ['oboseala', 'încălzirea']),
    e('🫀 În timpul efortului, pulsul...', 'Ce face pulsul în timpul efortului?', 'crește', ['scade', 'dispare']),
    e('La vârsta noastră nu ridicăm...', null, 'greutăți mari', ['mingi ușoare', 'brațele']),
  ];
}
