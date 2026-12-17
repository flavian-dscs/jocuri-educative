// Educație fizică, clasa pregătitoare: Mersul și alergarea în mai multe feluri. Profesor: Iepu.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sport-mers-alergare', titlu: 'Mersul și alergarea', icon: '🏃', clasa: 0, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['0-educatie-fizica-mers-alergare'] };
export const CAPITOLE = ['Pornim', 'Feluri de mers', 'Alergarea', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Mersul și alergarea par ușoare, dar se pot face în multe feluri amuzante.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mergem pe vârfuri, ca o pisică ce se furișează. Mergem ghemuit, ca un pitic. Mergem pe călcâie, ca un pinguin.', s: { obiecte: rand([['pisica', '🐈'], ['pitic', '🧌'], ['pinguin', '🐧']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Mersul de pinguin mă face să râd!' },
  { c: 'B', q: { text: 'Cum merge pisica ce se furișează?', var: ['pe vârfuri', 'pe călcâie', 'în patru labe, sărind'], corect: 'pe vârfuri', bine: 'Corect! Încet și fără zgomot.', rau: 'Pisica se furișează pe vârfuri.' }, s: { obiecte: [{ k: 'd', e: '🐈', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Alergăm ușor, pe pernițele tălpilor, cu brațele îndoite care se mișcă pe lângă corp.', s: { obiecte: [{ k: 'd', e: '🏃', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Alergarea cu ocolire: ocolim jaloanele ca un șarpe. Alergarea cu schimbare de direcție: la semnal, ne întoarcem și alergăm în altă parte.', s: { obiecte: rand([['j1', '🔺'], ['j2', '🔺'], ['j3', '🔺']], 150, { m: 70 }) } },
  { c: 'B', q: { text: 'Ce facem cu jaloanele la alergarea cu ocolire?', var: ['le ocolim', 'sărim peste ele', 'le dărâmăm'], corect: 'le ocolim', bine: 'Bravo! Șerpuim printre ele.', rau: 'La alergarea cu ocolire ocolim jaloanele.' } },
  { c: 'B', q: { text: 'Când alergăm, privim...', var: ['înainte', 'în jos, la pantofi', 'înapoi'], corect: 'înainte', bine: 'Corect! Așa vedem unde mergem și nu ne ciocnim.', rau: 'Privim înainte, ca să nu ne ciocnim.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: mergem în multe feluri, alergăm ușor, privim înainte și avem grijă de colegi.', s: { obiecte: [], card: { titlu: '⭐ Mers și alergare', randuri: ['Pe vârfuri, ghemuit, pe călcâie', 'Alergăm ocolind jaloanele', 'Privim înainte'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Mergem pe vârfuri, ghemuit sau pe călcâie. Alergăm ușor, privind înainte, și ocolim jaloanele.' });
  return [
    e('🐧 Ca pinguinul mergem pe...', 'Ca pinguinul, pe ce mergem?', 'călcâie', ['mâini', 'genunchi']),
    e('🧌 Mersul ghemuit e ca al unui...', 'Mersul ghemuit e ca al cui?', 'pitic', ['uriaș', 'avion']),
    e('La alergare, brațele sunt...', null, 'îndoite', ['în buzunare', 'la spate']),
    e('La semnal ne întoarcem și alergăm în altă...', null, 'direcție', ['clasă', 'zi']),
    e('🔺 Printre jaloane alergăm ca un...', 'Printre jaloane, cum alergăm?', 'șarpe', ['melc', 'tren drept']),
  ];
}
