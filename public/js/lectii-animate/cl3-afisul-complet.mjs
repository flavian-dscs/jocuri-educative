// Limba și literatura română, clasa a III-a: Afișul, pe larg – textul funcțional care informează și convinge;
// afișe pentru o serbare, un concurs, un proiect și o tombolă (ce este tombola, scopul ei); titlul, sloganul (verb care
// îndeamnă, semnul exclamării), informațiile esențiale (Ce? Când? Unde? Cine?), data cu luna scrisă cu literă mică și ora
// exactă, intrarea sau prețul biletului, organizatorul, imaginea; ordinea în care privim afișul și proba celor trei pași;
// capcane: afișul încărcat, culorile fără contrast, informația lipsă, datele personale; aplicăm: planul pe ciornă,
// afișul pentru un proiect de plantare și verificarea finală (unde și când îl lipim). Continuă cl3-afisul.
// Afișele sunt originale. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-afisul-complet', baza: 'cl3-afisul', titlu: 'Afișul: anunțăm un concurs', icon: '📢', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-afisul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const inf = (k, w, y, bg) => ({ k, w, box: true, m: 17, x: 400, y, ...(bg ? { bg } : {}) });
const TIPURI = rand([['ser', '🎭', 'serbare'], ['con', '🏆', 'concurs'], ['pro', '🌳', 'proiect'], ['tom', '🎟️', 'tombolă']], 170, { m: 90 });
const SARCINI = [
  { k: 'meg', e: '📢', x: 312, y: 90, m: 100 },
  { k: 's1', w: 'informează: Ce? Când? Unde?', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 230 },
  { k: 's2', w: 'convinge: Vino și tu!', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 310 },
];
const SERBARE = [
  { k: 'tit', w: 'SERBAREA PRIMĂVERII', box: true, bg: '#fde68a', m: 30, x: 312, y: 40 },
  { k: 'slo', w: 'Vino să cântăm împreună!', m: 22, c: '#c4b5fd', x: 312, y: 92 },
  { k: 'des', e: '🌷🎶', x: 105, y: 230, m: 70 },
  inf('ce', 'Ce: cântece, poezii și dansuri', 145),
  inf('cand', 'Când: vineri, 19 martie, ora 17', 195, '#fecaca'),
  inf('unde', 'Unde: sala de festivități a școlii', 245, '#e0f2fe'),
  inf('intr', 'Intrarea este liberă!', 295, '#bbf7d0'),
  { k: 'org', w: 'Organizator: clasa a III-a B', box: true, m: 14, x: 400, y: 355 },
];
const lum = (chei) => cu(SERBARE, chei, { lumina: true });
const PROBA = [
  { k: 'om', e: '🚶', x: 110, y: 200, m: 90 },
  { k: 'pasi', w: '3 pași', m: 22, c: '#fde68a', x: 230, y: 130 },
  { k: 'tit', w: 'SERBAREA PRIMĂVERII', box: true, bg: '#fde68a', m: 26, x: 440, y: 200, lumina: true },
  { k: 'pr', w: 'Se vede titlul? Se înțelege despre ce e?', box: true, bg: '#bbf7d0', m: 19, x: 312, y: 330 },
];
const TOMBOLA = [
  { k: 'tit', w: 'TOMBOLA CĂRȚILOR', box: true, bg: '#fde68a', m: 30, x: 312, y: 40 },
  { k: 'des', e: '🎟️📚', x: 105, y: 240, m: 70 },
  inf('cand', 'Când: sâmbătă, 10 aprilie, ora 11', 145),
  inf('unde', 'Unde: curtea școlii', 195),
  inf('bil', 'Un bilet: 2 lei', 245, '#fecaca'),
  inf('prem', 'Premii: jocuri, mingi și cărți', 295, '#bbf7d0'),
  inf('scop', 'Banii: cărți noi pentru bibliotecă', 345, '#e0f2fe'),
];
const SLOGAN = { k: 'slo', w: 'Ia un bilet, dăruiește o carte!', m: 22, c: '#c4b5fd', x: 312, y: 92 };
const INCARCAT = [
  { k: 'ie', e: '🌷🎶🐣🌈⭐🎈🦋🌞', x: 312, y: 45, m: 40 },
  ...[
    ['i1', 'Vă anunțăm cu mare drag că vom avea o serbare', '#fecaca'],
    ['i2', 'de primăvară, cu multe cântece, poezii și dansuri', '#bbf7d0'],
    ['i3', 'pregătite de noi, elevii clasei a III-a B, care', '#bfdbfe'],
    ['i4', 'vă așteptăm vineri în sala de festivități, la ora', '#e9d5ff'],
    ['i5', '17, iar intrarea este liberă pentru toată lumea!', '#fdba74'],
  ].map(([k, w, bg], i) => ({ k, w, box: true, bg, m: 15, x: 312, y: 115 + i * 55 })),
  { k: 'zzz', e: '😵‍💫', x: 560, y: 360, m: 50 },
];
const CONTRAST = [
  { k: 'c1', w: 'SERBARE', box: true, bg: '#ffffff', c: '#fef9c3', m: 34, x: 170, y: 150 },
  { k: 'c2', w: 'SERBARE', box: true, bg: '#fde68a', c: '#1e3a8a', m: 34, x: 454, y: 150 },
  { k: 'c1l', w: 'galben pe alb: nu se vede', box: true, bg: '#fecaca', m: 17, x: 170, y: 270, tai: true },
  { k: 'c2l', w: 'închis pe deschis: se vede', box: true, bg: '#bbf7d0', m: 17, x: 454, y: 270 },
];
const GHICITORI = [
  { k: 'tit', w: 'CONCURSUL DE GHICITORI', box: true, bg: '#fdba74', m: 30, x: 312, y: 40 },
  { k: 'slo', w: 'Ghicește și câștigă!', m: 22, c: '#c4b5fd', x: 312, y: 92 },
  { k: 'des', e: '🤔❓', x: 105, y: 230, m: 70 },
  inf('cine', 'Pot participa: elevii claselor a III-a', 150),
  inf('cand', 'Când: vineri, 14 mai, ora 12', 210),
  inf('prem', 'Premii: cărți de ghicitori', 270, '#bbf7d0'),
  { k: 'lip', w: 'Unde? …', box: true, bg: '#fecaca', m: 20, x: 400, y: 330, lumina: true },
  { k: 'org', w: 'Organizator: clasa a III-a B', box: true, m: 14, x: 115, y: 370 },
];
const CIORNA = coloanaCuv([
  ['o1', 'Ce? plantăm tei în curtea școlii'],
  ['o2', 'Când? sâmbătă, 17 aprilie, ora 10'],
  ['o3', 'Unde? în curtea școlii'],
  ['o4', 'Cine? elevii, părinții, profesorii'],
  ['o5', 'Ce aduci? mănuși și o stropitoare'],
], 60, { m: 20, bg: '#e0f2fe' }, 70);
const COPAC = [
  { k: 'tit', w: 'UN COPAC PENTRU FIECARE CLASĂ', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 40 },
  { k: 'slo', w: 'Plantează azi, respiră mâine!', m: 22, c: '#c4b5fd', x: 312, y: 92 },
  { k: 'des', e: '🌳🧤', x: 105, y: 230, m: 70 },
  inf('cand', 'Când: sâmbătă, 17 aprilie, ora 10', 145, '#fecaca'),
  inf('unde', 'Unde: curtea școlii', 195, '#e0f2fe'),
  inf('cine', 'Cine: elevii, părinții, profesorii', 245),
  inf('adu', 'Adu: mănuși și o stropitoare', 295, '#fde68a'),
  { k: 'org', w: 'Organizator: clasa a III-a B', box: true, m: 14, x: 400, y: 355 },
];
const VERIFIC = coloanaCuv([
  ['v1', '✔ Titlul se vede de la trei pași?'],
  ['v2', '✔ Răspunde la Ce? Când? Unde? Cine?'],
  ['v3', '✔ Data, ora și cuvintele sunt scrise corect?'],
  ['v4', '✔ Fără telefonul sau adresa cuiva?'],
], 80, { m: 21, bg: '#bbf7d0' }, 80);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să facem un afiș. Afișul este un text funcțional, adică un text care ne ajută în viața de zi cu zi.', s: { obiecte: [{ k: 'meg', e: '📢', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Am văzut afișe la cinema și la teatru. Și la școală facem afișe?' },
  { c: 'B', poza: 'arata', t: 'Da! La școală facem afișe pentru patru feluri de evenimente: o serbare, un concurs, un proiect și o tombolă. Pentru fiecare, afișul are același rost: să-i aducă pe oameni acolo.', s: { obiecte: TIPURI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Un afiș are două sarcini. Întâi informează: spune ce se întâmplă, când și unde. Apoi convinge: îi face pe oameni să vrea să vină.', s: { obiecte: SARCINI } },
  { c: 'B', poza: 'arata', t: 'Iată afișul clasei a treia B pentru serbare. Titlul este cel mai mare, scris cu majuscule: Serbarea primăverii. Dintr-o privire, știi despre ce este vorba.', s: { obiecte: lum(['tit']) } },
  { c: 'B', poza: 'arata', t: 'Sub titlu stă sloganul: Vino să cântăm împreună! Sloganul este o propoziție scurtă care îndeamnă. Are adesea un verb ca vino, participă, ia, și se termină cu semnul exclamării.', s: { obiecte: lum(['slo']) } },
  { c: 'B', q: { text: 'Care propoziție poate fi un slogan?', rostit: null, var: ['Vino să dansezi cu noi!', 'Sala are scaune.', 'Serbarea e vineri.'], corect: 'Vino să dansezi cu noi!', bine: 'Bravo! Are verbul vino, care te îndeamnă, și semnul exclamării.', rau: 'Celelalte doar dau o informație. Sloganul te îndeamnă: Vino să dansezi cu noi!' } },
  { c: 'B', poza: 'arata', t: 'Apoi vin informațiile esențiale, care răspund la întrebările ce, când și unde. Serbarea are cântece, poezii și dansuri. Are loc vineri, nouăsprezece martie, la ora șaptesprezece, în sala de festivități a școlii.', s: { obiecte: lum(['ce', 'cand', 'unde']) } },
  { c: 'B', poza: 'arata', t: 'Observă data: ziua săptămânii, apoi data, cu luna scrisă cu literă mică. Ora este exactă. Mai aflăm că intrarea este liberă, deci nu plătești nimic.', s: { obiecte: lum(['cand', 'intr']) } },
  { c: 'B', q: { text: 'La ce întrebare răspunde rândul cu sala de festivități?', rostit: null, var: ['Unde?', 'Când?', 'Ce?'], corect: 'Unde?', bine: 'Corect! Sala de festivități este locul serbării.', rau: 'Sala de festivități ne arată locul, deci răspunde la întrebarea Unde?' }, s: { obiecte: lum(['unde']) } },
  { c: 'B', poza: 'arata', t: 'Jos, mai mic, scrie organizatorul: clasa a treia B. Imaginea are legătură cu evenimentul: lalele și note muzicale, pentru o serbare de primăvară cu cântece.', s: { obiecte: lum(['org', 'des']) } },
  { c: 'B', poza: 'arata', t: 'Un afiș se privește într-o anumită ordine. Întâi ochiul prinde titlul și imaginea, apoi citește informațiile. De aceea, ce e mai important scriem mai mare și mai sus.', s: { obiecte: SERBARE } },
  { c: 'B', poza: 'arata', t: 'Poți face proba celor trei pași. Pune afișul pe perete și depărtează-te trei pași. Dacă vezi titlul și înțelegi despre ce e vorba, afișul e bun.', s: { obiecte: PROBA } },
  { c: 'B', q: { text: 'Ce trebuie să se vadă și de departe?', rostit: null, var: ['titlul', 'organizatorul', 'ora'], corect: 'titlul', bine: 'Bravo! Titlul îi oprește pe trecători. Restul îl citesc când se apropie.', rau: 'De departe trebuie să se vadă titlul. Ora și organizatorul se citesc de aproape.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum facem împreună un afiș pentru o tombolă. La tombolă, fiecare cumpără bilete cu numere. La final, se trag la sorți numerele câștigătoare, iar banii strânși merg pentru un scop bun.', s: { obiecte: [{ k: 'des', e: '🎟️📚', x: 312, y: 170, m: 130 }] } },
  { c: 'B', poza: 'gandeste', t: 'Spune-mi tu: ce vrea să afle cineva care se gândește să vină la tombolă?' },
  { c: 'C', poza: 'gandeste', t: 'Când și unde are loc, cât costă un bilet și ce premii sunt.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Ai uitat doar un lucru: pentru ce strângem banii. Oamenii participă mai ușor când știu că ajută. Noi strângem bani pentru cărți noi la bibliotecă.', s: { obiecte: cu(TOMBOLA, 'scop', { lumina: true }) } },
  { c: 'B', q: { text: 'Care slogan se potrivește tombolei cărților?', rostit: null, var: ['Ia un bilet, dăruiește o carte!', 'Biletul este mic.', 'Tombola e în curte.'], corect: 'Ia un bilet, dăruiește o carte!', bine: 'Bravo! Te îndeamnă să participi și îți spune și scopul: o carte pentru bibliotecă.', rau: 'Sloganul trebuie să îndemne. Ia un bilet, dăruiește o carte! are verbe care te cheamă și arată scopul.' } },
  { c: 'B', poza: 'bucuros', t: 'Iată afișul gata. Titlul mare, sloganul, informațiile pe rânduri scurte și desenul cu bilete și cărți. Prețul biletului îl scriem clar, ca nimeni să nu aibă surprize.', s: { obiecte: [...TOMBOLA, SLOGAN] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele. Prima: afișul încărcat. Mult text, multe culori, toate literele la fel de mari. Ochiul nu mai știe unde să se uite și trecătorul pleacă mai departe.', s: { obiecte: INCARCAT } },
  { c: 'B', q: { text: 'Cum îndreptăm un afiș încărcat?', rostit: null, var: ['păstrăm doar esențialul', 'adăugăm mai mult text', 'scriem tot la fel de mare'], corect: 'păstrăm doar esențialul', bine: 'Corect! Titlul mare, câteva rânduri scurte și o imagine. Restul se poate spune la eveniment.', rau: 'Mai mult text îl încarcă și mai tare. Păstrăm doar esențialul: titlul și răspunsurile la Ce? Când? Unde?' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: culorile care nu se văd. Scrisul galben pe fond alb aproape dispare. Alegem contrast: scris închis pe fond deschis sau scris deschis pe fond închis.', s: { obiecte: CONTRAST } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: lipsește o informație. Privește afișul pentru concursul de ghicitori. Are titlu, slogan, participanți, dată și premii.', s: { obiecte: GHICITORI } },
  { c: 'B', q: { text: 'Ce lipsește de pe afișul concursului de ghicitori?', rostit: null, var: ['locul', 'data', 'premiile'], corect: 'locul', bine: 'Bravo! Știm când e concursul, dar nu știm unde să mergem.', rau: 'Data și premiile sunt scrise. Lipsește răspunsul la întrebarea Unde?, adică locul.' }, s: { obiecte: cu(GHICITORI, 'lip', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: datele personale. Afișul îl citește oricine trece pe acolo. Scriem clasa sau școala care organizează, niciodată telefonul sau adresa unui copil.' },
  { c: 'B', q: { text: 'Care rând poate sta pe afișul clasei?', rostit: null, var: ['Detalii: la doamna învățătoare', 'Sunați-l pe Andrei acasă', 'Andrei stă pe strada Morii'], corect: 'Detalii: la doamna învățătoare', bine: 'Corect! Cine vrea să afle mai mult întreabă un adult de la școală, nu un copil.', rau: 'Telefonul și adresa unui copil nu se scriu pe afiș. Scriem: Detalii la doamna învățătoare.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum un afiș pentru un proiect: fiecare clasă plantează un tei în curtea școlii. Întâi facem planul pe ciornă. Răspundem pe scurt la întrebările de pe tablă.', s: { obiecte: CIORNA } },
  { c: 'C', poza: 'bucuros', t: 'Titlul poate fi: Un copac pentru fiecare clasă! Iar sloganul: Plantează azi, respiră mâine!' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Sloganul are chiar un joc de cuvinte: azi plantăm, iar mâine copacul ne dă aer curat. Așezăm titlul sus, desenul în stânga și informațiile pe rânduri scurte.', s: { obiecte: COPAC } },
  { c: 'B', q: { text: 'Afișul e gata. Ce facem înainte să-l lipim?', rostit: null, var: ['îl verificăm', 'mai adăugăm text', 'schimbăm titlul'], corect: 'îl verificăm', bine: 'Bravo! O dată greșită sau o greșeală de scriere îi poate încurca pe toți.', rau: 'Înainte să-l lipim, îl verificăm: data, ora, locul și scrierea corectă.' } },
  { c: 'B', poza: 'arata', t: 'Verificăm cu această listă. Apoi cerem voie și lipim afișul acolo unde trec mulți oameni: la avizier sau la intrarea în școală. Îl lipim din timp, cu cel puțin o săptămână înainte.', s: { obiecte: VERIFIC } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum facem un afiș.', s: { obiecte: [], card: { titlu: '⭐ Afișul', randuri: ['Anunță o serbare, un concurs, un proiect sau o tombolă: informează și convinge.', 'Titlul e cel mai mare; sloganul e scurt și îndeamnă: Vino! Participă!', 'Răspunde la Ce? Când? Unde? Cine? Data, ora exactă, locul, prețul sau intrarea liberă.', 'Rânduri scurte, culori care se văd, o imagine potrivită.', 'Organizatorul jos, fără date personale. Îl verificăm și îl lipim din timp.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Afișul are titlu mare, slogan, informațiile Ce? Când? Unde? Cine?, o imagine și organizatorul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce scriem cel mai mare pe un afiș?', null, 'titlul', ['organizatorul', 'ora']),
    b('Ce este sloganul?', null, 'un îndemn scurt', ['lista premiilor', 'adresa sălii'], 'Sloganul este o propoziție scurtă care te îndeamnă să participi.'),
    b('Ce se întâmplă la o tombolă?', null, 'tragere la sorți', ['o cursă de alergare', 'un spectacol de păpuși'], 'La tombolă cumperi bilete, iar numerele câștigătoare se trag la sorți.'),
    // mediu
    e('Care slogan se potrivește crosului școlii?', null, 'Aleargă cu noi!', ['Am o minge.', 'Sala e mare.'], 'Sloganul are un verb care te îndeamnă și semnul exclamării.'),
    e('Ce culori alegem pentru scrisul de pe afiș?', null, 'care se văd bine', ['galben pe alb', 'cât mai multe'], 'Scris închis pe fond deschis, sau invers: așa se vede de departe.'),
    e('La ce întrebare răspunde rândul: la ora zece?', null, 'Când?', ['Unde?', 'Cine?'], 'Ora și data ne spun când are loc evenimentul.'),
    // de gândire
    e('Afiș: SERBAREA DE CRĂCIUN. Vineri, 17 decembrie, ora 16. Intrarea este liberă. Ce lipsește?', 'Afiș: Serbarea de Crăciun. Vineri, șaptesprezece decembrie, ora șaisprezece. Intrarea este liberă. Ce lipsește?', 'locul', ['data', 'ora'], 'Caută răspunsul la întrebarea Unde?'),
    e('Un afiș are zece culori și un text lung, scris peste tot la fel de mare. Ce greșeală are?', null, 'este încărcat', ['e prea simplu', 'nu are culori'], 'Când totul e mare și colorat, nimic nu iese în evidență.'),
  ];
}
