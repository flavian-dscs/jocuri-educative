// Educație nutrițională (opțional), clasa pregătitoare: Fructe spălate, alimente păstrate corect. Profesor: Labo.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-nutritie-alimente-spalate', titlu: 'Fructe spălate, alimente păstrate corect', icon: '🍏', clasa: 0, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-educatie-nutritionala-alimente-spalate-si-pastrate'] };
export const CAPITOLE = ['Pornim', 'Spălăm', 'Păstrăm', 'Local și de sezon', 'Regula'];

const FRIGIDER = { k: 'frig', box: true, w: '🧊 frigider', bg: '#e3f2fd', c: '#1565c0', x: 312, y: 80, m: 30 };
const CAMARA = { k: 'camara', box: true, w: '🚪 cămară', bg: '#fff3e0', c: '#6d4c41', x: 312, y: 80, m: 30 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi învățăm cum avem grijă de alimente.' },
  { c: 'C', poza: 'gandeste', t: 'Mărul e frumos și lucios. Îl mănânc direct?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai întâi îl speli! Pe coajă pot fi praf și microbi.', s: { obiecte: rand([['mar', '🍎'], ['microb', '🦠']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Fructele și legumele le spălăm bine sub apă curgătoare, înainte să le mâncăm.', s: { obiecte: [{ k: 'apa', e: '🚰', x: 312, y: 80, m: 80 }, ...rand([['mar', '🍎'], ['morcov', '🥕'], ['struguri', '🍇']], 210, { m: 80 })] } },
  { c: 'B', poza: 'arata', t: 'Se spală și cireșele, și strugurii, și salata!', s: { obiecte: rand([['cirese', '🍒', 'cireșe'], ['struguri', '🍇', 'struguri'], ['salata', '🥬', 'salată']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce facem cu un măr înainte să-l mâncăm?', var: ['îl spălăm', 'îl aruncăm', 'îl ascundem'], corect: 'îl spălăm', bine: 'Corect! Îl spălăm sub apă.', rau: 'Fructele le spălăm înainte să le mâncăm.' }, s: { obiecte: [{ k: 'mar', e: '🍎', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Unele alimente stau în frigider, la rece: laptele, iaurtul, brânza și carnea.', s: { obiecte: [FRIGIDER, ...rand([['lapte', '🥛'], ['iaurt', '🥣'], ['branza', '🧀'], ['carne', '🥩']], 210, { m: 70 })] } },
  { c: 'B', poza: 'arata', t: 'Altele stau în cămară, în pungi sau cutii bine închise: făina, orezul, pastele.', s: { obiecte: [CAMARA, ...rand([['faina', '🌾', 'făină'], ['orez', '🍚', 'orez'], ['paste', '🍝', 'paste']], 210, { m: 70 })] } },
  { c: 'C', poza: 'gandeste', t: 'De ce le închidem bine?' },
  { c: 'B', poza: 'arata', t: 'Ca să rămână curate și proaspete, fără praf și fără gâze.', s: { obiecte: [{ k: 'cutie', box: true, w: '📦 bine închis', bg: '#fff3e0', c: '#6d4c41', x: 312, y: 150, m: 32 }] } },
  { c: 'B', q: { text: 'Unde ținem laptele?', var: ['în frigider', 'la soare', 'în ghiozdan'], corect: 'în frigider', bine: 'Bravo! Laptele stă la rece, în frigider.', rau: 'Laptele se ține în frigider, ca să nu se strice.' }, s: { obiecte: [{ k: 'lapte', e: '🥛', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Cum păstrăm făina?', var: ['în pungă închisă', 'deschisă, pe jos', 'în apă'], corect: 'în pungă închisă', bine: 'Corect! Într-o pungă bine închisă.', rau: 'Făina stă într-o pungă sau o cutie bine închisă.' }, s: { obiecte: [{ k: 'faina', e: '🌾', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Produsele locale cresc aproape de noi, în grădinile și livezile din țara noastră.', s: { obiecte: rand([['casa', '🏡', 'grădină'], ['livada', '🌳', 'livadă'], ['cos', '🧺', 'piață']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Produsele de sezon se coc acum. Ajung repede la noi, proaspete și gustoase.', s: { obiecte: rand([['mar', '🍎', 'toamna'], ['cirese', '🍒', 'vara']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Cum sunt fructele de sezon?', var: ['proaspete și gustoase', 'vechi și moi', 'de plastic'], corect: 'proaspete și gustoase', bine: 'Bravo! Fructele de sezon sunt proaspete.', rau: 'Fructele de sezon sunt proaspete, pentru că s-au copt acum.' }, s: { obiecte: [{ k: 'cos', e: '🧺', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Acasă, ajută un adult să spele fructele pentru gustare.', s: { obiecte: rand([['apa', '🚰'], ['fructe', '🍎']], 150, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu spăl merele și le șterg cu un prosop curat!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ Grijă de alimente', randuri: ['Spăl fructele și legumele', 'Lapte, brânză, carne: în frigider', 'Făină, orez: bine închise', 'Aleg produse locale, de sezon'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Spălăm fructele. Laptele și carnea stau în frigider. Făina stă bine închisă.' });
  return [
    e('🍇 Strugurii îi mâncăm după ce îi...', 'spălăm', ['scăpăm pe jos', 'ascundem']),
    e('🥛 Laptele stă...', 'în frigider', ['la soare', 'în dulapul cu haine']),
    e('🧀 Brânza o ținem...', 'la rece', ['la cald', 'pe calorifer']),
    e('🍚 Orezul îl păstrăm...', 'în cutie închisă', ['deschis, pe jos', 'în apă']),
    e('Fructele le spălăm cu...', 'apă curată', ['suc', 'lapte']),
    e('Produsele locale cresc...', 'aproape de noi', ['pe Lună', 'în frigider']),
    e('Fructele de sezon sunt...', 'proaspete', ['stricate', 'de plastic']),
    e('🥩 Carnea crudă stă...', 'în frigider', ['la soare', 'în ghiozdan']),
    e('Pe coaja fructelor nespălate pot fi...', 'praf și microbi', ['bomboane', 'jucării']),
  ];
}
