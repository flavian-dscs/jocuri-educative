// Opțional „Educație pentru prevenirea riscului rutier”, clasa a II-a: De ce nu ne jucăm pe stradă – riscurile
// folosirii greșite a străzii; reguli minime de siguranță lângă trafic (trotuar, fără trotuar, mașini parcate). Profesor: Semi.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-rutier-nu-ne-jucam-pe-strada', titlu: 'De ce nu ne jucăm pe stradă', icon: '⚠️', clasa: 2, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-prevenirea-riscului-rutier-nu-ne-jucam-pe-strada'] };
export const CAPITOLE = ['Pornim', 'Fiecare loc are rostul lui', 'De ce e periculos', 'Reguli lângă trafic', 'Regula'];

const LOCURI = [
  { k: 'carosabil', box: true, w: '🚗 carosabil', bg: '#455a64', c: '#fff', l: 'pentru vehicule', x: 312, y: 80, m: 28 },
  { k: 'trotuar', box: true, w: '🚶 trotuar', bg: '#9e9e9e', c: '#fff', l: 'pentru pietoni', x: 312, y: 180, m: 28 },
  { k: 'joaca', box: true, w: '🛝 loc de joacă', bg: '#2e7d32', c: '#fff', l: 'pentru copii', x: 312, y: 280, m: 28 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi aflăm de ce strada nu este loc de joacă.' },
  { c: 'C', poza: 'gandeste', t: 'Dar pe strada mea trec puține mașini. Pot să mă joc acolo cu mingea?', s: { obiecte: [{ k: 'minge', e: '⚽', x: 230, y: 170, m: 100 }, { k: 'strada', e: '🛣️', x: 420, y: 170, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Chiar și pe o stradă liniștită, o mașină poate apărea oricând. Strada este făcută pentru circulație, nu pentru joacă.', s: { obiecte: [{ k: 'minge', e: '⚽', x: 230, y: 170, m: 100, tai: true }, { k: 'strada', e: '🛣️', x: 420, y: 170, m: 110 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Fiecare loc are rostul lui. Carosabilul este pentru mașini, autobuze și biciclete. Trotuarul este pentru pietoni. Locul de joacă este pentru copii.', s: { obiecte: LOCURI } },
  { c: 'B', q: { text: 'Pentru ce este făcut carosabilul?', var: ['pentru circulația vehiculelor', 'pentru joacă', 'pentru picnic'], corect: 'pentru circulația vehiculelor', bine: 'Corect! Pe carosabil circulă vehiculele.', rau: 'Carosabilul este partea străzii pe care circulă vehiculele, nu loc de joacă.' }, s: { obiecte: LOCURI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'De ce e periculoasă joaca pe stradă? Când te joci, ești atent la joc, nu la mașini.', s: { obiecte: [{ k: 'joc', e: '🎈', x: 312, y: 170, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'O mașină nu poate opri pe loc. Chiar dacă șoferul frânează, mașina mai merge o bucată de drum până se oprește.', s: { obiecte: [{ k: 'masina', e: '🚗', x: 160, y: 170, m: 110 }, { k: 'drum', w: '→ → → →', box: true, bg: '#455a64', c: '#fff', x: 380, y: 170, m: 30 }] } },
  { c: 'B', poza: 'arata', t: 'Un copil care iese în fugă dintre mașinile parcate nu este văzut la timp de șofer. Nici copilul nu vede mașina care vine.', s: { obiecte: [{ k: 'p1', e: '🚙', x: 200, y: 170, m: 110 }, { k: 'copil', e: '🏃', x: 330, y: 170, m: 80, tai: true }, { k: 'p2', e: '🚐', x: 460, y: 170, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'Deci nici eu nu văd bine, nici șoferul nu mă vede pe mine.' },
  { c: 'B', poza: 'arata', t: 'Exact! Și pe trotuar, lângă stradă, nu ne împingem, nu ne fugărim și nu ne jucăm cu mingea. Un pas greșit te poate duce pe carosabil.' },
  { c: 'B', q: { text: 'De ce nu ieșim în fugă dintre mașinile parcate?', var: ['pentru că șoferul nu ne vede la timp', 'pentru că ne murdărim pantofii', 'pentru că mașinile se supără'], corect: 'pentru că șoferul nu ne vede la timp', bine: 'Corect! Mașinile parcate ne ascund de ochii șoferului.', rau: 'Mașinile parcate ne ascund. Șoferul nu ne vede la timp, iar noi nu vedem mașina care vine.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'O mașină poate opri pe loc, imediat?', var: ['nu, mai merge puțin până se oprește', 'da, mereu', 'da, dacă claxonează'], corect: 'nu, mai merge puțin până se oprește', bine: 'Bravo! De aceea nu apărem brusc în fața mașinilor.', rau: 'Chiar dacă frânează, mașina mai merge o bucată de drum până se oprește.' }, s: { obiecte: [{ k: 'masina', e: '🚗', x: 312, y: 170, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată regulile de siguranță lângă trafic. Pe trotuar mergem liniștit, pe partea dinspre case, departe de bordură.', s: { obiecte: [{ k: 'casa', e: '🏠', x: 120, y: 170, m: 100 }, { k: 'om', e: '🚶', x: 260, y: 170, m: 90, lumina: true }, { k: 'bordura', w: 'bordură', box: true, bg: '#9e9e9e', c: '#fff', x: 400, y: 170, m: 24 }, { k: 'masina', e: '🚗', x: 530, y: 170, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Copiii mici țin de mână un adult. Nu ne jucăm cu mingea, cu trotineta sau cu telefonul lângă stradă.', s: { obiecte: [{ k: 'mana', e: '👩‍👧', x: 200, y: 170, m: 120, lumina: true }, { k: 'tel', e: '📱', x: 420, y: 170, m: 90, tai: true }] } },
  { c: 'B', poza: 'arata', t: 'Unde nu există trotuar, mergem pe marginea din stânga a drumului, ca să vedem mașinile care vin din față. Cel mai bine, cu un adult.', s: { obiecte: [{ k: 'om', e: '🚶', l: 'pe stânga', x: 200, y: 170, m: 100 }, { k: 'masina', e: '🚗', l: 'vine din față', x: 430, y: 170, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Pe carosabil pășim doar ca să traversăm, pe trecerea de pietoni, după ce ne asigurăm.', s: { obiecte: [{ k: 'zebra', box: true, w: '▮ ▮ ▮ ▮ ▮', bg: '#455a64', c: '#fff', x: 312, y: 170, m: 50 }] } },
  { c: 'B', q: { text: 'Pe ce parte a trotuarului mergi?', var: ['pe partea dinspre case', 'pe bordură', 'pe marginea dinspre mașini'], corect: 'pe partea dinspre case', bine: 'Perfect! Acolo suntem mai departe de mașini.', rau: 'Mergem pe partea dinspre case, departe de bordură și de mașini.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Activitate: faceți în clasă un afiș cu titlul „Strada nu e loc de joacă”. Desenați în stânga ce este corect și în dreapta ce nu este corect.', s: { obiecte: [{ k: 'da', w: '✅ așa da', box: true, bg: '#2e7d32', c: '#fff', x: 200, y: 170, m: 30 }, { k: 'nu', w: '❌ așa nu', box: true, bg: '#c62828', c: '#fff', x: 424, y: 170, m: 30 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu desenez copii care se joacă în parc, departe de mașini!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile de lângă stradă!', s: { obiecte: [], card: { titlu: '⭐ Lângă stradă', randuri: ['Strada e pentru circulație, nu pentru joacă', 'Pe trotuar, pe partea dinspre case', 'Nu alerg și nu mă împing lângă bordură', 'Nu ies dintre mașinile parcate', 'Fără trotuar – pe stânga, cu fața spre mașini'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Strada e pentru circulație. Pe trotuar mergem pe partea dinspre case. Nu ieșim dintre mașinile parcate.' });
  return [
    e('Strada este făcută pentru...', 'circulație', ['joacă', 'picnic']),
    e('Trotuarul este pentru...', 'pietoni', ['mașini', 'camioane']),
    e('Pe trotuar mergi...', 'pe partea dinspre case', ['pe bordură', 'în zigzag']),
    e('Lângă stradă, cu colegii...', 'nu ne împingem', ['ne fugărim', 'ne jucăm cu mingea']),
    e('Nu există trotuar. Pe ce parte a drumului mergi?', 'pe stânga', ['pe dreapta', 'pe mijloc']),
    e('De ce mergem pe stânga, unde nu e trotuar?', 'ca să vedem mașinile care vin', ['ca să ajungem mai repede', 'așa ne place']),
    e('Ieși brusc dintre două mașini parcate. Șoferul...', 'nu te vede la timp', ['te vede mereu', 'te aude cântând']),
    e('Când frânează, o mașină...', 'mai merge puțin până se oprește', ['se oprește pe loc', 'zboară']),
    e('Pe carosabil pășim doar ca să...', 'traversăm, pe trecere', ['ne jucăm', 'stăm de vorbă']),
  ];
}
