// Arte vizuale și abilități practice, clasa pregătitoare: Decupăm după contur și lipim: primul colaj. Profesor: Penso.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-arte-colaj', titlu: 'Decupăm și lipim: primul colaj', icon: '✂️', clasa: 0, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['0-arte-decupare-colaj'] };
export const CAPITOLE = ['Pornim', 'Foarfeca', 'Lipim', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi facem primul colaj: decupăm forme din hârtie și le lipim pe o foaie.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Folosim o foarfecă mică, cu vârfuri rotunjite. O ținem cu vârfurile în jos și nu alergăm cu ea.', s: { obiecte: [{ k: 'd', e: '✂️', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce fel de foarfecă folosesc copiii?', var: ['cu vârfuri rotunjite', 'cu vârfuri ascuțite', 'una foarte mare'], corect: 'cu vârfuri rotunjite', bine: 'Corect! Vârfurile rotunjite nu ne rănesc.', rau: 'Copiii folosesc foarfeca cu vârfuri rotunjite.' } },
  { c: 'B', poza: 'arata', t: 'Decupăm după contur, adică tăiem încet pe linia desenată. Mâna cealaltă întoarce foaia, nu foarfeca.' },
  { c: 'C', poza: 'gandeste', t: 'Și dacă ies puțin de pe linie?' },
  { c: 'B', poza: 'bucuros', t: 'Nu-i nimic! Exersăm și data viitoare iese mai bine.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lipim: punem puțin lipici pe spatele formei, o așezăm pe foaie și apăsăm ușor.', s: { obiecte: coloanaCuv([['p1', '1. Decupez forma'], ['p2', '2. Pun puțin lipici'], ['p3', '3. Așez și apăs']], 100) } },
  { c: 'B', q: { text: 'Cât lipici punem?', var: ['puțin', 'tot tubul', 'deloc'], corect: 'puțin', bine: 'Bravo! Puțin lipici e destul.', rau: 'Punem puțin lipici, ca să nu se ude foaia.' } },
  { c: 'B', poza: 'arata', t: 'Din cercuri, pătrate și triunghiuri decupate facem o casă, o mașină sau un peisaj. Asta e colajul!', s: { obiecte: rand([['casa', '🏠'], ['masina', '🚗'], ['peisaj', '🏞️']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Cum tăiem după contur?', var: ['încet, pe linie', 'repede, oriunde', 'cu ochii închiși'], corect: 'încet, pe linie', bine: 'Corect! Încet și pe linie.', rau: 'Decupăm încet, urmărind linia desenată.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: foarfeca e o unealtă, nu o jucărie. Decupăm încet, lipim cu puțin lipici și facem ordine la final.', s: { obiecte: [], card: { titlu: '⭐ Colajul', randuri: ['Foarfeca cu vârfuri rotunjite', 'Decupez pe contur', 'Lipesc cu puțin lipici'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Folosim foarfeca cu vârfuri rotunjite, tăiem încet pe linie și punem puțin lipici.' });
  return [
    e('✂️ Foarfeca o ținem cu vârfurile...', 'Foarfeca o ținem cu vârfurile cum?', 'în jos', ['spre colegi', 'spre ochi']),
    e('Cu foarfeca în mână putem să alergăm?', null, 'nu', ['da', 'doar repede']),
    e('Linia după care decupăm se numește...', null, 'contur', ['culoare', 'cântec']),
    e('O lucrare din forme decupate și lipite e un...', null, 'colaj', ['dans', 'joc de fotbal']),
    e('Lipiciul îl punem pe...', null, 'spatele formei', ['mâini', 'bancă']),
  ];
}
