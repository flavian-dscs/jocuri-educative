// Matematică și explorarea mediului, clasa I: Poziții ale liniilor (vertical, orizontal, oblic); interior, exterior și frontieră. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-pozitii-interior-exterior', titlu: 'Vertical, orizontal, oblic; interior și exterior', icon: '📐', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-pozitii-interior-exterior'] };
export const CAPITOLE = ['Pornim', 'Cum stau liniile', 'Înăuntru și afară', 'Cu numere', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// o linie cu creta, rotită: 0 = verticală, 90 = orizontală, 45 = oblică
const LINIE = (unghi) => svg(`<line x1="50" y1="6" x2="50" y2="94" stroke="#fde68a" stroke-width="7" stroke-linecap="round" transform="rotate(${unghi} 50 50)"/>`, 100, 100);
const linie = (unghi, x = 180, y = 160, alt = {}) => ({ k: 'linie', img: LINIE(unghi), m: 170, x, y, ...alt });
const exemplu = (e, w) => [{ k: 'ex', e, m: 110, x: 440, y: 140 }, { k: 'exw', w, box: true, m: 30, x: 440, y: 270 }];
// țarcul: o linie închisă; frontiera e chiar linia gardului
const TARC = svg('<ellipse cx="150" cy="115" rx="140" ry="105" fill="#4ade80" fill-opacity=".25" stroke="#a16207" stroke-width="8" stroke-dasharray="18 8"/>', 300, 230);
const tarc = { k: 'tarc', img: TARC, m: 300, h: 230, x: 210, y: 210 };
// punctele țarcului (centrul e la 210, 210): înăuntru, afară, pe gard
const IN = [[190, 180], [250, 250], [150, 240]], AFARA = [[470, 110], [520, 290], [430, 340]], GARD = [350, 210];
const animal = (k, e, [x, y], alt = {}) => ({ k, e, m: 56, x, y, ...alt });
const nr = (k, w, [x, y], alt = {}) => ({ k, w, m: 46, x, y, ...alt });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm cum pot sta liniile și ce înseamnă înăuntru și afară.' },
  { c: 'C', poza: 'gandeste', t: 'Linii? Ca acelea din caietul de matematică?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite o linie care stă în picioare, de sus în jos, ca trunchiul unui copac. Este o linie verticală.', s: { obiecte: [linie(0), ...exemplu('🌲', 'verticală')] } },
  { c: 'B', poza: 'arata', t: 'Aceasta stă culcată, de la stânga la dreapta, ca un pat sau ca linia mării. Este o linie orizontală.', s: { obiecte: [linie(90), ...exemplu('🛏️', 'orizontală')] } },
  { c: 'B', poza: 'arata', t: 'Iar aceasta e aplecată, ca un tobogan sau ca o scară sprijinită de perete. Este o linie oblică.', s: { obiecte: [linie(45), ...exemplu('🪜', 'oblică')] } },
  { c: 'B', q: { text: 'Cum este linia de pe tablă?', rostit: 'Privește linia de pe tablă. Cum este ea?', var: ['oblică', 'verticală', 'orizontală'], corect: 'oblică', bine: 'Bravo! Linia este aplecată, deci este oblică.', rau: 'Linia nu stă nici în picioare, nici culcată. E aplecată: este oblică.' }, s: { obiecte: [linie(-40, 312, 170, { lumina: true })] } },
  { c: 'B', q: { text: '🌳 Cum stă trunchiul copacului?', rostit: 'Cum stă trunchiul unui copac drept?', var: ['vertical', 'orizontal', 'oblic'], corect: 'vertical', bine: 'Corect! Trunchiul copacului stă în picioare: vertical.', rau: 'Trunchiul copacului crește de jos în sus: stă vertical.' }, s: { obiecte: [{ k: 'copac', e: '🌳', m: 170, x: 312, y: 170 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum un țarc pentru animale. Gardul lui e o linie închisă. Oaia este în interiorul țarcului, adică înăuntru.', s: { obiecte: [tarc, animal('oaie', '🐑', IN[0], { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Capra este în exteriorul țarcului, adică afară. Iar găina stă chiar pe gard: ea este pe frontieră.', s: { obiecte: [tarc, animal('oaie', '🐑', IN[0]), animal('capra', '🐐', AFARA[0], { lumina: true }), animal('gaina', '🐔', GARD, { lumina: true })] } },
  { c: 'B', q: { text: '🐴 Unde este calul?', rostit: 'Unde este calul?', var: ['în exterior', 'în interior', 'pe frontieră'], corect: 'în exterior', bine: 'Bravo! Calul este afară, în exteriorul țarcului.', rau: 'Calul nu este înăuntrul gardului. Este afară: în exterior.' }, s: { obiecte: [tarc, animal('oaie', '🐑', IN[0]), animal('cal', '🐴', AFARA[1], { lumina: true })] } },
  { c: 'B', q: { text: '🦆 Unde este rața?', rostit: 'Unde este rața?', var: ['în interior', 'în exterior', 'pe frontieră'], corect: 'în interior', bine: 'Corect! Rața este înăuntru, în interiorul țarcului.', rau: 'Rața este înăuntrul gardului: în interior.' }, s: { obiecte: [tarc, animal('oaie', '🐑', IN[0]), animal('cal', '🐴', AFARA[1]), animal('rata', '🦆', IN[1], { lumina: true })] } },
  { cap: 3, c: 'C', poza: 'bucuros', t: 'Când sunt acasă, sunt în interiorul casei!', s: { obiecte: [{ k: 'casa', e: '🏠', m: 160, x: 312, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Exact! Și numerele pot sta înăuntrul sau în afara unei linii închise. Uite trei numere înăuntru și trei afară.', s: { obiecte: [tarc, nr('n1', '3', IN[0]), nr('n2', '12', IN[1]), nr('n3', '7', IN[2]), nr('n4', '9', AFARA[0]), nr('n5', '20', AFARA[1]), nr('n6', '5', AFARA[2])] } },
  { c: 'B', q: { text: 'Care număr este în exterior?', rostit: 'Care dintre aceste numere este în exteriorul liniei?', var: [9, 12, 7], corect: 9, bine: 'Bravo! Nouă este afară. Doisprezece și șapte sunt înăuntru.', rau: 'Doisprezece și șapte sunt înăuntru. Nouă este afară, în exterior.' } },
  { c: 'B', q: { text: 'Câte numere sunt în interior?', rostit: 'Câte numere sunt în interiorul liniei închise?', var: [3, 6, 2], corect: 3, bine: 'Corect! Trei, doisprezece și șapte: trei numere sunt în interior.', rau: 'Numărăm doar numerele dinăuntru: trei, doisprezece și șapte. Sunt trei.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cuvintele noi.', s: { obiecte: [], card: { titlu: '⭐ Poziții', randuri: ['Vertical: în picioare. Orizontal: culcat. Oblic: aplecat.', 'Interior: înăuntru. Exterior: afară.', 'Frontiera: chiar pe linie, pe margine.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Vertical: în picioare. Orizontal: culcat. Oblic: aplecat. Interior: înăuntru. Exterior: afară. Frontiera: chiar pe margine.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('🧍 Cum stă un om în picioare?', 'Cum stă un om care stă în picioare?', 'vertical', ['orizontal', 'oblic']),
    e('🛏️ Cum stă un om care doarme în pat?', 'Cum stă un om care doarme în pat?', 'orizontal', ['vertical', 'oblic']),
    e('🛝 Cum este toboganul?', 'Cum este toboganul de pe terenul de joacă?', 'oblic', ['vertical', 'orizontal']),
    e('🐟 Peștele înoată în acvariu. Unde este?', 'Peștele înoată în acvariu. Unde este față de acvariu?', 'în interior', ['în exterior', 'pe frontieră']),
    e('🐶 Cățelul se joacă afară, lângă cușcă. Unde este?', 'Cățelul se joacă afară, lângă cușcă. Unde este față de cușcă?', 'în exterior', ['în interior', 'pe frontieră']),
    e('🐦 Pasărea stă chiar pe gardul grădinii. Unde este?', 'Pasărea stă chiar pe gardul grădinii. Unde este față de grădină?', 'pe frontieră', ['în interior', 'în exterior']),
  ];
}
