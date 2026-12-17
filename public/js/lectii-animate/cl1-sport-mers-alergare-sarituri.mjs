// Educație fizică, clasa I: Mersul fandat, alergarea cu obiecte, săriturile de pe un picior și de pe ambele (șotronul). Profesor: Iepu.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-sport-mers-alergare-sarituri', titlu: 'Mers fandat, alergare și sărituri', icon: '🦘', clasa: 1, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/sotron/', programa: ['1-educatie-fizica-mers-alergare-sarituri'] };
export const CAPITOLE = ['Pornim', 'Mersul fandat', 'Alergarea cu obiecte', 'Săriturile', 'Regula'];

// un șotron: căsuțele singure (un picior) și perechile (ambele picioare)
const casuta = (n, x, y, lum) => ({ k: `s${n}`, w: String(n), box: true, m: 28, x, y, ...(lum ? { lumina: true } : {}) });
const sotron = (lum) => [
  casuta(1, 312, 350, lum === 1), casuta(2, 312, 285, lum === 1), casuta(3, 272, 220, lum === 2), casuta(4, 352, 220, lum === 2),
  casuta(5, 312, 155, lum === 1), casuta(6, 272, 90, lum === 2), casuta(7, 352, 90, lum === 2), { k: 'cer', w: 'CER', box: true, m: 24, bg: '#bfdbfe', x: 312, y: 30 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm trei mișcări noi: mersul fandat, alergarea cu obiecte și săriturile pe un singur picior.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mersul fandat: facem un pas mare înainte și coborâm încet, până când genunchiul din spate aproape atinge podeaua.', s: { obiecte: [{ k: 'd', e: '🤺', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Cuvântul fandare vine de la scrimă, unde sportivul face un pas lung înainte. Genunchiul din față stă deasupra gleznei, iar spatele rămâne drept.' },
  { c: 'C', poza: 'bucuros', t: 'Pot să încerc acum, cu pași de uriaș?' },
  { c: 'B', poza: 'bucuros', t: 'Da, dacă ai loc liber în față. Încet, fără grabă, apoi faci pasul următor cu celălalt picior.' },
  { c: 'B', q: { text: 'La mersul fandat, cum este spatele?', var: ['drept', 'cocoșat', 'aplecat mult'], corect: 'drept', bine: 'Corect! Spatele drept, privirea înainte.', rau: 'La mersul fandat spatele rămâne drept.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Alergarea cu obiecte: ducem o minge, un săculeț sau bastonul de ștafetă. Mingea o ținem la piept, cu ambele mâini, iar bastonul, strâns în palmă.', s: { obiecte: [{ k: 'minge', e: '⚽', x: 200, y: 160, m: 100 }, { k: 'sac', e: '👝', x: 424, y: 160, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'La jocul cu transport de obiecte ducem obiectul până la țintă, îl punem jos încet, nu îl aruncăm, și ne întoarcem după altul. Alergăm la sală sau afară, nu printre mobile.' },
  { c: 'B', q: { text: 'Cum ținem mingea când alergăm cu ea?', var: ['strâns la piept', 'sub picior', 'pe cap'], corect: 'strâns la piept', bine: 'Bravo! Așa nu ne scapă.', rau: 'Mingea o ținem la piept, cu ambele mâini.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe ambele picioare știm să sărim, ca broscuța. Acum sărim și pe un singur picior, ca la șotron!', s: { obiecte: sotron() } },
  { c: 'B', poza: 'arata', t: 'La șotron, în căsuța singură sărim pe un picior, iar în căsuțele pereche aterizăm pe ambele picioare, câte unul în fiecare căsuță.', s: { obiecte: sotron(2) } },
  { c: 'C', poza: 'gandeste', t: 'Pe care picior sar?' },
  { c: 'B', poza: 'bucuros', t: 'Pe oricare! E bine să le exersezi pe amândouă: o dată pe dreptul, o dată pe stângul.', s: { obiecte: sotron(1) } },
  { c: 'B', q: { text: 'La șotron, în căsuța singură sărim pe...', var: ['un picior', 'ambele picioare', 'mâini'], corect: 'un picior', bine: 'Corect! Iar în perechi, pe ambele.', rau: 'În căsuța singură sărim pe un picior.' } },
  { c: 'B', poza: 'arata', t: 'Acasă sărim doar pe covor, în spațiu liber. Nu sărim pe pat, pe scaun sau pe canapea.', s: { obiecte: [{ k: 'covor', e: '🟫', x: 312, y: 170, m: 120, lumina: true }] } },
  { c: 'B', q: { text: 'Unde sărim acasă?', var: ['pe covor', 'pe pat', 'pe canapea'], corect: 'pe covor', bine: 'Bravo! Acolo e sigur.', rau: 'Acasă sărim doar pe covor, unde avem loc liber.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: la fandare spatele e drept, obiectul îl ducem cu grijă, iar sărim când pe un picior, când pe amândouă.', s: { obiecte: [], card: { titlu: '⭐ Mers, alergare, sărituri', randuri: ['Fandat: pas mare, spatele drept', 'Duc obiectul cu grijă', 'Sar pe un picior și pe ambele'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La fandare facem un pas mare, cu spatele drept. Obiectele le ducem cu grijă. La șotron sărim pe un picior în căsuța singură și pe ambele în perechi.' });
  return [
    e('🤺 Pasul mare, cu genunchiul din spate coborât, se numește...', 'Pasul mare, cu genunchiul din spate coborât, cum se numește?', 'fandare', ['ghemuire', 'rostogolire']),
    e('La fandare, genunchiul din față stă deasupra...', null, 'gleznei', ['capului', 'mâinii']),
    e('Obiectul ajuns la țintă îl...', null, 'punem jos încet', ['aruncăm departe', 'călcăm']),
    e('🐸 Ca broscuța sărim pe...', 'Ca broscuța, pe ce sărim?', 'ambele picioare', ['un picior', 'mâini']),
    e('Bastonul de ștafetă îl ținem...', null, 'strâns în palmă', ['între dinți', 'pe cap']),
    e('Exersăm săriturile pe un picior, apoi și pe...', null, 'celălalt picior', ['un deget', 'o mână']),
  ];
}
