// Opțional „Educație pentru prevenirea riscului rutier”, clasa a III-a: În stație și la urcare
// (pregătirea, așteptarea în stație, sosirea vehiculului, ordinea la uși, urcarea, validarea biletului). Profesor: Semi.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-rutier-statia-si-urcarea', titlu: 'În stație și la urcare', icon: '🚏', clasa: 3, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-prevenirea-riscului-rutier-statia-si-urcarea'] };
export const CAPITOLE = ['Pornim', 'Așteptarea în stație', 'Când vine vehiculul', 'Urcarea', 'Regula'];

const et = (k, w, x, y, bg = '#ffffff', m = 22, c = '#333') => ({ k, w, box: true, bg, c, m, x, y });
const STATIE = [{ k: 'statie', e: '🚏', x: 130, y: 150, m: 110 }, { k: 'adult', e: '🧑', x: 290, y: 140, m: 90 }, { k: 'copil', e: '🧒', x: 380, y: 160, m: 70 }, et('trot', 'trotuar', 312, 250, '#e5e7eb', 22), et('str', 'carosabil', 312, 320, '#455a64', 22, '#fff')];
const USI = [{ k: 'bus', e: '🚌', x: 312, y: 110, m: 130 }, et('u1', '1. coboară ei', 170, 270, '#fde68a', 24), et('u2', '2. urcăm noi', 450, 270, '#bbf7d0', 24)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi învățăm cum așteptăm în stație și cum urcăm corect în autobuz, troleibuz sau tramvai.', s: { obiecte: [{ k: 'statie', e: '🚏', x: 200, y: 170, m: 120 }, { k: 'bus', e: '🚌', x: 430, y: 170, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Mâine merg cu clasa la muzeu, cu autobuzul. Vreau să știu ce am de făcut.' },
  { c: 'B', poza: 'arata', t: 'Pregătirea începe de acasă. Plecăm din timp, ca să nu ne grăbim. Avem biletul sau abonamentul la îndemână. Mergem spre stație pe trotuar, împreună cu un adult.', s: { obiecte: [et('p1', '⏰ plec din timp', 312, 80, '#bfdbfe', 26), et('p2', '🎫 biletul la îndemână', 312, 170, '#fde68a', 26), et('p3', '🧑 merg cu un adult', 312, 260, '#bbf7d0', 26)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'În stație, așteptăm pe trotuar, departe de marginea lui. Nu coborâm pe carosabil ca să vedem dacă vine autobuzul.', s: { obiecte: STATIE } },
  { c: 'B', poza: 'arata', t: 'Stația nu este loc de joacă. Nu ne fugărim, nu ne împingem și nu ne jucăm cu mingea. O minge scăpată pe stradă ne poate face să alergăm după ea fără să ne uităm.', s: { obiecte: [{ k: 'minge', e: '⚽', x: 180, y: 170, m: 90, tai: true }, { k: 'fuga', e: '🏃', x: 312, y: 170, m: 90, tai: true }, { k: 'liniste', e: '🧍', x: 444, y: 170, m: 90 }] } },
  { c: 'B', q: { text: 'Cum aștepți în stație?', var: ['liniștit, departe de bordură', 'pe marginea trotuarului', 'jucându-mă cu mingea'], corect: 'liniștit, departe de bordură', bine: 'Bravo! Așa ești în siguranță până vine autobuzul.', rau: 'Pe marginea trotuarului sau în joacă, poți ajunge ușor pe carosabil. Așteptăm liniștiți, departe de bordură.' }, s: { obiecte: STATIE } },
  { c: 'B', poza: 'arata', t: 'Ne uităm la numărul liniei și la direcție, ca să urcăm în vehiculul potrivit. Numărul este scris pe vehicul, în față, și pe panoul din stație.', s: { obiecte: [{ k: 'bus', e: '🚌', x: 200, y: 180, m: 130 }, et('nr', '24 → Centru', 200, 70, '#111827', 30, '#facc15'), et('panou', 'panoul din stație', 450, 180, '#bfdbfe', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Și la tramvai? Unele stații sunt în mijlocul străzii.' },
  { c: 'B', poza: 'arata', t: 'Atunci ajungem la refugiu doar pe trecerea de pietoni, la semafor. Așteptăm pe refugiu, nu pe șine și nici pe marginea lui.', s: { obiecte: [{ k: 'tram', e: '🚊', x: 160, y: 120, m: 100 }, et('ref', 'refugiu', 312, 200, '#e5e7eb', 26), { k: 'zebra', box: true, w: '▮ ▮ ▮ ▮ ▮', bg: '#455a64', c: '#fff', x: 470, y: 200, m: 36 }, { k: 'sem', e: '🚦', x: 470, y: 90, m: 70 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când vine vehiculul, nu ne apropiem de el cât timp se mișcă. Așteptăm să oprească de tot și să se deschidă ușile.', s: { obiecte: [{ k: 'bus', e: '🚌', x: 220, y: 170, m: 130 }, et('stai', '✋ aștept oprirea', 450, 120, '#fde68a', 24), et('usi', '🚪 ușile deschise', 450, 230, '#bbf7d0', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă toată lumea se înghesuie la uși?' },
  { c: 'B', poza: 'arata', t: 'Rămânem calmi. Întâi îi lăsăm pe călători să coboare. Abia după aceea urcăm, unul câte unul, fără îmbrânceli.', s: { obiecte: USI } },
  { c: 'B', q: { text: 'Ușile s-au deschis. Cine trece primul?', var: ['cei care coboară', 'cei care urcă', 'cine împinge mai tare'], corect: 'cei care coboară', bine: 'Corect! Întâi coboară ei, apoi urcăm noi. Așa nu se blochează ușa.', rau: 'Dacă urcăm înainte să coboare ceilalți, ne înghesuim la ușă. Întâi îi lăsăm pe ei să coboare.' }, s: { obiecte: USI } },
  { c: 'B', poza: 'arata', t: 'Le facem loc să urce înaintea noastră persoanelor în vârstă, celor cu dizabilități și celor cu copii mici. Așa arătăm respect.', s: { obiecte: [{ k: 'p1', e: '🧓', x: 160, y: 170, m: 90 }, { k: 'p2', e: '♿', x: 312, y: 170, m: 90 }, { k: 'p3', e: '👶', x: 464, y: 170, m: 90 }, et('resp', 'poftiți, urcați!', 312, 290, '#bbf7d0', 26)] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Urcăm atent: ne uităm la treaptă, apucăm bara și urcăm fără grabă. Ghiozdanul îl ținem în mână sau în față, ca să nu lovim pe nimeni.', s: { obiecte: [{ k: 'trepte', e: '🪜', x: 160, y: 170, m: 100 }, et('bara', '✊ apuc bara', 400, 110, '#bbf7d0', 24), et('ghioz', '🎒 ghiozdanul în față', 400, 220, '#fde68a', 24)] } },
  { c: 'B', poza: 'arata', t: 'Imediat după ce urcăm, validăm biletul sau cardul. Apoi ne îndepărtăm de uși și ne găsim un loc sau o bară de care să ne ținem.', s: { obiecte: [{ k: 'bilet', e: '🎫', x: 160, y: 170, m: 100 }, et('val', 'validez', 340, 110, '#bbf7d0', 26), et('loc', '💺 loc sau bară', 340, 220, '#bfdbfe', 26), { k: 'usa', e: '🚪', x: 520, y: 170, m: 80, tai: true }] } },
  { c: 'B', q: { text: 'Ce faci imediat după ce ai urcat?', var: ['validez biletul', 'stau pe treaptă', 'rămân lângă ușă'], corect: 'validez biletul', bine: 'Bravo! Biletul se validează imediat după urcare.', rau: 'Pe treaptă și lângă ușă nu e sigur. Validăm biletul și ne îndepărtăm de uși.' } },
  { c: 'B', poza: 'arata', t: 'Dacă ușile încep să se închidă, nu mai urcăm. Nu băgăm mâna, piciorul sau ghiozdanul între uși. Așteptăm liniștiți următorul vehicul.', s: { obiecte: [{ k: 'usa', e: '🚪', x: 200, y: 170, m: 120 }, { k: 'mana', e: '🖐️', x: 330, y: 170, m: 80, tai: true }, et('urm', 'aștept următorul', 470, 170, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Ușile se închid chiar când ajungi tu. Ce faci?', var: ['aștept următorul vehicul', 'bag mâna între uși', 'sar repede înăuntru'], corect: 'aștept următorul vehicul', bine: 'Perfect! Ușile nu se opresc pentru o mână, iar următorul vehicul vine curând.', rau: 'Între uși îți poți prinde mâna sau ghiozdanul. Așteptăm următorul vehicul.' } },
  { c: 'B', q: { text: 'Cum urci în autobuz?', var: ['atent, ținându-mă de bară', 'în fugă, împingând', 'sărind treptele'], corect: 'atent, ținându-mă de bară', bine: 'Corect! Urcăm fără grabă și ne ținem de bară.', rau: 'Pe trepte poți aluneca dacă te grăbești. Urcăm atent și ne ținem de bară.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: în clasă, așezați scaunele ca într-un autobuz. Câțiva colegi sunt călători care coboară, alții așteaptă în stație. Exersați: așteptăm departe de bordură, îi lăsăm să coboare, apoi urcăm unul câte unul.', s: { obiecte: [{ k: 'scaune', e: '🪑', x: 200, y: 170, m: 100 }, { k: 'copii', e: '👫', x: 420, y: 170, m: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu sunt șoferul! Deschid ușile doar după ce autobuzul s-a oprit.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile din stație și de la urcare!', s: { obiecte: [], card: { titlu: '⭐ În stație și la urcare', randuri: ['Aștept pe trotuar, departe de bordură', 'Stația nu e loc de joacă', 'Mă apropii doar după ce vehiculul a oprit', 'Întâi coboară ei, apoi urc eu', 'Urc atent, ținându-mă de bară, și validez biletul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Așteptăm liniștiți, departe de bordură. Urcăm după ce vehiculul a oprit și au coborât ceilalți, ținându-ne de bară.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Unde așteptăm autobuzul?', 'pe trotuar, în stație', ['pe carosabil', 'pe marginea bordurii']),
    e('Ce NU este potrivit în stație?', 'joaca cu mingea', ['așteptarea liniștită', 'privitul panoului']),
    e('Cum aflăm dacă vine autobuzul potrivit?', 'ne uităm la numărul liniei', ['întrebăm porumbeii', 'urcăm în primul care vine']),
    e('Când ne apropiem de autobuz?', 'după ce a oprit de tot', ['cât timp încă merge', 'când claxonează']),
    e('Cine trece primul pe ușă?', 'cei care coboară', ['cei care urcă', 'cei mai grăbiți']),
    e('Cui îi facem loc să urce înaintea noastră?', 'unei persoane în vârstă', ['unui copil care împinge', 'nimănui'], 'Persoanele în vârstă, cele cu dizabilități și cele cu copii mici urcă înaintea noastră.'),
    e('Cum ținem ghiozdanul la urcare?', 'în mână sau în față', ['aruncat pe treaptă', 'deschis']),
    e('Ce facem imediat după urcare?', 'validăm biletul', ['ne așezăm pe treaptă', 'ne sprijinim de ușă']),
    e('Ușile se închid. Ce faci?', 'aștept următorul vehicul', ['bag mâna între uși', 'sar înăuntru']),
    e('Cum ajungem la stația de tramvai din mijlocul străzii?', 'pe trecerea de pietoni', ['pe șine', 'printre mașini']),
  ];
}
