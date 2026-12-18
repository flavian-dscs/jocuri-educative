// Limba și literatura română, clasa a III-a: povestim în scris – cuvintele de legătură care arată ordinea
// (mai întâi, apoi, după aceea, deodată, în cele din urmă), ordonăm propozițiile amestecate, planul în trei părți
// (introducere, cuprins, încheiere) cu alineat, păstrăm timpul trecut, scriem împreună și alegem titlul la sfârșit.
// Texte originale. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-povestirea-scrisa', titlu: 'Povestim în scris: mai întâi, apoi, în cele din urmă', icon: '📝', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-povestirea-scrisa'] };
export const CAPITOLE = ['Pornim', 'Cuvintele ordinii', 'Planul', 'Scriem împreună', 'Regula'];

const LEGATURI = coloanaCuv([['w1', 'Mai întâi'], ['w2', 'Apoi'], ['w3', 'După aceea'], ['w4', 'Deodată'], ['w5', 'În cele din urmă']], 50, { m: 24, bg: '#fde68a' }, 72);
const PRAJITURA = coloanaCuv([
  ['p1', 'Sâmbătă, eu și sora mea am vrut s-o surprindem pe mama.'],
  ['p2', 'Mai întâi, am amestecat făina cu ouăle și zahărul.'],
  ['p3', 'Apoi am pus aluatul în cuptor, cu ajutorul bunicii.'],
  ['p4', 'Deodată, a sunat la ușă: mama venise mai devreme!'],
  ['p5', 'În cele din urmă, am mâncat toți prăjitura caldă.'],
], 50, { m: 17 }, 72);
// propozițiile amestecate, apoi puse în ordine (aceleași chei, ca să se mute)
const R = { a: 'Apoi a fugit în curte, cu cizmele roșii.', b: 'Mai întâi, Radu a privit norii de la fereastră.', c: 'În cele din urmă, a sărit prin toate bălțile.', d: 'După aceea, a deschis umbrela mare a bunicului.' };
const AMESTEC = coloanaCuv([['oa', R.a], ['ob', R.b], ['oc', R.c], ['od', R.d]], 80, { m: 19 }, 80);
const ORDINE = coloanaCuv([['ob', R.b], ['oa', R.a], ['od', R.d], ['oc', R.c]], 80, { m: 19, bg: '#bbf7d0' }, 80);
const PLAN = [
  { k: 'i', w: 'Introducerea: când, unde, cine', box: true, bg: '#fde68a', m: 22, x: 312, y: 90 },
  { k: 'c', w: 'Cuprinsul: ce s-a întâmplat, în ordine', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 200 },
  { k: 'n', w: 'Încheierea: cum s-a terminat, ce am simțit', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 310 },
];
const ZMEU = [
  ...coloanaCuv([['z1', 'Duminică, în parc, eu și tata am înălțat un zmeu.']], 45, { m: 17, bg: '#fde68a' }),
  ...coloanaCuv([['z2', 'Mai întâi, am alergat împotriva vântului.'], ['z3', 'Apoi zmeul s-a ridicat sus, peste copaci.'], ['z4', 'Deodată, sfoara s-a agățat într-o creangă!']], 115, { m: 17, bg: '#bfdbfe' }, 56),
  ...coloanaCuv([['z5', 'În cele din urmă, un vecin ne-a ajutat să-l coborâm.'], ['z6', 'Ne-am bucurat ca niciodată.']], 295, { m: 17, bg: '#bbf7d0' }, 56),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi să povestești o întâmplare cu voce tare. Azi o scriem pe hârtie, în ordine, ca cititorul să o înțeleagă fără să te audă.' },
  { c: 'C', poza: 'gandeste', t: 'Când povestesc, merge. Dar când scriu, toate se amestecă!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Avem niște ajutoare: cuvintele care arată ordinea. Mai întâi, apoi, după aceea, iar la sfârșit, în cele din urmă. Și unul pentru surprize: deodată.', s: { obiecte: LEGATURI } },
  { c: 'B', poza: 'arata', t: 'Citește o mică întâmplare și urmărește cuvintele ordinii.', s: { obiecte: PRAJITURA } },
  { c: 'B', q: { text: 'Ce cuvânt anunță ceva neașteptat?', var: ['Deodată', 'Apoi', 'Mai întâi'], corect: 'Deodată', bine: 'Bravo! Deodată ne pregătește pentru o surpriză.', rau: 'Deodată anunță că s-a întâmplat ceva pe neașteptate.' }, s: { obiecte: cu(PRAJITURA, 'p4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum un joc. Propozițiile altei povestiri s-au amestecat. Cuvintele ordinii te ajută să le pui la locul lor.', s: { obiecte: AMESTEC } },
  { c: 'B', q: { text: 'Care propoziție vine prima?', var: ['cea cu Mai întâi', 'cea cu Apoi', 'cea cu În cele din urmă'], corect: 'cea cu Mai întâi', bine: 'Corect! Mai întâi, Radu a privit norii de la fereastră.', rau: 'Povestea începe cu: Mai întâi, Radu a privit norii.' }, s: { obiecte: cu(AMESTEC, 'ob', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Mai întâi a privit norii, apoi a fugit în curte, după aceea a deschis umbrela, iar în cele din urmă a sărit prin bălți!', s: { obiecte: ORDINE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'O povestire scrisă are trei părți. Introducerea spune când, unde și cine. Cuprinsul spune ce s-a întâmplat, în ordine. Încheierea spune cum s-a terminat și ce am simțit. Fiecare parte începe cu alineat, adică puțin mai la dreapta.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Încă un secret: când povestim ceva ce s-a întâmplat deja, rămânem la trecut până la sfârșit. Am mers și am văzut, nu am mers și văd.', s: { obiecte: [{ k: 'x1', w: 'Ieri am mers la zoo și văd un leu.', box: true, tai: true, m: 22, x: 312, y: 140 }, { k: 'x2', w: 'Ieri am mers la zoo și am văzut un leu.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 260 }] } },
  { c: 'B', q: { text: 'Care propoziție este scrisă corect?', var: ['Ieri am plantat un pom.', 'Ieri plantez un pom.'], corect: 'Ieri am plantat un pom.', bine: 'Bravo! Ieri a trecut, deci spunem: am plantat.', rau: 'Ieri înseamnă trecut. Scriem: Ieri am plantat un pom.' }, s: { obiecte: [{ k: 'em', e: '🌱', x: 312, y: 160, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum scriem împreună, după plan. Uite întâmplarea cu zmeul: galben e introducerea, albastru cuprinsul și verde încheierea. În caiet, fiecare parte începe cu alineat.', s: { obiecte: ZMEU } },
  { c: 'B', q: { text: 'Ce parte a povestirii este propoziția despre parc și zmeu?', rostit: 'Ce parte a povestirii este propoziția: duminică, în parc, eu și tata am înălțat un zmeu?', var: ['introducerea', 'cuprinsul', 'încheierea'], corect: 'introducerea', bine: 'Perfect! Ne spune când, unde și cine: e introducerea.', rau: 'Duminică, în parc, eu și tata: când, unde, cine. Aceasta este introducerea.' }, s: { obiecte: cu(ZMEU, 'z1', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și titlul? Nu-l scriu primul?' },
  { c: 'B', poza: 'arata', t: 'Titlul îl alegem la sfârșit, când știm toată povestea. Să fie scurt și să-i facă pe cititori curioși. Apoi recitim: ordinea, cuvintele de legătură, litera mare și punctul.', s: { obiecte: [{ k: 'em', e: '🪁🌳', x: 312, y: 140, m: 110 }, { k: 'fr', w: 'Titlul: scurt și interesant', box: true, bg: '#fde68a', m: 26, x: 312, y: 290 }] } },
  { c: 'B', q: { text: 'Ce titlu se potrivește întâmplării cu zmeul?', var: ['Zmeul din copac', 'Vacanța la mare', 'Pisica mea'], corect: 'Zmeul din copac', bine: 'Bravo! Titlul spune despre ce e vorba și te face curios.', rau: 'Povestea e despre zmeul agățat în copac: Zmeul din copac.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum povestim în scris.', s: { obiecte: [], card: { titlu: '⭐ Povestim în scris', randuri: ['Introducere, cuprins, încheiere, fiecare cu alineat.', 'Cuvintele ordinii: mai întâi, apoi, după aceea, deodată, în cele din urmă.', 'Rămânem la trecut. Titlul îl alegem la sfârșit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cuvintele ordinii și planul în trei părți ne ajută să povestim clar.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce cuvânt arată sfârșitul?', null, 'În cele din urmă', ['Mai întâi', 'Apoi']),
    e('Ce cuvânt arată începutul?', null, 'Mai întâi', ['Deodată', 'În cele din urmă']),
    e('Ce aflăm din introducere?', null, 'când, unde, cine', ['cum s-a terminat', 'titlul']),
    e('Cu ce începe fiecare parte?', null, 'cu alineat', ['cu titlu', 'cu virgulă']),
    e('Care propoziție e corectă?', null, 'Ieri am citit o carte.', ['Ieri citesc o carte.']),
    e('Când alegem titlul?', null, 'la sfârșit', ['înainte de plan', 'niciodată'], 'Titlul îl alegem când știm toată povestea.'),
  ];
}
