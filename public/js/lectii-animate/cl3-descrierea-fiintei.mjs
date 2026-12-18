// Limba și literatura română, clasa a III-a: Descriem o ființă (oral) – animalul preferat și colegul de bancă,
// după un plan: cine este, cum arată (trăsături fizice, cu comparații), cum este și ce face (o însușire dovedită
// printr-o faptă), ce simțim. Trăsături fizice față de trăsături de caracter; cuvinte frumoase și adevărate,
// cerem acordul colegului dacă descrierea va fi citită de alții. Continuă cl2-descriem. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-descrierea-fiintei', titlu: 'Descriem o ființă: animalul preferat, colegul de bancă', icon: '🐈', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-descrierea-fiintei'] };
export const CAPITOLE = ['Pornim', 'Animalul preferat', 'Colegul de bancă', 'Încearcă tu', 'Regula'];

const PLAN = coloanaCuv([['p1', 'Cine este?'], ['p2', 'Cum arată?'], ['p3', 'Cum este? O faptă!'], ['p4', 'Ce simt?']], 80, { bg: '#e0f2fe', m: 20 }, 75, 480);
const cuPoza = (e) => [{ k: 'fi', e, x: 170, y: 190, m: 150 }, ...PLAN];
const ANDREI = [
  { k: 'aa', w: 'cum arată', box: true, bg: '#bfdbfe', m: 20, x: 160, y: 60 },
  { k: 'ab', w: 'cum este', box: true, bg: '#bbf7d0', m: 20, x: 464, y: 60 },
  { k: 'a1', w: 'înalt', box: true, m: 20, x: 160, y: 130 },
  { k: 'a2', w: 'păr castaniu, ciufulit', box: true, m: 20, x: 160, y: 190 },
  { k: 'a3', w: 'ochi căprui', box: true, m: 20, x: 160, y: 250 },
  { k: 'a4', w: 'zâmbet larg', box: true, m: 20, x: 160, y: 310 },
  { k: 'b1', w: 'darnic', box: true, m: 20, x: 464, y: 130 },
  { k: 'b1f', w: 'îmi împrumută creioanele', box: true, bg: '#fef3c7', m: 16, x: 464, y: 180 },
  { k: 'b2', w: 'curajos', box: true, m: 20, x: 464, y: 250 },
  { k: 'b2f', w: 'a recitat primul la serbare', box: true, bg: '#fef3c7', m: 16, x: 464, y: 300 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi descriem ființe: un animal drag și un coleg. Și aflăm un secret: cum arăți că cineva e harnic sau curajos, nu doar spui.' },
  { c: 'C', poza: 'gandeste', t: 'Cum adică să arăt, nu doar să spun?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Vei vedea imediat. Pornim de la motanul meu, Fulg. Descrierea unei ființe are și ea un plan. Întâi spunem cine este, apoi cum arată.', s: { obiecte: cu(cuPoza('🐈'), ['p1', 'p2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Fulg este un motan mic și pufos. Are blana albă ca neaua și ochii verzi ca frunzele. Mustățile lungi îi tremură când simte miros de pește.' },
  { c: 'B', q: { text: 'Ce comparație descrie blana lui Fulg?', rostit: null, var: ['albă ca neaua', 'verzi ca frunzele', 'lungi și subțiri'], corect: 'albă ca neaua', bine: 'Bravo! Albă ca neaua: comparația ne ajută să ne-o închipuim.', rau: 'Verzi ca frunzele sunt ochii. Blana este albă ca neaua.' } },
  { c: 'B', poza: 'arata', t: 'Apoi spunem cum este și dovedim cu o faptă. Fulg e jucăuș: aleargă după ghemul de lână ore întregi. Dar e și leneș: doarme toată după-amiaza la soare.', s: { obiecte: cu(cuPoza('🐈'), 'p3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, ce simțim: Când toarce în brațele mele, simt că e cel mai bun prieten al meu.', s: { obiecte: cu(cuPoza('🐈'), 'p4', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când descriem o persoană, facem la fel: cum arată, apoi cum este. Ascultă cum îl descrie Ioana pe colegul ei de bancă. Andrei este înalt și are părul castaniu, mereu ciufulit. Are ochii căprui și un zâmbet larg.', s: { obiecte: cu(ANDREI, ['aa', 'a1', 'a2', 'a3', 'a4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Este darnic: îmi împrumută mereu creioanele colorate. Este curajos: a recitat primul la serbare, deși îi tremurau genunchii.', s: { obiecte: cu(ANDREI, ['ab', 'b1', 'b1f', 'b2', 'b2f'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care propoziție spune cum ESTE Andrei, nu cum arată?', rostit: 'Care propoziție spune cum este Andrei, nu cum arată?', var: ['Este darnic.', 'Este înalt.', 'Are ochii căprui.'], corect: 'Este darnic.', bine: 'Bravo! Darnic e o însușire a sufletului, nu ceva ce vezi cu ochii.', rau: 'Înalt și ochii căprui se văd cu ochii. Darnic spune cum este Andrei.' }, s: { obiecte: ANDREI } },
  { c: 'B', poza: 'arata', t: 'Ai observat? Ioana nu spune doar că Andrei e darnic. Ne arată și o faptă care dovedește asta. Așa descrierea devine adevărată și ușor de crezut.', s: { obiecte: cu(ANDREI, ['b1f', 'b2f'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce faptă arată că un copil e harnic?', rostit: null, var: ['își face temele la timp', 'are părul blond', 'e cel mai înalt'], corect: 'își face temele la timp', bine: 'Corect! O faptă dovedește însușirea.', rau: 'Părul și înălțimea arată cum arată un copil. Hărnicia se vede din fapte: își face temele la timp.' } },
  { c: 'B', poza: 'arata', t: 'Când descriem un coleg, folosim doar cuvinte frumoase și adevărate. Nu glumim pe seama felului în care arată cineva. Iar dacă descrierea va fi citită de alții, îl întrebăm întâi pe coleg dacă e de acord.' },
  { cap: 3, c: 'B', q: { text: 'Ce urmează în plan după: Cum arată?', rostit: null, var: ['cum este și ce face', 'ce simt pentru el', 'cine este'], corect: 'cum este și ce face', bine: 'Bravo! După înfățișare vin însușirile, dovedite prin fapte.', rau: 'Planul: cine este, cum arată, cum este și ce face, apoi ce simțim.' }, s: { obiecte: cuPoza('🐕') } },
  { c: 'C', poza: 'arata', t: 'Eu am un cățel, Bobiță. E mic, cu blana maro și urechi lungi, care fâlfâie când aleargă. E credincios: mă așteaptă la poartă în fiecare zi după școală. Îl iubesc mult!' },
  { c: 'B', q: { text: 'Ce faptă arată că Bobiță e credincios?', rostit: null, var: ['așteaptă la poartă', 'are urechi lungi', 'are blana maro'], corect: 'așteaptă la poartă', bine: 'Corect! Fapta lui dovedește că e credincios.', rau: 'Urechile și blana arată cum arată. Fapta e că își așteaptă stăpânul la poartă.' } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Ai spus cum arată Bobiță, ai dovedit cum este printr-o faptă și ai spus ce simți. O descriere completă!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum descriem o ființă.', s: { obiecte: [], card: { titlu: '⭐ Descrierea unei ființe', randuri: ['Cine este ființa pe care o descriem.', 'Cum arată: mărime, blană sau păr, ochi, alte detalii.', 'Cum este: o însușire dovedită printr-o faptă.', 'Ce simțim; doar cuvinte frumoase și adevărate.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Cum arată se vede cu ochii. Cum este se dovedește prin fapte.' });
  return [
    e('Care cuvânt spune cum arată cineva?', null, 'scund', ['harnic', 'darnic']),
    e('Care cuvânt spune cum este cineva?', null, 'curajos', ['blond', 'înalt']),
    e('Ce faptă arată că o fetiță e grijulie?', null, 'udă florile zilnic', ['are ochi verzi', 'e scundă']),
    e('Care e o comparație despre un animal?', null, 'iute ca vântul', ['foarte iute', 'iute și mic']),
    e('Ce facem înainte ca alții să citească descrierea colegului?', null, 'îi cerem acordul', ['o ascundem', 'nu îi spunem']),
    e('Cu ce se încheie descrierea unei ființe?', null, 'ce simțim', ['cum arată', 'cine este']),
  ];
}
