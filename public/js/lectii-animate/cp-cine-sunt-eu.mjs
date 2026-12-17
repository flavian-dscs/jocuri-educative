// Dezvoltare personală, clasa pregătitoare: Cine sunt eu? Trăsăturile mele fizice. Profesor: Inimi.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-cine-sunt-eu', titlu: 'Cine sunt eu? Cum arăt', icon: '🪞', clasa: 0, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['0-dezvoltare-cine-sunt-eu'] };
export const CAPITOLE = ['Pornim', 'Ochii și părul', 'Cresc', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi ne uităm în oglindă. Fiecare copil arată altfel, și asta e minunat!', s: { obiecte: [{ k: 'd', e: '🪞', x: 312, y: 150, m: 140 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ochii pot fi căprui, albaștri sau verzi. Tu ce culoare au ochii tăi?', s: { obiecte: rand([['c', '🟤', 'căprui'], ['a', '🔵', 'albaștri'], ['v', '🟢', 'verzi']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Părul poate fi lung sau scurt, drept sau creț, blond, șaten, negru sau roșcat.', s: { obiecte: rand([['lung', '👧', 'păr lung'], ['scurt', '👦', 'păr scurt'], ['cret', '🧑‍🦱', 'păr creț']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu am ochii căprui și părul scurt!' },
  { c: 'B', q: { text: 'Ce fel de păr are copilul de pe tablă?', var: ['păr creț', 'păr drept', 'nu are păr'], corect: 'păr creț', bine: 'Bravo! Are părul creț.', rau: 'Copilul are părul creț.' }, s: { obiecte: [{ k: 'd', e: '🧑‍🦱', x: 312, y: 150, m: 140 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și noi creștem! Când erai bebeluș erai mic. Acum ești mai înalt, iar într-o zi vei fi mare ca părinții.', s: { obiecte: rand([['bebe', '👶', 'bebeluș'], ['copil', '🧒', 'acum'], ['mare', '🧑', 'mare']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Cine este cel mai mic?', var: ['bebelușul', 'copilul de școală', 'părintele'], corect: 'bebelușul', bine: 'Corect! Bebelușul este cel mai mic.', rau: 'Cel mai mic este bebelușul.' }, s: { obiecte: rand([['bebe', '👶'], ['copil', '🧒'], ['mare', '🧑']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Poți să-ți faci un autoportret: îți desenezi chipul așa cum îl vezi în oglindă.', s: { obiecte: [{ k: 'd', e: '🖍️', x: 200, y: 150, m: 100 }, { k: 'f', e: '🙂', x: 420, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: suntem diferiți, și fiecare dintre noi e frumos așa cum este.', s: { obiecte: [], card: { titlu: '⭐ Cine sunt eu', randuri: ['Ochii: culoarea lor', 'Părul: lung sau scurt', 'Toți suntem diferiți'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ochii au o culoare, părul poate fi lung sau scurt. Cu toții creștem și suntem diferiți.' });
  return [
    e('🔵 Ochii de culoarea cerului sunt...', 'Ochii de culoarea cerului sunt...', 'albaștri', ['verzi', 'căprui']),
    e('Părul care ajunge până jos, pe spate, este...', null, 'lung', ['scurt', 'verde']),
    e('Cu ce ne vedem chipul?', null, 'cu oglinda', ['cu lingura', 'cu creionul']),
    e('Când creștem, devenim mai...', null, 'înalți', ['mici', 'scunzi']),
    e('Toți copiii arată...', null, 'diferit', ['la fel', 'urât']),
  ];
}
