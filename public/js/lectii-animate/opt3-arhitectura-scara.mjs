// Opțional „De-a arhitectura”, clasa a III-a: Lumea micșorată – reducerea la scară. Măsuri cu corpul (palma, cotul, pasul,
// copii ținându-se de mână), sfoara împăturită de cinci ori până la omulețul de 4 cm (1:32 → 1:30), scara unui desen (1:100). Profesor: Penso.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-arhitectura-scara', titlu: 'Lumea micșorată: reducerea la scară', icon: '📏', clasa: 3, materie: 'de-a-arhitectura', mascota: 'penso', catalog: null, joc: '/games/quiz-arena/', programa: ['3-de-a-arhitectura-reducerea-la-scara'] };
export const CAPITOLE = ['Pornim', 'Măsuri cu corpul', 'Omulețul de sfoară', 'Scara', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const MASINI = [{ k: 'mare', e: '🚙', l: 'mașina adevărată', x: 220, y: 150, m: 170 }, { k: 'mica', e: '🚙', l: 'mașinuța', x: 470, y: 190, m: 50 }];
const CORP = [{ k: 'palma', e: '✋', l: 'palma', x: 150, y: 140, m: 100 }, { k: 'cot', e: '💪', l: 'cotul', x: 312, y: 140, m: 100 }, { k: 'pas', e: '👣', l: 'pasul', x: 474, y: 140, m: 100 }];
const MANA = [{ k: 'm1', e: '🧒', x: 160, y: 130, m: 90 }, { k: 'm2', e: '👧', x: 260, y: 130, m: 90 }, { k: 'm3', e: '🧒', x: 360, y: 130, m: 90 }, { k: 'm4', e: '👧', x: 460, y: 130, m: 90 }];
const OMULET = [{ k: 'copil', e: '🧍', l: 'copilul', x: 180, y: 150, m: 200 }, { k: 'omulet', e: '🧍', l: 'omulețul: 4 cm', x: 450, y: 230, m: 40 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Arhitecții gândesc clădiri uriașe, dar le desenează pe o foaie. Cum reușesc? Azi aflăm secretul: reducerea la scară.' },
  { c: 'C', poza: 'gandeste', t: 'O casă întreagă pe o foaie? Nu încape!' },
  { c: 'B', poza: 'arata', t: 'Încape, dacă o micșorăm. Uite: mașinuța de jucărie seamănă cu o mașină adevărată, dar este mult mai mică. Toate părțile ei au fost micșorate la fel.', s: { obiecte: MASINI } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai întâi, să vedem cum măsurau oamenii demult, fără riglă. Foloseau chiar corpul lor: palma, cotul și pasul.', s: { obiecte: CORP } },
  { c: 'B', poza: 'arata', t: 'Cotul era lungimea de la cot până la vârful degetelor. Pasul era cât un pas obișnuit. Așa se măsurau pânza, scândurile și terenurile.' },
  { c: 'C', poza: 'gandeste', t: 'Dar palma mea e mai mică decât palma tatei. Iese altă măsură!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine ai observat! De aceea, mai târziu, oamenii au ales unități de măsură la fel pentru toți: metrul și centimetrul.', s: { obiecte: [{ k: 'rigla', e: '📏', l: 'metrul, centimetrul', x: 312, y: 150, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Hai să încercăm în clasă! Măsurați lungimea băncii în palme și lungimea clasei în pași. Apoi măsurați clasa cu un șir de copii care se țin de mână, cu brațele întinse.', s: { obiecte: MANA, creta: ['Banca: ... palme', 'Clasa: ... pași, ... copii'] } },
  { c: 'B', q: { text: 'De ce nu iese la fel măsura cu palma la fiecare copil?', var: ['palmele au mărimi diferite', 'banca se mișcă', 'palma nu e bună la nimic'], corect: 'palmele au mărimi diferite', bine: 'Corect! Fiecare om are palma lui. De aceea folosim metrul, care e la fel pentru toți.', rau: 'Banca stă pe loc. Măsura iese diferit pentru că palmele noastre au mărimi diferite.' }, s: { obiecte: CORP, creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, un experiment cu sfoara. Luăm o sfoară cât înălțimea unui copil de vârsta ta. O împăturim în două, apoi iar în două, de cinci ori la rând.', s: { obiecte: [{ k: 'sfoara', e: '🧶', x: 312, y: 110, m: 110 }], creta: ['Împăturim de 5 ori:', '2 · 4 · 8 · 16 · 32 de straturi'] } },
  { c: 'B', poza: 'arata', t: 'La fiecare împăturire, sfoara se scurtează la jumătate. După cinci împăturiri, ea este de treizeci și două de ori mai scurtă. Rămâne o bucățică de vreo patru centimetri.' },
  { c: 'B', q: { text: 'Împăturim sfoara în două o singură dată. Ce lungime are acum?', var: ['jumătate din cât era', 'de zece ori mai puțin', 'la fel ca înainte'], corect: 'jumătate din cât era', bine: 'Bravo! O împăturire în două face sfoara de două ori mai scurtă: jumătate.', rau: 'Când împăturim o dată în două, sfoara devine de două ori mai scurtă, adică jumătate.' } },
  { c: 'B', poza: 'arata', t: 'Desenăm acum un omuleț exact cât bucata de sfoară. Omulețul este copilul micșorat de treizeci și două de ori!', s: { obiecte: OMULET, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Treizeci și doi e greu de socotit. Nu putem alege un număr mai ușor?' },
  { c: 'B', poza: 'arata', t: 'Ba da! Arhitecții rotunjesc. În loc de treizeci și doi, spunem treizeci. Așa am ajuns la scara unu la treizeci: un centimetru pe hârtie înseamnă treizeci de centimetri în realitate.', s: { obiecte: [{ k: 'omulet', e: '🧍', l: 'omulețul', x: 312, y: 280, m: 60 }], creta: ['1:32 → 1:30', '1 cm pe hârtie = 30 cm în realitate'], cretaY: 16 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Numărul acesta se numește scară. Scara ne spune de câte ori am micșorat ceva. Scara unu la o sută înseamnă că totul este de o sută de ori mai mic decât în realitate.', s: { obiecte: [], creta: ['Scara 1:100', '1 cm pe desen = 100 cm = 1 m'], cretaY: 40 } },
  { c: 'B', poza: 'arata', t: 'La scara unu la o sută, o cameră lungă de patru metri devine, pe desen, lungă de patru centimetri. Încape ușor pe foaie!', s: { obiecte: [et('cam', '4 m în cameră → 4 cm pe desen', 312, 300, '#bfdbfe', 26)] } },
  { c: 'B', q: { text: 'La scara 1:100, un perete de 5 m devine pe desen...', rostit: 'La scara unu la o sută, un perete de cinci metri devine pe desen...', var: ['5 cm', '5 m', '50 m'], corect: '5 cm', bine: 'Corect! Fiecare metru devine un centimetru, deci cinci metri devin cinci centimetri.', rau: 'La scara unu la o sută, un metru devine un centimetru. Cinci metri devin cinci centimetri.' }, s: { obiecte: [], creta: ['1 m → 1 cm'], cretaY: 40 } },
  { c: 'B', poza: 'arata', t: 'Pe un desen la scară, toate lucrurile se micșorează la fel: și omulețul, și ușa, și masa. Așa vedem dacă se potrivesc între ele.', s: { obiecte: [{ k: 'om', e: '🧍', x: 200, y: 160, m: 90 }, { k: 'usa', e: '🚪', x: 320, y: 150, m: 130 }, { k: 'masa', e: '🪑', x: 450, y: 180, m: 70 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'De aceea, pe desenele arhitecților apare adesea un omuleț. Lângă el vedem imediat cât de mare e o ușă sau o cameră.' },
  { c: 'B', q: { text: 'Ce ne spune scara unui desen?', var: ['de câte ori am micșorat', 'ce culoare are casa', 'cât costă casa'], corect: 'de câte ori am micșorat', bine: 'Perfect! Scara ne arată de câte ori e mai mic desenul decât realitatea.', rau: 'Scara nu ține de culoare sau de bani. Ea ne spune de câte ori am micșorat.' } },
  { c: 'C', poza: 'bucuros', t: 'Acasă îmi fac și eu un omuleț de carton, cât bucata de sfoară. Îl pun lângă jucării și caut o cutie care să fie casa lui!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Desenează omulețul pe un carton și decupează-l cu grijă, cu o foarfecă de copii. Apoi caută o ușă potrivită pentru el: nici prea mică, nici prea mare.', s: { obiecte: [{ k: 'omc', e: '🧍', l: 'omulețul', x: 220, y: 180, m: 60 }, { k: 'cutie', e: '📦', l: 'casa lui', x: 420, y: 160, m: 130 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte secretul lumii micșorate!', s: { obiecte: [], creta: [], card: { titlu: '⭐ Reducerea la scară', randuri: ['Demult se măsura cu palma, cotul și pasul.', 'Scara ne spune de câte ori am micșorat.', 'Scara 1 la 100: 1 m în realitate e 1 cm pe desen.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Scara ne spune de câte ori am micșorat. La scara 1:100, 1 m devine 1 cm.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cu ce măsurau oamenii demult, fără riglă?', null, 'cu palma, cotul și pasul', ['cu ceasul', 'cu cântarul'], 'Demult, oamenii măsurau cu palma, cotul și pasul.'),
    e('De ce folosim metrul în loc de palmă?', null, 'metrul e la fel pentru toți', ['palma e prea frumoasă', 'metrul e mai colorat'], 'Palmele au mărimi diferite, metrul e la fel pentru toți.'),
    e('Împăturim sfoara în două de 5 ori. De câte ori e mai scurtă?', 'Împăturim sfoara în două de cinci ori. De câte ori e mai scurtă?', '32', ['10', '5'], 'Se dublează de cinci ori: 2, 4, 8, 16, 32.'),
    e('Scara 1:32 a fost rotunjită la...', 'Scara unu la treizeci și doi a fost rotunjită la...', '1 la 30', ['1 la 3', '1 la 100'], 'Treizeci și doi e aproape de treizeci, care se socotește mai ușor.'),
    e('La scara 1:100, 1 m devine pe desen...', 'La scara unu la o sută, un metru devine pe desen...', '1 cm', ['1 m', '10 m']),
    e('La scara 1:100, o cameră de 6 m devine pe desen...', 'La scara unu la o sută, o cameră de șase metri devine pe desen...', '6 cm', ['6 m', '60 cm']),
    e('Pe un desen la scară, lucrurile se micșorează...', null, 'toate la fel', ['fiecare cum vrea', 'doar ușile'], 'Toate se micșorează la fel, ca să se potrivească între ele.'),
    e('De ce desenează arhitecții un omuleț lângă clădire?', null, 'ca să vedem cât de mare e clădirea', ['ca să fie mai colorat', 'ca să umple foaia'], 'Lângă omuleț vedem imediat mărimea unei uși sau a unei camere.'),
    e('Mașinuța de jucărie este o mașină...', null, 'micșorată', ['mărită', 'adevărată'], 'Toate părțile mașinuței au fost micșorate la fel.'),
  ];
}
