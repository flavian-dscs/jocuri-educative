// Dezvoltare personală, clasa I: De ce învăț? Învățăm peste tot și învățăm din greșeli. Profesor: Inimi.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-dp-de-ce-invat', titlu: 'De ce învăț? Greșelile mă învață', icon: '🌱', clasa: 1, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-dezvoltare-de-ce-invat'] };
export const CAPITOLE = ['Pornim', 'De ce învăț', 'Greșelile', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi am o întrebare mare pentru tine: de ce învățăm?', s: { obiecte: [{ k: 'd', e: '❓', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ca să primesc calificative bune?' },
  { c: 'B', poza: 'bucuros', t: 'Și pentru asta, dar mai ales ca să înțelegem lumea din jur și să ne descurcăm în viață.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când știi să citești, citești {singur} o poveste sau numele unei străzi. Când știi să socotești, afli câți bani îți trebuie la magazin.', s: { obiecte: rand([['carte', '📖', 'citesc'], ['strada', '🪧', 'numele străzii'], ['bani', '🪙', 'socotesc']], 160, { m: 96 }) } },
  { c: 'B', poza: 'arata', t: 'Învățăm ca să ne ajutăm pe noi și pe alții. Și ca să ajungem ce visăm: medic, pilot, artist sau orice altceva.', s: { obiecte: rand([['medic', '🧑‍⚕️', 'medic'], ['pilot', '🧑‍✈️', 'pilot'], ['artist', '🧑‍🎨', 'artist']], 160, { m: 100 }) } },
  { c: 'B', q: { text: 'De ce e bine să știi să citești?', var: ['pot citi povești', 'nu-mi folosește', 'doar pentru note'], corect: 'pot citi povești', bine: 'Bravo! Și poți citi orice vrei.', rau: 'Cititul ne ajută să citim povești, semne și multe altele.' } },
  { c: 'B', poza: 'arata', t: 'Și nu învățăm doar la școală. Învățăm acasă, în parc, de la bunici, din cărți și chiar din joacă.', s: { obiecte: rand([['scoala', '🏫', 'școală'], ['casa', '🏡', 'acasă'], ['parc', '🌳', 'parc'], ['bunici', '👵', 'bunici']], 160, { m: 80 }) } },
  { c: 'B', q: { text: 'Unde putem învăța?', var: ['peste tot', 'doar la școală', 'nicăieri'], corect: 'peste tot', bine: 'Corect! Învățăm peste tot.', rau: 'Învățăm peste tot: la școală, acasă, în parc, din cărți și din joacă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ascultă o poveste. Matei învăța să-și lege șireturile. Prima dată, nodul s-a desfăcut. A doua oară, la fel.', s: { obiecte: [{ k: 'pantof', e: '👟', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și a renunțat?' },
  { c: 'B', poza: 'bucuros', t: 'Nu! S-a uitat cum face tata, a încercat din nou, mai încet, și a reușit. Greșelile i-au arătat ce mai avea de exersat.', s: { obiecte: rand([['pantof', '👟'], ['ok', '✅']], 160, { m: 120 }) } },
  { c: 'B', poza: 'arata', t: 'O greșeală nu e o rușine. E un semn care ne arată unde mai lucrăm. Ne oprim, ne uităm ce n-a mers și încercăm altfel.', s: { obiecte: coloanaCuv([['p1', '1. mă opresc'], ['p2', '2. văd ce n-a mers'], ['p3', '3. încerc altfel']], 130, {}, 75) } },
  { c: 'B', q: { text: 'Ai greșit un exercițiu. Ce faci?', var: ['încerc din nou', 'rup foaia', 'renunț'], corect: 'încerc din nou', bine: 'Perfect! Așa învață oricine.', rau: 'Când greșim, ne uităm ce n-a mers și încercăm din nou.' } },
  { c: 'C', poza: 'gandeste', t: 'Data trecută, un coleg a greșit la tablă și unii au râs.' },
  { c: 'B', poza: 'arata', t: 'Nu râdem de greșelile altora. Toți învățăm și toți greșim, chiar și adulții. Mai bine îl încurajăm: încearcă din nou, poți!' },
  { c: 'B', q: { text: 'Un coleg greșește la tablă. Ce faci?', var: ['îl încurajez', 'râd de el', 'îl arăt cu degetul'], corect: 'îl încurajez', bine: 'Ce frumos! O vorbă bună îl ajută să încerce din nou.', rau: 'Nu râdem de greșeli. Îl încurajăm pe coleg.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: învățăm ca să înțelegem lumea, iar greșelile ne ajută să creștem.', s: { obiecte: [], card: { titlu: '⭐ De ce învăț', randuri: ['🌍 Ca să înțeleg lumea', '🙌 Ca să mă descurc și să ajut', '🌱 Greșelile mă învață'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Învățăm ca să înțelegem lumea și să ne descurcăm. O greșeală ne arată ce mai avem de exersat.' });
  return [
    e('🪙 Socotitul mă ajută la...', 'La ce mă ajută socotitul?', 'cumpărături', ['dormit', 'strănutat']),
    e('O greșeală este...', null, 'un semn să exersez', ['o rușine', 'sfârșitul lumii']),
    e('👟 Nodul s-a desfăcut iar. Ce fac?', 'Nodul de la șiret s-a desfăcut iar. Ce fac?', 'încerc din nou', ['arunc pantoful', 'plâng și renunț']),
    e('Cine greșește uneori?', null, 'toată lumea', ['nimeni', 'doar copiii']),
    e('Colegul greșește. Eu spun...', null, 'încearcă din nou', ['ha, ha', 'nu știi nimic']),
    e('🌳 Pot învăța și în parc?', 'Pot învăța și în parc?', 'da', ['nu']),
  ];
}
