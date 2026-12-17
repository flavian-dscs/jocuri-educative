// Comunicare în limba română, clasa pregătitoare: Despre ce este vorba? Adevărat sau fals (după un text ascultat). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-adevarat-fals', titlu: 'Despre ce este vorba? Adevărat sau fals', icon: '✅', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-despre-ce-este-vorba'] };
export const CAPITOLE = ['Pornim', 'Ascultăm', 'Despre ce?', 'Adevărat sau fals', 'Regula'];

const AF = ['adevărat', 'fals'];
const SCENA = [
  { k: 'casa', e: '🏡', x: 120, y: 150, m: 110 },
  { k: 'fata', e: '👧', x: 290, y: 170, m: 90 },
  { k: 'cat', e: '🐶', x: 410, y: 210, m: 80 },
  { k: 'min', e: '🎾', x: 520, y: 240, m: 50 },
];
const BIFE = [
  { k: 'da', w: '✅ adevărat', box: true, m: 30, x: 200, y: 160, bg: '#bbf7d0' },
  { k: 'nu', w: '❌ fals', box: true, m: 30, x: 430, y: 160, bg: '#fecdd3' },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ascultăm o poveste scurtă, aflăm despre ce este vorba și ne jucăm de-a adevărat sau fals.' },
  { c: 'C', poza: 'bucuros', t: 'Sunt gata să ascult!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă! Maria are un cățel alb, pe nume Lăbuș. În fiecare dimineață, Lăbuș o așteaptă la poartă.', s: { obiecte: SCENA.filter((o) => o.k !== 'min') } },
  { c: 'B', poza: 'arata', t: 'După școală, Maria îi aruncă mingea, iar Lăbuș aleargă după ea și i-o aduce înapoi, dând din coadă.', s: { obiecte: SCENA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să spunem despre ce este vorba, ne întrebăm: despre cine este povestea și ce se întâmplă cel mai important?', s: { obiecte: SCENA } },
  { c: 'B', q: { text: 'Despre ce este vorba în poveste?', rostit: 'Despre ce este vorba în poveste?', var: ['despre Maria și cățelul ei', 'despre o pisică', 'despre o excursie'], corect: 'despre Maria și cățelul ei', bine: 'Bravo! Povestea este despre Maria și cățelul ei, Lăbuș.', rau: 'Povestea este despre Maria și cățelul ei, Lăbuș.' }, s: { obiecte: SCENA } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum jocul! Eu spun ceva despre poveste. Dacă așa a fost, spui adevărat. Dacă nu, spui fals.', s: { obiecte: BIFE } },
  { c: 'B', q: { text: 'Cățelul se numește Lăbuș.', rostit: 'Cățelul se numește Lăbuș. Adevărat sau fals?', var: AF, corect: 'adevărat', bine: 'Adevărat! Așa îl cheamă.', rau: 'Este adevărat: cățelul se numește Lăbuș.' }, s: { obiecte: SCENA } },
  { c: 'B', q: { text: 'Cățelul este negru.', rostit: 'Cățelul este negru. Adevărat sau fals?', var: AF, corect: 'fals', bine: 'Fals! Lăbuș este alb.', rau: 'Este fals: Lăbuș este un cățel alb.' }, s: { obiecte: SCENA } },
  { c: 'C', poza: 'gandeste', t: 'Lăbuș este alb! Am ținut minte.' },
  { c: 'B', q: { text: 'Lăbuș o așteaptă pe Maria la poartă.', rostit: 'Lăbuș o așteaptă pe Maria la poartă. Adevărat sau fals?', var: AF, corect: 'adevărat', bine: 'Adevărat! În fiecare dimineață.', rau: 'Este adevărat: o așteaptă la poartă în fiecare dimineață.' }, s: { obiecte: SCENA } },
  { c: 'B', q: { text: 'Maria îi aruncă un os.', rostit: 'Maria îi aruncă un os. Adevărat sau fals?', var: AF, corect: 'fals', bine: 'Fals! Maria îi aruncă mingea.', rau: 'Este fals: Maria îi aruncă mingea, nu un os.' }, s: { obiecte: SCENA } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ascultăm cu atenție până la sfârșit. Apoi putem spune despre ce este vorba și ce este adevărat.', s: { obiecte: [], card: { titlu: '⭐ Ascultăm cu atenție', randuri: ['Despre cine este povestea?', 'Ce se întâmplă?', 'Adevărat sau fals? Ne amintim!'] } } },
  FINAL,
];

export function exercitii() {
  const t = 'Ionuț plantează o floare în grădină și o udă în fiecare zi.';
  const e = (q, corect, var_ = AF) => ({ q: `${t} ${q}`, rostit: `Ascultă: ${t} ${q}`, var: var_, corect, ajutor: 'Ascultă din nou povestea și amintește-ți fiecare cuvânt.' });
  return [
    e('Despre ce este vorba?', 'despre o floare plantată', ['despre o floare plantată', 'despre un câine', 'despre mare']),
    e('Ionuț plantează o floare. Adevărat sau fals?', 'adevărat'),
    e('Ionuț plantează un copac. Adevărat sau fals?', 'fals'),
    e('Floarea este în grădină. Adevărat sau fals?', 'adevărat'),
    e('Ionuț o udă doar o dată. Adevărat sau fals?', 'fals'),
    e('Cine plantează floarea?', 'Ionuț', ['Ionuț', 'Maria', 'bunica']),
  ];
}
