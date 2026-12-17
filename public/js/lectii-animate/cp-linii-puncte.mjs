// Comunicare în limba română, clasa pregătitoare: Elemente grafice – linii (orizontale, verticale, oblice,
// frânte, curbe), puncte și bastonașe (simple, cu întoarcere jos și sus), care se scriu pe tablă. Profesor: Bipo.
import { FINAL } from './comun.mjs';
import * as G from './grafice.mjs';

export const LECTIE = { id: 'cp-linii-puncte', titlu: 'Elemente grafice: linii, puncte, bastonașe', icon: '✏️', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-linii-puncte-bastonase'] };
export const CAPITOLE = ['Pornim', 'Liniile', 'Punctele', 'Bastonașele', 'Încearcă tu', 'Regula'];

const scris = (k, trasee, eticheta, y = 170) => [G.pe(k, G.desen(trasee, { liniatura: true }), 312, y, 420, eticheta)];
const doua = (a, b) => [G.pe('a', G.desen(a[0], { liniatura: true }), 312, 110, 330, a[1]), G.pe('b', G.desen(b[0], { liniatura: true }), 312, 270, 330, b[1])];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Literele de mână sunt făcute din bucățele mici: linii, puncte și bastonașe. Azi le desenăm!' },
  { c: 'C', poza: 'bucuros', t: 'Am creionul în mână, cu trei degete!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Linia orizontală stă culcată, ca orizontul mării. O tragem din stânga spre dreapta.', s: { obiecte: scris('o', G.linieOrizontala(), 'linia orizontală') } },
  { c: 'B', poza: 'arata', t: 'Linia verticală stă în picioare, ca un copac. O tragem de sus în jos.', s: { obiecte: scris('v', G.linieVerticala(), 'linii verticale') } },
  { c: 'B', poza: 'arata', t: 'Linia oblică e aplecată, ca un tobogan. Și pe ea o tragem de sus în jos.', s: { obiecte: scris('ob', G.linieOblica(), 'linii oblice') } },
  { c: 'B', poza: 'arata', t: 'Linia frântă urcă și coboară, ca vârfurile munților. Linia curbă e rotunjită, ca valurile.', s: { obiecte: doua([G.linieFranta(), 'linie frântă'], [G.linieCurba(), 'linie curbă']) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Punctul este cel mai mic semn: atingem ușor foaia cu vârful creionului. Puncte, puncte, la aceeași distanță!', s: { obiecte: scris('p', G.puncte(), 'puncte') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Bastonașul este o linie scurtă, puțin aplecată spre dreapta. Îl scriem de sus în jos, între liniile caietului.', s: { obiecte: scris('b', G.bastonase(), 'bastonașe') } },
  { c: 'B', poza: 'arata', t: 'Bastonașul cu întoarcere jos are la capăt o codiță spre dreapta, ca un baston de bunic întors. Îl găsim în litera i de mână.', s: { obiecte: scris('bj', G.bastonaseJos(), 'bastonaș cu întoarcere jos') } },
  { c: 'B', poza: 'arata', t: 'Bastonașul cu întoarcere sus începe cu o codiță rotunjită, sus, apoi coboară.', s: { obiecte: scris('bs', G.bastonaseSus(), 'bastonaș cu întoarcere sus') } },
  { cap: 4, c: 'B', q: { text: 'Ce ai văzut desenat pe tablă?', rostit: 'Ce ai văzut desenat pe tablă?', var: ['puncte', 'bastonașe', 'linii frânte'], corect: 'puncte', bine: 'Bravo! Sunt puncte, la aceeași distanță.', rau: 'Sunt puncte: semne mici, rotunde.' }, s: { obiecte: scris('p', G.puncte(), null) } },
  { c: 'B', q: { text: 'Cum se numește linia care urcă și coboară, ca munții?', rostit: 'Cum se numește linia care urcă și coboară, ca vârfurile munților?', var: ['linie frântă', 'linie orizontală', 'punct'], corect: 'linie frântă', bine: 'Corect! Este linia frântă.', rau: 'Linia care urcă și coboară, ca munții, este linia frântă.' }, s: { obiecte: scris('f', G.linieFranta(), null) } },
  { c: 'B', q: { text: 'Cum scriem bastonașul?', rostit: 'Cum scriem bastonașul?', var: ['de sus în jos', 'de jos în sus', 'din dreapta spre stânga'], corect: 'de sus în jos', bine: 'Perfect! Bastonașul se scrie de sus în jos.', rau: 'Bastonașul îl scriem de sus în jos.' }, s: { obiecte: scris('b', G.bastonase(), null) } },
  { c: 'B', poza: 'arata', t: 'Acum ia o foaie și desenează și tu: un rând de puncte, un rând de linii și un rând de bastonașe. Încet și frumos!', s: { obiecte: [G.pe('t', G.desen([...G.puncte()], { liniatura: true }), 312, 90, 260), G.pe('t2', G.desen(G.linieVerticala(), { liniatura: true }), 312, 200, 260), G.pe('t3', G.desen(G.bastonaseJos(), { liniatura: true }), 312, 310, 260)] } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: liniile pot fi orizontale, verticale, oblice, frânte sau curbe. Punctul e un semn mic. Bastonașele se scriu de sus în jos.', s: { obiecte: [], card: { titlu: '⭐ Elemente grafice', randuri: ['Linii: orizontale, verticale, oblice', 'Linii frânte și linii curbe', 'Puncte și bastonașe, de sus în jos'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Amintește-ți cum arată fiecare linie pe tablă.' });
  return [
    e('Linia care stă culcată, ca orizontul mării, este…', 'Linia care stă culcată, ca orizontul mării, este linia…', 'orizontală', ['verticală', 'frântă']),
    e('Linia care stă în picioare, ca un copac, este…', 'Linia care stă în picioare, ca un copac, este linia…', 'verticală', ['orizontală', 'curbă']),
    e('Linia rotunjită, ca valurile, este…', 'Linia rotunjită, ca valurile mării, este linia…', 'curbă', ['frântă', 'oblică']),
    e('Care e cel mai mic semn?', 'Care este cel mai mic semn pe care îl facem cu creionul?', 'punctul', ['bastonașul', 'linia']),
    e('Linia aplecată, ca un tobogan, este…', 'Linia aplecată, ca un tobogan, este linia…', 'oblică', ['orizontală', 'punctul']),
    e('Bastonașul cu codiță jos se numește…', 'Bastonașul cu o codiță la capăt, jos, se numește…', 'bastonaș cu întoarcere jos', ['linie curbă', 'punct']),
  ];
}
