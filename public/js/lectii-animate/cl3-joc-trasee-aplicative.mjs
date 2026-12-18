// Joc și mișcare, clasa a III-a: trasee aplicative cu tracțiune, împingere și cățărare, sub formă de joc:
// Derdelușul (tracțiune pe bancă), Toboganul (urcare pe banca înclinată, coborâre cu picioarele înainte),
// împingerea mingii medicinale și tragerea frânghiei; doar la sală, cu saltele și profesorul de față. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-joc-trasee-aplicative', titlu: 'Trasee aplicative: Derdelușul și Toboganul', icon: '🛷', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-joc-miscare-trasee-aplicative'] };
export const CAPITOLE = ['Pornim', 'Derdelușul', 'Toboganul', 'Împingem și tragem', 'Regula'];

const STATII = rand([['d', '🛷', 'Derdelușul'], ['t', '🛝', 'Toboganul'], ['m', '⚫', 'mingea medicinală'], ['f', '🪢', 'frânghia']], 160, { m: 80 });
const BANCA = [
  { k: 'banca', w: '▬▬▬▬▬▬▬▬▬▬▬▬', c: '#a16207', m: 40, x: 312, y: 240, l: 'banca de gimnastică' },
  { k: 'sanie', e: '🛷', m: 70, x: 140, y: 170 },
  { k: 'om', e: '🧒', m: 60, x: 200, y: 200 },
];
const TOBOGAN = [
  { k: 'lada', w: 'LADA', box: true, bg: '#e5e7eb', m: 24, x: 312, y: 200 },
  { k: 'urc', w: '↗ urcăm în patru labe', box: true, bg: '#bbf7d0', m: 20, x: 150, y: 290 },
  { k: 'cob', w: '↘ coborâm cu picioarele înainte', box: true, bg: '#fde68a', m: 20, x: 450, y: 110 },
  { k: 'saltea', w: 'SALTEA', box: true, bg: '#bfdbfe', m: 22, x: 530, y: 330 },
];
const FRANGHIE = coloanaCuv([['f1', 'O țin cu ambele mâini'], ['f2', 'Nu o înfășor pe mână'], ['f3', 'La stop, o las jos încet']], 100, { m: 24 }, 80);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja ce înseamnă tracțiunea, împingerea și cățărarea. Azi le legăm într-un traseu și le transformăm în joc.', s: { obiecte: STATII } },
  { c: 'B', poza: 'arata', t: 'Un traseu aplicativ are mai multe stații, una după alta. Le trecem pe rând, la semnal, iar profesorul stă lângă stațiile mai grele. Sub bănci și lângă ladă punem saltele.', s: { obiecte: cu(STATII, ['d', 't'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Contează cine termină traseul cel mai repede?' },
  { c: 'B', poza: 'arata', t: 'La început contează să-l facem corect. Viteza vine după ce mișcările ies bine. Cine se grăbește și sare peste o stație o reia de la capăt.' },
  { c: 'B', q: { text: 'Ce contează mai întâi la un traseu nou?', var: ['să-l fac corect', 'să-l fac în fugă', 'să sar stații'], corect: 'să-l fac corect', bine: 'Corect! Viteza vine după ce mișcările ies bine.', rau: 'La început contează să facem traseul corect. Viteza vine apoi.' } },
  { cap: 1, c: 'B', poza: 'arata', t: 'La Derdelușul ne culcăm pe burtă pe banca de gimnastică, cu picioarele întinse. Ne prindem cu mâinile de marginile băncii și ne tragem înainte, ca o sanie pe derdeluș.', s: { obiecte: BANCA } },
  { c: 'B', poza: 'arata', t: 'Asta e tracțiunea: brațele și spatele trag tot corpul. Mutăm mâinile pe rând, nu deodată, iar bărbia stă ridicată, ca să nu atingem banca cu fața.', s: { obiecte: cu(BANCA, ['om', 'sanie'], { x: 470 }) } },
  { c: 'B', q: { text: 'La Derdelușul, ce trage corpul înainte?', var: ['brațele', 'picioarele', 'un coleg'], corect: 'brațele', bine: 'Bravo! Brațele trag, ca la o sanie trasă cu sfoara.', rau: 'La Derdelușul ne tragem înainte cu brațele.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La Toboganul, o bancă e sprijinită înclinat de lada de gimnastică. Urcăm pe ea în patru labe, ținându-ne cu mâinile de margini. Asta e cățărarea.', s: { obiecte: cu(TOBOGAN, 'urc', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe partea cealaltă coborâm pe a doua bancă înclinată, alunecând încet pe burtă, cu picioarele înainte, până pe saltea.', s: { obiecte: cu(TOBOGAN, ['cob', 'saltea'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să cobor cu capul înainte, ca la piscină?' },
  { c: 'B', poza: 'arata', t: 'Nu! Pe tobogan coborâm mereu cu picioarele înainte. Așa, dacă ne oprim brusc, ne sprijinim în picioare, nu în cap. Și urcăm doar după ce colegul din față a ajuns pe saltea.' },
  { c: 'B', q: { text: 'Cum coborâm pe tobogan?', var: ['cu picioarele înainte', 'cu capul înainte', 'în picioare, alergând'], corect: 'cu picioarele înainte', bine: 'Corect! Așa ne putem opri în siguranță.', rau: 'Coborâm mereu cu picioarele înainte, niciodată cu capul.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La stația de împingere, din ghemuit, împingem cu ambele palme o minge medicinală mică pe podea, până la linia marcată. Împingem din brațe și din picioare, cu spatele drept.', s: { obiecte: [{ k: 'om', e: '🧒', m: 80, x: 150, y: 200 }, { k: 'mm', e: '⚫', m: 60, x: 260, y: 230 }, { k: 'linie', w: '|', c: '#dc2626', m: 80, x: 500, y: 210 }] } },
  { c: 'B', poza: 'arata', t: 'La stația de tragere, două echipe trag de o frânghie groasă. La mijlocul ei e legată o panglică. Câștigă echipa care aduce panglica peste linia ei.', s: { obiecte: [{ k: 'ea', e: '🧒🧒', m: 60, x: 110, y: 200 }, { k: 'fr', w: '━━━━━━━━━━', c: '#92400e', m: 36, x: 312, y: 200 }, { k: 'pang', e: '🎀', m: 44, x: 312, y: 160 }, { k: 'eb', e: '👧👧', m: 60, x: 514, y: 200 }] } },
  { c: 'B', poza: 'arata', t: 'Regulile frânghiei: o ținem cu ambele mâini, nu o înfășurăm niciodată pe mână sau pe corp, iar la semnalul de oprire o lăsăm încet jos, ca să nu cadă echipa cealaltă.', s: { obiecte: FRANGHIE } },
  { c: 'B', q: { text: 'La semnalul de oprire, ce facem cu frânghia?', var: ['o lăsăm încet jos', 'îi dăm drumul brusc', 'o tragem mai tare'], corect: 'o lăsăm încet jos', bine: 'Bravo! Așa nimeni nu cade pe spate.', rau: 'O lăsăm jos încet. Dacă îi dăm drumul brusc, echipa cealaltă cade.' }, s: { obiecte: cu(FRANGHIE, 'f3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acasă nu construim tobogane din mobilă și nu ne cățărăm pe dulapuri. Ne putem târî pe covor, ca o șopârlă, într-un loc liber, și putem împinge cu palmele într-un perete liber.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: trecem stațiile pe rând, la Derdelușul ne tragem cu brațele, pe tobogan coborâm cu picioarele înainte, iar frânghia nu o înfășurăm pe mână.', s: { obiecte: [], card: { titlu: '⭐ Traseul aplicativ', randuri: ['Stațiile se trec pe rând, la semnal', 'Derdelușul: ne tragem cu brațele pe bancă', 'Toboganul: coborâm cu picioarele înainte', 'Frânghia: nu o înfășurăm pe mână'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Stațiile le trecem pe rând, cu saltele sub aparate. La Derdelușul stăm pe burtă și ne tragem cu brațele, pe tobogan coborâm cu picioarele înainte, mingea medicinală o împingem cu ambele palme, iar frânghia o ținem cu ambele mâini, fără s-o înfășurăm.' });
  return [
    e('Sub bănci și lângă ladă punem...', null, 'saltele', ['ghiozdane', 'scaune']),
    e('La Derdelușul stăm pe bancă...', null, 'pe burtă', ['în picioare', 'pe spate']),
    e('Tracțiunea înseamnă să...', null, 'tragem', ['împingem', 'sărim']),
    e('🛝 Pe tobogan coborâm cu...', 'Pe tobogan, cum coborâm?', 'picioarele înainte', ['capul înainte', 'ochii închiși']),
    e('Mingea medicinală o împingem cu...', null, 'ambele palme', ['capul', 'un deget']),
    e('Frânghia o ținem...', null, 'cu ambele mâini', ['înfășurată pe mână', 'legată de mijloc']),
  ];
}
