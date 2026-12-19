// Arte vizuale și abilități practice, clasa a II-a: culegem puține frunze și flori comune (nu plante ocrotite),
// le presăm între ziare, sub cărți, câteva zile, apoi facem felicitări și invitații cu ele. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-plante-presate', titlu: 'Felicitări și invitații cu plante presate', icon: '🍁', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-felicitari-plante-presate'] };
export const CAPITOLE = ['Pornim', 'Culegem', 'Presăm', 'Felicitarea și invitația', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi păstrăm frumusețea naturii: presăm frunze și flori și facem din ele felicitări și invitații.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Culegem doar câteva frunze sau flori comune: frunze de arțar sau de tei, trifoi, păpădii. Luăm puțin și lăsăm planta să trăiască mai departe.', s: { obiecte: rand([['artar', '🍁', 'arțar'], ['trifoi', '☘️', 'trifoi'], ['papadie', '🌼', 'păpădie']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Unele plante sunt ocrotite de lege, cum este floarea de colț. Pe ele nu le culegem niciodată! Le privim și le putem fotografia.' },
  { c: 'B', q: { text: 'Găsim o floare de colț pe munte. Ce facem?', var: ['o lăsăm acolo', 'o rupem', 'o luăm acasă'], corect: 'o lăsăm acolo', bine: 'Corect! Floarea de colț este ocrotită. O privim, dar nu o culegem.', rau: 'Floarea de colț este ocrotită de lege. O lăsăm acolo.' } },
  { c: 'B', poza: 'arata', t: 'Nu culegem din parcuri sau din grădina altcuiva fără voie. Alegem frunze întregi și flori subțiri, după ce s-a uscat roua.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Așezăm plantele întinse pe o foaie de ziar, fără să se atingă. Le acoperim cu alt ziar, iar deasupra punem câteva cărți grele.', s: { obiecte: coloanaCuv([['z1', '📰 o foaie de ziar'], ['z2', '🍁 frunze și flori, întinse'], ['z3', '📰 încă o foaie de ziar'], ['z4', '📚 cărți grele deasupra']], 90) } },
  { c: 'B', poza: 'arata', t: 'Le lăsăm acolo câteva zile, cam o săptămână. Ziarul trage apa din plante, iar cărțile le țin drepte. Așa se usucă plate și își păstrează forma.' },
  { c: 'B', q: { text: 'De ce punem cărți grele deasupra?', var: ['să rămână plate', 'să se ude', 'să le ascundem'], corect: 'să rămână plate', bine: 'Bravo! Greutatea cărților ține plantele drepte în timp ce se usucă.', rau: 'Cărțile apasă plantele, ca să rămână plate.' } },
  { c: 'B', q: { text: 'Cât timp stau plantele la presat?', var: ['câteva zile', 'un minut', 'o oră'], corect: 'câteva zile', bine: 'Corect! Uscarea durează câteva zile.', rau: 'Plantele stau la presat câteva zile, cam o săptămână.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Felicitarea: îndoim un carton în două. Pe față așezăm plantele presate și le lipim cu puncte mici de lipici. Le mutăm cu grijă, pentru că se rup ușor.', s: { obiecte: [{ k: 'felicitare', e: '💌', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce scriu pe felicitarea pentru bunica?' },
  { c: 'B', poza: 'bucuros', t: 'Un gând frumos, cu litere îngrijite. De exemplu: La mulți ani, bunico! Te iubesc! Lăsăm loc și plantelor, ca să se vadă amândouă.', s: { obiecte: [], creta: ['La mulți ani, bunico!', 'Te iubesc!'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Invitația are mai mult text. Pe ea scriem la ce invităm, unde, în ce zi și la ce oră. La sfârșit scriem cine invită.', s: { creta: [], obiecte: coloanaCuv([['i1', 'Vă invităm la serbarea de primăvară!'], ['i2', 'Unde: în sala noastră de clasă'], ['i3', 'Când: vineri, la ora 12'], ['i4', 'Vă așteptăm! Elevii clasei a II-a']], 90, { m: 24 }) } },
  { c: 'B', q: { text: 'Ce scriem neapărat pe o invitație?', var: ['locul, ziua și ora', 'o glumă', 'numele animalelor'], corect: 'locul, ziua și ora', bine: 'Bravo! Așa invitații știu unde și când să vină.', rau: 'Pe invitație scriem locul, ziua și ora, ca invitații să știe când să vină.' } },
  { c: 'B', poza: 'arata', t: 'Peste plante putem lipi o folie transparentă. Așa felicitarea sau invitația rămâne frumoasă mult timp.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: culegem puțin și doar plante comune, nu plante ocrotite. Le presăm între ziare, sub cărți, câteva zile. Pe invitație scriem locul, ziua și ora.', s: { obiecte: [], card: { titlu: '⭐ Plante presate', randuri: ['Culeg puțin, doar plante comune, nu ocrotite', 'Presez între ziare, sub cărți, câteva zile', 'Invitația: la ce, unde, ziua, ora și cine invită'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Culegem puține plante comune. Le presăm între ziare, sub cărți grele, câteva zile. Pe invitație scriem locul, ziua și ora.' });
  return [
    e('🌼 Floarea de colț este o plantă...', 'Ce fel de plantă este floarea de colț?', 'ocrotită', ['de grădină', 'otrăvitoare']),
    e('📰 Plantele le presăm între foi de...', 'Între ce foi presăm plantele?', 'ziar', ['folie', 'tablă']),
    e('Deasupra plantelor puse la presat punem...', null, 'cărți grele', ['apă', 'pene']),
    e('Plantele se usucă la presat în...', null, 'câteva zile', ['o secundă', 'un an']),
    e('Pe o invitație scriem locul, ziua și...', null, 'ora', ['culoarea', 'vremea']),
    e('Din natură culegem...', null, 'doar câteva frunze', ['tot ce găsim', 'plante ocrotite']),
  ];
}
