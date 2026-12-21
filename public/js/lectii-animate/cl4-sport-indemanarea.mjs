// Educație fizică, clasa a IV-a: îndemânarea în acțiuni tot mai complexe. Coordonarea segmentelor, de la simplu la
// complex; coordonarea cu partenerul (pasa în fața colegului care aleargă) și cu adversarul (observarea, fenta,
// protejarea mingii, fără contact dur); mânuirea obiectelor (mingea, coarda, racheta, paleta, crosa); ambidextria;
// coordonarea ochi–mână; echilibrul în condiții mai grele (pe bancă doar la sală, cu profesorul); siguranța. Profesor: Iepu.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-indemanarea', titlu: 'Îndemânarea în acțiuni tot mai complexe, cu partener și adversar', icon: '🤹', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/elasticul/', programa: ['4-educatie-fizica-indemanarea'] };
export const CAPITOLE = ['Pornim', 'Coordonarea, tot mai grea', 'Cu partener și cu adversar', 'Obiecte, ambele mâini, echilibru', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const TREI = [
  ...randCuv([['t1', 'coordonarea'], ['t2', 'ambidextria'], ['t3', 'echilibrul']], 90, { m: 22, bg: '#fde68a' }),
  ...rand([['u1', '⚽', 'prinzi și pasezi'], ['u2', '🏸', 'lovești cu racheta'], ['u3', '🛡️', 'te ferești de adversar']], 240, { m: 70, cls: 'ingust' }),
];
const TREPTE = coloanaCuv([
  ['p1', 'de pe loc ➜ în mers ➜ în alergare'],
  ['p2', 'încet ➜ tot mai repede'],
  ['p3', 'o mișcare ➜ mai multe, legate'],
  ['p4', 'singur ➜ cu partener ➜ cu adversar'],
], 70, { m: 22, bg: '#bbf7d0' }, 70);
const BRATE = [ob('b1', '🔄', 'brațul drept: înainte', 200, 140, 90), ob('b2', '🔃', 'brațul stâng: înapoi', 424, 140, 90), et('b3', 'încet întâi, apoi mai repede', 312, 300, '#bfdbfe', 21)];
const PASA = [
  ob('a1', '🧒', 'eu', 110, 150, 80), ob('a2', '⚽', null, 312, 110, 50), ob('a3', '🏃', 'colegul aleargă', 514, 150, 80),
  et('a4', 'pasez puțin în fața lui', 312, 280, '#bbf7d0', 22),
];
const ADVERSAR = coloanaCuv([
  ['d1', '👀 îl urmăresc cu privirea'],
  ['d2', '↔️ fenta: arăt o parte, plec în cealaltă'],
  ['d3', '🛡️ țin corpul între minge și el'],
  ['d4', '🚫 fără împins, fără lovit'],
], 70, { m: 22, bg: '#bfdbfe' }, 72);
const OBIECTE = [
  ...rand([['o1', '🏀', 'mingea'], ['o2', '🪢', 'coarda'], ['o3', '🏸', 'racheta'], ['o4', '🏓', 'paleta'], ['o5', '🏑', 'crosa']], 120, { m: 60 }),
  et('o6', 'dribling: împing cu degetele, privesc înainte', 312, 270, '#fde68a', 20),
];
const AMBI = [ob('m1', '🤚', 'mâna stângă', 200, 130, 90), ob('m2', '✋', 'mâna dreaptă', 424, 130, 90), et('m3', 'mai multe repetări cu partea nedominantă', 312, 290, '#bbf7d0', 20)];
const OCHI = [
  ob('c1', '👀', 'privesc mingea până o lovesc', 140, 120, 80),
  ob('c2', '🔄', 'echilibrul după întoarceri', 330, 120, 80),
  ob('c3', '🪵', 'banca: doar la sală, cu profesorul', 520, 120, 80),
];
const SIGURANTA = coloanaCuv([
  ['g1', 'loc liber între perechi'],
  ['g2', 'nu arunc spre fața colegului'],
  ['g3', 'racheta și crosa: distanță de ceilalți'],
  ['g4', 'crosa jos, aproape de sol'],
], 70, { m: 22, bg: '#fecdd3' }, 72);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, iepurașul cel iute. Știi deja că îndemânarea înseamnă să faci mișcările precis, ușor și la momentul potrivit. Azi o folosim în acțiuni tot mai complicate, cu un partener și cu un adversar.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Tot mai complicate? Cum adică?' },
  { c: 'B', poza: 'arata', t: 'Adică legăm mai multe mișcări deodată. La clasa a treia prindeai mingea. Acum o prinzi din alergare, o driblezi și o pasezi unui coleg, în timp ce un adversar încearcă s-o ia.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Coordonarea înseamnă că părțile corpului lucrează împreună, în ordinea și în ritmul potrivit. O facem tot mai grea, pas cu pas: de pe loc, apoi în mers; încet, apoi repede; singur, apoi cu partener și cu adversar.', s: { obiecte: TREPTE } },
  { c: 'B', poza: 'arata', t: 'Ridică-te și încearcă, cu loc liber în jur: rotește brațul drept înainte și brațul stâng înapoi, în același timp. E greu, pentru că fiecare braț face altceva.', s: { obiecte: BRATE } },
  { c: 'C', poza: 'gandeste', t: 'Brațele mele vor să se rotească la fel!' },
  { c: 'B', poza: 'bucuros', t: 'E normal. După câteva încercări, creierul învață mișcarea nouă. Întâi corect și încet, apoi tot mai repede.' },
  { c: 'B', q: { text: 'Cum facem o mișcare de îndemânare tot mai grea?', var: ['de la simplu la complex', 'direct cea mai grea', 'doar foarte repede'], corect: 'de la simplu la complex', bine: 'Corect! Adăugăm câte ceva: mersul, viteza, partenerul, adversarul.', rau: 'Dacă începem cu cea mai grea, greșim mereu. Mergem pas cu pas, de la simplu la complex.' }, s: { obiecte: TREPTE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cu un partener, mișcările tale se potrivesc cu ale lui. La pasă, îl privești, îl strigi pe nume și trimiți mingea spre pieptul lui. Dacă el aleargă, pasezi puțin în fața lui, acolo unde va ajunge.', s: { obiecte: PASA } },
  { c: 'B', q: { text: 'Colegul tău aleargă. Unde trimiți pasa?', var: ['puțin în fața lui', 'exact unde e acum', 'în spatele lui'], corect: 'puțin în fața lui', bine: 'Bravo! Mingea și colegul se întâlnesc exact unde ajunge el.', rau: 'Până ajunge mingea, colegul s-a mutat. Pasăm puțin în fața lui.' }, s: { obiecte: PASA } },
  { c: 'B', poza: 'arata', t: 'Cu un adversar, îl urmărești cu privirea și îi ghicești intenția. Îl poți păcăli cu o fentă: arăți că pleci într-o parte și pleci în cealaltă. Iar mingea o protejezi, ținând corpul între ea și adversar.', s: { obiecte: ADVERSAR } },
  { c: 'B', poza: 'arata', t: 'Totul fără împins și fără lovit. Adversarul din joc e colegul tău, iar regulile ne țin pe toți în siguranță.', s: { obiecte: cu(ADVERSAR, 'd4', { lumina: true }) } },
  { c: 'B', q: { text: 'Arăți că pleci la dreapta și pleci la stânga. Cum se numește?', var: ['fentă', 'pasă', 'dribling'], corect: 'fentă', bine: 'Corect! Fenta îl păcălește pe adversar, fără să-l atingi.', rau: 'Pasa trimite mingea la coleg, driblingul o conduce. Păcăleala cu corpul se numește fentă.' }, s: { obiecte: cu(ADVERSAR, 'd2', { lumina: true }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Îndemânarea o folosim când mânuim obiecte: mingea, coarda, racheta, paleta sau crosa. La dribling, împingi mingea cu degetele, nu o lovești cu palma, și privești înainte, nu la minge.', s: { obiecte: OBIECTE } },
  { c: 'B', q: { text: 'La dribling, unde privești?', var: ['înainte, la colegi', 'mereu la minge', 'în tavan'], corect: 'înainte, la colegi', bine: 'Bravo! Mingea o simți cu degetele, iar ochii văd jocul.', rau: 'Dacă te uiți la minge, nu vezi colegii și adversarii. Privești înainte și simți mingea cu degetele.' }, s: { obiecte: OBIECTE } },
  { c: 'B', poza: 'arata', t: 'Ambidextria contează și mai mult acum: adversarul încearcă să te ducă spre partea ta slabă. De aceea exersăm driblingul și pasa cu ambele mâini și cu ambele picioare, mai mult cu partea nedominantă.', s: { obiecte: AMBI } },
  { c: 'B', poza: 'arata', t: 'Ochii conduc mișcarea: la lovirea cu racheta sau cu paleta, privești mingea până o atingi. Echilibrul îl lucrăm în condiții mai grele, după întoarceri sau pe banca de gimnastică. Pe bancă mergem doar la sală, cu profesorul alături.', s: { obiecte: OCHI } },
  { c: 'B', poza: 'arata', t: 'Siguranța: lași loc liber între perechi și nu arunci mingea spre fața colegului. Cu racheta și cu crosa păstrezi distanța față de ceilalți, iar crosa o ții jos, aproape de sol.', s: { obiecte: SIGURANTA } },
  { c: 'B', q: { text: 'Exersezi ambidextria. Cu ce parte faci mai multe repetări?', var: ['cu partea nedominantă', 'cu partea dominantă', 'nu contează'], corect: 'cu partea nedominantă', bine: 'Corect! Partea mai slabă are cel mai mult de învățat.', rau: 'Partea dominantă se descurcă deja. Lucrăm mai mult cu partea nedominantă, ca să se apropie de ea.' }, s: { obiecte: AMBI } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum devine îndemânarea tot mai bogată.', s: { obiecte: [], card: { titlu: '⭐ Îndemânarea', randuri: ['Pas cu pas: de la simplu la complex, întâi corect, apoi repede.', 'Cu partenerul: îl privesc, îl strig, pasez în fața lui.', 'Cu adversarul: îl urmăresc, fac fente, protejez mingea, fără împins.', 'Obiectele: mingea, coarda, racheta, paleta, crosa.', 'Ambele mâini și picioare; echilibru pe bancă doar la sală.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Îndemânarea crește de la simplu la complex. Pasăm în fața colegului care aleargă. Cu adversarul folosim fente, fără împins. Exersăm mai mult partea nedominantă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Îndemânarea este o calitate...', null, 'motrică', ['muzicală', 'de vorbire'], 'Calitățile motrice sunt viteza, forța, rezistența, mobilitatea și îndemânarea.'),
    e('Cu ce împingi mingea la dribling?', null, 'cu degetele', ['cu pumnul', 'cu palma întinsă, lovind'], 'Degetele simt mingea și o controlează.'),
    e('Păcăleala cu corpul în fața adversarului se numește...', null, 'fentă', ['pasă', 'aterizare'], 'Arăți o direcție și pleci în cealaltă: asta e fenta.'),
    e('Cum îți protejezi mingea de adversar?', null, 'țin corpul între minge și el', ['îl împing', 'țin mingea sus, spre el'], 'Corpul tău e scutul mingii, fără să-l atingi pe adversar.'),
    e('Ce obiect se ține jos, aproape de sol?', null, 'crosa', ['mingea de baschet', 'coarda'], 'Crosa ridicată sus poate lovi un coleg.'),
    e('Unde exersezi mersul pe banca de gimnastică?', null, 'la sală, cu profesorul', ['acasă, pe scaune', 'singur, în parc'], 'Echilibrul pe înălțime se lucrează doar la sală, cu profesorul alături.'),
    e('Colegul aleargă spre poartă. Pasa ta ajunge...', null, 'puțin în fața lui', ['în spatele lui', 'la picioarele tale'], 'Pasăm acolo unde va ajunge colegul.'),
  ];
}
