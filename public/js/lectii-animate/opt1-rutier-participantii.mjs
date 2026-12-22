// Opțional „Educație pentru prevenirea riscului rutier”, clasa I: Cine circulă pe stradă – categorii de participanți
// la trafic (pietoni, bicicliști, autovehicule, motocicliști, alții) și locul fiecăruia. Profesor: Semi.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'opt1-rutier-participantii', titlu: 'Cine circulă pe stradă', icon: '🚴', clasa: 1, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-prevenirea-riscului-rutier-participantii-la-trafic'] };
export const CAPITOLE = ['Pornim', 'Participanții', 'Fiecare la locul lui', 'Bicicleta', 'Regula'];

const STRADA = [
  { k: 'pista', w: '🚴  pistă pentru biciclete', box: true, bg: '#c8e6c9', c: '#1b5e20', x: 312, y: 60, m: 22 },
  { k: 'trotSus', w: '🚶  trotuar  🚶', box: true, bg: '#cfd8dc', c: '#37474f', x: 312, y: 120, m: 24 },
  { k: 'caros', w: '🚗  🏍️  carosabil  🚌', box: true, bg: '#455a64', c: '#fff', x: 312, y: 195, m: 28 },
  { k: 'trotJos', w: '🚶  trotuar  🧒', box: true, bg: '#cfd8dc', c: '#37474f', x: 312, y: 270, m: 24 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi privim strada ca niște detectivi: cine circulă pe ea?' },
  { c: 'C', poza: 'gandeste', t: 'Eu văd mașini. Multe mașini!', s: { obiecte: [{ k: 'lupa', e: '🔍', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Ai dreptate, dar privește mai bine. Pe stradă sunt mulți participanți la trafic, adică toți cei care circulă pe drum.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pietonii sunt oamenii care merg pe jos. Când mergi pe jos spre școală, și tu ești pieton.', s: { obiecte: rand([['p1', '🚶', 'pieton'], ['p2', '🧒', 'pieton'], ['p3', '👵', 'pieton']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Bicicliștii merg pe bicicletă. Motocicliștii merg pe motocicletă, care are motor și merge repede.', s: { obiecte: rand([['b', '🚴', 'biciclist'], ['m', '🏍️', 'motociclist']], 170, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Mai sunt autovehiculele: mașini, autobuze, camioane. Și alții: tramvaie, trotinete, iar la sat chiar și căruțe.', s: { obiecte: [...rand([['a1', '🚗', 'mașină'], ['a2', '🚌', 'autobuz'], ['a3', '🚚', 'camion']], 110, { m: 80 }), ...rand([['t1', '🚋', 'tramvai'], ['t2', '🛴', 'trotinetă']], 260, { m: 70 })] } },
  { c: 'B', q: { text: 'Cum se numește omul care merge pe jos?', var: ['pieton', 'biciclist', 'șofer'], corect: 'pieton', bine: 'Corect! Cine merge pe jos este pieton.', rau: 'Biciclistul merge pe bicicletă, iar șoferul conduce mașina. Cine merge pe jos este pieton.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe stradă, fiecare are locul lui. Așa nu se încurcă unul pe altul.', s: { obiecte: STRADA } },
  { c: 'B', poza: 'arata', t: 'Pietonii merg pe trotuar. Mașinile, autobuzele și motocicletele merg pe carosabil.', s: { obiecte: cu(STRADA, ['trotSus', 'trotJos', 'caros'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Bicicliștii merg pe pista pentru biciclete, acolo unde există. Dacă nu există pistă, merg pe marginea din dreapta a carosabilului.', s: { obiecte: cu(STRADA, 'pista', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Tramvaiul merge doar pe șinele lui. Când treci peste șine, pe trecerea de pietoni, te uiți cu atenție în ambele părți.', s: { obiecte: [{ k: 'tram', e: '🚋', x: 312, y: 140, m: 110 }, { k: 'sine', w: '═══════════', x: 312, y: 230, m: 40, c: '#90a4ae' }] } },
  { c: 'B', q: { text: 'Unde merg mașinile și autobuzele?', var: ['pe carosabil', 'pe trotuar', 'pe pista pentru biciclete'], corect: 'pe carosabil', bine: 'Bravo! Autovehiculele merg pe carosabil.', rau: 'Trotuarul este al pietonilor, iar pista este a bicicliștilor. Mașinile merg pe carosabil.' }, s: { obiecte: STRADA } },
  { c: 'C', poza: 'bucuros', t: 'Deci trotuarul este al meu, iar carosabilul este al mașinilor!' },
  { c: 'B', q: { text: 'Unde merge biciclistul, dacă există o pistă pentru biciclete?', var: ['pe pista pentru biciclete', 'pe trotuar, printre oameni', 'pe șinele de tramvai'], corect: 'pe pista pentru biciclete', bine: 'Corect! Pista pentru biciclete este locul bicicliștilor.', rau: 'Pe trotuar sunt pietonii, iar șinele sunt ale tramvaiului. Biciclistul merge pe pista lui.' } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Eu am bicicletă! Pot să merg cu ea pe stradă, printre mașini?', s: { obiecte: [{ k: 'bic', e: '🚲', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Pe stradă, printre mașini, merg cu bicicleta doar copiii mai mari. Tu te plimbi cu bicicleta în parc, în curte sau pe aleile fără mașini, cu un adult alături.', s: { obiecte: [{ k: 'parc', e: '🌳', x: 140, y: 160, m: 100 }, { k: 'bic', e: '🚴', x: 312, y: 190, m: 100 }, { k: 'adult', e: '🧍', x: 480, y: 170, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Și nu uita: când mergi cu bicicleta, porți cască pe cap. Ea îți apără capul dacă te dezechilibrezi.', s: { obiecte: [{ k: 'bic', e: '🚴', l: 'cu cască', x: 312, y: 170, m: 130 }] } },
  { c: 'B', q: { text: 'Unde te plimbi tu cu bicicleta?', var: ['în parc sau în curte', 'printre mașini', 'pe șosea'], corect: 'în parc sau în curte', bine: 'Bravo! În parc sau în curte, cu un adult alături, este locul potrivit.', rau: 'Printre mașini și pe șosea nu este loc pentru copiii mici. Ne plimbăm cu bicicleta în parc sau în curte.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: împreună cu un adult, privește strada câteva minute, de la fereastră sau în drum spre casă. Câți pietoni, bicicliști și mașini vezi? Desenează-i!', s: { obiecte: [{ k: 'fer', e: '🪟', x: 160, y: 170, m: 110 }, { k: 'ochi', e: '👀', x: 330, y: 170, m: 80 }, { k: 'creion', e: '✏️', x: 480, y: 170, m: 80 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: pe stradă, fiecare are locul lui!', s: { obiecte: [], card: { titlu: '⭐ Pe stradă', randuri: ['Pietonii – pe trotuar', 'Mașini și motociclete – pe carosabil', 'Bicicliștii – pe pista pentru biciclete', 'Tramvaiul – pe șine', 'Fiecare la locul lui!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Pietonii merg pe trotuar, mașinile pe carosabil, bicicliștii pe pista lor, tramvaiul pe șine.' });
  return [
    e('Omul care merge pe jos este...', 'pieton', ['șofer', 'biciclist']),
    e('Cine merge pe bicicletă?', 'biciclistul', ['pietonul', 'șoferul']),
    e('Cine merge pe motocicletă?', 'motociclistul', ['pietonul', 'biciclistul']),
    e('Unde merg pietonii?', 'pe trotuar', ['pe carosabil', 'pe șine']),
    e('Unde merg autobuzele?', 'pe carosabil', ['pe trotuar', 'pe pista pentru biciclete']),
    e('Tramvaiul merge...', 'pe șine', ['pe trotuar', 'prin parc']),
    e('Ce porți pe cap când mergi cu bicicleta?', 'cască', ['șapcă', 'nimic']),
    e('Participanții la trafic sunt...', 'toți cei care circulă pe drum', ['doar mașinile', 'doar pietonii']),
    e('Copiii mici se plimbă cu bicicleta...', 'în parc sau în curte', ['printre mașini', 'pe șosea']),
  ];
}
