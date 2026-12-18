// Limba și literatura română, clasa a III-a: Cartea poștală, pe larg – textul funcțional (cartea poștală față de
// scrisoare, felicitare și email); expeditorul și destinatarul; fața cu imaginea (vedere, ilustrată) și fața împărțită
// în două: în stânga locul și data (virgula, luna cu literă mică), adresarea cu virgulă, mesajul în câteva propoziții,
// încheierea și semnătura; în dreapta timbrul (plata drumului, ștampila) și adresa pe rânduri, cu prescurtările str.,
// nr., bl., ap., jud. și codul poștal de șase cifre; exersăm: o vedere din Delta Dunării; capcane: forma de politețe,
// scrisul peste linia din mijloc, secretele pe o carte fără plic, adresa necitețe sau incompletă; aplicăm: o carte
// poștală de Crăciun pentru doi bunici și verificarea înainte de cutia poștală. Continuă cl3-cartea-postala.
// Mesajele sunt originale; adresele de pe tablă sunt inventate. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-cartea-postala-complet', baza: 'cl3-cartea-postala', titlu: 'Cartea poștală: salutări din vacanță', icon: '📮', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-cartea-postala'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const st = (k, w, y, x = 160) => ({ k, w, box: true, m: 15, x, y });
const dr = (k, w, y, extra = {}) => ({ k, w, box: true, m: 15, x: 465, y, bg: '#f1f5f9', ...extra });
const CAP = [
  { k: 'tm', w: 'mesajul', m: 16, c: '#fde68a', x: 160, y: 22 },
  { k: 'ta', w: 'adresa', m: 16, c: '#fde68a', x: 465, y: 22 },
  { k: 'tim', w: 'TIMBRU', box: true, bg: '#fecaca', m: 16, x: 545, y: 75 },
];
const TEXTE = coloanaCuv([
  ['t1', '✉️ Scrisoarea: lungă, pusă în plic'],
  ['t2', '🎉 Felicitarea: urări de sărbătoare'],
  ['t3', '💻 Emailul: trimis pe calculator'],
  ['t4', '📮 Cartea poștală: scurtă, fără plic, cu imagine'],
], 70, { m: 20, bg: '#e0f2fe' }, 85);
const ROLURI = rand([['ex', '👧', 'expeditorul: trimite'], ['cp', '📮', 'cartea poștală'], ['de', '👧', 'destinatarul: primește']], 170, { m: 90 });
const SPATE = [
  ...CAP,
  st('m0', 'Sinaia, 3 august', 60, 200),
  st('m1', 'Dragă Sara,', 100, 120),
  st('m2', 'Sunt la munte cu părinții.', 140),
  st('m3', 'Am urcat cu telecabina', 175),
  st('m4', 'și am văzut o capră neagră!', 210),
  st('m5', 'Tu ce mai faci?', 245),
  st('m6', 'Te îmbrățișez,', 290, 190),
  st('m7', 'Ana', 325, 220),
  dr('d1', 'Sara Dobre', 175),
  dr('d2', 'str. Florilor nr. 12, ap. 7', 215),
  dr('d3', 'Pitești, jud. Argeș', 255),
  dr('d4', 'Cod poștal 654321', 295),
];
const lum = (chei) => cu(SPATE, chei, { lumina: true });
const ABREV = coloanaCuv([
  ['a1', 'str. = strada'],
  ['a2', 'nr. = numărul'],
  ['a3', 'bl. = blocul'],
  ['a4', 'ap. = apartamentul'],
  ['a5', 'jud. = județul'],
], 60, { m: 24, bg: '#e0f2fe' }, 70);
const DELTA = [
  ...CAP,
  st('m0', 'Sulina, 12 iulie', 60, 200),
  st('m1', 'Dragă bunicule,', 100, 130),
  st('m2', 'Sunt în Delta Dunării.', 140),
  st('m3', 'Am mers cu barca printre', 175),
  st('m4', 'nuferi și am văzut pelicani!', 210),
  st('m5', 'Ție ți-ar plăcea aici.', 245),
  st('m6', 'Te pup,', 290, 190),
  st('m7', 'numele tău', 325, 220),
  dr('d1', 'Ion Stan', 175),
  dr('d2', 'str. Morii nr. 4', 215),
  dr('d3', '…', 255, { bg: '#fecaca' }),
  dr('d4', 'jud. Vaslui, cod 123456', 295),
];
const OFICIAL = [
  st('o0', 'Sinaia, 5 august', 50, 200),
  st('o1', 'Stimată doamnă învățătoare,', 100, 160),
  st('o2', 'Vă trimit salutări de la munte!', 150, 312),
  st('o3', 'Vă doresc o vacanță frumoasă.', 200, 312),
  { k: 'o4', w: 'Cu respect,', box: true, bg: '#bbf7d0', m: 19, x: 200, y: 275 },
  { k: 'o5', w: 'Te pup!', box: true, bg: '#fecaca', m: 19, x: 430, y: 275, tai: true },
  st('o6', 'Ana', 340, 200),
];
const PESTE = [
  ...CAP,
  st('m1', 'Dragă Sara,', 100, 120),
  st('m2', 'Sunt la munte cu părinții.', 140),
  { k: 'm3', w: 'Am urcat cu telecabina și am văzut o capră neagră și multe flori', box: true, bg: '#fecaca', m: 15, x: 312, y: 175, lumina: true },
  dr('d1', 'Sara Dobre', 215),
  dr('d2', 'str. Florilor nr. 12, ap. 7', 255),
];
const CRACIUN = [
  ...CAP,
  st('m0', 'Brașov, 20 decembrie', 60, 200),
  st('m1', 'Dragi bunici,', 100, 120),
  st('m2', 'Vă dorim Crăciun fericit', 140),
  st('m3', 'și multă sănătate!', 175),
  st('m4', 'Abia așteptăm să venim', 210),
  st('m5', 'la voi de Anul Nou.', 245),
  st('m6', 'Vă iubim,', 290, 190),
  st('m7', 'Ioana și Mihai', 325, 220),
  dr('d1', 'Familia Stan', 175),
  dr('d2', 'str. Morii nr. 4', 215),
  dr('d3', 'Bârlad, jud. Vaslui', 255),
  dr('d4', 'Cod poștal 123456', 295),
];
const VERIF = coloanaCuv([
  ['v1', '✔ locul și data'],
  ['v2', '✔ adresarea, cu virgulă'],
  ['v3', '✔ mesajul scurt, încheierea, semnătura'],
  ['v4', '✔ timbrul, sus în dreapta'],
  ['v5', '✔ adresa completă, scrisă citeț'],
], 60, { m: 21, bg: '#bbf7d0' }, 70);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să scriem o carte poștală. Este un text funcțional prin care trimitem un salut scurt dintr-un loc, celor dragi.', s: { obiecte: [{ k: 'post', e: '📮', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Am primit odată o vedere de la mătușa mea, cu munți înzăpeziți!' },
  { c: 'B', poza: 'arata', t: 'Vezi? Ți-a adus un salut și o imagine. Hai să comparăm cartea poștală cu alte texte pe care le trimitem. Scrisoarea e lungă și stă în plic, felicitarea aduce urări, emailul pleacă de pe calculator.', s: { obiecte: TEXTE } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Două cuvinte importante. Expeditorul este cel care trimite cartea poștală. Destinatarul este cel care o primește.', s: { obiecte: ROLURI } },
  { c: 'B', q: { text: 'Ana îi trimite Sarei o vedere de la munte. Cine este expeditorul?', rostit: null, var: ['Ana', 'Sara', 'poștașul'], corect: 'Ana', bine: 'Bravo! Ana trimite, deci ea este expeditorul. Sara o primește: ea este destinatarul.', rau: 'Expeditorul este cel care trimite. Ana trimite vederea, deci Ana este expeditorul.' }, s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Pe o față, cartea poștală are o imagine: munți, marea, un oraș sau o sărbătoare. De aceea i se mai spune vedere sau ilustrată. Uneori scrie și un salut: Salutări din Sinaia!', s: { obiecte: [{ k: 'img', e: '🏔️', x: 312, y: 150, m: 150 }, { k: 'imgw', w: 'Salutări din Sinaia!', box: true, bg: '#bfdbfe', m: 26, x: 312, y: 300 }] } },
  { c: 'B', poza: 'arata', t: 'Cealaltă față e împărțită în două printr-o linie. În stânga scriem mesajul, iar în dreapta, adresa. Iată vederea trimisă de Ana prietenei ei, Sara.', s: { obiecte: SPATE } },
  { c: 'B', poza: 'arata', t: 'Sus, în stânga, scriem locul și data: Sinaia, trei august. Între loc și dată punem virgulă. Luna se scrie cu literă mică.', s: { obiecte: lum(['m0']) } },
  { c: 'B', q: { text: 'Ce semn punem între loc și dată?', rostit: null, var: ['virgula', 'punctul', 'semnul exclamării'], corect: 'virgula', bine: 'Corect! Scriem: Sinaia, virgulă, trei august.', rau: 'Între loc și dată punem virgula: Sinaia, trei august.' }, s: { obiecte: lum(['m0']) } },
  { c: 'B', poza: 'arata', t: 'Urmează adresarea: Dragă Sara, urmată de virgulă. Mesajul începe pe rândul următor, cu literă mare.', s: { obiecte: lum(['m1', 'm2']) } },
  { c: 'B', poza: 'arata', t: 'Mesajul are doar câteva propoziții. Spunem unde suntem, ce am făcut, ce ne-a plăcut, și putem pune o întrebare. Ana a urcat cu telecabina și a văzut o capră neagră.', s: { obiecte: lum(['m2', 'm3', 'm4', 'm5']) } },
  { c: 'B', q: { text: 'Ce nu încape în mesajul unei cărți poștale?', rostit: null, var: ['toată vacanța, zi cu zi', 'un salut', 'o întrebare scurtă'], corect: 'toată vacanța, zi cu zi', bine: 'Bravo! Locul e mic: alegem doar ce e mai frumos. Restul povestim acasă sau într-o scrisoare.', rau: 'Pe jumătate de cartonaș nu încape toată vacanța. Alegem doar un lucru sau două, cele mai frumoase.' } },
  { c: 'B', poza: 'arata', t: 'La sfârșit vin încheierea și semnătura. Ana scrie: Te îmbrățișez, apoi numele ei. Alte încheieri potrivite: Cu drag, Te pup, Pe curând.', s: { obiecte: lum(['m6', 'm7']) } },
  { c: 'B', poza: 'arata', t: 'În dreapta, sus, lipim timbrul. Timbrul arată că am plătit drumul cărții poștale. La poștă, peste timbru se pune o ștampilă cu data.', s: { obiecte: lum(['tim']) } },
  { c: 'B', poza: 'arata', t: 'Sub timbru scriem adresa destinatarului, pe rânduri. Numele, apoi strada, numărul și apartamentul. Apoi localitatea și județul. La sfârșit, codul poștal: șase cifre care ajută poșta să găsească repede locul.', s: { obiecte: lum(['d1', 'd2', 'd3', 'd4']) } },
  { c: 'B', poza: 'arata', t: 'În adresă folosim prescurtări, ca să încapă totul. Scriem doar primele litere ale cuvântului și punem punct. Uite pe tablă ce înseamnă fiecare.', s: { obiecte: ABREV } },
  { c: 'B', q: { text: 'Ce înseamnă prescurtarea „bl.” dintr-o adresă?', rostit: 'Ce înseamnă prescurtarea b, l, cu punct, dintr-o adresă?', var: ['blocul', 'bulevardul', 'biblioteca'], corect: 'blocul', bine: 'Corect! Prescurtarea vine de la cuvântul blocul. Așa poștașul știe în ce bloc să intre.', rau: 'Este prescurtarea cuvântului blocul: primele două litere, urmate de punct.' }, s: { obiecte: cu(ABREV, 'a3', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum scrii tu o vedere. Ești în Delta Dunării, la Sulina, iar bunicul a rămas acasă. Ce scrii primul, sus, în stânga?', s: { obiecte: CAP } },
  { c: 'C', poza: 'gandeste', t: 'Locul și data: Sulina, doisprezece iulie. Apoi adresarea: Dragă bunicule, cu virgulă.' },
  { c: 'B', poza: 'bucuros', t: 'Corect! Acum mesajul, pe scurt. Ce i-ai povesti bunicului?' },
  { c: 'C', poza: 'bucuros', t: 'Sunt în Delta Dunării. Am mers cu barca printre nuferi și am văzut pelicani! Ție ți-ar plăcea aici.' },
  { c: 'B', poza: 'arata', t: 'Foarte frumos! Ai spus unde ești, ce ai făcut și ai avut un gând pentru bunic. Încheiem cu Te pup, apoi semnezi cu numele tău. Acum adresa bunicului.', s: { obiecte: DELTA } },
  { c: 'B', q: { text: 'Ce lipsește din adresa bunicului?', rostit: null, var: ['localitatea', 'numele', 'codul poștal'], corect: 'localitatea', bine: 'Bravo! Avem strada și județul, dar nu știm în ce oraș sau sat stă bunicul.', rau: 'Numele și codul poștal sunt scrise. Lipsește localitatea: orașul sau satul bunicului.' }, s: { obiecte: cu(DELTA, 'd3', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele. Prima: forma de politețe. Doamnei învățătoare îi scriem: Stimată doamnă învățătoare, Vă trimit salutări. Rămânem la dumneavoastră până la sfârșit.', s: { obiecte: OFICIAL } },
  { c: 'B', q: { text: 'Ce încheiere se potrivește pe vederea pentru doamna învățătoare?', rostit: null, var: ['Cu respect,', 'Te pup!', 'Pa, pa!'], corect: 'Cu respect,', bine: 'Corect! Am început cu forma de politețe și o păstrăm până la semnătură.', rau: 'Te pup și Pa, pa sunt pentru prieteni și familie. Doamnei învățătoare îi scriem: Cu respect.' }, s: { obiecte: cu(OFICIAL, 'o4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: scrisul trece peste linia din mijloc, în partea adresei. Sau timbrul e lipit peste adresă. Atunci poștașul nu mai poate citi unde să ducă vederea. Fiecare parte are locul ei.', s: { obiecte: PESTE } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: cartea poștală nu are plic. Oricine o ține în mână o poate citi: poștașul, vecinii. Nu scriem secrete sau lucruri pe care nu vrem să le afle alții.' },
  { c: 'B', q: { text: 'Care propoziție NU are ce căuta pe o vedere?', rostit: 'Care propoziție nu are ce căuta pe o vedere?', var: ['Cheia e sub preș.', 'Aici e foarte frumos.', 'Te îmbrățișez!'], corect: 'Cheia e sub preș.', bine: 'Bravo! Oricine citește vederea ar afla unde e cheia. Așa ceva nu scriem niciodată.', rau: 'Vederea o poate citi oricine. Locul cheii este un secret care nu se scrie pe ea.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: adresa scrisă în grabă, fără cod poștal sau cu litere care nu se înțeleg. O astfel de vedere ajunge greu sau se pierde. Adresa o scriem citeț și o verificăm.', s: { obiecte: lum(['d1', 'd2', 'd3', 'd4']) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Cartea poștală se trimite și de sărbători. Ioana și fratele ei, Mihai, le scriu bunicilor de Crăciun, din Brașov. Citește vederea lor.', s: { obiecte: CRACIUN } },
  { c: 'B', q: { text: 'De ce scriu copiii Dragi bunici și Vă dorim?', rostit: null, var: ['scriu pentru doi bunici', 'e Crăciunul', 'e mai scurt'], corect: 'scriu pentru doi bunici', bine: 'Corect! Scriu pentru mai multe persoane: dragi, nu dragă, și vă dorim. Și semnează amândoi.', rau: 'Vederea e pentru doi bunici. Pentru mai multe persoane scriem: Dragi bunici, Vă dorim.' }, s: { obiecte: cu(CRACIUN, ['m1', 'm2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Înainte s-o punem în cutia poștală, verificăm totul, punct cu punct. Așa vederea ajunge la timp, chiar înainte de sărbători.', s: { obiecte: VERIF } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum scriem o carte poștală.', s: { obiecte: [], card: { titlu: '⭐ Cartea poștală', randuri: ['Expeditorul o trimite, destinatarul o primește. Pe o față are o imagine.', 'În stânga: locul și data, adresarea cu virgulă, un mesaj scurt, încheierea, semnătura.', 'În dreapta: timbrul sus, apoi adresa: numele, strada și numărul, localitatea, județul, codul poștal.', 'Unui adult îi scriem cu dumneavoastră, până la capăt.', 'Fără plic: nu scriem secrete. Scriem citeț și verificăm totul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'În stânga: locul, data, adresarea, mesajul, încheierea, semnătura. În dreapta: timbrul și adresa.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește cel care trimite cartea poștală?', null, 'expeditorul', ['destinatarul', 'poștașul']),
    b('Unde lipim timbrul?', null, 'sus, în dreapta', ['jos, în stânga', 'pe imagine']),
    b('Ce semn punem după adresarea Dragă Sara?', null, 'virgula', ['punctul', 'semnul întrebării'], 'După adresare punem virgulă, apoi trecem pe rândul următor.'),
    // mediu
    e('Ce scriem în adresă imediat după numele destinatarului?', null, 'strada și numărul', ['codul poștal', 'semnătura']),
    e('Ce încheiere se potrivește pe vederea pentru doamna directoare?', null, 'Cu respect,', ['Te pup!', 'Pa, pa!'], 'Unui adult căruia îi spunem dumneavoastră îi scriem politicos, până la capăt.'),
    e('Câte cifre are codul poștal în România?', null, 6, [4, 5], 'Codul poștal are șase cifre.'),
    // de gândire
    e('Dragă Ioana, la mare e minunat! Am făcut un castel de nisip. Te pup, Matei. Ce lipsește de pe vedere?', null, 'locul și data', ['adresarea', 'semnătura'], 'Sus, în stânga, scriem localitatea și data.'),
    e('Mesajul tău nu mai încape în partea stângă. Ce faci?', null, 'îl scriu mai scurt', ['scriu peste adresă', 'scriu peste timbru'], 'Fiecare parte are locul ei. Alegem ce e mai frumos și scriem pe scurt.'),
  ];
}
