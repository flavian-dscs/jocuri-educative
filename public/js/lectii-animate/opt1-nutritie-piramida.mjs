// Educație nutrițională (opțional), clasa I: Piramida alimentelor – cât din fiecare grupă? Profesor: Labo.
import { cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-nutritie-piramida', titlu: 'Piramida alimentelor: cât din fiecare grupă?', icon: '🔺', clasa: 1, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-nutritionala-piramida-ponderea'] };
export const CAPITOLE = ['Pornim', 'Baza', 'Mijlocul', 'Vârful', 'Regula'];

const etaj = (k, w, bg, y, c = '#fff') => ({ k, box: true, w, bg, c, x: 312, y, m: 30 });
const VARF = etaj('varf', '🍰 🧈', '#e53935', 60);
const LACT = etaj('lact', '🥛 🧀 🐟 🥚 🍗', '#1e88e5', 140);
const LEG = etaj('leg', '🥕 🥦 🍎 🍐 🍇 🍅', '#43a047', 220);
const BAZA = etaj('baza', '🍞 🍚 🍝 🥣 🥔 🌽 🫓', '#f9a825', 300, '#333');
const PIRAMIDA = [VARF, LACT, LEG, BAZA];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi construim împreună piramida alimentelor.', s: { obiecte: [{ k: 'p', e: '🔺', x: 312, y: 160, m: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'O piramidă din mâncare? Cum adică?' },
  { c: 'B', poza: 'arata', t: 'E un desen care ne arată cât mâncăm din fiecare grupă. Jos, unde piramida e lată, sunt alimentele pe care le mâncăm cel mai des. Sus, unde e îngustă, sunt cele pe care le mâncăm foarte puțin.', s: { obiecte: PIRAMIDA } },
  { cap: 1, c: 'B', poza: 'arata', t: 'La bază stau cerealele: pâinea, orezul, pastele, fulgii de ovăz. Tot aici stau cartofii și porumbul. Ele ne dau energie.', s: { obiecte: cu(PIRAMIDA, 'baza', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Din această grupă mâncăm la fiecare masă. De aceea, etajul ei e cel mai lat.', s: { obiecte: cu(PIRAMIDA, 'baza', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce alimente stau la baza piramidei?', var: ['cerealele: pâine, orez, paste', 'dulciurile', 'untul'], corect: 'cerealele: pâine, orez, paste', bine: 'Bravo! Cerealele stau jos, la bază.', rau: 'La bază stau cerealele: pâinea, orezul, pastele. Dulciurile sunt sus, în vârf.' }, s: { obiecte: PIRAMIDA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Deasupra stau legumele și fructele. Și din ele mâncăm mult, în fiecare zi, de mai multe ori.', s: { obiecte: cu(PIRAMIDA, 'leg', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu mănânc un măr la pauză în fiecare zi!' },
  { c: 'B', poza: 'arata', t: 'Mai sus stau lactatele și grupa cu carne, pește, ouă și fasole. Din ele mâncăm zilnic, dar mai puțin.', s: { obiecte: cu(PIRAMIDA, 'lact', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Alimentele din aceeași grupă stau pe același etaj. Laptele și brânza stau împreună. Mărul și para stau împreună.', s: { obiecte: cu(PIRAMIDA, ['lact', 'leg'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe ce etaj stă brânza?', var: ['lângă lapte și iaurt', 'lângă bomboane', 'lângă pâine'], corect: 'lângă lapte și iaurt', bine: 'Corect! Brânza se face din lapte, deci stă cu lactatele.', rau: 'Brânza este un lactat, așa că stă pe etajul cu laptele și iaurtul.' }, s: { obiecte: PIRAMIDA } },
  { c: 'B', q: { text: 'Din ce mâncăm mai mult într-o zi?', var: ['din legume și fructe', 'din dulciuri'], corect: 'din legume și fructe', bine: 'Bravo! Legumele și fructele sunt jos, aproape de bază, deci mâncăm mult din ele.', rau: 'Legumele și fructele sunt jos, pe un etaj lat. Dulciurile sunt în vârf, deci mâncăm puțin din ele.' }, s: { obiecte: PIRAMIDA } },
  { cap: 3, c: 'B', poza: 'arata', t: 'În vârf, unde e cel mai îngust, stau dulciurile și grăsimile, cum sunt prăjiturile și untul.', s: { obiecte: cu(PIRAMIDA, 'varf', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Din ele mâncăm foarte puțin. Ele nu sunt interzise, dar nu ne ajută să creștem puternici.', s: { obiecte: cu(PIRAMIDA, 'varf', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce stau dulciurile în vârf?', var: ['pentru că mâncăm foarte puțin din ele', 'pentru că sunt cele mai importante', 'pentru că sunt grele'], corect: 'pentru că mâncăm foarte puțin din ele', bine: 'Perfect! Vârful e mic, la fel ca porția de dulciuri.', rau: 'Vârful este cel mai mic loc din piramidă. Acolo stă ce mâncăm foarte puțin: dulciurile.' }, s: { obiecte: PIRAMIDA } },
  { c: 'B', poza: 'arata', t: 'Și nu uita de apă și de mișcare! Ele ne ajută în fiecare zi, lângă toate etajele.', s: { obiecte: [...PIRAMIDA, { k: 'apa', e: '💧', x: 90, y: 300, m: 60 }, { k: 'joaca', e: '⚽', x: 534, y: 300, m: 60 }] } },
  { c: 'B', poza: 'arata', t: 'Activitate: desenează pe o foaie un triunghi mare, cu patru etaje. Desenează pe fiecare etaj alimentele tale preferate din grupa aceea.', s: { obiecte: [{ k: 'foaie', e: '📄', x: 230, y: 160, m: 110 }, { k: 'creion', e: '🖍️', x: 420, y: 160, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu desenez la bază pâine și orez, iar sus, în vârf, o prăjitură mică!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte piramida alimentelor!', s: { obiecte: [], card: { titlu: '⭐ Piramida alimentelor', randuri: ['Jos – cereale: cel mai des', 'Apoi – legume și fructe: mult', 'Mai sus – lactate, carne, pește, ouă: mai puțin', 'Vârful – dulciuri, grăsimi: foarte puțin'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Jos, unde piramida e lată, mâncăm mult. Sus, în vârful îngust, mâncăm foarte puțin.' });
  return [
    e('🔺 În vârful piramidei stau...', 'dulciurile', ['pâinea', 'legumele']),
    e('🍞 Pâinea stă...', 'la bază', ['în vârf', 'în afara piramidei']),
    e('🥦 Broccoli stă pe etajul cu...', 'legume și fructe', ['dulciuri', 'lactate']),
    e('🥛 Iaurtul stă lângă...', 'lapte și brânză', ['bomboane', 'orez']),
    e('🍰 Din prăjituri mâncăm...', 'foarte puțin', ['cel mai mult', 'la fiecare masă']),
    e('Partea lată a piramidei arată ce mâncăm...', 'cel mai des', ['niciodată', 'doar de ziua noastră']),
    e('🐟 Peștele stă pe un etaj cu...', 'carnea și ouăle', ['prăjiturile', 'stafidele']),
    e('💧 Ce ne ajută în fiecare zi, lângă mâncare?', 'apa și mișcarea', ['sucul acidulat', 'statul la televizor']),
  ];
}
