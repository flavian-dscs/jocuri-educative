// Opțional „Start în aventura cunoașterii Universului”, clasa I: Sistemul Solar – Universul, Soarele (o stea),
// cele opt planete, stelele și constelațiile („Diamante pe cer”). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'opt1-univers-sistemul-solar', titlu: 'Sistemul Solar: Soarele și planetele', icon: '🪐', clasa: 1, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-aventura-universului-sistemul-solar'] };
export const CAPITOLE = ['Pornim', 'Soarele, o stea', 'Planetele', 'Diamante pe cer', 'Regula'];

const SOARE = { k: 'soare', e: '☀️', l: 'Soarele', x: 55, y: 175, m: 100 };
// planetele în zigzag (sus, jos), ca etichetele să nu se suprapună
const pl = (k, e, l, x, m, i) => ({ k, e, l, x, y: i % 2 ? 235 : 115, m });
const STANCOASE = [pl('mercur', '🟤', 'Mercur', 135, 30, 0), pl('venus', '🟡', 'Venus', 195, 38, 1), pl('pamant', '🌍', 'Pământ', 255, 42, 2), pl('marte', '🔴', 'Marte', 315, 34, 3)];
const URIASE = [pl('jupiter', '🟠', 'Jupiter', 380, 76, 4), pl('saturn', '🪐', 'Saturn', 450, 68, 5), pl('uranus', '🔵', 'Uranus', 515, 50, 6), pl('neptun', '🔵', 'Neptun', 575, 48, 7)];
const SISTEM = [SOARE, ...STANCOASE, ...URIASE];
const STELE = [
  { k: 'st1', e: '⭐', x: 120, y: 120, m: 34 }, { k: 'st2', e: '⭐', x: 200, y: 110, m: 34 }, { k: 'st3', e: '⭐', x: 270, y: 130, m: 34 },
  { k: 'st4', e: '⭐', x: 340, y: 150, m: 34 }, { k: 'st5', e: '⭐', x: 360, y: 240, m: 34 }, { k: 'st6', e: '⭐', x: 470, y: 250, m: 34 }, { k: 'st7', e: '⭐', x: 480, y: 150, m: 34 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi zburăm cu mintea prin Sistemul Solar, casa Pământului în Univers.' },
  { c: 'C', poza: 'gandeste', t: 'Ce este Universul?', s: { obiecte: [{ k: 'cer', e: '🌌', x: 312, y: 160, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Universul este tot ce există: stelele, planetele, Luna, Soarele și tot spațiul dintre ele. Este atât de mare, încât nimeni nu știe unde se termină.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'În mijlocul Sistemului Solar este Soarele. Soarele este o stea: o minge uriașă de gaze fierbinți, care strălucește și ne dă lumină și căldură.', s: { obiecte: [{ k: 'soare', e: '☀️', l: 'Soarele, o stea', x: 312, y: 160, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Și stelele de pe cer sunt sori. Ni se par mici, ca niște puncte, pentru că sunt foarte, foarte departe de noi.', s: { obiecte: rand([['s1', '✨'], ['s2', '⭐'], ['s3', '✨'], ['s4', '⭐'], ['s5', '✨']], 160, { m: 40 }) } },
  { c: 'B', q: { text: 'Ce este Soarele?', var: ['o stea', 'o planetă', 'un nor'], corect: 'o stea', bine: 'Corect! Soarele este o stea, cea mai apropiată de noi.', rau: 'Soarele nu este o planetă. El este o stea care strălucește și ne dă lumină.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În jurul Soarelui se învârt opt planete. Fiecare are drumul ei, numit orbită.', s: { obiecte: SISTEM, creta: ['8 planete'], cretaY: 30 } },
  { c: 'B', poza: 'arata', t: 'Cele mai apropiate de Soare sunt Mercur, Venus, Pământul și Marte. Ele sunt planete din rocă, pe care ai putea păși.', s: { obiecte: [SOARE, ...STANCOASE.map((o) => ({ ...o, lumina: true })), ...URIASE], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Mai departe sunt Jupiter, Saturn, Uranus și Neptun. Sunt planete uriașe, făcute mai ales din gaze.', s: { obiecte: [SOARE, ...STANCOASE, ...URIASE.map((o) => ({ ...o, lumina: true }))] } },
  { c: 'B', poza: 'arata', t: 'Jupiter este cea mai mare planetă. Saturn are cele mai frumoase inele, făcute din bucăți de gheață și de rocă.', s: { obiecte: [{ k: 'jupiter', e: '🟠', l: 'Jupiter', x: 200, y: 160, m: 130 }, { k: 'saturn', e: '🪐', l: 'Saturn', x: 430, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Pământul este a treia planetă de la Soare. Este singura planetă pe care știm că există viață.', s: { obiecte: [SOARE, ...STANCOASE.map((o) => (o.k === 'pamant' ? { ...o, lumina: true } : o)), ...URIASE] } },
  { c: 'B', q: { text: 'Câte planete se învârt în jurul Soarelui?', var: ['opt', 'trei', 'zece'], corect: 'opt', bine: 'Bravo! În jurul Soarelui se învârt opt planete.', rau: 'Să le numărăm: Mercur, Venus, Pământ, Marte, Jupiter, Saturn, Uranus, Neptun. Sunt opt planete.' } },
  { c: 'B', q: { text: 'Care este cea mai mare planetă?', var: ['Jupiter', 'Pământul', 'Marte'], corect: 'Jupiter', bine: 'Corect! Jupiter este cea mai mare planetă din Sistemul Solar.', rau: 'Pământul și Marte sunt planete mici, din rocă. Cea mai mare este Jupiter.' }, s: { obiecte: SISTEM } },
  { c: 'C', poza: 'gandeste', t: 'Cum pot ține minte ordinea planetelor?' },
  { c: 'B', poza: 'arata', t: 'Le poți număra pe degete, de la Soare spre margine: Mercur, Venus, Pământ, Marte, Jupiter, Saturn, Uranus, Neptun.', s: { obiecte: SISTEM.map((o) => ({ ...o, lumina: true })) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Noaptea, pe cerul senin, stelele strălucesc ca niște diamante. Oamenii de demult au unit stelele cu linii închipuite și au văzut în ele desene.', s: { obiecte: STELE } },
  { c: 'B', poza: 'arata', t: 'Aceste desene se numesc constelații. Una dintre cele mai ușor de găsit este Carul Mare: șapte stele care arată ca un car cu oiște.', s: { obiecte: [...STELE.map((o) => ({ ...o, lumina: true })), { k: 'nume', w: 'Carul Mare', box: true, m: 22, bg: '#1e3a8a', c: '#ffffff', x: 312, y: 320 }] } },
  { c: 'B', q: { text: 'Cum se numesc desenele făcute din stele?', var: ['constelații', 'planete', 'orbite'], corect: 'constelații', bine: 'Bravo! Constelațiile sunt desene închipuite, făcute din stele.', rau: 'Planetele se învârt în jurul Soarelui. Desenele făcute din stele se numesc constelații.' } },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă: într-o seară senină, ieși cu un adult și caută pe cer Carul Mare. Apoi desenează-l pe o foaie neagră, cu puncte galbene!' },
  { c: 'C', poza: 'bucuros', t: 'Eu o să desenez și tot Sistemul Solar, cu Soarele în mijloc!', s: { obiecte: SISTEM } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre Sistemul Solar!', s: { obiecte: [], card: { titlu: '⭐ Sistemul Solar', randuri: ['Soarele este o stea, în mijlocul Sistemului Solar.', 'În jurul lui se învârt 8 planete.', 'Pământul este a treia planetă de la Soare.', 'Constelațiile sunt desene făcute din stele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Soarele este o stea. În jurul lui se învârt opt planete: Mercur, Venus, Pământ, Marte, Jupiter, Saturn, Uranus, Neptun.' });
  return [
    e('Ce se află în mijlocul Sistemului Solar?', 'Soarele', ['Luna', 'Pământul']),
    e('A câta planetă de la Soare este Pământul?', 'a treia', ['prima', 'a opta']),
    e('Care planetă are inele frumoase?', 'Saturn', ['Mercur', 'Marte']),
    e('Drumul unei planete în jurul Soarelui se numește...', 'orbită', ['constelație', 'stea']),
    e('Stelele ni se par mici pentru că sunt...', 'foarte departe', ['foarte reci', 'jucării']),
    e('Pe ce planetă știm că există viață?', 'pe Pământ', ['pe Jupiter', 'pe Neptun']),
    e('Carul Mare este...', 'o constelație', ['o planetă', 'o rachetă']),
    e('Care planetă este mai aproape de Soare?', 'Mercur', ['Neptun', 'Saturn']),
    e('Universul este...', 'tot ce există', ['doar Pământul', 'doar Luna']),
  ];
}
