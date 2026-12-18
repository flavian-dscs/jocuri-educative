// Arte vizuale și abilități practice, clasa a III-a: linia expresivă (grosime, apăsare, creioane H și B),
// hașura pentru lumină și umbră și schița (forme mari trasate ușor, apoi detalii). Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-linia-expresiva', titlu: 'Linia expresivă, hașura și schița', icon: '✏️', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-linia-expresiva'] };
export const CAPITOLE = ['Pornim', 'Linia expresivă', 'Lumină și umbră', 'Schița', 'Regula'];

// un cartonaș cu un model desenat din semne, cu o etichetă dedesubt
const model = (k, w, l, x, y = 160, m = 30) => ({ k, w, l, box: true, m, x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Știi deja ce exprimă liniile drepte, frânte și curbe. Azi învățăm să le trasăm cu putere sau cu delicatețe, să hașurăm umbre și să facem schițe.' },
  { c: 'C', poza: 'gandeste', t: 'Aceeași linie poate arăta în mai multe feluri?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Linia expresivă își schimbă grosimea și apăsarea. O linie groasă, apăsată, pare puternică și apropiată. O linie subțire, ușoară, pare delicată și îndepărtată.', s: { obiecte: [model('groasa', '▬▬▬▬▬', 'groasă: putere', 170), model('subtire', '───────', 'subțire: delicatețe', 454)] } },
  { c: 'B', poza: 'arata', t: 'Nici creioanele nu sunt la fel. Cele notate cu litera H sunt tari și lasă linii subțiri și deschise. Cele notate cu litera B sunt moi și lasă linii negre, catifelate.', s: { obiecte: [model('h', 'H', 'tare, deschis', 130, 160, 40), model('hb', 'HB', 'mijlociu', 312, 160, 40), model('b', '2B', 'moale, negru', 494, 160, 40)] } },
  { c: 'B', poza: 'arata', t: 'Când un contur e mai gros într-o parte și mai subțire în alta, desenul prinde viață. Partea din umbră o trasăm mai apăsat, iar partea luminată mai ușor.' },
  { c: 'B', q: { text: 'Ce creion lasă linii mai negre și mai moi?', var: ['cel notat cu B', 'cel notat cu H'], corect: 'cel notat cu B', bine: 'Corect! Creionul B este moale și lasă mult grafit pe hârtie.', rau: 'Creionul H e tare și deschis. Creionul B e moale și lasă linii negre.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cu hașura arătăm lumina și umbra. Unde cade lumina, lăsăm hârtia aproape albă. Spre umbră, liniile devin tot mai dese, iar în umbra cea mai adâncă le încrucișăm.', s: { obiecte: [model('l1', '\u00a0\u00a0\u00a0\u00a0\u00a0', 'lumină', 130), model('l2', '/   /   /', 'semiumbră', 312), model('l3', '#######', 'umbră', 494)] } },
  { c: 'B', poza: 'arata', t: 'Așa, un măr desenat pare rotund, nu plat. Lumina vine dintr-o parte, iar umbra se adună în partea opusă și pe masă, lângă măr.', s: { obiecte: [{ k: 'bec', e: '💡', x: 150, y: 110, m: 70 }, { k: 'mar', e: '🍎', x: 330, y: 180, m: 130 }, { k: 'umbra', w: '//////', box: true, bg: '#d1d5db', m: 26, x: 440, y: 290 }] } },
  { c: 'B', q: { text: 'Unde punem hașurile cele mai dese?', var: ['în umbră', 'în lumină', 'pe fundalul alb'], corect: 'în umbră', bine: 'Bravo! Liniile dese fac partea din umbră mai închisă.', rau: 'Hașurile dese închid culoarea, deci le punem în umbră.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă hașurez cu linii curbe, după rotunjimea mărului?' },
  { c: 'B', poza: 'bucuros', t: 'Ai descoperit un secret de desenator! Liniile care urmează forma obiectului ne ajută să simțim volumul, ca la un măr, o minge sau o cană.' },
  { c: 'B', q: { text: 'Mărul este luminat din stânga. Unde va fi umbra lui?', var: ['în dreapta', 'în stânga', 'deasupra'], corect: 'în dreapta', bine: 'Corect! Umbra stă mereu în partea opusă luminii.', rau: 'Umbra se formează în partea opusă luminii. Lumina vine din stânga, deci umbra e în dreapta.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Schița este un desen rapid, făcut ca să prindem o idee. Pictorii fac schițe înainte de tablou, iar arhitecții înainte de a desena o casă.', s: { obiecte: rand([['creion', '✏️', 'creion'], ['caiet', '📓', 'caiet de schițe'], ['casa', '🏛️', 'clădire']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'O schiță se face în trei pași. Întâi trasăm ușor formele mari, ca niște cercuri și dreptunghiuri. Apoi le potrivim. La urmă apăsăm conturul bun și adăugăm câteva hașuri.', s: { obiecte: coloanaCuv([['s1', 'Forme mari, trasate ușor'], ['s2', 'Potrivim mărimea și locul'], ['s3', 'Conturul apăsat și umbrele']], 110, {}, 80) } },
  { c: 'B', poza: 'arata', t: 'Nu ștergem fiecare linie greșită. Liniile ușoare de la început rămân sub desen și arată drumul mâinii. Asta face schița vie!' },
  { c: 'C', poza: 'bucuros', t: 'Am schițat pisica mea în câteva minute: un cerc pentru cap și un oval pentru corp!', s: { obiecte: [{ k: 'pisica', e: '🐈', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'Cu ce începem o schiță?', var: ['cu formele mari, ușor', 'cu detaliile mici', 'cu radiera'], corect: 'cu formele mari, ușor', bine: 'Bravo! Întâi formele mari, trasate ușor. Detaliile vin la urmă.', rau: 'O schiță începe cu formele mari, trasate ușor. Detaliile le adăugăm la sfârșit.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: cu același creion poți desena lumina, umbra și mișcarea, dacă alegi bine linia.', s: { obiecte: [], card: { titlu: '⭐ Linia expresivă', randuri: ['Linia groasă: putere · linia subțire: delicatețe', 'Creion H: tare, deschis · creion B: moale, negru', 'Hașuri rare în lumină, dese în umbră', 'Schița: întâi forme mari, ușor, apoi detalii'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Linia apăsată e puternică, cea ușoară e delicată. Hașurile dese fac umbra. Schița începe cu forme mari, trasate ușor.' });
  return [
    e('O linie groasă și apăsată pare...', null, 'puternică', ['delicată', 'invizibilă']),
    e('Creionul notat cu litera H lasă linii...', null, 'subțiri și deschise', ['groase și negre']),
    e('Hașurile dese arată...', null, 'umbra', ['lumina', 'cerul senin']),
    e('Partea luminată a unui obiect o lăsăm...', null, 'aproape albă', ['neagră', 'mâzgălită']),
    e('Desenul rapid, făcut ca să prindem o idee, este...', null, 'schița', ['afișul', 'colajul']),
    e('La începutul unei schițe apăsăm creionul...', null, 'ușor', ['foarte tare', 'cât putem']),
  ];
}
