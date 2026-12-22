// Opțional „Educație pentru prevenirea riscului rutier”, clasa a II-a: Când sunăm la 112 – ce este numărul de urgență,
// situațiile în care îl folosim, cum vorbim cu operatorul; fără apeluri în glumă. Profesor: Semi.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-rutier-numarul-112', titlu: 'Când sunăm la 112', icon: '📞', clasa: 2, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-prevenirea-riscului-rutier-numarul-112'] };
export const CAPITOLE = ['Pornim', 'Ce este', 'Când sunăm', 'Cum vorbim', 'Regula'];

const NR = { k: 'nr', w: '📞 112', box: true, bg: '#c62828', c: '#fff', x: 312, y: 130, m: 56 };
const AJUTOR = [
  { k: 'amb', e: '🚑', l: 'ambulanța', x: 140, y: 270, m: 80 },
  { k: 'pomp', e: '🚒', l: 'pompierii', x: 312, y: 270, m: 80 },
  { k: 'pol', e: '🚓', l: 'poliția', x: 484, y: 270, m: 80 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi învățăm un număr foarte important: numărul de urgență unu-unu-doi.', s: { obiecte: [NR] } },
  { c: 'C', poza: 'gandeste', t: 'Am auzit de el! E numărul pentru ajutor, nu?' },
  { c: 'B', poza: 'arata', t: 'Da. La unu-unu-doi răspund oameni care trimit repede ajutorul: ambulanța, pompierii sau poliția.', s: { obiecte: [NR, ...AJUTOR] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Numărul este ușor de ținut minte: unu, unu, doi. Apelul este gratuit și se poate face de pe orice telefon, chiar și fără credit.', s: { obiecte: [{ k: 'tel', e: '📱', x: 200, y: 170, m: 120 }, { ...NR, x: 420, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Este același număr în toată țara și în multe țări din Europa.', s: { obiecte: [{ k: 'harta', e: '🗺️', x: 220, y: 170, m: 120 }, { ...NR, x: 430, y: 170 }] } },
  { c: 'B', q: { text: 'Care este numărul de urgență?', var: ['112', '123', '999'], corect: '112', bine: 'Corect! Unu-unu-doi este numărul de urgență.', rau: 'Numărul de urgență este unu-unu-doi. Ține-l minte!' }, s: { obiecte: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Sunăm la unu-unu-doi doar când este o urgență adevărată. De exemplu, când cineva s-a lovit sau s-a îmbolnăvit brusc și are nevoie urgent de medic.', s: { obiecte: [{ k: 'amb', e: '🚑', x: 312, y: 170, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Sau când vedem foc ori fum ieșind dintr-o casă. Sau când pe stradă s-a petrecut un accident și oamenii au nevoie de ajutor.', s: { obiecte: [{ k: 'fum', e: '💨', x: 200, y: 170, m: 110 }, { k: 'pomp', e: '🚒', x: 430, y: 170, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Dacă ești copil, întâi anunți un adult din apropiere. Dacă nu este niciun adult lângă tine, suni tu.', s: { obiecte: [{ k: 'adult', e: '🧑', x: 200, y: 170, m: 110, lumina: true }, { k: 'tel', e: '📱', x: 424, y: 170, m: 100 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă vreau doar să văd cine răspunde?' },
  { c: 'B', poza: 'arata', t: 'Nu! Unu-unu-doi nu este o jucărie. Un apel în glumă ocupă linia, iar altcineva, care chiar are nevoie de ajutor, ar putea să aștepte.', s: { obiecte: [{ k: 'gluma', e: '🤡', x: 312, y: 170, m: 120, tai: true }] } },
  { c: 'B', q: { text: 'Când sunăm la 112?', rostit: 'Când sunăm la unu-unu-doi?', var: ['când e o urgență adevărată', 'când ne plictisim', 'când vrem să glumim'], corect: 'când e o urgență adevărată', bine: 'Bravo! Unu-unu-doi este doar pentru urgențe adevărate.', rau: 'Sunăm la unu-unu-doi doar când cineva are nevoie urgentă de ajutor.' }, s: { obiecte: [NR] } },
  { c: 'B', q: { text: 'Vezi fum ieșind dintr-o casă. Ce faci întâi?', var: ['anunț un adult, care sună la 112', 'mă duc mai aproape să văd', 'nu spun nimănui'], corect: 'anunț un adult, care sună la 112', bine: 'Corect! Stai departe de fum și anunță repede un adult.', rau: 'Nu ne apropiem de fum. Anunțăm repede un adult, care sună la unu-unu-doi.' }, s: { obiecte: [{ k: 'fum', e: '💨', x: 312, y: 170, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cum vorbim la telefon? Păstrăm calmul și vorbim clar. Spunem cine suntem, ce s-a întâmplat și unde suntem.', s: { obiecte: [{ k: 'cine', w: '🙋 cine sunt', box: true, bg: '#1565c0', c: '#fff', x: 312, y: 80, m: 26 }, { k: 'ce', w: '❗ ce s-a întâmplat', box: true, bg: '#1565c0', c: '#fff', x: 312, y: 170, m: 26 }, { k: 'unde', w: '📍 unde sunt', box: true, bg: '#1565c0', c: '#fff', x: 312, y: 260, m: 26 }] } },
  { c: 'B', poza: 'arata', t: 'Ca să știi unde ești, uită-te după numele străzii, numărul casei sau un loc cunoscut din apropiere: o școală, un magazin, un parc.', s: { obiecte: [{ k: 'tabla', w: 'Strada Florilor', box: true, bg: '#1565c0', c: '#fff', x: 200, y: 170, m: 26 }, { k: 'scoala', e: '🏫', x: 450, y: 170, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Răspundem la întrebările operatorului și nu închidem telefonul până nu ne spune el că putem închide.', s: { obiecte: [{ k: 'operator', e: '🎧', x: 200, y: 170, m: 110 }, { k: 'tel', e: '📱', x: 424, y: 170, m: 100 }] } },
  { c: 'B', q: { text: 'Ce spui la telefon când suni la 112?', rostit: 'Ce spui la telefon când suni la unu-unu-doi?', var: ['cine sunt, ce s-a întâmplat, unde sunt', 'o glumă', 'doar „alo” și închid'], corect: 'cine sunt, ce s-a întâmplat, unde sunt', bine: 'Perfect! Așa ajutorul ajunge repede la locul potrivit.', rau: 'Spunem calm cine suntem, ce s-a întâmplat și unde suntem. Apoi răspundem la întrebări.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Activitate: exersați în clasă, cu un telefon de jucărie, un apel la unu-unu-doi. Un copil este operatorul și întreabă. Celălalt răspunde: cine este, ce s-a întâmplat, unde este. Acasă, învață-ți adresa pe de rost.', s: { obiecte: [{ k: 't1', e: '☎️', x: 200, y: 170, m: 110 }, { k: 'casa', e: '🏠', x: 424, y: 170, m: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu îmi știu deja adresa: strada, numărul și orașul!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce faci la o urgență!', s: { obiecte: [], card: { titlu: '⭐ Urgențe – 112', randuri: ['Sun la 112 doar la urgențe adevărate', 'Întâi anunț un adult, dacă este aproape', 'Spun: cine sunt, ce s-a întâmplat, unde sunt', 'Răspund la întrebări și nu închid primul', 'Nu sun niciodată în glumă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La unu-unu-doi sunăm doar la urgențe adevărate. Spunem cine suntem, ce s-a întâmplat și unde suntem.' });
  return [
    e('Numărul de urgență este...', '112', ['911', '100']),
    e('La 112 sunăm când...', 'cineva are nevoie urgentă de ajutor', ['ne plictisim', 'vrem să glumim'], 'La unu-unu-doi sunăm când...'),
    e('Apelul la 112 costă bani?', 'nu, este gratuit', ['da, mulți bani', 'da, un leu'], 'Apelul la unu-unu-doi costă bani?'),
    e('Vezi fum ieșind dintr-o casă. Ce faci?', 'anunț un adult', ['mă apropii', 'nu spun nimic']),
    e('La telefon, spui unde ești. Cum?', 'numele străzii sau un loc cunoscut', ['culoarea cerului', 'ce am mâncat']),
    e('Cine închide primul telefonul?', 'operatorul îmi spune când', ['eu, imediat', 'nimeni nu vorbește']),
    e('Un apel în glumă la 112...', 'ocupă linia pentru cine are nevoie', ['e amuzant și nu deranjează', 'e o temă'], 'Un apel în glumă la unu-unu-doi...'),
    e('La 112 răspund oameni care trimit...', 'ambulanța, pompierii, poliția', ['pizza', 'jucării'], 'La unu-unu-doi răspund oameni care trimit...'),
    e('Când vorbești la telefonul de urgență, ești...', 'calm și vorbești clar', ['grăbit și țipi', 'tăcut']),
  ];
}
