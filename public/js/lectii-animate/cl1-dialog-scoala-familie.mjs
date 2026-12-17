// Comunicare în limba română, clasa I: dialog despre mine, școală, familie și colegi – replici pe rând,
// răspunsuri cu detalii, întrebarea întoarsă („Dar tu?”), începutul și încheierea unui dialog. Profesor: Bipo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-dialog-scoala-familie', titlu: 'Dialog: eu, școala, familia și colegii', icon: '🏫', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-dialog-scoala-familie'] };
export const CAPITOLE = ['Pornim', 'Eu și școala', 'Familia', 'Colegii', 'Regula'];

const scena = (e, w, m = 28) => [{ k: 'em', e, x: 312, y: 130, m: 100 }, { k: 'fr', w, box: true, m, x: 312, y: 280 }];
const ORE = rand([['o1', '📖', 'citire'], ['o2', '🔢', 'matematică'], ['o3', '🎨', 'desen'], ['o4', '⚽', 'sport']], 160, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi purtăm un dialog adevărat despre tine, despre școală, familie și colegi.' },
  { c: 'C', poza: 'gandeste', t: 'Un dialog este când vorbesc doi?' },
  { c: 'B', poza: 'arata', t: 'Da, doi sau mai mulți. Fiecare spune pe rând o replică. Unul întreabă, celălalt răspunde, apoi poate întreba și el.', s: { obiecte: scena('🧒💬👧', 'Întreb → răspund → întreb') } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Hai să începem. Eu întreb: Ce oră îți place cel mai mult la școală?', s: { obiecte: ORE } },
  { c: 'C', poza: 'bucuros', t: 'Îmi place ora de desen, pentru că amestec culorile. Dar ție ce îți place, Bipo?', s: { obiecte: ORE.map((o) => (o.k === 'o3' ? { ...o, lumina: true } : o)) } },
  { c: 'B', poza: 'bucuros', t: 'Ce bine că m-ai întrebat și tu! Așa dialogul merge mai departe. Mie îmi place ora de citire.', s: { obiecte: ORE.map((o) => (o.k === 'o1' ? { ...o, lumina: true } : o)) } },
  { c: 'B', q: { text: 'Care e un răspuns bun la întrebarea: Ce oră îți place?', var: ['Îmi place matematica.', 'Da.', 'Am un ghiozdan.'], corect: 'Îmi place matematica.', bine: 'Bravo! Ai răspuns cu o propoziție întreagă, chiar la întrebare.', rau: 'Răspundem chiar la întrebare, cu o propoziție întreagă: Îmi place matematica.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acasă, părinții te întreabă: Cum a fost azi la școală? Un răspuns bun nu e doar Bine, ci spune și ce s-a întâmplat.', s: { obiecte: scena('🏠', 'Cum a fost azi la școală?', 24) } },
  { c: 'C', poza: 'bucuros', t: 'A fost bine! Azi am citit o poveste nouă și am construit un turn din cuburi.', s: { obiecte: [{ k: 'em', e: '📖🧱', x: 312, y: 160, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Și tu poți întreba familia: Tata, cum a fost la serviciu? Bunico, ce ai gătit azi? Așa arăți că îți pasă de ei.', s: { obiecte: rand([['f1', '👨', 'tata'], ['f2', '👵', 'bunica'], ['f3', '👩', 'mama']], 170, { m: 100 }) } },
  { c: 'B', q: { text: 'Mama întreabă: Cum a fost la școală? Ce răspuns e cel mai bun?', var: ['Bine! Am pictat flori.', 'Nu știu.', 'Lasă-mă!'], corect: 'Bine! Am pictat flori.', bine: 'Perfect! Ai spus și ce ai făcut la școală.', rau: 'Un răspuns bun spune și ce s-a întâmplat: Bine! Am pictat flori.' }, s: { obiecte: scena('👩', 'Cum a fost la școală?', 24) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cu un coleg nou, dialogul începe cu un salut și o întrebare: Bună! Cum te cheamă? Vrei să ne jucăm împreună?', s: { obiecte: scena('👋', 'Bună! Cum te cheamă?') } },
  { c: 'C', poza: 'bucuros', t: 'Bună! Eu mă joc cu mingea. Vrei să vii și tu?', s: { obiecte: scena('⚽', 'Vrei să vii și tu?') } },
  { c: 'B', q: { text: 'Un coleg pare trist. Ce îl întrebi?', var: ['Ce s-a întâmplat?', 'De ce plângi iar?', 'Pleacă de aici!'], corect: 'Ce s-a întâmplat?', bine: 'Bravo! Așa arăți că îți pasă de el.', rau: 'Îl întrebăm cu blândețe: Ce s-a întâmplat? Te pot ajuta?' }, s: { obiecte: [{ k: 'em', e: '😢', x: 312, y: 160, m: 130 }] } },
  { c: 'B', q: { text: 'Cum închei frumos un dialog cu un coleg?', var: ['Pa! Ne vedem mâine!', 'Gata, plec!', 'Nu mai vorbesc!'], corect: 'Pa! Ne vedem mâine!', bine: 'Corect! Un dialog se încheie frumos, cu un salut.', rau: 'La sfârșitul dialogului ne salutăm: Pa! Ne vedem mâine!' }, s: { obiecte: [{ k: 'em', e: '👋', x: 312, y: 160, m: 130 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum purtăm un dialog.', s: { obiecte: [], card: { titlu: '⭐ Dialogul', randuri: ['Vorbim pe rând: întreb, răspund.', 'Răspund întreg, cu ce s-a întâmplat.', 'Întreb și eu: Dar tu?'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'În dialog vorbim pe rând și răspundem cu propoziții întregi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este un dialog?', null, 'o discuție pe rând', ['o poveste citită', 'un cântec']),
    e('Colegul întreabă: Ai un frate? Ce răspuns e întreg?', 'Colegul întreabă: ai un frate? Ce răspuns este întreg?', 'Da, am un frate.', ['Da.', 'Poate.']),
    e('Ce întrebare continuă dialogul?', null, 'Dar tu?', ['Gata!', 'Nu.']),
    e('Cum începi un dialog cu un coleg nou?', null, 'Bună! Cum te cheamă?', ['Pleacă!', 'Dă-mi mingea!']),
    e('Tata întreabă: Ce ai învățat azi? Ce răspunzi?', 'Tata întreabă: ce ai învățat azi? Ce răspunzi?', 'Am învățat litera M.', ['Nimic.', 'Nu vreau.']),
    e('Cum încheiem un dialog?', null, 'cu un salut', ['cu o ceartă', 'fără nimic']),
  ];
}
