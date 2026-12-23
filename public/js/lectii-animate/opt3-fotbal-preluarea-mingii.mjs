// Ora de fotbal (opțional), clasa a III-a: preluarea mingii prin amortizare. Ce este preluarea (oprim mingea și o
// păstrăm aproape, gata de joc); amortizarea (partea corpului „cedează” odată cu mingea, ca o pernă); preluarea mingii
// rostogolite cu interiorul labei piciorului; preluarea mingii venite din aer cu șiretul plin, din amortizare; preluarea
// cu coapsa prin amortizare. Greșeli: piciorul țeapăn, privirea luată de pe minge. Programa: 3-ora-de-fotbal-preluarea-mingii.
// Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-fotbal-preluarea-mingii', titlu: 'Preluarea mingii prin amortizare', icon: '🛑', clasa: 3, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-ora-de-fotbal-preluarea-mingii'] };
export const CAPITOLE = ['Pornim', 'Mingea rostogolită', 'Cu șiretul plin', 'Cu coapsa', 'Greșeli de evitat', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const PERNA = [ob('z', '🧱', 'perete tare: mingea sare departe', 170, 160, 90), ob('p', '🛏️', 'pernă: mingea se oprește', 454, 160, 90), et('a', 'amortizare = cedăm odată cu mingea', 312, 310, '#e0f2fe', 21)];
const ROSTOGOLITA = coloanaCuv([['r1', '1. privesc mingea până ajunge la mine'], ['r2', '2. merg în calea ei, cu latul întors spre minge'], ['r3', '3. la atingere, trag piciorul puțin înapoi'], ['r4', '4. mingea rămâne lângă mine, gata de pasă']], 80, { m: 20, bg: '#dcfce7' }, 68);
const SIRET = coloanaCuv([['s1', '1. mingea vine din aer: o urmăresc cu privirea'], ['s2', '2. ridic piciorul, cu șiretul plin spre ea'], ['s3', '3. la atingere, cobor piciorul odată cu mingea'], ['s4', '4. mingea cade moale, în fața mea']], 80, { m: 20, bg: '#dbeafe' }, 68);
const COAPSA = coloanaCuv([['c1', '1. mingea vine de sus, mai jos de piept'], ['c2', '2. ridic coapsa până e aproape orizontală'], ['c3', '3. la atingere, cobor ușor coapsa'], ['c4', '4. mingea cade la picioare; o iau cu latul']], 80, { m: 20, bg: '#fef9c3' }, 68);
const GRESELI = coloanaCuv([['g1', '❌ piciorul țeapăn: mingea sare departe'], ['g2', '❌ privirea pe adversar, nu pe minge'], ['g3', '❌ aștept mingea pe loc, nu merg spre ea'], ['g4', '❌ opresc mingea cu talpa, prea târziu']], 80, { m: 20, bg: '#fee2e2' }, 68);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Când un coleg îți pasează, trebuie să oprești mingea și s-o păstrezi aproape. Asta se numește preluare.', s: { obiecte: [ob('m', '⚽', 'mingea vine spre mine', 312, 160, 110)] } },
  { c: 'B', poza: 'arata', t: 'Secretul preluării este amortizarea. Gândește-te: o minge aruncată într-un perete tare sare departe. Aruncată într-o pernă, se oprește. Piciorul nostru trebuie să fie ca o pernă: cedează puțin odată cu mingea.', s: { obiecte: PERNA } },
  { c: 'C', poza: 'gandeste', t: 'Adică trag piciorul puțin înapoi când mă atinge mingea?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Asta înseamnă amortizare: o mișcare mică, în aceeași direcție cu mingea, care o încetinește.' },
  { c: 'B', q: { text: 'Ce înseamnă amortizarea mingii?', var: ['cedăm odată cu mingea, ca o pernă', 'lovim mingea cât mai tare', 'ne ferim de minge'], corect: 'cedăm odată cu mingea, ca o pernă', bine: 'Corect! Așa mingea își pierde viteza și rămâne lângă noi.', rau: 'Amortizarea: partea corpului cedează puțin odată cu mingea, ca o pernă.' }, s: { obiecte: cu(PERNA, 'a', { lumina: true }) } },

  // Mingea rostogolită
  { cap: 1, c: 'B', poza: 'arata', t: 'Mingea care vine pe jos o preluăm cu interiorul labei piciorului, adică cu latul. Privim mingea până ajunge la noi și mergem în calea ei. Întoarcem latul spre minge, ca la pasă.', s: { obiecte: ROSTOGOLITA } },
  { c: 'B', poza: 'arata', t: 'În clipa în care mingea atinge piciorul, îl tragem puțin înapoi. Mingea se oprește lângă noi, gata pentru pasa următoare sau pentru conducere.', s: { obiecte: cu(ROSTOGOLITA, 'r3', { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce parte a piciorului preluăm mingea rostogolită?', var: ['cu interiorul labei', 'cu genunchiul', 'cu călcâiul'], corect: 'cu interiorul labei', bine: 'Bravo! Latul are suprafața cea mai mare.', rau: 'Mingea rostogolită o preluăm cu interiorul labei piciorului, adică cu latul.' } },
  { c: 'B', q: { text: 'Mingea atinge piciorul tău. Ce faci în acel moment?', var: ['trag piciorul puțin înapoi', 'împing piciorul înainte', 'țin piciorul țeapăn'], corect: 'trag piciorul puțin înapoi', bine: 'Corect! Așa se amortizează mingea.', rau: 'Dacă împingem sau ținem piciorul țeapăn, mingea sare. O tragem puțin înapoi.' } },

  // Cu șiretul plin
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori mingea vine din aer, de sus. O putem prelua cu șiretul plin. Urmărim mingea cu privirea și ridicăm piciorul spre ea, cu partea de sus a labei.', s: { obiecte: SIRET } },
  { c: 'B', poza: 'arata', t: 'Când mingea atinge șiretul, coborâm piciorul odată cu ea, spre pământ. Mingea își pierde viteza și cade moale în fața noastră.', s: { obiecte: cu(SIRET, 's3', { lumina: true }) } },
  { c: 'B', q: { text: 'La preluarea cu șiretul plin, după ce mingea atinge piciorul...', var: ['cobor piciorul odată cu mingea', 'ridic piciorul mai sus', 'lovesc mingea înainte'], corect: 'cobor piciorul odată cu mingea', bine: 'Bravo! Piciorul coboară, mingea cade moale.', rau: 'Piciorul coboară odată cu mingea; așa o amortizăm.' } },

  // Cu coapsa
  { cap: 3, c: 'B', poza: 'arata', t: 'Mingea care vine de sus, mai jos de piept, o putem prelua cu coapsa. Ridicăm coapsa până e aproape orizontală, cu genunchiul îndoit, și o punem în calea mingii.', s: { obiecte: COAPSA } },
  { c: 'B', poza: 'arata', t: 'În momentul atingerii, coborâm ușor coapsa. Mingea cade la picioarele noastre și o luăm imediat cu latul. Brațele stau puțin depărtate de corp, pentru echilibru.', s: { obiecte: cu(COAPSA, 'c3', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum ținem coapsa la preluarea mingii?', var: ['ridicată, aproape orizontală', 'întinsă pe pământ', 'lipită de piept'], corect: 'ridicată, aproape orizontală', bine: 'Corect! Ca o măsuță pe care aterizează mingea.', rau: 'Ridicăm coapsa până e aproape orizontală, apoi o coborâm ușor la atingere.' } },

  // Greșeli de evitat
  { cap: 4, c: 'B', poza: 'arata', t: 'Greșelile cele mai dese: piciorul țeapăn, de care mingea sare departe; privirea luată de pe minge; așteptarea pe loc, în loc să mergem spre minge.', s: { obiecte: GRESELI } },
  { c: 'B', poza: 'arata', t: 'Exersăm cu un coleg, de la câțiva metri: el trimite mingea pe jos, noi o preluăm și i-o dăm înapoi. Apoi el o aruncă ușor cu mâna, iar noi o preluăm cu șiretul sau cu coapsa.', s: { obiecte: cu(GRESELI, 'g1', { lumina: true }) } },
  { c: 'B', q: { text: 'Mingea ți-a sărit departe la preluare. Ce greșeală ai făcut, probabil?', var: ['am ținut piciorul țeapăn', 'am privit mingea', 'am mers spre minge'], corect: 'am ținut piciorul țeapăn', bine: 'Corect! Piciorul trebuie să cedeze, ca o pernă.', rau: 'Mingea sare când piciorul e țeapăn. Data viitoare trage-l puțin înapoi la atingere.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum preluăm mingea.', s: { obiecte: [], card: { titlu: '⭐ Preluarea mingii', randuri: ['Amortizare: cedăm odată cu mingea, ca o pernă', 'Mingea rostogolită: cu latul, piciorul se trage înapoi', 'Mingea din aer: cu șiretul plin, piciorul coboară', 'Cu coapsa: ridicată, apoi coborâtă ușor', 'Privirea pe minge până la atingere'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Preluăm prin amortizare: partea corpului cedează odată cu mingea. Mingea pe jos: cu latul. Mingea din aer: cu șiretul plin sau cu coapsa.' });
  return [
    e('Piciorul la preluare trebuie să fie ca...', null, 'o pernă', ['un perete', 'un ciocan']),
    e('Mingea care vine de sus, mai jos de piept, o putem prelua cu...', null, 'coapsa', ['vârful', 'cotul']),
    e('La preluare, privirea este pe...', null, 'minge', ['tribună', 'cer']),
    e('După preluare, mingea rămâne...', null, 'aproape de noi', ['departe de noi', 'în aer']),
    e('Mingea rostogolită o preluăm cu...', null, 'latul', ['călcâiul', 'vârful, tare']),
    e('La preluarea cu șiretul plin, piciorul...', null, 'coboară odată cu mingea', ['urcă după atingere', 'rămâne țeapăn']),
  ];
}
