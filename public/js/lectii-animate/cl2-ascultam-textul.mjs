// Comunicare în limba română, clasa a II-a: ascultăm povestea originală „Felinarul pierdut” și aflăm personajul
// principal și pe cele secundare, locul și timpul (care se pot schimba), ordinea întâmplărilor și de ce s-au petrecut. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-ascultam-textul', titlu: 'Ascultăm un text: personaje, loc, timp, ordine', icon: '🏮', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-ascultam-textul'] };
export const CAPITOLE = ['Pornim', 'Povestea', 'Cine, unde, când', 'În ordine', 'Regula'];

const TITLU = { k: 'tit', w: 'Felinarul pierdut', box: true, bg: '#fde68a', m: 30, x: 312, y: 45 };
const TUP = { k: 'tup', e: '🐰', l: 'Țup', x: 140, y: 230, m: 90 };
const FELINAR = { k: 'fel', e: '🏮', x: 312, y: 250, m: 80 };
const PERS = rand([['tup', '🐰', 'Țup'], ['riri', '🐿️', 'Riri'], ['ina', '🦉', 'Ina']], 180, { m: 100 });
const INTAMPLARI = [
  ['i4', 'Țup primește un fular.'],
  ['i1', 'Țup găsește felinarul.'],
  ['i3', 'Țup duce felinarul la Ina.'],
  ['i2', 'Riri îi spune al cui e.'],
];
const AMESTEC = coloanaCuv(INTAMPLARI, 90, { m: 24 }, 75);
const ORDINE = coloanaCuv([...INTAMPLARI].sort((a, b) => a[0].localeCompare(b[0])).map(([k, w]) => [k, `${k[1]}. ${w}`]), 90, { m: 24, bg: '#bbf7d0' }, 75);
const intrebare = (w) => ({ k: 'iq', w, box: true, m: 24, x: 312, y: 345 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ascultăm o poveste mai lungă. Apoi aflăm cine sunt personajele, unde și când se petrece și în ce ordine s-au întâmplat lucrurile.' },
  { c: 'C', poza: 'bucuros', t: 'Îmi fac filmul în minte și ascult!' },
  { c: 'B', poza: 'arata', t: 'Fii {atent} la cuvintele care arată locul și timpul. Povestea se numește: Felinarul pierdut.', s: { obiecte: [TITLU, { ...FELINAR, y: 200, m: 130 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Într-o seară de iarnă, iepurașul Țup se întorcea acasă prin pădure. Lângă stejarul cel bătrân, a văzut în zăpadă un felinar mic, care încă lumina.', s: { obiecte: [TITLU, { k: 'luna', e: '🌙❄️', x: 470, y: 120, m: 60 }, { k: 'stej', e: '🌳', x: 470, y: 250, m: 110 }, TUP, FELINAR] } },
  { c: 'B', poza: 'arata', t: 'Al cui o fi? s-a întrebat Țup. A întrebat-o pe veverița Riri, care tocmai închidea fereastra scorburii. Riri a spus: Cred că e al bufniței Ina.', s: { obiecte: [TITLU, { k: 'riri', e: '🐿️', l: 'Riri', x: 470, y: 200, m: 90 }, TUP, FELINAR] } },
  { c: 'B', poza: 'arata', t: 'Țup a pornit prin zăpada mare până la scorbura bufniței. Bufnița Ina era bătrână și nu mai vedea bine. Își căuta felinarul de o oră.', s: { obiecte: [TITLU, { k: 'ina', e: '🦉', l: 'Ina', x: 470, y: 200, m: 90 }, { ...TUP, x: 240 }, { ...FELINAR, x: 360, lumina: true }] } },
  { c: 'B', poza: 'arata', t: 'A doua zi dimineață, la ușa lui Țup era un fular roșu, tricotat de Ina, și un bilet: Mulțumesc, prietene!', s: { obiecte: [TITLU, { k: 'soare', e: '☀️', x: 470, y: 120, m: 60 }, { k: 'fular', e: '🧣', x: 312, y: 190, m: 100 }, { k: 'bil', w: 'Mulțumesc, prietene!', box: true, m: 24, x: 312, y: 310 }, TUP] } },
  { c: 'C', poza: 'gandeste', t: 'Țup a mers prin zăpadă, deși era frig și întuneric. Ce suflet bun are!' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Povestea are trei personaje. Personajul principal este cel despre care se vorbește cel mai mult. Celelalte sunt personaje secundare.', s: { obiecte: PERS } },
  { c: 'B', q: { text: 'Cine este personajul principal?', var: ['iepurașul Țup', 'veverița Riri', 'bufnița Ina'], corect: 'iepurașul Țup', bine: 'Bravo! Țup apare de la început până la sfârșit.', rau: 'Povestea vorbește cel mai mult despre iepurașul Țup. El este personajul principal.' }, s: { obiecte: [...PERS, intrebare('Personajul principal?')] } },
  { c: 'B', poza: 'arata', t: 'Locul și timpul se pot schimba în poveste. Totul începe într-o seară de iarnă, în pădure. Se termină a doua zi dimineață, la ușa lui Țup.', s: { obiecte: coloanaCuv([['u1', 'Unde? în pădure ➜ la ușa lui Țup'], ['c1', 'Când? seara ➜ a doua zi dimineață']], 140, { m: 22, bg: '#bfdbfe' }, 110) } },
  { c: 'B', q: { text: 'Unde a găsit Țup felinarul?', var: ['lângă stejarul bătrân', 'în scorbura Inei', 'la ușa lui'], corect: 'lângă stejarul bătrân', bine: 'Corect! Felinarul era în zăpadă, lângă stejarul cel bătrân.', rau: 'Țup a găsit felinarul în zăpadă, lângă stejarul cel bătrân.' }, s: { obiecte: [{ k: 'stej', e: '🌳', x: 312, y: 160, m: 130 }, intrebare('Unde?')] } },
  { c: 'B', q: { text: 'Când a primit Țup fularul?', var: ['a doua zi dimineață', 'în aceeași seară', 'vara'], corect: 'a doua zi dimineață', bine: 'Bravo! Cuvintele a doua zi arată că timpul a trecut.', rau: 'Fularul era la ușă a doua zi dimineață.' }, s: { obiecte: [{ k: 'fular', e: '🧣', x: 312, y: 160, m: 130 }, intrebare('Când?')] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum punem întâmplările în ordine. Pe tablă s-au amestecat. Ne ajută cuvintele într-o seară, apoi și a doua zi.', s: { obiecte: AMESTEC } },
  { c: 'B', q: { text: 'Ce s-a întâmplat după ce a vorbit Riri?', var: ['Țup a dus felinarul', 'Țup a găsit felinarul', 'Țup a primit fularul'], corect: 'Țup a dus felinarul', bine: 'Bravo! După sfatul lui Riri, Țup a pornit spre scorbura Inei.', rau: 'După ce a vorbit Riri, Țup a dus felinarul la bufnița Ina.' }, s: { obiecte: cu(AMESTEC, 'i2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Întâi găsește felinarul, apoi o întreabă pe Riri, apoi îl duce la Ina, iar la sfârșit primește fularul!', s: { obiecte: ORDINE } },
  { c: 'B', q: { text: 'De ce i-a dăruit Ina un fular?', var: ['ca să-i mulțumească', 'era ziua lui', 'din greșeală'], corect: 'ca să-i mulțumească', bine: 'Perfect! Biletul spunea: Mulțumesc, prietene! O faptă bună aduce bucurie.', rau: 'Ina i-a mulțumit pentru că i-a adus felinarul. Biletul spunea: Mulțumesc, prietene!' }, s: { obiecte: [{ k: 'fular', e: '🧣', x: 312, y: 150, m: 110 }, { k: 'bil', w: 'Mulțumesc, prietene!', box: true, m: 24, x: 312, y: 290 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce urmărim când ascultăm un text.', s: { obiecte: [], card: { titlu: '⭐ Ascultăm un text', randuri: ['Personajul principal și personajele secundare.', 'Locul și timpul: unde și când, chiar dacă se schimbă.', 'Ordinea: într-o seară, apoi, a doua zi.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Amintește-ți povestea Felinarul pierdut.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('În ce anotimp începe povestea?', null, 'iarna', ['vara', 'primăvara']),
    e('Cine i-a spus lui Țup al cui e felinarul?', null, 'veverița Riri', ['bufnița Ina', 'un urs']),
    e('De ce își căuta Ina felinarul de mult?', null, 'nu mai vedea bine', ['era supărată', 'dormea']),
    e('Ce a primit Țup?', null, 'un fular roșu', ['o căciulă', 'un felinar nou']),
    e('Ce întâmplare este prima?', null, 'Țup găsește felinarul.', ['Țup primește fularul.', 'Riri vorbește.']),
    e('Personajul principal este…', 'Personajul principal este:', 'cel mai important', ['cel mai mic', 'cel care apare ultimul'], 'Personajul principal este cel despre care se vorbește cel mai mult.'),
  ];
}
