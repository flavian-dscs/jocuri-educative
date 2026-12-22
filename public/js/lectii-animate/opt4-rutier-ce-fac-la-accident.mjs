// Opțional „Educație pentru prevenirea riscului rutier”, clasa a IV-a: Ce fac dacă văd un accident
// (modul de acțiune: siguranța proprie, anunțarea unui adult, apelul la 112, simularea unei situații). Profesor: Semi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt4-rutier-ce-fac-la-accident', titlu: 'Ce fac dacă văd un accident', icon: '🚑', clasa: 4, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-prevenirea-riscului-rutier-ce-fac-la-accident'] };
export const CAPITOLE = ['Pornim', 'Întâi siguranța mea', 'Cer ajutor', 'Apelul la 112', 'Regula'];

const et = (k, w, x, y, bg = '#ffffff', m = 22, c = '#333') => ({ k, w, box: true, bg, c, m, x, y });
const PASII = [
  et('p1', '1. 😮‍💨 rămân calm', 312, 70, '#bfdbfe', 26),
  et('p2', '2. 🚶 stau pe trotuar, departe', 312, 160, '#bfdbfe', 26),
  et('p3', '3. 🧑 anunț un adult', 312, 250, '#bfdbfe', 26),
];
const APEL = [
  { k: 'tel', e: '📞', x: 110, y: 170, m: 100 },
  et('a0', '112', 110, 290, '#dc2626', 30, '#fff'),
  et('a1', '🙋 cine sunt', 400, 60, '#bbf7d0', 24),
  et('a2', '❗ ce s-a întâmplat', 400, 130, '#bbf7d0', 24),
  et('a3', '📍 unde (strada, un loc cunoscut)', 400, 200, '#bbf7d0', 22),
  et('a4', '👂 răspund la întrebări', 400, 270, '#bbf7d0', 24),
  et('a5', '⏳ nu închid primul', 400, 335, '#fde68a', 24),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi învățăm ce facem dacă vedem pe stradă un accident. Sper să nu fie nevoie, dar e bine să știm.', s: { obiecte: [{ k: 'amb', e: '🚑', x: 200, y: 160, m: 120 }, { k: 'pol', e: '🚓', x: 420, y: 160, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dacă văd așa ceva, cred că m-aș speria foarte tare.' },
  { c: 'B', poza: 'arata', t: 'E firesc să te sperii. Dar dacă știi dinainte ce ai de făcut, poți fi de ajutor. Ai de ținut minte trei pași simpli.', s: { obiecte: PASII } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul pas: rămâi calm. Respiră adânc de câteva ori. Așa gândești mai limpede.', s: { obiecte: cu(PASII, 'p1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea pas: ai grijă de siguranța ta. Rămâi pe trotuar, departe de mașinile lovite. Nu intri pe carosabil, nici măcar ca să vezi mai bine. Acolo încă pot trece alte mașini.', s: { obiecte: cu(PASII, 'p2', { lumina: true }) } },
  { c: 'B', q: { text: 'Vezi un accident pe stradă. Ce faci mai întâi?', var: ['rămân pe trotuar, în siguranță', 'alerg pe carosabil să văd', 'mă urc pe mașini'], corect: 'rămân pe trotuar, în siguranță', bine: 'Corect! Întâi ai grijă să nu fii tu în pericol.', rau: 'Pe carosabil pot trece în continuare mașini. Mai întâi rămânem pe trotuar, în siguranță.' }, s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Nu mișcăm o persoană care a fost lovită și nu îi dăm să mănânce sau să bea. Ajutorul acesta îl dau medicii și salvatorii, care știu exact ce să facă.', s: { obiecte: [{ k: 'med', e: '🧑‍⚕️', x: 200, y: 160, m: 120 }, et('stiu', 'medicii știu ce să facă', 430, 160, '#bbf7d0', 24)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Al treilea pas: anunți imediat un adult. Poate fi un părinte, un profesor, un polițist, un vânzător dintr-un magazin sau orice adult din apropiere.', s: { obiecte: [{ k: 'a1', e: '👩', x: 110, y: 160, m: 90 }, { k: 'a2', e: '👨‍🏫', x: 250, y: 160, m: 90 }, { k: 'a3', e: '👮', x: 390, y: 160, m: 90 }, { k: 'a4', e: '🧑‍💼', x: 530, y: 160, m: 90 }, et('an', 'anunț imediat un adult', 312, 280, '#fde68a', 26)] } },
  { c: 'B', poza: 'arata', t: 'Îi spui adultului clar ce ai văzut și unde. Adultul va suna la numărul unic pentru urgențe, unu-unu-doi.', s: { obiecte: [{ k: 'adult', e: '🧑', x: 200, y: 160, m: 110 }, { k: 'tel', e: '📞', x: 380, y: 160, m: 90 }, et('a0', '112', 500, 160, '#dc2626', 34, '#fff')] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă nu este niciun adult în apropiere?' },
  { c: 'B', poza: 'arata', t: 'Atunci poți suna tu la unu-unu-doi, de pe orice telefon. Apelul este gratuit. Tu ești pe trotuar, în siguranță, și ceri ajutor. Este un lucru foarte important.', s: { obiecte: [{ k: 'tel', e: '📱', x: 200, y: 160, m: 120 }, et('a0', '112', 400, 120, '#dc2626', 34, '#fff'), et('gr', 'apel gratuit', 400, 220, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Pe cine anunți primul, dacă vezi un accident?', var: ['un adult din apropiere', 'pe nimeni', 'doar colegii, mâine la școală'], corect: 'un adult din apropiere', bine: 'Bravo! Un adult poate chema repede ajutorul.', rau: 'Ajutorul trebuie chemat imediat. Anunțăm un adult din apropiere, care sună la unu-unu-doi.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cum vorbești la telefon cu operatorul? Spui cine ești și ce s-a întâmplat. Spui unde: numele străzii sau un loc cunoscut din apropiere, ca o școală sau un parc. Răspunzi la întrebări și nu închizi până nu-ți spune operatorul.', s: { obiecte: APEL } },
  { c: 'B', poza: 'arata', t: 'Cel mai important este locul. Dacă nu știi numele străzii, uită-te după o plăcuță pe o clădire sau spune ce vezi în jur: o farmacie, o stație de autobuz, un magazin mare.', s: { obiecte: cu(APEL, 'a3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce trebuie să spui neapărat la 112?', rostit: 'Ce trebuie să spui neapărat la unu-unu-doi?', var: ['unde s-a întâmplat', 'ce ai mâncat azi', 'ce culoare are ghiozdanul tău'], corect: 'unde s-a întâmplat', bine: 'Corect! Fără adresă, ambulanța nu știe unde să vină.', rau: 'Ce ai mâncat sau ghiozdanul nu ajută. Ajutorul trebuie să știe unde să vină.' }, s: { obiecte: APEL } },
  { c: 'B', poza: 'arata', t: 'Cât timp aștepți, nu te înghesui lângă locul accidentului și nu filma cu telefonul. Faci loc ambulanței și poliției să ajungă repede.', s: { obiecte: [{ k: 'film', e: '🎥', x: 160, y: 160, m: 90, tai: true }, { k: 'gram', e: '👥', x: 312, y: 160, m: 90, tai: true }, { k: 'amb', e: '🚑', x: 470, y: 160, m: 110 }, et('loc', 'fac loc ajutorului', 470, 280, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'arata', t: 'Dacă un polițist te întreabă ce ai văzut, îi spui exact și sincer, cu un adult lângă tine. Așa ești un martor de ajutor.', s: { obiecte: [{ k: 'pol', e: '👮', x: 220, y: 160, m: 120 }, et('mart', '🗣️ spun exact ce am văzut', 430, 160, '#bfdbfe', 22)] } },
  { c: 'B', poza: 'arata', t: 'Și o regulă de aur: nu sunăm niciodată la unu-unu-doi în joacă. Un apel fals ține linia ocupată pentru cineva care chiar are nevoie de ajutor.', s: { obiecte: [et('a0', '112', 200, 160, '#dc2626', 40, '#fff'), et('joc', '🚫 niciodată în joacă', 430, 160, '#fecdd3', 26)] } },
  { c: 'B', q: { text: 'Poți suna la 112 ca să faci o glumă?', rostit: 'Poți suna la unu-unu-doi ca să faci o glumă?', var: ['nu, niciodată', 'da, dacă e amuzant', 'da, o dată pe zi'], corect: 'nu, niciodată', bine: 'Bravo! Numărul de urgență este doar pentru urgențe adevărate.', rau: 'Un apel în joacă poate ține ocupată linia pentru cineva aflat la nevoie. Nu sunăm niciodată în glumă.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: simulare în clasă. Un coleg este operatorul de la unu-unu-doi, altul este martorul, iar altul este adultul din apropiere. Martorul anunță adultul, apoi exersați apelul: cine sunt, ce s-a întâmplat, unde.', s: { obiecte: [{ k: 'op', e: '🎧', x: 130, y: 160, m: 90 }, { k: 'mart', e: '🧒', x: 312, y: 160, m: 90 }, { k: 'adult', e: '🧑', x: 494, y: 160, m: 90 }, et('ro', 'operator · martor · adult', 312, 280, '#bfdbfe', 24)] } },
  { c: 'C', poza: 'bucuros', t: 'Eu am fost martorul și am spus clar strada și magazinul de lângă. Operatorul a zis că m-a înțeles!' },
  { c: 'B', q: { text: 'Operatorul îți pune întrebări. Când închizi telefonul?', var: ['când îmi spune operatorul', 'imediat după ce spun strada', 'când mă plictisesc'], corect: 'când îmi spune operatorul', bine: 'Corect! Operatorul îți spune când poți închide.', rau: 'Operatorul mai poate avea nevoie de informații. Închidem doar când ne spune el.' }, s: { obiecte: APEL } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce faci dacă vezi un accident!', s: { obiecte: [], card: { titlu: '⭐ Dacă văd un accident', randuri: ['Rămân calm și stau pe trotuar, departe', 'Anunț imediat un adult, care sună la 112', 'Dacă nu e niciun adult, sun eu la 112', 'Spun cine sunt, ce s-a întâmplat și unde', 'Nu filmez, nu mă înghesui, nu sun în joacă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit, ajutor = 'Rămân calm, stau în siguranță pe trotuar și anunț un adult, care sună la 112.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Primul lucru când vezi un accident?', 'rămân calm, în siguranță', ['alerg acolo', 'țip tare']),
    e('Unde stai când vezi un accident?', 'pe trotuar, departe', ['pe carosabil', 'lângă mașini']),
    e('Pe cine anunți?', 'un adult din apropiere', ['pe nimeni', 'un prieten, mâine']),
    e('Care este numărul unic pentru urgențe?', '112', ['123', '911'], 'Care este numărul unic pentru urgențe?', 'În România și în toată Europa, numărul pentru urgențe este 112.'),
    e('Cât costă apelul la 112?', 'este gratuit', ['un leu', 'zece lei'], 'Cât costă apelul la unu-unu-doi?'),
    e('Ce spui la telefon?', 'cine sunt, ce s-a întâmplat, unde', ['doar numele meu', 'o glumă']),
    e('Când închizi apelul?', 'când îmi spune operatorul', ['imediat', 'după o secundă']),
    e('Mutăm persoana lovită?', 'nu, o ajută medicii', ['da, imediat', 'da, o ducem acasă']),
    e('Filmăm accidentul cu telefonul?', 'nu, facem loc ajutorului', ['da, de aproape', 'da, pentru prieteni']),
    e('Suni la 112 în joacă?', 'niciodată', ['uneori', 'în vacanță'], 'Suni la unu-unu-doi în joacă?'),
  ];
}
