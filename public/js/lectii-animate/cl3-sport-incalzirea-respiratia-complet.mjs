// Educație fizică, clasa a III-a (varianta Completă): de ce ne încălzim (inima, plămânii, mușchii, încheieturile);
// pregătirea organismului pentru efort: încălzirea generală (mers și alergare, exerciții pe segmente, de sus în jos)
// și încălzirea specifică; creșterea treptată a efortului; respirația pe nas, respirația cu burta, expirăm la partea
// grea și nu ne ținem respirația; ritmul respirației la alergare și proba vorbirii; capcane (pornirea în viteză,
// mișcările bruște, încălzirea prea grea, junghiul, amețeala); aplicăm: planificăm încălzirea pentru un joc cu mingea
// și revenirea organismului după efort, cu întinderi ținute liniștit. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-incalzirea-respiratia-complet', baza: 'cl3-sport-incalzirea-respiratia', titlu: 'Încălzirea și respirația în efort', icon: '🔥', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-incalzirea-respiratia'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const PLASTILINA = [
  { k: 'pr', e: '🧊', l: 'rece: se rupe', m: 80, x: 170, y: 130 },
  { k: 'pc', e: '🔥', l: 'caldă: se întinde', m: 80, x: 454, y: 130 },
  et('pt', 'Mușchii încălziți se întind ușor.', 312, 300, '#fef9c3', 24),
];
const CORP = rand([['o1', '❤️', 'inima: mai repede'], ['o2', '🫁', 'plămânii: mai adânc'], ['o3', '💪', 'mușchii: mai calzi'], ['o4', '🦵', 'încheieturile: mai mobile']], 140, { m: 70 });
const PARTI = [
  et('pt0', 'Pregătirea organismului pentru efort', 312, 50, '#ffffff', 22),
  ...coloanaCuv([['i1', '1. mers și alergare ușoară'], ['i2', '2. exerciții de sus în jos'], ['i3', '3. exerciții ca cele care urmează']], 140, { m: 24, bg: '#fde68a' }, 80),
];
const SEGM = coloanaCuv([
  ['s1', 'capul: înclinări lente'],
  ['s2', 'umerii: rotări înainte și înapoi'],
  ['s3', 'brațele: rotări și balansări'],
  ['s4', 'trunchiul: aplecări și răsuciri'],
  ['s5', 'picioarele: fandări, genuflexiuni, glezne'],
], 60, { m: 21, bg: '#bfdbfe' }, 70);
const GEN_SPEC = [
  et('g1', 'încălzirea generală', 170, 70, '#bfdbfe', 24),
  et('g2', 'bună pentru orice sport', 170, 140, '#ffffff', 19),
  et('g3', 'părțile 1 și 2', 170, 200, '#ffffff', 19),
  et('g4', 'încălzirea specifică', 454, 70, '#fde68a', 24),
  et('g5', 'seamănă cu ce urmează', 454, 140, '#ffffff', 19),
  et('g6', 'partea 3', 454, 200, '#ffffff', 19),
  et('g7', 'de la lent la repede, de la ușor la greu', 312, 320, '#bbf7d0', 21),
];
const NAS = [
  { k: 'n1', e: '👃', l: 'nasul încălzește și curăță aerul', m: 80, x: 170, y: 130 },
  { k: 'n2', e: '🫁', l: 'aerul ajunge în plămâni', m: 80, x: 454, y: 130 },
  et('n3', 'inspirăm: aerul intră · expirăm: aerul iese', 312, 300, '#fef9c3', 21),
];
const BURTA = [
  { k: 'b1', e: '🎈', l: 'inspir pe nas: burta se umflă', m: 80, x: 170, y: 130 },
  { k: 'b2', e: '🫗', l: 'expir încet pe gură: burta coboară', m: 80, x: 454, y: 130 },
];
const GREU = [
  et('r1', 'urcăm trunchiul: partea grea', 170, 110, '#fecdd3'),
  et('r2', 'EXPIRĂM', 170, 190, '#ffffff', 28),
  et('r3', 'coborâm încet: partea ușoară', 454, 110, '#bbf7d0'),
  et('r4', 'INSPIRĂM', 454, 190, '#ffffff', 28),
  et('r5', 'nu ne ținem respirația', 312, 310, '#fef9c3', 24),
];
const BRATE = [{ k: 'om', e: '🙆', m: 110, x: 312, y: 110 }];
const ALERG = [{ k: 'om', e: '🏃', m: 110, x: 312, y: 110 }];
const CAPCANE = coloanaCuv([
  ['c1', 'pornim direct în viteză'],
  ['c2', 'mișcări bruște, smucite'],
  ['c3', 'încălzire prea grea'],
  ['c4', 'ne ținem respirația'],
], 70, { m: 22, bg: '#fecdd3' }, 80);
const PLAN = (n) => [
  et('pl', 'Încălzire pentru jocul cu mingea', 312, 40, '#ffffff', 22),
  ...coloanaCuv([['a1', 'alergare ușoară, variante de mers'], ['a2', 'exerciții de la cap la glezne'], ['a3', 'pase ușoare în perechi']].slice(0, n), 120, { m: 22, bg: '#fde68a' }, 80),
];
const REVENIRE = coloanaCuv([['v1', 'alergare ușoară, apoi mers'], ['v2', 'respirații adânci, expirație lungă'], ['v3', 'întinderi ținute liniștit, până la 10']], 100, { m: 22, bg: '#bfdbfe' }, 90);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja că încălzirea are trei părți. Azi aflăm de ce ne încălzim, ce exerciții alegem pentru fiecare parte a corpului și cum respirăm corect în efort.' },
  { c: 'C', poza: 'gandeste', t: 'De ce nu începem direct cu jocul? Ar fi mai distractiv!' },
  { c: 'B', poza: 'arata', t: 'Gândește-te la plastilină. Rece, se rupe când o tragi. Încălzită în palme, se întinde ușor. Mușchii noștri seamănă puțin cu ea.', s: { obiecte: PLASTILINA } },
  { c: 'B', poza: 'arata', t: 'Încălzirea pregătește tot corpul. Inima bate mai repede, respirăm mai adânc, mușchii se încălzesc, iar încheieturile se mișcă mai ușor. Așa ne ferim de întinderi și de alte accidentări.', s: { obiecte: CORP } },
  { c: 'B', q: { text: 'La ce ne ajută încălzirea?', var: ['ne ferim de accidentări', 'obosim mai repede', 'trece timpul'], corect: 'ne ferim de accidentări', bine: 'Corect! Mușchii calzi și încheieturile pregătite se lovesc și se întind mult mai greu.', rau: 'Încălzirea pregătește inima, mușchii și încheieturile. Așa ne ferim de accidentări.' }, s: { obiecte: CORP } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'La ora de sport, încălzirea se numește pregătirea organismului pentru efort. Are trei părți, mereu în aceeași ordine. Prima parte: câteva minute de mers și alergare ușoară, în variante, pe vârfuri sau cu genunchii sus.', s: { obiecte: cu(PARTI, 'i1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua parte: exerciții pentru fiecare segment al corpului, de sus în jos. Pentru cap facem înclinări lente, iar pentru umeri, rotări înainte și înapoi.', s: { obiecte: cu(SEGM, ['s1', 's2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pentru brațe: rotări și balansări. Pentru trunchi: aplecări și răsuciri. Pentru picioare: fandări ușoare, genuflexiuni și rotări din glezne.', s: { obiecte: cu(SEGM, ['s3', 's4', 's5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce exerciții potrivim pentru trunchi?', var: ['aplecări și răsuciri', 'rotări din glezne', 'înclinări ale capului'], corect: 'aplecări și răsuciri', bine: 'Bravo! Trunchiul se apleacă și se răsucește, așa că îl pregătim exact cu aceste mișcări.', rau: 'Gleznele și capul au exercițiile lor. Pentru trunchi facem aplecări și răsuciri.' }, s: { obiecte: SEGM } },
  { c: 'B', poza: 'arata', t: 'Primele două părți formează încălzirea generală, bună pentru orice sport. A treia parte se numește încălzirea specifică: exercițiile ei seamănă cu ce urmează în lecție.', s: { obiecte: GEN_SPEC.slice(0, 6) } },
  { c: 'B', q: { text: 'Urmează aruncarea mingii de oină. Ce facem în încălzirea specifică?', var: ['aruncări scurte, ușoare', 'un sprint lung', 'multe genuflexiuni'], corect: 'aruncări scurte, ușoare', bine: 'Corect! Brațul și umărul se pregătesc chiar pentru mișcarea de aruncare.', rau: 'Încălzirea specifică seamănă cu ce urmează. Pentru aruncare facem aruncări scurte și ușoare.' } },
  { c: 'B', poza: 'arata', t: 'Efortul crește treptat: de la lent la repede, de la ușor la greu. Încălzirea durează cam zece minute, iar pe frig puțin mai mult. La final ne e cald, dar nu suntem obosiți.', s: { obiecte: GEN_SPEC } },
  { c: 'B', poza: 'arata', t: 'Acum respirația. Când inspirăm, aerul intră în plămâni, iar când expirăm, aerul iese. Pe nas, aerul se încălzește și se curăță de praf înainte să ajungă în plămâni.', s: { obiecte: NAS } },
  { c: 'B', poza: 'arata', t: 'Încearcă respirația cu burta. Pune o palmă pe burtă. Când inspiri pe nas, burta se umflă ca un balon. Când expiri încet pe gură, burta coboară.', s: { obiecte: BURTA } },
  { c: 'B', poza: 'arata', t: 'Regula de aur: în efort nu ne ținem respirația. La partea grea a exercițiului expirăm, iar la partea ușoară inspirăm. De exemplu, când ne ridicăm trunchiul din culcat, expirăm.', s: { obiecte: GREU } },
  { c: 'B', q: { text: 'Coborâm încet trunchiul înapoi pe saltea. Ce facem?', var: ['inspirăm', 'expirăm', 'ne ținem respirația'], corect: 'inspirăm', bine: 'Bravo! Coborârea e partea ușoară, iar pieptul se deschide. Atunci inspirăm.', rau: 'Expirăm la partea grea, când urcăm. La coborâre, partea ușoară, inspirăm.' }, s: { obiecte: GREU } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să exersăm împreună trei respirații cu brațele. Pe inspirație, brațele urcă lateral și sus, în patru timpi. Pe expirație, coboară încet, tot în patru timpi.', s: { obiecte: BRATE, creta: ['inspir: 1, 2, 3, 4 – brațele urcă', 'expir: 1, 2, 3, 4 – brațele coboară'], cretaY: 260 } },
  { c: 'C', poza: 'gandeste', t: 'Am ridicat brațele și am dat aerul afară. Așa e bine?' },
  { c: 'B', poza: 'arata', t: 'Aproape! Când brațele urcă, pieptul se deschide, deci atunci inspirăm. Aerul îl dăm afară când brațele coboară. Mai încearcă o dată, încet.' },
  { c: 'B', poza: 'arata', t: 'La alergarea ușoară, inspirăm pe trei pași și expirăm pe trei pași. Când alergăm mai repede, pe doi pași. Iar proba vorbirii ne ajută: dacă poți spune o propoziție scurtă în timp ce alergi, ritmul e bun.', s: { obiecte: ALERG, creta: ['ușor: inspir 3 pași, expir 3 pași', 'mai repede: inspir 2 pași, expir 2 pași'], cretaY: 260 } },
  { c: 'B', q: { text: 'Alergi și nu mai poți spune nicio propoziție. Ce faci?', var: ['încetinesc', 'grăbesc pasul', 'mă opresc brusc'], corect: 'încetinesc', bine: 'Corect! Încetinești până poți vorbi din nou. Așa alergi mai mult și mai sigur.', rau: 'Dacă nu mai poți vorbi, ritmul e prea mare. Nu te oprești brusc, ci încetinești.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum câteva capcane. Prima: pornim direct în viteză. Mușchii reci se pot întinde prea tare și doare. Pornim mereu ușor.', s: { obiecte: cu(CAPCANE, 'c1', { lumina: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua: mișcările bruște. Nu rotim capul repede și nu ne smucim ca să atingem podeaua cu palmele. Exercițiile de încălzire sunt lente și controlate.', s: { obiecte: cu(CAPCANE, 'c2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce mișcare de încălzire e potrivită pentru gât?', var: ['înclinări lente', 'rotiri rapide', 'smucituri'], corect: 'înclinări lente', bine: 'Bravo! Gâtul e delicat, așa că îl pregătim cu mișcări lente.', rau: 'Mișcările rapide și smucite pot răni gâtul. Facem înclinări lente.' } },
  { c: 'B', poza: 'arata', t: 'A treia: încălzirea prea grea. Dacă după ea suntem obosiți de tot, am exagerat. A patra: ne ținem respirația, ne înroșim și putem ameți.', s: { obiecte: cu(CAPCANE, ['c3', 'c4'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mă înțeapă junghiul sau amețesc?' },
  { c: 'B', poza: 'arata', t: 'La junghi încetinești și expiri lung. El apare mai ușor dacă am mâncat mult înainte de alergare. Dacă amețești sau te doare ceva, te oprești imediat, te așezi și îi spui unui adult.' },
  { c: 'B', q: { text: 'Ce faci dacă amețești în timpul alergării?', var: ['mă opresc și anunț', 'alerg mai departe', 'nu spun nimănui'], corect: 'mă opresc și anunț', bine: 'Corect! Amețeala e un semnal. Te oprești, te așezi și anunți un adult.', rau: 'Amețeala e un semnal să ne oprim. Te așezi și îi spui profesorului.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm! La ora de azi urmează un joc cu mingea la mână. Planifică tu încălzirea, în ordinea corectă.', s: { obiecte: PLAN(0) } },
  { c: 'C', poza: 'bucuros', t: 'Întâi alergare ușoară și variante de mers. Apoi exerciții de la cap la glezne. La final, pase ușoare cu mingea, în perechi.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai pus încălzirea specifică la final, exact cum trebuie. Pasele ușoare pregătesc brațele și ochii pentru joc.', s: { obiecte: PLAN(3) } },
  { c: 'B', poza: 'arata', t: 'La sfârșitul orei urmează revenirea organismului după efort. Alergăm ușor, apoi mergem, respirăm adânc cu expirație lungă și ne întindem liniștit, cât numărăm până la zece.', s: { obiecte: REVENIRE } },
  { c: 'B', q: { text: 'Când facem întinderile lungi, ținute nemișcat?', var: ['la revenire', 'la începutul încălzirii', 'în timpul jocului'], corect: 'la revenire', bine: 'Bravo! La final mușchii sunt calzi, iar întinderile liniștite îi ajută să se odihnească.', rau: 'La început facem mișcări ușoare, nu întinderi lungi. Întinderile ținute liniștit le facem la revenire.' } },
  { c: 'B', poza: 'arata', t: 'Și acasă, înainte de joaca în parc, poți face o încălzire scurtă: un minut de mers vioi, rotări de umeri și de brațe, rotări din glezne și câteva genuflexiuni.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum pregătim corpul și cum respirăm în efort.', s: { obiecte: [], card: { titlu: '⭐ Încălzirea și respirația', randuri: ['Încălzirea pregătește inima, plămânii, mușchii și încheieturile.', 'Generală: alergare ușoară și exerciții de sus în jos. Specifică: ca în lecție.', 'Pornim lent, creștem treptat, fără mișcări bruște.', 'Inspirăm pe nas, expirăm la partea grea, nu ne ținem respirația.', 'La final: revenirea, cu întinderi ținute liniștit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Încălzirea pornește ușor și crește treptat: alergare ușoară, exerciții de sus în jos, apoi exerciții ca cele din lecție. În efort nu ne ținem respirația.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cu ce începe încălzirea?', null, 'mers și alergare ușoară', ['un sprint', 'sărituri mari'], 'Pornim ușor, ca inima să se obișnuiască încet cu efortul.'),
    b('Exercițiile pentru segmente le facem...', null, 'de sus în jos', ['de jos în sus', 'la întâmplare'], 'Începem cu capul și terminăm cu picioarele, ca să nu uităm nimic.'),
    b('🫁 Pe unde inspirăm la alergarea ușoară?', 'Pe unde inspirăm la alergarea ușoară?', 'pe nas', ['pe gură', 'nu inspirăm'], 'Nasul încălzește și curăță aerul înainte să ajungă în plămâni.'),
    // mediu
    e('Urmează săritura în lungime. Ce facem în încălzirea specifică?', null, 'sărituri mici, ușoare', ['aruncări cu mingea', 'întinderi lungi'], 'Încălzirea specifică seamănă cu exercițiul care urmează.'),
    e('Ne ridicăm trunchiul din culcat. Când expirăm?', null, 'când urcăm', ['când coborâm', 'niciodată'], 'Expirăm la partea grea a exercițiului, adică la urcare.'),
    e('Cum se numește partea de la sfârșitul orei?', null, 'revenirea după efort', ['încălzirea specifică', 'pauza mare'], 'La final, corpul se liniștește treptat: alergare ușoară, mers, respirații și întinderi.'),
    // de gândire
    e('Afară e frig. Cum facem încălzirea?', null, 'puțin mai lungă', ['mai scurtă', 'fără încălzire'], 'Pe frig, mușchii se încălzesc mai greu, așa că încălzirea durează puțin mai mult.'),
    e('După încălzire, Mihai abia mai respiră. Ce a greșit?', null, 'a făcut-o prea grea', ['a făcut-o prea ușoară', 'nu a greșit nimic'], 'Încălzirea ne pregătește, nu ne obosește. După ea ne e cald, dar avem putere.'),
  ];
}
