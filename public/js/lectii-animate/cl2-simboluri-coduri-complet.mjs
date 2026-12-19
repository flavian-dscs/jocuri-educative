// Comunicare în limba română, clasa a II-a (varianta Completă): simboluri, semne și coduri – simbolul ține locul
// unui cuvânt sau al unui mesaj, codul este înțelegerea care spune ce înseamnă; gesturile ca semne (mâna ridicată,
// degetul la buze); codul formelor la semnele de circulație (cercul cu margine roșie interzice, triunghiul cu margine
// roșie atenționează, pătratul albastru informează); semaforul pentru mașini (roșu, galben, verde); sirena ca semnal;
// codul cu cifre și cheia lui (descifrăm și scriem); capcane: aceeași culoare în coduri diferite, forma semnului,
// semnele din mesajele scrise; aplicăm: drumul spre școală și un bilet secret. Profesor: Bipo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-simboluri-coduri-complet', baza: 'cl2-simboluri-coduri', titlu: 'Simboluri, semne și coduri', icon: '🚦', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-romana-simboluri-si-coduri'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ALBASTRU = '#bfdbfe';
const panou = (k, w, bg, l, x, y = 150, m = 30) => ({ k, w, box: true, bg, c: '#fff', m, x, y, l });
// cele trei familii de semne de circulație, după formă și culoare
const FORME = [
  { k: 'f1', e: '⭕', l: 'interzice', x: 120, y: 130, m: 100 },
  { k: 'f2', e: '🔺', l: 'atenționează', x: 312, y: 130, m: 100 },
  { k: 'f3', e: '🟦', l: 'informează', x: 504, y: 130, m: 100 },
];
const SEMAFOR = [
  { k: 'sem', e: '🚦', x: 312, y: 70, m: 80 },
  panou('rosu', 'STOP', '#dc2626', 'roșu', 140, 230),
  panou('galben', 'ATENȚIE', '#ca8a04', 'galben', 312, 230),
  panou('verde', 'LIBER', '#16a34a', 'verde', 484, 230),
];
// cheia codului cu cifre: fiecare cifră ține locul unei litere
const CHEIE = [
  { k: 'ct', w: 'Cheia codului', x: 312, y: 32, m: 26, c: GALBEN },
  ...[['1', 'C'], ['2', 'A'], ['3', 'S'], ['4', 'Ă'], ['5', 'R'], ['6', 'T'], ['7', 'E']].map(([s, l], i) => ({ k: `ch${i}`, w: `${s} = ${l}`, box: true, m: 22, x: 60 + i * 84, y: 90 })),
];
const mesaj = (k, w, y, alt = {}) => ({ k, w, box: true, bg: ALBASTRU, m: 38, x: 312, y, ...alt });
const cod = (sus, jos) => [...CHEIE, mesaj('cod', sus, 220), ...(jos ? [mesaj('dez', jos, 320, { bg: GALBEN, lumina: true })] : [])];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja că un cod este o înțelegere: un semn sau o culoare înseamnă ceva. Azi descoperim mai multe coduri: forme, culori, gesturi, sunete și cifre.' },
  { c: 'C', poza: 'gandeste', t: 'Gesturi? Adică și mâinile pot spune ceva?' },
  { c: 'B', poza: 'arata', t: 'Desigur! Când ridici mâna în clasă, spui fără cuvinte: vreau să răspund. Degetul la buze înseamnă: liniște. Toți din clasă cunosc codul, deci toți înțeleg.', s: { obiecte: rand([['g1', '🙋', 'vreau să răspund'], ['g2', '🤫', 'liniște']], 170, { m: 120 }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Două cuvinte noi. Simbolul este un semn care ține locul unui cuvânt sau al unui mesaj. Codul este înțelegerea care ne spune ce înseamnă fiecare simbol.', s: { obiecte: [{ k: 'def', w: 'simbol: un semn care ține locul unui mesaj', box: true, bg: VERDE, m: 20, x: 312, y: 50 }, ...rand([['s1', '♻️', 'reciclăm'], ['s2', '🚻', 'toaletă'], ['s3', '🏥', 'spital']], 200, { m: 100 })] } },
  { c: 'B', poza: 'arata', t: 'Semnele de circulație au și ele un cod: uită-te la formă și la culoare. Cercul cu margine roșie interzice. Triunghiul cu margine roșie ne atenționează că urmează un pericol. Pătratul albastru ne dă o informație.', s: { obiecte: FORME } },
  { c: 'B', poza: 'arata', t: 'De exemplu, un cerc cu margine roșie și o bicicletă în mijloc spune: aici nu ai voie cu bicicleta. Un triunghi cu doi copii le spune șoferilor: atenție, aici trec copii, e o școală aproape!', s: { obiecte: [{ k: 'f1', e: '⭕', x: 170, y: 140, m: 150 }, { k: 'b1', e: '🚲', x: 170, y: 140, m: 60 }, { k: 'f2', e: '🔺', x: 454, y: 140, m: 150 }, { k: 'b2', e: '🧒🧒', x: 454, y: 160, m: 36 }, { k: 'l1', w: 'fără biciclete', box: true, m: 20, x: 170, y: 290 }, { k: 'l2', w: 'atenție, copii', box: true, m: 20, x: 454, y: 290 }] } },
  { c: 'B', q: { text: 'Un semn are formă de triunghi, cu margine roșie. Ce ne transmite?', rostit: null, var: ['atenție, pericol', 'este interzis', 'aici e parcare'], corect: 'atenție, pericol', bine: 'Bravo! Triunghiul ne atenționează: fii cu băgare de seamă, urmează ceva periculos.', rau: 'Triunghiul cu margine roșie ne atenționează că urmează un pericol. Cercul roșu interzice, iar pătratul albastru informează.' }, s: { obiecte: FORME.filter((o) => o.k === 'f2').map((o) => ({ ...o, x: 312, y: 170, m: 150, l: '' })) } },
  { c: 'B', poza: 'arata', t: 'Semaforul pentru mașini are trei culori. Roșu: mașinile opresc. Galben: atenție, culoarea se schimbă. Verde: mașinile pot merge.', s: { obiecte: SEMAFOR } },
  { c: 'B', q: { text: 'Semaforul pentru mașini arată galben. Ce înseamnă?', rostit: null, var: ['atenție, se schimbă', 'mergi mai repede', 'drum liber'], corect: 'atenție, se schimbă', bine: 'Corect! Galbenul îi pregătește pe șoferi: culoarea se schimbă.', rau: 'Galben nu înseamnă grabă. Înseamnă atenție: culoarea se schimbă, iar șoferul se pregătește.' }, s: { obiecte: SEMAFOR.map((o) => (o.k === 'galben' ? { ...o, lumina: true } : o)) } },
  { c: 'B', poza: 'arata', t: 'Și sunetele pot fi un cod. Sirena ambulanței sau a pompierilor spune: faceți loc, e o urgență! Pietonii așteaptă pe trotuar, chiar dacă semaforul lor este verde.', s: { obiecte: rand([['amb', '🚑', 'ambulanța'], ['pom', '🚒', 'pompierii']], 170, { m: 120 }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, un cod secret cu cifre! Fiecare cifră ține locul unei litere. Uite cheia: unu este C, doi este A, trei este S, patru este Ă, cinci este R, șase este T, șapte este E.', s: { obiecte: CHEIE } },
  { c: 'B', poza: 'arata', t: 'Descifrăm împreună: unu, doi, trei, patru. Unu este C, doi este A, trei este S, patru este Ă. Cuvântul este casă!', s: { obiecte: cod('1 2 3 4', 'C A S Ă') } },
  { c: 'B', poza: 'arata', t: 'Acum încearcă tu. Ce cuvânt este scris aici: unu, doi, cinci, șase, șapte?', s: { obiecte: cod('1 2 5 6 7') } },
  { c: 'C', poza: 'gandeste', t: 'C, A, R, T, E... Carte!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Acum invers: scriem noi cu codul. Cum scriem cuvântul sac?', s: { obiecte: cod('1 2 5 6 7', 'C A R T E') } },
  { c: 'C', poza: 'gandeste', t: 'S este trei, A este doi, iar C... este patru!' },
  { c: 'B', poza: 'arata', t: 'Aproape! Uită-te iar la cheie: patru este Ă. Litera C are cifra unu. Deci sac se scrie: trei, doi, unu. Cu o cifră greșită, prietenul ar citi alt cuvânt.', s: { obiecte: [...CHEIE.map((o) => (o.k === 'ch0' ? { ...o, lumina: true, bg: GALBEN } : o)), mesaj('cod', 'S A C', 220), mesaj('dez', '3 2 1', 320, { bg: GALBEN, lumina: true })] } },
  { c: 'B', q: { text: 'Ce cuvânt este scris? 5 2 1', rostit: 'Folosește cheia de pe tablă. Ce cuvânt este scris cu cinci, doi, unu?', var: ['rac', 'arc', 'sac'], corect: 'rac', bine: 'Bravo! Cinci este R, doi este A, unu este C: rac.', rau: 'Citim cifrele în ordine: cinci este R, doi este A, unu este C. Cuvântul este rac.' }, s: { obiecte: cod('5 2 1') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: aceeași culoare poate însemna altceva în alt cod. Verde la semafor înseamnă: poți trece. Verde la coșurile de reciclare înseamnă: aici punem sticla.', s: { obiecte: [panou('v1', '🚶 TRECI', '#16a34a', 'la semafor', 170, 160), panou('v2', 'STICLĂ', '#16a34a', 'la reciclare', 454, 160)] } },
  { c: 'B', q: { text: 'Ce înseamnă culoarea verde la coșurile de reciclare?', rostit: null, var: ['sticlă', 'poți trece', 'hârtie'], corect: 'sticlă', bine: 'Corect! Aici suntem în codul reciclării, deci verde înseamnă sticlă.', rau: 'Poți trece este codul semaforului. La reciclare, verde înseamnă sticlă, iar hârtia merge la albastru.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: forma contează. Pătratul albastru nu interzice nimic, doar ne informează. Litera P pe un pătrat albastru ne spune: aici este o parcare.', s: { obiecte: [panou('p', 'P', '#2563eb', 'parcare', 312, 160, 90)] } },
  { c: 'B', q: { text: 'Un pătrat albastru cu litera P. Ce ne spune?', rostit: null, var: ['aici e parcare', 'parcarea e interzisă', 'atenție, copii'], corect: 'aici e parcare', bine: 'Bravo! Albastrul informează: aici găsești un loc de parcare.', rau: 'Pătratul albastru nu interzice: el ne informează. Litera P înseamnă parcare.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: semnele mici din mesajele scrise. Ne vedem mâine, cu o față zâmbitoare, sună vesel. Același mesaj, cu o față tristă, sună trist. Semnul schimbă înțelesul!', s: { obiecte: [{ k: 'm1', w: 'Ne vedem mâine! 😊', box: true, bg: VERDE, m: 28, x: 312, y: 120 }, { k: 'm2', w: 'Ne vedem mâine. 😢', box: true, bg: ALBASTRU, m: 28, x: 312, y: 250 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Să aplicăm pe drumul spre școală. Ana vede un triunghi cu copii, apoi semnul pentru trecerea de pietoni. La semafor, așteaptă verdele.', s: { obiecte: [{ k: 'a1', e: '🔺', l: 'atenție, copii', x: 156, y: 170, m: 100 }, panou('a2', '🚶', '#2563eb', 'trecere de pietoni', 312, 170, 60), { k: 'a3', e: '🚦', l: 'semafor', x: 468, y: 170, m: 100 }] } },
  { c: 'B', q: { text: 'Semaforul Anei este verde, dar se aude sirena unei ambulanțe. Ce face Ana?', rostit: null, var: ['așteaptă să treacă', 'traversează în fugă', 'aleargă după ea'], corect: 'așteaptă să treacă', bine: 'Corect! Sirena spune: faceți loc. Ana așteaptă pe trotuar până trece ambulanța.', rau: 'Sirena este un semnal de urgență. Chiar și la verde, Ana așteaptă pe trotuar până trece ambulanța.' }, s: { obiecte: rand([['amb', '🚑', ''], ['a3', '🚦', 'verde']], 170, { m: 110 }) } },
  { c: 'B', q: { text: 'La școală, Ana îi scrie lui Victor: 3 6 7 2. Ce cuvânt este?', rostit: 'La școală, Ana îi scrie lui Victor un bilet cu cifrele trei, șase, șapte, doi. Ce cuvânt este?', var: ['stea', 'sare', 'seară'], corect: 'stea', bine: 'Bravo! Trei este S, șase este T, șapte este E, doi este A: stea.', rau: 'Trei este S, șase este T, șapte este E, doi este A. Cuvântul este stea.' }, s: { obiecte: cod('3 6 7 2') } },
  { c: 'C', poza: 'bucuros', t: 'Eu fac o cheie nouă, cu desene, și i-o dau doar prietenului meu cel mai bun!', s: { obiecte: cod('3 6 7 2', 'S T E A') } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce sunt simbolurile și codurile.', s: { obiecte: [], card: { titlu: '⭐ Simboluri și coduri', randuri: ['Simbolul ține locul unui cuvânt sau al unui mesaj.', 'Codul este înțelegerea care spune ce înseamnă simbolul.', 'Cercul roșu interzice, triunghiul atenționează, pătratul albastru informează.', 'Aceeași culoare poate însemna altceva în alt cod.', 'Mesajul secret se citește doar cu cheia lui.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gândește-te în ce cod ești și ce înseamnă acolo fiecare semn.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce înseamnă mâna ridicată în clasă?', null, 'vreau să răspund', ['vreau acasă', 'am terminat']),
    b('Ce înseamnă galben la semaforul pentru mașini?', null, 'atenție, se schimbă', ['mergi repede', 'drum liber']),
    b('Ce formă are semnul care ne atenționează de un pericol?', null, 'triunghi', ['cerc', 'pătrat'], 'Triunghiul cu margine roșie ne atenționează.'),
    // mediu
    e('Un cerc cu margine roșie și un câine în mijloc. Ce înseamnă?', null, 'câinii nu au voie', ['aici se vând câini', 'loc de joacă pentru câini'], 'Cercul cu margine roșie interzice.'),
    e('Cheia: 1 = C, 2 = A, 3 = S, 4 = Ă. Ce cuvânt este scris? 3 2 1', 'Unu este C, doi este A, trei este S, patru este Ă. Ce cuvânt este scris cu trei, doi, unu?', 'sac', ['casă', 'sat'], 'Pune litera din cheie în locul fiecărei cifre, în ordine.'),
    e('Auzi sirena unei ambulanțe. Ce faci, ca pieton?', null, 'aștept pe trotuar', ['traversez repede', 'alerg după ea'], 'Sirena spune: faceți loc, e o urgență.'),
    // de gândire
    e('Cheia: 1 = M, 2 = A, 3 = R, 4 = E. Cum scrii cu cifre cuvântul „mare”?', 'Unu este M, doi este A, trei este R, patru este E. Cum scrii cu cifre cuvântul mare?', '1 2 3 4', ['4 3 2 1', '1 2 4 3'], 'Caută în cheie cifra fiecărei litere, de la prima la ultima.'),
    e('Verde la semafor și verde la coșul de reciclare înseamnă același lucru?', null, 'nu, sunt coduri diferite', ['da, mereu'], 'Aceeași culoare poate însemna altceva în alt cod.'),
  ];
}
