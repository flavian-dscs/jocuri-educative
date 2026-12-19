// Limba modernă 1 (engleză), clasa a III-a: Mesaje scurte de la prieteni: SMS și e-mail (Hi Tom! Let's go to the park. OK! See you at five! Sorry, I can't.; e-mailul: To, Subject, Hi…, Bye; siguranța: scriem doar oamenilor pe care îi cunoaștem). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-mesaje', titlu: 'Hi! See you soon! Mesaje scurte', icon: '📱', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-mesaje-scurte'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Hi Ana, I have got a new puppy! His name is Bobo. He’s small and brown. Come and see him on Saturday! Bye, Tom', 'Hi Tom! Wow, a puppy! Yes, I can come on Saturday. See you soon!', 'Hi Tom! Let’s go to the park at five o’clock. Ana', 'Hi Tom! Let’s go to the park!', 'He’s small and brown.', 'Sorry, I can’t today.', 'He’s small and brown', 'Let’s go to the park', 'OK! See you at five!', 'Come and see him', 'Can I help you?', 'How much is it?', 'See you at five', 'Sorry, I can’t.', 'a text message', 'Sorry, I can’t', 'See you soon!', 'My new puppy', 'See you soon', 'Very good', 'Well done', 'Bye, Tom', 'Let’s go', 'Saturday', 'Subject:', 'See you', 'Subject', 'Hi Ana', 'Hello', 'puppy', 'Bye!', 'Love', 'park', 'Bye', 'To:', 'Yes', 'Hi'];
export const CAPITOLE = ['Pornim', 'Un SMS', 'Un e-mail', 'Răspundem', 'Regula'];

const TELEFON = { k: 'tel', e: '📱', x: 90, y: 90, m: 80 };
const bula = (k, w, x, y, bg = '#dcfce7') => ({ k, w, box: true, bg, m: 22, x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi citim și scriem în engleză mesaje scurte, ca cele primite de la prieteni pe telefon sau pe e-mail.' },
  { c: 'C', poza: 'bucuros', t: 'Bunica îmi trimite mesaje pe telefon în fiecare seară!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Un mesaj scurt pe telefon se numește a text message. Uite ce îi scrie Ana lui Tom: Hi Tom! Let’s go to the park at five o’clock. Ana', s: { obiecte: [TELEFON, bula('m1', "Hi Tom! Let's go to the park", 340, 100), bula('m1b', "at five o'clock. Ana", 340, 145)] } },
  { c: 'B', poza: 'arata', t: 'Hi este un salut prietenos, ca Hello. Iar Let’s go înseamnă: hai să mergem.', s: { obiecte: [TELEFON, bula('m1', "Hi Tom! Let's go to the park", 340, 100), bula('m1b', "at five o'clock. Ana", 340, 145)], creta: ["Hi = Salut!   Let's go = Hai să mergem!"], cretaY: 300 } },
  { c: 'B', q: { text: 'Unde vrea Ana să meargă?', var: ['în parc', 'la școală', 'la magazin'], corect: 'în parc', bine: 'Very good! Let’s go to the park, hai să mergem în parc.', rau: 'Ana scrie: Let’s go to the park. park este parcul.' } },
  { c: 'B', poza: 'arata', t: 'Tom răspunde repede: OK! See you at five! Bine! Ne vedem la cinci!', s: { obiecte: [TELEFON, bula('m1', "Hi Tom! Let's go to the park", 340, 100), bula('m1b', "at five o'clock. Ana", 340, 145), bula('m2', 'OK! See you at five! Tom', 400, 220, '#dbeafe')] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă Tom nu poate să vină? Atunci scrie: Sorry, I can’t today.' },
  { c: 'B', q: { text: 'See you at five! înseamnă...', rostit: 'Ce înseamnă See you at five?', var: ['Ne vedem la cinci!', 'Vii la ora cinci?', 'Ai cinci prieteni!'], corect: 'Ne vedem la cinci!', bine: 'Well done! See you înseamnă ne vedem.', rau: 'See you at five înseamnă: ne vedem la ora cinci.' }, s: { creta: [], obiecte: [TELEFON, bula('m2', 'OK! See you at five!', 340, 150, '#dbeafe')] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Un e-mail e puțin mai lung. Sus, la To:, scriem cui îl trimitem. Apoi, la Subject:, scriem subiectul: despre ce scriem, în câteva cuvinte.', s: { obiecte: [{ k: 'mail', e: '📧', x: 560, y: 60, m: 70 }], creta: ['To: Ana', 'Subject: My new puppy'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Tom îi scrie Anei: Hi Ana, I have got a new puppy! His name is Bobo. He’s small and brown. Come and see him on Saturday! Bye, Tom', s: { obiecte: [], creta: ['To: Ana', 'Subject: My new puppy', 'Hi Ana,', 'I have got a new puppy! His name is Bobo.', "He's small and brown.", 'Come and see him on Saturday!', 'Bye, Tom'], cretaY: 50 } },
  { c: 'B', poza: 'arata', t: 'puppy înseamnă cățeluș. Come and see him înseamnă: vino să-l vezi. Iar sâmbătă se spune Saturday.' },
  { c: 'B', q: { text: 'Cum arată cățelușul lui Tom?', var: ['mic și maro', 'mare și negru', 'mic și alb'], corect: 'mic și maro', bine: 'Very good! He’s small and brown.', rau: 'Tom scrie: He’s small and brown. Adică mic și maro.' } },
  { c: 'B', q: { text: 'Ce scriem la Subject?', rostit: 'Ce scriem la Subject?', var: ['despre ce scriem', 'numele nostru', 'urarea'], corect: 'despre ce scriem', bine: 'Yes! La Subject spunem pe scurt despre ce e e-mailul.', rau: 'La Subject scriem subiectul, adică despre ce scriem: My new puppy.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La sfârșitul mesajului ne luăm rămas-bun: Bye, pa; See you soon, pe curând; sau Love, cu drag, pentru cineva din familie.', s: { obiecte: [{ k: 'mail', e: '📧', x: 312, y: 110, m: 100 }], creta: ['Bye!   See you soon!   Love,'], cretaY: 270 } },
  { c: 'C', poza: 'bucuros', t: 'Răspund eu în locul Anei: Hi Tom! Wow, a puppy! Yes, I can come on Saturday. See you soon!' },
  { c: 'B', poza: 'arata', t: 'Un sfat important: scriem mesaje doar prietenilor și familiei. Nu răspundem la mesaje de la necunoscuți. Dacă primim ceva ciudat, îi spunem unui adult.', s: { obiecte: [{ k: 'scut', e: '🛡️', x: 312, y: 150, m: 130 }], creta: [] } },
  { c: 'B', q: { text: 'Cum încheiem un mesaj către un prieten?', var: ['See you soon!', 'Can I help you?', 'How much is it?'], corect: 'See you soon!', bine: 'Well done! See you soon, pe curând.', rau: 'La final ne luăm rămas-bun: See you soon! sau Bye!' }, s: { obiecte: [{ k: 'mail', e: '📧', x: 312, y: 150, m: 120 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: un mesaj începe cu Hi și numele, apoi spunem ce vrem, iar la final scriem Bye sau See you soon. La e-mail completăm și rândurile To: și Subject:. Și scriem doar oamenilor pe care îi cunoaștem!', s: { obiecte: [], card: { titlu: '⭐ Mesaje scurte', randuri: ['Hi Tom! Let’s go to the park!', 'OK! See you at five! sau Sorry, I can’t.', 'E-mail: To:, Subject:, Hi Ana, mesajul, Bye, Tom', 'Scriem doar oamenilor pe care îi cunoaștem.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Hi: salut. Let’s go: hai să mergem. See you soon: pe curând. Sorry, I can’t: îmi pare rău, nu pot. Subject: subiectul, adică despre ce scriem. Saturday: sâmbătă.' });
  return [
    e('Let’s go! înseamnă...', 'Ce înseamnă Let’s go?', 'Hai să mergem!', ['Hai să mâncăm!', 'Ne vedem!']),
    e('Sorry, I can’t. înseamnă...', 'Ce înseamnă Sorry, I can’t?', 'Îmi pare rău, nu pot.', ['Mulțumesc, pot.', 'Pe curând!']),
    e('See you soon! înseamnă...', 'Ce înseamnă See you soon?', 'Pe curând!', ['Bună dimineața!', 'La mulți ani!']),
    e('Saturday înseamnă...', 'Ce înseamnă Saturday?', 'sâmbătă', ['duminică', 'vineri']),
    e('📱 Primești un mesaj de la un necunoscut. Ce faci?', 'Primești un mesaj de la un necunoscut. Ce faci?', 'spun unui adult', ['răspund repede', 'trimit poze']),
    e('Hi înseamnă...', 'Ce înseamnă Hi?', 'Salut!', ['Pa!', 'Mulțumesc!']),
  ];
}
