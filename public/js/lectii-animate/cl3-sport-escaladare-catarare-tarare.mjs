// Educație fizică, clasa a III-a: Verificările de siguranță, trei feluri de târâre, escaladarea unor obstacole
// succesive, cățărarea pe banca înclinată și coborârea pe scara fixă, cățăratul în afara orei. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-escaladare-catarare-tarare', titlu: 'Escaladarea, cățărarea și târârea în siguranță', icon: '🧗', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-escaladare-catarare-tarare'] };
export const CAPITOLE = ['Pornim', 'Târârea', 'Escaladarea', 'Cățărarea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const VERIF = coloanaCuv([['v1', '✔ aparatul e stabil'], ['v2', '✔ saltele dedesubt'], ['v3', '✔ profesorul e lângă noi'], ['v4', '✔ palme uscate, șireturi legate']], 80, { m: 22, bg: '#bbf7d0' }, 76);
const TARARE = rand([['t1', '🐱', 'pe genunchi și palme'], ['t2', '🦎', 'pe burtă, cu antebrațele'], ['t3', '🛷', 'pe spate, cu tălpile']], 160, { m: 80 });
const OBST = [et('o1', 'banca', 120, 260, '#fde68a', 22), et('o2', 'lada', 312, 230, '#fde68a', 26), et('o3', 'capra', 504, 260, '#fde68a', 22), { k: 'saltea', w: 'saltele pe tot traseul', box: true, m: 18, bg: '#bfdbfe', x: 312, y: 340 }, { k: 'sag', e: '➡️', m: 50, x: 216, y: 160 }, { k: 'sag2', e: '➡️', m: 50, x: 408, y: 160 }];
const SCARA = [{ k: 'scara', e: '🪜', m: 150, x: 200, y: 190 }, et('s1', 'un singur copil odată', 450, 120, '#fef9c3', 20), et('s2', 'coborâm cu fața spre scară', 450, 200, '#fef9c3', 20), et('s3', 'trei puncte de sprijin', 450, 280, '#fef9c3', 20)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut ai învățat regula celor trei puncte pe scara fixă. Azi învățăm mai multe feluri de târâre, cum trecem peste obstacole puse unul după altul și cum urcăm și coborâm în siguranță.' },
  { c: 'B', poza: 'arata', t: 'Înainte de orice traseu facem patru verificări: aparatul e stabil și nu se clatină, dedesubt sunt saltele, profesorul e lângă noi, iar palmele sunt uscate și șireturile legate.', s: { obiecte: VERIF } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Târârea înseamnă să înaintăm aproape de sol, pe sub obstacole. Prima variantă: pe genunchi și pe palme, ca un pisoi, cu spatele jos, ca să nu atingem obstacolul.', s: { obiecte: cu(TARARE, 't1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua: culcat pe burtă, ne tragem înainte cu antebrațele, ca o șopârlă, iar picioarele împing pe rând. A treia: culcat pe spate, împingem cu tălpile și alunecăm pe sub o bancă.', s: { obiecte: cu(TARARE, ['t2', 't3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Pe sub bancă mi-e teamă să nu mă lovesc la cap.' },
  { c: 'B', poza: 'arata', t: 'De aceea, înainte să intri, te uiți cât de joasă e banca, ții bărbia în piept și înaintezi încet. Târârea nu este o întrecere de viteză.' },
  { c: 'B', q: { text: 'Cum înaintăm la târârea ca o șopârlă?', var: ['cu antebrațele', 'cu bărbia', 'pe vârfuri'], corect: 'cu antebrațele', bine: 'Corect! Ne tragem cu antebrațele, iar picioarele împing pe rând.', rau: 'Culcat pe burtă, ne tragem înainte cu antebrațele, ca o șopârlă.' }, s: { obiecte: TARARE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Escaladarea înseamnă să trecem peste un obstacol mai înalt: o bancă, o ladă, o capră de gimnastică. Acum le punem unul după altul, ca într-un traseu.', s: { obiecte: OBST } },
  { c: 'B', poza: 'arata', t: 'La fiecare obstacol punem palmele pe el, urcăm cu un genunchi sau cu un picior și trecem dincolo. Coborâm pe partea cealaltă cu fața spre obstacol sau sărind mic pe saltea, cu genunchii îndoiți.', s: { obiecte: cu(OBST, 'o2', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum aterizăm pe saltea, după ladă?', var: ['cu genunchii îndoiți', 'cu capul înainte', 'pe spate'], corect: 'cu genunchii îndoiți', bine: 'Bravo! Genunchii îndoiți ne apără la aterizare.', rau: 'Coborâm sau sărim mic, pe ambele picioare, cu genunchii îndoiți.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cățărarea pe banca înclinată: un capăt al băncii e prins de scara fixă, iar noi urcăm pe ea sprijiniți pe mâini și pe picioare, ținându-ne de margini. Sus trecem pe scara fixă.', s: { obiecte: [{ k: 'banca', e: '📐', l: 'banca înclinată', m: 110, x: 312, y: 180 }] } },
  { c: 'B', poza: 'arata', t: 'Cel mai greu este coborârea. Coborâm tot cu fața spre scară, treaptă cu treaptă, păstrând trei puncte de sprijin. Nu sărim niciodată de sus.', s: { obiecte: SCARA } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă cel din fața mea urcă prea încet?' },
  { c: 'B', poza: 'arata', t: 'Aștepți. Pe scară sau pe bancă urcă un singur copil odată. Următorul pornește doar după ce primul a coborât și profesorul dă semnalul.', s: { obiecte: cu(SCARA, 's1', { lumina: true }) } },
  { c: 'B', q: { text: 'Câți copii urcă deodată pe scara fixă?', var: ['unul', 'doi', 'toată clasa'], corect: 'unul', bine: 'Corect! Unul singur, iar ceilalți așteaptă semnalul.', rau: 'Pe scara fixă urcă un singur copil odată.' } },
  { c: 'B', poza: 'arata', t: 'Și în afara orei? Nu ne cățărăm pe garduri, pe stâlpi, pe copaci înalți, iar acasă nici pe rafturi sau dulapuri. Ne cățărăm la locurile de joacă amenajate, cu un adult în apropiere.', s: { obiecte: [...rand([['n1', '🚧', 'garduri'], ['n2', '🌳', 'copaci înalți'], ['n3', '🗄️', 'dulapuri']], 120, { m: 70, tai: true }), { k: 'da', e: '🛝', l: 'locul de joacă', m: 80, x: 312, y: 290 }] } },
  { c: 'B', q: { text: 'Unde ne putem cățăra în afara orei de sport?', var: ['la locul de joacă', 'pe gardul școlii', 'pe raftul cu cărți'], corect: 'la locul de joacă', bine: 'Bravo! Locul de joacă e făcut pentru asta, iar un adult e aproape.', rau: 'Gardurile și rafturile nu sunt pentru cățărat. Ne cățărăm la locul de joacă, cu un adult aproape.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: verificăm aparatul înainte, înaintăm încet, câte unul, și coborâm cu fața spre scară, fără să sărim de sus.', s: { obiecte: [], card: { titlu: '⭐ Escaladare, cățărare, târâre', randuri: ['Verificăm: aparat stabil, saltele, profesorul aproape', 'Târâre: ca pisoiul, ca șopârla sau pe spate, încet', 'Escaladare: palmele pe obstacol, aterizare cu genunchii îndoiți', 'Cățărare: câte unul, trei puncte de sprijin, coborâm cu fața spre scară'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Înainte verificăm aparatul și saltelele. La târâre înaintăm încet, cu bărbia în piept. La escaladare punem palmele pe obstacol și aterizăm cu genunchii îndoiți. Pe scară urcă un singur copil și coborâm cu fața spre ea.' });
  return [
    e('Ce verificăm înainte să urcăm pe un aparat?', null, 'că e stabil', ['că e colorat', 'că e nou']),
    e('Pe sub bancă, bărbia o ținem...', null, 'în piept', ['sus', 'pe bancă']),
    e('Coborâm de pe scara fixă cu fața...', null, 'spre scară', ['spre sală', 'în jos']),
    e('🗄️ Te poți cățăra pe dulap ca să iei o jucărie?', 'Te poți cățăra pe dulap ca să iei o jucărie?', 'nu, cer ajutor', ['da, încet', 'da, dacă sar']),
    e('Trecerea peste o ladă de gimnastică se numește...', null, 'escaladare', ['târâre', 'alergare']),
    e('Colegul n-a coborât încă de pe scară. Ce faci?', null, 'aștept semnalul', ['urc lângă el', 'îl trag de picior']),
  ];
}
