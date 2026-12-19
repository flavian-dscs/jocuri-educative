// Educație fizică, clasa a III-a: Formațiile de adunare (linia după înălțime, cercul, semicercul), flancul drept,
// alinierea în linie (interval) și în coloană (distanța de un braț). Profesor: Iepu.
import { FINAL, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-formatii-aliniere', titlu: 'Formații de adunare și alinierea', icon: '📏', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-formatii-aliniere'] };
export const CAPITOLE = ['Pornim', 'Formații de adunare', 'Alinierea în linie', 'Alinierea în coloană', 'Regula'];

const FORMATII = randCuv([['f1', 'în linie'], ['f2', 'în cerc'], ['f3', 'în semicerc']], 120, { m: 30 });
// linia după înălțime: pe tablă, flancul drept al copiilor e în stânga (îi privim din față)
const linie = (alt = {}, stramb = false) => [70, 64, 58, 54, 50, 46].map((m, i) => ({ k: `c${i}`, e: '🧍', m, x: 100 + i * 84, y: 200 + (stramb && i % 2 ? 22 : 0), ...alt }));
const flanc = { k: 'flanc', w: 'flancul drept', box: true, m: 20, bg: '#fde68a', x: 100, y: 300 };
// cercul și semicercul
const cerc = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ k: `c${i}`, e: '🧍', m: 46, x: Math.round(312 + 170 * Math.cos((i * Math.PI) / 4)), y: Math.round(200 + 140 * Math.sin((i * Math.PI) / 4)) }));
const semicerc = [0, 1, 2, 3, 4, 5].map((i) => ({ k: `c${i}`, e: '🧍', m: 46, x: Math.round(312 - 200 * Math.cos((i * Math.PI) / 5)), y: Math.round(120 + 170 * Math.sin((i * Math.PI) / 5)) }));
const prof = { k: 'prof', e: '🧑‍🏫', l: 'profesorul', m: 56, x: 312, y: 110 };
// coloana: privim ceafa colegului din față
const coloana = (stramb = false) => [0, 1, 2, 3, 4].map((i) => ({ k: `c${i}`, e: '🧍', m: 48, x: 312 + (stramb && (i === 1 || i === 3) ? 34 : 0), y: 50 + i * 72 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut am învățat coloana câte doi și comenzile de pornire și oprire. Azi aflăm cum se adună clasa la începutul orei și cum ne aliniem perfect, în linie și în coloană.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ora de sport începe cu adunarea. La semnalul profesorului, clasa se așază repede și în liniște într-o formație: în linie, în cerc sau în semicerc.', s: { obiecte: FORMATII } },
  { c: 'B', poza: 'arata', t: 'Linia pe un rând se face după înălțime. Cel mai înalt copil stă la capătul din dreapta, iar ceilalți vin în ordine, până la cel mai scund. Capătul acela se numește flancul drept.', s: { obiecte: [...linie(), flanc] } },
  { c: 'C', poza: 'gandeste', t: 'Dar pe tablă cel mai înalt e în stânga. De ce?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că noi privim linia din față, ca profesorul. Dreapta copiilor din linie este stânga celui care stă în fața lor.', s: { obiecte: [...linie(), { ...flanc, lumina: true }, { k: 'ochi', e: '👀', l: 'privim din față', m: 40, x: 312, y: 370 }] } },
  { c: 'B', q: { text: 'În linia de adunare, unde stă cel mai înalt copil?', var: ['la flancul drept', 'la mijloc', 'la flancul stâng'], corect: 'la flancul drept', bine: 'Corect! Linia începe cu cel mai înalt, la flancul drept, și se termină cu cel mai scund.', rau: 'Cel mai înalt stă la flancul drept, adică la capătul din dreapta al liniei.' } },
  { c: 'B', poza: 'arata', t: 'Cercul îl folosim la jocuri și la încălzire, pentru că toți se văd între ei. Ca să iasă rotund, ne prindem de mâini și facem pași înapoi până se întind brațele. Apoi lăsăm mâinile jos.', s: { obiecte: cerc } },
  { c: 'B', poza: 'arata', t: 'Semicercul este o jumătate de cerc. Îl facem când profesorul explică sau arată un exercițiu nou. Așa fiecare copil îl vede din față și nimeni nu stă în spatele altuia.', s: { obiecte: [...semicerc, prof] } },
  { c: 'B', q: { text: 'Profesorul vrea să ne arate un exercițiu nou. Ce formație e cea mai potrivită?', var: ['semicercul', 'coloana câte unul', 'linia pe două rânduri'], corect: 'semicercul', bine: 'Bravo! În semicerc, toți îl văd pe profesor din față.', rau: 'În coloană sau pe două rânduri, unii nu văd. Semicercul e cel mai potrivit.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Alinierea înseamnă să stăm perfect drept, unul lângă altul. La comanda La dreapta, aliniați, întoarcem capul spre flancul drept.', s: { obiecte: [...linie({}, true), flanc], creta: ['La dreapta... aliniați!'], cretaY: 360 } },
  { c: 'B', poza: 'arata', t: 'Apoi ne mutăm cu pași mici, înainte sau înapoi, până când vârfurile tălpilor și umerii sunt pe aceeași linie cu ale colegilor. Între noi lăsăm un spațiu mic, cât o palmă, numit interval.', s: { obiecte: [...linie(), flanc, { k: 'int', w: 'interval', box: true, m: 20, bg: '#bfdbfe', x: 142, y: 120 }], creta: ['La dreapta... aliniați!'], cretaY: 360 } },
  { c: 'C', poza: 'gandeste', t: 'Și când întoarcem capul înapoi, înainte?' },
  { c: 'B', poza: 'bucuros', t: 'La comanda Drepți. Atunci privim înainte și nu ne mai mișcăm. Linia arată ca trasă cu rigla!', s: { obiecte: [...linie(), flanc], creta: ['Drepți!'], cretaY: 360 } },
  { c: 'B', q: { text: 'Cum se numește spațiul mic dintre doi colegi așezați unul lângă altul?', var: ['interval', 'distanță', 'flanc'], corect: 'interval', bine: 'Corect! Unul lângă altul păstrăm intervalul, cât o palmă.', rau: 'Spațiul dintre doi colegi așezați unul lângă altul se numește interval. Distanța e cea dintre cel din față și cel din spate.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'În coloană ne aliniem din față. Privim ceafa colegului din fața noastră. Dacă îl vedem doar pe el, și nu pe cei din fața lui, coloana e dreaptă.', s: { obiecte: coloana(true), creta: ['Din față... aliniați!'], cretaY: 380 } },
  { c: 'B', poza: 'arata', t: 'Între noi păstrăm distanța de un braț. O verificăm întinzând brațul înainte: vârful degetelor abia atinge umărul colegului din față.', s: { obiecte: [...coloana(), { k: 'dist', w: 'distanța: un braț', box: true, m: 20, bg: '#bbf7d0', x: 470, y: 122 }], creta: ['Din față... aliniați!'], cretaY: 380 } },
  { c: 'B', q: { text: 'În coloană, cum știi că ești bine aliniat?', var: ['văd doar ceafa colegului', 'văd toată coloana', 'privesc în lateral'], corect: 'văd doar ceafa colegului', bine: 'Bravo! Dacă vezi doar ceafa colegului din față, coloana e dreaptă.', rau: 'Când coloana e dreaptă, vezi doar ceafa colegului din fața ta, nu și pe ceilalți.' } },
  { c: 'C', poza: 'bucuros', t: 'Acasă pot să fac o linie cu familia, după înălțime!' },
  { c: 'B', poza: 'bucuros', t: 'Super idee! Alegeți un hol liber, fără obiecte pe jos. Unul dă comanda, iar ceilalți se aliniază și verifică vârfurile tălpilor. Apoi schimbați rolurile.', s: { creta: [], obiecte: [{ k: 'fam', e: '👨‍👩‍👧‍👦', l: 'linia familiei', m: 110, x: 312, y: 180 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: clasa se adună în linie, în cerc sau în semicerc. În linie stăm după înălțime și păstrăm intervalul, iar în coloană păstrăm distanța de un braț.', s: { obiecte: [], card: { titlu: '⭐ Formații și aliniere', randuri: ['Adunarea: în linie, în cerc sau în semicerc', 'În linie: după înălțime, cel mai înalt la flancul drept', 'Lateral: intervalul cât o palmă', 'În coloană: privim ceafa colegului, distanța de un braț'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În linie stăm după înălțime, cel mai înalt la flancul drept, cu interval cât o palmă. În coloană vedem doar ceafa colegului și păstrăm distanța de un braț. Semicercul e pentru explicații, cercul pentru jocuri.' });
  return [
    e('Cel mai scund copil din linia de adunare stă...', null, 'la flancul stâng', ['la flancul drept', 'în mijloc']),
    e('La comanda „La dreapta... aliniați!” întoarcem capul spre...', 'La comanda La dreapta, aliniați, încotro întoarcem capul?', 'dreapta', ['stânga', 'în jos']),
    e('În coloană, între noi păstrăm distanța de...', null, 'un braț', ['un pas mic', 'doi metri']),
    e('Ce formație folosim la un joc în care toți trebuie să se vadă?', null, 'cercul', ['coloana', 'linia pe două rânduri']),
    e('După aliniere, la comanda „Drepți!”, capul...', 'După aliniere, la comanda Drepți, ce face capul?', 'privește înainte', ['rămâne întors', 'se apleacă']),
    e('În coloană vezi trei colegi din fața ta. Ce faci?', null, 'mă mut în linie', ['rămân așa', 'mă așez jos']),
  ];
}
