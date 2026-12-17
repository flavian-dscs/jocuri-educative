// Matematică și explorarea mediului, clasa pregătitoare: Corpul omenesc; simțurile și folosirea lor în explorarea mediului. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cp-simturile', titlu: 'Cele cinci simțuri', icon: '👃', clasa: 0, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-matematica-simturile'] };
export const CAPITOLE = ['Pornim', 'Cinci simțuri', 'Explorăm', 'Avem grijă', 'Regula'];

const SIMTURI = rand([['s1', '👁️', 'văzul'], ['s2', '👂', 'auzul'], ['s3', '👃', 'mirosul'], ['s4', '👅', 'gustul'], ['s5', '✋', 'pipăitul']], 140, { m: 64 });
const unul = (e, l) => [{ k: 'd', e, l, x: 312, y: 150, m: 120 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi ne jucăm cu cele cinci simțuri: ele ne ajută să cunoaștem lumea din jur.' },
  { c: 'C', poza: 'gandeste', t: 'Cinci simțuri? Care sunt?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Văzul, cu ochii. Auzul, cu urechile. Mirosul, cu nasul. Gustul, cu limba. Și pipăitul, cu pielea și cu degetele.', s: { obiecte: SIMTURI } },
  { c: 'B', q: { text: '🌸 Cu ce simțim mirosul florilor?', rostit: 'Cu ce simțim mirosul florilor?', var: ['cu nasul', 'cu urechile', 'cu ochii'], corect: 'cu nasul', bine: 'Bravo! Mirosim cu nasul.', rau: 'Mirosul îl simțim cu nasul.' }, s: { obiecte: unul('🌸') } },
  { c: 'B', q: { text: '🔔 Clopoțelul sună. Ce simț folosim?', rostit: 'Clopoțelul sună. Ce simț folosim?', var: ['auzul', 'gustul', 'văzul'], corect: 'auzul', bine: 'Corect! Sunetele le auzim cu urechile.', rau: 'Sunetul clopoțelului îl auzim: folosim auzul.' }, s: { obiecte: unul('🔔') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cu simțurile aflăm cum sunt lucrurile. Lămâia: o vedem galbenă, îi simțim mirosul, iar gustul ei este acru.', s: { obiecte: [{ k: 'd', e: '🍋', x: 312, y: 140, m: 120 }, { k: 'a', w: '👁️ galbenă', box: true, m: 22, x: 130, y: 290, bg: '#fde68a' }, { k: 'b', w: '👃 miroase', box: true, m: 22, x: 312, y: 290, bg: '#fde68a' }, { k: 'c', w: '👅 acră', box: true, m: 22, x: 494, y: 290, bg: '#fde68a' }] } },
  { c: 'B', q: { text: '🧸 Ursulețul este moale. Ce simț ne spune asta?', rostit: 'Ursulețul este moale. Ce simț ne spune asta?', var: ['pipăitul', 'auzul', 'mirosul'], corect: 'pipăitul', bine: 'Bravo! Îl atingem și simțim că e moale.', rau: 'Moale sau tare aflăm atingând: este pipăitul.' }, s: { obiecte: unul('🧸') } },
  { c: 'B', q: { text: '🍯 Mierea este dulce. Ce simț ne spune asta?', rostit: 'Mierea este dulce. Ce simț ne spune asta?', var: ['gustul', 'văzul', 'auzul'], corect: 'gustul', bine: 'Corect! Dulce, acru, sărat aflăm cu gustul.', rau: 'Dulce aflăm gustând: este gustul.' }, s: { obiecte: unul('🍯') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Avem grijă de simțuri: nu privim direct în soare, nu ascultăm muzica prea tare și nu băgăm obiecte în nas sau în urechi.', s: { obiecte: SIMTURI } },
  { c: 'C', poza: 'bucuros', t: 'Și citesc doar cu lumină bună, ca să am grijă de ochi!' },
  { c: 'B', q: { text: 'Ce este bine pentru urechi?', var: ['să ascultăm muzica încet', 'să țipăm la urechea cuiva', 'să băgăm ceva în ureche'], corect: 'să ascultăm muzica încet', bine: 'Bravo! Urechile iubesc sunetele blânde.', rau: 'Sunetele prea tari și obiectele băgate în ureche ne fac rău.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: avem cinci simțuri și cu ele cunoaștem lumea. Avem grijă de ele!', s: { obiecte: [], card: { titlu: '⭐ Cele cinci simțuri', randuri: ['Văz 👁️, auz 👂, miros 👃', 'Gust 👅, pipăit ✋', 'Avem grijă de simțuri!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Văz – ochii, auz – urechile, miros – nasul, gust – limba, pipăit – pielea.' });
  return [
    e('🌈 Cu ce vedem culorile?', 'Cu ce vedem culorile?', 'cu ochii', ['cu urechile', 'cu nasul']),
    e('🎵 Cu ce auzim muzica?', 'Cu ce auzim muzica?', 'cu urechile', ['cu limba', 'cu ochii']),
    e('🍰 Ce simț ne spune că prăjitura e dulce?', 'Ce simț ne spune că prăjitura e dulce?', 'gustul', ['auzul', 'văzul']),
    e('🧊 Ce simț ne spune că gheața e rece?', 'Ce simț ne spune că gheața e rece?', 'pipăitul', ['mirosul', 'auzul']),
    e('🍞 Ce simț ne spune că pâinea caldă miroase bine?', 'Ce simț ne spune că pâinea caldă miroase bine?', 'mirosul', ['gustul', 'auzul']),
    e('Câte simțuri avem?', null, 5, [3, 10]),
  ];
}
