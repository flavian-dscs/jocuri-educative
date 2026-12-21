// Educație fizică, clasa a IV-a (varianta Aprofundată): viteza, calitate motrică, în situații tot mai grele. Reacția la
// semnale vizuale, auditive și tactile (lanțul semnal – creier – mușchi; reacția simplă și la alegere; starturi din
// poziții variate); execuția și repetiția în acțiuni complexe (prinde și pasează, dribling printre jaloane; întâi corect,
// apoi repede); deplasarea pe distanțe scurte și direcții variate (înainte, lateral, zigzag, suveică), după repere și cu
// parteneri de întrecere; schimbarea direcției în siguranță; viteza combinată cu forța, îndemânarea și rezistența; cum
// se antrenează (după încălzire, scurt, pauze, puține repetări). Capcane; aplicăm: parcursul de viteză. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-viteza-complet', baza: 'cl4-sport-viteza', titlu: 'Viteza: reacție, execuție, deplasare și viteza combinată cu alte calități', icon: '⚡', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-viteza'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const FETE = rand([['f1', '👀', 'de reacție'], ['f2', '👏', 'de execuție'], ['f3', '🏃', 'de deplasare']], 140, { m: 80 });
const LANT = [
  ...rand([['l1', '👀', 'semnalul'], ['l2', '🧠', 'creierul'], ['l3', '💪', 'mușchii']], 130, { m: 80 }),
  et('l4', 'timpul de reacție: de la semnal la prima mișcare', 312, 290, '#fde68a', 20),
];
const SEMNALE = [
  ob('s1', '👀', 'vizual: îl vezi', 110, 110, 80), ob('s2', '👂', 'auditiv: îl auzi', 312, 110, 80), ob('s3', '🤚', 'tactil: îl simți', 514, 110, 80),
  et('s4', 'stegulețul · fluierul · atingerea pe umăr', 312, 280, '#fde68a', 21),
];
const REACTII = [
  et('r1', 'reacția simplă', 170, 70, '#bfdbfe', 24), et('r2', 'un semnal, o mișcare știută', 170, 130, '#ffffff', 18),
  et('r3', 'reacția la alegere', 454, 70, '#fde68a', 24), et('r4', 'semnalul îți spune ce faci', 454, 130, '#ffffff', 18),
  ob('r5', '🏁', 'la fluier: start', 170, 260, 70), ob('r6', '🟩', 'verde: dreapta', 390, 260, 64), ob('r7', '🟥', 'roșu: stânga', 530, 260, 64),
];
const POZITII = [
  ob('p1', '🧘', 'din șezând', 110, 120, 80), ob('p2', '🛌', 'din culcat', 312, 120, 80), ob('p3', '↩️', 'cu spatele spre sosire', 514, 120, 80),
  et('p4', 'pornim la semnal, din poziții diferite', 312, 290, '#bfdbfe', 21),
];
const EXEC = [
  et('e1', 'execuție: o mișcare, foarte iute', 312, 50, '#fde68a', 22),
  et('e2', 'repetiție: aceeași mișcare, de multe ori', 312, 110, '#fde68a', 22),
  ...rand([['e3', '🤾', 'prinzi și pasezi'], ['e4', '⛹️', 'dribling printre jaloane'], ['e5', '🦶', 'pași mărunți pe loc']], 230, { m: 70, cls: 'ingust' }),
];
const DIRECTII = [
  ob('d1', '⬆️', 'înainte', 90, 100, 60), ob('d2', '↔️', 'lateral', 240, 100, 60), ob('d3', '〰️', 'în zigzag', 390, 100, 60), ob('d4', '🔁', 'suveica', 530, 100, 60),
  et('d5', 'distanțe scurte, de câteva zeci de metri', 312, 230, '#fde68a', 21),
  et('d6', 'repere: jaloane, linii · parteneri de întrecere', 312, 295, '#bfdbfe', 20),
];
const SCHIMBARE = coloanaCuv([['c1', '1. frânez cu pași mărunți'], ['c2', '2. cobor puțin, genunchii îndoiți'], ['c3', '3. împing în noua direcție']], 90, { m: 23, bg: '#bbf7d0' }, 72);
const COMBINATII = [
  ob('k1', '💪', 'viteză + forță: săritura, aruncarea', 110, 120, 76),
  ob('k2', '🤹', 'viteză + îndemânare: zigzag cu mingea', 312, 120, 76),
  ob('k3', '🔄', 'viteză + rezistență: ștafete repetate', 514, 120, 76),
];
const ANTRENAMENT = coloanaCuv([
  ['a1', 'după încălzire, cât suntem odihniți'],
  ['a2', 'efort scurt, de câteva secunde'],
  ['a3', 'pauză cu mers, până ne refacem'],
  ['a4', 'puține repetări, sub formă de joc'],
], 70, { m: 22, bg: '#bbf7d0' }, 66);
const CAPCANE = coloanaCuv([
  ['x1', 'pornesc înainte de semnal'],
  ['x2', 'mă uit la vecin, nu la semnal'],
  ['x3', 'mă răsucesc pe un picior la întoarcere'],
  ['x4', 'repede, dar greșit'],
  ['x5', 'multe alergări, fără pauză'],
  ['x6', 'fără loc de oprire, spre perete'],
], 45, { m: 21, bg: '#fecdd3' }, 54);
const PARCURS = (n) => [
  et('pc', 'Parcursul de viteză', 312, 30, '#ffffff', 22),
  ...coloanaCuv([
    ['q1', '1. start din șezând, la atingerea pe umăr'],
    ['q2', '2. alergare înainte până la jalon'],
    ['q3', '3. zigzag printre jaloane, cu mingea'],
    ['q4', '4. suveica: până la linie și înapoi'],
    ['q5', '5. sprint scurt până la sosire'],
  ].slice(0, n), 85, { m: 20, bg: '#fde68a' }, 54),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, cel mai iute iepuraș! Știi deja cele trei fețe ale vitezei. Azi le folosim în situații tot mai grele și aflăm cum se combină viteza cu forța, îndemânarea și rezistența.', s: { obiecte: FETE } },
  { c: 'C', poza: 'gandeste', t: 'Dar la ce-mi folosește viteza, în afară de alergări?' },
  { c: 'B', poza: 'arata', t: 'Peste tot! Prinzi o minge care vine spre tine, te ferești la Ratele și vânătorii, ajungi primul la minge în jocuri. Și în viață: oprești la timp bicicleta când apare ceva în față.' },
  { c: 'B', q: { text: 'Ce față a vitezei măsoară testul riglei?', var: ['viteza de reacție', 'viteza de deplasare', 'viteza de repetiție'], corect: 'viteza de reacție', bine: 'Corect! Rigla arată cât de repede răspunzi la semnal.', rau: 'La testul riglei prinzi rigla imediat ce cade. Măsori viteza de reacție.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Viteza este o calitate motrică: capacitatea de a face mișcări cât mai repede. Viteza de reacție e timpul dintre semnal și prima mișcare. Simțurile primesc semnalul, creierul îl înțelege și trimite comanda mușchilor.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'Semnalele pot fi vizuale, pe care le vezi: un steguleț, un cartonaș. Auditive, pe care le auzi: fluierul, o bătaie din palme. Și tactile, pe care le simți: atingerea pe umăr a partenerului.', s: { obiecte: SEMNALE } },
  { c: 'B', q: { text: 'Partenerul te atinge pe umăr și pornești. Ce semnal a fost?', var: ['tactil', 'vizual', 'auditiv'], corect: 'tactil', bine: 'Corect! Atingerea o simți prin piele: e un semnal tactil.', rau: 'Atingerea nu o vezi și nu o auzi, o simți. E un semnal tactil.' }, s: { obiecte: cu(SEMNALE, 's3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La reacția simplă știm dinainte ce facem: la fluier, pornim. La reacția la alegere, semnalul ne spune ce facem: la verde fugim spre dreapta, la roșu spre stânga. Reacția la alegere e mai lentă, pentru că mai întâi alegem.', s: { obiecte: REACTII } },
  { c: 'B', poza: 'arata', t: 'Pornim și din poziții diferite: din șezând, din culcat sau cu spatele spre direcția de alergare. La semnal ne ridicăm sau ne întoarcem cât mai iute și fugim.', s: { obiecte: POZITII } },
  { c: 'B', poza: 'arata', t: 'Viteza de execuție înseamnă o mișcare foarte iute, dar corectă. Viteza de repetiție înseamnă aceeași mișcare, repetată cât mai des, într-un timp scurt. La clasa a patra le folosim în acțiuni complexe: prinzi și pasezi imediat, sau driblezi printre jaloane.', s: { obiecte: EXEC } },
  { c: 'B', q: { text: 'Pași mărunți pe loc, cât mai mulți în zece secunde. Ce antrenezi?', var: ['viteza de repetiție', 'viteza de reacție', 'forța'], corect: 'viteza de repetiție', bine: 'Bravo! Aceeași mișcare, repetată cât mai des.', rau: 'Nu e niciun semnal de așteptat. Repeți aceeași mișcare cât mai des: e viteza de repetiție.' }, s: { obiecte: cu(EXEC, 'e5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Viteza de deplasare o lucrăm pe distanțe scurte și pe direcții variate: înainte, lateral, în zigzag sau la suveică, adică până la o linie și înapoi. Ne ajută reperele, ca jaloanele și liniile, și partenerii de întrecere.', s: { obiecte: DIRECTII } },
  { c: 'B', poza: 'arata', t: 'Când schimbi direcția, frânezi cu pași mărunți, cobori puțin, cu genunchii îndoiți, apoi împingi în noua direcție. La suveică atingi linia cu piciorul sau cu mâna și pleci înapoi.', s: { obiecte: SCHIMBARE } },
  { c: 'B', poza: 'arata', t: 'Viteza se combină cu celelalte calități. Cu forța, la sărituri și aruncări făcute exploziv. Cu îndemânarea, la zigzagul cu mingea. Cu rezistența, când repeți mai multe alergări scurte, ca la ștafete.', s: { obiecte: COMBINATII } },
  { c: 'B', q: { text: 'O săritură în lungime, cu elan, combină viteza cu...', var: ['forța', 'îndemânarea', 'mobilitatea'], corect: 'forța', bine: 'Corect! Elanul aduce viteza, iar bătaia puternică aduce forța.', rau: 'La săritură împingi puternic din picior, după o alergare rapidă. Viteza se combină cu forța.' }, s: { obiecte: cu(COMBINATII, 'k1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cum antrenăm viteza? După încălzire, cât suntem încă odihniți. Efortul e scurt, de câteva secunde, urmat de o pauză cu mers. Facem puține repetări, de preferat sub formă de joc.', s: { obiecte: ANTRENAMENT } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Ridică-te și încearcă, cu un adult, în cameră. Stai pe loc, cu genunchii ușor îndoiți. Adultul ridică un cartonaș verde sau roșu. La verde faci un pas lateral spre dreapta, la roșu spre stânga.', s: { obiecte: [ob('v', '🟩', 'dreapta', 200, 130, 90), ob('r', '🟥', 'stânga', 424, 130, 90)] } },
  { c: 'C', poza: 'bucuros', t: 'Am încurcat o dată culorile, dar apoi am fost tot mai iute!' },
  { c: 'B', poza: 'bucuros', t: 'Așa se antrenează reacția la alegere: creierul învață să aleagă tot mai repede. Acum închide ochii. Adultul te atinge ușor pe umăr, iar tu bați din palme imediat. Asta e reacția la un semnal tactil.' },
  { c: 'B', q: { text: 'Ai făcut 18 pași mărunți pe loc în 10 secunde. După o lună, 23. Cu câți pași mai mulți?', rostit: 'Ai făcut optsprezece pași mărunți pe loc în zece secunde. După o lună, douăzeci și trei. Cu câți pași mai mulți?', var: [5, 41, 3], corect: 5, bine: 'Bravo! Douăzeci și trei minus optsprezece fac cinci pași în plus.', rau: 'Scădem: douăzeci și trei minus optsprezece fac cinci.' } },
  { c: 'B', poza: 'arata', t: 'La școală, suveica se face de exemplu între două linii aflate la zece metri. Alergi până la linia din față, o atingi și te întorci. Asta e o tură.', s: { obiecte: [ob('l1', '🏁', 'start', 110, 160, 70), ob('l2', '➖', 'linia la 10 m', 514, 160, 70)], creta: ['o tură: 10 m dus + 10 m întors'], cretaY: 300 } },
  { c: 'B', q: { text: 'Liniile sunt la 10 m. Faci 3 ture de suveică, dus și întors. Câți metri alergi?', rostit: 'Liniile sunt la zece metri. Faci trei ture de suveică, dus și întors. Câți metri alergi?', var: [60, 30, 13], corect: 60, bine: 'Corect! O tură are douăzeci de metri, iar trei ture fac șaizeci.', rau: 'Dus și întors fac douăzeci de metri. Douăzeci ori trei fac șaizeci de metri.' } },
  { c: 'C', poza: 'gandeste', t: 'La suveică mă răsucesc repede pe un picior, ca să câștig timp.' },
  { c: 'B', poza: 'arata', t: 'Așa poți răsuci genunchiul sau glezna. Frânează cu pași mărunți, coboară puțin și împinge înapoi. Pierzi o clipă, dar câștigi siguranță și echilibru.', s: { obiecte: SCHIMBARE, creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele vitezei. Prima: pornim înainte de semnal, ghicindu-l. A doua: ne uităm la vecin, nu la semnal, și pornim după el.', s: { obiecte: cu(CAPCANE, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pornești înainte de fluier, ca să câștigi. Ce se întâmplă?', var: ['e start greșit, se reia', 'ai câștigat', 'e reacție foarte bună'], corect: 'e start greșit, se reia', bine: 'Corect! Pornirea înainte de semnal nu e reacție, e ghicit. Plecarea se reia.', rau: 'Viteza de reacție începe de la semnal. Dacă pornești înainte, e start greșit și se reia.' } },
  { c: 'B', poza: 'arata', t: 'A treia: ne răsucim pe un picior la întoarcere. A patra: facem repede, dar greșit, de exemplu scăpăm mingea la dribling. Încetinim puțin, până mișcarea iese corect.', s: { obiecte: cu(CAPCANE, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A cincea: multe alergări, fără pauză. Obosiți, nu mai suntem rapizi, iar exercițiul nu mai antrenează viteza. A șasea: alergăm spre un perete sau fără loc de oprire după sosire.', s: { obiecte: cu(CAPCANE, ['x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ai făcut multe sprinturi și abia mai respiri. Ce faci?', var: ['pauză cu mers, până mă refac', 'încă un sprint', 'mă trântesc pe jos'], corect: 'pauză cu mers, până mă refac', bine: 'Bravo! Viteza se antrenează odihnit. Pauza cu mers te reface.', rau: 'Obosit nu mai alergi repede. Faci o pauză cu mers, iar dacă te doare ceva, spui profesorului.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm! La ora de sport, profesorul a pregătit un parcurs de viteză. Îl citim pas cu pas.', s: { obiecte: PARCURS(5) } },
  { c: 'B', q: { text: 'La primul pas pornești la atingerea pe umăr. Ce reacție antrenezi?', var: ['la un semnal tactil', 'la un semnal vizual', 'la un semnal auditiv'], corect: 'la un semnal tactil', bine: 'Corect! Atingerea o simți: semnalul e tactil.', rau: 'Atingerea pe umăr nu o vezi și nu o auzi. E un semnal tactil.' }, s: { obiecte: cu(PARCURS(5), 'q1', { lumina: true }) } },
  { c: 'B', q: { text: 'La zigzagul printre jaloane, cu mingea, viteza se combină cu...', var: ['îndemânarea', 'rezistența', 'forța'], corect: 'îndemânarea', bine: 'Bravo! Controlul mingii printre jaloane cere îndemânare.', rau: 'Mingea și ocolirea jaloanelor cer îndemânare. Viteza se combină cu îndemânarea.' }, s: { obiecte: cu(PARCURS(5), 'q3', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă facem parcursul de zece ori la rând?' },
  { c: 'B', poza: 'arata', t: 'Atunci ar lucra mai mult rezistența decât viteza. De aceea îl facem de câteva ori, cu pauze, imediat după încălzire. Iar după sosire avem loc liber de oprire.', s: { obiecte: PARCURS(5) } },
  { c: 'B', poza: 'bucuros', t: 'Și jocul Ratele și vânătorii folosește tot: vezi mingea, alegi încotro te ferești și fugi iute, schimbând direcția. Viteza, îndemânarea și atenția, toate deodată!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum folosim și cum antrenăm viteza.', s: { obiecte: [], card: { titlu: '⭐ Viteza', randuri: ['Reacția: la semnale vizuale, auditive, tactile; simplă sau la alegere.', 'Pornim din poziții diferite: șezând, culcat, cu spatele.', 'Execuția și repetiția: întâi corect, apoi tot mai repede.', 'Deplasarea: direcții variate, repere, parteneri; întoarcerea cu pași mărunți.', 'Viteza se combină cu forța, îndemânarea și rezistența.', 'După încălzire, efort scurt, pauze, loc de oprire.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Semnalele pot fi vizuale, auditive sau tactile. Mișcările le facem întâi corect, apoi repede. Schimbăm direcția cu pași mărunți. Viteza se combină cu forța, îndemânarea și rezistența.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('O bătaie din palme este un semnal...', null, 'auditiv', ['vizual', 'tactil'], 'Bătaia din palme o auzim.'),
    b('🚩 Profesorul coboară stegulețul. Semnalul este...', 'Profesorul coboară stegulețul. Ce fel de semnal este?', 'vizual', ['auditiv', 'tactil'], 'Stegulețul îl vedem cu ochii.'),
    b('Alergarea până la o linie și înapoi se numește...', null, 'suveică', ['zigzag', 'ștafetă'], 'La suveică alergăm până la o linie și ne întoarcem.'),
    // mediu
    e('La verde fugi la dreapta, la roșu la stânga. Ce reacție este?', null, 'la alegere', ['simplă'], 'Semnalul îți spune ce faci, deci alegi: e reacția la alegere.'),
    e('Cum frânezi înainte de o întoarcere?', null, 'cu pași mărunți, genunchii îndoiți', ['pe un singur picior', 'brusc, cu picioarele drepte'], 'Pașii mărunți și genunchii îndoiți te țin în echilibru.'),
    e('Prinzi mingea și o pasezi imediat. Ce viteză folosești?', null, 'de execuție', ['de deplasare', 'de reacție la fluier'], 'O acțiune făcută cât mai iute, corect, arată viteza de execuție.'),
    e('Mai multe alergări scurte, ca la ștafete, combină viteza cu...', null, 'rezistența', ['forța', 'mobilitatea'], 'Când repetăm alergările rapide, lucrează și rezistența.'),
    // de gândire
    e('Liniile sunt la 15 m. Faci 2 ture de suveică, dus și întors. Câți metri alergi?', 'Liniile sunt la cincisprezece metri. Faci două ture de suveică, dus și întors. Câți metri alergi?', 60, [30, 17], 'O tură înseamnă dus și întors: cincisprezece plus cincisprezece. Apoi înmulțim cu două ture.'),
    e('Elena scapă mereu mingea la driblingul rapid. Ce îi spui?', null, 'să încetinească până iese corect', ['să alerge și mai repede', 'să renunțe la minge'], 'Întâi mișcarea corectă, apoi viteza.'),
  ];
}
