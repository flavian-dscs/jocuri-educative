// Comunicare în limba română, clasa I: Invitația (cui, la ce, când, unde, de la cine) și felicitarea
// (cui, urarea, de la cine, un desen potrivit). Prin ce se deosebesc. Profesor: Bipo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-invitatia-felicitarea', titlu: 'Invitația și felicitarea', icon: '💌', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-invitatia-felicitarea'] };
export const CAPITOLE = ['Pornim', 'Invitația', 'Felicitarea', 'Încearcă tu', 'Regula'];

// o carte poștală pe tablă: desenul în stânga, rândurile în dreapta
const carte = (desen, randuri, lumina = null, bg = '#fce7f3') => [
  { k: 'des', e: desen, x: 85, y: 200, m: 90 },
  ...coloanaCuv(randuri.map((r, i) => [`r${i}`, r]), 55, { x: 375, m: 22, bg }, 60).map((o, i) => ({ ...o, lumina: [].concat(lumina).includes(i) })),
];
const INVITATIE = ['Dragă Matei,', 'Te invit la ziua mea!', 'Când: sâmbătă, la ora 11', 'Unde: în parcul din cartier', 'Te aștept cu drag!', 'Sara'];
const FELICITARE = ['Dragă bunicule,', 'La mulți ani! Îți doresc', 'sănătate și multă bucurie!', 'Cu drag, Tudor'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi scriem două mesaje frumoase: invitația și felicitarea.', s: { obiecte: rand([['inv', '🎈', 'invitația'], ['fel', '💐', 'felicitarea']], 170, { m: 110 }) } },
  { c: 'C', poza: 'gandeste', t: 'Nu sunt totuna? Amândouă au desene și sunt colorate.' },
  { c: 'B', poza: 'bucuros', t: 'Seamănă, dar nu sunt totuna. Prin invitație chemăm pe cineva undeva. Prin felicitare îi transmitem urări.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite invitația Sarei pentru prietenul ei, Matei. Începe cu cui îi scriem: Dragă Matei.', s: { obiecte: carte('🎈', INVITATIE, 0, '#e0f2fe') } },
  { c: 'B', poza: 'arata', t: 'Apoi spunem la ce îl invităm: la ziua mea.', s: { obiecte: carte('🎈', INVITATIE, 1, '#e0f2fe') } },
  { c: 'B', poza: 'arata', t: 'Foarte important: când și unde are loc. Altfel, Matei nu știe când să vină și unde!', s: { obiecte: carte('🎈', INVITATIE, [2, 3], '#e0f2fe') } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, o încheiere frumoasă, Te aștept cu drag, și semnătura: Sara.', s: { obiecte: carte('🎈', INVITATIE, [4, 5], '#e0f2fe') } },
  { c: 'B', q: { text: 'Ce trebuie neapărat să scrie pe o invitație?', rostit: null, var: ['când și unde', 'ce culoare îmi place', 'o glumă'], corect: 'când și unde', bine: 'Bravo! Fără când și unde, invitatul nu știe cum să ajungă.', rau: 'Pe invitație scriem neapărat când și unde are loc întâlnirea.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum felicitarea lui Tudor pentru bunicul lui. Începe tot cu cui îi scriem: Dragă bunicule.', s: { obiecte: carte('🎂', FELICITARE, 0) } },
  { c: 'B', poza: 'arata', t: 'Apoi vine urarea: La mulți ani! Îți doresc sănătate și multă bucurie!', s: { obiecte: carte('🎂', FELICITARE, [1, 2]) } },
  { c: 'B', poza: 'arata', t: 'La sfârșit: Cu drag, și numele. Și nu uităm desenul potrivit: tort de ziua cuiva, brad de Crăciun, ou încondeiat de Paște.', s: { obiecte: carte('🎂', FELICITARE, 3) } },
  { c: 'B', q: { text: 'Ce urare scriem de Anul Nou?', rostit: null, var: ['La mulți ani!', 'Poftă bună!', 'Noapte bună!'], corect: 'La mulți ani!', bine: 'Corect! De Anul Nou urăm La mulți ani!', rau: 'De Anul Nou urăm: La mulți ani!' }, s: { obiecte: [{ k: 'an', e: '🎆', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', q: { text: 'Te chem la serbarea clasei. Ce mesaj e?', rostit: 'Te chem la serbarea clasei. Ce fel de mesaj este?', var: ['invitație', 'felicitare'], corect: 'invitație', bine: 'Bravo! Când chemăm pe cineva undeva, scriem o invitație.', rau: 'Când chemăm pe cineva undeva, este o invitație.' }, s: { obiecte: [{ k: 'sc', e: '🎭', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Crăciun fericit! Ce mesaj e?', rostit: 'Crăciun fericit! Ce fel de mesaj este?', var: ['felicitare', 'invitație'], corect: 'felicitare', bine: 'Corect! E o urare, deci e o felicitare.', rau: 'Crăciun fericit este o urare. Urările le scriem pe felicitări.' }, s: { obiecte: [{ k: 'br', e: '🎄', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce lipsește din invitație? Dragă Ana, Te invit la ziua mea, în parc! Mara', rostit: 'Ce lipsește din această invitație: Dragă Ana, te invit la ziua mea, în parc! Mara.', var: ['când', 'unde', 'semnătura'], corect: 'când', bine: 'Perfect! Ana știe unde, dar nu știe în ce zi și la ce oră.', rau: 'Scrie unde, în parc, și cine semnează. Lipsește când: ziua și ora.' }, s: { obiecte: carte('🎈', ['Dragă Ana,', 'Te invit la ziua mea, în parc!', 'Când: …?', 'Mara'], 2, '#e0f2fe') } },
  { c: 'B', poza: 'arata', t: 'Acum fă și tu o felicitare pentru cineva drag. Scrie cu litere de mână, colorează un desen și dăruiește-o!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte prin ce se deosebesc cele două mesaje.', s: { obiecte: [], card: { titlu: '⭐ Invitația și felicitarea', randuri: ['Invitația: cui, la ce, când, unde, de la cine.', 'Felicitarea: cui, urarea, de la cine, un desen.', 'Invitația cheamă. Felicitarea urează.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Invitația cheamă pe cineva undeva; felicitarea îi transmite urări.' });
  return [
    e('Prin ce mesaj chemăm pe cineva la ziua noastră?', null, 'invitație', ['felicitare', 'jurnal']),
    e('Ce scriem pe o felicitare de ziua cuiva?', null, 'La mulți ani!', ['Vino la mine!', 'Pe mâine!']),
    e('Ce urare scriem de Paște?', null, 'Paște fericit!', ['Crăciun fericit!', 'Somn ușor!']),
    e('Ce nu poate lipsi dintr-o invitație?', null, 'când și unde', ['un desen mare', 'o glumă']),
    e('Cum încheiem felicitarea?', null, 'Cu drag, și numele', ['cu o întrebare', 'cu data de naștere']),
    e('Ce desen punem pe o felicitare de Crăciun?', null, 'un brad', ['o umbrelă', 'un ou']),
  ];
}
