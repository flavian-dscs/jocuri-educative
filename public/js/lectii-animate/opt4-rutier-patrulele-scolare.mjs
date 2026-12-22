// Opțional „Educație pentru prevenirea riscului rutier”, clasa a IV-a: Patrulele școlare de circulație
// (ce sunt, ce fac, participarea la acțiuni de siguranță rutieră: „Și eu pot contribui”). Profesor: Semi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt4-rutier-patrulele-scolare', titlu: 'Patrulele școlare de circulație: și eu pot contribui', icon: '🦺', clasa: 4, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-prevenirea-riscului-rutier-patrulele-scolare'] };
export const CAPITOLE = ['Pornim', 'Ce este patrula', 'Ce face patrula', 'Și eu pot contribui', 'Regula'];

const et = (k, w, x, y, bg = '#ffffff', m = 22, c = '#333') => ({ k, w, box: true, bg, c, m, x, y });
const PATRULA = [
  { k: 'scoala', e: '🏫', x: 110, y: 140, m: 110 },
  { k: 'p1', e: '🦺', l: 'elevii din patrulă', x: 280, y: 150, m: 80 },
  { k: 'prof', e: '👨‍🏫', l: 'profesorul', x: 410, y: 150, m: 80 },
  { k: 'pol', e: '👮', l: 'polițistul', x: 530, y: 150, m: 80 },
  et('trot', 'trotuarul din fața școlii', 312, 290, '#e5e7eb', 22),
];
const CONTRIB = [
  et('c1', '⭐ sunt un exemplu bun', 312, 60, '#bbf7d0', 24),
  et('c2', '🗣️ le amintesc colegilor regulile', 312, 125, '#bbf7d0', 24),
  et('c3', '🤝 îi ajut pe cei mici', 312, 190, '#bbf7d0', 24),
  et('c4', '🚧 anunț adulții despre pericole', 312, 255, '#bbf7d0', 24),
  et('c5', '🎨 fac afișe și particip la concursuri', 312, 320, '#bbf7d0', 24),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi aflăm cum pot și copiii să facă strada mai sigură pentru toți.', s: { obiecte: [{ k: 'scoala', e: '🏫', x: 200, y: 160, m: 130 }, { k: 'vesta', e: '🦺', x: 420, y: 160, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dimineața, la intrarea în școala noastră, sunt câțiva elevi mai mari cu veste reflectorizante. Ce fac ei acolo?' },
  { c: 'B', poza: 'arata', t: 'Ei fac parte din patrula școlară de circulație. Patrula este un grup de elevi care îi ajută pe colegi să ajungă în siguranță la școală și acasă.', s: { obiecte: PATRULA } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Elevii din patrulă nu lucrează singuri. Ei sunt îndrumați de profesori și colaborează cu polițiștii. Au învățat bine regulile de circulație și știu cum să le explice și altora.', s: { obiecte: cu(PATRULA, ['prof', 'pol'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Membrii patrulei poartă veste reflectorizante, ca să fie văzuți ușor de colegi și de șoferi. Sunt politicoși, calmi și dau un exemplu bun.', s: { obiecte: [{ k: 'vesta', e: '🦺', x: 200, y: 160, m: 120 }, et('v1', '👀 ușor de văzut', 430, 90, '#fde68a', 24), et('v2', '🙂 politicoși și calmi', 430, 170, '#fde68a', 24), et('v3', '⭐ un exemplu bun', 430, 250, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'Cine îndrumă patrula școlară de circulație?', var: ['profesorii, împreună cu polițiștii', 'nimeni, copiii fac ce vor', 'șoferii de pe stradă'], corect: 'profesorii, împreună cu polițiștii', bine: 'Corect! Patrula lucrează mereu cu adulții.', rau: 'Patrula nu lucrează singură. Elevii sunt îndrumați de profesori și colaborează cu polițiștii.' }, s: { obiecte: PATRULA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ce face patrula? Le amintește colegilor să aștepte pe trotuar, să nu alerge și să traverseze doar pe trecerea de pietoni. Îi ajută pe cei mici să găsească drumul cel sigur.', s: { obiecte: [et('f1', '✋ „Așteaptă pe trotuar!”', 312, 80, '#bfdbfe', 24), et('f2', '🚶 „Nu alerga!”', 312, 170, '#bfdbfe', 24), et('f3', '🦓 „Treci pe zebră!”', 312, 260, '#bfdbfe', 24)] } },
  { c: 'B', poza: 'arata', t: 'Patrula ajută și la ieșirea de la școală. Le amintește colegilor să nu iasă în fugă pe poartă, direct spre stradă, și să-și aștepte părinții în locul stabilit.', s: { obiecte: [{ k: 'poarta', e: '🚪', x: 180, y: 160, m: 110 }, { k: 'fuga', e: '🏃', x: 330, y: 160, m: 90, tai: true }, et('loc', '📍 aștept la locul stabilit', 440, 280, '#bbf7d0', 20)] } },
  { c: 'B', poza: 'arata', t: 'Atenție: copiii din patrulă stau pe trotuar. Ei nu intră pe carosabil și nu opresc mașinile. Mașinile le oprește polițistul sau adultul care dirijează circulația.', s: { obiecte: [{ k: 'p1', e: '🦺', x: 160, y: 150, m: 90 }, et('trot', 'patrula: pe trotuar', 160, 270, '#bbf7d0', 22), { k: 'pol', e: '👮', x: 450, y: 150, m: 90 }, et('str', 'polițistul oprește mașinile', 450, 270, '#bfdbfe', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un coleg nu vrea să asculte de patrulă?' },
  { c: 'B', poza: 'arata', t: 'Patrula nu ceartă și nu se îmbrâncește cu nimeni. Explică politicos regula, iar dacă e nevoie, cere ajutorul profesorului.', s: { obiecte: [et('p1', '🗣️ explică politicos', 312, 110, '#bbf7d0', 26), et('p2', '👨‍🏫 cere ajutorul profesorului', 312, 220, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Unde stau elevii din patrula școlară?', var: ['pe trotuar', 'în mijlocul străzii', 'pe trecerea de pietoni, ca să oprească mașinile'], corect: 'pe trotuar', bine: 'Bravo! Patrula ajută de pe trotuar. Mașinile le oprește doar polițistul sau adultul care dirijează.', rau: 'Copiii din patrulă nu intră pe carosabil și nu opresc mașinile. Ei ajută de pe trotuar.' } },
  { c: 'B', q: { text: 'Ce le spune patrula colegilor?', var: ['să aștepte pe trotuar și să treacă pe zebră', 'să traverseze repede, pe unde vor', 'să se joace lângă stradă'], corect: 'să aștepte pe trotuar și să treacă pe zebră', bine: 'Corect! Patrula le amintește colegilor regulile pietonului.', rau: 'Patrula le amintește regulile: așteptăm pe trotuar și traversăm doar pe trecerea de pietoni.' } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Eu nu sunt în patrulă. Pot să ajut și eu la siguranța pe stradă?' },
  { c: 'B', poza: 'arata', t: 'Desigur! Fiecare dintre noi poate contribui. Cel mai important lucru este să fii tu însuți un exemplu bun: respecți regulile chiar și când nu te vede nimeni.', s: { obiecte: CONTRIB.slice(0, 1) } },
  { c: 'B', poza: 'arata', t: 'Le poți aminti prietenilor regulile, cu blândețe. Îi poți ține de mână pe frații mai mici la traversare. Și poți anunța un adult când vezi un pericol: un semafor stricat, o trecere de pietoni ștearsă, mașini parcate pe trotuar.', s: { obiecte: CONTRIB.slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'Poți face afișe despre regulile de circulație pentru holul școlii. Poți participa la concursuri de educație rutieră sau le poți prezenta colegilor mai mici ce ai învățat.', s: { obiecte: CONTRIB } },
  { c: 'C', poza: 'gandeste', t: 'Și când merg cu mașina, cu părinții, pot contribui?' },
  { c: 'B', poza: 'arata', t: 'Da! Îți pui centura și stai în scaunul potrivit pentru vârsta ta. Cobori doar pe partea dinspre trotuar. Și nu-i distragi atenția șoferului cu gălăgie.', s: { obiecte: [et('m1', '🔒 centura pusă', 312, 80, '#bfdbfe', 24), et('m2', '🚪 cobor pe partea trotuarului', 312, 170, '#bfdbfe', 24), et('m3', '🤫 nu distrag șoferul', 312, 260, '#bfdbfe', 24)] } },
  { c: 'B', q: { text: 'Vezi că semaforul de lângă școală nu funcționează. Ce faci?', var: ['anunț un adult', 'nu spun nimănui', 'încerc să-l repar singur'], corect: 'anunț un adult', bine: 'Bravo! Adulții pot anunța pe cine trebuie, ca semaforul să fie reparat.', rau: 'Un semafor stricat e un pericol pentru toți. Nu-l atingem, ci anunțăm un adult.' }, s: { obiecte: cu(CONTRIB, 'c4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Activitate: faceți în clasă un afiș cu titlul „Și eu pot contribui la siguranța circulației”. Scrieți pe el trei reguli pentru colegii mai mici și desenați trecerea de pietoni de lângă școala voastră.', s: { obiecte: [{ k: 'afis', e: '🖼️', x: 180, y: 160, m: 120 }, et('a1', '✏️ trei reguli', 430, 110, '#fde68a', 24), et('a2', '🦓 trecerea de lângă școală', 430, 210, '#fde68a', 24)] } },
  { c: 'C', poza: 'bucuros', t: 'Noi îl lipim pe hol, lângă ușa clasei întâi! Iar când o să fiu mai mare, vreau și eu în patrulă.' },
  { c: 'B', q: { text: 'Care este cel mai important mod în care poți contribui?', var: ['să fiu un exemplu bun', 'să le strig colegilor', 'să opresc eu mașinile'], corect: 'să fiu un exemplu bun', bine: 'Corect! Cine respectă regulile îi învață și pe alții, fără să spună niciun cuvânt.', rau: 'Mașinile nu le oprim noi, iar strigătele nu ajută. Cel mai bine contribui fiind un exemplu bun.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum putem contribui cu toții la siguranța pe stradă!', s: { obiecte: [], card: { titlu: '⭐ Și eu pot contribui', randuri: ['Patrula școlară îi ajută pe colegi, de pe trotuar', 'Patrula lucrează cu profesorii și polițiștii', 'Sunt un exemplu bun și respect regulile', 'Le amintesc colegilor regulile, cu blândețe', 'Anunț un adult când văd un pericol'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Patrula școlară îi ajută pe colegi de pe trotuar. Fiecare dintre noi poate contribui fiind un exemplu bun.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce poartă elevii din patrula școlară?', 'veste reflectorizante', ['costume de clovn', 'haine negre']),
    e('Cu cine colaborează patrula?', 'cu profesorii și polițiștii', ['cu nimeni', 'cu șoferii grăbiți']),
    e('Cine poate opri mașinile ca să treacă copiii?', 'polițistul sau adultul care dirijează', ['copiii din patrulă', 'oricine']),
    e('Cum vorbește patrula cu colegii?', 'politicos', ['certându-i', 'strigând']),
    e('Ce le amintește patrula colegilor?', 'să treacă pe zebră', ['să alerge', 'să se joace pe stradă']),
    e('Vezi o trecere de pietoni ștearsă. Ce faci?', 'anunț un adult', ['o vopsesc singur', 'nu spun nimic']),
    e('Cum îi ajuți pe frații mai mici la traversare?', 'îi țin de mână', ['îi las să fugă', 'îi trimit singuri']),
    e('Ce poți face pentru holul școlii?', 'un afiș cu reguli', ['un desen pe perete', 'nimic']),
    e('Cel mai bun mod de a contribui este să...', 'fii un exemplu bun', ['oprești mașinile', 'certi colegii']),
    e('Unde stă patrula școlară?', 'pe trotuar', ['pe carosabil', 'în intersecție']),
  ];
}
