// Matematică și explorarea mediului, clasa I: Aflarea numărului care lipsește (termenul necunoscut) prin metoda balanței. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-termen-necunoscut', titlu: 'Numărul care lipsește: metoda balanței', icon: '⚖️', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-termen-necunoscut'] };
export const CAPITOLE = ['Pornim', 'Balanța', 'Încearcă tu', 'Zeci și scădere', 'Regula'];

// balanța desenată (SVG), în echilibru; talerul stâng e la x ≈ 142, cel drept la x ≈ 482
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const BALANTA = svg(
  '<rect x="250" y="40" width="20" height="148" rx="6" fill="#d6a85c"/><rect x="195" y="184" width="130" height="14" rx="7" fill="#b7863a"/>'
  + '<rect x="70" y="34" width="380" height="12" rx="6" fill="#f2c46d"/><circle cx="260" cy="40" r="13" fill="#b7863a"/>'
  + '<g stroke="#e5e7eb" stroke-width="3"><line x1="90" y1="40" x2="16" y2="120"/><line x1="90" y1="40" x2="164" y2="120"/><line x1="430" y1="40" x2="356" y2="120"/><line x1="430" y1="40" x2="504" y2="120"/></g>'
  + '<path d="M10 120 H170 Q90 172 10 120 Z" fill="#94a3b8"/><path d="M350 120 H510 Q430 172 350 120 Z" fill="#94a3b8"/>',
  520, 200,
);
const BAL = { k: 'balanta', img: BALANTA, m: 520, h: 200, x: 312, y: 260 };
// ce stă pe fiecare taler: o listă de cartonașe { w, bg?, tai?, x? }
const pune = (lista, cx, p) => lista.map((o, i, a) => ({ k: `${p}${i}`, box: true, m: 34, y: 248, x: Math.round(cx + (i - (a.length - 1) / 2) * 78), ...o }));
const talere = (st, dr) => [BAL, ...pune(st, 142, 'l'), ...pune(dr, 482, 'r')];
const CUTIE = { w: '?', bg: '#fde68a' };
const VERDE = '#bbf7d0';

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi folosim o balanță ca să găsim un număr care lipsește.' },
  { c: 'C', poza: 'gandeste', t: 'O balanță? Ca aceea de la piață?', s: { obiecte: [{ k: 'emo', e: '⚖️', x: 312, y: 200, m: 170 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Când pe cele două talere este la fel de mult, balanța stă dreaptă. Aici, cinci și cu trei în stânga, opt în dreapta.', s: { obiecte: talere([{ w: '5' }, { w: '3' }], [{ w: '8' }]), creta: ['5 + 3 = 8'], cretaY: 30 } },
  { c: 'B', poza: 'arata', t: 'Acum, în stânga sunt o cutie cu un număr ascuns și încă cinci. În dreapta sunt doisprezece. Balanța stă dreaptă, deci în stânga e tot doisprezece.', s: { obiecte: talere([CUTIE, { w: '5' }], [{ w: '12' }]), creta: ['? + 5 = 12'] } },
  { c: 'B', poza: 'arata', t: 'Trucul balanței: dacă luăm la fel de mult din ambele părți, ea rămâne dreaptă. Luăm cinci din stânga și cinci din dreapta.', s: { obiecte: talere([CUTIE, { w: '5', tai: true }], [{ w: '12 − 5', lumina: true }]), creta: ['? + 5 = 12', '? = 12 − 5'] } },
  { c: 'B', q: { text: '12 − 5 = ?', rostit: 'Doisprezece minus cinci. Cât rămâne pe talerul din dreapta?', var: [7, 17, 6], corect: 7, bine: 'Bravo! În dreapta rămân șapte, deci în cutie este numărul șapte.', rau: 'Din doisprezece luăm doi și ajungem la zece, apoi încă trei: rămân șapte.' } },
  { c: 'B', poza: 'bucuros', t: 'Cutia ascundea numărul șapte! Facem și proba: șapte plus cinci egal doisprezece. Balanța stă dreaptă.', s: { obiecte: talere([{ w: '7', bg: VERDE, lumina: true }, { w: '5' }], [{ w: '12' }]), creta: ['12 − 5 = 7', '!7 + 5 = 12'] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Încearcă tu, {singur}: opt plus un număr ascuns egal cincisprezece.', s: { obiecte: talere([{ w: '8' }, CUTIE], [{ w: '15' }]), creta: ['8 + ? = 15'] } },
  { c: 'B', q: { text: 'Ce luăm din ambele părți?', rostit: 'Ce număr luăm din ambele părți, ca să rămână cutia singură?', var: [8, 15, 7], corect: 8, bine: 'Da! Luăm opt din stânga și opt din dreapta.', rau: 'Lângă cutie stă opt. Pe el îl luăm, din ambele părți.' } },
  { c: 'B', q: { text: '15 − 8 = ?', rostit: 'Cincisprezece minus opt. Ce număr este în cutie?', var: [7, 23, 6], corect: 7, bine: 'Corect! În cutie este șapte. Proba: opt plus șapte egal cincisprezece.', rau: 'Din cincisprezece luăm cinci și ajungem la zece, apoi încă trei: rămân șapte.' }, s: { obiecte: talere([{ w: '8', tai: true }, CUTIE], [{ w: '15 − 8', lumina: true }]), creta: ['8 + ? = 15', '? = 15 − 8'] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cu zeci merge la fel. Un număr plus treizeci egal cincizeci.', s: { obiecte: talere([CUTIE, { w: '30' }], [{ w: '50' }]), creta: ['? + 30 = 50'] } },
  { c: 'B', q: { text: '50 − 30 = ?', rostit: 'Luăm treizeci din ambele părți. Cincizeci minus treizeci. Ce număr este în cutie?', var: [20, 80, 30], corect: 20, bine: 'Perfect! În cutie sunt douăzeci, pentru că douăzeci plus treizeci fac cincizeci.', rau: 'Cinci zeci minus trei zeci fac două zeci: douăzeci.' }, s: { obiecte: talere([CUTIE, { w: '30', tai: true }], [{ w: '50 − 30', lumina: true }]) } },
  { c: 'C', poza: 'gandeste', t: 'Și la scădere? Un număr minus patru egal nouă.', s: { obiecte: talere([{ w: '? − 4', bg: '#fde68a' }], [{ w: '9' }]), creta: ['? − 4 = 9'] } },
  { c: 'B', poza: 'arata', t: 'Din cutie au plecat patru și au rămas nouă. Punem câte patru în ambele părți: în stânga, cutia se umple la loc. În dreapta avem nouă plus patru.', s: { obiecte: talere([{ w: '? − 4', bg: '#fde68a', m: 30, x: 98 }, { w: '+ 4', bg: VERDE, m: 30, x: 192 }], [{ w: '9', x: 440 }, { w: '+ 4', bg: VERDE, x: 520 }]), creta: ['? − 4 = 9', '? = 9 + 4'] } },
  { c: 'B', q: { text: '9 + 4 = ?', rostit: 'Nouă plus patru. Ce număr era în cutie?', var: [13, 5, 12], corect: 13, bine: 'Super! În cutie era treisprezece. Proba: treisprezece minus patru egal nouă.', rau: 'Nouă plus unu fac zece, și încă trei fac treisprezece.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte metoda balanței.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Metoda balanței', randuri: ['Balanța stă dreaptă când în stânga e cât în dreapta.', 'Luăm la fel din ambele părți: cutia + 5 = 12, cutia = 12 − 5 = 7.', 'La final facem proba: 7 + 5 = 12.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ia același număr din ambele părți ale balanței: din total scazi numărul pe care îl știi. Apoi fă proba.' });
  return [
    e('? + 6 = 14', 'Un număr plus șase egal paisprezece. Care este numărul?', 8, [20, 7]),
    e('9 + ? = 17', 'Nouă plus un număr egal șaptesprezece. Care este numărul?', 8, [26, 9]),
    e('? + 20 = 60', 'Un număr plus douăzeci egal șaizeci. Care este numărul?', 40, [80, 30]),
    e('? + 7 = 25', 'Un număr plus șapte egal douăzeci și cinci. Care este numărul?', 18, [32, 17]),
    e('? − 3 = 8', 'Un număr minus trei egal opt. Care este numărul?', 11, [5, 10]),
    e('⚖️ Stânga: ? și 4. Dreapta: 10.', 'Pe balanță, în stânga sunt o cutie și patru. În dreapta sunt zece. Ce număr este în cutie?', 6, [14, 4]),
  ];
}
