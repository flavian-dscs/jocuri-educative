// Științe ale naturii, clasa a IV-a: Adaptări ale viețuitoarelor la râu, mare și deșert – ce este o adaptare (recapitulare),
// cele două întrebări ale cercetătorului (cum e mediul, ce o ajută pe viețuitoare); râul: peștele (corp ca un fus, înotătoare,
// solzi lunecoși, branhii), păstrăvul din apa rece și repede, nufărul (rădăcini în mâl, codițe moi, frunze care plutesc);
// marea: delfinul (mamifer, ia aer la suprafață, grăsime sub piele), midia (cochilii, fire cu care se prinde, filtrează apa);
// deșertul: cactusul (tulpina cu apă, frunze-țepi), cămila (tălpi late, gene lungi, nări care se închid), animalele care ies
// noaptea (fenecul). Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-adaptari-apa-desert', titlu: 'Adaptări ale viețuitoarelor: râul, marea și deșertul', icon: '🐬', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-adaptari-rau-mare-desert'] };
export const CAPITOLE = ['Pornim', 'Râul', 'Marea', 'Deșertul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const MEDII = [
  ob('m1', '🏞️', 'râul', 112, 110, 90), ob('m2', '🌊', 'marea', 312, 110, 90), ob('m3', '🏜️', 'deșertul', 512, 110, 90),
  et('def', 'adaptarea: corpul și obiceiurile potrivite mediului', 312, 280, '#bbf7d0', 20),
];
const INTREBARI = [
  et('i1', '1. Cum este mediul? Ce greutăți are?', 312, 130, '#bfdbfe', 22),
  et('i2', '2. Ce o ajută pe viețuitoare să le învingă?', 312, 230, '#bbf7d0', 22),
];
const PESTE = [
  ob('pe', '🐟', '', 170, 190, 160),
  et('p1', 'corp ca un fus', 460, 70, '#bfdbfe'),
  et('p2', 'înotătoare: împing și cârmesc', 460, 145, '#bfdbfe'),
  et('p3', 'solzi cu strat lunecos', 460, 220, '#bfdbfe'),
  et('p4', 'branhii: aer din apă', 460, 295, '#bfdbfe'),
];
const PASTRAV = [
  ob('ps', '🐟', 'păstrăvul', 170, 170, 130),
  et('pa1', 'apă rece și curată', 460, 110, '#dbeafe'),
  et('pa2', 'curge repede', 460, 180, '#dbeafe'),
  et('pa3', 'mult aer dizolvat', 460, 250, '#dbeafe'),
];
const NUFAR = [
  ob('nf', '🪷', 'nufărul', 170, 150, 140),
  et('n1', 'frunze late care plutesc: lumină', 450, 80, '#bbf7d0', 19),
  et('n2', 'codițe lungi și moi: se îndoaie', 450, 170, '#bbf7d0', 19),
  et('n3', 'rădăcini prinse în mâl', 450, 260, '#bbf7d0', 19),
];
const DELFIN = [
  ob('df', '🐬', 'delfinul', 170, 170, 150),
  et('d1', 'corp ca un fus, înotătoare', 455, 80, '#bfdbfe'),
  et('d2', 'mamifer: respiră cu plămâni', 455, 155, '#fecdd3'),
  et('d3', 'ia aer la suprafață', 455, 230, '#fecdd3'),
  et('d4', 'grăsime groasă sub piele', 455, 305, '#fde68a'),
];
const MIDIA = [
  ob('mi', '🦪', 'midia', 170, 160, 130),
  et('mi1', 'două cochilii tari', 455, 90, '#e5e7eb'),
  et('mi2', 'fire tari: se prinde de piatră', 455, 170, '#e5e7eb'),
  et('mi3', 'filtrează apa: hrană mică', 455, 250, '#e5e7eb'),
];
const DESERT = [
  ob('ds', '🏜️', '', 150, 160, 140),
  et('de1', 'plouă foarte rar', 450, 80, '#fde68a'),
  et('de2', 'ziua: foarte cald', 450, 160, '#fecaca'),
  et('de3', 'noaptea: frig', 450, 240, '#bfdbfe'),
  et('de4', 'vânt cu nisip', 450, 320, '#e5e7eb'),
];
const CACTUS = [
  ob('ca', '🌵', 'cactusul', 170, 170, 150),
  et('c1', 'tulpina groasă ține apa', 455, 100, '#bbf7d0'),
  et('c2', 'frunzele sunt țepi', 455, 180, '#bbf7d0'),
  et('c3', 'țepii îl apără', 455, 260, '#bbf7d0'),
];
const CAMILA = [
  ob('cm', '🐫', 'cămila', 170, 170, 150),
  et('cm1', 'bea multă apă deodată', 455, 70, '#fde68a'),
  et('cm2', 'tălpi late: nu se afundă', 455, 145, '#fde68a'),
  et('cm3', 'gene lungi', 455, 220, '#fde68a'),
  et('cm4', 'nările se închid', 455, 295, '#fde68a'),
];
const NOAPTEA = [
  ob('lu', '🌙', '', 540, 60, 60),
  ob('fe', '🦊', 'fenecul: urechi mari', 200, 160, 120),
  et('fe1', 'ziua: în vizuină, sub nisip', 430, 180, '#e5e7eb'),
  et('fe2', 'noaptea: iese după hrană', 430, 260, '#bfdbfe'),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi pornim într-o expediție prin trei medii de viață foarte diferite: râul, marea și deșertul. Vom afla cum reușesc plantele și animalele să trăiască acolo.' },
  { c: 'C', poza: 'gandeste', t: 'Un pește n-ar putea trăi în deșert, iar o cămilă n-ar putea trăi în mare. De ce oare?' },
  { c: 'B', poza: 'arata', t: 'Pentru că fiecare viețuitoare are corpul și obiceiurile potrivite pentru mediul ei. Această potrivire se numește adaptare. Ai întâlnit-o și la animalele care își fac blană deasă iarna.', s: { obiecte: MEDII } },
  { c: 'B', poza: 'arata', t: 'Ca să descoperi o adaptare, pune două întrebări de cercetător. Cum este mediul și ce greutăți are? Și ce o ajută pe viețuitoare să le învingă?', s: { obiecte: INTREBARI } },

  // Râul
  { cap: 1, c: 'B', poza: 'arata', t: 'În râu, apa curge mereu, uneori foarte repede. Peștii au corpul alungit, gros la mijloc și subțiat la capete, ca un fus. Apa alunecă ușor pe lângă el, iar peștele înoată fără să fie dus de curent.', s: { obiecte: PESTE.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Coada și înotătoarele îl împing înainte și îl ajută să cârmească. Solzii, acoperiți cu un strat lunecos, îi apără corpul. Ca să respire sub apă, peștele are branhii, care iau din apă aerul dizolvat în ea.', s: { obiecte: PESTE } },
  { c: 'B', q: { text: 'Cu ce respiră peștele sub apă?', var: ['cu branhiile', 'cu înotătoarele', 'cu solzii'], corect: 'cu branhiile', bine: 'Bravo! Branhiile iau din apă aerul dizolvat. Înotătoarele sunt pentru înot, iar solzii îi apără corpul.', rau: 'Peștele respiră cu branhiile, care iau aerul dizolvat în apă. Înotătoarele îl ajută să înoate, iar solzii îl apără.' }, s: { obiecte: cu(PESTE, 'p4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Păstrăvul trăiește în râurile de munte, cu apă rece, limpede și repede. Corpul lui puternic înoată chiar împotriva curentului. Apa rece și curată are mult aer dizolvat, de care păstrăvul are mare nevoie.', s: { obiecte: PASTRAV } },
  { c: 'B', poza: 'arata', t: 'Pe porțiunile liniștite ale râurilor și în bălți crește nufărul. Rădăcinile lui sunt prinse în mâlul de pe fund. Codițele frunzelor sunt lungi și moi, așa că se îndoaie cu apa fără să se rupă.', s: { obiecte: NUFAR } },
  { c: 'B', q: { text: 'De ce plutesc frunzele nufărului la suprafața apei?', var: ['ca să primească lumină', 'ca să se ascundă', 'ca să prindă pești'], corect: 'ca să primească lumină', bine: 'Corect! La suprafață, frunzele late primesc lumina soarelui și fac hrana plantei.', rau: 'Frunzele au nevoie de lumină ca să facă hrana plantei. De aceea plutesc la suprafață, unde ajunge lumina soarelui.' }, s: { obiecte: cu(NUFAR, 'n1', { lumina: true }) } },

  // Marea
  { cap: 2, c: 'B', poza: 'arata', t: 'Marea Neagră are apă sărată, valuri și adâncuri mari. Aici trăiește delfinul. Are și el corpul ca un fus și înotătoare, așa că înoată foarte repede.', s: { obiecte: DELFIN.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Dar delfinul nu este pește, ci mamifer! Nu are branhii, ci plămâni. De aceea urcă des la suprafață și ia aer printr-o nară de pe creștetul capului. Sub piele are un strat gros de grăsime, care îl ține la cald.', s: { obiecte: DELFIN } },
  { c: 'B', q: { text: 'Cum respiră delfinul?', var: ['ia aer la suprafață', 'prin branhii', 'prin solzi'], corect: 'ia aer la suprafață', bine: 'Bravo! Delfinul are plămâni, ca noi. Urcă la suprafață și ia aer prin nara de pe cap.', rau: 'Delfinul este mamifer și are plămâni. Nu poate lua aer din apă, așa că urcă la suprafață să respire.' }, s: { obiecte: cu(DELFIN, 'd3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe stâncile de pe fundul mării, aproape de țărm, trăiesc midiile, un fel de scoici. Corpul lor moale stă închis între două cochilii tari. Midia se prinde de piatră cu niște fire foarte rezistente, ca valurile să n-o ia.', s: { obiecte: MIDIA.slice(0, 3) } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă stă tot timpul lipită de piatră, cum își găsește hrana?' },
  { c: 'B', poza: 'arata', t: 'Își deschide puțin cochiliile și trece apa prin corp, ca printr-o sită. Așa oprește bucățele foarte mici de hrană. Când simte pericol, se închide strâns.', s: { obiecte: cu(MIDIA, 'mi3', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se apără midia de valuri?', var: ['se prinde de piatră', 'înoată repede', 'iese pe mal'], corect: 'se prinde de piatră', bine: 'Corect! Firele tari o țin legată de stâncă, oricât de mari ar fi valurile.', rau: 'Midia nu înoată departe. Se prinde de piatră cu fire foarte rezistente, ca valurile să n-o ia.' } },

  // Deșertul
  { cap: 3, c: 'B', poza: 'arata', t: 'Deșertul este cu totul altfel. Plouă foarte rar, ziua este foarte cald, iar noaptea se face frig. Vântul ridică nisipul. Cea mai mare greutate de aici este lipsa apei.', s: { obiecte: DESERT } },
  { c: 'B', poza: 'arata', t: 'Cactusul își păstrează apa în tulpina groasă și cărnoasă. Frunzele lui s-au transformat în țepi, prin care pierde foarte puțină apă. Țepii îl apără și de animalele însetate.', s: { obiecte: CACTUS } },
  { c: 'B', q: { text: 'Ce greutate a deșertului învinge cactusul cu tulpina lui groasă?', var: ['lipsa apei', 'valurile', 'curentul apei'], corect: 'lipsa apei', bine: 'Bravo! Tulpina groasă e ca un rezervor: păstrează apa de la o ploaie la alta.', rau: 'În deșert plouă foarte rar. Tulpina groasă a cactusului păstrează apa, așa că el învinge lipsa apei.' }, s: { obiecte: cu(CACTUS, 'c1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cămila poate merge multe zile fără să bea, iar când găsește apă, bea foarte mult deodată. Tălpile late nu se afundă în nisip. Genele lungi îi apără ochii, iar nările se pot închide când bate vântul cu nisip.', s: { obiecte: CAMILA } },
  { c: 'B', poza: 'arata', t: 'Multe animale ale deșertului stau ziua ascunse în vizuini răcoroase, sub nisip. Ies abia noaptea, când e răcoare. Așa face fenecul, o vulpe mică, ale cărei urechi mari îl răcoresc și aud insectele din nisip.', s: { obiecte: NOAPTEA } },
  { c: 'B', q: { text: 'De ce ies multe animale din deșert abia noaptea?', var: ['e mai răcoare', 'plouă noaptea', 'e mai multă lumină'], corect: 'e mai răcoare', bine: 'Corect! Ziua e prea cald. Noaptea, animalele pierd mai puțină apă și nu se încing la soare.', rau: 'Noaptea e mai răcoare decât ziua. Animalele care ies atunci nu se încing la soare și pierd mai puțină apă.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare mediu are greutățile lui, iar viețuitoarele au adaptări potrivite pentru ele.', s: { obiecte: [], card: { titlu: '⭐ Adaptări: râul, marea, deșertul', randuri: ['Adaptarea: corp și obiceiuri potrivite mediului.', 'Râul: peștele are corp ca un fus, înotătoare și branhii.', 'Nufărul: rădăcini în mâl, frunze care plutesc.', 'Marea: delfinul ia aer la suprafață; midia se prinde de stâncă.', 'Deșertul: cactusul ține apa; multe animale ies noaptea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'O adaptare este o însușire a corpului sau un obicei care ajută viețuitoarea să trăiască în mediul ei.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cu ce respiră peștii?', 'cu branhiile', ['cu plămânii', 'cu înotătoarele'], 'Branhiile iau din apă aerul dizolvat în ea.'),
    e('Unde sunt prinse rădăcinile nufărului?', 'în mâlul de pe fund', ['pe frunze', 'în nisipul deșertului'], 'Nufărul are rădăcinile în mâl, iar frunzele plutesc la suprafață.'),
    e('Delfinul este...', 'mamifer', ['pește', 'amfibian'], 'Delfinul respiră cu plămâni și își hrănește puii cu lapte: este mamifer.'),
    e('Ce sunt, de fapt, țepii cactusului?', 'frunze', ['rădăcini', 'flori'], 'Frunzele cactusului s-au transformat în țepi, prin care pierde foarte puțină apă.'),
    e('De ce nu se afundă cămila în nisip?', 'are tălpi late', ['are cocoașă', 'are gene lungi'], 'Tălpile late îi împart greutatea pe mai mult nisip.'),
    e('Un animal are corp ca un fus și înotătoare. Unde trăiește?', 'în apă', ['în deșert', 'sub pământ'], 'Corpul ca un fus și înotătoarele sunt adaptări pentru înot.'),
  ];
}
