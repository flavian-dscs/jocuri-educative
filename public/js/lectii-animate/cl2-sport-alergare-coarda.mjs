// Educație fizică, clasa a II-a: Alergarea șerpuită printre jaloane, alergarea peste obstacole mici
// și săritura la coardă (coarda potrivită, rotirea din încheieturi, sărituri mici); doar afară sau la sală. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-alergare-coarda', titlu: 'Alergare șerpuită, obstacole și coarda', icon: '🪢', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/sotron/', programa: ['2-educatie-fizica-alergare-sarituri-coarda'] };
export const CAPITOLE = ['Pornim', 'Alergarea șerpuită', 'Peste obstacole', 'Săritura la coardă', 'Regula'];

// cinci jaloane în linie și alergătorul, care trece când pe stânga, când pe dreapta
const jaloane = [0, 1, 2, 3, 4].map((i) => ({ k: `j${i}`, e: '🔺', m: 50, x: 152 + i * 90, y: 190 }));
const traseu = (x, y) => [...jaloane, { k: 'om', e: '🏃', m: 64, x, y }];
const OBSTACOLE = [...[0, 1, 2].map((i) => ({ k: `o${i}`, w: '▬▬▬', m: 30, x: 200 + i * 130, y: 220 })), { k: 'om', e: '🏃', m: 70, x: 90, y: 190 }];
const COARDA = coloanaCuv([['c1', 'Coatele lângă corp'], ['c2', 'Rotesc din încheieturi'], ['c3', 'Sar mic, pe vârfuri'], ['c4', 'Genunchii ușor îndoiți']], 80, { m: 24 }, 75);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi alergăm printre jaloane, trecem peste obstacole mici și învățăm să sărim la coardă.', s: { obiecte: rand([['jal', '🔺', 'jaloane'], ['obs', '🚧', 'obstacole'], ['coarda', '🪢', 'coarda']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Toate acestea le facem doar afară sau la sala de sport, unde e loc destul. În casă nu alergăm și nu sărim la coardă.', s: { obiecte: rand([['afara', '🌳', 'afară'], ['sala', '🏫', 'la sală'], ['casa', '🚫', 'nu în casă']], 170, { m: 90 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Alergarea șerpuită: trecem printre jaloane, o dată pe stânga, o dată pe dreapta, ca un șarpe.', s: { obiecte: traseu(70, 190) } },
  { c: 'B', poza: 'arata', t: 'Facem pași mici și ne aplecăm puțin spre interior la fiecare întoarcere. Privim deja spre următorul jalon.', s: { obiecte: traseu(287, 120) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă ating un jalon și îl răstorn?' },
  { c: 'B', poza: 'bucuros', t: 'Îl punem la loc, la final. Data viitoare încetinim puțin, ca să trecem curat printre jaloane.', s: { obiecte: traseu(377, 255) } },
  { c: 'B', q: { text: 'La alergarea șerpuită, unde privim?', var: ['la următorul jalon', 'la picioare', 'în spate'], corect: 'la următorul jalon', bine: 'Corect! Așa ne pregătim din timp de întoarcere.', rau: 'Privim spre următorul jalon, ca să ne pregătim de întoarcere.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Peste obstacole mici, ca bastoanele puse pe sol sau gărdulețele joase, nu ne oprim. Pășim peste ele din alergare, ridicând genunchiul.', s: { obiecte: OBSTACOLE } },
  { c: 'B', poza: 'arata', t: 'Între obstacole facem pași egali, ca să păstrăm același ritm. Dacă un obstacol cade, alergăm mai departe și îl punem la loc la final.', s: { obiecte: cu(OBSTACOLE, 'om', { x: 330, y: 150 }) } },
  { c: 'B', q: { text: 'Cum trecem peste un obstacol mic?', var: ['pășim peste el', 'ne oprim', 'îl lovim'], corect: 'pășim peste el', bine: 'Bravo! Din alergare, cu genunchiul sus.', rau: 'Pășim peste obstacol din alergare, fără să ne oprim.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La coardă, întâi alegem coarda potrivită. Călcăm pe mijlocul ei cu ambele picioare: mânerele trebuie să ajungă aproape de subraț.', s: { obiecte: [{ k: 'coarda', e: '🪢', x: 312, y: 150, m: 130 }], creta: ['Mânerele ajung la subraț'], cretaY: 310 } },
  { c: 'B', poza: 'arata', t: 'Rotim coarda din încheieturile mâinilor, nu din tot brațul. Coatele stau lângă corp.', s: { creta: [], obiecte: cu(COARDA, ['c1', 'c2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Sărim mic, pe vârfuri, cu genunchii ușor îndoiți, doar cât să treacă coarda pe sub tălpi. Întâi pe ambele picioare, apoi alternat, ca la alergare.', s: { obiecte: cu(COARDA, ['c3', 'c4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Din ce rotim coarda?', var: ['din încheieturi', 'din umeri', 'din genunchi'], corect: 'din încheieturi', bine: 'Corect! Coatele stau lângă corp.', rau: 'Coarda o rotim din încheieturile mâinilor, cu coatele lângă corp.' }, s: { obiecte: COARDA } },
  { c: 'C', poza: 'gandeste', t: 'Pot să sar la coardă în sufragerie?' },
  { c: 'B', poza: 'arata', t: 'Nu. Coarda poate lovi lustra, televizorul sau un om. Sărim doar afară sau la sală, departe de obiecte și de colegi. Și nu punem niciodată coarda în jurul gâtului!', s: { obiecte: rand([['lustra', '💡'], ['tv', '📺'], ['vaza', '🏺']], 170, { m: 90, tai: true }) } },
  { c: 'B', q: { text: 'Unde sărim la coardă?', var: ['afară sau la sală', 'în sufragerie', 'pe pat'], corect: 'afară sau la sală', bine: 'Bravo! Acolo avem loc și nu lovim nimic.', rau: 'Sărim la coardă doar afară sau la sală, departe de obiecte.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: printre jaloane facem pași mici, peste obstacole pășim fără oprire, iar la coardă sărim mic, doar afară sau la sală.', s: { obiecte: [], card: { titlu: '⭐ Alergare și coardă', randuri: ['Șerpuit: pași mici, privesc jalonul', 'Obstacole: pășesc peste, fără oprire', 'Coarda: din încheieturi, doar afară sau la sală'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Printre jaloane alergăm cu pași mici, privind jalonul următor. Peste obstacole pășim din alergare. Coarda o rotim din încheieturi și sărim mic, doar afară sau la sală.' });
  return [
    e('🐍 Alergarea printre jaloane, ca un șarpe, se numește...', 'Alergarea printre jaloane, ca un șarpe, cum se numește?', 'șerpuită', ['în linie dreaptă', 'pe loc']),
    e('Printre jaloane facem pași...', null, 'mici', ['uriași', 'înapoi']),
    e('Peste un obstacol mic trecem...', null, 'fără să ne oprim', ['târâș', 'cu ochii închiși']),
    e('🪢 Călcăm pe mijlocul corzii. Mânerele ajung la...', 'Călcăm pe mijlocul corzii. Până unde ajung mânerele?', 'subraț', ['genunchi', 'deasupra capului']),
    e('La coardă sărim pe...', null, 'vârfuri', ['călcâie', 'genunchi']),
    e('Săritura la coardă o facem...', null, 'afară sau la sală', ['în sufragerie', 'lângă vitrină']),
  ];
}
