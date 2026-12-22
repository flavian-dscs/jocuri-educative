// Opțional „Educație audiovizuală”, clasa a III-a: Povestea unui film: personaje ficționale și non-ficționale,
// principale și secundare, relații între personaje; acțiuni (succesiune, continuitate, cauzalitate); timpul și
// spațiul; momentele acțiunii; mesajul. Profesor: Scutu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-audiovizual-povestea-filmului', titlu: 'Povestea unui film: personaje, acțiune, loc și timp, mesaj', icon: '🎬', clasa: 3, materie: 'educatie-audiovizuala', mascota: 'scutu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-audiovizuala-povestea-filmului'] };
export const CAPITOLE = ['Pornim', 'Personajele', 'Acțiunea', 'Momentele', 'Mesajul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const PERS = [
  { k: 'vulpe', e: '🦊', l: 'Roșcatul: principal', x: 200, y: 150, m: 120 },
  { k: 'broasca', e: '🐸', l: 'Lulu: secundar', x: 440, y: 170, m: 90 },
];
const SUCCESIUNE = coloanaCuv([['a1', '1. construiește zmeul'], ['a2', '2. merge în parc'], ['a3', '3. îl înalță']], 90, { m: 26, bg: '#bfdbfe' }, 85);
const CAUZA = coloanaCuv([['k1', '🌬️ vântul rupe zmeul'], ['k2', '⬇️ Roșcatul se întristează'], ['k3', '⬇️ Lulu vine să-l ajute']], 90, { m: 26, bg: '#fde68a' }, 85);
const MOMENTE = coloanaCuv([['mo1', '1. începutul: îi cunoaștem'], ['mo2', '2. intriga: zmeul se rupe'], ['mo3', '3. desfășurarea: îl repară'], ['mo4', '4. punctul culminant: concursul'], ['mo5', '5. deznodământul: finalul']], 50, { m: 22, bg: '#bbf7d0' }, 64);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Scutu. Fiecare film spune o poveste. Azi învățăm din ce este construită povestea unui film.', s: { obiecte: [{ k: 'clapa', e: '🎬', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ieri am văzut un desen animat cu o vulpiță. Dar nu știu să-l povestesc bine.' },
  { c: 'B', poza: 'arata', t: 'Te ajut! Ne uităm la un film inventat de noi: Roșcatul și zmeul de hârtie. Îl desfacem în bucăți, ca pe o jucărie de construit.', s: { obiecte: [{ k: 'vulpe', e: '🦊', x: 230, y: 150, m: 120 }, { k: 'zmeu', e: '🪁', x: 410, y: 130, m: 110 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Personajele sunt cei care participă la acțiune. Roșcatul, puiul de vulpe, este personajul principal: povestea este despre el.', s: { obiecte: cu(PERS, 'vulpe', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Broasca Lulu, prietena lui, este un personaj secundar. Apare mai puțin, dar îl ajută pe personajul principal.', s: { obiecte: cu(PERS, 'broasca', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Roșcatul și Lulu sunt personaje ficționale, adică inventate. În documentare apar persoane reale, de exemplu un pădurar adevărat care ne arată pădurea. Acestea sunt personaje non-ficționale.', s: { obiecte: [et('fic', '🦊 ficțional = inventat', 312, 110, '#fde68a', 28), et('nonfic', '🧑‍🌾 non-ficțional = real', 312, 230, '#bfdbfe', 28)] } },
  { c: 'B', poza: 'arata', t: 'Între personaje există relații: pot fi prieteni, frați, colegi sau adversari într-un concurs. Roșcatul și Lulu sunt prieteni.', s: { obiecte: [...PERS, { k: 'rel', e: '🤝', x: 320, y: 290, m: 60 }] } },
  { c: 'B', q: { text: 'Despre cine este, mai ales, povestea unui film?', var: ['despre personajul principal', 'despre un personaj secundar', 'despre spectator'], corect: 'despre personajul principal', bine: 'Corect! Povestea îl urmărește mai ales pe personajul principal.', rau: 'Personajele secundare îl ajută pe cel principal. Povestea este, mai ales, despre personajul principal.' }, s: { obiecte: PERS } },
  { c: 'B', q: { text: 'O vulpe care vorbește, într-un desen animat, este un personaj...', var: ['ficțional', 'non-ficțional', 'dintr-un documentar'], corect: 'ficțional', bine: 'Bravo! Vulpile nu vorbesc în realitate. Personajul este inventat, adică ficțional.', rau: 'Vulpile adevărate nu vorbesc. Personajul a fost inventat, deci este ficțional.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acțiunea este ce fac personajele. Acțiunile vin una după alta, în succesiune: întâi Roșcatul construiește zmeul, apoi merge în parc, apoi îl înalță.', s: { obiecte: SUCCESIUNE } },
  { c: 'B', poza: 'arata', t: 'Între acțiuni există și cauze: una o produce pe alta. Vântul puternic rupe zmeul. De aceea Roșcatul se întristează. De aceea Lulu vine să-l ajute.', s: { obiecte: CAUZA } },
  { c: 'B', q: { text: 'De ce se întristează Roșcatul?', var: ['pentru că vântul i-a rupt zmeul', 'pentru că a câștigat', 'pentru că a primit un cadou'], corect: 'pentru că vântul i-a rupt zmeul', bine: 'Perfect! O acțiune a produs alta: aceasta este cauza.', rau: 'Uită-te la tablă: vântul rupe zmeul, de aceea Roșcatul se întristează.' }, s: { obiecte: CAUZA } },
  { c: 'B', poza: 'arata', t: 'Orice acțiune se petrece undeva și cândva. Locul poveștii noastre este parcul. Timpul este o zi de toamnă, cu vânt. În film, le vedem în decor, în haine, în lumină și în anotimp.', s: { obiecte: rand([['parc', '🌳', 'locul: parcul'], ['toamna', '🍂', 'timpul: o zi de toamnă']], 150, { m: 110 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Povestea are momente. La început cunoaștem personajele. Apoi apare o problemă, numită intriga: vântul rupe zmeul.', s: { obiecte: cu(MOMENTE, ['mo1', 'mo2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În desfășurare, Roșcatul și Lulu repară împreună zmeul. Punctul culminant este momentul cel mai încordat: la concurs, zmeul urcă greu, se clatină, apoi se înalță!', s: { obiecte: cu(MOMENTE, ['mo3', 'mo4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La final, în deznodământ, cei doi nu câștigă premiul, dar sunt fericiți că au reușit împreună.', s: { obiecte: cu(MOMENTE, 'mo5', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește momentul cel mai încordat al poveștii?', var: ['punctul culminant', 'începutul', 'titlul'], corect: 'punctul culminant', bine: 'Corect! La punctul culminant ne ținem respirația.', rau: 'Momentul cel mai încordat, când nu știm cum se va termina, este punctul culminant.' }, s: { obiecte: MOMENTE } },
  { c: 'B', q: { text: 'Cum se numește problema care pornește povestea?', var: ['intriga', 'deznodământul', 'decorul'], corect: 'intriga', bine: 'Bravo! Intriga este problema care pune povestea în mișcare.', rau: 'Deznodământul este finalul. Problema de la început se numește intriga.' }, s: { obiecte: MOMENTE } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Orice film are un mesaj, adică o idee pe care vrea să ne-o transmită. Ce ne spune povestea Roșcatului?', s: { obiecte: [{ k: 'idee', e: '💡', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Că prietenii adevărați te ajută când ai o problemă?' },
  { c: 'B', poza: 'arata', t: 'Exact! Și că bucuria de a reuși împreună contează mai mult decât un premiu.', s: { obiecte: [et('mesaj', '💡 Prietenii se ajută. Împreună reușim.', 312, 150, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Ce este mesajul unui film?', var: ['ideea pe care ne-o transmite', 'numele actorilor', 'lungimea filmului'], corect: 'ideea pe care ne-o transmite', bine: 'Perfect! Mesajul este ideea pe care o luăm cu noi după film.', rau: 'Mesajul nu este un nume sau o durată. Este ideea pe care filmul ne-o transmite.' } },
  { c: 'B', poza: 'arata', t: 'Acasă, după un film potrivit vârstei tale, completează o fișă: personajul principal, unul secundar, locul, timpul, problema, finalul și mesajul.', s: { obiecte: coloanaCuv([['fi1', '🦊 personaje · 🌳 loc · 🍂 timp'], ['fi2', '⚡ problema · 🏁 finalul'], ['fi3', '💡 mesajul']], 90, { m: 24, bg: '#ffffff' }, 85) } },
  { c: 'C', poza: 'bucuros', t: 'Mâine povestesc desenul cu vulpița pas cu pas: personaje, loc, timp și mesaj!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte din ce este construită povestea unui film.', s: { obiecte: [], card: { titlu: '⭐ Povestea filmului', randuri: ['🦊 Personaje principale și secundare, ficționale sau reale', '➡️ Acțiunile vin una după alta și se produc una pe alta', '🌳 Acțiunea are un loc și un timp', '⚡ Momente: început, intrigă, desfășurare, punct culminant, deznodământ', '💡 Mesajul este ideea filmului'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Povestea are personaje, acțiuni, loc și timp, momente și un mesaj.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Personajul despre care este povestea se numește...', 'principal', ['secundar', 'spectator']),
    e('Un personaj care apare mai puțin și îl ajută pe cel principal este...', 'secundar', ['principal', 'regizor']),
    e('Un pădurar adevărat dintr-un documentar este...', 'o persoană reală', ['un personaj inventat', 'un desen animat'], 'În documentare apar persoane reale.'),
    e('Acțiunile care vin una după alta sunt în...', 'succesiune', ['culoare', 'liniște']),
    e('Vântul a rupt zmeul, de aceea Roșcatul e trist. Vântul este...', 'cauza', ['finalul', 'decorul'], 'O acțiune o produce pe alta: vântul este cauza tristeții.'),
    e('Problema care pornește povestea se numește...', 'intriga', ['deznodământul', 'titlul']),
    e('Finalul poveștii se numește...', 'deznodământ', ['intrigă', 'început']),
    e('Decorul și anotimpul ne arată...', 'locul și timpul', ['mesajul', 'numele actorilor']),
    e('Mesajul filmului este...', 'ideea pe care ne-o transmite', ['muzica de la final', 'prețul biletului']),
  ];
}
