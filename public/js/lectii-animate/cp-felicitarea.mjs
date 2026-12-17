// Comunicare în limba română, clasa pregătitoare: Felicitarea – pentru cine, cu ce ocazie, urarea și de la
// cine; o facem cu desene, simboluri și litere de tipar decupate din reviste. Profesor: Bipo.
import { FINAL, rand, randCuv, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cp-felicitarea', titlu: 'Felicitarea', icon: '💌', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-felicitarea'] };
export const CAPITOLE = ['Pornim', 'Ce este', 'Părțile', 'O facem', 'Încearcă tu', 'Regula'];

// felicitarea de pe tablă: desenul și rândurile ei
const felicitare = (randuri, desen, lumina = null) => [
  { k: 'des', e: desen, x: 140, y: 190, m: 120, lumina: lumina === 'desen' },
  ...coloanaCuv(randuri.map((r, i) => [`r${i}`, r]), 90, { x: 410, m: 26 }, 70).map((o, i) => ({ ...o, lumina: lumina === i })),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi pregătim o surpriză pentru cineva drag: o felicitare!' },
  { c: 'C', poza: 'bucuros', t: 'Mâine e ziua bunicii! Îi fac o felicitare!', s: { obiecte: [{ k: 'g', e: '👵', x: 230, y: 160, m: 110 }, { k: 't', e: '🎂', x: 400, y: 160, m: 100 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Felicitarea este un mesaj frumos pe care îl dăruim cuiva la o sărbătoare: de ziua lui, de Crăciun, de Paște sau de 1 Martie.', s: { obiecte: rand([['z', '🎂', 'ziua'], ['c', '🎄', 'Crăciun'], ['p', '🥚', 'Paște'], ['m', '🌷', '1 Martie']], 170, { m: 80 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'O felicitare are patru părți. Prima: pentru cine este. De exemplu: Dragă bunico!', s: { obiecte: felicitare(['Dragă bunico,', 'La mulți ani!', 'Cu drag, Ana'], '🎂', 0) } },
  { c: 'B', poza: 'arata', t: 'A doua: urarea, adică ce îi dorim. La mulți ani! Sănătate! Crăciun fericit!', s: { obiecte: felicitare(['Dragă bunico,', 'La mulți ani!', 'Cu drag, Ana'], '🎂', 1) } },
  { c: 'B', poza: 'arata', t: 'A treia: de la cine este. Cu drag, și numele nostru. A patra: un desen frumos, potrivit cu sărbătoarea.', s: { obiecte: felicitare(['Dragă bunico,', 'La mulți ani!', 'Cu drag, Ana'], '🎂', 'desen') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cum o facem dacă nu scriem încă? Decupăm litere de tipar din reviste și le lipim, ca să formăm cuvintele. Desenăm, colorăm și lipim flori sau steluțe.', s: { obiecte: rand([['f', '✂️', 'decupăm'], ['l', '🔤', 'litere de tipar'], ['c', '🖍️', 'desenăm']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Ne putem folosi și de simboluri: inima înseamnă dragoste, tortul înseamnă zi de naștere, bradul înseamnă Crăciun.', s: { obiecte: rand([['i', '❤️', 'dragoste'], ['t', '🎂', 'ziua'], ['b', '🎄', 'Crăciun']], 170, { m: 90 }) } },
  { cap: 4, c: 'B', q: { text: 'Ce urare scrii de ziua cuiva?', rostit: 'Ce urare scrii pe felicitare de ziua cuiva?', var: ['La mulți ani!', 'Noapte bună!', 'Pa, pa!'], corect: 'La mulți ani!', bine: 'Bravo! De ziua cuiva urăm La mulți ani!', rau: 'De ziua cuiva urăm: La mulți ani!' }, s: { obiecte: [{ k: 't', e: '🎂', x: 312, y: 160, m: 120 }] } },
  { c: 'B', q: { text: 'Ce desen se potrivește pe o felicitare de Crăciun?', rostit: 'Ce desen se potrivește pe o felicitare de Crăciun?', var: ['🎄', '🏖️', '🎃'], corect: '🎄', bine: 'Corect! Bradul ne amintește de Crăciun.', rau: 'De Crăciun desenăm bradul: 🎄.' }, s: { obiecte: randCuv([['c', 'Crăciun fericit!']], 150, { m: 36 }) } },
  { c: 'B', q: { text: 'Unde scriem numele nostru pe felicitare?', rostit: 'Unde scriem numele nostru pe felicitare?', var: ['la sfârșit, la „de la cine”', 'la început', 'nu-l scriem'], corect: 'la sfârșit, la „de la cine”', bine: 'Perfect! Numele îl scriem la final: Cu drag, și numele.', rau: 'Numele îl scriem la sfârșit, după Cu drag.' }, s: { obiecte: felicitare(['Dragă mamă,', 'La mulți ani!', 'Cu drag, ...'], '💐', 2) } },
  { c: 'B', poza: 'arata', t: 'Acum fă și tu o felicitare pentru cineva drag: desenează, decupează litere din reviste și lipește-le. Apoi dăruiește-o cu un zâmbet!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: felicitarea are patru părți: pentru cine, urarea, de la cine și un desen frumos.', s: { obiecte: [], card: { titlu: '⭐ Felicitarea', randuri: ['1. Pentru cine: Dragă bunico,', '2. Urarea: La mulți ani!', '3. De la cine: Cu drag, Ana · 4. Un desen'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Gândește-te la o felicitare pe care ai primit-o.' });
  return [
    e('Ce urare scrii de Crăciun?', 'Ce urare scrii pe felicitare de Crăciun?', 'Crăciun fericit!', ['Noapte bună!', 'Poftă bună!']),
    e('Ce desen pui pe felicitarea de 1 Martie?', 'Ce desen pui pe felicitarea de 1 Martie?', '🌷', ['⛄', '🎃']),
    e('Cu ce cuvinte începe felicitarea pentru mama?', 'Cu ce cuvinte începe felicitarea pentru mama?', 'Dragă mamă,', ['Cu drag, Ana', 'La mulți ani!']),
    e('Ce simbol arată dragostea?', 'Ce simbol arată dragostea pe o felicitare?', '❤️', ['❌', '❓']),
    e('Câte părți are felicitarea?', 'Câte părți are felicitarea?', 'patru', ['una', 'zece']),
    e('Ce urare scrii de Paște?', 'Ce urare scrii pe felicitare de Paște?', 'Paște fericit!', ['Crăciun fericit!', 'Bună dimineața!']),
  ];
}
