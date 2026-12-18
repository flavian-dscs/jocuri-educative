// Muzică și mișcare, clasa a II-a: Sunete egale și pauza: jetonul pauzei (semnul Z), bătaia tăcută, citim și batem ritmuri cu pauză. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-pauza', titlu: 'Sunete egale și pauza', icon: '🤫', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['2-muzica-sunete-egale-pauza'] };
export const CAPITOLE = ['Pornim', 'Sunete egale', 'Pauza', 'Citim cu pauză', 'Regula'];

// Jetoane: 'ta' (linia lungă), 'ti' (două linii scurte), 'z' (pauza, desenată ca un Z).
const JET = { ta: { w: '━━━━', bg: '#bfdbfe', l: 'ta' }, ti: { w: '━━  ━━', bg: '#fde68a', l: 'ti-ti' }, z: { w: 'Z', bg: '#e9d5ff', l: 'pauză 🤫' } };
const sir = (tipuri, y = 170, etichete = []) => tipuri.map((t, i) => ({ k: `j${i}`, ...JET[t], box: true, m: 30, x: Math.round((624 * (i + 1)) / (tipuri.length + 1)), y, ...(etichete[i] ? { l: etichete[i] } : {}) }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi deja jetoanele ta și ti-ti. Azi aflăm ce sunt sunetele egale și facem cunoștință cu un jeton nou: pauza, adică liniștea din muzică.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Sunetele egale țin fiecare la fel de mult. Ascultă picăturile de la robinet: pic, pic, pic, pic. Pe tablă le scriem cu jetoane la fel: ta, ta, ta, ta.', s: { obiecte: [...sir(['ta', 'ta', 'ta', 'ta'], 210, ['pic', 'pic', 'pic', 'pic']), { k: 'pic', e: '💧', x: 312, y: 80, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Pașii la paradă sunt egali, la fel și tic-tacul ceasului. Niciun sunet nu e mai lung, niciunul mai scurt.' },
  { c: 'B', q: { text: 'Ta, ta, ti-ti, ta. Sunt toate sunetele egale?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Sunetele din ti-ti sunt mai scurte decât ta.', rau: 'Nu sunt egale: ti-ti are două sunete mai scurte decât ta.' }, s: { obiecte: sir(['ta', 'ta', 'ti', 'ta'], 170) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori muzica tace o clipă. Această tăcere se numește pauză. Pe jeton o desenăm cu un semn care seamănă cu litera Z.', s: { obiecte: [{ k: 'j0', ...JET.z, box: true, m: 60, x: 312, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Pauza nu înseamnă că s-a terminat cântecul. Ea ține cât un ta, doar că atunci nu se aude nimic. Bătaia egală merge mai departe, în gând.' },
  { c: 'C', poza: 'gandeste', t: 'Deci pauza e o bătaie tăcută?' },
  { c: 'B', poza: 'bucuros', t: 'Frumos spus! Ca să nu sărim peste ea, la pauză deschidem palmele în lateral, fără zgomot. Așa o simțim în corp, dar nu o auzim.' },
  { c: 'B', q: { text: 'Ce facem la jetonul pauzei?', var: ['tăcem o bătaie', 'batem mai tare', 'batem de două ori'], corect: 'tăcem o bătaie', bine: 'Corect! Pauza este o bătaie tăcută.', rau: 'La pauză tăcem cât ține o bătaie și deschidem palmele fără zgomot.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ciocănitoarea bate în copac: cioc, cioc, cioc, apoi tace o bătaie și ascultă. Pe jetoane: ta, ta, ta, pauză.', s: { obiecte: [...sir(['ta', 'ta', 'ta', 'z'], 210, ['cioc', 'cioc', 'cioc', 'pauză 🤫']), { k: 'pic', e: '🐦', x: 312, y: 80, m: 70 }] } },
  { c: 'C', poza: 'bucuros', t: 'Cioc, cioc, cioc, liniște! Am ținut pauza fără să mă grăbesc!' },
  { c: 'B', q: { text: 'Ta, ta, pauză, ta. Câte sunete se aud?', var: ['trei', 'patru', 'două'], corect: 'trei', bine: 'Bravo! Sunt patru bătăi, dar pe una dintre ele tăcem.', rau: 'Pauza nu se aude. Rămân trei sunete: ta, ta și ta.' }, s: { obiecte: sir(['ta', 'ta', 'z', 'ta'], 170) } },
  { c: 'B', q: { text: 'Cât ține jetonul pauzei?', var: ['cât un ta', 'tot cântecul', 'nicio bătaie'], corect: 'cât un ta', bine: 'Corect! O bătaie întreagă de liniște.', rau: 'Pauza ține cât un ta: o bătaie întreagă, dar tăcută.' } },
  { c: 'B', poza: 'arata', t: 'Acum ne mișcăm! Pe ta facem un pas, pe ti-ti doi pași mărunți, iar pe pauză înghețăm ca o statuie. Apoi pornim din nou, exact pe bătaie.', s: { obiecte: [...sir(['ta', 'ti', 'ta', 'z'], 210, ['pas', 'pași mărunți', 'pas', 'statuie']), { k: 'pic', e: '🗿', x: 312, y: 80, m: 70 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: sunetele egale țin la fel de mult. Pauza este o bătaie tăcută, iar bătaia egală merge mai departe în gând.', s: { obiecte: [], card: { titlu: '⭐ Sunete egale și pauza', randuri: ['Sunete egale: ta, ta, ta, ta', 'Pauza (Z): o bătaie în care tăcem', 'La pauză numărăm în gând și nu ne grăbim'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Sunetele egale țin la fel de mult. Pauza, desenată ca un Z, este o bătaie în care tăcem: ține cât un ta.' });
  return [
    e('Tăcerea dintr-un cântec se numește...', null, 'pauză', ['refren', 'solist']),
    e('Pic, pic, pic, pic. Sunetele sunt...', null, 'egale', ['tot mai lungi', 'tot mai scurte']),
    e('🤫 Jetonul pauzei seamănă cu litera...', 'Jetonul pauzei seamănă cu ce literă?', 'Z', ['O', 'A']),
    e('Ta, pauză, ta, ta. Câte sunete se aud?', null, 'trei', ['patru', 'unul']),
    e('În timpul pauzei, bătaia egală...', null, 'merge în gând', ['se termină', 'se grăbește']),
    e('În jocul nostru, la pauză...', null, 'înghețăm ca statuile', ['sărim', 'batem din palme']),
  ];
}
