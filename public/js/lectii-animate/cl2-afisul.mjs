// Comunicare în limba română, clasa a II-a: Afișul – un anunț pentru toată lumea: titlu mare, ce, unde, când,
// cine organizează, un desen și puțin text, ca să se citească de departe. Profesor: Bipo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-afisul', titlu: 'Afișul', icon: '📢', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-afisul'] };
export const CAPITOLE = ['Pornim', 'Ce este afișul', 'Părțile afișului', 'Încearcă tu', 'Regula'];

// afișul de pe tablă: titlul mare sus, desenul în stânga, informațiile în dreapta
const AFIS = {
  titlu: { k: 'at', w: 'SERBAREA DE CRĂCIUN', box: true, bg: '#fecaca', m: 34, x: 312, y: 50 },
  des: { k: 'ad', e: '🎄', x: 90, y: 230, m: 110 },
  cine: { k: 'ac', w: 'Clasa a II-a B vă invită!', box: true, m: 22, x: 380, y: 130 },
  ce: { k: 'ace', w: 'Colinde, poezii și teatru', box: true, m: 22, x: 380, y: 190 },
  unde: { k: 'au', w: 'Unde: sala de sport a școlii', box: true, bg: '#e0f2fe', m: 22, x: 380, y: 250 },
  cand: { k: 'ad2', w: 'Când: vineri, 18 decembrie, ora 11', box: true, bg: '#e0f2fe', m: 22, x: 380, y: 310 },
  fin: { k: 'af', w: 'Vă așteptăm cu drag!', box: true, bg: '#bbf7d0', m: 22, x: 380, y: 370 },
};
const afis = (chei, lumina = []) => chei.map((k) => ({ ...AFIS[k], lumina: lumina.includes(k) }));
const TOT = ['titlu', 'des', 'cine', 'ce', 'unde', 'cand', 'fin'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Clasa noastră pregătește o serbare și vrem să vină toată școala. Cum anunțăm pe toată lumea deodată?', s: { obiecte: [{ k: 'ad', e: '🎄', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Scriem câte o invitație pentru fiecare? Dar sunt foarte mulți oameni!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'O invitație e pentru o singură persoană. Pentru toată lumea facem un afiș. Îl lipim la vedere, pe ușa clasei sau pe avizier, și îl citește oricine trece pe acolo.', s: { obiecte: rand([['inv', '💌', 'pentru o persoană'], ['afs', '📢', 'pentru toată lumea']], 170, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Oamenii se uită la afiș doar câteva clipe, din mers. De aceea afișul are litere mari, un desen și puțin text.' },
  { c: 'B', q: { text: 'Pentru cine este un afiș?', rostit: null, var: ['pentru toată lumea', 'pentru o singură persoană', 'doar pentru mine'], corect: 'pentru toată lumea', bine: 'Bravo! Afișul anunță ceva pentru toți cei care îl văd.', rau: 'Afișul este pentru toată lumea. Invitația este pentru o singură persoană.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uite afișul nostru. Sus, cu litere mari, titlul: Serbarea de Crăciun. Se vede de departe și spune imediat despre ce e vorba.', s: { obiecte: afis(TOT, ['titlu']) } },
  { c: 'B', poza: 'arata', t: 'Apoi cine organizează și ce va fi acolo: clasa a doua B, cu colinde, poezii și teatru.', s: { obiecte: afis(TOT, ['cine', 'ce']) } },
  { c: 'B', poza: 'arata', t: 'Cele mai importante: unde și când. Fără ele, nimeni nu știe unde să vină și la ce oră.', s: { obiecte: afis(TOT, ['unde', 'cand']) } },
  { c: 'B', poza: 'arata', t: 'Desenul arată din prima clipă despre ce este. La sfârșit, o invitație scurtă: Vă așteptăm cu drag!', s: { obiecte: afis(TOT, ['des', 'fin']) } },
  { c: 'B', q: { text: 'Cum scriem titlul unui afiș?', rostit: null, var: ['mare, să se vadă', 'mic, într-un colț', 'nu are titlu'], corect: 'mare, să se vadă', bine: 'Corect! Titlul mare se vede și de departe.', rau: 'Titlul afișului e scris mare, ca să se vadă de departe.' } },
  { c: 'B', q: { text: 'Ce nu poate lipsi de pe afiș?', rostit: null, var: ['unde și când', 'o poveste lungă', 'numele tuturor'], corect: 'unde și când', bine: 'Perfect! Fără loc și oră, nimeni nu ajunge.', rau: 'Pe afiș scriem neapărat unde și când are loc evenimentul.' } },
  { cap: 3, c: 'B', q: { text: 'Care titlu e mai bun pentru un afiș?', rostit: null, var: ['Expoziție de desene', 'Vino să vezi ceva', 'Noi'], corect: 'Expoziție de desene', bine: 'Bravo! E scurt și spune clar ce va fi acolo.', rau: 'Titlul bun e scurt și clar: Expoziție de desene. Celelalte nu spun ce va fi.' }, s: { obiecte: [{ k: 'pal', e: '🎨', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce lipsește de pe acest afiș?', rostit: null, var: ['când', 'unde', 'titlul'], corect: 'când', bine: 'Corect! Știm unde, dar nu știm ziua și ora.', rau: 'Are titlu, desen și loc. Lipsește când: ziua și ora.' }, s: { obiecte: [{ k: 'at', w: 'EXPOZIȚIE DE DESENE', box: true, bg: '#fde68a', m: 34, x: 312, y: 60 }, { k: 'ad', e: '🎨', x: 100, y: 230, m: 110 }, { k: 'au', w: 'Unde: holul școlii', box: true, bg: '#e0f2fe', m: 24, x: 390, y: 200 }, { k: 'ad2', w: 'Când: …?', box: true, bg: '#fecaca', m: 24, x: 390, y: 270, lumina: true }] } },
  { c: 'C', poza: 'bucuros', t: 'Pot să fac un afiș pentru târgul de jucării al clasei!' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Scrie titlul mare, ce, unde și când, apoi desenează. Atenție, pe afiș nu scriem niciodată adresa sau telefonul cuiva.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum arată un afiș bun.', s: { obiecte: [], card: { titlu: '⭐ Afișul', randuri: ['Titlu mare și scurt, să se vadă de departe.', 'Ce, unde, când și cine organizează.', 'Un desen potrivit și puțin text.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Afișul are titlu mare, ce, unde, când, un desen și puțin text.' });
  return [
    e('Unde punem un afiș?', null, 'la vedere', ['în ghiozdan', 'sub bancă']),
    e('Cum este textul de pe afiș?', null, 'scurt', ['foarte lung', 'scris mărunt']),
    e('Ce ne arată desenul de pe afiș?', null, 'despre ce este', ['cine l-a lipit', 'cât e ora']),
    e('Anunțăm un concurs pentru toată școala. Ce facem?', null, 'un afiș', ['un bilet', 'un jurnal']),
    e('Ce scriem cu litere mari pe afiș?', null, 'titlul', ['adresa', 'semnătura']),
    e('Ce nu scriem niciodată pe un afiș?', null, 'telefonul cuiva', ['titlul', 'locul']),
  ];
}
