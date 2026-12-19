// Limba și literatura română, clasa a IV-a: afișul care promovează un eveniment din școală – a promova (a face
// cunoscut și dorit); afișul informează și convinge: întrebarea care oprește cititorul, informațiile esențiale,
// motivul pentru care merită să vii, apelul la acțiune; pentru cine este afișul (cei mici, părinții); afișul spune
// adevărul; îmbunătățim împreună o ciornă de afiș. Continuă cl3-afisul. Afișele sunt originale. Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-afisul', titlu: 'Afișul care promovează un eveniment', icon: '📣', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-afisul'] };
export const CAPITOLE = ['Pornim', 'Afișul care convinge', 'Pentru cine scriem', 'Facem un afiș', 'Regula'];

const inf = (k, w, y, bg) => ({ k, w, box: true, m: 16, x: 400, y, ...(bg ? { bg } : {}) });
const AFIS = [
  { k: 'tit', w: 'FESTIVALUL POVEȘTILOR', box: true, bg: '#c4b5fd', m: 30, x: 312, y: 38 },
  { k: 'intr', w: 'Îți plac poveștile cu dragoni și zâne?', m: 19, c: '#fde68a', x: 312, y: 84 },
  { k: 'des', e: '🐉📖🧚', x: 108, y: 215, m: 50 },
  inf('cand', 'Când: 14 noiembrie, ora 12:00', 130),
  inf('unde', 'Unde: biblioteca școlii', 170),
  inf('pt', 'Pentru: clasele pregătitoare, I și a II-a', 210),
  inf('pret', 'Intrarea este liberă', 250),
  inf('cit', 'Citesc pentru voi elevii clasei a IV-a', 290, '#bbf7d0'),
  inf('dar', 'În dar: un semn de carte pentru fiecare!', 330, '#bbf7d0'),
  { k: 'apel', w: 'Adu-ți și colegii!', box: true, bg: '#fecaca', m: 20, x: 400, y: 374 },
  { k: 'org', w: 'Organizator: clasa a IV-a B', box: true, m: 12, x: 108, y: 330 },
];
const lum = (chei) => cu(AFIS, chei, { lumina: true });
const DOUA = [
  { k: 'meg', e: '📣', x: 312, y: 90, m: 90 },
  { k: 'd1', w: 'Ce se întâmplă?', l: 'informează', box: true, bg: '#bfdbfe', m: 24, x: 170, y: 240 },
  { k: 'd2', w: 'De ce să vin?', l: 'convinge', box: true, bg: '#bbf7d0', m: 24, x: 454, y: 240 },
];
const PUBLIC = [
  { k: 'p1', e: '🧒👧', x: 170, y: 100, m: 70 },
  { k: 'p2', e: '👩👨', x: 454, y: 100, m: 70 },
  { k: 'p3', w: 'Vino să asculți povești!', l: 'pentru cei mici', box: true, bg: '#fde68a', m: 20, x: 170, y: 230 },
  { k: 'p4', w: 'Veniți să vă vedeți copiii citind!', l: 'pentru părinți', box: true, bg: '#bfdbfe', m: 17, x: 454, y: 230 },
];
const CIORNA = [
  { k: 'tit', w: 'ZIUA SPORTULUI', box: true, bg: '#93c5fd', m: 32, x: 312, y: 50 },
  { k: 'des', e: '⚽🏃', x: 312, y: 150, m: 70 },
  { k: 'cand', w: 'Când: 5 iunie, ora 9:00', box: true, m: 20, x: 312, y: 250 },
  { k: 'unde', w: 'Unde: terenul școlii', box: true, m: 20, x: 312, y: 305 },
  { k: 'lip', w: '?', box: true, bg: '#fecaca', m: 22, x: 312, y: 360, lumina: true },
];
const SPORT = [
  { k: 'tit', w: 'ZIUA SPORTULUI', box: true, bg: '#93c5fd', m: 30, x: 312, y: 38 },
  { k: 'intr', w: 'Îți place să alergi, să sari și să râzi?', m: 19, c: '#fde68a', x: 312, y: 84 },
  { k: 'des', e: '⚽🏃', x: 108, y: 210, m: 56 },
  inf('cand', 'Când: 5 iunie, ora 9:00', 135),
  inf('unde', 'Unde: terenul școlii', 180),
  inf('pt', 'Pentru: toți elevii școlii', 225),
  inf('cit', 'Jocuri pe echipe și diplome pentru toți', 270, '#bbf7d0'),
  { k: 'apel', w: 'Înscrie-te la doamna învățătoare până vineri!', box: true, bg: '#fecaca', m: 16, x: 400, y: 320 },
  { k: 'org', w: 'Organizator: clasa a IV-a B', box: true, m: 12, x: 108, y: 330 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja ce informații pune un afiș. Azi facem un pas mai departe: învățăm cum un afiș promovează un eveniment, adică îi face pe oameni să vrea să vină.', s: { obiecte: [{ k: 'meg', e: '📣', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Adică afișul nu doar anunță? Trebuie să și convingă?' },
  { c: 'B', poza: 'arata', t: 'Da. A promova înseamnă a face cunoscut un lucru și a-i face pe alții să și-l dorească. Un afiș care promovează răspunde la două întrebări: ce se întâmplă și de ce merită să vii.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Ce înseamnă a promova un eveniment?', rostit: null, var: ['a-l face cunoscut și dorit', 'a-l amâna', 'a-l ține secret'], corect: 'a-l face cunoscut și dorit', bine: 'Corect! Afișul care promovează nu doar spune că are loc evenimentul, ci te face să vrei să participi.', rau: 'A promova înseamnă a face cunoscut un eveniment și a-i face pe oameni să și-l dorească.' } },

  // Afișul care convinge
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată afișul clasei a patra B pentru Festivalul Poveștilor. Privește-l întâi de departe. Titlul mare și desenul îți spun imediat despre ce este vorba.', s: { obiecte: lum(['tit', 'des']) } },
  { c: 'B', poza: 'arata', t: 'Sub titlu, în locul unui slogan, stă o întrebare pusă chiar cititorului: Îți plac poveștile cu dragoni și zâne? Întrebarea îl oprește din drum și îl face să se gândească: da, îmi plac!', s: { obiecte: lum('intr') } },
  { c: 'B', poza: 'arata', t: 'Urmează informațiile esențiale: data, ora, locul, cui se adresează și dacă intrarea costă. Fără ele, cel convins nu ar ști unde și când să vină.', s: { obiecte: lum(['cand', 'unde', 'pt', 'pret']) } },
  { c: 'B', poza: 'arata', t: 'Afișul spune și ce câștigi dacă vii: povești citite de elevii mai mari și un semn de carte în dar. Acesta este motivul pentru care merită să participi.', s: { obiecte: lum(['cit', 'dar']) } },
  { c: 'B', q: { text: 'Care rând de pe afiș spune de ce merită să vii?', rostit: null, var: ['un semn de carte în dar', 'biblioteca școlii', 'clasa a IV-a B'], corect: 'un semn de carte în dar', bine: 'Bravo! Darul și poveștile sunt motivul. Biblioteca arată doar locul, iar clasa a patra B este organizatorul.', rau: 'Biblioteca școlii spune unde, iar clasa a patra B spune cine organizează. Motivul să vii este darul: un semn de carte pentru fiecare.' }, s: { obiecte: AFIS } },
  { c: 'B', poza: 'arata', t: 'Jos, afișul îndeamnă la faptă: Adu-ți și colegii! Rândul acesta se numește apel la acțiune. El îi spune cititorului exact ce să facă și începe, de obicei, cu un verb.', s: { obiecte: lum('apel') } },
  { c: 'B', q: { text: 'Care este un apel la acțiune?', rostit: null, var: ['Înscrie-te azi!', 'Biblioteca școlii', 'Ora douăsprezece'], corect: 'Înscrie-te azi!', bine: 'Corect! Începe cu un verb și îi spune cititorului ce să facă. Celelalte sunt informații.', rau: 'Apelul la acțiune îi spune cititorului ce să facă, cu un verb: Înscrie-te azi! Celelalte doar informează.' } },

  // Pentru cine scriem
  { cap: 2, c: 'B', poza: 'arata', t: 'Înainte să faci un afiș, întreabă-te: pentru cine este? Festivalul este pentru cei mici, din clasele pregătitoare, întâi și a doua. De aceea, afișul are desene mari, puțin text și cuvinte simple.', s: { obiecte: lum(['pt', 'des']) } },
  { c: 'C', poza: 'gandeste', t: 'Dacă afișul ar fi pentru părinți, ar avea alte cuvinte?' },
  { c: 'B', poza: 'arata', t: 'Exact! Pentru părinți am scrie, de exemplu: Veniți să vă vedeți copiii citind! Același eveniment, dar alt cititor, deci alt mesaj.', s: { obiecte: PUBLIC } },
  { c: 'B', q: { text: 'Un afiș pentru elevii din clasa pregătitoare trebuie să aibă:', rostit: null, var: ['desene mari și text puțin', 'rânduri lungi, scrise mărunt', 'doar cifre'], corect: 'desene mari și text puțin', bine: 'Corect! Cei mici abia învață să citească, așa că desenul le spune aproape tot.', rau: 'Cei mici abia învață să citească. Pentru ei, afișul are desene mari și foarte puțin text.' } },
  { c: 'B', poza: 'arata', t: 'Și încă ceva important: afișul spune adevărul. Dacă scrii cel mai grozav festival din univers, dar e o oră de povești, oamenii se simt păcăliți. Lăudăm cu măsură și promitem doar ce oferim.' },
  { c: 'B', q: { text: 'Care îndemn promite cinstit?', rostit: null, var: ['Vino să asculți povești frumoase!', 'Cel mai mare festival din lume!', 'Primești un milion de cadouri!'], corect: 'Vino să asculți povești frumoase!', bine: 'Bravo! Promite exact ce oferă festivalul. Celelalte două exagerează și i-ar păcăli pe cititori.', rau: 'Cel mai mare festival din lume și un milion de cadouri nu sunt adevărate. Cinstit este: Vino să asculți povești frumoase!' } },

  // Facem un afiș
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună la un afiș pentru Ziua Sportului. Iată prima ciornă. Are titlu, desen, dată și loc. Ne spune ce se întâmplă, dar ne convinge să venim?', s: { obiecte: CIORNA } },
  { c: 'B', q: { text: 'Ce îi lipsește acestui afiș ca să convingă?', rostit: null, var: ['motivul și apelul la acțiune', 'un titlu mai lung', 'numele tuturor elevilor'], corect: 'motivul și apelul la acțiune', bine: 'Corect! Afișul informează, dar nu spune de ce merită să vii și nici ce să faci.', rau: 'Data și locul sunt deja acolo. Lipsesc motivul pentru care merită să vii și apelul la acțiune.' } },
  { c: 'C', poza: 'bucuros', t: 'Pot să adaug o întrebare: Îți place să alergi, să sari și să râzi? Iar jos: Înscrie-te până vineri!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Mai adăugăm motivul: jocuri pe echipe și diplome pentru toți. Acum afișul informează și convinge.', s: { obiecte: cu(SPORT, ['intr', 'cit', 'apel'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La final, cerem voie și lipim afișul acolo unde trece publicul lui, de exemplu la intrarea în școală. Pe afiș nu scriem niciodată telefonul sau adresa unui copil.', s: { obiecte: SPORT } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum face un afiș să promoveze un eveniment.', s: { obiecte: [], card: { titlu: '⭐ Afișul care promovează', randuri: ['Informează: ce, când, unde, pentru cine.', 'Convinge: spune de ce merită să vii.', 'Atrage: titlu mare, o întrebare, un desen.', 'Îndeamnă: un apel la acțiune, cu un verb.', 'Spune adevărul și se potrivește publicului.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Afișul care promovează informează, spune de ce merită să vii și te îndeamnă la acțiune.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce înseamnă a promova un eveniment?', null, 'a-l face cunoscut și dorit', ['a-l anula', 'a-l ascunde']),
    e('Care este un apel la acțiune?', null, 'Vino și tu!', ['Sala de sport', 'Ora zece'], 'Apelul la acțiune începe de obicei cu un verb: vino, înscrie-te, adu.'),
    e('Ce arată rândul cu ce câștigi dacă vii?', null, 'motivul să participi', ['locul evenimentului', 'organizatorul']),
    e('Un afiș pentru preșcolari are:', null, 'desene mari și text puțin', ['text lung și mărunt', 'doar numere'], 'Cei mici abia învață să citească.'),
    e('Care îndemn e cinstit?', null, 'Vino la târgul de prăjituri!', ['Cele mai bune prăjituri din lume!', 'Prăjituri gratis toată viața!'], 'Afișul promite doar ce oferă cu adevărat.'),
    e('De ce pune afișul o întrebare pentru cititor?', null, 'ca să-l facă să se oprească', ['ca să-l încurce', 'ca să umple locul'], 'Întrebarea îl oprește pe trecător și îl face să citească mai departe.'),
  ];
}
