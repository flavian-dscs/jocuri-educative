// Opționalul Ora de fotbal, clasa a IV-a: lovirea mingii. Recapitularea suprafețelor de lovire (interiorul labei
// piciorului – latul, șiretul plin, exteriorul, vârful) și noutatea clasei: lovirea mingii cu genunchiul, pentru
// mingea care vine din aer. Poziția piciorului de sprijin, echilibrul, privirea pe minge, exersarea în siguranță.
// Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-fotbal-lovirea-genunchi', titlu: 'Lovirea mingii cu genunchiul și celelalte suprafețe', icon: '🦵', clasa: 4, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-ora-de-fotbal-lovirea-genunchi'] };
export const CAPITOLE = ['Pornim', 'Patru suprafețe', 'Lovirea cu genunchiul', 'Exersăm în siguranță', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['la', '🦶', 'latul'], ['si', '👟', 'șiretul plin'], ['ex', '↪️', 'exteriorul'], ['va', '👉', 'vârful'], ['ge', '🦵', 'genunchiul']], 170, { m: 70 });
const SUPRAFETE = [
  et('la', '🦶 LATUL (interiorul labei): pasa scurtă, precisă', 312, 70, '#bbf7d0', 20),
  et('si', '👟 ȘIRETUL PLIN: șutul puternic, vârful întins', 312, 150, '#bfdbfe', 20),
  et('ex', '↪️ EXTERIORUL: pasa în lateral, din mers', 312, 230, '#fde68a', 20),
  et('va', '👉 VÂRFUL: rar, când trebuie să ajung primul', 312, 310, '#fecaca', 20),
];
const SPRIJIN = [
  ob('sp', '🦶', 'piciorul de sprijin: lângă minge', 170, 170, 80),
  ob('mi', '⚽', '', 312, 190, 50),
  ob('ti', '🥅', 'vârful lui arată ținta', 470, 170, 90),
  et('ok', 'glezna fixă · privirea pe minge', 312, 320, '#e5e7eb', 21),
];
const GENUNCHI = [
  ob('mi', '⚽', 'mingea vine din aer', 470, 70, 50),
  ob('co', '🦵', 'genunchiul îndoit, ridicat', 312, 190, 110),
  et('g1', 'coapsa aproape orizontală', 130, 120, '#bfdbfe', 19),
  et('g2', 'piciorul de sprijin ușor îndoit', 130, 200, '#bfdbfe', 19),
  et('g3', 'brațele lateral, pentru echilibru', 130, 280, '#bfdbfe', 19),
  et('g4', 'lovesc cu partea de sus a genunchiului', 470, 320, '#bbf7d0', 19),
];
const PASI_EX = coloanaCuv([['p1', '1. arunc mingea cu mâinile, ușor'], ['p2', '2. o lovesc o dată cu genunchiul'], ['p3', '3. o prind înapoi în mâini'], ['p4', '4. apoi: genunchiul drept, apoi stângul']], 90, { m: 24, bg: '#bbf7d0' }, 72);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Mingea de fotbal o putem lovi cu mai multe părți ale piciorului. Azi le recapitulăm și învățăm una nouă: lovirea mingii cu genunchiul.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Fiecare suprafață are rostul ei. Un jucător bun alege suprafața potrivită: pentru o pasă scurtă, pentru un șut puternic sau pentru o minge care vine prin aer.' },

  // Patru suprafețe
  { cap: 1, c: 'B', poza: 'arata', t: 'Cu latul, adică interiorul labei piciorului, dăm pase scurte și precise. Cu șiretul plin, adică partea de sus a labei, cu vârful întins în jos, dăm șuturi puternice.', s: { obiecte: cu(SUPRAFETE, ['la', 'si'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu exteriorul labei piciorului trimitem mingea în lateral, chiar din alergare. Cu vârful lovim rar, când trebuie să atingem mingea repede, înaintea adversarului, pentru că lovitura cu vârful e puțin precisă.', s: { obiecte: cu(SUPRAFETE, ['ex', 'va'], { lumina: true }) } },
  { c: 'B', q: { text: 'Vrei să dai o pasă scurtă și precisă unui coleg. Ce suprafață folosești?', var: ['latul', 'vârful', 'genunchiul'], corect: 'latul', bine: 'Corect! Latul are cea mai mare suprafață de contact, deci pasa e precisă.', rau: 'Pentru pasa scurtă și precisă folosim latul, adică interiorul labei piciorului.' } },
  { c: 'B', poza: 'arata', t: 'La toate loviturile de pe sol, piciorul de sprijin stă lângă minge, iar vârful lui arată spre țintă. Glezna piciorului care lovește e fixă, iar privirea e pe minge în clipa loviturii.', s: { obiecte: SPRIJIN } },
  { c: 'B', q: { text: 'Unde stă piciorul de sprijin la o pasă cu latul?', var: ['lângă minge, cu vârful spre țintă', 'departe, în spatele mingii', 'pe minge'], corect: 'lângă minge, cu vârful spre țintă', bine: 'Bravo! Așa mingea pleacă exact unde vrem.', rau: 'Piciorul de sprijin stă lângă minge, iar vârful lui arată spre țintă.' } },

  // Lovirea cu genunchiul
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori mingea vine din aer și coboară la înălțimea genunchiului. Atunci o putem lovi cu genunchiul, ca s-o ținem în joc sau s-o trimitem spre un coleg.', s: { obiecte: cu(GENUNCHI, 'mi', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cum facem: stăm pe piciorul de sprijin, ușor îndoit, cu brațele lateral pentru echilibru. Ridicăm celălalt genunchi îndoit, până când coapsa e aproape orizontală. Lovim mingea cu partea de sus a genunchiului.', s: { obiecte: cu(GENUNCHI, ['g1', 'g2', 'g3', 'g4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Privim mingea până o atingem. Dacă ridicăm genunchiul puțin, mingea sare în sus, aproape de noi. Dacă îl împingem mai mult înainte, mingea pleacă mai departe, spre coleg.' },
  { c: 'B', q: { text: 'Cu ce parte lovim mingea la lovirea cu genunchiul?', var: ['cu partea de sus a genunchiului', 'cu spatele genunchiului', 'cu tibia'], corect: 'cu partea de sus a genunchiului', bine: 'Corect! Acolo suprafața e tare și dreaptă, iar mingea sare bine.', rau: 'Lovim cu partea de sus a genunchiului, când coapsa e aproape orizontală.' } },
  { c: 'C', poza: 'gandeste', t: 'Și brațele de ce stau întinse lateral?' },
  { c: 'B', poza: 'bucuros', t: 'Ca să nu ne pierdem echilibrul! Stăm într-un singur picior, iar brațele ne ajută să rămânem drepți. Dar mingea nu o atingem cu mâna.' },
  { c: 'B', q: { text: 'Mingea coboară din aer la înălțimea genunchiului. Ce poți folosi?', var: ['genunchiul', 'vârful, cu putere', 'călcâiul'], corect: 'genunchiul', bine: 'Bravo! Genunchiul e potrivit pentru mingea venită din aer la acea înălțime.', rau: 'Mingea care coboară la înălțimea genunchiului o putem lovi chiar cu genunchiul.' } },

  // Exersăm în siguranță
  { cap: 3, c: 'B', poza: 'arata', t: 'Exersăm întâi singuri: aruncăm ușor mingea cu mâinile, o lovim o dată cu genunchiul și o prindem înapoi. Apoi încercăm cu genunchiul drept și cu cel stâng. Abia apoi încercăm două atingeri la rând.', s: { obiecte: PASI_EX } },
  { c: 'B', poza: 'arata', t: 'Lăsăm loc liber în jurul nostru, ca să nu lovim un coleg. În joc, nu ridicăm genunchiul când un adversar se apleacă cu capul spre minge: ne putem lovi și ne poate durea. Acesta ar fi joc periculos.' },
  { c: 'B', q: { text: 'Un adversar se apleacă cu capul spre minge, chiar în fața ta. Ce faci?', var: ['nu ridic genunchiul', 'ridic genunchiul repede', 'închid ochii și lovesc'], corect: 'nu ridic genunchiul', bine: 'Corect! Siguranța colegilor e mai importantă decât mingea.', rau: 'Dacă ridici genunchiul, îl poți lovi. Acesta e joc periculos. Lași genunchiul jos.' } },
  { c: 'B', q: { text: 'Cum începi să exersezi lovirea cu genunchiul?', var: ['arunc mingea cu mâinile, o lovesc o dată, o prind', 'încerc direct zece atingeri la rând', 'cer cuiva să șuteze tare spre mine'], corect: 'arunc mingea cu mâinile, o lovesc o dată, o prind', bine: 'Bravo! Pas cu pas, de la ușor la greu.', rau: 'Începem ușor: aruncăm mingea, o lovim o singură dată cu genunchiul și o prindem.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte suprafețele de lovire.', s: { obiecte: [], card: { titlu: '⭐ Cu ce lovesc mingea', randuri: ['Latul: pase scurte, precise', 'Șiretul plin: șut puternic, vârful întins', 'Exteriorul: în lateral; vârful: rar', 'Genunchiul: mingea din aer, coapsa orizontală', 'Sprijin lângă minge, privirea pe minge'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Latul: pase precise. Șiretul plin: șut puternic. Exteriorul: în lateral. Vârful: rar. Genunchiul: pentru mingea venită din aer, cu coapsa aproape orizontală.' });
  return [
    e('Șutul puternic îl dăm cu...', null, 'șiretul plin', ['călcâiul', 'genunchiul', 'latul, încet']),
    e('La lovirea cu genunchiul, coapsa este...', null, 'aproape orizontală', ['lipită de sol', 'întinsă în spate']),
    e('Brațele lateral ne ajută la...', null, 'echilibru', ['lovirea mingii', 'prinderea mingii']),
    e('🦶 Interiorul labei piciorului se mai numește...', 'Cum se mai numește interiorul labei piciorului?', 'latul', ['șiretul', 'vârful', 'călcâiul']),
    e('Cu vârful lovim mingea...', null, 'rar, când trebuie să ajungem primii', ['la toate pasele', 'doar la portar']),
    e('Piciorul de sprijin stă...', null, 'lângă minge', ['pe minge', 'în aer', 'la un metru în spate']),
  ];
}
