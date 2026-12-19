// Limba și literatura română, clasa a III-a: Afișul pentru un concurs – titlul, sloganul care îndeamnă,
// cine participă, ce faci și până când (termenul), premiile, expoziția/locul, organizatorul; ce îl face bun
// (cel mai important e cel mai mare, rânduri scurte, culori și desen fără încărcare), afișul față de anunțul lung,
// fără date personale. Continuă cl2-afisul (afișul pentru serbare). Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-afisul', titlu: 'Afișul: anunțăm un concurs', icon: '📢', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-afisul'] };
export const CAPITOLE = ['Pornim', 'Afișul de concurs', 'Ce îl face bun', 'Încearcă tu', 'Regula'];

const inf = (k, w, y, bg) => ({ k, w, box: true, m: 17, x: 400, y, ...(bg ? { bg } : {}) });
const AFIS = [
  { k: 'tit', w: 'CONCURSUL DE DESENE', box: true, bg: '#fde68a', m: 32, x: 312, y: 40 },
  { k: 'slo', w: 'Desenează orașul visurilor tale!', m: 22, c: '#c4b5fd', x: 312, y: 92 },
  { k: 'des', e: '🎨🏙️', x: 105, y: 240, m: 70 },
  inf('cine', 'Pot participa: elevii claselor I–IV', 145),
  inf('ce', 'Predați desenul doamnei învățătoare', 195),
  inf('term', 'Termen: până pe 20 mai', 245, '#fecaca'),
  inf('prem', 'Premii: diplome și cărți', 295, '#bbf7d0'),
  inf('exp', 'Expoziția: 30 mai, holul școlii', 345, '#e0f2fe'),
  { k: 'org', w: 'Organizator: clasa a III-a A', box: true, m: 14, x: 105, y: 370 },
];
const lum = (chei) => cu(AFIS, chei, { lumina: true });
const DOUA = [
  { k: 'n1', w: 'Vă anunțăm că în luna mai clasa a III-a A', box: true, m: 11, x: 160, y: 130 },
  { k: 'n2', w: 'organizează un concurs de desene la care pot', box: true, m: 11, x: 160, y: 155 },
  { k: 'n3', w: 'participa toți elevii, iar desenele se predau…', box: true, m: 11, x: 160, y: 180 },
  { k: 'n4', e: '😴', x: 160, y: 270, m: 60 },
  { k: 'tit', w: 'CONCURS DE DESENE', box: true, bg: '#fde68a', m: 22, x: 460, y: 100 },
  { k: 'des', e: '🎨', x: 460, y: 180, m: 60 },
  { k: 'term', w: 'Până pe 20 mai', box: true, bg: '#fecaca', m: 18, x: 460, y: 260 },
  { k: 'prem', w: 'Premii: cărți', box: true, bg: '#bbf7d0', m: 18, x: 460, y: 310 },
];
const CROS = [
  { k: 'tit', w: 'CROSUL TOAMNEI', box: true, bg: '#fdba74', m: 32, x: 312, y: 50 },
  { k: 'slo', w: 'Aleargă pentru sănătate!', m: 22, c: '#c4b5fd', x: 312, y: 105 },
  { k: 'des', e: '🏃🍂', x: 110, y: 250, m: 70 },
  inf('cine', 'Pot participa: toți elevii școlii', 190),
  inf('ce', 'Unde: parcul de lângă școală', 250),
  inf('prem', 'Premii: medalii și diplome', 310, '#bbf7d0'),
  { k: 'lip', w: 'Când? …', box: true, bg: '#fecaca', m: 20, x: 400, y: 365, lumina: true },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Anul trecut ai învățat cum anunțăm o serbare printr-un afiș. Azi facem un afiș pentru un concurs și aflăm cum îi convingem pe toți să participe.', s: { obiecte: [{ k: 'meg', e: '📢', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și ce are în plus un afiș de concurs?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite afișul clasei noastre. Titlul mare spune imediat despre ce e vorba: Concursul de desene. Sub el stă un slogan: o propoziție scurtă care te îndeamnă să participi.', s: { obiecte: lum(['tit', 'slo']) } },
  { c: 'B', poza: 'arata', t: 'La un concurs, cititorul vrea să știe întâi dacă poate participa. Aici scrie: elevii claselor întâi până la a patra.', s: { obiecte: lum(['cine']) } },
  { c: 'B', poza: 'arata', t: 'Apoi ce are de făcut și până când: desenul se predă doamnei învățătoare până pe douăzeci mai. Acesta este termenul. După el, nu se mai primesc desene.', s: { obiecte: lum(['ce', 'term']) } },
  { c: 'B', poza: 'arata', t: 'Urmează ce poți câștiga: diplome și cărți. Și când pot fi văzute toate desenele: la expoziția din holul școlii, pe treizeci mai. Jos, mai mic, scrie cine organizează.', s: { obiecte: lum(['prem', 'exp', 'org']) } },
  { c: 'B', q: { text: 'Ce este sloganul?', rostit: null, var: ['o propoziție care îndeamnă', 'lista premiilor', 'numele organizatorului'], corect: 'o propoziție care îndeamnă', bine: 'Bravo! Sloganul e scurt și te face să vrei să participi.', rau: 'Sloganul este o propoziție scurtă care te îndeamnă: Desenează orașul visurilor tale!' }, s: { obiecte: AFIS } },
  { c: 'B', q: { text: 'Până când se predau desenele?', rostit: null, var: ['până pe douăzeci mai', 'pe treizeci mai', 'oricând'], corect: 'până pe douăzeci mai', bine: 'Corect! Acesta este termenul. Pe treizeci mai este expoziția.', rau: 'Termenul scris pe afiș este douăzeci mai. Pe treizeci mai are loc expoziția.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Un afiș se citește din mers, în câteva clipe. De aceea, ce e mai important se scrie cel mai mare: titlul. Informațiile stau pe rânduri scurte, nu în propoziții lungi.', s: { obiecte: lum(['tit']) } },
  { c: 'B', poza: 'arata', t: 'Culorile vii și desenul atrag privirea de departe. Dar nu exagerăm: dacă totul e colorat și mare, nimic nu mai iese în evidență.' },
  { c: 'B', q: { text: 'Ce scriem cel mai mare pe afiș?', rostit: null, var: ['titlul', 'premiile', 'organizatorul'], corect: 'titlul', bine: 'Perfect! Titlul se vede primul, chiar și de departe.', rau: 'Cel mai mare scriem titlul, ca oricine să știe din prima clipă despre ce este.' } },
  { c: 'B', poza: 'arata', t: 'Compară două anunțuri pentru același concurs. Primul e un text lung, scris mărunt. Al doilea are titlu mare, rânduri scurte și un desen. Pe care l-ai citi din mers?', s: { obiecte: DOUA } },
  { c: 'C', poza: 'bucuros', t: 'Pe al doilea! Pe primul nici nu-l observ de departe.' },
  { cap: 3, c: 'B', q: { text: 'Ce lipsește de pe acest afiș?', rostit: null, var: ['când are loc', 'titlul', 'cine participă'], corect: 'când are loc', bine: 'Bravo! Știm cine, unde și ce premii sunt, dar nu știm ziua și ora.', rau: 'Afișul are titlu, slogan, participanți, loc și premii. Lipsește când: ziua și ora.' }, s: { obiecte: CROS } },
  { c: 'B', q: { text: 'Care slogan e potrivit pentru un concurs de lectură?', rostit: null, var: ['Citește și câștigă!', 'Nu vă grăbiți.', 'Am o carte.'], corect: 'Citește și câștigă!', bine: 'Corect! E scurt, are legătură cu concursul și te îndeamnă să participi.', rau: 'Sloganul bun e scurt și îndeamnă: Citește și câștigă!' }, s: { obiecte: [{ k: 'cart', e: '📚🏆', x: 312, y: 160, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Și o regulă de siguranță: afișul îl vede oricine trece pe acolo. De aceea scriem clasa sau școala care organizează, niciodată numărul de telefon sau adresa unui copil.' },
  { c: 'C', poza: 'bucuros', t: 'Pot să fac un afiș pentru concursul de ghicitori al clasei!' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Urmează planul: titlul mare, un slogan, cine participă, ce trebuie făcut și până când, premiile și cine organizează. Apoi un desen potrivit.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum faci un afiș de concurs.', s: { obiecte: [], card: { titlu: '⭐ Afișul de concurs', randuri: ['Titlul e cel mai mare; sloganul îndeamnă la participare.', 'Cine participă, ce faci, până când, unde și premiile.', 'Rânduri scurte, culori vii și un desen potrivit.', 'Fără telefonul sau adresa cuiva.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Afișul de concurs are titlu mare, slogan, cine participă, termenul, premiile și organizatorul.' });
  return [
    e('Ce arată termenul de pe afiș?', null, 'până când participi', ['cât costă', 'cine a desenat']),
    e('Cum sunt rândurile de pe afiș?', null, 'scurte', ['foarte lungi', 'scrise mărunt']),
    e('Care e un slogan?', null, 'Aleargă cu noi!', ['Sala de sport', 'Clasa a III-a']),
    e('Ce afli de la rândul Pot participa?', null, 'cine poate concura', ['ce premii sunt', 'când e expoziția']),
    e('Ce scriem la organizator?', null, 'clasa sau școala', ['telefonul unui copil', 'adresa unui copil']),
    e('De ce afișul are un desen?', null, 'atrage privirea', ['umple locul gol', 'înlocuiește titlul']),
  ];
}
