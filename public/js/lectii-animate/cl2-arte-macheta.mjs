// Arte vizuale și abilități practice, clasa a II-a: macheta după o poveste populară, „Cei trei purceluși”:
// casa de paie, de lemne și de cărămidă, din cutii și materiale refolosibile; baza și proporțiile. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-macheta', titlu: 'Macheta: căsuțele celor trei purceluși', icon: '🐷', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-macheta-poveste'] };
export const CAPITOLE = ['Pornim', 'Povestea', 'Materialele', 'Construim', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi construim o machetă: o lume mică, după o poveste. Povestea este Cei trei purceluși.' },
  { c: 'B', poza: 'arata', t: 'O machetă arată în mic case, străzi sau peisaje. Și arhitecții fac machete, înainte să construiască o clădire adevărată.', s: { obiecte: [{ k: 'macheta', e: '🏘️', l: 'machetă', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'Ce este o machetă?', var: ['o lume în mic', 'un desen plat', 'un cântec'], corect: 'o lume în mic', bine: 'Corect! Macheta arată în mic locuri adevărate sau din povești.', rau: 'Macheta este o lume în mic, pe care o putem privi din toate părțile.' } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne amintim povestea: fiecare purceluș și-a făcut o casă. Primul a făcut-o din paie, al doilea din lemne, iar al treilea din cărămidă.', s: { obiecte: rand([['paie', '🌾', 'casa de paie'], ['lemne', '🪵', 'casa de lemne'], ['caramida', '🧱', 'casa de cărămidă']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Lupul a suflat și a dărâmat casa de paie, apoi casa de lemne. Casa de cărămidă a rămas în picioare, pentru că era cea mai trainică.', s: { obiecte: cu3() } },
  { c: 'B', q: { text: 'Care casă a rămas în picioare?', var: ['casa de cărămidă', 'casa de paie', 'casa de lemne'], corect: 'casa de cărămidă', bine: 'Bravo! Cărămida e tare, iar lupul n-a putut să o dărâme.', rau: 'Casa de cărămidă a rămas în picioare, pentru că era cea mai trainică.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Folosim materiale refolosibile: cutii de carton, tuburi de hârtie, capace, bețe de înghețată. Așa nu le aruncăm, ci le dăm o viață nouă.', s: { obiecte: rand([['cutie', '📦', 'cutii'], ['tub', '🧻', 'tuburi'], ['bete', '🍦', 'bețe']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare casă e o cutie mică. Pe prima lipim rafie sau fire de pai. Pe a doua lipim bețe de înghețată sau crenguțe. Pe a treia lipim dreptunghiuri roșii de hârtie, cărămizile.', s: { obiecte: coloanaCuv([['c1', '🌾 cutie + rafie sau pai'], ['c2', '🪵 cutie + bețe sau crenguțe'], ['c3', '🧱 cutie + cărămizi de hârtie']], 110) } },
  { c: 'B', q: { text: 'Cu ce îmbrăcăm cutia pentru casa de lemne?', var: ['bețe de înghețată', 'vată', 'nasturi'], corect: 'bețe de înghețată', bine: 'Corect! Bețele de lemn seamănă cu bârnele unei case.', rau: 'Pentru casa de lemne lipim bețe de înghețată sau crenguțe.' } },
  { c: 'C', poza: 'gandeste', t: 'Cum așez cărămizile de hârtie, ca să arate ca un zid adevărat?' },
  { c: 'B', poza: 'bucuros', t: 'Le punem pe rânduri, dar fiecare rând e mutat cu o jumătate de cărămidă. Așa lucrează și zidarii, ca zidul să fie puternic.', s: { obiecte: [{ k: 'zid', e: '🧱', x: 312, y: 150, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Baza machetei este un carton mare. Pe el pictăm iarba și un drum. Așezăm casele la distanță una de alta, ca să încapă și personajele.', s: { obiecte: [{ k: 'paie', e: '🛖', x: 130, y: 150, m: 80 }, { k: 'lemne', e: '🏠', x: 312, y: 150, m: 80 }, { k: 'caramida', e: '🏡', x: 494, y: 150, m: 80 }, { k: 'drum', w: 'iarbă · drum · copaci', x: 312, y: 270, m: 26, box: true, bg: '#bbf7d0' }] } },
  { c: 'B', poza: 'arata', t: 'Ușile și ferestrele le decupează un adult. Purcelușii și lupul îi modelăm din plastilină sau îi desenăm pe carton, cu un suport ca să stea în picioare.' },
  { c: 'B', poza: 'arata', t: 'Păstrăm proporțiile: purcelușii trebuie să încapă pe ușă, iar copacii sunt mai înalți decât casele.' },
  { c: 'B', q: { text: 'Ce trebuie să fie mai mare: ușa casei sau purcelușul?', var: ['ușa casei', 'purcelușul'], corect: 'ușa casei', bine: 'Bravo! Ușa e mai mare, ca purcelușul să poată intra.', rau: 'Ușa trebuie să fie mai mare, altfel purcelușul nu încape.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum putem juca toată povestea pe machetă!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: macheta arată povestea în mic. O facem din materiale refolosibile, pe o bază de carton, cu proporții potrivite.', s: { obiecte: [], card: { titlu: '⭐ Macheta după poveste', randuri: ['Macheta: o lume în mic', 'Paie · lemne · cărămidă, din cutii refolosite', 'Baza de carton · proporții potrivite'] } } },
  FINAL,
];

function cu3() {
  return [
    { k: 'paie', e: '🌾', l: 'dărâmată', tai: true, x: 156, y: 150, m: 90 },
    { k: 'lemne', e: '🪵', l: 'dărâmată', tai: true, x: 312, y: 150, m: 90 },
    { k: 'caramida', e: '🧱', l: 'rămâne', lumina: true, x: 468, y: 150, m: 90 },
  ];
}

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Macheta e o lume în mic. Casele purcelușilor sunt din paie, lemne și cărămidă. Folosim materiale refolosibile.' });
  return [
    e('O lume în mic, pe care o construim, se numește...', null, 'machetă', ['hartă', 'portret']),
    e('🐷 Câți purceluși sunt în poveste?', 'Câți purceluși sunt în poveste?', 'trei', ['doi', 'cinci']),
    e('🧱 Casa care a rămas în picioare era din...', 'Din ce era casa care a rămas în picioare?', 'cărămidă', ['paie', 'lemne']),
    e('📦 Casele machetei le facem din...', 'Din ce facem casele machetei?', 'cutii refolosite', ['cuburi de gheață', 'nisip ud']),
    e('Pentru casa de paie lipim pe cutie...', null, 'rafie sau pai', ['nasturi', 'cărămizi']),
    e('Purcelușii trebuie să încapă pe ușă: păstrăm...', null, 'proporțiile', ['culorile', 'lipiciul']),
  ];
}
