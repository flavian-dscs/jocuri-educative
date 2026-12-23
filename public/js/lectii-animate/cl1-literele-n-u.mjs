// Comunicare în limba română, clasa I: Literele N n și U u – de tipar și de mână, sunetul, silabele nu, un, na,
// cuvinte (una, Ana) și propoziții scurte doar cu literele învățate (m, a, n, u). Profesor: Bipo.
import { FINAL, rand, randCuv, coloanaCuv } from './comun.mjs';
import * as G from './grafice.mjs';

export const LECTIE = { id: 'cl1-literele-n-u', titlu: 'Literele N n și U u', icon: '🔤', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-literele-n-u'] };
export const CAPITOLE = ['Pornim', 'Litera N', 'Litera U', 'Citim', 'Regula'];

const GALBEN = '#fef9c3';
const tipar = (w, e, l) => [{ k: 'L', w, x: 210, y: 160, m: 120, c: GALBEN, l: 'de tipar' }, { k: 'p', e, l, x: 450, y: 160, m: 100 }];
const mana = (trasee, l, x = 312, y = 190, m = 380) => G.pe(`m${l}`, G.desen(trasee, { liniatura: true }), x, y, m, l);
const scris = (w, y = 170, m = 90) => [{ k: 'cit', w, box: true, m, x: 312, y }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja literele M și A. Azi învățăm literele N și U și citim cuvinte noi.' },
  { c: 'C', poza: 'gandeste', t: 'Cu patru litere pot citi mai multe cuvinte?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Sigur! Aceasta este litera N. N mare și n mic de tipar. Atenție: n mic are un singur deal, iar m mic are două!', s: { obiecte: [{ k: 'L', w: 'N n', x: 230, y: 160, m: 120, c: GALBEN, l: 'de tipar' }, { k: 'vechi', w: 'm', x: 470, y: 160, m: 90, c: '#94a3b8', l: 'față de m' }] } },
  { c: 'B', poza: 'arata', t: 'Litera N ține locul sunetului n. Când îl spunem, vârful limbii atinge sus, în spatele dinților: nnn. Îl auzim în nas, nor și nouă.', s: { obiecte: rand([['p1', '👃', 'nas'], ['p2', '☁️', 'nor'], ['p3', '9️⃣', 'nouă']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'De mână, n mic se scrie din bastonașe cu întoarcere sus, legate. Arată ca două dealuri, unul lângă altul. N mare de mână e asemănător, dar mai înalt.', s: { obiecte: [{ k: 'L', w: 'N n', mana: true, x: 312, y: 70, m: 70, c: GALBEN }, mana(G.bastonaseSus(), 'bastonașe cu întoarcere sus')] } },
  { c: 'B', q: { text: '☁️ Cu ce literă începe cuvântul „nor”?', rostit: 'Cu ce literă începe cuvântul nor?', var: ['N', 'M', 'U'], corect: 'N', bine: 'Bravo! Nor începe cu sunetul n, scris cu litera N.', rau: 'Spune rar: nor. Primul sunet este n.' }, s: { obiecte: [{ k: 'q1', e: '☁️', x: 312, y: 160, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Aceasta este litera U. U mare și u mic de tipar. U seamănă cu o potcoavă întoarsă, deschisă în sus.', s: { obiecte: tipar('U u', '🐻', 'urs') } },
  { c: 'B', poza: 'arata', t: 'Litera U ține locul sunetului u. Pentru el țuguiem buzele, ca un ursuleț care suflă: uuu. Îl auzim în urs, ureche și umbrelă.', s: { obiecte: rand([['p1', '🐻', 'urs'], ['p2', '👂', 'ureche'], ['p3', '☂️', 'umbrelă']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'De mână, u mic se scrie din două bastonașe cu întoarcere jos, legate între ele. E ca n mic de mână, dar cu dealurile întoarse în jos.', s: { obiecte: [{ k: 'L', w: 'U u', mana: true, x: 312, y: 70, m: 70, c: GALBEN }, mana(G.bastonaseJos(), 'bastonașe cu întoarcere jos')] } },
  { c: 'B', q: { text: 'Care este litera u mic?', rostit: 'Găsește litera u mic: u, n sau m?', var: ['u', 'n', 'm'], corect: 'u', bine: 'Corect! u mic e deschis în sus.', rau: 'n și m au dealuri în sus. u mic e deschis în sus, ca o cană.' }, s: { obiecte: [{ k: 'L', w: 'U', x: 312, y: 160, m: 150, c: GALBEN }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum citim! Cu n și u facem silaba nu. Cu u și n facem un. Cu n și a facem na.', s: { obiecte: randCuv([['s1', 'nu'], ['s2', 'un'], ['s3', 'na']], 170, { m: 56 }) } },
  { c: 'B', poza: 'arata', t: 'Lipim silabele și citim cuvinte: u-na, A-na. Iar cu litera M, citim din nou: ma-ma.', s: { obiecte: randCuv([['c1', 'una'], ['c2', 'Ana'], ['c3', 'mama']], 170, { m: 50 }) } },
  { c: 'C', poza: 'bucuros', t: 'A-na! Ana e un nume, așa că începe cu literă mare!', s: { obiecte: randCuv([['c1', 'una'], ['c2', 'Ana'], ['c3', 'mama']], 170, { m: 50 }).map((o) => (o.k === 'c2' ? { ...o, bg: '#fde68a', lumina: true } : o)) } },
  { c: 'B', poza: 'bucuros', t: 'Bravo, {nume}! Acum citim două propoziții scurte, ca două răspunsuri: Nu, mama! Ana, nu!', s: { obiecte: coloanaCuv([['p1', 'Nu, mama!'], ['p2', 'Ana, nu!']], 130, { m: 56 }, 110) } },
  { c: 'B', q: { text: 'Ce cuvânt scrie pe tablă?', rostit: 'Citește: ce cuvânt scrie pe tablă?', var: ['una', 'nu', 'Ana'], corect: 'una', bine: 'Bravo! Scrie u-na: una.', rau: 'Citește pe silabe: u-na. Scrie una.' }, s: { obiecte: scris('una') } },
  { c: 'B', q: { text: 'Cum scriem corect numele „Ana”?', rostit: 'Cum scriem corect numele Ana: cu A mare sau cu a mic?', var: ['cu A mare', 'cu a mic'], corect: 'cu A mare', bine: 'Corect! Numele încep mereu cu literă mare.', rau: 'Numele oamenilor încep cu literă mare: Ana.' }, s: { obiecte: scris('?na') } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte literele de azi.', s: { obiecte: [], card: { mana: 'N n   U u', titlu: '⭐ Literele N și U', randuri: ['N n: sunetul n, ca în nor.', 'U u: sunetul u, ca în urs.', 'Citim: nu, un, una, Ana. Nu, mama!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Spune cuvântul rar și ascultă sunetele.' });
  return [
    e('👃 Cu ce literă începe „nas”?', 'Cu ce literă începe cuvântul nas?', 'N', ['M', 'U']),
    e('☂️ Cu ce literă începe „umbrelă”?', 'Cu ce literă începe cuvântul umbrelă?', 'U', ['N', 'A']),
    e('Ce silabă formăm din n și u?', 'Ce silabă formăm din sunetul n și sunetul u?', 'nu', ['un', 'na']),
    e('Lipește silabele: u-na. Ce cuvânt obții?', null, 'una', ['nu', 'mama']),
    e('Ce literă de tipar are un singur deal?', null, 'n', ['m', 'u']),
    e('Câte sunete are cuvântul „nu”?', 'Câte sunete are cuvântul nu?', 2, [1, 3]),
  ];
}
